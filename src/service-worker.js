const CACHE_NAME = 'silken-bakes-app-__BUILD_VERSION__';
const APP_ASSETS = [
  './',
  './index.html',
  './manifest.webmanifest',
  './assets/app-icon.svg',
  './pwa/sql-wasm-browser.wasm',
  './styles/tokens.css',
  './styles/base.css',
  './styles/layout.css',
  './styles/ingredients.css',
  './styles/products.css',
  './styles/costing.css',
  './styles/orders.css',
  './styles/sync.css',
  './renderer/browser-runtime.js',
  './renderer/ingredients.js',
  './renderer/product-categories.js',
  './renderer/products.js',
  './renderer/recipes.js',
  './renderer/costing.js',
  './renderer/orders.js',
  './renderer/sync.js',
  './renderer/main.js'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(APP_ASSETS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(
        keys
          .filter((key) => key.startsWith('silken-bakes-app-') && key !== CACHE_NAME)
          .map((key) => caches.delete(key))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.method !== 'GET' || new URL(request.url).origin !== self.location.origin) {
    return;
  }

  event.respondWith(
    caches.match(request).then((cachedResponse) => {
      if (cachedResponse) {
        return cachedResponse;
      }
      return fetch(request).catch((error) => {
        if (request.mode === 'navigate') {
          return caches.match('./index.html');
        }
        throw error;
      });
    })
  );
});
