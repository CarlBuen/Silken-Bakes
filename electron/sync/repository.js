const { applyRemoteRecord, entityTypes } = require('./codec');

function createSyncRepository(database) {
  function getPreferences() {
    const row = database.prepare(`
      SELECT
        enabled,
        initial_sync_complete AS initialSyncComplete,
        project_url AS projectUrl,
        publishable_key AS publishableKey,
        user_id AS userId,
        owner_id AS ownerId,
        last_change_seq AS lastChangeSeq,
        updated_at AS updatedAt
      FROM sync_preferences
      WHERE id = 1
    `).get();
    return {
      ...row,
      enabled: row.enabled === 1,
      initialSyncComplete: row.initialSyncComplete === 1,
      publishableKeyConfigured: row.publishableKey.length > 0
    };
  }

  function transaction(callback) {
    database.exec('BEGIN IMMEDIATE');
    try {
      const result = callback();
      database.exec('COMMIT');
      return result;
    } catch (error) {
      database.exec('ROLLBACK');
      throw error;
    }
  }

  return {
    transaction,

    getPreferences,

    configure(projectUrl, publishableKey) {
      database.prepare(`
        UPDATE sync_preferences
        SET project_url = ?, publishable_key = ?, updated_at = datetime('now')
        WHERE id = 1
      `).run(projectUrl, publishableKey);
      return getPreferences();
    },

    setInitialSyncComplete() {
      database.prepare(`
        UPDATE sync_preferences
        SET initial_sync_complete = 1, updated_at = datetime('now')
        WHERE id = 1
      `).run();
    },

    setEnabled(enabled, userId) {
      if (typeof enabled !== 'boolean') {
        throw new Error('Sync status must be enabled or disabled.');
      }
      if (enabled && (typeof userId !== 'string' || userId.length === 0)) {
        throw new Error('Sign in before enabling cross-device sync.');
      }
      const current = getPreferences();
      if (enabled && current.ownerId && current.ownerId !== userId) {
        throw new Error('This device is already linked to a different sync account.');
      }
      return transaction(() => {
        database.prepare(`
          UPDATE sync_preferences
          SET enabled = ?,
              user_id = ?,
              owner_id = CASE WHEN owner_id = '' THEN ? ELSE owner_id END,
              updated_at = datetime('now')
          WHERE id = 1
        `).run(
          enabled ? 1 : 0,
          enabled ? userId : current.userId,
          enabled ? userId : ''
        );

        if (enabled) {
          for (const entityType of entityTypes) {
            database.prepare(`
              INSERT INTO sync_outbox (
                entity_type, local_id, sync_id, mutation_id, operation, base_revision, change_version
              )
              SELECT
                ?,
                record.id,
                record.sync_id,
                lower(hex(randomblob(16))),
                'upsert',
                COALESCE((
                  SELECT remote_revision
                  FROM sync_metadata
                  WHERE entity_type = ? AND sync_id = record.sync_id
                ), 0),
                1
              FROM ${entityType} AS record
              WHERE 1
              ON CONFLICT(entity_type, sync_id) DO NOTHING
            `).run(entityType, entityType);
          }
        }
        return getPreferences();
      });
    },

    setUserId(userId) {
      database.prepare(`
        UPDATE sync_preferences
        SET user_id = ?, updated_at = datetime('now')
        WHERE id = 1
      `).run(userId || '');
    },

    status() {
      const preferences = getPreferences();
      const pending = database.prepare(`
        SELECT COUNT(*) AS count
        FROM sync_outbox
        WHERE NOT EXISTS (
          SELECT 1 FROM sync_conflicts conflict
          WHERE conflict.entity_type = sync_outbox.entity_type
            AND conflict.sync_id = sync_outbox.sync_id
        )
      `).get().count;
      const conflicts = database.prepare(`
        SELECT COUNT(*) AS count FROM sync_conflicts
      `).get().count;
      const latestSync = database.prepare(`
        SELECT MAX(last_synced_at) AS lastSyncedAt FROM sync_metadata
      `).get().lastSyncedAt;
      return {
        enabled: preferences.enabled,
        initialSyncComplete: preferences.initialSyncComplete,
        projectUrl: preferences.projectUrl,
        publishableKey: preferences.publishableKey,
        configured: Boolean(preferences.projectUrl && preferences.publishableKeyConfigured),
        signedIn: Boolean(preferences.userId),
        pendingCount: pending,
        conflictCount: conflicts,
        lastSyncedAt: latestSync
      };
    },

    pending(limit = 100) {
      return database.prepare(`
        SELECT
          outbox.id,
          outbox.entity_type AS entityType,
          outbox.local_id AS localId,
          outbox.sync_id AS syncId,
          outbox.mutation_id AS mutationId,
          outbox.operation,
          outbox.base_revision AS baseRevision,
          outbox.change_version AS changeVersion
        FROM sync_outbox AS outbox
        WHERE NOT EXISTS (
          SELECT 1 FROM sync_conflicts conflict
          WHERE conflict.entity_type = outbox.entity_type
            AND conflict.sync_id = outbox.sync_id
        )
        ORDER BY CASE outbox.entity_type
          WHEN 'product_categories' THEN 0
          WHEN 'ingredients' THEN 1
          WHEN 'products' THEN 2
          WHEN 'product_versions' THEN 3
          WHEN 'ingredient_price_history' THEN 4
          WHEN 'recipes' THEN 5
          WHEN 'recipe_ingredients' THEN 6
          WHEN 'costing_cost_categories' THEN 7
          WHEN 'costings' THEN 8
          WHEN 'costing_ingredient_snapshots' THEN 9
          WHEN 'costing_additional_cost_snapshots' THEN 10
          WHEN 'costing_pricing_snapshots' THEN 11
          WHEN 'orders' THEN 12
          WHEN 'order_items' THEN 13
        END,
        outbox.queued_at,
        outbox.id
        LIMIT ?
      `).all(limit).map((row) => ({ ...row }));
    },

    getPending(entityType, syncId) {
      const row = database.prepare(`
        SELECT
          id,
          entity_type AS entityType,
          local_id AS localId,
          sync_id AS syncId,
          mutation_id AS mutationId,
          operation,
          base_revision AS baseRevision,
          change_version AS changeVersion
        FROM sync_outbox
        WHERE entity_type = ? AND sync_id = ?
      `).get(entityType, syncId);
      return row ? { ...row } : null;
    },

    markApplied(item, remoteRevision) {
      return transaction(() => {
        database.prepare(`
          INSERT INTO sync_metadata (entity_type, sync_id, remote_revision, last_synced_at)
          VALUES (?, ?, ?, datetime('now'))
          ON CONFLICT(entity_type, sync_id) DO UPDATE SET
            remote_revision = excluded.remote_revision,
            last_synced_at = excluded.last_synced_at
        `).run(item.entityType, item.syncId, remoteRevision);
        const removed = database.prepare(`
          DELETE FROM sync_outbox
          WHERE id = ? AND change_version = ?
        `).run(item.id, item.changeVersion).changes;
        if (removed === 0) {
          database.prepare(`
            UPDATE sync_outbox
            SET base_revision = ?, last_error = '', queued_at = datetime('now')
            WHERE id = ?
          `).run(remoteRevision, item.id);
        }
      });
    },

    markConflict(item, remoteRevision, localPayload, remotePayload, remoteDeleted = false) {
      transaction(() => {
        database.prepare(`
          INSERT INTO sync_conflicts (
            entity_type, sync_id, base_revision, remote_revision,
            local_payload, remote_payload, remote_deleted
          ) VALUES (?, ?, ?, ?, ?, ?, ?)
          ON CONFLICT(entity_type, sync_id) DO UPDATE SET
            remote_revision = excluded.remote_revision,
            local_payload = excluded.local_payload,
            remote_payload = excluded.remote_payload,
            remote_deleted = excluded.remote_deleted,
            created_at = datetime('now')
        `).run(
          item.entityType,
          item.syncId,
          item.baseRevision,
          remoteRevision,
          JSON.stringify(localPayload),
          JSON.stringify(remotePayload),
          remoteDeleted ? 1 : 0
        );
        database.prepare(`
          UPDATE sync_outbox
          SET last_error = 'Conflict requires review.'
          WHERE id = ?
        `).run(item.id);
      });
    },

    conflicts() {
      return database.prepare(`
        SELECT
          sync_conflicts.entity_type AS entityType,
          sync_conflicts.sync_id AS syncId,
          sync_conflicts.base_revision AS baseRevision,
          sync_conflicts.remote_revision AS remoteRevision,
          sync_conflicts.local_payload AS localPayload,
          sync_conflicts.remote_payload AS remotePayload,
          sync_conflicts.remote_deleted AS remoteDeleted,
          sync_conflicts.created_at AS createdAt,
          sync_outbox.operation AS localOperation
        FROM sync_conflicts
        LEFT JOIN sync_outbox
          ON sync_outbox.entity_type = sync_conflicts.entity_type
          AND sync_outbox.sync_id = sync_conflicts.sync_id
        ORDER BY sync_conflicts.created_at, sync_conflicts.entity_type, sync_conflicts.sync_id
      `).all().map((row) => ({
        ...row,
        localPayload: JSON.parse(row.localPayload),
        remotePayload: JSON.parse(row.remotePayload),
        remoteDeleted: row.remoteDeleted === 1
      }));
    },

    recordPulled(entityType, syncId, revision, changeSeq) {
      transaction(() => {
        database.prepare(`
          INSERT INTO sync_metadata (entity_type, sync_id, remote_revision, last_synced_at)
          VALUES (?, ?, ?, datetime('now'))
          ON CONFLICT(entity_type, sync_id) DO UPDATE SET
            remote_revision = excluded.remote_revision,
            last_synced_at = excluded.last_synced_at
        `).run(entityType, syncId, revision);
        database.prepare(`
          UPDATE sync_preferences
          SET last_change_seq = MAX(last_change_seq, ?), updated_at = datetime('now')
          WHERE id = 1
        `).run(changeSeq);
      });
    },

    getLastChangeSequence() {
      return getPreferences().lastChangeSeq;
    },

    applyRemoteRecord(callback) {
      return transaction(() => {
        database.prepare('UPDATE sync_control SET paused = 1 WHERE id = 1').run();
        try {
          const result = callback();
          database.prepare('UPDATE sync_control SET paused = 0 WHERE id = 1').run();
          return result;
        } catch (error) {
          database.prepare('UPDATE sync_control SET paused = 0 WHERE id = 1').run();
          throw error;
        }
      });
    },

    getConflict(entityType, syncId) {
      const row = database.prepare(`
        SELECT
          remote_revision AS remoteRevision,
          remote_payload AS remotePayload,
          remote_deleted AS remoteDeleted
        FROM sync_conflicts
        WHERE entity_type = ? AND sync_id = ?
      `).get(entityType, syncId);
      return row
        ? {
          ...row,
          remotePayload: JSON.parse(row.remotePayload),
          remoteDeleted: row.remoteDeleted === 1
        }
        : null;
    },

    resolveConflict(entityType, syncId, choice, localId) {
      if (!['local', 'remote'].includes(choice)) {
        throw new Error('Choose which version of the record to keep.');
      }
      return transaction(() => {
        const conflictRow = database.prepare(`
          SELECT
            base_revision AS baseRevision,
            remote_revision AS remoteRevision,
            local_payload AS localPayload,
            remote_payload AS remotePayload,
            remote_deleted AS remoteDeleted
          FROM sync_conflicts
          WHERE entity_type = ? AND sync_id = ?
        `).get(entityType, syncId);
        if (!conflictRow) {
          throw new Error('The sync conflict no longer exists.');
        }
        const conflict = {
          ...conflictRow,
          localPayload: JSON.parse(conflictRow.localPayload),
          remotePayload: JSON.parse(conflictRow.remotePayload),
          remoteDeleted: conflictRow.remoteDeleted === 1
        };
        if (choice === 'remote') {
          database.prepare('UPDATE sync_control SET paused = 1 WHERE id = 1').run();
          applyRemoteRecord(database, {
            entity_type: entityType,
            sync_id: syncId,
            payload: conflict.remotePayload,
            deleted: conflict.remoteDeleted
          });
          database.prepare('UPDATE sync_control SET paused = 0 WHERE id = 1').run();
          database.prepare(`
            DELETE FROM sync_outbox WHERE entity_type = ? AND sync_id = ?
          `).run(entityType, syncId);
        } else {
          const updated = database.prepare(`
            UPDATE sync_outbox
            SET base_revision = ?, last_error = '',
                local_id = COALESCE(?, local_id),
                mutation_id = lower(hex(randomblob(16))),
                change_version = change_version + 1,
                queued_at = datetime('now')
            WHERE entity_type = ? AND sync_id = ?
          `).run(conflict.remoteRevision, localId, entityType, syncId);
          if (updated.changes === 0) {
            throw new Error('The local sync change was not found.');
          }
        }
        database.prepare(`
          INSERT INTO sync_conflict_history (
            entity_type, sync_id, base_revision, remote_revision,
            local_payload, remote_payload, remote_deleted, resolution
          ) VALUES (?, ?, ?, ?, ?, ?, ?, ?)
        `).run(
          entityType,
          syncId,
          conflict.baseRevision,
          conflict.remoteRevision,
          JSON.stringify(conflict.localPayload),
          JSON.stringify(conflict.remotePayload),
          conflict.remoteDeleted ? 1 : 0,
          choice
        );
        database.prepare(`
          INSERT INTO sync_metadata (entity_type, sync_id, remote_revision, last_synced_at)
          VALUES (?, ?, ?, datetime('now'))
          ON CONFLICT(entity_type, sync_id) DO UPDATE SET
            remote_revision = excluded.remote_revision,
            last_synced_at = excluded.last_synced_at
        `).run(entityType, syncId, conflict.remoteRevision);
        database.prepare(`
          DELETE FROM sync_conflicts WHERE entity_type = ? AND sync_id = ?
        `).run(entityType, syncId);
      });
    }
  };
}

module.exports = { createSyncRepository };
