const SESSION_KEY = 'silken-bakes-sync-session';

function createTokenStore({ storage } = {}) {
  function getStorage() {
    try {
      const availableStorage = storage || globalThis.sessionStorage;
      if (!availableStorage) {
        throw new Error('Session storage is unavailable.');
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

      if (
        !session ||
        typeof session.refreshToken !== 'string' ||
        typeof session.userId !== 'string'
      ) {
        throw new Error('The saved private sync session is invalid. Sign in again.');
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

module.exports = { createTokenStore };
