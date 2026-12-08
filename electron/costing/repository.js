function createCostingRepository(database) {
  function getCategoryById(id) {
    const row = database.prepare(`
      SELECT id, name, archived, created_at AS createdAt, updated_at AS updatedAt
      FROM costing_cost_categories
      WHERE id = ?
    `).get(id);
    return row ? { ...row, status: row.archived ? 'archived' : 'active' } : null;
  }

  function getSnapshot(id) {
    const row = database.prepare(`
      SELECT
        id,
        product_id AS productId,
        variant_id AS variantId,
        recipe_id AS recipeId,
        product_name_snapshot AS productName,
        variant_name_snapshot AS variantName,
        recipe_name_snapshot AS recipeName,
        yield_quantity_micros AS yieldQuantityMicros,
        yield_unit AS yieldUnit,
        total_ingredient_cost_cents AS totalIngredientCostCents,
        total_additional_cost_cents AS totalAdditionalCostCents,
        total_production_cost_cents AS totalProductionCostCents,
        cost_per_unit_cents AS costPerUnitCents,
        source_fingerprint AS sourceFingerprint,
        created_at AS createdAt
      FROM costings
      WHERE id = ?
    `).get(id);
    if (!row) {
      return null;
    }

    const ingredients = database.prepare(`
      SELECT
        id,
        ingredient_id AS ingredientId,
        ingredient_name_snapshot AS ingredientName,
        quantity_micros AS quantityMicros,
        unit,
        normalized_quantity_micros AS normalizedQuantityMicros,
        base_unit AS baseUnit,
        purchase_quantity_micros AS purchaseQuantityMicros,
        purchase_unit AS purchaseUnit,
        purchase_price_cents AS purchasePriceCents,
        normalized_purchase_quantity_micros AS normalizedPurchaseQuantityMicros,
        unit_cost_scaled AS unitCostScaled,
        line_cost_cents AS lineCostCents,
        ingredient_status_snapshot AS ingredientStatus
      FROM costing_ingredient_snapshots
      WHERE costing_id = ?
      ORDER BY id
    `).all(id).map((item) => ({ ...item }));

    const additionalCosts = database.prepare(`
      SELECT
        id,
        category_id AS categoryId,
        category_name_snapshot AS categoryName,
        name,
        application_method AS applicationMethod,
        amount_cents AS amountCents,
        percentage_bps AS percentageBps,
        percentage_basis AS percentageBasis,
        calculated_amount_cents AS calculatedAmountCents,
        notes
      FROM costing_additional_cost_snapshots
      WHERE costing_id = ?
      ORDER BY id
    `).all(id).map((item) => ({ ...item }));

    const pricing = database.prepare(`
      SELECT
        pricing_method AS method,
        input_percentage_bps AS inputPercentageBps,
        manual_price_cents AS manualPriceCents,
        suggested_price_cents AS suggestedPriceCents,
        rounding_method AS roundingMethod,
        selling_price_cents AS sellingPriceCents,
        profit_per_unit_cents AS profitPerUnitCents,
        profit_per_batch_cents AS profitPerBatchCents,
        margin_bps AS marginBps,
        markup_bps AS markupBps
      FROM costing_pricing_snapshots
      WHERE costing_id = ?
    `).get(id);

    return {
      ...row,
      ingredients,
      additionalCosts,
      pricing: pricing ? { ...pricing } : null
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

    categories(includeArchived = false) {
      const where = includeArchived ? '' : 'WHERE archived = 0';
      return database.prepare(`
        SELECT id, name, archived, created_at AS createdAt, updated_at AS updatedAt
        FROM costing_cost_categories
        ${where}
        ORDER BY archived ASC, name COLLATE NOCASE
      `).all().map((row) => ({ ...row, status: row.archived ? 'archived' : 'active' }));
    },

    getCategoryById,

    findCategoryName(name, excludedId = null) {
      const row = excludedId === null
        ? database.prepare(`
          SELECT id FROM costing_cost_categories WHERE name = ? COLLATE NOCASE
        `).get(name)
        : database.prepare(`
          SELECT id FROM costing_cost_categories
          WHERE name = ? COLLATE NOCASE AND id != ?
        `).get(name, excludedId);
      return row ? row.id : null;
    },

    insertCategory(category) {
      const result = database.prepare(`
        INSERT INTO costing_cost_categories (name) VALUES (?)
      `).run(category.name);
      return Number(result.lastInsertRowid);
    },

    updateCategory(id, category) {
      database.prepare(`
        UPDATE costing_cost_categories
        SET name = ?, updated_at = datetime('now')
        WHERE id = ?
      `).run(category.name, id);
    },

    setCategoryArchived(id, archived) {
      database.prepare(`
        UPDATE costing_cost_categories
        SET archived = ?, updated_at = datetime('now')
        WHERE id = ?
      `).run(archived ? 1 : 0, id);
    },

    latestByContext(productId, variantId, recipeId) {
      const row = database.prepare(`
        SELECT
          id,
          product_id AS productId,
          variant_id AS variantId,
          recipe_id AS recipeId,
          product_name_snapshot AS productName,
          variant_name_snapshot AS variantName,
          recipe_name_snapshot AS recipeName,
          total_ingredient_cost_cents AS totalIngredientCostCents,
          total_additional_cost_cents AS totalAdditionalCostCents,
          total_production_cost_cents AS totalProductionCostCents,
          cost_per_unit_cents AS costPerUnitCents,
          source_fingerprint AS sourceFingerprint,
          created_at AS createdAt
        FROM costings
        WHERE product_id = ? AND variant_id IS ? AND recipe_id = ?
        ORDER BY created_at DESC, id DESC
        LIMIT 1
      `).get(productId, variantId, recipeId);
      return row ? { ...row } : null;
    },

    historyByContext(productId, variantId, recipeId) {
      return database.prepare(`
        SELECT id
        FROM costings
        WHERE product_id = ? AND variant_id IS ? AND recipe_id = ?
        ORDER BY created_at DESC, id DESC
      `).all(productId, variantId, recipeId)
        .map((row) => getSnapshot(row.id));
    },

    getSnapshot,

    saveSnapshot(source, sourceFingerprint, costing) {
      const result = database.prepare(`
        INSERT INTO costings (
          product_id, variant_id, recipe_id, product_name_snapshot,
          variant_name_snapshot, recipe_name_snapshot, yield_quantity_micros,
          yield_unit, total_ingredient_cost_cents, total_additional_cost_cents,
          total_production_cost_cents, cost_per_unit_cents, source_fingerprint
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      `).run(
        source.product.id,
        source.variant ? source.variant.id : null,
        source.recipe.id,
        source.product.name,
        source.variant ? source.variant.name : null,
        source.recipe.name,
        source.recipe.yieldQuantityMicros,
        source.recipe.yieldUnit,
        costing.totalIngredientCostCents,
        costing.totalAdditionalCostCents,
        costing.totalProductionCostCents,
        costing.costPerUnitCents,
        sourceFingerprint
      );
      const costingId = Number(result.lastInsertRowid);

      const insertIngredient = database.prepare(`
        INSERT INTO costing_ingredient_snapshots (
          costing_id, ingredient_id, ingredient_name_snapshot, quantity_micros,
          unit, normalized_quantity_micros, base_unit, purchase_quantity_micros,
          purchase_unit, purchase_price_cents, normalized_purchase_quantity_micros,
          unit_cost_scaled, line_cost_cents, ingredient_status_snapshot
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      `);
      for (const ingredient of costing.ingredients) {
        insertIngredient.run(
          costingId,
          ingredient.ingredientId,
          ingredient.ingredientName,
          ingredient.quantityMicros,
          ingredient.unit,
          ingredient.normalizedQuantityMicros,
          ingredient.baseUnit,
          ingredient.purchaseQuantityMicros,
          ingredient.purchaseUnit,
          ingredient.purchasePriceCents,
          ingredient.normalizedPurchaseQuantityMicros,
          ingredient.unitCostScaled,
          ingredient.lineCostCents,
          ingredient.ingredientStatus
        );
      }

      const insertCost = database.prepare(`
        INSERT INTO costing_additional_cost_snapshots (
          costing_id, category_id, category_name_snapshot, name,
          application_method, amount_cents, percentage_bps, percentage_basis,
          calculated_amount_cents, notes
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      `);
      for (const cost of costing.additionalCosts) {
        insertCost.run(
          costingId,
          cost.categoryId,
          cost.categoryName,
          cost.name,
          cost.applicationMethod,
          cost.amountCents,
          cost.percentageBps,
          cost.percentageBasis,
          cost.calculatedAmountCents,
          cost.notes
        );
      }

      const pricing = costing.pricing;
      database.prepare(`
        INSERT INTO costing_pricing_snapshots (
          costing_id, pricing_method, input_percentage_bps, manual_price_cents,
          suggested_price_cents, rounding_method, selling_price_cents,
          profit_per_unit_cents, profit_per_batch_cents, margin_bps, markup_bps
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      `).run(
        costingId,
        pricing.pricingMethod,
        pricing.inputPercentageBps,
        pricing.manualPriceCents,
        pricing.suggestedPriceCents,
        pricing.roundingMethod,
        pricing.sellingPriceCents,
        pricing.profitPerUnitCents,
        pricing.profitPerBatchCents,
        pricing.marginBps,
        pricing.markupBps
      );
      return getSnapshot(costingId);
    }
  };
}

module.exports = { createCostingRepository };
