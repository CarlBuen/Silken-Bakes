const {
  applyRemoteRecord,
  entityTypes,
  getLocalId,
  serializeRecord
} = require('./codec');
const { createSyncRepository } = require('./repository');
const { createSupabaseClient } = require('./supabase-client');
const { validateConfiguration, validateLogin } = require('./validation');

function displayRecordName(payload, entityType) {
  const label = payload.name ||
    payload.ingredient_name_snapshot ||
    payload.product_name_snapshot ||
    payload.recipe_name_snapshot;
  return typeof label === 'string' && label.trim()
    ? label.trim().slice(0, 120)
    : entityType.replaceAll('_', ' ');
}

function createSyncService({
  database,
  tokenStore,
  fetchImpl = fetch
}) {
  if (
    !tokenStore ||
    typeof tokenStore.read !== 'function' ||
    typeof tokenStore.write !== 'function' ||
    typeof tokenStore.clear !== 'function'
  ) {
    throw new Error('A valid private sync session store is required.');
  }
  const repository = createSyncRepository(database);
  let accessToken = '';
  let accessTokenExpiresAt = 0;
  let syncInProgress = false;
  let lastError = '';

  function getClient() {
    const preferences = repository.getPreferences();
    if (!preferences.projectUrl || !preferences.publishableKeyConfigured) {
      throw new Error('Configure the Supabase project before using cross-device sync.');
    }
    return createSupabaseClient({
      projectUrl: preferences.projectUrl,
      publishableKey: preferences.publishableKey,
      fetchImpl
    });
  }

  function acceptSession(session) {
    if (
      !session ||
      typeof session.access_token !== 'string' ||
      typeof session.refresh_token !== 'string' ||
      !session.user ||
      typeof session.user.id !== 'string'
    ) {
      throw new Error('The sync service returned incomplete sign-in information.');
    }
    const preferences = repository.getPreferences();
    if (preferences.ownerId && preferences.ownerId !== session.user.id) {
      throw new Error("The signed-in cloud session does not match this device's linked sync account.");
    }
    accessToken = session.access_token;
    accessTokenExpiresAt = Date.now() + Math.max(0, Number(session.expires_in) || 0) * 1000;
    tokenStore.write({
      refreshToken: session.refresh_token,
      userId: session.user.id,
      email: typeof session.user.email === 'string' ? session.user.email : ''
    });
    repository.setUserId(session.user.id);
    return {
      userId: session.user.id,
      email: typeof session.user.email === 'string' ? session.user.email : ''
    };
  }

  async function getAccessToken() {
    if (accessToken && accessTokenExpiresAt > Date.now() + 30_000) {
      return accessToken;
    }
    const savedSession = tokenStore.read();
    if (!savedSession) {
      throw new Error('Sign in to your private sync account first.');
    }
    const session = await getClient().refresh(savedSession.refreshToken);
    acceptSession({
      ...session,
      user: session.user || {
        id: savedSession.userId,
        email: savedSession.email
      }
    });
    return accessToken;
  }

  function encodePending(item) {
    return {
      entity_type: item.entityType,
      sync_id: item.syncId,
      mutation_id: item.mutationId,
      operation: item.operation,
      base_revision: item.baseRevision,
      payload: item.operation === 'delete'
        ? {}
        : serializeRecord(database, item.entityType, item.syncId)
    };
  }

  async function pushPending(client, token) {
    let pushed = 0;
    while (true) {
      const batch = repository.pending(100);
      if (batch.length === 0) {
        return pushed;
      }
      const response = await client.applyRecords(batch.map(encodePending), token);
      if (!Array.isArray(response) || response.length !== batch.length) {
        throw new Error('The sync service returned an incomplete batch result.');
      }

      const resultByKey = new Map(response.map((item) => [
        `${item.entity_type}:${item.sync_id}`,
        item
      ]));
      for (const pending of batch) {
        const result = resultByKey.get(`${pending.entityType}:${pending.syncId}`);
        if (!result) {
          throw new Error('The sync service omitted a record result.');
        }
        if (result.status === 'conflict') {
          if (
            !Number.isSafeInteger(result.revision) ||
            result.revision < 1 ||
            !result.payload ||
            typeof result.payload !== 'object' ||
            Array.isArray(result.payload) ||
            typeof result.deleted !== 'boolean'
          ) {
            throw new Error('The sync service returned an invalid conflict record.');
          }
          const localPayload = pending.operation === 'delete'
            ? {}
            : serializeRecord(database, pending.entityType, pending.syncId);
          repository.markConflict(
            pending,
            result.revision,
            localPayload,
            result.payload,
            result.deleted === true
          );
        } else if (result.status === 'applied' && Number.isSafeInteger(result.revision)) {
          repository.markApplied(pending, result.revision);
          pushed += 1;
        } else {
          throw new Error('The sync service returned an unsupported record status.');
        }
      }
    }
  }

  async function pullChanges(client, token) {
    let pulled = 0;
    let cursor = repository.getLastChangeSequence();
    while (true) {
      const records = await client.pullRecords(cursor, 100, token);
      if (!Array.isArray(records)) {
        throw new Error('The sync service returned an invalid change list.');
      }
      if (records.length === 0) {
        return pulled;
      }

      for (const record of records) {
        if (
          !entityTypes.includes(record.entity_type) ||
          typeof record.sync_id !== 'string' ||
          !Number.isSafeInteger(record.revision) ||
          !Number.isSafeInteger(record.change_seq) ||
          typeof record.deleted !== 'boolean' ||
          (!record.deleted &&
            (!record.payload || typeof record.payload !== 'object' || Array.isArray(record.payload))) ||
          record.change_seq <= cursor
        ) {
          throw new Error('The sync service returned an invalid change record.');
        }
        const pending = repository.getPending(record.entity_type, record.sync_id);
        if (pending && record.revision > pending.baseRevision) {
          const localPayload = pending.operation === 'delete'
            ? {}
            : serializeRecord(database, record.entity_type, record.sync_id);
          repository.markConflict(
            pending,
            record.revision,
            localPayload,
            record.payload,
            record.deleted === true
          );
        } else if (!pending) {
          repository.applyRemoteRecord(() => applyRemoteRecord(database, record));
          pulled += 1;
        }
        cursor = record.change_seq;
        repository.recordPulled(
          record.entity_type,
          record.sync_id,
          record.revision,
          record.change_seq
        );
      }
    }
  }

  return {
    status() {
      return { ...repository.status(), lastError };
    },

    configure(input) {
      const next = validateConfiguration(input);
      const current = repository.getPreferences();
      if (
        (current.ownerId || current.userId) &&
        (current.projectUrl !== next.projectUrl ||
          current.publishableKey !== next.publishableKey)
      ) {
        throw new Error('Sign out before changing the sync project, or use the already-linked project.');
      }
      repository.configure(next.projectUrl, next.publishableKey);
      return repository.status();
    },

    async signIn(input) {
      const credentials = validateLogin(input);
      const current = repository.getPreferences();
      if (!current.projectUrl || !current.publishableKeyConfigured) {
        throw new Error('Configure the Supabase project before signing in.');
      }
      const session = await getClient().signIn(credentials.email, credentials.password);
      if (current.ownerId && session.user && session.user.id !== current.ownerId) {
        try {
          await getClient().signOut(session.access_token);
        } catch (error) {
          throw new Error(
            `This device is linked to another account, and the new cloud session could not be revoked: ${error.message}`
          );
        }
        throw new Error('This device is already linked to a different sync account.');
      }
      return acceptSession(session);
    },

    async signOut() {
      let revocationError = null;
      try {
        const savedSession = tokenStore.read();
        if (savedSession) {
          const token = await getAccessToken();
          await getClient().signOut(token);
        }
      } catch (error) {
        revocationError = error;
      }
      tokenStore.clear();
      accessToken = '';
      accessTokenExpiresAt = 0;
      repository.setUserId('');
      if (revocationError) {
        throw new Error(
          `Signed out on this device, but the cloud session could not be revoked: ${revocationError.message}`
        );
      }
      return this.status();
    },

    enable() {
      const preferences = repository.getPreferences();
      if (!preferences.projectUrl || !preferences.publishableKeyConfigured) {
        throw new Error('Configure the Supabase project before enabling sync.');
      }
      repository.setEnabled(true, preferences.userId);
      return repository.status();
    },

    disable() {
      repository.setEnabled(false, repository.getPreferences().userId);
      return repository.status();
    },

    async syncNow() {
      if (syncInProgress) {
        throw new Error('A sync is already in progress.');
      }
      const status = repository.status();
      if (!status.enabled) {
        throw new Error('Enable cross-device sync before syncing records.');
      }
      if (!status.signedIn) {
        throw new Error('Sign in to your private sync account before syncing records.');
      }

      syncInProgress = true;
      try {
        const client = getClient();
        const token = await getAccessToken();
        const pushed = await pushPending(client, token);
        const pulled = await pullChanges(client, token);
        repository.setInitialSyncComplete();
        lastError = '';
        return { ...repository.status(), pushed, pulled, lastError };
      } catch (error) {
        lastError = error.message;
        throw error;
      } finally {
        syncInProgress = false;
      }
    },

    listConflicts() {
      return repository.conflicts().map((conflict) => ({
        entityType: conflict.entityType,
        syncId: conflict.syncId,
        baseRevision: conflict.baseRevision,
        remoteRevision: conflict.remoteRevision,
        localSummary: conflict.localOperation === 'delete'
          ? 'Deleted on this device'
          : displayRecordName(conflict.localPayload, conflict.entityType),
        remoteSummary: conflict.remoteDeleted
          ? 'Deleted in cloud'
          : displayRecordName(conflict.remotePayload, conflict.entityType),
        localDeleted: conflict.localOperation === 'delete',
        remoteDeleted: conflict.remoteDeleted,
        createdAt: conflict.createdAt
      }));
    },

    resolveConflict(input) {
      if (!input || typeof input !== 'object' || Array.isArray(input)) {
        throw new Error('Choose a sync conflict to resolve.');
      }
      if (!entityTypes.includes(input.entityType)) {
        throw new Error('The selected sync record type is invalid.');
      }
      if (typeof input.syncId !== 'string' || input.syncId.length > 64) {
        throw new Error('The selected sync record identifier is invalid.');
      }
      const local = getLocalId(database, input.entityType, input.syncId);
      repository.resolveConflict(input.entityType, input.syncId, input.choice, local);
      return repository.status();
    }
  };
}

module.exports = { createSyncService };
