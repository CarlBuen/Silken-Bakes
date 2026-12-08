const { createIngredientRepository } = require('./repository');
const { measurementUnits } = require('./calculations');
const {
  validateArchiveStatus,
  validateIngredientId,
  validateIngredientInput,
  validateListFilters,
  validatePreviewInput
} = require('./validation');

function purchaseInformationChanged(existing, updated) {
  return (
    existing.purchaseQuantityMicros !== updated.purchaseQuantityMicros ||
    existing.purchaseUnit !== updated.purchaseUnit ||
    existing.purchasePriceCents !== updated.purchasePriceCents
  );
}

function createIngredientService(database) {
  const repository = createIngredientRepository(database);

  return {
    list(filters) {
      return repository.list(validateListFilters(filters));
    },

    getById(id) {
      const ingredientId = validateIngredientId(id);
      const ingredient = repository.getById(ingredientId);
      if (!ingredient) {
        throw new Error('Ingredient was not found.');
      }
      return ingredient;
    },

    summary() {
      return repository.summary();
    },

    categories() {
      return repository.categories();
    },

    previewCost(input) {
      return validatePreviewInput(input);
    },

    save(input) {
      const ingredient = validateIngredientInput(input);
      const id = input.id === undefined || input.id === null
        ? null
        : validateIngredientId(input.id);

      return repository.transaction(() => {
        if (id === null) {
          const createdId = repository.insertIngredient(ingredient);
          return repository.getById(createdId);
        }

        const existing = repository.getById(id);
        if (!existing) {
          throw new Error('Ingredient was not found.');
        }

        const purchaseChanged = purchaseInformationChanged(existing, ingredient);
        const measurementGroupChanged =
          measurementUnits[existing.purchaseUnit].group !==
          measurementUnits[ingredient.purchaseUnit].group;
        if (measurementGroupChanged && repository.hasRecipeReferences(id)) {
          throw new Error(
            'The ingredient measurement group cannot change while recipes reference it. Create a separate ingredient instead.'
          );
        }
        if (purchaseChanged) {
          repository.addPriceHistory(id, existing);
        }

        repository.updateIngredient(id, ingredient, purchaseChanged);
        return repository.getById(id);
      });
    },

    setArchived(id, archived) {
      const ingredientId = validateIngredientId(id);
      const nextArchived = validateArchiveStatus(archived);

      return repository.transaction(() => {
        if (!repository.getById(ingredientId)) {
          throw new Error('Ingredient was not found.');
        }

        repository.setArchived(ingredientId, nextArchived);
        return repository.getById(ingredientId);
      });
    },

    priceHistory(id) {
      const ingredientId = validateIngredientId(id);
      const ingredient = repository.getById(ingredientId);
      if (!ingredient) {
        throw new Error('Ingredient was not found.');
      }

      return { current: ingredient, history: repository.priceHistory(ingredientId) };
    }
  };
}

module.exports = { createIngredientService };
