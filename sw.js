// Offline support. The app and the emulator (ejs/) are cached on the device.
// Consoles are cached the first time they're played, or all at once from
// Settings -> "Download everything for offline".
const SHELL = 'shelf-v13';
const EMU = 'emu-files-v1';
const FILES = ['./', 'index.html', 'play.html', 'credits.html', 'manifest.webmanifest',
  'js/shared.js', 'js/library.js', 'js/layouts.js', 'js/touchfix.js', 'js/jszip.min.js',
  'icons/sandwich-192.png', 'icons/sandwich-512.png', 'icons/logo.png', 'games/preload.json',
  'ejs/loader.js', 'ejs/emulator.min.js', 'ejs/emulator.min.css', 'ejs/version.json',
  'ejs/compression/extract7z.js', 'ejs/compression/extractzip.js', 'ejs/compression/libunrar.js',
  'ejs/compression/libunrar.wasm', 'ejs/cores/files.json',
  'ejs/cores/reports/fbneo.json', 'ejs/cores/reports/fceumm.json', 'ejs/cores/reports/gambatte.json', 'ejs/cores/reports/genesis_plus_gx.json', 'ejs/cores/reports/mame2003_plus.json', 'ejs/cores/reports/melonds.json', 'ejs/cores/reports/mgba.json', 'ejs/cores/reports/mupen64plus_next.json', 'ejs/cores/reports/pcsx_rearmed.json', 'ejs/cores/reports/picodrive.json', 'ejs/cores/reports/ppsspp.json', 'ejs/cores/reports/snes9x.json', 'ejs/cores/reports/yabause.json'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(SHELL).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== SHELL && k !== EMU).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) return;
  if (url.pathname.includes('/ejs/cores/') && url.pathname.endsWith('.data')) {
    // Big console files: cache first, keep forever (versioned by folder)
    e.respondWith(caches.open(EMU).then(async c => {
      const hit = await c.match(req, { ignoreSearch: true });
      if (hit) return isolate(hit);
      const res = await fetch(url.pathname);
      if (res.ok) await c.put(url.pathname, res.clone());
      return isolate(res);
    }));
    return;
  }
  // Everything else: try the network for updates, fall back to the saved copy
  e.respondWith(fetch(req.url, { cache: 'no-cache' }).then(res => {
    if (res.ok) { const copy = res.clone(); caches.open(SHELL).then(c => c.put(req.url.split('?')[0].split('#')[0], copy)); }
    return isolate(res);
  }).catch(async () => {
    const c = await caches.open(SHELL);
    const hit = await c.match(req, { ignoreSearch: true }) || (req.mode === 'navigate' ? await c.match('index.html') : null);
    return hit ? isolate(hit) : Response.error();
  }));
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
