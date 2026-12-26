// Life on top of the clips: every fighter carries the body in an own way, defenders work with hands and feet,
// bite on feints, bodies keep moving in the air, on the rim and after the landing. Pose layout: see P in char.js
import * as PO from './poses.js';
import { PN } from './char.js';
import { clamp, damp, smooth, lerp } from './core.js';
const TAU = Math.PI * 2, T = new Float32Array(PN), env = (x, a, b) => smooth(0, a, x) * (1 - smooth(b, 1, x));

// hy: height of the hips, lean: forward, wide: feet apart, arm: swing of the arms, out: elbows away, bob: spring in the step, sway: shoulders and hips from side to side, head: chin
export const STY = {
  ren: { hy: -.02, lean: .07, wide: .01, arm: 1.2, out: .02, bob: 1.3, sway: 1.2, head: -.03 }, yuki: { hy: .02, lean: -.05, wide: -.02, arm: .75, out: -.03, bob: .8, sway: .8, head: .03 },
  kai: { hy: -.03, lean: .03, wide: .02, arm: 1.2, out: .05, bob: 1.7, sway: 1.9, head: -.06 }, kage: { hy: -.09, lean: .17, wide: .01, arm: .45, out: .05, back: .3, bob: .4, sway: .5, head: -.05 },
  ryuga: { hy: .01, lean: -.07, wide: .05, arm: 1, out: .13, bob: .9, sway: 1.7, head: .06 }, mika: { hy: .01, lean: .02, wide: -.02, arm: 1.3, out: .04, bob: 2.1, sway: 1.3, head: -.03 },
  bruno: { hy: -.05, lean: .06, wide: .07, arm: .9, out: .15, bob: 1.5, sway: 2.3, head: .02 }, amara: { hy: -.07, lean: .12, wide: .03, arm: 1.05, out: .03, bob: 1, sway: 1.1, head: -.1 },
  jin: { hy: .01, lean: -.03, wide: 0, arm: .65, out: -.02, bob: .7, sway: 1, head: .04 }, goro: { hy: -.03, lean: .05, wide: .06, arm: .8, out: .12, bob: 1.1, sway: 2, head: .05 },
  taro: { hy: -.05, lean: .06, wide: .03, arm: 1.5, out: .08, bob: 2.2, sway: 2, head: -.06 }, nana: { hy: .02, lean: 0, wide: -.03, arm: 1.2, out: .06, bob: 2.3, sway: 1, head: .02 },
  tetsu: { hy: -.05, lean: .1, wide: .07, arm: .7, out: .14, bob: .7, sway: 1.8, head: -.02 }, dan: { hy: .01, lean: -.04, wide: .02, arm: .9, out: .04, bob: 1.6, sway: 2.1, head: .03 },
  riko: { hy: -.13, lean: .22, wide: .07, arm: 1.1, out: .12, bob: 1.2, sway: 1.5, head: -.14 }, noa: { hy: .02, lean: -.02, wide: -.02, arm: .8, out: -.02, bob: .8, sway: .7, head: .02 },
  rei: { hy: .02, lean: -.06, wide: -.01, arm: .6, out: 0, bob: .5, sway: .9, head: .05 }, zero: { hy: .02, lean: -.08, wide: .03, arm: .7, out: .06, bob: .5, sway: 1.1, head: .07 },
  bit: { hy: -.04, lean: .03, wide: .03, arm: 1.3, out: .07, bob: 2.6, sway: 2.4, head: -.04 }, aiko: { hy: .02, lean: -.03, wide: -.03, arm: .8, out: .02, bob: .7, sway: 1.3, head: .05 },
  hiro: { hy: .01, lean: -.05, wide: 0, arm: .9, out: .05, bob: .9, sway: 1.6, head: .06 }, gin: { hy: -.02, lean: .02, wide: .07, arm: .7, out: .15, bob: .6, sway: 1.5, head: .02 },
  sena: { hy: -.03, lean: .07, wide: .01, arm: 1.2, out: .04, bob: 1.6, sway: 1.3, head: -.05 }, vlad: { hy: .02, lean: -.07, wide: .01, arm: .6, out: .02, back: .12, bob: .4, sway: 1, head: .08 },
  jay: { hy: -.03, lean: .02, wide: .03, arm: 1.4, out: .08, bob: 2.3, sway: 2.2, head: -.03 }, lola: { hy: .02, lean: .04, wide: -.02, arm: 1.3, out: .07, bob: 3, sway: 1.1, head: -.02 },
  nami: { hy: 0, lean: -.02, wide: -.01, arm: 1, out: .03, bob: 1, sway: 1.9, head: .03 }, lei: { hy: -.07, lean: .1, wide: .05, arm: .6, out: .06, bob: .7, sway: .9, head: -.04 },
  anj: { hy: .03, lean: -.04, wide: -.03, arm: .8, out: .05, bob: 1.2, sway: .8, head: .05 }, rex: { hy: -.01, lean: 0, wide: .06, arm: .6, out: .15, bob: .4, sway: .7, head: .01 },
  absolute: { hy: .04, lean: -.09, wide: .01, arm: .45, out: .04, back: .10, bob: .25, sway: .6, head: .09 },
  astra: { hy: .03, lean: -.05, wide: -.02, arm: .9, out: .08, bob: 1.5, sway: 1.5, head: .06 }, akuma: { hy: -.04, lean: .1, wide: .06, arm: .9, out: .16, bob: .7, sway: 1.8, head: -.06 },
};
const styOf = p => p.sty || (p.sty = STY[p.spec.kin || p.spec.id] || STY.ren);
const roll = (b, x) => { b[1] += x * .35; b[5] -= x * .5; b[8] -= x * .8; b[14] += x * .9; }; // the body falls to its left (+) or right, the head stays level

// running and standing
export function lifeMove(p, b, dt, { mx, mz, sp, def, foe, ball }) {
  const s = styOf(p), an = p.an, w = clamp(sp / 2.2), ph = an.ph * TAU, t = an.t, fl = p.has && p.hand > 0, i = 1 - w; let L = !fl || !p.has, R = fl || !p.has; // hands that do not hold the ball
  b[0] += s.hy + (Math.cos(ph * 2) * .011 * (s.bob - 1)) * w + Math.sin(t * 3.1) * .006 * (s.bob - .5) * i; b[6] += s.lean * (.5 + w * .5); b[12] += s.head - s.lean * .8; b[31] += s.wide; b[38] += s.wide;
  const sw = Math.sin(ph) * .028 * (s.sway - .6) * w + Math.sin(t * 1.35) * .022 * s.sway * i; b[1] += sw; b[5] += sw * .9; b[8] -= sw * 1.3; b[7] += Math.cos(ph) * .05 * (s.sway - 1) * w;
  for (const [on, k] of [[L, 15], [R, 23]]) if (on) { b[k] += s.out; b[k + 2] = lerp(b[k + 2], .12 + (b[k + 2] - .12) * s.arm - (s.back || 0) * w, 1); }
  // out of a feint or a dash: low and forward, the shoulder goes first
  p.goK = damp(p.goK || 0, p.boost > 0 ? 1 : 0, p.boost > 0 ? 16 : 6, dt); if (p.goK > .01) { const k = p.goK; b[0] -= .06 * k; b[3] += .08 * k; b[6] += .16 * k; b[12] -= .2 * k; b[8] -= (p.hand || 1) * .1 * k; }
  // tired: the chest works, the head hangs
  const ti = clamp(1 - Math.min(p.wind, p.en) * 2.6); p.tiK = damp(p.tiK || 0, ti * (1 - w * .6), 4, dt); if (p.tiK > .02) { const k = p.tiK, q = Math.sin(t * 6.5); b[6] += .13 * k; b[9] += (.05 - q * .05) * k; b[12] += .1 * k; b[0] -= .03 * k; }
  if (p.has) { // the body rides the ball, a defender nearby brings it lower and the free arm up
    const d = foe ? Math.hypot(foe.pos.x - p.pos.x, foe.pos.z - p.pos.z) : 9, g = damp(p.gd || 0, d < 2.5 && foe.state !== 'fall' ? 1 : 0, 6, dt), c = Math.cos(p.dph * TAU), h = fl ? 1 : -1, o = fl ? 23 : 15; p.gd = g;
    b[0] -= (.05 + (.5 + c * .5) * .012) * g + (c * .5 + .5) * .02 * i; b[8] += h * c * .045 * i; b[1] -= h * .02 * i; b[7] -= h * .16 * g * i; b[13] += h * .16 * g * i; b[6] += .07 * g; b[12] -= .08 * g;
    if (g > .02) { const k = g * .75 * (1 - w * .4); b[o] = lerp(b[o], .42 + Math.sin(t * 4.3) * .05, k); b[o + 1] = lerp(b[o + 1], -.16 + Math.sin(t * 3.1) * .05, k); b[o + 2] = lerp(b[o + 2], .62, k); }
  } else {
    if (def) { // hands mirror the ball, the feet never rest
      const cy = Math.cos(p.ch.yaw), sy = Math.sin(p.ch.yaw), bx = ball ? clamp(((ball.pos.x - p.pos.x) * cy - (ball.pos.z - p.pos.z) * sy) * 1.5, -1, 1) : 0; p.trk = damp(p.trk || 0, bx, 9, dt); const k = (1 - w * .45) * (1 - p.runK), up = [clamp(.5 + p.trk), clamp(.5 - p.trk)];
      for (const [q, j] of [[0, 15], [1, 23]]) { const u = up[q], z = t * 5.2 + q * 2.4; b[j] = lerp(b[j], lerp(.88, .5, u) + Math.sin(z) * .05, .8 * k); b[j + 1] = lerp(b[j + 1], lerp(-.36, .16, u) + Math.sin(z * 1.3) * .07, .8 * k); b[j + 2] = lerp(b[j + 2], lerp(.3, .72, u) + Math.cos(z * .9) * .06, .8 * k); }
      const chop = (1 - clamp(sp / .9)) * (.45 + .55 * smooth(-.2, .5, Math.sin(t * 1.1 + (p.idx || 0) * 2))), z = t * TAU * 2.5; b[32] += Math.max(0, Math.sin(z)) * .085 * chop; b[39] += Math.max(0, -Math.sin(z)) * .085 * chop; b[0] += Math.abs(Math.sin(z)) * .018 * chop - .01; b[34] += Math.max(0, Math.sin(z)) * .25 * chop; b[41] += Math.max(0, -Math.sin(z)) * .25 * chop; roll(b, Math.sin(z) * .02 * chop);
    }
    // a shot goes up in front: a hand in the face
    const sh = foe && foe.state === 'shoot' && !foe.rel && Math.hypot(foe.pos.x - p.pos.x, foe.pos.z - p.pos.z) < 2.9; p.cnK = damp(p.cnK || 0, sh ? 1 : 0, sh ? 15 : 7, dt); if (p.cnK > .02) { const k = p.cnK; b[0] = lerp(b[0], .02, k); b[6] -= .14 * k; b[23] = lerp(b[23], .16, k); b[24] = lerp(b[24], .95, k); b[25] = lerp(b[25], .34, k); b[12] -= .12 * k; roll(b, .1 * k); }
    // the wrong way after a feint
    if (p.biteT > 0) { p.biteT -= dt; const u = 1 - clamp(p.biteT / p.bite0), k = Math.sin(Math.PI * Math.min(1, u * 1.15) ** .7) * p.biteK, cy = Math.cos(p.ch.yaw), sy = Math.sin(p.ch.yaw), x = p.biteX * cy - p.biteZ * sy; roll(b, x * .3 * k); b[0] -= .11 * k; b[7] += x * .35 * k; b[15] += .22 * k; b[23] += .22 * k; b[16] += (.3 + x * .3) * k; b[24] += (.3 - x * .3) * k; b[12] += .1 * k; }
    // free and far from the ball: calls for it
    const mate = !def && p.mates.length && p.mates.some(m => m !== p && m.has), ask = mate && sp < 2.4 && Math.sin(t * .9 + (p.idx || 0) * 2.1) > .35; p.askK = damp(p.askK || 0, ask ? 1 : 0, 6, dt); if (p.askK > .02) { const k = p.askK, h = Math.sin(t * 9) * .1; b[23] = lerp(b[23], .3 + h, k); b[24] = lerp(b[24], .86, k); b[25] = lerp(b[25], .2, k); b[15] = lerp(b[15], -.02, k * .7); b[16] = lerp(b[16], -.28, k * .7); b[17] = lerp(b[17], .62, k * .7); b[8] -= .07 * k; }
  }
}
export function bite(f, x, z, k = 1) { f.biteX = -x; f.biteZ = -z; f.biteT = f.bite0 = .34 + .16 * k; f.biteK = k; }

// in the air: legs keep walking, the chest opens, nothing stands still
export function lifeAir(p, b, u, k = 1) { const e = env(u, .2, .8) * k, a = u * 9.5; b[33] += Math.sin(a) * .12 * e; b[40] -= Math.sin(a) * .12 * e; b[32] += Math.cos(a) * .05 * e; b[39] -= Math.cos(a) * .05 * e; b[4] += Math.sin(a * .5) * .07 * e; b[9] -= .1 * e * u; b[12] += .07 * e * u; b[5] += Math.sin(a * .6) * .05 * e; }

// on the rim: a pendulum. The legs arrive later than the hips; strong ones pull up, light ones kick
const PULL = new Set(['ryuga', 'goro', 'bruno', 'ren', 'riko', 'tetsu', 'zero', 'gin', 'vlad', 'rex', 'akuma', 'absolute']), KICK = new Set(['kai', 'mika', 'kage', 'taro', 'nana', 'noa', 'bit', 'hiro', 'sena', 'jay', 'lola', 'lei', 'astra']);
export function lifeHang(p, b, t, D) {
  const id = p.spec.kin || p.spec.id, e = Math.exp(-1.25 * t), a = Math.sin(7 * t - .8) * e, l = Math.sin(7 * t - 1.7) * e; b[3] -= a * .16; b[33] += l * .4 + .1; b[40] += l * .34 - .06; b[32] += Math.max(0, l) * .22; b[39] += Math.max(0, l) * .16; b[9] += a * .1; b[1] += Math.sin(t * 4.2) * .02; let up = 0;
  if (D > .5) { const k = Math.sin(Math.PI * clamp((t - .16) / (D - .2))); if (PULL.has(id)) { up = k; for (const j of [15, 23]) if (b[j + 1] > .6) b[j + 1] -= .42 * k; b[32] += .22 * k; b[39] += .22 * k; b[12] -= .25 * k; b[9] -= .15 * k; } else if (KICK.has(id)) { b[32] += .42 * k; b[33] += .5 * k; b[39] += .36 * k; b[40] += .42 * k; b[3] -= .2 * k; } else { b[4] += .5 * k; b[7] += .25 * k; b[15] += .3 * k; } }
  return up * .2; // metres the body rises
}
