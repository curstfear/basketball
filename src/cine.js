// Director for the special moves. Scripts are generators; `yield x` waits x cine-seconds.
import { S, V, kick, clamp, lerp, smooth, damp, shot, camSet, fit, fx, focusPost, d2, hitstop, portrait } from './core.js';
import { rand, pick, ink, inkHit, flash, setVoid } from './gfx.js';
import * as PO from './poses.js';
import { ball, burst, ring, crack, bolt, pillar, word, sfxText, Dragon, moon } from './fx.js';
import { hoop, court } from './court.js';
import { RIM, BEAT } from './const.js';
import { A } from './audio.js';
import { ui } from './ui.js';
import { Rec } from './edit.js';
import { M } from './game.js';
import { MORE, clearProps } from './cine2.js';

const E = PO.E, HOOP = V(0, RIM.y, 0), a1 = V(), a2 = V(), a3 = V();
export const Cine = {
  g: null, w: 0, tw: [], dt: 0, ts: 1, tapped: 0, wantTap: false,
  play(gen) { this.stop(); this.g = gen; this.w = 0; this.ts = 1; this.age = 0; this.step(0); },
  stop() { this.g = null; this.tw.length = 0; this.dt = 0; this.wantTap = false; S.eye = null; if (dragon) dragon.visible = false; moon.visible = false; moon.eclipse = 0; fx.greyTo = 0; clearProps(); },
  hit(ok) { if (this.wantTap) { this.tapped = performance.now(); this.good = ok; } },
  tween(d, fn, ease = E.io) { this.tw.push({ d, t: 0, fn, ease }); fn(ease(0), 0); },
  step() { const r = this.g.next(); if (r.done) { this.stop(); return; } this.w += r.value ?? 0; },
  update(rdt) {
    if (S.stopT > 0) { S.stopT -= rdt; this.dt = 0; return; } const dt = this.dt = rdt * (this.fast ? Math.max(this.ts, 1) : this.ts); if (!this.g) return;
    for (let i = 0; i < this.tw.length; i++) { const w = this.tw[i]; w.t += dt; const u = clamp(w.t / w.d); w.fn(w.ease(u), dt); if (u >= 1) this.tw.splice(i--, 1); }
    this.w -= dt; let n = 0; while (this.g && this.w <= 0 && n++ < 8) this.step(); if (dragon?.visible) dragon.update(dt, dHead, dDir); if (moon.visible && moon.update) moon.update(dt);
  },
};
let dragon = null; const dHead = V(), dDir = V(0, 0, 1);
export const cam = (fn, d) => shot(fn, d);
export const orbit = (c, r, h, a0, w, fov, roll = 0, ly = 0) => cam(t => camSet(a1.set(c.x + Math.sin(a0 + w * t) * r * fit(), h, c.z + Math.cos(a0 + w * t) * r * fit()), a2.set(c.x, c.y + ly, c.z), fov, roll));
export const face = (p, foe) => { p.ch.yaw = Math.atan2(foe.x - p.pos.x, foe.z - p.pos.z); };
const rimYaw = p => { p.ch.yaw = Math.atan2(-p.pos.x, -p.pos.z); };
// a white kit cannot outline white letters
const edge = s => { const x = parseInt(s.c1.slice(1), 16); return (x >> 16) * .3 + (x >> 8 & 255) * .59 + (x & 255) * .11 > 200 ? s.ink : s.c1; };
export const hitText = (t, p, o = {}) => word(t, { font: 'dela', size: .95, y: .38, rot: -.07, col: '#fff', stroke: edge(p.spec), dur: 1, anim: 'slam', ...o });

export function ultimate(p, foe, X) { ball.visible = true; X.B.st = 'cine'; p.cine = foe.cine = null; p.state = foe.state = 'move'; p.v.set(0, 0, 0); foe.v.set(0, 0, 0); p.y = foe.y = 0; for (const q of [p, foe]) { q.vault = null; q.ch.pitch = q.ch.roll = q.ch.spin = 0; } /* a flip or a dunk may have been under way */ Cine.play(script(p, foe, X)); }

// eyes, name, whip-cut: opens every special
function* intro(p, foe, X) {
  const s = p.spec, c = p.ch; rimYaw(p); hoop.visible = false; foe.ch.visible = false; c.meshes.shadow.visible = false; c.clearGhosts(); p.act(PO.dash, { fade: .01, hold: true }); c.face(1); c.auraTo = 1.2; S.eye = p; ball.visible = false; A.duck(.12, .05); A.sfx('heartbeat'); A.sfx('reverse', { v: .7 }); inkHit(s.c2); hitstop(.1); setVoid(1, s.voidA, s.voidB, s.voidC); fx.barsTo = portrait() ? .045 : .09; fx.linesHold = .25;
  cam(t => { c.headPos(a3); const y = c.yaw, d = (.62 - t * .1) * fit(), sx = .16 - t * .1; camSet(a1.set(a3.x + Math.sin(y) * d + Math.cos(y) * sx, a3.y + .0, a3.z + Math.cos(y) * d - Math.sin(y) * sx), a2.set(a3.x, a3.y + .01, a3.z), 42, -.12 + t * .06); });
  yield BEAT; A.sfx('charge'); sfxText(s.kanji, { col: s.c2, side: 1 }); kick(.3, .03);
  yield BEAT; ink([.05, '#0a0508', s.c2], [.05, s.c2, '#0a0508'], [.04, '#0a0508', '#ffffff']); A.sfx('drop'); A.sfx('whooshBig'); kick(.8, .05, .2, 1); fx.tear = .2; const sp = p.spec.ult.split(' '); word(sp[0].toUpperCase(), { font: 'dela', size: .9, y: .16, rot: -.07, col: '#fff', stroke: edge(s), dur: 1.05, anim: 'slam' }); word(sp.slice(1).join(' ').toUpperCase(), { font: 'dela', size: .72, y: -.12, rot: -.07, col: s.c2, stroke: s.ink, dur: 1.05, anim: 'slam', delay: .1 });
  p.act(PO.crouchPow, { fade: .1, hold: true }); setVoid(2, s.voidA, s.voidB, s.voidC, .3); cam(t => { c.chestPos(a3); const y = c.yaw + .5 + t * .35, d = (3.0 - t * .5) * fit(); camSet(a1.set(a3.x + Math.sin(y) * d, .45, a3.z + Math.cos(y) * d), a2.set(a3.x, .95, a3.z), 50, .12); });
  yield BEAT * 2.4; fx.linesHold = 0;
}
export function world(p, foe) { setVoid(null); hoop.visible = true; foe.ch.visible = true; ball.visible = true; p.ch.meshes.shadow.visible = true; }
// leap from (x,z): returns after `u` reaches slam, moving root along an arc
export function leap(p, clip, o) {
  const { x0, z0, dur, peak = 1.7, x1 = 0, z1 = .47, spin = 0, flip = 0 } = o, s = p.ch.scale, sy = 3.2 - 2.18 * s; p.act(PO.C[clip], { fade: .05, rate: 0 }); const cc = p.cine, base = Math.atan2(x1 - x0, z1 - z0);
  Cine.tween(dur, u => { cc.t = u * PO.SLAM; const k = smooth(.05, .97, u); p.pos.x = lerp(x0, x1, k); p.pos.z = lerp(z0, z1, k); const a = clamp(u / .62); p.y = p.pos.y = u < .62 ? peak * (1 - (1 - a) ** 2) : lerp(peak, sy, smooth(.62, 1, u)); p.ch.yaw = base + (spin ? -E.io(clamp((u - .1) / .6)) * Math.PI * 2 * spin : 0); p.ch.pitch = flip ? E.io(clamp((u - .1) / .5)) * Math.PI * 2 * flip : 0; }, E.lin);
}
export const hold = (p, X) => { X.B.st = 'held'; X.B.who = p; };
// rival specials can be answered: tap as the ring closes
export function* counter(p, foe, X) {
  if (p.spec.regal) return false; // nobody stops the Absolute
  if (!p.team || S.auto) return Math.random() < (p.team ? clamp(.8 - M.gap * .42, .1, .95) : clamp(lerp(.12, .3, M.diff) + M.edge * .22 + ((foe.sk?.def ?? .5) - .5) * .16 + (foe.wall > 0 ? .3 : 0))); Cine.wantTap = true; Cine.tapped = 0; const was = Cine.ts; Cine.ts = .07; A.lowpass(500, .05); A.sfx('targetOn'); const T0 = performance.now(), D = Math.max(320, rand(470, 760) * (1 - M.gap * .32)); let ok = false; fx.linesHold = .4; ui.hud.toast('Бей точно в точку!', { col: '#ffd400' });
  const x = clamp(innerWidth * rand(.1, .9), 74, innerWidth - 74), y = clamp(innerHeight * rand(.2, .84), 66, innerHeight - 58); while (performance.now() - T0 < D * 1.25) { const t = (performance.now() - T0) / D; if (Cine.tapped) { ok = Cine.good && Math.abs((Cine.tapped - T0) / D - 1) < .27 * (1 - M.gap * .25); A.sfx(ok ? 'targetPerfect' : 'targetMiss'); break; } ui.hud.target?.({ x, y, t: clamp(t), r: 40 - M.gap * 6, kind: 'block' }); yield 0.0001; }
  ui.hud.target?.(null); Cine.wantTap = false; Cine.ts = was; fx.linesHold = 0; A.lowpass(20000, .05); return ok;
}
export function* denied(p, h, X) { // hero swats a special out of the sky
  A.duck(1, .2); clearProps(); const at = p.ch.palm(-1, V()); setVoid(null); hoop.visible = true; h.ch.visible = true; p.ch.sil(0); h.pos.set(at.x + .35, 0, at.z + .5); h.y = h.pos.y = 1.25; h.ch.yaw = Math.atan2(p.pos.x - h.pos.x, p.pos.z - h.pos.z); h.act(PO.C.swat, { fade: .02 }); h.ch.auraTo = 1; X.B.st = 'cine'; ball.pos.copy(at); inkHit(h.spec.c2); hitstop(.16); A.sfx('block'); A.sfx('impact'); A.sfx('shatter', { v: .6 }); kick(1.2, .06, .2, 1); h.stat.block++; X.elem(h, at, 40); ring(at, { col: h.spec.aura, r: 3, life: .5, axis: V(.3, .2, 1), width: .25 }); hitText('НЕ СЕГОДНЯ', h); sfxText('ガキィン', { col: h.spec.c2, side: -1 }); Rec.mark('block', h, 8, 0);
  Cine.ts = .35; const v = V(-3, 5, 7); p.act(PO.C.fall); Cine.tween(1, (u, dt) => { ball.pos.addScaledVector(v, dt); v.y -= 9 * dt; p.pos.z += 2.4 * dt; p.y = p.pos.y = Math.max(0, p.pos.y - 1.7 * dt); h.y = h.pos.y = Math.max(0, h.pos.y - 1.2 * dt); }, E.lin); orbit(V(at.x, 1.9, at.z), 3.4, 1.1, .9, -.5, 56, .1); yield .5; Cine.ts = 1; yield .7;
}
export function slamHit(p, foe, X, o = {}) {
  const s = p.spec; X.B.st = 'free'; X.B.dead = true; X.B.who = p; ball.pos.set(0, RIM.y - .1, 0); X.B.v.set(rand(-1, 1), -18, 1); X.trail(s.auraB, s.aura, .22, true); hoop.swish(1); hoop.clang(1.6); if (o.shatter) { hoop.shatter(); A.sfx('shatter'); } A.duck(1, .05); A.sfx('slam'); A.sfx('impact'); A.sfx('drop', { v: .8 }); A.sfx('rimBoom', { delay: .11 }); focusPost(HOOP); ink([.06, '#0a0508', '#ffffff', .4], [.05, '#ffffff', '#0a0508', .45], [.06, '#0a0508', s.c2, .42], [.05, s.c2, '#0a0508', .5], [.05, '#ffffff', s.c1, .45]); hitstop(.16); kick(1.5, .07, .25, 1); flash(s.auraB, .0);
  ring(HOOP, { col: s.auraB, r: 4, life: .6, axis: 'y', width: .3 }); ring(a1.set(0, .05, .2), { col: s.aura, r: 6, life: .8, axis: 'y', width: .25 }); crack(a1.set(0, .01, .3), { r: 3.2, col: s.aura }); pillar(a1.set(0, 0, 0), { col: s.aura, r: .9, h: 12, life: .7 }); X.elem(p, HOOP, 60); burst('rock', a1.set(0, .1, .3), { n: 22, spd: 7, size: .22, life: 1 }); burst('dust', a1.set(0, .1, .3), { n: 20, spd: 5, size: .7, life: .8 }); court.hype(1); Rec.mark('ult', p, 10, 0, 3); p.ch.face(2);
}
export function hangOn(p) { p.ch.pitch = 0; p.act(PO.hang, { fade: .08, hold: true }); p.hold('one'); Cine.tween(1.2, u => { p.ch.pitch = -Math.sin(u * 9) * .26 * (1 - u); }, E.lin); }
export function blown(foe, vx, vz) { foe.act(PO.C.fall, { fade: .05 }); foe.ch.face(3); Cine.tween(.7, (u, dt) => { foe.pos.x += vx * dt * (1 - u); foe.pos.z += vz * dt * (1 - u); foe.y = foe.pos.y = Math.sin(clamp(u) * Math.PI) * .5; }, E.lin); }
export function* after(p, foe, X) { S.eye = null; orbit(V(0, 2.2, .4), 3.1, .9, .8, .5, 56, -.1, .15); Cine.ts = .4; yield .32; X.score(); Cine.ts = 1; yield .4; flash('#fff', .5); fx.tear = .1; A.sfx('whoosh'); kick(.4, .03, .12); cam(t => { p.ch.headPos(a3); camSet(a1.set(a3.x + .75, a3.y - .35, a3.z + (1.35 - t * .15) * fit()), a2.set(a3.x + .02, a3.y + .02, a3.z), 46, .16); }); yield .75; p.grabK = null; const y0 = p.y; Cine.tween(.22, u => { p.y = p.pos.y = lerp(y0, 0, u); }, E.in); p.act(PO.land, { fade: .1, hold: true }); yield .24; kick(.5); A.sfx('bounce', { rate: .6 }); burst('dust', p.pos, { n: 12, spd: 3, size: .5 }); p.act(PO.crouchPow, { fade: .2, hold: true }); p.ch.yaw = .3; cam(t => camSet(a1.set(p.pos.x + .8, .7, p.pos.z + (2.6 - t * .3) * fit()), a2.set(p.pos.x, .95, p.pos.z), 48, .07)); yield .75; }

function* script(p, foe, X) {
  const x0 = p.pos.x, z0 = Math.max(p.pos.z, 3.4); p.pos.z = z0; foe.pos.set(x0 * .45, 0, z0 * .45); face(foe, p.pos); foe.act(PO.ready, { hold: true }); foe.ch.face(3);
  yield* intro(p, foe, X); const ok = yield* ({ ren, yuki, kai, kage, ryuga, ...MORE }[p.spec.ultKind || p.spec.id])(p, foe, X, x0, z0); fx.barsTo = 0; fx.linesHold = 0; A.duck(1, .2); X.done(ok !== false);
}

// ---- Рен: flame dragon escorts the slam
function* ren(p, foe, X, x0, z0) {
  const s = p.spec, c = p.ch; dragon ||= new Dragon(s.aura, s.auraB); dragon.visible = true; setVoid(4, s.voidA, s.voidB, s.voidC); p.act(PO.roar, { fade: .1, hold: true }); c.face(2); A.sfx('roar'); A.sfx('fire'); flash(s.c2, .8); kick(1, .04, .1);
  Cine.tween(1.3, u => { const a = u * 8.5 + 1; dHead.set(p.pos.x + Math.sin(a) * (1.5 - u * .3), .3 + u * 2.6, p.pos.z + Math.cos(a) * (1.5 - u * .3)); dDir.set(Math.cos(a), .35, -Math.sin(a)).normalize(); burst('ember', a3.copy(dHead), { n: 2, col: s.aura, col2: s.auraB, spd: 2, size: .14 }); }, E.lin); orbit(V(p.pos.x, 1.35, p.pos.z), 3.3, .5, c.yaw + .5, -.5, 50, .1); yield 1.25;
  world(p, foe); hold(p, X); c.face(1); flash('#fff', .9); A.sfx('dash'); A.sfx('whooshBig'); p.act(PO.dash, { fade: .03, hold: true }); fx.linesHold = .8; const zz = 2.9, dx = x0 * (zz / z0); face(p, HOOP); let gh = 0;
  Cine.tween(.42, (u, dt) => { p.pos.x = lerp(x0, dx, u); p.pos.z = lerp(z0, zz, u); dHead.set(p.pos.x + .5, 1.3, p.pos.z + .9); dDir.set(-x0, 0, -z0).normalize(); gh += dt; if (gh > .05) { gh = 0; c.ghost(.35, .9); burst('ember', c.chestPos(a3), { n: 5, col: s.aura, col2: s.auraB, spd: 3 }); } }, E.in); cam(t => camSet(a1.set(p.pos.x + 2.6 * fit(), .75, p.pos.z + 1.0), a2.set(p.pos.x - .2, 1, p.pos.z - .5), 58, -.13)); yield .28; blown(foe, 5, 2); A.sfx('impact', { v: .6 }); inkHit(s.c2); kick(.6, .03); yield .14;
  fx.linesHold = .4; leap(p, 'tomahawk', { x0: p.pos.x, z0: p.pos.z, dur: 1.35, peak: 1.9 }); A.sfx('whooshBig'); crack(p.pos, { r: 1.4, col: s.aura }); burst('dust', p.pos, { n: 16, spd: 4, size: .5 }); cam(t => { c.chestPos(a3); camSet(a1.set(-1.7 * fit(), .35, 1.3 + 1.9 * fit()), a2.set(a3.x, a3.y + .35, a3.z), 60, -.14); });
  Cine.tween(1.3, u => { const a = u * 5; dHead.set(p.pos.x + Math.sin(a) * .9, p.y + 1.2 + u * .9, p.pos.z + .8 + Math.cos(a) * .5); dDir.set(-.2, .6, -1).normalize(); }, E.lin); yield .55;
  setVoid(4, '#14060a', s.voidA, s.voidB); hoop.visible = false; foe.ch.visible = false; A.sfx('roar', { v: .8, rate: .85 }); ink([.05, '#0a0508', '#fff', .4], [.05, '#fff', '#0a0508', .4]); Cine.ts = .3; kick(.7, .05); Cine.tween(.3, u => { dHead.set(p.pos.x + .1, p.y + 2.6, p.pos.z - .55); dDir.set(.12, -.05, 1).normalize(); }, E.lin); cam(t => { c.chestPos(a3); camSet(a1.set(a3.x + 1.1, a3.y - .75, a3.z + (3.1 - t * .5) * fit()), a2.set(a3.x, a3.y + .35, a3.z), 58, .1); }); yield .24;
  world(p, foe); if (yield* counter(p, foe, X)) { dragon.visible = false; yield* denied(p, foe, X); return false; } Cine.ts = 1; flash('#fff', .6); cam(t => { c.chestPos(a3); camSet(a1.set(1.6, 3.6, -1.0), a2.set(a3.x, a3.y + .3, a3.z), 64, .1); }); yield Math.max(.05, 1.35 - .79 - .02);
  slamHit(p, foe, X, { shatter: true }); hangOn(p); Cine.tween(1, u => { dHead.set(Math.sin(u * 5) * 2.2, 3 + u * 9, Math.cos(u * 5) * 2.2 - 1); dDir.set(0, 1, -.2).normalize(); }, E.in); hitText('СГОРЕЛ', p); sfxText('ゴォォ', { col: s.c2, side: 1 }); yield* after(p, foe, X);
}
// ---- Юки: the ball crosses the sky, meets the moon, falls as an ice comet
function* yuki(p, foe, X, x0, z0) {
  const s = p.spec, c = p.ch; setVoid(3, s.voidA, '#1f6fe0', s.voidC); hold(p, X); ball.visible = true; p.act(PO.skyHold, { fade: .15, hold: true }); A.sfx('ice'); flash('#fff', .8); ring(a1.set(x0, .03, z0), { col: s.auraB, r: 3, life: 1, axis: 'y', width: .15 }); Cine.tween(.9, () => { if (Math.random() < .7) burst('snow', a3.set(x0 + rand(-1.6, 1.6), rand(0, 1), z0 + rand(-1.6, 1.6)), { n: 2, col: '#fff', col2: s.aura, spd: .6, dir: V(0, 1.4, 0), size: .12, life: 1 }); }, E.lin); orbit(V(x0, 1.45, z0), 3.4, .4, c.yaw - .5, .6, 52, -.1, .25); yield .85;
  world(p, foe); flash('#fff', .5); p.act(PO.C.cannon, { fade: .06 }); A.sfx('charge'); cam(t => { camSet(a1.set(x0 + 1.4, .35, z0 + 2.3 * fit()), a2.set(x0, 1.6 + t * .5, z0 - .3), 58, .1); }); Cine.tween(.55, u => { p.y = p.pos.y = Math.max(0, (u - .3)) * .8; }, E.out); yield .55;
  X.B.st = 'cine'; const from = c.palm(-1, V()); X.trail('#ffffff', s.aura, .3, true); X.btrail.clear(); ball.setGlow(s.aura, 1); A.sfx('whooshBig'); A.sfx('impact', { v: .8 }); inkHit(s.c2); hitstop(.08); kick(.9, .05, .1, 1); pillar(a1.set(from.x, 0, from.z), { col: s.aura, r: .5, h: 40, life: .6 }); ring(from, { col: '#fff', r: 2.4, life: .5, axis: 'y', width: .2 }); X.elem(p, from, 30); sfxText('ヒュン', { col: s.c2, side: 1 });
  Cine.tween(.8, u => { ball.pos.set(from.x, from.y + u * u * 60, from.z - u * 2); }, E.lin); yield .3; cam(t => camSet(a1.set(ball.pos.x + .5, ball.pos.y - 2.4 * fit(), ball.pos.z + 1.1 * fit()), a2.copy(ball.pos), 66, t * .5)); fx.linesHold = .8; yield .5;
  // orbit: silence
  setVoid(3, '#050a24', '#12408f', '#fff'); hoop.visible = false; foe.ch.visible = c.visible = false; fx.linesHold = 0; X.btrail.clear(); const o = V(0, 100, 0); ball.pos.copy(o); moon.visible = true; moon.pos.set(1.6, 101.5, -14); moon.scale = 5.2; moon.col = '#e8f6ff'; A.lowpass(260, .05); A.sfx('ice', { v: .6, rate: .7 }); flash('#fff', .7); cam(t => camSet(a1.set(-.5 + t * .3, 99.6, 2.5 * fit()), a2.set(.12, 100.3, 0), 48, .15 - t * .12)); Cine.tween(1, u => { ball.pos.set(0, 100 + Math.sin(u * 3) * .12, 0); ball.spin.set(0, 1.5, 0); }, E.lin); word('月', { font: 'reggae', size: .5, x: -.45, y: .5, col: '#fff', stroke: '#0b2a6e', dur: .95, anim: 'zoom' }); burst('glint', o, { n: 6, col: '#fff', size: .7, life: .8, spd: .3 }); yield .72; burst('glass', o, { n: 16, col: s.aura, spd: 1.2, size: .16, life: .8 }); A.sfx('perfect'); yield .28;
  A.lowpass(20000, .05); world(p, foe); moon.visible = false; c.visible = foe.ch.visible = true; p.y = p.pos.y = 0; p.act(PO.cross, { fade: .01, hold: true }); p.ch.yaw = 0; c.face(0); foe.act(PO.skyHold, { fade: .01, hold: true }); foe.pos.set(x0 * .3 + .9, 0, 2.4); foe.ch.yaw = Math.PI; X.btrail.clear(); X.trail('#ffffff', s.aura, .45, true); A.sfx('whooshBig', { rate: .8 }); A.sfx('riser', { v: .5 });
  Cine.tween(.62, u => { ball.pos.set(lerp(2.5, 0, u), lerp(46, 3.35, u), lerp(-9, 0, u)); }, E.in); foe.ch.headPos(a3); cam(t => { foe.ch.headPos(a3); camSet(a1.set(a3.x - .5, a3.y - .5, a3.z + 1.5 * fit()), a2.set(a3.x * .4, a3.y + 1.7, 0), 66, -.1); }); fx.linesHold = .5; yield .42;
  if (yield* counter(p, foe, X)) { yield* denied(p, foe, X); return false; } yield .19; X.B.st = 'net'; X.B.who = p; X.B.dead = false; X.B.v.set(0, -7, 0); X.B.through = true; hoop.swish(1); A.duck(1, .05); A.sfx('swish'); A.sfx('impact'); A.sfx('ice'); A.sfx('drop', { v: .8 }); focusPost(HOOP); ink([.06, '#0b2a6e', '#ffffff', .45], [.05, '#ffffff', '#0b2a6e', .45], [.06, '#0a0508', s.c2, .42], [.05, '#fff', s.c2, .5]); hitstop(.14); kick(1.2, .06, .22, 1); fx.linesHold = 0;
  for (let i = 0; i < 3; i++) ring(HOOP, { col: i % 2 ? s.aura : '#fff', r: 2 + i * 1.6, life: .5 + i * .15, axis: 'y', width: .2 }); pillar(a1.set(0, 0, 0), { col: s.aura, r: .7, h: 40, life: .7 }); burst('glass', HOOP, { n: 40, col: '#dff6ff', col2: s.aura, spd: 7, size: .2, life: 1 }); burst('snow', HOOP, { n: 40, col: '#fff', col2: s.aura, spd: 4, size: .14, life: 1.4 }); crack(a1.set(0, .01, .2), { r: 3, col: s.aura }); blown(foe, 1.5, 3); Rec.mark('ult', p, 10, 0, 3); hitText('ТОЧНО В ЛУНУ', p, { dur: 1.1 }); court.hype(1);
  orbit(V(0, 2.6, 0), 3.6, 1.2, .5, .4, 56, .09); Cine.ts = .4; yield .3; X.score(); Cine.ts = 1; yield .75; X.btrail.clear(); p.pos.set(0, 0, 5); cam(t => camSet(a1.set(.75, 1.15, 5 + (2 - t * .25) * fit()), a2.set(-.05, 1.35, 5), 48, -.07)); flash('#fff', .5); yield .9;
}
// ---- Кай: jump-cut lightning around the defender
function* kai(p, foe, X, x0, z0) {
  const s = p.spec, c = p.ch; world(p, foe); hold(p, X); flash('#fff', 1); A.sfx('thunder'); const f = V(x0 * .45, 0, z0 * .45); foe.pos.copy(f); const pts = [[1.5, 1.1], [-1.4, .5], [1.1, -.9], [-1.2, -1.0], [.1, 1.3]]; const prev = c.chestPos(V());
  for (let i = 0; i < pts.length; i++) {
    c.ghost(.5, 1, s.c2); p.pos.set(f.x + pts[i][0], 0, f.z + pts[i][1]); c.last.copy(p.pos); face(p, f); p.ch.yaw += i % 2 ? .7 : -.7; p.act(i === 4 ? PO.palmFwd : pick([PO.dash, PO.crouchPow]), { fade: .01, hold: true }); c.solve(); const now = c.chestPos(V()); bolt(prev, now, { col: s.auraB, w: .09, life: .3 }); bolt(prev, now, { col: s.c2, w: .05, life: .35 }); prev.copy(now); burst('spark', now, { n: 14, col: s.auraB, spd: 8, life: .3 }); foe.ch.yaw = Math.atan2(p.pos.x - f.x, p.pos.z - f.z) + 2.4; A.sfx('zap', { rate: .9 + i * .08 }); A.sfx('teleport', { v: .6 });
    kick(.5, .035, .04, .5); if (i % 2) { setVoid(0, s.voidA, s.voidB, s.voidC, i * 1.3); hoop.visible = false; c.sil(1, '#14182c'); foe.ch.sil(1, '#5a4500'); } else { world(p, foe); c.sil(0); foe.ch.sil(0); flash('#fff', .5); }
    const an = i * 2.1; cam(t => camSet(a1.set(f.x + Math.sin(an) * 3 * fit(), .5 + (i % 3) * .75, f.z + Math.cos(an) * 3 * fit()), a2.set(f.x + pts[i][0] * .4, 1.15, f.z + pts[i][1] * .4), 54, (i % 2 ? .16 : -.16))); yield BEAT * .5;
  }
  world(p, foe); c.sil(0); foe.ch.sil(0); blown(foe, 1, -1); inkHit(s.c2); hitstop(.09); A.sfx('impact'); sfxText('バチバチ', { col: s.c2, side: -1 }); kick(.7, .04, .1, 1); Cine.ts = .4; orbit(V(f.x, 1, f.z), 3, .45, .6, .3, 52, .1); yield .26; Cine.ts = 1;
  const jz = 3; p.pos.set(x0 * .5, 0, jz); leap(p, 'spin360', { x0: x0 * .5, z0: jz, dur: 1.15, peak: 2.3, spin: 1 }); A.sfx('dash'); A.sfx('whooshBig'); fx.linesHold = .6; cam(t => { c.chestPos(a3); camSet(a1.set(1.9 * fit(), .4, 2.6 * fit()), a2.copy(a3), 60, .14); }); let k = 0; Cine.tween(1, (u, dt) => { k += dt; if (k > .07) { k = 0; c.ghost(.3, .8); c.chestPos(a3); bolt(a3, a2.set(a3.x + rand(-1.5, 1.5), a3.y + rand(-1, 1.5), a3.z + rand(-1, 1)), { col: s.auraB, w: .04, life: .14 }); } }, E.lin); yield .62;
  setVoid(1, '#14182c', s.voidA, '#fff'); hoop.visible = foe.ch.visible = false; Cine.ts = .25; const b = c.palm(-1, V()); bolt(a1.set(b.x + 1, b.y + 14, b.z - 2), b, { col: '#fff', w: .3, life: .5 }); bolt(a1.set(b.x - 1, b.y + 14, b.z - 2), b, { col: s.c2, w: .2, life: .5 }); A.sfx('thunder'); ink([.05, '#14182c', '#fff', .4], [.05, '#ffe014', '#14182c', .45], [.05, '#14182c', '#ffe014', .45]); kick(1, .06, .15); cam(t => { c.chestPos(a3); camSet(a1.set(a3.x - 1.2, a3.y - .7, a3.z + 2.6 * fit()), a2.set(a3.x, a3.y + .4, a3.z), 56, -.12); }); yield .15;
  world(p, foe); fx.linesHold = 0; if (yield* counter(p, foe, X)) { yield* denied(p, foe, X); return false; } Cine.ts = 1; flash(s.c2, .7); cam(t => camSet(a1.set(-1.3, 4.9, 2 * fit()), a2.set(0, 2.9, .2), 58, -.15)); yield Math.max(.05, 1.15 - .77);
  slamHit(p, foe, X); for (let i = 0; i < 5; i++) bolt(a1.set(rand(-6, 6), 16, rand(-5, 3)), a2.set(rand(-1, 1), i ? 0 : 3, rand(-1, 1)), { col: i % 2 ? s.c2 : '#fff', w: .16, life: .45 }); A.sfx('thunder'); hangOn(p); hitText('РАЗРЯД', p); yield* after(p, foe, X);
}
// ---- Кагэ: a stage full of shadows, the real one is behind you
function* kage(p, foe, X, x0, z0) {
  const s = p.spec, c = p.ch, f = V(0, 0, 3.4); world(p, foe); hoop.visible = false; setVoid(1, '#0c0518', '#1c0b3d', '#2c1160'); foe.pos.copy(f); foe.ch.yaw = 0; foe.act(PO.ready, { hold: true, fade: .01 }); foe.ch.sil(0); A.sfx('heartbeat'); A.lowpass(700, .1); c.visible = false; ball.visible = false; S.eye = null; const R = 1.9, N = 6; let spin = 0; orbit(V(f.x, 1.2, f.z), 4.6, 1.5, .2, .55, 52, .1); yield .3;
  c.visible = true; c.sil(1, '#1a0833'); for (let i = 0; i < N; i++) { const a = i / N * Math.PI * 2 + .3; p.pos.set(f.x + Math.sin(a) * R, 0, f.z + Math.cos(a) * R); c.last.copy(p.pos); face(p, f); p.act(pick([PO.cross, PO.palmFwd, PO.dash, PO.crouchPow]), { fade: .001, hold: true }); c.pose.set(p.cine.clip); c.solve(); c.ghost(2.2, 1, i % 2 ? s.aura : s.voidB); burst('shadow', a3.set(p.pos.x, .8, p.pos.z), { n: 8, col: s.voidB, col2: s.aura, spd: 1.5, size: .5, life: .5 }); A.sfx('teleport', { v: .7, rate: .8 + i * .07 }); kick(.25, .02); foe.ch.yaw = a + .5; yield .12; }
  c.visible = false; word('ГДЕ?', { font: 'dela', size: .5, x: .3, y: .5, rot: .1, col: '#fff', stroke: s.voidB, dur: .6, anim: 'zoom' }); foe.act(PO.C.swat, { fade: .05 }); A.sfx('whoosh'); yield .22; for (let i = 0; i < 3; i++) burst('shadow', a3.set(f.x + rand(-1, 1), rand(.5, 1.6), f.z + 1), { n: 14, col: '#2a0f5a', col2: s.aura, spd: 4, size: .6, life: .6 }); A.sfx('zap', { v: .5, rate: .6 }); inkHit(s.c2); foe.act(PO.ready, { hold: true }); foe.ch.face(3); yield .4;
  // he is already in the air behind
  A.lowpass(20000, .05); world(p, foe); c.clearGhosts(); c.visible = true; c.sil(1, '#1a0833'); hold(p, X); S.eye = p; flash('#fff', .8); A.sfx('perfect'); A.sfx('whooshBig'); foe.ch.yaw = 0; leap(p, 'hammer2', { x0: -.9, z0: 1.9, dur: 1.15, peak: 2 }); cam(t => { foe.ch.headPos(a3); camSet(a1.set(a3.x + .55, a3.y + .02, a3.z + 1.25 * fit()), a2.set(a3.x - .45, a3.y + .55, a3.z - 2), 54, -.08); }); yield .48; foe.ch.yaw = Math.PI * .85; c.sil(0);
  setVoid(1, '#1c0b3d', s.voidB, s.voidC); hoop.visible = foe.ch.visible = false; Cine.ts = .3; ink([.05, '#1c0b3d', '#fff', .4], [.05, s.c2, '#1c0b3d', .45]); A.sfx('reverse'); kick(.7, .05); sfxText('ゾクッ', { col: s.c2, side: 1 }); cam(t => { c.chestPos(a3); camSet(a1.set(a3.x + 1.3, a3.y - .7, a3.z + 2.6 * fit()), a2.set(a3.x, a3.y + .3, a3.z), 56, .13); }); yield .2;
  world(p, foe); if (yield* counter(p, foe, X)) { yield* denied(p, foe, X); return false; } Cine.ts = 1; flash('#fff', .5); cam(t => camSet(a1.set(-1.6, 3.6, -1.0), a2.set(0, 2.9, .4), 64, -.1)); yield Math.max(.05, 1.15 - .7);
  slamHit(p, foe, X); burst('shadow', HOOP, { n: 40, col: '#2a0f5a', col2: s.aura, spd: 6, size: .8, life: .9 }); hangOn(p); blown(foe, 1.5, 2.5); hitText('ТЫ ОПОЗДАЛ', p); yield* after(p, foe, X);
}
// ---- Рюга: blood moon, the court itself breaks
function* ryuga(p, foe, X, x0, z0) {
  const s = p.spec, c = p.ch; setVoid(4, '#0a0205', s.voidA, s.voidB); p.act(PO.roar, { fade: .1, hold: true }); c.face(2); A.sfx('roar', { rate: .7 }); A.sfx('thunder', { rate: .7 }); kick(1.3, .05, .1, 1); flash(s.c2, 1); crack(p.pos, { r: 3, col: s.aura }); Cine.tween(1.2, () => { if (Math.random() < .6) burst('rock', a3.set(p.pos.x + rand(-2.4, 2.4), .05, p.pos.z + rand(-2.4, 2.4)), { n: 1, spd: .5, dir: V(0, 2.4, 0), size: rand(.12, .35), life: 1.6, grav: -.6 }); fx.shake = Math.max(fx.shake, .35); }, E.lin); orbit(V(p.pos.x, 1.4, p.pos.z), 3.2, .3, c.yaw - .4, .45, 58, -.12); yield 1.2;
  world(p, foe); hold(p, X); c.face(1); leap(p, 'windmill', { x0, z0, dur: 1.75, peak: 3.6 }); A.sfx('whooshBig', { rate: .7 }); A.sfx('slam', { v: .6, rate: .8 }); crack(a1.set(x0, .01, z0), { r: 2.5, col: s.aura }); burst('dust', p.pos, { n: 24, spd: 6, size: .7 }); burst('rock', p.pos, { n: 14, spd: 6, size: .25 }); kick(.9, .04); cam(t => { c.chestPos(a3); camSet(a1.set(x0 + 1.4, .3, z0 + 1.8 * fit()), a2.set(a3.x, a3.y, a3.z), 62, .12); }); yield .5;
  // silhouette on the moon
  setVoid(1, s.voidA, '#2a0710', '#3d0a16'); hoop.visible = foe.ch.visible = false; c.sil(1, '#0a0205'); c.chestPos(a3); moon.visible = true; moon.pos.set(a3.x + .2, a3.y + .7, a3.z - 14); moon.scale = 7.5; moon.col = s.c2; A.lowpass(300, .05); A.sfx('heartbeat'); Cine.ts = .28; flash('#fff', .5); cam(t => { c.chestPos(a3); camSet(a1.set(a3.x, a3.y - .5, a3.z + (4.2 - t * .4) * fit()), a2.set(a3.x, a3.y + .15, a3.z), 50, .06); }); word('紅月', { font: 'reggae', size: .55, x: -.35, y: -.6, col: '#fff', stroke: s.voidA, dur: .95, anim: 'zoom' }); yield .27;
  moon.visible = false; c.sil(0); world(p, foe); A.lowpass(20000, .05); if (yield* counter(p, foe, X)) { yield* denied(p, foe, X); return false; } Cine.ts = 1; flash(s.c2, .8); fx.linesHold = .9; A.sfx('riser', { v: .5, rate: 1.4 }); foe.pos.set(.7, 0, 1.6); cam(t => { c.chestPos(a3); camSet(a1.set(a3.x * .5 - .8, a3.y + 1.7, a3.z + 1.6 * fit()), a2.set(0, 2.4, 0), 70, t * .4); }); yield Math.max(.05, 1.75 - .78); fx.linesHold = 0;
  slamHit(p, foe, X, { shatter: true }); kick(1.8, .08, .3, 1); blown(foe, 3, 4); for (let i = 0; i < 4; i++) ring(a1.set(0, .05 + i * .02, .2), { col: i % 2 ? '#fff' : s.aura, r: 4 + i * 2, life: .6 + i * .15, axis: 'y', width: .2 }); hangOn(p); hitText('НА КОЛЕНИ', p); sfxText('ドゴォン', { col: s.c2, side: -1 }); yield* after(p, foe, X);
}
