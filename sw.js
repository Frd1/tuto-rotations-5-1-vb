// Hors ligne : le réseau d'abord (pour recevoir les mises à jour), sinon la copie enregistrée.
const CACHE = 'rotations-5-1';
const FILES = ['./', 'index.html', 'manifest.webmanifest', 'icon-180.png', 'icon-192.png', 'icon-512.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith((async () => {
    const cache = await caches.open(CACHE);
    try {
      const res = await fetch(e.request);
      if (res.ok || res.type === 'opaque') e.waitUntil(cache.put(e.request, res.clone()));
      return res;
    } catch (err) {
      return (await cache.match(e.request, { ignoreSearch: e.request.mode === 'navigate' })) || Response.error();
    }
  })());
});
