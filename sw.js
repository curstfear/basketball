// Offline cache. build.mjs stamps the version below, so every deploy gets a fresh cache.
const V = 'dunk-my31ee1d';
const CORE = ['./', 'index.html', 'game.html', 'game.js', 'style.css', 'manifest.webmanifest'];
const EXTRA = ["fonts/dela.woff2","fonts/mplus.woff2","fonts/reggae.woff2","icons/icon-180.png","icons/icon-192.png","icons/icon-512.png","assets/amara.bin","assets/amara_skin.jpg","assets/bruno.bin","assets/bruno_skin.jpg","assets/cards.png","assets/cloth.jpg","assets/eye.jpg","assets/goro.bin","assets/goro_skin.jpg","assets/jin.bin","assets/jin_skin.jpg","assets/kage.bin","assets/kage_skin.jpg","assets/kai.bin","assets/kai_skin.jpg","assets/mika.bin","assets/mika_skin.jpg","assets/mocap.bin","assets/ren.bin","assets/ren_skin.jpg","assets/ryuga.bin","assets/ryuga_skin.jpg","assets/shoe.jpg","assets/yuki.bin","assets/yuki_skin.jpg","assets/world/sky-kage.webp","assets/world/sky-kai.webp","assets/world/sky-ren.webp","assets/world/sky-ryuga.webp","assets/world/sky-yuki.webp","assets/audio/sfx.mp3","assets/audio/edit.mp3"]; // the build lists fonts, characters, courts and effects; music is cached after it has played once
const MUSIC = ["assets/audio/boss.mp3","assets/audio/m_asphalt.mp3","assets/audio/m_drift.mp3","assets/audio/m_eclipse.mp3","assets/audio/m_jersey.mp3","assets/audio/m_last_shot.mp3","assets/audio/m_montage.mp3","assets/audio/m_neon.mp3","assets/audio/m_redzone.mp3","assets/audio/m_rooftop.mp3","assets/audio/m_turbo.mp3","assets/audio/match.mp3","assets/audio/menu.mp3"], VM = 'dunkm-1pkthew'; // tracks have a cache of their own, so an update does not download them again
const fresh = u => new Request(u, { cache: 'no-cache' }); // revalidates with the server, 304 when unchanged

self.addEventListener('install', e => {
  e.waitUntil(caches.open(V).then(c => c.addAll(CORE.map(fresh)).then(() => Promise.allSettled(EXTRA.map(f => c.add(fresh(f)))))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('dunk-') && k !== V || k.startsWith('dunkm-') && k !== VM).map(k => caches.delete(k)))).then(() => self.clients.claim()));
  e.waitUntil(music());
});
async function music() { const c = await caches.open(VM); for (const f of MUSIC) if (!await c.match(f)) { try { await c.add(f); } catch { /* next start tries again */ } } }
self.addEventListener('message', e => { if (e.data === 'music') e.waitUntil(music()); });
self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== 'GET' || u.origin !== location.origin || r.headers.has('range')) return;
  e.respondWith((async () => {
    const c = await caches.open(V), hit = await c.match(r, { ignoreSearch: true }) || await (await caches.open(VM)).match(r, { ignoreSearch: true });
    if (hit) return hit;
    try {
      const res = await fetch(r.mode === 'navigate' ? r : fresh(r.url));
      if (res.ok && res.type === 'basic') (/audio\/m_|audio\/(menu|boss|match)/.test(u.pathname) && MUSIC.some(f => u.pathname.endsWith(f)) ? await caches.open(VM) : c).put(r, res.clone()).catch(() => {}); // characters, textures: kept after first use
      return res;
    } catch (err) {
      if (r.mode === 'navigate') { const home = await c.match('index.html'); if (home) return home; }
      throw err;
    }
  })());
});
