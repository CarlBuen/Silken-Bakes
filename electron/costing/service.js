const { createHash } = require('node:crypto');
const {
  calculateCosting,
  calculateIngredientRequirements,
  marginComparisons
} = require('./calculations');
const { createCostingRepository } = require('./repository');
const {
  validateCostingCategory,
  validateCostingContext,
  validateCostingInput,
  validateId
} = require('./validation');

function createCostingService(database, { ingredients, products, recipes }) {
  const repository = createCostingRepository(database);

  function getSource(context, includeArchived = false) {
    const product = products.details(context.productId);
    if (!includeArchived && product.status !== 'active') {
      throw new Error('Archived products cannot be costed.');
    }

    const variant = context.variantId === null
      ? null
      : product.versions.find((item) => item.id === context.variantId);
    if (context.variantId !== null && !variant) {
      throw new Error('The selected version does not belong to this product.');
    }
    if (!includeArchived && variant && variant.status !== 'active') {
      throw new Error('Archived product versions cannot be costed.');
    }

    const recipe = recipes.getRecipeById(context.recipeId);
    if ((!includeArchived && recipe.status !== 'active') || recipe.productId !== product.id) {
      throw new Error('The selected recipe is not active for this product.');
    }
    if (recipe.variantId !== null && recipe.variantId !== context.variantId) {
      throw new Error('The selected recipe is assigned to a different product version.');
    }

    const ingredientById = new Map();
    for (const recipeIngredient of recipe.ingredients) {
      const current = ingredients.getById(recipeIngredient.ingredientId);
      ingredientById.set(current.id, current);
    }
    return { product, variant, recipe, ingredientById };
  }

  function fingerprint(source) {
    const data = {
      product: { id: source.product.id, name: source.product.name, status: source.product.status },
      variant: source.variant
        ? { id: source.variant.id, name: source.variant.name, status: source.variant.status }
        : null,
      recipe: {
        id: source.recipe.id,
        name: source.recipe.name,
        description: source.recipe.description,
        yieldQuantityMicros: source.recipe.yieldQuantityMicros,
        yieldUnit: source.recipe.yieldUnit,
        ingredients: source.recipe.ingredients.map((line) => {
          const ingredient = source.ingredientById.get(line.ingredientId);
          return {
            id: line.ingredientId,
            quantityMicros: line.quantityMicros,
            unit: line.unit,
            name: ingredient.name,
            status: ingredient.status,
            purchaseUnit: ingredient.purchaseUnit,
            purchaseQuantityMicros: ingredient.purchaseQuantityMicros,
            normalizedQuantityMicros: ingredient.normalizedQuantityMicros,
            purchasePriceCents: ingredient.purchasePriceCents,
            unitCostScaled: ingredient.unitCostScaled
          };
        })
      }
    };
    return createHash('sha256').update(JSON.stringify(data)).digest('hex');
  }

  function resolveAdditionalCostCategories(inputCosts) {
    return inputCosts.map((cost) => {
      const category = repository.getCategoryById(cost.categoryId);
      if (!category) {
        throw new Error('One or more selected cost categories no longer exist.');
      }
      return { ...cost, categoryName: category.name };
    });
  }

  function calculate(input) {
    const validated = validateCostingInput(input);
    const source = getSource(validated);
    const costs = resolveAdditionalCostCategories(validated.additionalCosts);
    const result = calculateCosting(source, costs, validated.pricing);
    const warnings = result.ingredients.flatMap((line) => {
      const lineWarnings = [];
      if (line.ingredientStatus === 'archived') {
        lineWarnings.push(`${line.ingredientName} is archived but remains in this recipe.`);
      }
      if (line.purchasePriceCents === 0) {
        lineWarnings.push(`${line.ingredientName} has a zero purchase price; confirm that it is intentional.`);
      }
      return lineWarnings;
    });
    return {
      ...result,
      sourceFingerprint: fingerprint(source),
      warnings,
      marginComparisons: marginComparisons(result.costPerUnitCents)
    };
  }

  function currentStatus(snapshot, source) {
    return snapshot.sourceFingerprint === fingerprint(source) ? 'costed' : 'needs_review';
  }

  function latestContext(productId, variantId, recipeId) {
    const latest = repository.latestByContext(productId, variantId, recipeId);
    if (!latest) {
      return null;
    }
    return repository.getSnapshot(latest.id);
  }

  return {
    listCategories(includeArchived = false) {
      if (typeof includeArchived !== 'boolean') {
        throw new Error('Cost category status filter is invalid.');
      }
      return repository.categories(includeArchived);
    },

    saveCategory(input) {
      const category = validateCostingCategory(input);
      return repository.transaction(() => {
        if (
          category.id !== null &&
          !repository.getCategoryById(category.id)
        ) {
          throw new Error('Cost category was not found.');
        }
        if (repository.findCategoryName(category.name, category.id) !== null) {
          throw new Error('A cost category with this name already exists.');
        }
        const id = category.id === null
          ? repository.insertCategory(category)
          : (repository.updateCategory(category.id, category), category.id);
        return repository.getCategoryById(id);
      });
    },

    setCategoryArchived(id, archived) {
      const categoryId = validateId(id, 'Cost category identifier');
      if (typeof archived !== 'boolean') {
        throw new Error('Cost category status change is invalid.');
      }
      return repository.transaction(() => {
        if (!repository.getCategoryById(categoryId)) {
          throw new Error('Cost category was not found.');
        }
        repository.setCategoryArchived(categoryId, archived);
        return repository.getCategoryById(categoryId);
      });
    },

    preview(input) {
      return calculate(input);
    },

    calculateIngredientRequirements(input) {
      const context = validateCostingContext(input);
      const orderCount = input.orderCount;
      const piecesPerOrder = input.piecesPerOrder;
      const source = getSource(context);
      return {
        productName: source.product.name,
        variantName: source.variant ? source.variant.name : null,
        recipeName: source.recipe.name,
        ...calculateIngredientRequirements(source.recipe, orderCount, piecesPerOrder)
      };
    },

    save(input) {
      const validated = validateCostingInput(input);
      const source = getSource(validated);
      const sourceFingerprint = fingerprint(source);
      const costs = resolveAdditionalCostCategories(validated.additionalCosts);
      const result = calculateCosting(source, costs, validated.pricing);
      const saved = repository.transaction(() =>
        repository.saveSnapshot(source, sourceFingerprint, result)
      );
      const warnings = result.ingredients.flatMap((line) => {
        const lineWarnings = [];
        if (line.ingredientStatus === 'archived') {
          lineWarnings.push(`${line.ingredientName} is archived but remains in this recipe.`);
        }
        if (line.purchasePriceCents === 0) {
          lineWarnings.push(`${line.ingredientName} has a zero purchase price; confirm that it is intentional.`);
        }
        return lineWarnings;
      });
      return {
        ...result,
        ...saved,
        pricing: saved.pricing,
        warnings,
        marginComparisons: marginComparisons(result.costPerUnitCents)
      };
    },

    overview() {
      const catalog = recipes.getCostingCatalog();
      const rows = [];
      for (const product of catalog) {
        const variants = product.versions.length > 0 ? product.versions : [null];
        for (const variant of variants) {
          const applicableRecipes = product.recipes.filter((recipe) =>
            recipe.variantId === null || recipe.variantId === (variant ? variant.id : null)
          );
          const recipeOptions = applicableRecipes.length > 0 ? applicableRecipes : [null];
          for (const recipe of recipeOptions) {
            if (!recipe) {
              rows.push({
                productId: product.id,
                productName: product.name,
                variantId: variant ? variant.id : null,
                variantName: variant ? variant.name : null,
                recipeId: null,
                recipeName: null,
                status: 'not_costed',
                latestCosting: null
              });
              continue;
            }
            const context = {
              productId: product.id,
              variantId: variant ? variant.id : null,
              recipeId: recipe.id
            };
            const latest = latestContext(context.productId, context.variantId, context.recipeId);
            let source;
            let status;
            let reason = null;
            try {
              source = getSource(context);
              status = latest ? currentStatus(latest, source) : 'not_costed';
            } catch (error) {
              status = 'needs_attention';
              reason = error.message || 'Costing inputs are unavailable.';
            }
            rows.push({
              productId: product.id,
              productName: product.name,
              variantId: context.variantId,
              variantName: variant ? variant.name : null,
              recipeId: recipe.id,
              recipeName: recipe.name,
              status,
              reason,
              latestCosting: latest
                && status !== 'needs_attention'
                ? {
                    id: latest.id,
                    createdAt: latest.createdAt,
                    totalProductionCostCents: latest.totalProductionCostCents,
                    costPerUnitCents: latest.costPerUnitCents,
                    sellingPriceCents: latest.pricing.sellingPriceCents
                  }
                : null
            });
          }
        }
      }

      const statesByProduct = new Map();
      for (const row of rows) {
        if (!statesByProduct.has(row.productId)) {
          statesByProduct.set(row.productId, []);
        }
        statesByProduct.get(row.productId).push(row.status);
      }
      let costedProductCount = 0;
      let needsReviewProductCount = 0;
      let notCostedProductCount = 0;
      let needsAttentionProductCount = 0;
      for (const states of statesByProduct.values()) {
        if (states.includes('needs_attention')) {
          needsAttentionProductCount += 1;
        } else if (states.includes('needs_review')) {
          needsReviewProductCount += 1;
        } else if (states.every((status) => status === 'costed')) {
          costedProductCount += 1;
        } else {
          notCostedProductCount += 1;
        }
      }
      return {
        productCount: catalog.length,
        costedProductCount,
        needsReviewProductCount,
        notCostedProductCount,
        needsAttentionProductCount,
        rows
      };
    },

    orderPriceOptions() {
      return this.overview().rows.flatMap((row) => {
        if (!row.latestCosting) {
          return [];
        }
        return [{
          productId: row.productId,
          productName: row.productName,
          variantId: row.variantId,
          variantName: row.variantName,
          recipeId: row.recipeId,
          recipeName: row.recipeName,
          costingId: row.latestCosting.id,
          sellingPriceCents: row.latestCosting.sellingPriceCents,
          costPerUnitCents: row.latestCosting.costPerUnitCents,
          createdAt: row.latestCosting.createdAt,
          status: row.status
        }];
      });
    },

    history(input) {
      const context = validateCostingContext(input);
      const snapshots = repository.historyByContext(
        context.productId,
        context.variantId,
        context.recipeId
      );
      if (snapshots.length === 0) {
        return [];
      }

      let currentFingerprint = null;
      let sourceWarning = null;
      try {
        currentFingerprint = fingerprint(getSource(context, true));
      } catch (error) {
        sourceWarning = error.message || 'Current source data is unavailable for comparison.';
      }
      return snapshots.map((snapshot) => ({
        ...snapshot,
        status: currentFingerprint === snapshot.sourceFingerprint ? 'current' : 'historical',
        sourceWarning
      }));
    },

    getSnapshot(id) {
      const snapshot = repository.getSnapshot(validateId(id, 'Costing identifier'));
      if (!snapshot) {
        throw new Error('Costing record was not found.');
      }
      return snapshot;
    }
  };
}

module.exports = { createCostingService };
