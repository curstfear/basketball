// Runtime mixer: sfx sprite + looping phonk tracks. Files come from tools/audio.py
import MAP from './audio-map.json';
const DIR = 'assets/audio/', BEAT = 60 / MAP.bpm, now = () => performance.now() / 1000;
// heavy hits push the music down for a moment, like a mastered edit
const HIT = { slam: [.3, .22], impact: [.22, .4], don: [.4, .22], drop: [.3, .5], thunder: [.4, .4], block: [.45, .15], roar: [.45, .6], perfect: [.6, .25] };
const VARY = { bounce: .06, swish: .06, rim: .04, board: .05, whoosh: .1, dash: .07, squeak: .1, fall: .05, steal: .05, block: .03, zap: .08, teleport: .05, slam: .025, click: .02, cheer: .03 };
let ctx = null, sfxBus, musLP, musDuck, musGain, mute, limiter, dest = null, sfxBuf = null, sfxOff = 0, muted = false, hiddenAt = 0;
try { muted = localStorage.getItem('dunk.mute') === '1'; } catch (e) { }
const raw = {}, bufs = {}, last = {}, bag = {}; let voices = 0;
const TV = { edit: 1.3, boss: 1.05, match: .95, menu: 1 }; // per track level
const cur = { name: null, src: null, g: null, v: 1, seg: null, tok: 0, lp: 20000 };

const grab = n => raw[n] || (raw[n] = fetch(DIR + n + '.mp3').then(r => { if (!r.ok) throw new Error(n + ' ' + r.status); return r.arrayBuffer(); }).catch(e => { delete raw[n]; throw e; }));
function decode(ab) { return new Promise((ok, no) => { const p = ctx.decodeAudioData(ab, ok, no); if (p && p.then) p.then(ok, no); }); }
function marker(b) { // seconds of the click marker inside the decoded buffer (codec padding differs per browser)
  const d = b.getChannelData(0), n = Math.min(d.length, b.sampleRate * .14 | 0); let i = 0, m = 0, k = 0; while (i < n && Math.abs(d[i]) < .3) i++; if (i >= n) return .05; const e = i + 40; for (; i < e; i++) { const a = Math.abs(d[i]); if (a > m) { m = a; k = i; } } return k / b.sampleRate;
}
function track(n) { return bufs[n] || (bufs[n] = grab(n).then(ab => decode(ab)).then(b => { delete raw[n]; return { b, off: marker(b), at: 0 }; }).catch(e => { delete bufs[n]; delete raw[n]; throw e; })); }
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
  const n = cur.name, tok = ++cur.tok; if (!n || !ctx) return; track(n).then(b => { if (tok === cur.tok && cur.name === n && !cur.src) startSrc(b, fade); }).catch(() => { });
}

export const A = {
  ready: false, BEAT, bpm: MAP.bpm, get muted() { return muted; },
  // call from the first touch; also self installed on the window
  unlock() { try { if (!ctx) { if (!build()) return; loadSfx(); if (cur.name) spin(.4); setTimeout(() => ['match', 'edit', 'boss', 'menu'].reduce((p, n) => p.then(() => track(n)).catch(() => { }), Promise.resolve()), 2500); } resume(); if (!sfxBuf) loadSfx(); } catch (e) { console.warn('audio', e); } },
  // fetch bytes ahead of the first touch (no context needed)
  preload() { grab('sfx').catch(() => { }); grab('menu').catch(() => { }); },
  sfx(name, { v = 1, rate = 1, pan = 0, delay = 0, vary = true } = {}) {
    try {
      if (!ctx || !sfxBuf || ctx.state !== 'running') return null; const list = MAP.sfx[name]; if (!list || voices > 26) return null; const t = ctx.currentTime + Math.max(0, delay); if (last[name] !== undefined && Math.abs(t - last[name]) < .028) return null; last[name] = t;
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
      if (name && !MAP.tracks[name]) name = null; if (name === cur.name && !restart) { cur.v = v * (TV[name] || 1); if (cur.g) cur.g.gain.setTargetAtTime(cur.v, ctx.currentTime, .1); return; }
      if (ctx) stopSrc(name ? Math.min(fade, .5) : fade); cur.name = name; cur.v = v * (TV[name] || 1); cur.tok++; if (!name) { cur.seg = null; return; }
      const warm = ctx && bufs[name]; cur.seg = { t: now() + (warm ? .06 : .25), p: 0, r0: 1, r1: 1, sec: 0 }; if (ctx) spin(name === 'edit' ? 0 : fade);
    } catch (e) { console.warn('audio', e); }
  },
  // resolves when a track is decoded, so an edit can start with the drop in sync
  prepare(name) { return ctx ? track(name).then(() => true, () => false) : Promise.resolve(false); },
  // audible position in seconds from the start of the track; keeps growing across loops
  musicTime() { if (!cur.seg) return 0; const lat = ctx && ctx.state === 'running' ? Math.min(.25, ctx.outputLatency || ctx.baseLatency || 0) : 0; return Math.max(0, posAt(now()) - lat * rateAt(now())); },
  musicBeat() { return A.musicTime() / BEAT; },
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
