(() => {
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __require = /* @__PURE__ */ ((x) => typeof require !== "undefined" ? require : typeof Proxy !== "undefined" ? new Proxy(x, {
    get: (a, b) => (typeof require !== "undefined" ? require : a)[b]
  }) : x)(function(x) {
    if (typeof require !== "undefined") return require.apply(this, arguments);
    throw Error('Dynamic require of "' + x + '" is not supported');
  });
  var __commonJS = (cb, mod) => function __require2() {
    try {
      return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
    } catch (e) {
      throw mod = 0, e;
    }
  };

  // node_modules/sql.js/dist/sql-wasm-browser.js
  var require_sql_wasm_browser = __commonJS({
    "node_modules/sql.js/dist/sql-wasm-browser.js"(exports, module) {
      var initSqlJsPromise = void 0;
      var initSqlJs2 = function(moduleConfig) {
        if (initSqlJsPromise) {
          return initSqlJsPromise;
        }
        initSqlJsPromise = new Promise(function(resolveModule, reject) {
          var Module = typeof moduleConfig !== "undefined" ? moduleConfig : {};
          var originalOnAbortFunction = Module["onAbort"];
          Module["onAbort"] = function(errorThatCausedAbort) {
            reject(new Error(errorThatCausedAbort));
            if (originalOnAbortFunction) {
              originalOnAbortFunction(errorThatCausedAbort);
            }
          };
          Module["postRun"] = Module["postRun"] || [];
          Module["postRun"].push(function() {
            resolveModule(Module);
          });
          module = void 0;
          var k;
          k ||= typeof Module !== "undefined" ? Module : {};
          var aa = !!globalThis.window, ba = !!globalThis.WorkerGlobalScope, da = {
            SQLITE_ABORT: 4,
            SQLITE_ABORT_ROLLBACK: 516,
            SQLITE_ACCESS_EXISTS: 0,
            SQLITE_ACCESS_READ: 2,
            SQLITE_ACCESS_READWRITE: 1,
            SQLITE_ALTER_TABLE: 26,
            SQLITE_ANALYZE: 28,
            SQLITE_ANY: 5,
            SQLITE_ATTACH: 24,
            SQLITE_AUTH: 23,
            SQLITE_AUTH_USER: 279,
            SQLITE_BLOB: 4,
            SQLITE_BUSY: 5,
            SQLITE_BUSY_RECOVERY: 261,
            SQLITE_BUSY_SNAPSHOT: 517,
            SQLITE_BUSY_TIMEOUT: 773,
            SQLITE_CANTOPEN: 14,
            SQLITE_CANTOPEN_CONVPATH: 1038,
            SQLITE_CANTOPEN_DIRTYWAL: 1294,
            SQLITE_CANTOPEN_FULLPATH: 782,
            SQLITE_CANTOPEN_ISDIR: 526,
            SQLITE_CANTOPEN_NOTEMPDIR: 270,
            SQLITE_CANTOPEN_SYMLINK: 1550,
            SQLITE_CARRAY_BLOB: 4,
            SQLITE_CARRAY_DOUBLE: 2,
            SQLITE_CARRAY_INT32: 0,
            SQLITE_CARRAY_INT64: 1,
            SQLITE_CARRAY_TEXT: 3,
            SQLITE_CHECKPOINT_FULL: 1,
            SQLITE_CHECKPOINT_NOOP: -1,
            SQLITE_CHECKPOINT_PASSIVE: 0,
            SQLITE_CHECKPOINT_RESTART: 2,
            SQLITE_CHECKPOINT_TRUNCATE: 3,
            SQLITE_CONFIG_COVERING_INDEX_SCAN: 20,
            SQLITE_CONFIG_GETMALLOC: 5,
            SQLITE_CONFIG_GETMUTEX: 11,
            SQLITE_CONFIG_GETPCACHE: 15,
            SQLITE_CONFIG_GETPCACHE2: 19,
            SQLITE_CONFIG_HEAP: 8,
            SQLITE_CONFIG_LOG: 16,
            SQLITE_CONFIG_LOOKASIDE: 13,
            SQLITE_CONFIG_MALLOC: 4,
            SQLITE_CONFIG_MEMDB_MAXSIZE: 29,
            SQLITE_CONFIG_MEMSTATUS: 9,
            SQLITE_CONFIG_MMAP_SIZE: 22,
            SQLITE_CONFIG_MULTITHREAD: 2,
            SQLITE_CONFIG_MUTEX: 10,
            SQLITE_CONFIG_PAGECACHE: 7,
            SQLITE_CONFIG_PCACHE: 14,
            SQLITE_CONFIG_PCACHE2: 18,
            SQLITE_CONFIG_PCACHE_HDRSZ: 24,
            SQLITE_CONFIG_PMASZ: 25,
            SQLITE_CONFIG_ROWID_IN_VIEW: 30,
            SQLITE_CONFIG_SCRATCH: 6,
            SQLITE_CONFIG_SERIALIZED: 3,
            SQLITE_CONFIG_SINGLETHREAD: 1,
            SQLITE_CONFIG_SMALL_MALLOC: 27,
            SQLITE_CONFIG_SORTERREF_SIZE: 28,
            SQLITE_CONFIG_SQLLOG: 21,
            SQLITE_CONFIG_STMTJRNL_SPILL: 26,
            SQLITE_CONFIG_URI: 17,
            SQLITE_CONFIG_WIN32_HEAPSIZE: 23,
            SQLITE_CONSTRAINT: 19,
            SQLITE_CONSTRAINT_CHECK: 275,
            SQLITE_CONSTRAINT_COMMITHOOK: 531,
            SQLITE_CONSTRAINT_DATATYPE: 3091,
            SQLITE_CONSTRAINT_FOREIGNKEY: 787,
            SQLITE_CONSTRAINT_FUNCTION: 1043,
            SQLITE_CONSTRAINT_NOTNULL: 1299,
            SQLITE_CONSTRAINT_PINNED: 2835,
            SQLITE_CONSTRAINT_PRIMARYKEY: 1555,
            SQLITE_CONSTRAINT_ROWID: 2579,
            SQLITE_CONSTRAINT_TRIGGER: 1811,
            SQLITE_CONSTRAINT_UNIQUE: 2067,
            SQLITE_CONSTRAINT_VTAB: 2323,
            SQLITE_COPY: 0,
            SQLITE_CORRUPT: 11,
            SQLITE_CORRUPT_INDEX: 779,
            SQLITE_CORRUPT_SEQUENCE: 523,
            SQLITE_CORRUPT_VTAB: 267,
            SQLITE_CREATE_INDEX: 1,
            SQLITE_CREATE_TABLE: 2,
            SQLITE_CREATE_TEMP_INDEX: 3,
            SQLITE_CREATE_TEMP_TABLE: 4,
            SQLITE_CREATE_TEMP_TRIGGER: 5,
            SQLITE_CREATE_TEMP_VIEW: 6,
            SQLITE_CREATE_TRIGGER: 7,
            SQLITE_CREATE_VIEW: 8,
            SQLITE_CREATE_VTABLE: 29,
            SQLITE_DBCONFIG_DEFENSIVE: 1010,
            SQLITE_DBCONFIG_DQS_DDL: 1014,
            SQLITE_DBCONFIG_DQS_DML: 1013,
            SQLITE_DBCONFIG_ENABLE_ATTACH_CREATE: 1020,
            SQLITE_DBCONFIG_ENABLE_ATTACH_WRITE: 1021,
            SQLITE_DBCONFIG_ENABLE_COMMENTS: 1022,
            SQLITE_DBCONFIG_ENABLE_FKEY: 1002,
            SQLITE_DBCONFIG_ENABLE_FTS3_TOKENIZER: 1004,
            SQLITE_DBCONFIG_ENABLE_LOAD_EXTENSION: 1005,
            SQLITE_DBCONFIG_ENABLE_QPSG: 1007,
            SQLITE_DBCONFIG_ENABLE_TRIGGER: 1003,
            SQLITE_DBCONFIG_ENABLE_VIEW: 1015,
            SQLITE_DBCONFIG_FP_DIGITS: 1023,
            SQLITE_DBCONFIG_LEGACY_ALTER_TABLE: 1012,
            SQLITE_DBCONFIG_LEGACY_FILE_FORMAT: 1016,
            SQLITE_DBCONFIG_LOOKASIDE: 1001,
            SQLITE_DBCONFIG_MAINDBNAME: 1e3,
            SQLITE_DBCONFIG_MAX: 1023,
            SQLITE_DBCONFIG_NO_CKPT_ON_CLOSE: 1006,
            SQLITE_DBCONFIG_RESET_DATABASE: 1009,
            SQLITE_DBCONFIG_REVERSE_SCANORDER: 1019,
            SQLITE_DBCONFIG_STMT_SCANSTATUS: 1018,
            SQLITE_DBCONFIG_TRIGGER_EQP: 1008,
            SQLITE_DBCONFIG_TRUSTED_SCHEMA: 1017,
            SQLITE_DBCONFIG_WRITABLE_SCHEMA: 1011,
            SQLITE_DBSTATUS_CACHE_HIT: 7,
            SQLITE_DBSTATUS_CACHE_MISS: 8,
            SQLITE_DBSTATUS_CACHE_SPILL: 12,
            SQLITE_DBSTATUS_CACHE_USED: 1,
            SQLITE_DBSTATUS_CACHE_USED_SHARED: 11,
            SQLITE_DBSTATUS_CACHE_WRITE: 9,
            SQLITE_DBSTATUS_DEFERRED_FKS: 10,
            SQLITE_DBSTATUS_LOOKASIDE_HIT: 4,
            SQLITE_DBSTATUS_LOOKASIDE_MISS_FULL: 6,
            SQLITE_DBSTATUS_LOOKASIDE_MISS_SIZE: 5,
            SQLITE_DBSTATUS_LOOKASIDE_USED: 0,
            SQLITE_DBSTATUS_MAX: 13,
            SQLITE_DBSTATUS_SCHEMA_USED: 2,
            SQLITE_DBSTATUS_STMT_USED: 3,
            SQLITE_DBSTATUS_TEMPBUF_SPILL: 13,
            SQLITE_DELETE: 9,
            SQLITE_DENY: 1,
            SQLITE_DESERIALIZE_FREEONCLOSE: 1,
            SQLITE_DESERIALIZE_READONLY: 4,
            SQLITE_DESERIALIZE_RESIZEABLE: 2,
            SQLITE_DETACH: 25,
            SQLITE_DETERMINISTIC: 2048,
            SQLITE_DIRECTONLY: 524288,
            SQLITE_DONE: 101,
            SQLITE_DROP_INDEX: 10,
            SQLITE_DROP_TABLE: 11,
            SQLITE_DROP_TEMP_INDEX: 12,
            SQLITE_DROP_TEMP_TABLE: 13,
            SQLITE_DROP_TEMP_TRIGGER: 14,
            SQLITE_DROP_TEMP_VIEW: 15,
            SQLITE_DROP_TRIGGER: 16,
            SQLITE_DROP_VIEW: 17,
            SQLITE_DROP_VTABLE: 30,
            SQLITE_EMPTY: 16,
            SQLITE_ERROR: 1,
            SQLITE_ERROR_KEY: 1281,
            SQLITE_ERROR_MISSING_COLLSEQ: 257,
            SQLITE_ERROR_RESERVESIZE: 1025,
            SQLITE_ERROR_RETRY: 513,
            SQLITE_ERROR_SNAPSHOT: 769,
            SQLITE_ERROR_UNABLE: 1537,
            SQLITE_FAIL: 3,
            SQLITE_FCNTL_BEGIN_ATOMIC_WRITE: 31,
            SQLITE_FCNTL_BLOCK_ON_CONNECT: 44,
            SQLITE_FCNTL_BUSYHANDLER: 15,
            SQLITE_FCNTL_CHUNK_SIZE: 6,
            SQLITE_FCNTL_CKPT_DONE: 37,
            SQLITE_FCNTL_CKPT_START: 39,
            SQLITE_FCNTL_CKSM_FILE: 41,
            SQLITE_FCNTL_COMMIT_ATOMIC_WRITE: 32,
            SQLITE_FCNTL_COMMIT_PHASETWO: 22,
            SQLITE_FCNTL_DATA_VERSION: 35,
            SQLITE_FCNTL_EXTERNAL_READER: 40,
            SQLITE_FCNTL_FILESTAT: 45,
            SQLITE_FCNTL_FILE_POINTER: 7,
            SQLITE_FCNTL_GET_LOCKPROXYFILE: 2,
            SQLITE_FCNTL_HAS_MOVED: 20,
            SQLITE_FCNTL_JOURNAL_POINTER: 28,
            SQLITE_FCNTL_LAST_ERRNO: 4,
            SQLITE_FCNTL_LOCKSTATE: 1,
            SQLITE_FCNTL_LOCK_TIMEOUT: 34,
            SQLITE_FCNTL_MMAP_SIZE: 18,
            SQLITE_FCNTL_NULL_IO: 43,
            SQLITE_FCNTL_OVERWRITE: 11,
            SQLITE_FCNTL_PDB: 30,
            SQLITE_FCNTL_PERSIST_WAL: 10,
            SQLITE_FCNTL_POWERSAFE_OVERWRITE: 13,
            SQLITE_FCNTL_PRAGMA: 14,
            SQLITE_FCNTL_RBU: 26,
            SQLITE_FCNTL_RESERVE_BYTES: 38,
            SQLITE_FCNTL_RESET_CACHE: 42,
            SQLITE_FCNTL_ROLLBACK_ATOMIC_WRITE: 33,
            SQLITE_FCNTL_SET_LOCKPROXYFILE: 3,
            SQLITE_FCNTL_SIZE_HINT: 5,
            SQLITE_FCNTL_SIZE_LIMIT: 36,
            SQLITE_FCNTL_SYNC: 21,
            SQLITE_FCNTL_SYNC_OMITTED: 8,
            SQLITE_FCNTL_TEMPFILENAME: 16,
            SQLITE_FCNTL_TRACE: 19,
            SQLITE_FCNTL_VFSNAME: 12,
            SQLITE_FCNTL_VFS_POINTER: 27,
            SQLITE_FCNTL_WAL_BLOCK: 24,
            SQLITE_FCNTL_WIN32_AV_RETRY: 9,
            SQLITE_FCNTL_WIN32_GET_HANDLE: 29,
            SQLITE_FCNTL_WIN32_SET_HANDLE: 23,
            SQLITE_FCNTL_ZIPVFS: 25,
            SQLITE_FINISH: 2,
            SQLITE_FLOAT: 2,
            SQLITE_FORMAT: 24,
            SQLITE_FULL: 13,
            SQLITE_FUNCTION: 31,
            SQLITE_GET_LOCKPROXYFILE: 2,
            SQLITE_IGNORE: 2,
            SQLITE_INDEX_CONSTRAINT_EQ: 2,
            SQLITE_INDEX_CONSTRAINT_FUNCTION: 150,
            SQLITE_INDEX_CONSTRAINT_GE: 32,
            SQLITE_INDEX_CONSTRAINT_GLOB: 66,
            SQLITE_INDEX_CONSTRAINT_GT: 4,
            SQLITE_INDEX_CONSTRAINT_IS: 72,
            SQLITE_INDEX_CONSTRAINT_ISNOT: 69,
            SQLITE_INDEX_CONSTRAINT_ISNOTNULL: 70,
            SQLITE_INDEX_CONSTRAINT_ISNULL: 71,
            SQLITE_INDEX_CONSTRAINT_LE: 8,
            SQLITE_INDEX_CONSTRAINT_LIKE: 65,
            SQLITE_INDEX_CONSTRAINT_LIMIT: 73,
            SQLITE_INDEX_CONSTRAINT_LT: 16,
            SQLITE_INDEX_CONSTRAINT_MATCH: 64,
            SQLITE_INDEX_CONSTRAINT_NE: 68,
            SQLITE_INDEX_CONSTRAINT_OFFSET: 74,
            SQLITE_INDEX_CONSTRAINT_REGEXP: 67,
            SQLITE_INDEX_SCAN_HEX: 2,
            SQLITE_INDEX_SCAN_UNIQUE: 1,
            SQLITE_INNOCUOUS: 2097152,
            SQLITE_INSERT: 18,
            SQLITE_INTEGER: 1,
            SQLITE_INTERNAL: 2,
            SQLITE_INTERRUPT: 9,
            SQLITE_IOCAP_ATOMIC: 1,
            SQLITE_IOCAP_ATOMIC16K: 64,
            SQLITE_IOCAP_ATOMIC1K: 4,
            SQLITE_IOCAP_ATOMIC2K: 8,
            SQLITE_IOCAP_ATOMIC32K: 128,
            SQLITE_IOCAP_ATOMIC4K: 16,
            SQLITE_IOCAP_ATOMIC512: 2,
            SQLITE_IOCAP_ATOMIC64K: 256,
            SQLITE_IOCAP_ATOMIC8K: 32,
            SQLITE_IOCAP_BATCH_ATOMIC: 16384,
            SQLITE_IOCAP_IMMUTABLE: 8192,
            SQLITE_IOCAP_POWERSAFE_OVERWRITE: 4096,
            SQLITE_IOCAP_SAFE_APPEND: 512,
            SQLITE_IOCAP_SEQUENTIAL: 1024,
            SQLITE_IOCAP_SUBPAGE_READ: 32768,
            SQLITE_IOCAP_UNDELETABLE_WHEN_OPEN: 2048,
            SQLITE_IOERR: 10,
            SQLITE_IOERR_ACCESS: 3338,
            SQLITE_IOERR_AUTH: 7178,
            SQLITE_IOERR_BADKEY: 8970,
            SQLITE_IOERR_BEGIN_ATOMIC: 7434,
            SQLITE_IOERR_BLOCKED: 2826,
            SQLITE_IOERR_CHECKRESERVEDLOCK: 3594,
            SQLITE_IOERR_CLOSE: 4106,
            SQLITE_IOERR_CODEC: 9226,
            SQLITE_IOERR_COMMIT_ATOMIC: 7690,
            SQLITE_IOERR_CONVPATH: 6666,
            SQLITE_IOERR_CORRUPTFS: 8458,
            SQLITE_IOERR_DATA: 8202,
            SQLITE_IOERR_DELETE: 2570,
            SQLITE_IOERR_DELETE_NOENT: 5898,
            SQLITE_IOERR_DIR_CLOSE: 4362,
            SQLITE_IOERR_DIR_FSYNC: 1290,
            SQLITE_IOERR_FSTAT: 1802,
            SQLITE_IOERR_FSYNC: 1034,
            SQLITE_IOERR_GETTEMPPATH: 6410,
            SQLITE_IOERR_IN_PAGE: 8714,
            SQLITE_IOERR_LOCK: 3850,
            SQLITE_IOERR_MMAP: 6154,
            SQLITE_IOERR_NOMEM: 3082,
            SQLITE_IOERR_RDLOCK: 2314,
            SQLITE_IOERR_READ: 266,
            SQLITE_IOERR_ROLLBACK_ATOMIC: 7946,
            SQLITE_IOERR_SEEK: 5642,
            SQLITE_IOERR_SHMLOCK: 5130,
            SQLITE_IOERR_SHMMAP: 5386,
            SQLITE_IOERR_SHMOPEN: 4618,
            SQLITE_IOERR_SHMSIZE: 4874,
            SQLITE_IOERR_SHORT_READ: 522,
            SQLITE_IOERR_TRUNCATE: 1546,
            SQLITE_IOERR_UNLOCK: 2058,
            SQLITE_IOERR_VNODE: 6922,
            SQLITE_IOERR_WRITE: 778,
            SQLITE_LAST_ERRNO: 4,
            SQLITE_LIMIT_ATTACHED: 7,
            SQLITE_LIMIT_COLUMN: 2,
            SQLITE_LIMIT_COMPOUND_SELECT: 4,
            SQLITE_LIMIT_EXPR_DEPTH: 3,
            SQLITE_LIMIT_FUNCTION_ARG: 6,
            SQLITE_LIMIT_LENGTH: 0,
            SQLITE_LIMIT_LIKE_PATTERN_LENGTH: 8,
            SQLITE_LIMIT_PARSER_DEPTH: 12,
            SQLITE_LIMIT_SCHEMA: 13,
            SQLITE_LIMIT_SQL_LENGTH: 1,
            SQLITE_LIMIT_TRIGGER_DEPTH: 10,
            SQLITE_LIMIT_TRIGGER_STEPS: 14,
            SQLITE_LIMIT_VARIABLE_NUMBER: 9,
            SQLITE_LIMIT_VDBE_OP: 5,
            SQLITE_LIMIT_WORKER_THREADS: 11,
            SQLITE_LOCKED: 6,
            SQLITE_LOCKED_SHAREDCACHE: 262,
            SQLITE_LOCKED_VTAB: 518,
            SQLITE_LOCK_EXCLUSIVE: 4,
            SQLITE_LOCK_NONE: 0,
            SQLITE_LOCK_PENDING: 3,
            SQLITE_LOCK_RESERVED: 2,
            SQLITE_LOCK_SHARED: 1,
            SQLITE_MISMATCH: 20,
            SQLITE_MISUSE: 21,
            SQLITE_MUTEX_FAST: 0,
            SQLITE_MUTEX_RECURSIVE: 1,
            SQLITE_MUTEX_STATIC_APP1: 8,
            SQLITE_MUTEX_STATIC_APP2: 9,
            SQLITE_MUTEX_STATIC_APP3: 10,
            SQLITE_MUTEX_STATIC_LRU: 6,
            SQLITE_MUTEX_STATIC_LRU2: 7,
            SQLITE_MUTEX_STATIC_MAIN: 2,
            SQLITE_MUTEX_STATIC_MASTER: 2,
            SQLITE_MUTEX_STATIC_MEM: 3,
            SQLITE_MUTEX_STATIC_MEM2: 4,
            SQLITE_MUTEX_STATIC_OPEN: 4,
            SQLITE_MUTEX_STATIC_PMEM: 7,
            SQLITE_MUTEX_STATIC_PRNG: 5,
            SQLITE_MUTEX_STATIC_VFS1: 11,
            SQLITE_MUTEX_STATIC_VFS2: 12,
            SQLITE_MUTEX_STATIC_VFS3: 13,
            SQLITE_NOLFS: 22,
            SQLITE_NOMEM: 7,
            SQLITE_NOTADB: 26,
            SQLITE_NOTFOUND: 12,
            SQLITE_NOTICE: 27,
            SQLITE_NOTICE_RBU: 795,
            SQLITE_NOTICE_RECOVER_ROLLBACK: 539,
            SQLITE_NOTICE_RECOVER_WAL: 283,
            SQLITE_NULL: 5,
            SQLITE_OK: 0,
            SQLITE_OK_LOAD_PERMANENTLY: 256,
            SQLITE_OK_SYMLINK: 512,
            SQLITE_OPEN_AUTOPROXY: 32,
            SQLITE_OPEN_CREATE: 4,
            SQLITE_OPEN_DELETEONCLOSE: 8,
            SQLITE_OPEN_EXCLUSIVE: 16,
            SQLITE_OPEN_EXRESCODE: 33554432,
            SQLITE_OPEN_FULLMUTEX: 65536,
            SQLITE_OPEN_MAIN_DB: 256,
            SQLITE_OPEN_MAIN_JOURNAL: 2048,
            SQLITE_OPEN_MASTER_JOURNAL: 16384,
            SQLITE_OPEN_MEMORY: 128,
            SQLITE_OPEN_NOFOLLOW: 16777216,
            SQLITE_OPEN_NOMUTEX: 32768,
            SQLITE_OPEN_PRIVATECACHE: 262144,
            SQLITE_OPEN_READONLY: 1,
            SQLITE_OPEN_READWRITE: 2,
            SQLITE_OPEN_SHAREDCACHE: 131072,
            SQLITE_OPEN_SUBJOURNAL: 8192,
            SQLITE_OPEN_SUPER_JOURNAL: 16384,
            SQLITE_OPEN_TEMP_DB: 512,
            SQLITE_OPEN_TEMP_JOURNAL: 4096,
            SQLITE_OPEN_TRANSIENT_DB: 1024,
            SQLITE_OPEN_URI: 64,
            SQLITE_OPEN_WAL: 524288,
            SQLITE_PERM: 3,
            SQLITE_PRAGMA: 19,
            SQLITE_PREPARE_DONT_LOG: 16,
            SQLITE_PREPARE_FROM_DDL: 32,
            SQLITE_PREPARE_NORMALIZE: 2,
            SQLITE_PREPARE_NO_VTAB: 4,
            SQLITE_PREPARE_PERSISTENT: 1,
            SQLITE_PROTOCOL: 15,
            SQLITE_RANGE: 25,
            SQLITE_READ: 20,
            SQLITE_READONLY: 8,
            SQLITE_READONLY_CANTINIT: 1288,
            SQLITE_READONLY_CANTLOCK: 520,
            SQLITE_READONLY_DBMOVED: 1032,
            SQLITE_READONLY_DIRECTORY: 1544,
            SQLITE_READONLY_RECOVERY: 264,
            SQLITE_READONLY_ROLLBACK: 776,
            SQLITE_RECURSIVE: 33,
            SQLITE_REINDEX: 27,
            SQLITE_REPLACE: 5,
            SQLITE_RESULT_SUBTYPE: 16777216,
            SQLITE_ROLLBACK: 1,
            SQLITE_ROW: 100,
            SQLITE_SAVEPOINT: 32,
            SQLITE_SCANSTAT_COMPLEX: 1,
            SQLITE_SCANSTAT_EST: 2,
            SQLITE_SCANSTAT_EXPLAIN: 4,
            SQLITE_SCANSTAT_NAME: 3,
            SQLITE_SCANSTAT_NCYCLE: 7,
            SQLITE_SCANSTAT_NLOOP: 0,
            SQLITE_SCANSTAT_NVISIT: 1,
            SQLITE_SCANSTAT_PARENTID: 6,
            SQLITE_SCANSTAT_SELECTID: 5,
            SQLITE_SCHEMA: 17,
            SQLITE_SELECT: 21,
            SQLITE_SELFORDER1: 33554432,
            SQLITE_SERIALIZE_NOCOPY: 1,
            SQLITE_SETLK_BLOCK_ON_CONNECT: 1,
            SQLITE_SET_LOCKPROXYFILE: 3,
            SQLITE_SHM_EXCLUSIVE: 8,
            SQLITE_SHM_LOCK: 2,
            SQLITE_SHM_NLOCK: 8,
            SQLITE_SHM_SHARED: 4,
            SQLITE_SHM_UNLOCK: 1,
            SQLITE_STATUS_MALLOC_COUNT: 9,
            SQLITE_STATUS_MALLOC_SIZE: 5,
            SQLITE_STATUS_MEMORY_USED: 0,
            SQLITE_STATUS_PAGECACHE_OVERFLOW: 2,
            SQLITE_STATUS_PAGECACHE_SIZE: 7,
            SQLITE_STATUS_PAGECACHE_USED: 1,
            SQLITE_STATUS_PARSER_STACK: 6,
            SQLITE_STATUS_SCRATCH_OVERFLOW: 4,
            SQLITE_STATUS_SCRATCH_SIZE: 8,
            SQLITE_STATUS_SCRATCH_USED: 3,
            SQLITE_STMTSTATUS_AUTOINDEX: 3,
            SQLITE_STMTSTATUS_FILTER_HIT: 8,
            SQLITE_STMTSTATUS_FILTER_MISS: 7,
            SQLITE_STMTSTATUS_FULLSCAN_STEP: 1,
            SQLITE_STMTSTATUS_MEMUSED: 99,
            SQLITE_STMTSTATUS_REPREPARE: 5,
            SQLITE_STMTSTATUS_RUN: 6,
            SQLITE_STMTSTATUS_SORT: 2,
            SQLITE_STMTSTATUS_VM_STEP: 4,
            SQLITE_SUBTYPE: 1048576,
            SQLITE_SYNC_DATAONLY: 16,
            SQLITE_SYNC_FULL: 3,
            SQLITE_SYNC_NORMAL: 2,
            SQLITE_TESTCTRL_ALWAYS: 13,
            SQLITE_TESTCTRL_ASSERT: 12,
            SQLITE_TESTCTRL_ATOF: 34,
            SQLITE_TESTCTRL_BENIGN_MALLOC_HOOKS: 10,
            SQLITE_TESTCTRL_BITVEC_TEST: 8,
            SQLITE_TESTCTRL_BYTEORDER: 22,
            SQLITE_TESTCTRL_EXPLAIN_STMT: 19,
            SQLITE_TESTCTRL_EXTRA_SCHEMA_CHECKS: 29,
            SQLITE_TESTCTRL_FAULT_INSTALL: 9,
            SQLITE_TESTCTRL_FIRST: 5,
            SQLITE_TESTCTRL_FK_NO_ACTION: 7,
            SQLITE_TESTCTRL_GETOPT: 16,
            SQLITE_TESTCTRL_IMPOSTER: 25,
            SQLITE_TESTCTRL_INTERNAL_FUNCTIONS: 17,
            SQLITE_TESTCTRL_ISINIT: 23,
            SQLITE_TESTCTRL_ISKEYWORD: 16,
            SQLITE_TESTCTRL_JSON_SELFCHECK: 14,
            SQLITE_TESTCTRL_LAST: 34,
            SQLITE_TESTCTRL_LOCALTIME_FAULT: 18,
            SQLITE_TESTCTRL_LOGEST: 33,
            SQLITE_TESTCTRL_NEVER_CORRUPT: 20,
            SQLITE_TESTCTRL_ONCE_RESET_THRESHOLD: 19,
            SQLITE_TESTCTRL_OPTIMIZATIONS: 15,
            SQLITE_TESTCTRL_PARSER_COVERAGE: 26,
            SQLITE_TESTCTRL_PENDING_BYTE: 11,
            SQLITE_TESTCTRL_PRNG_RESET: 7,
            SQLITE_TESTCTRL_PRNG_RESTORE: 6,
            SQLITE_TESTCTRL_PRNG_SAVE: 5,
            SQLITE_TESTCTRL_PRNG_SEED: 28,
            SQLITE_TESTCTRL_RESERVE: 14,
            SQLITE_TESTCTRL_RESULT_INTREAL: 27,
            SQLITE_TESTCTRL_SCRATCHMALLOC: 17,
            SQLITE_TESTCTRL_SEEK_COUNT: 30,
            SQLITE_TESTCTRL_SORTER_MMAP: 24,
            SQLITE_TESTCTRL_TRACEFLAGS: 31,
            SQLITE_TESTCTRL_TUNE: 32,
            SQLITE_TESTCTRL_USELONGDOUBLE: 34,
            SQLITE_TESTCTRL_VDBE_COVERAGE: 21,
            SQLITE_TEXT: 3,
            SQLITE_TOOBIG: 18,
            SQLITE_TRACE_CLOSE: 8,
            SQLITE_TRACE_PROFILE: 2,
            SQLITE_TRACE_ROW: 4,
            SQLITE_TRACE_STMT: 1,
            SQLITE_TRANSACTION: 22,
            SQLITE_TXN_NONE: 0,
            SQLITE_TXN_READ: 1,
            SQLITE_TXN_WRITE: 2,
            SQLITE_UPDATE: 23,
            SQLITE_UTF16: 4,
            SQLITE_UTF16BE: 3,
            SQLITE_UTF16LE: 2,
            SQLITE_UTF16_ALIGNED: 8,
            SQLITE_UTF8: 1,
            SQLITE_UTF8_ZT: 16,
            SQLITE_VERSION_NUMBER: 3054001,
            SQLITE_VTAB_CONSTRAINT_SUPPORT: 1,
            SQLITE_VTAB_DIRECTONLY: 3,
            SQLITE_VTAB_INNOCUOUS: 2,
            SQLITE_VTAB_USES_ALL_SCHEMAS: 4,
            SQLITE_WARNING: 28,
            SQLITE_WARNING_AUTOINDEX: 284,
            SQLITE_WIN32_DATA_DIRECTORY_TYPE: 1,
            SQLITE_WIN32_TEMP_DIRECTORY_TYPE: 2,
            SQLITE_XFER: 1
          }, ea = "SQLITE_ABORT SQLITE_ABORT_ROLLBACK SQLITE_AUTH SQLITE_AUTH_USER SQLITE_BUSY SQLITE_BUSY_RECOVERY SQLITE_BUSY_SNAPSHOT SQLITE_BUSY_TIMEOUT SQLITE_CANTOPEN SQLITE_CANTOPEN_CONVPATH SQLITE_CANTOPEN_DIRTYWAL SQLITE_CANTOPEN_FULLPATH SQLITE_CANTOPEN_ISDIR SQLITE_CANTOPEN_NOTEMPDIR SQLITE_CANTOPEN_SYMLINK SQLITE_CONSTRAINT SQLITE_CONSTRAINT_CHECK SQLITE_CONSTRAINT_COMMITHOOK SQLITE_CONSTRAINT_DATATYPE SQLITE_CONSTRAINT_FOREIGNKEY SQLITE_CONSTRAINT_FUNCTION SQLITE_CONSTRAINT_NOTNULL SQLITE_CONSTRAINT_PINNED SQLITE_CONSTRAINT_PRIMARYKEY SQLITE_CONSTRAINT_ROWID SQLITE_CONSTRAINT_TRIGGER SQLITE_CONSTRAINT_UNIQUE SQLITE_CONSTRAINT_VTAB SQLITE_CORRUPT SQLITE_CORRUPT_INDEX SQLITE_CORRUPT_SEQUENCE SQLITE_CORRUPT_VTAB SQLITE_DONE SQLITE_EMPTY SQLITE_ERROR SQLITE_ERROR_KEY SQLITE_ERROR_MISSING_COLLSEQ SQLITE_ERROR_RESERVESIZE SQLITE_ERROR_RETRY SQLITE_ERROR_SNAPSHOT SQLITE_ERROR_UNABLE SQLITE_FORMAT SQLITE_FULL SQLITE_INTERNAL SQLITE_INTERRUPT SQLITE_IOERR SQLITE_IOERR_ACCESS SQLITE_IOERR_AUTH SQLITE_IOERR_BADKEY SQLITE_IOERR_BEGIN_ATOMIC SQLITE_IOERR_BLOCKED SQLITE_IOERR_CHECKRESERVEDLOCK SQLITE_IOERR_CLOSE SQLITE_IOERR_CODEC SQLITE_IOERR_COMMIT_ATOMIC SQLITE_IOERR_CONVPATH SQLITE_IOERR_CORRUPTFS SQLITE_IOERR_DATA SQLITE_IOERR_DELETE SQLITE_IOERR_DELETE_NOENT SQLITE_IOERR_DIR_CLOSE SQLITE_IOERR_DIR_FSYNC SQLITE_IOERR_FSTAT SQLITE_IOERR_FSYNC SQLITE_IOERR_GETTEMPPATH SQLITE_IOERR_IN_PAGE SQLITE_IOERR_LOCK SQLITE_IOERR_MMAP SQLITE_IOERR_NOMEM SQLITE_IOERR_RDLOCK SQLITE_IOERR_READ SQLITE_IOERR_ROLLBACK_ATOMIC SQLITE_IOERR_SEEK SQLITE_IOERR_SHMLOCK SQLITE_IOERR_SHMMAP SQLITE_IOERR_SHMOPEN SQLITE_IOERR_SHMSIZE SQLITE_IOERR_SHORT_READ SQLITE_IOERR_TRUNCATE SQLITE_IOERR_UNLOCK SQLITE_IOERR_VNODE SQLITE_IOERR_WRITE SQLITE_LOCKED SQLITE_LOCKED_SHAREDCACHE SQLITE_LOCKED_VTAB SQLITE_MISMATCH SQLITE_MISUSE SQLITE_NOLFS SQLITE_NOMEM SQLITE_NOTADB SQLITE_NOTFOUND SQLITE_NOTICE SQLITE_NOTICE_RBU SQLITE_NOTICE_RECOVER_ROLLBACK SQLITE_NOTICE_RECOVER_WAL SQLITE_PERM SQLITE_PROTOCOL SQLITE_RANGE SQLITE_READONLY SQLITE_READONLY_CANTINIT SQLITE_READONLY_CANTLOCK SQLITE_READONLY_DBMOVED SQLITE_READONLY_DIRECTORY SQLITE_READONLY_RECOVERY SQLITE_READONLY_ROLLBACK SQLITE_ROW SQLITE_SCHEMA SQLITE_TOOBIG SQLITE_WARNING SQLITE_WARNING_AUTOINDEX".split(" ");
          k.onRuntimeInitialized = function() {
            function a(e, h) {
              nb(e, h instanceof Error ? h.message : String(h), -1);
            }
            function b(e, h) {
              switch (typeof h) {
                case "boolean":
                  lc(e, h ? 1 : 0);
                  break;
                case "number":
                  mc(e, h);
                  break;
                case "string":
                  nc(e, h, l(h), -1);
                  break;
                case "object":
                  if (h === null) ob(e);
                  else if (h.length != null) {
                    var p = fa(h.length);
                    v.set(h, p);
                    oc(e, p, h.length, -1);
                    ha(p);
                  } else nb(e, "Wrong API use : tried to return a value of an unknown type (" + h + ").", -1);
                  break;
                default:
                  ob(e);
              }
            }
            function d(e, h) {
              for (var p = [], r = 0; r < e; r += 1) {
                var u = y(
                  h + 4 * r,
                  "i32"
                ), w = pc(u);
                if (w === 1 || w === 2) u = qc(u);
                else if (w === 3) w = pb(u), u = rc(u), u = A(u, w, true);
                else if (w === 4) {
                  w = u;
                  u = pb(w);
                  w = sc(w);
                  for (var x = new Uint8Array(u), G = 0; G < u; G += 1) x[G] = v[w + G];
                  u = x;
                } else u = null;
                p.push(u);
              }
              return p;
            }
            function c(e, h) {
              this.Xa = e;
              this.db = h;
              this.Va = 1;
              this.Hb = [];
            }
            function f(e, h) {
              this.db = h;
              this.xb = ja(e);
              if (this.xb === null) throw Error("Unable to allocate memory for the SQL string");
              this.Cb = this.xb;
              this.ib = this.Nb = null;
            }
            function g(e) {
              this.filename = "dbfile_" + (4294967295 * Math.random() >>> 0);
              e != null && ka(
                this.filename,
                e
              );
              this.handleError(U(this.filename, q));
              this.db = y(q, "i32");
              z && tc(this.db);
              this.Eb = {};
              this.eb = /* @__PURE__ */ new Map();
            }
            function m(e, h) {
              return e.replace(/[A-Z]/g, function(p) {
                return p.toLowerCase();
              }) + ":" + h;
            }
            function t(e) {
              e.forEach(la);
            }
            var z = k.useOldExtensionFunctions !== false, q = oa(4), n = k.cwrap, F = {};
            ea.forEach(function(e) {
              F[da[e]] = e;
            });
            var U = n("sqlite3_open", "number", ["string", "number"]), ma = n("sqlite3_close_v2", "number", ["number"]), za = n("sqlite3_backup_init", "number", ["number", "string", "number", "string"]), na = n(
              "sqlite3_backup_step",
              "number",
              ["number", "number"]
            ), ca = n("sqlite3_backup_finish", "number", ["number"]), Aa = n("sqlite3_exec", "number", ["number", "number", "number", "number", "number"]), N = n("sqlite3_changes", "number", ["number"]), uc = n("sqlite3_sql", "string", ["number"]), vc = n("sqlite3_normalized_sql", "string", ["number"]), Pa = n("sqlite3_prepare_v2", "number", ["number", "number", "number", "number", "number"]), wc = n("sqlite3_bind_text", "number", ["number", "number", "number", "number", "number"]), rb = n("sqlite3_bind_blob", "number", [
              "number",
              "number",
              "number",
              "number",
              "number"
            ]), xc = n("sqlite3_bind_double", "number", ["number", "number", "number"]), yc = n("sqlite3_bind_int", "number", ["number", "number", "number"]), sb = n("sqlite3_bind_int64", "number", ["number", "number", "number"]), zc = typeof n("sqlite3_memory_used", "number", [])() === "bigint", Ac = n("sqlite3_bind_parameter_index", "number", ["number", "string"]), Bc = n("sqlite3_step", "number", ["number"]), ia = n("sqlite3_errmsg", "string", ["number"]), Cc = n("sqlite3_extended_errcode", "number", ["number"]), Dc = n(
              "sqlite3_column_count",
              "number",
              ["number"]
            ), Ec = n("sqlite3_data_count", "number", ["number"]), Fc = n("sqlite3_column_double", "number", ["number", "number"]), Gc = n("sqlite3_column_text", "number", ["number", "number"]), Hc = n("sqlite3_column_blob", "number", ["number", "number"]), tb = n("sqlite3_column_bytes", "number", ["number", "number"]), Ic = n("sqlite3_column_type", "number", ["number", "number"]), Jc = n("sqlite3_column_name", "string", ["number", "number"]), Kc = n("sqlite3_reset", "number", ["number"]), Lc = n("sqlite3_clear_bindings", "number", ["number"]), Mc = n("sqlite3_finalize", "number", ["number"]), ub = n("sqlite3_create_function_v2", "number", "number string number number number number number number number".split(" ")), pc = n("sqlite3_value_type", "number", ["number"]), pb = n("sqlite3_value_bytes", "number", ["number"]), rc = n("sqlite3_value_text", "number", ["number"]), sc = n("sqlite3_value_blob", "number", ["number"]), qc = n("sqlite3_value_double", "number", ["number"]), mc = n("sqlite3_result_double", "", ["number", "number"]), ob = n("sqlite3_result_null", "", ["number"]), nc = n("sqlite3_result_text", "", ["number", "string", "number", "number"]), oc = n("sqlite3_result_blob", "", ["number", "number", "number", "number"]), lc = n("sqlite3_result_int", "", ["number", "number"]), nb = n("sqlite3_result_error", "", ["number", "string", "number"]), vb = n("sqlite3_aggregate_context", "number", ["number", "number"]), tc = n("RegisterExtensionFunctions", "number", ["number"]), wb = n("sqlite3_update_hook", "number", ["number", "number", "number"]);
            c.prototype.bind = function(e) {
              if (!this.Xa) throw "Statement closed";
              this.reset();
              return Array.isArray(e) ? this.ec(e) : e != null && typeof e === "object" ? this.fc(e) : true;
            };
            c.prototype.step = function() {
              if (!this.Xa) throw "Statement closed";
              this.Va = 1;
              var e = Bc(this.Xa);
              switch (e) {
                case 100:
                  return true;
                case 101:
                  return false;
                default:
                  throw this.db.handleError(e);
              }
            };
            c.prototype.Wb = function(e) {
              e == null && (e = this.Va, this.Va += 1);
              return Fc(this.Xa, e);
            };
            c.prototype.tc = function(e) {
              e == null && (e = this.Va, this.Va += 1);
              if (typeof BigInt !== "function") throw Error("BigInt is not supported");
              return BigInt(this.Xb(e));
            };
            c.prototype.Xb = function(e) {
              e == null && (e = this.Va, this.Va += 1);
              var h = Gc(this.Xa, e);
              e = tb(this.Xa, e);
              return A(h, e, true);
            };
            c.prototype.getBlob = function(e) {
              e == null && (e = this.Va, this.Va += 1);
              var h = tb(this.Xa, e);
              e = Hc(this.Xa, e);
              for (var p = new Uint8Array(h), r = 0; r < h; r += 1) p[r] = v[e + r];
              return p;
            };
            c.prototype.get = function(e, h) {
              h = h || {};
              e != null && this.bind(e) && this.step();
              e = [];
              for (var p = Ec(this.Xa), r = 0; r < p; r += 1) switch (Ic(this.Xa, r)) {
                case 1:
                  var u = h.useBigInt ? this.tc(r) : this.Wb(r);
                  e.push(u);
                  break;
                case 2:
                  e.push(this.Wb(r));
                  break;
                case 3:
                  e.push(this.Xb(r));
                  break;
                case 4:
                  e.push(this.getBlob(r));
                  break;
                default:
                  e.push(null);
              }
              return e;
            };
            c.prototype.Lb = function() {
              for (var e = [], h = Dc(this.Xa), p = 0; p < h; p += 1) e.push(Jc(this.Xa, p));
              return e;
            };
            c.prototype.Vb = function(e, h) {
              var p = this.get(e, h);
              e = this.Lb();
              return Object.fromEntries(e.map(function(r, u) {
                return [r, p[u]];
              }));
            };
            c.prototype.xc = function() {
              return uc(this.Xa);
            };
            c.prototype.uc = function() {
              return vc(this.Xa);
            };
            c.prototype.run = function(e) {
              e != null && this.bind(e);
              this.step();
              return this.reset();
            };
            c.prototype.jc = function(e, h) {
              h == null && (h = this.Va, this.Va += 1);
              var p = ja(e);
              this.Hb.push(p);
              this.db.handleError(wc(this.Xa, h, p, l(e), 0));
            };
            c.prototype.dc = function(e, h) {
              h == null && (h = this.Va, this.Va += 1);
              var p = fa(e.length);
              v.set(e, p);
              this.Hb.push(p);
              this.db.handleError(rb(this.Xa, h, p, e.length, 0));
            };
            c.prototype.Rb = function(e, h) {
              h == null && (h = this.Va, this.Va += 1);
              this.db.handleError((e === (e | 0) ? yc : xc)(this.Xa, h, e));
            };
            c.prototype.cc = function(e, h) {
              h == null && (h = this.Va, this.Va += 1);
              if (BigInt.asIntN(64, e) !== e) throw new RangeError("BigInt value is out of range for a 64-bit integer: " + e);
              e = zc ? sb(this.Xa, h, e) : sb(this.Xa, h, Number(BigInt.asIntN(32, e)), Number(e >> BigInt(32)));
              this.db.handleError(e);
            };
            c.prototype.hc = function(e) {
              e == null && (e = this.Va, this.Va += 1);
              rb(this.Xa, e, 0, 0, 0);
            };
            c.prototype.Sb = function(e, h) {
              h == null && (h = this.Va, this.Va += 1);
              switch (typeof e) {
                case "string":
                  this.jc(e, h);
                  return;
                case "number":
                  this.Rb(e, h);
                  return;
                case "bigint":
                  this.cc(e, h);
                  return;
                case "boolean":
                  this.Rb(e + 0, h);
                  return;
                case "object":
                  if (e === null) {
                    this.hc(h);
                    return;
                  }
                  if (e.length != null) {
                    this.dc(e, h);
                    return;
                  }
              }
              throw "Wrong API use : tried to bind a value of an unknown type (" + e + ").";
            };
            c.prototype.fc = function(e) {
              var h = this;
              Object.keys(e).forEach(function(p) {
                var r = Ac(h.Xa, p);
                r !== 0 && h.Sb(e[p], r);
              });
              return true;
            };
            c.prototype.ec = function(e) {
              for (var h = 0; h < e.length; h += 1) this.Sb(e[h], h + 1);
              return true;
            };
            c.prototype.reset = function() {
              this.Kb();
              return Lc(this.Xa) === 0 && Kc(this.Xa) === 0;
            };
            c.prototype.Kb = function() {
              for (var e; (e = this.Hb.pop()) !== void 0; ) ha(e);
            };
            c.prototype.mb = function() {
              this.Kb();
              var e = Mc(this.Xa) === 0;
              delete this.db.Eb[this.Xa];
              this.Xa = 0;
              return e;
            };
            f.prototype.next = function() {
              if (this.xb === null) return { done: true };
              this.ib !== null && (this.ib.mb(), this.ib = null);
              if (!this.db.db) throw this.yb(), Error("Database closed");
              var e = pa(), h = oa(4);
              qa(q);
              qa(h);
              try {
                this.db.handleError(Pa(this.db.db, this.Cb, -1, q, h));
                this.Cb = y(h, "i32");
                var p = y(q, "i32");
                if (p === 0) return this.yb(), { done: true };
                this.ib = new c(p, this.db);
                this.db.Eb[p] = this.ib;
                return { value: this.ib, done: false };
              } catch (r) {
                throw this.Nb = A(this.Cb), this.yb(), r;
              } finally {
                ra(e);
              }
            };
            f.prototype.yb = function() {
              ha(this.xb);
              this.xb = null;
            };
            f.prototype["return"] = function() {
              this.ib !== null && (this.ib.mb(), this.ib = null);
              this.yb();
              return { done: true };
            };
            f.prototype.vc = function() {
              return this.Nb !== null ? this.Nb : A(this.Cb);
            };
            typeof Symbol === "function" && typeof Symbol.iterator === "symbol" && (f.prototype[Symbol.iterator] = function() {
              return this;
            });
            g.prototype.run = function(e, h) {
              if (!this.db) throw "Database closed";
              if (h) {
                e = this.Ob(e, h);
                try {
                  e.step();
                } finally {
                  e.mb();
                }
              } else {
                e = ja(e);
                try {
                  this.handleError(Aa(this.db, e, 0, 0, q));
                } finally {
                  ha(e);
                }
              }
              return this;
            };
            g.prototype.exec = function(e, h, p) {
              if (!this.db) throw "Database closed";
              var r = pa(), u = null, w = null, x = null;
              try {
                x = w = ja(e);
                var G = oa(4);
                for (e = []; y(x, "i8") !== 0; ) {
                  qa(q);
                  qa(G);
                  this.handleError(Pa(this.db, x, -1, q, G));
                  var S = y(q, "i32");
                  x = y(G, "i32");
                  if (S !== 0) {
                    var D = null;
                    u = new c(S, this);
                    for (h != null && u.bind(h); u.step(); ) D === null && (D = { columns: u.Lb(), values: [] }, e.push(D)), D.values.push(u.get(null, p));
                    u.mb();
                  }
                }
                return e;
              } catch (K) {
                throw u && u.mb(), K;
              } finally {
                w && ha(w), ra(r);
              }
            };
            g.prototype.qc = function(e, h, p, r, u) {
              typeof h === "function" && (r = p, p = h, h = void 0);
              e = this.Ob(e, h);
              try {
                for (; e.step(); ) p(e.Vb(
                  null,
                  u
                ));
              } finally {
                e.mb();
              }
              if (typeof r === "function") return r();
            };
            g.prototype.Ob = function(e, h) {
              e = ja(e);
              try {
                qa(q), this.handleError(Pa(this.db, e, -1, q, 0));
              } finally {
                ha(e);
              }
              e = y(q, "i32");
              if (e === 0) throw "Nothing to prepare";
              var p = new c(e, this);
              h != null && p.bind(h);
              return this.Eb[e] = p;
            };
            g.prototype.Ac = function(e) {
              return new f(e, this);
            };
            g.prototype.sc = function() {
              if (!this.db) throw Error("Database closed");
              var e = this.filename + "_export";
              ka(e, []);
              var h = 0, p = 0;
              try {
                var r = B(e).node, u = null, w = r.Ta.write;
                r.Ta = Object.create(r.Ta);
                r.Ta.write = function(S, D, K, V, T) {
                  if (u === null) return w(S, D, K, V, T);
                  r.Ya.set(D.subarray(K, K + V), T);
                  r.Za = Math.max(r.Za, T + V);
                  return V;
                };
                var x = U(e, q);
                h = y(q, "i32");
                if (x !== 0) throw Error(ia(h));
                p = za(h, "main", this.db, "main");
                if (p === 0) throw Error(ia(h));
                x = na(p, 0);
                if (x === 0) {
                  var G = this.exec("PRAGMA main.page_count; PRAGMA main.page_size");
                  u = new Uint8Array(G[0].values[0][0] * G[1].values[0][0]);
                  r.Ya = u;
                  x = na(p, -1);
                }
                if (x === 5 || x === 6) throw Error("Unable to export: SQLite is busy or locked. Finish active write transactions before exporting.");
                if (x !== 101) throw Error(ia(h));
                x = ca(p);
                p = 0;
                if (x !== 0) throw Error(ia(h));
                x = ma(h);
                if (x !== 0) throw Error(ia(h));
                h = 0;
                u = new Uint8Array(r.Ya.buffer, r.Ya.byteOffset, r.Za);
                u.length > 0 && (u[18] = 1, u[19] = 1);
                return u;
              } finally {
                p !== 0 && ca(p), h !== 0 && ma(h), sa("/" + e);
              }
            };
            g.prototype.close = function() {
              this.db !== null && (Object.values(this.Eb).forEach(function(e) {
                e.mb();
              }), this.eb.forEach(t), this.eb.clear(), this.ob && (la(this.ob), this.ob = void 0), this.handleError(ma(this.db)), sa("/" + this.filename), this.db = null);
            };
            g.prototype.handleError = function(e) {
              if (e === 0) return null;
              var h = ia(this.db);
              var p = Cc(this.db);
              (p & 255) !== (e & 255) && (p = e);
              e = Error(h);
              e.code = F[p];
              e.errcode = p;
              throw e;
            };
            g.prototype.wc = function() {
              return N(this.db);
            };
            g.prototype.nc = function(e, h) {
              var p = m(e, h.length);
              this.eb.has(p) && (t(this.eb.get(p)), this.eb.delete(p));
              var r = ta(function(u, w, x) {
                w = d(w, x);
                try {
                  var G = h.apply(null, w);
                } catch (S) {
                  a(u, S);
                  return;
                }
                b(u, G);
              }, "viii");
              this.eb.set(p, [r]);
              this.handleError(ub(this.db, e, h.length, 1, 0, r, 0, 0, 0));
              return this;
            };
            g.prototype.mc = function(e, h) {
              function p(D) {
                x.has(D) || x.set(D, r());
                return x.get(D);
              }
              var r = h.init || function() {
                return null;
              }, u = h.finalize || function(D) {
                return D;
              }, w = h.step;
              if (!w) throw "An aggregate function must have a step function in " + e;
              var x = /* @__PURE__ */ new Map();
              h = m(e, w.length - 1);
              this.eb.has(h) && (t(this.eb.get(h)), this.eb.delete(h));
              var G = ta(function(D, K, V) {
                var T = vb(D, 1), Ra = p(T);
                K = d(K, V);
                Ra = [Ra].concat(K);
                try {
                  x.set(T, w.apply(null, Ra));
                } catch (Nc) {
                  x.delete(T), a(D, Nc);
                }
              }, "viii"), S = ta(
                function(D) {
                  var K = vb(D, 1);
                  try {
                    var V = u(p(K));
                  } catch (T) {
                    x.delete(K);
                    a(D, T);
                    return;
                  }
                  b(D, V);
                  x.delete(K);
                },
                "vi"
              );
              this.eb.set(h, [G, S]);
              this.handleError(ub(this.db, e, w.length - 1, 1, 0, 0, G, S, 0));
              return this;
            };
            g.prototype.Hc = function(e) {
              this.ob && (wb(this.db, 0, 0), la(this.ob), this.ob = void 0);
              if (!e) return this;
              this.ob = ta(function(h, p, r, u, w) {
                switch (p) {
                  case 18:
                    h = "insert";
                    break;
                  case 23:
                    h = "update";
                    break;
                  case 9:
                    h = "delete";
                    break;
                  default:
                    throw "unknown operationCode in updateHook callback: " + p;
                }
                r = A(r);
                u = A(u);
                if (w > Number.MAX_SAFE_INTEGER) throw "rowId too big to fit inside a Number";
                e(h, r, u, Number(w));
              }, "viiiij");
              wb(
                this.db,
                this.ob,
                0
              );
              return this;
            };
            c.prototype.bind = c.prototype.bind;
            c.prototype.step = c.prototype.step;
            c.prototype.get = c.prototype.get;
            c.prototype.getColumnNames = c.prototype.Lb;
            c.prototype.getAsObject = c.prototype.Vb;
            c.prototype.getSQL = c.prototype.xc;
            c.prototype.getNormalizedSQL = c.prototype.uc;
            c.prototype.run = c.prototype.run;
            c.prototype.reset = c.prototype.reset;
            c.prototype.freemem = c.prototype.Kb;
            c.prototype.free = c.prototype.mb;
            f.prototype.next = f.prototype.next;
            f.prototype.getRemainingSQL = f.prototype.vc;
            g.prototype.run = g.prototype.run;
            g.prototype.exec = g.prototype.exec;
            g.prototype.each = g.prototype.qc;
            g.prototype.prepare = g.prototype.Ob;
            g.prototype.iterateStatements = g.prototype.Ac;
            g.prototype["export"] = g.prototype.sc;
            g.prototype.close = g.prototype.close;
            g.prototype.handleError = g.prototype.handleError;
            g.prototype.getRowsModified = g.prototype.wc;
            g.prototype.create_function = g.prototype.nc;
            g.prototype.create_aggregate = g.prototype.mc;
            g.prototype.updateHook = g.prototype.Hc;
            k.Database = g;
            k.constants = Object.freeze(da);
          };
          var ua = "./this.program", va = globalThis.document?.currentScript?.src;
          ba && (va = self.location.href);
          var wa = "", xa, ya;
          if (aa || ba) {
            try {
              wa = new URL(".", va).href;
            } catch {
            }
            ba && (ya = (a) => {
              var b = new XMLHttpRequest();
              b.open("GET", a, false);
              b.responseType = "arraybuffer";
              b.send(null);
              return new Uint8Array(b.response);
            });
            xa = async (a) => {
              a = await fetch(a, { credentials: "same-origin" });
              if (a.ok) return a.arrayBuffer();
              throw Error(a.status + " : " + a.url);
            };
          }
          var Ba = console.log.bind(console), C = console.error.bind(console), Ca, Da = false, Ea;
          function Fa() {
            if (!v?.buffer?.resizable) {
              var a = Ga.buffer;
              v = new Int8Array(a);
              Ha = new Int16Array(a);
              E = new Uint8Array(a);
              H = new Int32Array(a);
              I = new Uint32Array(a);
              Ia = new Float32Array(a);
              Ja = new Float64Array(a);
              J = new BigInt64Array(a);
            }
          }
          function Ka() {
            var a = k.preRun;
            a && (typeof a === "function" && (a = [a]), La.push(...a));
            for (a = La; a.length > 0; ) a.shift()(k);
          }
          function Ma() {
            var a = k.postRun;
            a && (typeof a === "function" && (a = [a]), Na.push(...a));
            for (a = Na; a.length > 0; ) a.shift()(k);
          }
          function Oa(a) {
            k.onAbort?.(a);
            a = `Aborted(${a})`;
            C(a);
            Da = true;
            throw new WebAssembly.RuntimeError(a + ". Build with -sASSERTIONS for more info.");
          }
          var Qa;
          async function Sa(a) {
            if (!Ca) try {
              return await xa(a);
            } catch {
            }
            if (a == Qa && Ca) a = new Uint8Array(Ca);
            else if (ya) a = ya(a);
            else throw "both async and sync fetching of the wasm failed";
            return a;
          }
          async function Ta(a, b) {
            try {
              var d = await Sa(a);
              return await WebAssembly.instantiate(d, b);
            } catch (c) {
              C(`failed to asynchronously prepare wasm: ${c}`), Oa(c);
            }
          }
          async function Ua(a) {
            var b = Qa;
            if (!Ca) try {
              var d = fetch(b, { credentials: "same-origin" });
              return await WebAssembly.instantiateStreaming(d, a);
            } catch (c) {
              C(`wasm streaming compile failed: ${c}`), C("falling back to ArrayBuffer instantiation");
            }
            return Ta(b, a);
          }
          class Va {
            name = "ExitStatus";
            constructor(a) {
              this.message = `Program terminated with exit(${a})`;
              this.status = a;
            }
          }
          var v, Na = [], La = [], Wa = true, E, Xa = new TextDecoder(), Ya = (a, b, d, c) => {
            d = b + d;
            if (c) return d;
            for (; a[b] && !(b >= d); ) ++b;
            return b;
          }, A = (a, b, d) => a ? Xa.decode(E.subarray(a, Ya(E, a, b, d))) : "", Za = (a, b) => {
            for (var d = 0, c = a.length - 1; c >= 0; c--) {
              var f = a[c];
              f === "." ? a.splice(c, 1) : f === ".." ? (a.splice(c, 1), d++) : d && (a.splice(c, 1), d--);
            }
            if (b) for (; d; d--) a.unshift("..");
            return a;
          }, $a = (a) => {
            var b = a.charAt(0) === "/", d = a.slice(-1) === "/";
            (a = Za(a.split("/").filter((c) => !!c), !b).join("/")) || b || (a = ".");
            a && d && (a += "/");
            return (b ? "/" : "") + a;
          }, ab = (a) => {
            var b = /^(\/?|)([\s\S]*?)((?:\.{1,2}|[^\/]+?|)(\.[^.\/]*|))(?:[\/]*)$/.exec(a).slice(1);
            a = b[0];
            b = b[1];
            if (!a && !b) return ".";
            b &&= b.slice(0, -1);
            return a + b;
          }, bb = (a) => a && a.match(/([^\/]+|\/)\/*$/)[1], cb = (...a) => {
            for (var b = "", d = false, c = a.length - 1; c >= -1 && !d; c--) {
              d = c >= 0 ? a[c] : "/";
              if (typeof d !== "string") throw new TypeError("Arguments to path.resolve must be strings");
              if (!d) return "";
              b = d + "/" + b;
              d = d.charAt(0) === "/";
            }
            b = Za(b.split("/").filter((f) => !!f), !d).join("/");
            return (d ? "/" : "") + b || ".";
          }, l = (a) => {
            for (var b = 0, d = 0; d < a.length; ++d) {
              var c = a.codePointAt(d);
              c <= 127 ? b++ : c <= 2047 ? b += 2 : c <= 65535 ? b += 3 : (b += 4, d++);
            }
            return b;
          }, L = (a, b, d, c) => {
            if (!(c > 0)) return 0;
            var f = d;
            c = d + c - 1;
            for (var g = 0; g < a.length; ++g) {
              var m = a.codePointAt(g);
              if (m <= 127) {
                if (d >= c) break;
                b[d++] = m;
              } else if (m <= 2047) {
                if (d + 1 >= c) break;
                b[d++] = 192 | m >> 6;
                b[d++] = 128 | m & 63;
              } else if (m <= 65535) {
                if (d + 2 >= c) break;
                b[d++] = 224 | m >> 12;
                b[d++] = 128 | m >> 6 & 63;
                b[d++] = 128 | m & 63;
              } else {
                if (d + 3 >= c) break;
                b[d++] = 240 | m >> 18;
                b[d++] = 128 | m >> 12 & 63;
                b[d++] = 128 | m >> 6 & 63;
                b[d++] = 128 | m & 63;
                g++;
              }
            }
            b[d] = 0;
            return d - f;
          }, db = (a) => {
            var b = Array(l(a) + 1);
            a = L(a, b, 0, b.length);
            b.length = a;
            return b;
          }, eb = (a, b) => {
            var d = 0;
            a && (d |= 365);
            b && (d |= 146);
            return d;
          }, M = { gb: null, kb() {
            return M.createNode(null, "/", 16895, 0);
          }, createNode(a, b, d, c) {
            if ((d & 61440) === 24576 || (d & 61440) === 4096) throw new O(63);
            M.gb || (M.gb = { dir: { node: { cb: M.Ua.cb, hb: M.Ua.hb, ub: M.Ua.ub, zb: M.Ua.zb, ac: M.Ua.ac, Gb: M.Ua.Gb, Db: M.Ua.Db, Qb: M.Ua.Qb, Fb: M.Ua.Fb }, stream: { fb: M.Ta.fb } }, file: { node: { cb: M.Ua.cb, hb: M.Ua.hb }, stream: { fb: M.Ta.fb, read: M.Ta.read, write: M.Ta.write, Ab: M.Ta.Ab, Bb: M.Ta.Bb } }, link: { node: { cb: M.Ua.cb, hb: M.Ua.hb, nb: M.Ua.nb }, stream: {} }, Tb: { node: { cb: M.Ua.cb, hb: M.Ua.hb }, stream: fb } });
            d = gb(a, b, d, c);
            P(d.mode) ? (d.Ua = M.gb.dir.node, d.Ta = M.gb.dir.stream, d.Ya = {}) : (d.mode & 61440) === 32768 ? (d.Ua = M.gb.file.node, d.Ta = M.gb.file.stream, d.Za = 0, d.Ya = M.rc ?? (M.rc = new Uint8Array(0))) : (d.mode & 61440) === 40960 ? (d.Ua = M.gb.link.node, d.Ta = M.gb.link.stream) : (d.mode & 61440) === 8192 && (d.Ua = M.gb.Tb.node, d.Ta = M.gb.Tb.stream);
            d.jb = d.ab = d.$a = Date.now();
            a && (a.Ya[b] = d, a.jb = a.ab = a.$a = d.jb);
            return d;
          }, Ua: { cb(a) {
            var b = {};
            b.oc = (a.mode & 61440) === 8192 ? a.id : 1;
            b.zc = a.id;
            b.mode = a.mode;
            b.Cc = 1;
            b.uid = 0;
            b.yc = 0;
            b.wb = a.wb;
            P(a.mode) ? b.size = 4096 : (a.mode & 61440) === 32768 ? b.size = a.Za : (a.mode & 61440) === 40960 ? b.size = a.link.length : b.size = 0;
            b.jb = new Date(a.jb);
            b.ab = new Date(a.ab);
            b.$a = new Date(a.$a);
            b.kc = 4096;
            b.lc = Math.ceil(b.size / b.kc);
            return b;
          }, hb(a, b) {
            for (var d of ["mode", "atime", "mtime", "ctime"]) b[d] != null && (a[d] = b[d]);
            b.size !== void 0 && (b = b.size, a.Za != b && (d = a.Ya, a.Ya = new Uint8Array(b), a.Ya.set(d.subarray(0, Math.min(b, a.Za))), a.Za = b));
          }, ub() {
            M.Ib || (M.Ib = new O(44), M.Ib.stack = "<generic error, no stack>");
            throw M.Ib;
          }, zb(a, b, d, c) {
            return M.createNode(
              a,
              b,
              d,
              c
            );
          }, ac(a, b, d) {
            try {
              var c = hb(b, d);
            } catch (g) {
            }
            if (c && P(a.mode)) for (var f in c.Ya) throw new O(55);
            delete a.parent.Ya[a.name];
            b.Ya[d] = a;
            a.name = d;
            b.$a = b.ab = a.parent.$a = a.parent.ab = Date.now();
          }, Gb(a, b) {
            delete a.Ya[b];
            a.$a = a.ab = Date.now();
          }, Db(a, b) {
            var d = hb(a, b), c;
            for (c in d.Ya) throw new O(55);
            delete a.Ya[b];
            a.$a = a.ab = Date.now();
          }, Qb(a) {
            return [".", "..", ...Object.keys(a.Ya)];
          }, Fb(a, b, d) {
            a = M.createNode(a, b, 41471, 0);
            a.link = d;
            return a;
          }, nb(a) {
            if ((a.mode & 61440) !== 40960) throw new O(28);
            return a.link;
          } }, Ta: { read(a, b, d, c, f) {
            if (f >= a.node.Za) return 0;
            c = Math.min(a.node.Za - f, c);
            b.set(a.node.Ya.subarray(f, f + c), d);
            return c;
          }, write(a, b, d, c, f, g) {
            b.buffer === v.buffer && (g = false);
            if (!c) return 0;
            a = a.node;
            a.ab = a.$a = Date.now();
            if (g) a.Ya = b.subarray(d, d + c), a.Za = c;
            else if (a.Za || f) {
              g = f + c;
              var m = a.Ya.length;
              m >= g || (g = Math.max(g, m * (m < 1048576 ? 2 : 1.125) >>> 0), m && (g = Math.max(g, 256)), m = a.Ya.subarray(0, a.Za), a.Ya = new Uint8Array(g), a.Ya.set(m));
              a.Ya.set(b.subarray(d, d + c), f);
              a.Za = Math.max(a.Za, f + c);
            } else a.Ya = b.slice(d, d + c), a.Za = c;
            return c;
          }, fb(a, b, d) {
            d === 1 ? b += a.position : d === 2 && (a.node.mode & 61440) === 32768 && (b += a.node.Za);
            if (b < 0) throw new O(28);
            return b;
          }, Ab(a, b, d, c, f) {
            if ((a.node.mode & 61440) !== 32768) throw new O(43);
            a = a.node.Ya;
            if (f & 2 || a.buffer !== v.buffer) {
              f = true;
              c = Math.ceil(b / 65536) * 65536;
              var g = ib(65536, c);
              g && E.fill(0, g, g + c);
              c = g;
              if (!c) throw new O(48);
              if (a) {
                if (d > 0 || d + b < a.length) a = a.subarray ? a.subarray(d, d + b) : a.slice(d, d + b);
                v.set(a, c);
              }
            } else f = false, c = a.byteOffset;
            return { Fc: c, bc: f };
          }, Bb(a, b, d, c) {
            M.Ta.write(a, b, 0, c, d, false);
            return 0;
          } } }, jb = [], kb = (a) => {
            var b = Ya(a, 0);
            return Xa.decode(a.buffer ? a.subarray(0, b) : new Uint8Array(a.slice(0, b)));
          }, lb = [];
          function mb(a, b) {
            lb[a] = { input: [], output: [], sb: b };
            qb(a, xb);
          }
          var xb = { open(a) {
            var b = lb[a.node.wb];
            if (!b) throw new O(43);
            a.bb = b;
            a.seekable = false;
          }, close(a) {
            a.bb.sb.tb(a.bb);
          }, tb(a) {
            a.bb.sb.tb(a.bb);
          }, read(a, b, d, c) {
            if (!a.bb || !a.bb.sb.Yb) throw new O(60);
            for (var f = 0, g = 0; g < c; g++) {
              try {
                var m = a.bb.sb.Yb(a.bb);
              } catch (t) {
                throw new O(29);
              }
              if (m === void 0 && !f) throw new O(6);
              if (m === null || m === void 0) break;
              f++;
              b[d + g] = m;
              if (m === 10) break;
            }
            f && (a.node.jb = Date.now());
            return f;
          }, write(a, b, d, c) {
            if (!a.bb || !a.bb.sb.Pb) throw new O(60);
            try {
              for (var f = 0; f < c; f++) a.bb.sb.Pb(a.bb, b[d + f]);
            } catch (g) {
              throw new O(29);
            }
            c && (a.node.ab = a.node.$a = Date.now());
            return f;
          } }, yb = { Yb() {
            a: {
              if (!jb.length) {
                var a = null;
                globalThis.window?.prompt && (a = window.prompt("Input: "), a !== null && (a += "\n"));
                if (!a) {
                  a = null;
                  break a;
                }
                jb = db(a);
              }
              a = jb.shift();
            }
            return a;
          }, Pb(a, b) {
            b === null || b === 10 ? (Ba(kb(a.output)), a.output = []) : b != 0 && a.output.push(b);
          }, tb(a) {
            a.output?.length > 0 && (Ba(kb(a.output)), a.output = []);
          }, Oc() {
            return { Kc: 25856, Mc: 5, Jc: 191, Lc: 35387, Ic: [3, 28, 127, 21, 4, 0, 1, 0, 17, 19, 26, 0, 18, 15, 23, 22, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0] };
          }, Pc() {
            return 0;
          }, Qc() {
            return [
              24,
              80
            ];
          } }, zb = { Pb(a, b) {
            b === null || b === 10 ? (C(kb(a.output)), a.output = []) : b != 0 && a.output.push(b);
          }, tb(a) {
            a.output?.length > 0 && (C(kb(a.output)), a.output = []);
          } }, Ab = () => (a) => (crypto.getRandomValues(a), 0), Bb = (a) => (Bb = Ab())(a), Cb = null, Db = {}, Eb = [], Fb = 1, Q = [], Gb = false, Hb = true, Ib = {}, O = class {
            name = "ErrnoError";
            constructor(a) {
              this.Wa = a;
            }
          }, Jb = class {
            shared = {};
            node = null;
            get flags() {
              return this.shared.flags;
            }
            set flags(a) {
              this.shared.flags = a;
            }
            get position() {
              return this.shared.position;
            }
            set position(a) {
              this.shared.position = a;
            }
          }, Kb = class {
            Ua = {};
            Ta = {};
            qb = null;
            constructor(a, b, d, c) {
              a ||= this;
              this.parent = a;
              this.kb = a.kb;
              this.id = Fb++;
              this.name = b;
              this.mode = d;
              this.wb = c;
              this.jb = this.ab = this.$a = Date.now();
            }
            get read() {
              return (this.mode & 365) === 365;
            }
            set read(a) {
              a ? this.mode |= 365 : this.mode &= -366;
            }
            get write() {
              return (this.mode & 146) === 146;
            }
            set write(a) {
              a ? this.mode |= 146 : this.mode &= -147;
            }
            Ec() {
            }
          };
          function B(a, b = {}) {
            if (!a) throw new O(44);
            b.Jb ?? (b.Jb = true);
            a.charAt(0) === "/" || (a = "//" + a);
            var d = 0;
            a: for (; d < 40; d++) {
              a = a.split("/").filter((t) => !!t);
              for (var c = Cb, f = "/", g = 0; g < a.length; g++) {
                var m = g === a.length - 1;
                if (m && b.parent) break;
                if (a[g] !== ".") if (a[g] === "..") if (f = ab(f), c === c.parent) {
                  a = f + "/" + a.slice(g + 1).join("/");
                  d--;
                  continue a;
                } else c = c.parent;
                else {
                  f = $a(f + "/" + a[g]);
                  try {
                    c = hb(c, a[g]);
                  } catch (t) {
                    if (t?.Wa === 44 && m && b.Dc) return { path: f };
                    throw t;
                  }
                  !c.qb || m && !b.Jb || (c = c.qb.root);
                  if ((c.mode & 61440) === 40960 && (!m || b.pb)) {
                    if (!c.Ua.nb) throw new O(52);
                    c = c.Ua.nb(c);
                    c.charAt(0) === "/" || (c = ab(f) + "/" + c);
                    a = c + "/" + a.slice(g + 1).join("/");
                    continue a;
                  }
                }
              }
              return { path: f, node: c };
            }
            throw new O(32);
          }
          function Lb(a) {
            for (var b; ; ) {
              if (a === a.parent) return a = a.kb.$b, b ? a[a.length - 1] !== "/" ? `${a}/${b}` : a + b : a;
              b = b ? `${a.name}/${b}` : a.name;
              a = a.parent;
            }
          }
          function Mb(a, b) {
            for (var d = 0, c = 0; c < b.length; c++) d = (d << 5) - d + b.charCodeAt(c) | 0;
            return (a + d >>> 0) % Q.length;
          }
          function Nb(a) {
            var b = Mb(a.parent.id, a.name);
            if (Q[b] === a) Q[b] = a.rb;
            else for (b = Q[b]; b; ) {
              if (b.rb === a) {
                b.rb = a.rb;
                break;
              }
              b = b.rb;
            }
          }
          function hb(a, b) {
            var d = P(a.mode) ? (d = Ob(a, "x")) ? d : a.Ua.ub ? 0 : 2 : 54;
            if (d) throw new O(d);
            for (d = Q[Mb(a.id, b)]; d; d = d.rb) {
              var c = d.name;
              if (d.parent.id === a.id && c === b) return d;
            }
            return a.Ua.ub(a, b);
          }
          function gb(a, b, d, c) {
            a = new Kb(a, b, d, c);
            b = Mb(a.parent.id, a.name);
            a.rb = Q[b];
            return Q[b] = a;
          }
          function P(a) {
            return (a & 61440) === 16384;
          }
          function Ob(a, b) {
            return Hb ? 0 : b.includes("r") && !(a.mode & 292) || b.includes("w") && !(a.mode & 146) || b.includes("x") && !(a.mode & 73) ? 2 : 0;
          }
          function Pb(a, b) {
            if (!P(a.mode)) return 54;
            try {
              return hb(a, b), 20;
            } catch (d) {
            }
            return Ob(a, "wx");
          }
          function Qb(a, b, d) {
            try {
              var c = hb(a, b);
            } catch (f) {
              return f.Wa;
            }
            if (a = Ob(a, "wx")) return a;
            if (d) {
              if (!P(c.mode)) return 54;
              if (c === c.parent || Lb(c) === "/") return 10;
            } else if (P(c.mode)) return 31;
            return 0;
          }
          function Rb(a) {
            if (!a) throw new O(63);
            return a;
          }
          function R(a) {
            a = Eb[a];
            if (!a) throw new O(8);
            return a;
          }
          function Sb(a, b = -1) {
            a = Object.assign(new Jb(), a);
            if (b == -1) a: {
              for (b = 0; b <= 4096; b++) if (!Eb[b]) break a;
              throw new O(33);
            }
            a.lb = b;
            return Eb[b] = a;
          }
          function Tb(a, b = -1) {
            a = Sb(a, b);
            a.Ta?.Nc?.(a);
            return a;
          }
          function Ub(a, b, d) {
            var c = a?.Ta.hb;
            a = c ? a : b;
            c ??= b.Ua.hb;
            Rb(c);
            try {
              c(a, d);
            } catch (f) {
              if (f instanceof RangeError) throw new O(22);
              throw f;
            }
          }
          var fb = { open(a) {
            a.Ta = Db[a.node.wb].Ta;
            a.Ta.open?.(a);
          }, fb() {
            throw new O(70);
          } };
          function qb(a, b) {
            Db[a] = { Ta: b };
          }
          function Vb(a, b) {
            var d = b === "/";
            if (d && Cb) throw new O(10);
            if (!d && b) {
              var c = B(b, { Jb: false });
              b = c.path;
              c = c.node;
              if (c.qb) throw new O(10);
              if (!P(c.mode)) throw new O(54);
            }
            b = { type: a, Rc: {}, $b: b, Bc: [] };
            a = a.kb(b);
            a.kb = b;
            b.root = a;
            d ? Cb = a : c && (c.qb = b, c.kb && c.kb.Bc.push(b));
          }
          function Wb(a, b, d) {
            var c = B(a, { parent: true }).node;
            a = bb(a);
            if (!a) throw new O(28);
            if (a === "." || a === "..") throw new O(20);
            var f = Pb(c, a);
            if (f) throw new O(f);
            if (!c.Ua.zb) throw new O(63);
            return c.Ua.zb(c, a, b, d);
          }
          function Xb(a, b = 438) {
            return Wb(a, b & 4095 | 32768, 0);
          }
          function W(a, b = 511) {
            return Wb(a, b & 1023 | 16384, 0);
          }
          function Yb(a, b, d) {
            typeof d === "undefined" && (d = b, b = 438);
            Wb(a, b | 8192, d);
          }
          function Zb(a, b) {
            if (!cb(a)) throw new O(44);
            var d = B(b, { parent: true }).node;
            if (!d) throw new O(44);
            b = bb(b);
            var c = Pb(d, b);
            if (c) throw new O(c);
            if (!d.Ua.Fb) throw new O(63);
            d.Ua.Fb(d, b, a);
          }
          function $b(a) {
            var b = B(a, { parent: true }).node;
            a = bb(a);
            var d = hb(b, a), c = Qb(b, a, true);
            if (c) throw new O(c);
            if (!b.Ua.Db) throw new O(63);
            if (d.qb) throw new O(10);
            b.Ua.Db(b, a);
            Nb(d);
          }
          function sa(a) {
            var b = B(a, { parent: true }).node;
            if (!b) throw new O(44);
            a = bb(a);
            var d = hb(b, a), c = Qb(b, a, false);
            if (c) throw new O(c);
            if (!b.Ua.Gb) throw new O(63);
            if (d.qb) throw new O(10);
            b.Ua.Gb(b, a);
            Nb(d);
          }
          function ac(a, b = false) {
            a = B(a, { pb: !b }).node;
            return Rb(a.Ua.cb)(a);
          }
          function bc(a, b, d) {
            Ub(a, b, { mode: d & 4095 | b.mode & -4096, $a: Date.now(), Ub: false });
          }
          function cc(a, b) {
            a = typeof a === "string" ? B(a, { pb: true }).node : a;
            bc(null, a, b);
          }
          function dc(a, b, d) {
            if (P(b.mode)) throw new O(31);
            if ((b.mode & 61440) !== 32768) throw new O(28);
            var c = Ob(b, "w");
            if (c) throw new O(c);
            Ub(a, b, { size: d, timestamp: Date.now() });
          }
          function ec(a, b, d, c = false) {
            a = B(a, { pb: !c });
            Ub(null, a.node, { jb: b, ab: d, Ub: c });
          }
          function fc(a, b, d = 438) {
            if (a === "") throw new O(44);
            if (typeof b === "string") {
              var c = { r: 0, "r+": 2, w: 577, "w+": 578, a: 1089, "a+": 1090 }[b];
              if (typeof c === "undefined") throw Error(`Unknown file open mode: ${b}`);
              b = c;
            }
            d = b & 64 ? d & 4095 | 32768 : 0;
            if (typeof a === "object") c = a;
            else {
              var f = a.endsWith("/");
              a = B(a, { pb: !(b & 131072), Dc: true });
              c = a.node;
              a = a.path;
            }
            var g = false;
            if (b & 64) if (c) {
              if (b & 128) throw new O(20);
            } else {
              if (f) throw new O(31);
              c = Wb(a, d | 511, 0);
              g = true;
            }
            if (!c) throw new O(44);
            (c.mode & 61440) === 8192 && (b &= -513);
            if (b & 65536 && !P(c.mode)) throw new O(54);
            if (!g && (c ? (c.mode & 61440) === 40960 ? f = 32 : (f = ["r", "w", "rw"][b & 3], b & 512 && (f += "w"), f = P(c.mode) && (f !== "r" || b & 576) ? 31 : Ob(c, f)) : f = 44, f)) throw new O(f);
            b & 512 && !g && (f = c, f = typeof f === "string" ? B(f, { pb: true }).node : f, dc(null, f, 0));
            b &= -131713;
            f = Sb({ node: c, path: Lb(c), flags: b, seekable: true, position: 0, Ta: c.Ta, Gc: [], error: false });
            f.Ta.open && f.Ta.open(f);
            g && cc(c, d & 511);
            !k.logReadFiles || b & 1 || a in Ib || (Ib[a] = 1, C(`read file: ${a}`));
            return f;
          }
          function hc(a) {
            if (a.lb === null) throw new O(8);
            a.Mb && (a.Mb = null);
            a.node?.Ec();
            try {
              a.Ta.close && a.Ta.close(a);
            } catch (b) {
              throw b;
            } finally {
              Eb[a.lb] = null;
            }
            a.lb = null;
          }
          function ic(a, b, d) {
            if (a.lb === null) throw new O(8);
            if (!a.seekable || !a.Ta.fb) throw new O(70);
            if (d != 0 && d != 1 && d != 2) throw new O(28);
            a.position = a.Ta.fb(a, b, d);
            a.Gc = [];
          }
          function jc(a, b, d, c, f) {
            if (c < 0 || f < 0) throw new O(28);
            if (a.lb === null) throw new O(8);
            if ((a.flags & 2097155) === 0) throw new O(8);
            if (P(a.node.mode)) throw new O(31);
            if (!a.Ta.write) throw new O(28);
            a.seekable && a.flags & 1024 && ic(a, 0, 2);
            var g = typeof f !== "undefined";
            if (!g) f = a.position;
            else if (!a.seekable) throw new O(70);
            b = a.Ta.write(a, b, d, c, f, void 0);
            g || (a.position += b);
            return b;
          }
          function kc() {
            var a, b, d;
            Gb = true;
            a ??= k.stdin;
            b ??= k.stdout;
            d ??= k.stderr;
            a ? X("stdin", a) : Zb("/dev/tty", "/dev/stdin");
            b ? X("stdout", null, b) : Zb("/dev/tty", "/dev/stdout");
            d ? X("stderr", null, d) : Zb("/dev/tty1", "/dev/stderr");
            fc("/dev/stdin", 0);
            fc("/dev/stdout", 1);
            fc("/dev/stderr", 1);
          }
          function ka(a, b) {
            var d = "/", c = a;
            d && (d = typeof d === "string" ? d : Lb(d), c = a ? $a(d + "/" + a) : d);
            a = eb(true, true);
            c = Xb(c, a);
            b && (typeof b === "string" && (b = db(b)), b.subarray || (b = new Uint8Array(b)), cc(c, a | 146), d = fc(c, 577), jc(d, b, 0, b.length, 0), hc(d), cc(c, a));
          }
          function X(a, b, d) {
            a = $a("/dev/" + a);
            var c = eb(!!b, !!d);
            X.Zb ?? (X.Zb = 64);
            var f = X.Zb++ << 8 | 0;
            qb(f, { open(g) {
              g.seekable = false;
            }, close() {
              d?.buffer?.length && d(10);
            }, read(g, m, t, z) {
              for (var q = 0, n = 0; n < z; n++) {
                try {
                  var F = b();
                } catch (U) {
                  throw new O(29);
                }
                if (F === void 0 && !q) throw new O(6);
                if (F === null || F === void 0) break;
                q++;
                m[t + n] = F;
              }
              q && (g.node.jb = Date.now());
              return q;
            }, write(g, m, t, z) {
              for (var q = 0; q < z; q++) try {
                d(m[t + q]);
              } catch (n) {
                throw new O(29);
              }
              z && (g.node.ab = g.node.$a = Date.now());
              return q;
            } });
            Yb(a, c, f);
          }
          var Y = {}, H, J, I;
          function Oc(a, b, d = false) {
            if (b.charAt(0) === "/") return b;
            a = a === -100 ? "/" : R(a).path;
            if (b.length == 0) {
              if (!d) throw new O(44);
              return a;
            }
            return a + "/" + b;
          }
          function Pc(a, b) {
            I[a >> 2] = b.oc;
            I[a + 4 >> 2] = b.mode;
            I[a + 8 >> 2] = b.Cc;
            I[a + 12 >> 2] = b.uid;
            I[a + 16 >> 2] = b.yc;
            I[a + 20 >> 2] = b.wb;
            J[a + 24 >> 3] = BigInt(b.size);
            H[a + 32 >> 2] = 4096;
            H[a + 36 >> 2] = b.lc;
            var d = b.jb.getTime(), c = b.ab.getTime(), f = b.$a.getTime();
            J[a + 40 >> 3] = BigInt(Math.floor(d / 1e3));
            I[a + 48 >> 2] = d % 1e3 * 1e3 * 1e3;
            J[a + 56 >> 3] = BigInt(Math.floor(c / 1e3));
            I[a + 64 >> 2] = c % 1e3 * 1e3 * 1e3;
            J[a + 72 >> 3] = BigInt(Math.floor(f / 1e3));
            I[a + 80 >> 2] = f % 1e3 * 1e3 * 1e3;
            J[a + 88 >> 3] = BigInt(b.zc);
            return 0;
          }
          var Qc = void 0, Ha, Rc = () => {
            var a = H[+Qc >> 2];
            Qc += 4;
            return a;
          }, Sc = 0, Tc = [0, 31, 60, 91, 121, 152, 182, 213, 244, 274, 305, 335], Uc = [0, 31, 59, 90, 120, 151, 181, 212, 243, 273, 304, 334], Vc = (a) => {
            if (!(a instanceof Va || a == "unwind")) throw a;
          }, Wc = (a) => {
            Ea = a;
            Wa || Sc > 0 || (k.onExit?.(a), Da = true);
            throw new Va(a);
          }, Xc = {}, Yc = {}, $c = () => {
            if (!Zc) {
              var a = { USER: "web_user", LOGNAME: "web_user", PATH: "/", PWD: "/", HOME: "/home/web_user", LANG: (globalThis.navigator?.language ?? "C").replace("-", "_") + ".UTF-8", _: ua }, b;
              for (b in Yc) Yc[b] === void 0 ? delete a[b] : a[b] = Yc[b];
              var d = [];
              for (b in a) d.push(`${b}=${a[b]}`);
              Zc = d;
            }
            return Zc;
          }, Zc, Ia, Ja;
          function qa(a) {
            var b = "i32";
            b.endsWith("*") && (b = "*");
            switch (b) {
              case "i1":
                v[a] = 0;
                break;
              case "i8":
                v[a] = 0;
                break;
              case "i16":
                Ha[a >> 1] = 0;
                break;
              case "i32":
                H[a >> 2] = 0;
                break;
              case "i64":
                J[a >> 3] = BigInt(0);
                break;
              case "float":
                Ia[a >> 2] = 0;
                break;
              case "double":
                Ja[a >> 3] = 0;
                break;
              case "*":
                I[a >> 2] = 0;
                break;
              default:
                Oa(`invalid type for setValue: ${b}`);
            }
          }
          function y(a, b = "i8") {
            b.endsWith("*") && (b = "*");
            switch (b) {
              case "i1":
                return v[a];
              case "i8":
                return v[a];
              case "i16":
                return Ha[a >> 1];
              case "i32":
                return H[a >> 2];
              case "i64":
                return J[a >> 3];
              case "float":
                return Ia[a >> 2];
              case "double":
                return Ja[a >> 3];
              case "*":
                return I[a >> 2];
              default:
                Oa(`invalid type for getValue: ${b}`);
            }
          }
          var ad = (a, b, d, c) => {
            var f = { string: (q) => {
              var n = 0;
              if (q !== null && q !== void 0 && q !== 0) {
                n = l(q) + 1;
                var F = oa(n);
                L(q, E, F, n);
                n = F;
              }
              return n;
            }, array: (q) => {
              var n = oa(q.length);
              v.set(q, n);
              return n;
            } };
            a = k["_" + a];
            var g = [], m = 0;
            if (c) for (var t = 0; t < c.length; t++) {
              var z = f[d[t]];
              z ? (m ||= pa(), g[t] = z(c[t])) : g[t] = c[t];
            }
            d = a(...g);
            return d = (function(q) {
              m && ra(m);
              return b === "string" ? A(q) : b === "boolean" ? !!q : q;
            })(d);
          }, ja = (a) => {
            var b = l(a) + 1, d = fa(b);
            d && L(a, E, d, b);
            return d;
          }, bd = [], cd, la = (a) => {
            cd.delete(Z.get(a));
            Z.set(a, null);
            bd.push(a);
          }, dd = (a) => {
            var b = a.length;
            return [b % 128 | 128, b >> 7, ...a];
          }, ed = { i: 127, p: 127, j: 126, f: 125, d: 124, e: 111 }, fd = (a) => dd(Array.from(a, (b) => ed[b])), ta = (a, b) => {
            if (!cd) {
              cd = /* @__PURE__ */ new WeakMap();
              var d = Z.length;
              if (cd) for (var c = 0; c < 0 + d; c++) {
                var f = Z.get(c);
                f && cd.set(f, c);
              }
            }
            if (d = cd.get(a) || 0) return d;
            d = bd.length ? bd.pop() : Z.grow(1);
            try {
              Z.set(d, a);
            } catch (g) {
              if (!(g instanceof TypeError)) throw g;
              b = Uint8Array.of(0, 97, 115, 109, 1, 0, 0, 0, 1, ...dd([1, 96, ...fd(b.slice(1)), ...fd(b[0] === "v" ? "" : b[0])]), 2, 7, 1, 1, 101, 1, 102, 0, 0, 7, 5, 1, 1, 102, 0, 0);
              b = new WebAssembly.Module(b);
              b = new WebAssembly.Instance(
                b,
                { e: { f: a } }
              ).exports.f;
              Z.set(d, b);
            }
            cd.set(a, d);
            return d;
          };
          Q.length = 4096;
          Vb(M, "/");
          W("/tmp");
          W("/home");
          W("/home/web_user");
          (function() {
            W("/dev");
            qb(259, { read: () => 0, write: (c, f, g, m) => m, fb: () => 0 });
            Yb("/dev/null", 259);
            mb(1280, yb);
            mb(1536, zb);
            Yb("/dev/tty", 1280);
            Yb("/dev/tty1", 1536);
            var a = new Uint8Array(1024), b = 0, d = () => {
              b || (Bb(a), b = a.byteLength);
              return a[--b];
            };
            X("random", d);
            X("urandom", d);
            W("/dev/shm");
            W("/dev/shm/tmp");
          })();
          (function() {
            W("/proc");
            var a = W("/proc/self");
            W("/proc/self/fd");
            Vb({ kb() {
              var b = gb(a, "fd", 16895, 73);
              b.Ta = { fb: M.Ta.fb };
              b.Ua = { ub(d, c) {
                d = +c;
                var f = R(d);
                d = { parent: null, kb: { $b: "fake" }, Ua: { nb: () => f.path }, id: d + 1 };
                return d.parent = d;
              }, Qb() {
                return Array.from(Eb.entries()).filter(([, d]) => d).map(([d]) => d.toString());
              } };
              return b;
            } }, "/proc/self/fd");
          })();
          k.noExitRuntime && (Wa = k.noExitRuntime);
          k.print && (Ba = k.print);
          k.printErr && (C = k.printErr);
          k.wasmBinary && (Ca = k.wasmBinary);
          k.thisProgram && (ua = k.thisProgram);
          var gd = k.preInit;
          if (gd) for (typeof gd === "function" && (k.preInit = gd = [gd]); gd.length > 0; ) gd.shift()();
          k.stackSave = () => pa();
          k.stackRestore = (a) => ra(a);
          k.stackAlloc = (a) => oa(a);
          k.cwrap = (a, b, d, c) => {
            var f = !d || d.every((g) => g === "number" || g === "boolean");
            return b !== "string" && f && !c ? k["_" + a] : (...g) => ad(a, b, d, g);
          };
          k.addFunction = ta;
          k.removeFunction = la;
          k.UTF8ToString = A;
          k.lengthBytesUTF8 = l;
          k.stringToNewUTF8 = ja;
          k.writeArrayToMemory = (a, b) => {
            v.set(a, b);
          };
          var fa, ha, ib, hd, ra, oa, pa, Ga, Z, jd = {
            a: (a, b, d, c) => Oa(`Assertion failed: ${A(a)}, at: ` + [b ? A(b) : "unknown filename", d, c ? A(c) : "unknown function"]),
            i: function(a, b) {
              try {
                return a = A(a), cc(a, b), 0;
              } catch (d) {
                if (typeof Y === "undefined" || d.name !== "ErrnoError") throw d;
                return -d.Wa;
              }
            },
            D: function(a, b, d) {
              try {
                b = A(b);
                b = Oc(a, b);
                if (d & -8) return -28;
                var c = B(b, { pb: true }).node;
                if (!c) return -44;
                a = "";
                d & 4 && (a += "r");
                d & 2 && (a += "w");
                d & 1 && (a += "x");
                return a && Ob(c, a) ? -2 : 0;
              } catch (f) {
                if (typeof Y === "undefined" || f.name !== "ErrnoError") throw f;
                return -f.Wa;
              }
            },
            j: function(a, b) {
              try {
                var d = R(a);
                bc(d, d.node, b);
                return 0;
              } catch (c) {
                if (typeof Y === "undefined" || c.name !== "ErrnoError") throw c;
                return -c.Wa;
              }
            },
            h: function(a) {
              try {
                var b = R(a);
                Ub(b, b.node, { timestamp: Date.now(), Ub: false });
                return 0;
              } catch (d) {
                if (typeof Y === "undefined" || d.name !== "ErrnoError") throw d;
                return -d.Wa;
              }
            },
            b: function(a, b, d) {
              Qc = d;
              try {
                var c = R(a);
                switch (b) {
                  case 0:
                    var f = Rc();
                    if (f < 0) break;
                    for (; Eb[f]; ) f++;
                    return Tb(c, f).lb;
                  case 1:
                  case 2:
                    return 0;
                  case 3:
                    return c.flags;
                  case 4:
                    return f = Rc(), c.flags = c.flags & -289793 | f & 289792, 0;
                  case 12:
                    return f = Rc(), Ha[f + 0 >> 1] = 2, 0;
                  case 13:
                  case 14:
                    return 0;
                }
                return -28;
              } catch (g) {
                if (typeof Y === "undefined" || g.name !== "ErrnoError") throw g;
                return -g.Wa;
              }
            },
            g: function(a, b) {
              try {
                var d = R(a), c = d.node, f = d.Ta.cb;
                a = f ? d : c;
                f ??= c.Ua.cb;
                Rb(f);
                var g = f(a);
                return Pc(b, g);
              } catch (m) {
                if (typeof Y === "undefined" || m.name !== "ErrnoError") throw m;
                return -m.Wa;
              }
            },
            J: function(a, b) {
              b = b < -9007199254740992 || b > 9007199254740992 ? NaN : Number(b);
              try {
                if (isNaN(b)) return -22;
                var d = R(a);
                if (b < 0 || (d.flags & 2097155) === 0) throw new O(28);
                dc(
                  d,
                  d.node,
                  b
                );
                return 0;
              } catch (c) {
                if (typeof Y === "undefined" || c.name !== "ErrnoError") throw c;
                return -c.Wa;
              }
            },
            I: function(a, b) {
              try {
                if (!b) return -28;
                var d = l("/") + 1;
                if (b < d) return -68;
                L("/", E, a, b);
                return d;
              } catch (c) {
                if (typeof Y === "undefined" || c.name !== "ErrnoError") throw c;
                return -c.Wa;
              }
            },
            F: () => 0,
            M: function(a, b) {
              try {
                return a = A(a), Pc(b, ac(a, true));
              } catch (d) {
                if (typeof Y === "undefined" || d.name !== "ErrnoError") throw d;
                return -d.Wa;
              }
            },
            C: function(a, b, d) {
              try {
                return b = A(b), b = Oc(a, b), W(b, d & -19), 0;
              } catch (c) {
                if (typeof Y === "undefined" || c.name !== "ErrnoError") throw c;
                return -c.Wa;
              }
            },
            L: function(a, b, d, c) {
              try {
                b = A(b);
                var f = c & 256;
                b = Oc(a, b, c & 4096);
                return Pc(d, f ? ac(b, true) : ac(b));
              } catch (g) {
                if (typeof Y === "undefined" || g.name !== "ErrnoError") throw g;
                return -g.Wa;
              }
            },
            x: function(a, b, d, c) {
              Qc = c;
              try {
                b = A(b);
                b = Oc(a, b);
                var f = c ? Rc() : 0;
                d & 64 && (f &= -19);
                return fc(b, d, f).lb;
              } catch (g) {
                if (typeof Y === "undefined" || g.name !== "ErrnoError") throw g;
                return -g.Wa;
              }
            },
            s: function(a, b, d, c) {
              try {
                b = A(b);
                b = Oc(a, b);
                if (c <= 0) return -28;
                var f = B(b).node;
                if (!f) throw new O(44);
                if (!f.Ua.nb) throw new O(28);
                var g = f.Ua.nb(f);
                var m = Math.min(c, l(g)), t = v[d + m];
                L(g, E, d, c + 1);
                v[d + m] = t;
                return m;
              } catch (z) {
                if (typeof Y === "undefined" || z.name !== "ErrnoError") throw z;
                return -z.Wa;
              }
            },
            r: function(a) {
              try {
                return a = A(a), $b(a), 0;
              } catch (b) {
                if (typeof Y === "undefined" || b.name !== "ErrnoError") throw b;
                return -b.Wa;
              }
            },
            N: function(a, b) {
              try {
                return a = A(a), Pc(b, ac(a));
              } catch (d) {
                if (typeof Y === "undefined" || d.name !== "ErrnoError") throw d;
                return -d.Wa;
              }
            },
            o: function(a, b, d) {
              try {
                b = A(b);
                b = Oc(a, b);
                if (d) if (d === 512) $b(b);
                else return -28;
                else sa(b);
                return 0;
              } catch (c) {
                if (typeof Y === "undefined" || c.name !== "ErrnoError") throw c;
                return -c.Wa;
              }
            },
            n: function(a, b, d, c) {
              try {
                c &= 256;
                b = A(b);
                b = Oc(a, b, true);
                var f = Date.now();
                if (d) {
                  let t2 = function(z) {
                    var q = H[z + 8 >> 2];
                    return q == 1073741823 ? f : q == 1073741822 ? null : (I[z >> 2] + H[z + 4 >> 2] * 4294967296) * 1e3 + Math.floor(q / 1e6);
                  };
                  var t = t2;
                  var g = t2(d);
                  var m = t2(d + 16);
                } else m = g = f;
                (m ?? g) !== null && ec(b, g, m, c);
                return 0;
              } catch (t2) {
                if (typeof Y === "undefined" || t2.name !== "ErrnoError") throw t2;
                return -t2.Wa;
              }
            },
            w: () => Oa(""),
            v: () => {
              Wa = false;
              Sc = 0;
            },
            A: function(a, b) {
              a = a < -9007199254740992 || a > 9007199254740992 ? NaN : Number(a);
              a = new Date(a * 1e3);
              if (isNaN(a.getTime())) return 1;
              H[b >> 2] = a.getSeconds();
              H[b + 4 >> 2] = a.getMinutes();
              H[b + 8 >> 2] = a.getHours();
              H[b + 12 >> 2] = a.getDate();
              H[b + 16 >> 2] = a.getMonth();
              H[b + 20 >> 2] = a.getFullYear() - 1900;
              H[b + 24 >> 2] = a.getDay();
              var d = a.getFullYear();
              H[b + 28 >> 2] = (d % 4 !== 0 || d % 100 === 0 && d % 400 !== 0 ? Uc : Tc)[a.getMonth()] + a.getDate() - 1 | 0;
              H[b + 36 >> 2] = -(a.getTimezoneOffset() * 60);
              d = new Date(a.getFullYear(), 6, 1).getTimezoneOffset();
              var c = new Date(a.getFullYear(), 0, 1).getTimezoneOffset();
              H[b + 32 >> 2] = (d != c && a.getTimezoneOffset() == Math.min(c, d)) | 0;
              return 0;
            },
            y: function(a, b, d, c, f, g, m) {
              f = f < -9007199254740992 || f > 9007199254740992 ? NaN : Number(f);
              try {
                var t = R(c);
                if (b & 2 && !(d & 2) && (t.flags & 2097155) !== 2) throw new O(2);
                if ((t.flags & 2097155) === 1) throw new O(2);
                if (!t.Ta.Ab) throw new O(43);
                if (!a) throw new O(28);
                var z = t.Ta.Ab(t, a, f, b, d);
                var q = z.Fc;
                H[g >> 2] = z.bc;
                I[m >> 2] = q;
                return 0;
              } catch (n) {
                if (typeof Y === "undefined" || n.name !== "ErrnoError") throw n;
                return -n.Wa;
              }
            },
            z: function(a, b, d, c, f, g) {
              g = g < -9007199254740992 || g > 9007199254740992 ? NaN : Number(g);
              try {
                var m = R(f);
                if (d & 2) {
                  if ((m.node.mode & 61440) !== 32768) throw new O(43);
                  c & 2 || m.Ta.Bb && m.Ta.Bb(m, E.subarray(a, a + b), g, b, c);
                }
              } catch (t) {
                if (typeof Y === "undefined" || t.name !== "ErrnoError") throw t;
                return -t.Wa;
              }
            },
            k: (a, b) => {
              Xc[a] && (clearTimeout(Xc[a].id), delete Xc[a]);
              if (!b) return 0;
              var d = setTimeout(() => {
                delete Xc[a];
                var c = [a, performance.now()], f = hd;
                if (!Da) try {
                  f(...c);
                } catch (g) {
                  Vc(g);
                } finally {
                  if (!(Wa || Sc > 0)) try {
                    Ea = c = Ea, Wc(c);
                  } catch (g) {
                    Vc(g);
                  }
                }
              }, b);
              Xc[a] = { id: d, Sc: b };
              return 0;
            },
            B: (a, b, d, c) => {
              var f = (/* @__PURE__ */ new Date()).getFullYear(), g = new Date(f, 0, 1).getTimezoneOffset();
              f = new Date(f, 6, 1).getTimezoneOffset();
              I[a >> 2] = Math.max(g, f) * 60;
              H[b >> 2] = Number(g != f);
              b = (m) => {
                var t = Math.abs(m);
                return `UTC${m >= 0 ? "-" : "+"}${String(Math.floor(t / 60)).padStart(2, "0")}${String(t % 60).padStart(2, "0")}`;
              };
              a = b(g);
              b = b(f);
              f < g ? (L(a, E, d, 17), L(b, E, c, 17)) : (L(a, E, c, 17), L(b, E, d, 17));
            },
            d: () => Date.now(),
            p: () => 2147483648,
            c: () => performance.now(),
            l: (a) => {
              var b = E.length;
              a >>>= 0;
              if (a > 2147483648) return false;
              for (var d = 1; d <= 4; d *= 2) {
                var c = b * (1 + 0.2 / d);
                c = Math.min(c, a + 100663296);
                a: {
                  c = (Math.min(2147483648, Math.ceil(Math.max(a, c) / 65536) * 65536) - Ga.buffer.byteLength + 65535) / 65536 | 0;
                  try {
                    Ga.grow(c);
                    Fa();
                    var f = 1;
                    break a;
                  } catch (g) {
                  }
                  f = void 0;
                }
                if (f) return true;
              }
              return false;
            },
            G: (a, b) => {
              var d = 0, c = 0, f;
              for (f of $c()) {
                var g = b + d;
                I[a + c >> 2] = g;
                d += L(f, E, g, Infinity) + 1;
                c += 4;
              }
              return 0;
            },
            H: (a, b) => {
              var d = $c();
              I[a >> 2] = d.length;
              a = 0;
              for (var c of d) a += l(c) + 1;
              I[b >> 2] = a;
              return 0;
            },
            e: function(a) {
              try {
                var b = R(a);
                hc(b);
                return 0;
              } catch (d) {
                if (typeof Y === "undefined" || d.name !== "ErrnoError") throw d;
                return d.Wa;
              }
            },
            m: function(a, b) {
              try {
                var d = R(a);
                v[b] = d.bb ? 2 : P(d.mode) ? 3 : (d.mode & 61440) === 40960 ? 7 : 4;
                Ha[b + 2 >> 1] = 0;
                J[b + 8 >> 3] = BigInt(0);
                J[b + 16 >> 3] = BigInt(0);
                return 0;
              } catch (c) {
                if (typeof Y === "undefined" || c.name !== "ErrnoError") throw c;
                return c.Wa;
              }
            },
            t: function(a, b, d, c) {
              try {
                a: {
                  var f = R(a);
                  a = b;
                  for (var g, m = b = 0; m < d; m++) {
                    var t = I[a >> 2], z = I[a + 4 >> 2];
                    a += 8;
                    try {
                      var q = f, n = t, F = z, U = g, ma = v;
                      if (F < 0 || U < 0) throw new O(28);
                      if (q.lb === null) throw new O(8);
                      if ((q.flags & 2097155) === 1) throw new O(8);
                      if (P(q.node.mode)) throw new O(31);
                      if (!q.Ta.read) throw new O(28);
                      var za = typeof U !== "undefined";
                      if (!za) U = q.position;
                      else if (!q.seekable) throw new O(70);
                      var na = q.Ta.read(q, ma, n, F, U);
                      za || (q.position += na);
                      var ca = na;
                    } catch (N) {
                      if (b > 0 && N instanceof O && (N.Wa == 6 || N.Wa == 6)) break;
                      throw N;
                    }
                    if (ca < 0) {
                      var Aa = -1;
                      break a;
                    }
                    b += ca;
                    if (ca < z) break;
                    typeof g !== "undefined" && (g += ca);
                  }
                  Aa = b;
                }
                I[c >> 2] = Aa;
                return 0;
              } catch (N) {
                if (typeof Y === "undefined" || N.name !== "ErrnoError") throw N;
                return N.Wa;
              }
            },
            E: function(a, b, d, c) {
              b = b < -9007199254740992 || b > 9007199254740992 ? NaN : Number(b);
              try {
                if (isNaN(b)) return 22;
                var f = R(a);
                ic(f, b, d);
                J[c >> 3] = BigInt(f.position);
                f.Mb && !b && d === 0 && (f.Mb = null);
                return 0;
              } catch (g) {
                if (typeof Y === "undefined" || g.name !== "ErrnoError") throw g;
                return g.Wa;
              }
            },
            K: function(a) {
              try {
                var b = R(a);
                return b.Ta?.tb?.(b);
              } catch (d) {
                if (typeof Y === "undefined" || d.name !== "ErrnoError") throw d;
                return d.Wa;
              }
            },
            q: function(a, b, d, c) {
              try {
                var f = R(a);
                a = b;
                if (d == 1) var g = jc(f, v, I[a >> 2], I[a + 4 >> 2]);
                else {
                  for (var m = b = 0, t = a; m < d; m++, t += 8) b += I[t + 4 >> 2];
                  var z = new Uint8Array(b);
                  for (m = t = 0; m < d; m++, a += 8) {
                    var q = I[a >> 2], n = I[a + 4 >> 2];
                    z.set(
                      E.subarray(q, q + n),
                      t
                    );
                    t += n;
                  }
                  g = jc(f, z, 0, b);
                }
                I[c >> 2] = g;
                return 0;
              } catch (F) {
                if (typeof Y === "undefined" || F.name !== "ErrnoError") throw F;
                return F.Wa;
              }
            },
            u: Wc,
            f: function(a) {
              console.warn("sql.js: legacy function " + A(a) + "() is deprecated and will be disabled by default in the next major version. Initialize with useOldExtensionFunctions: false to use native SQLite functions. See https://github.com/sql-js/sql.js/pull/647");
            }
          };
          async function kd() {
            Ka();
            var a = k.setStatus;
            a && (a("Running..."), await new Promise((b) => setTimeout(b, 1)), setTimeout(a, 1, ""));
            Da || (k.noFSInit || Gb || kc(), ld.P(), Hb = false, k.onRuntimeInitialized?.(), Ma());
          }
          var ld;
          (async function() {
            function a(c) {
              c = ld = c.exports;
              k._sqlite3_memory_used = c.R;
              k._sqlite3_free = c.S;
              k._sqlite3_value_text = c.T;
              k._sqlite3_prepare_v2 = c.U;
              k._sqlite3_step = c.V;
              k._sqlite3_reset = c.W;
              k._sqlite3_exec = c.X;
              k._sqlite3_finalize = c.Y;
              k._sqlite3_column_name = c.Z;
              k._sqlite3_column_text = c._;
              k._sqlite3_column_type = c.$;
              k._sqlite3_errmsg = c.aa;
              k._sqlite3_backup_init = c.ba;
              k._sqlite3_backup_step = c.ca;
              k._sqlite3_backup_finish = c.da;
              k._sqlite3_clear_bindings = c.ea;
              k._sqlite3_value_blob = c.fa;
              k._sqlite3_value_bytes = c.ga;
              k._sqlite3_value_double = c.ha;
              k._sqlite3_value_int = c.ia;
              k._sqlite3_value_type = c.ja;
              k._sqlite3_result_blob = c.ka;
              k._sqlite3_result_double = c.la;
              k._sqlite3_result_error = c.ma;
              k._sqlite3_result_int = c.na;
              k._sqlite3_result_int64 = c.oa;
              k._sqlite3_result_null = c.pa;
              k._sqlite3_result_text = c.qa;
              k._sqlite3_aggregate_context = c.ra;
              k._sqlite3_column_count = c.sa;
              k._sqlite3_data_count = c.ta;
              k._sqlite3_column_blob = c.ua;
              k._sqlite3_column_bytes = c.va;
              k._sqlite3_column_double = c.wa;
              k._sqlite3_bind_blob = c.xa;
              k._sqlite3_bind_double = c.ya;
              k._sqlite3_bind_int = c.za;
              k._sqlite3_bind_int64 = c.Aa;
              k._sqlite3_bind_text = c.Ba;
              k._sqlite3_bind_parameter_index = c.Ca;
              k._sqlite3_sql = c.Da;
              k._sqlite3_normalized_sql = c.Ea;
              k._sqlite3_changes = c.Fa;
              k._sqlite3_close_v2 = c.Ga;
              k._sqlite3_create_function_v2 = c.Ha;
              k._sqlite3_update_hook = c.Ia;
              k._sqlite3_extended_errcode = c.Ja;
              k._sqlite3_open = c.Ka;
              fa = k._malloc = c.La;
              ha = k._free = c.Ma;
              k._RegisterExtensionFunctions = c.Na;
              ib = c.Oa;
              hd = c.Pa;
              ra = c.Qa;
              oa = c.Ra;
              pa = c.Sa;
              Ga = c.O;
              Z = c.Q;
              Fa();
              return ld;
            }
            var b = { a: jd }, d = k.instantiateWasm;
            if (d) return new Promise((c) => {
              d(b, (f) => c(a(f)));
            });
            Qa ??= k.locateFile ? k.locateFile("sql-wasm-browser.wasm", wa) : wa + "sql-wasm-browser.wasm";
            return (function(c) {
              return a(c.instance);
            })(await Ua(b));
          })().then(() => kd());
          return Module;
        });
        return initSqlJsPromise;
      };
      if (typeof exports === "object" && typeof module === "object") {
        module.exports = initSqlJs2;
        module.exports.default = initSqlJs2;
      } else if (typeof define === "function" && define["amd"]) {
        define([], function() {
          return initSqlJs2;
        });
      } else if (typeof exports === "object") {
        exports["Module"] = initSqlJs2;
      }
    }
  });

  // electron/database/migrations.js
  var require_migrations = __commonJS({
    "electron/database/migrations.js"(exports, module) {
      var initialSyncableTables = [
        "ingredients",
        "ingredient_price_history",
        "product_categories",
        "products",
        "product_versions",
        "recipes",
        "recipe_ingredients",
        "costing_cost_categories",
        "costings",
        "costing_ingredient_snapshots",
        "costing_additional_cost_snapshots",
        "costing_pricing_snapshots"
      ];
      var orderSyncableTables = ["orders", "order_items"];
      var syncableTables = [...initialSyncableTables, ...orderSyncableTables];
      var syncIdExpression = `lower(
  hex(randomblob(4)) || '-' || hex(randomblob(2)) || '-' ||
  hex(randomblob(2)) || '-' || hex(randomblob(2)) || '-' || hex(randomblob(6))
)`;
      function createSyncIdentityMigrationSql(tables = syncableTables) {
        return tables.map((table) => `
    ALTER TABLE ${table} ADD COLUMN sync_id TEXT;
    UPDATE ${table} SET sync_id = ${syncIdExpression} WHERE sync_id IS NULL;
    CREATE UNIQUE INDEX idx_${table}_sync_id ON ${table}(sync_id);
  `).join("\n");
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
  `).join("\n");
      }
      var migrations = [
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
        }
      ];
      function runMigrations(database) {
        for (const migration of migrations) {
          const applied = database.prepare("SELECT 1 FROM schema_migrations WHERE version = ?").get(migration.version);
          if (applied) {
            continue;
          }
          database.exec("BEGIN IMMEDIATE");
          try {
            database.exec(migration.sql);
            database.prepare("INSERT INTO schema_migrations (version) VALUES (?)").run(migration.version);
            database.exec("COMMIT");
          } catch (error) {
            database.exec("ROLLBACK");
            throw error;
          }
        }
      }
      module.exports = { runMigrations };
    }
  });

  // src/renderer/browser-database.js
  var require_browser_database = __commonJS({
    "src/renderer/browser-database.js"(exports, module) {
      var { runMigrations } = require_migrations();
      var DATABASE_NAME = "silken-bakes-private";
      var DATABASE_STORE = "local-database";
      var DATABASE_KEY = "sqlite";
      function createIndexedDbStorage2(indexedDB = globalThis.indexedDB) {
        if (!indexedDB) {
          throw new Error("This browser does not support local database storage.");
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
              new Error(`Unable to open local browser storage: ${request.error?.message || "unknown error"}`)
            );
            request.onblocked = () => reject(new Error("Local browser storage is blocked by another tab."));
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
              new Error(`Unable to access local browser storage: ${transaction.error?.message || "unknown error"}`)
            );
            transaction.onabort = () => reject(
              new Error(`Local browser storage transaction was aborted: ${transaction.error?.message || "unknown error"}`)
            );
          }));
        }
        return {
          async load() {
            return open().then((database) => new Promise((resolve, reject) => {
              const transaction = database.transaction(DATABASE_STORE, "readonly");
              const request = transaction.objectStore(DATABASE_STORE).get(DATABASE_KEY);
              request.onsuccess = () => {
                const value = request.result;
                resolve(value === void 0 ? null : new Uint8Array(value));
              };
              request.onerror = () => reject(
                new Error(`Unable to read the local database: ${request.error?.message || "unknown error"}`)
              );
              transaction.onabort = () => reject(
                new Error(`Local database read was aborted: ${transaction.error?.message || "unknown error"}`)
              );
            }));
          },
          save(bytes) {
            const copy = bytes.slice().buffer;
            return runTransaction("readwrite", (store) => store.put(copy, DATABASE_KEY));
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
                return statement.step() ? statement.getAsObject() : void 0;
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
                }
                const changes = sqlDatabase.getRowsModified();
                const lastInsert = sqlDatabase.exec("SELECT last_insert_rowid() AS id");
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
        let persistenceError = "";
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
            persistenceError = "";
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
              flush().catch(() => {
              });
            }, 100);
          },
          flush,
          get persistenceError() {
            return persistenceError;
          }
        };
      }
      async function createBrowserDatabase2({ SQL, storage = createIndexedDbStorage2(), onError = () => {
      } }) {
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
        createBrowserDatabase: createBrowserDatabase2,
        createIndexedDbStorage: createIndexedDbStorage2,
        createSqlJsAdapter
      };
    }
  });

  // src/renderer/browser-token-store.js
  var require_browser_token_store = __commonJS({
    "src/renderer/browser-token-store.js"(exports, module) {
      var SESSION_KEY = "silken-bakes-sync-session";
      function createTokenStore2({ storage } = {}) {
        function getStorage() {
          try {
            const availableStorage = storage || globalThis.sessionStorage;
            if (!availableStorage) {
              throw new Error("Session storage is unavailable.");
            }
            return availableStorage;
          } catch (error) {
            throw new Error(`Private sync session storage is unavailable: ${error.message}`);
          }
        }
        return {
          read() {
            const value = getStorage().getItem(SESSION_KEY);
            if (!value) {
              return null;
            }
            let session;
            try {
              session = JSON.parse(value);
            } catch (error) {
              throw new Error(`Unable to read the saved private sync session: ${error.message}`);
            }
            if (!session || typeof session.refreshToken !== "string" || typeof session.userId !== "string") {
              throw new Error("The saved private sync session is invalid. Sign in again.");
            }
            return session;
          },
          write(session) {
            getStorage().setItem(SESSION_KEY, JSON.stringify(session));
          },
          clear() {
            getStorage().removeItem(SESSION_KEY);
          }
        };
      }
      module.exports = { createTokenStore: createTokenStore2 };
    }
  });

  // electron/ingredients/repository.js
  var require_repository = __commonJS({
    "electron/ingredients/repository.js"(exports, module) {
      var ingredientSelect = `
  SELECT
    id,
    name,
    category,
    purchase_quantity_micros AS purchaseQuantityMicros,
    purchase_unit AS purchaseUnit,
    normalized_quantity_micros AS normalizedQuantityMicros,
    purchase_price_cents AS purchasePriceCents,
    unit_cost_scaled AS unitCostScaled,
    supplier,
    notes,
    CASE archived WHEN 1 THEN 'archived' ELSE 'active' END AS status,
    created_at AS createdAt,
    updated_at AS updatedAt,
    purchase_updated_at AS purchaseUpdatedAt
  FROM ingredients
`;
      var sortExpressions = Object.freeze({
        name: "name COLLATE NOCASE",
        category: "category COLLATE NOCASE",
        purchaseSize: "normalized_quantity_micros",
        purchasePrice: "purchase_price_cents",
        unitCost: "unit_cost_scaled",
        supplier: "supplier COLLATE NOCASE",
        status: "archived",
        updatedAt: "updated_at"
      });
      function escapeLike(value) {
        return value.replace(/[\\%_]/g, "\\$&");
      }
      function createIngredientRepository(database) {
        function getById(id) {
          const row = database.prepare(`${ingredientSelect} WHERE id = ?`).get(id);
          return row ? { ...row } : null;
        }
        return {
          transaction(callback) {
            database.exec("BEGIN IMMEDIATE");
            try {
              const result = callback();
              database.exec("COMMIT");
              return result;
            } catch (error) {
              database.exec("ROLLBACK");
              throw error;
            }
          },
          insertIngredient(ingredient) {
            const result = database.prepare(`
        INSERT INTO ingredients (
          name,
          category,
          purchase_quantity_micros,
          purchase_unit,
          normalized_quantity_micros,
          purchase_price_cents,
          unit_cost_scaled,
          supplier,
          notes
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
      `).run(
              ingredient.name,
              ingredient.category,
              ingredient.purchaseQuantityMicros,
              ingredient.purchaseUnit,
              ingredient.normalizedQuantityMicros,
              ingredient.purchasePriceCents,
              ingredient.unitCostScaled,
              ingredient.supplier,
              ingredient.notes
            );
            return Number(result.lastInsertRowid);
          },
          updateIngredient(id, ingredient, purchaseChanged) {
            database.prepare(`
        UPDATE ingredients
        SET
          name = ?,
          category = ?,
          purchase_quantity_micros = ?,
          purchase_unit = ?,
          normalized_quantity_micros = ?,
          purchase_price_cents = ?,
          unit_cost_scaled = ?,
          supplier = ?,
          notes = ?,
          updated_at = datetime('now'),
          purchase_updated_at = CASE
            WHEN ? = 1 THEN datetime('now')
            ELSE purchase_updated_at
          END
        WHERE id = ?
      `).run(
              ingredient.name,
              ingredient.category,
              ingredient.purchaseQuantityMicros,
              ingredient.purchaseUnit,
              ingredient.normalizedQuantityMicros,
              ingredient.purchasePriceCents,
              ingredient.unitCostScaled,
              ingredient.supplier,
              ingredient.notes,
              purchaseChanged ? 1 : 0,
              id
            );
          },
          getById,
          hasRecipeReferences(ingredientId) {
            return Boolean(database.prepare(`
        SELECT 1 FROM recipe_ingredients WHERE ingredient_id = ? LIMIT 1
      `).get(ingredientId));
          },
          list(filters) {
            const conditions = [];
            const parameters = [];
            if (filters.status !== "all") {
              conditions.push("archived = ?");
              parameters.push(filters.status === "archived" ? 1 : 0);
            }
            if (filters.category) {
              conditions.push("category = ? COLLATE NOCASE");
              parameters.push(filters.category);
            }
            if (filters.search) {
              const search = `%${escapeLike(filters.search)}%`;
              conditions.push(`(
          name LIKE ? ESCAPE '\\' COLLATE NOCASE OR
          category LIKE ? ESCAPE '\\' COLLATE NOCASE OR
          supplier LIKE ? ESCAPE '\\' COLLATE NOCASE
        )`);
              parameters.push(search, search, search);
            }
            const whereClause = conditions.length ? `WHERE ${conditions.join(" AND ")}` : "";
            const sortExpression = sortExpressions[filters.sortBy];
            const direction = filters.sortDirection.toUpperCase();
            const rows = database.prepare(`
        ${ingredientSelect}
        ${whereClause}
        ORDER BY ${sortExpression} ${direction}, id ASC
      `).all(...parameters);
            return rows.map((row) => ({ ...row }));
          },
          summary() {
            const summary = database.prepare(`
        SELECT
          COUNT(*) FILTER (WHERE archived = 0) AS activeCount,
          COUNT(*) FILTER (WHERE archived = 1) AS archivedCount,
          COUNT(DISTINCT category COLLATE NOCASE) AS categoryCount
        FROM ingredients
      `).get();
            return {
              activeCount: summary.activeCount,
              archivedCount: summary.archivedCount,
              categoryCount: summary.categoryCount
            };
          },
          categories() {
            return database.prepare(`
        SELECT DISTINCT category COLLATE NOCASE AS category
        FROM ingredients
        ORDER BY category COLLATE NOCASE
      `).all().map((row) => row.category);
          },
          addPriceHistory(ingredientId, ingredient) {
            database.prepare(`
        INSERT INTO ingredient_price_history (
          ingredient_id,
          previous_purchase_quantity_micros,
          previous_purchase_unit,
          previous_normalized_quantity_micros,
          previous_purchase_price_cents,
          previous_unit_cost_scaled
        ) VALUES (?, ?, ?, ?, ?, ?)
      `).run(
              ingredientId,
              ingredient.purchaseQuantityMicros,
              ingredient.purchaseUnit,
              ingredient.normalizedQuantityMicros,
              ingredient.purchasePriceCents,
              ingredient.unitCostScaled
            );
          },
          priceHistory(ingredientId) {
            return database.prepare(`
        SELECT
          id,
          previous_purchase_quantity_micros AS purchaseQuantityMicros,
          previous_purchase_unit AS purchaseUnit,
          previous_normalized_quantity_micros AS normalizedQuantityMicros,
          previous_purchase_price_cents AS purchasePriceCents,
          previous_unit_cost_scaled AS unitCostScaled,
          changed_at AS changedAt
        FROM ingredient_price_history
        WHERE ingredient_id = ?
        ORDER BY changed_at DESC, id DESC
      `).all(ingredientId).map((row) => ({ ...row }));
          },
          setArchived(id, archived) {
            database.prepare(`
        UPDATE ingredients
        SET archived = ?, updated_at = datetime('now')
        WHERE id = ?
      `).run(archived ? 1 : 0, id);
          }
        };
      }
      module.exports = { createIngredientRepository };
    }
  });

  // electron/ingredients/calculations.js
  var require_calculations = __commonJS({
    "electron/ingredients/calculations.js"(exports, module) {
      var QUANTITY_SCALE = 1000000n;
      var UNIT_COST_NUMERATOR_SCALE = QUANTITY_SCALE * 10000n / 100n;
      var MAX_SAFE_INTEGER = BigInt(Number.MAX_SAFE_INTEGER);
      var measurementUnits = Object.freeze({
        g: Object.freeze({ group: "weight", baseUnit: "g", factor: 1n }),
        kg: Object.freeze({ group: "weight", baseUnit: "g", factor: 1000n }),
        ml: Object.freeze({ group: "volume", baseUnit: "ml", factor: 1n }),
        L: Object.freeze({ group: "volume", baseUnit: "ml", factor: 1000n }),
        piece: Object.freeze({ group: "count", baseUnit: "piece", factor: 1n }),
        dozen: Object.freeze({ group: "count", baseUnit: "piece", factor: 12n })
      });
      function parseFixedDecimal(value, decimalPlaces, fieldName) {
        if (typeof value !== "string") {
          throw new Error(`${fieldName} must be entered as a decimal number.`);
        }
        const input = value.trim();
        if (input.length > 32) {
          throw new Error(`${fieldName} is too large.`);
        }
        const match = /^(\d+)(?:\.(\d*))?$/.exec(input);
        if (!match || (match[2] || "").length > decimalPlaces) {
          throw new Error(
            `${fieldName} must be a non-negative number with no more than ${decimalPlaces} decimal places.`
          );
        }
        const wholePart = BigInt(match[1]);
        const fractionPart = BigInt((match[2] || "").padEnd(decimalPlaces, "0") || "0");
        const scale = 10n ** BigInt(decimalPlaces);
        const scaledValue = wholePart * scale + fractionPart;
        if (scaledValue > MAX_SAFE_INTEGER) {
          throw new Error(`${fieldName} is too large.`);
        }
        return Number(scaledValue);
      }
      function normalizeQuantity(quantityMicros, unitName) {
        const unit = measurementUnits[unitName];
        if (!unit) {
          throw new Error("Select a supported measurement unit.");
        }
        if (!Number.isSafeInteger(quantityMicros) || quantityMicros <= 0) {
          throw new Error("Quantity must be a positive fixed-point value.");
        }
        const normalizedQuantityMicros = BigInt(quantityMicros) * unit.factor;
        if (normalizedQuantityMicros <= 0n || normalizedQuantityMicros > MAX_SAFE_INTEGER) {
          throw new Error("Normalized purchase quantity is too large.");
        }
        return {
          normalizedQuantityMicros: Number(normalizedQuantityMicros),
          baseUnit: unit.baseUnit
        };
      }
      function calculatePurchaseValues(purchaseQuantity, purchaseUnit, purchasePrice) {
        const unit = measurementUnits[purchaseUnit];
        if (!unit) {
          throw new Error("Select a supported purchase unit.");
        }
        const quantityMicros = parseFixedDecimal(purchaseQuantity, 6, "Purchase quantity");
        if (quantityMicros <= 0) {
          throw new Error("Purchase quantity must be greater than zero.");
        }
        const priceCents = parseFixedDecimal(purchasePrice, 2, "Purchase price");
        const normalized = normalizeQuantity(quantityMicros, purchaseUnit);
        const normalizedQuantityMicrosBigInt = BigInt(normalized.normalizedQuantityMicros);
        const unitCostScaledBigInt = (BigInt(priceCents) * UNIT_COST_NUMERATOR_SCALE + normalizedQuantityMicrosBigInt / 2n) / normalizedQuantityMicrosBigInt;
        if (unitCostScaledBigInt > MAX_SAFE_INTEGER) {
          throw new Error("The calculated unit cost is outside the supported range.");
        }
        return {
          purchaseQuantityMicros: quantityMicros,
          purchaseUnit,
          normalizedQuantityMicros: normalized.normalizedQuantityMicros,
          purchasePriceCents: priceCents,
          unitCostScaled: Number(unitCostScaledBigInt),
          baseUnit: normalized.baseUnit
        };
      }
      module.exports = { calculatePurchaseValues, measurementUnits, normalizeQuantity };
    }
  });

  // electron/ingredients/validation.js
  var require_validation = __commonJS({
    "electron/ingredients/validation.js"(exports, module) {
      var { calculatePurchaseValues, measurementUnits } = require_calculations();
      function requiredText(value, fieldName, maxLength) {
        if (typeof value !== "string") {
          throw new Error(`${fieldName} is required.`);
        }
        const text = value.trim();
        if (!text || text.length > maxLength) {
          throw new Error(`${fieldName} must be between 1 and ${maxLength} characters.`);
        }
        return text;
      }
      function optionalText(value, fieldName, maxLength) {
        if (value === void 0 || value === null || value === "") {
          return "";
        }
        if (typeof value !== "string") {
          throw new Error(`${fieldName} must be text.`);
        }
        const text = value.trim();
        if (text.length > maxLength) {
          throw new Error(`${fieldName} cannot exceed ${maxLength} characters.`);
        }
        return text;
      }
      function validateIngredientInput(input) {
        if (!input || typeof input !== "object" || Array.isArray(input)) {
          throw new Error("Ingredient details are required.");
        }
        const ingredient = {
          name: requiredText(input.name, "Ingredient name", 120),
          category: requiredText(input.category, "Category", 60),
          supplier: optionalText(input.supplier, "Supplier", 120),
          notes: optionalText(input.notes, "Notes", 2e3),
          ...calculatePurchaseValues(input.purchaseQuantity, input.purchaseUnit, input.purchasePrice)
        };
        if (!measurementUnits[ingredient.purchaseUnit]) {
          throw new Error("Select a supported purchase unit.");
        }
        return ingredient;
      }
      function validateIngredientId(id) {
        if (!Number.isSafeInteger(id) || id <= 0) {
          throw new Error("Ingredient identifier is invalid.");
        }
        return id;
      }
      function validateListFilters(filters = {}) {
        if (!filters || typeof filters !== "object" || Array.isArray(filters)) {
          throw new Error("Ingredient filters are invalid.");
        }
        const search = filters.search === void 0 ? "" : filters.search;
        const category = filters.category === void 0 ? "" : filters.category;
        const status = filters.status === void 0 ? "active" : filters.status;
        const sortBy = filters.sortBy === void 0 ? "name" : filters.sortBy;
        const sortDirection = filters.sortDirection === void 0 ? "asc" : filters.sortDirection;
        if (typeof search !== "string" || search.length > 100) {
          throw new Error("Search text cannot exceed 100 characters.");
        }
        if (typeof category !== "string" || category.length > 60) {
          throw new Error("Category filter is invalid.");
        }
        if (!["active", "archived", "all"].includes(status)) {
          throw new Error("Ingredient status filter is invalid.");
        }
        if (!["name", "category", "purchaseSize", "purchasePrice", "unitCost", "supplier", "status", "updatedAt"].includes(sortBy)) {
          throw new Error("Ingredient sort field is invalid.");
        }
        if (!["asc", "desc"].includes(sortDirection)) {
          throw new Error("Ingredient sort direction is invalid.");
        }
        return { search: search.trim(), category: category.trim(), status, sortBy, sortDirection };
      }
      function validateArchiveStatus(archived) {
        if (typeof archived !== "boolean") {
          throw new Error("Ingredient status change is invalid.");
        }
        return archived;
      }
      function validatePreviewInput(input) {
        if (!input || typeof input !== "object" || Array.isArray(input)) {
          throw new Error("Purchase details are invalid.");
        }
        if (!input.purchaseQuantity || !input.purchasePrice || !input.purchaseUnit) {
          return null;
        }
        return calculatePurchaseValues(input.purchaseQuantity, input.purchaseUnit, input.purchasePrice);
      }
      module.exports = {
        validateArchiveStatus,
        validateIngredientId,
        validateIngredientInput,
        validateListFilters,
        validatePreviewInput
      };
    }
  });

  // electron/ingredients/service.js
  var require_service = __commonJS({
    "electron/ingredients/service.js"(exports, module) {
      var { createIngredientRepository } = require_repository();
      var { measurementUnits } = require_calculations();
      var {
        validateArchiveStatus,
        validateIngredientId,
        validateIngredientInput,
        validateListFilters,
        validatePreviewInput
      } = require_validation();
      function purchaseInformationChanged(existing, updated) {
        return existing.purchaseQuantityMicros !== updated.purchaseQuantityMicros || existing.purchaseUnit !== updated.purchaseUnit || existing.purchasePriceCents !== updated.purchasePriceCents;
      }
      function createIngredientService2(database) {
        const repository = createIngredientRepository(database);
        return {
          list(filters) {
            return repository.list(validateListFilters(filters));
          },
          getById(id) {
            const ingredientId = validateIngredientId(id);
            const ingredient = repository.getById(ingredientId);
            if (!ingredient) {
              throw new Error("Ingredient was not found.");
            }
            return ingredient;
          },
          summary() {
            return repository.summary();
          },
          categories() {
            return repository.categories();
          },
          previewCost(input) {
            return validatePreviewInput(input);
          },
          save(input) {
            const ingredient = validateIngredientInput(input);
            const id = input.id === void 0 || input.id === null ? null : validateIngredientId(input.id);
            return repository.transaction(() => {
              if (id === null) {
                const createdId = repository.insertIngredient(ingredient);
                return repository.getById(createdId);
              }
              const existing = repository.getById(id);
              if (!existing) {
                throw new Error("Ingredient was not found.");
              }
              const purchaseChanged = purchaseInformationChanged(existing, ingredient);
              const measurementGroupChanged = measurementUnits[existing.purchaseUnit].group !== measurementUnits[ingredient.purchaseUnit].group;
              if (measurementGroupChanged && repository.hasRecipeReferences(id)) {
                throw new Error(
                  "The ingredient measurement group cannot change while recipes reference it. Create a separate ingredient instead."
                );
              }
              if (purchaseChanged) {
                repository.addPriceHistory(id, existing);
              }
              repository.updateIngredient(id, ingredient, purchaseChanged);
              return repository.getById(id);
            });
          },
          setArchived(id, archived) {
            const ingredientId = validateIngredientId(id);
            const nextArchived = validateArchiveStatus(archived);
            return repository.transaction(() => {
              if (!repository.getById(ingredientId)) {
                throw new Error("Ingredient was not found.");
              }
              repository.setArchived(ingredientId, nextArchived);
              return repository.getById(ingredientId);
            });
          },
          priceHistory(id) {
            const ingredientId = validateIngredientId(id);
            const ingredient = repository.getById(ingredientId);
            if (!ingredient) {
              throw new Error("Ingredient was not found.");
            }
            return { current: ingredient, history: repository.priceHistory(ingredientId) };
          }
        };
      }
      module.exports = { createIngredientService: createIngredientService2 };
    }
  });

  // node_modules/base64-js/index.js
  var require_base64_js = __commonJS({
    "node_modules/base64-js/index.js"(exports) {
      "use strict";
      exports.byteLength = byteLength;
      exports.toByteArray = toByteArray;
      exports.fromByteArray = fromByteArray;
      var lookup = [];
      var revLookup = [];
      var Arr = typeof Uint8Array !== "undefined" ? Uint8Array : Array;
      var code = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
      for (i = 0, len = code.length; i < len; ++i) {
        lookup[i] = code[i];
        revLookup[code.charCodeAt(i)] = i;
      }
      var i;
      var len;
      revLookup["-".charCodeAt(0)] = 62;
      revLookup["_".charCodeAt(0)] = 63;
      function getLens(b64) {
        var len2 = b64.length;
        if (len2 % 4 > 0) {
          throw new Error("Invalid string. Length must be a multiple of 4");
        }
        var validLen = b64.indexOf("=");
        if (validLen === -1) validLen = len2;
        var placeHoldersLen = validLen === len2 ? 0 : 4 - validLen % 4;
        return [validLen, placeHoldersLen];
      }
      function byteLength(b64) {
        var lens = getLens(b64);
        var validLen = lens[0];
        var placeHoldersLen = lens[1];
        return (validLen + placeHoldersLen) * 3 / 4 - placeHoldersLen;
      }
      function _byteLength(b64, validLen, placeHoldersLen) {
        return (validLen + placeHoldersLen) * 3 / 4 - placeHoldersLen;
      }
      function toByteArray(b64) {
        var tmp;
        var lens = getLens(b64);
        var validLen = lens[0];
        var placeHoldersLen = lens[1];
        var arr = new Arr(_byteLength(b64, validLen, placeHoldersLen));
        var curByte = 0;
        var len2 = placeHoldersLen > 0 ? validLen - 4 : validLen;
        var i2;
        for (i2 = 0; i2 < len2; i2 += 4) {
          tmp = revLookup[b64.charCodeAt(i2)] << 18 | revLookup[b64.charCodeAt(i2 + 1)] << 12 | revLookup[b64.charCodeAt(i2 + 2)] << 6 | revLookup[b64.charCodeAt(i2 + 3)];
          arr[curByte++] = tmp >> 16 & 255;
          arr[curByte++] = tmp >> 8 & 255;
          arr[curByte++] = tmp & 255;
        }
        if (placeHoldersLen === 2) {
          tmp = revLookup[b64.charCodeAt(i2)] << 2 | revLookup[b64.charCodeAt(i2 + 1)] >> 4;
          arr[curByte++] = tmp & 255;
        }
        if (placeHoldersLen === 1) {
          tmp = revLookup[b64.charCodeAt(i2)] << 10 | revLookup[b64.charCodeAt(i2 + 1)] << 4 | revLookup[b64.charCodeAt(i2 + 2)] >> 2;
          arr[curByte++] = tmp >> 8 & 255;
          arr[curByte++] = tmp & 255;
        }
        return arr;
      }
      function tripletToBase64(num) {
        return lookup[num >> 18 & 63] + lookup[num >> 12 & 63] + lookup[num >> 6 & 63] + lookup[num & 63];
      }
      function encodeChunk(uint8, start, end) {
        var tmp;
        var output = [];
        for (var i2 = start; i2 < end; i2 += 3) {
          tmp = (uint8[i2] << 16 & 16711680) + (uint8[i2 + 1] << 8 & 65280) + (uint8[i2 + 2] & 255);
          output.push(tripletToBase64(tmp));
        }
        return output.join("");
      }
      function fromByteArray(uint8) {
        var tmp;
        var len2 = uint8.length;
        var extraBytes = len2 % 3;
        var parts = [];
        var maxChunkLength = 16383;
        for (var i2 = 0, len22 = len2 - extraBytes; i2 < len22; i2 += maxChunkLength) {
          parts.push(encodeChunk(uint8, i2, i2 + maxChunkLength > len22 ? len22 : i2 + maxChunkLength));
        }
        if (extraBytes === 1) {
          tmp = uint8[len2 - 1];
          parts.push(
            lookup[tmp >> 2] + lookup[tmp << 4 & 63] + "=="
          );
        } else if (extraBytes === 2) {
          tmp = (uint8[len2 - 2] << 8) + uint8[len2 - 1];
          parts.push(
            lookup[tmp >> 10] + lookup[tmp >> 4 & 63] + lookup[tmp << 2 & 63] + "="
          );
        }
        return parts.join("");
      }
    }
  });

  // node_modules/ieee754/index.js
  var require_ieee754 = __commonJS({
    "node_modules/ieee754/index.js"(exports) {
      exports.read = function(buffer, offset, isLE, mLen, nBytes) {
        var e, m;
        var eLen = nBytes * 8 - mLen - 1;
        var eMax = (1 << eLen) - 1;
        var eBias = eMax >> 1;
        var nBits = -7;
        var i = isLE ? nBytes - 1 : 0;
        var d = isLE ? -1 : 1;
        var s = buffer[offset + i];
        i += d;
        e = s & (1 << -nBits) - 1;
        s >>= -nBits;
        nBits += eLen;
        for (; nBits > 0; e = e * 256 + buffer[offset + i], i += d, nBits -= 8) {
        }
        m = e & (1 << -nBits) - 1;
        e >>= -nBits;
        nBits += mLen;
        for (; nBits > 0; m = m * 256 + buffer[offset + i], i += d, nBits -= 8) {
        }
        if (e === 0) {
          e = 1 - eBias;
        } else if (e === eMax) {
          return m ? NaN : (s ? -1 : 1) * Infinity;
        } else {
          m = m + Math.pow(2, mLen);
          e = e - eBias;
        }
        return (s ? -1 : 1) * m * Math.pow(2, e - mLen);
      };
      exports.write = function(buffer, value, offset, isLE, mLen, nBytes) {
        var e, m, c;
        var eLen = nBytes * 8 - mLen - 1;
        var eMax = (1 << eLen) - 1;
        var eBias = eMax >> 1;
        var rt = mLen === 23 ? Math.pow(2, -24) - Math.pow(2, -77) : 0;
        var i = isLE ? 0 : nBytes - 1;
        var d = isLE ? 1 : -1;
        var s = value < 0 || value === 0 && 1 / value < 0 ? 1 : 0;
        value = Math.abs(value);
        if (isNaN(value) || value === Infinity) {
          m = isNaN(value) ? 1 : 0;
          e = eMax;
        } else {
          e = Math.floor(Math.log(value) / Math.LN2);
          if (value * (c = Math.pow(2, -e)) < 1) {
            e--;
            c *= 2;
          }
          if (e + eBias >= 1) {
            value += rt / c;
          } else {
            value += rt * Math.pow(2, 1 - eBias);
          }
          if (value * c >= 2) {
            e++;
            c /= 2;
          }
          if (e + eBias >= eMax) {
            m = 0;
            e = eMax;
          } else if (e + eBias >= 1) {
            m = (value * c - 1) * Math.pow(2, mLen);
            e = e + eBias;
          } else {
            m = value * Math.pow(2, eBias - 1) * Math.pow(2, mLen);
            e = 0;
          }
        }
        for (; mLen >= 8; buffer[offset + i] = m & 255, i += d, m /= 256, mLen -= 8) {
        }
        e = e << mLen | m;
        eLen += mLen;
        for (; eLen > 0; buffer[offset + i] = e & 255, i += d, e /= 256, eLen -= 8) {
        }
        buffer[offset + i - d] |= s * 128;
      };
    }
  });

  // node_modules/buffer/index.js
  var require_buffer = __commonJS({
    "node_modules/buffer/index.js"(exports) {
      "use strict";
      var base64 = require_base64_js();
      var ieee754 = require_ieee754();
      var customInspectSymbol = typeof Symbol === "function" && typeof Symbol["for"] === "function" ? Symbol["for"]("nodejs.util.inspect.custom") : null;
      exports.Buffer = Buffer2;
      exports.SlowBuffer = SlowBuffer;
      exports.INSPECT_MAX_BYTES = 50;
      var K_MAX_LENGTH = 2147483647;
      exports.kMaxLength = K_MAX_LENGTH;
      Buffer2.TYPED_ARRAY_SUPPORT = typedArraySupport();
      if (!Buffer2.TYPED_ARRAY_SUPPORT && typeof console !== "undefined" && typeof console.error === "function") {
        console.error(
          "This browser lacks typed array (Uint8Array) support which is required by `buffer` v5.x. Use `buffer` v4.x if you require old browser support."
        );
      }
      function typedArraySupport() {
        try {
          const arr = new Uint8Array(1);
          const proto = { foo: function() {
            return 42;
          } };
          Object.setPrototypeOf(proto, Uint8Array.prototype);
          Object.setPrototypeOf(arr, proto);
          return arr.foo() === 42;
        } catch (e) {
          return false;
        }
      }
      Object.defineProperty(Buffer2.prototype, "parent", {
        enumerable: true,
        get: function() {
          if (!Buffer2.isBuffer(this)) return void 0;
          return this.buffer;
        }
      });
      Object.defineProperty(Buffer2.prototype, "offset", {
        enumerable: true,
        get: function() {
          if (!Buffer2.isBuffer(this)) return void 0;
          return this.byteOffset;
        }
      });
      function createBuffer(length) {
        if (length > K_MAX_LENGTH) {
          throw new RangeError('The value "' + length + '" is invalid for option "size"');
        }
        const buf = new Uint8Array(length);
        Object.setPrototypeOf(buf, Buffer2.prototype);
        return buf;
      }
      function Buffer2(arg, encodingOrOffset, length) {
        if (typeof arg === "number") {
          if (typeof encodingOrOffset === "string") {
            throw new TypeError(
              'The "string" argument must be of type string. Received type number'
            );
          }
          return allocUnsafe(arg);
        }
        return from(arg, encodingOrOffset, length);
      }
      Buffer2.poolSize = 8192;
      function from(value, encodingOrOffset, length) {
        if (typeof value === "string") {
          return fromString(value, encodingOrOffset);
        }
        if (ArrayBuffer.isView(value)) {
          return fromArrayView(value);
        }
        if (value == null) {
          throw new TypeError(
            "The first argument must be one of type string, Buffer, ArrayBuffer, Array, or Array-like Object. Received type " + typeof value
          );
        }
        if (isInstance(value, ArrayBuffer) || value && isInstance(value.buffer, ArrayBuffer)) {
          return fromArrayBuffer(value, encodingOrOffset, length);
        }
        if (typeof SharedArrayBuffer !== "undefined" && (isInstance(value, SharedArrayBuffer) || value && isInstance(value.buffer, SharedArrayBuffer))) {
          return fromArrayBuffer(value, encodingOrOffset, length);
        }
        if (typeof value === "number") {
          throw new TypeError(
            'The "value" argument must not be of type number. Received type number'
          );
        }
        const valueOf = value.valueOf && value.valueOf();
        if (valueOf != null && valueOf !== value) {
          return Buffer2.from(valueOf, encodingOrOffset, length);
        }
        const b = fromObject(value);
        if (b) return b;
        if (typeof Symbol !== "undefined" && Symbol.toPrimitive != null && typeof value[Symbol.toPrimitive] === "function") {
          return Buffer2.from(value[Symbol.toPrimitive]("string"), encodingOrOffset, length);
        }
        throw new TypeError(
          "The first argument must be one of type string, Buffer, ArrayBuffer, Array, or Array-like Object. Received type " + typeof value
        );
      }
      Buffer2.from = function(value, encodingOrOffset, length) {
        return from(value, encodingOrOffset, length);
      };
      Object.setPrototypeOf(Buffer2.prototype, Uint8Array.prototype);
      Object.setPrototypeOf(Buffer2, Uint8Array);
      function assertSize(size) {
        if (typeof size !== "number") {
          throw new TypeError('"size" argument must be of type number');
        } else if (size < 0) {
          throw new RangeError('The value "' + size + '" is invalid for option "size"');
        }
      }
      function alloc(size, fill, encoding) {
        assertSize(size);
        if (size <= 0) {
          return createBuffer(size);
        }
        if (fill !== void 0) {
          return typeof encoding === "string" ? createBuffer(size).fill(fill, encoding) : createBuffer(size).fill(fill);
        }
        return createBuffer(size);
      }
      Buffer2.alloc = function(size, fill, encoding) {
        return alloc(size, fill, encoding);
      };
      function allocUnsafe(size) {
        assertSize(size);
        return createBuffer(size < 0 ? 0 : checked(size) | 0);
      }
      Buffer2.allocUnsafe = function(size) {
        return allocUnsafe(size);
      };
      Buffer2.allocUnsafeSlow = function(size) {
        return allocUnsafe(size);
      };
      function fromString(string, encoding) {
        if (typeof encoding !== "string" || encoding === "") {
          encoding = "utf8";
        }
        if (!Buffer2.isEncoding(encoding)) {
          throw new TypeError("Unknown encoding: " + encoding);
        }
        const length = byteLength(string, encoding) | 0;
        let buf = createBuffer(length);
        const actual = buf.write(string, encoding);
        if (actual !== length) {
          buf = buf.slice(0, actual);
        }
        return buf;
      }
      function fromArrayLike(array) {
        const length = array.length < 0 ? 0 : checked(array.length) | 0;
        const buf = createBuffer(length);
        for (let i = 0; i < length; i += 1) {
          buf[i] = array[i] & 255;
        }
        return buf;
      }
      function fromArrayView(arrayView) {
        if (isInstance(arrayView, Uint8Array)) {
          const copy = new Uint8Array(arrayView);
          return fromArrayBuffer(copy.buffer, copy.byteOffset, copy.byteLength);
        }
        return fromArrayLike(arrayView);
      }
      function fromArrayBuffer(array, byteOffset, length) {
        if (byteOffset < 0 || array.byteLength < byteOffset) {
          throw new RangeError('"offset" is outside of buffer bounds');
        }
        if (array.byteLength < byteOffset + (length || 0)) {
          throw new RangeError('"length" is outside of buffer bounds');
        }
        let buf;
        if (byteOffset === void 0 && length === void 0) {
          buf = new Uint8Array(array);
        } else if (length === void 0) {
          buf = new Uint8Array(array, byteOffset);
        } else {
          buf = new Uint8Array(array, byteOffset, length);
        }
        Object.setPrototypeOf(buf, Buffer2.prototype);
        return buf;
      }
      function fromObject(obj) {
        if (Buffer2.isBuffer(obj)) {
          const len = checked(obj.length) | 0;
          const buf = createBuffer(len);
          if (buf.length === 0) {
            return buf;
          }
          obj.copy(buf, 0, 0, len);
          return buf;
        }
        if (obj.length !== void 0) {
          if (typeof obj.length !== "number" || numberIsNaN(obj.length)) {
            return createBuffer(0);
          }
          return fromArrayLike(obj);
        }
        if (obj.type === "Buffer" && Array.isArray(obj.data)) {
          return fromArrayLike(obj.data);
        }
      }
      function checked(length) {
        if (length >= K_MAX_LENGTH) {
          throw new RangeError("Attempt to allocate Buffer larger than maximum size: 0x" + K_MAX_LENGTH.toString(16) + " bytes");
        }
        return length | 0;
      }
      function SlowBuffer(length) {
        if (+length != length) {
          length = 0;
        }
        return Buffer2.alloc(+length);
      }
      Buffer2.isBuffer = function isBuffer(b) {
        return b != null && b._isBuffer === true && b !== Buffer2.prototype;
      };
      Buffer2.compare = function compare(a, b) {
        if (isInstance(a, Uint8Array)) a = Buffer2.from(a, a.offset, a.byteLength);
        if (isInstance(b, Uint8Array)) b = Buffer2.from(b, b.offset, b.byteLength);
        if (!Buffer2.isBuffer(a) || !Buffer2.isBuffer(b)) {
          throw new TypeError(
            'The "buf1", "buf2" arguments must be one of type Buffer or Uint8Array'
          );
        }
        if (a === b) return 0;
        let x = a.length;
        let y = b.length;
        for (let i = 0, len = Math.min(x, y); i < len; ++i) {
          if (a[i] !== b[i]) {
            x = a[i];
            y = b[i];
            break;
          }
        }
        if (x < y) return -1;
        if (y < x) return 1;
        return 0;
      };
      Buffer2.isEncoding = function isEncoding(encoding) {
        switch (String(encoding).toLowerCase()) {
          case "hex":
          case "utf8":
          case "utf-8":
          case "ascii":
          case "latin1":
          case "binary":
          case "base64":
          case "ucs2":
          case "ucs-2":
          case "utf16le":
          case "utf-16le":
            return true;
          default:
            return false;
        }
      };
      Buffer2.concat = function concat(list, length) {
        if (!Array.isArray(list)) {
          throw new TypeError('"list" argument must be an Array of Buffers');
        }
        if (list.length === 0) {
          return Buffer2.alloc(0);
        }
        let i;
        if (length === void 0) {
          length = 0;
          for (i = 0; i < list.length; ++i) {
            length += list[i].length;
          }
        }
        const buffer = Buffer2.allocUnsafe(length);
        let pos = 0;
        for (i = 0; i < list.length; ++i) {
          let buf = list[i];
          if (isInstance(buf, Uint8Array)) {
            if (pos + buf.length > buffer.length) {
              if (!Buffer2.isBuffer(buf)) buf = Buffer2.from(buf);
              buf.copy(buffer, pos);
            } else {
              Uint8Array.prototype.set.call(
                buffer,
                buf,
                pos
              );
            }
          } else if (!Buffer2.isBuffer(buf)) {
            throw new TypeError('"list" argument must be an Array of Buffers');
          } else {
            buf.copy(buffer, pos);
          }
          pos += buf.length;
        }
        return buffer;
      };
      function byteLength(string, encoding) {
        if (Buffer2.isBuffer(string)) {
          return string.length;
        }
        if (ArrayBuffer.isView(string) || isInstance(string, ArrayBuffer)) {
          return string.byteLength;
        }
        if (typeof string !== "string") {
          throw new TypeError(
            'The "string" argument must be one of type string, Buffer, or ArrayBuffer. Received type ' + typeof string
          );
        }
        const len = string.length;
        const mustMatch = arguments.length > 2 && arguments[2] === true;
        if (!mustMatch && len === 0) return 0;
        let loweredCase = false;
        for (; ; ) {
          switch (encoding) {
            case "ascii":
            case "latin1":
            case "binary":
              return len;
            case "utf8":
            case "utf-8":
              return utf8ToBytes(string).length;
            case "ucs2":
            case "ucs-2":
            case "utf16le":
            case "utf-16le":
              return len * 2;
            case "hex":
              return len >>> 1;
            case "base64":
              return base64ToBytes(string).length;
            default:
              if (loweredCase) {
                return mustMatch ? -1 : utf8ToBytes(string).length;
              }
              encoding = ("" + encoding).toLowerCase();
              loweredCase = true;
          }
        }
      }
      Buffer2.byteLength = byteLength;
      function slowToString(encoding, start, end) {
        let loweredCase = false;
        if (start === void 0 || start < 0) {
          start = 0;
        }
        if (start > this.length) {
          return "";
        }
        if (end === void 0 || end > this.length) {
          end = this.length;
        }
        if (end <= 0) {
          return "";
        }
        end >>>= 0;
        start >>>= 0;
        if (end <= start) {
          return "";
        }
        if (!encoding) encoding = "utf8";
        while (true) {
          switch (encoding) {
            case "hex":
              return hexSlice(this, start, end);
            case "utf8":
            case "utf-8":
              return utf8Slice(this, start, end);
            case "ascii":
              return asciiSlice(this, start, end);
            case "latin1":
            case "binary":
              return latin1Slice(this, start, end);
            case "base64":
              return base64Slice(this, start, end);
            case "ucs2":
            case "ucs-2":
            case "utf16le":
            case "utf-16le":
              return utf16leSlice(this, start, end);
            default:
              if (loweredCase) throw new TypeError("Unknown encoding: " + encoding);
              encoding = (encoding + "").toLowerCase();
              loweredCase = true;
          }
        }
      }
      Buffer2.prototype._isBuffer = true;
      function swap(b, n, m) {
        const i = b[n];
        b[n] = b[m];
        b[m] = i;
      }
      Buffer2.prototype.swap16 = function swap16() {
        const len = this.length;
        if (len % 2 !== 0) {
          throw new RangeError("Buffer size must be a multiple of 16-bits");
        }
        for (let i = 0; i < len; i += 2) {
          swap(this, i, i + 1);
        }
        return this;
      };
      Buffer2.prototype.swap32 = function swap32() {
        const len = this.length;
        if (len % 4 !== 0) {
          throw new RangeError("Buffer size must be a multiple of 32-bits");
        }
        for (let i = 0; i < len; i += 4) {
          swap(this, i, i + 3);
          swap(this, i + 1, i + 2);
        }
        return this;
      };
      Buffer2.prototype.swap64 = function swap64() {
        const len = this.length;
        if (len % 8 !== 0) {
          throw new RangeError("Buffer size must be a multiple of 64-bits");
        }
        for (let i = 0; i < len; i += 8) {
          swap(this, i, i + 7);
          swap(this, i + 1, i + 6);
          swap(this, i + 2, i + 5);
          swap(this, i + 3, i + 4);
        }
        return this;
      };
      Buffer2.prototype.toString = function toString() {
        const length = this.length;
        if (length === 0) return "";
        if (arguments.length === 0) return utf8Slice(this, 0, length);
        return slowToString.apply(this, arguments);
      };
      Buffer2.prototype.toLocaleString = Buffer2.prototype.toString;
      Buffer2.prototype.equals = function equals(b) {
        if (!Buffer2.isBuffer(b)) throw new TypeError("Argument must be a Buffer");
        if (this === b) return true;
        return Buffer2.compare(this, b) === 0;
      };
      Buffer2.prototype.inspect = function inspect() {
        let str = "";
        const max = exports.INSPECT_MAX_BYTES;
        str = this.toString("hex", 0, max).replace(/(.{2})/g, "$1 ").trim();
        if (this.length > max) str += " ... ";
        return "<Buffer " + str + ">";
      };
      if (customInspectSymbol) {
        Buffer2.prototype[customInspectSymbol] = Buffer2.prototype.inspect;
      }
      Buffer2.prototype.compare = function compare(target, start, end, thisStart, thisEnd) {
        if (isInstance(target, Uint8Array)) {
          target = Buffer2.from(target, target.offset, target.byteLength);
        }
        if (!Buffer2.isBuffer(target)) {
          throw new TypeError(
            'The "target" argument must be one of type Buffer or Uint8Array. Received type ' + typeof target
          );
        }
        if (start === void 0) {
          start = 0;
        }
        if (end === void 0) {
          end = target ? target.length : 0;
        }
        if (thisStart === void 0) {
          thisStart = 0;
        }
        if (thisEnd === void 0) {
          thisEnd = this.length;
        }
        if (start < 0 || end > target.length || thisStart < 0 || thisEnd > this.length) {
          throw new RangeError("out of range index");
        }
        if (thisStart >= thisEnd && start >= end) {
          return 0;
        }
        if (thisStart >= thisEnd) {
          return -1;
        }
        if (start >= end) {
          return 1;
        }
        start >>>= 0;
        end >>>= 0;
        thisStart >>>= 0;
        thisEnd >>>= 0;
        if (this === target) return 0;
        let x = thisEnd - thisStart;
        let y = end - start;
        const len = Math.min(x, y);
        const thisCopy = this.slice(thisStart, thisEnd);
        const targetCopy = target.slice(start, end);
        for (let i = 0; i < len; ++i) {
          if (thisCopy[i] !== targetCopy[i]) {
            x = thisCopy[i];
            y = targetCopy[i];
            break;
          }
        }
        if (x < y) return -1;
        if (y < x) return 1;
        return 0;
      };
      function bidirectionalIndexOf(buffer, val, byteOffset, encoding, dir) {
        if (buffer.length === 0) return -1;
        if (typeof byteOffset === "string") {
          encoding = byteOffset;
          byteOffset = 0;
        } else if (byteOffset > 2147483647) {
          byteOffset = 2147483647;
        } else if (byteOffset < -2147483648) {
          byteOffset = -2147483648;
        }
        byteOffset = +byteOffset;
        if (numberIsNaN(byteOffset)) {
          byteOffset = dir ? 0 : buffer.length - 1;
        }
        if (byteOffset < 0) byteOffset = buffer.length + byteOffset;
        if (byteOffset >= buffer.length) {
          if (dir) return -1;
          else byteOffset = buffer.length - 1;
        } else if (byteOffset < 0) {
          if (dir) byteOffset = 0;
          else return -1;
        }
        if (typeof val === "string") {
          val = Buffer2.from(val, encoding);
        }
        if (Buffer2.isBuffer(val)) {
          if (val.length === 0) {
            return -1;
          }
          return arrayIndexOf(buffer, val, byteOffset, encoding, dir);
        } else if (typeof val === "number") {
          val = val & 255;
          if (typeof Uint8Array.prototype.indexOf === "function") {
            if (dir) {
              return Uint8Array.prototype.indexOf.call(buffer, val, byteOffset);
            } else {
              return Uint8Array.prototype.lastIndexOf.call(buffer, val, byteOffset);
            }
          }
          return arrayIndexOf(buffer, [val], byteOffset, encoding, dir);
        }
        throw new TypeError("val must be string, number or Buffer");
      }
      function arrayIndexOf(arr, val, byteOffset, encoding, dir) {
        let indexSize = 1;
        let arrLength = arr.length;
        let valLength = val.length;
        if (encoding !== void 0) {
          encoding = String(encoding).toLowerCase();
          if (encoding === "ucs2" || encoding === "ucs-2" || encoding === "utf16le" || encoding === "utf-16le") {
            if (arr.length < 2 || val.length < 2) {
              return -1;
            }
            indexSize = 2;
            arrLength /= 2;
            valLength /= 2;
            byteOffset /= 2;
          }
        }
        function read(buf, i2) {
          if (indexSize === 1) {
            return buf[i2];
          } else {
            return buf.readUInt16BE(i2 * indexSize);
          }
        }
        let i;
        if (dir) {
          let foundIndex = -1;
          for (i = byteOffset; i < arrLength; i++) {
            if (read(arr, i) === read(val, foundIndex === -1 ? 0 : i - foundIndex)) {
              if (foundIndex === -1) foundIndex = i;
              if (i - foundIndex + 1 === valLength) return foundIndex * indexSize;
            } else {
              if (foundIndex !== -1) i -= i - foundIndex;
              foundIndex = -1;
            }
          }
        } else {
          if (byteOffset + valLength > arrLength) byteOffset = arrLength - valLength;
          for (i = byteOffset; i >= 0; i--) {
            let found = true;
            for (let j = 0; j < valLength; j++) {
              if (read(arr, i + j) !== read(val, j)) {
                found = false;
                break;
              }
            }
            if (found) return i;
          }
        }
        return -1;
      }
      Buffer2.prototype.includes = function includes(val, byteOffset, encoding) {
        return this.indexOf(val, byteOffset, encoding) !== -1;
      };
      Buffer2.prototype.indexOf = function indexOf(val, byteOffset, encoding) {
        return bidirectionalIndexOf(this, val, byteOffset, encoding, true);
      };
      Buffer2.prototype.lastIndexOf = function lastIndexOf(val, byteOffset, encoding) {
        return bidirectionalIndexOf(this, val, byteOffset, encoding, false);
      };
      function hexWrite(buf, string, offset, length) {
        offset = Number(offset) || 0;
        const remaining = buf.length - offset;
        if (!length) {
          length = remaining;
        } else {
          length = Number(length);
          if (length > remaining) {
            length = remaining;
          }
        }
        const strLen = string.length;
        if (length > strLen / 2) {
          length = strLen / 2;
        }
        let i;
        for (i = 0; i < length; ++i) {
          const parsed = parseInt(string.substr(i * 2, 2), 16);
          if (numberIsNaN(parsed)) return i;
          buf[offset + i] = parsed;
        }
        return i;
      }
      function utf8Write(buf, string, offset, length) {
        return blitBuffer(utf8ToBytes(string, buf.length - offset), buf, offset, length);
      }
      function asciiWrite(buf, string, offset, length) {
        return blitBuffer(asciiToBytes(string), buf, offset, length);
      }
      function base64Write(buf, string, offset, length) {
        return blitBuffer(base64ToBytes(string), buf, offset, length);
      }
      function ucs2Write(buf, string, offset, length) {
        return blitBuffer(utf16leToBytes(string, buf.length - offset), buf, offset, length);
      }
      Buffer2.prototype.write = function write(string, offset, length, encoding) {
        if (offset === void 0) {
          encoding = "utf8";
          length = this.length;
          offset = 0;
        } else if (length === void 0 && typeof offset === "string") {
          encoding = offset;
          length = this.length;
          offset = 0;
        } else if (isFinite(offset)) {
          offset = offset >>> 0;
          if (isFinite(length)) {
            length = length >>> 0;
            if (encoding === void 0) encoding = "utf8";
          } else {
            encoding = length;
            length = void 0;
          }
        } else {
          throw new Error(
            "Buffer.write(string, encoding, offset[, length]) is no longer supported"
          );
        }
        const remaining = this.length - offset;
        if (length === void 0 || length > remaining) length = remaining;
        if (string.length > 0 && (length < 0 || offset < 0) || offset > this.length) {
          throw new RangeError("Attempt to write outside buffer bounds");
        }
        if (!encoding) encoding = "utf8";
        let loweredCase = false;
        for (; ; ) {
          switch (encoding) {
            case "hex":
              return hexWrite(this, string, offset, length);
            case "utf8":
            case "utf-8":
              return utf8Write(this, string, offset, length);
            case "ascii":
            case "latin1":
            case "binary":
              return asciiWrite(this, string, offset, length);
            case "base64":
              return base64Write(this, string, offset, length);
            case "ucs2":
            case "ucs-2":
            case "utf16le":
            case "utf-16le":
              return ucs2Write(this, string, offset, length);
            default:
              if (loweredCase) throw new TypeError("Unknown encoding: " + encoding);
              encoding = ("" + encoding).toLowerCase();
              loweredCase = true;
          }
        }
      };
      Buffer2.prototype.toJSON = function toJSON() {
        return {
          type: "Buffer",
          data: Array.prototype.slice.call(this._arr || this, 0)
        };
      };
      function base64Slice(buf, start, end) {
        if (start === 0 && end === buf.length) {
          return base64.fromByteArray(buf);
        } else {
          return base64.fromByteArray(buf.slice(start, end));
        }
      }
      function utf8Slice(buf, start, end) {
        end = Math.min(buf.length, end);
        const res = [];
        let i = start;
        while (i < end) {
          const firstByte = buf[i];
          let codePoint = null;
          let bytesPerSequence = firstByte > 239 ? 4 : firstByte > 223 ? 3 : firstByte > 191 ? 2 : 1;
          if (i + bytesPerSequence <= end) {
            let secondByte, thirdByte, fourthByte, tempCodePoint;
            switch (bytesPerSequence) {
              case 1:
                if (firstByte < 128) {
                  codePoint = firstByte;
                }
                break;
              case 2:
                secondByte = buf[i + 1];
                if ((secondByte & 192) === 128) {
                  tempCodePoint = (firstByte & 31) << 6 | secondByte & 63;
                  if (tempCodePoint > 127) {
                    codePoint = tempCodePoint;
                  }
                }
                break;
              case 3:
                secondByte = buf[i + 1];
                thirdByte = buf[i + 2];
                if ((secondByte & 192) === 128 && (thirdByte & 192) === 128) {
                  tempCodePoint = (firstByte & 15) << 12 | (secondByte & 63) << 6 | thirdByte & 63;
                  if (tempCodePoint > 2047 && (tempCodePoint < 55296 || tempCodePoint > 57343)) {
                    codePoint = tempCodePoint;
                  }
                }
                break;
              case 4:
                secondByte = buf[i + 1];
                thirdByte = buf[i + 2];
                fourthByte = buf[i + 3];
                if ((secondByte & 192) === 128 && (thirdByte & 192) === 128 && (fourthByte & 192) === 128) {
                  tempCodePoint = (firstByte & 15) << 18 | (secondByte & 63) << 12 | (thirdByte & 63) << 6 | fourthByte & 63;
                  if (tempCodePoint > 65535 && tempCodePoint < 1114112) {
                    codePoint = tempCodePoint;
                  }
                }
            }
          }
          if (codePoint === null) {
            codePoint = 65533;
            bytesPerSequence = 1;
          } else if (codePoint > 65535) {
            codePoint -= 65536;
            res.push(codePoint >>> 10 & 1023 | 55296);
            codePoint = 56320 | codePoint & 1023;
          }
          res.push(codePoint);
          i += bytesPerSequence;
        }
        return decodeCodePointsArray(res);
      }
      var MAX_ARGUMENTS_LENGTH = 4096;
      function decodeCodePointsArray(codePoints) {
        const len = codePoints.length;
        if (len <= MAX_ARGUMENTS_LENGTH) {
          return String.fromCharCode.apply(String, codePoints);
        }
        let res = "";
        let i = 0;
        while (i < len) {
          res += String.fromCharCode.apply(
            String,
            codePoints.slice(i, i += MAX_ARGUMENTS_LENGTH)
          );
        }
        return res;
      }
      function asciiSlice(buf, start, end) {
        let ret = "";
        end = Math.min(buf.length, end);
        for (let i = start; i < end; ++i) {
          ret += String.fromCharCode(buf[i] & 127);
        }
        return ret;
      }
      function latin1Slice(buf, start, end) {
        let ret = "";
        end = Math.min(buf.length, end);
        for (let i = start; i < end; ++i) {
          ret += String.fromCharCode(buf[i]);
        }
        return ret;
      }
      function hexSlice(buf, start, end) {
        const len = buf.length;
        if (!start || start < 0) start = 0;
        if (!end || end < 0 || end > len) end = len;
        let out = "";
        for (let i = start; i < end; ++i) {
          out += hexSliceLookupTable[buf[i]];
        }
        return out;
      }
      function utf16leSlice(buf, start, end) {
        const bytes = buf.slice(start, end);
        let res = "";
        for (let i = 0; i < bytes.length - 1; i += 2) {
          res += String.fromCharCode(bytes[i] + bytes[i + 1] * 256);
        }
        return res;
      }
      Buffer2.prototype.slice = function slice(start, end) {
        const len = this.length;
        start = ~~start;
        end = end === void 0 ? len : ~~end;
        if (start < 0) {
          start += len;
          if (start < 0) start = 0;
        } else if (start > len) {
          start = len;
        }
        if (end < 0) {
          end += len;
          if (end < 0) end = 0;
        } else if (end > len) {
          end = len;
        }
        if (end < start) end = start;
        const newBuf = this.subarray(start, end);
        Object.setPrototypeOf(newBuf, Buffer2.prototype);
        return newBuf;
      };
      function checkOffset(offset, ext, length) {
        if (offset % 1 !== 0 || offset < 0) throw new RangeError("offset is not uint");
        if (offset + ext > length) throw new RangeError("Trying to access beyond buffer length");
      }
      Buffer2.prototype.readUintLE = Buffer2.prototype.readUIntLE = function readUIntLE(offset, byteLength2, noAssert) {
        offset = offset >>> 0;
        byteLength2 = byteLength2 >>> 0;
        if (!noAssert) checkOffset(offset, byteLength2, this.length);
        let val = this[offset];
        let mul = 1;
        let i = 0;
        while (++i < byteLength2 && (mul *= 256)) {
          val += this[offset + i] * mul;
        }
        return val;
      };
      Buffer2.prototype.readUintBE = Buffer2.prototype.readUIntBE = function readUIntBE(offset, byteLength2, noAssert) {
        offset = offset >>> 0;
        byteLength2 = byteLength2 >>> 0;
        if (!noAssert) {
          checkOffset(offset, byteLength2, this.length);
        }
        let val = this[offset + --byteLength2];
        let mul = 1;
        while (byteLength2 > 0 && (mul *= 256)) {
          val += this[offset + --byteLength2] * mul;
        }
        return val;
      };
      Buffer2.prototype.readUint8 = Buffer2.prototype.readUInt8 = function readUInt8(offset, noAssert) {
        offset = offset >>> 0;
        if (!noAssert) checkOffset(offset, 1, this.length);
        return this[offset];
      };
      Buffer2.prototype.readUint16LE = Buffer2.prototype.readUInt16LE = function readUInt16LE(offset, noAssert) {
        offset = offset >>> 0;
        if (!noAssert) checkOffset(offset, 2, this.length);
        return this[offset] | this[offset + 1] << 8;
      };
      Buffer2.prototype.readUint16BE = Buffer2.prototype.readUInt16BE = function readUInt16BE(offset, noAssert) {
        offset = offset >>> 0;
        if (!noAssert) checkOffset(offset, 2, this.length);
        return this[offset] << 8 | this[offset + 1];
      };
      Buffer2.prototype.readUint32LE = Buffer2.prototype.readUInt32LE = function readUInt32LE(offset, noAssert) {
        offset = offset >>> 0;
        if (!noAssert) checkOffset(offset, 4, this.length);
        return (this[offset] | this[offset + 1] << 8 | this[offset + 2] << 16) + this[offset + 3] * 16777216;
      };
      Buffer2.prototype.readUint32BE = Buffer2.prototype.readUInt32BE = function readUInt32BE(offset, noAssert) {
        offset = offset >>> 0;
        if (!noAssert) checkOffset(offset, 4, this.length);
        return this[offset] * 16777216 + (this[offset + 1] << 16 | this[offset + 2] << 8 | this[offset + 3]);
      };
      Buffer2.prototype.readBigUInt64LE = defineBigIntMethod(function readBigUInt64LE(offset) {
        offset = offset >>> 0;
        validateNumber(offset, "offset");
        const first = this[offset];
        const last = this[offset + 7];
        if (first === void 0 || last === void 0) {
          boundsError(offset, this.length - 8);
        }
        const lo = first + this[++offset] * 2 ** 8 + this[++offset] * 2 ** 16 + this[++offset] * 2 ** 24;
        const hi = this[++offset] + this[++offset] * 2 ** 8 + this[++offset] * 2 ** 16 + last * 2 ** 24;
        return BigInt(lo) + (BigInt(hi) << BigInt(32));
      });
      Buffer2.prototype.readBigUInt64BE = defineBigIntMethod(function readBigUInt64BE(offset) {
        offset = offset >>> 0;
        validateNumber(offset, "offset");
        const first = this[offset];
        const last = this[offset + 7];
        if (first === void 0 || last === void 0) {
          boundsError(offset, this.length - 8);
        }
        const hi = first * 2 ** 24 + this[++offset] * 2 ** 16 + this[++offset] * 2 ** 8 + this[++offset];
        const lo = this[++offset] * 2 ** 24 + this[++offset] * 2 ** 16 + this[++offset] * 2 ** 8 + last;
        return (BigInt(hi) << BigInt(32)) + BigInt(lo);
      });
      Buffer2.prototype.readIntLE = function readIntLE(offset, byteLength2, noAssert) {
        offset = offset >>> 0;
        byteLength2 = byteLength2 >>> 0;
        if (!noAssert) checkOffset(offset, byteLength2, this.length);
        let val = this[offset];
        let mul = 1;
        let i = 0;
        while (++i < byteLength2 && (mul *= 256)) {
          val += this[offset + i] * mul;
        }
        mul *= 128;
        if (val >= mul) val -= Math.pow(2, 8 * byteLength2);
        return val;
      };
      Buffer2.prototype.readIntBE = function readIntBE(offset, byteLength2, noAssert) {
        offset = offset >>> 0;
        byteLength2 = byteLength2 >>> 0;
        if (!noAssert) checkOffset(offset, byteLength2, this.length);
        let i = byteLength2;
        let mul = 1;
        let val = this[offset + --i];
        while (i > 0 && (mul *= 256)) {
          val += this[offset + --i] * mul;
        }
        mul *= 128;
        if (val >= mul) val -= Math.pow(2, 8 * byteLength2);
        return val;
      };
      Buffer2.prototype.readInt8 = function readInt8(offset, noAssert) {
        offset = offset >>> 0;
        if (!noAssert) checkOffset(offset, 1, this.length);
        if (!(this[offset] & 128)) return this[offset];
        return (255 - this[offset] + 1) * -1;
      };
      Buffer2.prototype.readInt16LE = function readInt16LE(offset, noAssert) {
        offset = offset >>> 0;
        if (!noAssert) checkOffset(offset, 2, this.length);
        const val = this[offset] | this[offset + 1] << 8;
        return val & 32768 ? val | 4294901760 : val;
      };
      Buffer2.prototype.readInt16BE = function readInt16BE(offset, noAssert) {
        offset = offset >>> 0;
        if (!noAssert) checkOffset(offset, 2, this.length);
        const val = this[offset + 1] | this[offset] << 8;
        return val & 32768 ? val | 4294901760 : val;
      };
      Buffer2.prototype.readInt32LE = function readInt32LE(offset, noAssert) {
        offset = offset >>> 0;
        if (!noAssert) checkOffset(offset, 4, this.length);
        return this[offset] | this[offset + 1] << 8 | this[offset + 2] << 16 | this[offset + 3] << 24;
      };
      Buffer2.prototype.readInt32BE = function readInt32BE(offset, noAssert) {
        offset = offset >>> 0;
        if (!noAssert) checkOffset(offset, 4, this.length);
        return this[offset] << 24 | this[offset + 1] << 16 | this[offset + 2] << 8 | this[offset + 3];
      };
      Buffer2.prototype.readBigInt64LE = defineBigIntMethod(function readBigInt64LE(offset) {
        offset = offset >>> 0;
        validateNumber(offset, "offset");
        const first = this[offset];
        const last = this[offset + 7];
        if (first === void 0 || last === void 0) {
          boundsError(offset, this.length - 8);
        }
        const val = this[offset + 4] + this[offset + 5] * 2 ** 8 + this[offset + 6] * 2 ** 16 + (last << 24);
        return (BigInt(val) << BigInt(32)) + BigInt(first + this[++offset] * 2 ** 8 + this[++offset] * 2 ** 16 + this[++offset] * 2 ** 24);
      });
      Buffer2.prototype.readBigInt64BE = defineBigIntMethod(function readBigInt64BE(offset) {
        offset = offset >>> 0;
        validateNumber(offset, "offset");
        const first = this[offset];
        const last = this[offset + 7];
        if (first === void 0 || last === void 0) {
          boundsError(offset, this.length - 8);
        }
        const val = (first << 24) + // Overflow
        this[++offset] * 2 ** 16 + this[++offset] * 2 ** 8 + this[++offset];
        return (BigInt(val) << BigInt(32)) + BigInt(this[++offset] * 2 ** 24 + this[++offset] * 2 ** 16 + this[++offset] * 2 ** 8 + last);
      });
      Buffer2.prototype.readFloatLE = function readFloatLE(offset, noAssert) {
        offset = offset >>> 0;
        if (!noAssert) checkOffset(offset, 4, this.length);
        return ieee754.read(this, offset, true, 23, 4);
      };
      Buffer2.prototype.readFloatBE = function readFloatBE(offset, noAssert) {
        offset = offset >>> 0;
        if (!noAssert) checkOffset(offset, 4, this.length);
        return ieee754.read(this, offset, false, 23, 4);
      };
      Buffer2.prototype.readDoubleLE = function readDoubleLE(offset, noAssert) {
        offset = offset >>> 0;
        if (!noAssert) checkOffset(offset, 8, this.length);
        return ieee754.read(this, offset, true, 52, 8);
      };
      Buffer2.prototype.readDoubleBE = function readDoubleBE(offset, noAssert) {
        offset = offset >>> 0;
        if (!noAssert) checkOffset(offset, 8, this.length);
        return ieee754.read(this, offset, false, 52, 8);
      };
      function checkInt(buf, value, offset, ext, max, min) {
        if (!Buffer2.isBuffer(buf)) throw new TypeError('"buffer" argument must be a Buffer instance');
        if (value > max || value < min) throw new RangeError('"value" argument is out of bounds');
        if (offset + ext > buf.length) throw new RangeError("Index out of range");
      }
      Buffer2.prototype.writeUintLE = Buffer2.prototype.writeUIntLE = function writeUIntLE(value, offset, byteLength2, noAssert) {
        value = +value;
        offset = offset >>> 0;
        byteLength2 = byteLength2 >>> 0;
        if (!noAssert) {
          const maxBytes = Math.pow(2, 8 * byteLength2) - 1;
          checkInt(this, value, offset, byteLength2, maxBytes, 0);
        }
        let mul = 1;
        let i = 0;
        this[offset] = value & 255;
        while (++i < byteLength2 && (mul *= 256)) {
          this[offset + i] = value / mul & 255;
        }
        return offset + byteLength2;
      };
      Buffer2.prototype.writeUintBE = Buffer2.prototype.writeUIntBE = function writeUIntBE(value, offset, byteLength2, noAssert) {
        value = +value;
        offset = offset >>> 0;
        byteLength2 = byteLength2 >>> 0;
        if (!noAssert) {
          const maxBytes = Math.pow(2, 8 * byteLength2) - 1;
          checkInt(this, value, offset, byteLength2, maxBytes, 0);
        }
        let i = byteLength2 - 1;
        let mul = 1;
        this[offset + i] = value & 255;
        while (--i >= 0 && (mul *= 256)) {
          this[offset + i] = value / mul & 255;
        }
        return offset + byteLength2;
      };
      Buffer2.prototype.writeUint8 = Buffer2.prototype.writeUInt8 = function writeUInt8(value, offset, noAssert) {
        value = +value;
        offset = offset >>> 0;
        if (!noAssert) checkInt(this, value, offset, 1, 255, 0);
        this[offset] = value & 255;
        return offset + 1;
      };
      Buffer2.prototype.writeUint16LE = Buffer2.prototype.writeUInt16LE = function writeUInt16LE(value, offset, noAssert) {
        value = +value;
        offset = offset >>> 0;
        if (!noAssert) checkInt(this, value, offset, 2, 65535, 0);
        this[offset] = value & 255;
        this[offset + 1] = value >>> 8;
        return offset + 2;
      };
      Buffer2.prototype.writeUint16BE = Buffer2.prototype.writeUInt16BE = function writeUInt16BE(value, offset, noAssert) {
        value = +value;
        offset = offset >>> 0;
        if (!noAssert) checkInt(this, value, offset, 2, 65535, 0);
        this[offset] = value >>> 8;
        this[offset + 1] = value & 255;
        return offset + 2;
      };
      Buffer2.prototype.writeUint32LE = Buffer2.prototype.writeUInt32LE = function writeUInt32LE(value, offset, noAssert) {
        value = +value;
        offset = offset >>> 0;
        if (!noAssert) checkInt(this, value, offset, 4, 4294967295, 0);
        this[offset + 3] = value >>> 24;
        this[offset + 2] = value >>> 16;
        this[offset + 1] = value >>> 8;
        this[offset] = value & 255;
        return offset + 4;
      };
      Buffer2.prototype.writeUint32BE = Buffer2.prototype.writeUInt32BE = function writeUInt32BE(value, offset, noAssert) {
        value = +value;
        offset = offset >>> 0;
        if (!noAssert) checkInt(this, value, offset, 4, 4294967295, 0);
        this[offset] = value >>> 24;
        this[offset + 1] = value >>> 16;
        this[offset + 2] = value >>> 8;
        this[offset + 3] = value & 255;
        return offset + 4;
      };
      function wrtBigUInt64LE(buf, value, offset, min, max) {
        checkIntBI(value, min, max, buf, offset, 7);
        let lo = Number(value & BigInt(4294967295));
        buf[offset++] = lo;
        lo = lo >> 8;
        buf[offset++] = lo;
        lo = lo >> 8;
        buf[offset++] = lo;
        lo = lo >> 8;
        buf[offset++] = lo;
        let hi = Number(value >> BigInt(32) & BigInt(4294967295));
        buf[offset++] = hi;
        hi = hi >> 8;
        buf[offset++] = hi;
        hi = hi >> 8;
        buf[offset++] = hi;
        hi = hi >> 8;
        buf[offset++] = hi;
        return offset;
      }
      function wrtBigUInt64BE(buf, value, offset, min, max) {
        checkIntBI(value, min, max, buf, offset, 7);
        let lo = Number(value & BigInt(4294967295));
        buf[offset + 7] = lo;
        lo = lo >> 8;
        buf[offset + 6] = lo;
        lo = lo >> 8;
        buf[offset + 5] = lo;
        lo = lo >> 8;
        buf[offset + 4] = lo;
        let hi = Number(value >> BigInt(32) & BigInt(4294967295));
        buf[offset + 3] = hi;
        hi = hi >> 8;
        buf[offset + 2] = hi;
        hi = hi >> 8;
        buf[offset + 1] = hi;
        hi = hi >> 8;
        buf[offset] = hi;
        return offset + 8;
      }
      Buffer2.prototype.writeBigUInt64LE = defineBigIntMethod(function writeBigUInt64LE(value, offset = 0) {
        return wrtBigUInt64LE(this, value, offset, BigInt(0), BigInt("0xffffffffffffffff"));
      });
      Buffer2.prototype.writeBigUInt64BE = defineBigIntMethod(function writeBigUInt64BE(value, offset = 0) {
        return wrtBigUInt64BE(this, value, offset, BigInt(0), BigInt("0xffffffffffffffff"));
      });
      Buffer2.prototype.writeIntLE = function writeIntLE(value, offset, byteLength2, noAssert) {
        value = +value;
        offset = offset >>> 0;
        if (!noAssert) {
          const limit = Math.pow(2, 8 * byteLength2 - 1);
          checkInt(this, value, offset, byteLength2, limit - 1, -limit);
        }
        let i = 0;
        let mul = 1;
        let sub = 0;
        this[offset] = value & 255;
        while (++i < byteLength2 && (mul *= 256)) {
          if (value < 0 && sub === 0 && this[offset + i - 1] !== 0) {
            sub = 1;
          }
          this[offset + i] = (value / mul >> 0) - sub & 255;
        }
        return offset + byteLength2;
      };
      Buffer2.prototype.writeIntBE = function writeIntBE(value, offset, byteLength2, noAssert) {
        value = +value;
        offset = offset >>> 0;
        if (!noAssert) {
          const limit = Math.pow(2, 8 * byteLength2 - 1);
          checkInt(this, value, offset, byteLength2, limit - 1, -limit);
        }
        let i = byteLength2 - 1;
        let mul = 1;
        let sub = 0;
        this[offset + i] = value & 255;
        while (--i >= 0 && (mul *= 256)) {
          if (value < 0 && sub === 0 && this[offset + i + 1] !== 0) {
            sub = 1;
          }
          this[offset + i] = (value / mul >> 0) - sub & 255;
        }
        return offset + byteLength2;
      };
      Buffer2.prototype.writeInt8 = function writeInt8(value, offset, noAssert) {
        value = +value;
        offset = offset >>> 0;
        if (!noAssert) checkInt(this, value, offset, 1, 127, -128);
        if (value < 0) value = 255 + value + 1;
        this[offset] = value & 255;
        return offset + 1;
      };
      Buffer2.prototype.writeInt16LE = function writeInt16LE(value, offset, noAssert) {
        value = +value;
        offset = offset >>> 0;
        if (!noAssert) checkInt(this, value, offset, 2, 32767, -32768);
        this[offset] = value & 255;
        this[offset + 1] = value >>> 8;
        return offset + 2;
      };
      Buffer2.prototype.writeInt16BE = function writeInt16BE(value, offset, noAssert) {
        value = +value;
        offset = offset >>> 0;
        if (!noAssert) checkInt(this, value, offset, 2, 32767, -32768);
        this[offset] = value >>> 8;
        this[offset + 1] = value & 255;
        return offset + 2;
      };
      Buffer2.prototype.writeInt32LE = function writeInt32LE(value, offset, noAssert) {
        value = +value;
        offset = offset >>> 0;
        if (!noAssert) checkInt(this, value, offset, 4, 2147483647, -2147483648);
        this[offset] = value & 255;
        this[offset + 1] = value >>> 8;
        this[offset + 2] = value >>> 16;
        this[offset + 3] = value >>> 24;
        return offset + 4;
      };
      Buffer2.prototype.writeInt32BE = function writeInt32BE(value, offset, noAssert) {
        value = +value;
        offset = offset >>> 0;
        if (!noAssert) checkInt(this, value, offset, 4, 2147483647, -2147483648);
        if (value < 0) value = 4294967295 + value + 1;
        this[offset] = value >>> 24;
        this[offset + 1] = value >>> 16;
        this[offset + 2] = value >>> 8;
        this[offset + 3] = value & 255;
        return offset + 4;
      };
      Buffer2.prototype.writeBigInt64LE = defineBigIntMethod(function writeBigInt64LE(value, offset = 0) {
        return wrtBigUInt64LE(this, value, offset, -BigInt("0x8000000000000000"), BigInt("0x7fffffffffffffff"));
      });
      Buffer2.prototype.writeBigInt64BE = defineBigIntMethod(function writeBigInt64BE(value, offset = 0) {
        return wrtBigUInt64BE(this, value, offset, -BigInt("0x8000000000000000"), BigInt("0x7fffffffffffffff"));
      });
      function checkIEEE754(buf, value, offset, ext, max, min) {
        if (offset + ext > buf.length) throw new RangeError("Index out of range");
        if (offset < 0) throw new RangeError("Index out of range");
      }
      function writeFloat(buf, value, offset, littleEndian, noAssert) {
        value = +value;
        offset = offset >>> 0;
        if (!noAssert) {
          checkIEEE754(buf, value, offset, 4, 34028234663852886e22, -34028234663852886e22);
        }
        ieee754.write(buf, value, offset, littleEndian, 23, 4);
        return offset + 4;
      }
      Buffer2.prototype.writeFloatLE = function writeFloatLE(value, offset, noAssert) {
        return writeFloat(this, value, offset, true, noAssert);
      };
      Buffer2.prototype.writeFloatBE = function writeFloatBE(value, offset, noAssert) {
        return writeFloat(this, value, offset, false, noAssert);
      };
      function writeDouble(buf, value, offset, littleEndian, noAssert) {
        value = +value;
        offset = offset >>> 0;
        if (!noAssert) {
          checkIEEE754(buf, value, offset, 8, 17976931348623157e292, -17976931348623157e292);
        }
        ieee754.write(buf, value, offset, littleEndian, 52, 8);
        return offset + 8;
      }
      Buffer2.prototype.writeDoubleLE = function writeDoubleLE(value, offset, noAssert) {
        return writeDouble(this, value, offset, true, noAssert);
      };
      Buffer2.prototype.writeDoubleBE = function writeDoubleBE(value, offset, noAssert) {
        return writeDouble(this, value, offset, false, noAssert);
      };
      Buffer2.prototype.copy = function copy(target, targetStart, start, end) {
        if (!Buffer2.isBuffer(target)) throw new TypeError("argument should be a Buffer");
        if (!start) start = 0;
        if (!end && end !== 0) end = this.length;
        if (targetStart >= target.length) targetStart = target.length;
        if (!targetStart) targetStart = 0;
        if (end > 0 && end < start) end = start;
        if (end === start) return 0;
        if (target.length === 0 || this.length === 0) return 0;
        if (targetStart < 0) {
          throw new RangeError("targetStart out of bounds");
        }
        if (start < 0 || start >= this.length) throw new RangeError("Index out of range");
        if (end < 0) throw new RangeError("sourceEnd out of bounds");
        if (end > this.length) end = this.length;
        if (target.length - targetStart < end - start) {
          end = target.length - targetStart + start;
        }
        const len = end - start;
        if (this === target && typeof Uint8Array.prototype.copyWithin === "function") {
          this.copyWithin(targetStart, start, end);
        } else {
          Uint8Array.prototype.set.call(
            target,
            this.subarray(start, end),
            targetStart
          );
        }
        return len;
      };
      Buffer2.prototype.fill = function fill(val, start, end, encoding) {
        if (typeof val === "string") {
          if (typeof start === "string") {
            encoding = start;
            start = 0;
            end = this.length;
          } else if (typeof end === "string") {
            encoding = end;
            end = this.length;
          }
          if (encoding !== void 0 && typeof encoding !== "string") {
            throw new TypeError("encoding must be a string");
          }
          if (typeof encoding === "string" && !Buffer2.isEncoding(encoding)) {
            throw new TypeError("Unknown encoding: " + encoding);
          }
          if (val.length === 1) {
            const code = val.charCodeAt(0);
            if (encoding === "utf8" && code < 128 || encoding === "latin1") {
              val = code;
            }
          }
        } else if (typeof val === "number") {
          val = val & 255;
        } else if (typeof val === "boolean") {
          val = Number(val);
        }
        if (start < 0 || this.length < start || this.length < end) {
          throw new RangeError("Out of range index");
        }
        if (end <= start) {
          return this;
        }
        start = start >>> 0;
        end = end === void 0 ? this.length : end >>> 0;
        if (!val) val = 0;
        let i;
        if (typeof val === "number") {
          for (i = start; i < end; ++i) {
            this[i] = val;
          }
        } else {
          const bytes = Buffer2.isBuffer(val) ? val : Buffer2.from(val, encoding);
          const len = bytes.length;
          if (len === 0) {
            throw new TypeError('The value "' + val + '" is invalid for argument "value"');
          }
          for (i = 0; i < end - start; ++i) {
            this[i + start] = bytes[i % len];
          }
        }
        return this;
      };
      var errors = {};
      function E(sym, getMessage, Base) {
        errors[sym] = class NodeError extends Base {
          constructor() {
            super();
            Object.defineProperty(this, "message", {
              value: getMessage.apply(this, arguments),
              writable: true,
              configurable: true
            });
            this.name = `${this.name} [${sym}]`;
            this.stack;
            delete this.name;
          }
          get code() {
            return sym;
          }
          set code(value) {
            Object.defineProperty(this, "code", {
              configurable: true,
              enumerable: true,
              value,
              writable: true
            });
          }
          toString() {
            return `${this.name} [${sym}]: ${this.message}`;
          }
        };
      }
      E(
        "ERR_BUFFER_OUT_OF_BOUNDS",
        function(name) {
          if (name) {
            return `${name} is outside of buffer bounds`;
          }
          return "Attempt to access memory outside buffer bounds";
        },
        RangeError
      );
      E(
        "ERR_INVALID_ARG_TYPE",
        function(name, actual) {
          return `The "${name}" argument must be of type number. Received type ${typeof actual}`;
        },
        TypeError
      );
      E(
        "ERR_OUT_OF_RANGE",
        function(str, range, input) {
          let msg = `The value of "${str}" is out of range.`;
          let received = input;
          if (Number.isInteger(input) && Math.abs(input) > 2 ** 32) {
            received = addNumericalSeparator(String(input));
          } else if (typeof input === "bigint") {
            received = String(input);
            if (input > BigInt(2) ** BigInt(32) || input < -(BigInt(2) ** BigInt(32))) {
              received = addNumericalSeparator(received);
            }
            received += "n";
          }
          msg += ` It must be ${range}. Received ${received}`;
          return msg;
        },
        RangeError
      );
      function addNumericalSeparator(val) {
        let res = "";
        let i = val.length;
        const start = val[0] === "-" ? 1 : 0;
        for (; i >= start + 4; i -= 3) {
          res = `_${val.slice(i - 3, i)}${res}`;
        }
        return `${val.slice(0, i)}${res}`;
      }
      function checkBounds(buf, offset, byteLength2) {
        validateNumber(offset, "offset");
        if (buf[offset] === void 0 || buf[offset + byteLength2] === void 0) {
          boundsError(offset, buf.length - (byteLength2 + 1));
        }
      }
      function checkIntBI(value, min, max, buf, offset, byteLength2) {
        if (value > max || value < min) {
          const n = typeof min === "bigint" ? "n" : "";
          let range;
          if (byteLength2 > 3) {
            if (min === 0 || min === BigInt(0)) {
              range = `>= 0${n} and < 2${n} ** ${(byteLength2 + 1) * 8}${n}`;
            } else {
              range = `>= -(2${n} ** ${(byteLength2 + 1) * 8 - 1}${n}) and < 2 ** ${(byteLength2 + 1) * 8 - 1}${n}`;
            }
          } else {
            range = `>= ${min}${n} and <= ${max}${n}`;
          }
          throw new errors.ERR_OUT_OF_RANGE("value", range, value);
        }
        checkBounds(buf, offset, byteLength2);
      }
      function validateNumber(value, name) {
        if (typeof value !== "number") {
          throw new errors.ERR_INVALID_ARG_TYPE(name, "number", value);
        }
      }
      function boundsError(value, length, type) {
        if (Math.floor(value) !== value) {
          validateNumber(value, type);
          throw new errors.ERR_OUT_OF_RANGE(type || "offset", "an integer", value);
        }
        if (length < 0) {
          throw new errors.ERR_BUFFER_OUT_OF_BOUNDS();
        }
        throw new errors.ERR_OUT_OF_RANGE(
          type || "offset",
          `>= ${type ? 1 : 0} and <= ${length}`,
          value
        );
      }
      var INVALID_BASE64_RE = /[^+/0-9A-Za-z-_]/g;
      function base64clean(str) {
        str = str.split("=")[0];
        str = str.trim().replace(INVALID_BASE64_RE, "");
        if (str.length < 2) return "";
        while (str.length % 4 !== 0) {
          str = str + "=";
        }
        return str;
      }
      function utf8ToBytes(string, units) {
        units = units || Infinity;
        let codePoint;
        const length = string.length;
        let leadSurrogate = null;
        const bytes = [];
        for (let i = 0; i < length; ++i) {
          codePoint = string.charCodeAt(i);
          if (codePoint > 55295 && codePoint < 57344) {
            if (!leadSurrogate) {
              if (codePoint > 56319) {
                if ((units -= 3) > -1) bytes.push(239, 191, 189);
                continue;
              } else if (i + 1 === length) {
                if ((units -= 3) > -1) bytes.push(239, 191, 189);
                continue;
              }
              leadSurrogate = codePoint;
              continue;
            }
            if (codePoint < 56320) {
              if ((units -= 3) > -1) bytes.push(239, 191, 189);
              leadSurrogate = codePoint;
              continue;
            }
            codePoint = (leadSurrogate - 55296 << 10 | codePoint - 56320) + 65536;
          } else if (leadSurrogate) {
            if ((units -= 3) > -1) bytes.push(239, 191, 189);
          }
          leadSurrogate = null;
          if (codePoint < 128) {
            if ((units -= 1) < 0) break;
            bytes.push(codePoint);
          } else if (codePoint < 2048) {
            if ((units -= 2) < 0) break;
            bytes.push(
              codePoint >> 6 | 192,
              codePoint & 63 | 128
            );
          } else if (codePoint < 65536) {
            if ((units -= 3) < 0) break;
            bytes.push(
              codePoint >> 12 | 224,
              codePoint >> 6 & 63 | 128,
              codePoint & 63 | 128
            );
          } else if (codePoint < 1114112) {
            if ((units -= 4) < 0) break;
            bytes.push(
              codePoint >> 18 | 240,
              codePoint >> 12 & 63 | 128,
              codePoint >> 6 & 63 | 128,
              codePoint & 63 | 128
            );
          } else {
            throw new Error("Invalid code point");
          }
        }
        return bytes;
      }
      function asciiToBytes(str) {
        const byteArray = [];
        for (let i = 0; i < str.length; ++i) {
          byteArray.push(str.charCodeAt(i) & 255);
        }
        return byteArray;
      }
      function utf16leToBytes(str, units) {
        let c, hi, lo;
        const byteArray = [];
        for (let i = 0; i < str.length; ++i) {
          if ((units -= 2) < 0) break;
          c = str.charCodeAt(i);
          hi = c >> 8;
          lo = c % 256;
          byteArray.push(lo);
          byteArray.push(hi);
        }
        return byteArray;
      }
      function base64ToBytes(str) {
        return base64.toByteArray(base64clean(str));
      }
      function blitBuffer(src, dst, offset, length) {
        let i;
        for (i = 0; i < length; ++i) {
          if (i + offset >= dst.length || i >= src.length) break;
          dst[i + offset] = src[i];
        }
        return i;
      }
      function isInstance(obj, type) {
        return obj instanceof type || obj != null && obj.constructor != null && obj.constructor.name != null && obj.constructor.name === type.name;
      }
      function numberIsNaN(obj) {
        return obj !== obj;
      }
      var hexSliceLookupTable = (function() {
        const alphabet = "0123456789abcdef";
        const table = new Array(256);
        for (let i = 0; i < 16; ++i) {
          const i16 = i * 16;
          for (let j = 0; j < 16; ++j) {
            table[i16 + j] = alphabet[i] + alphabet[j];
          }
        }
        return table;
      })();
      function defineBigIntMethod(fn) {
        return typeof BigInt === "undefined" ? BufferBigIntNotDefined : fn;
      }
      function BufferBigIntNotDefined() {
        throw new Error("BigInt not supported");
      }
    }
  });

  // electron/products/repository.js
  var require_repository2 = __commonJS({
    "electron/products/repository.js"(exports, module) {
      var productSelect = `
  SELECT
    p.id,
    p.name,
    p.category_id AS categoryId,
    c.name AS category,
    p.description,
    p.notes,
    CASE WHEN p.image_data IS NULL THEN 0 ELSE 1 END AS hasImage,
    CASE p.archived WHEN 1 THEN 'archived' ELSE 'active' END AS status,
    p.created_at AS createdAt,
    p.updated_at AS updatedAt
  FROM products p
  JOIN product_categories c ON c.id = p.category_id
`;
      var versionSelect = `
  SELECT
    id,
    product_id AS productId,
    name,
    size_description AS sizeDescription,
    diameter,
    servings,
    packaging_description AS packagingDescription,
    notes,
    CASE archived WHEN 1 THEN 'archived' ELSE 'active' END AS status,
    created_at AS createdAt,
    updated_at AS updatedAt
  FROM product_versions
`;
      var sortExpressions = Object.freeze({
        name: "p.name COLLATE NOCASE",
        category: "c.name COLLATE NOCASE",
        versionCount: "versionCount",
        createdAt: "p.created_at",
        updatedAt: "p.updated_at",
        status: "p.archived"
      });
      function escapeLike(value) {
        return value.replace(/[\\%_]/g, "\\$&");
      }
      function createProductRepository(database) {
        function getById(id) {
          const row = database.prepare(`${productSelect} WHERE p.id = ?`).get(id);
          return row ? { ...row } : null;
        }
        function getVersion(productId, versionId) {
          const row = database.prepare(`${versionSelect} WHERE product_id = ? AND id = ?`).get(productId, versionId);
          return row ? { ...row } : null;
        }
        return {
          transaction(callback) {
            database.exec("BEGIN IMMEDIATE");
            try {
              const result = callback();
              database.exec("COMMIT");
              return result;
            } catch (error) {
              database.exec("ROLLBACK");
              throw error;
            }
          },
          getById,
          findActiveProductName(name, excludedId = null) {
            const row = excludedId === null ? database.prepare(`
          SELECT id FROM products
          WHERE name = ? COLLATE NOCASE AND archived = 0
        `).get(name) : database.prepare(`
          SELECT id FROM products
          WHERE name = ? COLLATE NOCASE AND archived = 0 AND id != ?
        `).get(name, excludedId);
            return row ? row.id : null;
          },
          getOrCreateCategory(name) {
            database.prepare(`
        INSERT INTO product_categories (name, updated_at) VALUES (?, datetime('now'))
        ON CONFLICT(name) DO NOTHING
      `).run(name);
            const category = database.prepare(`
        SELECT id, archived FROM product_categories WHERE name = ? COLLATE NOCASE
      `).get(name);
            if (!category || category.archived) {
              throw new Error("This category is archived. Restore it before assigning it to a product.");
            }
            return category.id;
          },
          getCategoryById(id) {
            const row = database.prepare(`
        SELECT id, name, description, archived,
               created_at AS createdAt, updated_at AS updatedAt
        FROM product_categories
        WHERE id = ?
      `).get(id);
            return row ? { ...row, status: row.archived ? "archived" : "active" } : null;
          },
          findCategoryName(name, excludedId = null) {
            const row = excludedId === null ? database.prepare(`
          SELECT id FROM product_categories WHERE name = ? COLLATE NOCASE
        `).get(name) : database.prepare(`
          SELECT id FROM product_categories
          WHERE name = ? COLLATE NOCASE AND id != ?
        `).get(name, excludedId);
            return row ? row.id : null;
          },
          insertCategory(category) {
            const result = database.prepare(`
        INSERT INTO product_categories (name, description, updated_at)
        VALUES (?, ?, datetime('now'))
      `).run(category.name, category.description);
            return Number(result.lastInsertRowid);
          },
          updateCategory(id, category) {
            database.prepare(`
        UPDATE product_categories
        SET name = ?, description = ?, updated_at = datetime('now')
        WHERE id = ?
      `).run(category.name, category.description, id);
          },
          setCategoryArchived(id, archived) {
            database.prepare(`
        UPDATE product_categories
        SET archived = ?, updated_at = datetime('now')
        WHERE id = ?
      `).run(archived ? 1 : 0, id);
          },
          insertProduct(product, categoryId) {
            const result = database.prepare(`
        INSERT INTO products (
          name, category_id, description, notes, image_data, image_mime_type
        ) VALUES (?, ?, ?, ?, ?, ?)
      `).run(
              product.name,
              categoryId,
              product.description,
              product.notes,
              product.image ? product.image.data : null,
              product.image ? product.image.mimeType : null
            );
            return Number(result.lastInsertRowid);
          },
          updateProduct(id, product, categoryId) {
            if (product.image) {
              database.prepare(`
          UPDATE products
          SET name = ?, category_id = ?, description = ?, notes = ?,
              image_data = ?, image_mime_type = ?, updated_at = datetime('now')
          WHERE id = ?
        `).run(
                product.name,
                categoryId,
                product.description,
                product.notes,
                product.image.data,
                product.image.mimeType,
                id
              );
            } else if (product.removeImage) {
              database.prepare(`
          UPDATE products
          SET name = ?, category_id = ?, description = ?, notes = ?,
              image_data = NULL, image_mime_type = NULL, updated_at = datetime('now')
          WHERE id = ?
        `).run(product.name, categoryId, product.description, product.notes, id);
            } else {
              database.prepare(`
          UPDATE products
          SET name = ?, category_id = ?, description = ?, notes = ?, updated_at = datetime('now')
          WHERE id = ?
        `).run(product.name, categoryId, product.description, product.notes, id);
            }
          },
          list(filters) {
            const conditions = [];
            const parameters = [];
            if (filters.status !== "all") {
              conditions.push("p.archived = ?");
              parameters.push(filters.status === "archived" ? 1 : 0);
            }
            if (filters.category) {
              conditions.push("c.name = ? COLLATE NOCASE");
              parameters.push(filters.category);
            }
            if (filters.search) {
              const search = `%${escapeLike(filters.search)}%`;
              conditions.push(`(
          p.name LIKE ? ESCAPE '\\' COLLATE NOCASE OR
          c.name LIKE ? ESCAPE '\\' COLLATE NOCASE OR
          p.description LIKE ? ESCAPE '\\' COLLATE NOCASE
        )`);
              parameters.push(search, search, search);
            }
            const whereClause = conditions.length ? `WHERE ${conditions.join(" AND ")}` : "";
            const sortExpression = sortExpressions[filters.sortBy];
            const direction = filters.sortDirection.toUpperCase();
            const rows = database.prepare(`
        SELECT
          p.id,
          p.name,
          c.name AS category,
          CASE p.archived WHEN 1 THEN 'archived' ELSE 'active' END AS status,
          p.created_at AS createdAt,
          p.updated_at AS updatedAt,
          CASE WHEN p.image_data IS NULL THEN 0 ELSE 1 END AS hasImage,
          COUNT(v.id) AS versionCount
        FROM products p
        JOIN product_categories c ON c.id = p.category_id
        LEFT JOIN product_versions v ON v.product_id = p.id
        ${whereClause}
        GROUP BY p.id
        ORDER BY ${sortExpression} ${direction}, p.id ASC
      `).all(...parameters);
            return rows.map((row) => ({ ...row }));
          },
          summary() {
            const row = database.prepare(`
        SELECT
          COALESCE(SUM(CASE WHEN archived = 0 THEN 1 ELSE 0 END), 0) AS activeCount,
          COALESCE(SUM(CASE WHEN archived = 1 THEN 1 ELSE 0 END), 0) AS archivedCount
        FROM products
      `).get();
            return {
              activeCount: row.activeCount,
              archivedCount: row.archivedCount,
              versionCount: database.prepare("SELECT COUNT(*) AS count FROM product_versions").get().count,
              categoryCount: database.prepare("SELECT COUNT(*) AS count FROM product_categories").get().count
            };
          },
          categories() {
            return database.prepare(`
        SELECT name FROM product_categories
        ORDER BY archived ASC, name COLLATE NOCASE
      `).all().map((row) => row.name);
          },
          listCategories() {
            return database.prepare(`
        SELECT
          c.id,
          c.name,
          c.description,
          CASE c.archived WHEN 1 THEN 'archived' ELSE 'active' END AS status,
          c.created_at AS createdAt,
          c.updated_at AS updatedAt,
          COUNT(p.id) AS productCount
        FROM product_categories c
        LEFT JOIN products p ON p.category_id = c.id
        GROUP BY c.id
        ORDER BY c.archived ASC, c.name COLLATE NOCASE ASC
      `).all().map((row) => ({ ...row }));
          },
          details(id) {
            const product = getById(id);
            if (!product) {
              return null;
            }
            const versions = database.prepare(`
        ${versionSelect}
        WHERE product_id = ?
        ORDER BY archived ASC, name COLLATE NOCASE ASC, id ASC
      `).all(id).map((row) => ({ ...row }));
            return { ...product, versions };
          },
          image(id) {
            const row = database.prepare(`
        SELECT image_data AS data, image_mime_type AS mimeType
        FROM products
        WHERE id = ?
      `).get(id);
            return row && row.data ? { data: Buffer2.from(row.data), mimeType: row.mimeType } : null;
          },
          setArchived(id, archived) {
            database.prepare(`
        UPDATE products
        SET archived = ?, updated_at = datetime('now')
        WHERE id = ?
      `).run(archived ? 1 : 0, id);
          },
          findActiveVersionName(productId, name, excludedId = null) {
            const row = excludedId === null ? database.prepare(`
          SELECT id FROM product_versions
          WHERE product_id = ? AND name = ? COLLATE NOCASE AND archived = 0
        `).get(productId, name) : database.prepare(`
          SELECT id FROM product_versions
          WHERE product_id = ? AND name = ? COLLATE NOCASE
            AND archived = 0 AND id != ?
        `).get(productId, name, excludedId);
            return row ? row.id : null;
          },
          getVersion,
          insertVersion(productId, version) {
            const result = database.prepare(`
        INSERT INTO product_versions (
          product_id, name, size_description, diameter, servings,
          packaging_description, notes
        ) VALUES (?, ?, ?, ?, ?, ?, ?)
      `).run(
              productId,
              version.name,
              version.sizeDescription,
              version.diameter,
              version.servings,
              version.packagingDescription,
              version.notes
            );
            return Number(result.lastInsertRowid);
          },
          updateVersion(productId, id, version) {
            database.prepare(`
        UPDATE product_versions
        SET name = ?, size_description = ?, diameter = ?, servings = ?,
            packaging_description = ?, notes = ?, updated_at = datetime('now')
        WHERE product_id = ? AND id = ?
      `).run(
              version.name,
              version.sizeDescription,
              version.diameter,
              version.servings,
              version.packagingDescription,
              version.notes,
              productId,
              id
            );
          },
          setVersionArchived(productId, id, archived) {
            database.prepare(`
        UPDATE product_versions
        SET archived = ?, updated_at = datetime('now')
        WHERE product_id = ? AND id = ?
      `).run(archived ? 1 : 0, productId, id);
          }
        };
      }
      module.exports = { createProductRepository };
      var { Buffer: Buffer2 } = require_buffer();
    }
  });

  // electron/products/validation.js
  var require_validation2 = __commonJS({
    "electron/products/validation.js"(exports, module) {
      var MAX_IMAGE_BYTES = 2 * 1024 * 1024;
      var IMAGE_TYPES = /* @__PURE__ */ new Set(["image/png", "image/jpeg", "image/webp"]);
      function requiredText(value, fieldName, maxLength) {
        if (typeof value !== "string") {
          throw new Error(`${fieldName} is required.`);
        }
        const text = value.trim();
        if (!text || text.length > maxLength) {
          throw new Error(`${fieldName} must be between 1 and ${maxLength} characters.`);
        }
        return text;
      }
      function optionalText(value, fieldName, maxLength) {
        if (value === void 0 || value === null || value === "") {
          return "";
        }
        if (typeof value !== "string") {
          throw new Error(`${fieldName} must be text.`);
        }
        const text = value.trim();
        if (text.length > maxLength) {
          throw new Error(`${fieldName} cannot exceed ${maxLength} characters.`);
        }
        return text;
      }
      function validateId(id, fieldName) {
        if (!Number.isSafeInteger(id) || id <= 0) {
          throw new Error(`${fieldName} is invalid.`);
        }
        return id;
      }
      function validateArchiveStatus(archived) {
        if (typeof archived !== "boolean") {
          throw new Error("Status change is invalid.");
        }
        return archived;
      }
      function validateImage(imageDataUrl) {
        if (imageDataUrl === void 0 || imageDataUrl === null || imageDataUrl === "") {
          return null;
        }
        if (typeof imageDataUrl !== "string" || imageDataUrl.length > Math.ceil(MAX_IMAGE_BYTES * 4 / 3) + 128) {
          throw new Error("Product image must be 2 MB or smaller.");
        }
        const match = /^data:(image\/(?:png|jpeg|webp));base64,([A-Za-z0-9+/]+={0,2})$/.exec(imageDataUrl);
        if (!match || !IMAGE_TYPES.has(match[1])) {
          throw new Error("Choose a PNG, JPEG, or WebP product image.");
        }
        const [, mimeType, encoded] = match;
        const data = Buffer2.from(encoded, "base64");
        if (data.length === 0 || data.length > MAX_IMAGE_BYTES || data.toString("base64") !== encoded) {
          throw new Error("Product image must be a valid image no larger than 2 MB.");
        }
        const validSignature = mimeType === "image/png" && data.length >= 8 && data.subarray(0, 8).equals(Buffer2.from([137, 80, 78, 71, 13, 10, 26, 10])) && data.toString("ascii", 12, 16) === "IHDR" || mimeType === "image/jpeg" && data.length >= 3 && data[0] === 255 && data[1] === 216 && data[2] === 255 || mimeType === "image/webp" && data.length >= 12 && data.toString("ascii", 0, 4) === "RIFF" && data.toString("ascii", 8, 12) === "WEBP";
        if (!validSignature) {
          throw new Error("The selected file does not match a supported image format.");
        }
        return { data, mimeType };
      }
      function validateProductInput(input) {
        if (!input || typeof input !== "object" || Array.isArray(input)) {
          throw new Error("Product details are required.");
        }
        const removeImage = input.removeImage === void 0 ? false : input.removeImage;
        if (typeof removeImage !== "boolean") {
          throw new Error("Product image selection is invalid.");
        }
        const image = validateImage(input.imageDataUrl);
        if (removeImage && image) {
          throw new Error("Choose a new image or remove the current image, not both.");
        }
        return {
          name: requiredText(input.name, "Product name", 120),
          category: requiredText(input.category, "Product category", 60),
          description: optionalText(input.description, "Description", 2e3),
          notes: optionalText(input.notes, "Internal notes", 2e3),
          image,
          removeImage
        };
      }
      function validateCategoryInput(input) {
        if (!input || typeof input !== "object" || Array.isArray(input)) {
          throw new Error("Product category details are required.");
        }
        return {
          name: requiredText(input.name, "Product category name", 60),
          description: optionalText(input.description, "Category description", 500)
        };
      }
      function validateVersionInput(input) {
        if (!input || typeof input !== "object" || Array.isArray(input)) {
          throw new Error("Version details are required.");
        }
        let servings = null;
        if (input.servings !== void 0 && input.servings !== null && input.servings !== "") {
          const rawServings = input.servings;
          if (!(typeof rawServings === "number" && Number.isSafeInteger(rawServings) && rawServings > 0) && !(typeof rawServings === "string" && /^[1-9]\d*$/.test(rawServings) && Number.isSafeInteger(Number(rawServings)))) {
            throw new Error("Servings must be a positive whole number.");
          }
          servings = Number(rawServings);
        }
        return {
          name: requiredText(input.name, "Version name", 120),
          sizeDescription: optionalText(input.sizeDescription, "Size or variation description", 160),
          diameter: optionalText(input.diameter, "Diameter or physical size", 80),
          servings,
          packagingDescription: optionalText(input.packagingDescription, "Packaging description", 500),
          notes: optionalText(input.notes, "Version notes", 2e3)
        };
      }
      function validateListFilters(filters = {}) {
        if (!filters || typeof filters !== "object" || Array.isArray(filters)) {
          throw new Error("Product filters are invalid.");
        }
        const search = filters.search === void 0 ? "" : filters.search;
        const category = filters.category === void 0 ? "" : filters.category;
        const status = filters.status === void 0 ? "active" : filters.status;
        const sortBy = filters.sortBy === void 0 ? "name" : filters.sortBy;
        const sortDirection = filters.sortDirection === void 0 ? "asc" : filters.sortDirection;
        if (typeof search !== "string" || search.length > 100) {
          throw new Error("Search text cannot exceed 100 characters.");
        }
        if (typeof category !== "string" || category.length > 60) {
          throw new Error("Product category filter is invalid.");
        }
        if (!["active", "archived", "all"].includes(status)) {
          throw new Error("Product status filter is invalid.");
        }
        if (!["name", "category", "versionCount", "createdAt", "updatedAt", "status"].includes(sortBy)) {
          throw new Error("Product sort field is invalid.");
        }
        if (!["asc", "desc"].includes(sortDirection)) {
          throw new Error("Product sort direction is invalid.");
        }
        return { search: search.trim(), category: category.trim(), status, sortBy, sortDirection };
      }
      module.exports = {
        validateArchiveStatus,
        validateCategoryInput,
        validateId,
        validateListFilters,
        validateProductInput,
        validateVersionInput
      };
      var { Buffer: Buffer2 } = require_buffer();
    }
  });

  // electron/products/service.js
  var require_service2 = __commonJS({
    "electron/products/service.js"(exports, module) {
      var { createProductRepository } = require_repository2();
      var {
        validateArchiveStatus,
        validateCategoryInput,
        validateId,
        validateListFilters,
        validateProductInput,
        validateVersionInput
      } = require_validation2();
      function validateOptionalId(input, fieldName) {
        return input === void 0 || input === null ? null : validateId(input, fieldName);
      }
      function createProductService2(database) {
        const repository = createProductRepository(database);
        function requireProduct(id) {
          const product = repository.getById(id);
          if (!product) {
            throw new Error("Product was not found.");
          }
          return product;
        }
        function requireVersion(productId, versionId) {
          const version = repository.getVersion(productId, versionId);
          if (!version) {
            throw new Error("Product version was not found.");
          }
          return version;
        }
        return {
          list(filters) {
            return repository.list(validateListFilters(filters));
          },
          summary() {
            return repository.summary();
          },
          categories() {
            return repository.categories();
          },
          listCategories() {
            return repository.listCategories();
          },
          saveCategory(input) {
            const category = validateCategoryInput(input);
            const id = validateOptionalId(input.id, "Product category identifier");
            return repository.transaction(() => {
              if (id !== null && !repository.getCategoryById(id)) {
                throw new Error("Product category was not found.");
              }
              if (repository.findCategoryName(category.name, id) !== null) {
                throw new Error("A product category with this name already exists.");
              }
              let categoryId = id;
              if (categoryId === null) {
                categoryId = repository.insertCategory(category);
              } else {
                repository.updateCategory(categoryId, category);
              }
              return repository.getCategoryById(categoryId);
            });
          },
          setCategoryArchived(id, archived) {
            const categoryId = validateId(id, "Product category identifier");
            const nextArchived = validateArchiveStatus(archived);
            return repository.transaction(() => {
              if (!repository.getCategoryById(categoryId)) {
                throw new Error("Product category was not found.");
              }
              repository.setCategoryArchived(categoryId, nextArchived);
              return repository.getCategoryById(categoryId);
            });
          },
          details(id) {
            const productId = validateId(id, "Product identifier");
            const product = repository.details(productId);
            if (!product) {
              throw new Error("Product was not found.");
            }
            return product;
          },
          image(id) {
            const productId = validateId(id, "Product identifier");
            requireProduct(productId);
            const image = repository.image(productId);
            return image ? `data:${image.mimeType};base64,${image.data.toString("base64")}` : null;
          },
          save(input) {
            const product = validateProductInput(input);
            const id = validateOptionalId(input.id, "Product identifier");
            return repository.transaction(() => {
              const existing = id === null ? null : requireProduct(id);
              if (repository.findActiveProductName(product.name, id) !== null) {
                throw new Error("An active product with this name already exists.");
              }
              const categoryId = existing && existing.category.toLowerCase() === product.category.toLowerCase() ? existing.categoryId : repository.getOrCreateCategory(product.category);
              let productId = id;
              if (productId === null) {
                productId = repository.insertProduct(product, categoryId);
              } else {
                repository.updateProduct(productId, product, categoryId);
              }
              return repository.details(productId);
            });
          },
          setArchived(id, archived) {
            const productId = validateId(id, "Product identifier");
            const nextArchived = validateArchiveStatus(archived);
            return repository.transaction(() => {
              const product = requireProduct(productId);
              if (!nextArchived && repository.findActiveProductName(product.name, productId) !== null) {
                throw new Error("Another active product already uses this name.");
              }
              repository.setArchived(productId, nextArchived);
              return repository.details(productId);
            });
          },
          saveVersion(productId, input) {
            const parentId = validateId(productId, "Product identifier");
            const version = validateVersionInput(input);
            const versionId = validateOptionalId(input.id, "Product version identifier");
            return repository.transaction(() => {
              requireProduct(parentId);
              if (versionId !== null) {
                requireVersion(parentId, versionId);
              }
              if (repository.findActiveVersionName(parentId, version.name, versionId) !== null) {
                throw new Error("An active version with this name already exists for the product.");
              }
              let savedId = versionId;
              if (savedId === null) {
                savedId = repository.insertVersion(parentId, version);
              } else {
                repository.updateVersion(parentId, savedId, version);
              }
              return repository.getVersion(parentId, savedId);
            });
          },
          duplicateVersion(productId, versionId, newName) {
            const parentId = validateId(productId, "Product identifier");
            const sourceId = validateId(versionId, "Product version identifier");
            const versionName = typeof newName === "string" ? newName.trim() : "";
            const version = validateVersionInput({ name: versionName });
            return repository.transaction(() => {
              requireProduct(parentId);
              const source = requireVersion(parentId, sourceId);
              if (repository.findActiveVersionName(parentId, version.name) !== null) {
                throw new Error("An active version with this name already exists for the product.");
              }
              return repository.getVersion(
                parentId,
                repository.insertVersion(parentId, {
                  ...version,
                  sizeDescription: source.sizeDescription,
                  diameter: source.diameter,
                  servings: source.servings,
                  packagingDescription: source.packagingDescription,
                  notes: source.notes
                })
              );
            });
          },
          setVersionArchived(productId, versionId, archived) {
            const parentId = validateId(productId, "Product identifier");
            const id = validateId(versionId, "Product version identifier");
            const nextArchived = validateArchiveStatus(archived);
            return repository.transaction(() => {
              requireProduct(parentId);
              const version = requireVersion(parentId, id);
              if (!nextArchived && repository.findActiveVersionName(parentId, version.name, id) !== null) {
                throw new Error("Another active version already uses this name for the product.");
              }
              repository.setVersionArchived(parentId, id, nextArchived);
              return repository.getVersion(parentId, id);
            });
          }
        };
      }
      module.exports = { createProductService: createProductService2 };
    }
  });

  // electron/recipes/repository.js
  var require_repository3 = __commonJS({
    "electron/recipes/repository.js"(exports, module) {
      function escapeLike(value) {
        return value.replace(/[\\%_]/g, "\\$&");
      }
      var recipeSelect = `
  SELECT
    r.id,
    r.product_id AS productId,
    p.name AS productName,
    r.variant_id AS variantId,
    v.name AS variantName,
    r.name,
    r.description,
    r.yield_quantity_micros AS yieldQuantityMicros,
    r.yield_unit AS yieldUnit,
    r.preparation_notes AS preparationNotes,
    (SELECT COUNT(*) FROM recipe_ingredients ri WHERE ri.recipe_id = r.id) AS ingredientCount,
    CASE r.archived WHEN 1 THEN 'archived' ELSE 'active' END AS status,
    r.created_at AS createdAt,
    r.updated_at AS updatedAt
  FROM recipes r
  JOIN products p ON p.id = r.product_id
  LEFT JOIN product_versions v
    ON v.id = r.variant_id AND v.product_id = r.product_id
`;
      function createRecipeRepository(database) {
        function getRecipeById(id) {
          const row = database.prepare(`${recipeSelect} WHERE r.id = ?`).get(id);
          if (!row) {
            return null;
          }
          return {
            ...row,
            ingredients: database.prepare(`
        SELECT
          ri.id,
          ri.ingredient_id AS ingredientId,
          i.name AS ingredientName,
          i.category AS ingredientCategory,
          i.purchase_unit AS purchaseUnit,
          CASE i.archived WHEN 1 THEN 'archived' ELSE 'active' END AS ingredientStatus,
          ri.quantity_micros AS quantityMicros,
          ri.unit,
          ri.created_at AS createdAt,
          ri.updated_at AS updatedAt
        FROM recipe_ingredients ri
        JOIN ingredients i ON i.id = ri.ingredient_id
        WHERE ri.recipe_id = ?
        ORDER BY ri.id
      `).all(id).map((ingredient) => ({ ...ingredient }))
          };
        }
        return {
          transaction(callback) {
            database.exec("BEGIN IMMEDIATE");
            try {
              const result = callback();
              database.exec("COMMIT");
              return result;
            } catch (error) {
              database.exec("ROLLBACK");
              throw error;
            }
          },
          productExists(productId) {
            return Boolean(database.prepare("SELECT 1 FROM products WHERE id = ?").get(productId));
          },
          versionExists(productId, versionId) {
            return Boolean(database.prepare(`
        SELECT 1 FROM product_versions WHERE product_id = ? AND id = ?
      `).get(productId, versionId));
          },
          ingredientsByIds(ingredientIds) {
            if (ingredientIds.length === 0) {
              return [];
            }
            const placeholders = ingredientIds.map(() => "?").join(", ");
            return database.prepare(`
        SELECT id, archived, purchase_unit AS purchaseUnit
        FROM ingredients
        WHERE id IN (${placeholders})
      `).all(...ingredientIds).map((row) => ({ ...row }));
          },
          insertRecipe(productId, variantId, recipe) {
            const result = database.prepare(`
        INSERT INTO recipes (
          product_id, variant_id, name, description, yield_quantity_micros,
          yield_unit, preparation_notes
        ) VALUES (?, ?, ?, ?, ?, ?, ?)
      `).run(
              productId,
              variantId,
              recipe.name,
              recipe.description,
              recipe.yieldQuantityMicros,
              recipe.yieldUnit,
              recipe.preparationNotes
            );
            return Number(result.lastInsertRowid);
          },
          updateRecipe(id, productId, variantId, recipe) {
            database.prepare(`
        UPDATE recipes
        SET product_id = ?, variant_id = ?, name = ?, description = ?,
            yield_quantity_micros = ?, yield_unit = ?, preparation_notes = ?,
            updated_at = datetime('now')
        WHERE id = ?
      `).run(
              productId,
              variantId,
              recipe.name,
              recipe.description,
              recipe.yieldQuantityMicros,
              recipe.yieldUnit,
              recipe.preparationNotes,
              id
            );
          },
          replaceRecipeIngredients(recipeId, ingredients) {
            database.prepare("DELETE FROM recipe_ingredients WHERE recipe_id = ?").run(recipeId);
            const insert = database.prepare(`
        INSERT INTO recipe_ingredients (recipe_id, ingredient_id, quantity_micros, unit)
        VALUES (?, ?, ?, ?)
      `);
            for (const ingredient of ingredients) {
              insert.run(recipeId, ingredient.ingredientId, ingredient.quantityMicros, ingredient.unit);
            }
          },
          list(filters) {
            const conditions = [];
            const parameters = [];
            if (filters.status !== "all") {
              conditions.push("r.archived = ?");
              parameters.push(filters.status === "archived" ? 1 : 0);
            }
            if (filters.productId !== null) {
              conditions.push("r.product_id = ?");
              parameters.push(filters.productId);
            }
            if (filters.variantId !== null) {
              conditions.push("r.variant_id = ?");
              parameters.push(filters.variantId);
            }
            if (filters.search) {
              const search = `%${escapeLike(filters.search)}%`;
              conditions.push(`(
          r.name LIKE ? ESCAPE '\\' COLLATE NOCASE OR
          p.name LIKE ? ESCAPE '\\' COLLATE NOCASE OR
          COALESCE(v.name, '') LIKE ? ESCAPE '\\' COLLATE NOCASE OR
          r.description LIKE ? ESCAPE '\\' COLLATE NOCASE
        )`);
              parameters.push(search, search, search, search);
            }
            const where = conditions.length ? `WHERE ${conditions.join(" AND ")}` : "";
            return database.prepare(`
        ${recipeSelect}
        ${where}
        ORDER BY r.archived ASC, r.name COLLATE NOCASE ASC, r.id ASC
      `).all(...parameters).map((row) => ({ ...row }));
          },
          getRecipeById,
          getRecipesByProduct(productId) {
            return database.prepare(`
        ${recipeSelect}
        WHERE r.product_id = ?
        ORDER BY r.archived ASC, r.name COLLATE NOCASE ASC, r.id ASC
      `).all(productId).map((row) => ({ ...row }));
          },
          setArchived(id, archived) {
            database.prepare(`
        UPDATE recipes SET archived = ?, updated_at = datetime('now') WHERE id = ?
      `).run(archived ? 1 : 0, id);
          },
          ingredientOptions(search) {
            const conditions = ["archived = 0"];
            const parameters = [];
            if (search) {
              const pattern = `%${escapeLike(search)}%`;
              conditions.push(`(
          name LIKE ? ESCAPE '\\' COLLATE NOCASE OR
          category LIKE ? ESCAPE '\\' COLLATE NOCASE
        )`);
              parameters.push(pattern, pattern);
            }
            return database.prepare(`
        SELECT id, name, category, purchase_unit AS purchaseUnit
        FROM ingredients
        WHERE ${conditions.join(" AND ")}
        ORDER BY name COLLATE NOCASE
        LIMIT 100
      `).all(...parameters).map((row) => ({ ...row }));
          },
          products() {
            return database.prepare(`
        SELECT
          p.id,
          p.name,
          c.name AS category,
          p.description,
          CASE WHEN p.image_data IS NULL THEN 0 ELSE 1 END AS hasImage,
          p.created_at AS createdAt,
          p.updated_at AS updatedAt
        FROM products p
        JOIN product_categories c ON c.id = p.category_id
        WHERE p.archived = 0
        ORDER BY p.name COLLATE NOCASE
      `).all().map((row) => ({ ...row }));
          },
          productVersions(productId, includeArchived = false) {
            const statusFilter = includeArchived ? "" : "AND archived = 0";
            return database.prepare(`
        SELECT
          id,
          name,
          size_description AS sizeDescription,
          CASE archived WHEN 1 THEN 'archived' ELSE 'active' END AS status
        FROM product_versions
        WHERE product_id = ? ${statusFilter}
        ORDER BY name COLLATE NOCASE
      `).all(productId).map((row) => ({ ...row }));
          }
        };
      }
      module.exports = { createRecipeRepository };
    }
  });

  // electron/recipes/validation.js
  var require_validation3 = __commonJS({
    "electron/recipes/validation.js"(exports, module) {
      var { measurementUnits, normalizeQuantity } = require_calculations();
      var MAX_SAFE_INTEGER = BigInt(Number.MAX_SAFE_INTEGER);
      function requiredText(value, fieldName, maxLength) {
        if (typeof value !== "string") {
          throw new Error(`${fieldName} is required.`);
        }
        const text = value.trim();
        if (!text || text.length > maxLength) {
          throw new Error(`${fieldName} must be between 1 and ${maxLength} characters.`);
        }
        return text;
      }
      function optionalText(value, fieldName, maxLength) {
        if (value === void 0 || value === null || value === "") {
          return "";
        }
        if (typeof value !== "string") {
          throw new Error(`${fieldName} must be text.`);
        }
        const text = value.trim();
        if (text.length > maxLength) {
          throw new Error(`${fieldName} cannot exceed ${maxLength} characters.`);
        }
        return text;
      }
      function validateId(value, fieldName) {
        if (!Number.isSafeInteger(value) || value <= 0) {
          throw new Error(`${fieldName} is invalid.`);
        }
        return value;
      }
      function parseQuantity(value, fieldName) {
        if (typeof value !== "string" || value.length > 32) {
          throw new Error(`${fieldName} must be a positive decimal number.`);
        }
        const match = /^(\d+)(?:\.(\d{1,6}))?$/.exec(value.trim());
        if (!match) {
          throw new Error(`${fieldName} must be a positive number with up to 6 decimal places.`);
        }
        const scaled = BigInt(match[1]) * 1000000n + BigInt((match[2] || "").padEnd(6, "0") || "0");
        if (scaled <= 0n || scaled > MAX_SAFE_INTEGER) {
          throw new Error(`${fieldName} is outside the supported range.`);
        }
        return Number(scaled);
      }
      function validateRecipeInput(input) {
        if (!input || typeof input !== "object" || Array.isArray(input)) {
          throw new Error("Recipe details are required.");
        }
        if (!Array.isArray(input.ingredients) || input.ingredients.length === 0 || input.ingredients.length > 500) {
          throw new Error("A recipe must contain between 1 and 500 ingredients.");
        }
        const ingredients = input.ingredients.map((item, index) => {
          if (!item || typeof item !== "object" || Array.isArray(item)) {
            throw new Error(`Recipe ingredient ${index + 1} is invalid.`);
          }
          const unit = item.unit;
          if (typeof unit !== "string" || !measurementUnits[unit]) {
            throw new Error(`Recipe ingredient ${index + 1} must use a supported measurement unit.`);
          }
          const quantityMicros = parseQuantity(item.quantity, `Ingredient ${index + 1} quantity`);
          const normalized = normalizeQuantity(quantityMicros, unit);
          return {
            ingredientId: validateId(item.ingredientId, `Ingredient ${index + 1} identifier`),
            quantityMicros,
            unit,
            ...normalized
          };
        });
        const ingredientIds = ingredients.map((item) => item.ingredientId);
        if (new Set(ingredientIds).size !== ingredientIds.length) {
          throw new Error("Each ingredient can appear only once in a recipe.");
        }
        return {
          name: requiredText(input.name, "Recipe name", 120),
          description: optionalText(input.description, "Recipe description", 2e3),
          yieldQuantityMicros: parseQuantity(input.yieldQuantity, "Expected yield"),
          yieldUnit: requiredText(input.yieldUnit, "Yield unit", 80),
          preparationNotes: optionalText(input.preparationNotes, "Preparation notes", 5e3),
          ingredients
        };
      }
      function validateRecipeFilters(filters = {}) {
        if (!filters || typeof filters !== "object" || Array.isArray(filters)) {
          throw new Error("Recipe filters are invalid.");
        }
        const search = filters.search === void 0 ? "" : filters.search;
        const productId = filters.productId === void 0 || filters.productId === null || filters.productId === "" ? null : validateId(filters.productId, "Product identifier");
        const variantId = filters.variantId === void 0 || filters.variantId === null || filters.variantId === "" ? null : validateId(filters.variantId, "Product version identifier");
        const status = filters.status === void 0 ? "active" : filters.status;
        if (typeof search !== "string" || search.length > 100) {
          throw new Error("Search text cannot exceed 100 characters.");
        }
        if (!["active", "archived", "all"].includes(status)) {
          throw new Error("Recipe status filter is invalid.");
        }
        return { search: search.trim(), productId, variantId, status };
      }
      function validateArchiveStatus(archived) {
        if (typeof archived !== "boolean") {
          throw new Error("Recipe status change is invalid.");
        }
        return archived;
      }
      module.exports = {
        validateArchiveStatus,
        validateId,
        validateRecipeFilters,
        validateRecipeInput
      };
    }
  });

  // electron/recipes/service.js
  var require_service3 = __commonJS({
    "electron/recipes/service.js"(exports, module) {
      var { measurementUnits, normalizeQuantity } = require_calculations();
      var { createRecipeRepository } = require_repository3();
      var {
        validateArchiveStatus,
        validateId,
        validateRecipeFilters,
        validateRecipeInput
      } = require_validation3();
      function createRecipeService2(database) {
        const repository = createRecipeRepository(database);
        function getRecipeOrThrow(id) {
          const recipe = repository.getRecipeById(id);
          if (!recipe) {
            throw new Error("Recipe was not found.");
          }
          return recipe;
        }
        function normalizeIngredientOptions(rows) {
          return rows.map((ingredient) => {
            const measurement = measurementUnits[ingredient.purchaseUnit];
            const availableUnits = Object.entries(measurementUnits).filter(([, unit]) => unit.group === measurement.group).map(([unit]) => unit);
            return {
              ...ingredient,
              measurementGroup: measurement.group,
              baseUnit: measurement.baseUnit,
              availableUnits
            };
          });
        }
        function addRecipeIngredientUnits(recipe) {
          if (!recipe) {
            return null;
          }
          return {
            ...recipe,
            ingredients: recipe.ingredients.map((ingredient) => {
              const measurement = measurementUnits[ingredient.purchaseUnit];
              const normalized = normalizeQuantity(ingredient.quantityMicros, ingredient.unit);
              return {
                ...ingredient,
                measurementGroup: measurement.group,
                baseUnit: normalized.baseUnit,
                normalizedQuantityMicros: normalized.normalizedQuantityMicros,
                availableUnits: Object.entries(measurementUnits).filter(([, unit]) => unit.group === measurement.group).map(([unit]) => unit)
              };
            })
          };
        }
        return {
          list(filters) {
            return repository.list(validateRecipeFilters(filters));
          },
          getRecipeById(id) {
            return addRecipeIngredientUnits(getRecipeOrThrow(validateId(id, "Recipe identifier")));
          },
          getRecipesByProduct(productId) {
            return repository.getRecipesByProduct(validateId(productId, "Product identifier"));
          },
          getRecipeIngredients(recipeId) {
            const id = validateId(recipeId, "Recipe identifier");
            const recipe = repository.getRecipeById(id);
            if (!recipe) {
              throw new Error("Recipe was not found.");
            }
            return addRecipeIngredientUnits(recipe).ingredients;
          },
          save(input) {
            if (!input || typeof input !== "object" || Array.isArray(input)) {
              throw new Error("Recipe details are required.");
            }
            const productId = validateId(input.productId, "Product identifier");
            const variantId = input.variantId === void 0 || input.variantId === null || input.variantId === "" ? null : validateId(input.variantId, "Product version identifier");
            const recipeId = input.id === void 0 || input.id === null || input.id === "" ? null : validateId(input.id, "Recipe identifier");
            const recipe = validateRecipeInput(input);
            return repository.transaction(() => {
              if (!repository.productExists(productId)) {
                throw new Error("Product was not found.");
              }
              if (variantId !== null && !repository.versionExists(productId, variantId)) {
                throw new Error("The selected version does not belong to this product.");
              }
              const existingRecipe = recipeId === null ? null : repository.getRecipeById(recipeId);
              if (recipeId !== null && !existingRecipe) {
                throw new Error("Recipe was not found.");
              }
              const ingredientIds = recipe.ingredients.map((item) => item.ingredientId);
              const referencedIngredients = repository.ingredientsByIds(ingredientIds);
              if (referencedIngredients.length !== ingredientIds.length) {
                throw new Error("One or more selected ingredients no longer exist.");
              }
              const ingredientById = new Map(referencedIngredients.map((item) => [item.id, item]));
              const existingIngredientIds = new Set(
                existingRecipe ? existingRecipe.ingredients.map((item) => item.ingredientId) : []
              );
              for (const recipeIngredient of recipe.ingredients) {
                const ingredient = ingredientById.get(recipeIngredient.ingredientId);
                if (ingredient.archived && !existingIngredientIds.has(ingredient.id)) {
                  throw new Error("Archived ingredients must be restored before adding them to a recipe.");
                }
                if (measurementUnits[ingredient.purchaseUnit].group !== measurementUnits[recipeIngredient.unit].group) {
                  throw new Error("Recipe ingredient units must match the ingredient measurement group.");
                }
              }
              const savedId = recipeId === null ? repository.insertRecipe(productId, variantId, recipe) : (repository.updateRecipe(recipeId, productId, variantId, recipe), recipeId);
              repository.replaceRecipeIngredients(savedId, recipe.ingredients);
              return addRecipeIngredientUnits(repository.getRecipeById(savedId));
            });
          },
          setArchived(id, archived) {
            const recipeId = validateId(id, "Recipe identifier");
            const nextArchived = validateArchiveStatus(archived);
            return repository.transaction(() => {
              getRecipeOrThrow(recipeId);
              repository.setArchived(recipeId, nextArchived);
              return addRecipeIngredientUnits(repository.getRecipeById(recipeId));
            });
          },
          searchIngredients(search = "") {
            if (typeof search !== "string" || search.length > 100) {
              throw new Error("Ingredient search cannot exceed 100 characters.");
            }
            return normalizeIngredientOptions(repository.ingredientOptions(search.trim()));
          },
          getProducts() {
            return repository.products();
          },
          getProductVersions(productId, includeArchived = false) {
            if (typeof includeArchived !== "boolean") {
              throw new Error("Version status filter is invalid.");
            }
            return repository.productVersions(
              validateId(productId, "Product identifier"),
              includeArchived
            );
          },
          getCostingCatalog() {
            return repository.products().map((product) => {
              const versions = repository.productVersions(product.id);
              const activeVersionIds = new Set(versions.map((version) => version.id));
              const recipes = repository.getRecipesByProduct(product.id).filter((recipe) => recipe.status === "active" && (recipe.variantId === null || activeVersionIds.has(recipe.variantId))).map((recipe) => addRecipeIngredientUnits(repository.getRecipeById(recipe.id)));
              return {
                ...product,
                versions,
                recipes
              };
            });
          }
        };
      }
      module.exports = { createRecipeService: createRecipeService2 };
    }
  });

  // (disabled):crypto
  var require_crypto = __commonJS({
    "(disabled):crypto"() {
    }
  });

  // node_modules/crypto-js/core.js
  var require_core = __commonJS({
    "node_modules/crypto-js/core.js"(exports, module) {
      (function(root, factory) {
        if (typeof exports === "object") {
          module.exports = exports = factory();
        } else if (typeof define === "function" && define.amd) {
          define([], factory);
        } else {
          root.CryptoJS = factory();
        }
      })(exports, function() {
        var CryptoJS = CryptoJS || (function(Math2, undefined2) {
          var crypto2;
          if (typeof window !== "undefined" && window.crypto) {
            crypto2 = window.crypto;
          }
          if (typeof self !== "undefined" && self.crypto) {
            crypto2 = self.crypto;
          }
          if (typeof globalThis !== "undefined" && globalThis.crypto) {
            crypto2 = globalThis.crypto;
          }
          if (!crypto2 && typeof window !== "undefined" && window.msCrypto) {
            crypto2 = window.msCrypto;
          }
          if (!crypto2 && typeof global !== "undefined" && global.crypto) {
            crypto2 = global.crypto;
          }
          if (!crypto2 && typeof __require === "function") {
            try {
              crypto2 = require_crypto();
            } catch (err) {
            }
          }
          var cryptoSecureRandomInt = function() {
            if (crypto2) {
              if (typeof crypto2.getRandomValues === "function") {
                try {
                  return crypto2.getRandomValues(new Uint32Array(1))[0];
                } catch (err) {
                }
              }
              if (typeof crypto2.randomBytes === "function") {
                try {
                  return crypto2.randomBytes(4).readInt32LE();
                } catch (err) {
                }
              }
            }
            throw new Error("Native crypto module could not be used to get secure random number.");
          };
          var create = Object.create || /* @__PURE__ */ (function() {
            function F() {
            }
            return function(obj) {
              var subtype;
              F.prototype = obj;
              subtype = new F();
              F.prototype = null;
              return subtype;
            };
          })();
          var C = {};
          var C_lib = C.lib = {};
          var Base = C_lib.Base = /* @__PURE__ */ (function() {
            return {
              /**
               * Creates a new object that inherits from this object.
               *
               * @param {Object} overrides Properties to copy into the new object.
               *
               * @return {Object} The new object.
               *
               * @static
               *
               * @example
               *
               *     var MyType = CryptoJS.lib.Base.extend({
               *         field: 'value',
               *
               *         method: function () {
               *         }
               *     });
               */
              extend: function(overrides) {
                var subtype = create(this);
                if (overrides) {
                  subtype.mixIn(overrides);
                }
                if (!subtype.hasOwnProperty("init") || this.init === subtype.init) {
                  subtype.init = function() {
                    subtype.$super.init.apply(this, arguments);
                  };
                }
                subtype.init.prototype = subtype;
                subtype.$super = this;
                return subtype;
              },
              /**
               * Extends this object and runs the init method.
               * Arguments to create() will be passed to init().
               *
               * @return {Object} The new object.
               *
               * @static
               *
               * @example
               *
               *     var instance = MyType.create();
               */
              create: function() {
                var instance = this.extend();
                instance.init.apply(instance, arguments);
                return instance;
              },
              /**
               * Initializes a newly created object.
               * Override this method to add some logic when your objects are created.
               *
               * @example
               *
               *     var MyType = CryptoJS.lib.Base.extend({
               *         init: function () {
               *             // ...
               *         }
               *     });
               */
              init: function() {
              },
              /**
               * Copies properties into this object.
               *
               * @param {Object} properties The properties to mix in.
               *
               * @example
               *
               *     MyType.mixIn({
               *         field: 'value'
               *     });
               */
              mixIn: function(properties) {
                for (var propertyName in properties) {
                  if (properties.hasOwnProperty(propertyName)) {
                    this[propertyName] = properties[propertyName];
                  }
                }
                if (properties.hasOwnProperty("toString")) {
                  this.toString = properties.toString;
                }
              },
              /**
               * Creates a copy of this object.
               *
               * @return {Object} The clone.
               *
               * @example
               *
               *     var clone = instance.clone();
               */
              clone: function() {
                return this.init.prototype.extend(this);
              }
            };
          })();
          var WordArray = C_lib.WordArray = Base.extend({
            /**
             * Initializes a newly created word array.
             *
             * @param {Array} words (Optional) An array of 32-bit words.
             * @param {number} sigBytes (Optional) The number of significant bytes in the words.
             *
             * @example
             *
             *     var wordArray = CryptoJS.lib.WordArray.create();
             *     var wordArray = CryptoJS.lib.WordArray.create([0x00010203, 0x04050607]);
             *     var wordArray = CryptoJS.lib.WordArray.create([0x00010203, 0x04050607], 6);
             */
            init: function(words, sigBytes) {
              words = this.words = words || [];
              if (sigBytes != undefined2) {
                this.sigBytes = sigBytes;
              } else {
                this.sigBytes = words.length * 4;
              }
            },
            /**
             * Converts this word array to a string.
             *
             * @param {Encoder} encoder (Optional) The encoding strategy to use. Default: CryptoJS.enc.Hex
             *
             * @return {string} The stringified word array.
             *
             * @example
             *
             *     var string = wordArray + '';
             *     var string = wordArray.toString();
             *     var string = wordArray.toString(CryptoJS.enc.Utf8);
             */
            toString: function(encoder) {
              return (encoder || Hex).stringify(this);
            },
            /**
             * Concatenates a word array to this word array.
             *
             * @param {WordArray} wordArray The word array to append.
             *
             * @return {WordArray} This word array.
             *
             * @example
             *
             *     wordArray1.concat(wordArray2);
             */
            concat: function(wordArray) {
              var thisWords = this.words;
              var thatWords = wordArray.words;
              var thisSigBytes = this.sigBytes;
              var thatSigBytes = wordArray.sigBytes;
              this.clamp();
              if (thisSigBytes % 4) {
                for (var i = 0; i < thatSigBytes; i++) {
                  var thatByte = thatWords[i >>> 2] >>> 24 - i % 4 * 8 & 255;
                  thisWords[thisSigBytes + i >>> 2] |= thatByte << 24 - (thisSigBytes + i) % 4 * 8;
                }
              } else {
                for (var j = 0; j < thatSigBytes; j += 4) {
                  thisWords[thisSigBytes + j >>> 2] = thatWords[j >>> 2];
                }
              }
              this.sigBytes += thatSigBytes;
              return this;
            },
            /**
             * Removes insignificant bits.
             *
             * @example
             *
             *     wordArray.clamp();
             */
            clamp: function() {
              var words = this.words;
              var sigBytes = this.sigBytes;
              words[sigBytes >>> 2] &= 4294967295 << 32 - sigBytes % 4 * 8;
              words.length = Math2.ceil(sigBytes / 4);
            },
            /**
             * Creates a copy of this word array.
             *
             * @return {WordArray} The clone.
             *
             * @example
             *
             *     var clone = wordArray.clone();
             */
            clone: function() {
              var clone = Base.clone.call(this);
              clone.words = this.words.slice(0);
              return clone;
            },
            /**
             * Creates a word array filled with random bytes.
             *
             * @param {number} nBytes The number of random bytes to generate.
             *
             * @return {WordArray} The random word array.
             *
             * @static
             *
             * @example
             *
             *     var wordArray = CryptoJS.lib.WordArray.random(16);
             */
            random: function(nBytes) {
              var words = [];
              for (var i = 0; i < nBytes; i += 4) {
                words.push(cryptoSecureRandomInt());
              }
              return new WordArray.init(words, nBytes);
            }
          });
          var C_enc = C.enc = {};
          var Hex = C_enc.Hex = {
            /**
             * Converts a word array to a hex string.
             *
             * @param {WordArray} wordArray The word array.
             *
             * @return {string} The hex string.
             *
             * @static
             *
             * @example
             *
             *     var hexString = CryptoJS.enc.Hex.stringify(wordArray);
             */
            stringify: function(wordArray) {
              var words = wordArray.words;
              var sigBytes = wordArray.sigBytes;
              var hexChars = [];
              for (var i = 0; i < sigBytes; i++) {
                var bite = words[i >>> 2] >>> 24 - i % 4 * 8 & 255;
                hexChars.push((bite >>> 4).toString(16));
                hexChars.push((bite & 15).toString(16));
              }
              return hexChars.join("");
            },
            /**
             * Converts a hex string to a word array.
             *
             * @param {string} hexStr The hex string.
             *
             * @return {WordArray} The word array.
             *
             * @static
             *
             * @example
             *
             *     var wordArray = CryptoJS.enc.Hex.parse(hexString);
             */
            parse: function(hexStr) {
              var hexStrLength = hexStr.length;
              var words = [];
              for (var i = 0; i < hexStrLength; i += 2) {
                words[i >>> 3] |= parseInt(hexStr.substr(i, 2), 16) << 24 - i % 8 * 4;
              }
              return new WordArray.init(words, hexStrLength / 2);
            }
          };
          var Latin1 = C_enc.Latin1 = {
            /**
             * Converts a word array to a Latin1 string.
             *
             * @param {WordArray} wordArray The word array.
             *
             * @return {string} The Latin1 string.
             *
             * @static
             *
             * @example
             *
             *     var latin1String = CryptoJS.enc.Latin1.stringify(wordArray);
             */
            stringify: function(wordArray) {
              var words = wordArray.words;
              var sigBytes = wordArray.sigBytes;
              var latin1Chars = [];
              for (var i = 0; i < sigBytes; i++) {
                var bite = words[i >>> 2] >>> 24 - i % 4 * 8 & 255;
                latin1Chars.push(String.fromCharCode(bite));
              }
              return latin1Chars.join("");
            },
            /**
             * Converts a Latin1 string to a word array.
             *
             * @param {string} latin1Str The Latin1 string.
             *
             * @return {WordArray} The word array.
             *
             * @static
             *
             * @example
             *
             *     var wordArray = CryptoJS.enc.Latin1.parse(latin1String);
             */
            parse: function(latin1Str) {
              var latin1StrLength = latin1Str.length;
              var words = [];
              for (var i = 0; i < latin1StrLength; i++) {
                words[i >>> 2] |= (latin1Str.charCodeAt(i) & 255) << 24 - i % 4 * 8;
              }
              return new WordArray.init(words, latin1StrLength);
            }
          };
          var Utf8 = C_enc.Utf8 = {
            /**
             * Converts a word array to a UTF-8 string.
             *
             * @param {WordArray} wordArray The word array.
             *
             * @return {string} The UTF-8 string.
             *
             * @static
             *
             * @example
             *
             *     var utf8String = CryptoJS.enc.Utf8.stringify(wordArray);
             */
            stringify: function(wordArray) {
              try {
                return decodeURIComponent(escape(Latin1.stringify(wordArray)));
              } catch (e) {
                throw new Error("Malformed UTF-8 data");
              }
            },
            /**
             * Converts a UTF-8 string to a word array.
             *
             * @param {string} utf8Str The UTF-8 string.
             *
             * @return {WordArray} The word array.
             *
             * @static
             *
             * @example
             *
             *     var wordArray = CryptoJS.enc.Utf8.parse(utf8String);
             */
            parse: function(utf8Str) {
              return Latin1.parse(unescape(encodeURIComponent(utf8Str)));
            }
          };
          var BufferedBlockAlgorithm = C_lib.BufferedBlockAlgorithm = Base.extend({
            /**
             * Resets this block algorithm's data buffer to its initial state.
             *
             * @example
             *
             *     bufferedBlockAlgorithm.reset();
             */
            reset: function() {
              this._data = new WordArray.init();
              this._nDataBytes = 0;
            },
            /**
             * Adds new data to this block algorithm's buffer.
             *
             * @param {WordArray|string} data The data to append. Strings are converted to a WordArray using UTF-8.
             *
             * @example
             *
             *     bufferedBlockAlgorithm._append('data');
             *     bufferedBlockAlgorithm._append(wordArray);
             */
            _append: function(data) {
              if (typeof data == "string") {
                data = Utf8.parse(data);
              }
              this._data.concat(data);
              this._nDataBytes += data.sigBytes;
            },
            /**
             * Processes available data blocks.
             *
             * This method invokes _doProcessBlock(offset), which must be implemented by a concrete subtype.
             *
             * @param {boolean} doFlush Whether all blocks and partial blocks should be processed.
             *
             * @return {WordArray} The processed data.
             *
             * @example
             *
             *     var processedData = bufferedBlockAlgorithm._process();
             *     var processedData = bufferedBlockAlgorithm._process(!!'flush');
             */
            _process: function(doFlush) {
              var processedWords;
              var data = this._data;
              var dataWords = data.words;
              var dataSigBytes = data.sigBytes;
              var blockSize = this.blockSize;
              var blockSizeBytes = blockSize * 4;
              var nBlocksReady = dataSigBytes / blockSizeBytes;
              if (doFlush) {
                nBlocksReady = Math2.ceil(nBlocksReady);
              } else {
                nBlocksReady = Math2.max((nBlocksReady | 0) - this._minBufferSize, 0);
              }
              var nWordsReady = nBlocksReady * blockSize;
              var nBytesReady = Math2.min(nWordsReady * 4, dataSigBytes);
              if (nWordsReady) {
                for (var offset = 0; offset < nWordsReady; offset += blockSize) {
                  this._doProcessBlock(dataWords, offset);
                }
                processedWords = dataWords.splice(0, nWordsReady);
                data.sigBytes -= nBytesReady;
              }
              return new WordArray.init(processedWords, nBytesReady);
            },
            /**
             * Creates a copy of this object.
             *
             * @return {Object} The clone.
             *
             * @example
             *
             *     var clone = bufferedBlockAlgorithm.clone();
             */
            clone: function() {
              var clone = Base.clone.call(this);
              clone._data = this._data.clone();
              return clone;
            },
            _minBufferSize: 0
          });
          var Hasher = C_lib.Hasher = BufferedBlockAlgorithm.extend({
            /**
             * Configuration options.
             */
            cfg: Base.extend(),
            /**
             * Initializes a newly created hasher.
             *
             * @param {Object} cfg (Optional) The configuration options to use for this hash computation.
             *
             * @example
             *
             *     var hasher = CryptoJS.algo.SHA256.create();
             */
            init: function(cfg) {
              this.cfg = this.cfg.extend(cfg);
              this.reset();
            },
            /**
             * Resets this hasher to its initial state.
             *
             * @example
             *
             *     hasher.reset();
             */
            reset: function() {
              BufferedBlockAlgorithm.reset.call(this);
              this._doReset();
            },
            /**
             * Updates this hasher with a message.
             *
             * @param {WordArray|string} messageUpdate The message to append.
             *
             * @return {Hasher} This hasher.
             *
             * @example
             *
             *     hasher.update('message');
             *     hasher.update(wordArray);
             */
            update: function(messageUpdate) {
              this._append(messageUpdate);
              this._process();
              return this;
            },
            /**
             * Finalizes the hash computation.
             * Note that the finalize operation is effectively a destructive, read-once operation.
             *
             * @param {WordArray|string} messageUpdate (Optional) A final message update.
             *
             * @return {WordArray} The hash.
             *
             * @example
             *
             *     var hash = hasher.finalize();
             *     var hash = hasher.finalize('message');
             *     var hash = hasher.finalize(wordArray);
             */
            finalize: function(messageUpdate) {
              if (messageUpdate) {
                this._append(messageUpdate);
              }
              var hash = this._doFinalize();
              return hash;
            },
            blockSize: 512 / 32,
            /**
             * Creates a shortcut function to a hasher's object interface.
             *
             * @param {Hasher} hasher The hasher to create a helper for.
             *
             * @return {Function} The shortcut function.
             *
             * @static
             *
             * @example
             *
             *     var SHA256 = CryptoJS.lib.Hasher._createHelper(CryptoJS.algo.SHA256);
             */
            _createHelper: function(hasher) {
              return function(message, cfg) {
                return new hasher.init(cfg).finalize(message);
              };
            },
            /**
             * Creates a shortcut function to the HMAC's object interface.
             *
             * @param {Hasher} hasher The hasher to use in this HMAC helper.
             *
             * @return {Function} The shortcut function.
             *
             * @static
             *
             * @example
             *
             *     var HmacSHA256 = CryptoJS.lib.Hasher._createHmacHelper(CryptoJS.algo.SHA256);
             */
            _createHmacHelper: function(hasher) {
              return function(message, key) {
                return new C_algo.HMAC.init(hasher, key).finalize(message);
              };
            }
          });
          var C_algo = C.algo = {};
          return C;
        })(Math);
        return CryptoJS;
      });
    }
  });

  // node_modules/crypto-js/x64-core.js
  var require_x64_core = __commonJS({
    "node_modules/crypto-js/x64-core.js"(exports, module) {
      (function(root, factory) {
        if (typeof exports === "object") {
          module.exports = exports = factory(require_core());
        } else if (typeof define === "function" && define.amd) {
          define(["./core"], factory);
        } else {
          factory(root.CryptoJS);
        }
      })(exports, function(CryptoJS) {
        (function(undefined2) {
          var C = CryptoJS;
          var C_lib = C.lib;
          var Base = C_lib.Base;
          var X32WordArray = C_lib.WordArray;
          var C_x64 = C.x64 = {};
          var X64Word = C_x64.Word = Base.extend({
            /**
             * Initializes a newly created 64-bit word.
             *
             * @param {number} high The high 32 bits.
             * @param {number} low The low 32 bits.
             *
             * @example
             *
             *     var x64Word = CryptoJS.x64.Word.create(0x00010203, 0x04050607);
             */
            init: function(high, low) {
              this.high = high;
              this.low = low;
            }
            /**
             * Bitwise NOTs this word.
             *
             * @return {X64Word} A new x64-Word object after negating.
             *
             * @example
             *
             *     var negated = x64Word.not();
             */
            // not: function () {
            // var high = ~this.high;
            // var low = ~this.low;
            // return X64Word.create(high, low);
            // },
            /**
             * Bitwise ANDs this word with the passed word.
             *
             * @param {X64Word} word The x64-Word to AND with this word.
             *
             * @return {X64Word} A new x64-Word object after ANDing.
             *
             * @example
             *
             *     var anded = x64Word.and(anotherX64Word);
             */
            // and: function (word) {
            // var high = this.high & word.high;
            // var low = this.low & word.low;
            // return X64Word.create(high, low);
            // },
            /**
             * Bitwise ORs this word with the passed word.
             *
             * @param {X64Word} word The x64-Word to OR with this word.
             *
             * @return {X64Word} A new x64-Word object after ORing.
             *
             * @example
             *
             *     var ored = x64Word.or(anotherX64Word);
             */
            // or: function (word) {
            // var high = this.high | word.high;
            // var low = this.low | word.low;
            // return X64Word.create(high, low);
            // },
            /**
             * Bitwise XORs this word with the passed word.
             *
             * @param {X64Word} word The x64-Word to XOR with this word.
             *
             * @return {X64Word} A new x64-Word object after XORing.
             *
             * @example
             *
             *     var xored = x64Word.xor(anotherX64Word);
             */
            // xor: function (word) {
            // var high = this.high ^ word.high;
            // var low = this.low ^ word.low;
            // return X64Word.create(high, low);
            // },
            /**
             * Shifts this word n bits to the left.
             *
             * @param {number} n The number of bits to shift.
             *
             * @return {X64Word} A new x64-Word object after shifting.
             *
             * @example
             *
             *     var shifted = x64Word.shiftL(25);
             */
            // shiftL: function (n) {
            // if (n < 32) {
            // var high = (this.high << n) | (this.low >>> (32 - n));
            // var low = this.low << n;
            // } else {
            // var high = this.low << (n - 32);
            // var low = 0;
            // }
            // return X64Word.create(high, low);
            // },
            /**
             * Shifts this word n bits to the right.
             *
             * @param {number} n The number of bits to shift.
             *
             * @return {X64Word} A new x64-Word object after shifting.
             *
             * @example
             *
             *     var shifted = x64Word.shiftR(7);
             */
            // shiftR: function (n) {
            // if (n < 32) {
            // var low = (this.low >>> n) | (this.high << (32 - n));
            // var high = this.high >>> n;
            // } else {
            // var low = this.high >>> (n - 32);
            // var high = 0;
            // }
            // return X64Word.create(high, low);
            // },
            /**
             * Rotates this word n bits to the left.
             *
             * @param {number} n The number of bits to rotate.
             *
             * @return {X64Word} A new x64-Word object after rotating.
             *
             * @example
             *
             *     var rotated = x64Word.rotL(25);
             */
            // rotL: function (n) {
            // return this.shiftL(n).or(this.shiftR(64 - n));
            // },
            /**
             * Rotates this word n bits to the right.
             *
             * @param {number} n The number of bits to rotate.
             *
             * @return {X64Word} A new x64-Word object after rotating.
             *
             * @example
             *
             *     var rotated = x64Word.rotR(7);
             */
            // rotR: function (n) {
            // return this.shiftR(n).or(this.shiftL(64 - n));
            // },
            /**
             * Adds this word with the passed word.
             *
             * @param {X64Word} word The x64-Word to add with this word.
             *
             * @return {X64Word} A new x64-Word object after adding.
             *
             * @example
             *
             *     var added = x64Word.add(anotherX64Word);
             */
            // add: function (word) {
            // var low = (this.low + word.low) | 0;
            // var carry = (low >>> 0) < (this.low >>> 0) ? 1 : 0;
            // var high = (this.high + word.high + carry) | 0;
            // return X64Word.create(high, low);
            // }
          });
          var X64WordArray = C_x64.WordArray = Base.extend({
            /**
             * Initializes a newly created word array.
             *
             * @param {Array} words (Optional) An array of CryptoJS.x64.Word objects.
             * @param {number} sigBytes (Optional) The number of significant bytes in the words.
             *
             * @example
             *
             *     var wordArray = CryptoJS.x64.WordArray.create();
             *
             *     var wordArray = CryptoJS.x64.WordArray.create([
             *         CryptoJS.x64.Word.create(0x00010203, 0x04050607),
             *         CryptoJS.x64.Word.create(0x18191a1b, 0x1c1d1e1f)
             *     ]);
             *
             *     var wordArray = CryptoJS.x64.WordArray.create([
             *         CryptoJS.x64.Word.create(0x00010203, 0x04050607),
             *         CryptoJS.x64.Word.create(0x18191a1b, 0x1c1d1e1f)
             *     ], 10);
             */
            init: function(words, sigBytes) {
              words = this.words = words || [];
              if (sigBytes != undefined2) {
                this.sigBytes = sigBytes;
              } else {
                this.sigBytes = words.length * 8;
              }
            },
            /**
             * Converts this 64-bit word array to a 32-bit word array.
             *
             * @return {CryptoJS.lib.WordArray} This word array's data as a 32-bit word array.
             *
             * @example
             *
             *     var x32WordArray = x64WordArray.toX32();
             */
            toX32: function() {
              var x64Words = this.words;
              var x64WordsLength = x64Words.length;
              var x32Words = [];
              for (var i = 0; i < x64WordsLength; i++) {
                var x64Word = x64Words[i];
                x32Words.push(x64Word.high);
                x32Words.push(x64Word.low);
              }
              return X32WordArray.create(x32Words, this.sigBytes);
            },
            /**
             * Creates a copy of this word array.
             *
             * @return {X64WordArray} The clone.
             *
             * @example
             *
             *     var clone = x64WordArray.clone();
             */
            clone: function() {
              var clone = Base.clone.call(this);
              var words = clone.words = this.words.slice(0);
              var wordsLength = words.length;
              for (var i = 0; i < wordsLength; i++) {
                words[i] = words[i].clone();
              }
              return clone;
            }
          });
        })();
        return CryptoJS;
      });
    }
  });

  // node_modules/crypto-js/lib-typedarrays.js
  var require_lib_typedarrays = __commonJS({
    "node_modules/crypto-js/lib-typedarrays.js"(exports, module) {
      (function(root, factory) {
        if (typeof exports === "object") {
          module.exports = exports = factory(require_core());
        } else if (typeof define === "function" && define.amd) {
          define(["./core"], factory);
        } else {
          factory(root.CryptoJS);
        }
      })(exports, function(CryptoJS) {
        (function() {
          if (typeof ArrayBuffer != "function") {
            return;
          }
          var C = CryptoJS;
          var C_lib = C.lib;
          var WordArray = C_lib.WordArray;
          var superInit = WordArray.init;
          var subInit = WordArray.init = function(typedArray) {
            if (typedArray instanceof ArrayBuffer) {
              typedArray = new Uint8Array(typedArray);
            }
            if (typedArray instanceof Int8Array || typeof Uint8ClampedArray !== "undefined" && typedArray instanceof Uint8ClampedArray || typedArray instanceof Int16Array || typedArray instanceof Uint16Array || typedArray instanceof Int32Array || typedArray instanceof Uint32Array || typedArray instanceof Float32Array || typedArray instanceof Float64Array) {
              typedArray = new Uint8Array(typedArray.buffer, typedArray.byteOffset, typedArray.byteLength);
            }
            if (typedArray instanceof Uint8Array) {
              var typedArrayByteLength = typedArray.byteLength;
              var words = [];
              for (var i = 0; i < typedArrayByteLength; i++) {
                words[i >>> 2] |= typedArray[i] << 24 - i % 4 * 8;
              }
              superInit.call(this, words, typedArrayByteLength);
            } else {
              superInit.apply(this, arguments);
            }
          };
          subInit.prototype = WordArray;
        })();
        return CryptoJS.lib.WordArray;
      });
    }
  });

  // node_modules/crypto-js/enc-utf16.js
  var require_enc_utf16 = __commonJS({
    "node_modules/crypto-js/enc-utf16.js"(exports, module) {
      (function(root, factory) {
        if (typeof exports === "object") {
          module.exports = exports = factory(require_core());
        } else if (typeof define === "function" && define.amd) {
          define(["./core"], factory);
        } else {
          factory(root.CryptoJS);
        }
      })(exports, function(CryptoJS) {
        (function() {
          var C = CryptoJS;
          var C_lib = C.lib;
          var WordArray = C_lib.WordArray;
          var C_enc = C.enc;
          var Utf16BE = C_enc.Utf16 = C_enc.Utf16BE = {
            /**
             * Converts a word array to a UTF-16 BE string.
             *
             * @param {WordArray} wordArray The word array.
             *
             * @return {string} The UTF-16 BE string.
             *
             * @static
             *
             * @example
             *
             *     var utf16String = CryptoJS.enc.Utf16.stringify(wordArray);
             */
            stringify: function(wordArray) {
              var words = wordArray.words;
              var sigBytes = wordArray.sigBytes;
              var utf16Chars = [];
              for (var i = 0; i < sigBytes; i += 2) {
                var codePoint = words[i >>> 2] >>> 16 - i % 4 * 8 & 65535;
                utf16Chars.push(String.fromCharCode(codePoint));
              }
              return utf16Chars.join("");
            },
            /**
             * Converts a UTF-16 BE string to a word array.
             *
             * @param {string} utf16Str The UTF-16 BE string.
             *
             * @return {WordArray} The word array.
             *
             * @static
             *
             * @example
             *
             *     var wordArray = CryptoJS.enc.Utf16.parse(utf16String);
             */
            parse: function(utf16Str) {
              var utf16StrLength = utf16Str.length;
              var words = [];
              for (var i = 0; i < utf16StrLength; i++) {
                words[i >>> 1] |= utf16Str.charCodeAt(i) << 16 - i % 2 * 16;
              }
              return WordArray.create(words, utf16StrLength * 2);
            }
          };
          C_enc.Utf16LE = {
            /**
             * Converts a word array to a UTF-16 LE string.
             *
             * @param {WordArray} wordArray The word array.
             *
             * @return {string} The UTF-16 LE string.
             *
             * @static
             *
             * @example
             *
             *     var utf16Str = CryptoJS.enc.Utf16LE.stringify(wordArray);
             */
            stringify: function(wordArray) {
              var words = wordArray.words;
              var sigBytes = wordArray.sigBytes;
              var utf16Chars = [];
              for (var i = 0; i < sigBytes; i += 2) {
                var codePoint = swapEndian(words[i >>> 2] >>> 16 - i % 4 * 8 & 65535);
                utf16Chars.push(String.fromCharCode(codePoint));
              }
              return utf16Chars.join("");
            },
            /**
             * Converts a UTF-16 LE string to a word array.
             *
             * @param {string} utf16Str The UTF-16 LE string.
             *
             * @return {WordArray} The word array.
             *
             * @static
             *
             * @example
             *
             *     var wordArray = CryptoJS.enc.Utf16LE.parse(utf16Str);
             */
            parse: function(utf16Str) {
              var utf16StrLength = utf16Str.length;
              var words = [];
              for (var i = 0; i < utf16StrLength; i++) {
                words[i >>> 1] |= swapEndian(utf16Str.charCodeAt(i) << 16 - i % 2 * 16);
              }
              return WordArray.create(words, utf16StrLength * 2);
            }
          };
          function swapEndian(word) {
            return word << 8 & 4278255360 | word >>> 8 & 16711935;
          }
        })();
        return CryptoJS.enc.Utf16;
      });
    }
  });

  // node_modules/crypto-js/enc-base64.js
  var require_enc_base64 = __commonJS({
    "node_modules/crypto-js/enc-base64.js"(exports, module) {
      (function(root, factory) {
        if (typeof exports === "object") {
          module.exports = exports = factory(require_core());
        } else if (typeof define === "function" && define.amd) {
          define(["./core"], factory);
        } else {
          factory(root.CryptoJS);
        }
      })(exports, function(CryptoJS) {
        (function() {
          var C = CryptoJS;
          var C_lib = C.lib;
          var WordArray = C_lib.WordArray;
          var C_enc = C.enc;
          var Base64 = C_enc.Base64 = {
            /**
             * Converts a word array to a Base64 string.
             *
             * @param {WordArray} wordArray The word array.
             *
             * @return {string} The Base64 string.
             *
             * @static
             *
             * @example
             *
             *     var base64String = CryptoJS.enc.Base64.stringify(wordArray);
             */
            stringify: function(wordArray) {
              var words = wordArray.words;
              var sigBytes = wordArray.sigBytes;
              var map = this._map;
              wordArray.clamp();
              var base64Chars = [];
              for (var i = 0; i < sigBytes; i += 3) {
                var byte1 = words[i >>> 2] >>> 24 - i % 4 * 8 & 255;
                var byte2 = words[i + 1 >>> 2] >>> 24 - (i + 1) % 4 * 8 & 255;
                var byte3 = words[i + 2 >>> 2] >>> 24 - (i + 2) % 4 * 8 & 255;
                var triplet = byte1 << 16 | byte2 << 8 | byte3;
                for (var j = 0; j < 4 && i + j * 0.75 < sigBytes; j++) {
                  base64Chars.push(map.charAt(triplet >>> 6 * (3 - j) & 63));
                }
              }
              var paddingChar = map.charAt(64);
              if (paddingChar) {
                while (base64Chars.length % 4) {
                  base64Chars.push(paddingChar);
                }
              }
              return base64Chars.join("");
            },
            /**
             * Converts a Base64 string to a word array.
             *
             * @param {string} base64Str The Base64 string.
             *
             * @return {WordArray} The word array.
             *
             * @static
             *
             * @example
             *
             *     var wordArray = CryptoJS.enc.Base64.parse(base64String);
             */
            parse: function(base64Str) {
              var base64StrLength = base64Str.length;
              var map = this._map;
              var reverseMap = this._reverseMap;
              if (!reverseMap) {
                reverseMap = this._reverseMap = [];
                for (var j = 0; j < map.length; j++) {
                  reverseMap[map.charCodeAt(j)] = j;
                }
              }
              var paddingChar = map.charAt(64);
              if (paddingChar) {
                var paddingIndex = base64Str.indexOf(paddingChar);
                if (paddingIndex !== -1) {
                  base64StrLength = paddingIndex;
                }
              }
              return parseLoop(base64Str, base64StrLength, reverseMap);
            },
            _map: "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/="
          };
          function parseLoop(base64Str, base64StrLength, reverseMap) {
            var words = [];
            var nBytes = 0;
            for (var i = 0; i < base64StrLength; i++) {
              if (i % 4) {
                var bits1 = reverseMap[base64Str.charCodeAt(i - 1)] << i % 4 * 2;
                var bits2 = reverseMap[base64Str.charCodeAt(i)] >>> 6 - i % 4 * 2;
                var bitsCombined = bits1 | bits2;
                words[nBytes >>> 2] |= bitsCombined << 24 - nBytes % 4 * 8;
                nBytes++;
              }
            }
            return WordArray.create(words, nBytes);
          }
        })();
        return CryptoJS.enc.Base64;
      });
    }
  });

  // node_modules/crypto-js/enc-base64url.js
  var require_enc_base64url = __commonJS({
    "node_modules/crypto-js/enc-base64url.js"(exports, module) {
      (function(root, factory) {
        if (typeof exports === "object") {
          module.exports = exports = factory(require_core());
        } else if (typeof define === "function" && define.amd) {
          define(["./core"], factory);
        } else {
          factory(root.CryptoJS);
        }
      })(exports, function(CryptoJS) {
        (function() {
          var C = CryptoJS;
          var C_lib = C.lib;
          var WordArray = C_lib.WordArray;
          var C_enc = C.enc;
          var Base64url = C_enc.Base64url = {
            /**
             * Converts a word array to a Base64url string.
             *
             * @param {WordArray} wordArray The word array.
             *
             * @param {boolean} urlSafe Whether to use url safe
             *
             * @return {string} The Base64url string.
             *
             * @static
             *
             * @example
             *
             *     var base64String = CryptoJS.enc.Base64url.stringify(wordArray);
             */
            stringify: function(wordArray, urlSafe) {
              if (urlSafe === void 0) {
                urlSafe = true;
              }
              var words = wordArray.words;
              var sigBytes = wordArray.sigBytes;
              var map = urlSafe ? this._safe_map : this._map;
              wordArray.clamp();
              var base64Chars = [];
              for (var i = 0; i < sigBytes; i += 3) {
                var byte1 = words[i >>> 2] >>> 24 - i % 4 * 8 & 255;
                var byte2 = words[i + 1 >>> 2] >>> 24 - (i + 1) % 4 * 8 & 255;
                var byte3 = words[i + 2 >>> 2] >>> 24 - (i + 2) % 4 * 8 & 255;
                var triplet = byte1 << 16 | byte2 << 8 | byte3;
                for (var j = 0; j < 4 && i + j * 0.75 < sigBytes; j++) {
                  base64Chars.push(map.charAt(triplet >>> 6 * (3 - j) & 63));
                }
              }
              var paddingChar = map.charAt(64);
              if (paddingChar) {
                while (base64Chars.length % 4) {
                  base64Chars.push(paddingChar);
                }
              }
              return base64Chars.join("");
            },
            /**
             * Converts a Base64url string to a word array.
             *
             * @param {string} base64Str The Base64url string.
             *
             * @param {boolean} urlSafe Whether to use url safe
             *
             * @return {WordArray} The word array.
             *
             * @static
             *
             * @example
             *
             *     var wordArray = CryptoJS.enc.Base64url.parse(base64String);
             */
            parse: function(base64Str, urlSafe) {
              if (urlSafe === void 0) {
                urlSafe = true;
              }
              var base64StrLength = base64Str.length;
              var map = urlSafe ? this._safe_map : this._map;
              var reverseMap = this._reverseMap;
              if (!reverseMap) {
                reverseMap = this._reverseMap = [];
                for (var j = 0; j < map.length; j++) {
                  reverseMap[map.charCodeAt(j)] = j;
                }
              }
              var paddingChar = map.charAt(64);
              if (paddingChar) {
                var paddingIndex = base64Str.indexOf(paddingChar);
                if (paddingIndex !== -1) {
                  base64StrLength = paddingIndex;
                }
              }
              return parseLoop(base64Str, base64StrLength, reverseMap);
            },
            _map: "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=",
            _safe_map: "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_"
          };
          function parseLoop(base64Str, base64StrLength, reverseMap) {
            var words = [];
            var nBytes = 0;
            for (var i = 0; i < base64StrLength; i++) {
              if (i % 4) {
                var bits1 = reverseMap[base64Str.charCodeAt(i - 1)] << i % 4 * 2;
                var bits2 = reverseMap[base64Str.charCodeAt(i)] >>> 6 - i % 4 * 2;
                var bitsCombined = bits1 | bits2;
                words[nBytes >>> 2] |= bitsCombined << 24 - nBytes % 4 * 8;
                nBytes++;
              }
            }
            return WordArray.create(words, nBytes);
          }
        })();
        return CryptoJS.enc.Base64url;
      });
    }
  });

  // node_modules/crypto-js/md5.js
  var require_md5 = __commonJS({
    "node_modules/crypto-js/md5.js"(exports, module) {
      (function(root, factory) {
        if (typeof exports === "object") {
          module.exports = exports = factory(require_core());
        } else if (typeof define === "function" && define.amd) {
          define(["./core"], factory);
        } else {
          factory(root.CryptoJS);
        }
      })(exports, function(CryptoJS) {
        (function(Math2) {
          var C = CryptoJS;
          var C_lib = C.lib;
          var WordArray = C_lib.WordArray;
          var Hasher = C_lib.Hasher;
          var C_algo = C.algo;
          var T = [];
          (function() {
            for (var i = 0; i < 64; i++) {
              T[i] = Math2.abs(Math2.sin(i + 1)) * 4294967296 | 0;
            }
          })();
          var MD5 = C_algo.MD5 = Hasher.extend({
            _doReset: function() {
              this._hash = new WordArray.init([
                1732584193,
                4023233417,
                2562383102,
                271733878
              ]);
            },
            _doProcessBlock: function(M, offset) {
              for (var i = 0; i < 16; i++) {
                var offset_i = offset + i;
                var M_offset_i = M[offset_i];
                M[offset_i] = (M_offset_i << 8 | M_offset_i >>> 24) & 16711935 | (M_offset_i << 24 | M_offset_i >>> 8) & 4278255360;
              }
              var H = this._hash.words;
              var M_offset_0 = M[offset + 0];
              var M_offset_1 = M[offset + 1];
              var M_offset_2 = M[offset + 2];
              var M_offset_3 = M[offset + 3];
              var M_offset_4 = M[offset + 4];
              var M_offset_5 = M[offset + 5];
              var M_offset_6 = M[offset + 6];
              var M_offset_7 = M[offset + 7];
              var M_offset_8 = M[offset + 8];
              var M_offset_9 = M[offset + 9];
              var M_offset_10 = M[offset + 10];
              var M_offset_11 = M[offset + 11];
              var M_offset_12 = M[offset + 12];
              var M_offset_13 = M[offset + 13];
              var M_offset_14 = M[offset + 14];
              var M_offset_15 = M[offset + 15];
              var a = H[0];
              var b = H[1];
              var c = H[2];
              var d = H[3];
              a = FF(a, b, c, d, M_offset_0, 7, T[0]);
              d = FF(d, a, b, c, M_offset_1, 12, T[1]);
              c = FF(c, d, a, b, M_offset_2, 17, T[2]);
              b = FF(b, c, d, a, M_offset_3, 22, T[3]);
              a = FF(a, b, c, d, M_offset_4, 7, T[4]);
              d = FF(d, a, b, c, M_offset_5, 12, T[5]);
              c = FF(c, d, a, b, M_offset_6, 17, T[6]);
              b = FF(b, c, d, a, M_offset_7, 22, T[7]);
              a = FF(a, b, c, d, M_offset_8, 7, T[8]);
              d = FF(d, a, b, c, M_offset_9, 12, T[9]);
              c = FF(c, d, a, b, M_offset_10, 17, T[10]);
              b = FF(b, c, d, a, M_offset_11, 22, T[11]);
              a = FF(a, b, c, d, M_offset_12, 7, T[12]);
              d = FF(d, a, b, c, M_offset_13, 12, T[13]);
              c = FF(c, d, a, b, M_offset_14, 17, T[14]);
              b = FF(b, c, d, a, M_offset_15, 22, T[15]);
              a = GG(a, b, c, d, M_offset_1, 5, T[16]);
              d = GG(d, a, b, c, M_offset_6, 9, T[17]);
              c = GG(c, d, a, b, M_offset_11, 14, T[18]);
              b = GG(b, c, d, a, M_offset_0, 20, T[19]);
              a = GG(a, b, c, d, M_offset_5, 5, T[20]);
              d = GG(d, a, b, c, M_offset_10, 9, T[21]);
              c = GG(c, d, a, b, M_offset_15, 14, T[22]);
              b = GG(b, c, d, a, M_offset_4, 20, T[23]);
              a = GG(a, b, c, d, M_offset_9, 5, T[24]);
              d = GG(d, a, b, c, M_offset_14, 9, T[25]);
              c = GG(c, d, a, b, M_offset_3, 14, T[26]);
              b = GG(b, c, d, a, M_offset_8, 20, T[27]);
              a = GG(a, b, c, d, M_offset_13, 5, T[28]);
              d = GG(d, a, b, c, M_offset_2, 9, T[29]);
              c = GG(c, d, a, b, M_offset_7, 14, T[30]);
              b = GG(b, c, d, a, M_offset_12, 20, T[31]);
              a = HH(a, b, c, d, M_offset_5, 4, T[32]);
              d = HH(d, a, b, c, M_offset_8, 11, T[33]);
              c = HH(c, d, a, b, M_offset_11, 16, T[34]);
              b = HH(b, c, d, a, M_offset_14, 23, T[35]);
              a = HH(a, b, c, d, M_offset_1, 4, T[36]);
              d = HH(d, a, b, c, M_offset_4, 11, T[37]);
              c = HH(c, d, a, b, M_offset_7, 16, T[38]);
              b = HH(b, c, d, a, M_offset_10, 23, T[39]);
              a = HH(a, b, c, d, M_offset_13, 4, T[40]);
              d = HH(d, a, b, c, M_offset_0, 11, T[41]);
              c = HH(c, d, a, b, M_offset_3, 16, T[42]);
              b = HH(b, c, d, a, M_offset_6, 23, T[43]);
              a = HH(a, b, c, d, M_offset_9, 4, T[44]);
              d = HH(d, a, b, c, M_offset_12, 11, T[45]);
              c = HH(c, d, a, b, M_offset_15, 16, T[46]);
              b = HH(b, c, d, a, M_offset_2, 23, T[47]);
              a = II(a, b, c, d, M_offset_0, 6, T[48]);
              d = II(d, a, b, c, M_offset_7, 10, T[49]);
              c = II(c, d, a, b, M_offset_14, 15, T[50]);
              b = II(b, c, d, a, M_offset_5, 21, T[51]);
              a = II(a, b, c, d, M_offset_12, 6, T[52]);
              d = II(d, a, b, c, M_offset_3, 10, T[53]);
              c = II(c, d, a, b, M_offset_10, 15, T[54]);
              b = II(b, c, d, a, M_offset_1, 21, T[55]);
              a = II(a, b, c, d, M_offset_8, 6, T[56]);
              d = II(d, a, b, c, M_offset_15, 10, T[57]);
              c = II(c, d, a, b, M_offset_6, 15, T[58]);
              b = II(b, c, d, a, M_offset_13, 21, T[59]);
              a = II(a, b, c, d, M_offset_4, 6, T[60]);
              d = II(d, a, b, c, M_offset_11, 10, T[61]);
              c = II(c, d, a, b, M_offset_2, 15, T[62]);
              b = II(b, c, d, a, M_offset_9, 21, T[63]);
              H[0] = H[0] + a | 0;
              H[1] = H[1] + b | 0;
              H[2] = H[2] + c | 0;
              H[3] = H[3] + d | 0;
            },
            _doFinalize: function() {
              var data = this._data;
              var dataWords = data.words;
              var nBitsTotal = this._nDataBytes * 8;
              var nBitsLeft = data.sigBytes * 8;
              dataWords[nBitsLeft >>> 5] |= 128 << 24 - nBitsLeft % 32;
              var nBitsTotalH = Math2.floor(nBitsTotal / 4294967296);
              var nBitsTotalL = nBitsTotal;
              dataWords[(nBitsLeft + 64 >>> 9 << 4) + 15] = (nBitsTotalH << 8 | nBitsTotalH >>> 24) & 16711935 | (nBitsTotalH << 24 | nBitsTotalH >>> 8) & 4278255360;
              dataWords[(nBitsLeft + 64 >>> 9 << 4) + 14] = (nBitsTotalL << 8 | nBitsTotalL >>> 24) & 16711935 | (nBitsTotalL << 24 | nBitsTotalL >>> 8) & 4278255360;
              data.sigBytes = (dataWords.length + 1) * 4;
              this._process();
              var hash = this._hash;
              var H = hash.words;
              for (var i = 0; i < 4; i++) {
                var H_i = H[i];
                H[i] = (H_i << 8 | H_i >>> 24) & 16711935 | (H_i << 24 | H_i >>> 8) & 4278255360;
              }
              return hash;
            },
            clone: function() {
              var clone = Hasher.clone.call(this);
              clone._hash = this._hash.clone();
              return clone;
            }
          });
          function FF(a, b, c, d, x, s, t) {
            var n = a + (b & c | ~b & d) + x + t;
            return (n << s | n >>> 32 - s) + b;
          }
          function GG(a, b, c, d, x, s, t) {
            var n = a + (b & d | c & ~d) + x + t;
            return (n << s | n >>> 32 - s) + b;
          }
          function HH(a, b, c, d, x, s, t) {
            var n = a + (b ^ c ^ d) + x + t;
            return (n << s | n >>> 32 - s) + b;
          }
          function II(a, b, c, d, x, s, t) {
            var n = a + (c ^ (b | ~d)) + x + t;
            return (n << s | n >>> 32 - s) + b;
          }
          C.MD5 = Hasher._createHelper(MD5);
          C.HmacMD5 = Hasher._createHmacHelper(MD5);
        })(Math);
        return CryptoJS.MD5;
      });
    }
  });

  // node_modules/crypto-js/sha1.js
  var require_sha1 = __commonJS({
    "node_modules/crypto-js/sha1.js"(exports, module) {
      (function(root, factory) {
        if (typeof exports === "object") {
          module.exports = exports = factory(require_core());
        } else if (typeof define === "function" && define.amd) {
          define(["./core"], factory);
        } else {
          factory(root.CryptoJS);
        }
      })(exports, function(CryptoJS) {
        (function() {
          var C = CryptoJS;
          var C_lib = C.lib;
          var WordArray = C_lib.WordArray;
          var Hasher = C_lib.Hasher;
          var C_algo = C.algo;
          var W = [];
          var SHA1 = C_algo.SHA1 = Hasher.extend({
            _doReset: function() {
              this._hash = new WordArray.init([
                1732584193,
                4023233417,
                2562383102,
                271733878,
                3285377520
              ]);
            },
            _doProcessBlock: function(M, offset) {
              var H = this._hash.words;
              var a = H[0];
              var b = H[1];
              var c = H[2];
              var d = H[3];
              var e = H[4];
              for (var i = 0; i < 80; i++) {
                if (i < 16) {
                  W[i] = M[offset + i] | 0;
                } else {
                  var n = W[i - 3] ^ W[i - 8] ^ W[i - 14] ^ W[i - 16];
                  W[i] = n << 1 | n >>> 31;
                }
                var t = (a << 5 | a >>> 27) + e + W[i];
                if (i < 20) {
                  t += (b & c | ~b & d) + 1518500249;
                } else if (i < 40) {
                  t += (b ^ c ^ d) + 1859775393;
                } else if (i < 60) {
                  t += (b & c | b & d | c & d) - 1894007588;
                } else {
                  t += (b ^ c ^ d) - 899497514;
                }
                e = d;
                d = c;
                c = b << 30 | b >>> 2;
                b = a;
                a = t;
              }
              H[0] = H[0] + a | 0;
              H[1] = H[1] + b | 0;
              H[2] = H[2] + c | 0;
              H[3] = H[3] + d | 0;
              H[4] = H[4] + e | 0;
            },
            _doFinalize: function() {
              var data = this._data;
              var dataWords = data.words;
              var nBitsTotal = this._nDataBytes * 8;
              var nBitsLeft = data.sigBytes * 8;
              dataWords[nBitsLeft >>> 5] |= 128 << 24 - nBitsLeft % 32;
              dataWords[(nBitsLeft + 64 >>> 9 << 4) + 14] = Math.floor(nBitsTotal / 4294967296);
              dataWords[(nBitsLeft + 64 >>> 9 << 4) + 15] = nBitsTotal;
              data.sigBytes = dataWords.length * 4;
              this._process();
              return this._hash;
            },
            clone: function() {
              var clone = Hasher.clone.call(this);
              clone._hash = this._hash.clone();
              return clone;
            }
          });
          C.SHA1 = Hasher._createHelper(SHA1);
          C.HmacSHA1 = Hasher._createHmacHelper(SHA1);
        })();
        return CryptoJS.SHA1;
      });
    }
  });

  // node_modules/crypto-js/sha256.js
  var require_sha256 = __commonJS({
    "node_modules/crypto-js/sha256.js"(exports, module) {
      (function(root, factory) {
        if (typeof exports === "object") {
          module.exports = exports = factory(require_core());
        } else if (typeof define === "function" && define.amd) {
          define(["./core"], factory);
        } else {
          factory(root.CryptoJS);
        }
      })(exports, function(CryptoJS) {
        (function(Math2) {
          var C = CryptoJS;
          var C_lib = C.lib;
          var WordArray = C_lib.WordArray;
          var Hasher = C_lib.Hasher;
          var C_algo = C.algo;
          var H = [];
          var K = [];
          (function() {
            function isPrime(n2) {
              var sqrtN = Math2.sqrt(n2);
              for (var factor = 2; factor <= sqrtN; factor++) {
                if (!(n2 % factor)) {
                  return false;
                }
              }
              return true;
            }
            function getFractionalBits(n2) {
              return (n2 - (n2 | 0)) * 4294967296 | 0;
            }
            var n = 2;
            var nPrime = 0;
            while (nPrime < 64) {
              if (isPrime(n)) {
                if (nPrime < 8) {
                  H[nPrime] = getFractionalBits(Math2.pow(n, 1 / 2));
                }
                K[nPrime] = getFractionalBits(Math2.pow(n, 1 / 3));
                nPrime++;
              }
              n++;
            }
          })();
          var W = [];
          var SHA256 = C_algo.SHA256 = Hasher.extend({
            _doReset: function() {
              this._hash = new WordArray.init(H.slice(0));
            },
            _doProcessBlock: function(M, offset) {
              var H2 = this._hash.words;
              var a = H2[0];
              var b = H2[1];
              var c = H2[2];
              var d = H2[3];
              var e = H2[4];
              var f = H2[5];
              var g = H2[6];
              var h = H2[7];
              for (var i = 0; i < 64; i++) {
                if (i < 16) {
                  W[i] = M[offset + i] | 0;
                } else {
                  var gamma0x = W[i - 15];
                  var gamma0 = (gamma0x << 25 | gamma0x >>> 7) ^ (gamma0x << 14 | gamma0x >>> 18) ^ gamma0x >>> 3;
                  var gamma1x = W[i - 2];
                  var gamma1 = (gamma1x << 15 | gamma1x >>> 17) ^ (gamma1x << 13 | gamma1x >>> 19) ^ gamma1x >>> 10;
                  W[i] = gamma0 + W[i - 7] + gamma1 + W[i - 16];
                }
                var ch = e & f ^ ~e & g;
                var maj = a & b ^ a & c ^ b & c;
                var sigma0 = (a << 30 | a >>> 2) ^ (a << 19 | a >>> 13) ^ (a << 10 | a >>> 22);
                var sigma1 = (e << 26 | e >>> 6) ^ (e << 21 | e >>> 11) ^ (e << 7 | e >>> 25);
                var t1 = h + sigma1 + ch + K[i] + W[i];
                var t2 = sigma0 + maj;
                h = g;
                g = f;
                f = e;
                e = d + t1 | 0;
                d = c;
                c = b;
                b = a;
                a = t1 + t2 | 0;
              }
              H2[0] = H2[0] + a | 0;
              H2[1] = H2[1] + b | 0;
              H2[2] = H2[2] + c | 0;
              H2[3] = H2[3] + d | 0;
              H2[4] = H2[4] + e | 0;
              H2[5] = H2[5] + f | 0;
              H2[6] = H2[6] + g | 0;
              H2[7] = H2[7] + h | 0;
            },
            _doFinalize: function() {
              var data = this._data;
              var dataWords = data.words;
              var nBitsTotal = this._nDataBytes * 8;
              var nBitsLeft = data.sigBytes * 8;
              dataWords[nBitsLeft >>> 5] |= 128 << 24 - nBitsLeft % 32;
              dataWords[(nBitsLeft + 64 >>> 9 << 4) + 14] = Math2.floor(nBitsTotal / 4294967296);
              dataWords[(nBitsLeft + 64 >>> 9 << 4) + 15] = nBitsTotal;
              data.sigBytes = dataWords.length * 4;
              this._process();
              return this._hash;
            },
            clone: function() {
              var clone = Hasher.clone.call(this);
              clone._hash = this._hash.clone();
              return clone;
            }
          });
          C.SHA256 = Hasher._createHelper(SHA256);
          C.HmacSHA256 = Hasher._createHmacHelper(SHA256);
        })(Math);
        return CryptoJS.SHA256;
      });
    }
  });

  // node_modules/crypto-js/sha224.js
  var require_sha224 = __commonJS({
    "node_modules/crypto-js/sha224.js"(exports, module) {
      (function(root, factory, undef) {
        if (typeof exports === "object") {
          module.exports = exports = factory(require_core(), require_sha256());
        } else if (typeof define === "function" && define.amd) {
          define(["./core", "./sha256"], factory);
        } else {
          factory(root.CryptoJS);
        }
      })(exports, function(CryptoJS) {
        (function() {
          var C = CryptoJS;
          var C_lib = C.lib;
          var WordArray = C_lib.WordArray;
          var C_algo = C.algo;
          var SHA256 = C_algo.SHA256;
          var SHA224 = C_algo.SHA224 = SHA256.extend({
            _doReset: function() {
              this._hash = new WordArray.init([
                3238371032,
                914150663,
                812702999,
                4144912697,
                4290775857,
                1750603025,
                1694076839,
                3204075428
              ]);
            },
            _doFinalize: function() {
              var hash = SHA256._doFinalize.call(this);
              hash.sigBytes -= 4;
              return hash;
            }
          });
          C.SHA224 = SHA256._createHelper(SHA224);
          C.HmacSHA224 = SHA256._createHmacHelper(SHA224);
        })();
        return CryptoJS.SHA224;
      });
    }
  });

  // node_modules/crypto-js/sha512.js
  var require_sha512 = __commonJS({
    "node_modules/crypto-js/sha512.js"(exports, module) {
      (function(root, factory, undef) {
        if (typeof exports === "object") {
          module.exports = exports = factory(require_core(), require_x64_core());
        } else if (typeof define === "function" && define.amd) {
          define(["./core", "./x64-core"], factory);
        } else {
          factory(root.CryptoJS);
        }
      })(exports, function(CryptoJS) {
        (function() {
          var C = CryptoJS;
          var C_lib = C.lib;
          var Hasher = C_lib.Hasher;
          var C_x64 = C.x64;
          var X64Word = C_x64.Word;
          var X64WordArray = C_x64.WordArray;
          var C_algo = C.algo;
          function X64Word_create() {
            return X64Word.create.apply(X64Word, arguments);
          }
          var K = [
            X64Word_create(1116352408, 3609767458),
            X64Word_create(1899447441, 602891725),
            X64Word_create(3049323471, 3964484399),
            X64Word_create(3921009573, 2173295548),
            X64Word_create(961987163, 4081628472),
            X64Word_create(1508970993, 3053834265),
            X64Word_create(2453635748, 2937671579),
            X64Word_create(2870763221, 3664609560),
            X64Word_create(3624381080, 2734883394),
            X64Word_create(310598401, 1164996542),
            X64Word_create(607225278, 1323610764),
            X64Word_create(1426881987, 3590304994),
            X64Word_create(1925078388, 4068182383),
            X64Word_create(2162078206, 991336113),
            X64Word_create(2614888103, 633803317),
            X64Word_create(3248222580, 3479774868),
            X64Word_create(3835390401, 2666613458),
            X64Word_create(4022224774, 944711139),
            X64Word_create(264347078, 2341262773),
            X64Word_create(604807628, 2007800933),
            X64Word_create(770255983, 1495990901),
            X64Word_create(1249150122, 1856431235),
            X64Word_create(1555081692, 3175218132),
            X64Word_create(1996064986, 2198950837),
            X64Word_create(2554220882, 3999719339),
            X64Word_create(2821834349, 766784016),
            X64Word_create(2952996808, 2566594879),
            X64Word_create(3210313671, 3203337956),
            X64Word_create(3336571891, 1034457026),
            X64Word_create(3584528711, 2466948901),
            X64Word_create(113926993, 3758326383),
            X64Word_create(338241895, 168717936),
            X64Word_create(666307205, 1188179964),
            X64Word_create(773529912, 1546045734),
            X64Word_create(1294757372, 1522805485),
            X64Word_create(1396182291, 2643833823),
            X64Word_create(1695183700, 2343527390),
            X64Word_create(1986661051, 1014477480),
            X64Word_create(2177026350, 1206759142),
            X64Word_create(2456956037, 344077627),
            X64Word_create(2730485921, 1290863460),
            X64Word_create(2820302411, 3158454273),
            X64Word_create(3259730800, 3505952657),
            X64Word_create(3345764771, 106217008),
            X64Word_create(3516065817, 3606008344),
            X64Word_create(3600352804, 1432725776),
            X64Word_create(4094571909, 1467031594),
            X64Word_create(275423344, 851169720),
            X64Word_create(430227734, 3100823752),
            X64Word_create(506948616, 1363258195),
            X64Word_create(659060556, 3750685593),
            X64Word_create(883997877, 3785050280),
            X64Word_create(958139571, 3318307427),
            X64Word_create(1322822218, 3812723403),
            X64Word_create(1537002063, 2003034995),
            X64Word_create(1747873779, 3602036899),
            X64Word_create(1955562222, 1575990012),
            X64Word_create(2024104815, 1125592928),
            X64Word_create(2227730452, 2716904306),
            X64Word_create(2361852424, 442776044),
            X64Word_create(2428436474, 593698344),
            X64Word_create(2756734187, 3733110249),
            X64Word_create(3204031479, 2999351573),
            X64Word_create(3329325298, 3815920427),
            X64Word_create(3391569614, 3928383900),
            X64Word_create(3515267271, 566280711),
            X64Word_create(3940187606, 3454069534),
            X64Word_create(4118630271, 4000239992),
            X64Word_create(116418474, 1914138554),
            X64Word_create(174292421, 2731055270),
            X64Word_create(289380356, 3203993006),
            X64Word_create(460393269, 320620315),
            X64Word_create(685471733, 587496836),
            X64Word_create(852142971, 1086792851),
            X64Word_create(1017036298, 365543100),
            X64Word_create(1126000580, 2618297676),
            X64Word_create(1288033470, 3409855158),
            X64Word_create(1501505948, 4234509866),
            X64Word_create(1607167915, 987167468),
            X64Word_create(1816402316, 1246189591)
          ];
          var W = [];
          (function() {
            for (var i = 0; i < 80; i++) {
              W[i] = X64Word_create();
            }
          })();
          var SHA512 = C_algo.SHA512 = Hasher.extend({
            _doReset: function() {
              this._hash = new X64WordArray.init([
                new X64Word.init(1779033703, 4089235720),
                new X64Word.init(3144134277, 2227873595),
                new X64Word.init(1013904242, 4271175723),
                new X64Word.init(2773480762, 1595750129),
                new X64Word.init(1359893119, 2917565137),
                new X64Word.init(2600822924, 725511199),
                new X64Word.init(528734635, 4215389547),
                new X64Word.init(1541459225, 327033209)
              ]);
            },
            _doProcessBlock: function(M, offset) {
              var H = this._hash.words;
              var H0 = H[0];
              var H1 = H[1];
              var H2 = H[2];
              var H3 = H[3];
              var H4 = H[4];
              var H5 = H[5];
              var H6 = H[6];
              var H7 = H[7];
              var H0h = H0.high;
              var H0l = H0.low;
              var H1h = H1.high;
              var H1l = H1.low;
              var H2h = H2.high;
              var H2l = H2.low;
              var H3h = H3.high;
              var H3l = H3.low;
              var H4h = H4.high;
              var H4l = H4.low;
              var H5h = H5.high;
              var H5l = H5.low;
              var H6h = H6.high;
              var H6l = H6.low;
              var H7h = H7.high;
              var H7l = H7.low;
              var ah = H0h;
              var al = H0l;
              var bh = H1h;
              var bl = H1l;
              var ch = H2h;
              var cl = H2l;
              var dh = H3h;
              var dl = H3l;
              var eh = H4h;
              var el = H4l;
              var fh = H5h;
              var fl = H5l;
              var gh = H6h;
              var gl = H6l;
              var hh = H7h;
              var hl = H7l;
              for (var i = 0; i < 80; i++) {
                var Wil;
                var Wih;
                var Wi = W[i];
                if (i < 16) {
                  Wih = Wi.high = M[offset + i * 2] | 0;
                  Wil = Wi.low = M[offset + i * 2 + 1] | 0;
                } else {
                  var gamma0x = W[i - 15];
                  var gamma0xh = gamma0x.high;
                  var gamma0xl = gamma0x.low;
                  var gamma0h = (gamma0xh >>> 1 | gamma0xl << 31) ^ (gamma0xh >>> 8 | gamma0xl << 24) ^ gamma0xh >>> 7;
                  var gamma0l = (gamma0xl >>> 1 | gamma0xh << 31) ^ (gamma0xl >>> 8 | gamma0xh << 24) ^ (gamma0xl >>> 7 | gamma0xh << 25);
                  var gamma1x = W[i - 2];
                  var gamma1xh = gamma1x.high;
                  var gamma1xl = gamma1x.low;
                  var gamma1h = (gamma1xh >>> 19 | gamma1xl << 13) ^ (gamma1xh << 3 | gamma1xl >>> 29) ^ gamma1xh >>> 6;
                  var gamma1l = (gamma1xl >>> 19 | gamma1xh << 13) ^ (gamma1xl << 3 | gamma1xh >>> 29) ^ (gamma1xl >>> 6 | gamma1xh << 26);
                  var Wi7 = W[i - 7];
                  var Wi7h = Wi7.high;
                  var Wi7l = Wi7.low;
                  var Wi16 = W[i - 16];
                  var Wi16h = Wi16.high;
                  var Wi16l = Wi16.low;
                  Wil = gamma0l + Wi7l;
                  Wih = gamma0h + Wi7h + (Wil >>> 0 < gamma0l >>> 0 ? 1 : 0);
                  Wil = Wil + gamma1l;
                  Wih = Wih + gamma1h + (Wil >>> 0 < gamma1l >>> 0 ? 1 : 0);
                  Wil = Wil + Wi16l;
                  Wih = Wih + Wi16h + (Wil >>> 0 < Wi16l >>> 0 ? 1 : 0);
                  Wi.high = Wih;
                  Wi.low = Wil;
                }
                var chh = eh & fh ^ ~eh & gh;
                var chl = el & fl ^ ~el & gl;
                var majh = ah & bh ^ ah & ch ^ bh & ch;
                var majl = al & bl ^ al & cl ^ bl & cl;
                var sigma0h = (ah >>> 28 | al << 4) ^ (ah << 30 | al >>> 2) ^ (ah << 25 | al >>> 7);
                var sigma0l = (al >>> 28 | ah << 4) ^ (al << 30 | ah >>> 2) ^ (al << 25 | ah >>> 7);
                var sigma1h = (eh >>> 14 | el << 18) ^ (eh >>> 18 | el << 14) ^ (eh << 23 | el >>> 9);
                var sigma1l = (el >>> 14 | eh << 18) ^ (el >>> 18 | eh << 14) ^ (el << 23 | eh >>> 9);
                var Ki = K[i];
                var Kih = Ki.high;
                var Kil = Ki.low;
                var t1l = hl + sigma1l;
                var t1h = hh + sigma1h + (t1l >>> 0 < hl >>> 0 ? 1 : 0);
                var t1l = t1l + chl;
                var t1h = t1h + chh + (t1l >>> 0 < chl >>> 0 ? 1 : 0);
                var t1l = t1l + Kil;
                var t1h = t1h + Kih + (t1l >>> 0 < Kil >>> 0 ? 1 : 0);
                var t1l = t1l + Wil;
                var t1h = t1h + Wih + (t1l >>> 0 < Wil >>> 0 ? 1 : 0);
                var t2l = sigma0l + majl;
                var t2h = sigma0h + majh + (t2l >>> 0 < sigma0l >>> 0 ? 1 : 0);
                hh = gh;
                hl = gl;
                gh = fh;
                gl = fl;
                fh = eh;
                fl = el;
                el = dl + t1l | 0;
                eh = dh + t1h + (el >>> 0 < dl >>> 0 ? 1 : 0) | 0;
                dh = ch;
                dl = cl;
                ch = bh;
                cl = bl;
                bh = ah;
                bl = al;
                al = t1l + t2l | 0;
                ah = t1h + t2h + (al >>> 0 < t1l >>> 0 ? 1 : 0) | 0;
              }
              H0l = H0.low = H0l + al;
              H0.high = H0h + ah + (H0l >>> 0 < al >>> 0 ? 1 : 0);
              H1l = H1.low = H1l + bl;
              H1.high = H1h + bh + (H1l >>> 0 < bl >>> 0 ? 1 : 0);
              H2l = H2.low = H2l + cl;
              H2.high = H2h + ch + (H2l >>> 0 < cl >>> 0 ? 1 : 0);
              H3l = H3.low = H3l + dl;
              H3.high = H3h + dh + (H3l >>> 0 < dl >>> 0 ? 1 : 0);
              H4l = H4.low = H4l + el;
              H4.high = H4h + eh + (H4l >>> 0 < el >>> 0 ? 1 : 0);
              H5l = H5.low = H5l + fl;
              H5.high = H5h + fh + (H5l >>> 0 < fl >>> 0 ? 1 : 0);
              H6l = H6.low = H6l + gl;
              H6.high = H6h + gh + (H6l >>> 0 < gl >>> 0 ? 1 : 0);
              H7l = H7.low = H7l + hl;
              H7.high = H7h + hh + (H7l >>> 0 < hl >>> 0 ? 1 : 0);
            },
            _doFinalize: function() {
              var data = this._data;
              var dataWords = data.words;
              var nBitsTotal = this._nDataBytes * 8;
              var nBitsLeft = data.sigBytes * 8;
              dataWords[nBitsLeft >>> 5] |= 128 << 24 - nBitsLeft % 32;
              dataWords[(nBitsLeft + 128 >>> 10 << 5) + 30] = Math.floor(nBitsTotal / 4294967296);
              dataWords[(nBitsLeft + 128 >>> 10 << 5) + 31] = nBitsTotal;
              data.sigBytes = dataWords.length * 4;
              this._process();
              var hash = this._hash.toX32();
              return hash;
            },
            clone: function() {
              var clone = Hasher.clone.call(this);
              clone._hash = this._hash.clone();
              return clone;
            },
            blockSize: 1024 / 32
          });
          C.SHA512 = Hasher._createHelper(SHA512);
          C.HmacSHA512 = Hasher._createHmacHelper(SHA512);
        })();
        return CryptoJS.SHA512;
      });
    }
  });

  // node_modules/crypto-js/sha384.js
  var require_sha384 = __commonJS({
    "node_modules/crypto-js/sha384.js"(exports, module) {
      (function(root, factory, undef) {
        if (typeof exports === "object") {
          module.exports = exports = factory(require_core(), require_x64_core(), require_sha512());
        } else if (typeof define === "function" && define.amd) {
          define(["./core", "./x64-core", "./sha512"], factory);
        } else {
          factory(root.CryptoJS);
        }
      })(exports, function(CryptoJS) {
        (function() {
          var C = CryptoJS;
          var C_x64 = C.x64;
          var X64Word = C_x64.Word;
          var X64WordArray = C_x64.WordArray;
          var C_algo = C.algo;
          var SHA512 = C_algo.SHA512;
          var SHA384 = C_algo.SHA384 = SHA512.extend({
            _doReset: function() {
              this._hash = new X64WordArray.init([
                new X64Word.init(3418070365, 3238371032),
                new X64Word.init(1654270250, 914150663),
                new X64Word.init(2438529370, 812702999),
                new X64Word.init(355462360, 4144912697),
                new X64Word.init(1731405415, 4290775857),
                new X64Word.init(2394180231, 1750603025),
                new X64Word.init(3675008525, 1694076839),
                new X64Word.init(1203062813, 3204075428)
              ]);
            },
            _doFinalize: function() {
              var hash = SHA512._doFinalize.call(this);
              hash.sigBytes -= 16;
              return hash;
            }
          });
          C.SHA384 = SHA512._createHelper(SHA384);
          C.HmacSHA384 = SHA512._createHmacHelper(SHA384);
        })();
        return CryptoJS.SHA384;
      });
    }
  });

  // node_modules/crypto-js/sha3.js
  var require_sha3 = __commonJS({
    "node_modules/crypto-js/sha3.js"(exports, module) {
      (function(root, factory, undef) {
        if (typeof exports === "object") {
          module.exports = exports = factory(require_core(), require_x64_core());
        } else if (typeof define === "function" && define.amd) {
          define(["./core", "./x64-core"], factory);
        } else {
          factory(root.CryptoJS);
        }
      })(exports, function(CryptoJS) {
        (function(Math2) {
          var C = CryptoJS;
          var C_lib = C.lib;
          var WordArray = C_lib.WordArray;
          var Hasher = C_lib.Hasher;
          var C_x64 = C.x64;
          var X64Word = C_x64.Word;
          var C_algo = C.algo;
          var RHO_OFFSETS = [];
          var PI_INDEXES = [];
          var ROUND_CONSTANTS = [];
          (function() {
            var x = 1, y = 0;
            for (var t = 0; t < 24; t++) {
              RHO_OFFSETS[x + 5 * y] = (t + 1) * (t + 2) / 2 % 64;
              var newX = y % 5;
              var newY = (2 * x + 3 * y) % 5;
              x = newX;
              y = newY;
            }
            for (var x = 0; x < 5; x++) {
              for (var y = 0; y < 5; y++) {
                PI_INDEXES[x + 5 * y] = y + (2 * x + 3 * y) % 5 * 5;
              }
            }
            var LFSR = 1;
            for (var i = 0; i < 24; i++) {
              var roundConstantMsw = 0;
              var roundConstantLsw = 0;
              for (var j = 0; j < 7; j++) {
                if (LFSR & 1) {
                  var bitPosition = (1 << j) - 1;
                  if (bitPosition < 32) {
                    roundConstantLsw ^= 1 << bitPosition;
                  } else {
                    roundConstantMsw ^= 1 << bitPosition - 32;
                  }
                }
                if (LFSR & 128) {
                  LFSR = LFSR << 1 ^ 113;
                } else {
                  LFSR <<= 1;
                }
              }
              ROUND_CONSTANTS[i] = X64Word.create(roundConstantMsw, roundConstantLsw);
            }
          })();
          var T = [];
          (function() {
            for (var i = 0; i < 25; i++) {
              T[i] = X64Word.create();
            }
          })();
          var SHA3 = C_algo.SHA3 = Hasher.extend({
            /**
             * Configuration options.
             *
             * @property {number} outputLength
             *   The desired number of bits in the output hash.
             *   Only values permitted are: 224, 256, 384, 512.
             *   Default: 512
             */
            cfg: Hasher.cfg.extend({
              outputLength: 512
            }),
            _doReset: function() {
              var state = this._state = [];
              for (var i = 0; i < 25; i++) {
                state[i] = new X64Word.init();
              }
              this.blockSize = (1600 - 2 * this.cfg.outputLength) / 32;
            },
            _doProcessBlock: function(M, offset) {
              var state = this._state;
              var nBlockSizeLanes = this.blockSize / 2;
              for (var i = 0; i < nBlockSizeLanes; i++) {
                var M2i = M[offset + 2 * i];
                var M2i1 = M[offset + 2 * i + 1];
                M2i = (M2i << 8 | M2i >>> 24) & 16711935 | (M2i << 24 | M2i >>> 8) & 4278255360;
                M2i1 = (M2i1 << 8 | M2i1 >>> 24) & 16711935 | (M2i1 << 24 | M2i1 >>> 8) & 4278255360;
                var lane = state[i];
                lane.high ^= M2i1;
                lane.low ^= M2i;
              }
              for (var round = 0; round < 24; round++) {
                for (var x = 0; x < 5; x++) {
                  var tMsw = 0, tLsw = 0;
                  for (var y = 0; y < 5; y++) {
                    var lane = state[x + 5 * y];
                    tMsw ^= lane.high;
                    tLsw ^= lane.low;
                  }
                  var Tx = T[x];
                  Tx.high = tMsw;
                  Tx.low = tLsw;
                }
                for (var x = 0; x < 5; x++) {
                  var Tx4 = T[(x + 4) % 5];
                  var Tx1 = T[(x + 1) % 5];
                  var Tx1Msw = Tx1.high;
                  var Tx1Lsw = Tx1.low;
                  var tMsw = Tx4.high ^ (Tx1Msw << 1 | Tx1Lsw >>> 31);
                  var tLsw = Tx4.low ^ (Tx1Lsw << 1 | Tx1Msw >>> 31);
                  for (var y = 0; y < 5; y++) {
                    var lane = state[x + 5 * y];
                    lane.high ^= tMsw;
                    lane.low ^= tLsw;
                  }
                }
                for (var laneIndex = 1; laneIndex < 25; laneIndex++) {
                  var tMsw;
                  var tLsw;
                  var lane = state[laneIndex];
                  var laneMsw = lane.high;
                  var laneLsw = lane.low;
                  var rhoOffset = RHO_OFFSETS[laneIndex];
                  if (rhoOffset < 32) {
                    tMsw = laneMsw << rhoOffset | laneLsw >>> 32 - rhoOffset;
                    tLsw = laneLsw << rhoOffset | laneMsw >>> 32 - rhoOffset;
                  } else {
                    tMsw = laneLsw << rhoOffset - 32 | laneMsw >>> 64 - rhoOffset;
                    tLsw = laneMsw << rhoOffset - 32 | laneLsw >>> 64 - rhoOffset;
                  }
                  var TPiLane = T[PI_INDEXES[laneIndex]];
                  TPiLane.high = tMsw;
                  TPiLane.low = tLsw;
                }
                var T0 = T[0];
                var state0 = state[0];
                T0.high = state0.high;
                T0.low = state0.low;
                for (var x = 0; x < 5; x++) {
                  for (var y = 0; y < 5; y++) {
                    var laneIndex = x + 5 * y;
                    var lane = state[laneIndex];
                    var TLane = T[laneIndex];
                    var Tx1Lane = T[(x + 1) % 5 + 5 * y];
                    var Tx2Lane = T[(x + 2) % 5 + 5 * y];
                    lane.high = TLane.high ^ ~Tx1Lane.high & Tx2Lane.high;
                    lane.low = TLane.low ^ ~Tx1Lane.low & Tx2Lane.low;
                  }
                }
                var lane = state[0];
                var roundConstant = ROUND_CONSTANTS[round];
                lane.high ^= roundConstant.high;
                lane.low ^= roundConstant.low;
              }
            },
            _doFinalize: function() {
              var data = this._data;
              var dataWords = data.words;
              var nBitsTotal = this._nDataBytes * 8;
              var nBitsLeft = data.sigBytes * 8;
              var blockSizeBits = this.blockSize * 32;
              dataWords[nBitsLeft >>> 5] |= 1 << 24 - nBitsLeft % 32;
              dataWords[(Math2.ceil((nBitsLeft + 1) / blockSizeBits) * blockSizeBits >>> 5) - 1] |= 128;
              data.sigBytes = dataWords.length * 4;
              this._process();
              var state = this._state;
              var outputLengthBytes = this.cfg.outputLength / 8;
              var outputLengthLanes = outputLengthBytes / 8;
              var hashWords = [];
              for (var i = 0; i < outputLengthLanes; i++) {
                var lane = state[i];
                var laneMsw = lane.high;
                var laneLsw = lane.low;
                laneMsw = (laneMsw << 8 | laneMsw >>> 24) & 16711935 | (laneMsw << 24 | laneMsw >>> 8) & 4278255360;
                laneLsw = (laneLsw << 8 | laneLsw >>> 24) & 16711935 | (laneLsw << 24 | laneLsw >>> 8) & 4278255360;
                hashWords.push(laneLsw);
                hashWords.push(laneMsw);
              }
              return new WordArray.init(hashWords, outputLengthBytes);
            },
            clone: function() {
              var clone = Hasher.clone.call(this);
              var state = clone._state = this._state.slice(0);
              for (var i = 0; i < 25; i++) {
                state[i] = state[i].clone();
              }
              return clone;
            }
          });
          C.SHA3 = Hasher._createHelper(SHA3);
          C.HmacSHA3 = Hasher._createHmacHelper(SHA3);
        })(Math);
        return CryptoJS.SHA3;
      });
    }
  });

  // node_modules/crypto-js/ripemd160.js
  var require_ripemd160 = __commonJS({
    "node_modules/crypto-js/ripemd160.js"(exports, module) {
      (function(root, factory) {
        if (typeof exports === "object") {
          module.exports = exports = factory(require_core());
        } else if (typeof define === "function" && define.amd) {
          define(["./core"], factory);
        } else {
          factory(root.CryptoJS);
        }
      })(exports, function(CryptoJS) {
        (function(Math2) {
          var C = CryptoJS;
          var C_lib = C.lib;
          var WordArray = C_lib.WordArray;
          var Hasher = C_lib.Hasher;
          var C_algo = C.algo;
          var _zl = WordArray.create([
            0,
            1,
            2,
            3,
            4,
            5,
            6,
            7,
            8,
            9,
            10,
            11,
            12,
            13,
            14,
            15,
            7,
            4,
            13,
            1,
            10,
            6,
            15,
            3,
            12,
            0,
            9,
            5,
            2,
            14,
            11,
            8,
            3,
            10,
            14,
            4,
            9,
            15,
            8,
            1,
            2,
            7,
            0,
            6,
            13,
            11,
            5,
            12,
            1,
            9,
            11,
            10,
            0,
            8,
            12,
            4,
            13,
            3,
            7,
            15,
            14,
            5,
            6,
            2,
            4,
            0,
            5,
            9,
            7,
            12,
            2,
            10,
            14,
            1,
            3,
            8,
            11,
            6,
            15,
            13
          ]);
          var _zr = WordArray.create([
            5,
            14,
            7,
            0,
            9,
            2,
            11,
            4,
            13,
            6,
            15,
            8,
            1,
            10,
            3,
            12,
            6,
            11,
            3,
            7,
            0,
            13,
            5,
            10,
            14,
            15,
            8,
            12,
            4,
            9,
            1,
            2,
            15,
            5,
            1,
            3,
            7,
            14,
            6,
            9,
            11,
            8,
            12,
            2,
            10,
            0,
            4,
            13,
            8,
            6,
            4,
            1,
            3,
            11,
            15,
            0,
            5,
            12,
            2,
            13,
            9,
            7,
            10,
            14,
            12,
            15,
            10,
            4,
            1,
            5,
            8,
            7,
            6,
            2,
            13,
            14,
            0,
            3,
            9,
            11
          ]);
          var _sl = WordArray.create([
            11,
            14,
            15,
            12,
            5,
            8,
            7,
            9,
            11,
            13,
            14,
            15,
            6,
            7,
            9,
            8,
            7,
            6,
            8,
            13,
            11,
            9,
            7,
            15,
            7,
            12,
            15,
            9,
            11,
            7,
            13,
            12,
            11,
            13,
            6,
            7,
            14,
            9,
            13,
            15,
            14,
            8,
            13,
            6,
            5,
            12,
            7,
            5,
            11,
            12,
            14,
            15,
            14,
            15,
            9,
            8,
            9,
            14,
            5,
            6,
            8,
            6,
            5,
            12,
            9,
            15,
            5,
            11,
            6,
            8,
            13,
            12,
            5,
            12,
            13,
            14,
            11,
            8,
            5,
            6
          ]);
          var _sr = WordArray.create([
            8,
            9,
            9,
            11,
            13,
            15,
            15,
            5,
            7,
            7,
            8,
            11,
            14,
            14,
            12,
            6,
            9,
            13,
            15,
            7,
            12,
            8,
            9,
            11,
            7,
            7,
            12,
            7,
            6,
            15,
            13,
            11,
            9,
            7,
            15,
            11,
            8,
            6,
            6,
            14,
            12,
            13,
            5,
            14,
            13,
            13,
            7,
            5,
            15,
            5,
            8,
            11,
            14,
            14,
            6,
            14,
            6,
            9,
            12,
            9,
            12,
            5,
            15,
            8,
            8,
            5,
            12,
            9,
            12,
            5,
            14,
            6,
            8,
            13,
            6,
            5,
            15,
            13,
            11,
            11
          ]);
          var _hl = WordArray.create([0, 1518500249, 1859775393, 2400959708, 2840853838]);
          var _hr = WordArray.create([1352829926, 1548603684, 1836072691, 2053994217, 0]);
          var RIPEMD160 = C_algo.RIPEMD160 = Hasher.extend({
            _doReset: function() {
              this._hash = WordArray.create([1732584193, 4023233417, 2562383102, 271733878, 3285377520]);
            },
            _doProcessBlock: function(M, offset) {
              for (var i = 0; i < 16; i++) {
                var offset_i = offset + i;
                var M_offset_i = M[offset_i];
                M[offset_i] = (M_offset_i << 8 | M_offset_i >>> 24) & 16711935 | (M_offset_i << 24 | M_offset_i >>> 8) & 4278255360;
              }
              var H = this._hash.words;
              var hl = _hl.words;
              var hr = _hr.words;
              var zl = _zl.words;
              var zr = _zr.words;
              var sl = _sl.words;
              var sr = _sr.words;
              var al, bl, cl, dl, el;
              var ar, br, cr, dr, er;
              ar = al = H[0];
              br = bl = H[1];
              cr = cl = H[2];
              dr = dl = H[3];
              er = el = H[4];
              var t;
              for (var i = 0; i < 80; i += 1) {
                t = al + M[offset + zl[i]] | 0;
                if (i < 16) {
                  t += f1(bl, cl, dl) + hl[0];
                } else if (i < 32) {
                  t += f2(bl, cl, dl) + hl[1];
                } else if (i < 48) {
                  t += f3(bl, cl, dl) + hl[2];
                } else if (i < 64) {
                  t += f4(bl, cl, dl) + hl[3];
                } else {
                  t += f5(bl, cl, dl) + hl[4];
                }
                t = t | 0;
                t = rotl(t, sl[i]);
                t = t + el | 0;
                al = el;
                el = dl;
                dl = rotl(cl, 10);
                cl = bl;
                bl = t;
                t = ar + M[offset + zr[i]] | 0;
                if (i < 16) {
                  t += f5(br, cr, dr) + hr[0];
                } else if (i < 32) {
                  t += f4(br, cr, dr) + hr[1];
                } else if (i < 48) {
                  t += f3(br, cr, dr) + hr[2];
                } else if (i < 64) {
                  t += f2(br, cr, dr) + hr[3];
                } else {
                  t += f1(br, cr, dr) + hr[4];
                }
                t = t | 0;
                t = rotl(t, sr[i]);
                t = t + er | 0;
                ar = er;
                er = dr;
                dr = rotl(cr, 10);
                cr = br;
                br = t;
              }
              t = H[1] + cl + dr | 0;
              H[1] = H[2] + dl + er | 0;
              H[2] = H[3] + el + ar | 0;
              H[3] = H[4] + al + br | 0;
              H[4] = H[0] + bl + cr | 0;
              H[0] = t;
            },
            _doFinalize: function() {
              var data = this._data;
              var dataWords = data.words;
              var nBitsTotal = this._nDataBytes * 8;
              var nBitsLeft = data.sigBytes * 8;
              dataWords[nBitsLeft >>> 5] |= 128 << 24 - nBitsLeft % 32;
              dataWords[(nBitsLeft + 64 >>> 9 << 4) + 14] = (nBitsTotal << 8 | nBitsTotal >>> 24) & 16711935 | (nBitsTotal << 24 | nBitsTotal >>> 8) & 4278255360;
              data.sigBytes = (dataWords.length + 1) * 4;
              this._process();
              var hash = this._hash;
              var H = hash.words;
              for (var i = 0; i < 5; i++) {
                var H_i = H[i];
                H[i] = (H_i << 8 | H_i >>> 24) & 16711935 | (H_i << 24 | H_i >>> 8) & 4278255360;
              }
              return hash;
            },
            clone: function() {
              var clone = Hasher.clone.call(this);
              clone._hash = this._hash.clone();
              return clone;
            }
          });
          function f1(x, y, z) {
            return x ^ y ^ z;
          }
          function f2(x, y, z) {
            return x & y | ~x & z;
          }
          function f3(x, y, z) {
            return (x | ~y) ^ z;
          }
          function f4(x, y, z) {
            return x & z | y & ~z;
          }
          function f5(x, y, z) {
            return x ^ (y | ~z);
          }
          function rotl(x, n) {
            return x << n | x >>> 32 - n;
          }
          C.RIPEMD160 = Hasher._createHelper(RIPEMD160);
          C.HmacRIPEMD160 = Hasher._createHmacHelper(RIPEMD160);
        })(Math);
        return CryptoJS.RIPEMD160;
      });
    }
  });

  // node_modules/crypto-js/hmac.js
  var require_hmac = __commonJS({
    "node_modules/crypto-js/hmac.js"(exports, module) {
      (function(root, factory) {
        if (typeof exports === "object") {
          module.exports = exports = factory(require_core());
        } else if (typeof define === "function" && define.amd) {
          define(["./core"], factory);
        } else {
          factory(root.CryptoJS);
        }
      })(exports, function(CryptoJS) {
        (function() {
          var C = CryptoJS;
          var C_lib = C.lib;
          var Base = C_lib.Base;
          var C_enc = C.enc;
          var Utf8 = C_enc.Utf8;
          var C_algo = C.algo;
          var HMAC = C_algo.HMAC = Base.extend({
            /**
             * Initializes a newly created HMAC.
             *
             * @param {Hasher} hasher The hash algorithm to use.
             * @param {WordArray|string} key The secret key.
             *
             * @example
             *
             *     var hmacHasher = CryptoJS.algo.HMAC.create(CryptoJS.algo.SHA256, key);
             */
            init: function(hasher, key) {
              hasher = this._hasher = new hasher.init();
              if (typeof key == "string") {
                key = Utf8.parse(key);
              }
              var hasherBlockSize = hasher.blockSize;
              var hasherBlockSizeBytes = hasherBlockSize * 4;
              if (key.sigBytes > hasherBlockSizeBytes) {
                key = hasher.finalize(key);
              }
              key.clamp();
              var oKey = this._oKey = key.clone();
              var iKey = this._iKey = key.clone();
              var oKeyWords = oKey.words;
              var iKeyWords = iKey.words;
              for (var i = 0; i < hasherBlockSize; i++) {
                oKeyWords[i] ^= 1549556828;
                iKeyWords[i] ^= 909522486;
              }
              oKey.sigBytes = iKey.sigBytes = hasherBlockSizeBytes;
              this.reset();
            },
            /**
             * Resets this HMAC to its initial state.
             *
             * @example
             *
             *     hmacHasher.reset();
             */
            reset: function() {
              var hasher = this._hasher;
              hasher.reset();
              hasher.update(this._iKey);
            },
            /**
             * Updates this HMAC with a message.
             *
             * @param {WordArray|string} messageUpdate The message to append.
             *
             * @return {HMAC} This HMAC instance.
             *
             * @example
             *
             *     hmacHasher.update('message');
             *     hmacHasher.update(wordArray);
             */
            update: function(messageUpdate) {
              this._hasher.update(messageUpdate);
              return this;
            },
            /**
             * Finalizes the HMAC computation.
             * Note that the finalize operation is effectively a destructive, read-once operation.
             *
             * @param {WordArray|string} messageUpdate (Optional) A final message update.
             *
             * @return {WordArray} The HMAC.
             *
             * @example
             *
             *     var hmac = hmacHasher.finalize();
             *     var hmac = hmacHasher.finalize('message');
             *     var hmac = hmacHasher.finalize(wordArray);
             */
            finalize: function(messageUpdate) {
              var hasher = this._hasher;
              var innerHash = hasher.finalize(messageUpdate);
              hasher.reset();
              var hmac = hasher.finalize(this._oKey.clone().concat(innerHash));
              return hmac;
            }
          });
        })();
      });
    }
  });

  // node_modules/crypto-js/pbkdf2.js
  var require_pbkdf2 = __commonJS({
    "node_modules/crypto-js/pbkdf2.js"(exports, module) {
      (function(root, factory, undef) {
        if (typeof exports === "object") {
          module.exports = exports = factory(require_core(), require_sha256(), require_hmac());
        } else if (typeof define === "function" && define.amd) {
          define(["./core", "./sha256", "./hmac"], factory);
        } else {
          factory(root.CryptoJS);
        }
      })(exports, function(CryptoJS) {
        (function() {
          var C = CryptoJS;
          var C_lib = C.lib;
          var Base = C_lib.Base;
          var WordArray = C_lib.WordArray;
          var C_algo = C.algo;
          var SHA256 = C_algo.SHA256;
          var HMAC = C_algo.HMAC;
          var PBKDF2 = C_algo.PBKDF2 = Base.extend({
            /**
             * Configuration options.
             *
             * @property {number} keySize The key size in words to generate. Default: 4 (128 bits)
             * @property {Hasher} hasher The hasher to use. Default: SHA256
             * @property {number} iterations The number of iterations to perform. Default: 250000
             */
            cfg: Base.extend({
              keySize: 128 / 32,
              hasher: SHA256,
              iterations: 25e4
            }),
            /**
             * Initializes a newly created key derivation function.
             *
             * @param {Object} cfg (Optional) The configuration options to use for the derivation.
             *
             * @example
             *
             *     var kdf = CryptoJS.algo.PBKDF2.create();
             *     var kdf = CryptoJS.algo.PBKDF2.create({ keySize: 8 });
             *     var kdf = CryptoJS.algo.PBKDF2.create({ keySize: 8, iterations: 1000 });
             */
            init: function(cfg) {
              this.cfg = this.cfg.extend(cfg);
            },
            /**
             * Computes the Password-Based Key Derivation Function 2.
             *
             * @param {WordArray|string} password The password.
             * @param {WordArray|string} salt A salt.
             *
             * @return {WordArray} The derived key.
             *
             * @example
             *
             *     var key = kdf.compute(password, salt);
             */
            compute: function(password, salt) {
              var cfg = this.cfg;
              var hmac = HMAC.create(cfg.hasher, password);
              var derivedKey = WordArray.create();
              var blockIndex = WordArray.create([1]);
              var derivedKeyWords = derivedKey.words;
              var blockIndexWords = blockIndex.words;
              var keySize = cfg.keySize;
              var iterations = cfg.iterations;
              while (derivedKeyWords.length < keySize) {
                var block = hmac.update(salt).finalize(blockIndex);
                hmac.reset();
                var blockWords = block.words;
                var blockWordsLength = blockWords.length;
                var intermediate = block;
                for (var i = 1; i < iterations; i++) {
                  intermediate = hmac.finalize(intermediate);
                  hmac.reset();
                  var intermediateWords = intermediate.words;
                  for (var j = 0; j < blockWordsLength; j++) {
                    blockWords[j] ^= intermediateWords[j];
                  }
                }
                derivedKey.concat(block);
                blockIndexWords[0]++;
              }
              derivedKey.sigBytes = keySize * 4;
              return derivedKey;
            }
          });
          C.PBKDF2 = function(password, salt, cfg) {
            return PBKDF2.create(cfg).compute(password, salt);
          };
        })();
        return CryptoJS.PBKDF2;
      });
    }
  });

  // node_modules/crypto-js/evpkdf.js
  var require_evpkdf = __commonJS({
    "node_modules/crypto-js/evpkdf.js"(exports, module) {
      (function(root, factory, undef) {
        if (typeof exports === "object") {
          module.exports = exports = factory(require_core(), require_sha1(), require_hmac());
        } else if (typeof define === "function" && define.amd) {
          define(["./core", "./sha1", "./hmac"], factory);
        } else {
          factory(root.CryptoJS);
        }
      })(exports, function(CryptoJS) {
        (function() {
          var C = CryptoJS;
          var C_lib = C.lib;
          var Base = C_lib.Base;
          var WordArray = C_lib.WordArray;
          var C_algo = C.algo;
          var MD5 = C_algo.MD5;
          var EvpKDF = C_algo.EvpKDF = Base.extend({
            /**
             * Configuration options.
             *
             * @property {number} keySize The key size in words to generate. Default: 4 (128 bits)
             * @property {Hasher} hasher The hash algorithm to use. Default: MD5
             * @property {number} iterations The number of iterations to perform. Default: 1
             */
            cfg: Base.extend({
              keySize: 128 / 32,
              hasher: MD5,
              iterations: 1
            }),
            /**
             * Initializes a newly created key derivation function.
             *
             * @param {Object} cfg (Optional) The configuration options to use for the derivation.
             *
             * @example
             *
             *     var kdf = CryptoJS.algo.EvpKDF.create();
             *     var kdf = CryptoJS.algo.EvpKDF.create({ keySize: 8 });
             *     var kdf = CryptoJS.algo.EvpKDF.create({ keySize: 8, iterations: 1000 });
             */
            init: function(cfg) {
              this.cfg = this.cfg.extend(cfg);
            },
            /**
             * Derives a key from a password.
             *
             * @param {WordArray|string} password The password.
             * @param {WordArray|string} salt A salt.
             *
             * @return {WordArray} The derived key.
             *
             * @example
             *
             *     var key = kdf.compute(password, salt);
             */
            compute: function(password, salt) {
              var block;
              var cfg = this.cfg;
              var hasher = cfg.hasher.create();
              var derivedKey = WordArray.create();
              var derivedKeyWords = derivedKey.words;
              var keySize = cfg.keySize;
              var iterations = cfg.iterations;
              while (derivedKeyWords.length < keySize) {
                if (block) {
                  hasher.update(block);
                }
                block = hasher.update(password).finalize(salt);
                hasher.reset();
                for (var i = 1; i < iterations; i++) {
                  block = hasher.finalize(block);
                  hasher.reset();
                }
                derivedKey.concat(block);
              }
              derivedKey.sigBytes = keySize * 4;
              return derivedKey;
            }
          });
          C.EvpKDF = function(password, salt, cfg) {
            return EvpKDF.create(cfg).compute(password, salt);
          };
        })();
        return CryptoJS.EvpKDF;
      });
    }
  });

  // node_modules/crypto-js/cipher-core.js
  var require_cipher_core = __commonJS({
    "node_modules/crypto-js/cipher-core.js"(exports, module) {
      (function(root, factory, undef) {
        if (typeof exports === "object") {
          module.exports = exports = factory(require_core(), require_evpkdf());
        } else if (typeof define === "function" && define.amd) {
          define(["./core", "./evpkdf"], factory);
        } else {
          factory(root.CryptoJS);
        }
      })(exports, function(CryptoJS) {
        CryptoJS.lib.Cipher || (function(undefined2) {
          var C = CryptoJS;
          var C_lib = C.lib;
          var Base = C_lib.Base;
          var WordArray = C_lib.WordArray;
          var BufferedBlockAlgorithm = C_lib.BufferedBlockAlgorithm;
          var C_enc = C.enc;
          var Utf8 = C_enc.Utf8;
          var Base64 = C_enc.Base64;
          var C_algo = C.algo;
          var EvpKDF = C_algo.EvpKDF;
          var Cipher = C_lib.Cipher = BufferedBlockAlgorithm.extend({
            /**
             * Configuration options.
             *
             * @property {WordArray} iv The IV to use for this operation.
             */
            cfg: Base.extend(),
            /**
             * Creates this cipher in encryption mode.
             *
             * @param {WordArray} key The key.
             * @param {Object} cfg (Optional) The configuration options to use for this operation.
             *
             * @return {Cipher} A cipher instance.
             *
             * @static
             *
             * @example
             *
             *     var cipher = CryptoJS.algo.AES.createEncryptor(keyWordArray, { iv: ivWordArray });
             */
            createEncryptor: function(key, cfg) {
              return this.create(this._ENC_XFORM_MODE, key, cfg);
            },
            /**
             * Creates this cipher in decryption mode.
             *
             * @param {WordArray} key The key.
             * @param {Object} cfg (Optional) The configuration options to use for this operation.
             *
             * @return {Cipher} A cipher instance.
             *
             * @static
             *
             * @example
             *
             *     var cipher = CryptoJS.algo.AES.createDecryptor(keyWordArray, { iv: ivWordArray });
             */
            createDecryptor: function(key, cfg) {
              return this.create(this._DEC_XFORM_MODE, key, cfg);
            },
            /**
             * Initializes a newly created cipher.
             *
             * @param {number} xformMode Either the encryption or decryption transormation mode constant.
             * @param {WordArray} key The key.
             * @param {Object} cfg (Optional) The configuration options to use for this operation.
             *
             * @example
             *
             *     var cipher = CryptoJS.algo.AES.create(CryptoJS.algo.AES._ENC_XFORM_MODE, keyWordArray, { iv: ivWordArray });
             */
            init: function(xformMode, key, cfg) {
              this.cfg = this.cfg.extend(cfg);
              this._xformMode = xformMode;
              this._key = key;
              this.reset();
            },
            /**
             * Resets this cipher to its initial state.
             *
             * @example
             *
             *     cipher.reset();
             */
            reset: function() {
              BufferedBlockAlgorithm.reset.call(this);
              this._doReset();
            },
            /**
             * Adds data to be encrypted or decrypted.
             *
             * @param {WordArray|string} dataUpdate The data to encrypt or decrypt.
             *
             * @return {WordArray} The data after processing.
             *
             * @example
             *
             *     var encrypted = cipher.process('data');
             *     var encrypted = cipher.process(wordArray);
             */
            process: function(dataUpdate) {
              this._append(dataUpdate);
              return this._process();
            },
            /**
             * Finalizes the encryption or decryption process.
             * Note that the finalize operation is effectively a destructive, read-once operation.
             *
             * @param {WordArray|string} dataUpdate The final data to encrypt or decrypt.
             *
             * @return {WordArray} The data after final processing.
             *
             * @example
             *
             *     var encrypted = cipher.finalize();
             *     var encrypted = cipher.finalize('data');
             *     var encrypted = cipher.finalize(wordArray);
             */
            finalize: function(dataUpdate) {
              if (dataUpdate) {
                this._append(dataUpdate);
              }
              var finalProcessedData = this._doFinalize();
              return finalProcessedData;
            },
            keySize: 128 / 32,
            ivSize: 128 / 32,
            _ENC_XFORM_MODE: 1,
            _DEC_XFORM_MODE: 2,
            /**
             * Creates shortcut functions to a cipher's object interface.
             *
             * @param {Cipher} cipher The cipher to create a helper for.
             *
             * @return {Object} An object with encrypt and decrypt shortcut functions.
             *
             * @static
             *
             * @example
             *
             *     var AES = CryptoJS.lib.Cipher._createHelper(CryptoJS.algo.AES);
             */
            _createHelper: /* @__PURE__ */ (function() {
              function selectCipherStrategy(key) {
                if (typeof key == "string") {
                  return PasswordBasedCipher;
                } else {
                  return SerializableCipher;
                }
              }
              return function(cipher) {
                return {
                  encrypt: function(message, key, cfg) {
                    return selectCipherStrategy(key).encrypt(cipher, message, key, cfg);
                  },
                  decrypt: function(ciphertext, key, cfg) {
                    return selectCipherStrategy(key).decrypt(cipher, ciphertext, key, cfg);
                  }
                };
              };
            })()
          });
          var StreamCipher = C_lib.StreamCipher = Cipher.extend({
            _doFinalize: function() {
              var finalProcessedBlocks = this._process(true);
              return finalProcessedBlocks;
            },
            blockSize: 1
          });
          var C_mode = C.mode = {};
          var BlockCipherMode = C_lib.BlockCipherMode = Base.extend({
            /**
             * Creates this mode for encryption.
             *
             * @param {Cipher} cipher A block cipher instance.
             * @param {Array} iv The IV words.
             *
             * @static
             *
             * @example
             *
             *     var mode = CryptoJS.mode.CBC.createEncryptor(cipher, iv.words);
             */
            createEncryptor: function(cipher, iv) {
              return this.Encryptor.create(cipher, iv);
            },
            /**
             * Creates this mode for decryption.
             *
             * @param {Cipher} cipher A block cipher instance.
             * @param {Array} iv The IV words.
             *
             * @static
             *
             * @example
             *
             *     var mode = CryptoJS.mode.CBC.createDecryptor(cipher, iv.words);
             */
            createDecryptor: function(cipher, iv) {
              return this.Decryptor.create(cipher, iv);
            },
            /**
             * Initializes a newly created mode.
             *
             * @param {Cipher} cipher A block cipher instance.
             * @param {Array} iv The IV words.
             *
             * @example
             *
             *     var mode = CryptoJS.mode.CBC.Encryptor.create(cipher, iv.words);
             */
            init: function(cipher, iv) {
              this._cipher = cipher;
              this._iv = iv;
            }
          });
          var CBC = C_mode.CBC = (function() {
            var CBC2 = BlockCipherMode.extend();
            CBC2.Encryptor = CBC2.extend({
              /**
               * Processes the data block at offset.
               *
               * @param {Array} words The data words to operate on.
               * @param {number} offset The offset where the block starts.
               *
               * @example
               *
               *     mode.processBlock(data.words, offset);
               */
              processBlock: function(words, offset) {
                var cipher = this._cipher;
                var blockSize = cipher.blockSize;
                xorBlock.call(this, words, offset, blockSize);
                cipher.encryptBlock(words, offset);
                this._prevBlock = words.slice(offset, offset + blockSize);
              }
            });
            CBC2.Decryptor = CBC2.extend({
              /**
               * Processes the data block at offset.
               *
               * @param {Array} words The data words to operate on.
               * @param {number} offset The offset where the block starts.
               *
               * @example
               *
               *     mode.processBlock(data.words, offset);
               */
              processBlock: function(words, offset) {
                var cipher = this._cipher;
                var blockSize = cipher.blockSize;
                var thisBlock = words.slice(offset, offset + blockSize);
                cipher.decryptBlock(words, offset);
                xorBlock.call(this, words, offset, blockSize);
                this._prevBlock = thisBlock;
              }
            });
            function xorBlock(words, offset, blockSize) {
              var block;
              var iv = this._iv;
              if (iv) {
                block = iv;
                this._iv = undefined2;
              } else {
                block = this._prevBlock;
              }
              for (var i = 0; i < blockSize; i++) {
                words[offset + i] ^= block[i];
              }
            }
            return CBC2;
          })();
          var C_pad = C.pad = {};
          var Pkcs7 = C_pad.Pkcs7 = {
            /**
             * Pads data using the algorithm defined in PKCS #5/7.
             *
             * @param {WordArray} data The data to pad.
             * @param {number} blockSize The multiple that the data should be padded to.
             *
             * @static
             *
             * @example
             *
             *     CryptoJS.pad.Pkcs7.pad(wordArray, 4);
             */
            pad: function(data, blockSize) {
              var blockSizeBytes = blockSize * 4;
              var nPaddingBytes = blockSizeBytes - data.sigBytes % blockSizeBytes;
              var paddingWord = nPaddingBytes << 24 | nPaddingBytes << 16 | nPaddingBytes << 8 | nPaddingBytes;
              var paddingWords = [];
              for (var i = 0; i < nPaddingBytes; i += 4) {
                paddingWords.push(paddingWord);
              }
              var padding = WordArray.create(paddingWords, nPaddingBytes);
              data.concat(padding);
            },
            /**
             * Unpads data that had been padded using the algorithm defined in PKCS #5/7.
             *
             * @param {WordArray} data The data to unpad.
             *
             * @static
             *
             * @example
             *
             *     CryptoJS.pad.Pkcs7.unpad(wordArray);
             */
            unpad: function(data) {
              var nPaddingBytes = data.words[data.sigBytes - 1 >>> 2] & 255;
              data.sigBytes -= nPaddingBytes;
            }
          };
          var BlockCipher = C_lib.BlockCipher = Cipher.extend({
            /**
             * Configuration options.
             *
             * @property {Mode} mode The block mode to use. Default: CBC
             * @property {Padding} padding The padding strategy to use. Default: Pkcs7
             */
            cfg: Cipher.cfg.extend({
              mode: CBC,
              padding: Pkcs7
            }),
            reset: function() {
              var modeCreator;
              Cipher.reset.call(this);
              var cfg = this.cfg;
              var iv = cfg.iv;
              var mode = cfg.mode;
              if (this._xformMode == this._ENC_XFORM_MODE) {
                modeCreator = mode.createEncryptor;
              } else {
                modeCreator = mode.createDecryptor;
                this._minBufferSize = 1;
              }
              if (this._mode && this._mode.__creator == modeCreator) {
                this._mode.init(this, iv && iv.words);
              } else {
                this._mode = modeCreator.call(mode, this, iv && iv.words);
                this._mode.__creator = modeCreator;
              }
            },
            _doProcessBlock: function(words, offset) {
              this._mode.processBlock(words, offset);
            },
            _doFinalize: function() {
              var finalProcessedBlocks;
              var padding = this.cfg.padding;
              if (this._xformMode == this._ENC_XFORM_MODE) {
                padding.pad(this._data, this.blockSize);
                finalProcessedBlocks = this._process(true);
              } else {
                finalProcessedBlocks = this._process(true);
                padding.unpad(finalProcessedBlocks);
              }
              return finalProcessedBlocks;
            },
            blockSize: 128 / 32
          });
          var CipherParams = C_lib.CipherParams = Base.extend({
            /**
             * Initializes a newly created cipher params object.
             *
             * @param {Object} cipherParams An object with any of the possible cipher parameters.
             *
             * @example
             *
             *     var cipherParams = CryptoJS.lib.CipherParams.create({
             *         ciphertext: ciphertextWordArray,
             *         key: keyWordArray,
             *         iv: ivWordArray,
             *         salt: saltWordArray,
             *         algorithm: CryptoJS.algo.AES,
             *         mode: CryptoJS.mode.CBC,
             *         padding: CryptoJS.pad.PKCS7,
             *         blockSize: 4,
             *         formatter: CryptoJS.format.OpenSSL
             *     });
             */
            init: function(cipherParams) {
              this.mixIn(cipherParams);
            },
            /**
             * Converts this cipher params object to a string.
             *
             * @param {Format} formatter (Optional) The formatting strategy to use.
             *
             * @return {string} The stringified cipher params.
             *
             * @throws Error If neither the formatter nor the default formatter is set.
             *
             * @example
             *
             *     var string = cipherParams + '';
             *     var string = cipherParams.toString();
             *     var string = cipherParams.toString(CryptoJS.format.OpenSSL);
             */
            toString: function(formatter) {
              return (formatter || this.formatter).stringify(this);
            }
          });
          var C_format = C.format = {};
          var OpenSSLFormatter = C_format.OpenSSL = {
            /**
             * Converts a cipher params object to an OpenSSL-compatible string.
             *
             * @param {CipherParams} cipherParams The cipher params object.
             *
             * @return {string} The OpenSSL-compatible string.
             *
             * @static
             *
             * @example
             *
             *     var openSSLString = CryptoJS.format.OpenSSL.stringify(cipherParams);
             */
            stringify: function(cipherParams) {
              var wordArray;
              var ciphertext = cipherParams.ciphertext;
              var salt = cipherParams.salt;
              if (salt) {
                wordArray = WordArray.create([1398893684, 1701076831]).concat(salt).concat(ciphertext);
              } else {
                wordArray = ciphertext;
              }
              return wordArray.toString(Base64);
            },
            /**
             * Converts an OpenSSL-compatible string to a cipher params object.
             *
             * @param {string} openSSLStr The OpenSSL-compatible string.
             *
             * @return {CipherParams} The cipher params object.
             *
             * @static
             *
             * @example
             *
             *     var cipherParams = CryptoJS.format.OpenSSL.parse(openSSLString);
             */
            parse: function(openSSLStr) {
              var salt;
              var ciphertext = Base64.parse(openSSLStr);
              var ciphertextWords = ciphertext.words;
              if (ciphertextWords[0] == 1398893684 && ciphertextWords[1] == 1701076831) {
                salt = WordArray.create(ciphertextWords.slice(2, 4));
                ciphertextWords.splice(0, 4);
                ciphertext.sigBytes -= 16;
              }
              return CipherParams.create({ ciphertext, salt });
            }
          };
          var SerializableCipher = C_lib.SerializableCipher = Base.extend({
            /**
             * Configuration options.
             *
             * @property {Formatter} format The formatting strategy to convert cipher param objects to and from a string. Default: OpenSSL
             */
            cfg: Base.extend({
              format: OpenSSLFormatter
            }),
            /**
             * Encrypts a message.
             *
             * @param {Cipher} cipher The cipher algorithm to use.
             * @param {WordArray|string} message The message to encrypt.
             * @param {WordArray} key The key.
             * @param {Object} cfg (Optional) The configuration options to use for this operation.
             *
             * @return {CipherParams} A cipher params object.
             *
             * @static
             *
             * @example
             *
             *     var ciphertextParams = CryptoJS.lib.SerializableCipher.encrypt(CryptoJS.algo.AES, message, key);
             *     var ciphertextParams = CryptoJS.lib.SerializableCipher.encrypt(CryptoJS.algo.AES, message, key, { iv: iv });
             *     var ciphertextParams = CryptoJS.lib.SerializableCipher.encrypt(CryptoJS.algo.AES, message, key, { iv: iv, format: CryptoJS.format.OpenSSL });
             */
            encrypt: function(cipher, message, key, cfg) {
              cfg = this.cfg.extend(cfg);
              var encryptor = cipher.createEncryptor(key, cfg);
              var ciphertext = encryptor.finalize(message);
              var cipherCfg = encryptor.cfg;
              return CipherParams.create({
                ciphertext,
                key,
                iv: cipherCfg.iv,
                algorithm: cipher,
                mode: cipherCfg.mode,
                padding: cipherCfg.padding,
                blockSize: cipher.blockSize,
                formatter: cfg.format
              });
            },
            /**
             * Decrypts serialized ciphertext.
             *
             * @param {Cipher} cipher The cipher algorithm to use.
             * @param {CipherParams|string} ciphertext The ciphertext to decrypt.
             * @param {WordArray} key The key.
             * @param {Object} cfg (Optional) The configuration options to use for this operation.
             *
             * @return {WordArray} The plaintext.
             *
             * @static
             *
             * @example
             *
             *     var plaintext = CryptoJS.lib.SerializableCipher.decrypt(CryptoJS.algo.AES, formattedCiphertext, key, { iv: iv, format: CryptoJS.format.OpenSSL });
             *     var plaintext = CryptoJS.lib.SerializableCipher.decrypt(CryptoJS.algo.AES, ciphertextParams, key, { iv: iv, format: CryptoJS.format.OpenSSL });
             */
            decrypt: function(cipher, ciphertext, key, cfg) {
              cfg = this.cfg.extend(cfg);
              ciphertext = this._parse(ciphertext, cfg.format);
              var plaintext = cipher.createDecryptor(key, cfg).finalize(ciphertext.ciphertext);
              return plaintext;
            },
            /**
             * Converts serialized ciphertext to CipherParams,
             * else assumed CipherParams already and returns ciphertext unchanged.
             *
             * @param {CipherParams|string} ciphertext The ciphertext.
             * @param {Formatter} format The formatting strategy to use to parse serialized ciphertext.
             *
             * @return {CipherParams} The unserialized ciphertext.
             *
             * @static
             *
             * @example
             *
             *     var ciphertextParams = CryptoJS.lib.SerializableCipher._parse(ciphertextStringOrParams, format);
             */
            _parse: function(ciphertext, format) {
              if (typeof ciphertext == "string") {
                return format.parse(ciphertext, this);
              } else {
                return ciphertext;
              }
            }
          });
          var C_kdf = C.kdf = {};
          var OpenSSLKdf = C_kdf.OpenSSL = {
            /**
             * Derives a key and IV from a password.
             *
             * @param {string} password The password to derive from.
             * @param {number} keySize The size in words of the key to generate.
             * @param {number} ivSize The size in words of the IV to generate.
             * @param {WordArray|string} salt (Optional) A 64-bit salt to use. If omitted, a salt will be generated randomly.
             *
             * @return {CipherParams} A cipher params object with the key, IV, and salt.
             *
             * @static
             *
             * @example
             *
             *     var derivedParams = CryptoJS.kdf.OpenSSL.execute('Password', 256/32, 128/32);
             *     var derivedParams = CryptoJS.kdf.OpenSSL.execute('Password', 256/32, 128/32, 'saltsalt');
             */
            execute: function(password, keySize, ivSize, salt, hasher) {
              if (!salt) {
                salt = WordArray.random(64 / 8);
              }
              if (!hasher) {
                var key = EvpKDF.create({ keySize: keySize + ivSize }).compute(password, salt);
              } else {
                var key = EvpKDF.create({ keySize: keySize + ivSize, hasher }).compute(password, salt);
              }
              var iv = WordArray.create(key.words.slice(keySize), ivSize * 4);
              key.sigBytes = keySize * 4;
              return CipherParams.create({ key, iv, salt });
            }
          };
          var PasswordBasedCipher = C_lib.PasswordBasedCipher = SerializableCipher.extend({
            /**
             * Configuration options.
             *
             * @property {KDF} kdf The key derivation function to use to generate a key and IV from a password. Default: OpenSSL
             */
            cfg: SerializableCipher.cfg.extend({
              kdf: OpenSSLKdf
            }),
            /**
             * Encrypts a message using a password.
             *
             * @param {Cipher} cipher The cipher algorithm to use.
             * @param {WordArray|string} message The message to encrypt.
             * @param {string} password The password.
             * @param {Object} cfg (Optional) The configuration options to use for this operation.
             *
             * @return {CipherParams} A cipher params object.
             *
             * @static
             *
             * @example
             *
             *     var ciphertextParams = CryptoJS.lib.PasswordBasedCipher.encrypt(CryptoJS.algo.AES, message, 'password');
             *     var ciphertextParams = CryptoJS.lib.PasswordBasedCipher.encrypt(CryptoJS.algo.AES, message, 'password', { format: CryptoJS.format.OpenSSL });
             */
            encrypt: function(cipher, message, password, cfg) {
              cfg = this.cfg.extend(cfg);
              var derivedParams = cfg.kdf.execute(password, cipher.keySize, cipher.ivSize, cfg.salt, cfg.hasher);
              cfg.iv = derivedParams.iv;
              var ciphertext = SerializableCipher.encrypt.call(this, cipher, message, derivedParams.key, cfg);
              ciphertext.mixIn(derivedParams);
              return ciphertext;
            },
            /**
             * Decrypts serialized ciphertext using a password.
             *
             * @param {Cipher} cipher The cipher algorithm to use.
             * @param {CipherParams|string} ciphertext The ciphertext to decrypt.
             * @param {string} password The password.
             * @param {Object} cfg (Optional) The configuration options to use for this operation.
             *
             * @return {WordArray} The plaintext.
             *
             * @static
             *
             * @example
             *
             *     var plaintext = CryptoJS.lib.PasswordBasedCipher.decrypt(CryptoJS.algo.AES, formattedCiphertext, 'password', { format: CryptoJS.format.OpenSSL });
             *     var plaintext = CryptoJS.lib.PasswordBasedCipher.decrypt(CryptoJS.algo.AES, ciphertextParams, 'password', { format: CryptoJS.format.OpenSSL });
             */
            decrypt: function(cipher, ciphertext, password, cfg) {
              cfg = this.cfg.extend(cfg);
              ciphertext = this._parse(ciphertext, cfg.format);
              var derivedParams = cfg.kdf.execute(password, cipher.keySize, cipher.ivSize, ciphertext.salt, cfg.hasher);
              cfg.iv = derivedParams.iv;
              var plaintext = SerializableCipher.decrypt.call(this, cipher, ciphertext, derivedParams.key, cfg);
              return plaintext;
            }
          });
        })();
      });
    }
  });

  // node_modules/crypto-js/mode-cfb.js
  var require_mode_cfb = __commonJS({
    "node_modules/crypto-js/mode-cfb.js"(exports, module) {
      (function(root, factory, undef) {
        if (typeof exports === "object") {
          module.exports = exports = factory(require_core(), require_cipher_core());
        } else if (typeof define === "function" && define.amd) {
          define(["./core", "./cipher-core"], factory);
        } else {
          factory(root.CryptoJS);
        }
      })(exports, function(CryptoJS) {
        CryptoJS.mode.CFB = (function() {
          var CFB = CryptoJS.lib.BlockCipherMode.extend();
          CFB.Encryptor = CFB.extend({
            processBlock: function(words, offset) {
              var cipher = this._cipher;
              var blockSize = cipher.blockSize;
              generateKeystreamAndEncrypt.call(this, words, offset, blockSize, cipher);
              this._prevBlock = words.slice(offset, offset + blockSize);
            }
          });
          CFB.Decryptor = CFB.extend({
            processBlock: function(words, offset) {
              var cipher = this._cipher;
              var blockSize = cipher.blockSize;
              var thisBlock = words.slice(offset, offset + blockSize);
              generateKeystreamAndEncrypt.call(this, words, offset, blockSize, cipher);
              this._prevBlock = thisBlock;
            }
          });
          function generateKeystreamAndEncrypt(words, offset, blockSize, cipher) {
            var keystream;
            var iv = this._iv;
            if (iv) {
              keystream = iv.slice(0);
              this._iv = void 0;
            } else {
              keystream = this._prevBlock;
            }
            cipher.encryptBlock(keystream, 0);
            for (var i = 0; i < blockSize; i++) {
              words[offset + i] ^= keystream[i];
            }
          }
          return CFB;
        })();
        return CryptoJS.mode.CFB;
      });
    }
  });

  // node_modules/crypto-js/mode-ctr.js
  var require_mode_ctr = __commonJS({
    "node_modules/crypto-js/mode-ctr.js"(exports, module) {
      (function(root, factory, undef) {
        if (typeof exports === "object") {
          module.exports = exports = factory(require_core(), require_cipher_core());
        } else if (typeof define === "function" && define.amd) {
          define(["./core", "./cipher-core"], factory);
        } else {
          factory(root.CryptoJS);
        }
      })(exports, function(CryptoJS) {
        CryptoJS.mode.CTR = (function() {
          var CTR = CryptoJS.lib.BlockCipherMode.extend();
          var Encryptor = CTR.Encryptor = CTR.extend({
            processBlock: function(words, offset) {
              var cipher = this._cipher;
              var blockSize = cipher.blockSize;
              var iv = this._iv;
              var counter = this._counter;
              if (iv) {
                counter = this._counter = iv.slice(0);
                this._iv = void 0;
              }
              var keystream = counter.slice(0);
              cipher.encryptBlock(keystream, 0);
              counter[blockSize - 1] = counter[blockSize - 1] + 1 | 0;
              for (var i = 0; i < blockSize; i++) {
                words[offset + i] ^= keystream[i];
              }
            }
          });
          CTR.Decryptor = Encryptor;
          return CTR;
        })();
        return CryptoJS.mode.CTR;
      });
    }
  });

  // node_modules/crypto-js/mode-ctr-gladman.js
  var require_mode_ctr_gladman = __commonJS({
    "node_modules/crypto-js/mode-ctr-gladman.js"(exports, module) {
      (function(root, factory, undef) {
        if (typeof exports === "object") {
          module.exports = exports = factory(require_core(), require_cipher_core());
        } else if (typeof define === "function" && define.amd) {
          define(["./core", "./cipher-core"], factory);
        } else {
          factory(root.CryptoJS);
        }
      })(exports, function(CryptoJS) {
        CryptoJS.mode.CTRGladman = (function() {
          var CTRGladman = CryptoJS.lib.BlockCipherMode.extend();
          function incWord(word) {
            if ((word >> 24 & 255) === 255) {
              var b1 = word >> 16 & 255;
              var b2 = word >> 8 & 255;
              var b3 = word & 255;
              if (b1 === 255) {
                b1 = 0;
                if (b2 === 255) {
                  b2 = 0;
                  if (b3 === 255) {
                    b3 = 0;
                  } else {
                    ++b3;
                  }
                } else {
                  ++b2;
                }
              } else {
                ++b1;
              }
              word = 0;
              word += b1 << 16;
              word += b2 << 8;
              word += b3;
            } else {
              word += 1 << 24;
            }
            return word;
          }
          function incCounter(counter) {
            if ((counter[0] = incWord(counter[0])) === 0) {
              counter[1] = incWord(counter[1]);
            }
            return counter;
          }
          var Encryptor = CTRGladman.Encryptor = CTRGladman.extend({
            processBlock: function(words, offset) {
              var cipher = this._cipher;
              var blockSize = cipher.blockSize;
              var iv = this._iv;
              var counter = this._counter;
              if (iv) {
                counter = this._counter = iv.slice(0);
                this._iv = void 0;
              }
              incCounter(counter);
              var keystream = counter.slice(0);
              cipher.encryptBlock(keystream, 0);
              for (var i = 0; i < blockSize; i++) {
                words[offset + i] ^= keystream[i];
              }
            }
          });
          CTRGladman.Decryptor = Encryptor;
          return CTRGladman;
        })();
        return CryptoJS.mode.CTRGladman;
      });
    }
  });

  // node_modules/crypto-js/mode-ofb.js
  var require_mode_ofb = __commonJS({
    "node_modules/crypto-js/mode-ofb.js"(exports, module) {
      (function(root, factory, undef) {
        if (typeof exports === "object") {
          module.exports = exports = factory(require_core(), require_cipher_core());
        } else if (typeof define === "function" && define.amd) {
          define(["./core", "./cipher-core"], factory);
        } else {
          factory(root.CryptoJS);
        }
      })(exports, function(CryptoJS) {
        CryptoJS.mode.OFB = (function() {
          var OFB = CryptoJS.lib.BlockCipherMode.extend();
          var Encryptor = OFB.Encryptor = OFB.extend({
            processBlock: function(words, offset) {
              var cipher = this._cipher;
              var blockSize = cipher.blockSize;
              var iv = this._iv;
              var keystream = this._keystream;
              if (iv) {
                keystream = this._keystream = iv.slice(0);
                this._iv = void 0;
              }
              cipher.encryptBlock(keystream, 0);
              for (var i = 0; i < blockSize; i++) {
                words[offset + i] ^= keystream[i];
              }
            }
          });
          OFB.Decryptor = Encryptor;
          return OFB;
        })();
        return CryptoJS.mode.OFB;
      });
    }
  });

  // node_modules/crypto-js/mode-ecb.js
  var require_mode_ecb = __commonJS({
    "node_modules/crypto-js/mode-ecb.js"(exports, module) {
      (function(root, factory, undef) {
        if (typeof exports === "object") {
          module.exports = exports = factory(require_core(), require_cipher_core());
        } else if (typeof define === "function" && define.amd) {
          define(["./core", "./cipher-core"], factory);
        } else {
          factory(root.CryptoJS);
        }
      })(exports, function(CryptoJS) {
        CryptoJS.mode.ECB = (function() {
          var ECB = CryptoJS.lib.BlockCipherMode.extend();
          ECB.Encryptor = ECB.extend({
            processBlock: function(words, offset) {
              this._cipher.encryptBlock(words, offset);
            }
          });
          ECB.Decryptor = ECB.extend({
            processBlock: function(words, offset) {
              this._cipher.decryptBlock(words, offset);
            }
          });
          return ECB;
        })();
        return CryptoJS.mode.ECB;
      });
    }
  });

  // node_modules/crypto-js/pad-ansix923.js
  var require_pad_ansix923 = __commonJS({
    "node_modules/crypto-js/pad-ansix923.js"(exports, module) {
      (function(root, factory, undef) {
        if (typeof exports === "object") {
          module.exports = exports = factory(require_core(), require_cipher_core());
        } else if (typeof define === "function" && define.amd) {
          define(["./core", "./cipher-core"], factory);
        } else {
          factory(root.CryptoJS);
        }
      })(exports, function(CryptoJS) {
        CryptoJS.pad.AnsiX923 = {
          pad: function(data, blockSize) {
            var dataSigBytes = data.sigBytes;
            var blockSizeBytes = blockSize * 4;
            var nPaddingBytes = blockSizeBytes - dataSigBytes % blockSizeBytes;
            var lastBytePos = dataSigBytes + nPaddingBytes - 1;
            data.clamp();
            data.words[lastBytePos >>> 2] |= nPaddingBytes << 24 - lastBytePos % 4 * 8;
            data.sigBytes += nPaddingBytes;
          },
          unpad: function(data) {
            var nPaddingBytes = data.words[data.sigBytes - 1 >>> 2] & 255;
            data.sigBytes -= nPaddingBytes;
          }
        };
        return CryptoJS.pad.Ansix923;
      });
    }
  });

  // node_modules/crypto-js/pad-iso10126.js
  var require_pad_iso10126 = __commonJS({
    "node_modules/crypto-js/pad-iso10126.js"(exports, module) {
      (function(root, factory, undef) {
        if (typeof exports === "object") {
          module.exports = exports = factory(require_core(), require_cipher_core());
        } else if (typeof define === "function" && define.amd) {
          define(["./core", "./cipher-core"], factory);
        } else {
          factory(root.CryptoJS);
        }
      })(exports, function(CryptoJS) {
        CryptoJS.pad.Iso10126 = {
          pad: function(data, blockSize) {
            var blockSizeBytes = blockSize * 4;
            var nPaddingBytes = blockSizeBytes - data.sigBytes % blockSizeBytes;
            data.concat(CryptoJS.lib.WordArray.random(nPaddingBytes - 1)).concat(CryptoJS.lib.WordArray.create([nPaddingBytes << 24], 1));
          },
          unpad: function(data) {
            var nPaddingBytes = data.words[data.sigBytes - 1 >>> 2] & 255;
            data.sigBytes -= nPaddingBytes;
          }
        };
        return CryptoJS.pad.Iso10126;
      });
    }
  });

  // node_modules/crypto-js/pad-iso97971.js
  var require_pad_iso97971 = __commonJS({
    "node_modules/crypto-js/pad-iso97971.js"(exports, module) {
      (function(root, factory, undef) {
        if (typeof exports === "object") {
          module.exports = exports = factory(require_core(), require_cipher_core());
        } else if (typeof define === "function" && define.amd) {
          define(["./core", "./cipher-core"], factory);
        } else {
          factory(root.CryptoJS);
        }
      })(exports, function(CryptoJS) {
        CryptoJS.pad.Iso97971 = {
          pad: function(data, blockSize) {
            data.concat(CryptoJS.lib.WordArray.create([2147483648], 1));
            CryptoJS.pad.ZeroPadding.pad(data, blockSize);
          },
          unpad: function(data) {
            CryptoJS.pad.ZeroPadding.unpad(data);
            data.sigBytes--;
          }
        };
        return CryptoJS.pad.Iso97971;
      });
    }
  });

  // node_modules/crypto-js/pad-zeropadding.js
  var require_pad_zeropadding = __commonJS({
    "node_modules/crypto-js/pad-zeropadding.js"(exports, module) {
      (function(root, factory, undef) {
        if (typeof exports === "object") {
          module.exports = exports = factory(require_core(), require_cipher_core());
        } else if (typeof define === "function" && define.amd) {
          define(["./core", "./cipher-core"], factory);
        } else {
          factory(root.CryptoJS);
        }
      })(exports, function(CryptoJS) {
        CryptoJS.pad.ZeroPadding = {
          pad: function(data, blockSize) {
            var blockSizeBytes = blockSize * 4;
            data.clamp();
            data.sigBytes += blockSizeBytes - (data.sigBytes % blockSizeBytes || blockSizeBytes);
          },
          unpad: function(data) {
            var dataWords = data.words;
            var i = data.sigBytes - 1;
            for (var i = data.sigBytes - 1; i >= 0; i--) {
              if (dataWords[i >>> 2] >>> 24 - i % 4 * 8 & 255) {
                data.sigBytes = i + 1;
                break;
              }
            }
          }
        };
        return CryptoJS.pad.ZeroPadding;
      });
    }
  });

  // node_modules/crypto-js/pad-nopadding.js
  var require_pad_nopadding = __commonJS({
    "node_modules/crypto-js/pad-nopadding.js"(exports, module) {
      (function(root, factory, undef) {
        if (typeof exports === "object") {
          module.exports = exports = factory(require_core(), require_cipher_core());
        } else if (typeof define === "function" && define.amd) {
          define(["./core", "./cipher-core"], factory);
        } else {
          factory(root.CryptoJS);
        }
      })(exports, function(CryptoJS) {
        CryptoJS.pad.NoPadding = {
          pad: function() {
          },
          unpad: function() {
          }
        };
        return CryptoJS.pad.NoPadding;
      });
    }
  });

  // node_modules/crypto-js/format-hex.js
  var require_format_hex = __commonJS({
    "node_modules/crypto-js/format-hex.js"(exports, module) {
      (function(root, factory, undef) {
        if (typeof exports === "object") {
          module.exports = exports = factory(require_core(), require_cipher_core());
        } else if (typeof define === "function" && define.amd) {
          define(["./core", "./cipher-core"], factory);
        } else {
          factory(root.CryptoJS);
        }
      })(exports, function(CryptoJS) {
        (function(undefined2) {
          var C = CryptoJS;
          var C_lib = C.lib;
          var CipherParams = C_lib.CipherParams;
          var C_enc = C.enc;
          var Hex = C_enc.Hex;
          var C_format = C.format;
          var HexFormatter = C_format.Hex = {
            /**
             * Converts the ciphertext of a cipher params object to a hexadecimally encoded string.
             *
             * @param {CipherParams} cipherParams The cipher params object.
             *
             * @return {string} The hexadecimally encoded string.
             *
             * @static
             *
             * @example
             *
             *     var hexString = CryptoJS.format.Hex.stringify(cipherParams);
             */
            stringify: function(cipherParams) {
              return cipherParams.ciphertext.toString(Hex);
            },
            /**
             * Converts a hexadecimally encoded ciphertext string to a cipher params object.
             *
             * @param {string} input The hexadecimally encoded string.
             *
             * @return {CipherParams} The cipher params object.
             *
             * @static
             *
             * @example
             *
             *     var cipherParams = CryptoJS.format.Hex.parse(hexString);
             */
            parse: function(input) {
              var ciphertext = Hex.parse(input);
              return CipherParams.create({ ciphertext });
            }
          };
        })();
        return CryptoJS.format.Hex;
      });
    }
  });

  // node_modules/crypto-js/aes.js
  var require_aes = __commonJS({
    "node_modules/crypto-js/aes.js"(exports, module) {
      (function(root, factory, undef) {
        if (typeof exports === "object") {
          module.exports = exports = factory(require_core(), require_enc_base64(), require_md5(), require_evpkdf(), require_cipher_core());
        } else if (typeof define === "function" && define.amd) {
          define(["./core", "./enc-base64", "./md5", "./evpkdf", "./cipher-core"], factory);
        } else {
          factory(root.CryptoJS);
        }
      })(exports, function(CryptoJS) {
        (function() {
          var C = CryptoJS;
          var C_lib = C.lib;
          var BlockCipher = C_lib.BlockCipher;
          var C_algo = C.algo;
          var SBOX = [];
          var INV_SBOX = [];
          var SUB_MIX_0 = [];
          var SUB_MIX_1 = [];
          var SUB_MIX_2 = [];
          var SUB_MIX_3 = [];
          var INV_SUB_MIX_0 = [];
          var INV_SUB_MIX_1 = [];
          var INV_SUB_MIX_2 = [];
          var INV_SUB_MIX_3 = [];
          (function() {
            var d = [];
            for (var i = 0; i < 256; i++) {
              if (i < 128) {
                d[i] = i << 1;
              } else {
                d[i] = i << 1 ^ 283;
              }
            }
            var x = 0;
            var xi = 0;
            for (var i = 0; i < 256; i++) {
              var sx = xi ^ xi << 1 ^ xi << 2 ^ xi << 3 ^ xi << 4;
              sx = sx >>> 8 ^ sx & 255 ^ 99;
              SBOX[x] = sx;
              INV_SBOX[sx] = x;
              var x2 = d[x];
              var x4 = d[x2];
              var x8 = d[x4];
              var t = d[sx] * 257 ^ sx * 16843008;
              SUB_MIX_0[x] = t << 24 | t >>> 8;
              SUB_MIX_1[x] = t << 16 | t >>> 16;
              SUB_MIX_2[x] = t << 8 | t >>> 24;
              SUB_MIX_3[x] = t;
              var t = x8 * 16843009 ^ x4 * 65537 ^ x2 * 257 ^ x * 16843008;
              INV_SUB_MIX_0[sx] = t << 24 | t >>> 8;
              INV_SUB_MIX_1[sx] = t << 16 | t >>> 16;
              INV_SUB_MIX_2[sx] = t << 8 | t >>> 24;
              INV_SUB_MIX_3[sx] = t;
              if (!x) {
                x = xi = 1;
              } else {
                x = x2 ^ d[d[d[x8 ^ x2]]];
                xi ^= d[d[xi]];
              }
            }
          })();
          var RCON = [0, 1, 2, 4, 8, 16, 32, 64, 128, 27, 54];
          var AES = C_algo.AES = BlockCipher.extend({
            _doReset: function() {
              var t;
              if (this._nRounds && this._keyPriorReset === this._key) {
                return;
              }
              var key = this._keyPriorReset = this._key;
              var keyWords = key.words;
              var keySize = key.sigBytes / 4;
              var nRounds = this._nRounds = keySize + 6;
              var ksRows = (nRounds + 1) * 4;
              var keySchedule = this._keySchedule = [];
              for (var ksRow = 0; ksRow < ksRows; ksRow++) {
                if (ksRow < keySize) {
                  keySchedule[ksRow] = keyWords[ksRow];
                } else {
                  t = keySchedule[ksRow - 1];
                  if (!(ksRow % keySize)) {
                    t = t << 8 | t >>> 24;
                    t = SBOX[t >>> 24] << 24 | SBOX[t >>> 16 & 255] << 16 | SBOX[t >>> 8 & 255] << 8 | SBOX[t & 255];
                    t ^= RCON[ksRow / keySize | 0] << 24;
                  } else if (keySize > 6 && ksRow % keySize == 4) {
                    t = SBOX[t >>> 24] << 24 | SBOX[t >>> 16 & 255] << 16 | SBOX[t >>> 8 & 255] << 8 | SBOX[t & 255];
                  }
                  keySchedule[ksRow] = keySchedule[ksRow - keySize] ^ t;
                }
              }
              var invKeySchedule = this._invKeySchedule = [];
              for (var invKsRow = 0; invKsRow < ksRows; invKsRow++) {
                var ksRow = ksRows - invKsRow;
                if (invKsRow % 4) {
                  var t = keySchedule[ksRow];
                } else {
                  var t = keySchedule[ksRow - 4];
                }
                if (invKsRow < 4 || ksRow <= 4) {
                  invKeySchedule[invKsRow] = t;
                } else {
                  invKeySchedule[invKsRow] = INV_SUB_MIX_0[SBOX[t >>> 24]] ^ INV_SUB_MIX_1[SBOX[t >>> 16 & 255]] ^ INV_SUB_MIX_2[SBOX[t >>> 8 & 255]] ^ INV_SUB_MIX_3[SBOX[t & 255]];
                }
              }
            },
            encryptBlock: function(M, offset) {
              this._doCryptBlock(M, offset, this._keySchedule, SUB_MIX_0, SUB_MIX_1, SUB_MIX_2, SUB_MIX_3, SBOX);
            },
            decryptBlock: function(M, offset) {
              var t = M[offset + 1];
              M[offset + 1] = M[offset + 3];
              M[offset + 3] = t;
              this._doCryptBlock(M, offset, this._invKeySchedule, INV_SUB_MIX_0, INV_SUB_MIX_1, INV_SUB_MIX_2, INV_SUB_MIX_3, INV_SBOX);
              var t = M[offset + 1];
              M[offset + 1] = M[offset + 3];
              M[offset + 3] = t;
            },
            _doCryptBlock: function(M, offset, keySchedule, SUB_MIX_02, SUB_MIX_12, SUB_MIX_22, SUB_MIX_32, SBOX2) {
              var nRounds = this._nRounds;
              var s0 = M[offset] ^ keySchedule[0];
              var s1 = M[offset + 1] ^ keySchedule[1];
              var s2 = M[offset + 2] ^ keySchedule[2];
              var s3 = M[offset + 3] ^ keySchedule[3];
              var ksRow = 4;
              for (var round = 1; round < nRounds; round++) {
                var t0 = SUB_MIX_02[s0 >>> 24] ^ SUB_MIX_12[s1 >>> 16 & 255] ^ SUB_MIX_22[s2 >>> 8 & 255] ^ SUB_MIX_32[s3 & 255] ^ keySchedule[ksRow++];
                var t1 = SUB_MIX_02[s1 >>> 24] ^ SUB_MIX_12[s2 >>> 16 & 255] ^ SUB_MIX_22[s3 >>> 8 & 255] ^ SUB_MIX_32[s0 & 255] ^ keySchedule[ksRow++];
                var t2 = SUB_MIX_02[s2 >>> 24] ^ SUB_MIX_12[s3 >>> 16 & 255] ^ SUB_MIX_22[s0 >>> 8 & 255] ^ SUB_MIX_32[s1 & 255] ^ keySchedule[ksRow++];
                var t3 = SUB_MIX_02[s3 >>> 24] ^ SUB_MIX_12[s0 >>> 16 & 255] ^ SUB_MIX_22[s1 >>> 8 & 255] ^ SUB_MIX_32[s2 & 255] ^ keySchedule[ksRow++];
                s0 = t0;
                s1 = t1;
                s2 = t2;
                s3 = t3;
              }
              var t0 = (SBOX2[s0 >>> 24] << 24 | SBOX2[s1 >>> 16 & 255] << 16 | SBOX2[s2 >>> 8 & 255] << 8 | SBOX2[s3 & 255]) ^ keySchedule[ksRow++];
              var t1 = (SBOX2[s1 >>> 24] << 24 | SBOX2[s2 >>> 16 & 255] << 16 | SBOX2[s3 >>> 8 & 255] << 8 | SBOX2[s0 & 255]) ^ keySchedule[ksRow++];
              var t2 = (SBOX2[s2 >>> 24] << 24 | SBOX2[s3 >>> 16 & 255] << 16 | SBOX2[s0 >>> 8 & 255] << 8 | SBOX2[s1 & 255]) ^ keySchedule[ksRow++];
              var t3 = (SBOX2[s3 >>> 24] << 24 | SBOX2[s0 >>> 16 & 255] << 16 | SBOX2[s1 >>> 8 & 255] << 8 | SBOX2[s2 & 255]) ^ keySchedule[ksRow++];
              M[offset] = t0;
              M[offset + 1] = t1;
              M[offset + 2] = t2;
              M[offset + 3] = t3;
            },
            keySize: 256 / 32
          });
          C.AES = BlockCipher._createHelper(AES);
        })();
        return CryptoJS.AES;
      });
    }
  });

  // node_modules/crypto-js/tripledes.js
  var require_tripledes = __commonJS({
    "node_modules/crypto-js/tripledes.js"(exports, module) {
      (function(root, factory, undef) {
        if (typeof exports === "object") {
          module.exports = exports = factory(require_core(), require_enc_base64(), require_md5(), require_evpkdf(), require_cipher_core());
        } else if (typeof define === "function" && define.amd) {
          define(["./core", "./enc-base64", "./md5", "./evpkdf", "./cipher-core"], factory);
        } else {
          factory(root.CryptoJS);
        }
      })(exports, function(CryptoJS) {
        (function() {
          var C = CryptoJS;
          var C_lib = C.lib;
          var WordArray = C_lib.WordArray;
          var BlockCipher = C_lib.BlockCipher;
          var C_algo = C.algo;
          var PC1 = [
            57,
            49,
            41,
            33,
            25,
            17,
            9,
            1,
            58,
            50,
            42,
            34,
            26,
            18,
            10,
            2,
            59,
            51,
            43,
            35,
            27,
            19,
            11,
            3,
            60,
            52,
            44,
            36,
            63,
            55,
            47,
            39,
            31,
            23,
            15,
            7,
            62,
            54,
            46,
            38,
            30,
            22,
            14,
            6,
            61,
            53,
            45,
            37,
            29,
            21,
            13,
            5,
            28,
            20,
            12,
            4
          ];
          var PC2 = [
            14,
            17,
            11,
            24,
            1,
            5,
            3,
            28,
            15,
            6,
            21,
            10,
            23,
            19,
            12,
            4,
            26,
            8,
            16,
            7,
            27,
            20,
            13,
            2,
            41,
            52,
            31,
            37,
            47,
            55,
            30,
            40,
            51,
            45,
            33,
            48,
            44,
            49,
            39,
            56,
            34,
            53,
            46,
            42,
            50,
            36,
            29,
            32
          ];
          var BIT_SHIFTS = [1, 2, 4, 6, 8, 10, 12, 14, 15, 17, 19, 21, 23, 25, 27, 28];
          var SBOX_P = [
            {
              0: 8421888,
              268435456: 32768,
              536870912: 8421378,
              805306368: 2,
              1073741824: 512,
              1342177280: 8421890,
              1610612736: 8389122,
              1879048192: 8388608,
              2147483648: 514,
              2415919104: 8389120,
              2684354560: 33280,
              2952790016: 8421376,
              3221225472: 32770,
              3489660928: 8388610,
              3758096384: 0,
              4026531840: 33282,
              134217728: 0,
              402653184: 8421890,
              671088640: 33282,
              939524096: 32768,
              1207959552: 8421888,
              1476395008: 512,
              1744830464: 8421378,
              2013265920: 2,
              2281701376: 8389120,
              2550136832: 33280,
              2818572288: 8421376,
              3087007744: 8389122,
              3355443200: 8388610,
              3623878656: 32770,
              3892314112: 514,
              4160749568: 8388608,
              1: 32768,
              268435457: 2,
              536870913: 8421888,
              805306369: 8388608,
              1073741825: 8421378,
              1342177281: 33280,
              1610612737: 512,
              1879048193: 8389122,
              2147483649: 8421890,
              2415919105: 8421376,
              2684354561: 8388610,
              2952790017: 33282,
              3221225473: 514,
              3489660929: 8389120,
              3758096385: 32770,
              4026531841: 0,
              134217729: 8421890,
              402653185: 8421376,
              671088641: 8388608,
              939524097: 512,
              1207959553: 32768,
              1476395009: 8388610,
              1744830465: 2,
              2013265921: 33282,
              2281701377: 32770,
              2550136833: 8389122,
              2818572289: 514,
              3087007745: 8421888,
              3355443201: 8389120,
              3623878657: 0,
              3892314113: 33280,
              4160749569: 8421378
            },
            {
              0: 1074282512,
              16777216: 16384,
              33554432: 524288,
              50331648: 1074266128,
              67108864: 1073741840,
              83886080: 1074282496,
              100663296: 1073758208,
              117440512: 16,
              134217728: 540672,
              150994944: 1073758224,
              167772160: 1073741824,
              184549376: 540688,
              201326592: 524304,
              218103808: 0,
              234881024: 16400,
              251658240: 1074266112,
              8388608: 1073758208,
              25165824: 540688,
              41943040: 16,
              58720256: 1073758224,
              75497472: 1074282512,
              92274688: 1073741824,
              109051904: 524288,
              125829120: 1074266128,
              142606336: 524304,
              159383552: 0,
              176160768: 16384,
              192937984: 1074266112,
              209715200: 1073741840,
              226492416: 540672,
              243269632: 1074282496,
              260046848: 16400,
              268435456: 0,
              285212672: 1074266128,
              301989888: 1073758224,
              318767104: 1074282496,
              335544320: 1074266112,
              352321536: 16,
              369098752: 540688,
              385875968: 16384,
              402653184: 16400,
              419430400: 524288,
              436207616: 524304,
              452984832: 1073741840,
              469762048: 540672,
              486539264: 1073758208,
              503316480: 1073741824,
              520093696: 1074282512,
              276824064: 540688,
              293601280: 524288,
              310378496: 1074266112,
              327155712: 16384,
              343932928: 1073758208,
              360710144: 1074282512,
              377487360: 16,
              394264576: 1073741824,
              411041792: 1074282496,
              427819008: 1073741840,
              444596224: 1073758224,
              461373440: 524304,
              478150656: 0,
              494927872: 16400,
              511705088: 1074266128,
              528482304: 540672
            },
            {
              0: 260,
              1048576: 0,
              2097152: 67109120,
              3145728: 65796,
              4194304: 65540,
              5242880: 67108868,
              6291456: 67174660,
              7340032: 67174400,
              8388608: 67108864,
              9437184: 67174656,
              10485760: 65792,
              11534336: 67174404,
              12582912: 67109124,
              13631488: 65536,
              14680064: 4,
              15728640: 256,
              524288: 67174656,
              1572864: 67174404,
              2621440: 0,
              3670016: 67109120,
              4718592: 67108868,
              5767168: 65536,
              6815744: 65540,
              7864320: 260,
              8912896: 4,
              9961472: 256,
              11010048: 67174400,
              12058624: 65796,
              13107200: 65792,
              14155776: 67109124,
              15204352: 67174660,
              16252928: 67108864,
              16777216: 67174656,
              17825792: 65540,
              18874368: 65536,
              19922944: 67109120,
              20971520: 256,
              22020096: 67174660,
              23068672: 67108868,
              24117248: 0,
              25165824: 67109124,
              26214400: 67108864,
              27262976: 4,
              28311552: 65792,
              29360128: 67174400,
              30408704: 260,
              31457280: 65796,
              32505856: 67174404,
              17301504: 67108864,
              18350080: 260,
              19398656: 67174656,
              20447232: 0,
              21495808: 65540,
              22544384: 67109120,
              23592960: 256,
              24641536: 67174404,
              25690112: 65536,
              26738688: 67174660,
              27787264: 65796,
              28835840: 67108868,
              29884416: 67109124,
              30932992: 67174400,
              31981568: 4,
              33030144: 65792
            },
            {
              0: 2151682048,
              65536: 2147487808,
              131072: 4198464,
              196608: 2151677952,
              262144: 0,
              327680: 4198400,
              393216: 2147483712,
              458752: 4194368,
              524288: 2147483648,
              589824: 4194304,
              655360: 64,
              720896: 2147487744,
              786432: 2151678016,
              851968: 4160,
              917504: 4096,
              983040: 2151682112,
              32768: 2147487808,
              98304: 64,
              163840: 2151678016,
              229376: 2147487744,
              294912: 4198400,
              360448: 2151682112,
              425984: 0,
              491520: 2151677952,
              557056: 4096,
              622592: 2151682048,
              688128: 4194304,
              753664: 4160,
              819200: 2147483648,
              884736: 4194368,
              950272: 4198464,
              1015808: 2147483712,
              1048576: 4194368,
              1114112: 4198400,
              1179648: 2147483712,
              1245184: 0,
              1310720: 4160,
              1376256: 2151678016,
              1441792: 2151682048,
              1507328: 2147487808,
              1572864: 2151682112,
              1638400: 2147483648,
              1703936: 2151677952,
              1769472: 4198464,
              1835008: 2147487744,
              1900544: 4194304,
              1966080: 64,
              2031616: 4096,
              1081344: 2151677952,
              1146880: 2151682112,
              1212416: 0,
              1277952: 4198400,
              1343488: 4194368,
              1409024: 2147483648,
              1474560: 2147487808,
              1540096: 64,
              1605632: 2147483712,
              1671168: 4096,
              1736704: 2147487744,
              1802240: 2151678016,
              1867776: 4160,
              1933312: 2151682048,
              1998848: 4194304,
              2064384: 4198464
            },
            {
              0: 128,
              4096: 17039360,
              8192: 262144,
              12288: 536870912,
              16384: 537133184,
              20480: 16777344,
              24576: 553648256,
              28672: 262272,
              32768: 16777216,
              36864: 537133056,
              40960: 536871040,
              45056: 553910400,
              49152: 553910272,
              53248: 0,
              57344: 17039488,
              61440: 553648128,
              2048: 17039488,
              6144: 553648256,
              10240: 128,
              14336: 17039360,
              18432: 262144,
              22528: 537133184,
              26624: 553910272,
              30720: 536870912,
              34816: 537133056,
              38912: 0,
              43008: 553910400,
              47104: 16777344,
              51200: 536871040,
              55296: 553648128,
              59392: 16777216,
              63488: 262272,
              65536: 262144,
              69632: 128,
              73728: 536870912,
              77824: 553648256,
              81920: 16777344,
              86016: 553910272,
              90112: 537133184,
              94208: 16777216,
              98304: 553910400,
              102400: 553648128,
              106496: 17039360,
              110592: 537133056,
              114688: 262272,
              118784: 536871040,
              122880: 0,
              126976: 17039488,
              67584: 553648256,
              71680: 16777216,
              75776: 17039360,
              79872: 537133184,
              83968: 536870912,
              88064: 17039488,
              92160: 128,
              96256: 553910272,
              100352: 262272,
              104448: 553910400,
              108544: 0,
              112640: 553648128,
              116736: 16777344,
              120832: 262144,
              124928: 537133056,
              129024: 536871040
            },
            {
              0: 268435464,
              256: 8192,
              512: 270532608,
              768: 270540808,
              1024: 268443648,
              1280: 2097152,
              1536: 2097160,
              1792: 268435456,
              2048: 0,
              2304: 268443656,
              2560: 2105344,
              2816: 8,
              3072: 270532616,
              3328: 2105352,
              3584: 8200,
              3840: 270540800,
              128: 270532608,
              384: 270540808,
              640: 8,
              896: 2097152,
              1152: 2105352,
              1408: 268435464,
              1664: 268443648,
              1920: 8200,
              2176: 2097160,
              2432: 8192,
              2688: 268443656,
              2944: 270532616,
              3200: 0,
              3456: 270540800,
              3712: 2105344,
              3968: 268435456,
              4096: 268443648,
              4352: 270532616,
              4608: 270540808,
              4864: 8200,
              5120: 2097152,
              5376: 268435456,
              5632: 268435464,
              5888: 2105344,
              6144: 2105352,
              6400: 0,
              6656: 8,
              6912: 270532608,
              7168: 8192,
              7424: 268443656,
              7680: 270540800,
              7936: 2097160,
              4224: 8,
              4480: 2105344,
              4736: 2097152,
              4992: 268435464,
              5248: 268443648,
              5504: 8200,
              5760: 270540808,
              6016: 270532608,
              6272: 270540800,
              6528: 270532616,
              6784: 8192,
              7040: 2105352,
              7296: 2097160,
              7552: 0,
              7808: 268435456,
              8064: 268443656
            },
            {
              0: 1048576,
              16: 33555457,
              32: 1024,
              48: 1049601,
              64: 34604033,
              80: 0,
              96: 1,
              112: 34603009,
              128: 33555456,
              144: 1048577,
              160: 33554433,
              176: 34604032,
              192: 34603008,
              208: 1025,
              224: 1049600,
              240: 33554432,
              8: 34603009,
              24: 0,
              40: 33555457,
              56: 34604032,
              72: 1048576,
              88: 33554433,
              104: 33554432,
              120: 1025,
              136: 1049601,
              152: 33555456,
              168: 34603008,
              184: 1048577,
              200: 1024,
              216: 34604033,
              232: 1,
              248: 1049600,
              256: 33554432,
              272: 1048576,
              288: 33555457,
              304: 34603009,
              320: 1048577,
              336: 33555456,
              352: 34604032,
              368: 1049601,
              384: 1025,
              400: 34604033,
              416: 1049600,
              432: 1,
              448: 0,
              464: 34603008,
              480: 33554433,
              496: 1024,
              264: 1049600,
              280: 33555457,
              296: 34603009,
              312: 1,
              328: 33554432,
              344: 1048576,
              360: 1025,
              376: 34604032,
              392: 33554433,
              408: 34603008,
              424: 0,
              440: 34604033,
              456: 1049601,
              472: 1024,
              488: 33555456,
              504: 1048577
            },
            {
              0: 134219808,
              1: 131072,
              2: 134217728,
              3: 32,
              4: 131104,
              5: 134350880,
              6: 134350848,
              7: 2048,
              8: 134348800,
              9: 134219776,
              10: 133120,
              11: 134348832,
              12: 2080,
              13: 0,
              14: 134217760,
              15: 133152,
              2147483648: 2048,
              2147483649: 134350880,
              2147483650: 134219808,
              2147483651: 134217728,
              2147483652: 134348800,
              2147483653: 133120,
              2147483654: 133152,
              2147483655: 32,
              2147483656: 134217760,
              2147483657: 2080,
              2147483658: 131104,
              2147483659: 134350848,
              2147483660: 0,
              2147483661: 134348832,
              2147483662: 134219776,
              2147483663: 131072,
              16: 133152,
              17: 134350848,
              18: 32,
              19: 2048,
              20: 134219776,
              21: 134217760,
              22: 134348832,
              23: 131072,
              24: 0,
              25: 131104,
              26: 134348800,
              27: 134219808,
              28: 134350880,
              29: 133120,
              30: 2080,
              31: 134217728,
              2147483664: 131072,
              2147483665: 2048,
              2147483666: 134348832,
              2147483667: 133152,
              2147483668: 32,
              2147483669: 134348800,
              2147483670: 134217728,
              2147483671: 134219808,
              2147483672: 134350880,
              2147483673: 134217760,
              2147483674: 134219776,
              2147483675: 0,
              2147483676: 133120,
              2147483677: 2080,
              2147483678: 131104,
              2147483679: 134350848
            }
          ];
          var SBOX_MASK = [
            4160749569,
            528482304,
            33030144,
            2064384,
            129024,
            8064,
            504,
            2147483679
          ];
          var DES = C_algo.DES = BlockCipher.extend({
            _doReset: function() {
              var key = this._key;
              var keyWords = key.words;
              var keyBits = [];
              for (var i = 0; i < 56; i++) {
                var keyBitPos = PC1[i] - 1;
                keyBits[i] = keyWords[keyBitPos >>> 5] >>> 31 - keyBitPos % 32 & 1;
              }
              var subKeys = this._subKeys = [];
              for (var nSubKey = 0; nSubKey < 16; nSubKey++) {
                var subKey = subKeys[nSubKey] = [];
                var bitShift = BIT_SHIFTS[nSubKey];
                for (var i = 0; i < 24; i++) {
                  subKey[i / 6 | 0] |= keyBits[(PC2[i] - 1 + bitShift) % 28] << 31 - i % 6;
                  subKey[4 + (i / 6 | 0)] |= keyBits[28 + (PC2[i + 24] - 1 + bitShift) % 28] << 31 - i % 6;
                }
                subKey[0] = subKey[0] << 1 | subKey[0] >>> 31;
                for (var i = 1; i < 7; i++) {
                  subKey[i] = subKey[i] >>> (i - 1) * 4 + 3;
                }
                subKey[7] = subKey[7] << 5 | subKey[7] >>> 27;
              }
              var invSubKeys = this._invSubKeys = [];
              for (var i = 0; i < 16; i++) {
                invSubKeys[i] = subKeys[15 - i];
              }
            },
            encryptBlock: function(M, offset) {
              this._doCryptBlock(M, offset, this._subKeys);
            },
            decryptBlock: function(M, offset) {
              this._doCryptBlock(M, offset, this._invSubKeys);
            },
            _doCryptBlock: function(M, offset, subKeys) {
              this._lBlock = M[offset];
              this._rBlock = M[offset + 1];
              exchangeLR.call(this, 4, 252645135);
              exchangeLR.call(this, 16, 65535);
              exchangeRL.call(this, 2, 858993459);
              exchangeRL.call(this, 8, 16711935);
              exchangeLR.call(this, 1, 1431655765);
              for (var round = 0; round < 16; round++) {
                var subKey = subKeys[round];
                var lBlock = this._lBlock;
                var rBlock = this._rBlock;
                var f = 0;
                for (var i = 0; i < 8; i++) {
                  f |= SBOX_P[i][((rBlock ^ subKey[i]) & SBOX_MASK[i]) >>> 0];
                }
                this._lBlock = rBlock;
                this._rBlock = lBlock ^ f;
              }
              var t = this._lBlock;
              this._lBlock = this._rBlock;
              this._rBlock = t;
              exchangeLR.call(this, 1, 1431655765);
              exchangeRL.call(this, 8, 16711935);
              exchangeRL.call(this, 2, 858993459);
              exchangeLR.call(this, 16, 65535);
              exchangeLR.call(this, 4, 252645135);
              M[offset] = this._lBlock;
              M[offset + 1] = this._rBlock;
            },
            keySize: 64 / 32,
            ivSize: 64 / 32,
            blockSize: 64 / 32
          });
          function exchangeLR(offset, mask) {
            var t = (this._lBlock >>> offset ^ this._rBlock) & mask;
            this._rBlock ^= t;
            this._lBlock ^= t << offset;
          }
          function exchangeRL(offset, mask) {
            var t = (this._rBlock >>> offset ^ this._lBlock) & mask;
            this._lBlock ^= t;
            this._rBlock ^= t << offset;
          }
          C.DES = BlockCipher._createHelper(DES);
          var TripleDES = C_algo.TripleDES = BlockCipher.extend({
            _doReset: function() {
              var key = this._key;
              var keyWords = key.words;
              if (keyWords.length !== 2 && keyWords.length !== 4 && keyWords.length < 6) {
                throw new Error("Invalid key length - 3DES requires the key length to be 64, 128, 192 or >192.");
              }
              var key1 = keyWords.slice(0, 2);
              var key2 = keyWords.length < 4 ? keyWords.slice(0, 2) : keyWords.slice(2, 4);
              var key3 = keyWords.length < 6 ? keyWords.slice(0, 2) : keyWords.slice(4, 6);
              this._des1 = DES.createEncryptor(WordArray.create(key1));
              this._des2 = DES.createEncryptor(WordArray.create(key2));
              this._des3 = DES.createEncryptor(WordArray.create(key3));
            },
            encryptBlock: function(M, offset) {
              this._des1.encryptBlock(M, offset);
              this._des2.decryptBlock(M, offset);
              this._des3.encryptBlock(M, offset);
            },
            decryptBlock: function(M, offset) {
              this._des3.decryptBlock(M, offset);
              this._des2.encryptBlock(M, offset);
              this._des1.decryptBlock(M, offset);
            },
            keySize: 192 / 32,
            ivSize: 64 / 32,
            blockSize: 64 / 32
          });
          C.TripleDES = BlockCipher._createHelper(TripleDES);
        })();
        return CryptoJS.TripleDES;
      });
    }
  });

  // node_modules/crypto-js/rc4.js
  var require_rc4 = __commonJS({
    "node_modules/crypto-js/rc4.js"(exports, module) {
      (function(root, factory, undef) {
        if (typeof exports === "object") {
          module.exports = exports = factory(require_core(), require_enc_base64(), require_md5(), require_evpkdf(), require_cipher_core());
        } else if (typeof define === "function" && define.amd) {
          define(["./core", "./enc-base64", "./md5", "./evpkdf", "./cipher-core"], factory);
        } else {
          factory(root.CryptoJS);
        }
      })(exports, function(CryptoJS) {
        (function() {
          var C = CryptoJS;
          var C_lib = C.lib;
          var StreamCipher = C_lib.StreamCipher;
          var C_algo = C.algo;
          var RC4 = C_algo.RC4 = StreamCipher.extend({
            _doReset: function() {
              var key = this._key;
              var keyWords = key.words;
              var keySigBytes = key.sigBytes;
              var S = this._S = [];
              for (var i = 0; i < 256; i++) {
                S[i] = i;
              }
              for (var i = 0, j = 0; i < 256; i++) {
                var keyByteIndex = i % keySigBytes;
                var keyByte = keyWords[keyByteIndex >>> 2] >>> 24 - keyByteIndex % 4 * 8 & 255;
                j = (j + S[i] + keyByte) % 256;
                var t = S[i];
                S[i] = S[j];
                S[j] = t;
              }
              this._i = this._j = 0;
            },
            _doProcessBlock: function(M, offset) {
              M[offset] ^= generateKeystreamWord.call(this);
            },
            keySize: 256 / 32,
            ivSize: 0
          });
          function generateKeystreamWord() {
            var S = this._S;
            var i = this._i;
            var j = this._j;
            var keystreamWord = 0;
            for (var n = 0; n < 4; n++) {
              i = (i + 1) % 256;
              j = (j + S[i]) % 256;
              var t = S[i];
              S[i] = S[j];
              S[j] = t;
              keystreamWord |= S[(S[i] + S[j]) % 256] << 24 - n * 8;
            }
            this._i = i;
            this._j = j;
            return keystreamWord;
          }
          C.RC4 = StreamCipher._createHelper(RC4);
          var RC4Drop = C_algo.RC4Drop = RC4.extend({
            /**
             * Configuration options.
             *
             * @property {number} drop The number of keystream words to drop. Default 192
             */
            cfg: RC4.cfg.extend({
              drop: 192
            }),
            _doReset: function() {
              RC4._doReset.call(this);
              for (var i = this.cfg.drop; i > 0; i--) {
                generateKeystreamWord.call(this);
              }
            }
          });
          C.RC4Drop = StreamCipher._createHelper(RC4Drop);
        })();
        return CryptoJS.RC4;
      });
    }
  });

  // node_modules/crypto-js/rabbit.js
  var require_rabbit = __commonJS({
    "node_modules/crypto-js/rabbit.js"(exports, module) {
      (function(root, factory, undef) {
        if (typeof exports === "object") {
          module.exports = exports = factory(require_core(), require_enc_base64(), require_md5(), require_evpkdf(), require_cipher_core());
        } else if (typeof define === "function" && define.amd) {
          define(["./core", "./enc-base64", "./md5", "./evpkdf", "./cipher-core"], factory);
        } else {
          factory(root.CryptoJS);
        }
      })(exports, function(CryptoJS) {
        (function() {
          var C = CryptoJS;
          var C_lib = C.lib;
          var StreamCipher = C_lib.StreamCipher;
          var C_algo = C.algo;
          var S = [];
          var C_ = [];
          var G = [];
          var Rabbit = C_algo.Rabbit = StreamCipher.extend({
            _doReset: function() {
              var K = this._key.words;
              var iv = this.cfg.iv;
              for (var i = 0; i < 4; i++) {
                K[i] = (K[i] << 8 | K[i] >>> 24) & 16711935 | (K[i] << 24 | K[i] >>> 8) & 4278255360;
              }
              var X = this._X = [
                K[0],
                K[3] << 16 | K[2] >>> 16,
                K[1],
                K[0] << 16 | K[3] >>> 16,
                K[2],
                K[1] << 16 | K[0] >>> 16,
                K[3],
                K[2] << 16 | K[1] >>> 16
              ];
              var C2 = this._C = [
                K[2] << 16 | K[2] >>> 16,
                K[0] & 4294901760 | K[1] & 65535,
                K[3] << 16 | K[3] >>> 16,
                K[1] & 4294901760 | K[2] & 65535,
                K[0] << 16 | K[0] >>> 16,
                K[2] & 4294901760 | K[3] & 65535,
                K[1] << 16 | K[1] >>> 16,
                K[3] & 4294901760 | K[0] & 65535
              ];
              this._b = 0;
              for (var i = 0; i < 4; i++) {
                nextState.call(this);
              }
              for (var i = 0; i < 8; i++) {
                C2[i] ^= X[i + 4 & 7];
              }
              if (iv) {
                var IV = iv.words;
                var IV_0 = IV[0];
                var IV_1 = IV[1];
                var i0 = (IV_0 << 8 | IV_0 >>> 24) & 16711935 | (IV_0 << 24 | IV_0 >>> 8) & 4278255360;
                var i2 = (IV_1 << 8 | IV_1 >>> 24) & 16711935 | (IV_1 << 24 | IV_1 >>> 8) & 4278255360;
                var i1 = i0 >>> 16 | i2 & 4294901760;
                var i3 = i2 << 16 | i0 & 65535;
                C2[0] ^= i0;
                C2[1] ^= i1;
                C2[2] ^= i2;
                C2[3] ^= i3;
                C2[4] ^= i0;
                C2[5] ^= i1;
                C2[6] ^= i2;
                C2[7] ^= i3;
                for (var i = 0; i < 4; i++) {
                  nextState.call(this);
                }
              }
            },
            _doProcessBlock: function(M, offset) {
              var X = this._X;
              nextState.call(this);
              S[0] = X[0] ^ X[5] >>> 16 ^ X[3] << 16;
              S[1] = X[2] ^ X[7] >>> 16 ^ X[5] << 16;
              S[2] = X[4] ^ X[1] >>> 16 ^ X[7] << 16;
              S[3] = X[6] ^ X[3] >>> 16 ^ X[1] << 16;
              for (var i = 0; i < 4; i++) {
                S[i] = (S[i] << 8 | S[i] >>> 24) & 16711935 | (S[i] << 24 | S[i] >>> 8) & 4278255360;
                M[offset + i] ^= S[i];
              }
            },
            blockSize: 128 / 32,
            ivSize: 64 / 32
          });
          function nextState() {
            var X = this._X;
            var C2 = this._C;
            for (var i = 0; i < 8; i++) {
              C_[i] = C2[i];
            }
            C2[0] = C2[0] + 1295307597 + this._b | 0;
            C2[1] = C2[1] + 3545052371 + (C2[0] >>> 0 < C_[0] >>> 0 ? 1 : 0) | 0;
            C2[2] = C2[2] + 886263092 + (C2[1] >>> 0 < C_[1] >>> 0 ? 1 : 0) | 0;
            C2[3] = C2[3] + 1295307597 + (C2[2] >>> 0 < C_[2] >>> 0 ? 1 : 0) | 0;
            C2[4] = C2[4] + 3545052371 + (C2[3] >>> 0 < C_[3] >>> 0 ? 1 : 0) | 0;
            C2[5] = C2[5] + 886263092 + (C2[4] >>> 0 < C_[4] >>> 0 ? 1 : 0) | 0;
            C2[6] = C2[6] + 1295307597 + (C2[5] >>> 0 < C_[5] >>> 0 ? 1 : 0) | 0;
            C2[7] = C2[7] + 3545052371 + (C2[6] >>> 0 < C_[6] >>> 0 ? 1 : 0) | 0;
            this._b = C2[7] >>> 0 < C_[7] >>> 0 ? 1 : 0;
            for (var i = 0; i < 8; i++) {
              var gx = X[i] + C2[i];
              var ga = gx & 65535;
              var gb = gx >>> 16;
              var gh = ((ga * ga >>> 17) + ga * gb >>> 15) + gb * gb;
              var gl = ((gx & 4294901760) * gx | 0) + ((gx & 65535) * gx | 0);
              G[i] = gh ^ gl;
            }
            X[0] = G[0] + (G[7] << 16 | G[7] >>> 16) + (G[6] << 16 | G[6] >>> 16) | 0;
            X[1] = G[1] + (G[0] << 8 | G[0] >>> 24) + G[7] | 0;
            X[2] = G[2] + (G[1] << 16 | G[1] >>> 16) + (G[0] << 16 | G[0] >>> 16) | 0;
            X[3] = G[3] + (G[2] << 8 | G[2] >>> 24) + G[1] | 0;
            X[4] = G[4] + (G[3] << 16 | G[3] >>> 16) + (G[2] << 16 | G[2] >>> 16) | 0;
            X[5] = G[5] + (G[4] << 8 | G[4] >>> 24) + G[3] | 0;
            X[6] = G[6] + (G[5] << 16 | G[5] >>> 16) + (G[4] << 16 | G[4] >>> 16) | 0;
            X[7] = G[7] + (G[6] << 8 | G[6] >>> 24) + G[5] | 0;
          }
          C.Rabbit = StreamCipher._createHelper(Rabbit);
        })();
        return CryptoJS.Rabbit;
      });
    }
  });

  // node_modules/crypto-js/rabbit-legacy.js
  var require_rabbit_legacy = __commonJS({
    "node_modules/crypto-js/rabbit-legacy.js"(exports, module) {
      (function(root, factory, undef) {
        if (typeof exports === "object") {
          module.exports = exports = factory(require_core(), require_enc_base64(), require_md5(), require_evpkdf(), require_cipher_core());
        } else if (typeof define === "function" && define.amd) {
          define(["./core", "./enc-base64", "./md5", "./evpkdf", "./cipher-core"], factory);
        } else {
          factory(root.CryptoJS);
        }
      })(exports, function(CryptoJS) {
        (function() {
          var C = CryptoJS;
          var C_lib = C.lib;
          var StreamCipher = C_lib.StreamCipher;
          var C_algo = C.algo;
          var S = [];
          var C_ = [];
          var G = [];
          var RabbitLegacy = C_algo.RabbitLegacy = StreamCipher.extend({
            _doReset: function() {
              var K = this._key.words;
              var iv = this.cfg.iv;
              var X = this._X = [
                K[0],
                K[3] << 16 | K[2] >>> 16,
                K[1],
                K[0] << 16 | K[3] >>> 16,
                K[2],
                K[1] << 16 | K[0] >>> 16,
                K[3],
                K[2] << 16 | K[1] >>> 16
              ];
              var C2 = this._C = [
                K[2] << 16 | K[2] >>> 16,
                K[0] & 4294901760 | K[1] & 65535,
                K[3] << 16 | K[3] >>> 16,
                K[1] & 4294901760 | K[2] & 65535,
                K[0] << 16 | K[0] >>> 16,
                K[2] & 4294901760 | K[3] & 65535,
                K[1] << 16 | K[1] >>> 16,
                K[3] & 4294901760 | K[0] & 65535
              ];
              this._b = 0;
              for (var i = 0; i < 4; i++) {
                nextState.call(this);
              }
              for (var i = 0; i < 8; i++) {
                C2[i] ^= X[i + 4 & 7];
              }
              if (iv) {
                var IV = iv.words;
                var IV_0 = IV[0];
                var IV_1 = IV[1];
                var i0 = (IV_0 << 8 | IV_0 >>> 24) & 16711935 | (IV_0 << 24 | IV_0 >>> 8) & 4278255360;
                var i2 = (IV_1 << 8 | IV_1 >>> 24) & 16711935 | (IV_1 << 24 | IV_1 >>> 8) & 4278255360;
                var i1 = i0 >>> 16 | i2 & 4294901760;
                var i3 = i2 << 16 | i0 & 65535;
                C2[0] ^= i0;
                C2[1] ^= i1;
                C2[2] ^= i2;
                C2[3] ^= i3;
                C2[4] ^= i0;
                C2[5] ^= i1;
                C2[6] ^= i2;
                C2[7] ^= i3;
                for (var i = 0; i < 4; i++) {
                  nextState.call(this);
                }
              }
            },
            _doProcessBlock: function(M, offset) {
              var X = this._X;
              nextState.call(this);
              S[0] = X[0] ^ X[5] >>> 16 ^ X[3] << 16;
              S[1] = X[2] ^ X[7] >>> 16 ^ X[5] << 16;
              S[2] = X[4] ^ X[1] >>> 16 ^ X[7] << 16;
              S[3] = X[6] ^ X[3] >>> 16 ^ X[1] << 16;
              for (var i = 0; i < 4; i++) {
                S[i] = (S[i] << 8 | S[i] >>> 24) & 16711935 | (S[i] << 24 | S[i] >>> 8) & 4278255360;
                M[offset + i] ^= S[i];
              }
            },
            blockSize: 128 / 32,
            ivSize: 64 / 32
          });
          function nextState() {
            var X = this._X;
            var C2 = this._C;
            for (var i = 0; i < 8; i++) {
              C_[i] = C2[i];
            }
            C2[0] = C2[0] + 1295307597 + this._b | 0;
            C2[1] = C2[1] + 3545052371 + (C2[0] >>> 0 < C_[0] >>> 0 ? 1 : 0) | 0;
            C2[2] = C2[2] + 886263092 + (C2[1] >>> 0 < C_[1] >>> 0 ? 1 : 0) | 0;
            C2[3] = C2[3] + 1295307597 + (C2[2] >>> 0 < C_[2] >>> 0 ? 1 : 0) | 0;
            C2[4] = C2[4] + 3545052371 + (C2[3] >>> 0 < C_[3] >>> 0 ? 1 : 0) | 0;
            C2[5] = C2[5] + 886263092 + (C2[4] >>> 0 < C_[4] >>> 0 ? 1 : 0) | 0;
            C2[6] = C2[6] + 1295307597 + (C2[5] >>> 0 < C_[5] >>> 0 ? 1 : 0) | 0;
            C2[7] = C2[7] + 3545052371 + (C2[6] >>> 0 < C_[6] >>> 0 ? 1 : 0) | 0;
            this._b = C2[7] >>> 0 < C_[7] >>> 0 ? 1 : 0;
            for (var i = 0; i < 8; i++) {
              var gx = X[i] + C2[i];
              var ga = gx & 65535;
              var gb = gx >>> 16;
              var gh = ((ga * ga >>> 17) + ga * gb >>> 15) + gb * gb;
              var gl = ((gx & 4294901760) * gx | 0) + ((gx & 65535) * gx | 0);
              G[i] = gh ^ gl;
            }
            X[0] = G[0] + (G[7] << 16 | G[7] >>> 16) + (G[6] << 16 | G[6] >>> 16) | 0;
            X[1] = G[1] + (G[0] << 8 | G[0] >>> 24) + G[7] | 0;
            X[2] = G[2] + (G[1] << 16 | G[1] >>> 16) + (G[0] << 16 | G[0] >>> 16) | 0;
            X[3] = G[3] + (G[2] << 8 | G[2] >>> 24) + G[1] | 0;
            X[4] = G[4] + (G[3] << 16 | G[3] >>> 16) + (G[2] << 16 | G[2] >>> 16) | 0;
            X[5] = G[5] + (G[4] << 8 | G[4] >>> 24) + G[3] | 0;
            X[6] = G[6] + (G[5] << 16 | G[5] >>> 16) + (G[4] << 16 | G[4] >>> 16) | 0;
            X[7] = G[7] + (G[6] << 8 | G[6] >>> 24) + G[5] | 0;
          }
          C.RabbitLegacy = StreamCipher._createHelper(RabbitLegacy);
        })();
        return CryptoJS.RabbitLegacy;
      });
    }
  });

  // node_modules/crypto-js/blowfish.js
  var require_blowfish = __commonJS({
    "node_modules/crypto-js/blowfish.js"(exports, module) {
      (function(root, factory, undef) {
        if (typeof exports === "object") {
          module.exports = exports = factory(require_core(), require_enc_base64(), require_md5(), require_evpkdf(), require_cipher_core());
        } else if (typeof define === "function" && define.amd) {
          define(["./core", "./enc-base64", "./md5", "./evpkdf", "./cipher-core"], factory);
        } else {
          factory(root.CryptoJS);
        }
      })(exports, function(CryptoJS) {
        (function() {
          var C = CryptoJS;
          var C_lib = C.lib;
          var BlockCipher = C_lib.BlockCipher;
          var C_algo = C.algo;
          const N = 16;
          const ORIG_P = [
            608135816,
            2242054355,
            320440878,
            57701188,
            2752067618,
            698298832,
            137296536,
            3964562569,
            1160258022,
            953160567,
            3193202383,
            887688300,
            3232508343,
            3380367581,
            1065670069,
            3041331479,
            2450970073,
            2306472731
          ];
          const ORIG_S = [
            [
              3509652390,
              2564797868,
              805139163,
              3491422135,
              3101798381,
              1780907670,
              3128725573,
              4046225305,
              614570311,
              3012652279,
              134345442,
              2240740374,
              1667834072,
              1901547113,
              2757295779,
              4103290238,
              227898511,
              1921955416,
              1904987480,
              2182433518,
              2069144605,
              3260701109,
              2620446009,
              720527379,
              3318853667,
              677414384,
              3393288472,
              3101374703,
              2390351024,
              1614419982,
              1822297739,
              2954791486,
              3608508353,
              3174124327,
              2024746970,
              1432378464,
              3864339955,
              2857741204,
              1464375394,
              1676153920,
              1439316330,
              715854006,
              3033291828,
              289532110,
              2706671279,
              2087905683,
              3018724369,
              1668267050,
              732546397,
              1947742710,
              3462151702,
              2609353502,
              2950085171,
              1814351708,
              2050118529,
              680887927,
              999245976,
              1800124847,
              3300911131,
              1713906067,
              1641548236,
              4213287313,
              1216130144,
              1575780402,
              4018429277,
              3917837745,
              3693486850,
              3949271944,
              596196993,
              3549867205,
              258830323,
              2213823033,
              772490370,
              2760122372,
              1774776394,
              2652871518,
              566650946,
              4142492826,
              1728879713,
              2882767088,
              1783734482,
              3629395816,
              2517608232,
              2874225571,
              1861159788,
              326777828,
              3124490320,
              2130389656,
              2716951837,
              967770486,
              1724537150,
              2185432712,
              2364442137,
              1164943284,
              2105845187,
              998989502,
              3765401048,
              2244026483,
              1075463327,
              1455516326,
              1322494562,
              910128902,
              469688178,
              1117454909,
              936433444,
              3490320968,
              3675253459,
              1240580251,
              122909385,
              2157517691,
              634681816,
              4142456567,
              3825094682,
              3061402683,
              2540495037,
              79693498,
              3249098678,
              1084186820,
              1583128258,
              426386531,
              1761308591,
              1047286709,
              322548459,
              995290223,
              1845252383,
              2603652396,
              3431023940,
              2942221577,
              3202600964,
              3727903485,
              1712269319,
              422464435,
              3234572375,
              1170764815,
              3523960633,
              3117677531,
              1434042557,
              442511882,
              3600875718,
              1076654713,
              1738483198,
              4213154764,
              2393238008,
              3677496056,
              1014306527,
              4251020053,
              793779912,
              2902807211,
              842905082,
              4246964064,
              1395751752,
              1040244610,
              2656851899,
              3396308128,
              445077038,
              3742853595,
              3577915638,
              679411651,
              2892444358,
              2354009459,
              1767581616,
              3150600392,
              3791627101,
              3102740896,
              284835224,
              4246832056,
              1258075500,
              768725851,
              2589189241,
              3069724005,
              3532540348,
              1274779536,
              3789419226,
              2764799539,
              1660621633,
              3471099624,
              4011903706,
              913787905,
              3497959166,
              737222580,
              2514213453,
              2928710040,
              3937242737,
              1804850592,
              3499020752,
              2949064160,
              2386320175,
              2390070455,
              2415321851,
              4061277028,
              2290661394,
              2416832540,
              1336762016,
              1754252060,
              3520065937,
              3014181293,
              791618072,
              3188594551,
              3933548030,
              2332172193,
              3852520463,
              3043980520,
              413987798,
              3465142937,
              3030929376,
              4245938359,
              2093235073,
              3534596313,
              375366246,
              2157278981,
              2479649556,
              555357303,
              3870105701,
              2008414854,
              3344188149,
              4221384143,
              3956125452,
              2067696032,
              3594591187,
              2921233993,
              2428461,
              544322398,
              577241275,
              1471733935,
              610547355,
              4027169054,
              1432588573,
              1507829418,
              2025931657,
              3646575487,
              545086370,
              48609733,
              2200306550,
              1653985193,
              298326376,
              1316178497,
              3007786442,
              2064951626,
              458293330,
              2589141269,
              3591329599,
              3164325604,
              727753846,
              2179363840,
              146436021,
              1461446943,
              4069977195,
              705550613,
              3059967265,
              3887724982,
              4281599278,
              3313849956,
              1404054877,
              2845806497,
              146425753,
              1854211946
            ],
            [
              1266315497,
              3048417604,
              3681880366,
              3289982499,
              290971e4,
              1235738493,
              2632868024,
              2414719590,
              3970600049,
              1771706367,
              1449415276,
              3266420449,
              422970021,
              1963543593,
              2690192192,
              3826793022,
              1062508698,
              1531092325,
              1804592342,
              2583117782,
              2714934279,
              4024971509,
              1294809318,
              4028980673,
              1289560198,
              2221992742,
              1669523910,
              35572830,
              157838143,
              1052438473,
              1016535060,
              1802137761,
              1753167236,
              1386275462,
              3080475397,
              2857371447,
              1040679964,
              2145300060,
              2390574316,
              1461121720,
              2956646967,
              4031777805,
              4028374788,
              33600511,
              2920084762,
              1018524850,
              629373528,
              3691585981,
              3515945977,
              2091462646,
              2486323059,
              586499841,
              988145025,
              935516892,
              3367335476,
              2599673255,
              2839830854,
              265290510,
              3972581182,
              2759138881,
              3795373465,
              1005194799,
              847297441,
              406762289,
              1314163512,
              1332590856,
              1866599683,
              4127851711,
              750260880,
              613907577,
              1450815602,
              3165620655,
              3734664991,
              3650291728,
              3012275730,
              3704569646,
              1427272223,
              778793252,
              1343938022,
              2676280711,
              2052605720,
              1946737175,
              3164576444,
              3914038668,
              3967478842,
              3682934266,
              1661551462,
              3294938066,
              4011595847,
              840292616,
              3712170807,
              616741398,
              312560963,
              711312465,
              1351876610,
              322626781,
              1910503582,
              271666773,
              2175563734,
              1594956187,
              70604529,
              3617834859,
              1007753275,
              1495573769,
              4069517037,
              2549218298,
              2663038764,
              504708206,
              2263041392,
              3941167025,
              2249088522,
              1514023603,
              1998579484,
              1312622330,
              694541497,
              2582060303,
              2151582166,
              1382467621,
              776784248,
              2618340202,
              3323268794,
              2497899128,
              2784771155,
              503983604,
              4076293799,
              907881277,
              423175695,
              432175456,
              1378068232,
              4145222326,
              3954048622,
              3938656102,
              3820766613,
              2793130115,
              2977904593,
              26017576,
              3274890735,
              3194772133,
              1700274565,
              1756076034,
              4006520079,
              3677328699,
              720338349,
              1533947780,
              354530856,
              688349552,
              3973924725,
              1637815568,
              332179504,
              3949051286,
              53804574,
              2852348879,
              3044236432,
              1282449977,
              3583942155,
              3416972820,
              4006381244,
              1617046695,
              2628476075,
              3002303598,
              1686838959,
              431878346,
              2686675385,
              1700445008,
              1080580658,
              1009431731,
              832498133,
              3223435511,
              2605976345,
              2271191193,
              2516031870,
              1648197032,
              4164389018,
              2548247927,
              300782431,
              375919233,
              238389289,
              3353747414,
              2531188641,
              2019080857,
              1475708069,
              455242339,
              2609103871,
              448939670,
              3451063019,
              1395535956,
              2413381860,
              1841049896,
              1491858159,
              885456874,
              4264095073,
              4001119347,
              1565136089,
              3898914787,
              1108368660,
              540939232,
              1173283510,
              2745871338,
              3681308437,
              4207628240,
              3343053890,
              4016749493,
              1699691293,
              1103962373,
              3625875870,
              2256883143,
              3830138730,
              1031889488,
              3479347698,
              1535977030,
              4236805024,
              3251091107,
              2132092099,
              1774941330,
              1199868427,
              1452454533,
              157007616,
              2904115357,
              342012276,
              595725824,
              1480756522,
              206960106,
              497939518,
              591360097,
              863170706,
              2375253569,
              3596610801,
              1814182875,
              2094937945,
              3421402208,
              1082520231,
              3463918190,
              2785509508,
              435703966,
              3908032597,
              1641649973,
              2842273706,
              3305899714,
              1510255612,
              2148256476,
              2655287854,
              3276092548,
              4258621189,
              236887753,
              3681803219,
              274041037,
              1734335097,
              3815195456,
              3317970021,
              1899903192,
              1026095262,
              4050517792,
              356393447,
              2410691914,
              3873677099,
              3682840055
            ],
            [
              3913112168,
              2491498743,
              4132185628,
              2489919796,
              1091903735,
              1979897079,
              3170134830,
              3567386728,
              3557303409,
              857797738,
              1136121015,
              1342202287,
              507115054,
              2535736646,
              337727348,
              3213592640,
              1301675037,
              2528481711,
              1895095763,
              1721773893,
              3216771564,
              62756741,
              2142006736,
              835421444,
              2531993523,
              1442658625,
              3659876326,
              2882144922,
              676362277,
              1392781812,
              170690266,
              3921047035,
              1759253602,
              3611846912,
              1745797284,
              664899054,
              1329594018,
              3901205900,
              3045908486,
              2062866102,
              2865634940,
              3543621612,
              3464012697,
              1080764994,
              553557557,
              3656615353,
              3996768171,
              991055499,
              499776247,
              1265440854,
              648242737,
              3940784050,
              980351604,
              3713745714,
              1749149687,
              3396870395,
              4211799374,
              3640570775,
              1161844396,
              3125318951,
              1431517754,
              545492359,
              4268468663,
              3499529547,
              1437099964,
              2702547544,
              3433638243,
              2581715763,
              2787789398,
              1060185593,
              1593081372,
              2418618748,
              4260947970,
              69676912,
              2159744348,
              86519011,
              2512459080,
              3838209314,
              1220612927,
              3339683548,
              133810670,
              1090789135,
              1078426020,
              1569222167,
              845107691,
              3583754449,
              4072456591,
              1091646820,
              628848692,
              1613405280,
              3757631651,
              526609435,
              236106946,
              48312990,
              2942717905,
              3402727701,
              1797494240,
              859738849,
              992217954,
              4005476642,
              2243076622,
              3870952857,
              3732016268,
              765654824,
              3490871365,
              2511836413,
              1685915746,
              3888969200,
              1414112111,
              2273134842,
              3281911079,
              4080962846,
              172450625,
              2569994100,
              980381355,
              4109958455,
              2819808352,
              2716589560,
              2568741196,
              3681446669,
              3329971472,
              1835478071,
              660984891,
              3704678404,
              4045999559,
              3422617507,
              3040415634,
              1762651403,
              1719377915,
              3470491036,
              2693910283,
              3642056355,
              3138596744,
              1364962596,
              2073328063,
              1983633131,
              926494387,
              3423689081,
              2150032023,
              4096667949,
              1749200295,
              3328846651,
              309677260,
              2016342300,
              1779581495,
              3079819751,
              111262694,
              1274766160,
              443224088,
              298511866,
              1025883608,
              3806446537,
              1145181785,
              168956806,
              3641502830,
              3584813610,
              1689216846,
              3666258015,
              3200248200,
              1692713982,
              2646376535,
              4042768518,
              1618508792,
              1610833997,
              3523052358,
              4130873264,
              2001055236,
              3610705100,
              2202168115,
              4028541809,
              2961195399,
              1006657119,
              2006996926,
              3186142756,
              1430667929,
              3210227297,
              1314452623,
              4074634658,
              4101304120,
              2273951170,
              1399257539,
              3367210612,
              3027628629,
              1190975929,
              2062231137,
              2333990788,
              2221543033,
              2438960610,
              1181637006,
              548689776,
              2362791313,
              3372408396,
              3104550113,
              3145860560,
              296247880,
              1970579870,
              3078560182,
              3769228297,
              1714227617,
              3291629107,
              3898220290,
              166772364,
              1251581989,
              493813264,
              448347421,
              195405023,
              2709975567,
              677966185,
              3703036547,
              1463355134,
              2715995803,
              1338867538,
              1343315457,
              2802222074,
              2684532164,
              233230375,
              2599980071,
              2000651841,
              3277868038,
              1638401717,
              4028070440,
              3237316320,
              6314154,
              819756386,
              300326615,
              590932579,
              1405279636,
              3267499572,
              3150704214,
              2428286686,
              3959192993,
              3461946742,
              1862657033,
              1266418056,
              963775037,
              2089974820,
              2263052895,
              1917689273,
              448879540,
              3550394620,
              3981727096,
              150775221,
              3627908307,
              1303187396,
              508620638,
              2975983352,
              2726630617,
              1817252668,
              1876281319,
              1457606340,
              908771278,
              3720792119,
              3617206836,
              2455994898,
              1729034894,
              1080033504
            ],
            [
              976866871,
              3556439503,
              2881648439,
              1522871579,
              1555064734,
              1336096578,
              3548522304,
              2579274686,
              3574697629,
              3205460757,
              3593280638,
              3338716283,
              3079412587,
              564236357,
              2993598910,
              1781952180,
              1464380207,
              3163844217,
              3332601554,
              1699332808,
              1393555694,
              1183702653,
              3581086237,
              1288719814,
              691649499,
              2847557200,
              2895455976,
              3193889540,
              2717570544,
              1781354906,
              1676643554,
              2592534050,
              3230253752,
              1126444790,
              2770207658,
              2633158820,
              2210423226,
              2615765581,
              2414155088,
              3127139286,
              673620729,
              2805611233,
              1269405062,
              4015350505,
              3341807571,
              4149409754,
              1057255273,
              2012875353,
              2162469141,
              2276492801,
              2601117357,
              993977747,
              3918593370,
              2654263191,
              753973209,
              36408145,
              2530585658,
              25011837,
              3520020182,
              2088578344,
              530523599,
              2918365339,
              1524020338,
              1518925132,
              3760827505,
              3759777254,
              1202760957,
              3985898139,
              3906192525,
              674977740,
              4174734889,
              2031300136,
              2019492241,
              3983892565,
              4153806404,
              3822280332,
              352677332,
              2297720250,
              60907813,
              90501309,
              3286998549,
              1016092578,
              2535922412,
              2839152426,
              457141659,
              509813237,
              4120667899,
              652014361,
              1966332200,
              2975202805,
              55981186,
              2327461051,
              676427537,
              3255491064,
              2882294119,
              3433927263,
              1307055953,
              942726286,
              933058658,
              2468411793,
              3933900994,
              4215176142,
              1361170020,
              2001714738,
              2830558078,
              3274259782,
              1222529897,
              1679025792,
              2729314320,
              3714953764,
              1770335741,
              151462246,
              3013232138,
              1682292957,
              1483529935,
              471910574,
              1539241949,
              458788160,
              3436315007,
              1807016891,
              3718408830,
              978976581,
              1043663428,
              3165965781,
              1927990952,
              4200891579,
              2372276910,
              3208408903,
              3533431907,
              1412390302,
              2931980059,
              4132332400,
              1947078029,
              3881505623,
              4168226417,
              2941484381,
              1077988104,
              1320477388,
              886195818,
              18198404,
              3786409e3,
              2509781533,
              112762804,
              3463356488,
              1866414978,
              891333506,
              18488651,
              661792760,
              1628790961,
              3885187036,
              3141171499,
              876946877,
              2693282273,
              1372485963,
              791857591,
              2686433993,
              3759982718,
              3167212022,
              3472953795,
              2716379847,
              445679433,
              3561995674,
              3504004811,
              3574258232,
              54117162,
              3331405415,
              2381918588,
              3769707343,
              4154350007,
              1140177722,
              4074052095,
              668550556,
              3214352940,
              367459370,
              261225585,
              2610173221,
              4209349473,
              3468074219,
              3265815641,
              314222801,
              3066103646,
              3808782860,
              282218597,
              3406013506,
              3773591054,
              379116347,
              1285071038,
              846784868,
              2669647154,
              3771962079,
              3550491691,
              2305946142,
              453669953,
              1268987020,
              3317592352,
              3279303384,
              3744833421,
              2610507566,
              3859509063,
              266596637,
              3847019092,
              517658769,
              3462560207,
              3443424879,
              370717030,
              4247526661,
              2224018117,
              4143653529,
              4112773975,
              2788324899,
              2477274417,
              1456262402,
              2901442914,
              1517677493,
              1846949527,
              2295493580,
              3734397586,
              2176403920,
              1280348187,
              1908823572,
              3871786941,
              846861322,
              1172426758,
              3287448474,
              3383383037,
              1655181056,
              3139813346,
              901632758,
              1897031941,
              2986607138,
              3066810236,
              3447102507,
              1393639104,
              373351379,
              950779232,
              625454576,
              3124240540,
              4148612726,
              2007998917,
              544563296,
              2244738638,
              2330496472,
              2058025392,
              1291430526,
              424198748,
              50039436,
              29584100,
              3605783033,
              2429876329,
              2791104160,
              1057563949,
              3255363231,
              3075367218,
              3463963227,
              1469046755,
              985887462
            ]
          ];
          var BLOWFISH_CTX = {
            pbox: [],
            sbox: []
          };
          function F(ctx, x) {
            let a = x >> 24 & 255;
            let b = x >> 16 & 255;
            let c = x >> 8 & 255;
            let d = x & 255;
            let y = ctx.sbox[0][a] + ctx.sbox[1][b];
            y = y ^ ctx.sbox[2][c];
            y = y + ctx.sbox[3][d];
            return y;
          }
          function BlowFish_Encrypt(ctx, left, right) {
            let Xl = left;
            let Xr = right;
            let temp;
            for (let i = 0; i < N; ++i) {
              Xl = Xl ^ ctx.pbox[i];
              Xr = F(ctx, Xl) ^ Xr;
              temp = Xl;
              Xl = Xr;
              Xr = temp;
            }
            temp = Xl;
            Xl = Xr;
            Xr = temp;
            Xr = Xr ^ ctx.pbox[N];
            Xl = Xl ^ ctx.pbox[N + 1];
            return { left: Xl, right: Xr };
          }
          function BlowFish_Decrypt(ctx, left, right) {
            let Xl = left;
            let Xr = right;
            let temp;
            for (let i = N + 1; i > 1; --i) {
              Xl = Xl ^ ctx.pbox[i];
              Xr = F(ctx, Xl) ^ Xr;
              temp = Xl;
              Xl = Xr;
              Xr = temp;
            }
            temp = Xl;
            Xl = Xr;
            Xr = temp;
            Xr = Xr ^ ctx.pbox[1];
            Xl = Xl ^ ctx.pbox[0];
            return { left: Xl, right: Xr };
          }
          function BlowFishInit(ctx, key, keysize) {
            for (let Row = 0; Row < 4; Row++) {
              ctx.sbox[Row] = [];
              for (let Col = 0; Col < 256; Col++) {
                ctx.sbox[Row][Col] = ORIG_S[Row][Col];
              }
            }
            let keyIndex = 0;
            for (let index = 0; index < N + 2; index++) {
              ctx.pbox[index] = ORIG_P[index] ^ key[keyIndex];
              keyIndex++;
              if (keyIndex >= keysize) {
                keyIndex = 0;
              }
            }
            let Data1 = 0;
            let Data2 = 0;
            let res = 0;
            for (let i = 0; i < N + 2; i += 2) {
              res = BlowFish_Encrypt(ctx, Data1, Data2);
              Data1 = res.left;
              Data2 = res.right;
              ctx.pbox[i] = Data1;
              ctx.pbox[i + 1] = Data2;
            }
            for (let i = 0; i < 4; i++) {
              for (let j = 0; j < 256; j += 2) {
                res = BlowFish_Encrypt(ctx, Data1, Data2);
                Data1 = res.left;
                Data2 = res.right;
                ctx.sbox[i][j] = Data1;
                ctx.sbox[i][j + 1] = Data2;
              }
            }
            return true;
          }
          var Blowfish = C_algo.Blowfish = BlockCipher.extend({
            _doReset: function() {
              if (this._keyPriorReset === this._key) {
                return;
              }
              var key = this._keyPriorReset = this._key;
              var keyWords = key.words;
              var keySize = key.sigBytes / 4;
              BlowFishInit(BLOWFISH_CTX, keyWords, keySize);
            },
            encryptBlock: function(M, offset) {
              var res = BlowFish_Encrypt(BLOWFISH_CTX, M[offset], M[offset + 1]);
              M[offset] = res.left;
              M[offset + 1] = res.right;
            },
            decryptBlock: function(M, offset) {
              var res = BlowFish_Decrypt(BLOWFISH_CTX, M[offset], M[offset + 1]);
              M[offset] = res.left;
              M[offset + 1] = res.right;
            },
            blockSize: 64 / 32,
            keySize: 128 / 32,
            ivSize: 64 / 32
          });
          C.Blowfish = BlockCipher._createHelper(Blowfish);
        })();
        return CryptoJS.Blowfish;
      });
    }
  });

  // node_modules/crypto-js/index.js
  var require_crypto_js = __commonJS({
    "node_modules/crypto-js/index.js"(exports, module) {
      (function(root, factory, undef) {
        if (typeof exports === "object") {
          module.exports = exports = factory(require_core(), require_x64_core(), require_lib_typedarrays(), require_enc_utf16(), require_enc_base64(), require_enc_base64url(), require_md5(), require_sha1(), require_sha256(), require_sha224(), require_sha512(), require_sha384(), require_sha3(), require_ripemd160(), require_hmac(), require_pbkdf2(), require_evpkdf(), require_cipher_core(), require_mode_cfb(), require_mode_ctr(), require_mode_ctr_gladman(), require_mode_ofb(), require_mode_ecb(), require_pad_ansix923(), require_pad_iso10126(), require_pad_iso97971(), require_pad_zeropadding(), require_pad_nopadding(), require_format_hex(), require_aes(), require_tripledes(), require_rc4(), require_rabbit(), require_rabbit_legacy(), require_blowfish());
        } else if (typeof define === "function" && define.amd) {
          define(["./core", "./x64-core", "./lib-typedarrays", "./enc-utf16", "./enc-base64", "./enc-base64url", "./md5", "./sha1", "./sha256", "./sha224", "./sha512", "./sha384", "./sha3", "./ripemd160", "./hmac", "./pbkdf2", "./evpkdf", "./cipher-core", "./mode-cfb", "./mode-ctr", "./mode-ctr-gladman", "./mode-ofb", "./mode-ecb", "./pad-ansix923", "./pad-iso10126", "./pad-iso97971", "./pad-zeropadding", "./pad-nopadding", "./format-hex", "./aes", "./tripledes", "./rc4", "./rabbit", "./rabbit-legacy", "./blowfish"], factory);
        } else {
          root.CryptoJS = factory(root.CryptoJS);
        }
      })(exports, function(CryptoJS) {
        return CryptoJS;
      });
    }
  });

  // src/renderer/browser-crypto.js
  var require_browser_crypto = __commonJS({
    "src/renderer/browser-crypto.js"(exports, module) {
      var CryptoJS = require_crypto_js();
      function createHash(algorithm) {
        if (algorithm !== "sha256") {
          throw new Error(`The browser runtime does not support the requested hash: ${algorithm}`);
        }
        let input = "";
        return {
          update(value) {
            input += value;
            return this;
          },
          digest(encoding) {
            if (encoding !== "hex") {
              throw new Error("The browser runtime only supports hexadecimal hash output.");
            }
            return CryptoJS.SHA256(input).toString(CryptoJS.enc.Hex);
          }
        };
      }
      module.exports = { createHash };
    }
  });

  // electron/costing/calculations.js
  var require_calculations2 = __commonJS({
    "electron/costing/calculations.js"(exports, module) {
      var { measurementUnits, normalizeQuantity } = require_calculations();
      var PERCENTAGE_DENOMINATOR = 10000n;
      var QUANTITY_SCALE = 1000000n;
      var MAX_SAFE_INTEGER = BigInt(Number.MAX_SAFE_INTEGER);
      function roundHalfUp(numerator, denominator) {
        if (numerator < 0n || denominator <= 0n) {
          throw new Error("Costing calculation is outside the supported range.");
        }
        return (numerator + denominator / 2n) / denominator;
      }
      function toSafeNumber(value, fieldName) {
        if (value < 0n || value > MAX_SAFE_INTEGER) {
          throw new Error(`${fieldName} is outside the supported range.`);
        }
        return Number(value);
      }
      function formatScaled(value, scale) {
        const scaled = BigInt(value);
        const divisor = 10n ** BigInt(scale);
        const whole = scaled / divisor;
        const fraction = (scaled % divisor).toString().padStart(scale, "0");
        return `${whole}.${fraction}`;
      }
      function lineCostCents(purchasePriceCents, normalizedPurchaseQuantityMicros, normalizedQuantityMicros) {
        return toSafeNumber(
          roundHalfUp(
            BigInt(purchasePriceCents) * BigInt(normalizedQuantityMicros),
            BigInt(normalizedPurchaseQuantityMicros)
          ),
          "Ingredient cost"
        );
      }
      function validateCount(value, fieldName) {
        if (!Number.isSafeInteger(value) || value < 0) {
          throw new Error(`${fieldName} must be a non-negative whole number.`);
        }
        return BigInt(value);
      }
      function calculateIngredientRequirements(recipe, orderCount, piecesPerOrder) {
        const orders = validateCount(orderCount, "Number of orders");
        const pieces = validateCount(piecesPerOrder, "Pieces per order");
        const totalPieces = orders * pieces;
        const totalPiecesNumber = toSafeNumber(totalPieces, "Total required pieces");
        const yieldMicros = BigInt(recipe.yieldQuantityMicros);
        if (yieldMicros <= 0n) {
          throw new Error("Recipe yield must be greater than zero.");
        }
        const requiredBatchesMicros = roundHalfUp(
          totalPieces * QUANTITY_SCALE * QUANTITY_SCALE,
          yieldMicros
        );
        const wholeBatches = totalPieces === 0n ? 0n : (totalPieces * QUANTITY_SCALE + yieldMicros - 1n) / yieldMicros;
        const wholeBatchesNumber = toSafeNumber(wholeBatches, "Full batches to prepare");
        return {
          orderCount: Number(orders),
          piecesPerOrder: Number(pieces),
          totalPieces: totalPiecesNumber,
          recipeYieldMicros: recipe.yieldQuantityMicros,
          recipeYield: formatScaled(recipe.yieldQuantityMicros, 6).replace(/\.?0+$/, ""),
          yieldUnit: recipe.yieldUnit,
          requiredBatchesMicros: toSafeNumber(requiredBatchesMicros, "Required batches"),
          requiredBatches: formatScaled(
            toSafeNumber(requiredBatchesMicros, "Required batches"),
            6
          ).replace(/\.?0+$/, ""),
          wholeBatches: wholeBatchesNumber,
          ingredients: recipe.ingredients.map((ingredient) => {
            const quantityMicros = BigInt(ingredient.quantityMicros);
            return {
              ingredientId: ingredient.ingredientId,
              ingredientName: ingredient.ingredientName,
              recipeQuantityMicros: ingredient.quantityMicros,
              unit: ingredient.unit,
              requiredQuantityMicros: toSafeNumber(
                roundHalfUp(quantityMicros * totalPieces * QUANTITY_SCALE, yieldMicros),
                `Required ${ingredient.ingredientName} quantity`
              ),
              wholeBatchQuantityMicros: toSafeNumber(
                quantityMicros * wholeBatches,
                `Whole-batch ${ingredient.ingredientName} quantity`
              )
            };
          })
        };
      }
      function calculateAdditionalCosts(costs, yieldQuantityMicros, ingredientCostCents) {
        const fixedCosts = [];
        const percentageCosts = [];
        let fixedSubtotalCents = 0n;
        for (const cost of costs) {
          let calculatedAmountCents;
          if (cost.applicationMethod === "batch_fixed") {
            calculatedAmountCents = BigInt(cost.amountCents);
          } else if (cost.applicationMethod === "per_unit") {
            calculatedAmountCents = roundHalfUp(
              BigInt(cost.amountCents) * BigInt(yieldQuantityMicros),
              QUANTITY_SCALE
            );
          } else {
            percentageCosts.push(cost);
            continue;
          }
          fixedSubtotalCents += calculatedAmountCents;
          fixedCosts.push({ ...cost, calculatedAmountCents: toSafeNumber(calculatedAmountCents, "Additional cost") });
        }
        const baseProductionCents = BigInt(ingredientCostCents) + fixedSubtotalCents;
        for (const cost of percentageCosts) {
          const basisCents = cost.percentageBasis === "ingredients" ? BigInt(ingredientCostCents) : baseProductionCents;
          const calculatedAmountCents = roundHalfUp(
            basisCents * BigInt(cost.percentageBps),
            PERCENTAGE_DENOMINATOR
          );
          fixedCosts.push({
            ...cost,
            calculatedAmountCents: toSafeNumber(calculatedAmountCents, "Percentage cost")
          });
        }
        const totalCents = fixedCosts.reduce(
          (total, cost) => total + BigInt(cost.calculatedAmountCents),
          0n
        );
        return {
          costs: fixedCosts,
          totalCents: toSafeNumber(totalCents, "Total additional cost"),
          baseProductionCents: toSafeNumber(baseProductionCents, "Base production cost")
        };
      }
      function roundPrice(priceCents, method) {
        const price = BigInt(priceCents);
        const increments = {
          none: 1n,
          nearest_1: 100n,
          nearest_5: 500n,
          nearest_10: 1000n,
          up_5: 500n,
          up_10: 1000n
        };
        const increment = increments[method];
        if (!increment) {
          throw new Error("Select a supported selling-price rounding method.");
        }
        if (method === "none") {
          return toSafeNumber(price, "Selling price");
        }
        const rounded = method.startsWith("up_") ? (price + increment - 1n) / increment * increment : roundHalfUp(price, increment) * increment;
        return toSafeNumber(rounded, "Selling price");
      }
      function priceForMargin(costPerUnitCents, marginBps) {
        return toSafeNumber(
          roundHalfUp(
            BigInt(costPerUnitCents) * PERCENTAGE_DENOMINATOR,
            PERCENTAGE_DENOMINATOR - BigInt(marginBps)
          ),
          "Suggested selling price"
        );
      }
      function priceForMarkup(costPerUnitCents, markupBps) {
        return toSafeNumber(
          roundHalfUp(
            BigInt(costPerUnitCents) * (PERCENTAGE_DENOMINATOR + BigInt(markupBps)),
            PERCENTAGE_DENOMINATOR
          ),
          "Suggested selling price"
        );
      }
      function percentageOfProfit(profitCents, denominatorCents) {
        if (denominatorCents === 0) {
          return null;
        }
        const numerator = BigInt(profitCents) * PERCENTAGE_DENOMINATOR;
        const denominator = BigInt(denominatorCents);
        const result = numerator < 0n ? -roundHalfUp(-numerator, denominator) : roundHalfUp(numerator, denominator);
        if (result > MAX_SAFE_INTEGER || result < -MAX_SAFE_INTEGER) {
          throw new Error("Profit percentage is outside the supported range.");
        }
        return Number(result);
      }
      function calculatePricing(costPerUnitCents, totalProductionCostCents, yieldQuantityMicros, pricing) {
        let suggestedPriceCents = null;
        if (pricing.method === "target_margin") {
          suggestedPriceCents = roundPrice(
            priceForMargin(costPerUnitCents, pricing.inputPercentageBps),
            pricing.roundingMethod
          );
        } else if (pricing.method === "markup") {
          suggestedPriceCents = roundPrice(
            priceForMarkup(costPerUnitCents, pricing.inputPercentageBps),
            pricing.roundingMethod
          );
        }
        const sellingPriceCents = pricing.method === "manual" ? pricing.manualPriceCents : suggestedPriceCents;
        const profitPerUnitCents = sellingPriceCents - costPerUnitCents;
        const batchRevenueCents = toSafeNumber(
          roundHalfUp(
            BigInt(sellingPriceCents) * BigInt(yieldQuantityMicros),
            QUANTITY_SCALE
          ),
          "Batch revenue"
        );
        const profitPerBatchCents = batchRevenueCents - totalProductionCostCents;
        return {
          pricingMethod: pricing.method,
          inputPercentageBps: pricing.inputPercentageBps,
          manualPriceCents: pricing.method === "manual" ? pricing.manualPriceCents : null,
          suggestedPriceCents,
          roundingMethod: pricing.roundingMethod,
          sellingPriceCents,
          batchRevenueCents,
          profitPerUnitCents,
          profitPerBatchCents,
          marginBps: percentageOfProfit(profitPerUnitCents, sellingPriceCents),
          markupBps: percentageOfProfit(profitPerUnitCents, costPerUnitCents)
        };
      }
      function calculateCosting(source, additionalCosts, pricing) {
        let ingredientCost = 0n;
        const ingredients = source.recipe.ingredients.map((recipeIngredient) => {
          const ingredient = source.ingredientById.get(recipeIngredient.ingredientId);
          if (!ingredient) {
            throw new Error(`Ingredient "${recipeIngredient.ingredientName}" is no longer available.`);
          }
          const purchaseMeasurement = measurementUnits[ingredient.purchaseUnit];
          const recipeMeasurement = measurementUnits[recipeIngredient.unit];
          if (!purchaseMeasurement || !recipeMeasurement || purchaseMeasurement.group !== recipeMeasurement.group) {
            throw new Error(`Ingredient "${ingredient.name}" has an incompatible measurement unit.`);
          }
          if (!Number.isSafeInteger(ingredient.normalizedQuantityMicros) || ingredient.normalizedQuantityMicros <= 0 || !Number.isSafeInteger(ingredient.purchaseQuantityMicros) || ingredient.purchaseQuantityMicros <= 0 || !Number.isSafeInteger(ingredient.purchasePriceCents) || ingredient.purchasePriceCents < 0 || !Number.isSafeInteger(ingredient.unitCostScaled) || ingredient.unitCostScaled < 0) {
            throw new Error(`Ingredient "${ingredient.name}" has no valid purchase cost.`);
          }
          const normalized = normalizeQuantity(recipeIngredient.quantityMicros, recipeIngredient.unit);
          if (normalized.baseUnit !== purchaseMeasurement.baseUnit) {
            throw new Error(`Ingredient "${ingredient.name}" has an incompatible base unit.`);
          }
          const amountCents = lineCostCents(
            ingredient.purchasePriceCents,
            ingredient.normalizedQuantityMicros,
            normalized.normalizedQuantityMicros
          );
          ingredientCost += BigInt(amountCents);
          return {
            ingredientId: ingredient.id,
            ingredientName: ingredient.name,
            ingredientStatus: ingredient.status,
            quantityMicros: recipeIngredient.quantityMicros,
            unit: recipeIngredient.unit,
            normalizedQuantityMicros: normalized.normalizedQuantityMicros,
            baseUnit: normalized.baseUnit,
            purchaseQuantityMicros: ingredient.purchaseQuantityMicros,
            purchaseUnit: ingredient.purchaseUnit,
            purchasePriceCents: ingredient.purchasePriceCents,
            normalizedPurchaseQuantityMicros: ingredient.normalizedQuantityMicros,
            unitCostScaled: ingredient.unitCostScaled,
            lineCostCents: amountCents
          };
        });
        const totalIngredientCostCents = toSafeNumber(ingredientCost, "Ingredient cost");
        const additional = calculateAdditionalCosts(
          additionalCosts,
          source.recipe.yieldQuantityMicros,
          totalIngredientCostCents
        );
        const totalProductionCostCents = toSafeNumber(
          BigInt(totalIngredientCostCents) + BigInt(additional.totalCents),
          "Production cost"
        );
        const costPerUnitCents = toSafeNumber(
          roundHalfUp(
            BigInt(totalProductionCostCents) * QUANTITY_SCALE,
            BigInt(source.recipe.yieldQuantityMicros)
          ),
          "Cost per finished unit"
        );
        const categoryTotals = /* @__PURE__ */ new Map();
        for (const cost of additional.costs) {
          const current = categoryTotals.get(cost.categoryName) || 0;
          categoryTotals.set(cost.categoryName, current + cost.calculatedAmountCents);
        }
        const pricingResult = calculatePricing(
          costPerUnitCents,
          totalProductionCostCents,
          source.recipe.yieldQuantityMicros,
          pricing
        );
        return {
          productId: source.product.id,
          productName: source.product.name,
          variantId: source.variant ? source.variant.id : null,
          variantName: source.variant ? source.variant.name : null,
          recipeId: source.recipe.id,
          recipeName: source.recipe.name,
          yieldQuantityMicros: source.recipe.yieldQuantityMicros,
          yieldQuantity: formatScaled(source.recipe.yieldQuantityMicros, 6).replace(/\.?0+$/, ""),
          yieldUnit: source.recipe.yieldUnit,
          ingredients,
          totalIngredientCostCents,
          additionalCosts: additional.costs,
          categoryTotals: [...categoryTotals].map(([categoryName, amountCents]) => ({
            categoryName,
            amountCents
          })),
          totalAdditionalCostCents: additional.totalCents,
          totalProductionCostCents,
          costPerUnitCents,
          pricing: pricingResult
        };
      }
      function marginComparisons(costPerUnitCents, margins = [3e3, 3500, 4e3, 4500, 5e3]) {
        return margins.map((marginBps) => ({
          marginBps,
          priceCents: priceForMargin(costPerUnitCents, marginBps)
        }));
      }
      module.exports = {
        calculateCosting,
        calculateIngredientRequirements,
        formatScaled,
        marginComparisons,
        roundHalfUp,
        roundPrice
      };
    }
  });

  // electron/costing/repository.js
  var require_repository4 = __commonJS({
    "electron/costing/repository.js"(exports, module) {
      function createCostingRepository(database) {
        function getCategoryById(id) {
          const row = database.prepare(`
      SELECT id, name, archived, created_at AS createdAt, updated_at AS updatedAt
      FROM costing_cost_categories
      WHERE id = ?
    `).get(id);
          return row ? { ...row, status: row.archived ? "archived" : "active" } : null;
        }
        function getSnapshot(id) {
          const row = database.prepare(`
      SELECT
        id,
        product_id AS productId,
        variant_id AS variantId,
        recipe_id AS recipeId,
        product_name_snapshot AS productName,
        variant_name_snapshot AS variantName,
        recipe_name_snapshot AS recipeName,
        yield_quantity_micros AS yieldQuantityMicros,
        yield_unit AS yieldUnit,
        total_ingredient_cost_cents AS totalIngredientCostCents,
        total_additional_cost_cents AS totalAdditionalCostCents,
        total_production_cost_cents AS totalProductionCostCents,
        cost_per_unit_cents AS costPerUnitCents,
        source_fingerprint AS sourceFingerprint,
        created_at AS createdAt
      FROM costings
      WHERE id = ?
    `).get(id);
          if (!row) {
            return null;
          }
          const ingredients = database.prepare(`
      SELECT
        id,
        ingredient_id AS ingredientId,
        ingredient_name_snapshot AS ingredientName,
        quantity_micros AS quantityMicros,
        unit,
        normalized_quantity_micros AS normalizedQuantityMicros,
        base_unit AS baseUnit,
        purchase_quantity_micros AS purchaseQuantityMicros,
        purchase_unit AS purchaseUnit,
        purchase_price_cents AS purchasePriceCents,
        normalized_purchase_quantity_micros AS normalizedPurchaseQuantityMicros,
        unit_cost_scaled AS unitCostScaled,
        line_cost_cents AS lineCostCents,
        ingredient_status_snapshot AS ingredientStatus
      FROM costing_ingredient_snapshots
      WHERE costing_id = ?
      ORDER BY id
    `).all(id).map((item) => ({ ...item }));
          const additionalCosts = database.prepare(`
      SELECT
        id,
        category_id AS categoryId,
        category_name_snapshot AS categoryName,
        name,
        application_method AS applicationMethod,
        amount_cents AS amountCents,
        percentage_bps AS percentageBps,
        percentage_basis AS percentageBasis,
        calculated_amount_cents AS calculatedAmountCents,
        notes
      FROM costing_additional_cost_snapshots
      WHERE costing_id = ?
      ORDER BY id
    `).all(id).map((item) => ({ ...item }));
          const pricing = database.prepare(`
      SELECT
        pricing_method AS method,
        input_percentage_bps AS inputPercentageBps,
        manual_price_cents AS manualPriceCents,
        suggested_price_cents AS suggestedPriceCents,
        rounding_method AS roundingMethod,
        selling_price_cents AS sellingPriceCents,
        profit_per_unit_cents AS profitPerUnitCents,
        profit_per_batch_cents AS profitPerBatchCents,
        margin_bps AS marginBps,
        markup_bps AS markupBps
      FROM costing_pricing_snapshots
      WHERE costing_id = ?
    `).get(id);
          return {
            ...row,
            ingredients,
            additionalCosts,
            pricing: pricing ? { ...pricing } : null
          };
        }
        return {
          transaction(callback) {
            database.exec("BEGIN IMMEDIATE");
            try {
              const result = callback();
              database.exec("COMMIT");
              return result;
            } catch (error) {
              database.exec("ROLLBACK");
              throw error;
            }
          },
          categories(includeArchived = false) {
            const where = includeArchived ? "" : "WHERE archived = 0";
            return database.prepare(`
        SELECT id, name, archived, created_at AS createdAt, updated_at AS updatedAt
        FROM costing_cost_categories
        ${where}
        ORDER BY archived ASC, name COLLATE NOCASE
      `).all().map((row) => ({ ...row, status: row.archived ? "archived" : "active" }));
          },
          getCategoryById,
          findCategoryName(name, excludedId = null) {
            const row = excludedId === null ? database.prepare(`
          SELECT id FROM costing_cost_categories WHERE name = ? COLLATE NOCASE
        `).get(name) : database.prepare(`
          SELECT id FROM costing_cost_categories
          WHERE name = ? COLLATE NOCASE AND id != ?
        `).get(name, excludedId);
            return row ? row.id : null;
          },
          insertCategory(category) {
            const result = database.prepare(`
        INSERT INTO costing_cost_categories (name) VALUES (?)
      `).run(category.name);
            return Number(result.lastInsertRowid);
          },
          updateCategory(id, category) {
            database.prepare(`
        UPDATE costing_cost_categories
        SET name = ?, updated_at = datetime('now')
        WHERE id = ?
      `).run(category.name, id);
          },
          setCategoryArchived(id, archived) {
            database.prepare(`
        UPDATE costing_cost_categories
        SET archived = ?, updated_at = datetime('now')
        WHERE id = ?
      `).run(archived ? 1 : 0, id);
          },
          latestByContext(productId, variantId, recipeId) {
            const row = database.prepare(`
        SELECT
          id,
          product_id AS productId,
          variant_id AS variantId,
          recipe_id AS recipeId,
          product_name_snapshot AS productName,
          variant_name_snapshot AS variantName,
          recipe_name_snapshot AS recipeName,
          total_ingredient_cost_cents AS totalIngredientCostCents,
          total_additional_cost_cents AS totalAdditionalCostCents,
          total_production_cost_cents AS totalProductionCostCents,
          cost_per_unit_cents AS costPerUnitCents,
          source_fingerprint AS sourceFingerprint,
          created_at AS createdAt
        FROM costings
        WHERE product_id = ? AND variant_id IS ? AND recipe_id = ?
        ORDER BY created_at DESC, id DESC
        LIMIT 1
      `).get(productId, variantId, recipeId);
            return row ? { ...row } : null;
          },
          historyByContext(productId, variantId, recipeId) {
            return database.prepare(`
        SELECT id
        FROM costings
        WHERE product_id = ? AND variant_id IS ? AND recipe_id = ?
        ORDER BY created_at DESC, id DESC
      `).all(productId, variantId, recipeId).map((row) => getSnapshot(row.id));
          },
          getSnapshot,
          saveSnapshot(source, sourceFingerprint, costing) {
            const result = database.prepare(`
        INSERT INTO costings (
          product_id, variant_id, recipe_id, product_name_snapshot,
          variant_name_snapshot, recipe_name_snapshot, yield_quantity_micros,
          yield_unit, total_ingredient_cost_cents, total_additional_cost_cents,
          total_production_cost_cents, cost_per_unit_cents, source_fingerprint
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      `).run(
              source.product.id,
              source.variant ? source.variant.id : null,
              source.recipe.id,
              source.product.name,
              source.variant ? source.variant.name : null,
              source.recipe.name,
              source.recipe.yieldQuantityMicros,
              source.recipe.yieldUnit,
              costing.totalIngredientCostCents,
              costing.totalAdditionalCostCents,
              costing.totalProductionCostCents,
              costing.costPerUnitCents,
              sourceFingerprint
            );
            const costingId = Number(result.lastInsertRowid);
            const insertIngredient = database.prepare(`
        INSERT INTO costing_ingredient_snapshots (
          costing_id, ingredient_id, ingredient_name_snapshot, quantity_micros,
          unit, normalized_quantity_micros, base_unit, purchase_quantity_micros,
          purchase_unit, purchase_price_cents, normalized_purchase_quantity_micros,
          unit_cost_scaled, line_cost_cents, ingredient_status_snapshot
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      `);
            for (const ingredient of costing.ingredients) {
              insertIngredient.run(
                costingId,
                ingredient.ingredientId,
                ingredient.ingredientName,
                ingredient.quantityMicros,
                ingredient.unit,
                ingredient.normalizedQuantityMicros,
                ingredient.baseUnit,
                ingredient.purchaseQuantityMicros,
                ingredient.purchaseUnit,
                ingredient.purchasePriceCents,
                ingredient.normalizedPurchaseQuantityMicros,
                ingredient.unitCostScaled,
                ingredient.lineCostCents,
                ingredient.ingredientStatus
              );
            }
            const insertCost = database.prepare(`
        INSERT INTO costing_additional_cost_snapshots (
          costing_id, category_id, category_name_snapshot, name,
          application_method, amount_cents, percentage_bps, percentage_basis,
          calculated_amount_cents, notes
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      `);
            for (const cost of costing.additionalCosts) {
              insertCost.run(
                costingId,
                cost.categoryId,
                cost.categoryName,
                cost.name,
                cost.applicationMethod,
                cost.amountCents,
                cost.percentageBps,
                cost.percentageBasis,
                cost.calculatedAmountCents,
                cost.notes
              );
            }
            const pricing = costing.pricing;
            database.prepare(`
        INSERT INTO costing_pricing_snapshots (
          costing_id, pricing_method, input_percentage_bps, manual_price_cents,
          suggested_price_cents, rounding_method, selling_price_cents,
          profit_per_unit_cents, profit_per_batch_cents, margin_bps, markup_bps
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      `).run(
              costingId,
              pricing.pricingMethod,
              pricing.inputPercentageBps,
              pricing.manualPriceCents,
              pricing.suggestedPriceCents,
              pricing.roundingMethod,
              pricing.sellingPriceCents,
              pricing.profitPerUnitCents,
              pricing.profitPerBatchCents,
              pricing.marginBps,
              pricing.markupBps
            );
            return getSnapshot(costingId);
          }
        };
      }
      module.exports = { createCostingRepository };
    }
  });

  // electron/costing/validation.js
  var require_validation4 = __commonJS({
    "electron/costing/validation.js"(exports, module) {
      var MAX_SAFE_INTEGER = BigInt(Number.MAX_SAFE_INTEGER);
      var roundingMethods = /* @__PURE__ */ new Set([
        "none",
        "nearest_1",
        "nearest_5",
        "nearest_10",
        "up_5",
        "up_10"
      ]);
      function validateId(value, fieldName) {
        if (!Number.isSafeInteger(value) || value <= 0) {
          throw new Error(`${fieldName} is invalid.`);
        }
        return value;
      }
      function optionalId(value, fieldName) {
        return value === void 0 || value === null || value === "" ? null : validateId(value, fieldName);
      }
      function text(value, fieldName, maxLength, required = false) {
        if (value === void 0 || value === null) {
          if (required) {
            throw new Error(`${fieldName} is required.`);
          }
          return "";
        }
        if (typeof value !== "string") {
          throw new Error(`${fieldName} must be text.`);
        }
        const result = value.trim();
        if (required && result.length === 0 || result.length > maxLength) {
          throw new Error(required ? `${fieldName} must be between 1 and ${maxLength} characters.` : `${fieldName} cannot exceed ${maxLength} characters.`);
        }
        return result;
      }
      function parseScaled(value, places, fieldName, maximum) {
        if (typeof value !== "string" || value.length > 32) {
          throw new Error(`${fieldName} must be entered as a decimal number.`);
        }
        const input = value.trim();
        const match = /^(\d+)(?:\.(\d*))?$/.exec(input);
        if (!match || (match[2] || "").length > places) {
          throw new Error(`${fieldName} must be a non-negative number with up to ${places} decimal places.`);
        }
        const scale = 10n ** BigInt(places);
        const fraction = BigInt((match[2] || "").padEnd(places, "0") || "0");
        const scaled = BigInt(match[1]) * scale + fraction;
        if (scaled > MAX_SAFE_INTEGER || maximum !== void 0 && scaled > BigInt(maximum)) {
          throw new Error(`${fieldName} is outside the supported range.`);
        }
        return Number(scaled);
      }
      function validateCostingCategory(input) {
        if (!input || typeof input !== "object" || Array.isArray(input)) {
          throw new Error("Cost category details are required.");
        }
        return {
          id: optionalId(input.id, "Cost category identifier"),
          name: text(input.name, "Cost category name", 80, true)
        };
      }
      function validateCostingInput(input) {
        if (!input || typeof input !== "object" || Array.isArray(input)) {
          throw new Error("Costing details are required.");
        }
        if (!Array.isArray(input.additionalCosts) || input.additionalCosts.length > 100) {
          throw new Error("Additional costs must be a list of no more than 100 items.");
        }
        if (!input.pricing || typeof input.pricing !== "object" || Array.isArray(input.pricing)) {
          throw new Error("Pricing details are required.");
        }
        const additionalCosts = input.additionalCosts.map((item, index) => {
          if (!item || typeof item !== "object" || Array.isArray(item)) {
            throw new Error(`Additional cost ${index + 1} is invalid.`);
          }
          const applicationMethod = item.applicationMethod;
          if (!["batch_fixed", "per_unit", "percentage"].includes(applicationMethod)) {
            throw new Error(`Additional cost ${index + 1} has an unsupported application method.`);
          }
          const cost = {
            categoryId: validateId(item.categoryId, `Additional cost ${index + 1} category`),
            name: text(item.name, `Additional cost ${index + 1} name`, 120, true),
            applicationMethod,
            notes: text(item.notes, `Additional cost ${index + 1} notes`, 500)
          };
          if (applicationMethod === "percentage") {
            if (!["ingredients", "base_production"].includes(item.percentageBasis)) {
              throw new Error(`Additional cost ${index + 1} must have a valid percentage basis.`);
            }
            cost.percentageBps = parseScaled(
              item.percentage,
              2,
              `Additional cost ${index + 1} percentage`,
              1e4
            );
            cost.percentageBasis = item.percentageBasis;
            cost.amountCents = null;
          } else {
            cost.amountCents = parseScaled(item.amount, 2, `Additional cost ${index + 1} amount`);
            cost.percentageBps = null;
            cost.percentageBasis = null;
          }
          return cost;
        });
        const method = input.pricing.method;
        if (!["target_margin", "markup", "manual"].includes(method)) {
          throw new Error("Select a supported pricing method.");
        }
        const roundingMethod = input.pricing.roundingMethod;
        if (!roundingMethods.has(roundingMethod)) {
          throw new Error("Select a supported selling-price rounding method.");
        }
        let inputPercentageBps = null;
        let manualPriceCents = null;
        if (method === "target_margin") {
          inputPercentageBps = parseScaled(
            input.pricing.targetMargin,
            2,
            "Target margin",
            9999
          );
        } else if (method === "markup") {
          inputPercentageBps = parseScaled(
            input.pricing.markup,
            2,
            "Markup",
            1e6
          );
        } else {
          manualPriceCents = parseScaled(input.pricing.manualPrice, 2, "Manual selling price");
        }
        return {
          productId: validateId(input.productId, "Product identifier"),
          variantId: optionalId(input.variantId, "Product version identifier"),
          recipeId: validateId(input.recipeId, "Recipe identifier"),
          additionalCosts,
          pricing: {
            method,
            inputPercentageBps,
            manualPriceCents,
            roundingMethod
          }
        };
      }
      function validateCostingContext(input) {
        if (!input || typeof input !== "object" || Array.isArray(input)) {
          throw new Error("Costing context is required.");
        }
        return {
          productId: validateId(input.productId, "Product identifier"),
          variantId: optionalId(input.variantId, "Product version identifier"),
          recipeId: validateId(input.recipeId, "Recipe identifier")
        };
      }
      module.exports = {
        validateCostingCategory,
        validateCostingContext,
        validateCostingInput,
        validateId
      };
    }
  });

  // electron/costing/service.js
  var require_service4 = __commonJS({
    "electron/costing/service.js"(exports, module) {
      var { createHash } = require_browser_crypto();
      var {
        calculateCosting,
        calculateIngredientRequirements,
        marginComparisons
      } = require_calculations2();
      var { createCostingRepository } = require_repository4();
      var {
        validateCostingCategory,
        validateCostingContext,
        validateCostingInput,
        validateId
      } = require_validation4();
      function createCostingService2(database, { ingredients, products, recipes }) {
        const repository = createCostingRepository(database);
        function getSource(context, includeArchived = false) {
          const product = products.details(context.productId);
          if (!includeArchived && product.status !== "active") {
            throw new Error("Archived products cannot be costed.");
          }
          const variant = context.variantId === null ? null : product.versions.find((item) => item.id === context.variantId);
          if (context.variantId !== null && !variant) {
            throw new Error("The selected version does not belong to this product.");
          }
          if (!includeArchived && variant && variant.status !== "active") {
            throw new Error("Archived product versions cannot be costed.");
          }
          const recipe = recipes.getRecipeById(context.recipeId);
          if (!includeArchived && recipe.status !== "active" || recipe.productId !== product.id) {
            throw new Error("The selected recipe is not active for this product.");
          }
          if (recipe.variantId !== null && recipe.variantId !== context.variantId) {
            throw new Error("The selected recipe is assigned to a different product version.");
          }
          const ingredientById = /* @__PURE__ */ new Map();
          for (const recipeIngredient of recipe.ingredients) {
            const current = ingredients.getById(recipeIngredient.ingredientId);
            ingredientById.set(current.id, current);
          }
          return { product, variant, recipe, ingredientById };
        }
        function fingerprint(source) {
          const data = {
            product: { id: source.product.id, name: source.product.name, status: source.product.status },
            variant: source.variant ? { id: source.variant.id, name: source.variant.name, status: source.variant.status } : null,
            recipe: {
              id: source.recipe.id,
              name: source.recipe.name,
              description: source.recipe.description,
              yieldQuantityMicros: source.recipe.yieldQuantityMicros,
              yieldUnit: source.recipe.yieldUnit,
              ingredients: source.recipe.ingredients.map((line) => {
                const ingredient = source.ingredientById.get(line.ingredientId);
                return {
                  id: line.ingredientId,
                  quantityMicros: line.quantityMicros,
                  unit: line.unit,
                  name: ingredient.name,
                  status: ingredient.status,
                  purchaseUnit: ingredient.purchaseUnit,
                  purchaseQuantityMicros: ingredient.purchaseQuantityMicros,
                  normalizedQuantityMicros: ingredient.normalizedQuantityMicros,
                  purchasePriceCents: ingredient.purchasePriceCents,
                  unitCostScaled: ingredient.unitCostScaled
                };
              })
            }
          };
          return createHash("sha256").update(JSON.stringify(data)).digest("hex");
        }
        function resolveAdditionalCostCategories(inputCosts) {
          return inputCosts.map((cost) => {
            const category = repository.getCategoryById(cost.categoryId);
            if (!category) {
              throw new Error("One or more selected cost categories no longer exist.");
            }
            return { ...cost, categoryName: category.name };
          });
        }
        function calculate(input) {
          const validated = validateCostingInput(input);
          const source = getSource(validated);
          const costs = resolveAdditionalCostCategories(validated.additionalCosts);
          const result = calculateCosting(source, costs, validated.pricing);
          const warnings = result.ingredients.flatMap((line) => {
            const lineWarnings = [];
            if (line.ingredientStatus === "archived") {
              lineWarnings.push(`${line.ingredientName} is archived but remains in this recipe.`);
            }
            if (line.purchasePriceCents === 0) {
              lineWarnings.push(`${line.ingredientName} has a zero purchase price; confirm that it is intentional.`);
            }
            return lineWarnings;
          });
          return {
            ...result,
            sourceFingerprint: fingerprint(source),
            warnings,
            marginComparisons: marginComparisons(result.costPerUnitCents)
          };
        }
        function currentStatus(snapshot, source) {
          return snapshot.sourceFingerprint === fingerprint(source) ? "costed" : "needs_review";
        }
        function latestContext(productId, variantId, recipeId) {
          const latest = repository.latestByContext(productId, variantId, recipeId);
          if (!latest) {
            return null;
          }
          return repository.getSnapshot(latest.id);
        }
        return {
          listCategories(includeArchived = false) {
            if (typeof includeArchived !== "boolean") {
              throw new Error("Cost category status filter is invalid.");
            }
            return repository.categories(includeArchived);
          },
          saveCategory(input) {
            const category = validateCostingCategory(input);
            return repository.transaction(() => {
              if (category.id !== null && !repository.getCategoryById(category.id)) {
                throw new Error("Cost category was not found.");
              }
              if (repository.findCategoryName(category.name, category.id) !== null) {
                throw new Error("A cost category with this name already exists.");
              }
              const id = category.id === null ? repository.insertCategory(category) : (repository.updateCategory(category.id, category), category.id);
              return repository.getCategoryById(id);
            });
          },
          setCategoryArchived(id, archived) {
            const categoryId = validateId(id, "Cost category identifier");
            if (typeof archived !== "boolean") {
              throw new Error("Cost category status change is invalid.");
            }
            return repository.transaction(() => {
              if (!repository.getCategoryById(categoryId)) {
                throw new Error("Cost category was not found.");
              }
              repository.setCategoryArchived(categoryId, archived);
              return repository.getCategoryById(categoryId);
            });
          },
          preview(input) {
            return calculate(input);
          },
          calculateIngredientRequirements(input) {
            const context = validateCostingContext(input);
            const orderCount = input.orderCount;
            const piecesPerOrder = input.piecesPerOrder;
            const source = getSource(context);
            return {
              productName: source.product.name,
              variantName: source.variant ? source.variant.name : null,
              recipeName: source.recipe.name,
              ...calculateIngredientRequirements(source.recipe, orderCount, piecesPerOrder)
            };
          },
          save(input) {
            const validated = validateCostingInput(input);
            const source = getSource(validated);
            const sourceFingerprint = fingerprint(source);
            const costs = resolveAdditionalCostCategories(validated.additionalCosts);
            const result = calculateCosting(source, costs, validated.pricing);
            const saved = repository.transaction(
              () => repository.saveSnapshot(source, sourceFingerprint, result)
            );
            const warnings = result.ingredients.flatMap((line) => {
              const lineWarnings = [];
              if (line.ingredientStatus === "archived") {
                lineWarnings.push(`${line.ingredientName} is archived but remains in this recipe.`);
              }
              if (line.purchasePriceCents === 0) {
                lineWarnings.push(`${line.ingredientName} has a zero purchase price; confirm that it is intentional.`);
              }
              return lineWarnings;
            });
            return {
              ...result,
              ...saved,
              pricing: saved.pricing,
              warnings,
              marginComparisons: marginComparisons(result.costPerUnitCents)
            };
          },
          overview() {
            const catalog = recipes.getCostingCatalog();
            const rows = [];
            for (const product of catalog) {
              const variants = product.versions.length > 0 ? product.versions : [null];
              for (const variant of variants) {
                const applicableRecipes = product.recipes.filter(
                  (recipe) => recipe.variantId === null || recipe.variantId === (variant ? variant.id : null)
                );
                const recipeOptions = applicableRecipes.length > 0 ? applicableRecipes : [null];
                for (const recipe of recipeOptions) {
                  if (!recipe) {
                    rows.push({
                      productId: product.id,
                      productName: product.name,
                      variantId: variant ? variant.id : null,
                      variantName: variant ? variant.name : null,
                      recipeId: null,
                      recipeName: null,
                      status: "not_costed",
                      latestCosting: null
                    });
                    continue;
                  }
                  const context = {
                    productId: product.id,
                    variantId: variant ? variant.id : null,
                    recipeId: recipe.id
                  };
                  const latest = latestContext(context.productId, context.variantId, context.recipeId);
                  let source;
                  let status;
                  let reason = null;
                  try {
                    source = getSource(context);
                    status = latest ? currentStatus(latest, source) : "not_costed";
                  } catch (error) {
                    status = "needs_attention";
                    reason = error.message || "Costing inputs are unavailable.";
                  }
                  rows.push({
                    productId: product.id,
                    productName: product.name,
                    variantId: context.variantId,
                    variantName: variant ? variant.name : null,
                    recipeId: recipe.id,
                    recipeName: recipe.name,
                    status,
                    reason,
                    latestCosting: latest && status !== "needs_attention" ? {
                      id: latest.id,
                      createdAt: latest.createdAt,
                      totalProductionCostCents: latest.totalProductionCostCents,
                      costPerUnitCents: latest.costPerUnitCents,
                      sellingPriceCents: latest.pricing.sellingPriceCents
                    } : null
                  });
                }
              }
            }
            const statesByProduct = /* @__PURE__ */ new Map();
            for (const row of rows) {
              if (!statesByProduct.has(row.productId)) {
                statesByProduct.set(row.productId, []);
              }
              statesByProduct.get(row.productId).push(row.status);
            }
            let costedProductCount = 0;
            let needsReviewProductCount = 0;
            let notCostedProductCount = 0;
            let needsAttentionProductCount = 0;
            for (const states of statesByProduct.values()) {
              if (states.includes("needs_attention")) {
                needsAttentionProductCount += 1;
              } else if (states.includes("needs_review")) {
                needsReviewProductCount += 1;
              } else if (states.every((status) => status === "costed")) {
                costedProductCount += 1;
              } else {
                notCostedProductCount += 1;
              }
            }
            return {
              productCount: catalog.length,
              costedProductCount,
              needsReviewProductCount,
              notCostedProductCount,
              needsAttentionProductCount,
              rows
            };
          },
          orderPriceOptions() {
            return this.overview().rows.flatMap((row) => {
              if (!row.latestCosting) {
                return [];
              }
              return [{
                productId: row.productId,
                productName: row.productName,
                variantId: row.variantId,
                variantName: row.variantName,
                recipeId: row.recipeId,
                recipeName: row.recipeName,
                costingId: row.latestCosting.id,
                sellingPriceCents: row.latestCosting.sellingPriceCents,
                costPerUnitCents: row.latestCosting.costPerUnitCents,
                createdAt: row.latestCosting.createdAt,
                status: row.status
              }];
            });
          },
          history(input) {
            const context = validateCostingContext(input);
            const snapshots = repository.historyByContext(
              context.productId,
              context.variantId,
              context.recipeId
            );
            if (snapshots.length === 0) {
              return [];
            }
            let currentFingerprint = null;
            let sourceWarning = null;
            try {
              currentFingerprint = fingerprint(getSource(context, true));
            } catch (error) {
              sourceWarning = error.message || "Current source data is unavailable for comparison.";
            }
            return snapshots.map((snapshot) => ({
              ...snapshot,
              status: currentFingerprint === snapshot.sourceFingerprint ? "current" : "historical",
              sourceWarning
            }));
          },
          getSnapshot(id) {
            const snapshot = repository.getSnapshot(validateId(id, "Costing identifier"));
            if (!snapshot) {
              throw new Error("Costing record was not found.");
            }
            return snapshot;
          }
        };
      }
      module.exports = { createCostingService: createCostingService2 };
    }
  });

  // electron/orders/repository.js
  var require_repository5 = __commonJS({
    "electron/orders/repository.js"(exports, module) {
      function createOrderRepository(database) {
        function details(id) {
          const row = database.prepare(`
      SELECT
        id,
        order_number AS orderNumber,
        customer_name AS customerName,
        contact_number AS contactNumber,
        delivery_address AS deliveryAddress,
        customer_notes AS customerNotes,
        order_date AS orderDate,
        fulfillment_date AS fulfillmentDate,
        fulfillment_method AS fulfillmentMethod,
        fulfillment_status AS fulfillmentStatus,
        payment_status AS paymentStatus,
        payment_method AS paymentMethod,
        payment_method_other AS paymentMethodOther,
        subtotal_cents AS subtotalCents,
        discount_cents AS discountCents,
        delivery_fee_cents AS deliveryFeeCents,
        total_cents AS totalCents,
        order_notes AS orderNotes,
        created_at AS createdAt,
        updated_at AS updatedAt
      FROM orders
      WHERE id = ?
    `).get(id);
          if (!row) {
            return null;
          }
          return {
            ...row,
            items: database.prepare(`
        SELECT
          id,
          order_id AS orderId,
          product_id AS productId,
          variant_id AS variantId,
          costing_id AS costingId,
          product_name_snapshot AS productName,
          variant_name_snapshot AS variantName,
          recipe_name_snapshot AS recipeName,
          costing_created_at_snapshot AS costingCreatedAt,
          quantity,
          unit_price_cents AS unitPriceCents,
          line_subtotal_cents AS lineSubtotalCents,
          created_at AS createdAt,
          updated_at AS updatedAt
        FROM order_items
        WHERE order_id = ?
        ORDER BY id
      `).all(id).map((item) => ({ ...item }))
          };
        }
        function transaction(callback) {
          database.exec("BEGIN IMMEDIATE");
          try {
            const result = callback();
            database.exec("COMMIT");
            return result;
          } catch (error) {
            database.exec("ROLLBACK");
            throw error;
          }
        }
        return {
          transaction,
          details,
          insert(order, orderNumber) {
            const result = database.prepare(`
        INSERT INTO orders (
          order_number, customer_name, contact_number, delivery_address,
          customer_notes, order_date, fulfillment_date, fulfillment_method,
          fulfillment_status, payment_status, payment_method, payment_method_other,
          subtotal_cents, discount_cents, delivery_fee_cents, total_cents, order_notes
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      `).run(
              orderNumber,
              order.customerName,
              order.contactNumber,
              order.deliveryAddress,
              order.customerNotes,
              order.orderDate,
              order.fulfillmentDate,
              order.fulfillmentMethod,
              order.fulfillmentStatus,
              order.paymentStatus,
              order.paymentMethod,
              order.paymentMethodOther,
              order.subtotalCents,
              order.discountCents,
              order.deliveryFeeCents,
              order.totalCents,
              order.orderNotes
            );
            return Number(result.lastInsertRowid);
          },
          nextOrderNumber(today) {
            const prefix = `SB-${today.replaceAll("-", "")}-`;
            const count = database.prepare(`
        SELECT COUNT(*) AS count
        FROM orders
        WHERE order_number LIKE ?
      `).get(`${prefix}%`).count;
            return `${prefix}${String(count + 1).padStart(4, "0")}`;
          },
          update(id, order) {
            database.prepare(`
        UPDATE orders
        SET
          customer_name = ?,
          contact_number = ?,
          delivery_address = ?,
          customer_notes = ?,
          order_date = ?,
          fulfillment_date = ?,
          fulfillment_method = ?,
          fulfillment_status = ?,
          payment_status = ?,
          payment_method = ?,
          payment_method_other = ?,
          subtotal_cents = ?,
          discount_cents = ?,
          delivery_fee_cents = ?,
          total_cents = ?,
          order_notes = ?,
          updated_at = datetime('now')
        WHERE id = ?
      `).run(
              order.customerName,
              order.contactNumber,
              order.deliveryAddress,
              order.customerNotes,
              order.orderDate,
              order.fulfillmentDate,
              order.fulfillmentMethod,
              order.fulfillmentStatus,
              order.paymentStatus,
              order.paymentMethod,
              order.paymentMethodOther,
              order.subtotalCents,
              order.discountCents,
              order.deliveryFeeCents,
              order.totalCents,
              order.orderNotes,
              id
            );
          },
          insertItem(orderId, item) {
            const result = database.prepare(`
        INSERT INTO order_items (
          order_id, product_id, variant_id, costing_id,
          product_name_snapshot, variant_name_snapshot, recipe_name_snapshot,
          costing_created_at_snapshot, quantity, unit_price_cents, line_subtotal_cents
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      `).run(
              orderId,
              item.productId,
              item.variantId,
              item.costingId,
              item.productName,
              item.variantName,
              item.recipeName,
              item.costingCreatedAt,
              item.quantity,
              item.unitPriceCents,
              item.lineSubtotalCents
            );
            return Number(result.lastInsertRowid);
          },
          updateItem(orderId, item) {
            database.prepare(`
        UPDATE order_items
        SET quantity = ?, line_subtotal_cents = ?, updated_at = datetime('now')
        WHERE id = ? AND order_id = ?
      `).run(item.quantity, item.lineSubtotalCents, item.id, orderId);
          },
          replaceItem(orderId, item) {
            database.prepare(`
        UPDATE order_items
        SET
          product_id = ?,
          variant_id = ?,
          costing_id = ?,
          product_name_snapshot = ?,
          variant_name_snapshot = ?,
          recipe_name_snapshot = ?,
          costing_created_at_snapshot = ?,
          quantity = ?,
          unit_price_cents = ?,
          line_subtotal_cents = ?,
          updated_at = datetime('now')
        WHERE id = ? AND order_id = ?
      `).run(
              item.productId,
              item.variantId,
              item.costingId,
              item.productName,
              item.variantName,
              item.recipeName,
              item.costingCreatedAt,
              item.quantity,
              item.unitPriceCents,
              item.lineSubtotalCents,
              item.id,
              orderId
            );
          },
          removeItemsExcept(orderId, retainedIds) {
            if (retainedIds.length === 0) {
              database.prepare("DELETE FROM order_items WHERE order_id = ?").run(orderId);
              return;
            }
            const placeholders = retainedIds.map(() => "?").join(", ");
            database.prepare(`
        DELETE FROM order_items
        WHERE order_id = ? AND id NOT IN (${placeholders})
      `).run(orderId, ...retainedIds);
          },
          list(filters) {
            const conditions = [];
            const parameters = [];
            if (filters.search) {
              const escaped = filters.search.replace(/[\\%_]/g, "\\$&");
              const pattern = `%${escaped}%`;
              conditions.push(`(
          order_number LIKE ? ESCAPE '\\' COLLATE NOCASE OR
          customer_name LIKE ? ESCAPE '\\' COLLATE NOCASE
        )`);
              parameters.push(pattern, pattern);
            }
            if (filters.dateFrom) {
              conditions.push("order_date >= ?");
              parameters.push(filters.dateFrom);
            }
            if (filters.dateTo) {
              conditions.push("order_date <= ?");
              parameters.push(filters.dateTo);
            }
            if (filters.paymentStatus !== "all") {
              conditions.push("payment_status = ?");
              parameters.push(filters.paymentStatus);
            }
            if (filters.fulfillmentStatus !== "all") {
              conditions.push("fulfillment_status = ?");
              parameters.push(filters.fulfillmentStatus);
            }
            if (filters.fulfillmentMethod !== "all") {
              conditions.push("fulfillment_method = ?");
              parameters.push(filters.fulfillmentMethod);
            }
            const where = conditions.length ? `WHERE ${conditions.join(" AND ")}` : "";
            return database.prepare(`
        SELECT
          o.id,
          o.order_number AS orderNumber,
          o.customer_name AS customerName,
          o.order_date AS orderDate,
          o.fulfillment_date AS fulfillmentDate,
          o.fulfillment_method AS fulfillmentMethod,
          o.fulfillment_status AS fulfillmentStatus,
          o.payment_status AS paymentStatus,
          o.payment_method AS paymentMethod,
          o.payment_method_other AS paymentMethodOther,
          o.total_cents AS totalCents,
          COUNT(item.id) AS itemCount
        FROM orders o
        LEFT JOIN order_items item ON item.order_id = o.id
        ${where}
        GROUP BY o.id
        ORDER BY o.order_date ${filters.sortDirection.toUpperCase()}, o.id ${filters.sortDirection.toUpperCase()}
      `).all(...parameters).map((row) => ({ ...row }));
          },
          summary() {
            const row = database.prepare(`
        SELECT
          COUNT(*) AS totalOrders,
          COALESCE(SUM(fulfillment_status = 'pending'), 0) AS pendingOrders,
          COALESCE(SUM(fulfillment_status = 'preparing'), 0) AS preparingOrders,
          COALESCE(SUM(fulfillment_status = 'ready_for_pickup'), 0) AS readyForPickup,
          COALESCE(SUM(fulfillment_status = 'out_for_delivery'), 0) AS outForDelivery,
          COALESCE(SUM(fulfillment_status = 'delivered'), 0) AS deliveredOrders,
          COALESCE(SUM(payment_status = 'paid'), 0) AS paidOrders,
          COALESCE(SUM(payment_status = 'unpaid'), 0) AS unpaidOrders
        FROM orders
      `).get();
            return { ...row };
          },
          upcoming(today, method) {
            return database.prepare(`
        SELECT
          id,
          order_number AS orderNumber,
          customer_name AS customerName,
          fulfillment_date AS fulfillmentDate,
          fulfillment_status AS fulfillmentStatus,
          total_cents AS totalCents
        FROM orders
        WHERE fulfillment_method = ?
          AND fulfillment_date >= ?
          AND fulfillment_status NOT IN ('completed', 'cancelled', 'delivered')
        ORDER BY fulfillment_date, id
        LIMIT 5
      `).all(method, today).map((row) => ({ ...row }));
          },
          updatePayment(id, payment) {
            database.prepare(`
        UPDATE orders
        SET payment_status = ?, payment_method = ?, payment_method_other = ?,
            updated_at = datetime('now')
        WHERE id = ?
      `).run(
              payment.paymentStatus,
              payment.paymentMethod,
              payment.paymentMethodOther,
              id
            );
          },
          updateFulfillment(id, status) {
            database.prepare(`
        UPDATE orders
        SET fulfillment_status = ?, updated_at = datetime('now')
        WHERE id = ?
      `).run(status, id);
          }
        };
      }
      module.exports = { createOrderRepository };
    }
  });

  // electron/orders/validation.js
  var require_validation5 = __commonJS({
    "electron/orders/validation.js"(exports, module) {
      var pickupStatuses = Object.freeze([
        "pending",
        "confirmed",
        "preparing",
        "ready_for_pickup",
        "completed",
        "cancelled"
      ]);
      var deliveryStatuses = Object.freeze([
        "pending",
        "confirmed",
        "preparing",
        "out_for_delivery",
        "delivered",
        "completed",
        "cancelled"
      ]);
      var allFulfillmentStatuses = Object.freeze([.../* @__PURE__ */ new Set([
        ...pickupStatuses,
        ...deliveryStatuses
      ])]);
      function assertText(value, label, maximum, required = false) {
        if (typeof value !== "string") {
          throw new Error(`${label} must be text.`);
        }
        const text = value.trim();
        if (required && text.length === 0) {
          throw new Error(`${label} is required.`);
        }
        if (text.length > maximum) {
          throw new Error(`${label} cannot exceed ${maximum} characters.`);
        }
        return text;
      }
      function validateId(value, label) {
        if (!Number.isSafeInteger(value) || value < 1) {
          throw new Error(`${label} is invalid.`);
        }
        return value;
      }
      function optionalId(value, label) {
        return value === void 0 || value === null || value === "" ? null : validateId(value, label);
      }
      function validateDate(value, label, optional = false) {
        if (optional && (value === void 0 || value === null || value === "")) {
          return "";
        }
        if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) {
          throw new Error(`${label} must be a valid calendar date.`);
        }
        const parsed = /* @__PURE__ */ new Date(`${value}T00:00:00.000Z`);
        if (Number.isNaN(parsed.getTime()) || parsed.toISOString().slice(0, 10) !== value) {
          throw new Error(`${label} must be a valid calendar date.`);
        }
        return value;
      }
      function moneyToCents(value, label) {
        if (value === void 0 || value === "") {
          return 0;
        }
        if (typeof value !== "string" || value.length > 15 || !/^\d+(?:\.\d{1,2})?$/.test(value)) {
          throw new Error(`${label} must be a non-negative amount with up to two decimal places.`);
        }
        const [wholePart, fractionPart = ""] = value.split(".");
        const whole = Number(wholePart);
        const cents = whole * 100 + Number(fractionPart.padEnd(2, "0"));
        if (!Number.isSafeInteger(cents)) {
          throw new Error(`${label} is too large.`);
        }
        return cents;
      }
      function validateMethod(method) {
        if (!["", "cash", "gcash", "bank_transfer", "other"].includes(method)) {
          throw new Error("Choose a supported payment method.");
        }
        return method;
      }
      function validatePayment(status, method, other) {
        if (!["paid", "unpaid"].includes(status)) {
          throw new Error("Choose Paid or Unpaid for the payment status.");
        }
        const paymentMethod = validateMethod(method);
        const paymentMethodOther = assertText(other, "Other payment method", 80);
        if (status === "paid" && paymentMethod === "") {
          throw new Error("Choose how the customer paid.");
        }
        if (status === "unpaid" && paymentMethod !== "") {
          throw new Error("Unpaid orders cannot have a payment method.");
        }
        if (paymentMethod === "other" && paymentMethodOther.length === 0) {
          throw new Error("Enter the name of the other payment method.");
        }
        if (paymentMethod !== "other" && paymentMethodOther.length > 0) {
          throw new Error("A custom payment method name is only allowed when Other is selected.");
        }
        return { paymentStatus: status, paymentMethod, paymentMethodOther };
      }
      function validateItems(items) {
        if (!Array.isArray(items) || items.length === 0 || items.length > 100) {
          throw new Error("An order must contain between 1 and 100 product lines.");
        }
        const seenIds = /* @__PURE__ */ new Set();
        return items.map((item) => {
          if (!item || typeof item !== "object" || Array.isArray(item)) {
            throw new Error("Order product details are invalid.");
          }
          const id = optionalId(item.id, "Order item identifier");
          if (id !== null && seenIds.has(id)) {
            throw new Error("An order product line cannot be included more than once.");
          }
          if (id !== null) {
            seenIds.add(id);
          }
          const quantity = item.quantity;
          if (!Number.isSafeInteger(quantity) || quantity < 1 || quantity > 1e5) {
            throw new Error("Product quantity must be a whole number between 1 and 100,000.");
          }
          return {
            id,
            productId: validateId(item.productId, "Product identifier"),
            variantId: optionalId(item.variantId, "Product version identifier"),
            costingId: validateId(item.costingId, "Saved selling price identifier"),
            quantity
          };
        });
      }
      function validateOrderInput(input) {
        if (!input || typeof input !== "object" || Array.isArray(input)) {
          throw new Error("Order details are required.");
        }
        const fulfillmentMethod = input.fulfillmentMethod;
        if (!["pickup", "delivery"].includes(fulfillmentMethod)) {
          throw new Error("Choose Pickup or Delivery.");
        }
        const fulfillmentStatus = input.fulfillmentStatus === void 0 ? "pending" : input.fulfillmentStatus;
        const allowedStatuses = fulfillmentMethod === "pickup" ? pickupStatuses : deliveryStatuses;
        if (!allowedStatuses.includes(fulfillmentStatus)) {
          throw new Error("That fulfillment status is not available for this order method.");
        }
        const payment = validatePayment(
          input.paymentStatus === void 0 ? "unpaid" : input.paymentStatus,
          input.paymentMethod === void 0 ? "" : input.paymentMethod,
          input.paymentMethodOther === void 0 ? "" : input.paymentMethodOther
        );
        const deliveryAddress = assertText(
          input.deliveryAddress === void 0 ? "" : input.deliveryAddress,
          "Delivery address",
          800
        );
        if (fulfillmentMethod === "delivery" && deliveryAddress.length === 0) {
          throw new Error("A delivery address is required for delivery orders.");
        }
        if (fulfillmentMethod === "pickup" && deliveryAddress.length > 0) {
          throw new Error("Pickup orders do not need a delivery address.");
        }
        const deliveryFeeCents = moneyToCents(input.deliveryFee, "Delivery fee");
        if (fulfillmentMethod === "pickup" && deliveryFeeCents !== 0) {
          throw new Error("Pickup orders cannot include a delivery fee.");
        }
        return {
          id: optionalId(input.id, "Order identifier"),
          customerName: assertText(input.customerName, "Customer name", 120, true),
          contactNumber: assertText(
            input.contactNumber === void 0 ? "" : input.contactNumber,
            "Contact number",
            80
          ),
          deliveryAddress,
          customerNotes: assertText(
            input.customerNotes === void 0 ? "" : input.customerNotes,
            "Customer notes",
            2e3
          ),
          orderDate: validateDate(input.orderDate, "Order date"),
          fulfillmentDate: validateDate(input.fulfillmentDate, "Pickup or delivery date"),
          fulfillmentMethod,
          fulfillmentStatus,
          ...payment,
          discountCents: moneyToCents(input.discount, "Discount"),
          deliveryFeeCents,
          orderNotes: assertText(
            input.orderNotes === void 0 ? "" : input.orderNotes,
            "Order notes",
            3e3
          ),
          items: validateItems(input.items)
        };
      }
      function validateOrderFilters(input = {}) {
        if (!input || typeof input !== "object" || Array.isArray(input)) {
          throw new Error("Order filters are invalid.");
        }
        const search = input.search === void 0 ? "" : input.search;
        if (typeof search !== "string" || search.length > 120) {
          throw new Error("Order search cannot exceed 120 characters.");
        }
        const dateFrom = validateDate(input.dateFrom, "Start date", true);
        const dateTo = validateDate(input.dateTo, "End date", true);
        if (dateFrom && dateTo && dateFrom > dateTo) {
          throw new Error("The start date must be on or before the end date.");
        }
        const paymentStatus = input.paymentStatus === void 0 ? "all" : input.paymentStatus;
        const fulfillmentStatus = input.fulfillmentStatus === void 0 ? "all" : input.fulfillmentStatus;
        const fulfillmentMethod = input.fulfillmentMethod === void 0 ? "all" : input.fulfillmentMethod;
        const sortDirection = input.sortDirection === void 0 ? "desc" : input.sortDirection;
        if (!["all", "paid", "unpaid"].includes(paymentStatus)) {
          throw new Error("The payment status filter is invalid.");
        }
        if (fulfillmentStatus !== "all" && !allFulfillmentStatuses.includes(fulfillmentStatus)) {
          throw new Error("The fulfillment status filter is invalid.");
        }
        if (!["all", "pickup", "delivery"].includes(fulfillmentMethod)) {
          throw new Error("The fulfillment method filter is invalid.");
        }
        if (!["asc", "desc"].includes(sortDirection)) {
          throw new Error("The order date sort direction is invalid.");
        }
        return {
          search: search.trim(),
          dateFrom,
          dateTo,
          paymentStatus,
          fulfillmentStatus,
          fulfillmentMethod,
          sortDirection
        };
      }
      function validateOrderId(id) {
        return validateId(id, "Order identifier");
      }
      function validatePaymentInput(input) {
        if (!input || typeof input !== "object" || Array.isArray(input)) {
          throw new Error("Payment details are required.");
        }
        return validatePayment(
          input.paymentStatus,
          input.paymentMethod || "",
          input.paymentMethodOther || ""
        );
      }
      function validateFulfillmentUpdate(method, status) {
        const allowedStatuses = method === "pickup" ? pickupStatuses : deliveryStatuses;
        if (!allowedStatuses.includes(status)) {
          throw new Error("That fulfillment status is not available for this order method.");
        }
        return status;
      }
      module.exports = {
        allFulfillmentStatuses,
        deliveryStatuses,
        pickupStatuses,
        validateFulfillmentUpdate,
        validateOrderFilters,
        validateOrderId,
        validateOrderInput,
        validatePaymentInput
      };
    }
  });

  // electron/orders/service.js
  var require_service5 = __commonJS({
    "electron/orders/service.js"(exports, module) {
      var { createOrderRepository } = require_repository5();
      var {
        deliveryStatuses,
        pickupStatuses,
        validateFulfillmentUpdate,
        validateOrderFilters,
        validateOrderId,
        validateOrderInput,
        validatePaymentInput
      } = require_validation5();
      function localDateString(date = /* @__PURE__ */ new Date()) {
        const year = String(date.getFullYear()).padStart(4, "0");
        const month = String(date.getMonth() + 1).padStart(2, "0");
        const day = String(date.getDate()).padStart(2, "0");
        return `${year}-${month}-${day}`;
      }
      function createOrderService2(database, { recipes, costing }) {
        const repository = createOrderRepository(database);
        function productCatalog() {
          const priceOptions = costing.orderPriceOptions();
          const pricesByContext = /* @__PURE__ */ new Map();
          for (const price of priceOptions) {
            const key = `${price.productId}:${price.variantId === null ? "" : price.variantId}`;
            if (!pricesByContext.has(key)) {
              pricesByContext.set(key, []);
            }
            pricesByContext.get(key).push(price);
          }
          return recipes.getCostingCatalog().map((product) => {
            const variantRows = product.versions.length > 0 ? product.versions.map((version) => ({
              variantId: version.id,
              variantName: version.name,
              status: version.status
            })) : [{ variantId: null, variantName: "", status: "active" }];
            return {
              productId: product.id,
              productName: product.name,
              variants: variantRows.map((variant) => ({
                ...variant,
                prices: pricesByContext.get(
                  `${product.id}:${variant.variantId === null ? "" : variant.variantId}`
                ) || []
              }))
            };
          });
        }
        function getCurrentPrice(orderItem, catalog) {
          const product = catalog.find((item) => item.productId === orderItem.productId);
          const variant = product && product.variants.find(
            (item) => item.variantId === orderItem.variantId
          );
          const price = variant && variant.prices.find(
            (item) => item.costingId === orderItem.costingId
          );
          if (!price) {
            throw new Error(
              "Choose an active product version and a saved costing price before adding this order line."
            );
          }
          return price;
        }
        function addLineTotal(price, quantity) {
          const lineSubtotalCents = price * quantity;
          if (!Number.isSafeInteger(lineSubtotalCents)) {
            throw new Error("The order line total is too large.");
          }
          return lineSubtotalCents;
        }
        function requireOrder(id) {
          const order = repository.details(id);
          if (!order) {
            throw new Error("Order was not found.");
          }
          return order;
        }
        return {
          productCatalog,
          list(filters) {
            return repository.list(validateOrderFilters(filters));
          },
          summary() {
            return repository.summary();
          },
          dashboard() {
            const today = localDateString();
            return {
              ...repository.summary(),
              upcomingPickups: repository.upcoming(today, "pickup"),
              upcomingDeliveries: repository.upcoming(today, "delivery")
            };
          },
          details(id) {
            const orderId = validateOrderId(id);
            return requireOrder(orderId);
          },
          save(input) {
            const order = validateOrderInput(input);
            return repository.transaction(() => {
              const existing = order.id === null ? null : requireOrder(order.id);
              const existingItems = new Map(
                existing ? existing.items.map((item) => [item.id, item]) : []
              );
              for (const item of order.items) {
                if (item.id !== null && !existingItems.has(item.id)) {
                  throw new Error("An order product line does not belong to this order.");
                }
              }
              const catalog = productCatalog();
              let subtotalCents = 0;
              const savedItems = order.items.map((item) => {
                const previous = item.id === null ? null : existingItems.get(item.id);
                const unchangedSelection = previous && previous.productId === item.productId && previous.variantId === item.variantId && previous.costingId === item.costingId;
                const price = unchangedSelection ? {
                  productName: previous.productName,
                  variantName: previous.variantName,
                  recipeName: previous.recipeName,
                  costingCreatedAt: previous.costingCreatedAt,
                  sellingPriceCents: previous.unitPriceCents
                } : getCurrentPrice(item, catalog);
                const lineSubtotalCents = addLineTotal(price.sellingPriceCents, item.quantity);
                subtotalCents += lineSubtotalCents;
                if (!Number.isSafeInteger(subtotalCents)) {
                  throw new Error("The order subtotal is too large.");
                }
                return {
                  ...item,
                  productName: price.productName,
                  variantName: price.variantName || "",
                  recipeName: price.recipeName,
                  costingCreatedAt: price.createdAt || price.costingCreatedAt,
                  unitPriceCents: price.sellingPriceCents,
                  lineSubtotalCents
                };
              });
              if (order.discountCents > subtotalCents) {
                throw new Error("The discount cannot be greater than the item subtotal.");
              }
              const totalCents = subtotalCents - order.discountCents + order.deliveryFeeCents;
              if (!Number.isSafeInteger(totalCents)) {
                throw new Error("The order total is too large.");
              }
              const savedOrder = {
                ...order,
                subtotalCents,
                totalCents
              };
              const orderId = existing ? existing.id : repository.insert(savedOrder, repository.nextOrderNumber(localDateString()));
              if (existing) {
                repository.update(orderId, savedOrder);
              }
              const retainedIds = [];
              for (const item of savedItems) {
                if (item.id === null) {
                  const id = repository.insertItem(orderId, item);
                  retainedIds.push(id);
                } else if (existingItems.get(item.id).productId === item.productId && existingItems.get(item.id).variantId === item.variantId && existingItems.get(item.id).costingId === item.costingId) {
                  repository.updateItem(orderId, item);
                  retainedIds.push(item.id);
                } else {
                  repository.replaceItem(orderId, item);
                  retainedIds.push(item.id);
                }
              }
              if (existing) {
                repository.removeItemsExcept(orderId, retainedIds);
              }
              return repository.details(orderId);
            });
          },
          setPayment(id, input) {
            const orderId = validateOrderId(id);
            const payment = validatePaymentInput(input);
            return repository.transaction(() => {
              requireOrder(orderId);
              repository.updatePayment(orderId, payment);
              return repository.details(orderId);
            });
          },
          setFulfillmentStatus(id, status) {
            const orderId = validateOrderId(id);
            return repository.transaction(() => {
              const order = requireOrder(orderId);
              const nextStatus = validateFulfillmentUpdate(order.fulfillmentMethod, status);
              repository.updateFulfillment(orderId, nextStatus);
              return repository.details(orderId);
            });
          },
          allowedStatuses(method) {
            if (method === "pickup") {
              return [...pickupStatuses];
            }
            if (method === "delivery") {
              return [...deliveryStatuses];
            }
            throw new Error("Choose a valid fulfillment method.");
          },
          paymentMethods() {
            return ["cash", "gcash", "bank_transfer", "other"];
          }
        };
      }
      module.exports = { createOrderService: createOrderService2, localDateString };
    }
  });

  // electron/sync/codec.js
  var require_codec = __commonJS({
    "electron/sync/codec.js"(exports, module) {
      var entityDefinitions = Object.freeze({
        ingredients: { foreignKeys: {}, binaryColumns: [] },
        ingredient_price_history: {
          foreignKeys: { ingredient_id: "ingredients" },
          binaryColumns: []
        },
        product_categories: { foreignKeys: {}, binaryColumns: [] },
        products: {
          foreignKeys: { category_id: "product_categories" },
          binaryColumns: ["image_data"]
        },
        product_versions: { foreignKeys: { product_id: "products" }, binaryColumns: [] },
        recipes: {
          foreignKeys: { product_id: "products", variant_id: "product_versions" },
          binaryColumns: []
        },
        recipe_ingredients: {
          foreignKeys: { recipe_id: "recipes", ingredient_id: "ingredients" },
          binaryColumns: []
        },
        costing_cost_categories: { foreignKeys: {}, binaryColumns: [] },
        costings: {
          foreignKeys: {
            product_id: "products",
            variant_id: "product_versions",
            recipe_id: "recipes"
          },
          binaryColumns: []
        },
        costing_ingredient_snapshots: {
          foreignKeys: { costing_id: "costings", ingredient_id: "ingredients" },
          binaryColumns: []
        },
        costing_additional_cost_snapshots: {
          foreignKeys: { costing_id: "costings", category_id: "costing_cost_categories" },
          binaryColumns: []
        },
        costing_pricing_snapshots: {
          foreignKeys: { costing_id: "costings" },
          binaryColumns: []
        },
        orders: { foreignKeys: {}, binaryColumns: [] },
        order_items: {
          foreignKeys: {
            order_id: "orders",
            product_id: "products",
            variant_id: "product_versions",
            costing_id: "costings"
          },
          binaryColumns: []
        }
      });
      var entityTypes = Object.freeze(Object.keys(entityDefinitions));
      function assertEntityType(entityType) {
        if (!Object.hasOwn(entityDefinitions, entityType)) {
          throw new Error("The synchronized record type is not supported.");
        }
      }
      function getLocalId(database, entityType, syncId) {
        const row = database.prepare(
          `SELECT id FROM ${entityType} WHERE sync_id = ?`
        ).get(syncId);
        return row ? row.id : null;
      }
      function serializeRecord(database, entityType, syncId) {
        assertEntityType(entityType);
        const definition = entityDefinitions[entityType];
        const row = database.prepare(
          `SELECT * FROM ${entityType} WHERE sync_id = ?`
        ).get(syncId);
        if (!row) {
          throw new Error("The local record to synchronize no longer exists.");
        }
        const payload = { ...row };
        delete payload.id;
        delete payload.sync_id;
        for (const [column, referencedEntity] of Object.entries(definition.foreignKeys)) {
          const localId = payload[column];
          if (localId === null) {
            continue;
          }
          const referenced = database.prepare(
            `SELECT sync_id FROM ${referencedEntity} WHERE id = ?`
          ).get(localId);
          if (!referenced) {
            throw new Error("A synchronized record has a missing local relationship.");
          }
          payload[column] = referenced.sync_id;
        }
        for (const column of definition.binaryColumns) {
          if (payload[column] !== null) {
            payload[column] = Buffer2.from(payload[column]).toString("base64");
          }
        }
        return payload;
      }
      function resolveForeignKey(database, referencedEntity, syncId) {
        if (syncId === null) {
          return null;
        }
        if (typeof syncId !== "string" || syncId.length > 64) {
          throw new Error("A synchronized record has an invalid relationship identifier.");
        }
        const referenced = database.prepare(
          `SELECT id FROM ${referencedEntity} WHERE sync_id = ?`
        ).get(syncId);
        if (!referenced) {
          throw new Error("A synchronized record arrived before its related record.");
        }
        return referenced.id;
      }
      function decodeBinary(value) {
        if (value === null) {
          return null;
        }
        if (typeof value !== "string" || !/^(?:[A-Za-z0-9+/]{4})*(?:[A-Za-z0-9+/]{2}==|[A-Za-z0-9+/]{3}=)?$/.test(value)) {
          throw new Error("A synchronized product image is invalid.");
        }
        return Buffer2.from(value, "base64");
      }
      function applyRemoteRecord(database, record) {
        assertEntityType(record.entity_type);
        if (typeof record.sync_id !== "string" || record.sync_id.length > 64) {
          throw new Error("A synchronized record identifier is invalid.");
        }
        if (record.deleted) {
          database.prepare(
            `DELETE FROM ${record.entity_type} WHERE sync_id = ?`
          ).run(record.sync_id);
          return;
        }
        if (!record.payload || typeof record.payload !== "object" || Array.isArray(record.payload)) {
          throw new Error("A synchronized record payload is invalid.");
        }
        const definition = entityDefinitions[record.entity_type];
        const columns = database.prepare(`PRAGMA table_info(${record.entity_type})`).all().map((column) => column.name).filter((column) => column !== "id");
        const allowedColumns = new Set(columns);
        for (const column of Object.keys(record.payload)) {
          if (!allowedColumns.has(column) || column === "sync_id") {
            throw new Error("A synchronized record contains an unsupported field.");
          }
        }
        const values = { ...record.payload, sync_id: record.sync_id };
        for (const [column, referencedEntity] of Object.entries(definition.foreignKeys)) {
          if (!Object.hasOwn(values, column)) {
            throw new Error("A synchronized record is missing a required relationship field.");
          }
          values[column] = resolveForeignKey(database, referencedEntity, values[column]);
        }
        for (const column of definition.binaryColumns) {
          if (Object.hasOwn(values, column)) {
            values[column] = decodeBinary(values[column]);
          }
        }
        const insertColumns = Object.keys(values);
        if (insertColumns.some((column) => !allowedColumns.has(column))) {
          throw new Error("A synchronized record contains an unsupported field.");
        }
        const updateColumns = insertColumns.filter((column) => column !== "sync_id");
        const assignments = updateColumns.map((column) => `${column} = excluded.${column}`).join(", ");
        const placeholders = insertColumns.map(() => "?").join(", ");
        const updateClause = assignments ? `DO UPDATE SET ${assignments}` : "DO NOTHING";
        database.prepare(`
    INSERT INTO ${record.entity_type} (${insertColumns.join(", ")})
    VALUES (${placeholders})
    ON CONFLICT(sync_id) ${updateClause}
  `).run(...insertColumns.map((column) => values[column]));
      }
      module.exports = {
        applyRemoteRecord,
        entityTypes,
        getLocalId,
        serializeRecord
      };
      var { Buffer: Buffer2 } = require_buffer();
    }
  });

  // electron/sync/repository.js
  var require_repository6 = __commonJS({
    "electron/sync/repository.js"(exports, module) {
      var { applyRemoteRecord, entityTypes } = require_codec();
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
          database.exec("BEGIN IMMEDIATE");
          try {
            const result = callback();
            database.exec("COMMIT");
            return result;
          } catch (error) {
            database.exec("ROLLBACK");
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
            if (typeof enabled !== "boolean") {
              throw new Error("Sync status must be enabled or disabled.");
            }
            if (enabled && (typeof userId !== "string" || userId.length === 0)) {
              throw new Error("Sign in before enabling cross-device sync.");
            }
            const current = getPreferences();
            if (enabled && current.ownerId && current.ownerId !== userId) {
              throw new Error("This device is already linked to a different sync account.");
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
                enabled ? userId : ""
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
      `).run(userId || "");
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
              database.prepare("UPDATE sync_control SET paused = 1 WHERE id = 1").run();
              try {
                const result = callback();
                database.prepare("UPDATE sync_control SET paused = 0 WHERE id = 1").run();
                return result;
              } catch (error) {
                database.prepare("UPDATE sync_control SET paused = 0 WHERE id = 1").run();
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
            return row ? {
              ...row,
              remotePayload: JSON.parse(row.remotePayload),
              remoteDeleted: row.remoteDeleted === 1
            } : null;
          },
          resolveConflict(entityType, syncId, choice, localId) {
            if (!["local", "remote"].includes(choice)) {
              throw new Error("Choose which version of the record to keep.");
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
                throw new Error("The sync conflict no longer exists.");
              }
              const conflict = {
                ...conflictRow,
                localPayload: JSON.parse(conflictRow.localPayload),
                remotePayload: JSON.parse(conflictRow.remotePayload),
                remoteDeleted: conflictRow.remoteDeleted === 1
              };
              if (choice === "remote") {
                database.prepare("UPDATE sync_control SET paused = 1 WHERE id = 1").run();
                applyRemoteRecord(database, {
                  entity_type: entityType,
                  sync_id: syncId,
                  payload: conflict.remotePayload,
                  deleted: conflict.remoteDeleted
                });
                database.prepare("UPDATE sync_control SET paused = 0 WHERE id = 1").run();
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
                  throw new Error("The local sync change was not found.");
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
    }
  });

  // electron/sync/supabase-client.js
  var require_supabase_client = __commonJS({
    "electron/sync/supabase-client.js"(exports, module) {
      function createSupabaseClient({ projectUrl, publishableKey, fetchImpl = fetch }) {
        const baseUrl = projectUrl.replace(/\/+$/, "");
        async function request(path, { method = "POST", body, accessToken } = {}) {
          const response = await fetchImpl(`${baseUrl}${path}`, {
            method,
            headers: {
              apikey: publishableKey,
              ...accessToken ? { Authorization: `Bearer ${accessToken}` } : {},
              ...body === void 0 ? {} : { "Content-Type": "application/json" }
            },
            ...body === void 0 ? {} : { body: JSON.stringify(body) }
          });
          const responseText = await response.text();
          let data = null;
          if (responseText) {
            try {
              data = JSON.parse(responseText);
            } catch {
              throw new Error("The sync service returned an invalid response.");
            }
          }
          if (!response.ok) {
            const message = data && (data.msg || data.message || data.error_description || data.error);
            throw new Error(typeof message === "string" ? message : "The sync service request failed.");
          }
          return data;
        }
        return {
          signIn(email, password) {
            return request("/auth/v1/token?grant_type=password", {
              body: { email, password }
            });
          },
          refresh(refreshToken) {
            return request("/auth/v1/token?grant_type=refresh_token", {
              body: { refresh_token: refreshToken }
            });
          },
          signOut(accessToken) {
            return request("/auth/v1/logout", { accessToken });
          },
          applyRecords(records, accessToken) {
            return request("/rest/v1/rpc/apply_sync_records", {
              body: { p_records: records },
              accessToken
            });
          },
          pullRecords(afterSequence, limit, accessToken) {
            return request("/rest/v1/rpc/pull_sync_records", {
              body: { p_after_seq: afterSequence, p_limit: limit },
              accessToken
            });
          }
        };
      }
      module.exports = { createSupabaseClient };
    }
  });

  // electron/sync/validation.js
  var require_validation6 = __commonJS({
    "electron/sync/validation.js"(exports, module) {
      function validateConfiguration(input) {
        if (!input || typeof input !== "object" || Array.isArray(input)) {
          throw new Error("Sync service settings are required.");
        }
        if (typeof input.projectUrl !== "string" || input.projectUrl.length > 300) {
          throw new Error("Enter a valid Supabase project URL.");
        }
        let projectUrl;
        try {
          projectUrl = new URL(input.projectUrl.trim());
        } catch {
          throw new Error("Enter a valid Supabase project URL.");
        }
        if (!["https:", "http:"].includes(projectUrl.protocol) || projectUrl.protocol !== "https:" && !["localhost", "127.0.0.1"].includes(projectUrl.hostname) || projectUrl.hostname !== "localhost" && projectUrl.hostname !== "127.0.0.1" && !projectUrl.hostname.endsWith(".supabase.co") || projectUrl.username || projectUrl.password || projectUrl.search || projectUrl.hash) {
          throw new Error("Use a valid Supabase HTTPS project URL.");
        }
        if (typeof input.publishableKey !== "string" || input.publishableKey.trim().length < 20 || input.publishableKey.length > 512) {
          throw new Error("Enter a valid Supabase publishable key.");
        }
        return {
          projectUrl: projectUrl.origin,
          publishableKey: input.publishableKey.trim()
        };
      }
      function validateLogin(input) {
        if (!input || typeof input !== "object" || Array.isArray(input)) {
          throw new Error("Sign-in details are required.");
        }
        if (typeof input.email !== "string" || input.email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.email.trim())) {
          throw new Error("Enter a valid account email.");
        }
        if (typeof input.password !== "string" || input.password.length < 1 || input.password.length > 1024) {
          throw new Error("Enter your account password.");
        }
        return { email: input.email.trim(), password: input.password };
      }
      module.exports = { validateConfiguration, validateLogin };
    }
  });

  // electron/sync/service.js
  var require_service6 = __commonJS({
    "electron/sync/service.js"(exports, module) {
      var {
        applyRemoteRecord,
        entityTypes,
        getLocalId,
        serializeRecord
      } = require_codec();
      var { createSyncRepository } = require_repository6();
      var { createSupabaseClient } = require_supabase_client();
      var { validateConfiguration, validateLogin } = require_validation6();
      function displayRecordName(payload, entityType) {
        const label = payload.name || payload.ingredient_name_snapshot || payload.product_name_snapshot || payload.recipe_name_snapshot;
        return typeof label === "string" && label.trim() ? label.trim().slice(0, 120) : entityType.replaceAll("_", " ");
      }
      function createSyncService2({
        database,
        tokenStore,
        fetchImpl = fetch
      }) {
        if (!tokenStore || typeof tokenStore.read !== "function" || typeof tokenStore.write !== "function" || typeof tokenStore.clear !== "function") {
          throw new Error("A valid private sync session store is required.");
        }
        const repository = createSyncRepository(database);
        let accessToken = "";
        let accessTokenExpiresAt = 0;
        let syncInProgress = false;
        let lastError = "";
        function getClient() {
          const preferences = repository.getPreferences();
          if (!preferences.projectUrl || !preferences.publishableKeyConfigured) {
            throw new Error("Configure the Supabase project before using cross-device sync.");
          }
          return createSupabaseClient({
            projectUrl: preferences.projectUrl,
            publishableKey: preferences.publishableKey,
            fetchImpl
          });
        }
        function acceptSession(session) {
          if (!session || typeof session.access_token !== "string" || typeof session.refresh_token !== "string" || !session.user || typeof session.user.id !== "string") {
            throw new Error("The sync service returned incomplete sign-in information.");
          }
          const preferences = repository.getPreferences();
          if (preferences.ownerId && preferences.ownerId !== session.user.id) {
            throw new Error("The signed-in cloud session does not match this device's linked sync account.");
          }
          accessToken = session.access_token;
          accessTokenExpiresAt = Date.now() + Math.max(0, Number(session.expires_in) || 0) * 1e3;
          tokenStore.write({
            refreshToken: session.refresh_token,
            userId: session.user.id,
            email: typeof session.user.email === "string" ? session.user.email : ""
          });
          repository.setUserId(session.user.id);
          return {
            userId: session.user.id,
            email: typeof session.user.email === "string" ? session.user.email : ""
          };
        }
        async function getAccessToken() {
          if (accessToken && accessTokenExpiresAt > Date.now() + 3e4) {
            return accessToken;
          }
          const savedSession = tokenStore.read();
          if (!savedSession) {
            throw new Error("Sign in to your private sync account first.");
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
            payload: item.operation === "delete" ? {} : serializeRecord(database, item.entityType, item.syncId)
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
              throw new Error("The sync service returned an incomplete batch result.");
            }
            const resultByKey = new Map(response.map((item) => [
              `${item.entity_type}:${item.sync_id}`,
              item
            ]));
            for (const pending of batch) {
              const result = resultByKey.get(`${pending.entityType}:${pending.syncId}`);
              if (!result) {
                throw new Error("The sync service omitted a record result.");
              }
              if (result.status === "conflict") {
                if (!Number.isSafeInteger(result.revision) || result.revision < 1 || !result.payload || typeof result.payload !== "object" || Array.isArray(result.payload) || typeof result.deleted !== "boolean") {
                  throw new Error("The sync service returned an invalid conflict record.");
                }
                const localPayload = pending.operation === "delete" ? {} : serializeRecord(database, pending.entityType, pending.syncId);
                repository.markConflict(
                  pending,
                  result.revision,
                  localPayload,
                  result.payload,
                  result.deleted === true
                );
              } else if (result.status === "applied" && Number.isSafeInteger(result.revision)) {
                repository.markApplied(pending, result.revision);
                pushed += 1;
              } else {
                throw new Error("The sync service returned an unsupported record status.");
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
              throw new Error("The sync service returned an invalid change list.");
            }
            if (records.length === 0) {
              return pulled;
            }
            for (const record of records) {
              if (!entityTypes.includes(record.entity_type) || typeof record.sync_id !== "string" || !Number.isSafeInteger(record.revision) || !Number.isSafeInteger(record.change_seq) || typeof record.deleted !== "boolean" || !record.deleted && (!record.payload || typeof record.payload !== "object" || Array.isArray(record.payload)) || record.change_seq <= cursor) {
                throw new Error("The sync service returned an invalid change record.");
              }
              const pending = repository.getPending(record.entity_type, record.sync_id);
              if (pending && record.revision > pending.baseRevision) {
                const localPayload = pending.operation === "delete" ? {} : serializeRecord(database, record.entity_type, record.sync_id);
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
            if ((current.ownerId || current.userId) && (current.projectUrl !== next.projectUrl || current.publishableKey !== next.publishableKey)) {
              throw new Error("Sign out before changing the sync project, or use the already-linked project.");
            }
            repository.configure(next.projectUrl, next.publishableKey);
            return repository.status();
          },
          async signIn(input) {
            const credentials = validateLogin(input);
            const current = repository.getPreferences();
            if (!current.projectUrl || !current.publishableKeyConfigured) {
              throw new Error("Configure the Supabase project before signing in.");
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
              throw new Error("This device is already linked to a different sync account.");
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
            accessToken = "";
            accessTokenExpiresAt = 0;
            repository.setUserId("");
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
              throw new Error("Configure the Supabase project before enabling sync.");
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
              throw new Error("A sync is already in progress.");
            }
            const status = repository.status();
            if (!status.enabled) {
              throw new Error("Enable cross-device sync before syncing records.");
            }
            if (!status.signedIn) {
              throw new Error("Sign in to your private sync account before syncing records.");
            }
            syncInProgress = true;
            try {
              const client = getClient();
              const token = await getAccessToken();
              const pushed = await pushPending(client, token);
              const pulled = await pullChanges(client, token);
              repository.setInitialSyncComplete();
              lastError = "";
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
              localSummary: conflict.localOperation === "delete" ? "Deleted on this device" : displayRecordName(conflict.localPayload, conflict.entityType),
              remoteSummary: conflict.remoteDeleted ? "Deleted in cloud" : displayRecordName(conflict.remotePayload, conflict.entityType),
              localDeleted: conflict.localOperation === "delete",
              remoteDeleted: conflict.remoteDeleted,
              createdAt: conflict.createdAt
            }));
          },
          resolveConflict(input) {
            if (!input || typeof input !== "object" || Array.isArray(input)) {
              throw new Error("Choose a sync conflict to resolve.");
            }
            if (!entityTypes.includes(input.entityType)) {
              throw new Error("The selected sync record type is invalid.");
            }
            if (typeof input.syncId !== "string" || input.syncId.length > 64) {
              throw new Error("The selected sync record identifier is invalid.");
            }
            const local = getLocalId(database, input.entityType, input.syncId);
            repository.resolveConflict(input.entityType, input.syncId, input.choice, local);
            return repository.status();
          }
        };
      }
      module.exports = { createSyncService: createSyncService2 };
    }
  });

  // src/renderer/browser-entry.js
  var initSqlJs = require_sql_wasm_browser();
  var {
    createBrowserDatabase,
    createIndexedDbStorage
  } = require_browser_database();
  var { createTokenStore } = require_browser_token_store();
  var { createIngredientService } = require_service();
  var { createProductService } = require_service2();
  var { createRecipeService } = require_service3();
  var { createCostingService } = require_service4();
  var { createOrderService } = require_service5();
  var { createSyncService } = require_service6();
  var methods = {
    calculateIngredientCost: ["ingredients", "previewCost"],
    listIngredients: ["ingredients", "list"],
    getIngredient: ["ingredients", "getById"],
    getIngredientSummary: ["ingredients", "summary"],
    getIngredientCategories: ["ingredients", "categories"],
    saveIngredient: ["ingredients", "save"],
    setIngredientArchived: ["ingredients", "setArchived"],
    getIngredientPriceHistory: ["ingredients", "priceHistory"],
    listProducts: ["products", "list"],
    getProductSummary: ["products", "summary"],
    getProductCategories: ["products", "categories"],
    listProductCategories: ["products", "listCategories"],
    saveProductCategory: ["products", "saveCategory"],
    setProductCategoryArchived: ["products", "setCategoryArchived"],
    getProductDetails: ["products", "details"],
    getProductImage: ["products", "image"],
    saveProduct: ["products", "save"],
    setProductArchived: ["products", "setArchived"],
    saveProductVersion: ["products", "saveVersion"],
    duplicateProductVersion: ["products", "duplicateVersion"],
    setProductVersionArchived: ["products", "setVersionArchived"],
    listRecipes: ["recipes", "list"],
    getRecipe: ["recipes", "getRecipeById"],
    getRecipesByProduct: ["recipes", "getRecipesByProduct"],
    getRecipeIngredients: ["recipes", "getRecipeIngredients"],
    saveRecipe: ["recipes", "save"],
    setRecipeArchived: ["recipes", "setArchived"],
    searchRecipeIngredients: ["recipes", "searchIngredients"],
    getRecipeProducts: ["recipes", "getProducts"],
    getRecipeProductVersions: ["recipes", "getProductVersions"],
    getCostingCatalog: ["recipes", "getCostingCatalog"],
    listCostingCategories: ["costing", "listCategories"],
    saveCostingCategory: ["costing", "saveCategory"],
    setCostingCategoryArchived: ["costing", "setCategoryArchived"],
    previewCosting: ["costing", "preview"],
    calculateIngredientRequirements: ["costing", "calculateIngredientRequirements"],
    saveCosting: ["costing", "save"],
    getCostingOverview: ["costing", "overview"],
    getCostingHistory: ["costing", "history"],
    getCostingSnapshot: ["costing", "getSnapshot"],
    getOrderProductCatalog: ["orders", "productCatalog"],
    listOrders: ["orders", "list"],
    getOrderSummary: ["orders", "summary"],
    getOrderDashboard: ["orders", "dashboard"],
    getOrderDetails: ["orders", "details"],
    saveOrder: ["orders", "save"],
    setOrderPayment: ["orders", "setPayment"],
    setOrderFulfillmentStatus: ["orders", "setFulfillmentStatus"],
    getSyncStatus: ["sync", "status"],
    configureSync: ["sync", "configure"],
    signInToSync: ["sync", "signIn"],
    signOutOfSync: ["sync", "signOut"],
    enableSync: ["sync", "enable"],
    disableSync: ["sync", "disable"],
    syncNow: ["sync", "syncNow"],
    listSyncConflicts: ["sync", "listConflicts"],
    resolveSyncConflict: ["sync", "resolveConflict"]
  };
  var runtimePromise;
  function initializeRuntime() {
    if (!runtimePromise) {
      runtimePromise = initSqlJs({
        locateFile: (file) => `./pwa/${file}`
      }).then(async (SQL) => {
        const database = await createBrowserDatabase({
          SQL,
          storage: createIndexedDbStorage(),
          onError(error) {
            console.error("Unable to persist the local browser database:", error);
            window.dispatchEvent(new CustomEvent("business-manager-storage-error", {
              detail: error.message
            }));
          }
        });
        const ingredients = createIngredientService(database);
        const products = createProductService(database);
        const recipes = createRecipeService(database);
        const costing = createCostingService(database, { ingredients, products, recipes });
        const orders = createOrderService(database, { recipes, costing });
        const sync = createSyncService({
          database,
          tokenStore: createTokenStore(),
          userDataPath: "browser",
          fetchImpl: window.fetch.bind(window)
        });
        return { database, ingredients, products, recipes, costing, orders, sync };
      });
    }
    return runtimePromise;
  }
  var businessManager = {
    getStartupStatus: async () => {
      const { database } = await initializeRuntime();
      return {
        database: database.isOpen ? "ready" : "unavailable",
        persistenceError: database.persistenceError
      };
    }
  };
  Object.entries(methods).forEach(([apiName, [serviceName, methodName]]) => {
    businessManager[apiName] = async (...args) => {
      const runtime = await initializeRuntime();
      const result = await runtime[serviceName][methodName](...args);
      await runtime.database.flush();
      return result;
    };
  });
  window.businessManager = Object.freeze(businessManager);
  function attemptAutomaticSync() {
    initializeRuntime().then(({ sync }) => {
      const status = sync.status();
      if (navigator.onLine && status.enabled && status.signedIn && status.initialSyncComplete) {
        return sync.syncNow();
      }
      return void 0;
    }).catch((error) => {
      console.error("Automatic cloud sync failed:", error);
    });
  }
  window.addEventListener("online", attemptAutomaticSync);
  window.addEventListener("pagehide", () => {
    if (runtimePromise) {
      runtimePromise.then(({ database }) => database.flush()).catch((error) => {
        console.error("Unable to finish saving the local database:", error);
      });
    }
  });
  window.setInterval(attemptAutomaticSync, 3e4);
  if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("./service-worker.js").catch((error) => {
      console.error("Unable to register offline app support:", error);
    });
  }
})();
/*! Bundled license information:

ieee754/index.js:
  (*! ieee754. BSD-3-Clause License. Feross Aboukhadijeh <https://feross.org/opensource> *)

buffer/index.js:
  (*!
   * The buffer module from node.js, for the browser.
   *
   * @author   Feross Aboukhadijeh <https://feross.org>
   * @license  MIT
   *)

crypto-js/ripemd160.js:
  (** @preserve
  	(c) 2012 by Cédric Mesnil. All rights reserved.
  
  	Redistribution and use in source and binary forms, with or without modification, are permitted provided that the following conditions are met:
  
  	    - Redistributions of source code must retain the above copyright notice, this list of conditions and the following disclaimer.
  	    - Redistributions in binary form must reproduce the above copyright notice, this list of conditions and the following disclaimer in the documentation and/or other materials provided with the distribution.
  
  	THIS SOFTWARE IS PROVIDED BY THE COPYRIGHT HOLDERS AND CONTRIBUTORS "AS IS" AND ANY EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT LIMITED TO, THE IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE ARE DISCLAIMED. IN NO EVENT SHALL THE COPYRIGHT HOLDER OR CONTRIBUTORS BE LIABLE FOR ANY DIRECT, INDIRECT, INCIDENTAL, SPECIAL, EXEMPLARY, OR CONSEQUENTIAL DAMAGES (INCLUDING, BUT NOT LIMITED TO, PROCUREMENT OF SUBSTITUTE GOODS OR SERVICES; LOSS OF USE, DATA, OR PROFITS; OR BUSINESS INTERRUPTION) HOWEVER CAUSED AND ON ANY THEORY OF LIABILITY, WHETHER IN CONTRACT, STRICT LIABILITY, OR TORT (INCLUDING NEGLIGENCE OR OTHERWISE) ARISING IN ANY WAY OUT OF THE USE OF THIS SOFTWARE, EVEN IF ADVISED OF THE POSSIBILITY OF SUCH DAMAGE.
  	*)

crypto-js/mode-ctr-gladman.js:
  (** @preserve
   * Counter block mode compatible with  Dr Brian Gladman fileenc.c
   * derived from CryptoJS.mode.CTR
   * Jan Hruby jhruby.web@gmail.com
   *)
*/
