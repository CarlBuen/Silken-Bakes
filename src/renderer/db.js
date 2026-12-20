// Silken Bakes - Local SQLite Database (sql.js)
let db = null;
let initPromise = null;

function initDB() {
  if (initPromise) return initPromise;
  initPromise = (async () => {
    const SQL = await initSqlJs({
      locateFile: (f) => `https://cdnjs.cloudflare.com/ajax/libs/sql.js/1.17.0/${f}`
    });
    db = new SQL.Database();

    db.exec(`
      PRAGMA journal_mode = WAL;
      CREATE TABLE IF NOT EXISTS settings (key TEXT PRIMARY KEY, value TEXT);
      CREATE TABLE IF NOT EXISTS products (
        id TEXT PRIMARY KEY, name TEXT NOT NULL, category TEXT DEFAULT 'Cakes',
        price_php REAL DEFAULT 0, image_base64 TEXT, sku TEXT DEFAULT '',
        active INTEGER DEFAULT 1, created_at TEXT DEFAULT (datetime('now'))
      );
      CREATE TABLE IF NOT EXISTS ingredients (
        id TEXT PRIMARY KEY, name TEXT NOT NULL, unit TEXT DEFAULT 'pcs',
        cost_per_unit_php REAL DEFAULT 0, stock_qty REAL DEFAULT 0,
        min_stock_qty REAL DEFAULT 0, supplier TEXT DEFAULT '',
        created_at TEXT DEFAULT (datetime('now'))
      );
      CREATE TABLE IF NOT EXISTS product_versions (
        id TEXT PRIMARY KEY, product_id TEXT NOT NULL, name TEXT NOT NULL,
        price_php REAL DEFAULT 0, active INTEGER DEFAULT 1,
        FOREIGN KEY (product_id) REFERENCES products(id)
      );
      CREATE TABLE IF NOT EXISTS recipe_items (
        id TEXT PRIMARY KEY, product_id TEXT NOT NULL, version_id TEXT,
        ingredient_id TEXT NOT NULL, qty_needed REAL DEFAULT 0,
        batch_yield REAL DEFAULT 0, batch_yield_unit TEXT DEFAULT '',
        FOREIGN KEY (product_id) REFERENCES products(id),
        FOREIGN KEY (version_id) REFERENCES product_versions(id),
        FOREIGN KEY (ingredient_id) REFERENCES ingredients(id)
      );
      CREATE TABLE IF NOT EXISTS product_addons (
        id TEXT PRIMARY KEY, product_id TEXT NOT NULL,
        addon_name TEXT NOT NULL, addon_price_php REAL DEFAULT 0,
        FOREIGN KEY (product_id) REFERENCES products(id)
      );
      CREATE TABLE IF NOT EXISTS orders (
        id TEXT PRIMARY KEY, order_number TEXT NOT NULL,
        customer_name TEXT DEFAULT '', status TEXT DEFAULT 'Pending',
        subtotal_php REAL DEFAULT 0, total_php REAL DEFAULT 0,
        payment_method TEXT DEFAULT 'Cash',
        created_at TEXT DEFAULT (datetime('now'))
      );
      CREATE TABLE IF NOT EXISTS order_items (
        id TEXT PRIMARY KEY, order_id TEXT NOT NULL, product_id TEXT,
        name TEXT NOT NULL, price_php REAL DEFAULT 0, qty INTEGER DEFAULT 1,
        addons_json TEXT DEFAULT '[]', line_total_php REAL DEFAULT 0,
        FOREIGN KEY (order_id) REFERENCES orders(id)
      );
      CREATE TABLE IF NOT EXISTS expenses (
        id TEXT PRIMARY KEY, category TEXT NOT NULL,
        amount_php REAL DEFAULT 0, description TEXT DEFAULT '',
        date TEXT DEFAULT (date('now'))
      );
      CREATE TABLE IF NOT EXISTS sales_daily (
        date TEXT PRIMARY KEY, total_php REAL DEFAULT 0, order_count INTEGER DEFAULT 0
      );
    `);

    const defaults = [
      ['currency', 'PHP'], ['symbol', '₱'], ['tax_rate', '0'],
      ['default_waste_pct', '5'], ['default_buffer_pct', '10'],
      ['business_name', 'Silken Bakes']
    ];
    for (const [k, v] of defaults) {
      db.run("INSERT OR IGNORE INTO settings(key, value) VALUES (?, ?)", [k, v]);
    }
  })();
  return initPromise;
}

function getDB() {
  if (!db) throw new Error('Database not initialized. Call initDB() first.');
  return db;
}

function query(sql, params = []) {
  const stmt = db.prepare(sql);
  const rows = [];
  while (stmt.step()) rows.push(stmt.getAsObject());
  stmt.free();
  return rows;
}

function run(sql, params = []) {
  const stmt = db.prepare(sql);
  stmt.run(params);
  stmt.free();
}

function generateId() {
// Seed sample products
const sampleProducts = [
  ['prod_1', 'Chocolate Cake', 'Cakes', 450, '', 'CHOC-001', 1],
  ['prod_2', 'Vanilla Cupcake (6pcs)', 'Cupcakes', 300, '', 'VAN-001', 1],
  ['prod_3', 'Ube Pandesal', 'Breads', 60, '', 'UBE-001', 1],
  ['prod_4', 'Cheese Cookie', 'Cookies', 120, '', 'CHEESE-001', 1],
  ['prod_5', 'Mango Float Cake', 'Cakes', 550, '', 'MANGO-001', 1],
  ['prod_6', 'Pan de Sal', 'Breads', 40, '', 'PAN-001', 1]
];
for (const p of sampleProducts) {
  db.run(
    "INSERT OR IGNORE INTO products(id, name, category, price_php, image_base64, sku, active) VALUES (?,?,?,?,?,?,?)",
    p
  );
}

// Seed sample ingredients
const sampleIngredients = [
  ['ing_1', 'Flour', 'kg', 60, 10, 2, 'Local Supplier'],
  ['ing_2', 'Sugar', 'kg', 55, 8, 2, 'Local Supplier'],
  ['ing_3', 'Butter', 'kg', 280, 3, 1, 'Local Supplier'],
  ['ing_4', 'Eggs', 'pcs', 6, 30, 6, 'Local Supplier'],
  ['ing_5', 'Cocoa Powder', 'kg', 320, 2, 0.5, 'Local Supplier'],
  ['ing_6', 'Ube Flavoring', 'ml', 15, 100, 20, 'Local Supplier'],
  ['ing_7', 'Cheese', 'kg', 240, 2, 0.5, 'Local Supplier'],
  ['ing_8', 'Fresh Mango', 'kg', 180, 1, 0.5, 'Local Supplier']
];
for (const ing of sampleIngredients) {
  db.run(
    "INSERT OR IGNORE INTO ingredients(id, name, unit, cost_per_unit_php, stock_qty, min_stock_qty, supplier) VALUES (?,?,?,?,?,?,?)",
    ing
  );
}

// Seed sample product versions
const sampleVersions = [
  ['ver_1', 'prod_1', '8-inch', 450, 1],
  ['ver_2', 'prod_1', '10-inch', 650, 1],
  ['ver_3', 'prod_3', '6 pcs', 60, 1],
  ['ver_4', 'prod_3', '12 pcs', 110, 1],
];
for (const v of sampleVersions) {
  db.run(
    "INSERT OR IGNORE INTO product_versions(id, product_id, name, price_php, active) VALUES (?,?,?,?,?)",
    v
  );
}

// Seed sample recipes
const sampleRecipes = [
  ['ri_1', 'prod_1', 'ver_1', 'ing_1', 0.5, 1, 'whole cake'],
  ['ri_2', 'prod_1', 'ver_1', 'ing_2', 0.3, 1, 'whole cake'],
  ['ri_3', 'prod_1', 'ver_1', 'ing_3', 0.2, 1, 'whole cake'],
  ['ri_4', 'prod_1', 'ver_1', 'ing_4', 4, 1, 'whole cake'],
  ['ri_5', 'prod_1', 'ver_1', 'ing_5', 0.1, 1, 'whole cake'],
  ['ri_6', 'prod_3', 'ver_3', 'ing_1', 0.4, 6, 'pieces'],
  ['ri_7', 'prod_3', 'ver_3', 'ing_2', 0.1, 6, 'pieces'],
  ['ri_8', 'prod_3', 'ver_3', 'ing_3', 0.1, 6, 'pieces'],
  ['ri_9', 'prod_3', 'ver_3', 'ing_4', 2, 6, 'pieces'],
  ['ri_10', 'prod_3', 'ver_3', 'ing_6', 0.05, 6, 'pieces']
];
for (const r of sampleRecipes) {
  db.run(
    "INSERT OR IGNORE INTO recipe_items(id, product_id, version_id, ingredient_id, qty_needed, batch_yield, batch_yield_unit) VALUES (?,?,?,?,?,?,?)",
    r
  );
}

// Seed sample expenses
const today = new Date().toISOString().split('T')[0];
const sampleExpenses = [
  ['exp_1', 'Electricity', 1500, 'Monthly electric bill', today],
  ['exp_2', 'Packaging', 350, 'Cake boxes and wrappers', today]
];
for (const e of sampleExpenses) {
  db.run("INSERT OR IGNORE INTO expenses(id, category, amount_php, description, date) VALUES (?,?,?,?,?)", e);
}
  return 'id_' + Date.now().toString(36) + Math.random().toString(36).slice(2, 9);
}

function formatPHP(num) {
  return new Intl.NumberFormat('en-PH', {
    style: 'currency', currency: 'PHP', minimumFractionDigits: 2
  }).format(num || 0);
}

export { initDB, getDB, query, run, generateId, formatPHP };