// Motion: captured cycles and clips (assets/mocap.bin, built by tools/mocap.py) with hand-made PO clips where there is no capture,
// distance-driven stride, inertialised transitions, planted feet, springs. One Anim per Player.
import { gunzipSync } from 'fflate';
import { PN } from './char.js';
import * as PO from './poses.js';
import { clamp, lerp, smooth, angDiff } from './gfx.js';
const TAU = Math.PI * 2, M = {}; let ready = null;

// ---------- data
export function parseMotion(z) {
  if (z[0] === 0x1f && z[1] === 0x8b) z = gunzipSync(z);
  const hl = new DataView(z.buffer, z.byteOffset).getUint32(0, true), h = JSON.parse(new TextDecoder().decode(z.subarray(4, 4 + hl))), raw = z.slice(4 + hl), q = new Int16Array(raw.buffer, 0, raw.length >> 1);
  for (const c of h.clips) { const d = new Float32Array(c.n * PN); for (let k = 0; k < PN; k++) { let a = 0; for (let i = 0; i < c.n; i++) { a += q[c.o + k * c.n + i]; d[i * PN + k] = a * h.q[k]; } } M[c.name] = { ...c, d }; } // delta coded per channel
  for (const k of ['cross', 'spin', 'shoot']) if (M[k]) hand(k).m = (t, out) => samp(M[k], t * M[k].fps, out); // PO.sample users get the capture too
  LOCO = null; return M;
}
export const loadMotion = (url = 'assets/mocap.bin') => ready || (ready = fetch(url).then(r => { if (!r.ok) throw new Error('mocap ' + r.status); return r.arrayBuffer(); }).then(b => parseMotion(new Uint8Array(b))).catch(e => { console.warn(e.message); return M; }));
export const motion = M;
function samp(c, f, out) { // f in frames; loops wrap, the last frame of a loop is one step before the first
  const n = c.n, d = c.d; let i = Math.floor(f), u = f - i, j; if (c.loop) { i = ((i % n) + n) % n; j = (i + 1) % n; } else { if (i >= n - 1) { i = n - 1; u = 0; } else if (i < 0) i = u = 0; j = Math.min(n - 1, i + 1); }
  i *= PN; j *= PN; for (let k = 0; k < PN; k++) out[k] = d[i + k] + (d[j + k] - d[i + k]) * u; return out;
}

// ---------- clips. KEY: seconds of the moment that matters (release, contact, slam, the ball leaving or touching the hand)
export const KEY = { cross: .17, legs: .18, behind: .2, spin: .2, step: .3, hesi: .26, dashOff: .1, dashDef: .08, passChest: .16, passOver: .23, passNoLook: .17, catch: .06, layupR: .56, layupL: .56, alley: .68, rebound: .38, contest: .16, screen: .18, steal: .1, blockSwat: .42, shoot: .56, fade: .56, floater: .42, fall: .42, getup: .7, land: .05,
  skillTaunt: .35, skillFreeze: .32, skillBlink: .27, skillClone: .4, skillRoar: .3, skillWhirl: .22, skillStomp: .3, skillGrab: .21, skillFocus: .43, skillWall: .23, snatch: .17, doublecross: .14, doublecross2: .32, shamgod: .29 };
// clips that turn the whole body: [from, to, turns]. Add an.turn(name, t) to the yaw
export const SPIN = { skillWhirl: [.12, .54, 2], skillClone: [.18, .46, .5] };
// dribble moves: swap = the ball ends in the other hand; hits = when it meets the floor or the other hand
export const DRX = { snatch: { swap: true, hits: [.17] }, doublecross: { swap: false, hits: [.14, .32] }, shamgod: { swap: true, hits: [.15, .29] } };
// take-off and touch-down of the clips that leave the ground, seconds and peak height in metres (MAIN moves player.y)
export const AIR = { layupR: [.27, .84, .75], layupL: [.27, .84, .75], alley: [.16, .8, .95], rebound: [.14, .7, .75], blockSwat: [.1, .72, 1], shoot: [.15, .97, .62], fade: [.15, .97, .62], floater: [.16, .74, .45] };
const hand = n => PO.DR[n] || PO.C[n], len = n => (hand(n) ? PO.len(hand(n)) : 0); // DR first: C.legs is a dunk

// ---------- locomotion table: sets of gaits, per direction, sorted by speed
let LOCO = null; const T1 = new Float32Array(PN), T2 = new Float32Array(PN), T3 = new Float32Array(PN), T4 = new Float32Array(PN), G1 = { s: 0 };
function table() { LOCO = { free: {}, drib: {}, slide: {} }; for (const k in M) { const c = M[k]; if (c.set) (LOCO[c.set][c.dir] || (LOCO[c.set][c.dir] = [])).push(c); } for (const s in LOCO) for (const d in LOCO[s]) LOCO[s][d].sort((a, b) => a.sp - b.sp); }
const add = (o, a, w) => { for (let i = 0; i < PN; i++) o[i] += a[i] * w; };
function gait(list, ph, sp, out) { // pose at stride phase ph (turns), returns metres per stride
  let i = 0; while (i < list.length - 1 && sp > list[i + 1].sp) i++; const a = list[i], b = list[Math.min(i + 1, list.length - 1)], u = a === b ? 0 : clamp((sp - a.sp) / (b.sp - a.sp)); samp(a, ph * a.n, out); let st = a.stride;
  if (u > 0) { samp(b, ph * b.n, T3); for (let k = 0; k < PN; k++) out[k] += (T3[k] - out[k]) * u; st = lerp(st, b.stride, u); }
  const ref = lerp(a.sp, b.sp, u), k = clamp(sp / ref, .35, 1.6), amp = k > 1 ? Math.pow(k, .45) : Math.pow(k, .6); if (Math.abs(amp - 1) > .01) for (const f of [31, 38]) { out[f] = lerp(.12, out[f], 1); out[f + 2] *= amp; out[f + 1] *= k < 1 ? amp : 1; } // longer steps above, shorter below the captured speed
  G1.s = st * amp; return out;
}

const F = [31, 38], cs = new Float32Array(4);
export class Anim {
  constructor(player) {
    this.p = player; this.ph = Math.random(); this.t = Math.random() * 9; this.moving = false; this.last = new Float32Array(PN); this.prev = new Float32Array(PN); this.x0 = new Float32Array(PN); this.v0 = new Float32Array(PN); this.bt = 9; this.bT = .2; this.sw = 0; this.has0 = false;
    this.ax = this.az = this.lx = this.lz = 0; this.vx = this.vz = 0; this.idW = 1; this.rate = 2; this.step = 0;
    this.hs = [0, 1].map(() => ({ x: new Float32Array(3), v: new Float32Array(3), p: [0, 0, 0], w: 0, on: false })); this.lk = [0, 0]; this.lkv = [0, 0]; this.cb = 0; this.cbv = 0;
    this.ft = [0, 1].map(() => ({ on: false, x: 0, z: 0, ox: 0, oz: 0, tx: 0, tz: 0, st: 9, h: 0, init: false })); this.slip = 0; this.plant = true;
  }
  get KEY() { return KEY; } get AIR() { return AIR; }
  dur(name) { const c = M[name]; return c ? (c.n - (c.loop ? 0 : 1)) / c.fps : len(name); }
  clip(name, t, buf) { if (name === 'layupL' && M.layupR) { this.clip('layupR', t, buf); buf.set(PO.mirror(buf)); return buf; } const c = M[name]; if (!this.mvd) this.moving = false; if (c) return samp(c, t * c.fps, buf); const h = hand(name); if (h) { // hips and legs lead, the torso follows, hands arrive on time: no pose-to-pose stops
      PO.sample(h, t, buf); if (h.m) return buf; PO.sample(h, t + .035, T3); PO.sample(h, t + .018, T4); buf.set(T3.subarray(0, 6), 0); buf.set(T3.subarray(31, 45), 31); buf.set(T4.subarray(6, 12), 6); return buf; } buf.set(PO.idle); return buf; }
  // a real fall and a real way up. k: 0 the feet are pulled away, 1 slips and flies up, 2 the short one by hand
  fall(k, t, buf) { const f = ['fallRug', 'fallSlip'][k]; if (!f || !M[f] || !M.getup) return PO.sample(PO.C.fall, t, buf); const a = [.46, .6][k], w = [.68, .74][k], T = 1.72 - w, g = k ? 'getup' : 'getup2'; if (t < w) { this.gu = false; this.clip(f, Math.min(t, a), buf); if (k) buf[0] -= .24 * smooth(.3, .5, t); buf[12] += Math.sin(Math.max(0, t - a) * 14) * .1; } else { if (!this.gu) { this.gu = true; this.switch(.36); } this.clip(g, (t - w) / T * this.dur(g), buf); } return buf; }
  turn(name, t) { const s = SPIN[name]; return s ? smooth(s[0], s[1], t) * s[2] * TAU : 0; }
  has(name) { return !!(M[name] || hand(name)); }

  // full body pose for the current speed. mx (left +), mz (forward +): unit direction in the body frame, sp in m/s
  move(buf, dt, { mx = 0, mz = 0, sp = 0, run = 0, has = false, hand = -1, def = false, u = -1 } = {}) {
    if (!LOCO) table(); this.moving = this.mvd = true; this.t += dt; const p = this.p, s = p.ch.scale, L = Math.hypot(mx, mz) || 1; mx /= L; mz /= L; sp /= s;
    if (dt > 1e-5) { const y = p.ch.yaw, dx = (p.v.x - this.vx) / dt, dz = (p.v.z - this.vz) / dt, k = 1 - Math.exp(-14 * dt); this.vx = p.v.x; this.vz = p.v.z; this.ax += (clamp((dx * Math.cos(y) - dz * Math.sin(y)) / s, -26, 26) - this.ax) * k; this.az += (clamp((dx * Math.sin(y) + dz * Math.cos(y)) / s, -26, 26) - this.az) * k; }
    const fl = has && hand > 0, set = has ? LOCO.drib : def && run < .5 ? LOCO.slide : LOCO.free, rest = has ? M.idleD : def ? M.idleS : M.idleF, base = rest ? samp(rest, this.t * rest.fps, T4) : has ? PO.drib : def ? PO.ready : PO.idle; if (fl) mx = -mx; const w = smooth(.12, 1.1, sp), ph = this.ph + (fl ? .5 : 0); let stride = 1.4;
    if (LOCO.free.F) {
      T2.fill(0); let sum = 0, st = 0; const dirs = [['F', Math.max(0, mz) ** 2], ['B', Math.max(0, -mz) ** 2], ['L', Math.max(0, mx) ** 2], ['R', Math.max(0, -mx) ** 2]];
      for (const [d, k] of dirs) if (k > .02) { let li = set[d] || LOCO.free[d] || LOCO.drib[d] || LOCO.free.F; gait(li, ph, sp, T1); const top = li[li.length - 1].sp; if (has && d === 'F' && LOCO.free.F && sp > top) { const kk = smooth(top, top * 1.35, sp), s0 = G1.s, arm = T1.slice(23, 31), h0 = T1[0]; gait(LOCO.free.F, ph, sp, cs.q || (cs.q = new Float32Array(PN))); for (let i = 0; i < PN; i++) T1[i] += (cs.q[i] - T1[i]) * kk; T1.set(arm, 23); G1.s = lerp(s0, G1.s, kk); } add(T2, T1, k); st += G1.s * k; sum += k; }
      if (sum > 0) { for (let i = 0; i < PN; i++) T2[i] /= sum; stride = st / sum; } buf.set(base); if (w > 0 && sum > 0) PO.mixPose(buf, buf, T2, w);
    } else { // hand-made cycles
      const a = ph * TAU; PO.loco(buf, base, a, mx, mz, sp); if (def && !has && sp > .4 && run < .5) PO.slide(buf, a, mx, mz); if (run > .02) PO.sprint(buf, a, run, has ? -1 : 0); else if (!has && !def && mz > .5) PO.runArms(buf, a, sp / 6); else if (has) PO.runArms(buf, a, sp / 7, 1); stride = lerp(1.1, 2.5, smooth(1, 6.5, sp));
    }
    if (has && LOCO.free.F && run > .3) buf[23] = lerp(buf[23], .34, .5);
    if (fl) buf.set(PO.mirror(buf)); this.ph = (this.ph + dt * Math.min(2.5, Math.max(sp / Math.max(.5, stride), sp > .12 ? .55 * w : 0))) % 1; /* legs have a limit, a dash glides */ this.stride = stride * s; this.idW = 1 - w;
    // balance: the body leans into its acceleration, sinks when it brakes or changes direction
    const ax = this.ax, az = this.az, l = Math.hypot(ax, az), lx = clamp(ax * .011, -.17, .17), lz = clamp(az * .0085, -.14, .13); buf[1] += lx * .75; buf[2] += lz * .7; buf[3] += lz * .7; buf[5] -= lx * .8; buf[6] += lz * .5; buf[8] -= lx * .5; buf[12] -= lz * 1; buf[14] += lx * 1.1; buf[0] -= Math.min(.1, l * .0055);
    // in place: weight shifts from leg to leg, breathing in the shoulders
    const b = this.idW, q = Math.sin(this.t * 1.15), r = Math.sin(this.t * 2.5); if (b > .01) { const g = def || has ? .6 : 1; buf[1] += q * .022 * b * g; buf[5] += q * .035 * b * g; buf[8] -= q * .03 * b * g; buf[4] += Math.sin(this.t * .7) * .05 * b; buf[0] += (r * .005 - Math.abs(q) * .006) * b; if (has) { const c = u >= 0 ? Math.cos(u * TAU) : Math.sin(this.t * 5), i = fl ? -1 : 1; buf[0] += (c * .5 + .5) * .035 * b - .03 * b; buf[6] -= c * .035 * b; buf[8] += (.5 - c * .5) * .05 * b * i; buf[10] += c * .05 * b * i; buf[12] += c * .03 * b; } }
    // dribble cadence locked to the feet: one push per stride when running, ~2 a second standing
    this.rate = sp > .6 ? clamp(sp / Math.max(.5, stride) * (sp / stride < 1.15 ? 2 : 1), 1.35, 2.5) : 1.9; return buf;
  }

  // transitions: remember the visible pose and its speed, let the difference die out (quintic, no velocity jump)
  switch(T = .24) { this.sw = T; }
  blend(out, buf, dt) {
    if (!this.has0) { this.last.set(buf); this.prev.set(buf); this.pd = 1 / 60; this.has0 = true; }
    if (this.sw) { const d = Math.max(this.pd || 1 / 60, 1e-3); for (let i = 0; i < PN; i++) { const x = this.last[i] - buf[i]; let v = (this.last[i] - this.prev[i]) / d; if (v * x > 0) v *= .25; this.x0[i] = x; this.v0[i] = clamp(v, -9, 9); } this.bt = 0; this.bT = this.sw; this.sw = 0; }
    this.bt += dt; const t0 = this.bt, src = buf; if (dt > 1e-5) this.prev.set(this.last);
    if (t0 < this.bT) for (let i = 0; i < PN; i++) out[i] = src[i] + decay(this.x0[i], this.v0[i], t0, this.bT); else if (out !== src) out.set(src);
    if (dt > 1e-5) this.pd = dt; this.last.set(out); return out;
  }

  // after blend: look-at, overlap in chest and free hands, planted feet. look = world point (object with x,y,z) or null
  post(pose, dt, look = null) {
    const p = this.p, c = p.ch, s = c.scale; if (dt < 1e-5) dt = 0; const h = Math.min(dt, 1 / 30);
    // chest and head follow the hips a moment later
    const acc = this.moving ? this.az : 0; this.cbv += ((-acc * .006 - this.cb) * 130 - this.cbv * 13) * h; this.cb = clamp(this.cb + this.cbv * h, -.16, .16); pose[9] += this.cb; pose[12] -= this.cb * .8;
    if (!this.moving && p.pos.y < .02) { this.t += dt; const a = Math.sin(this.t * 1.3), b = Math.sin(this.t * 2.9); pose[0] += b * .005; pose[1] += a * .012; pose[5] += a * .02; pose[8] -= a * .025; pose[7] += Math.sin(this.t * .83) * .04; pose[9] -= b * .022; pose[12] += b * .018; pose[16] += b * .015; pose[24] += b * .015; pose[17] += Math.sin(this.t * 1.9) * .015; pose[25] += Math.cos(this.t * 1.7) * .015; } // held poses breathe
    // look
    let ty = 0, tp = 0; if (look) { const dx = look.x - p.pos.x, dz = look.z - p.pos.z, d = Math.hypot(dx, dz); if (d > .4) { const byw = pose[4] + pose[7] + pose[10], r = angDiff(c.yaw + byw + pose[13], Math.atan2(dx, dz)); if (Math.abs(r) < 2.3) { ty = clamp(r, -1.05, 1.05); tp = clamp(-Math.atan2(look.y - (p.pos.y + 1.62 * s), d) - (pose[3] + pose[6] + pose[9] + pose[12]), -.5, .5) * .7; } } }
    for (const [i, t] of [[0, ty], [1, tp]]) { this.lkv[i] += ((t - this.lk[i]) * 150 - this.lkv[i] * 21) * h; this.lk[i] += this.lkv[i] * h; } pose[13] += this.lk[0] * .8; pose[10] += this.lk[0] * .16; pose[12] += this.lk[1];
    // hands lag and settle
    const k = this.moving ? 420 : 2200, z = this.moving ? 25 : 62; for (const [q, i] of [[0, 15], [1, 23]]) { const o = this.hs[q]; if (!o.on || !dt) { if (!o.on) for (let j = 0; j < 3; j++) { o.x[j] = pose[i + j]; o.v[j] = 0; } o.on = true; } else for (let n = 0; n < 2; n++) for (let j = 0; j < 3; j++) { o.v[j] += ((pose[i + j] - o.x[j]) * k - o.v[j] * z) * h / 2; o.x[j] += o.v[j] * h / 2; if (Math.abs(o.x[j] - pose[i + j]) > .5) { o.x[j] = pose[i + j]; o.v[j] = 0; } } for (let j = 0; j < 3; j++) pose[i + j] = o.x[j]; }
    // a hand never snaps onto the ball or off it: the IK weight set by the player is eased, the last target is kept while it fades
    for (let q = 0; q < 2; q++) { const I = q ? c.ik.R : c.ik.L, o = this.hs[q]; if (I.w > 0) { o.p[0] = I.p.x; o.p[1] = I.p.y; o.p[2] = I.p.z; } o.w += (I.w - o.w) * (1 - Math.exp(-(I.w > o.w ? 30 : 18) * dt)); if (o.w > .01) { I.w = o.w; I.p.set(o.p[0], o.p[1], o.p[2]); } else I.w = 0; }
    this.mvd = false; this.feet(pose, dt); return pose;
  }

  // a foot that is meant to stand stays where it landed; when the body has moved too far it takes a real step
  feet(pose, dt) {
    const p = this.p, c = p.ch, s = c.scale, cy = Math.cos(c.yaw), sy = Math.sin(c.yaw), px = p.pos.x, pz = p.pos.z, ok = this.plant && p.pos.y < .02 && Math.abs(c.pitch || 0) < .02 && Math.abs(c.roll || 0) < .02 && !c.spin, sp = Math.hypot(p.v.x, p.v.z); this.slip = 0;
    for (let q = 0; q < 2; q++) { const f = this.ft[q], o = this.ft[1 - q], i = F[q], sg = q ? -1 : 1, lx = pose[i] * sg * s, lz = pose[i + 2] * s, tx = px + lx * cy + lz * sy, tz = pz - lx * sy + lz * cy;
      if (!ok || !f.init) { f.on = false; f.ox = f.oz = 0; f.tx = tx; f.tz = tz; f.st = 9; f.init = ok; continue; } if (!dt) { this.put(pose, i, sg, tx + f.ox, tz + f.oz, cy, sy, s, px, pz); continue; }
      const vt = Math.hypot(tx - f.tx, tz - f.tz) / dt, y = pose[i + 1]; f.tx = tx; f.tz = tz; if (vt > 25) { f.on = false; f.ox = f.oz = 0; f.st = 9; continue; } f.st += dt;
      const low = y < .055, lim = sp > .6 ? .3 * s : .13 * s; let lift = 0;
      if (f.on) { const ex = f.x - tx, ez = f.z - tz, e = Math.hypot(ex, ez); f.ox = ex; f.oz = ez; if (!low) f.on = false; else if (e > lim && (sp > .6 || o.on || e > .34 * s)) { f.on = false; f.st = 0; f.h = Math.min(.1, .035 + e * .18) * (sp > 2.5 ? .4 : 1); } }
      if (!f.on) { const d = f.st < .22 ? 15 : 11, kk = Math.exp(-d * dt); f.ox *= kk; f.oz *= kk; if (f.st < .2) lift = Math.sin(f.st / .2 * Math.PI) * f.h; if (low && f.st > .19 && vt < (sp > .6 ? 1.5 : .8)) { f.on = true; f.x = tx + f.ox; f.z = tz + f.oz; } }
      this.put(pose, i, sg, tx + f.ox, tz + f.oz, cy, sy, s, px, pz); pose[i + 1] += lift; if (lift > .01) pose[i + 3] += lift * 3;
    }
    // legs never overreach: the pelvis gives way instead of the foot leaving the floor
    if (ok) { let drop = 0; for (let q = 0; q < 2; q++) if (this.ft[q].on) { const i = F[q], dx = pose[i] * (q ? -1 : 1) - pose[1] - (q ? -.09 : .09), dz = pose[i + 2] - pose[2], hh = .98 + pose[0] - .084 - pose[i + 1] - Math.sin(Math.max(0, Math.min(1.2, pose[i + 3]))) * .075, r2 = .885 * .885 - dx * dx - dz * dz; if (r2 > .1) drop = Math.max(drop, hh - Math.sqrt(r2)); } this.dr = lerp(this.dr || 0, clamp(drop, 0, .16), 1 - Math.exp(-25 * dt)); pose[0] -= this.dr; }
  }
  put(pose, i, sg, x, z, cy, sy, s, px, pz) { const dx = x - px, dz = z - pz; pose[i] = (dx * cy - dz * sy) / s * sg; pose[i + 2] = (dx * sy + dz * cy) / s; }
}
function decay(x0, v0, t, T) { // quintic from (x0, v0, 0) to rest at T
  if (Math.abs(x0) < 1e-5 && Math.abs(v0) < 1e-4) return 0; if (x0 * v0 < 0) T = Math.min(T, Math.max(.06, -5 * x0 / v0)); if (t >= T) return 0; const a0 = x0 * v0 < 0 ? Math.max(0, (-8 * Math.abs(v0) * T - 20 * Math.abs(x0)) / (T * T)) * Math.sign(x0) : 0, T2 = T * T, T3 = T2 * T;
  const A = -(a0 * T2 + 6 * v0 * T + 12 * x0) / (2 * T3 * T2), B = (3 * a0 * T2 + 16 * v0 * T + 30 * x0) / (2 * T2 * T2), C = -(3 * a0 * T2 + 12 * v0 * T + 20 * x0) / (2 * T3); return (((((A * t + B) * t + C) * t + a0 / 2) * t) + v0) * t + x0;
}

// ---------- dribble ball: body-frame path for phase u 0..1 (0 and 1 in the hand, .5 on the floor). Pushed down fast, comes up, rides the palm
// out.y is the height of the ball centre in metres for a body of scale s, out.k = 1 while the palm holds it
export function dribBall(u, s, r, out, top = .98, low = 0) {
  const T = (top - low * .35) * s, a = .2; out.k = 0; if (u < a) { const q = u / a; out.y = T - (1 - Math.cos(q * Math.PI / 2)) * .12 * s; out.k = 1; } else if (u < .5) { const q = (u - a) / (.5 - a); out.y = lerp(T - .12 * s, r, .72 * q + .28 * q * q); } else if (u < .84) { const q = (u - .5) / .34; out.y = lerp(r, T - .06 * s, 1.42 * q - .42 * q * q); } else { const q = (u - .84) / .16; out.y = T - .06 * s * (1 - q) ** 2; out.k = 1; } return out;
}
