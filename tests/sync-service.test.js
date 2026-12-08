const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const test = require('node:test');
const { initializeDatabase } = require('../electron/database/connection');
const { applyRemoteRecord, serializeRecord } = require('../electron/sync/codec');
const { createSyncRepository } = require('../electron/sync/repository');
const { createSyncService } = require('../electron/sync/service');
const { createTokenStore } = require('../electron/sync/token-store');
const { validateConfiguration } = require('../electron/sync/validation');

function createWorkspace(t, fetchImpl = async () => new Response('[]')) {
  const directory = fs.mkdtempSync(path.join(os.tmpdir(), 'silken-sync-service-'));
  const database = initializeDatabase(path.join(directory, 'test.sqlite3'));
  const safeStorage = {
    isEncryptionAvailable: () => true,
    encryptString: (value) => Buffer.from(`enc:${value}`),
    decryptString: (value) => Buffer.from(value).toString('utf8').replace(/^enc:/, '')
  };
  const service = createSyncService({
    database,
    tokenStore: createTokenStore({
      safeStorage,
      tokenPath: path.join(directory, 'sync-session.bin')
    }),
    fetchImpl
  });

  t.after(() => {
    if (database.isOpen) {
      database.close();
    }
    fs.rmSync(directory, { recursive: true, force: true });
  });

  return { database, directory, service };
}

function response(data, status = 200) {
  return new Response(JSON.stringify(data), { status });
}

async function configureAndSignIn(service) {
  service.configure({
    projectUrl: 'https://silken-test.supabase.co',
    publishableKey: 'sb_publishable_test_key_1234567890'
  });
  await service.signIn({ email: 'owner@example.test', password: 'test-password' });
}

test('rejects sync endpoints outside Supabase and local development', () => {
  assert.throws(
    () => validateConfiguration({
      projectUrl: 'https://attacker.example',
      publishableKey: 'sb_publishable_test_key_1234567890'
    }),
    /Supabase HTTPS project URL/
  );
  assert.equal(
    validateConfiguration({
      projectUrl: 'https://silken-test.supabase.co/',
      publishableKey: 'sb_publishable_test_key_1234567890'
    }).projectUrl,
    'https://silken-test.supabase.co'
  );
});

test('keeps new records local until sync is enabled and explicitly run', async (t) => {
  const sentRecords = [];
  const workspace = createWorkspace(t, async (url, options) => {
    if (url.endsWith('/auth/v1/token?grant_type=password')) {
      return response({
        access_token: 'access-token',
        refresh_token: 'refresh-token',
        expires_in: 3600,
        user: { id: 'owner-id', email: 'owner@example.test' }
      });
    }
    if (url.endsWith('/rest/v1/rpc/apply_sync_records')) {
      const request = JSON.parse(options.body);
      sentRecords.push(...request.p_records);
      return response(request.p_records.map((record) => ({
        entity_type: record.entity_type,
        sync_id: record.sync_id,
        status: 'applied',
        revision: 1,
        deleted: false
      })));
    }
    if (url.endsWith('/rest/v1/rpc/pull_sync_records')) {
      return response([]);
    }
    throw new Error(`Unexpected sync endpoint: ${url}`);
  });

  workspace.database.prepare(`
    INSERT INTO ingredients (
      name, category, purchase_quantity_micros, purchase_unit,
      normalized_quantity_micros, purchase_price_cents, unit_cost_scaled
    ) VALUES (?, ?, ?, ?, ?, ?, ?)
  `).run('Cream Cheese', 'Dairy', 1_000_000_000, 'g', 1_000_000_000, 50_000, 5_000);
  assert.equal(workspace.service.status().pendingCount, 0);

  await configureAndSignIn(workspace.service);
  workspace.service.enable();
  assert.throws(
    () => workspace.service.configure({
      projectUrl: 'https://another-project.supabase.co',
      publishableKey: 'sb_publishable_test_key_1234567890'
    }),
    /Sign out before changing/
  );
  assert.equal(sentRecords.length, 0);
  assert.equal(workspace.service.status().pendingCount, 1);

  const result = await workspace.service.syncNow();
  assert.equal(result.pushed, 1);
  assert.equal(result.pulled, 0);
  assert.equal(result.pendingCount, 0);
  assert.equal(result.initialSyncComplete, true);
  assert.equal(sentRecords.length, 1);
  assert.equal(sentRecords[0].entity_type, 'ingredients');
  assert.equal(sentRecords[0].payload.name, 'Cream Cheese');

  const sessionFile = fs.readFileSync(
    path.join(workspace.directory, 'sync-session.bin'),
    'utf8'
  );
  assert.equal(sessionFile.includes('refresh-token'), false);
});

test('rejects and revokes a different account after the device is linked', async (t) => {
  let signInCount = 0;
  const revokedTokens = [];
  const workspace = createWorkspace(t, async (url, options) => {
    if (url.endsWith('/auth/v1/token?grant_type=password')) {
      signInCount += 1;
      const userId = signInCount === 1 ? 'owner-id' : 'different-owner-id';
      return response({
        access_token: `access-token-${signInCount}`,
        refresh_token: `refresh-token-${signInCount}`,
        expires_in: 3600,
        user: { id: userId, email: 'owner@example.test' }
      });
    }
    if (url.endsWith('/auth/v1/logout')) {
      revokedTokens.push(options.headers.Authorization);
      return response({});
    }
    throw new Error(`Unexpected sync endpoint: ${url}`);
  });

  await configureAndSignIn(workspace.service);
  workspace.service.enable();
  await workspace.service.signOut();
  await assert.rejects(
    workspace.service.signIn({ email: 'other@example.test', password: 'test-password' }),
    /different sync account/
  );
  assert.deepEqual(revokedTokens, [
    'Bearer access-token-1',
    'Bearer access-token-2'
  ]);
});

test('preserves local edits and records a resolvable conflict rather than overwriting', async (t) => {
  const workspace = createWorkspace(t, async (url, options) => {
    if (url.endsWith('/auth/v1/token?grant_type=password')) {
      return response({
        access_token: 'access-token',
        refresh_token: 'refresh-token',
        expires_in: 3600,
        user: { id: 'owner-id', email: 'owner@example.test' }
      });
    }
    if (url.endsWith('/rest/v1/rpc/apply_sync_records')) {
      const request = JSON.parse(options.body);
      return response(request.p_records.map((record) => ({
        entity_type: record.entity_type,
        sync_id: record.sync_id,
        status: 'conflict',
        revision: 2,
        payload: { ...record.payload, name: 'Cloud name' },
        deleted: false
      })));
    }
    if (url.endsWith('/rest/v1/rpc/pull_sync_records')) {
      return response([]);
    }
    throw new Error(`Unexpected sync endpoint: ${url}`);
  });
  const inserted = workspace.database.prepare(`
    INSERT INTO ingredients (
      name, category, purchase_quantity_micros, purchase_unit,
      normalized_quantity_micros, purchase_price_cents, unit_cost_scaled
    ) VALUES (?, ?, ?, ?, ?, ?, ?)
  `).run('Local name', 'Dairy', 1_000_000_000, 'g', 1_000_000_000, 50_000, 5_000);
  const localId = Number(inserted.lastInsertRowid);
  const syncId = workspace.database.prepare(
    'SELECT sync_id FROM ingredients WHERE id = ?'
  ).get(localId).sync_id;

  await configureAndSignIn(workspace.service);
  workspace.service.enable();
  await workspace.service.syncNow();

  assert.equal(
    workspace.database.prepare('SELECT name FROM ingredients WHERE id = ?').get(localId).name,
    'Local name'
  );
  const [conflict] = workspace.service.listConflicts();
  assert.equal(conflict.entityType, 'ingredients');
  assert.equal(conflict.syncId, syncId);
  assert.equal(conflict.remoteRevision, 2);

  workspace.service.resolveConflict({
    entityType: 'ingredients',
    syncId,
    choice: 'local'
  });
  assert.equal(workspace.service.status().conflictCount, 0);
  const pending = workspace.database.prepare(`
    SELECT base_revision, operation FROM sync_outbox WHERE sync_id = ?
  `).get(syncId);
  assert.deepEqual({ ...pending }, { base_revision: 2, operation: 'upsert' });
  assert.equal(
    workspace.database.prepare(`
      SELECT resolution FROM sync_conflict_history WHERE sync_id = ?
    `).get(syncId).resolution,
    'local'
  );
});

test('serializes stable relationship IDs and applies remote rows without queuing echoes', (t) => {
  const source = createWorkspace(t);
  const target = createWorkspace(t);
  const category = source.database.prepare(`
    INSERT INTO product_categories (name) VALUES (?) RETURNING id
  `).get('Cheesecake');
  const categoryId = category.id;
  const productResult = source.database.prepare(`
    INSERT INTO products (name, category_id) VALUES (?, ?)
  `).run('Classic Cheesecake', categoryId);
  const productId = Number(productResult.lastInsertRowid);
  const product = source.database.prepare(
    'SELECT sync_id FROM products WHERE id = ?'
  ).get(productId);
  const payload = serializeRecord(source.database, 'products', product.sync_id);
  const categorySyncId = source.database.prepare(
    'SELECT sync_id FROM product_categories WHERE id = ?'
  ).get(categoryId).sync_id;

  target.database.prepare('UPDATE sync_preferences SET enabled = 1 WHERE id = 1').run();
  const targetCategory = source.database.prepare(
    'SELECT sync_id, name FROM product_categories WHERE id = ?'
  ).get(categoryId);
  target.database.prepare('UPDATE sync_control SET paused = 1 WHERE id = 1').run();
  applyRemoteRecord(target.database, {
    entity_type: 'product_categories',
    sync_id: targetCategory.sync_id,
    payload: { name: targetCategory.name, description: '', archived: 0, created_at: '2026-01-01', updated_at: '2026-01-01' },
    deleted: false
  });
  applyRemoteRecord(target.database, {
    entity_type: 'products',
    sync_id: product.sync_id,
    payload,
    deleted: false
  });
  target.database.prepare('UPDATE sync_control SET paused = 0 WHERE id = 1').run();

  const imported = target.database.prepare(`
    SELECT p.name, c.sync_id AS categorySyncId
    FROM products p
    JOIN product_categories c ON c.id = p.category_id
    WHERE p.sync_id = ?
  `).get(product.sync_id);
  assert.deepEqual({ ...imported }, {
    name: 'Classic Cheesecake',
    categorySyncId
  });
  assert.equal(target.database.prepare('SELECT COUNT(*) AS count FROM sync_outbox').get().count, 0);
});
