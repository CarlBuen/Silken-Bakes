const initialSyncableTables = [
  'ingredients',
  'ingredient_price_history',
  'product_categories',
  'products',
  'product_versions',
  'recipes',
  'recipe_ingredients',
  'costing_cost_categories',
  'costings',
  'costing_ingredient_snapshots',
  'costing_additional_cost_snapshots',
  'costing_pricing_snapshots'
];

const orderSyncableTables = ['orders', 'order_items'];
const syncableTables = [...initialSyncableTables, ...orderSyncableTables];

const syncIdExpression = `lower(
  hex(randomblob(4)) || '-' || hex(randomblob(2)) || '-' ||
  hex(randomblob(2)) || '-' || hex(randomblob(2)) || '-' || hex(randomblob(6))
)`;

function createSyncIdentityMigrationSql(tables = syncableTables) {
  return tables.map((table) => `
    ALTER TABLE ${table} ADD COLUMN sync_id TEXT;
    UPDATE ${table} SET sync_id = ${syncIdExpression} WHERE sync_id IS NULL;
    CREATE UNIQUE INDEX idx_${table}_sync_id ON ${table}(sync_id);
  `).join('\n');
}

function createSyncTriggersSql(tables = syncableTables) {
  return tables.map((table) => `
    CREATE TRIGGER ${table}_sync_insert
    AFTER INSERT ON ${table}
    BEGIN
      UPDATE ${table}
      SET sync_id = COALESCE(NEW.sync_id, ${syncIdExpression})
      WHERE id = NEW.id;

      INSERT INTO sync_outbox (
        entity_type, local_id, sync_id, mutation_id, operation, base_revision, change_version
      )
      SELECT
        '${table}',
        id,
        sync_id,
        lower(hex(randomblob(16))),
        'upsert',
        COALESCE((
          SELECT remote_revision
          FROM sync_metadata
          WHERE entity_type = '${table}' AND sync_id = ${table}.sync_id
        ), 0),
        1
      FROM ${table}
      WHERE id = NEW.id
        AND (SELECT enabled FROM sync_preferences WHERE id = 1) = 1
        AND (SELECT paused FROM sync_control WHERE id = 1) = 0
      ON CONFLICT(entity_type, sync_id) DO UPDATE SET
        local_id = excluded.local_id,
        mutation_id = excluded.mutation_id,
        operation = 'upsert',
        change_version = sync_outbox.change_version + 1,
        queued_at = datetime('now');
    END;

    CREATE TRIGGER ${table}_sync_update
    AFTER UPDATE ON ${table}
    WHEN OLD.sync_id IS NOT NULL
      AND (SELECT enabled FROM sync_preferences WHERE id = 1) = 1
      AND (SELECT paused FROM sync_control WHERE id = 1) = 0
    BEGIN
      INSERT INTO sync_outbox (
        entity_type, local_id, sync_id, mutation_id, operation, base_revision, change_version
      ) VALUES (
        '${table}',
        NEW.id,
        NEW.sync_id,
        lower(hex(randomblob(16))),
        'upsert',
        COALESCE((
          SELECT remote_revision
          FROM sync_metadata
          WHERE entity_type = '${table}' AND sync_id = NEW.sync_id
        ), 0),
        1
      )
      ON CONFLICT(entity_type, sync_id) DO UPDATE SET
        local_id = excluded.local_id,
        mutation_id = excluded.mutation_id,
        operation = 'upsert',
        change_version = sync_outbox.change_version + 1,
        queued_at = datetime('now');
    END;

    CREATE TRIGGER ${table}_sync_delete
    AFTER DELETE ON ${table}
    WHEN OLD.sync_id IS NOT NULL
      AND (SELECT enabled FROM sync_preferences WHERE id = 1) = 1
      AND (SELECT paused FROM sync_control WHERE id = 1) = 0
    BEGIN
      INSERT INTO sync_outbox (
        entity_type, local_id, sync_id, mutation_id, operation, base_revision, change_version
      ) VALUES (
        '${table}',
        OLD.id,
        OLD.sync_id,
        lower(hex(randomblob(16))),
        'delete',
        COALESCE((
          SELECT remote_revision
          FROM sync_metadata
          WHERE entity_type = '${table}' AND sync_id = OLD.sync_id
        ), 0),
        1
      )
      ON CONFLICT(entity_type, sync_id) DO UPDATE SET
        local_id = excluded.local_id,
        mutation_id = excluded.mutation_id,
        operation = 'delete',
        change_version = sync_outbox.change_version + 1,
        queued_at = datetime('now');
    END;
  `).join('\n');
}

const inventoryMigrationSql = `
  CREATE TABLE inventory_transactions (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    ingredient_id INTEGER NOT NULL REFERENCES ingredients(id) ON DELETE RESTRICT,
    type TEXT NOT NULL CHECK (type IN ('stock_in', 'stock_out', 'adjustment', 'waste', 'recipe_usage')),
    quantity_micros INTEGER NOT NULL CHECK (quantity_micros != 0),
    unit TEXT NOT NULL CHECK (unit IN ('g', 'kg', 'ml', 'L', 'piece', 'dozen')),
    reference_type TEXT NOT NULL DEFAULT '' CHECK (length(reference_type) <= 40),
    reference_id INTEGER NOT NULL DEFAULT 0 CHECK (reference_id >= 0),
    notes TEXT NOT NULL DEFAULT '' CHECK (length(notes) <= 2000),
    created_at TEXT NOT NULL DEFAULT (datetime('now'))
  );
  CREATE INDEX idx_inventory_transactions_ingredient
    ON inventory_transactions(ingredient_id, created_at DESC, id DESC);
  CREATE INDEX idx_inventory_transactions_type
    ON inventory_transactions(type, created_at DESC);
`;

const expensesMigrationSql = `
  CREATE TABLE expense_categories (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL UNIQUE COLLATE NOCASE
      CHECK (length(trim(name)) BETWEEN 1 AND 80),
    description TEXT NOT NULL DEFAULT ''
      CHECK (length(description) <= 500),
    archived INTEGER NOT NULL DEFAULT 0 CHECK (archived IN (0, 1)),
    created_at TEXT NOT NULL DEFAULT (datetime('now')),
    updated_at TEXT NOT NULL DEFAULT (datetime('now'))
  );
  CREATE INDEX idx_expense_categories_archived
    ON expense_categories(archived, name COLLATE NOCASE);

  CREATE TABLE expenses (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    category_id INTEGER NOT NULL REFERENCES expense_categories(id) ON DELETE RESTRICT,
    name TEXT NOT NULL CHECK (length(trim(name)) BETWEEN 1 AND 120),
    amount_cents INTEGER NOT NULL CHECK (amount_cents >= 0),
    expense_date TEXT NOT NULL CHECK (
      expense_date GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]'
    ),
    notes TEXT NOT NULL DEFAULT '' CHECK (length(notes) <= 2000),
    archived INTEGER NOT NULL DEFAULT 0 CHECK (archived IN (0, 1)),
    created_at TEXT NOT NULL DEFAULT (datetime('now')),
    updated_at TEXT NOT NULL DEFAULT (datetime('now'))
  );
  CREATE INDEX idx_expenses_category
    ON expenses(category_id, expense_date DESC, id DESC);
  CREATE INDEX idx_expenses_date
    ON expenses(expense_date DESC, id DESC);
  CREATE INDEX idx_expenses_archived
    ON expenses(archived, expense_date DESC);
`;

const migrations = [
  {
    version: 2,
    sql: `
      CREATE TABLE ingredients (
        id INTEGER PRIMARY KEY,
        name TEXT NOT NULL CHECK (length(trim(name)) BETWEEN 1 AND 120),
        category TEXT NOT NULL CHECK (length(trim(category)) BETWEEN 1 AND 60),
        purchase_quantity_micros INTEGER NOT NULL CHECK (purchase_quantity_micros > 0),
        purchase_unit TEXT NOT NULL CHECK (purchase_unit IN ('g', 'kg', 'ml', 'L', 'piece', 'dozen')),
        normalized_quantity_micros INTEGER NOT NULL CHECK (normalized_quantity_micros > 0),
        purchase_price_cents INTEGER NOT NULL CHECK (purchase_price_cents >= 0),
        unit_cost_scaled INTEGER NOT NULL CHECK (unit_cost_scaled >= 0),
        supplier TEXT NOT NULL DEFAULT '' CHECK (length(supplier) <= 120),
        notes TEXT NOT NULL DEFAULT '' CHECK (length(notes) <= 2000),
        archived INTEGER NOT NULL DEFAULT 0 CHECK (archived IN (0, 1)),
        created_at TEXT NOT NULL DEFAULT (datetime('now')),
        updated_at TEXT NOT NULL DEFAULT (datetime('now')),
        purchase_updated_at TEXT NOT NULL DEFAULT (datetime('now'))
      );

      CREATE INDEX idx_ingredients_name ON ingredients(name COLLATE NOCASE);
      CREATE INDEX idx_ingredients_category ON ingredients(category COLLATE NOCASE);
      CREATE INDEX idx_ingredients_archived ON ingredients(archived);

      CREATE TABLE ingredient_price_history (
        id INTEGER PRIMARY KEY,
        ingredient_id INTEGER NOT NULL REFERENCES ingredients(id) ON DELETE RESTRICT,
        previous_purchase_quantity_micros INTEGER NOT NULL CHECK (previous_purchase_quantity_micros > 0),
        previous_purchase_unit TEXT NOT NULL CHECK (previous_purchase_unit IN ('g', 'kg', 'ml', 'L', 'piece', 'dozen')),
        previous_normalized_quantity_micros INTEGER NOT NULL CHECK (previous_normalized_quantity_micros > 0),
        previous_purchase_price_cents INTEGER NOT NULL CHECK (previous_purchase_price_cents >= 0),
        previous_unit_cost_scaled INTEGER NOT NULL CHECK (previous_unit_cost_scaled >= 0),
        changed_at TEXT NOT NULL DEFAULT (datetime('now'))
      );

      CREATE INDEX idx_ingredient_price_history_ingredient_changed
        ON ingredient_price_history(ingredient_id, changed_at DESC, id DESC);
    `
  },
  {
    version: 3,
    sql: `
      CREATE TABLE product_categories (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL UNIQUE COLLATE NOCASE
          CHECK (length(trim(name)) BETWEEN 1 AND 60),
        created_at TEXT NOT NULL DEFAULT (datetime('now'))
      );

      CREATE TABLE products (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL CHECK (length(trim(name)) BETWEEN 1 AND 120),
        category_id INTEGER NOT NULL REFERENCES product_categories(id) ON DELETE RESTRICT,
        description TEXT NOT NULL DEFAULT '' CHECK (length(description) <= 2000),
        notes TEXT NOT NULL DEFAULT '' CHECK (length(notes) <= 2000),
        image_data BLOB,
        image_mime_type TEXT,
        archived INTEGER NOT NULL DEFAULT 0 CHECK (archived IN (0, 1)),
        created_at TEXT NOT NULL DEFAULT (datetime('now')),
        updated_at TEXT NOT NULL DEFAULT (datetime('now')),
        CHECK (
          (image_data IS NULL AND image_mime_type IS NULL) OR
          (
            image_data IS NOT NULL AND
            length(image_data) BETWEEN 1 AND 2097152 AND
            image_mime_type IN ('image/png', 'image/jpeg', 'image/webp')
          )
        )
      );

      CREATE UNIQUE INDEX idx_products_active_name
        ON products(name COLLATE NOCASE)
        WHERE archived = 0;
      CREATE INDEX idx_products_category ON products(category_id);
      CREATE INDEX idx_products_archived ON products(archived);
      CREATE INDEX idx_products_updated ON products(updated_at DESC);

      CREATE TABLE product_versions (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        product_id INTEGER NOT NULL REFERENCES products(id) ON DELETE RESTRICT,
        name TEXT NOT NULL CHECK (length(trim(name)) BETWEEN 1 AND 120),
        size_description TEXT NOT NULL DEFAULT '' CHECK (length(size_description) <= 160),
        diameter TEXT NOT NULL DEFAULT '' CHECK (length(diameter) <= 80),
        servings INTEGER CHECK (servings IS NULL OR servings > 0),
        packaging_description TEXT NOT NULL DEFAULT '' CHECK (length(packaging_description) <= 500),
        notes TEXT NOT NULL DEFAULT '' CHECK (length(notes) <= 2000),
        archived INTEGER NOT NULL DEFAULT 0 CHECK (archived IN (0, 1)),
        created_at TEXT NOT NULL DEFAULT (datetime('now')),
        updated_at TEXT NOT NULL DEFAULT (datetime('now'))
      );

      CREATE UNIQUE INDEX idx_product_versions_active_name
        ON product_versions(product_id, name COLLATE NOCASE)
        WHERE archived = 0;
      CREATE INDEX idx_product_versions_product_status
        ON product_versions(product_id, archived, name COLLATE NOCASE);
    `
  },
  {
    version: 4,
    sql: `
      ALTER TABLE product_categories
        ADD COLUMN description TEXT NOT NULL DEFAULT ''
        CHECK (length(description) <= 500);
      ALTER TABLE product_categories
        ADD COLUMN archived INTEGER NOT NULL DEFAULT 0
        CHECK (archived IN (0, 1));
      ALTER TABLE product_categories
        ADD COLUMN updated_at TEXT NOT NULL DEFAULT '';
      UPDATE product_categories SET updated_at = created_at WHERE updated_at = '';
      CREATE INDEX idx_product_categories_archived
        ON product_categories(archived, name COLLATE NOCASE);

      CREATE UNIQUE INDEX idx_product_versions_product_id_id
        ON product_versions(product_id, id);

      CREATE TABLE recipes (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        product_id INTEGER NOT NULL REFERENCES products(id) ON DELETE RESTRICT,
        variant_id INTEGER,
        name TEXT NOT NULL CHECK (length(trim(name)) BETWEEN 1 AND 120),
        description TEXT NOT NULL DEFAULT '' CHECK (length(description) <= 2000),
        yield_quantity_micros INTEGER NOT NULL CHECK (yield_quantity_micros > 0),
        yield_unit TEXT NOT NULL CHECK (length(trim(yield_unit)) BETWEEN 1 AND 80),
        preparation_notes TEXT NOT NULL DEFAULT '' CHECK (length(preparation_notes) <= 5000),
        archived INTEGER NOT NULL DEFAULT 0 CHECK (archived IN (0, 1)),
        created_at TEXT NOT NULL DEFAULT (datetime('now')),
        updated_at TEXT NOT NULL DEFAULT (datetime('now')),
        FOREIGN KEY (product_id, variant_id)
          REFERENCES product_versions(product_id, id) ON DELETE RESTRICT
      );

      CREATE INDEX idx_recipes_product_status
        ON recipes(product_id, archived, name COLLATE NOCASE);
      CREATE INDEX idx_recipes_variant
        ON recipes(product_id, variant_id);

      CREATE TABLE recipe_ingredients (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        recipe_id INTEGER NOT NULL REFERENCES recipes(id) ON DELETE RESTRICT,
        ingredient_id INTEGER NOT NULL REFERENCES ingredients(id) ON DELETE RESTRICT,
        quantity_micros INTEGER NOT NULL CHECK (quantity_micros > 0),
        unit TEXT NOT NULL CHECK (unit IN ('g', 'kg', 'ml', 'L', 'piece', 'dozen')),
        created_at TEXT NOT NULL DEFAULT (datetime('now')),
        updated_at TEXT NOT NULL DEFAULT (datetime('now')),
        UNIQUE (recipe_id, ingredient_id)
      );

      CREATE INDEX idx_recipe_ingredients_recipe
        ON recipe_ingredients(recipe_id, id);
      CREATE INDEX idx_recipe_ingredients_ingredient
        ON recipe_ingredients(ingredient_id);
    `
  },
  {
    version: 5,
    sql: `
      CREATE UNIQUE INDEX idx_recipes_product_id_id
        ON recipes(product_id, id);

      CREATE TABLE costing_cost_categories (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL UNIQUE COLLATE NOCASE
          CHECK (length(trim(name)) BETWEEN 1 AND 80),
        archived INTEGER NOT NULL DEFAULT 0 CHECK (archived IN (0, 1)),
        created_at TEXT NOT NULL DEFAULT (datetime('now')),
        updated_at TEXT NOT NULL DEFAULT (datetime('now'))
      );

      CREATE INDEX idx_costing_cost_categories_archived
        ON costing_cost_categories(archived, name COLLATE NOCASE);

      CREATE TABLE costings (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        product_id INTEGER NOT NULL REFERENCES products(id) ON DELETE RESTRICT,
        variant_id INTEGER,
        recipe_id INTEGER NOT NULL,
        product_name_snapshot TEXT NOT NULL,
        variant_name_snapshot TEXT,
        recipe_name_snapshot TEXT NOT NULL,
        yield_quantity_micros INTEGER NOT NULL CHECK (yield_quantity_micros > 0),
        yield_unit TEXT NOT NULL CHECK (length(trim(yield_unit)) BETWEEN 1 AND 80),
        total_ingredient_cost_cents INTEGER NOT NULL CHECK (total_ingredient_cost_cents >= 0),
        total_additional_cost_cents INTEGER NOT NULL CHECK (total_additional_cost_cents >= 0),
        total_production_cost_cents INTEGER NOT NULL CHECK (total_production_cost_cents >= 0),
        cost_per_unit_cents INTEGER NOT NULL CHECK (cost_per_unit_cents >= 0),
        source_fingerprint TEXT NOT NULL CHECK (length(source_fingerprint) = 64),
        created_at TEXT NOT NULL DEFAULT (datetime('now')),
        FOREIGN KEY (product_id, variant_id)
          REFERENCES product_versions(product_id, id) ON DELETE RESTRICT,
        FOREIGN KEY (product_id, recipe_id)
          REFERENCES recipes(product_id, id) ON DELETE RESTRICT
      );

      CREATE INDEX idx_costings_context_history
        ON costings(product_id, variant_id, recipe_id, created_at DESC, id DESC);
      CREATE INDEX idx_costings_created
        ON costings(created_at DESC, id DESC);

      CREATE TABLE costing_ingredient_snapshots (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        costing_id INTEGER NOT NULL REFERENCES costings(id) ON DELETE RESTRICT,
        ingredient_id INTEGER NOT NULL REFERENCES ingredients(id) ON DELETE RESTRICT,
        ingredient_name_snapshot TEXT NOT NULL,
        quantity_micros INTEGER NOT NULL CHECK (quantity_micros > 0),
        unit TEXT NOT NULL CHECK (unit IN ('g', 'kg', 'ml', 'L', 'piece', 'dozen')),
        normalized_quantity_micros INTEGER NOT NULL CHECK (normalized_quantity_micros > 0),
        base_unit TEXT NOT NULL CHECK (base_unit IN ('g', 'ml', 'piece')),
        purchase_quantity_micros INTEGER NOT NULL CHECK (purchase_quantity_micros > 0),
        purchase_unit TEXT NOT NULL CHECK (purchase_unit IN ('g', 'kg', 'ml', 'L', 'piece', 'dozen')),
        purchase_price_cents INTEGER NOT NULL CHECK (purchase_price_cents >= 0),
        normalized_purchase_quantity_micros INTEGER NOT NULL
          CHECK (normalized_purchase_quantity_micros > 0),
        unit_cost_scaled INTEGER NOT NULL CHECK (unit_cost_scaled >= 0),
        line_cost_cents INTEGER NOT NULL CHECK (line_cost_cents >= 0),
        ingredient_status_snapshot TEXT NOT NULL CHECK (
          ingredient_status_snapshot IN ('active', 'archived')
        )
      );

      CREATE INDEX idx_costing_ingredient_snapshots_costing
        ON costing_ingredient_snapshots(costing_id, id);

      CREATE TABLE costing_additional_cost_snapshots (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        costing_id INTEGER NOT NULL REFERENCES costings(id) ON DELETE RESTRICT,
        category_id INTEGER NOT NULL
          REFERENCES costing_cost_categories(id) ON DELETE RESTRICT,
        category_name_snapshot TEXT NOT NULL,
        name TEXT NOT NULL CHECK (length(trim(name)) BETWEEN 1 AND 120),
        application_method TEXT NOT NULL CHECK (
          application_method IN ('batch_fixed', 'per_unit', 'percentage')
        ),
        amount_cents INTEGER CHECK (amount_cents IS NULL OR amount_cents >= 0),
        percentage_bps INTEGER CHECK (percentage_bps IS NULL OR percentage_bps BETWEEN 0 AND 10000),
        percentage_basis TEXT CHECK (
          percentage_basis IS NULL OR percentage_basis IN ('ingredients', 'base_production')
        ),
        calculated_amount_cents INTEGER NOT NULL CHECK (calculated_amount_cents >= 0),
        notes TEXT NOT NULL DEFAULT '' CHECK (length(notes) <= 500),
        CHECK (
          (application_method IN ('batch_fixed', 'per_unit')
            AND amount_cents IS NOT NULL AND percentage_bps IS NULL
            AND percentage_basis IS NULL)
          OR
          (application_method = 'percentage'
            AND amount_cents IS NULL AND percentage_bps IS NOT NULL
            AND percentage_basis IS NOT NULL)
        )
      );

      CREATE INDEX idx_costing_additional_cost_snapshots_costing
        ON costing_additional_cost_snapshots(costing_id, id);

      CREATE TABLE costing_pricing_snapshots (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        costing_id INTEGER NOT NULL UNIQUE
          REFERENCES costings(id) ON DELETE RESTRICT,
        pricing_method TEXT NOT NULL CHECK (
          pricing_method IN ('target_margin', 'markup', 'manual')
        ),
        input_percentage_bps INTEGER,
        manual_price_cents INTEGER,
        suggested_price_cents INTEGER CHECK (
          suggested_price_cents IS NULL OR suggested_price_cents >= 0
        ),
        rounding_method TEXT NOT NULL CHECK (
          rounding_method IN ('none', 'nearest_1', 'nearest_5', 'nearest_10', 'up_5', 'up_10')
        ),
        selling_price_cents INTEGER NOT NULL CHECK (selling_price_cents >= 0),
        profit_per_unit_cents INTEGER NOT NULL,
        profit_per_batch_cents INTEGER NOT NULL,
        margin_bps INTEGER,
        markup_bps INTEGER,
        created_at TEXT NOT NULL DEFAULT (datetime('now')),
        CHECK (input_percentage_bps IS NULL OR input_percentage_bps >= 0),
        CHECK (manual_price_cents IS NULL OR manual_price_cents >= 0),
        CHECK (
          (pricing_method = 'target_margin'
            AND input_percentage_bps BETWEEN 0 AND 9999
            AND manual_price_cents IS NULL)
          OR
          (pricing_method = 'markup'
            AND input_percentage_bps BETWEEN 0 AND 1000000
            AND manual_price_cents IS NULL)
          OR
          (pricing_method = 'manual'
            AND input_percentage_bps IS NULL
            AND manual_price_cents IS NOT NULL)
        )
      );

      CREATE INDEX idx_costing_pricing_snapshots_costing
        ON costing_pricing_snapshots(costing_id);
    `
  },
  {
    version: 6,
    sql: `
      ${createSyncIdentityMigrationSql(initialSyncableTables)}

      CREATE TABLE sync_preferences (
        id INTEGER PRIMARY KEY CHECK (id = 1),
        enabled INTEGER NOT NULL DEFAULT 0 CHECK (enabled IN (0, 1)),
        initial_sync_complete INTEGER NOT NULL DEFAULT 0 CHECK (initial_sync_complete IN (0, 1)),
        project_url TEXT NOT NULL DEFAULT '',
        publishable_key TEXT NOT NULL DEFAULT '',
        user_id TEXT NOT NULL DEFAULT '',
        owner_id TEXT NOT NULL DEFAULT '',
        last_change_seq INTEGER NOT NULL DEFAULT 0 CHECK (last_change_seq >= 0),
        updated_at TEXT NOT NULL DEFAULT (datetime('now'))
      );
      INSERT INTO sync_preferences (id) VALUES (1);

      CREATE TABLE sync_metadata (
        entity_type TEXT NOT NULL,
        sync_id TEXT NOT NULL,
        remote_revision INTEGER NOT NULL CHECK (remote_revision >= 0),
        last_synced_at TEXT NOT NULL DEFAULT (datetime('now')),
        PRIMARY KEY (entity_type, sync_id)
      );

      CREATE TABLE sync_outbox (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        entity_type TEXT NOT NULL,
        local_id INTEGER NOT NULL,
        sync_id TEXT NOT NULL,
        mutation_id TEXT NOT NULL,
        operation TEXT NOT NULL CHECK (operation IN ('upsert', 'delete')),
        base_revision INTEGER NOT NULL DEFAULT 0 CHECK (base_revision >= 0),
        change_version INTEGER NOT NULL DEFAULT 1 CHECK (change_version > 0),
        queued_at TEXT NOT NULL DEFAULT (datetime('now')),
        last_error TEXT NOT NULL DEFAULT '',
        UNIQUE (entity_type, sync_id)
      );

      CREATE INDEX idx_sync_outbox_queued
        ON sync_outbox(queued_at, id);

      CREATE TABLE sync_conflicts (
        entity_type TEXT NOT NULL,
        sync_id TEXT NOT NULL,
        base_revision INTEGER NOT NULL CHECK (base_revision >= 0),
        remote_revision INTEGER NOT NULL CHECK (remote_revision > 0),
        local_payload TEXT NOT NULL CHECK (json_valid(local_payload)),
        remote_payload TEXT NOT NULL CHECK (json_valid(remote_payload)),
        remote_deleted INTEGER NOT NULL DEFAULT 0 CHECK (remote_deleted IN (0, 1)),
        created_at TEXT NOT NULL DEFAULT (datetime('now')),
        PRIMARY KEY (entity_type, sync_id)
      );

      CREATE TABLE sync_conflict_history (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        entity_type TEXT NOT NULL,
        sync_id TEXT NOT NULL,
        base_revision INTEGER NOT NULL CHECK (base_revision >= 0),
        remote_revision INTEGER NOT NULL CHECK (remote_revision > 0),
        local_payload TEXT NOT NULL CHECK (json_valid(local_payload)),
        remote_payload TEXT NOT NULL CHECK (json_valid(remote_payload)),
        remote_deleted INTEGER NOT NULL CHECK (remote_deleted IN (0, 1)),
        resolution TEXT NOT NULL CHECK (resolution IN ('local', 'remote')),
        resolved_at TEXT NOT NULL DEFAULT (datetime('now'))
      );

      CREATE INDEX idx_sync_conflict_history_resolved
        ON sync_conflict_history(resolved_at DESC, id DESC);

      CREATE TABLE sync_control (
        id INTEGER PRIMARY KEY CHECK (id = 1),
        paused INTEGER NOT NULL DEFAULT 0 CHECK (paused IN (0, 1))
      );
      INSERT INTO sync_control (id, paused) VALUES (1, 0);

      ${createSyncTriggersSql(initialSyncableTables)}
    `
  },
  {
    version: 7,
    sql: `
      CREATE TABLE orders (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        order_number TEXT NOT NULL UNIQUE CHECK (length(trim(order_number)) BETWEEN 1 AND 40),
        customer_name TEXT NOT NULL CHECK (length(trim(customer_name)) BETWEEN 1 AND 120),
        contact_number TEXT NOT NULL DEFAULT '' CHECK (length(contact_number) <= 80),
        delivery_address TEXT NOT NULL DEFAULT '' CHECK (length(delivery_address) <= 800),
        customer_notes TEXT NOT NULL DEFAULT '' CHECK (length(customer_notes) <= 2000),
        order_date TEXT NOT NULL CHECK (
          order_date GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]'
        ),
        fulfillment_date TEXT NOT NULL CHECK (
          fulfillment_date GLOB '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]'
        ),
        fulfillment_method TEXT NOT NULL CHECK (fulfillment_method IN ('pickup', 'delivery')),
        fulfillment_status TEXT NOT NULL DEFAULT 'pending' CHECK (
          (fulfillment_method = 'pickup' AND fulfillment_status IN (
            'pending', 'confirmed', 'preparing', 'ready_for_pickup', 'completed', 'cancelled'
          )) OR
          (fulfillment_method = 'delivery' AND fulfillment_status IN (
            'pending', 'confirmed', 'preparing', 'out_for_delivery', 'delivered', 'completed', 'cancelled'
          ))
        ),
        payment_status TEXT NOT NULL DEFAULT 'unpaid' CHECK (payment_status IN ('paid', 'unpaid')),
        payment_method TEXT NOT NULL DEFAULT '' CHECK (
          payment_method IN ('', 'cash', 'gcash', 'bank_transfer', 'other')
        ),
        payment_method_other TEXT NOT NULL DEFAULT '' CHECK (length(payment_method_other) <= 80),
        subtotal_cents INTEGER NOT NULL DEFAULT 0 CHECK (subtotal_cents >= 0),
        discount_cents INTEGER NOT NULL DEFAULT 0 CHECK (discount_cents >= 0),
        delivery_fee_cents INTEGER NOT NULL DEFAULT 0 CHECK (delivery_fee_cents >= 0),
        total_cents INTEGER NOT NULL DEFAULT 0 CHECK (total_cents >= 0),
        order_notes TEXT NOT NULL DEFAULT '' CHECK (length(order_notes) <= 3000),
        created_at TEXT NOT NULL DEFAULT (datetime('now')),
        updated_at TEXT NOT NULL DEFAULT (datetime('now')),
        CHECK (
          (payment_method = 'other' AND length(trim(payment_method_other)) BETWEEN 1 AND 80) OR
          (payment_method <> 'other' AND payment_method_other = '')
        ),
        CHECK (payment_status = 'paid' OR payment_method = ''),
        CHECK (
          fulfillment_method = 'delivery' OR
          (delivery_address = '' AND delivery_fee_cents = 0)
        ),
        CHECK (total_cents = subtotal_cents - discount_cents + delivery_fee_cents),
        CHECK (discount_cents <= subtotal_cents)
      );

      CREATE INDEX idx_orders_order_date
        ON orders(order_date DESC, id DESC);
      CREATE INDEX idx_orders_fulfillment_date
        ON orders(fulfillment_date, fulfillment_method, fulfillment_status);
      CREATE INDEX idx_orders_payment_status
        ON orders(payment_status, order_date DESC);
      CREATE INDEX idx_orders_fulfillment_status
        ON orders(fulfillment_status, order_date DESC);

      CREATE UNIQUE INDEX idx_costings_product_variant_id
        ON costings(product_id, variant_id, id);

      CREATE TABLE order_items (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        order_id INTEGER NOT NULL REFERENCES orders(id) ON DELETE RESTRICT,
        product_id INTEGER NOT NULL REFERENCES products(id) ON DELETE RESTRICT,
        variant_id INTEGER,
        costing_id INTEGER NOT NULL REFERENCES costings(id) ON DELETE RESTRICT,
        product_name_snapshot TEXT NOT NULL CHECK (length(trim(product_name_snapshot)) BETWEEN 1 AND 120),
        variant_name_snapshot TEXT,
        recipe_name_snapshot TEXT NOT NULL CHECK (length(trim(recipe_name_snapshot)) BETWEEN 1 AND 120),
        costing_created_at_snapshot TEXT NOT NULL,
        quantity INTEGER NOT NULL CHECK (quantity BETWEEN 1 AND 100000),
        unit_price_cents INTEGER NOT NULL CHECK (unit_price_cents >= 0),
        line_subtotal_cents INTEGER NOT NULL CHECK (
          line_subtotal_cents = unit_price_cents * quantity
        ),
        created_at TEXT NOT NULL DEFAULT (datetime('now')),
        updated_at TEXT NOT NULL DEFAULT (datetime('now')),
        FOREIGN KEY (product_id, variant_id)
          REFERENCES product_versions(product_id, id) ON DELETE RESTRICT,
        FOREIGN KEY (product_id, variant_id, costing_id)
          REFERENCES costings(product_id, variant_id, id) ON DELETE RESTRICT
      );

      CREATE INDEX idx_order_items_order
        ON order_items(order_id, id);
      CREATE INDEX idx_order_items_catalog
        ON order_items(product_id, variant_id);
      CREATE INDEX idx_order_items_costing
        ON order_items(costing_id);

      ${createSyncIdentityMigrationSql(orderSyncableTables)}
      ${createSyncTriggersSql(orderSyncableTables)}
    `
  },
  {
    version: 8,
    sql: inventoryMigrationSql
  },
  {
    version: 9,
    sql: expensesMigrationSql
  },
  {
    version: 10,
    sql: `
      CREATE VIEW IF NOT EXISTS inventory_stock_levels AS
      SELECT
        i.id AS ingredient_id,
        i.name AS ingredient_name,
        i.category,
        i.purchase_unit AS purchase_unit,
        i.purchase_quantity_micros AS purchase_quantity_micros,
        i.purchase_price_cents AS purchase_price_cents,
        COALESCE(SUM(
          CASE it.type
            WHEN 'stock_in' THEN it.quantity_micros
            WHEN 'adjustment' THEN it.quantity_micros
            ELSE -it.quantity_micros
          END
        ), 0) AS current_stock_micros,
        COALESCE(SUM(
          CASE it.type
            WHEN 'stock_in' THEN it.quantity_micros
            ELSE 0
          END
        ), 0) AS total_stock_in_micros,
        COALESCE(SUM(
          CASE it.type
            WHEN 'stock_out' THEN it.quantity_micros
            WHEN 'waste' THEN it.quantity_micros
            WHEN 'recipe_usage' THEN it.quantity_micros
            ELSE 0
          END
        ), 0) AS total_stock_out_micros
      FROM ingredients i
      LEFT JOIN inventory_transactions it ON it.ingredient_id = i.id
      WHERE i.archived = 0
      GROUP BY i.id
    ;
    `
  }
];

function runMigrations(database) {
  for (const migration of migrations) {
    const applied = database
      .prepare('SELECT 1 FROM schema_migrations WHERE version = ?')
      .get(migration.version);

    if (applied) {
      continue;
    }

    database.exec('BEGIN IMMEDIATE');

    try {
      database.exec(migration.sql);
      database.prepare('INSERT INTO schema_migrations (version) VALUES (?)').run(migration.version);
      database.exec('COMMIT');
    } catch (error) {
      database.exec('ROLLBACK');
      throw error;
    }
  }
}

module.exports = { runMigrations };
