const ingredientSelect = `
  SELECT
    id,
    name,
    category,
    purchase_quantity_micros AS purchaseQuantityMicros,
    purchase_unit AS purchaseUnit,
    normalized_quantity_micros AS normalizedQuantityMicros,
    purchase_price_cents AS purchasePriceCents,
    unit_cost_scaled AS unitCostScaled,
    supplier,
    notes,
    CASE archived WHEN 1 THEN 'archived' ELSE 'active' END AS status,
    created_at AS createdAt,
    updated_at AS updatedAt,
    purchase_updated_at AS purchaseUpdatedAt
  FROM ingredients
`;

const sortExpressions = Object.freeze({
  name: 'name COLLATE NOCASE',
  category: 'category COLLATE NOCASE',
  purchaseSize: 'normalized_quantity_micros',
  purchasePrice: 'purchase_price_cents',
  unitCost: 'unit_cost_scaled',
  supplier: 'supplier COLLATE NOCASE',
  status: 'archived',
  updatedAt: 'updated_at'
});

function escapeLike(value) {
  return value.replace(/[\\%_]/g, '\\$&');
}

function createIngredientRepository(database) {
  function getById(id) {
    const row = database.prepare(`${ingredientSelect} WHERE id = ?`).get(id);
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

    insertIngredient(ingredient) {
      const result = database.prepare(`
        INSERT INTO ingredients (
          name,
          category,
          purchase_quantity_micros,
          purchase_unit,
          normalized_quantity_micros,
          purchase_price_cents,
          unit_cost_scaled,
          supplier,
          notes
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
      `).run(
        ingredient.name,
        ingredient.category,
        ingredient.purchaseQuantityMicros,
        ingredient.purchaseUnit,
        ingredient.normalizedQuantityMicros,
        ingredient.purchasePriceCents,
        ingredient.unitCostScaled,
        ingredient.supplier,
        ingredient.notes
      );

      return Number(result.lastInsertRowid);
    },

    updateIngredient(id, ingredient, purchaseChanged) {
      database.prepare(`
        UPDATE ingredients
        SET
          name = ?,
          category = ?,
          purchase_quantity_micros = ?,
          purchase_unit = ?,
          normalized_quantity_micros = ?,
          purchase_price_cents = ?,
          unit_cost_scaled = ?,
          supplier = ?,
          notes = ?,
          updated_at = datetime('now'),
          purchase_updated_at = CASE
            WHEN ? = 1 THEN datetime('now')
            ELSE purchase_updated_at
          END
        WHERE id = ?
      `).run(
        ingredient.name,
        ingredient.category,
        ingredient.purchaseQuantityMicros,
        ingredient.purchaseUnit,
        ingredient.normalizedQuantityMicros,
        ingredient.purchasePriceCents,
        ingredient.unitCostScaled,
        ingredient.supplier,
        ingredient.notes,
        purchaseChanged ? 1 : 0,
        id
      );
    },

    getById,

    hasRecipeReferences(ingredientId) {
      return Boolean(database.prepare(`
        SELECT 1 FROM recipe_ingredients WHERE ingredient_id = ? LIMIT 1
      `).get(ingredientId));
    },

    list(filters) {
      const conditions = [];
      const parameters = [];

      if (filters.status !== 'all') {
        conditions.push('archived = ?');
        parameters.push(filters.status === 'archived' ? 1 : 0);
      }
      if (filters.category) {
        conditions.push('category = ? COLLATE NOCASE');
        parameters.push(filters.category);
      }
      if (filters.search) {
        const search = `%${escapeLike(filters.search)}%`;
        conditions.push(`(
          name LIKE ? ESCAPE '\\' COLLATE NOCASE OR
          category LIKE ? ESCAPE '\\' COLLATE NOCASE OR
          supplier LIKE ? ESCAPE '\\' COLLATE NOCASE
        )`);
        parameters.push(search, search, search);
      }

      const whereClause = conditions.length ? `WHERE ${conditions.join(' AND ')}` : '';
      const sortExpression = sortExpressions[filters.sortBy];
      const direction = filters.sortDirection.toUpperCase();
      const rows = database.prepare(`
        ${ingredientSelect}
        ${whereClause}
        ORDER BY ${sortExpression} ${direction}, id ASC
      `).all(...parameters);

      return rows.map((row) => ({ ...row }));
    },

    summary() {
      const summary = database.prepare(`
        SELECT
          COUNT(*) FILTER (WHERE archived = 0) AS activeCount,
          COUNT(*) FILTER (WHERE archived = 1) AS archivedCount,
          COUNT(DISTINCT category COLLATE NOCASE) AS categoryCount
        FROM ingredients
      `).get();
      return {
        activeCount: summary.activeCount,
        archivedCount: summary.archivedCount,
        categoryCount: summary.categoryCount
      };
    },

    categories() {
      return database.prepare(`
        SELECT DISTINCT category COLLATE NOCASE AS category
        FROM ingredients
        ORDER BY category COLLATE NOCASE
      `).all().map((row) => row.category);
    },

    addPriceHistory(ingredientId, ingredient) {
      database.prepare(`
        INSERT INTO ingredient_price_history (
          ingredient_id,
          previous_purchase_quantity_micros,
          previous_purchase_unit,
          previous_normalized_quantity_micros,
          previous_purchase_price_cents,
          previous_unit_cost_scaled
        ) VALUES (?, ?, ?, ?, ?, ?)
      `).run(
        ingredientId,
        ingredient.purchaseQuantityMicros,
        ingredient.purchaseUnit,
        ingredient.normalizedQuantityMicros,
        ingredient.purchasePriceCents,
        ingredient.unitCostScaled
      );
    },

    priceHistory(ingredientId) {
      return database.prepare(`
        SELECT
          id,
          previous_purchase_quantity_micros AS purchaseQuantityMicros,
          previous_purchase_unit AS purchaseUnit,
          previous_normalized_quantity_micros AS normalizedQuantityMicros,
          previous_purchase_price_cents AS purchasePriceCents,
          previous_unit_cost_scaled AS unitCostScaled,
          changed_at AS changedAt
        FROM ingredient_price_history
        WHERE ingredient_id = ?
        ORDER BY changed_at DESC, id DESC
      `).all(ingredientId).map((row) => ({ ...row }));
    },

    setArchived(id, archived) {
      database.prepare(`
        UPDATE ingredients
        SET archived = ?, updated_at = datetime('now')
        WHERE id = ?
      `).run(archived ? 1 : 0, id);
    }
  };
}

module.exports = { createIngredientRepository };
