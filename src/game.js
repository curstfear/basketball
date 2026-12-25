// Match rules, ball physics, shots, steals, blocks, dunks, rival brain
import { S, V, slow, hitstop, kick, clamp, damp, lerp, smooth, d2, dir2, shot, camSet, fit, portrait, fx, focusPost, clearTime } from './core.js';
import { rand, pick, ink, inkHit, flash, setVoid, inVoid, camera, camBase, angDiff } from './gfx.js';
import * as THREE from 'three';
import * as PO from './poses.js';
import { Player, MOVES } from './player.js';
import { RIM, BOARD, COURT, BALL_R } from './const.js';
import { ball, Trail, burst, ring, crack, bolt, pillar, word, sfxText, clearFx } from './fx.js';
import { hoop, court, setTheme } from './court.js';
import { A } from './audio.js';
import { ui } from './ui.js';
import { Rec } from './edit.js';
import { ultimate, Cine } from './cine.js';

const HOOP = V(0, RIM.y, 0), G = 12.5, tv = V(), tw = V(), tx = V();
export const TARGET = 11;
export const B = { st: 'held', v: V(), who: null, make: false, t: 0, hit: false, through: false, pts: 2, live: true };
export let M = null; let btrail, eyeT;
const col = p => p.spec.c2, acol = p => p.spec.aura;

export function startMatch(heroSpec, rivalSpec, rung) {
  endMatch(); const alt = heroSpec.id === rivalSpec.id; const hero = new Player(heroSpec), rival = new Player(rivalSpec, alt);
  hero.foe = rival; rival.foe = hero; S.hero = hero; S.rival = rival; const diff = clamp(.16 + rung * .2, 0, 1);
  M = { hero, rival, diff, score: [0, 0], clock: 20, att: null, flip: 0, live: false, wait: 0, over: false, t: 0, seq: [], poss: 0, rung, best: null, hints: new Set(), lastDunk: '', combo: 0, press: null, ai: {} };
  btrail ||= new Trail({ color: '#ffffff', color2: '#ffffff', width: .16, n: 26, add: false }); eyeT ||= [new Trail({ color: '#fff', color2: '#fff', width: .035, n: 22, add: true }), new Trail({ color: '#fff', color2: '#fff', width: .035, n: 22, add: true })];
  ui.hud.fighters(heroSpec, rival.spec, TARGET); ui.hud.score(0, 0); ui.hud.zone(0, 0); Rec.reset(); ball.visible = true; hoop.reset(); S.mode = 'play'; intro();
}
export function endMatch() { if (!M) return; M.hero.ch.dispose(); M.rival.ch.dispose(); M = null; S.hero = S.rival = null; S.cam = null; Cine.stop(); clearFx(); setVoid(null); clearTime(); btrail?.clear(); eyeT?.forEach(t => t.clear()); ball.setGlow(null, 0); }
const later = (d, f) => M.seq.push({ d, f });

function intro() {
  const { hero: h, rival: r } = M; M.att = h; court.flip?.(0); h.place(0, 11.2, Math.PI); r.place(0, 8.8, 0); give(h); M.live = false; h.act(PO.point); r.act(r.spec.id === 'ryuga' ? PO.cross : PO.roar); r.ch.face(1);
  A.sfx('whistle', { v: .5, delay: 1.9 });
  // face-off: rival, hero, then the drop to gameplay camera
  shot(t => { if (t < .95) { r.ch.headPos(tv); camSet(tw.set(tv.x + .55 - t * .22, tv.y - .28, tv.z + 1.55 * fit()), tx.set(tv.x, tv.y - .12, tv.z), 40, -.07); } else { h.ch.headPos(tv); const k = t - .95; camSet(tw.set(tv.x - .75 + k * .3, tv.y - .2, tv.z - 1.6 * fit()), tx.set(tv.x, tv.y - .14, tv.z), 40, .07); } }, 1.95);
  word(r.spec.name, { font: 'dela', size: .62, x: 0, y: -.52, rot: -.09, col: '#fff', stroke: r.spec.c1, dur: .85, anim: 'slam' }); A.sfx('impact', { v: .7 }); kick(.4, .02);
  later(.95, () => { flash('#fff', .8); kick(.4, .02); A.sfx('don'); word(h.spec.name, { font: 'dela', size: .62, x: 0, y: -.52, rot: .08, col: '#fff', stroke: h.spec.c1, dur: .85, anim: 'slam' }); });
  later(1.95, () => { h.cine = r.cine = null; r.ch.face(0); S.cam = null; flash('#fff', .5); word('ДО ' + TARGET, { font: 'dela', size: .5, y: .1, col: '#fff', stroke: '#14110f', dur: .7, anim: 'slam' }); A.sfx('drop', { v: .7 }); setup(h, true); });
}
export function give(p) { B.st = 'held'; B.who = p; p.has = true; p.foe.has = false; B.hit = B.through = B.make = B.dead = false; S.loose = false; p.hand = -1; }
// The attacked hoop is always the origin, so a change of possession turns the whole world by 180 degrees around midcourt. Camera turns with it: on screen nothing jumps.
function flipWorld() {
  M.flip ^= 1; const L = COURT.L, m = v => { v.x = -v.x; v.z = L - v.z; }, n = v => { v.x = -v.x; v.z = -v.z; };
  for (const p of [M.hero, M.rival]) { m(p.pos); n(p.v); p.ch.yaw += Math.PI; p.y0 += Math.PI; p.fx = -(p.fx || 0); p.fz = -(p.fz || 0); if (p.ch.sway) { n(p.ch.sway); n(p.ch.swv); } p.ch.last.copy(p.pos); p.ch.clearGhosts(); }
  m(ball.pos); n(B.v); m(cp); m(cl); m(camBase.pos); m(camBase.look); btrail.clear(); eyeT.forEach(t => t.clear()); S.cam = null; court.flip?.(M.flip); M.ai.px = M.hero.pos.x; M.ai.pz = M.hero.pos.z;
}
export const side = () => (M && M.att === M.rival ? -1 : 1); // which sideline the camera is on
function setup(att, first) {
  if (M.att !== att) flipWorld();
  const def = att.foe; clearTime(); S.cam = null; Rec.cut(); M.att = att; att.ch.clearGhosts(); def.ch.clearGhosts(); att.place(rand(-1.5, 1.5), 14.6, Math.PI); def.place(0, 9.6, 0); S.camJump = true; att.ch.sil(0); def.ch.sil(0); att.ch.face(0); def.ch.face(0); hoop.reset(); give(att); btrail.clear(); ball.setGlow(null, 0);
  M.clock = 20; M.live = false; M.wait = first ? .75 : .45; M.ai = { plan: null, t: rand(.4, .8), steal: rand(1.4, 2.6), px: 0, pz: 14 }; ui.hud.mode(att === M.hero ? 'off' : 'def'); M.press = null; ui.hud.ring(null); ui.hud.warn(null); S.mode = 'play'; ui.screen('match');
  if (att === M.hero) tip('move', 'Стик до упора: спринт. «Дрибл» со свайпом: финты'); else tip('def', 'Держись между ним и кольцом');
}
function tip(id, text) { if (M.hints.has(id) || M.rung > 1) return; M.hints.add(id); ui.hud.hint(text); later(3.4, () => ui.hud.hint(null)); }
function wipe(cb) { flash('#ffffff', 1); fx.tear = .12; A.sfx('whoosh', { v: .5 }); cb(); }

// ---------------------------------------------------------------- input
export function press(n) {
  const h = M?.hero; if (!h || M.over) return; if (S.mode === 'cine') { Cine.tap(); return; } if (S.mode !== 'play' || !M.live) return;
  if (n === 'ult') { if (h.zone >= 1 && !h.busy() && h.has) startUlt(h); else if (h.zone >= 1 && !h.has && M.rival.has && h.state !== 'fall') ultSteal(h); return; }
  if (h.has) { if (n === 'main' && (!h.busy() || h.state === 'feint')) { if (h.state === 'feint') { h.boost = 0; h.set('move', .05); } shoot(h); M.press = 'main'; } else if (n === 'alt') flick(0, 0); }
  else if (n === 'main') block(h); else if (n === 'alt') steal(h);
}
// dribble pad: a flick picks the move from its direction on screen, a tap uses the stick or goes between the legs
export function flick(dx, dy) {
  const h = M?.hero; if (!h || !M.live || S.mode !== 'play' || !h.has) return; let l = Math.hypot(dx, dy); if (l < .01) { dx = ui.input.x; dy = ui.input.y; l = Math.hypot(dx, dy); if (l < .35) return feint(h, 'legs'); }
  toWorld(dx / l, dy / l, tw); const d = Math.hypot(h.pos.x, h.pos.z) || 1, ax = -h.pos.x / d, az = -h.pos.z / d, f = tw.x * ax + tw.z * az, s = tw.z * ax - tw.x * az; // s > 0: to the right hand side facing the hoop
  const kind = f < -.62 ? 'step' : f > .72 ? 'hesi' : (s > 0) === (h.hand < 0) ? 'spin' : h.lastKind === 'cross' && h.comboT > 0 ? 'behind' : 'cross'; feint(h, kind, tw.x, tw.z);
}
export function release(n) { if (!M || n !== 'main') return; const h = M.hero; if (M.press === 'main') { M.press = null; letGo(h); } }

// ---------------------------------------------------------------- offence
const inDunk = p => { const d = Math.hypot(p.pos.x, p.pos.z), far = 3.3 + p.spec.st.dunk * 1.5 + (p.runK > .5 ? .9 : 0); const toward = -(p.v.x * p.pos.x + p.v.z * p.pos.z) / (d || 1); return d < 2 || (d < far && toward > 1.2); };
export function shoot(p, q) {
  if (inDunk(p)) return dunk(p, q); const d = Math.hypot(p.pos.x, p.pos.z), toward = -(p.v.x * p.pos.x + p.v.z * p.pos.z) / (d || 1), lat = Math.hypot(p.v.x, p.v.z);
  let k = 'shoot'; if (toward < -1.4) k = Math.random() < .5 ? 'fade' : 'flamingo'; else if (lat > 3) k = 'formless'; else if (d > COURT.arc) k = p.spec.id === 'yuki' || Math.random() < .3 ? 'cannon' : 'shoot'; else if (Math.random() < .25) k = 'flamingo';
  if (p.sep > 0 && d > 3) k = 'fade'; p.clip = PO.C[k]; p.kindS = k; p.rel = false; p.want = null; p.q = q; p.set('shoot', .06); p.d0 = d; p.pts = d > COURT.arc ? 3 : 2; A.sfx('squeak', { v: .4 }); A.sfx('charge', { v: .35 });
  if (p === M.hero) tip('ring', 'Отпусти, когда кольцо сожмётся');
  else { ui.hud.warn(0, 0); slow(.6, .22, false); tip('block', 'Он бросает! Жми «Блок»'); }
}
function letGo(p) { if (p.state === 'shoot' && !p.rel && p.want === null) p.want = p.st; else if (p.state === 'dunk' && !p.dk.rel) { p.dk.rel = true; const e = Math.abs(p.dk.u - .57); p.dk.q = e < lerp(.046, .028, M.diff) + p.spec.st.dunk * .014 ? 2 : e < .12 ? 1 : 0; if (p.dk.q === 2) perfectFx(p); } }
function perfectFx(p) { A.sfx('perfect', { v: 1 }); p.ch.auraK = 1.3; p.ch.headPos(tv); burst('glint', p.ch.palm(-1, tw), { n: 5, col: '#fff', size: .9, life: .4, spd: .2 }); kick(.25, .02, 0, .5); }
function dunk(p, q) {
  const far = Math.hypot(p.pos.x, p.pos.z), run = Math.hypot(p.v.x, p.v.z), a0 = Math.atan2(p.pos.x, Math.max(.35, p.pos.z)), a = clamp(a0, -1.25, 1.25), D = .47; let list = far > 3.4 ? ['spin360', 'flip', 'legs', 'windmill'] : far > 2.2 ? ['windmill', 'spin360', 'tomahawk', 'hammer2'] : ['tomahawk', 'hammer2']; list = list.filter(x => x !== M.lastDunk); const name = pick(list); M.lastDunk = name;
  p.dk = { u: 0, dur: 1.02, name, clip: PO.C[name], x0: p.pos.x, z0: p.pos.z, x1: Math.sin(a) * D, z1: Math.cos(a) * D, d: far, peak: 1.35 + p.spec.st.dunk * .28, rel: false, q: q ?? -1, slam: false, cut: 0 }; p.set('dunk', .05); p.pts = 2; p.d0 = far; A.sfx('whooshBig', { v: .7 }); A.sfx('squeak', { v: .6 }); burst('dust', p.pos, { n: 10, spd: 3, size: .4 }); ring(tv.set(p.pos.x, .03, p.pos.z), { col: '#fff', r: 1.4, life: .35, axis: 'y', width: .12 }); kick(.25, .01, .06, .7);
  if (p === M.hero) { tip('dunk', 'Отпусти в кольце — будет постер'); } else { ui.hud.warn(0, 0); tip('blockd', 'Летит на данк! «Блок» в верхней точке'); }
  dunkCam(p);
}
// low, side, from-behind-the-glass and overhead angles
function dunkCam(p) {
  const v = pick([0, 1, 3, 1]), sd = p.dk.x0 > 0 ? -1 : 1; p.dk.cam = v;
  shot((t) => { const u = p.state === 'dunk' ? p.dk.u : 1, c = p.ch.chestPos(tv), f = portrait() ? 1.5 : 1.05, k = smooth(.5, .8, u) * .55; if (u < .12) return playCam(.016);
    tx.set(lerp(c.x, 0, k), lerp(c.y + .15, 2.95, k), lerp(c.z, .1, k)); // keep the flyer framed, ease to the rim
    if (v === 0) camSet(tw.set(c.x + sd * (1.5 + t * .15) * f, .45, c.z + 1.75 * f), tx, 56, sd * .1);
    else if (v === 1) camSet(tw.set(c.x + sd * 3.0 * f, c.y + .1, c.z + .5), tx, 50, -sd * .06);
    else if (v === 2) camSet(tw.set(sd * 1.55, 3.5 + t * .25, -1.0), tx, 66, sd * .12);
    else camSet(tw.set(c.x + sd * 1.3 * f, c.y + 1.9, c.z + 1.7 * f), tx, 56, sd * .14); }, 4);
}
const NAMES = { cross: 'КРОССОВЕР', legs: 'МЕЖДУ НОГ', behind: 'ЗА СПИНОЙ', spin: 'РАЗВОРОТ', step: 'СТЕПБЭК', hesi: 'ХЕЗИ' };
export function feint(p, kind, x, z) {
  if (p.cdF > 0 || !p.has || (p.state !== 'move' && !(p.state === 'feint' && p.st > MOVES[p.kind].d * .7))) return; const f = p.foe, d = Math.hypot(p.pos.x, p.pos.z) || 1, ax = -p.pos.x / d, az = -p.pos.z / d;
  if (x === undefined) { x = p.mx; z = p.mz; if (Math.hypot(x, z) < .3) { const q = p.hand < 0 ? 1 : -1; x = -az * q + ax * .3; z = ax * q + az * .3; } } const l = Math.hypot(x, z) || 1; x /= l; z /= l; kind ||= pick(['cross', 'behind', 'spin', 'cross', 'step']); if (kind === 'step' && x * ax + z * az > -.3) { x = -ax; z = -az; } p.fx = x; p.fz = z;
  const rhythm = p.lastF !== undefined && M.t - p.lastF > .3 && M.t - p.lastF < .72, same = p.lastKind === kind && p.comboT > 0; p.lastF = M.t; p.combo = p.comboT > 0 ? p.combo + (same ? .4 : rhythm ? 1.25 : 1) : 1; p.comboT = 1.25; p.cdF = MOVES[kind].d * .75; p.lastKind = kind;
  p.kind = kind; p.from0 = p.hand; p.fs = x * az - z * ax > 0 ? 1 : -1; p.y0 = p.ch.yaw; p.set('feint', .05); if (kind !== 'hesi' && kind !== 'step') p.hand *= -1; if (kind === 'step') p.sep = 1.1; A.sfx('whoosh', { v: .7 }); A.sfx('squeak', { v: .55 }); A.sfx('dash', { v: .35 }); if (kind !== 'legs') for (let i = 0; i < 4; i++) M.seq.push({ d: i * .055, f: () => p.ch.ghost(.32, .7) }); kick(.12, .012, 0, .25); burst('dust', p.pos, { n: 5, spd: 2, size: .25 });
  if (p === M.hero) { const n = Math.floor(p.combo); ui.hud.toast(NAMES[kind] + (n > 1 ? ' x' + n : ''), { col: rhythm ? p.spec.c2 : '#ffffff', dur: 700 }); if (rhythm) gain(p, .025); }
  const D = d2(p.pos, f.pos); if (D < 2.6 && f.state !== 'fall') {
    if (f.state === 'steal') f.cdS = Math.max(f.cdS, 1.1); const punished = f.state === 'wind' || (f.state === 'steal' && f.st < .3) || f.state === 'block', odds = [0, .07, .26, .46, .62][Math.min(4, Math.floor(p.combo))] * (kind === 'step' || kind === 'hesi' ? 1.2 : 1) * (f === M.rival ? 1.15 - M.diff * .5 : .28);
    if (punished || Math.random() < odds) ankles(p, f, punished); else { f.lag = f === M.rival ? lerp(.42, .2, M.diff) : 0; gain(p, .07); }
  }
}
function ankles(p, f, clean) {
  f.set('fall', .06); f.v.set(-p.fx * 2.4, 0, -p.fz * 1.2 - .4); p.stat.ankle++; gain(p, .3); p.ch.auraK = 1; const mine = p === M.hero; ui.hud.warn(null); f.ch.face(3); later(1.4, () => f.ch.face(0));
  A.sfx('fall'); A.sfx('impact', { v: .85 }); inkHit(p.spec.c2); hitstop(.07); slow(.22, mine ? .85 : .45); kick(.7, .035, .1, .9); sfxText('ズザァ', { col: p.spec.c2, side: p.fx > 0 ? -1 : 1 }); word(mine ? 'ЩИКОЛОТКИ' : 'ПОЙМАЛ', { font: 'dela', size: .9, y: .34, rot: -.06, col: '#fff', stroke: p.spec.c1, dur: .8, anim: 'slam' }); Rec.mark('ankle', p, 3, .1);
  if (mine) shot(t => { const c = f.ch.chestPos(tv), s = p.pos.x > f.pos.x ? -1 : 1; camSet(tw.set(c.x + s * 2.3 * fit(), .55, c.z + 1.9 * fit() - t * .5), tx.set(lerp(c.x, p.pos.x, .35), .95, lerp(c.z, p.pos.z, .35)), 52, s * .09); }, .8);
}

// ---------------------------------------------------------------- defence
export function block(p) {
  if (p.cdJ > 0 || p.busy()) return; const f = p.foe, D = d2(p.pos, f.pos); p.swat = 0; p.set('block', .05); p.cdJ = 1.05; p.fx = p.fz = 0; if (D < 3 && f.has) { const tz = f.state === 'dunk' ? tv.set(f.dk.x1, 0, f.dk.z1 + .55) : tv.copy(f.pos).add(tw.set(-f.pos.x, 0, -f.pos.z).normalize().multiplyScalar(.75)); p.fx = (tz.x - p.pos.x) / .32; p.fz = (tz.z - p.pos.z) / .32; const l = Math.hypot(p.fx, p.fz); if (l > 7) { p.fx *= 7 / l; p.fz *= 7 / l; } } else { p.fx = p.v.x; p.fz = p.v.z; } A.sfx('whoosh', { v: .5 });
}
export function steal(p) {
  if (p.cdS > 0 || p.busy()) return; const f = p.foe; dir2(p.pos, f.pos, tv); p.fx = tv.x; p.fz = tv.z; p.cdS = .95; p.set('steal', .04); A.sfx('whoosh', { v: .5, rate: 1.2 });
  later(.12, () => { if (!f.has || d2(p.pos, f.pos) > 1.75 || (f.state !== 'move' && f.state !== 'pump')) { if (f.state === 'feint' && d2(p.pos, f.pos) < 2.2 && p === M.hero && Math.random() < .35 + M.diff * .4) ankles(f, p, true); return; } const ch = p === M.hero ? (f.exposed > 0 ? 1 : .72 - M.diff * .25) : 1; if (Math.random() < ch) stolen(p, f); else p.lag = .5; });
}
function stolen(p, f) { p.stat.steal++; gain(p, .26); give(p); f.lag = .8; f.set('move', .1); A.sfx('steal'); A.sfx('impact', { v: .5 }); turnover(p); inkHit(p.spec.c2); hitstop(.06); slow(.4, .3); kick(.5, .025, .06, .6); word('ОТБОР', { font: 'dela', size: .7, y: .32, rot: .06, col: '#fff', stroke: p.spec.c1, dur: .65, anim: 'slam' }); sfxText('バシッ', { col: p.spec.c2, side: 1 }); burst('spark', ball.pos, { n: 18, col: p.spec.c2, spd: 7, life: .35 }); Rec.mark('steal', p, 2, 0); }
function turnover(p) { if (M.att !== p) flipWorld(); M.att = p; M.clock = 20; M.ai.plan = null; M.ai.t = rand(.35, .7); M.ai.steal = rand(1.1, 2.2); ui.hud.mode(p === M.hero ? 'off' : 'def'); ui.hud.ring(null); ui.hud.warn(null); M.press = null; }
function blocked(d, o, big) {
  d.swat = d.st; d.stat.block++; gain(d, .36); o.has = false; B.st = 'free'; B.who = null; S.loose = true; B.hit = true; B.t = 0; B.block = .25; const s = Math.random() < .5 ? -1 : 1; B.v.set(s * rand(2.5, 4.5), 3, rand(3, 5.5)); if (o.state === 'dunk') { o.set('fall', .08); o.y = Math.max(0, o.y); o.v.set(-s, 0, 2); } else { o.set('move', .2); o.lag = .7; } o.ch.face(3); later(.9, () => o.ch.face(0));
  A.sfx('block'); A.sfx('impact'); inkHit(d.spec.c2); hitstop(.11); slow(.2, .55); kick(1, .05, .14, 1); focusPost(ball.pos); word('БЛОК', { font: 'dela', size: .85, y: .28, rot: -.08, col: '#fff', stroke: d.spec.c1, dur: .8, anim: 'slam' }); sfxText('ドガッ', { col: d.spec.c2, side: s }); burst('spark', ball.pos, { n: 34, col: d.spec.c2, spd: 11, life: .5 }); ring(ball.pos, { col: d.spec.c2, r: 2, life: .35, axis: B.v, width: .2 }); Rec.mark('block', d, 4, 0); ui.hud.ring(null); ui.hud.warn(null); M.press = null; court.hype(1);
  shot(t => { camSet(tw.set(d.pos.x + s * 2.6 * fit(), 1.1, d.pos.z + 2.6 * fit()), tx.set(d.pos.x, 2.1, d.pos.z), 56, s * .12); }, .5);
}
export function gain(p, k) { const was = p.zone; p.zone = clamp(p.zone + k * (p === M.hero ? 1 : .5 + M.diff * .5)); if (p === M.hero && was < 1 && p.zone >= 1) { A.sfx('charge', { v: 1 }); A.sfx('heartbeat', { v: 1 }); p.ch.auraK = 1.4; flash(p.spec.aura, .35); word('ЗОНА', { font: 'dela', size: .7, y: .3, col: p.spec.auraB, stroke: p.spec.ink, dur: .8, anim: 'zoom' }); kick(.4, .03); tip('ult', 'Зона полна. Жми «' + p.spec.kanji + '»'); } }

// ---------------------------------------------------------------- release, flight
function contest(p) { const f = p.foe, D = d2(p.pos, f.pos); if (f.state === 'fall' || f.state === 'steal') return 0; return clamp(1.25 - D * .5) * (f.airborne() ? 1 : .45); }
function launch(p) {
  const f = p.foe, d = p.d0, st = p.spec.st; p.ch.palm(-1, ball.pos); if (p.kindS === 'cannon') { p.ch.palm(1, tv); ball.pos.lerp(tv, .5); }
  // block check
  if (f.airborne() && d2(p.pos, f.pos) < (f === M.hero ? 2 : 1.65) && (f === M.hero || Math.random() < (p.q === 2 ? .25 : .85))) return blocked(f, p);
  let q = p.q, make; const c = contest(p); if (q === 2) make = true; else if (q === 1) make = Math.random() < clamp(.86 + st.shot * .08 - c * .4 - Math.max(0, d - 6.2) * .09); else make = Math.random() < clamp(.32 + st.shot * .1 - c * .3 - Math.max(0, d - 5) * .06);
  p.has = false; B.who = p; B.st = 'shot'; B.make = make; B.hit = false; B.through = false; B.t = 0; B.pts = p.pts; B.q = q; S.loose = false; const apex = Math.max(ball.pos.y + .5, RIM.y + .9 + d * .2 + (p.kindS === 'cannon' ? 2.4 : 0) + (q === 2 ? .5 : 0));
  tx.copy(HOOP); if (!make) { const a = Math.atan2(ball.pos.x, ball.pos.z) + (Math.random() < .5 ? 0 : Math.PI) + rand(-.5, .5), r = rand(.21, .33); tx.x += Math.sin(a) * r; tx.z += Math.cos(a) * r; }
  const vy = Math.sqrt(2 * G * (apex - ball.pos.y)), T = vy / G + Math.sqrt(2 * (apex - RIM.y) / G); B.v.set((tx.x - ball.pos.x) / T, vy, (tx.z - ball.pos.z) / T); B.T = T; ball.spin.set(-9, 0, 0);
  A.sfx('whoosh', { v: .6, rate: .9 }); ring(ball.pos, { col: q === 2 ? p.spec.auraB : '#fff', r: q === 2 ? 1.1 : .5, life: .3, axis: B.v, width: .1 });
  if (q === 2) { perfectFx(p); ball.setGlow(p.spec.aura, 1); trailCol(p.spec.auraB, p.spec.aura, .2, true); if (p === M.hero || d > COURT.arc) { slow(.42, .28); ballCam(p, T); } } else { ball.setGlow(null, 0); trailCol('#ffffff', p.spec.c2, .1, false); }
  btrail.clear(); if (p === M.hero && q !== 2) ui.hud.toast(q === 1 ? 'Хорошо' : p.relT < .52 ? 'Рано' : 'Поздно', { col: q === 1 ? '#ffd400' : '#ffffff' });
}
function trailCol(a, b, w, add) { btrail.color = a; btrail.color2 = b; btrail.width = w; btrail.on = true; if (btrail.set) btrail.set({ color: a, color2: b, width: w }); }
// camera that rides with a perfect shot
function ballCam(p, T) {
  const v = Math.random() < .55 ? 0 : 1, s = ball.pos.x > 0 ? -1 : 1, x0 = ball.pos.x, z0 = ball.pos.z;
  shot(t => { const b = ball.pos; if (t < .26) { const c = p.ch.headPos(tv); camSet(tw.set(c.x + s * 1.5 * fit(), c.y - .55, c.z - 1.7 * fit()), tx.set(c.x, c.y + .2, c.z), 50, s * .1); return; }
    if (B.st !== 'shot' && B.st !== 'net') { S.cam = null; return; }
    if (v === 0) { dir2(b, HOOP, tv); if (d2(b, HOOP) < .4) tv.set(-Math.sin(Math.atan2(x0, z0)), 0, -Math.cos(Math.atan2(x0, z0))); camSet(tw.set(b.x - tv.x * 2 * fit() + s * .5, Math.max(1, b.y + .55), b.z - tv.z * 2 * fit()), tx.set(lerp(b.x, 0, .5), lerp(b.y, 3.05, .5), lerp(b.z, 0, .5)), 62, s * .05); }
    else camSet(tw.set(s * 1.7 * fit(), 2.1, 2.1 * fit()), tx.set(lerp(0, b.x, .25), lerp(3.1, b.y, .35), lerp(0, b.z, .2)), 60, s * .07); }, 6);
}
function ballStep(dt) {
  const b = ball.pos, v = B.v; B.t += dt; if (B.block > 0) B.block -= dt; if (dt <= 0) return;
  if (B.st === 'held') { const p = B.who; if (p.cine) { p.ch.palm(-1, b); } else if (p.state === 'move' || p.state === 'feint') { p.dribPos(tv); const k = 1 - Math.exp(-40 * dt); b.lerp(tv, p.state === 'feint' ? .55 : Math.max(k, .5)); b.y = tv.y; if (p.state === 'feint') b.y = Math.min(b.y, .5); ball.spin.set(-4, 0, 2); } else { p.ch.palm(-1, tv); if (p.state === 'shoot' || p.state === 'pump' || (p.state === 'dunk' && (p.dk.name === 'hammer2' || p.dk.u < .16))) { p.ch.palm(1, tw); tv.lerp(tw, p.state === 'dunk' || p.kindS === 'cannon' || p.st < .2 ? .5 : .12); } b.lerp(tv, clamp(p.st * 9)); } return; }
  if (B.st === 'cine') return;
  if (B.st === 'net') { // dropping through the net
    v.y -= G * .8 * dt; v.x *= Math.exp(-9 * dt); v.z *= Math.exp(-9 * dt); b.addScaledVector(v, dt); if (b.y < 2.5) { B.st = 'free'; B.dead = true; v.set(rand(-.6, .6), v.y, rand(.3, 1)); } btrail.on = b.y > 2.7; return; }
  const n = Math.max(1, Math.ceil(v.length() * dt / .07)), h = dt / n;
  for (let i = 0; i < n; i++) {
    const py = b.y; v.y -= G * h; b.addScaledVector(v, h); const guided = B.st === 'shot' && B.make;
    if (py >= RIM.y && b.y < RIM.y && Math.hypot(b.x, b.z) < .19 && !B.through && !B.dead) return through();
    if (!guided) {
      const r = Math.hypot(b.x, b.z) || 1e-5, qx = b.x / r * RIM.r, qz = b.z / r * RIM.r, dx = b.x - qx, dy = b.y - RIM.y, dz = b.z - qz, D = Math.hypot(dx, dy, dz);
      if (D < BALL_R + .012) { const nx = dx / D, ny = dy / D, nz = dz / D, vn = v.x * nx + v.y * ny + v.z * nz; if (vn < 0) { v.x -= 1.62 * vn * nx; v.y -= 1.62 * vn * ny; v.z -= 1.62 * vn * nz; if (vn < -1) { A.sfx('rim', { v: clamp(-vn / 7), rate: rand(.94, 1.08) }); hoop.clang(clamp(-vn / 8)); burst('spark', tv.set(qx, RIM.y, qz), { n: 6, col: '#ffb347', spd: 3, life: .25 }); kick(.2); } loose(); } b.set(qx + nx * (BALL_R + .013), RIM.y + ny * (BALL_R + .013), qz + nz * (BALL_R + .013)); }
      if (Math.abs(b.x) < BOARD.w / 2 + .05 && b.y > BOARD.y0 - .05 && b.y < BOARD.y0 + BOARD.h && b.z < BOARD.z + BALL_R && b.z > BOARD.z - .2 && v.z < 0) { b.z = BOARD.z + BALL_R; v.z *= -.62; A.sfx('board', { v: .7 }); hoop.clang(.4); loose(); }
    }
    if (b.y < BALL_R) { b.y = BALL_R; if (v.y < -1) { A.sfx('bounce', { v: clamp(-v.y / 9) }); if (v.y < -6) burst('dust', tv.set(b.x, .03, b.z), { n: 4, spd: 1.5, size: .2, life: .35 }); } v.y *= -.7; v.x *= .86; v.z *= .86; loose(); }
    if (Math.abs(b.x) > COURT.hw + .6) { b.x = Math.sign(b.x) * (COURT.hw + .6); v.x *= -.6; } if (b.z < -2.4) { b.z = -2.4; v.z = Math.abs(v.z) * .6 + 1; } if (b.z > COURT.z1 + .6) { b.z = COURT.z1 + .6; v.z *= -.6; }
  }
  ball.spin.multiplyScalar(Math.exp(-.4 * dt));
}
function loose() { if (B.st === 'shot' && !B.hit) { B.hit = true; B.t = 0; B.st = 'free'; S.loose = true; btrail.on = false; ball.setGlow(null, 0); if (S.cam && B.q === 2) S.cam = null; if (B.who === M.hero) tip('reb', 'Мимо. Беги на подбор'); } }
function through() {
  const p = B.who; B.through = true; if (B.dead || !p) return; B.st = 'net'; S.loose = false; const perfect = B.q === 2, three = B.pts === 3; hoop.swish(perfect ? 1 : .7); A.sfx('swish', { v: 1 }); focusPost(HOOP); B.v.y = Math.max(B.v.y, -7) * .55;
  if (perfect || three) { A.sfx('impact', { v: .9 }); inkHit(p.spec.c2); hitstop(.08); slow(.3, .55); kick(.8, .04, .12, 1); ring(HOOP, { col: p.spec.auraB, r: 2.6, life: .5, axis: 'y', width: .25 }); ring(HOOP, { col: p.spec.aura, r: 1.6, life: .35, axis: 'y', width: .3 }); elem(p, HOOP, 26); word(three ? pick(['ТРИ', 'ИЗ КОСМОСА', 'ЧИСТО']) : pick(['ЧИСТО', 'ИДЕАЛЬНО']), { font: 'dela', size: .85, y: .36, rot: -.05, col: '#fff', stroke: p.spec.c1, dur: .95, anim: 'slam' }); sfxText('スパッ', { col: p.spec.c2, side: pick([-1, 1]) }); }
  else { A.sfx('cheer', { v: .5 }); kick(.25, .01); word('+2', { font: 'dela', size: .3, y: .34, col: '#fff', stroke: p.spec.c1, dur: .7, anim: 'slam' }); }
  if (perfect) p.stat.perfect++; if (three) p.stat.three++; scored(p, B.pts, perfect ? (three ? 'three' : 'perfect') : three ? 'three' : 'shot');
}
export function elem(p, at, n = 20) { const s = p.spec, k = { ren: 'ember', yuki: 'snow', kai: 'spark', kage: 'smoke', ryuga: 'rock' }[s.id]; burst(k, at, { n, col: s.aura, col2: s.auraB, spd: 5, size: k === 'smoke' ? .5 : .16, life: .8 }); burst('spark', at, { n: n * .7 | 0, col: s.auraB, spd: 9, life: .4 }); if (s.id === 'kai') for (let i = 0; i < 3; i++) bolt(tv.copy(at), tw.set(at.x + rand(-2, 2), at.y + rand(-2, 2), at.z + rand(-1, 2)), { col: s.auraB, w: .06, life: .22 }); }

function slamDown(p) {
  const f = p.foe, dk = p.dk; dk.slam = true; const q = dk.q, near = d2(f.pos, p.pos) < 2.2 && f.state !== 'fall', poster = q === 2 && near, big = q >= 1 || p !== M.hero;
  p.has = false; B.who = p; B.pts = 2; B.q = q; B.st = 'free'; B.dead = true; B.through = true; S.loose = false; ball.pos.set(0, RIM.y - .1, 0); B.v.set(rand(-1, 1), -15, rand(.5, 1.5)); btrail.clear(); trailCol('#fff', p.spec.aura, .16, true);
  hoop.swish(1); hoop.clang(1.4); A.sfx('slam'); A.sfx('rim', { v: .6, rate: .7 }); A.sfx('impact', { v: q === 2 ? 1 : .7 }); focusPost(HOOP); inkHit(p.spec.c2); hitstop(q === 2 ? .13 : .08); if (q === 2) slow(.25, .6); kick(q === 2 ? 1.15 : .8, .05, .16, 1); ring(HOOP, { col: '#fff', r: 2.4, life: .4, axis: 'y', width: .25 }); ring(tv.set(0, .04, .2), { col: p.spec.aura, r: 3.4, life: .6, axis: 'y', width: .2 }); elem(p, HOOP, q === 2 ? 40 : 18); burst('dust', tv.set(0, .05, .2), { n: 14, spd: 4, size: .45 }); if (q === 2) { crack(tv.set(0, .01, .3), { r: 2.2, col: p.spec.aura }); pillar(tv.set(0, 0, 0), { col: p.spec.aura, r: .5, h: 6, life: .4 }); }
  if (near && (q === 2 || Math.random() < .5)) { f.set('fall', .06); f.v.set((f.pos.x - p.pos.x) * 3, 0, 3.4); f.ch.face(3); later(1.3, () => f.ch.face(0)); }
  word(poster ? 'ПОСТЕР' : q === 2 ? pick(['ВКОЛОТИЛ', 'РАЗНЁС']) : 'ДАНК', { font: 'dela', size: poster || q === 2 ? .95 : .7, y: .36, rot: -.07, col: '#fff', stroke: p.spec.c1, dur: 1, anim: 'slam' }); sfxText(pick(['ドォン', 'ドガァン', 'バァン']), { col: p.spec.c2, side: pick([-1, 1]) });
  p.ch.face(2); later(.9, () => p.ch.face(0)); p.stat.dunk++; if (q === 2) p.stat.perfect++; const s = p.ch.scale; p.hangD = q === 2 ? .62 : .38; p.set('hang', .08); p.y = RIM.y - 2.2 * s + .07; scored(p, 2, poster ? 'poster' : 'dunk');
}

// ---------------------------------------------------------------- scoring
const RANK = { ult: 9, poster: 7, dunk: 5, three: 5, perfect: 4, shot: 1 };
export function scored(p, pts, kind) {
  if (M.over) return; M.live = false; const i = p === M.hero ? 0 : 1; M.score[i] += pts; p.stat.pts += pts; ui.hud.score(M.score[0], M.score[1], i); ui.hud.ring(null); ui.hud.warn(null); ui.hud.hint(null); M.press = null; court.hype(kind === 'shot' ? .5 : 1); A.sfx('cheer', { v: kind === 'shot' ? .4 : .8, delay: .15 }); if (kind !== 'ult') gain(p, { poster: .4, dunk: .28, three: .28, perfect: .22, shot: .12 }[kind]);
  if (kind !== 'ult') Rec.mark(kind, p, RANK[kind] + (p === M.hero ? 2 : 0), 0, pts); const win = M.score[i] >= TARGET;
  if (win) { M.over = true; later(1.15, () => finish(p)); return; }
  later(kind === 'shot' ? 1.0 : 1.35, () => { if (S.mode !== 'cine') celebrate(p); });
}
function celebrate(p) {
  const f = p.foe; if (p === M.hero && Math.random() < .6 && !p.busy()) { p.emote = pick([PO.flexUp, PO.point, PO.cross, PO.roar]); p.emD = .9; p.set('emote', .12); p.ch.yaw = 0; p.ch.face(p.emote === PO.roar ? 2 : 0); shot(t => { const c = p.ch.chestPos(tv); camSet(tw.set(c.x + .9 - t * .5, c.y - .25, c.z + 2.5 * fit()), tx.set(c.x, c.y + .12, c.z), 46, -.05); }, .8); A.sfx('whoosh', { v: .5 }); flash('#fff', .5); later(.8, () => { wipe(() => setup(f)); }); } else wipe(() => setup(f));
}
function finish(p) {
  const f = p.foe, win = p === M.hero; Cine.stop(); S.mode = 'play'; setVoid(null); hoop.visible = p.ch.visible = f.ch.visible = true; p.ch.sil(0); f.ch.sil(0); fx.linesHold = 0; fx.barsTo = 0; M.live = false; clearTime(); let sh = 0; ball.visible = false; btrail.clear(); p.place(0, 3.2, 0); f.place(1.5, 1.6, .3); p.act(win ? PO.flexUp : PO.cross); f.act(PO.sad); p.ch.face(win ? 2 : 1); p.ch.auraTo = 1; flash('#fff', 1); inkHit(p.spec.c2); kick(.8, .04, .1, 1); A.sfx('buzzer', { v: .6 }); A.sfx('drop'); A.sfx('cheer', { v: win ? 1 : .4 }); word(win ? 'ПОБЕДА' : 'ПОРАЖЕНИЕ', { font: 'dela', size: .95, y: .42, rot: -.05, col: '#fff', stroke: p.spec.c1, dur: 1.9, anim: 'slam' });
  shot(t => { const c = p.ch.chestPos(tv); const a = t * .12 - .3; sh = portrait() ? 0 : damp(sh, S.mode === 'result' ? 1.35 : 0, 5, .016); const rx = Math.cos(a) * sh, rz = -Math.sin(a) * sh; camSet(tw.set(Math.sin(a) * 3.1 * fit() + rx, .75, 3.2 + Math.cos(a) * 3.1 * fit() + rz), tx.set(rx, 1.4, 3.2 + rz), 48, -.05); });
  later(2.1, () => { p.ch.auraTo = .5; S.mode = 'result'; M.onEnd?.(win); });
}

// ---------------------------------------------------------------- ultimates
export function startUlt(p) { p.zone = 0; ui.hud.zone(M.hero.zone, M.rival.zone); p.stat.ult++; M.live = false; ui.hud.ring(null); ui.hud.warn(null); M.press = null; clearTime(); S.mode = 'cine'; ui.screen('cine'); btrail.clear(); Rec.cut();
  ultimate(p, p.foe, { B, trail: trailCol, btrail, elem, eyeT, done(ok) { S.cam = null; setVoid(null); [p, p.foe].forEach(q => { q.cine = null; q.ch.sil(0); q.ch.visible = true; q.ch.pitch = q.ch.roll = 0; q.y = 0; q.pos.y = 0; q.ch.auraTo = 0; q.ch.face(0); q.ch.meshes.shadow.visible = true; }); hoop.visible = true; ball.visible = true; ball.setGlow(null, 0); eyeT.forEach(t => t.clear()); if (ok) { S.mode = 'play'; ui.screen('match'); if (M.score[p === M.hero ? 0 : 1] < TARGET) wipe(() => setup(p.foe)); } else { wipe(() => { setup(p.foe); }); } }, score() { scored(p, 3, 'ult'); } }); }
function ultSteal(h) { const f = M.rival; h.zone = .4; h.ch.ghost(.5, 1); A.sfx('teleport'); A.sfx('thunder', { v: .5 }); inkHit(h.spec.c2); hitstop(.1); dir2(f.pos, V(0, 0, 0), tv); h.pos.set(f.pos.x + tv.x * .8, 0, f.pos.z + tv.z * .8); h.ch.last.copy(h.pos); elem(h, f.ch.chestPos(tw), 30); stolen(h, f); f.set('fall', .06); h.ch.auraK = 1.4; }

// ---------------------------------------------------------------- rival brain
function brain(dt) {
  const r = M.rival, h = M.hero, a = M.ai, df = M.diff; r.mx = r.mz = 0; if (r.busy() && r.state !== 'move') { if (r.state === 'wind' && r.st > lerp(.52, .36, df)) { if (h.has) { r.set('steal', .03); dir2(r.pos, h.pos, tv); r.fx = tv.x; r.fz = tv.z; r.cdS = 1.2; ui.hud.warn(null); later(.11, () => { if (h.has && h.state === 'move' && d2(r.pos, h.pos) < 1.7) stolen(r, h); }); } else r.set('move'); } if (r.has) return; if (r.state !== 'move') return; }
  if (r.has) { // attack
    if (Math.hypot(r.pos.x, r.pos.z) < 10) a.t -= dt; const D = d2(r.pos, h.pos), dr = Math.hypot(r.pos.x, r.pos.z);
    if (!a.plan) { const s = r.spec.st, w = [['three', s.shot * 1.0], ['mid', .5], ['drive', s.dunk * 1.5]]; let t = Math.random() * w.reduce((q, y) => q + y[1], 0); a.plan = w.find(y => (t -= y[1]) <= 0)?.[0] || 'drive'; const an = rand(-1, 1); a.x = Math.sin(an) * (a.plan === 'three' ? 7 : 3.6); a.z = Math.cos(an) * (a.plan === 'three' ? 7 : 3.6); a.w = rand(6); a.tm = 0; a.pump = Math.random() < df * .5; }
    a.tm += dt; if (r.zone >= 1 && a.tm > .6 && !r.busy()) { startUlt(r); return; }
    if (a.plan === 'drive') { a.x = 0; a.z = .8; } tv.set(a.x - r.pos.x, 0, a.z - r.pos.z); const L = tv.length(); tv.multiplyScalar(1 / (L || 1)); if (h.state !== 'fall' && D < 2.3 && L > .8) { tw.set(r.pos.x - h.pos.x, 0, r.pos.z - h.pos.z).normalize(); const side = Math.sign(tv.x * tw.z - tv.z * tw.x) || 1; tv.x += tw.z * side * .95; tv.z -= tw.x * side * .95; tv.normalize(); }
    r.sprint = dr > 8 || D > 2.6 || (a.plan === 'drive' && df > .4); const k = a.t > 0 && dr < 9 ? .3 : lerp(.85, 1, df); r.mx = tv.x * k + Math.sin(M.t * 3 + a.w) * (dr > 9 ? .1 : .25); r.mz = tv.z * k;
    if (D < 1.7 && r.cdF < 0 && a.t < 0 && Math.random() < dt * lerp(1.8, 4.2, df) * (.6 + r.spec.st.spd * .6)) { const s = Math.random() < .5 ? -1 : 1, hx = -r.pos.x / (dr || 1), hz = -r.pos.z / (dr || 1), kd = pick(a.plan === 'drive' ? ['cross', 'behind', 'spin', 'hesi', 'cross'] : ['cross', 'step', 'behind', 'step']); kd === 'hesi' ? feint(r, kd, hx, hz) : kd === 'step' ? feint(r, kd, -hx, -hz) : feint(r, kd, -hz * s + hx * .35, hx * s + hz * .35); r.exposed = .8 - df * .3; r.cdF = lerp(1.1, .6, df); return; }
    if (h.state === 'steal' && D < 2.4 && r.cdF < 0 && Math.random() < dt * lerp(2, 9, df)) { feint(r); return; }
    const open = D > 1.5 || h.state === 'fall' || h.state === 'steal' || (h.state === 'block' && h.st > .55), canD = inDunk(r) && dr < 4.4;
    if (a.t < 0 && (canD && a.plan === 'drive' || (L < .9 && (open || a.tm > 2.4)) || M.clock < 1.2 || (h.state === 'fall' && dr < 7))) { if (a.pump && !canD) { a.pump = false; r.set('pump', .06); ui.hud.warn(0, 0); r.cdF = .6; return; } const x = Math.random(), q = x < (canD ? lerp(.2, .68, df) : lerp(.14, .52, df) * (.6 + r.spec.st.shot * .5)) ? 2 : x < lerp(.8, .97, df) ? 1 : 0; shoot(r, q); }
  } else if (h.has || B.st === 'shot') { // defend
    const l = lerp(4.5, 9, df); a.px = damp(a.px, h.pos.x, l, dt); a.pz = damp(a.pz, h.pos.z, l, dt); const L0 = d2(r.pos, h.pos) - 1.6; const dh = Math.hypot(a.px, a.pz) || 1, gap = Math.max(Math.min(dh * .5, h.state === 'dunk' ? .6 : lerp(1.55, 1.15, df)), dh - 8.6); r.sprint = Math.hypot(r.pos.x, r.pos.z) > dh + .3 || L0 > 2.2; tv.set(a.px - a.px / dh * gap - r.pos.x, 0, a.pz - a.pz / dh * gap - r.pos.z); const L = tv.length(); if (L > .08) { const k = clamp(L * 2.2) / L * lerp(.84, 1, df); r.mx = tv.x * k; r.mz = tv.z * k; }
    const D = d2(r.pos, h.pos);
    if ((h.state === 'shoot' || h.state === 'dunk') && a.seen !== h.state + M.poss) { a.seen = h.state + M.poss; const p = h.state === 'dunk' ? lerp(.4, .85, df) : lerp(.3, .75, df); if (Math.random() < p && D < 2.7) a.jump = h.state === 'dunk' ? rand(.28, .46) : rand(.16, .34); }
    if (h.state === 'move') a.seen = null; if (a.jump > 0) { a.jump -= dt; if (a.jump <= 0) block(r); }
    a.steal -= dt; if (h.state === 'move' && a.steal < 0 && D < 1.75 && M.live) { a.steal = lerp(rand(2.2, 3.8), rand(1.2, 2.2), df); r.set('wind', .06); ui.hud.warn(0, 0); A.sfx('tick', { v: .7 }); r.ch.auraK = .7; tip('dodge', 'Вспышка? Сразу «Финт» — уронишь его'); }
  } else if (S.loose) { tv.set(ball.pos.x + B.v.x * .15 - r.pos.x, 0, ball.pos.z + B.v.z * .15 - r.pos.z); const L = tv.length() || 1, k = lerp(.7, .98, df); r.mx = tv.x / L * k; r.mz = tv.z / L * k; r.sprint = L > 2; }
}
function autoHero() { // self-play for tests and menu demo
  const h = M.hero, r = M.rival; h.sprint = Math.hypot(h.pos.x, h.pos.z) > 8 || !h.has; h.mx = Math.sin(M.t * 1.7) * .7; h.mz = h.has ? -1 : 0; if (S.loose) { dir2(h.pos, ball.pos, tv); h.mx = tv.x; h.mz = tv.z; } else if (!h.has) { dir2(h.pos, tw.set(r.pos.x * .7, 0, r.pos.z * .7), tv); h.mx = tv.x; h.mz = tv.z; if ((r.state === 'shoot' && r.st > .2 || r.state === 'dunk' && r.dk.u > .35) && Math.random() < .035) block(h); else if (Math.random() < .01) steal(h); }
  else if (!h.busy() && M.live) { if (h.zone >= 1) return startUlt(h); if (r.state === 'wind' || Math.random() < .02) feint(h); if (inDunk(h) || (Math.random() < .008 && Math.hypot(h.pos.x, h.pos.z) < 8)) { shoot(h); } } if (h.state === 'shoot' && !h.rel && h.want === null && h.st > .47 && Math.random() < .16) letGo(h); if (h.state === 'dunk' && !h.dk.rel && h.dk.u > .5 && Math.random() < .12) letGo(h);
}

// ---------------------------------------------------------------- frame
export function updateMatch(dt, rdt) {
  const { hero: h, rival: r } = M; M.t += dt; for (let i = 0; i < M.seq.length; i++) { const s = M.seq[i]; s.d -= rdt; if (s.d <= 0) { M.seq.splice(i--, 1); s.f(); if (!M) return; } }
  if (S.mode === 'cine') Cine.update(rdt); if (!M) return; dt = S.mode === 'cine' ? Cine.dt : dt;
  if (S.mode === 'play') {
    toWorld(ui.input.x, ui.input.y, tv); h.mx = tv.x; h.mz = tv.z; h.sprint = !!ui.input.run; r.mx = r.mz = 0; if (S.auto) autoHero(); if (!M.live) { if (M.wait > 0) { h.mx = h.mz = 0; M.wait -= dt; if (M.wait <= 0) M.live = true; } else if (!S.loose) { h.mx *= .3; h.mz *= .3; } } else { brain(dt); if (S.mode !== 'play') return; if (h.has || r.has) { M.clock -= dt; if (M.clock <= 0 && !(h.has ? h : r).busy()) { const p = h.has ? h : r; A.sfx('buzzer', { v: .7 }); ui.hud.toast('Время вышло', { col: '#ffd400' }); M.live = false; later(.6, () => wipe(() => setup(p.foe))); } } }
    ui.hud.clock(Math.max(0, M.clock));
    for (const p of [h, r]) if (p.state === 'shoot' && !p.rel) { // release timing
      if (p.want === null && p === r && p.st >= .52) { p.want = p.st; } if (p.want === null && p.st > .86) p.want = p.st;
      if (p.want !== null && p.st >= .46) { p.rel = true; p.relSt = p.st; p.relClip = .5; p.relT = p.want; if (p.q === undefined || p === h) { const e = Math.abs(p.want - .56), w = (.038 + p.spec.st.shot * .026) * (p.sep > 0 ? 1.5 : 1) * (p.runK > .5 ? .7 : 1); p.q = e < w ? 2 : e < .13 ? 1 : 0; } p.launch = .035; }
    } else if (p.state === 'shoot' && p.launch > 0) { p.launch -= dt; if (p.launch <= 0 && p.has) { launch(p); if (p === r) ui.hud.warn(null); } }
    else if (p.state === 'dunk') { const d = p.dk; if (p === r && !d.rel && d.u > .57) { d.rel = true; if (d.q === 2) perfectFx(p); } if (p === h && !d.rel && d.u > .72) { d.rel = true; d.q = 0; M.press = null; }
      if (d.cut === 0 && d.u > .36) { d.cut = 1; const slowK = p === h ? .3 : .42; slow(slowK, p === h ? .62 : .34); for (let i = 0; i < 3; i++) later(i * .1, () => p.ch.ghost(.3, .6)); fx.linesHold = .5; p.ch.auraTo = .9; if (p === h && Math.random() < .6) { const s = p.spec; later(.14, () => { if (p.state !== 'dunk') return; setVoid(pick([0, 1]), s.voidA, s.voidB, s.voidC, rand(-.6, .6)); hoop.visible = false; p.foe.ch.visible = false; A.sfx('reverse', { v: .5 }); }); } }
      if (d.cut === 1 && d.u > .6) { d.cut = 2; if (inVoid()) { setVoid(null); flash('#fff', .5); } hoop.visible = true; p.foe.ch.visible = true; fx.linesHold = 0; p.ch.auraTo = 0; }
      if (!d.slam && d.u >= PO.SLAM - .015) { const f = p.foe; if (f.airborne() && d2(f.pos, p.pos) < 1.9 && d.q !== 2 && (f === h || Math.random() < .8)) blocked(f, p); else slamDown(p); ui.hud.warn(null); } }
    if (S.loose && M.live) { for (const p of Math.random() < .5 ? [h, r] : [r, h]) if (!p.busy() && !(B.block > 0) && B.t > .12 && d2(p.pos, ball.pos) < .85 && ball.pos.y < 2.35) { give(p); p.set('move', .12); A.sfx('board', { v: .4, rate: 1.4 }); if (p !== M.att || 1) turnover(p); M.poss++; if (p === h) ui.hud.toast('Твой мяч', { col: h.spec.c2 }); break; } }
    if (h.has || r.has) { // keep bodies apart
      const D = d2(h.pos, r.pos); if (D < .72 && D > .001 && h.y < .3 && r.y < .3 && h.state !== 'fall' && r.state !== 'fall') { const w = (h.has ? h : r).state === 'feint' ? .3 : .72, k = (.72 - D) / D, x = (h.pos.x - r.pos.x) * k, z = (h.pos.z - r.pos.z) * k, a = h.has ? w : 1 - w; h.pos.x += x * a; h.pos.z += z * a; r.pos.x -= x * (1 - a); r.pos.z -= z * (1 - a); const at = h.has ? h : r; if (at.state === 'move') at.v.multiplyScalar(.86); } }
    M.poss += h.state === 'move' && h._was !== 'move' ? 1 : 0; h._was = h.state;
  }
  h.update(dt, rdt, r, ball); r.update(dt, rdt, h, ball); ballStep(dt); h.ch.update(dt, rdt); r.ch.update(dt, rdt); ball.update(dt);
  if (btrail.on && B.st !== 'held') btrail.push(ball.pos); btrail.update(dt); for (const [i, t] of eyeT.entries()) { const z = S.eye || (h.zone >= 1 ? h : r.zone >= 1 ? r : null); if (z && z.ch.visible) { t.on = true; t.color = t.color2 = z.spec.auraB; t.set?.({ color: z.spec.auraB, color2: z.spec.aura }); t.push(z.ch.eyePos(i ? 1 : -1, tv)); } else if (t.on) { t.on = false; } t.update(dt); }
  if (S.mode === 'play') { ui.hud.zone(h.zone, r.zone); ui.hud.dunk(h.has && inDunk(h)); ui.hud.energy?.(h.en, h.tired); if (h.zone >= 1 && !S.eye) { h.ch.auraTo = Math.max(h.ch.auraTo, .35); if (h.state === 'move') h.ch.face(1); } else if (h.state === 'move') h.ch.auraTo = 0; r.ch.auraTo = r.zone >= 1 ? .35 : r.state === 'dunk' ? r.ch.auraTo : 0; hudRing(h, r); }
  if (S.mode !== 'cine') Rec.push(h, r, ball, dt); else Rec.push(h, r, ball, dt);
}
const scr = V(); const toScr = v => { scr.copy(v).project(camera); return [(scr.x * .5 + .5) * innerWidth, (.5 - scr.y * .5) * innerHeight]; };
function hudRing(h, r) {
  if (h.state === 'shoot' && !h.rel && M.press) { h.ch.headPos(tv); const [x, y] = toScr(tv); ui.hud.ring({ x, y, t: clamp(h.st / .9), target: .56 / .9, ok: .09 }); }
  else if (h.state === 'dunk' && !h.dk.rel) { h.ch.chestPos(tv); const [x, y] = toScr(tv); ui.hud.ring({ x, y, t: clamp((h.dk.u - .1) / .72), target: (.57 - .1) / .72, ok: .1 }); } else ui.hud.ring(null);
  if (r.state === 'wind' || r.state === 'pump' || (r.state === 'shoot' && !r.rel) || (r.state === 'dunk' && !r.dk.slam && r.dk.u < .7)) { r.ch.headPos(tv); tv.y += .45; const [x, y] = toScr(tv); ui.hud.warn(x, y); } else ui.hud.warn(null);
}
// stick and flicks are relative to the screen: right is always toward the hero's hoop side of the court
const YAW = .5, AIM = .18; // how far behind the attacker the sideline camera sits
export function toWorld(x, y, out) { const k = side(), a = AIM, c = Math.cos(a), s = Math.sin(a) * k, fx = -c * k, fz = -s * k, rx = s, rz = -c * k; return out.set(rx * x + fx * y, 0, rz * x + fz * y); }
// gameplay camera: rides along the sideline, close and low, drops and leans in near the rim
const cp = V(9, 3, 13), cl = V(0, 2, 3);
export function playCam(rdt, snap) {
  const { hero: h, rival: r } = M, k0 = side(), att = h.has ? h : r.has ? r : null, f = tv; if (att) f.copy(att.pos).lerp(att.foe.pos, clamp(1.1 - d2(h.pos, r.pos) * .13, .12, .4)); else f.copy(ball.pos).lerp(h.pos, .45); f.y = 0;
  const near = smooth(8, 2.5, Math.hypot(f.x, f.z)), gap = clamp(d2(h.pos, r.pos) - 3, 0, 5), D = 4.7 + gap * .62 - near * .1, tall = portrait() ? 1.5 : 1, lead = lerp(1.5, .9, near), cx = f.x * .8, cz = Math.max(f.z, 1.1);
  tw.set(cx + Math.cos(YAW) * D * k0 * tall, 2.05 + gap * .16 - near * .65, cz + Math.sin(YAW) * D * tall); if (Math.abs(tw.x) > 10) tw.x = Math.sign(tw.x) * 10; tw.z = clamp(tw.z, -3, 23); tx.set(cx * .85, lerp(1.3, 2.0, near), cz - lead); 
  const k = snap ? 1 : 1 - Math.exp(-7 * rdt); if (S.camJump) { S.camJump = false; cp.copy(tw); cl.copy(tx); } if (cp.distanceTo(tw) > 9) { cp.copy(tw); cl.copy(tx); } cp.lerp(tw, k); cl.lerp(tx, k); camBase.pos.copy(cp); camBase.look.copy(cl); camBase.fov = (portrait() ? 58 : 44) + Math.max(h.runK, r.runK) * 4; camBase.roll = 0;
}
