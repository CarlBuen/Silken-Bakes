function escapeLike(value) {
  return value.replace(/[\\%_]/g, '\\$&');
}

const recipeSelect = `
  SELECT
    r.id,
    r.product_id AS productId,
    p.name AS productName,
    r.variant_id AS variantId,
    v.name AS variantName,
    r.name,
    r.description,
    r.yield_quantity_micros AS yieldQuantityMicros,
    r.yield_unit AS yieldUnit,
    r.preparation_notes AS preparationNotes,
    (SELECT COUNT(*) FROM recipe_ingredients ri WHERE ri.recipe_id = r.id) AS ingredientCount,
    CASE r.archived WHEN 1 THEN 'archived' ELSE 'active' END AS status,
    r.created_at AS createdAt,
    r.updated_at AS updatedAt
  FROM recipes r
  JOIN products p ON p.id = r.product_id
  LEFT JOIN product_versions v
    ON v.id = r.variant_id AND v.product_id = r.product_id
`;

function createRecipeRepository(database) {
  function getRecipeById(id) {
    const row = database.prepare(`${recipeSelect} WHERE r.id = ?`).get(id);
    if (!row) {
      return null;
    }
    return {
      ...row,
      ingredients: database.prepare(`
        SELECT
          ri.id,
          ri.ingredient_id AS ingredientId,
          i.name AS ingredientName,
          i.category AS ingredientCategory,
          i.purchase_unit AS purchaseUnit,
          CASE i.archived WHEN 1 THEN 'archived' ELSE 'active' END AS ingredientStatus,
          ri.quantity_micros AS quantityMicros,
          ri.unit,
          ri.created_at AS createdAt,
          ri.updated_at AS updatedAt
        FROM recipe_ingredients ri
        JOIN ingredients i ON i.id = ri.ingredient_id
        WHERE ri.recipe_id = ?
        ORDER BY ri.id
      `).all(id).map((ingredient) => ({ ...ingredient }))
    };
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

    productExists(productId) {
      return Boolean(database.prepare('SELECT 1 FROM products WHERE id = ?').get(productId));
    },

    versionExists(productId, versionId) {
      return Boolean(database.prepare(`
        SELECT 1 FROM product_versions WHERE product_id = ? AND id = ?
      `).get(productId, versionId));
    },

    ingredientsByIds(ingredientIds) {
      if (ingredientIds.length === 0) {
        return [];
      }
      const placeholders = ingredientIds.map(() => '?').join(', ');
      return database.prepare(`
        SELECT id, archived, purchase_unit AS purchaseUnit
        FROM ingredients
        WHERE id IN (${placeholders})
      `).all(...ingredientIds).map((row) => ({ ...row }));
    },

    insertRecipe(productId, variantId, recipe) {
      const result = database.prepare(`
        INSERT INTO recipes (
          product_id, variant_id, name, description, yield_quantity_micros,
          yield_unit, preparation_notes
        ) VALUES (?, ?, ?, ?, ?, ?, ?)
      `).run(
        productId,
        variantId,
        recipe.name,
        recipe.description,
        recipe.yieldQuantityMicros,
        recipe.yieldUnit,
        recipe.preparationNotes
      );
      return Number(result.lastInsertRowid);
    },

    updateRecipe(id, productId, variantId, recipe) {
      database.prepare(`
        UPDATE recipes
        SET product_id = ?, variant_id = ?, name = ?, description = ?,
            yield_quantity_micros = ?, yield_unit = ?, preparation_notes = ?,
            updated_at = datetime('now')
        WHERE id = ?
      `).run(
        productId,
        variantId,
        recipe.name,
        recipe.description,
        recipe.yieldQuantityMicros,
        recipe.yieldUnit,
        recipe.preparationNotes,
        id
      );
    },

    replaceRecipeIngredients(recipeId, ingredients) {
      database.prepare('DELETE FROM recipe_ingredients WHERE recipe_id = ?').run(recipeId);
      const insert = database.prepare(`
        INSERT INTO recipe_ingredients (recipe_id, ingredient_id, quantity_micros, unit)
        VALUES (?, ?, ?, ?)
      `);
      for (const ingredient of ingredients) {
        insert.run(recipeId, ingredient.ingredientId, ingredient.quantityMicros, ingredient.unit);
      }
    },

    list(filters) {
      const conditions = [];
      const parameters = [];
      if (filters.status !== 'all') {
        conditions.push('r.archived = ?');
        parameters.push(filters.status === 'archived' ? 1 : 0);
      }
      if (filters.productId !== null) {
        conditions.push('r.product_id = ?');
        parameters.push(filters.productId);
      }
      if (filters.variantId !== null) {
        conditions.push('r.variant_id = ?');
        parameters.push(filters.variantId);
      }
      if (filters.search) {
        const search = `%${escapeLike(filters.search)}%`;
        conditions.push(`(
          r.name LIKE ? ESCAPE '\\' COLLATE NOCASE OR
          p.name LIKE ? ESCAPE '\\' COLLATE NOCASE OR
          COALESCE(v.name, '') LIKE ? ESCAPE '\\' COLLATE NOCASE OR
          r.description LIKE ? ESCAPE '\\' COLLATE NOCASE
        )`);
        parameters.push(search, search, search, search);
      }
      const where = conditions.length ? `WHERE ${conditions.join(' AND ')}` : '';
      return database.prepare(`
        ${recipeSelect}
        ${where}
        ORDER BY r.archived ASC, r.name COLLATE NOCASE ASC, r.id ASC
      `).all(...parameters).map((row) => ({ ...row }));
    },

    getRecipeById,

    getRecipesByProduct(productId) {
      return database.prepare(`
        ${recipeSelect}
        WHERE r.product_id = ?
        ORDER BY r.archived ASC, r.name COLLATE NOCASE ASC, r.id ASC
      `).all(productId).map((row) => ({ ...row }));
    },

    setArchived(id, archived) {
      database.prepare(`
        UPDATE recipes SET archived = ?, updated_at = datetime('now') WHERE id = ?
      `).run(archived ? 1 : 0, id);
    },

    ingredientOptions(search) {
      const conditions = ['archived = 0'];
      const parameters = [];
      if (search) {
        const pattern = `%${escapeLike(search)}%`;
        conditions.push(`(
          name LIKE ? ESCAPE '\\' COLLATE NOCASE OR
          category LIKE ? ESCAPE '\\' COLLATE NOCASE
        )`);
        parameters.push(pattern, pattern);
      }
      return database.prepare(`
        SELECT id, name, category, purchase_unit AS purchaseUnit
        FROM ingredients
        WHERE ${conditions.join(' AND ')}
        ORDER BY name COLLATE NOCASE
        LIMIT 100
      `).all(...parameters).map((row) => ({ ...row }));
    },

    products() {
      return database.prepare(`
        SELECT
          p.id,
          p.name,
          c.name AS category,
          p.description,
          CASE WHEN p.image_data IS NULL THEN 0 ELSE 1 END AS hasImage,
          p.created_at AS createdAt,
          p.updated_at AS updatedAt
        FROM products p
        JOIN product_categories c ON c.id = p.category_id
        WHERE p.archived = 0
        ORDER BY p.name COLLATE NOCASE
      `).all().map((row) => ({ ...row }));
    },

    productVersions(productId, includeArchived = false) {
      const statusFilter = includeArchived ? '' : 'AND archived = 0';
      return database.prepare(`
        SELECT
          id,
          name,
          size_description AS sizeDescription,
          CASE archived WHEN 1 THEN 'archived' ELSE 'active' END AS status
        FROM product_versions
        WHERE product_id = ? ${statusFilter}
        ORDER BY name COLLATE NOCASE
      `).all(productId).map((row) => ({ ...row }));
    }
  };
}

module.exports = { createRecipeRepository };
