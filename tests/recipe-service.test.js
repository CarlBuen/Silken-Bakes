const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const test = require('node:test');
const { initializeDatabase } = require('../electron/database/connection');
const { createIngredientService } = require('../electron/ingredients/service');
const { createProductService } = require('../electron/products/service');
const { createRecipeService } = require('../electron/recipes/service');

function createTestWorkspace(t) {
  const directory = fs.mkdtempSync(path.join(os.tmpdir(), 'silken-recipes-'));
  let database = initializeDatabase(path.join(directory, 'test.sqlite3'));
  let products = createProductService(database);
  let ingredients = createIngredientService(database);
  let recipes = createRecipeService(database);

  t.after(() => {
    if (database && database.isOpen) {
      database.close();
    }
    fs.rmSync(directory, { recursive: true, force: true });
  });

  return {
    get database() {
      return database;
    },
    get products() {
      return products;
    },
    get ingredients() {
      return ingredients;
    },
    get recipes() {
      return recipes;
    },
    reopen() {
      database.close();
      database = initializeDatabase(path.join(directory, 'test.sqlite3'));
      products = createProductService(database);
      ingredients = createIngredientService(database);
      recipes = createRecipeService(database);
    }
  };
}

function recipe(productId, variantId, ingredients, overrides = {}) {
  return {
    productId,
    variantId,
    name: 'Classic batch',
    description: 'Base cheesecake recipe.',
    yieldQuantity: '1',
    yieldUnit: 'whole cheesecake',
    preparationNotes: 'Bake until set.',
    ingredients,
    ...overrides
  };
}

function createIngredients(service) {
  const creamCheese = service.save({
    name: 'Cream Cheese',
    category: 'Dairy',
    purchaseQuantity: '1000',
    purchaseUnit: 'g',
    purchasePrice: '500.00'
  });
  const eggs = service.save({
    name: 'Eggs',
    category: 'Dairy',
    purchaseQuantity: '12',
    purchaseUnit: 'piece',
    purchasePrice: '144.00'
  });
  const heavyCream = service.save({
    name: 'Heavy Cream',
    category: 'Dairy',
    purchaseQuantity: '1000',
    purchaseUnit: 'ml',
    purchasePrice: '400.00'
  });
  return { creamCheese, eggs, heavyCream };
}

test('saves version-specific recipes with real ingredient references and costing retrieval', (t) => {
  const workspace = createTestWorkspace(t);
  const product = workspace.products.save({
    name: 'Classic Cheesecake',
    category: 'Cheesecake'
  });
  const version = workspace.products.saveVersion(product.id, { name: '6-inch' });
  const { creamCheese, eggs, heavyCream } = createIngredients(workspace.ingredients);

  const created = workspace.recipes.save(recipe(product.id, version.id, [
    { ingredientId: creamCheese.id, quantity: '500', unit: 'g' },
    { ingredientId: eggs.id, quantity: '0.25', unit: 'dozen' },
    { ingredientId: heavyCream.id, quantity: '0.5', unit: 'L' }
  ]));

  assert.equal(created.productId, product.id);
  assert.equal(created.variantId, version.id);
  assert.equal(created.yieldQuantityMicros, 1_000_000);
  assert.equal(created.yieldUnit, 'whole cheesecake');
  assert.equal(created.ingredients.length, 3);
  assert.equal(created.ingredients[0].ingredientId, creamCheese.id);
  assert.equal(created.ingredients[0].quantityMicros, 500_000_000);
  assert.equal(created.ingredients[0].measurementGroup, 'weight');
  assert.deepEqual(created.ingredients[0].availableUnits, ['g', 'kg']);
  assert.equal(created.ingredients[1].measurementGroup, 'count');
  assert.deepEqual(created.ingredients[1].availableUnits, ['piece', 'dozen']);
  assert.equal(created.ingredients[1].unit, 'dozen');
  assert.equal(created.ingredients[2].measurementGroup, 'volume');
  assert.deepEqual(created.ingredients[2].availableUnits, ['ml', 'L']);
  assert.equal(created.ingredients[1].normalizedQuantityMicros, 3_000_000);
  assert.equal(created.ingredients[2].normalizedQuantityMicros, 500_000_000);
  assert.throws(
    () => workspace.ingredients.save({
      id: creamCheese.id,
      name: 'Cream Cheese',
      category: 'Dairy',
      purchaseQuantity: '1000',
      purchaseUnit: 'ml',
      purchasePrice: '500.00'
    }),
    /measurement group cannot change/
  );

  assert.equal(workspace.recipes.list({ productId: product.id, variantId: version.id })[0].id, created.id);
  assert.equal(workspace.recipes.getRecipesByProduct(product.id)[0].id, created.id);
  assert.equal(workspace.recipes.getRecipeIngredients(created.id).length, 3);
  assert.equal(workspace.recipes.searchIngredients('Cream')[0].baseUnit, 'g');

  const catalog = workspace.recipes.getCostingCatalog();
  assert.equal(catalog[0].versions[0].id, version.id);
  assert.equal(catalog[0].recipes[0].id, created.id);
  assert.equal(catalog[0].recipes[0].ingredients[1].ingredientId, eggs.id);
});

test('validates recipe units, version ownership, quantities, and ingredient references atomically', (t) => {
  const workspace = createTestWorkspace(t);
  const product = workspace.products.save({ name: 'Classic Cheesecake', category: 'Cheesecake' });
  const version = workspace.products.saveVersion(product.id, { name: '6-inch' });
  const otherProduct = workspace.products.save({ name: 'Lemon Tart', category: 'Desserts' });
  const { creamCheese, eggs } = createIngredients(workspace.ingredients);

  assert.throws(
    () => workspace.recipes.save(recipe(product.id, version.id, [
      { ingredientId: eggs.id, quantity: '250', unit: 'g' }
    ])),
    /measurement group/
  );
  assert.throws(
    () => workspace.recipes.save(recipe(otherProduct.id, version.id, [
      { ingredientId: creamCheese.id, quantity: '1', unit: 'kg' }
    ])),
    /does not belong/
  );
  assert.throws(
    () => workspace.recipes.save(recipe(product.id, null, [
      { ingredientId: creamCheese.id, quantity: '0', unit: 'g' }
    ])),
    /supported range/
  );
  assert.throws(
    () => workspace.recipes.save(recipe(product.id, null, [
      { ingredientId: creamCheese.id, quantity: '1', unit: 'g' },
      { ingredientId: creamCheese.id, quantity: '2', unit: 'kg' }
    ])),
    /only once/
  );
  assert.throws(
    () => workspace.recipes.save(recipe(product.id, null, [
      { ingredientId: 9999, quantity: '1', unit: 'g' }
    ])),
    /no longer exist/
  );
  assert.equal(workspace.recipes.list({ status: 'all' }).length, 0);
});

test('edits, archives, restores, and persists recipe ingredient rows', (t) => {
  const workspace = createTestWorkspace(t);
  const product = workspace.products.save({ name: 'Classic Cheesecake', category: 'Cheesecake' });
  const { creamCheese, eggs } = createIngredients(workspace.ingredients);
  const created = workspace.recipes.save(recipe(product.id, null, [
    { ingredientId: creamCheese.id, quantity: '500', unit: 'g' }
  ]));

  const updated = workspace.recipes.save(recipe(product.id, null, [
    { ingredientId: eggs.id, quantity: '2', unit: 'piece' }
  ], {
    id: created.id,
    name: 'Updated batch',
    yieldQuantity: '2',
    yieldUnit: 'whole cheesecakes'
  }));
  assert.equal(updated.id, created.id);
  assert.equal(updated.name, 'Updated batch');
  assert.equal(updated.ingredients.length, 1);
  assert.equal(updated.ingredients[0].ingredientId, eggs.id);

  workspace.recipes.setArchived(created.id, true);
  assert.equal(workspace.recipes.list({ status: 'active' }).length, 0);
  workspace.recipes.setArchived(created.id, false);
  workspace.reopen();

  assert.equal(workspace.database.prepare('SELECT MAX(version) AS version FROM schema_migrations').get().version, 7);
  const persisted = workspace.recipes.getRecipeById(created.id);
  assert.equal(persisted.ingredients[0].ingredientId, eggs.id);
  assert.equal(persisted.ingredients[0].quantityMicros, 2_000_000);
});
