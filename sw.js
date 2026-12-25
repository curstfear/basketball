// Offline cache. build.mjs stamps the version below, so every deploy gets a fresh cache.
const V = 'dunk-1798194885';
const CORE = ['./', 'index.html', 'game.html', 'game.js', 'style.css', 'manifest.webmanifest'];
const EXTRA = ['fonts/dela.woff2', 'fonts/reggae.woff2', 'fonts/mplus.woff2', 'icons/icon-180.png', 'icons/icon-192.png', 'icons/icon-512.png', ...['sfx', 'menu', 'match', 'boss', 'edit'].map(n => `assets/audio/${n}.mp3`), ...['ren', 'yuki', 'kai', 'kage', 'ryuga'].flatMap(n => [`assets/${n}.bin`, `assets/${n}_skin.jpg`, `assets/world/sky-${n}.webp`]), 'assets/cloth.jpg', 'assets/shoe.jpg', 'assets/eye.jpg', 'assets/cards.png'];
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
