const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const test = require('node:test');
const { initializeDatabase } = require('../electron/database/connection');

function createDatabase(t) {
  const directory = fs.mkdtempSync(path.join(os.tmpdir(), 'silken-sync-'));
  const database = initializeDatabase(path.join(directory, 'test.sqlite3'));

  t.after(() => {
    if (database.isOpen) {
      database.close();
    }
    fs.rmSync(directory, { recursive: true, force: true });
  });

  return database;
}

function insertIngredient(database) {
  const result = database.prepare(`
    INSERT INTO ingredients (
      name, category, purchase_quantity_micros, purchase_unit,
      normalized_quantity_micros, purchase_price_cents, unit_cost_scaled
    ) VALUES (?, ?, ?, ?, ?, ?, ?)
  `).run('Cream Cheese', 'Dairy', 1_000_000_000, 'g', 1_000_000_000, 50_000, 5_000);
  return database.prepare('SELECT id, sync_id FROM ingredients WHERE id = ?')
    .get(Number(result.lastInsertRowid));
}

test('creates stable IDs without queuing records before sync is enabled', (t) => {
  const database = createDatabase(t);
  const created = insertIngredient(database);

  assert.match(created.sync_id, /^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/);
  assert.equal(
    database.prepare('SELECT COUNT(*) AS count FROM sync_outbox').get().count,
    0
  );

  database.prepare('UPDATE sync_preferences SET enabled = 1 WHERE id = 1').run();
  database.prepare('UPDATE ingredients SET notes = ? WHERE id = ?').run('Updated note', created.id);

  const queued = database.prepare(`
    SELECT entity_type, local_id, sync_id, operation, base_revision, change_version
    FROM sync_outbox
  `).get();
  assert.deepEqual({ ...queued }, {
    entity_type: 'ingredients',
    local_id: created.id,
    sync_id: created.sync_id,
    operation: 'upsert',
    base_revision: 0,
    change_version: 1
  });
});

test('increments pending changes and records deletions without queueing remote applies', (t) => {
  const database = createDatabase(t);
  const created = insertIngredient(database);
  database.prepare('UPDATE sync_preferences SET enabled = 1 WHERE id = 1').run();

  database.prepare('UPDATE ingredients SET notes = ? WHERE id = ?').run('First change', created.id);
  database.prepare('UPDATE ingredients SET notes = ? WHERE id = ?').run('Second change', created.id);
  const pending = database.prepare(`
    SELECT base_revision, change_version FROM sync_outbox
    WHERE entity_type = 'ingredients' AND sync_id = ?
  `).get(created.sync_id);
  assert.deepEqual({ ...pending }, { base_revision: 0, change_version: 2 });

  database.prepare(`
    INSERT INTO sync_metadata (entity_type, sync_id, remote_revision)
    VALUES ('ingredients', ?, 1)
  `).run(created.sync_id);
  database.prepare('DELETE FROM sync_outbox WHERE entity_type = ? AND sync_id = ?')
    .run('ingredients', created.sync_id);

  database.prepare('UPDATE sync_control SET paused = 1 WHERE id = 1').run();
  database.prepare('UPDATE ingredients SET notes = ? WHERE id = ?').run('Remote change', created.id);
  assert.equal(database.prepare('SELECT COUNT(*) AS count FROM sync_outbox').get().count, 0);

  database.prepare('UPDATE sync_control SET paused = 0 WHERE id = 1').run();
  database.prepare('DELETE FROM ingredients WHERE id = ?').run(created.id);
  const deleted = database.prepare(`
    SELECT operation, base_revision, change_version FROM sync_outbox
    WHERE entity_type = 'ingredients' AND sync_id = ?
  `).get(created.sync_id);
  assert.deepEqual(
    { ...deleted },
    { operation: 'delete', base_revision: 1, change_version: 1 }
  );
});
