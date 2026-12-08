const assert = require('node:assert/strict');
const { test } = require('node:test');
const initSqlJs = require('sql.js');
const { createBrowserDatabase } = require('../src/renderer/browser-database');

test('browser database migrations and records persist through the storage adapter', async () => {
  const SQL = await initSqlJs();
  let savedBytes = null;
  const storage = {
    async load() {
      return savedBytes ? new Uint8Array(savedBytes) : null;
    },
    async save(bytes) {
      savedBytes = new Uint8Array(bytes);
    }
  };

  const firstDatabase = await createBrowserDatabase({ SQL, storage });
  const insert = firstDatabase.prepare(`
    INSERT INTO ingredients (
      name, category, purchase_quantity_micros, purchase_unit,
      normalized_quantity_micros, purchase_price_cents, unit_cost_scaled,
      supplier, notes
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);
  const result = insert.run(
    'Cream cheese',
    'Dairy',
    1000000,
    'g',
    1000000,
    12500,
    12500000000,
    '',
    ''
  );
  assert.equal(result.lastInsertRowid, 1);
  await firstDatabase.flush();
  firstDatabase.close();

  const secondDatabase = await createBrowserDatabase({ SQL, storage });
  assert.deepEqual(
    secondDatabase.prepare('SELECT name, purchase_price_cents FROM ingredients').all(),
    [{ name: 'Cream cheese', purchase_price_cents: 12500 }]
  );
  secondDatabase.close();
});
