const { measurementUnits, normalizeQuantity } = require('../ingredients/calculations');
const { createRecipeRepository } = require('./repository');
const {
  validateArchiveStatus,
  validateId,
  validateRecipeFilters,
  validateRecipeInput
} = require('./validation');

function createRecipeService(database) {
  const repository = createRecipeRepository(database);

  function getRecipeOrThrow(id) {
    const recipe = repository.getRecipeById(id);
    if (!recipe) {
      throw new Error('Recipe was not found.');
    }
    return recipe;
  }

  function normalizeIngredientOptions(rows) {
    return rows.map((ingredient) => {
      const measurement = measurementUnits[ingredient.purchaseUnit];
      const availableUnits = Object.entries(measurementUnits)
        .filter(([, unit]) => unit.group === measurement.group)
        .map(([unit]) => unit);
      return {
        ...ingredient,
        measurementGroup: measurement.group,
        baseUnit: measurement.baseUnit,
        availableUnits
      };
    });
  }

  function addRecipeIngredientUnits(recipe) {
    if (!recipe) {
      return null;
    }
    return {
      ...recipe,
      ingredients: recipe.ingredients.map((ingredient) => {
        const measurement = measurementUnits[ingredient.purchaseUnit];
        const normalized = normalizeQuantity(ingredient.quantityMicros, ingredient.unit);
        return {
          ...ingredient,
          measurementGroup: measurement.group,
          baseUnit: normalized.baseUnit,
          normalizedQuantityMicros: normalized.normalizedQuantityMicros,
          availableUnits: Object.entries(measurementUnits)
            .filter(([, unit]) => unit.group === measurement.group)
            .map(([unit]) => unit)
        };
      })
    };
  }

  return {
    list(filters) {
      return repository.list(validateRecipeFilters(filters));
    },

    getRecipeById(id) {
      return addRecipeIngredientUnits(getRecipeOrThrow(validateId(id, 'Recipe identifier')));
    },

    getRecipesByProduct(productId) {
      return repository.getRecipesByProduct(validateId(productId, 'Product identifier'));
    },

    getRecipeIngredients(recipeId) {
      const id = validateId(recipeId, 'Recipe identifier');
      const recipe = repository.getRecipeById(id);
      if (!recipe) {
        throw new Error('Recipe was not found.');
      }
      return addRecipeIngredientUnits(recipe).ingredients;
    },

    save(input) {
      if (!input || typeof input !== 'object' || Array.isArray(input)) {
        throw new Error('Recipe details are required.');
      }
      const productId = validateId(input.productId, 'Product identifier');
      const variantId = input.variantId === undefined || input.variantId === null || input.variantId === ''
        ? null
        : validateId(input.variantId, 'Product version identifier');
      const recipeId = input.id === undefined || input.id === null || input.id === ''
        ? null
        : validateId(input.id, 'Recipe identifier');
      const recipe = validateRecipeInput(input);

      return repository.transaction(() => {
        if (!repository.productExists(productId)) {
          throw new Error('Product was not found.');
        }
        if (variantId !== null && !repository.versionExists(productId, variantId)) {
          throw new Error('The selected version does not belong to this product.');
        }
        const existingRecipe = recipeId === null ? null : repository.getRecipeById(recipeId);
        if (recipeId !== null && !existingRecipe) {
          throw new Error('Recipe was not found.');
        }

        const ingredientIds = recipe.ingredients.map((item) => item.ingredientId);
        const referencedIngredients = repository.ingredientsByIds(ingredientIds);
        if (referencedIngredients.length !== ingredientIds.length) {
          throw new Error('One or more selected ingredients no longer exist.');
        }
        const ingredientById = new Map(referencedIngredients.map((item) => [item.id, item]));
        const existingIngredientIds = new Set(
          existingRecipe ? existingRecipe.ingredients.map((item) => item.ingredientId) : []
        );
        for (const recipeIngredient of recipe.ingredients) {
          const ingredient = ingredientById.get(recipeIngredient.ingredientId);
          if (ingredient.archived && !existingIngredientIds.has(ingredient.id)) {
            throw new Error('Archived ingredients must be restored before adding them to a recipe.');
          }
          if (
            measurementUnits[ingredient.purchaseUnit].group !==
            measurementUnits[recipeIngredient.unit].group
          ) {
            throw new Error('Recipe ingredient units must match the ingredient measurement group.');
          }
        }

        const savedId = recipeId === null
          ? repository.insertRecipe(productId, variantId, recipe)
          : (repository.updateRecipe(recipeId, productId, variantId, recipe), recipeId);
        repository.replaceRecipeIngredients(savedId, recipe.ingredients);
        return addRecipeIngredientUnits(repository.getRecipeById(savedId));
      });
    },

    setArchived(id, archived) {
      const recipeId = validateId(id, 'Recipe identifier');
      const nextArchived = validateArchiveStatus(archived);
      return repository.transaction(() => {
        getRecipeOrThrow(recipeId);
        repository.setArchived(recipeId, nextArchived);
        return addRecipeIngredientUnits(repository.getRecipeById(recipeId));
      });
    },

    searchIngredients(search = '') {
      if (typeof search !== 'string' || search.length > 100) {
        throw new Error('Ingredient search cannot exceed 100 characters.');
      }
      return normalizeIngredientOptions(repository.ingredientOptions(search.trim()));
    },

    getProducts() {
      return repository.products();
    },

    getProductVersions(productId, includeArchived = false) {
      if (typeof includeArchived !== 'boolean') {
        throw new Error('Version status filter is invalid.');
      }
      return repository.productVersions(
        validateId(productId, 'Product identifier'),
        includeArchived
      );
    },

    getCostingCatalog() {
      return repository.products().map((product) => {
        const versions = repository.productVersions(product.id);
        const activeVersionIds = new Set(versions.map((version) => version.id));
        const recipes = repository.getRecipesByProduct(product.id)
          .filter((recipe) => (
            recipe.status === 'active' &&
            (recipe.variantId === null || activeVersionIds.has(recipe.variantId))
          ))
          .map((recipe) => addRecipeIngredientUnits(repository.getRecipeById(recipe.id)));
        return {
          ...product,
          versions,
          recipes
        };
      });
    }
  };
}

module.exports = { createRecipeService };
