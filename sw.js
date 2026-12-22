// Offline support: keeps the app files, and caches each emulator core the first
// time it is downloaded, so systems you've played work without internet.
const SHELL = 'shelf-v11';
const CORES = 'ejs-cores-v1';
const FILES = ['./', 'index.html', 'play.html', 'js/shared.js', 'js/library.js', 'js/layouts.js', 'js/touchfix.js', 'js/jszip.min.js',
  'manifest.webmanifest', 'credits.html', 'icons/sandwich-192.png', 'icons/sandwich-512.png', 'icons/logo.png'];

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
    e.respondWith(fetch(req.url, { cache: 'no-cache' }).then(res => {
      if (res.ok) caches.open(SHELL).then(c => c.put(req, res.clone()));
      return isolate(res);
    }).catch(() => caches.match(req, { ignoreSearch: true }).then(r => r && isolate(r))));
  }
});

// GitHub Pages can't send these headers, so the service worker adds them.
// They turn on "cross-origin isolation", which the PSP emulator needs (threads).
function isolate(res) {
  if (!res || res.status === 0 || res.type === 'opaque') return res;
  const h = new Headers(res.headers);
  h.set('Cross-Origin-Opener-Policy', 'same-origin');
  h.set('Cross-Origin-Embedder-Policy', 'credentialless');
  h.set('Cross-Origin-Resource-Policy', 'cross-origin');
  return new Response(res.body, { status: res.status, statusText: res.statusText, headers: h });
}
