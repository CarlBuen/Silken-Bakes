const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const test = require('node:test');
const { initializeDatabase } = require('../electron/database/connection');
const { createIngredientService } = require('../electron/ingredients/service');
const { createProductService } = require('../electron/products/service');

function createTestWorkspace(t) {
  const directory = fs.mkdtempSync(path.join(os.tmpdir(), 'silken-products-'));
  let database = initializeDatabase(path.join(directory, 'test.sqlite3'));
  let products = createProductService(database);
  let ingredients = createIngredientService(database);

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
    reopen() {
      database.close();
      database = initializeDatabase(path.join(directory, 'test.sqlite3'));
      products = createProductService(database);
      ingredients = createIngredientService(database);
    }
  };
}

function product(overrides = {}) {
  return {
    name: 'Classic Cheesecake',
    category: 'Cheesecake',
    description: 'A classic baked cheesecake.',
    notes: 'Internal product notes.',
    ...overrides
  };
}

function version(overrides = {}) {
  return {
    name: '8-inch',
    sizeDescription: 'Serves 8 to 10',
    diameter: '8 inches',
    servings: '10',
    packagingDescription: 'Cake box with insert',
    notes: 'Keep chilled.',
    ...overrides
  };
}

test('creates and edits products, categories, and database summaries', (t) => {
  const workspace = createTestWorkspace(t);
  assert.deepEqual(workspace.products.summary(), {
    activeCount: 0,
    archivedCount: 0,
    versionCount: 0,
    categoryCount: 0
  });

  const created = workspace.products.save(product());
  assert.equal(created.name, 'Classic Cheesecake');
  assert.equal(created.category, 'Cheesecake');
  assert.equal(created.status, 'active');
  assert.deepEqual(created.versions, []);
  assert.deepEqual(workspace.products.categories(), ['Cheesecake']);

  const updated = workspace.products.save(product({
    id: created.id,
    name: 'Classic Celebration Cheesecake',
    category: 'Specialty Desserts',
    description: 'Updated description.'
  }));
  assert.equal(updated.id, created.id);
  assert.equal(updated.description, 'Updated description.');
  assert.equal(updated.category, 'Specialty Desserts');
  assert.deepEqual(workspace.products.summary(), {
    activeCount: 1,
    archivedCount: 0,
    versionCount: 0,
    categoryCount: 2
  });
});

test('manages product categories and preserves product references when renamed or archived', (t) => {
  const workspace = createTestWorkspace(t);
  const created = workspace.products.save(product());
  const category = workspace.products.listCategories()[0];

  const renamed = workspace.products.saveCategory({
    id: category.id,
    name: 'Baked Cheesecakes',
    description: 'Oven-baked products.'
  });
  assert.equal(renamed.name, 'Baked Cheesecakes');
  assert.equal(workspace.products.details(created.id).category, 'Baked Cheesecakes');
  assert.equal(workspace.products.listCategories()[0].productCount, 1);
  assert.throws(
    () => workspace.products.saveCategory({ name: ' baked cheesecakes ' }),
    /already exists/
  );

  workspace.products.setCategoryArchived(category.id, true);
  assert.equal(workspace.products.listCategories()[0].status, 'archived');
  assert.equal(workspace.products.details(created.id).category, 'Baked Cheesecakes');
  assert.equal(
    workspace.products.save(product({
      id: created.id,
      category: 'Baked Cheesecakes',
      description: 'Updated while the category is archived.'
    })).description,
    'Updated while the category is archived.'
  );
  assert.throws(
    () => workspace.products.save(product({ name: 'New Cheesecake', category: 'Baked Cheesecakes' })),
    /archived/
  );

  workspace.products.setCategoryArchived(category.id, false);
  assert.equal(workspace.products.listCategories()[0].status, 'active');
  assert.equal(workspace.products.summary().categoryCount, 1);
});

test('searches, filters, sorts, archives, and restores products', (t) => {
  const workspace = createTestWorkspace(t);
  const classic = workspace.products.save(product());
  workspace.products.save(product({
    name: 'Lemon Tart',
    category: 'Specialty Desserts',
    description: 'Bright citrus dessert.'
  }));
  workspace.products.saveVersion(classic.id, version());

  assert.equal(workspace.products.list({ search: 'citrus' })[0].name, 'Lemon Tart');
  assert.equal(workspace.products.list({ search: '%' }).length, 0);
  assert.equal(workspace.products.list({ category: 'specialty desserts' }).length, 1);
  assert.equal(
    workspace.products.list({ status: 'all', sortBy: 'versionCount', sortDirection: 'desc' })[0].versionCount,
    1
  );
  assert.deepEqual(
    workspace.products.list({ status: 'all', sortBy: 'name', sortDirection: 'desc' })
      .map((item) => item.name),
    ['Lemon Tart', 'Classic Cheesecake']
  );

  workspace.products.setArchived(classic.id, true);
  assert.equal(workspace.products.list().length, 1);
  assert.equal(workspace.products.list({ status: 'archived' })[0].id, classic.id);
  assert.deepEqual(workspace.products.summary(), {
    activeCount: 1,
    archivedCount: 1,
    versionCount: 1,
    categoryCount: 2
  });

  const replacement = workspace.products.save(product());
  assert.notEqual(replacement.id, classic.id);
  assert.throws(() => workspace.products.setArchived(classic.id, false), /Another active product/);
  workspace.products.setArchived(replacement.id, true);
  workspace.products.setArchived(classic.id, false);
  assert.equal(workspace.products.details(classic.id).status, 'active');
});

test('manages independent versions and duplicates their descriptive fields', (t) => {
  const workspace = createTestWorkspace(t);
  const created = workspace.products.save(product());
  const original = workspace.products.saveVersion(created.id, version());
  const other = workspace.products.saveVersion(created.id, version({
    name: '10-inch',
    sizeDescription: 'Serves 12 to 16'
  }));
  const duplicate = workspace.products.duplicateVersion(created.id, original.id, 'Party size');

  assert.notEqual(duplicate.id, original.id);
  assert.equal(duplicate.sizeDescription, original.sizeDescription);
  assert.equal(duplicate.diameter, original.diameter);
  assert.equal(duplicate.servings, original.servings);
  assert.equal(duplicate.packagingDescription, original.packagingDescription);
  assert.equal(duplicate.notes, original.notes);
  assert.equal(workspace.products.details(created.id).versions.length, 3);

  const editedDuplicate = workspace.products.saveVersion(created.id, version({
    id: duplicate.id,
    name: 'Party size',
    sizeDescription: 'Serves a crowd',
    diameter: '',
    servings: ''
  }));
  assert.equal(editedDuplicate.id, duplicate.id);
  assert.equal(editedDuplicate.sizeDescription, 'Serves a crowd');
  assert.equal(workspace.products.details(created.id).versions.find((item) => item.id === original.id).sizeDescription, original.sizeDescription);
  assert.equal(workspace.products.details(created.id).versions.find((item) => item.id === other.id).name, '10-inch');

  assert.throws(
    () => workspace.products.saveVersion(created.id, version({ name: '8-INCH' })),
    /already exists/
  );
  assert.throws(
    () => workspace.products.duplicateVersion(created.id, original.id, '10-inch'),
    /already exists/
  );

  workspace.products.setVersionArchived(created.id, original.id, true);
  assert.equal(
    workspace.products.details(created.id).versions.find((item) => item.id === original.id).status,
    'archived'
  );
  workspace.products.setVersionArchived(created.id, original.id, false);
  assert.equal(
    workspace.products.details(created.id).versions.find((item) => item.id === original.id).status,
    'active'
  );
  assert.throws(() => workspace.products.saveVersion(created.id, version({ servings: '0' })), /positive whole number/);
});

test('keeps product and version names unique only among active records', (t) => {
  const workspace = createTestWorkspace(t);
  const first = workspace.products.save(product());
  assert.throws(() => workspace.products.save(product({ name: 'classic cheesecake' })), /already exists/);
  workspace.products.setArchived(first.id, true);
  const replacement = workspace.products.save(product({ name: 'CLASSIC CHEESECAKE' }));

  const firstVersion = workspace.products.saveVersion(first.id, version());
  workspace.products.setVersionArchived(first.id, firstVersion.id, true);
  const replacementVersion = workspace.products.saveVersion(first.id, version({ name: '8-INCH' }));
  assert.notEqual(firstVersion.id, replacementVersion.id);
  assert.equal(workspace.products.details(replacement.id).versions.length, 0);
});

test('validates and preserves local product images', (t) => {
  const workspace = createTestWorkspace(t);
  const imageBytes = Buffer.from([
    137, 80, 78, 71, 13, 10, 26, 10, 0, 0, 0, 13, 73, 72, 68, 82,
    0, 0, 0, 1, 0, 0, 0, 1
  ]);
  const imageDataUrl = `data:image/png;base64,${imageBytes.toString('base64')}`;
  const created = workspace.products.save(product({ imageDataUrl }));

  assert.equal(created.hasImage, 1);
  assert.equal(workspace.products.image(created.id), imageDataUrl);
  assert.equal(workspace.products.save(product({ id: created.id })).hasImage, 1);
  assert.equal(workspace.products.save(product({ id: created.id, removeImage: true })).hasImage, 0);
  assert.throws(
    () => workspace.products.save(product({ imageDataUrl: 'data:image/svg+xml;base64,PHN2Zy8+' })),
    /PNG, JPEG, or WebP/
  );
  assert.throws(
    () => workspace.products.save(product({ imageDataUrl: `data:image/png;base64,${'A'.repeat(3 * 1024 * 1024)}` })),
    /2 MB/
  );
  assert.throws(
    () => workspace.products.save(product({ imageDataUrl: 'data:image/jpeg;base64,aGVsbG8=' })),
    /does not match/
  );
});

test('preserves product, image, versions, and ingredient data across database reopen', (t) => {
  const workspace = createTestWorkspace(t);
  workspace.ingredients.save({
    name: 'Cream Cheese',
    category: 'Dairy',
    purchaseQuantity: '1000',
    purchaseUnit: 'g',
    purchasePrice: '500.00'
  });
  const created = workspace.products.save(product());
  const savedVersion = workspace.products.saveVersion(created.id, version());

  workspace.reopen();

  assert.equal(
    workspace.database.prepare('SELECT MAX(version) AS version FROM schema_migrations').get().version,
    7
  );
  assert.equal(workspace.products.details(created.id).versions[0].id, savedVersion.id);
  assert.equal(workspace.ingredients.list()[0].name, 'Cream Cheese');
  assert.equal(workspace.products.summary().activeCount, 1);
});
