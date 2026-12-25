// Offline cache. build.mjs stamps the version below, so every deploy gets a fresh cache.
const V = 'dunk-my3il4ya';
const CORE = ['./', 'index.html', 'game.html', 'game.js', 'style.css', 'manifest.webmanifest'];
const EXTRA = ["fonts/dela.woff2","fonts/mplus.woff2","fonts/reggae.woff2","icons/icon-180.png","icons/icon-192.png","icons/icon-512.png","assets/aiko.bin","assets/aiko_skin.jpg","assets/amara.bin","assets/amara_skin.jpg","assets/bit.bin","assets/bit_skin.jpg","assets/bruno.bin","assets/bruno_skin.jpg","assets/cards.png","assets/cloth.jpg","assets/dan.bin","assets/dan_skin.jpg","assets/eye.jpg","assets/gin.bin","assets/gin_skin.jpg","assets/goro.bin","assets/goro_skin.jpg","assets/hiro.bin","assets/hiro_skin.jpg","assets/jin.bin","assets/jin_skin.jpg","assets/kage.bin","assets/kage_skin.jpg","assets/kai.bin","assets/kai_skin.jpg","assets/mika.bin","assets/mika_skin.jpg","assets/mocap.bin","assets/nana.bin","assets/nana_skin.jpg","assets/noa.bin","assets/noa_skin.jpg","assets/rei.bin","assets/rei_skin.jpg","assets/ren.bin","assets/ren_skin.jpg","assets/riko.bin","assets/riko_skin.jpg","assets/ryuga.bin","assets/ryuga_skin.jpg","assets/sena.bin","assets/sena_skin.jpg","assets/shoe.jpg","assets/taro.bin","assets/taro_skin.jpg","assets/tetsu.bin","assets/tetsu_skin.jpg","assets/vlad.bin","assets/vlad_skin.jpg","assets/yuki.bin","assets/yuki_skin.jpg","assets/zero.bin","assets/zero_skin.jpg","assets/world/sky-kage.webp","assets/world/sky-kai.webp","assets/world/sky-ren.webp","assets/world/sky-ryuga.webp","assets/world/sky-yuki.webp","assets/audio/sfx.mp3","assets/audio/edit.mp3"], HASH = {"fonts/dela.woff2":"ea92f0cf60","fonts/mplus.woff2":"b552d6aa56","fonts/reggae.woff2":"fd1593681a","icons/icon-180.png":"f6b4e0f3b4","icons/icon-192.png":"51ef9809ee","icons/icon-512.png":"f6b67d84c3","assets/aiko.bin":"f465597b37","assets/aiko_skin.jpg":"45ef7994d3","assets/amara.bin":"8db56f5b4e","assets/amara_skin.jpg":"9bd16e9184","assets/bit.bin":"a51235b21a","assets/bit_skin.jpg":"511ea8364e","assets/bruno.bin":"939037f669","assets/bruno_skin.jpg":"9720e8b17e","assets/cards.png":"899ea80dd3","assets/cloth.jpg":"15143ea2b1","assets/dan.bin":"f91202311e","assets/dan_skin.jpg":"843ae614c6","assets/eye.jpg":"a607583683","assets/gin.bin":"34df89a889","assets/gin_skin.jpg":"2deaeb5ad8","assets/goro.bin":"3b1f188392","assets/goro_skin.jpg":"bc6ee9cb07","assets/hiro.bin":"b1303e5171","assets/hiro_skin.jpg":"41d4a9ffa7","assets/jin.bin":"fcc557a0d3","assets/jin_skin.jpg":"1deb7d5ce7","assets/kage.bin":"ff93ec5570","assets/kage_skin.jpg":"1585894612","assets/kai.bin":"4c9a0ea272","assets/kai_skin.jpg":"e2140e5186","assets/mika.bin":"2914c90a9e","assets/mika_skin.jpg":"cf6a17e37d","assets/mocap.bin":"bf698f699b","assets/nana.bin":"27f9ea0268","assets/nana_skin.jpg":"763df2e6ce","assets/noa.bin":"511e978daa","assets/noa_skin.jpg":"f836994e06","assets/rei.bin":"b35c765f61","assets/rei_skin.jpg":"4a5655c207","assets/ren.bin":"10b8e5c367","assets/ren_skin.jpg":"88eeb7b223","assets/riko.bin":"d5c352a8f5","assets/riko_skin.jpg":"dcfb5faa83","assets/ryuga.bin":"312f56cce4","assets/ryuga_skin.jpg":"980678ebb0","assets/sena.bin":"a394514b98","assets/sena_skin.jpg":"eae5dbc287","assets/shoe.jpg":"f033e826e9","assets/taro.bin":"34a942c87f","assets/taro_skin.jpg":"4caf8b8a6d","assets/tetsu.bin":"b0940c2e8d","assets/tetsu_skin.jpg":"70087e4e08","assets/vlad.bin":"d007a9b1e5","assets/vlad_skin.jpg":"b6ecc0b943","assets/yuki.bin":"9c04bea4a6","assets/yuki_skin.jpg":"72157653a6","assets/zero.bin":"e52c397380","assets/zero_skin.jpg":"60d45f4147","assets/world/sky-kage.webp":"209d38e1a2","assets/world/sky-kai.webp":"54ec55c776","assets/world/sky-ren.webp":"eed2b6cca8","assets/world/sky-ryuga.webp":"da6bd1e901","assets/world/sky-yuki.webp":"bdd82900ab","assets/audio/sfx.mp3":"4953d3e527","assets/audio/edit.mp3":"8ef9788227"}; // the build lists fonts, characters, courts and effects; music is cached after it has played once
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
