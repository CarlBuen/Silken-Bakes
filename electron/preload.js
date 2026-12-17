const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld(
  'businessManager',
  Object.freeze({
    getStartupStatus: () => ipcRenderer.invoke('app:get-startup-status'),
    calculateIngredientCost: (input) => ipcRenderer.invoke('ingredients:preview-cost', input),
    listIngredients: (filters) => ipcRenderer.invoke('ingredients:list', filters),
    getIngredient: (id) => ipcRenderer.invoke('ingredients:get', id),
    getIngredientSummary: () => ipcRenderer.invoke('ingredients:summary'),
    getIngredientCategories: () => ipcRenderer.invoke('ingredients:categories'),
    saveIngredient: (input) => ipcRenderer.invoke('ingredients:save', input),
    setIngredientArchived: (id, archived) =>
      ipcRenderer.invoke('ingredients:set-archived', id, archived),
    getIngredientPriceHistory: (id) => ipcRenderer.invoke('ingredients:price-history', id),
    listProducts: (filters) => ipcRenderer.invoke('products:list', filters),
    getProductSummary: () => ipcRenderer.invoke('products:summary'),
    getProductCategories: () => ipcRenderer.invoke('products:categories'),
    listProductCategories: () => ipcRenderer.invoke('products:list-categories'),
    saveProductCategory: (input) => ipcRenderer.invoke('products:save-category', input),
    setProductCategoryArchived: (id, archived) =>
      ipcRenderer.invoke('products:set-category-archived', id, archived),
    getProductDetails: (id) => ipcRenderer.invoke('products:details', id),
    getProductImage: (id) => ipcRenderer.invoke('products:image', id),
    saveProduct: (input) => ipcRenderer.invoke('products:save', input),
    setProductArchived: (id, archived) =>
      ipcRenderer.invoke('products:set-archived', id, archived),
    saveProductVersion: (productId, input) =>
      ipcRenderer.invoke('products:save-version', productId, input),
    duplicateProductVersion: (productId, versionId, name) =>
      ipcRenderer.invoke('products:duplicate-version', productId, versionId, name),
    setProductVersionArchived: (productId, versionId, archived) =>
      ipcRenderer.invoke('products:set-version-archived', productId, versionId, archived),
    listRecipes: (filters) => ipcRenderer.invoke('recipes:list', filters),
    getRecipe: (id) => ipcRenderer.invoke('recipes:get', id),
    getRecipesByProduct: (productId) => ipcRenderer.invoke('recipes:by-product', productId),
    getRecipeIngredients: (recipeId) => ipcRenderer.invoke('recipes:ingredients', recipeId),
    saveRecipe: (input) => ipcRenderer.invoke('recipes:save', input),
    setRecipeArchived: (id, archived) => ipcRenderer.invoke('recipes:set-archived', id, archived),
    searchRecipeIngredients: (search) => ipcRenderer.invoke('recipes:search-ingredients', search),
    getRecipeProducts: () => ipcRenderer.invoke('recipes:products'),
    getRecipeProductVersions: (productId, includeArchived = false) =>
      ipcRenderer.invoke('recipes:product-versions', productId, includeArchived),
    getCostingCatalog: () => ipcRenderer.invoke('recipes:costing-catalog'),
    listCostingCategories: (includeArchived = false) =>
      ipcRenderer.invoke('costing:categories', includeArchived),
    saveCostingCategory: (input) => ipcRenderer.invoke('costing:save-category', input),
    setCostingCategoryArchived: (id, archived) =>
      ipcRenderer.invoke('costing:set-category-archived', id, archived),
    previewCosting: (input) => ipcRenderer.invoke('costing:preview', input),
    calculateIngredientRequirements: (input) =>
      ipcRenderer.invoke('costing:ingredient-requirements', input),
    saveCosting: (input) => ipcRenderer.invoke('costing:save', input),
    getCostingOverview: () => ipcRenderer.invoke('costing:overview'),
    getCostingHistory: (input) => ipcRenderer.invoke('costing:history', input),
    getCostingSnapshot: (id) => ipcRenderer.invoke('costing:get-snapshot', id),
    getOrderProductCatalog: () => ipcRenderer.invoke('orders:product-catalog'),
    listOrders: (filters) => ipcRenderer.invoke('orders:list', filters),
    getOrderSummary: () => ipcRenderer.invoke('orders:summary'),
    getOrderDashboard: () => ipcRenderer.invoke('orders:dashboard'),
    getOrderDetails: (id) => ipcRenderer.invoke('orders:details', id),
    saveOrder: (input) => ipcRenderer.invoke('orders:save', input),
    setOrderPayment: (id, input) => ipcRenderer.invoke('orders:set-payment', id, input),
    setOrderFulfillmentStatus: (id, status) =>
      ipcRenderer.invoke('orders:set-fulfillment-status', id, status),
    listExpenseCategories: (includeArchived = false) =>
      ipcRenderer.invoke('expenses:categories', includeArchived),
    saveExpenseCategory: (input) =>
      ipcRenderer.invoke('expenses:save-category', input),
    setExpenseCategoryArchived: (id, archived) =>
      ipcRenderer.invoke('expenses:set-category-archived', id, archived),
    listExpenses: (filters) => ipcRenderer.invoke('expenses:list', filters),
    getExpense: (id) => ipcRenderer.invoke('expenses:get', id),
    saveExpense: (input) => ipcRenderer.invoke('expenses:save', input),
    setExpenseArchived: (id, archived) =>
      ipcRenderer.invoke('expenses:set-archived', id, archived),
    getExpenseSummary: () => ipcRenderer.invoke('expenses:summary'),
    getReportsOverview: (input) => ipcRenderer.invoke('reports:overview', input),
    getSalesReport: (input) => ipcRenderer.invoke('reports:sales', input),
    getExpenseReport: (input) => ipcRenderer.invoke('reports:expense', input),
    getProfitabilityReport: (input) =>
      ipcRenderer.invoke('reports:profitability', input),
    getInventoryReport: (input) => ipcRenderer.invoke('reports:inventory', input),
    getSyncStatus: () => ipcRenderer.invoke('sync:status'),
    configureSync: (input) => ipcRenderer.invoke('sync:configure', input),
    signInToSync: (input) => ipcRenderer.invoke('sync:sign-in', input),
    signOutOfSync: () => ipcRenderer.invoke('sync:sign-out'),
    enableSync: () => ipcRenderer.invoke('sync:enable'),
    disableSync: () => ipcRenderer.invoke('sync:disable'),
    syncNow: () => ipcRenderer.invoke('sync:now'),
    listSyncConflicts: () => ipcRenderer.invoke('sync:conflicts'),
    resolveSyncConflict: (input) => ipcRenderer.invoke('sync:resolve-conflict', input)
  })
);
