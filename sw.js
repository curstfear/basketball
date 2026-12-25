// Offline cache. build.mjs stamps the version below, so every deploy gets a fresh cache.
const V = 'dunk-my32tgky';
const CORE = ['./', 'index.html', 'game.html', 'game.js', 'style.css', 'manifest.webmanifest'];
const EXTRA = ["fonts/dela.woff2","fonts/mplus.woff2","fonts/reggae.woff2","icons/icon-180.png","icons/icon-192.png","icons/icon-512.png","assets/amara.bin","assets/amara_skin.jpg","assets/bruno.bin","assets/bruno_skin.jpg","assets/cards.png","assets/cloth.jpg","assets/eye.jpg","assets/goro.bin","assets/goro_skin.jpg","assets/jin.bin","assets/jin_skin.jpg","assets/kage.bin","assets/kage_skin.jpg","assets/kai.bin","assets/kai_skin.jpg","assets/mika.bin","assets/mika_skin.jpg","assets/mocap.bin","assets/ren.bin","assets/ren_skin.jpg","assets/ryuga.bin","assets/ryuga_skin.jpg","assets/shoe.jpg","assets/yuki.bin","assets/yuki_skin.jpg","assets/world/sky-kage.webp","assets/world/sky-kai.webp","assets/world/sky-ren.webp","assets/world/sky-ryuga.webp","assets/world/sky-yuki.webp","assets/audio/sfx.mp3","assets/audio/edit.mp3"], HASH = {"fonts/dela.woff2":"667df5be81","fonts/mplus.woff2":"2f7a80fb0b","fonts/reggae.woff2":"1848c70631","icons/icon-180.png":"e0162c3690","icons/icon-192.png":"b0e40895e6","icons/icon-512.png":"fbfb1d32f9","assets/amara.bin":"1e41ea50fc","assets/amara_skin.jpg":"bc3e9d176a","assets/bruno.bin":"ff9b92c1da","assets/bruno_skin.jpg":"3c0d3940f6","assets/cards.png":"899ea80dd3","assets/cloth.jpg":"15143ea2b1","assets/eye.jpg":"a607583683","assets/goro.bin":"fc3e44f997","assets/goro_skin.jpg":"366d756f4b","assets/jin.bin":"0da6085cf9","assets/jin_skin.jpg":"ff224b2a80","assets/kage.bin":"d3a16255a9","assets/kage_skin.jpg":"64ec34f74e","assets/kai.bin":"102093f51b","assets/kai_skin.jpg":"acefc9058f","assets/mika.bin":"ea8577a694","assets/mika_skin.jpg":"91c5df5086","assets/mocap.bin":"507f024d82","assets/ren.bin":"d55c1ba865","assets/ren_skin.jpg":"4e4a8bef01","assets/ryuga.bin":"69d3f43110","assets/ryuga_skin.jpg":"9eed7a10fb","assets/shoe.jpg":"f033e826e9","assets/yuki.bin":"d0ff372a46","assets/yuki_skin.jpg":"794a281560","assets/world/sky-kage.webp":"209d38e1a2","assets/world/sky-kai.webp":"54ec55c776","assets/world/sky-ren.webp":"eed2b6cca8","assets/world/sky-ryuga.webp":"da6bd1e901","assets/world/sky-yuki.webp":"bdd82900ab","assets/audio/sfx.mp3":"032f1f824e","assets/audio/edit.mp3":"8ef9788227"}; // the build lists fonts, characters, courts and effects; music is cached after it has played once
const MUSIC = ["assets/audio/boss.mp3","assets/audio/m_asphalt.mp3","assets/audio/m_drift.mp3","assets/audio/m_eclipse.mp3","assets/audio/m_jersey.mp3","assets/audio/m_last_shot.mp3","assets/audio/m_montage.mp3","assets/audio/m_neon.mp3","assets/audio/m_redzone.mp3","assets/audio/m_rooftop.mp3","assets/audio/m_turbo.mp3","assets/audio/match.mp3","assets/audio/menu.mp3"], VM = 'dunkm-1pkthew'; // tracks have a cache of their own, so an update does not download them again
const fresh = u => new Request(u, { cache: 'no-cache' }); // revalidates with the server, 304 when unchanged

self.addEventListener('install', e => {
  e.waitUntil((async () => {
    const c = await caches.open(V), prev = (await caches.keys()).filter(k => k.startsWith('dunk-') && k !== V).pop(), old = prev && await caches.open(prev);
    const was = old ? await old.match('hashes').then(r => r ? r.json() : {}).catch(() => ({})) : {}; await c.addAll(CORE.map(fresh));
    const move = async f => { const r = old && was[f] === HASH[f] && await old.match(f); if (r) await c.put(f, r); else await c.add(fresh(f)); }; // unchanged files come from the previous version, so an update takes seconds
    const res = await Promise.allSettled(EXTRA.map(move)), got = {}; EXTRA.forEach((f, i) => { if (res[i].status === 'fulfilled') got[f] = HASH[f]; }); await c.put('hashes', new Response(JSON.stringify(got))); await self.skipWaiting();
  })());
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
