const entityDefinitions = Object.freeze({
  ingredients: { foreignKeys: {}, binaryColumns: [] },
  ingredient_price_history: {
    foreignKeys: { ingredient_id: 'ingredients' },
    binaryColumns: []
  },
  product_categories: { foreignKeys: {}, binaryColumns: [] },
  products: {
    foreignKeys: { category_id: 'product_categories' },
    binaryColumns: ['image_data']
  },
  product_versions: { foreignKeys: { product_id: 'products' }, binaryColumns: [] },
  recipes: {
    foreignKeys: { product_id: 'products', variant_id: 'product_versions' },
    binaryColumns: []
  },
  recipe_ingredients: {
    foreignKeys: { recipe_id: 'recipes', ingredient_id: 'ingredients' },
    binaryColumns: []
  },
  costing_cost_categories: { foreignKeys: {}, binaryColumns: [] },
  costings: {
    foreignKeys: {
      product_id: 'products',
      variant_id: 'product_versions',
      recipe_id: 'recipes'
    },
    binaryColumns: []
  },
  costing_ingredient_snapshots: {
    foreignKeys: { costing_id: 'costings', ingredient_id: 'ingredients' },
    binaryColumns: []
  },
  costing_additional_cost_snapshots: {
    foreignKeys: { costing_id: 'costings', category_id: 'costing_cost_categories' },
    binaryColumns: []
  },
  costing_pricing_snapshots: {
    foreignKeys: { costing_id: 'costings' },
    binaryColumns: []
  },
  orders: { foreignKeys: {}, binaryColumns: [] },
  order_items: {
    foreignKeys: {
      order_id: 'orders',
      product_id: 'products',
      variant_id: 'product_versions',
      costing_id: 'costings'
    },
    binaryColumns: []
  }
});

const entityTypes = Object.freeze(Object.keys(entityDefinitions));

function assertEntityType(entityType) {
  if (!Object.hasOwn(entityDefinitions, entityType)) {
    throw new Error('The synchronized record type is not supported.');
  }
}

function getLocalId(database, entityType, syncId) {
  const row = database.prepare(
    `SELECT id FROM ${entityType} WHERE sync_id = ?`
  ).get(syncId);
  return row ? row.id : null;
}

function serializeRecord(database, entityType, syncId) {
  assertEntityType(entityType);
  const definition = entityDefinitions[entityType];
  const row = database.prepare(
    `SELECT * FROM ${entityType} WHERE sync_id = ?`
  ).get(syncId);
  if (!row) {
    throw new Error('The local record to synchronize no longer exists.');
  }

  const payload = { ...row };
  delete payload.id;
  delete payload.sync_id;
  for (const [column, referencedEntity] of Object.entries(definition.foreignKeys)) {
    const localId = payload[column];
    if (localId === null) {
      continue;
    }
    const referenced = database.prepare(
      `SELECT sync_id FROM ${referencedEntity} WHERE id = ?`
    ).get(localId);
    if (!referenced) {
      throw new Error('A synchronized record has a missing local relationship.');
    }
    payload[column] = referenced.sync_id;
  }
  for (const column of definition.binaryColumns) {
    if (payload[column] !== null) {
      payload[column] = Buffer.from(payload[column]).toString('base64');
    }
  }
  return payload;
}

function resolveForeignKey(database, referencedEntity, syncId) {
  if (syncId === null) {
    return null;
  }
  if (typeof syncId !== 'string' || syncId.length > 64) {
    throw new Error('A synchronized record has an invalid relationship identifier.');
  }
  const referenced = database.prepare(
    `SELECT id FROM ${referencedEntity} WHERE sync_id = ?`
  ).get(syncId);
  if (!referenced) {
    throw new Error('A synchronized record arrived before its related record.');
  }
  return referenced.id;
}

function decodeBinary(value) {
  if (value === null) {
    return null;
  }
  if (typeof value !== 'string' || !/^(?:[A-Za-z0-9+/]{4})*(?:[A-Za-z0-9+/]{2}==|[A-Za-z0-9+/]{3}=)?$/.test(value)) {
    throw new Error('A synchronized product image is invalid.');
  }
  return Buffer.from(value, 'base64');
}

function applyRemoteRecord(database, record) {
  assertEntityType(record.entity_type);
  if (typeof record.sync_id !== 'string' || record.sync_id.length > 64) {
    throw new Error('A synchronized record identifier is invalid.');
  }
  if (record.deleted) {
    database.prepare(
      `DELETE FROM ${record.entity_type} WHERE sync_id = ?`
    ).run(record.sync_id);
    return;
  }
  if (!record.payload || typeof record.payload !== 'object' || Array.isArray(record.payload)) {
    throw new Error('A synchronized record payload is invalid.');
  }

  const definition = entityDefinitions[record.entity_type];
  const columns = database.prepare(`PRAGMA table_info(${record.entity_type})`).all()
    .map((column) => column.name)
    .filter((column) => column !== 'id');
  const allowedColumns = new Set(columns);
  for (const column of Object.keys(record.payload)) {
    if (!allowedColumns.has(column) || column === 'sync_id') {
      throw new Error('A synchronized record contains an unsupported field.');
    }
  }

  const values = { ...record.payload, sync_id: record.sync_id };
  for (const [column, referencedEntity] of Object.entries(definition.foreignKeys)) {
    if (!Object.hasOwn(values, column)) {
      throw new Error('A synchronized record is missing a required relationship field.');
    }
    values[column] = resolveForeignKey(database, referencedEntity, values[column]);
  }
  for (const column of definition.binaryColumns) {
    if (Object.hasOwn(values, column)) {
      values[column] = decodeBinary(values[column]);
    }
  }

  const insertColumns = Object.keys(values);
  if (insertColumns.some((column) => !allowedColumns.has(column))) {
    throw new Error('A synchronized record contains an unsupported field.');
  }
  const updateColumns = insertColumns.filter((column) => column !== 'sync_id');
  const assignments = updateColumns.map((column) => `${column} = excluded.${column}`).join(', ');
  const placeholders = insertColumns.map(() => '?').join(', ');
  const updateClause = assignments
    ? `DO UPDATE SET ${assignments}`
    : 'DO NOTHING';
  database.prepare(`
    INSERT INTO ${record.entity_type} (${insertColumns.join(', ')})
    VALUES (${placeholders})
    ON CONFLICT(sync_id) ${updateClause}
  `).run(...insertColumns.map((column) => values[column]));
}

module.exports = {
  applyRemoteRecord,
  entityTypes,
  getLocalId,
  serializeRecord
};
const { Buffer } = require('buffer');

