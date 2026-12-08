const initSqlJs = require('sql.js');
const {
  createBrowserDatabase,
  createIndexedDbStorage
} = require('./browser-database');
const { createTokenStore } = require('./browser-token-store');
const { createIngredientService } = require('../../electron/ingredients/service');
const { createProductService } = require('../../electron/products/service');
const { createRecipeService } = require('../../electron/recipes/service');
const { createCostingService } = require('../../electron/costing/service');
const { createOrderService } = require('../../electron/orders/service');
const { createSyncService } = require('../../electron/sync/service');

const methods = {
  calculateIngredientCost: ['ingredients', 'previewCost'],
  listIngredients: ['ingredients', 'list'],
  getIngredient: ['ingredients', 'getById'],
  getIngredientSummary: ['ingredients', 'summary'],
  getIngredientCategories: ['ingredients', 'categories'],
  saveIngredient: ['ingredients', 'save'],
  setIngredientArchived: ['ingredients', 'setArchived'],
  getIngredientPriceHistory: ['ingredients', 'priceHistory'],
  listProducts: ['products', 'list'],
  getProductSummary: ['products', 'summary'],
  getProductCategories: ['products', 'categories'],
  listProductCategories: ['products', 'listCategories'],
  saveProductCategory: ['products', 'saveCategory'],
  setProductCategoryArchived: ['products', 'setCategoryArchived'],
  getProductDetails: ['products', 'details'],
  getProductImage: ['products', 'image'],
  saveProduct: ['products', 'save'],
  setProductArchived: ['products', 'setArchived'],
  saveProductVersion: ['products', 'saveVersion'],
  duplicateProductVersion: ['products', 'duplicateVersion'],
  setProductVersionArchived: ['products', 'setVersionArchived'],
  listRecipes: ['recipes', 'list'],
  getRecipe: ['recipes', 'getRecipeById'],
  getRecipesByProduct: ['recipes', 'getRecipesByProduct'],
  getRecipeIngredients: ['recipes', 'getRecipeIngredients'],
  saveRecipe: ['recipes', 'save'],
  setRecipeArchived: ['recipes', 'setArchived'],
  searchRecipeIngredients: ['recipes', 'searchIngredients'],
  getRecipeProducts: ['recipes', 'getProducts'],
  getRecipeProductVersions: ['recipes', 'getProductVersions'],
  getCostingCatalog: ['recipes', 'getCostingCatalog'],
  listCostingCategories: ['costing', 'listCategories'],
  saveCostingCategory: ['costing', 'saveCategory'],
  setCostingCategoryArchived: ['costing', 'setCategoryArchived'],
  previewCosting: ['costing', 'preview'],
  calculateIngredientRequirements: ['costing', 'calculateIngredientRequirements'],
  saveCosting: ['costing', 'save'],
  getCostingOverview: ['costing', 'overview'],
  getCostingHistory: ['costing', 'history'],
  getCostingSnapshot: ['costing', 'getSnapshot'],
  getOrderProductCatalog: ['orders', 'productCatalog'],
  listOrders: ['orders', 'list'],
  getOrderSummary: ['orders', 'summary'],
  getOrderDashboard: ['orders', 'dashboard'],
  getOrderDetails: ['orders', 'details'],
  saveOrder: ['orders', 'save'],
  setOrderPayment: ['orders', 'setPayment'],
  setOrderFulfillmentStatus: ['orders', 'setFulfillmentStatus'],
  getSyncStatus: ['sync', 'status'],
  configureSync: ['sync', 'configure'],
  signInToSync: ['sync', 'signIn'],
  signOutOfSync: ['sync', 'signOut'],
  enableSync: ['sync', 'enable'],
  disableSync: ['sync', 'disable'],
  syncNow: ['sync', 'syncNow'],
  listSyncConflicts: ['sync', 'listConflicts'],
  resolveSyncConflict: ['sync', 'resolveConflict']
};

let runtimePromise;

function initializeRuntime() {
  if (!runtimePromise) {
    runtimePromise = initSqlJs({
      locateFile: (file) => `./pwa/${file}`
    }).then(async (SQL) => {
      const database = await createBrowserDatabase({
        SQL,
        storage: createIndexedDbStorage(),
        onError(error) {
          console.error('Unable to persist the local browser database:', error);
          window.dispatchEvent(new CustomEvent('business-manager-storage-error', {
            detail: error.message
          }));
        }
      });
      const ingredients = createIngredientService(database);
      const products = createProductService(database);
      const recipes = createRecipeService(database);
      const costing = createCostingService(database, { ingredients, products, recipes });
      const orders = createOrderService(database, { recipes, costing });
      const sync = createSyncService({
        database,
        tokenStore: createTokenStore(),
        userDataPath: 'browser',
        fetchImpl: window.fetch.bind(window)
      });

      return { database, ingredients, products, recipes, costing, orders, sync };
    });
  }
  return runtimePromise;
}

const businessManager = {
  getStartupStatus: async () => {
    const { database } = await initializeRuntime();
    return {
      database: database.isOpen ? 'ready' : 'unavailable',
      persistenceError: database.persistenceError
    };
  }
};

Object.entries(methods).forEach(([apiName, [serviceName, methodName]]) => {
  businessManager[apiName] = async (...args) => {
    const runtime = await initializeRuntime();
    const result = await runtime[serviceName][methodName](...args);
    await runtime.database.flush();
    return result;
  };
});

window.businessManager = Object.freeze(businessManager);

function attemptAutomaticSync() {
  initializeRuntime().then(({ sync }) => {
    const status = sync.status();
    if (navigator.onLine && status.enabled && status.signedIn && status.initialSyncComplete) {
      return sync.syncNow();
    }
    return undefined;
  }).catch((error) => {
    console.error('Automatic cloud sync failed:', error);
  });
}

window.addEventListener('online', attemptAutomaticSync);
window.addEventListener('pagehide', () => {
  if (runtimePromise) {
    runtimePromise.then(({ database }) => database.flush()).catch((error) => {
      console.error('Unable to finish saving the local database:', error);
    });
  }
});
window.setInterval(attemptAutomaticSync, 30_000);

if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('./service-worker.js').catch((error) => {
    console.error('Unable to register offline app support:', error);
  });
}
