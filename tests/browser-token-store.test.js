const assert = require('node:assert/strict');
const { test } = require('node:test');
const { createTokenStore } = require('../src/renderer/browser-token-store');

test('browser sync sessions are scoped to session storage and can be cleared', () => {
  const values = new Map();
  const storage = {
    getItem: (key) => values.get(key) || null,
    setItem: (key, value) => values.set(key, value),
    removeItem: (key) => values.delete(key)
  };
  const tokenStore = createTokenStore({ storage });

  assert.equal(tokenStore.read(), null);
  tokenStore.write({ refreshToken: 'refresh-token', userId: 'owner-id', email: 'owner@example.test' });
  assert.deepEqual(tokenStore.read(), {
    refreshToken: 'refresh-token',
    userId: 'owner-id',
    email: 'owner@example.test'
  });
  tokenStore.clear();
  assert.equal(tokenStore.read(), null);
});
