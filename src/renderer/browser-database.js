const { runMigrations } = require('../../electron/database/migrations');

const DATABASE_NAME = 'silken-bakes-private';
const DATABASE_STORE = 'local-database';
const DATABASE_KEY = 'sqlite';

function createIndexedDbStorage(indexedDB = globalThis.indexedDB) {
  if (!indexedDB) {
    throw new Error('This browser does not support local database storage.');
  }

  let connection;

  function open() {
    if (connection) {
      return connection;
    }

    connection = new Promise((resolve, reject) => {
      const request = indexedDB.open(DATABASE_NAME, 1);
      request.onupgradeneeded = () => {
        request.result.createObjectStore(DATABASE_STORE);
      };
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(
        new Error(`Unable to open local browser storage: ${request.error?.message || 'unknown error'}`)
      );
      request.onblocked = () => reject(new Error('Local browser storage is blocked by another tab.'));
    });

    return connection;
  }

  function runTransaction(mode, operation) {
    return open().then((database) => new Promise((resolve, reject) => {
      const transaction = database.transaction(DATABASE_STORE, mode);
      let result;
      try {
        result = operation(transaction.objectStore(DATABASE_STORE));
      } catch (error) {
        transaction.abort();
        reject(error);
        return;
      }

      transaction.oncomplete = () => resolve(result);
      transaction.onerror = () => reject(
        new Error(`Unable to access local browser storage: ${transaction.error?.message || 'unknown error'}`)
      );
      transaction.onabort = () => reject(
        new Error(`Local browser storage transaction was aborted: ${transaction.error?.message || 'unknown error'}`)
      );
    }));
  }

  return {
    async load() {
      return open().then((database) => new Promise((resolve, reject) => {
        const transaction = database.transaction(DATABASE_STORE, 'readonly');
        const request = transaction.objectStore(DATABASE_STORE).get(DATABASE_KEY);
        request.onsuccess = () => {
          const value = request.result;
          resolve(value === undefined ? null : new Uint8Array(value));
        };
        request.onerror = () => reject(
          new Error(`Unable to read the local database: ${request.error?.message || 'unknown error'}`)
        );
        transaction.onabort = () => reject(
          new Error(`Local database read was aborted: ${transaction.error?.message || 'unknown error'}`)
        );
      }));
    },
    save(bytes) {
      const copy = bytes.slice().buffer;
      return runTransaction('readwrite', (store) => store.put(copy, DATABASE_KEY));
    }
  };
}

function createSqlJsAdapter(sqlDatabase, onChange) {
  function prepare(sql) {
    const statement = sqlDatabase.prepare(sql);
    return {
      get(...parameters) {
        try {
          statement.bind(parameters);
          return statement.step() ? statement.getAsObject() : undefined;
        } finally {
          statement.free();
        }
      },
      all(...parameters) {
        try {
          statement.bind(parameters);
          const rows = [];
          while (statement.step()) {
            rows.push(statement.getAsObject());
          }
          return rows;
        } finally {
          statement.free();
        }
      },
      run(...parameters) {
        try {
          statement.bind(parameters);
          while (statement.step()) {
            // Consume any returned rows so writes complete before reporting changes.
          }
          const changes = sqlDatabase.getRowsModified();
          const lastInsert = sqlDatabase.exec('SELECT last_insert_rowid() AS id');
          onChange();
          return {
            changes,
            lastInsertRowid: lastInsert[0]?.values[0]?.[0] ?? 0
          };
        } finally {
          statement.free();
        }
      }
    };
  }

  return {
    prepare,
    exec(sql) {
      const result = sqlDatabase.exec(sql);
      onChange();
      return result;
    },
    get isOpen() {
      return true;
    },
    close() {
      sqlDatabase.close();
    }
  };
}

function createPersistence(storage, exportDatabase, onError) {
  let revision = 0;
  let persistedRevision = 0;
  let activeFlush = null;
  let timer = null;
  let persistenceError = '';

  async function flush() {
    if (timer !== null) {
      clearTimeout(timer);
      timer = null;
    }
    if (activeFlush) {
      return activeFlush;
    }

    activeFlush = (async () => {
      while (persistedRevision < revision) {
        const targetRevision = revision;
        await storage.save(exportDatabase());
        persistedRevision = targetRevision;
      }
      persistenceError = '';
    })();

    try {
      await activeFlush;
    } catch (error) {
      persistenceError = error.message;
      onError(error);
      throw error;
    } finally {
      activeFlush = null;
    }
  }

  return {
    markChanged() {
      revision += 1;
      if (timer !== null) {
        clearTimeout(timer);
      }
      timer = setTimeout(() => {
        timer = null;
        flush().catch(() => {});
      }, 100);
    },
    flush,
    get persistenceError() {
      return persistenceError;
    }
  };
}

async function createBrowserDatabase({ SQL, storage = createIndexedDbStorage(), onError = () => {} }) {
  const savedBytes = await storage.load();
  const sqlDatabase = savedBytes ? new SQL.Database(savedBytes) : new SQL.Database();
  const persistence = createPersistence(storage, () => sqlDatabase.export(), onError);
  const database = createSqlJsAdapter(sqlDatabase, () => persistence.markChanged.call(database));

  try {
    database.exec(`
      PRAGMA foreign_keys = ON;
      CREATE TABLE IF NOT EXISTS schema_migrations (
        version INTEGER PRIMARY KEY,
        applied_at TEXT NOT NULL DEFAULT (datetime('now'))
      );
      INSERT OR IGNORE INTO schema_migrations (version) VALUES (1);
    `);
    runMigrations(database);
    await persistence.flush();
  } catch (error) {
    database.close();
    throw error;
  }

  return Object.assign(database, {
    flush: persistence.flush,
    get persistenceError() {
      return persistence.persistenceError;
    }
  });
}

module.exports = {
  createBrowserDatabase,
  createIndexedDbStorage,
  createSqlJsAdapter
};
