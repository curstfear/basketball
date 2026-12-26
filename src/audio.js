// Runtime mixer: sfx sprite + looping phonk tracks. Files come from tools/audio.py
import MAP from './audio-map.json';
const BANK = typeof __SFX__ === 'string' ? '?v=' + __SFX__ : '', DIR = 'assets/audio/', BEAT = 60 / MAP.bpm, now = () => performance.now() / 1000;
// heavy hits push the music down for a moment, like a mastered edit
const HIT = { sAbs: [.35, .9], sBreak: [.45, .3], sWorld: [.6, .2], slam: [.12, .42], bucket: [.4, .16], impact: [.35, .25], swat: [.6, .12], spotOn: [.55, .4], spotHit: [.2, .5], pure: [.6, .3], don: [.4, .22], drop: [.3, .5], thunder: [.4, .4], block: [.45, .15], roar: [.45, .6], perfect: [.6, .25], targetPerfect: [.3, .3], targetHit: [.6, .12], dodge: [.4, .5], reveal: [.35, 1.3], chestItem: [.4, .9], chestCoins: [.5, .7], levelup: [.55, .6], crowdBig: [.75, .8] };
const HEAVY = { impact: 1, don: 1, drop: 1, thunder: 1, roar: 1, block: 1 }; let heavyAt = -9;
const VARY = { stamp: 0, cardIn: .08, chestRock: .05, hype: .02, mvCross: .06, mvLegs: .07, mvBehind: .06, mvSpin: .06, mvStep: .07, mvHesi: .08, load: .08, launch: .07, snatch: .06, swat: .04, slip: .05, land: .08, pure: .0, impact: .05, whooshBig: .06, sFire: .06, sAbs: .02, sUndo: .03, sBreak: .05, sWorld: .02, sIce: .02, sVolt: .07, sShade: .05, sStone: .07, sWind: .06, sChain: .06, sBlade: .02, sGlass: .06, sBeast: .06, sPop: .05, sBeat: .02, sString: .05, sCard: .06, sMagnet: .05, sGate: .06, sBat: .06, spotOn: .03, spotIn: .05, spotHit: .04, sBounce: .05, sSpring: .05, sWave: .05, sFist: .06, sHoly: .02, sRobot: .04, sStar: .03, sCurse: .05, bounce: .06, swish: .06, rim: .04, board: .05, whoosh: .1, dash: .07, squeak: .1, fall: .05, steal: .05, block: .03, zap: .08, teleport: .05, slam: .025, bucket: .05, rimBoom: .04, click: .02, cheer: .03, pass: .07, catch: .07, rebound: .05, coin: .03, targetHit: .03, tick2: .02, crowdBig: .03, crowdOoh: .04, alley: .03 };
let ctx = null, sfxBus, musLP, musDuck, musGain, mute, limiter, dest = null, sfxBuf = null, sfxOff = 0, muted = false, hiddenAt = 0;
try { muted = localStorage.getItem('dunk.mute') === '1'; } catch (e) { }
const raw = {}, bufs = {}, last = {}, bag = {}; let voices = 0;
const TV = { edit: 1.3, boss: 1.05, match: .95 }; // level per category, files are loudness matched
const LIST = MAP.list.map(t => ({ author: 'DUNK', credit: 'Сделано для игры', ...t })), byId = id => LIST.find(t => t.id === id), subs = new Set(), order = {}, used = []; let pin = null;
try { pin = localStorage.getItem('dunk.track'); if (!byId(pin)) pin = null; } catch (e) { }
const has = c => LIST.some(t => t.use.includes(c));
// shuffled bag per category: every track once before any repeats, never the same one twice in a row
function peek(c) { let q = order[c]; if (!q || !q.length) { q = order[c] = LIST.filter(t => t.use.includes(c)).map(t => t.id).sort(() => Math.random() - .5); if (q.length > 1 && q[0] === order[c + '#']) q.push(q.shift()); } return q[0]; }
function take(c) { const id = peek(c); order[c].shift(); return order[c + '#'] = id; }
function keep(n) { const i = used.indexOf(n); if (i >= 0) used.splice(i, 1); used.push(n); const old = used.filter(k => k !== 'edit' && k !== cur.name); while (old.length > 1) { const k = old.shift(); used.splice(used.indexOf(k), 1); delete bufs[k]; } } // decoded minutes are big: hold the edit, the current track and one more
const cur = { cat: null, live: false, name: null, src: null, g: null, v: 1, seg: null, tok: 0, lp: 20000 };

const grab = n => raw[n] || (raw[n] = fetch(DIR + n + '.mp3' + (n === 'sfx' ? BANK : '')).then(r => { if (!r.ok) throw new Error(n + ' ' + r.status); return r.arrayBuffer(); }).catch(e => { delete raw[n]; throw e; }));
function decode(ab) { return new Promise((ok, no) => { const p = ctx.decodeAudioData(ab, ok, no); if (p && p.then) p.then(ok, no); }); }
function marker(b) { // seconds of the click marker inside the decoded buffer (codec padding differs per browser)
  const d = b.getChannelData(0), n = Math.min(d.length, b.sampleRate * .14 | 0); let i = 0, m = 0, k = 0; while (i < n && Math.abs(d[i]) < .3) i++; if (i >= n) return .05; const e = i + 40; for (; i < e; i++) { const a = Math.abs(d[i]); if (a > m) { m = a; k = i; } } return k / b.sampleRate;
}
function track(n) { return bufs[n] || (bufs[n] = grab(n).then(ab => decode(ab)).then(b => { delete raw[n]; keep(n); return { b, off: marker(b), at: 0 }; }).catch(e => { delete bufs[n]; delete raw[n]; throw e; })); }
function loadSfx() { if (sfxBuf || loadSfx.p) return; loadSfx.p = grab('sfx').then(decode).then(b => { sfxOff = marker(b); sfxBuf = b; A.ready = true; delete raw.sfx; }).catch(() => { loadSfx.p = null; delete raw.sfx; }); }

function build() {
  const C = window.AudioContext || window.webkitAudioContext; if (!C) return false;
  try { if (navigator.audioSession) navigator.audioSession.type = 'playback'; } catch (e) { } // keep playing with the ring switch off
  ctx = new C({ latencyHint: 'interactive' }); const G = (v, to) => { const g = ctx.createGain(); g.gain.value = v; if (to) g.connect(to); return g; };
  mute = G(muted ? 0 : 1, ctx.destination); const trim = G(.84, mute); limiter = ctx.createDynamicsCompressor(); limiter.threshold.value = -3.5; limiter.knee.value = 3; limiter.ratio.value = 20; limiter.attack.value = .002; limiter.release.value = .14; limiter.connect(trim); A._tap = trim;
  sfxBus = G(.92, limiter); musGain = G(.72, limiter); musDuck = G(1, musGain); musLP = ctx.createBiquadFilter(); musLP.type = 'lowpass'; musLP.frequency.value = cur.lp; musLP.Q.value = .8; musLP.connect(musDuck);
  const s = ctx.createBufferSource(); s.buffer = ctx.createBuffer(1, 1, 22050); s.connect(ctx.destination); s.start(0); return true;
}
const resume = () => { if (ctx && ctx.state !== 'running' && ctx.state !== 'closed' && !document.hidden) { const p = ctx.resume(); if (p && p.catch) p.catch(() => { }); } };
// ---- track clock: runs on performance time, integrates playbackRate ramps, stays valid even without audio
function posAt(t) { const s = cur.seg; if (!s) return 0; const d = t - s.t; if (d <= 0) return s.p; return d < s.sec ? s.p + s.r0 * d + (s.r1 - s.r0) * d * d / (2 * s.sec) : s.p + s.sec * (s.r0 + s.r1) / 2 + s.r1 * (d - s.sec); }
function rateAt(t) { const s = cur.seg; if (!s) return 1; const d = t - s.t; return d <= 0 ? s.r0 : d >= s.sec ? s.r1 : s.r0 + (s.r1 - s.r0) * d / s.sec; }
function stopSrc(fade) { const { src, g } = cur; if (!src) return; const t = ctx.currentTime; g.gain.cancelScheduledValues(t); g.gain.setValueAtTime(g.gain.value, t); g.gain.linearRampToValueAtTime(0, t + fade); try { src.stop(t + fade + .02); } catch (e) { } cur.src = cur.g = null; }
function startSrc(b, fade) { // enter at the clock position so visuals and sound agree even if decoding was late
  const m = MAP.tracks[cur.name], T = now(), t = ctx.currentTime, lag = Math.max(0, cur.seg.t - T), base = b.off + m.at, src = ctx.createBufferSource(), g = ctx.createGain(); let p = posAt(T + lag); const L = m.dur - m.loop; if (p >= m.dur) p = m.loop + (p - m.loop) % L;
  src.buffer = b.b; src.loop = true; src.loopStart = base + m.loop; src.loopEnd = base + m.dur; src.playbackRate.setValueAtTime(rateAt(T + lag), t); if (cur.seg.r1 !== cur.seg.r0 && T < cur.seg.t + cur.seg.sec) src.playbackRate.linearRampToValueAtTime(cur.seg.r1, t + cur.seg.t + cur.seg.sec - T);
  g.gain.setValueAtTime(fade > .02 ? 0 : cur.v, t); if (fade > .02) g.gain.linearRampToValueAtTime(cur.v, t + lag + fade); src.connect(g); g.connect(musLP); src.start(t + lag, base + p); cur.src = src; cur.g = g;
}
function spin(fade) { // (re)start the current track once a context and its buffer exist
  const n = cur.name, tok = ++cur.tok; if (!n || !ctx) return; track(n).then(b => { if (tok !== cur.tok || cur.name !== n || cur.src) return; if (cur.cat !== 'edit' && !cur.live) cur.seg = { t: now() + .03, p: 0, r0: rateAt(now()), r1: rateAt(now()), sec: 0 }; cur.live = true; startSrc(b, fade); }).catch(() => { if (tok === cur.tok && cur.name === n && n !== cur.cat && MAP.tracks[cur.cat]) play(cur.cat, fade); }); // offline and not cached yet: fall back to the built in track
}

function play(id, fade) {
  if (ctx) stopSrc(Math.min(fade, .5)); cur.name = id; cur.v = cur.vol * (TV[cur.cat] || 1) * (MAP.tracks[id].v || 1); cur.tok++; cur.live = false;
  cur.seg = { t: now() + (ctx && bufs[id] ? .06 : .25), p: 0, r0: 1, r1: 1, sec: 0 }; const t = byId(id); if (t) subs.forEach(f => { try { f(t); } catch (e) { console.warn('audio', e); } }); if (ctx) spin(cur.cat === 'edit' ? 0 : fade);
}

export const A = {
  calm: false, hush: false, // scenes that are skipped stay silent
  // playlist: [{ id, name, author, credit, use }]
  tracks: LIST, get track() { return byId(cur.name) || null; }, get picked() { return pin; },
  next() { if (!cur.cat || !has(cur.cat)) return; if (pin) A.pickTrack(null, true); play(take(cur.cat), .25); },
  // keep one track everywhere except the edit; null = back to shuffle
  pickTrack(id, quiet) { pin = byId(id) ? id : null; try { pin ? localStorage.setItem('dunk.track', pin) : localStorage.removeItem('dunk.track'); } catch (e) { } if (quiet || !cur.cat || !has(cur.cat)) return; const n = pin || (byId(cur.name).use.includes(cur.cat) ? cur.name : take(cur.cat)); if (n !== cur.name) play(n, .2); },
  onTrack(fn) { subs.add(fn); return () => subs.delete(fn); },
  ready: false, BEAT, bpm: MAP.bpm, get muted() { return muted; },
  // call from the first touch; also self installed on the window
  unlock() { try { if (!ctx) { if (!build()) return; loadSfx(); if (cur.name) spin(.4); setTimeout(() => track('edit').catch(() => { }).then(() => grab(pin || peek('match'))).catch(() => { }), 2500); } resume(); if (!sfxBuf) loadSfx(); } catch (e) { console.warn('audio', e); } },
  // fetch bytes ahead of the first touch (no context needed)
  preload() { grab('sfx').catch(() => { }); grab(cur.name || pin || peek('menu')).catch(() => { }); },
  sfx(name, { v = 1, rate = 1, pan = 0, delay = 0, vary = true } = {}) {
    if (A.hush) return;
    try {
      if (!ctx || !sfxBuf || ctx.state !== 'running') return null; const list = MAP.sfx[name]; if (!list || voices > 26) return null; const t = ctx.currentTime + Math.max(0, delay); if (HEAVY[name] && A.calm) { if (t - heavyAt < 1.1) v *= .4; else heavyAt = t; } /* one big hit at a time while the game is on */ if (last[name] !== undefined && Math.abs(t - last[name]) < .028) return null; last[name] = t;
      let q = bag[name]; if (!q || !q.length) { const prev = bag[name + '#']; q = bag[name] = list.map((_, i) => i).sort(() => Math.random() - .5); if (q.length > 1 && q[q.length - 1] === prev) q.unshift(q.pop()); } const i = bag[name + '#'] = q.pop(), [at, dur] = list[i];
      const s = ctx.createBufferSource(), g = ctx.createGain(); s.buffer = sfxBuf; s.playbackRate.value = rate * (vary ? 1 + (Math.random() * 2 - 1) * (VARY[name] || 0) : 1); g.gain.value = v; s.connect(g);
      if (pan && ctx.createStereoPanner) { const p = ctx.createStereoPanner(); p.pan.value = Math.max(-1, Math.min(1, pan)); g.connect(p); p.connect(sfxBus); } else g.connect(sfxBus);
      s.start(t, sfxOff + at, dur + .02); voices++; s.onended = () => { voices--; g.disconnect(); };
      const h = HIT[name]; if (h && v > .5) duckAt(t, h[0], h[1]);
      return { stop(f = .08) { try { const n = ctx.currentTime; g.gain.setValueAtTime(g.gain.value, n); g.gain.linearRampToValueAtTime(0, n + f); s.stop(n + f + .02); } catch (e) { } } };
    } catch (e) { return null; }
  },
  music(name, { fade = .35, v = 1, restart = false } = {}) {
    try {
      if (name && !has(name) && !MAP.tracks[name]) name = null;
      if (name === cur.cat && !restart) { cur.vol = v; if (!name) return; cur.v = v * (TV[name] || 1) * (MAP.tracks[cur.name].v || 1); if (cur.g) cur.g.gain.setTargetAtTime(cur.v, ctx.currentTime, .1); return; }
      const same = name === cur.cat; cur.cat = name; cur.vol = v; if (!name) { if (ctx) stopSrc(fade); cur.name = null; cur.tok++; cur.seg = null; return; }
      play(!has(name) ? name : same ? cur.name : pin || take(name), fade);
    } catch (e) { console.warn('audio', e); }
  },
  // resolves when a track is decoded, so an edit can start with the drop in sync
  prepare(name) { return ctx ? track(name).then(() => true, () => false) : Promise.resolve(false); },
  // audible position in seconds from the start of the track; keeps growing across loops
  musicTime() { if (!cur.seg) return 0; const lat = ctx && ctx.state === 'running' ? Math.min(.25, ctx.outputLatency || ctx.baseLatency || 0) : 0; return Math.max(0, posAt(now()) - lat * rateAt(now())); },
  musicBeat() { const m = MAP.tracks[cur.name]; return A.musicTime() * ((m && m.bpm) || MAP.bpm) / 60; },
  lowpass(hz, sec = .25) { cur.lp = hz = Math.max(60, Math.min(20000, hz || 20000)); if (!ctx) return; const f = musLP.frequency, t = ctx.currentTime, a = Math.max(60, f.value); f.cancelScheduledValues(t); f.setValueAtTime(a, t); f.exponentialRampToValueAtTime(hz, t + Math.max(.01, sec)); },
  rate(r, sec = .2) {
    if (!cur.seg) return; r = Math.max(.2, Math.min(2, r)); sec = Math.max(.01, sec); const T = now(); if (T < cur.seg.t) { cur.seg.r0 = cur.seg.r1 = r; if (cur.src) cur.src.playbackRate.value = r; return; }
    const r0 = rateAt(T); cur.seg = { t: T, p: posAt(T), r0, r1: r, sec }; if (cur.src) { const p = cur.src.playbackRate, t = ctx.currentTime; p.cancelScheduledValues(t); p.setValueAtTime(r0, t); p.linearRampToValueAtTime(r, t + sec); }
  },
  // k: 1 = normal, 0..1 = deeper slow motion (muffled and pitched down)
  slowmo(k = 1, sec = .15) { A.lowpass(k >= .99 ? 20000 : 350 + 2600 * k * k, sec); A.rate(k >= .99 ? 1 : .55 + .45 * k, sec); },
  duck(v = .3, sec = .3) { if (ctx) duckAt(ctx.currentTime, v, sec); },
  setMuted(b) { muted = !!b; try { localStorage.setItem('dunk.mute', muted ? '1' : '0'); } catch (e) { } if (ctx) mute.gain.setTargetAtTime(muted ? 0 : 1, ctx.currentTime, .015); },
  // MediaStream of the master (recorded even while muted), null before unlock
  stream() { try { if (!ctx) return null; if (!dest) { dest = ctx.createMediaStreamDestination(); A._tap.connect(dest); } return dest.stream; } catch (e) { return null; } },
  _dbg: () => ({ ctx, cur, sfxOff, sfxBuf, bufs, mute, limiter }),
};
// move on after two full passes, on the loop point
if (typeof window !== 'undefined') setInterval(() => { const m = MAP.tracks[cur.name]; if (!m || !cur.src || pin || !has(cur.cat) || document.hidden || LIST.filter(t => t.use.includes(cur.cat)).length < 2) return; const left = m.dur * 2 - m.loop - posAt(now()); if (left < 12) grab(peek(cur.cat)).catch(() => { }); if (left < .3) play(take(cur.cat), .05); }, 250);
let duckEnd = 0, duckV = 1;
function duckAt(t, v, hold) { const g = musDuck.gain, n = ctx.currentTime; if (t < duckEnd && v > duckV) return; g.cancelScheduledValues(n); g.setValueAtTime(g.value, n); g.setTargetAtTime(v, t, .012); g.setTargetAtTime(1, t + hold, .16); duckEnd = t + hold; duckV = v; }

if (typeof window !== 'undefined') {
  for (const e of ['touchend', 'pointerup', 'mousedown', 'keydown', 'click']) addEventListener(e, () => { if (!ctx || ctx.state !== 'running') A.unlock(); }, { capture: true, passive: true });
  document.addEventListener('visibilitychange', () => { // iOS suspends or interrupts the context in background; freeze the clock with it
    if (document.hidden) { hiddenAt = now(); if (ctx && ctx.state === 'running') ctx.suspend().catch(() => { }); }
    else { if (hiddenAt && cur.seg) cur.seg.t += now() - hiddenAt; hiddenAt = 0; resume(); setTimeout(resume, 400); }
  });
  addEventListener('pageshow', resume); addEventListener('focus', resume);
  const idle = window.requestIdleCallback || (f => setTimeout(f, 1200)); addEventListener('load', () => setTimeout(() => idle(() => A.preload()), 800));
}
