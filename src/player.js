// A fighter on court: movement, animation states, dribble. Input comes from a controller object {mx,mz}
import { Char, PN } from './char.js';
import * as PO from './poses.js';
import { S, V, clamp, damp, lerp, smooth, d2, dir2 } from './core.js';
import { angDiff, rand } from './gfx.js';
import { COURT, BALL_R, RIM } from './const.js';
import { hoop } from './court.js';
const GRIP = .45;
import { A } from './audio.js';
import { spdC } from './rules.js';
import { burst } from './fx.js';
import { NONE, UP, roleOf } from './roles.js';
import { lifeMove, lifeAir, lifeHang } from './life.js';
import { Anim, KEY, AIR, dribBall } from './anim.js';

// d: seconds, v: dash speed, b: seconds of speed boost afterwards
export const MOVES = { cross: { d: .3, v: 7.4, b: .35 }, legs: { d: .32, v: 2.2, b: .3 }, behind: { d: .34, v: 7, b: .4 }, spin: { d: .42, v: 7.2, b: .4 }, step: { d: .4, v: 7.8, b: 0 }, hesi: { d: .36, v: 8.6, b: .75 }, snatch: { d: .4, v: 7.8, b: .1 }, doublecross: { d: .44, v: 6.6, b: .45 }, shamgod: { d: .44, v: 7.4, b: .5 } };
const DRD = { cross: .34, legs: .36, behind: .38, spin: .46, step: .46, hesi: .4, snatch: .44, doublecross: .48, shamgod: .48 };
const FXT = ['assist', 'skT', 'slowT', 'fooled', 'ram', 'safe', 'focus', 'wall', 'haste', 'mega', 'beast', 'beat', 'mag', 'hop', 'parry', 'fly', 'lock', 'curse', 'cold', 'slip'];
const mvb = new Float32Array(PN), buf = new Float32Array(PN), HOOP = V(0, 0, 0), tv = V(), tv2 = V(), tv3 = V(), db = {}, SIDE = (yaw, a) => Math.cos(yaw - a) >= 0 ? 1 : -1; // which way the left hand is, seen from the ring
const TOP = 7.4, GRIPA = 32; // metres a second, metres a second squared
const FLY = new Set(['dunk', 'hang', 'shoot', 'block']);
export class Player {
  constructor(spec, alt, o) {
    this.ch = new Char(spec, alt, o); this.ch.game = true; this.an = new Anim(this); this.sk = spec.st; this.up = NONE; this.R = roleOf(spec.id).p; this.hot = 0; this.fl = 0; this.flowT = 0; this.assist = 0; this.team = 0; this.mates = []; this.opps = []; this.dashN = this.dashM = 2; this.catchT = 0; this.spec = this.ch.spec; this.v = V(); this.mx = 0; this.mz = 0; this.state = 'move'; this.st = 0; this.has = false; this.hand = -1; this.dph = 0; this.ph = 0;
    this.calm(); this.skT = this.skM = 1; this.cdF = 0; this.cdS = 0; this.cdJ = 0; this.combo = 0; this.comboT = 0; this.y = 0; this.lift = 0; this.lag = 0; this.exposed = 0;
    this.en = 1; this.wind = 1; this.pk = {}; this.sprint = false; this.boost = 0; this.sep = 0; this.kind = 'cross'; this.runK = 0; this.ai = null; this.cine = null; this.stat = { pts: 0, dunk: 0, three: 0, ankle: 0, block: 0, steal: 0, perfect: 0, ult: 0, best: 0 };
  }
  get pos() { return this.ch.pos; }
  set(state, fade = .1) { this.an.switch(clamp(fade * 1.8, .08, .3)); if (state !== 'skill') this.vault = null; this.state = state; this.st = 0; }
  tune() { const s = this.sk; this.spd = (3.5 + s.spd * .75 + this.R.spd * .8) * UP.spd.v(this.up.spd); this.dashM = this.dashN = this.up.dash >= 5 ? 3 : 2; this.dashR = UP.dash.rate(this.up.dash) / lerp(3.2, 1.9, clamp(s.dash || 0)); this.stam = this.R.sprint * UP.spd.stam(this.up.spd); }
  calm() { this.slowT = this.fooled = this.ram = this.safe = this.focus = this.wall = this.haste = this.mega = this.beast = this.frozen = this.hop = this.parry = this.fly = this.lock = this.curse = this.cold = this.slip = this.float = 0; this.ric = this.spot = null; this.vault = null; this.ch.sil(0); } // skill effects end with the possession
  busy() { return this.state !== 'move'; }
  airborne() { return this.state === 'block' && this.st > .13 && this.st < .62; }
  place(x, z, yaw) { this.grabK = null; this.pos.set(x, 0, z); this.v.set(0, 0, 0); this.ch.yaw = yaw; this.ch.pitch = this.ch.roll = 0; this.ch.sq = 1; this.y = 0; this.state = 'move'; this.st = 0; this.catchT = 0; this.lag = 0; this.exposed = 0; this.combo = 0; this.boost = this.sep = 0; this.en = 1; this.wind = 1; this.runK = 0; this.ch.last.copy(this.pos); }
  // cinematic animation: play clip or hold pose, driven by the director
  act(clip, { rate = 1, fade = .08, from = 0, hold = false } = {}) { this.grabK = null; this.an.switch(Math.max(.02, fade * 1.6)); this.cine = { clip, t: from, rate, hold }; }
  dribPos(out) { // where a dribbled ball sits, world space
    const s = this.ch.scale, y = this.ch.yaw, side = this.hand * (.4 - this.runK * .04) * s, f = (.4 + this.runK * .42) * s; out.set(this.pos.x + Math.cos(y) * side + Math.sin(y) * f, 0, this.pos.z - Math.sin(y) * side + Math.cos(y) * f);
    const hy = dribBall(this.dph, s, BALL_R, db); out.y = hy.y; return out;
  }
  rise(dt) { // lifted off the floor by wings or by somebody else's will, on top of whatever the body does
    if (this.float > 0) this.float -= dt; const up = this.cine || ['fall', 'hang', 'dunk'].includes(this.state) ? 0 : this.float > 0 ? 1.25 + Math.sin(this.float * 4 + this.n) * .15 : this.fly > 0 && this.state !== 'shoot' ? 1.75 : 0; this.lift = up || this.lift > .01 ? damp(this.lift, up, up ? 5 : 9, dt) : 0; if (this.lift > .01 && !this.cine) this.pos.y = this.y + this.lift; }
  update(dt, rdt, foe, ball) {
    if (this.frozen > 0) { this.frozen -= dt; if (!this.cine) this.ch.sil(this.frozen > 0 ? .5 : 0, this.float > 0 ? '#a06aff' : '#93a4c8'); this.rise(dt); if (this.float > 0 && !this.cine) this.ch.yaw += dt * 1.4; if (!this.cine && this.state !== 'dunk' && this.state !== 'hang') { this.ch.solve(); return; } } // his time stands still
    const c = this.ch; this.st += dt * (this.state === 'fall' ? this.upR || 1 : 1); this.catchT -= dt; this.dashN = Math.min(this.dashM, this.dashN + dt * this.dashR * (this.dashK || 1)); for (const k of FXT) if (this[k] > 0) this[k] -= dt; this.cdF -= dt; this.cdS -= dt; this.cdJ -= dt; this.lag -= dt; this.exposed -= dt; this.comboT -= dt; this.boost -= dt; this.sep -= dt; if (this.comboT < 0) this.combo = 0;
    let sq = 1; c.ik.L.w = c.ik.R.w = 0;
    if (this.cine) { this.cine.t += dt * this.cine.rate; if (this.cine.clip instanceof Float32Array) buf.set(this.cine.clip); else PO.sample(this.cine.clip, this.cine.t, buf); }
    else {
      if (this.lastF === undefined || (this.windT = Math.max(0, (this.windT || 0) - dt)) <= 0) this.wind = clamp(this.wind + dt * (this.has ? (this.run ? .07 : .14) : .3) * (this.flowT > 0 ? 1.6 : 1)); // breath for dribbling comes back between moves
      const ox = this.v.x, oz = this.v.z; const go = this.state === 'move' && Math.hypot(this.mx, this.mz) > .5, run = this.sprint && go && this.en > 0 && !this.tired; this.run = run; this.en = clamp(this.en + dt * (run ? -.2 * this.stam : go ? .16 : .3)); if (this.en <= 0) this.tired = true; else if (this.en > .3) this.tired = false; this.runK = damp(this.runK, run ? 1 : 0, 8, dt); let max = this.spd * (this.has ? .94 : 1) * (run ? 1.46 : 1) * (this.boost > 0 ? 1.22 : 1) * (this.haste > 0 ? 1.16 : 1) * (this.flowT > 0 ? UP.flow.v(this.up.flow) : 1) * spdC(this), ax = 0, az = 0; max = Math.min(max, TOP * (this.cSpd || 1)) * (this.slowT > 0 ? .2 : 1);
      const st = this.state;
      if (st === 'move') { const l = Math.hypot(this.mx, this.mz), k = l > 1 ? 1 / l : 1; if (this.lag > 0) max *= .35; ax = this.mx * k * max; az = this.mz * k * max; const acc = (run ? 6 : 9) * (this.slip > 0 ? .13 : 1); let dx = damp(this.v.x, ax, acc, dt) - this.v.x, dz = damp(this.v.z, az, acc, dt) - this.v.z; const q = Math.hypot(dx, dz), lim = GRIPA * dt; if (q > lim && q > 0) { dx *= lim / q; dz *= lim / q; } this.v.x += dx; this.v.z += dz; } // shoes grip only so much: no turning on the spot at full speed
      else if (st === 'feint') { const m = MOVES[this.kind], k = this.kind === 'hesi' ? smooth(.2, .3, this.st) : 1 - smooth(m.d * .55, m.d, this.st), c0 = this.kind === 'hesi' ? .15 * (1 - k) : 1 - k; this.v.x = this.fx * m.v * k + this.mx * this.spd * c0; this.v.z = this.fz * m.v * k + this.mz * this.spd * c0; if (this.st > m.d) { this.boost = m.b; this.set('move', .1); } }
      else if (st === 'dash') { const D = this.ram > 0 ? .42 : .26, k = 1 - smooth(D * .55, D, this.st), v = (this.ram > 0 ? 12 : 10.5) * UP.dash.len(this.up.dash) + (this.sk.dash || 0) * 2; this.v.x = this.fx * v * k + this.mx * this.spd * 1.3 * (1 - k); this.v.z = this.fz * v * k + this.mz * this.spd * 1.3 * (1 - k); if (this.st > D) { this.boost = .45; this.set('move', .1); } }
      else if (st === 'pass') { this.v.multiplyScalar(Math.exp(-4 * dt)); if (this.st > .42) this.set('move', .14); }
      else if (st === 'steal') { const k = this.st < .16 ? 1 : 0; this.v.x = damp(this.v.x, this.fx * 9 * k, 30, dt); this.v.z = damp(this.v.z, this.fz * 9 * k, 30, dt); if (this.st > .5) this.set('move', .15); }
      else if (st === 'dunk' || st === 'hang' || st === 'shoot') { if (st === 'shoot') { if (this.drive > 0 && this.st < .62) { const d = Math.hypot(this.pos.x, this.pos.z) || 1, w = d > 1 ? this.drive : 0; this.v.x = damp(this.v.x, -this.pos.x / d * w, 9, dt); this.v.z = damp(this.v.z, -this.pos.z / d * w, 9, dt); } else this.v.multiplyScalar(Math.exp(-5 * dt)); } else this.v.set(0, 0, 0); }
      else if (st === 'grab') { const k = this.st < .24 ? 1 : 0; this.v.x = this.fx * this.reach * k; this.v.z = this.fz * this.reach * k; }
      else if (st === 'block') { if (this.st < .3) { this.v.x = damp(this.v.x, this.fx || 0, 14, dt); this.v.z = damp(this.v.z, this.fz || 0, 14, dt); } else this.v.multiplyScalar(Math.exp(-3 * dt)); if (this.st > .95) this.set('move', .15); }
      else this.v.multiplyScalar(Math.exp(-7 * dt));
      if (st !== 'dunk' && st !== 'hang') { this.pos.x = clamp(this.pos.x + this.v.x * dt, -COURT.hw + .3, COURT.hw - .3); this.pos.z = clamp(this.pos.z + this.v.z * dt, COURT.z0 + .5, COURT.z1 - .4); }
      // squeak on hard turns
      const turn = Math.hypot(this.v.x - ox, this.v.z - oz); if (turn > 42 * dt && st === 'move' && dt > 0 && Math.random() < 6 * dt) A.sfx('squeak', { v: .3, rate: rand(.9, 1.15) });
      const sp = Math.hypot(this.v.x, this.v.z); this.ph += dt * (3 + sp * 2.05); const toHoop = Math.atan2(-this.pos.x, -this.pos.z);
      // facing
      if (st === 'move') { let want; if (this.has) { want = toHoop; if (sp > 1.2 && (this.run || sp > 3.6 || Math.hypot(this.pos.x, this.pos.z) > 9.5)) want = Math.atan2(this.v.x, this.v.z); else if (sp > 1.2) { const mv = Math.atan2(this.v.x, this.v.z); want = toHoop + clamp(angDiff(toHoop, mv), -1.9, 1.9) * .8; } } else { want = foe ? (foe.has || S.loose !== true ? Math.atan2(foe.pos.x - this.pos.x, foe.pos.z - this.pos.z) : Math.atan2(ball.pos.x - this.pos.x, ball.pos.z - this.pos.z)) : toHoop;
          // nobody runs sideways: a slow step keeps the chest to the ball, a run turns the body where it goes and only the head looks back
          const near = foe && (foe.has || foe.state === 'shoot') && Math.hypot(foe.pos.x - this.pos.x, foe.pos.z - this.pos.z) < 3.2; if (sp > (near ? 3.4 : 2)) this.fwd = true; else if (sp < (near ? 2.6 : 1.4)) this.fwd = false; if (this.fwd) want = Math.atan2(this.v.x, this.v.z); }
        c.yaw += angDiff(c.yaw, want) * (1 - Math.exp(-(this.fwd && !this.has ? 13 : 11) * dt)); }
      if (st === 'dash' && !this.has && this.st < .2) c.yaw += angDiff(c.yaw, Math.atan2(this.fx, this.fz)) * (1 - Math.exp(-18 * dt));
      const fx = Math.sin(c.yaw), fz = Math.cos(c.yaw), mz = sp > .1 ? (this.v.x * fx + this.v.z * fz) / sp : 0, mx = sp > .1 ? (this.v.x * fz - this.v.z * fx) / sp : 0;
      if (st === 'move' || st === 'feint' || st === 'dash') {
        const def = !this.has && foe && (foe.has || foe.state === 'shoot') && Math.hypot(foe.pos.x - this.pos.x, foe.pos.z - this.pos.z) < 5; this.an.move(buf, dt, { mx, mz, sp, run: this.runK, has: this.has, hand: this.hand, def }); lifeMove(this, buf, dt, { mx, mz, sp, def, foe, ball });
        if (st === 'dash') { this.an.clip(this.has ? 'dashOff' : 'dashDef', this.st, mvb); if (this.has && this.hand > 0) mvb.set(PO.mirror(mvb)); PO.mixPose(buf, buf, mvb, Math.min(1, Math.sin(clamp(this.st / .28) * Math.PI) * 1.5)); }
        if (this.has) { this.dph += dt * (st === 'feint' ? 1 / MOVES[this.kind].d : this.an.rate || 1.9 + sp * .1); if (this.dph >= 1) this.dph -= 1; const was = this._b; this._b = this.dph > .5; if (this._b && !was) { A.sfx('bounce', { v: .55, rate: rand(.95, 1.06) }); if (sp > 3) burst('dust', tv.set(ball.pos.x, .03, ball.pos.z), { n: 2, spd: .8, size: .16, life: .3 }); } this.dribPos(tv); const H = this.hand < 0 ? c.ik.R : c.ik.L, s = c.scale; tv2.copy(tv); tv2.y = Math.max(tv.y + .15 * s, .8 * s); c.toBody(tv2, H.p); H.w = st === 'feint' ? .5 : .95; }
        if (st === 'feint') { const m = MOVES[this.kind], u = clamp(this.st / m.d), cl = PO.DR[this.kind]; if (cl) { PO.sample(cl, u * DRD[this.kind], mvb); if (this.from0 > 0) mvb.set(PO.mirror(mvb)); PO.mixPose(buf, buf, mvb, Math.min(1, Math.sin(u * Math.PI) * 1.6)); } else buf[0] -= Math.sin(u * Math.PI) * .16; buf[8] -= mx * .4 * Math.sin(u * Math.PI); if (this.kind === 'spin') c.yaw = this.y0 + PO.E.io(u) * Math.PI * 2 * this.fs; }
      } else if (st === 'shoot') { const t = Math.min(this.st, this.rel ? 9 : .5) + 0; if (!this.rel && this.st > .5) this.st = Math.min(this.st, 1.05); this.ct = this.rel ? this.relClip + (this.st - this.relSt) : Math.min(this.st, .5); PO.sample(this.clip, this.ct, buf); const u = clamp((this.ct - .15) / .82); this.y = 4 * u * (1 - u) * .62; const yw = toHoop; c.yaw += angDiff(c.yaw, yw) * (1 - Math.exp(-16 * dt)); if (this.rel && this.ct > 1.35) this.set('move', .15); }
      else if (st === 'pass') { this.an.clip(this.pk || 'passChest', this.st, buf); if (this.pk !== 'passNoLook') c.yaw += angDiff(c.yaw, this.pdir) * (1 - Math.exp(-22 * dt)); }
      else if (st === 'pump') { PO.sample(PO.C.shoot, this.st < .26 ? this.st : Math.max(0, .52 - this.st), buf); if (this.st > .5) this.set('move', .1); }
      else if (st === 'dunk') this.dunkPose(dt, toHoop);
      else if (st === 'hang') { buf.set(this.hangP || PO.hang); const sw = Math.sin(this.st * 7) * Math.exp(-this.st * 1.3); c.pitch = -.34 * sw; this.gUp = lifeHang(this, buf, this.st, this.hangD); if (this.st > this.hangD) { this.y = Math.max(0, this.y - (this.st - this.hangD) * 9 * dt * 3); c.pitch = damp(c.pitch, 0, 10, dt); if (this.y <= 0) { this.set('land', .06); A.sfx('land'); burst('dust', this.pos, { n: 8, spd: 2, size: .35 }); } } }
      else if (st === 'land') { this.an.clip(this.hard ? 'landHard' : 'landSoft', this.st, buf); c.pitch = 0; if (this.st > (this.hard ? .56 : .28)) { this.hard = false; this.set('move', .2); } }
      else if (st === 'block') { this.an.clip(this.swat ? 'swat' : 'block', this.swat ? this.st - this.swat : this.st, buf); const u = clamp((this.st - .1) / .56); lifeAir(this, buf, u, .8); this.y = 4 * u * (1 - u) * 1.05; }
      else if (st === 'steal') this.an.clip('steal', this.st, buf);
      else if (st === 'wind') { PO.sample(PO.C.wind, this.st, buf); }
      else if (st === 'fall') { this.an.fall(this.fallK || 0, this.st, buf); if (!this.fallK) buf[0] += .115 * smooth(.3, .4, this.st) * (1 - smooth(.68, .84, this.st)); if (this.st > 1.72) this.set('move', .15); }
      else if (st === 'skill' || st === 'grab') { const n = st === 'grab' ? 'skillGrab' : this.skClip; if (this.st - dt <= 0) this.y0 = c.yaw; this.an.clip(n, this.st, buf); c.yaw = this.y0 + this.an.turn(n, this.st); const o = st === 'skill' && this.vault; if (o) { const u = clamp(this.st / o.d), k = smooth(0, 1, u) * .5 + u * .5; this.pos.x = lerp(o.x0, o.x1, k); this.pos.z = lerp(o.z0, o.z1, k); this.y = 4 * u * (1 - u) * 1.75; c.pitch = PO.E.io(clamp((u - .08) / .84)) * Math.PI * 2; if (u >= 1) { this.vault = null; this.y = 0; c.pitch = 0; this.v.set(this.mx, 0, this.mz).multiplyScalar(this.spd); } } if (this.st > (st === 'grab' ? .42 : this.skD)) this.set('move', .14); }
      else if (st === 'emote') { if (this.emote instanceof Float32Array) buf.set(this.emote); else PO.sample(this.emote, this.st, buf); if (this.st > this.emD) this.set('move', .2); }
      this.pos.y = this.y; if (!FLY.has(st) && !this.vault) { if (this.y > 0) this.y = Math.max(0, this.y - 6 * dt); if (c.pitch) { c.pitch = Math.atan2(Math.sin(c.pitch), Math.cos(c.pitch)); c.pitch = Math.abs(c.pitch) < .01 ? 0 : damp(c.pitch, 0, 14, dt); } } // whatever cut a jump or a flip short, he comes down and straightens up
      this.rise(dt); if (this.lift > .25 && (st === 'move' || st === 'feint')) { const k = Math.min(1, this.lift), P = PO.skyHold; for (let i = 0; i < buf.length; i++) buf[i] = lerp(buf[i], P[i], k * (this.has ? .8 : .5)); }
    }
    if (this.grabK && (this.cine || (this.state === 'hang' && this.st <= this.hangD))) this.grabRim(dt); else { this.grabK = null; c.ik.L.d = c.ik.R.d = null; }
    if (!this.cine && this.state === 'dunk') this.reachRim(this.dk);
    if (!this.grabK && this.state !== 'hang') c.grip[0] = c.grip[1] = GRIP; this.an.plant = !this.cine; this.an.blend(c.pose, buf, dt); this.an.post(c.pose, dt, this.cine ? null : this.has ? (foe && this.state === 'move' && this.runK < .4 ? foe.ch.headPos(look) : null) : this.state === 'fall' ? null : ball.pos); c.solve(); if (this.has && S.mode !== 'cine' && (this.cine || this.state === 'skill' && !this.vault)) c.carry(dt); else if (c._c) c._c.t = 0;
  }
  // hanging on the rim: hands hold the iron (it bends under the weight), the body hangs from the hands
  hold(kind) { this.grabK = kind; this.grabT = 0; this.gUp = 0; this.gA = clamp(Math.atan2(this.pos.x, this.pos.z), -1.3, 1.3); }
  grabRim(dt) {
    const c = this.ch, s = c.scale, el = this.grabK === 'elbow', two = this.grabK === 'two', R = c.h.dir.R, L = (R.la + R.lb) * s; hoop.hangY(el ? .35 : .62); this.grabT += dt; const g = tv2.set(0, 0, 0);
    for (const q of two ? [1, -1] : [-1]) { const a = this.gA + (two ? .62 * q * SIDE(c.yaw, this.gA) : 0), p = hoop.rimAt(a, el ? .05 : RIM.r, tv); if (el) p.y -= .11; else { const I = q > 0 ? c.ik.L : c.ik.R, hl = R.hl * s * .92, d = I.dw = (I.dw || V()).set(-Math.sin(a) * .28, .96, -Math.cos(a) * .28), n = I.nw = (I.nw || V()).set(-Math.sin(a) * .96, -.28, -Math.cos(a) * .96); p.addScaledVector(d, -hl).addScaledVector(n, -.03 * s); } g.addScaledVector(p, two ? .5 : 1); const I = q > 0 ? c.ik.L : c.ik.R; I.world = I.world || V(); I.world.copy(p); I.w = 1; }
    // shoulders under the hands
    const sh = c.shoulder(-1, tv3); if (two) sh.add(c.shoulder(1, tv)).multiplyScalar(.5); const out = el ? .27 : .13, dy = el ? .04 * s : L * (two ? .9 : .95) - (this.gUp || 0) * 1.6, k = this.grabT < .02 ? .55 : 1 - Math.exp(-22 * dt);
    this.pos.x += (g.x + Math.sin(this.gA) * out - sh.x) * k; this.pos.z += (g.z + Math.cos(this.gA) * out - sh.z) * k; this.y += (g.y - dy - sh.y) * k; this.pos.y = this.y;
    if (el) { const P = buf; P[23] = .1; P[26] = .1; P[27] = 1; P[28] = .1; }
    for (const I of [c.ik.L, c.ik.R]) if (I.w) { c.toBody(I.world, I.p); if (!el) { I.d = c.dirBody(I.dw, I.db = I.db || V()); I.n = c.dirBody(I.nw, I.nb = I.nb || V()); } } c.grip[1] = el ? .8 : 1.5; if (two) c.grip[0] = 1.5;
  }
  // the last part of a dunk: the ball hand goes over the iron and down through the ring
  reachRim(d) {
    const w = smooth(.6, .69, d.u); if (w <= 0) return; const c = this.ch, v = smooth(.69, PO.SLAM, d.u), a = clamp(Math.atan2(this.pos.x, this.pos.z), -1.3, 1.3); if (d.df.hang) return;
    for (const q of d.df.two ? [1, -1] : [-1]) { const I = q > 0 ? c.ik.L : c.ik.R, r = lerp(.13, RIM.r - .03, v), o = d.df.two ? .11 * q * SIDE(c.yaw, a) : 0; tv.set(Math.sin(a) * r + Math.cos(a) * o, RIM.y + lerp(.3, .07, v), Math.cos(a) * r - Math.sin(a) * o); c.toBody(tv, I.p); I.w = w; }
  }
  dunkPose(dt, toHoop) {
    const c = this.ch, d = this.dk; d.u += dt / d.dur; const u = d.u; this.an.clip(d.name || 'tomahawk', Math.min(u, .999), buf); if (!d.df.flip) lifeAir(this, buf, clamp((u - .12) / .52), d.name === 'jumpman' ? .35 : 1);
    const k = smooth(.08, PO.SLAM - .03, u), s = c.scale, slamY = 3.2 - (d.df.lift ? 2.18 : 2) * s + (d.df.lift || 0); this.pos.x = lerp(d.x0, d.x1, k); this.pos.z = lerp(d.z0, d.z1, k);
    const a = clamp((u - .1) / (.5 - .1)); this.y = u < .5 ? (d.peak) * (1 - (1 - a) ** 2) : lerp(d.peak, slamY, smooth(.5, PO.SLAM, u)); if (u < .1) this.y = 0;
    let yw = Math.atan2(d.x1 - d.x0, d.z1 - d.z0); if (d.d < .5) yw = toHoop; c.yaw += angDiff(c.yaw, yw) * .3; c.spin = 0; c.pitch = 0;
    if (d.df.spin) c.yaw = yw - PO.E.io(clamp((u - .14) / .46)) * Math.PI * 2 * d.df.spin; if (d.df.flip) c.pitch = PO.E.io(clamp((u - .15) / .4)) * Math.PI * 2 * d.df.flip;
  }
}
const look = V();
