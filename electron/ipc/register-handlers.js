const { ipcMain } = require('electron');

function assertTrustedRenderer(event, getMainWindow) {
  const window = getMainWindow();

  if (
    !window ||
    event.sender !== window.webContents ||
    event.senderFrame !== window.webContents.mainFrame ||
    event.senderFrame.url !== window.webContents.getURL()
  ) {
    throw new Error('Rejected an IPC request from an untrusted renderer.');
  }
}

function registerIpcHandlers({
  getDatabaseStatus,
  getMainWindow,
  ingredients,
  products,
  recipes,
  costing,
  orders,
  inventory,
  expenses,
  reports,
  sync
}) {
  function register(channel, handler) {
    ipcMain.handle(channel, (event, ...args) => {
      assertTrustedRenderer(event, getMainWindow);
      return handler(...args);
    });
  }

  register('app:get-startup-status', () => {
    return { database: getDatabaseStatus() };
  });

  register('ingredients:preview-cost', (input) => ingredients.previewCost(input));
  register('ingredients:list', (filters) => ingredients.list(filters));
  register('ingredients:get', (id) => ingredients.getById(id));
  register('ingredients:summary', () => ingredients.summary());
  register('ingredients:categories', () => ingredients.categories());
  register('ingredients:save', (input) => ingredients.save(input));
  register('ingredients:set-archived', (id, archived) => ingredients.setArchived(id, archived));
  register('ingredients:price-history', (id) => ingredients.priceHistory(id));

  register('products:list', (filters) => products.list(filters));
  register('products:summary', () => products.summary());
  register('products:categories', () => products.categories());
  register('products:list-categories', () => products.listCategories());
  register('products:save-category', (input) => products.saveCategory(input));
  register(
    'products:set-category-archived',
    (id, archived) => products.setCategoryArchived(id, archived)
  );
  register('products:details', (id) => products.details(id));
  register('products:image', (id) => products.image(id));
  register('products:save', (input) => products.save(input));
  register('products:set-archived', (id, archived) => products.setArchived(id, archived));
  register('products:save-version', (productId, input) => products.saveVersion(productId, input));
  register(
    'products:duplicate-version',
    (productId, versionId, name) => products.duplicateVersion(productId, versionId, name)
  );
  register(
    'products:set-version-archived',
    (productId, versionId, archived) =>
      products.setVersionArchived(productId, versionId, archived)
  );

  register('recipes:list', (filters) => recipes.list(filters));
  register('recipes:get', (id) => recipes.getRecipeById(id));
  register('recipes:by-product', (productId) => recipes.getRecipesByProduct(productId));
  register('recipes:ingredients', (recipeId) => recipes.getRecipeIngredients(recipeId));
  register('recipes:save', (input) => recipes.save(input));
  register('recipes:set-archived', (id, archived) => recipes.setArchived(id, archived));
  register('recipes:search-ingredients', (search) => recipes.searchIngredients(search));
  register('recipes:products', () => recipes.getProducts());
  register(
    'recipes:product-versions',
    (productId, includeArchived) => recipes.getProductVersions(productId, includeArchived)
  );
  register('recipes:costing-catalog', () => recipes.getCostingCatalog());

  register('costing:categories', (includeArchived) => costing.listCategories(includeArchived));
  register('costing:save-category', (input) => costing.saveCategory(input));
  register(
    'costing:set-category-archived',
    (id, archived) => costing.setCategoryArchived(id, archived)
  );
  register('costing:preview', (input) => costing.preview(input));
  register(
    'costing:ingredient-requirements',
    (input) => costing.calculateIngredientRequirements(input)
  );
  register('costing:save', (input) => costing.save(input));
  register('costing:overview', () => costing.overview());
  register('costing:history', (input) => costing.history(input));
  register('costing:get-snapshot', (id) => costing.getSnapshot(id));

  register('orders:product-catalog', () => orders.productCatalog());
  register('orders:list', (filters) => orders.list(filters));
  register('orders:summary', () => orders.summary());
  register('orders:dashboard', () => orders.dashboard());
  register('orders:details', (id) => orders.details(id));
  register('orders:save', (input) => orders.save(input));
  register('orders:set-payment', (id, input) => orders.setPayment(id, input));
  register(
    'orders:set-fulfillment-status',
    (id, status) => orders.setFulfillmentStatus(id, status)
  );

  register('expenses:categories', (includeArchived) =>
    expenses.listCategories(includeArchived)
  );
  register('expenses:save-category', (input) => expenses.saveCategory(input));
  register(
    'expenses:set-category-archived',
    (id, archived) => expenses.setCategoryArchived(id, archived)
  );
  register('expenses:list', (filters) => expenses.list(filters));
  register('expenses:get', (id) => expenses.getById(id));
  register('expenses:save', (input) => expenses.save(input));
  register('expenses:set-archived', (id, archived) =>
    expenses.setArchived(id, archived)
  );
  register('expenses:summary', () => expenses.summary());

  register('reports:overview', (input) => reports.overview(input));
  register('reports:sales', (input) => reports.salesReport(input));
  register('reports:expense', (input) => reports.expenseReport(input));
  register('reports:profitability', (input) => reports.profitabilityReport(input));
  register('reports:inventory', (input) => reports.inventoryReport(input));

  register('sync:status', () => sync.status());
  register('sync:configure', (input) => sync.configure(input));
  register('sync:sign-in', (input) => sync.signIn(input));
  register('sync:sign-out', () => sync.signOut());
  register('sync:enable', () => sync.enable());
  register('sync:disable', () => sync.disable());
  register('sync:now', () => sync.syncNow());
  register('sync:conflicts', () => sync.listConflicts());
  register('sync:resolve-conflict', (input) => sync.resolveConflict(input));
}

module.exports = { registerIpcHandlers };
