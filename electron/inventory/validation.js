const { parseFixedDecimal } = require('../ingredients/calculations');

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

function validateInventoryTransactionInput(input) {
  if (!input || typeof input !== 'object' || Array.isArray(input)) {
    throw new Error('Inventory transaction details are required.');
  }

  const ingredientId = validateInventoryId(input.ingredientId, 'Ingredient identifier');
  const type = input.type;
  if (!['stock_in', 'stock_out', 'adjustment', 'waste', 'recipe_usage'].includes(type)) {
    throw new Error('Select a supported transaction type.');
  }

  const quantityMicros = parseFixedDecimal(input.quantity, 6, 'Quantity');
  if (quantityMicros <= 0) {
    throw new Error('Quantity must be greater than zero.');
  }

  const unit = input.unit;
  if (!['g', 'kg', 'ml', 'L', 'piece', 'dozen'].includes(unit)) {
    throw new Error('Select a supported unit.');
  }

  const referenceType = optionalText(input.referenceType, 'Reference type', 40);
  const referenceId = input.referenceId === undefined || input.referenceId === null || input.referenceId === ''
    ? 0
    : validateInventoryId(input.referenceId, 'Reference identifier');
  const notes = optionalText(input.notes, 'Notes', 2000);

  return {
    ingredientId,
    type,
    quantityMicros,
    unit,
    referenceType,
    referenceId,
    notes
  };
}

function validateInventoryId(id, fieldName) {
  if (!Number.isSafeInteger(id) || id <= 0) {
    throw new Error(`${fieldName} is invalid.`);
  }
  return id;
}

function validateListFilters(filters = {}) {
  if (!filters || typeof filters !== 'object' || Array.isArray(filters)) {
    throw new Error('Inventory filters are invalid.');
  }

  const search = filters.search === undefined ? '' : filters.search;
  const type = filters.type === undefined ? '' : filters.type;
  const status = filters.status === undefined ? 'all' : filters.status;
  const sortBy = filters.sortBy === undefined ? 'createdAt' : filters.sortBy;
  const sortDirection = filters.sortDirection === undefined ? 'desc' : filters.sortDirection;

  if (typeof search !== 'string' || search.length > 100) {
    throw new Error('Search text cannot exceed 100 characters.');
  }
  if (typeof type !== 'string' || type.length > 40) {
    throw new Error('Transaction type filter is invalid.');
  }
  if (!['all', 'stock_in', 'stock_out', 'adjustment', 'waste', 'recipe_usage'].includes(status)) {
    throw new Error('Transaction status filter is invalid.');
  }
  if (!['ingredient', 'type', 'quantity', 'createdAt', 'referenceType'].includes(sortBy)) {
    throw new Error('Inventory sort field is invalid.');
  }
  if (!['asc', 'desc'].includes(sortDirection)) {
    throw new Error('Inventory sort direction is invalid.');
  }

  return { search: search.trim(), type: type.trim(), status, sortBy, sortDirection };
}

module.exports = {
  validateInventoryTransactionInput,
  validateInventoryId,
  validateListFilters
};