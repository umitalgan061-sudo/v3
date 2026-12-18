// Migration worker: live CBS/API results must never be served from an old cache.
const LEGACY_CACHE = 'tarimsal-cbs-v1';
self.addEventListener('install', event => {
  event.waitUntil(self.skipWaiting());
});
self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    await caches.delete(LEGACY_CACHE);
    await self.clients.claim();
    await self.registration.unregister();
  })());
});
// Deliberately no fetch handler: browser performs live network requests.
