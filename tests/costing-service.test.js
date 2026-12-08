const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const test = require('node:test');
const { initializeDatabase } = require('../electron/database/connection');
const { createCostingService } = require('../electron/costing/service');
const { createIngredientService } = require('../electron/ingredients/service');
const { createProductService } = require('../electron/products/service');
const { createRecipeService } = require('../electron/recipes/service');

function createWorkspace(t) {
  const directory = fs.mkdtempSync(path.join(os.tmpdir(), 'silken-costing-'));
  let database = initializeDatabase(path.join(directory, 'test.sqlite3'));
  let ingredients = createIngredientService(database);
  let products = createProductService(database);
  let recipes = createRecipeService(database);
  let costing = createCostingService(database, { ingredients, products, recipes });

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
    get ingredients() {
      return ingredients;
    },
    get products() {
      return products;
    },
    get recipes() {
      return recipes;
    },
    get costing() {
      return costing;
    },
    reopen() {
      database.close();
      database = initializeDatabase(path.join(directory, 'test.sqlite3'));
      ingredients = createIngredientService(database);
      products = createProductService(database);
      recipes = createRecipeService(database);
      costing = createCostingService(database, { ingredients, products, recipes });
    }
  };
}

function setupCosting(workspace) {
  const product = workspace.products.save({
    name: 'Classic Cheesecake',
    category: 'Cheesecake'
  });
  const version = workspace.products.saveVersion(product.id, { name: '6-inch' });
  const ingredient = workspace.ingredients.save({
    name: 'Cream Cheese',
    category: 'Dairy',
    purchaseQuantity: '1000',
    purchaseUnit: 'g',
    purchasePrice: '500.00'
  });
  const recipe = workspace.recipes.save({
    productId: product.id,
    variantId: version.id,
    name: 'Classic batch',
    yieldQuantity: '2',
    yieldUnit: 'cheesecakes',
    ingredients: [{ ingredientId: ingredient.id, quantity: '500', unit: 'g' }]
  });
  const category = workspace.costing.saveCategory({ name: 'Kitchen overhead' });
  return { product, version, ingredient, recipe, category };
}

function inputFor(setup, overrides = {}) {
  return {
    productId: setup.product.id,
    variantId: setup.version.id,
    recipeId: setup.recipe.id,
    additionalCosts: [
      {
        categoryId: setup.category.id,
        name: 'Fixed batch charge',
        applicationMethod: 'batch_fixed',
        amount: '20.00',
        notes: ''
      },
      {
        categoryId: setup.category.id,
        name: 'Per cheesecake packaging',
        applicationMethod: 'per_unit',
        amount: '5.00',
        notes: ''
      },
      {
        categoryId: setup.category.id,
        name: 'Overhead',
        applicationMethod: 'percentage',
        percentage: '10.00',
        percentageBasis: 'base_production',
        notes: ''
      }
    ],
    pricing: {
      method: 'target_margin',
      targetMargin: '35.00',
      roundingMethod: 'none'
    },
    ...overrides
  };
}

test('calculates ingredient, additional, unit, margin, and markup costs in centavos', (t) => {
  const workspace = createWorkspace(t);
  const setup = setupCosting(workspace);
  const preview = workspace.costing.preview(inputFor(setup));

  assert.equal(preview.ingredients[0].lineCostCents, 25_000);
  assert.equal(preview.totalIngredientCostCents, 25_000);
  assert.equal(preview.totalAdditionalCostCents, 5_800);
  assert.equal(preview.totalProductionCostCents, 30_800);
  assert.equal(preview.costPerUnitCents, 15_400);
  assert.equal(preview.pricing.sellingPriceCents, 23_692);
  assert.equal(preview.pricing.marginBps, 3_500);
  assert.equal(preview.pricing.profitPerBatchCents, 16_584);
  assert.equal(workspace.database.prepare('SELECT COUNT(*) AS count FROM costings').get().count, 0);

  const markup = workspace.costing.preview(inputFor(setup, {
    pricing: { method: 'markup', markup: '25.00', roundingMethod: 'nearest_5' }
  }));
  assert.equal(markup.pricing.sellingPriceCents, 19_500);
  assert.equal(markup.pricing.markupBps, 2_662);
  assert.equal(markup.pricing.batchRevenueCents, 39_000);
  assert.equal(markup.pricing.profitPerBatchCents, 8_200);
});

test('scales recipe ingredients for order counts and reports full batches', (t) => {
  const workspace = createWorkspace(t);
  const product = workspace.products.save({
    name: 'Cheesecake Slices',
    category: 'Cheesecake'
  });
  const creamCheese = workspace.ingredients.save({
    name: 'Cream cheese',
    category: 'Dairy',
    purchaseQuantity: '1',
    purchaseUnit: 'kg',
    purchasePrice: '500.00'
  });
  const sugar = workspace.ingredients.save({
    name: 'Sugar',
    category: 'Pantry',
    purchaseQuantity: '1',
    purchaseUnit: 'kg',
    purchasePrice: '80.00'
  });
  const eggs = workspace.ingredients.save({
    name: 'Eggs',
    category: 'Dairy',
    purchaseQuantity: '1',
    purchaseUnit: 'dozen',
    purchasePrice: '144.00'
  });
  const recipe = workspace.recipes.save({
    productId: product.id,
    variantId: null,
    name: 'Ten-slice batch',
    yieldQuantity: '10',
    yieldUnit: 'slices',
    ingredients: [
      { ingredientId: creamCheese.id, quantity: '500', unit: 'g' },
      { ingredientId: sugar.id, quantity: '150', unit: 'g' },
      { ingredientId: eggs.id, quantity: '3', unit: 'piece' }
    ]
  });

  const requirements = workspace.costing.calculateIngredientRequirements({
    productId: product.id,
    variantId: null,
    recipeId: recipe.id,
    orderCount: 20,
    piecesPerOrder: 2
  });

  assert.equal(requirements.totalPieces, 40);
  assert.equal(requirements.recipeYield, '10');
  assert.equal(requirements.requiredBatches, '4');
  assert.equal(requirements.wholeBatches, 4);
  assert.deepEqual(
    requirements.ingredients.map((item) => item.requiredQuantityMicros),
    [2_000_000_000, 600_000_000, 12_000_000]
  );

  const partialBatch = workspace.costing.calculateIngredientRequirements({
    productId: product.id,
    variantId: null,
    recipeId: recipe.id,
    orderCount: 1,
    piecesPerOrder: 3
  });
  assert.equal(partialBatch.requiredBatches, '0.3');
  assert.equal(partialBatch.wholeBatches, 1);
  assert.deepEqual(
    partialBatch.ingredients.map((item) => item.wholeBatchQuantityMicros),
    [500_000_000, 150_000_000, 3_000_000]
  );
});

test('marks zero-priced ingredients for review instead of implying a complete cost', (t) => {
  const workspace = createWorkspace(t);
  const setup = setupCosting(workspace);
  workspace.ingredients.save({
    id: setup.ingredient.id,
    name: 'Cream Cheese',
    category: 'Dairy',
    purchaseQuantity: '1000',
    purchaseUnit: 'g',
    purchasePrice: '0.00'
  });

  const preview = workspace.costing.preview({
    productId: setup.product.id,
    variantId: setup.version.id,
    recipeId: setup.recipe.id,
    additionalCosts: [],
    pricing: { method: 'markup', markup: '25.00', roundingMethod: 'none' }
  });

  assert.equal(preview.ingredients[0].purchasePriceCents, 0);
  assert.ok(preview.warnings.some((warning) => warning.includes('zero purchase price')));
});

test('rejects invalid ingredient requirement counts', (t) => {
  const workspace = createWorkspace(t);
  const setup = setupCosting(workspace);
  assert.throws(() => workspace.costing.calculateIngredientRequirements({
    productId: setup.product.id,
    variantId: setup.version.id,
    recipeId: setup.recipe.id,
    orderCount: 1.5,
    piecesPerOrder: 2
  }), /non-negative whole number/);
});

test('saves immutable costing and price snapshots and flags changed source prices', (t) => {
  const workspace = createWorkspace(t);
  const setup = setupCosting(workspace);
  const saved = workspace.costing.save(inputFor(setup));
  assert.equal(saved.totalProductionCostCents, 30_800);
  assert.equal(saved.pricing.sellingPriceCents, 23_692);
  assert.equal(workspace.costing.overview().rows[0].status, 'costed');

  workspace.ingredients.save({
    id: setup.ingredient.id,
    name: 'Cream Cheese',
    category: 'Dairy',
    purchaseQuantity: '1000',
    purchaseUnit: 'g',
    purchasePrice: '600.00'
  });

  const overview = workspace.costing.overview();
  assert.equal(overview.rows[0].status, 'needs_review');
  const history = workspace.costing.history({
    productId: setup.product.id,
    variantId: setup.version.id,
    recipeId: setup.recipe.id
  });
  assert.equal(history.length, 1);
  assert.equal(history[0].totalProductionCostCents, 30_800);
  assert.equal(history[0].pricing.sellingPriceCents, 23_692);
  assert.equal(history[0].ingredients[0].purchaseQuantityMicros, 1_000_000_000);
  assert.equal(history[0].ingredients[0].purchaseUnit, 'g');
  assert.equal(history[0].ingredients[0].purchasePriceCents, 50_000);
  assert.equal(history[0].status, 'historical');

  workspace.reopen();
  assert.equal(workspace.costing.getSnapshot(saved.id).totalProductionCostCents, 30_800);
  assert.equal(
    workspace.database.prepare('SELECT MAX(version) AS version FROM schema_migrations').get().version,
    7
  );
});

test('normalizes kg, liters, and dozen purchases against compatible recipe units', (t) => {
  const workspace = createWorkspace(t);
  const product = workspace.products.save({
    name: 'Assorted Cheesecake',
    category: 'Cheesecake'
  });
  const ingredients = [
    workspace.ingredients.save({
      name: 'Sugar',
      category: 'Pantry',
      purchaseQuantity: '1',
      purchaseUnit: 'kg',
      purchasePrice: '80.00'
    }),
    workspace.ingredients.save({
      name: 'Cream',
      category: 'Dairy',
      purchaseQuantity: '1',
      purchaseUnit: 'L',
      purchasePrice: '400.00'
    }),
    workspace.ingredients.save({
      name: 'Eggs',
      category: 'Dairy',
      purchaseQuantity: '1',
      purchaseUnit: 'dozen',
      purchasePrice: '144.00'
    })
  ];
  const recipe = workspace.recipes.save({
    productId: product.id,
    variantId: null,
    name: 'Mixed-unit batch',
    yieldQuantity: '2',
    yieldUnit: 'dessert cups',
    ingredients: [
      { ingredientId: ingredients[0].id, quantity: '500', unit: 'g' },
      { ingredientId: ingredients[1].id, quantity: '500', unit: 'ml' },
      { ingredientId: ingredients[2].id, quantity: '6', unit: 'piece' }
    ]
  });
  const result = workspace.costing.preview({
    productId: product.id,
    recipeId: recipe.id,
    additionalCosts: [],
    pricing: {
      method: 'manual',
      manualPrice: '200.00',
      roundingMethod: 'none'
    }
  });

  assert.deepEqual(
    result.ingredients.map((item) => item.lineCostCents),
    [4_000, 20_000, 7_200]
  );
  assert.equal(result.totalIngredientCostCents, 31_200);
  assert.equal(result.costPerUnitCents, 15_600);
  assert.equal(result.pricing.sellingPriceCents, 20_000);
  assert.equal(result.pricing.marginBps, 2_200);
});

test('calculates line cost from exact package price even when display unit cost rounds to zero', (t) => {
  const workspace = createWorkspace(t);
  const product = workspace.products.save({
    name: 'Bulk Test Product',
    category: 'Other'
  });
  const ingredient = workspace.ingredients.save({
    name: 'Fine powder',
    category: 'Pantry',
    purchaseQuantity: '100000',
    purchaseUnit: 'g',
    purchasePrice: '1.00'
  });
  const recipe = workspace.recipes.save({
    productId: product.id,
    variantId: null,
    name: 'Large production batch',
    yieldQuantity: '1',
    yieldUnit: 'batch',
    ingredients: [{ ingredientId: ingredient.id, quantity: '500000', unit: 'g' }]
  });

  const result = workspace.costing.preview({
    productId: product.id,
    recipeId: recipe.id,
    additionalCosts: [],
    pricing: {
      method: 'manual',
      manualPrice: '10.00',
      roundingMethod: 'none'
    }
  });

  assert.equal(ingredient.unitCostScaled, 0);
  assert.equal(result.ingredients[0].lineCostCents, 500);
  assert.equal(result.totalProductionCostCents, 500);
});

test('rejects invalid pricing and preserves category archive history', (t) => {
  const workspace = createWorkspace(t);
  const setup = setupCosting(workspace);
  assert.throws(
    () => workspace.costing.preview(inputFor(setup, {
      pricing: { method: 'target_margin', targetMargin: '100.00', roundingMethod: 'none' }
    })),
    /outside the supported range/
  );
  assert.throws(
    () => workspace.costing.preview(inputFor(setup, {
      additionalCosts: [{
        categoryId: setup.category.id,
        name: 'Invalid percentage',
        applicationMethod: 'percentage',
        percentage: '10',
        percentageBasis: 'unknown'
      }]
    })),
    /valid percentage basis/
  );

  workspace.costing.setCategoryArchived(setup.category.id, true);
  assert.equal(workspace.costing.listCategories()[0], undefined);
  assert.equal(workspace.costing.listCategories(true)[0].status, 'archived');
});
