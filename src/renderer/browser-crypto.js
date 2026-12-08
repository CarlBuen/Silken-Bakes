const CryptoJS = require('crypto-js');

function createHash(algorithm) {
  if (algorithm !== 'sha256') {
    throw new Error(`The browser runtime does not support the requested hash: ${algorithm}`);
  }

  let input = '';
  return {
    update(value) {
      input += value;
      return this;
    },
    digest(encoding) {
      if (encoding !== 'hex') {
        throw new Error('The browser runtime only supports hexadecimal hash output.');
      }
      return CryptoJS.SHA256(input).toString(CryptoJS.enc.Hex);
    }
  };
}

module.exports = { createHash };
