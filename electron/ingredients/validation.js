const { calculatePurchaseValues, measurementUnits } = require('./calculations');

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

function validateIngredientInput(input) {
  if (!input || typeof input !== 'object' || Array.isArray(input)) {
    throw new Error('Ingredient details are required.');
  }

  const ingredient = {
    name: requiredText(input.name, 'Ingredient name', 120),
    category: requiredText(input.category, 'Category', 60),
    supplier: optionalText(input.supplier, 'Supplier', 120),
    notes: optionalText(input.notes, 'Notes', 2000),
    ...calculatePurchaseValues(input.purchaseQuantity, input.purchaseUnit, input.purchasePrice)
  };

  if (!measurementUnits[ingredient.purchaseUnit]) {
    throw new Error('Select a supported purchase unit.');
  }

  return ingredient;
}

function validateIngredientId(id) {
  if (!Number.isSafeInteger(id) || id <= 0) {
    throw new Error('Ingredient identifier is invalid.');
  }

  return id;
}

function validateListFilters(filters = {}) {
  if (!filters || typeof filters !== 'object' || Array.isArray(filters)) {
    throw new Error('Ingredient filters are invalid.');
  }

  const search = filters.search === undefined ? '' : filters.search;
  const category = filters.category === undefined ? '' : filters.category;
  const status = filters.status === undefined ? 'active' : filters.status;
  const sortBy = filters.sortBy === undefined ? 'name' : filters.sortBy;
  const sortDirection = filters.sortDirection === undefined ? 'asc' : filters.sortDirection;

  if (typeof search !== 'string' || search.length > 100) {
    throw new Error('Search text cannot exceed 100 characters.');
  }
  if (typeof category !== 'string' || category.length > 60) {
    throw new Error('Category filter is invalid.');
  }
  if (!['active', 'archived', 'all'].includes(status)) {
    throw new Error('Ingredient status filter is invalid.');
  }
  if (!['name', 'category', 'purchaseSize', 'purchasePrice', 'unitCost', 'supplier', 'status', 'updatedAt'].includes(sortBy)) {
    throw new Error('Ingredient sort field is invalid.');
  }
  if (!['asc', 'desc'].includes(sortDirection)) {
    throw new Error('Ingredient sort direction is invalid.');
  }

  return { search: search.trim(), category: category.trim(), status, sortBy, sortDirection };
}

function validateArchiveStatus(archived) {
  if (typeof archived !== 'boolean') {
    throw new Error('Ingredient status change is invalid.');
  }

  return archived;
}

function validatePreviewInput(input) {
  if (!input || typeof input !== 'object' || Array.isArray(input)) {
    throw new Error('Purchase details are invalid.');
  }

  if (!input.purchaseQuantity || !input.purchasePrice || !input.purchaseUnit) {
    return null;
  }

  return calculatePurchaseValues(input.purchaseQuantity, input.purchaseUnit, input.purchasePrice);
}

module.exports = {
  validateArchiveStatus,
  validateIngredientId,
  validateIngredientInput,
  validateListFilters,
  validatePreviewInput
};
