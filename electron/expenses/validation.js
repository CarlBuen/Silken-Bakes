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

function validateExpenseCategoryInput(input) {
  if (!input || typeof input !== 'object' || Array.isArray(input)) {
    throw new Error('Expense category details are required.');
  }
  return {
    id: input.id === undefined || input.id === null || input.id === ''
      ? null
      : validateExpenseId(input.id, 'Expense category identifier'),
    name: requiredText(input.name, 'Category name', 80),
    description: optionalText(input.description, 'Description', 500)
  };
}

function validateExpenseInput(input) {
  if (!input || typeof input !== 'object' || Array.isArray(input)) {
    throw new Error('Expense details are required.');
  }

  const categoryId = validateExpenseId(input.categoryId, 'Category identifier');
  const name = requiredText(input.name, 'Expense name', 120);
  const amountCents = parseFixedDecimal(input.amount, 2, 'Amount');
  if (amountCents <= 0) {
    throw new Error('Amount must be greater than zero.');
  }
  const expenseDate = requiredText(input.expenseDate, 'Expense date', 10);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(expenseDate)) {
    throw new Error('Expense date must be in YYYY-MM-DD format.');
  }
  const notes = optionalText(input.notes, 'Notes', 2000);

  return {
    id: input.id === undefined || input.id === null || input.id === ''
      ? null
      : validateExpenseId(input.id, 'Expense identifier'),
    categoryId,
    name,
    amountCents,
    expenseDate,
    notes
  };
}

function validateExpenseId(id, fieldName) {
  if (!Number.isSafeInteger(id) || id <= 0) {
    throw new Error(`${fieldName} is invalid.`);
  }
  return id;
}

function validateListFilters(filters = {}) {
  if (!filters || typeof filters !== 'object' || Array.isArray(filters)) {
    throw new Error('Expense filters are invalid.');
  }

  const search = filters.search === undefined ? '' : filters.search;
  const category = filters.category === undefined ? '' : filters.category;
  const status = filters.status === undefined ? 'all' : filters.status;
  const sortBy = filters.sortBy === undefined ? 'expenseDate' : filters.sortBy;
  const sortDirection = filters.sortDirection === undefined ? 'desc' : filters.sortDirection;
  const startDate = filters.startDate === undefined ? '' : filters.startDate;
  const endDate = filters.endDate === undefined ? '' : filters.endDate;

  if (typeof search !== 'string' || search.length > 100) {
    throw new Error('Search text cannot exceed 100 characters.');
  }
  if (typeof category !== 'string' || category.length > 80) {
    throw new Error('Category filter is invalid.');
  }
  if (!['all', 'archived'].includes(status)) {
    throw new Error('Expense status filter is invalid.');
  }
  if (!['name', 'category', 'amount', 'expenseDate', 'createdAt'].includes(sortBy)) {
    throw new Error('Expense sort field is invalid.');
  }
  if (!['asc', 'desc'].includes(sortDirection)) {
    throw new Error('Expense sort direction is invalid.');
  }

  return {
    search: search.trim(),
    category: category.trim(),
    status,
    sortBy,
    sortDirection,
    startDate,
    endDate
  };
}

module.exports = {
  validateExpenseCategoryInput,
  validateExpenseInput,
  validateExpenseId,
  validateListFilters
};