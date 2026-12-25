// Always asks the site first, so updates show up right away. Keeps a copy of
// everything you have seen, so the game still opens without a connection.
const CACHE = 'maison-de-muse-2';
const CORE = ['./', './index.html', './style.css', './js/ui.js', './js/game.js', './js/scent.js', './js/art.js',
  './a/f400.woff2', './a/f500.woff2', './a/f600.woff2', './manifest.webmanifest', './icon-192.png'];

self.addEventListener('install', e => e.waitUntil(
  caches.open(CACHE).then(c => c.addAll(CORE)).then(() => self.skipWaiting())));

// clears what the earlier versions of the game left behind
self.addEventListener('activate', e => e.waitUntil(
  caches.keys()
    .then(k => Promise.all(k.filter(n => n.startsWith('maison-') && n !== CACHE).map(n => caches.delete(n))))
    .then(() => self.clients.claim())));

self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== self.location.origin) return;
  // pages and code are always checked for a newer version, so old and new files never mix
  const fresh = e.request.mode === 'navigate' || /\.(js|css|html)$/.test(new URL(e.request.url).pathname);
  e.respondWith(fetch(e.request, fresh ? { cache: 'no-cache' } : {}).then(r => {
    if (r.status === 200) { const copy = r.clone(); e.waitUntil(caches.open(CACHE).then(c => c.put(e.request, copy))); }
    return r;
  }).catch(() => caches.match(e.request).then(r =>
    r || (e.request.mode === 'navigate' ? caches.match('./index.html') : Response.error()))));
});
