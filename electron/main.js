const { app, BrowserWindow, dialog, safeStorage } = require('electron');
const path = require('node:path');
const { initializeDatabase } = require('./database/connection');
const { registerIpcHandlers } = require('./ipc/register-handlers');
const { createIngredientService } = require('./ingredients/service');
const { createProductService } = require('./products/service');
const { createRecipeService } = require('./recipes/service');
const { createCostingService } = require('./costing/service');
const { createOrderService } = require('./orders/service');
const { createInventoryService } = require('./inventory/service');
const { createExpensesService } = require('./expenses/service');
const { createReportsService } = require('./reports/service');
const { createSyncService } = require('./sync/service');
const { createTokenStore } = require('./sync/token-store');

let mainWindow = null;
let database = null;
let sync = null;
let syncInterval = null;

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1440,
    height: 960,
    minWidth: 1050,
    minHeight: 700,
    show: false,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
      webSecurity: true
    }
  });

  mainWindow.webContents.setWindowOpenHandler(() => ({ action: 'deny' }));
  mainWindow.webContents.on('will-navigate', (event, url) => {
    if (url !== mainWindow.webContents.getURL()) {
      event.preventDefault();
    }
  });
  mainWindow.once('ready-to-show', () => mainWindow.show());
  mainWindow.on('closed', () => {
    mainWindow = null;
  });

  return mainWindow.loadFile(path.join(__dirname, '..', 'src', 'index.html'));
}

async function startApplication() {
  const databasePath = path.join(app.getPath('userData'), 'data', 'silken-bakes.sqlite3');
  database = initializeDatabase(databasePath);
  const ingredients = createIngredientService(database);
  const products = createProductService(database);
  const recipes = createRecipeService(database);
  const costing = createCostingService(database, { ingredients, products, recipes });
  const orders = createOrderService(database, { recipes, costing });
  const inventory = createInventoryService(database);
  const expenses = createExpensesService(database);
  const reports = createReportsService(database, {
    ingredients,
    products,
    recipes,
    costing,
    orders,
    expenses,
    inventory
  });
  sync = createSyncService({
    database,
    tokenStore: createTokenStore({
      safeStorage,
      tokenPath: path.join(app.getPath('userData'), 'sync-session.bin')
    })
  });

  registerIpcHandlers({
    getDatabaseStatus: () => (database.isOpen ? 'ready' : 'unavailable'),
    getMainWindow: () => mainWindow,
    ingredients,
    products,
    recipes,
    costing,
    orders,
    inventory,
    expenses,
    reports,
    sync
  });

  await createWindow();
  syncInterval = setInterval(() => {
    const status = sync.status();
    if (status.enabled && status.signedIn && status.initialSyncComplete) {
      sync.syncNow().catch((error) => {
        console.error('Automatic cloud sync failed:', error);
      });
    }
  }, 30_000);
  const syncStatus = sync.status();
  if (syncStatus.enabled && syncStatus.signedIn && syncStatus.initialSyncComplete) {
    sync.syncNow().catch((error) => {
      console.error('Startup cloud sync failed:', error);
    });
  }
}

app.whenReady().then(startApplication).catch((error) => {
  console.error('Unable to start Silken Bakes Business Manager:', error);
  dialog.showErrorBox(
    'Unable to start the application',
    `The application could not initialize its local database or window.\n\n${error.message}`
  );
  app.quit();
});

app.on('activate', () => {
  if (BrowserWindow.getAllWindows().length === 0) {
    createWindow().catch((error) => {
      console.error('Unable to create the application window:', error);
      dialog.showErrorBox('Unable to open the application', error.message);
    });
  }
});

app.on('before-quit', () => {
  if (syncInterval) {
    clearInterval(syncInterval);
    syncInterval = null;
  }
  if (database && database.isOpen) {
    database.close();
  }
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});
