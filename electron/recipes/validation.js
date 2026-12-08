const { measurementUnits, normalizeQuantity } = require('../ingredients/calculations');

const MAX_SAFE_INTEGER = BigInt(Number.MAX_SAFE_INTEGER);

function requiredText(value, fieldName, maxLength) {
  if (typeof value !== 'string') {
    throw new Error(`${fieldName} is required.`);
  }
  const text = value.trim();
  if (!text || text.length > maxLength) {
    throw new Error(`${fieldName} must be between 1 and ${maxLength} characters.`);
  }
  return text;
}

function optionalText(value, fieldName, maxLength) {
  if (value === undefined || value === null || value === '') {
    return '';
  }
  if (typeof value !== 'string') {
    throw new Error(`${fieldName} must be text.`);
  }
  const text = value.trim();
  if (text.length > maxLength) {
    throw new Error(`${fieldName} cannot exceed ${maxLength} characters.`);
  }
  return text;
}

function validateId(value, fieldName) {
  if (!Number.isSafeInteger(value) || value <= 0) {
    throw new Error(`${fieldName} is invalid.`);
  }
  return value;
}

function parseQuantity(value, fieldName) {
  if (typeof value !== 'string' || value.length > 32) {
    throw new Error(`${fieldName} must be a positive decimal number.`);
  }
  const match = /^(\d+)(?:\.(\d{1,6}))?$/.exec(value.trim());
  if (!match) {
    throw new Error(`${fieldName} must be a positive number with up to 6 decimal places.`);
  }

  const scaled = BigInt(match[1]) * 1_000_000n +
    BigInt((match[2] || '').padEnd(6, '0') || '0');
  if (scaled <= 0n || scaled > MAX_SAFE_INTEGER) {
    throw new Error(`${fieldName} is outside the supported range.`);
  }
  return Number(scaled);
}

function validateRecipeInput(input) {
  if (!input || typeof input !== 'object' || Array.isArray(input)) {
    throw new Error('Recipe details are required.');
  }
  if (!Array.isArray(input.ingredients) || input.ingredients.length === 0 || input.ingredients.length > 500) {
    throw new Error('A recipe must contain between 1 and 500 ingredients.');
  }

  const ingredients = input.ingredients.map((item, index) => {
    if (!item || typeof item !== 'object' || Array.isArray(item)) {
      throw new Error(`Recipe ingredient ${index + 1} is invalid.`);
    }
    const unit = item.unit;
    if (typeof unit !== 'string' || !measurementUnits[unit]) {
      throw new Error(`Recipe ingredient ${index + 1} must use a supported measurement unit.`);
    }
    const quantityMicros = parseQuantity(item.quantity, `Ingredient ${index + 1} quantity`);
    const normalized = normalizeQuantity(quantityMicros, unit);
    return {
      ingredientId: validateId(item.ingredientId, `Ingredient ${index + 1} identifier`),
      quantityMicros,
      unit,
      ...normalized
    };
  });

  const ingredientIds = ingredients.map((item) => item.ingredientId);
  if (new Set(ingredientIds).size !== ingredientIds.length) {
    throw new Error('Each ingredient can appear only once in a recipe.');
  }

  return {
    name: requiredText(input.name, 'Recipe name', 120),
    description: optionalText(input.description, 'Recipe description', 2000),
    yieldQuantityMicros: parseQuantity(input.yieldQuantity, 'Expected yield'),
    yieldUnit: requiredText(input.yieldUnit, 'Yield unit', 80),
    preparationNotes: optionalText(input.preparationNotes, 'Preparation notes', 5000),
    ingredients
  };
}

function validateRecipeFilters(filters = {}) {
  if (!filters || typeof filters !== 'object' || Array.isArray(filters)) {
    throw new Error('Recipe filters are invalid.');
  }
  const search = filters.search === undefined ? '' : filters.search;
  const productId = filters.productId === undefined || filters.productId === null || filters.productId === ''
    ? null
    : validateId(filters.productId, 'Product identifier');
  const variantId = filters.variantId === undefined || filters.variantId === null || filters.variantId === ''
    ? null
    : validateId(filters.variantId, 'Product version identifier');
  const status = filters.status === undefined ? 'active' : filters.status;

  if (typeof search !== 'string' || search.length > 100) {
    throw new Error('Search text cannot exceed 100 characters.');
  }
  if (!['active', 'archived', 'all'].includes(status)) {
    throw new Error('Recipe status filter is invalid.');
  }
  return { search: search.trim(), productId, variantId, status };
}

function validateArchiveStatus(archived) {
  if (typeof archived !== 'boolean') {
    throw new Error('Recipe status change is invalid.');
  }
  return archived;
}

module.exports = {
  validateArchiveStatus,
  validateId,
  validateRecipeFilters,
  validateRecipeInput
};
