// Flight Log service worker: keeps a copy of the app on the phone so it opens with no signal.
// Serves the saved copy first, then quietly refreshes it in the background when online.
// Bump VERSION whenever you upload a changed file.
const VERSION = 'flightlog-v5';
const ASSETS = ['./', './index.html', './manifest.webmanifest', './icon-192.png', './icon-512.png', './icon-maskable-512.png', './apple-touch-icon.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  // Only the app's own page counts as "the app". Opening any other file in the browser
  // (sw.js, the manifest, an icon) is left to the network and never saved as the app.
  const scope = new URL(self.registration.scope).pathname;
  const isApp = url.pathname === scope || url.pathname === scope + 'index.html';
  if (req.mode === 'navigate' && !isApp) return;

  const key = isApp ? new URL('./index.html', self.registration.scope).href : req;
  const network = fetch(req).then(async res => {
    const type = (res && res.headers.get('content-type')) || '';
    if (res && res.ok && !res.redirected && (!isApp || type.includes('text/html'))) {
      const cache = await caches.open(VERSION);
      await cache.put(key, res.clone());
    }
    return res;
  }).catch(() => null);
  e.waitUntil(network);

  e.respondWith(
    caches.open(VERSION)
      .then(c => c.match(key, {ignoreSearch: true}))
      .then(hit => hit || network.then(res => res || new Response('Flight Log is offline and was not saved yet. Open it once with internet first.', {
        status: 503, headers: {'Content-Type': 'text/plain; charset=utf-8'}
      })))
  );
});
