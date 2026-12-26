// Shared mutable state: time control, camera director, helpers
import { V, camBase, fx, clamp, damp, lerp, smooth, aspect, focusPost } from './gfx.js';
import { A } from './audio.js';
export const S = { mode: 'boot', ts: 1, slowS: 1, slowT: 0, stopT: 0, t: 0, hero: null, rival: null, cam: null, camT: 0, auto: false };
export function slow(scale, dur, snd = true) { S.slowS = scale; S.slowT = dur; S.ts = scale; if (snd && dur > .18) { A.lowpass(420 + scale * 2200, .06); A.rate(lerp(.62, 1, scale), .08); S.slowSnd = true; } }
export function hitstop(d) { S.stopT = Math.max(S.stopT, d); }
export function timeStep(rdt) {
  if (S.stopT > 0) { S.stopT -= rdt; return 0; }
  if (S.slowT > 0) { S.slowT -= rdt; S.ts = S.slowS; if (S.slowT <= 0 && S.slowSnd) { S.slowSnd = false; A.lowpass(20000, .18); A.rate(1, .15); } } else S.ts = damp(S.ts, 1, 16, rdt);
  return rdt * S.ts;
}
export function clearTime() { fx.greyTo = 0; S.slowT = 0; S.stopT = 0; S.ts = 1; if (S.slowSnd) { S.slowSnd = false; A.lowpass(20000, .1); A.rate(1, .1); } }
export const portrait = () => aspect < 1;
// wide shots need more room on a tall phone screen: k multiplies camera distance
export const fit = () => (aspect < 1 ? 1.42 : 1);
// camera override: fn(t, dt) mutates camBase and returns false when done
export function shot(fn, dur = 1e9) { S.cam = fn; S.camT = 0; S.camD = dur; }
export function camSet(p, l, fov = 50, roll = 0) { camBase.pos.copy(p); camBase.look.copy(l); camBase.fov = fov * (aspect < 1 ? 1.12 : 1); camBase.roll = roll; }
export function runCam(rdt, dt) { if (!S.cam) return false; S.camT += rdt; if (S.camT > S.camD) { S.cam = null; return false; } S.cam(S.camT, dt); return true; }
export const kick = (shake, chroma = 0, zoom = 0, lines = 0) => { fx.shake = Math.max(fx.shake, shake); fx.chroma = Math.max(fx.chroma, chroma); fx.zoom = Math.max(fx.zoom, zoom); fx.lines = Math.max(fx.lines, lines); };
export const dir2 = (a, b, out = V()) => { out.set(b.x - a.x, 0, b.z - a.z); const l = out.length() || 1e-5; return out.multiplyScalar(1 / l); };
export const d2 = (a, b) => Math.hypot(a.x - b.x, a.z - b.z);
export { V, camBase, fx, clamp, damp, lerp, smooth, focusPost };
