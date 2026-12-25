// Offline cache. build.mjs stamps the version below, so every deploy gets a fresh cache.
const V = 'dunk-__V__';
const CORE = ['./', 'index.html', 'game.html', 'game.js', 'style.css', 'manifest.webmanifest'];
const EXTRA = ['__EXTRA__']; // the build lists fonts, characters, courts and effects; music is cached after it has played once
const fresh = u => new Request(u, { cache: 'no-cache' }); // revalidates with the server, 304 when unchanged

self.addEventListener('install', e => {
  e.waitUntil(caches.open(V).then(c => c.addAll(CORE.map(fresh)).then(() => Promise.allSettled(EXTRA.map(f => c.add(fresh(f)))))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('dunk-') && k !== V).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== 'GET' || u.origin !== location.origin || r.headers.has('range')) return;
  e.respondWith((async () => {
    const c = await caches.open(V), hit = await c.match(r, { ignoreSearch: true });
    if (hit) return hit;
    try {
      const res = await fetch(r.mode === 'navigate' ? r : fresh(r.url));
      if (res.ok && res.type === 'basic') c.put(r, res.clone()).catch(() => {}); // characters, textures: kept after first use
      return res;
    } catch (err) {
      if (r.mode === 'navigate') { const home = await c.match('index.html'); if (home) return home; }
      throw err;
    }
  })());
});
