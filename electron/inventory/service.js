const { createInventoryRepository } = require('./repository');
const {
  validateInventoryTransactionInput,
  validateInventoryId,
  validateListFilters
} = require('./validation');

function createInventoryService(database) {
  const repository = createInventoryRepository(database);

  return {
    list(filters) {
      return repository.list(validateListFilters(filters));
    },

    getById(id) {
      const transactionId = validateInventoryId(id, 'Transaction identifier');
      const transaction = repository.getById(transactionId);
      if (!transaction) {
        throw new Error('Inventory transaction was not found.');
      }
      return transaction;
    },

    save(input) {
      const transaction = validateInventoryTransactionInput(input);

      return repository.transaction(() => {
        const id = repository.insertTransaction(transaction);
        return repository.getById(id);
      });
    },

    summary() {
      return repository.summary();
    },

    stockLevels() {
      return repository.stockLevels();
    },

    recentTransactions(limit = 20) {
      return repository.recentTransactions(limit);
    },

    transactionsByIngredient(ingredientId) {
      const id = validateInventoryId(ingredientId, 'Ingredient identifier');
      return repository.transactionsByIngredient(id);
    }
  };
}

module.exports = { createInventoryService };