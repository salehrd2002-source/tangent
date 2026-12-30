/* Works offline after the first visit. Caches are shared by the whole site, so only touch our own. */
const CACHE = 'assa-v2';
const SHELL = ['./', 'index.html', 'style.css', 'content1.js', 'content2.js', 'content3.js', 'content4.js', 'core.js', 'art.js', 'app.js', 'manifest.webmanifest',
  'fonts/familjen-grotesk-latin-wght-normal.woff2', 'icons/icon-180.png', 'icons/icon-512.png'];
self.addEventListener('install', (e) => e.waitUntil(caches.open(CACHE).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting())));
self.addEventListener('activate', (e) => e.waitUntil(caches.keys()
  .then((keys) => Promise.all(keys.filter((k) => k.startsWith('assa-') && k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== self.location.origin) return;
  // newest files when online, saved copy when offline
  e.respondWith(fetch(e.request).then((res) => {
    if (res.ok) { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(e.request, copy)); }
    return res;
  }).catch(() => caches.open(CACHE).then((c) => c.match(e.request, { ignoreSearch: true }))));
});
