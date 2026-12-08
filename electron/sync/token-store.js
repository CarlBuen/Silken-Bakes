const fs = require('node:fs');
const path = require('node:path');

function createTokenStore({ safeStorage, tokenPath }) {
  function assertEncryptionAvailable() {
    if (!safeStorage.isEncryptionAvailable()) {
      throw new Error('Secure local sign-in storage is unavailable on this device.');
    }
  }

  return {
    read() {
      if (!fs.existsSync(tokenPath)) {
        return null;
      }
      assertEncryptionAvailable();
      const encrypted = Buffer.from(fs.readFileSync(tokenPath, 'utf8'), 'base64');
      try {
        const session = JSON.parse(safeStorage.decryptString(encrypted));
        if (
          !session ||
          typeof session.refreshToken !== 'string' ||
          session.refreshToken.length === 0
        ) {
          throw new Error('Stored sign-in data is invalid.');
        }
        return session;
      } catch (error) {
        throw new Error(`Unable to read secure sign-in data: ${error.message}`);
      }
    },

    write(session) {
      if (!session || typeof session.refreshToken !== 'string' || session.refreshToken.length === 0) {
        throw new Error('Secure sign-in data is invalid.');
      }
      assertEncryptionAvailable();
      fs.mkdirSync(path.dirname(tokenPath), { recursive: true });
      const encrypted = safeStorage.encryptString(JSON.stringify(session)).toString('base64');
      const temporaryPath = `${tokenPath}.tmp`;
      fs.writeFileSync(temporaryPath, encrypted, { encoding: 'utf8', mode: 0o600 });
      fs.renameSync(temporaryPath, tokenPath);
    },

    clear() {
      if (fs.existsSync(tokenPath)) {
        fs.unlinkSync(tokenPath);
      }
    }
  };
}

module.exports = { createTokenStore };
