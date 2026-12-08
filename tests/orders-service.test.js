const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const test = require('node:test');
const { initializeDatabase } = require('../electron/database/connection');
const { createCostingService } = require('../electron/costing/service');
const { createIngredientService } = require('../electron/ingredients/service');
const { createOrderService, localDateString } = require('../electron/orders/service');
const { createProductService } = require('../electron/products/service');
const { createRecipeService } = require('../electron/recipes/service');
const {
  applyRemoteRecord,
  entityTypes,
  serializeRecord
} = require('../electron/sync/codec');

function createWorkspace(t) {
  const directory = fs.mkdtempSync(path.join(os.tmpdir(), 'silken-orders-'));
  let database = initializeDatabase(path.join(directory, 'test.sqlite3'));
  let ingredients = createIngredientService(database);
  let products = createProductService(database);
  let recipes = createRecipeService(database);
  let costing = createCostingService(database, { ingredients, products, recipes });
  let orders = createOrderService(database, { recipes, costing });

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
    get orders() {
      return orders;
    },
    reopen() {
      database.close();
      database = initializeDatabase(path.join(directory, 'test.sqlite3'));
      ingredients = createIngredientService(database);
      products = createProductService(database);
      recipes = createRecipeService(database);
      costing = createCostingService(database, { ingredients, products, recipes });
      orders = createOrderService(database, { recipes, costing });
    }
  };
}

function createPricedProduct(workspace, name, price) {
  const product = workspace.products.save({ name, category: 'Cheesecake' });
  const version = workspace.products.saveVersion(product.id, { name: '6-inch' });
  const ingredient = workspace.ingredients.save({
    name: `${name} ingredient`,
    category: 'Dairy',
    purchaseQuantity: '1000',
    purchaseUnit: 'g',
    purchasePrice: '200.00'
  });
  const recipe = workspace.recipes.save({
    productId: product.id,
    variantId: version.id,
    name: `${name} recipe`,
    yieldQuantity: '1',
    yieldUnit: 'cheesecake',
    ingredients: [{ ingredientId: ingredient.id, quantity: '250', unit: 'g' }]
  });
  const costing = workspace.costing.save({
    productId: product.id,
    variantId: version.id,
    recipeId: recipe.id,
    additionalCosts: [],
    pricing: { method: 'manual', manualPrice: price, roundingMethod: 'none' }
  });
  return { product, version, recipe, ingredient, costing };
}

function dates() {
  const today = localDateString();
  const fulfillment = new Date();
  fulfillment.setDate(fulfillment.getDate() + 4);
  return {
    orderDate: today,
    fulfillmentDate: localDateString(fulfillment)
  };
}

function deliveryOrder(items, overrides = {}) {
  return {
    customerName: 'Mina Santos',
    contactNumber: '09171234567',
    deliveryAddress: '12 Sampaguita Street',
    customerNotes: 'Call on arrival.',
    ...dates(),
    fulfillmentMethod: 'delivery',
    fulfillmentStatus: 'pending',
    paymentStatus: 'unpaid',
    paymentMethod: '',
    paymentMethodOther: '',
    discount: '5.00',
    deliveryFee: '12.00',
    orderNotes: 'Write a birthday message.',
    items,
    ...overrides
  };
}

function priceFor(workspace, productId, variantId) {
  const product = workspace.orders.productCatalog()
    .find((item) => item.productId === productId);
  return product.variants.find((item) => item.variantId === variantId).prices[0];
}

test('creates multi-product orders from saved costing prices and calculates centavo totals', (t) => {
  const workspace = createWorkspace(t);
  const classic = createPricedProduct(workspace, 'Classic Cheesecake', '120.00');
  const strawberry = createPricedProduct(workspace, 'Strawberry Cheesecake', '80.50');
  const classicPrice = priceFor(workspace, classic.product.id, classic.version.id);
  const strawberryPrice = priceFor(workspace, strawberry.product.id, strawberry.version.id);

  const order = workspace.orders.save(deliveryOrder([
    {
      productId: classic.product.id,
      variantId: classic.version.id,
      costingId: classicPrice.costingId,
      quantity: 2
    },
    {
      productId: strawberry.product.id,
      variantId: strawberry.version.id,
      costingId: strawberryPrice.costingId,
      quantity: 1
    }
  ]));

  assert.match(order.orderNumber, /^SB-\d{8}-0001$/);
  assert.equal(order.items.length, 2);
  assert.equal(order.items[0].unitPriceCents, 12_000);
  assert.equal(order.items[0].lineSubtotalCents, 24_000);
  assert.equal(order.items[1].unitPriceCents, 8_050);
  assert.equal(order.subtotalCents, 32_050);
  assert.equal(order.discountCents, 500);
  assert.equal(order.deliveryFeeCents, 1_200);
  assert.equal(order.totalCents, 32_750);
  assert.equal(order.paymentStatus, 'unpaid');
  assert.equal(order.fulfillmentStatus, 'pending');
});

test('keeps saved item prices unchanged after a costing update and database reopen', (t) => {
  const workspace = createWorkspace(t);
  const fixture = createPricedProduct(workspace, 'Classic Cheesecake', '120.00');
  const originalPrice = priceFor(workspace, fixture.product.id, fixture.version.id);
  const order = workspace.orders.save(deliveryOrder([{
    productId: fixture.product.id,
    variantId: fixture.version.id,
    costingId: originalPrice.costingId,
    quantity: 1
  }], { discount: '0', deliveryFee: '0' }));

  const revisedCosting = workspace.costing.save({
    productId: fixture.product.id,
    variantId: fixture.version.id,
    recipeId: fixture.recipe.id,
    additionalCosts: [],
    pricing: { method: 'manual', manualPrice: '150.00', roundingMethod: 'none' }
  });
  workspace.reopen();

  const updated = workspace.orders.save({
    ...deliveryOrder([{
      id: order.items[0].id,
      productId: fixture.product.id,
      variantId: fixture.version.id,
      costingId: originalPrice.costingId,
      quantity: 3
    }], {
      id: order.id,
      discount: '0',
      deliveryFee: '0',
      customerName: 'Mina S.'
    })
  });
  assert.equal(updated.items[0].unitPriceCents, 12_000);
  assert.equal(updated.items[0].lineSubtotalCents, 36_000);
  assert.equal(updated.totalCents, 36_000);
  assert.equal(updated.customerName, 'Mina S.');
  assert.equal(
    workspace.orders.productCatalog()[0].variants[0].prices[0].costingId,
    revisedCosting.id
  );
});

test('edits order lines by updating, adding, and removing products transactionally', (t) => {
  const workspace = createWorkspace(t);
  const classic = createPricedProduct(workspace, 'Classic Cheesecake', '120.00');
  const strawberry = createPricedProduct(workspace, 'Strawberry Cheesecake', '80.50');
  const classicPrice = priceFor(workspace, classic.product.id, classic.version.id);
  const strawberryPrice = priceFor(workspace, strawberry.product.id, strawberry.version.id);
  const original = workspace.orders.save(deliveryOrder([
    {
      productId: classic.product.id,
      variantId: classic.version.id,
      costingId: classicPrice.costingId,
      quantity: 1
    },
    {
      productId: strawberry.product.id,
      variantId: strawberry.version.id,
      costingId: strawberryPrice.costingId,
      quantity: 1
    }
  ]));

  const edited = workspace.orders.save(deliveryOrder([
    {
      id: original.items[0].id,
      productId: classic.product.id,
      variantId: classic.version.id,
      costingId: classicPrice.costingId,
      quantity: 2
    },
    {
      productId: strawberry.product.id,
      variantId: strawberry.version.id,
      costingId: strawberryPrice.costingId,
      quantity: 3
    }
  ], {
    id: original.id,
    discount: '10.00',
    deliveryFee: '0'
  }));

  assert.equal(edited.items.length, 2);
  assert.equal(edited.items[0].id, original.items[0].id);
  assert.equal(edited.items[0].lineSubtotalCents, 24_000);
  assert.notEqual(edited.items[1].id, original.items[1].id);
  assert.equal(edited.items[1].lineSubtotalCents, 24_150);
  assert.equal(edited.totalCents, 47_150);
  assert.throws(
    () => workspace.orders.save(deliveryOrder([], { id: original.id })),
    /between 1 and 100 product lines/
  );
  assert.equal(workspace.orders.details(original.id).items.length, 2);
});

test('exposes latest saved prices per recipe when a version has multiple costings', (t) => {
  const workspace = createWorkspace(t);
  const fixture = createPricedProduct(workspace, 'Classic Cheesecake', '120.00');
  const secondRecipe = workspace.recipes.save({
    productId: fixture.product.id,
    variantId: fixture.version.id,
    name: 'Chocolate topping recipe',
    yieldQuantity: '1',
    yieldUnit: 'cheesecake',
    ingredients: [{ ingredientId: fixture.ingredient.id, quantity: '50', unit: 'g' }]
  });
  const secondCosting = workspace.costing.save({
    productId: fixture.product.id,
    variantId: fixture.version.id,
    recipeId: secondRecipe.id,
    additionalCosts: [],
    pricing: { method: 'manual', manualPrice: '180.00', roundingMethod: 'none' }
  });
  const variant = workspace.orders.productCatalog()[0].variants[0];

  assert.equal(variant.prices.length, 2);
  assert.ok(variant.prices.some((price) => price.costingId === fixture.costing.id));
  assert.equal(
    variant.prices.find((price) => price.costingId === secondCosting.id).sellingPriceCents,
    18_000
  );
});

test('keeps payment and fulfillment updates independent and validates method-specific statuses', (t) => {
  const workspace = createWorkspace(t);
  const fixture = createPricedProduct(workspace, 'Classic Cheesecake', '120.00');
  const price = priceFor(workspace, fixture.product.id, fixture.version.id);
  const order = workspace.orders.save(deliveryOrder([{
    productId: fixture.product.id,
    variantId: fixture.version.id,
    costingId: price.costingId,
    quantity: 1
  }]));

  const paid = workspace.orders.setPayment(order.id, {
    paymentStatus: 'paid',
    paymentMethod: 'gcash',
    paymentMethodOther: ''
  });
  assert.equal(paid.paymentStatus, 'paid');
  assert.equal(paid.paymentMethod, 'gcash');
  assert.equal(paid.fulfillmentStatus, 'pending');

  const delivered = workspace.orders.setFulfillmentStatus(order.id, 'delivered');
  assert.equal(delivered.fulfillmentStatus, 'delivered');
  assert.equal(delivered.paymentStatus, 'paid');
  assert.throws(
    () => workspace.orders.setFulfillmentStatus(order.id, 'ready_for_pickup'),
    /not available/
  );
  assert.throws(
    () => workspace.orders.setPayment(order.id, {
      paymentStatus: 'paid',
      paymentMethod: 'other',
      paymentMethodOther: ''
    }),
    /Enter the name/
  );

  const unpaid = workspace.orders.setPayment(order.id, {
    paymentStatus: 'unpaid',
    paymentMethod: '',
    paymentMethodOther: ''
  });
  assert.equal(unpaid.paymentStatus, 'unpaid');
  assert.equal(unpaid.paymentMethod, '');
  assert.equal(unpaid.fulfillmentStatus, 'delivered');
  const cancelled = workspace.orders.setFulfillmentStatus(order.id, 'cancelled');
  assert.equal(cancelled.paymentStatus, 'unpaid');

  const other = workspace.orders.setPayment(order.id, {
    paymentStatus: 'paid',
    paymentMethod: 'other',
    paymentMethodOther: 'Maya'
  });
  assert.equal(other.paymentStatus, 'paid');
  assert.equal(other.paymentMethod, 'other');
  assert.equal(other.paymentMethodOther, 'Maya');
  assert.equal(other.fulfillmentStatus, 'cancelled');
});

test('validates delivery, money, payment, dates, and order product prices', (t) => {
  const workspace = createWorkspace(t);
  const fixture = createPricedProduct(workspace, 'Classic Cheesecake', '120.00');
  const price = priceFor(workspace, fixture.product.id, fixture.version.id);
  const item = {
    productId: fixture.product.id,
    variantId: fixture.version.id,
    costingId: price.costingId,
    quantity: 1
  };

  assert.throws(
    () => workspace.orders.save(deliveryOrder([item], { deliveryAddress: '' })),
    /delivery address is required/
  );
  assert.throws(
    () => workspace.orders.save(deliveryOrder([item], { discount: '121.00' })),
    /greater than the item subtotal/
  );
  assert.throws(
    () => workspace.orders.save(deliveryOrder([item], { orderDate: '2026-02-30' })),
    /valid calendar date/
  );
  assert.throws(
    () => workspace.orders.save(deliveryOrder([item], { paymentStatus: 'paid' })),
    /Choose how the customer paid/
  );
  assert.throws(
    () => workspace.orders.save(deliveryOrder([item], {
      fulfillmentMethod: 'pickup',
      deliveryAddress: '',
      deliveryFee: '1.00'
    })),
    /cannot include a delivery fee/
  );
  assert.throws(
    () => workspace.orders.save(deliveryOrder([{
      ...item,
      costingId: Number.MAX_SAFE_INTEGER
    }])),
    /Choose an active product version and a saved costing price/
  );
});

test('filters orders and reports dashboard summaries and upcoming fulfillment', (t) => {
  const workspace = createWorkspace(t);
  const fixture = createPricedProduct(workspace, 'Classic Cheesecake', '120.00');
  const price = priceFor(workspace, fixture.product.id, fixture.version.id);
  const pending = workspace.orders.save(deliveryOrder([{
    productId: fixture.product.id,
    variantId: fixture.version.id,
    costingId: price.costingId,
    quantity: 1
  }]));
  workspace.orders.setPayment(pending.id, {
    paymentStatus: 'paid',
    paymentMethod: 'cash',
    paymentMethodOther: ''
  });
  const pickup = workspace.orders.save(deliveryOrder([{
    productId: fixture.product.id,
    variantId: fixture.version.id,
    costingId: price.costingId,
    quantity: 1
  }], {
    customerName: 'Mina Pickup',
    fulfillmentMethod: 'pickup',
    deliveryAddress: '',
    deliveryFee: '0',
    fulfillmentStatus: 'ready_for_pickup',
    discount: '0'
  }));

  const result = workspace.orders.list({
    search: 'Mina',
    dateFrom: pending.orderDate,
    dateTo: pending.orderDate,
    paymentStatus: 'paid',
    fulfillmentMethod: 'delivery',
    fulfillmentStatus: 'pending',
    sortDirection: 'desc'
  });
  assert.equal(result.length, 1);
  assert.equal(result[0].orderNumber, pending.orderNumber);
  assert.equal(workspace.orders.summary().totalOrders, 2);
  const dashboard = workspace.orders.dashboard();
  assert.equal(dashboard.pendingOrders, 1);
  assert.equal(dashboard.readyForPickup, 1);
  assert.equal(dashboard.paidOrders, 1);
  assert.equal(dashboard.unpaidOrders, 1);
  assert.equal(dashboard.upcomingPickups[0].id, pickup.id);
  assert.equal(dashboard.upcomingDeliveries[0].id, pending.id);
});

test('syncs order records and resolves their stable foreign-key relationships', (t) => {
  const source = createWorkspace(t);
  const destination = createWorkspace(t);
  const fixture = createPricedProduct(source, 'Classic Cheesecake', '120.00');
  const price = priceFor(source, fixture.product.id, fixture.version.id);
  const order = source.orders.save(deliveryOrder([{
    productId: fixture.product.id,
    variantId: fixture.version.id,
    costingId: price.costingId,
    quantity: 2
  }]));
  const orderSyncId = source.database.prepare(
    'SELECT sync_id FROM orders WHERE id = ?'
  ).get(order.id).sync_id;
  const itemSyncId = source.database.prepare(
    'SELECT sync_id FROM order_items WHERE order_id = ?'
  ).get(order.id).sync_id;
  const itemPayload = serializeRecord(source.database, 'order_items', itemSyncId);

  assert.equal(itemPayload.order_id, orderSyncId);

  for (const entityType of entityTypes) {
    const records = source.database.prepare(
      `SELECT sync_id FROM ${entityType} ORDER BY id`
    ).all();
    for (const row of records) {
      applyRemoteRecord(destination.database, {
        entity_type: entityType,
        sync_id: row.sync_id,
        deleted: false,
        payload: serializeRecord(source.database, entityType, row.sync_id)
      });
    }
  }

  const replicatedRow = destination.database.prepare(
    'SELECT id FROM orders WHERE sync_id = ?'
  ).get(orderSyncId);
  const replicated = destination.orders.details(replicatedRow.id);
  const replicatedItemSyncId = destination.database.prepare(
    'SELECT sync_id FROM order_items WHERE order_id = ?'
  ).get(replicated.id).sync_id;
  const replicatedItem = destination.orders.details(replicated.id).items[0];

  assert.equal(replicated.customerName, order.customerName);
  assert.equal(replicated.totalCents, order.totalCents);
  assert.equal(replicatedItem.unitPriceCents, order.items[0].unitPriceCents);
  assert.equal(replicatedItemSyncId, itemSyncId);
});
