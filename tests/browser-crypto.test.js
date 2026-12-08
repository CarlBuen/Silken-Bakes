const assert = require('node:assert/strict');
const { test } = require('node:test');
const { createHash: nodeCreateHash } = require('node:crypto');
const { createHash: browserCreateHash } = require('../src/renderer/browser-crypto');

test('browser SHA-256 snapshots match the desktop runtime', () => {
  const input = JSON.stringify({ productId: 7, priceCents: 1599 });
  assert.equal(
    browserCreateHash('sha256').update(input).digest('hex'),
    nodeCreateHash('sha256').update(input).digest('hex')
  );
});
