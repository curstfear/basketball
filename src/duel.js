// The duel in the air: two men, one ball, one rim. The first to three points takes it.
// An exchange: an arrow lights up white, swipe there before it burns out. A yellow arrow is a bluff. Very fast is worth two.
import * as THREE from 'three';
import { S, V, kick, clamp, lerp, camSet, fit, fx, hitstop } from './core.js';
import { rand, inkHit, flash, setVoid, voidU } from './gfx.js';
import * as PO from './poses.js';
import { ball, burst, ring, bolt, word, sfxText } from './fx.js';
import { hoop } from './court.js';
import { A } from './audio.js';
import { ui } from './ui.js';
import { Cine, cam } from './cine.js';
import { M, sig, tip } from './game.js';

const a1 = V(), a2 = V(), a3 = V(), h1 = V(), h2 = V();
export const Duel = { on: false, open: 0, in: -1, stats: null };
export function duelSwipe(d) { if (Duel.on && Duel.open && Duel.in < 0) Duel.in = d; }
// how long an arrow burns, how often it lies, how fast is "instantly"
export const rules = (d, up = 0) => ({ T: (d < .7 ? 1.25 : d < 1.1 ? .98 : d < 1.4 ? .8 : .7) * (1 + up * .035), fake: d < .7 ? 0 : d < 1.1 ? .3 : d < 1.4 ? .5 : .65, quick: d < .7 ? .5 : .43 });

const NEED = 3, c1 = new THREE.Color(), c2 = new THREE.Color(), far = (a, b) => { c1.set(a); c2.set(b); return Math.hypot(c1.r - c2.r, c1.g - c2.g, c1.b - c2.b); };
export function* duel(att, def, head, end) {
  const me = M.hero, foe = me === att ? def : att, atk = me === att, sx = atk ? 1 : -1, s = me.spec, f = foe.spec, R = rules(M.diff, atk ? me.up.dunk : me.up.def); let won = head ? 1 : 0, lost = 0, last = -1, T = 0, run = true, push = 0, goal = 0, jx = 0, jy = 0;
  Duel.on = true; Duel.open = 0; Duel.in = -1; const show = (o = {}) => ui.hud.duel({ a: won, b: lost, me: s, foe: f, lit: -1, ...o });
  // both hands on the ball, seen from the side: the hero is always on the left
  const ya = 3.2 - 2.18 * att.ch.scale, C = V(0, 3.3, .8), y0 = 3.3 - 2.12 * def.ch.scale; hoop.visible = false; for (const q of [att, def]) { q.ch.clearGhosts(); q.ch.meshes.shadow.visible = false; q.ch.pitch = q.ch.roll = q.ch.spin = 0; q.ch.sil(0); q.ch.visible = true; q.v.set(0, 0, 0); q.ch.auraTo = .9; }
  att.pos.set(0, ya, 1.35); att.y = ya; att.ch.yaw = Math.PI; def.pos.set(0, y0, .3); def.y = y0; def.ch.yaw = 0; for (const q of [att, def]) q.ch.last.copy(q.pos); att.act(PO.skyHold, { fade: .06, hold: true }); def.act(PO.swat, { fade: .06, hold: true }); me.ch.face(1); foe.ch.face(1);
  const colA = s.voidB, colB = [f.voidB, f.c2, f.aura, f.c1, '#2a3040'].find(c => far(c, colA) > .5) || '#2a3040'; setVoid(5, colA, colB, '#ffffff', 0); fx.barsTo = .05; fx.linesHold = .25; let sp = 0;
  Cine.tween(90, (u, dt) => { // the struggle
    if (!run) return; T += dt; push += (goal - push) * Math.min(1, dt * 9); jx *= Math.exp(-7 * dt); jy *= Math.exp(-7 * dt); voidU.uDir.value = push * .3 * sx * sx; const w = Math.sin(T * 31) * .012 + Math.sin(T * 47) * .008, z = push * -.16 * sx; // the one who loses is bent back
    att.pos.z = 1.35 + z; att.y = att.pos.y = ya + Math.sin(T * 2.2) * .03 + w; att.ch.roll = 0; att.ch.pitch = (atk ? -push : push) * .12; def.ch.pitch = (atk ? push : -push) * -.12; att.ch.palm(-1, h1); def.ch.palm(-1, h2); ball.pos.set(h1.x * .5, h1.y + jy * .16, h1.z - .1 - jx * .16 * sx); a1.copy(ball.pos); a1.z -= .13; a1.y += .03; a1.sub(h2); const k = Math.min(1, dt * 14); def.pos.x += a1.x * k; def.pos.z += a1.z * k; def.y = def.pos.y = clamp(def.pos.y + a1.y * k, .2, 2.4);
    if ((sp -= dt) < 0) { sp = .07; burst('spark', ball.pos, { n: 2, col: Math.random() < .5 ? s.aura : f.aura, spd: 4.5, life: .28, size: .16 }); if (Math.random() < .22) bolt(ball.pos, a2.set(ball.pos.x + rand(-.5, .5), ball.pos.y + rand(-.9, .9), ball.pos.z + rand(-1.1, 1.1)), { col: Math.random() < .5 ? s.aura : f.aura, w: .035, life: .14 }); } fx.shake = Math.max(fx.shake, .1);
  }, PO.E.lin);
  let zoom = 0; cam(t => camSet(a1.set(sx * (3.1 - Math.min(t, 1.2) * .3 - zoom) * fit(), C.y - .5, C.z), a2.set(0, C.y - .36, C.z), 50, sx * Math.sin(t * 1.3) * .03));
  A.duck(.45, .1); A.sfx('duelIn'); A.sfx('crowdOoh', { v: .5 }); inkHit(s.c2); flash('#fff', .8); kick(1, .05, .15, 1); sig(att, .5, .12); ring(C, { col: '#fff', r: 2.6, life: .45, axis: [1, 0, 0], width: .22 }); word('ДУЭЛЬ', { font: 'dela', size: 1, y: .1, rot: -.06, col: '#fff', stroke: s.ink, dur: .85, anim: 'slam' }); sfxText('ギリギリ', { col: f.c2, side: 1 }); show({ in: true });
  tip('duel', R.fake ? 'Смахни, куда горит белая стрелка. Жёлтая врёт' : 'Смахни, куда горит белая стрелка'); for (let t0 = T; T - t0 < (M.duels > 1 ? .85 : 1.35);) yield .001;
  while (won < NEED && lost < NEED) {
    for (let t0 = T, w = rand(.3, .75); T - t0 < w;) yield .001; A.sfx('heartbeat', { v: .7 });
    let dir = Math.random() * 3 | 0; if (dir === last) dir = (dir + 1 + (Math.random() * 2 | 0)) % 3; last = dir; let res = 0, t0;
    if (Math.random() < R.fake) { const fd = (dir + 1 + (Math.random() * 2 | 0)) % 3, w = rand(.3, .46); Duel.in = -1; Duel.open = 1; show({ lit: fd, fake: true }); A.sfx('tick2', { v: .9, rate: .7 }); for (t0 = T; T - t0 < w && Duel.in < 0;) yield .001; if (Duel.in >= 0) res = -2; else { Duel.open = 0; show(); for (t0 = T; T - t0 < .07;) yield .001; } }
    if (!res) {
      const W = R.T, bot = S.auto ? { t: rand(.3, W * 1.1), d: Math.random() < .55 ? dir : (dir + 1) % 3 } : null; Duel.in = -1; Duel.open = 1; A.sfx('duelGo', { v: 1 }); show({ lit: dir, T: W }); t0 = T;
      while (true) { yield .001; const t = T - t0; if (bot && t > bot.t) Duel.in = bot.d; if (Duel.in >= 0) { if (t < .09) { Duel.in = -1; continue; } res = Duel.in === dir ? (t < R.quick ? 2 : 1) : -1; break; } if (t > W) { res = -3; break; } }
    }
    Duel.open = 0; const d = Duel.in >= 0 ? Duel.in : dir, ok = res > 0; if (ok) won += res; else lost++; goal = clamp((won - lost) * .42, -1, 1); jx = d === 0 ? -1 : d === 2 ? 1 : 0; jy = d === 1 ? 1 : 0; const w = ok ? me : foe; show({ lit: ok ? d : dir, res: ok ? (res > 1 ? 'top' : 'ok') : 'bad' });
    A.sfx(ok ? 'duelOk' : 'duelBad'); if (res > 1) A.sfx('perfect', { v: .8 }); hitstop(ok ? .09 : .06); kick(ok ? .8 : .6, .04, .1, .9); if (ok) inkHit(s.c2); flash(ok ? s.auraB : '#ffffff', ok ? .5 : .25); ring(ball.pos, { col: w.spec.aura, r: 2, life: .4, axis: [1, 0, 0], width: .25 }); burst('spark', ball.pos, { n: 22, col: w.spec.aura, spd: 9, life: .4 }); w.ch.auraK = 1.4;
    word(ok ? (res > 1 ? 'МОЛНИЕНОСНО' : ['ЕСТЬ', 'ДАВИ'][won & 1]) : res === -2 ? 'ОБМАНУЛ' : res === -3 ? 'ПОЗДНО' : 'МИМО', { font: 'dela', size: res > 1 ? .62 : .55, y: -.42, col: ok ? '#fff' : '#ffb8b0', stroke: w.spec.ink, dur: .55, anim: 'zoom' }); zoom += .1; for (t0 = T; T - t0 < .42;) yield .001;
  }
  ui.hud.hint(null); const win = won >= NEED, w = win ? me : foe; show({ gone: true }); goal = win ? 1.6 : -1.6; A.sfx('reverse', { v: .5 }); w.ch.face(2); (win ? foe : me).ch.face(3); fx.linesHold = .6; zoom += .4; for (let t0 = T; T - t0 < .2;) yield .001; A.sfx('duelWin'); run = false; fx.linesHold = 0; fx.barsTo = 0; A.duck(1, .1); Duel.on = false; end(win);
}
export function duelOff() { if (!Duel.on) return; Duel.on = false; Duel.open = 0; ui.hud.duel(null); }
