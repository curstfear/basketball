// Highlight recorder and the auto-cut "edit": best moments re-shot with new cameras on the beat
import { S, V, clamp, lerp, smooth, shot, camSet, fit, fx, kick, focusPost } from './core.js';
import { rand, pick, ink, inkHit, flash, setVoid, inVoid } from './gfx.js';
import { ball, burst, ring, word, sfxText, clearFx, Trail } from './fx.js';
import { hoop, court } from './court.js';
import { contact } from './marks.js';
import { BEAT, RIM } from './const.js';
import { A } from './audio.js';
import * as PO from './poses.js';

const N = 330; let ringBuf = [], head = 0, count = 0, T = 0, marks = [], pend = [];
export const Rec = {
  clips: [],
  reset() { this.clips = []; pend = []; head = count = 0; T = 0; },
  cut() { for (const p of pend) this.save(p); pend = []; count = 0; },
  push(all, b, dt) {
    if (dt <= 0) return; T += dt; const n = all[0].ch.skel.boneMatrices.length; let f = ringBuf[head]; if (!f || f.m.length !== n * all.length) f = ringBuf[head] = { m: new Float32Array(n * all.length), p: new Float32Array(3), t: 0 };
    for (let i = 0; i < all.length; i++) f.m.set(all[i].ch.skel.boneMatrices, i * n); f.p[0] = b.pos.x; f.p[1] = b.pos.y; f.p[2] = b.pos.z; f.t = T; f.h = hoop.a; head = (head + 1) % N; count = Math.min(N, count + 1); for (let i = pend.length - 1; i >= 0; i--) if (T > pend[i].t + .8) { this.save(pend[i]); pend.splice(i, 1); }
  },
  mark(kind, p, rank, off = 0, pts = 0) { pend.push({ kind, who: p, foe: p.foe, hero: p.team === 0, rank, t: T + off, pts }); },
  save(m) { const fr = [], n = m.who.ch.skel.boneMatrices.length, sl = (f, p) => f.m.slice(p.n * n, p.n * n + n); for (let i = count - 1; i >= 0; i--) { const f = ringBuf[(head - 1 - i + N * 2) % N]; if (f.t >= m.t - 1.9 && f.t <= m.t + .8) fr.push({ a: sl(f, m.who), b: sl(f, m.foe), p: f.p.slice(), h: f.h, t: f.t - m.t }); } if (fr.length < 20 || fr[0].t > -.3) return; this.clips.push({ ...m, fr }); const drop = this.clips.length > 9 ? this.clips.reduce((x, y) => (y.rank + (y.hero ? 5 : 0) < x.rank + (x.hero ? 5 : 0) ? y : x)) : null; if (drop) this.clips.splice(this.clips.indexOf(drop), 1); },
  count() { this.cut(); return this.clips.length; },
};
const LABEL = { ult: ['ЗОНА', '極'], poster: ['ПОСТЕР', 'ドォン'], dunk: ['ДАНК', 'ドガァン'], three: ['ИЗ КОСМОСА', 'スパッ'], perfect: ['ИДЕАЛЬНО', 'スッ'], ankle: ['УПАЛ', 'ズザァ'], block: ['НЕТ', 'ドガッ'], steal: ['МОЁ', 'バシッ'], shot: ['ЧИСТО', 'スパッ'] };
const c1 = V(), c2 = V(), c3 = V(), hp = V();
let E = null, tr = null;
export const Edit = {
  get on() { return !!E; }, length: 11,
  start(h, all, win, done) {
    this.stop(); let cl = Rec.clips.filter(c => c.hero).sort((a, b) => b.rank - a.rank).slice(0, 5); if (cl.length < 3) cl = cl.concat(Rec.clips.filter(c => !c.hero).sort((a, b) => b.rank - a.rank).slice(0, 3 - cl.length)); if (!cl.length) { done(); return; }
    const best = cl[0]; cl = cl.filter(c => c !== best).sort((a, b) => a.t - b.t); cl.push(best); clearFx(); ball.visible = true; for (const p of all) { p.cine = null; p.ch.playback = true; p.ch.visible = false; p.ch.auraTo = 0; p.ch.clearGhosts(); p.ch.sil(0); }
    tr ||= new Trail({ color: '#fff', color2: '#fff', width: .16, n: 26, add: true }); E = { h, r: all.find(q => q.team), all, cl, t: 0, done, i: -1, seg: -1, win, ofs: 2, last: -1 }; contact([]); A.lowpass(20000, .01); A.rate(1, .01); A.duck(1, .01); A.music(null, { fade: .15 }); A.prepare?.('edit'); S.mode = 'edit'; this.length = (E.ofs + cl.length * 4 + 5) * BEAT; fx.barsTo = innerWidth < innerHeight ? .035 : .07;
  },
  stop() { if (!E) return; for (const p of E.all) { p.ch.playback = false; p.ch.sil(0); p.ch.visible = true; p.ch.face(0); } setVoid(null); hoop.visible = true; tr?.clear(); fx.barsTo = 0; fx.linesHold = 0; S.cam = null; E = null; },
  skip() { if (E) { const d = E.done; this.stop(); d(); } },
  update(rdt) {
    if (!E) return; const { h, r } = E; E.t += rdt; if (!E.mus && E.t >= BEAT - .02) { E.mus = 1; E.t = BEAT; A.music('edit', { fade: 0, v: 1, restart: true }); } else if (E.mus) { const m = BEAT + A.musicTime(); if (Math.abs(m - E.t) < .6) E.t = Math.max(E.t - rdt * .5, lerp(E.t, m, .25)); } const beat = E.t / BEAT; ball.update(rdt);
    if (beat < E.ofs) { // title: hero eyes, ink, name
      if (E.seg !== 0) { E.seg = 0; const s = h.spec; h.ch.playback = false; h.ch.visible = true; h.ch.setLod?.(0); h.pos.set(0, 0, 4); h.ch.yaw = 0; h.ch.pitch = 0; h.y = 0; h.act(PO.dash, { fade: .001, hold: true }); h.ch.face(1); r.ch.visible = false; ball.visible = false; hoop.visible = false; setVoid(1, '#0a0508', '#2a2026', s.c1); A.sfx('heartbeat', { v: .8 }); ink([.4, '#0a0508', '#ffffff', .42]); shot(t => { h.ch.headPos(c1); camSet(c2.set(c1.x + .1, c1.y, c1.z + (.75 - t * .22) * fit()), c3.set(c1.x, c1.y, c1.z), 40, -.12 + t * .1); }); }
      if (beat > 1 && E.seg === 0 && !E.nm) { E.nm = 1; word(h.spec.name, { font: 'dela', size: .8, y: -.35, rot: -.08, col: '#fff', stroke: h.spec.c1, dur: .5, anim: 'slam' }); A.sfx('don', { v: .8 }); kick(.6, .04); }
      h.update(rdt, rdt, r, ball); h.ch.update(rdt, rdt); return;
    }
    const b = beat - E.ofs, i = Math.floor(b / 4), u = b - i * 4; court.hype(.7);
    if (i >= E.cl.length) return this.outro(b - E.cl.length * 4, rdt);
    const c = E.cl[i], p = c.who, foe = c.foe, s = p.spec, seg = i * 100 + (u < 1 ? 0 : u < 2 ? 1 : u < 2.5 ? 2 : u < 3 ? 3 : u < 3.5 ? 4 : 5);
    if (i !== E.i) { E.i = i; for (const q of E.all) { q.ch.playback = true; q.ch.visible = q === p || q === foe; q.ch.clearGhosts(); } p.ch.setLod?.(0); foe.ch.setLod?.(0); ball.visible = true; tr.clear(); tr.set?.({ color: s.auraB, color2: s.aura, width: .2 }); p.ch.face(1); foe.ch.face(3); E.pat = pick([0, 1, 2]); E.sd = Math.random() < .5 ? -1 : 1; }
    // velocity ramp: rush in, stretch the instant before contact, hit on beat 2, float, release
    const tm = u < 1 ? lerp(-1.75, -.55, u) : u < 1.35 ? lerp(-.55, -.3, (u - 1) / .35) : u < 2 ? lerp(-.3, 0, ((u - 1.35) / .65) ** 1.4) : u < 3 ? lerp(0, .12, u - 2) : lerp(.12, .78, (u - 3)); this.pose(c, tm); E.now = tm;
    if (seg !== E.seg) { E.seg = seg; this.cut(seg % 100, c, p, foe, s, i); }
    if (u < 2 && Math.floor(E.t * 14) !== E.last) { E.last = Math.floor(E.t * 14); if (u < 1) p.ch.ghost(.22, .55); }
    tr.on = true; tr.push(ball.pos); tr.update(rdt); p.ch.update(rdt, rdt); foe.ch.update(rdt, rdt);
  },
  pose(c, t) { const f = c.fr; let j = 1; while (j < f.length - 1 && f[j].t < t) j++; const A0 = f[j - 1], B0 = f[j], k = clamp((t - A0.t) / Math.max(1e-4, B0.t - A0.t)); hoop.a = lerp(A0.h || 0, B0.h || 0, k); hoop.va = 0; hoop.awake = 1; const far = Math.hypot(A0.p[0] - B0.p[0], A0.p[1] - B0.p[1], A0.p[2] - B0.p[2]) > 1.5; for (const [ch, q] of [[c.who.ch, 'a'], [c.foe.ch, 'b']]) { const o = ch.skel.boneMatrices, x = A0[q], y = B0[q]; for (let n = 0; n < o.length; n++) o[n] = x[n] + (y[n] - x[n]) * k; ch.skel.boneTexture.needsUpdate = true; } ball.pos.set(lerp(A0.p[0], B0.p[0], far ? 1 : k), lerp(A0.p[1], B0.p[1], far ? 1 : k), lerp(A0.p[2], B0.p[2], far ? 1 : k)); },
  subject(p, out) { return p.ch.chestPos(out); },
  cut(k, c, p, foe, s, i) {
    const f = fit(), sd = E.sd, rimmy = ['ult', 'poster', 'dunk'].includes(c.kind), bally = ['three', 'perfect', 'shot'].includes(c.kind); const sub = o => { p.ch.chestPos(o); return o; };
    const cams = [
      t => { sub(c1); camSet(c2.set(c1.x + sd * (2.7 - t) * f, .55, c1.z + 2.0 * f), c3.set(c1.x, c1.y + .1, c1.z), 56, sd * .14); },
      t => { sub(c1); p.ch.headPos(hp); camSet(c2.set(hp.x - sd * .85 * f, hp.y - .1, hp.z + (1.1 - t * .3) * f), c3.set(hp.x, hp.y - .12, hp.z), 48, -sd * .15); },
      t => { sub(c1); camSet(c2.set(c1.x - sd * 3.2 * f, 1.5, c1.z + .5), c3.set(c1.x, c1.y + .1, c1.z), 50, sd * .08); },
      t => { sub(c1); camSet(c2.set(c1.x + sd * 1.2, c1.y + 2.2, c1.z + 1.7 * f), c3.set(c1.x, c1.y, c1.z), 58, sd * .22); },
      t => { camSet(c2.set(sd * 1.6, 3.5 + t * .3, -1.0), c3.set(lerp(0, sub(c1).x, .8), lerp(3, c1.y + .3, .8), c1.z * .8), 64, -sd * .1); },
      t => { camSet(c2.set(sd * (2 - t * .5) * f, .5, 2.5 * f), c3.set(0, 2.7, .1), 58, sd * .12); },
      t => { c1.copy(ball.pos); camSet(c2.set(c1.x + sd * .6, Math.max(.6, c1.y - .7 * f), c1.z + 1.9 * f), c3.set(c1.x, c1.y + .1, c1.z), 58, sd * .1); },
    ];
    if (k === 0) { setVoid(null); hoop.visible = true; h_s(p, 0); h_s(foe, 0); shot(cams[pick([0, 2])]); flash('#fff', .55); kick(.5, .04, .22, .8); fx.linesHold = .35; A.sfx('whoosh', { v: .35 }); }
    else if (k === 1) { E.sd = -sd; if (Math.random() < .55) { setVoid(pick([0, 1, 0]), s.voidA, s.voidB, s.voidC, rand(-.8, .8)); hoop.visible = false; foe.ch.visible = c.kind === 'ankle' || c.kind === 'block' || c.kind === 'steal'; if (Math.random() < .4) p.ch.sil(1, s.ink); } shot(cams[pick(bally ? [1, 6] : [1, 0, 3])]); fx.linesHold = .15; kick(.35, .03, .08, .4); }
    else if (k === 2) { setVoid(null); hoop.visible = true; p.ch.sil(0); foe.ch.visible = true; shot(cams[rimmy ? pick([4, 5]) : bally ? 5 : pick([0, 2])]); focusPost(rimmy || bally ? c1.set(0, RIM.y, 0) : ball.pos); inkHit(s.c2); kick(1.2, .06, .25, 1); fx.linesHold = 0; const L = LABEL[c.kind] || LABEL.shot; word(L[0], { font: 'dela', size: .92, y: .34, rot: pick([-.09, .08]), col: '#fff', stroke: s.c1, dur: BEAT * 1.4, anim: 'slam' }); sfxText(L[1], { col: s.c2, side: sd }); burst('spark', ball.pos, { n: 26, col: s.auraB, spd: 9, life: .5 }); ring(rimmy || bally ? c1.set(0, RIM.y, 0) : ball.pos, { col: s.aura, r: 3, life: .5, axis: 'y', width: .2 }); A.sfx(rimmy ? 'slam' : 'impact', { v: .55 }); if (rimmy || bally) hoop.swish(1); }
    else if (k === 3) { setVoid(2, s.voidA, s.voidB, s.voidC, rand(-.4, .4)); hoop.visible = false; p.ch.sil(1, s.ink); foe.ch.sil(1, s.voidB); shot(cams[pick([2, 0, 3])]); kick(.5, .05, .1, .3); }
    else if (k === 4) { setVoid(null); hoop.visible = true; h_s(p, 0); h_s(foe, 0); shot(cams[pick([0, 3, 1])]); flash(s.c2, .45); kick(.4, .03, .1); }
    else { shot(cams[pick([2, 5])]); fx.tear = .1; kick(.35, .03, .15); }
  },
  outro(b, rdt) {
    const { h, r } = E, s = h.spec; if (E.seg !== 9999) { E.seg = 9999; for (const q of E.all) { q.ch.playback = false; q.ch.visible = q === h; } h.ch.setLod?.(0); hoop.visible = false; tr.clear(); ball.visible = true; h.ch.sil(0); h.pos.set(0, 0, 4); h.y = 0; h.ch.pitch = h.ch.roll = 0; h.ch.yaw = .15; h.act(pick([PO.point, PO.flexUp, PO.menuA]), { fade: .001, hold: true }); h.ch.face(0); h.ch.auraTo = 1; setVoid(2, '#ffffff', s.voidB, s.voidA, .25); inkHit(s.c2); kick(1.2, .06, .2, 1); A.sfx('impact', { v: .6 }); shot(t => camSet(c1.set(.5 - t * .12, .75, 4 + (3.1 - t * .22) * fit()), c2.set(0, 1.12, 4), 46, -.06)); }
    if (b > 1 && !E.o1) { E.o1 = 1; word(s.name, { font: 'dela', size: .85, y: .5, rot: -.06, col: '#fff', stroke: s.c1, dur: 1.8, anim: 'slam' }); kick(.5, .03); } if (b > 2 && !E.o2) { E.o2 = 1; word('ДАНК', { font: 'dela', size: .3, y: -.72, rot: -.06, col: s.c2, stroke: s.ink, dur: 1.4, anim: 'slam' }); kick(.4, .03); ink([.05, '#0a0508', '#fff'], [.05, '#fff', '#0a0508']); }
    h.update(rdt, rdt, r, ball); h.ch.carry(rdt); h.ch.palm(-1, ball.pos); h.ch.update(rdt, rdt); if (b > 5) { const d = E.done; this.stop(); d(); }
  },
};
const h_s = (p, k) => p.ch.sil(k);

// ---- video capture of the edit for the camera roll / share sheet
export async function recordEdit(canvas, h, all, win, onState) {
  const MR = window.MediaRecorder; if (!MR || !canvas.captureStream) throw new Error('unsupported'); const type = ['video/mp4;codecs=avc1.42E01E,mp4a.40.2', 'video/mp4', 'video/webm;codecs=vp9,opus', 'video/webm'].find(t => MR.isTypeSupported(t)); if (!type) throw new Error('unsupported');
  const st = canvas.captureStream(60), au = A.stream?.(); au?.getAudioTracks().forEach(t => st.addTrack(t)); const rec = new MR(st, { mimeType: type, videoBitsPerSecond: 12e6 }), parts = []; rec.ondataavailable = e => e.data.size && parts.push(e.data);
  return new Promise((ok, bad) => { rec.onerror = bad; rec.onstop = () => { canvas; ok(new File(parts, 'dunk-edit.' + (type.includes('mp4') ? 'mp4' : 'webm'), { type: type.split(';')[0] })); }; rec.start(500); onState?.('rec'); Edit.start(h, all, win, () => setTimeout(() => rec.state !== 'inactive' && rec.stop(), 150)); });
}
