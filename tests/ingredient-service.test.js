const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const test = require('node:test');
const { initializeDatabase } = require('../electron/database/connection');
const { createIngredientService } = require('../electron/ingredients/service');

function createTestWorkspace(t) {
  const directory = fs.mkdtempSync(path.join(os.tmpdir(), 'silken-ingredients-'));
  let database = initializeDatabase(path.join(directory, 'test.sqlite3'));
  let service = createIngredientService(database);

  t.after(() => {
    if (database && database.isOpen) {
      database.close();
    }
    fs.rmSync(directory, { recursive: true, force: true });
  });

  return {
    directory,
    get database() {
      return database;
    },
    get service() {
      return service;
    },
    reopen() {
      database.close();
      database = initializeDatabase(path.join(directory, 'test.sqlite3'));
      service = createIngredientService(database);
    }
  };
}

function ingredient(overrides = {}) {
  return {
    name: 'Cream Cheese',
    category: 'Dairy',
    purchaseQuantity: '1000',
    purchaseUnit: 'g',
    purchasePrice: '500.00',
    supplier: 'Local supplier',
    notes: '',
    ...overrides
  };
}

test('preserves previous package and price data when purchase details change', (t) => {
  const workspace = createTestWorkspace(t);
  const created = workspace.service.save(ingredient());
  assert.equal(workspace.service.getById(created.id).name, 'Cream Cheese');
  assert.throws(() => workspace.service.getById(9999), /Ingredient was not found/);
  workspace.service.save({
    ...ingredient({ supplier: 'Updated supplier' }),
    id: created.id
  });
  assert.equal(workspace.service.priceHistory(created.id).history.length, 0);

  const updated = workspace.service.save({
    ...ingredient({
      purchaseQuantity: '2',
      purchaseUnit: 'kg',
      purchasePrice: '600.00'
    }),
    id: created.id
  });

  assert.equal(updated.purchaseQuantityMicros, 2_000_000);
  assert.equal(updated.purchaseUnit, 'kg');
  assert.equal(updated.purchasePriceCents, 60_000);

  const history = workspace.service.priceHistory(created.id);
  assert.equal(history.history.length, 1);
  assert.equal(history.history[0].purchaseQuantityMicros, 1_000_000_000);
  assert.equal(history.history[0].purchaseUnit, 'g');
  assert.equal(history.history[0].purchasePriceCents, 50_000);
  assert.equal(history.history[0].unitCostScaled, 5_000);
});

test('supports search, filters, sorting, archive, and restore', (t) => {
  const workspace = createTestWorkspace(t);
  const cream = workspace.service.save(ingredient());
  workspace.service.save(ingredient({
    name: 'Caster Sugar',
    category: 'Pantry',
    purchaseQuantity: '1',
    purchaseUnit: 'kg',
    purchasePrice: '80.00'
  }));

  assert.equal(workspace.service.list({ search: 'cream' }).length, 1);
  assert.equal(workspace.service.list({ search: '%' }).length, 0);
  assert.equal(workspace.service.list({ category: 'Pantry' })[0].name, 'Caster Sugar');
  assert.deepEqual(
    workspace.service.list({ status: 'all', sortBy: 'name', sortDirection: 'desc' })
      .map((item) => item.name),
    ['Cream Cheese', 'Caster Sugar']
  );
  assert.deepEqual(workspace.service.summary(), {
    activeCount: 2,
    archivedCount: 0,
    categoryCount: 2
  });

  workspace.service.setArchived(cream.id, true);
  assert.equal(workspace.service.list().length, 1);
  assert.equal(workspace.service.list({ status: 'archived' })[0].id, cream.id);
  workspace.service.setArchived(cream.id, false);
  assert.equal(workspace.service.list().length, 2);
});

test('validates required data and keeps saved records after reopening the database', (t) => {
  const workspace = createTestWorkspace(t);
  assert.throws(() => workspace.service.save(ingredient({ name: '  ' })), /Ingredient name/);
  assert.throws(() => workspace.service.save(ingredient({ purchaseQuantity: '-1' })), /non-negative number/);
  assert.throws(() => workspace.service.save(ingredient({ purchasePrice: '-1' })), /non-negative number/);
  assert.throws(() => workspace.service.save(ingredient({ purchaseUnit: '' })), /supported purchase unit/);

  workspace.service.save(ingredient());
  workspace.reopen();

  const persisted = workspace.service.list();
  assert.equal(persisted.length, 1);
  assert.equal(persisted[0].name, 'Cream Cheese');
  assert.equal(workspace.database.prepare('SELECT MAX(version) AS version FROM schema_migrations').get().version, 7);
});
