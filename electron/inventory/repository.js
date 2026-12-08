const inventorySelect = `
  SELECT
    it.id,
    it.ingredient_id AS ingredientId,
    i.name AS ingredientName,
    it.type,
    it.quantity_micros AS quantityMicros,
    it.unit,
    it.reference_type AS referenceType,
    it.reference_id AS referenceId,
    it.notes,
    it.created_at AS createdAt
  FROM inventory_transactions it
  JOIN ingredients i ON i.id = it.ingredient_id
`;

const sortExpressions = Object.freeze({
  ingredient: 'i.name COLLATE NOCASE',
  type: 'it.type',
  quantity: 'it.quantity_micros',
  createdAt: 'it.created_at',
  referenceType: 'it.reference_type'
});

function escapeLike(value) {
  return value.replace(/[\\%_]/g, '\\$&');
}

function createInventoryRepository(database) {
  function getById(id) {
    const row = database.prepare(`${inventorySelect} WHERE it.id = ?`).get(id);
    return row ? { ...row } : null;
  }

  return {
    transaction(callback) {
      database.exec('BEGIN IMMEDIATE');
      try {
        const result = callback();
        database.exec('COMMIT');
        return result;
      } catch (error) {
        database.exec('ROLLBACK');
        throw error;
      }
    },

    insertTransaction(transaction) {
      const result = database.prepare(`
        INSERT INTO inventory_transactions (
          ingredient_id, type, quantity_micros, unit,
          reference_type, reference_id, notes
        ) VALUES (?, ?, ?, ?, ?, ?, ?)
      `).run(
        transaction.ingredientId,
        transaction.type,
        transaction.quantityMicros,
        transaction.unit,
        transaction.referenceType,
        transaction.referenceId,
        transaction.notes
      );
      return Number(result.lastInsertRowid);
    },

    getById,

    list(filters) {
      const conditions = [];
      const parameters = [];

      if (filters.status !== 'all') {
        conditions.push('it.type = ?');
        parameters.push(filters.status);
      }
      if (filters.search) {
        const search = `%${escapeLike(filters.search)}%`;
        conditions.push(`(
          i.name LIKE ? ESCAPE '\\' COLLATE NOCASE OR
          it.type LIKE ? ESCAPE '\\' COLLATE NOCASE OR
          it.notes LIKE ? ESCAPE '\\' COLLATE NOCASE
        )`);
        parameters.push(search, search, search);
      }

      const whereClause = conditions.length ? `WHERE ${conditions.join(' AND ')}` : '';
      const sortExpression = sortExpressions[filters.sortBy];
      const direction = filters.sortDirection.toUpperCase();
      const rows = database.prepare(`
        ${inventorySelect}
        ${whereClause}
        ORDER BY ${sortExpression} ${direction}, it.id ASC
      `).all(...parameters);

      return rows.map((row) => ({ ...row }));
    },

    summary() {
      const stockLevels = database.prepare(`
        SELECT * FROM inventory_stock_levels
      `).all();

      const totalTransactions = database.prepare(`
        SELECT COUNT(*) AS count FROM inventory_transactions
      `).get().count;

      const stockIn = database.prepare(`
        SELECT COALESCE(SUM(quantity_micros), 0) AS total
        FROM inventory_transactions WHERE type = 'stock_in'
      `).get().total;

      const stockOut = database.prepare(`
        SELECT COALESCE(SUM(quantity_micros), 0) AS total
        FROM inventory_transactions
        WHERE type IN ('stock_out', 'waste', 'recipe_usage')
      `).get().total;

      const lowStockItems = stockLevels.filter(
        (item) => item.current_stock_micros <= 0
      );

      return {
        totalTransactions,
        totalStockInMicros: stockIn,
        totalStockOutMicros: stockOut,
        lowStockCount: lowStockItems.length,
        stockLevels
      };
    },

    stockLevels() {
      return database.prepare(`SELECT * FROM inventory_stock_levels ORDER BY ingredient_name COLLATE NOCASE`).all().map((row) => ({ ...row }));
    },

    recentTransactions(limit = 20) {
      return database.prepare(`
        ${inventorySelect}
        ORDER BY it.created_at DESC, it.id DESC
        LIMIT ?
      `).all(limit).map((row) => ({ ...row }));
    },

    transactionsByIngredient(ingredientId) {
      return database.prepare(`
        ${inventorySelect}
        WHERE it.ingredient_id = ?
        ORDER BY it.created_at DESC, it.id DESC
      `).all(ingredientId).map((row) => ({ ...row }));
    }
  };
}

module.exports = { createInventoryRepository };