// Offline support: keeps the app files, and caches each emulator core the first
// time it is downloaded, so systems you've played work without internet.
const SHELL = 'shelf-v3';
const CORES = 'ejs-cores-v1';
const FILES = ['./', 'index.html', 'play.html', 'js/shared.js', 'js/library.js', 'js/layouts.js', 'js/jszip.min.js',
  'manifest.webmanifest', 'credits.html', 'icons/icon-192.png', 'icons/icon-512.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(SHELL).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== SHELL && k !== CORES).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.hostname === 'cdn.emulatorjs.org') {
    // Cache first: cores are large and don't change within a version
    e.respondWith(caches.open(CORES).then(async c => {
      const hit = await c.match(req);
      if (hit) return hit;
      const res = await fetch(req);
      if (res.ok) c.put(req, res.clone());
      return res;
    }));
  } else if (url.origin === location.origin) {
    // Network first for app files so updates show up, cache when offline
    e.respondWith(fetch(req).then(res => {
      if (res.ok) caches.open(SHELL).then(c => c.put(req, res.clone()));
      return res;
    }).catch(() => caches.match(req, { ignoreSearch: true })));
  }
});
