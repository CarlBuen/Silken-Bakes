const { createExpensesRepository } = require('./repository');
const {
  validateExpenseCategoryInput,
  validateExpenseInput,
  validateExpenseId,
  validateListFilters
} = require('./validation');

function createExpensesService(database) {
  const repository = createExpensesRepository(database);

  return {
    // Categories
    listCategories(includeArchived = false) {
      if (typeof includeArchived !== 'boolean') {
        throw new Error('Expense category status filter is invalid.');
      }
      return repository.categories(includeArchived);
    },

    saveCategory(input) {
      return repository.transaction(() =>
        repository.saveCategory(input)
      );
    },

    setCategoryArchived(id, archived) {
      const categoryId = validateExpenseId(id, 'Expense category identifier');
      if (typeof archived !== 'boolean') {
        throw new Error('Expense category status change is invalid.');
      }
      return repository.setCategoryArchived(categoryId, archived);
    },

    // Expenses
    list(filters) {
      return repository.list(validateListFilters(filters));
    },

    getById(id) {
      const expenseId = validateExpenseId(id, 'Expense identifier');
      const expense = repository.getExpenseById(expenseId);
      if (!expense) {
        throw new Error('Expense was not found.');
      }
      return expense;
    },

    save(input) {
      return repository.transaction(() => repository.saveExpense(input));
    },

    setArchived(id, archived) {
      const expenseId = validateExpenseId(id, 'Expense identifier');
      if (typeof archived !== 'boolean') {
        throw new Error('Expense status change is invalid.');
      }
      return repository.setExpenseArchived(expenseId, archived);
    },

    summary() {
      return repository.summary();
    }
  };
}

module.exports = { createExpensesService };