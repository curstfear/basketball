// Match rules, ball physics, shots, steals, blocks, dunks, rival brain
import { S, V, slow, hitstop, kick, clamp, damp, lerp, smooth, d2, dir2, shot, camSet, fit, portrait, fx, focusPost, clearTime } from './core.js';
import { rand, pick, ink, inkHit, flash, dip, calm, setVoid, inVoid, gset, camera, camBase, angDiff } from './gfx.js';
import * as THREE from 'three';
import * as PO from './poses.js';
import { Player, MOVES } from './player.js';
import { RIM, BOARD, COURT, BALL_R, ROUND } from './const.js';
import { ball, Trail, burst, ring, crack, bolt, pillar, word, sfxText, clearFx } from './fx.js';
import { hoop, court, setTheme } from './court.js';
import { A } from './audio.js';
import { ui } from './ui.js';
import { Rec } from './edit.js';
import { ultimate, Cine } from './cine.js';
import { think, auto, assignMarks, newBrain } from './ai.js';
import { marks, contact } from './marks.js';
import { prog, TALENTS } from './prog.js';
import { byId } from './roster.js';
import { skill, wants, fields, missed } from './skills.js';
import { spotOff, stepSpot, takeSpot, paySpot, drawSpot } from './spot.js';
import { roleOf, UP, NONE } from './roles.js';
import { initRules, offerDue, offer, bonus, afterScore, lateRise, trapped, newBall, caught, winC, missC, leapC, snapped, back, has, own, suit, mut } from './rules.js';
import { arena } from './arena.js';
import { styleOf } from './flow.js';
import { bite } from './life.js';
import { dress } from './looks.js';

const HOOP = V(0, RIM.y, 0), G = 12.5, tv = V(), tw = V(), tx = V(), tv2 = V();
export const B = { st: 'held', v: V(), who: null, make: false, t: 0, hit: false, through: false, pts: 2, to: null, tx: 0, tz: 0, T: 1 };
export let M = null; let btrail, eyeT;
const col = p => p.spec.c2, acol = p => p.spec.aura;

const dist3 = (a, b) => { const x = parseInt(a.slice(1), 16), y = parseInt(b.slice(1), 16); return Math.hypot((x >> 16) - (y >> 16), (x >> 8 & 255) - (y >> 8 & 255), (x & 255) - (y & 255)); };
const mine = cfg => dress(byId(cfg.me[0]), prog.cos()); // your fighter with everything bought for him
function kits(cfg) { // two team uniforms that cannot be mixed up
  if (cfg.size === 1) return [null, null]; const sa = mine(cfg), of = q => ({ c1: q.c1, c2: q.c2, shorts: q.shorts, shoe: q.shoe, shoeB: q.shoeB }); const A1 = of(sa); let B1 = null; for (const id of cfg.opp) { const q = of(byId(id)); if (dist3(q.c1, A1.c1) > 150) { B1 = q; break; } } B1 ||= dist3('#16131c', A1.c1) > 150 ? { c1: '#16131c', c2: '#ffffff', shorts: '#16131c', shoe: '#ffffff', shoeB: '#16131c' } : { c1: '#f6f7fb', c2: '#e3261b', shorts: '#f6f7fb', shoe: '#e3261b', shoeB: '#ffffff' }; return [A1, B1];
}
const MATE_BOOST = { shot: .5, dunk: .5, spd: .6, def: .5 };
export function startMatch(cfg) {
  endMatch(); const n = cfg.size, K = kits(cfg), mk = (id, team, i) => { const me = !team && !i, spec = me ? mine(cfg) : byId(id), dup = team === 1 && (cfg.me.includes(id) || n === 1 && dist3(mine(cfg).c1, spec.c1) < 90); const p = new Player(spec, dup && n === 1, { kit: K[team] && me ? { ...K[team], shoe: spec.shoe, shoeB: spec.shoeB, band: spec.band, sleeve: spec.sleeve } : K[team], lod: n > 2 ? 1 : 0 }); if (!team) { const bf = cfg.buff || {}; for (const q of [...prog.perks, ...(bf.pk || [])]) p.pk[q] = true; } p.team = team; p.idx = i; p.slot = i; p.up = team === 0 ? prog.ups(id) : NONE; const bu = me && cfg.buff?.up; if (bu) { p.up = { ...p.up }; for (const k in bu) p.up[k] = Math.min(5, (p.up[k] || 0) + bu[k]); } p.R = roleOf(id).p; p.sk = team === 0 ? { ...MATE_BOOST, dash: 0, ...spec.st, ...prog.stats(id) } : { ...MATE_BOOST, dash: .2, ...spec.st }; if (team === 0 && i && cfg.buff?.mate > 1) for (const k in p.sk) p.sk[k] = Math.min(1.25, p.sk[k] * cfg.buff.mate); p.kitCol = (K[team] || spec).c1; if (!team && !cfg.daily) { const c = prog.tal(id); p.tal = {}; TALENTS.forEach((t, i) => { if (c[i]) p.tal[t[c[i]][0]] = true; }); } p.tune(); if (team) { const k = cfg.diff ?? .3; p.upR = 1 + Math.max(0, k - .4) * .45; p.spd += k * k * (n > 1 ? .45 : .75); for (const q of ['shot', 'dunk', 'def']) p.sk[q] = Math.min(1.2, p.sk[q] + k * k * .18); const w = (cfg.foe?.pow || 0) + clamp(cfg.gap || 0, 0, 1.3) * .8; if (w) { p.upR += w * .14; p.spd += w * .22; for (const q of ['shot', 'dunk', 'def']) p.sk[q] = Math.min(1.3, p.sk[q] + w * .1); } } p.skT = p.skM = team ? rand(4, 9) : id === cfg.me[0] ? 2 : rand(6, 12); p.ai = newBrain(); return p; };
  const T = [cfg.me.slice(0, n).map((id, i) => mk(id, 0, i)), cfg.opp.slice(0, n).map((id, i) => mk(id, 1, i))]; T[0].forEach(p => { p.mates = T[0].filter(q => q !== p); p.opps = T[1]; }); T[1].forEach(p => { p.mates = T[1].filter(q => q !== p); p.opps = T[0]; });
  M = { cfg, size: n, teams: T, all: [...T[0], ...T[1]], hero: T[0][0], rival: T[1][0], holder: null, side: 0, flip: 0, diff: clamp((cfg.diff ?? .3) + [0, 0, .05, .08, .1, .14][n] * clamp((1.5 - (cfg.diff ?? .3)) / .8), 0, 1.5), target: cfg.mode === 'time' ? 1e9 : cfg.target || 11, rd: cfg.mode === 'time' ? { n: 1, of: 3, len: ROUND, t: ROUND, wins: [0, 0], gold: false } : null, score: [0, 0], zone: [0, 0], clock: 20, live: false, wait: 0, over: false, t: 0, seq: [], poss: 0, dunks: [], press: null, aim: null, style: 0, mult: 1, styleT: 0, styleSum: 0, blk: null, later };
  M.all.forEach((p, i) => { p.n = i; p.foe = p.opps[Math.min(p.idx, n - 1)]; p.mark = p.foe; Object.defineProperty(p, 'zone', { configurable: true, get: () => M ? M.zone[p.team] : 0, set: v => { if (M) M.zone[p.team] = v; } }); }); S.hero = M.hero; S.rival = M.rival; M.lead = [T[0][0], T[1][0]];
  if (cfg.mut?.includes('blitz') && !M.rd) M.target = 7; if (cfg.mut?.includes('hot')) cfg.hot = true; court.dark.set(!!cfg.mut?.includes('dark')); arena.start(cfg.arena === false ? null : cfg.court); initRules(cfg);
  M.gap = clamp(cfg.gap ?? (M.diff - .9) * .8 + (cfg.foe?.pow || 0) * .15, -.4, 1.3) + (n > 1 ? .2 : 0); M.edge = Math.max(0, M.gap); M.mem = 0; M.kinds = []; M.ultN = [0, 0]; M.ultT = [0, 0]; // how much stronger is the rival than my fighter: every timed button, his reading of the game and his fakes hang on it
  btrail ||= new Trail({ color: '#ffffff', color2: '#ffffff', width: .16, n: 26, add: false }); eyeT ||= [new Trail({ color: '#fff', color2: '#fff', width: .035, n: 22, add: true, age: .32 }), new Trail({ color: '#fff', color2: '#fff', width: .035, n: 22, add: true, age: .32 })];
  if (cfg.foe?.lead) M.score[1] = cfg.foe.lead; if (cfg.foe?.zone) M.zone[1] = cfg.foe.zone; // campaign rules
  if (cfg.buff?.lead) M.score[0] = cfg.buff.lead; if (cfg.buff?.zone) M.zone[0] = Math.min(1, cfg.buff.zone);
  ui.hud.size?.(n); const own = p => n === 1 || p.spec.id === 'my' ? p.spec : byId(p.spec.id); /* his own colour, not the kit's */ ui.hud.fighters(T[0].map(own), T[1].map(own), M.rd ? 0 : M.target); hudRound(); ui.hud.score(M.score[0], M.score[1]); ui.hud.zone(M.zone[0], 0); Rec.reset(); ball.visible = true; hoop.reset(); S.mode = 'play'; intro();
}
export function endMatch() { if (!M) return; Cine.stop(); arena.stop(); court.dark.set(false); M.spot = null; drawSpot(0); M.all.forEach(p => p.ch.dispose()); M = null; S.hero = S.rival = null; S.cam = null; clearFx(); setVoid(null); clearTime(); marks.hide(); contact([]); ui.hud.target?.(null); ui.hud.marks?.([]); btrail?.clear(); eyeT?.forEach(t => t.clear()); ball.setGlow(null, 0); }
// who faces whom right now: the ball first, then the man you guard
export const nearest = (p, list) => { let b = list[0], bd = 1e9; for (const q of list) { const d = d2(p.pos, q.pos) + (q.state === 'fall' ? 1.2 : 0); if (d < bd) { bd = d; b = q; } } return b; };
function focus() { if (!M || M.size === 1 && (M.rival = M.teams[1][0])) return; const h = M.holder || (B.st === 'shot' ? B.who : B.st === 'pass' ? B.to : null); for (const p of M.all) p.foe = p === h ? nearest(p, p.opps) : h && h.team !== p.team ? h : p.mark && d2(p.mark.pos, p.pos) < 4 ? p.mark : nearest(p, p.opps); M.rival = h && h.team === 1 ? h : M.hero.foe; S.rival = M.rival; }
export function control(p) { if (!p || M.hero === p) return; const o = M.hero; if (M.press === 'main') M.press = null; o.sprint = false; o.ch.auraTo = 0; M.hero = S.hero = p; p.ai.jump = 0; marks.pop(p); }
const later = (d, f) => M.seq.push({ d, f });

function intro() {
  const { hero: h, rival: r } = M; court.flip?.(0); M.side = 0; const place = (T, z, s, yaw) => T.forEach((p, i) => p.place(i ? (i % 2 ? 1 : -1) * (1.3 + (i >> 1) * 1.2) : 0, z + s * (i ? .7 + (i >> 1) * .35 : 0), yaw)); place(M.teams[0], COURT.mid + 1.2, 1, Math.PI); place(M.teams[1], COURT.mid - 1.2, -1, 0); give(h); M.live = false; M.intro = true; M.all.forEach(p => p.act(p === h ? (h.spec.regal ? PO.absCall : PO.point) : p === r ? (r.spec.regal ? PO.absCross : r.spec.id === 'ryuga' ? PO.cross : PO.roar) : pick([PO.cross, PO.idle, PO.ready]))); r.ch.face(1); if (M.size > 2) { h.ch.setLod?.(0); r.ch.setLod?.(0); } marks.hide(); const rift = v => M.all.forEach(p => { if (p.ch.reg) p.ch.reg.show1 = v; }); rift(1);
  A.sfx('whistle', { v: .5, delay: 1.9 }); const w = M.size > 1 ? .9 : 0, n = M.size;
  shot(t => { if (t < .95) { r.ch.headPos(tv); camSet(tw.set(tv.x + .55 - t * .22, tv.y - .28, tv.z + (1.55 + w) * fit()), tx.set(tv.x, tv.y - .12, tv.z), 40, -.07); } else { h.ch.headPos(tv); const k = t - .95; camSet(tw.set(tv.x - .75 + k * .3, tv.y - .2, tv.z - (1.6 + w) * fit()), tx.set(tv.x, tv.y - .14, tv.z), 40, .07); } }, 1.95);
  const nm = p => word(p.spec.name, { font: 'dela', size: .62, x: 0, y: -.52, rot: -.09, col: '#fff', stroke: p.spec.c1, dur: .85, anim: 'slam' }); nm(r); A.sfx('impact', { v: .7 }); kick(.4, .02); later(.95, () => { flash('#fff', .8); kick(.4, .02); A.sfx('don'); nm(h); });
  later(1.95, () => { M.intro = false; rift(0); M.all.forEach(p => { p.cine = null; }); if (n > 2) { h.ch.setLod?.(1); r.ch.setLod?.(1); } r.ch.face(0); S.cam = null; flash('#fff', .5); word(M.rd ? 'РАУНД 1' : 'ДО ' + M.target, { font: 'dela', size: .5, y: .1, col: '#fff', stroke: '#14110f', dur: .7, anim: 'slam' }); A.sfx('drop', { v: .7 }); setup(h, true); });
}
export function give(p) { if (M.holder !== p) caught(p); B.st = 'held'; B.who = p; B.to = B.claim = null; for (const q of M.all) q.has = q === p; M.holder = p; B.hit = B.through = B.make = B.dead = false; S.loose = false; p.hand = -1; p.ai.plan = null; p.ai.hold = 0; p.ai.cutting = 0; if (p.team === 0) control(p); focus(); }
// The attacked hoop is always the origin, so a change of possession turns the whole world by 180 degrees around midcourt. Camera turns with it: on screen nothing jumps.
function flipWorld() {
  M.flip ^= 1; const L = COURT.L, m = v => { v.x = -v.x; v.z = L - v.z; }, n = v => { v.x = -v.x; v.z = -v.z; };
  for (const p of M.all) { m(p.pos); n(p.v); p.ch.yaw += Math.PI; p.y0 += Math.PI; p.fx = -(p.fx || 0); p.fz = -(p.fz || 0); if (p.ch.sway) { n(p.ch.sway); n(p.ch.swv); } p.ch.last.copy(p.pos); p.ch.clearGhosts(); }
  m(ball.pos); n(B.v); if (B.from) m(B.from); for (const p of M.all) if (p.decoy) m(p.decoy); m(cp); m(cl); m(camBase.pos); m(camBase.look); btrail.clear(); eyeT.forEach(t => t.clear()); S.cam = null; court.flip?.(M.flip); M.side ^= 1; arena.flip(); if (B.st === 'pass') { B.tx = -B.tx; B.tz = L - B.tz; }
}
export const side = () => (M && M.side === 1 ? -1 : 1); // which sideline the camera is on
const START = [[0, 19], [-6, 16.4], [6, 16.4], [-3.6, 12.4], [3.6, 12.4]];
export function setup(att, first) {
  const T = M.teams[att.team], D = M.teams[1 - att.team]; if (M.side !== att.team) flipWorld(); clearTime(); S.cam = null; Rec.cut(); M.blk = M.aim = null; M.after = false; for (const p of M.all) p.calm(); const ord = [att, ...att.mates]; ord.forEach((p, i) => { p.slot = i; const q = START[i]; p.place(i ? q[0] : rand(-1.2, 1.2), q[1], Math.PI); }); D.forEach((p, i) => { p.slot = i; const q = START[i], z = i ? Math.max(1.5, q[1] - 4.8) : 13; p.place(i ? q[0] * .85 : 0, z, 0); }); S.camJump = true; M.all.forEach(p => { p.ch.clearGhosts(); p.ch.sil(0); p.ch.face(0); p.ch.visible = true; p.ch.auraTo = 0; p.cine = null; p.ai = Object.assign(p.ai, newBrain(), { t: rand(.4, .8), pz: 19 }); if (M.size > 2) p.ch.setLod?.(1); }); hoop.reset(); give(att); btrail.clear(); ball.setGlow(null, 0);
  if (att.team === 1) control(nearest(att, M.teams[0])); assignMarks(1 - att.team); if (att.team === 1 && M.hero.mark !== att) { const o = att.mark, m = M.hero.mark; M.hero.mark = att; att.mark = M.hero; o.mark = m; if (m) m.mark = o; } focus();
  M.clock = M.size > 2 ? 27 : 23; M.live = false; M.wait = first ? .75 : .45; ui.hud.mode(att.team === 0 ? 'off' : 'def'); M.press = null; ui.hud.ring(null); ui.hud.warn(null); ui.hud.target?.(null); S.mode = 'play'; ui.screen('match'); newBall(att); if (offerDue()) offer();
  if (att.team === 0) { if (M.poss < 1) tip('role', M.hero.spec.name + ', ' + roleOf(M.hero.spec.id).name.toLowerCase() + '. ' + roleOf(M.hero.spec.id).plus); else tip('move', 'Стик до упора: спринт. «Дрибл» со свайпом: финты'); if (M.size > 1) tip('pass', '«Пас» отдаёт туда, куда смотрит стик'); } else tip('def', 'Когда он бросает, бей пальцем точно в точку на мяче');
}
export function tip(id, text) { // every hint is shown once in a lifetime, and never over another one
  if (M.tipId || S.auto || !prog.tip(id)) return; M.tipId = id; ui.hud.hint(text); later(4, () => { if (M.tipId === id) { M.tipId = null; ui.hud.hint(null); } }); }
calm.show = () => S.mode === 'cine' || S.mode === 'edit';
function wipe(cb) { dip(); fx.tear = .12; A.sfx('whoosh', { v: .5 }); cb(); }

// ---------------------------------------------------------------- input
export function press(n) {
  const h = M?.hero; if (!h || M.over) return; if (S.mode === 'cine') return; if (S.mode !== 'play' || !M.live) return;
  if (n === 'ult') { if (h.zone >= 1 && !h.busy() && h.has) startUlt(h); else if (h.zone >= 1 && !h.has && M.holder?.team === 1 && h.state !== 'fall') ultSteal(h); return; }
  if (n === 'dash') return dash(h); if (n === 'skill') { if (!skill(h)) A.sfx('tick', { v: .4 }); return; }
  if (n === 'pass') { if (h.has) return passTo(h); if (M.side === 0 && M.holder?.team === 0) return; return cycle(); }
  if (h.has) { if (n === 'main' && (!h.busy() || h.state === 'feint' || h.state === 'dash')) { if (h.busy()) { h.boost = 0; h.set('move', .05); } shoot(h); M.press = 'main'; } else if (n === 'alt') flick(0, 0); }
  else if (n === 'main') block(h); else if (n === 'alt') steal(h);
}
function cycle() { // take over the best placed defender
  const b = M.holder || M.hero, c = M.teams[0].filter(p => p !== M.hero && p.state !== 'fall').sort((x, y) => d2(x.pos, ball.pos) - d2(y.pos, ball.pos))[0]; if (c) { control(c); A.sfx('tick', { v: .5 }); focus(); }
}
// dribble pad: a flick picks the move from its direction on screen, a tap uses the stick or goes between the legs
export function flick(dx, dy) {
  const h = M?.hero; if (!h || !M.live || S.mode !== 'play' || !h.has) return; let l = Math.hypot(dx, dy); if (l < .01) { dx = ui.input.x; dy = ui.input.y; l = Math.hypot(dx, dy); if (l < .35) return feint(h, 'legs'); }
  toWorld(dx / l, dy / l, tw); const d = Math.hypot(h.pos.x, h.pos.z) || 1, ax = -h.pos.x / d, az = -h.pos.z / d, f = tw.x * ax + tw.z * az, s = tw.z * ax - tw.x * az; // s > 0: to the right hand side facing the hoop
  const kind = f < -.62 ? 'step' : f > .72 ? 'hesi' : (s > 0) === (h.hand < 0) ? 'spin' : h.lastKind === 'cross' && h.comboT > 0 ? 'behind' : 'cross'; feint(h, kind, tw.x, tw.z);
}
export function release(n) { if (!M || n !== 'main') return; const h = M.hero; if (M.press === 'main') { M.press = null; letGo(h); } }

// ---------------------------------------------------------------- offence
export const inDunk = p => { const d = Math.hypot(p.pos.x, p.pos.z), far = Math.min(p.beast > 0 ? 7.6 : 6.4, (p.beast > 0 ? 1.4 : 0) + 3.1 + p.sk.dunk * 1.3 + p.R.take + UP.dunk.take(p.up.dunk) + (p.runK > .5 ? .9 : 0) + (p.pk.p_spring ? .5 : 0) + (p.hop > 0 ? 3 : 0)) + (p.hop > 0 ? 3.2 : 0) + leapC(p); const toward = -(p.v.x * p.pos.x + p.v.z * p.pos.z) / (d || 1); return d < 1.7 || (d < far && toward > 1.2); };
const SIGN = { ren: 'eastbay360', yuki: 'cradle', kai: 'whirl720', kage: 'reverse', ryuga: 'scorpion', mika: 'doubleclutch', bruno: 'elbow', amara: 'lookaway', jin: 'jumpman', goro: 'hammer2', taro: 'flip', nana: 'cradle', tetsu: 'elbow', dan: 'legs', riko: 'windmill', noa: 'reverse', rei: 'jumpman', zero: 'eastbay360', bit: 'legs', aiko: 'cradle', hiro: 'lookaway', gin: 'hammer2', sena: 'reverse', vlad: 'windmill', jay: 'legs', lola: 'flip', nami: 'reverse', lei: 'whirl720', anj: 'jumpman', rex: 'hammer2', astra: 'eastbay360', akuma: 'scorpion', absolute: 'eastbay360' };
export function shoot(p, q) {
  const soft = p !== M.hero && !S.auto && Math.random() < (p.sk.dunk < .6 ? .5 : .16); if (!forced && inDunk(p) && !soft) return dunk(p, q); const d = Math.hypot(p.pos.x, p.pos.z), toward = -(p.v.x * p.pos.x + p.v.z * p.pos.z) / (d || 1), lat = Math.hypot(p.v.x, p.v.z);
  let k = 'shoot'; if (toward < -1.4) k = Math.random() < .5 ? 'fade' : 'flamingo'; else if (lat > 3) k = 'runner'; else if (d > COURT.arc) k = ['yuki', 'dan', 'sena', 'rex', 'astra'].includes(p.spec.kin || p.spec.id) || p.mega > 0 || Math.random() < .3 ? 'cannon' : 'shoot'; else if (Math.random() < .25) k = 'flamingo';
  if (p.sep > 0 && d > 3) k = 'fade'; if (d < 3 && (lat > 1.6 || soft)) k = 'layupR'; else if (d < 4.4 && toward > 1.4) k = 'floater'; if (forced) { k = forced; forced = null; } p.drive = k === 'layupR' ? 3.4 : k === 'floater' ? 1.6 : 0; p.sl = rand(.46, .68); p.clip = PO.C[k]; p.kindS = k; p.contested = 0; p.rel = false; p.want = null; p.q = q; p.set('shoot', .06); p.d0 = d; p.pts = d > COURT.arc ? (p.mega > 0 ? 4 : 3) : 2; takeSpot(p); A.sfx('load');
  if (p === M.hero) M.mem = clamp(M.mem - .45, -1, 1); if (p === M.hero) tip('ring', 'Отпусти, когда кольцо сожмётся');
  else if (p.team === 1) openAim(p);
}
// how forgiving the release is: role x upgrade x moment
export function winK(p, three) { const R = p.R; return (three ? R.three : R.mid) * UP.shot.win(p.up.shot) * (p.assist > 0 ? 1.45 : 1) * (R.off > 1 && (p.comboT > 0 || p.sep > 0) ? R.off : 1) * (p.up.shot >= 5 && p.hot >= 2 ? 1.3 : 1) * (p.pk.p_hot && p.hot >= 1 ? 1.25 : 1) * (p.flowT > 0 ? UP.flow.win(p.up.flow) : 1) * winC(p) * (p.sure2 ? 2 : 1) * (p.team === 0 ? 1 - M.edge * .38 : 1); }
const shotW = p => (.038 + p.sk.shot * .026) * lerp(1.1, .72, M.diff) * winK(p, p.pts > 2) * (p.mega > 0 && p.pts > 2 ? 1.6 : 1) * (p.focus > 0 ? 2.4 : 1 - clamp(contest(p)) * .4) * (p.sep > 0 ? 1.3 : 1) * (p.runK > .5 ? .75 : 1);
const dunkW = p => (lerp(.05, .026, M.diff) + p.sk.dunk * .014) * (p.up.dunk >= 5 ? 2 : 1 + p.up.dunk * .06) * (p.flowT > 0 ? UP.flow.win(p.up.flow) : 1) * (p.team === 0 ? 1 - M.gap * .35 : 1);
function letGo(p) { if (p.state === 'shoot' && !p.rel && p.want === null) p.want = p.st; else if (p.state === 'dunk' && !p.dk.rel) { p.dk.rel = true; const e = Math.abs(p.dk.u - .57); p.dk.q = e < dunkW(p) ? 2 : e < .12 ? 1 : 0; if (p.dk.q === 2) perfectFx(p); } }
function perfectFx(p) { A.sfx('perfect', { v: 1 }); p.ch.auraK = 1.3; p.ch.headPos(tv); burst('glint', p.ch.palm(-1, tw), { n: 5, col: '#fff', size: .9, life: .4, spd: .2 }); kick(.25, .02, 0, .5); }
let forced = null; export const dunkAs = (p, n) => { forced = n; dunk(p, 2); }, shootAs = (p, n) => { forced = n; shoot(p); }; // dev
function dunk(p, q) {
  const far = Math.hypot(p.pos.x, p.pos.z), run = Math.hypot(p.v.x, p.v.z), a0 = Math.atan2(p.pos.x, Math.max(.35, p.pos.z)), a = clamp(a0, -1.25, 1.25), D = .47; const cap = .3 + p.sk.dunk * .72 + (p.runK > .5 ? .1 : 0), sg = SIGN[p.spec.kin || p.spec.id]; let list = PO.DUNKS.filter(k => far >= k.min && far <= k.max && k.power <= cap && !M.dunks.includes(k.name)); if (!list.length) list = PO.DUNKS.slice(0, 2); if (list.length > 3) list = list.filter(k => k.power >= .3); const df = forced ? PO.DUNKS.find(k => k.name === forced) : list.find(k => k.name === sg && Math.random() < .4) || pick(list), name = df.name; forced = null; M.dunks.push(name); if (M.dunks.length > 3) M.dunks.shift(); const fancy = (M.calm = (M.calm || 0) + 1) > 1 && Math.random() < (p.team === 0 ? .22 + df.power * .25 : .14); if (fancy) M.calm = 0;
  p.dk = { df, fancy, u: 0, dur: 1.02, name, clip: PO.C[name], x0: p.pos.x, z0: p.pos.z, x1: Math.sin(a) * D, z1: Math.cos(a) * D, d: far, peak: 1.35 + p.sk.dunk * .28 + (p.hop > 0 ? .55 : 0), rel: false, q: q ?? -1, slam: false, cut: 0 }; p.set('dunk', .05); p.pts = 2; p.d0 = far; takeSpot(p); A.sfx('whooshBig', { v: .7 }); A.sfx('squeak', { v: .6 }); burst('dust', p.pos, { n: 10, spd: 3, size: .4 }); ring(tv.set(p.pos.x, .03, p.pos.z), { col: '#fff', r: 1.4, life: .35, axis: 'y', width: .12 }); kick(.25, .01, .06, .7);
  if (p === M.hero) { M.mem = clamp(M.mem + .35, -1, 1); tip('dunk', 'Отпусти в кольце — будет постер'); } else if (p.team === 1) openAim(p);
  if (fancy || p === M.hero && Math.random() < .3) dunkCam(p);
}
// low, side, from-behind-the-glass and overhead angles
function dunkCam(p) {
  const v = pick([0, 1, 3, 1]), sd = p.dk.x0 > 0 ? -1 : 1; p.dk.cam = v;
  shot((t) => { const u = p.state === 'dunk' ? p.dk.u : 1, c = p.ch.chestPos(tv), f = portrait() ? 1.5 : 1.05, k = smooth(.5, .8, u) * .55; if (u < .12 || (p.team === 1 && M.aim && u < .5)) return playCam(.016);
    tx.set(lerp(c.x, 0, k), lerp(c.y + .15, 2.95, k), lerp(c.z, .1, k)); // keep the flyer framed, ease to the rim
    if (v === 0) camSet(tw.set(c.x + sd * (1.5 + t * .15) * f, .45, c.z + 1.75 * f), tx, 56, sd * .1);
    else if (v === 1) camSet(tw.set(c.x + sd * 3.0 * f, c.y + .1, c.z + .5), tx, 50, -sd * .06);
    else if (v === 2) camSet(tw.set(sd * 1.55, 3.5 + t * .25, -1.0), tx, 66, sd * .12);
    else camSet(tw.set(c.x + sd * 1.3 * f, c.y + 1.9, c.z + 1.7 * f), tx, 56, sd * .14); }, 4);
}
const NAMES = { snatch: 'СНЭТЧ', doublecross: 'ДВОЙНОЙ КРОСС', shamgod: 'ШЕМГОД', cross: 'КРОССОВЕР', legs: 'МЕЖДУ НОГ', behind: 'ЗА СПИНОЙ', spin: 'РАЗВОРОТ', step: 'СТЕПБЭК', hesi: 'ХЕЗИ' };
const COST = { legs: .14, hesi: .2, cross: .23, behind: .25, step: .27, spin: .3 }; // breath per move, 1 is a full ring
function breath(p, kind) { // false: too tired for this move
  const beat = p.lastF !== undefined && M.t - p.lastF > .3 && M.t - p.lastF < .72, c = (COST[kind] || .24) * p.R.wind * UP.spd.drib(p.up.spd) * (p.pk.p_wind ? .67 : 1) * (own(p.team, 'lungs') ? has(p.team, 'lungs') : 1) * (beat ? .8 : 1);
  if (p.wind < c && !(p.beat > 0)) { p.cdF = .3; if (p === M.hero && !(M.t - (M.windTip ?? -9) < .9)) { M.windTip = M.t; ui.hud.toast('Нет сил', { col: '#ff8a7a', dur: 600 }); ui.hud.noWind?.(); A.sfx('deny', { v: .5 }); tip('wind', 'Кольцо вокруг «Дрибла» показывает силы. Подожди секунду, отдай пас или бросай'); } return false; }
  if (!(p.beat > 0)) p.wind -= c; p.windT = .5; return true;
}
// a lunge can be punished, but a strong rival fakes it or stays on his feet
const slips = f => f.team === 0 || !f.ai?.fk && Math.random() < (1.25 - M.diff * .5) * (1 - M.edge * .4);
function read(p, f, kind) { // the same move again and again: a good defender takes the ball away
  if (p !== M.hero || f.team !== 1) return false; const L = M.kinds; L.push(kind); if (L.length > 5) L.shift(); const n = L.filter(k => k === kind).length; if (n < 3 || p.safe > 0 || f.state !== 'move' || f.lag > .15 || d2(p.pos, f.pos) > 2.1 || Math.random() > (n - 2) * (.06 + M.diff * .1 + M.edge * .2)) return false; L.length = 0;
  later(.14, () => { if (!p.has || p.state !== 'feint' && p.state !== 'move' || f.state === 'fall' || d2(p.pos, f.pos) > 2.4) return; stolen(f, p); ui.hud.toast('Прочитал. Меняй финты', { col: '#ff5a5a', dur: 1500 }); }); return true;
}
export function feint(p, kind, x, z) {
  if (p.cdF > 0 || !p.has || (p.state !== 'move' && !(p.state === 'feint' && p.st > MOVES[p.kind].d * .7))) return; const f = p.foe, d = Math.hypot(p.pos.x, p.pos.z) || 1, ax = -p.pos.x / d, az = -p.pos.z / d;
  if (x === undefined) { x = p.mx; z = p.mz; if (Math.hypot(x, z) < .3) { const q = p.hand < 0 ? 1 : -1; x = -az * q + ax * .3; z = ax * q + az * .3; } } const l = Math.hypot(x, z) || 1; x /= l; z /= l; kind ||= pick(['cross', 'behind', 'spin', 'cross', 'step']); if (!breath(p, kind)) return; if (kind === 'step' && x * ax + z * az > -.3) { x = -ax; z = -az; } p.fx = x; p.fz = z;
  const rhythm = p.beat > 0 || p.lastF !== undefined && M.t - p.lastF > .3 && M.t - p.lastF < .72, same = p.lastKind === kind && p.comboT > 0; p.lastF = M.t; p.combo = p.comboT > 0 ? p.combo + (same ? .4 : rhythm ? 1.25 : 1) : 1; p.comboT = 1.25; p.cdF = MOVES[kind].d * .75; p.lastKind = kind;
  const mv = kind === 'cross' && p.combo >= 2 && Math.random() < .5 ? 'doublecross' : kind === 'behind' && p.combo >= 2 && Math.random() < .55 ? 'shamgod' : kind === 'step' && Math.random() < .4 ? 'snatch' : kind; p.kind = mv; p.cdF = MOVES[mv].d * (p.R.ankle > 1.5 ? .55 : .75); p.from0 = p.hand; p.fs = x * az - z * ax > 0 ? 1 : -1; p.y0 = p.ch.yaw; p.set('feint', .05); if (mv !== 'hesi' && mv !== 'step' && mv !== 'doublecross') p.hand *= -1; if (kind === 'step') p.sep = 1.1; A.sfx(MVS[mv]); if (mv === 'doublecross') A.sfx('mvLegs', { v: .7, delay: .14 }); if (rhythm) A.sfx('pluck', { v: .8, rate: LADDER[Math.min(5, Math.floor(p.combo) - 1)] || 1, vary: false }); if (kind !== 'legs') for (let i = 0; i < 4; i++) M.seq.push({ d: i * .055, f: () => p.ch.ghost(.32, .7) }); kick(.12, .012, 0, .25); burst('dust', p.pos, { n: 5, spd: 2, size: .25 });
  if (p === M.hero) { const n = Math.floor(p.combo); ui.hud.toast(NAMES[mv] + (n > 1 ? ' x' + n : ''), { col: rhythm ? p.spec.c2 : '#ffffff', dur: 700, k: 'move' }); if (rhythm) gain(p, .025); style(kind === p.prevKind ? 20 : 45 * (rhythm ? 1.6 : 1)); p.prevKind = kind; }
  const D = d2(p.pos, f.pos); if (D < 2.6 && f.state !== 'fall') {
    if (f.state === 'steal') f.cdS = Math.max(f.cdS, 1.1); const punished = (f.state === 'wind' || (f.state === 'steal' && f.st < .3) || f.state === 'block') && slips(f), odds = [0, .07, .26, .46, .62][Math.min(4, Math.floor(p.combo))] * (f.team === 1 ? 1 - M.gap * .35 : 1) * (kind === 'step' || kind === 'hesi' ? 1.2 : 1) * (f.team === 1 ? Math.max(.22, 1 - M.diff * .62) : lerp(.12, .4, M.diff)) * p.R.ankle * f.R.feet * (p.beat > 0 ? 1.5 : 1);
    if (!punished && read(p, f, kind)) return; if (punished || snapped(p, f) || Math.random() < odds) ankles(p, f, punished); else { bite(f, x, z, kind === 'legs' ? .5 : f.team === 1 ? lerp(1.15, .7, M.diff) : .5); f.lag = (f.team === 1 ? lerp(.42, .2, M.diff) * p.R.lag : .16 * (p.R.lag - 1)) + (p.beat > 0 ? .3 : 0); gain(p, .07); }
  }
}
export function ankles(p, f, clean, quiet) {
  f.fallK = (clean || Math.random() < .4) && !(f.team && Math.random() < M.diff - .6) ? 1 : 0; if (f.team && f.ai) f.ai.steal = Math.max(f.ai.steal, lerp(.8, 4.5, M.diff)); /* a good defender learns and lunges less */ f.set('fall', .06); f.v.set(-p.fx * 2.4, 0, -p.fz * 1.2 - .4); p.stat.ankle++; flowOut(f, true); feed(p, .3); p.wind = Math.min(1, p.wind + .2); gain(p, .3); p.ch.auraK = 1; const mine = p.team === 0; ui.hud.warn(null); f.ch.face(3); later(1.4, () => f.ch.face(0));
  A.sfx('slip'); A.sfx('crowdOoh', { v: mine ? .7 : .4, delay: .12 }); inkHit(p.spec.c2); hitstop(.07); slow(.22, mine ? .85 : .45); kick(.7, .035, .1, .9); sfxText('ズザァ', { col: p.spec.c2, side: p.fx > 0 ? -1 : 1 }); if (!quiet) word(mine ? 'ЩИКОЛОТКИ' : 'ПОЙМАЛ', { font: 'dela', size: .9, y: .34, rot: -.06, col: '#fff', stroke: p.spec.c1, dur: .8, anim: 'slam' }); Rec.mark('ankle', p, 3, .1);
  if (mine && !quiet && Math.random() < .5) shot(t => { const c = f.ch.chestPos(tv), s = p.pos.x > f.pos.x ? -1 : 1; camSet(tw.set(c.x + s * 2.3 * fit(), .55, c.z + 1.9 * fit() - t * .5), tx.set(lerp(c.x, p.pos.x, .35), .95, lerp(c.z, p.pos.z, .35)), 52, s * .09); }, .8);
}

// ---------------------------------------------------------------- defence
export function block(p, far) {
  if (p.cdJ > 0 || p.busy()) return false; const f = p.foe, D = d2(p.pos, f.pos); p.swat = 0; p.set('block', .05); p.cdJ = 1.05; p.fx = p.fz = 0; const max = far ? 13 : 7; if (D < (far || 3) && (f.has || far)) { const tz = f.state === 'dunk' ? tv.set(f.dk.x1, 0, f.dk.z1 + .55) : tv.copy(f.pos).add(tw.set(-f.pos.x, 0, -f.pos.z).normalize().multiplyScalar(.75)); p.fx = (tz.x - p.pos.x) / .32; p.fz = (tz.z - p.pos.z) / .32; const l = Math.hypot(p.fx, p.fz); if (l > max) { p.fx *= max / l; p.fz *= max / l; } } else { p.fx = p.v.x; p.fz = p.v.z; } A.sfx('whoosh', { v: .5 }); return true;
}
// ---- precise targets: the finger has to land on the point while the ring closes
const REACH = 3.7, reach = h => REACH - M.gap * .7 + h.R.block + UP.def.reach(h.up.def) + (h.pk.p_wall ? .5 : 0) + has(h.team, 'reach') + (M.lowG ? .5 : 0);
export function fakeAim(p) { // a pump fake looks like a shot: whoever taps too early flies past
  const h = M.hero; if (S.auto || M.aim || p.team !== 1 || h.state !== 'move' || d2(h.pos, p.pos) >= reach(h)) return; M.aim = { kind: 'block', by: h, who: p, fake: true }; slow(lerp(.5, .66, M.diff) + M.gap * .2, .4, false); A.sfx('targetOn', { v: .7 });
}
function openAim(p) { // an opponent goes up: offer the point if the hero can get there
  if (p.focus > 0) return;
  let h = M.hero, D = d2(h.pos, p.pos), by = h; if (D >= reach(h) || h.state === 'fall') { const m = nearest(p, M.teams[0]), dm = d2(m.pos, p.pos); if (m !== h && dm < 2.6 - M.edge * 1.3 && m.state === 'move') { by = m; D = dm; } } h = by; if (S.auto) { if (D < reach(h) && !h.busy()) M.aim = { kind: 'block', by, who: p, D, auto: rand(-.3, .3) }; return; }
  if (D < reach(h) && h.state !== 'fall') { M.aim = { kind: 'block', by, who: p, D }; slow((p.state === 'dunk' ? .62 : lerp(.5, .66, M.diff)) + M.gap * .2, .5, false); A.sfx('targetOn', { v: .7 }); tip('block', 'Бей точно в точку, когда кольцо сойдётся'); } else if (D < 7) tip('close', 'Далеко. Сокращай дистанцию «Рывком»');
}
const aimT = () => { const a = M.aim, p = a.who; if (a.kind === 'block') return p.state === 'shoot' || a.fake && p.state === 'pump' ? p.st / .52 : p.state === 'dunk' ? (p.dk.u - .1) / .42 : 9; if (a.kind === 'rebound') return a.t / a.T; return a.t / a.T; };
function stepAim(dt) {
  let a = M.aim; const h = M.hero; if (a) { a.t = (a.t || 0) + dt; const t = aimT(); if (a.kind === 'block' && (t > (a.fake ? .84 : 1.35) || a.who.state !== 'pump' && !['shoot', 'dunk'].includes(a.who.state) || a.who.dk?.slam && a.who.state === 'dunk')) a = M.aim = null; else if (a.kind === 'rebound' && (!S.loose || t > 1.3)) a = M.aim = null; else if (a.kind === 'alley' && B.st !== 'pass') a = M.aim = null; else if (a.auto !== undefined && t > 1 + a.auto) { tap({ hit: Math.random() < .5, d: rand(.1, .9), t }); a = M.aim; } }
  if (!a && S.loose && B.hit && !B.dead && B.v.y < 0 && ball.pos.y > 2.2 && !h.busy() && d2(h.pos, ball.pos) < 3.2 * Math.max(.9, h.R.reb ** .7) && B.reb !== M.poss) { B.reb = M.poss; const T = Math.max(.28, (-B.v.y + Math.sqrt(Math.max(0, B.v.y * B.v.y + 2 * G * (ball.pos.y - 2.3)))) / G); a = M.aim = { kind: 'rebound', who: null, t: 0, T, auto: S.auto ? rand(-.2, .2) : undefined }; if (!S.auto) { slow(.6, .3, false); A.sfx('targetOn', { v: .5, rate: 1.2 }); tip('reb', 'Подбор: тоже бей в точку на мяче'); } }
  if (a && !S.auto) { const [x, y] = toScr(ball.pos); ui.hud.target?.({ x, y, t: clamp(aimT()), r: 46 - M.gap * 8, kind: a.kind }); } else ui.hud.target?.(null);
}
export function tap({ hit, d = 1 }) {
  if (S.mode === 'cine') return Cine.hit(hit); const a = M?.aim; let h = M?.hero; if (!a || S.mode !== 'play') return; const t = aimT(), e = Math.abs(t - 1), q = !hit ? 0 : e < .13 * (1 - M.gap * .3) && d < .62 ? 2 : e < .3 * (1 - M.gap * .4) ? 1 : 0; M.aim = null; ui.hud.target?.(null);
  if (a.kind === 'alley') { B.alley = q; A.sfx(q === 2 ? 'targetPerfect' : q ? 'targetHit' : 'targetMiss'); return; }
  if (a.kind === 'rebound') { if (!q) { A.sfx('targetMiss'); block(h); return; } h.set('block', .05); h.cdJ = .8; const T = .16; h.fx = clamp((ball.pos.x - h.pos.x) / T, -14, 14); h.fz = clamp((ball.pos.z - h.pos.z) / T, -14, 14); A.sfx(q === 2 ? 'targetPerfect' : 'targetHit'); B.claim = h; later(T, () => { B.claim = null; if (!S.loose || h.state !== 'block') return; grab(h, true); if (q === 2) { style(120, 'ПОДБОР'); gain(h, .08); } }); return; }
  const p = a.who; if (q && a.by && a.by !== h) control(a.by); h = M.hero; if (['fall', 'steal'].includes(h.state)) return; h.set('move', .04); h.cdJ = 0; if (a.fake) { A.sfx('targetMiss'); block(h); h.cdJ = 1.4; h.lag = .5; p.set('move', .06); p.boost = .5; p.freeLook = 1; if (p.ai) { p.ai.plan = 'drive'; p.ai.t = 0; p.ai.tm = 0; } ui.hud.toast('Купился на обман', { col: '#ff5a5a' }); return; } if (!q) { A.sfx('targetMiss'); block(h); p.freeLook = 1; ui.hud.toast(!hit ? 'Мимо точки' : t < 1 ? 'Рано' : 'Поздно', { col: '#ffffff' }); return; }
  A.sfx(q === 2 ? 'targetPerfect' : 'targetHit'); block(h, reach(h) + 1); for (let i = 0; i < 3; i++) later(i * .04, () => h.ch.ghost(.3, .8)); M.blk = { by: h, q, who: p }; if (p.state === 'shoot' && p.rel && !p.has) return resolveBlk(p);
}
function resolveBlk(o) { // called at the release or the slam
  const b = M.blk; if (!b || b.who !== o) return false; M.blk = null; const h = b.by; 
  if (b.q === 1 && Math.random() > (h === M.hero ? .8 : .6) - M.gap * .45) { ui.hud.toast('Задел, но не накрыл', { col: '#ffffff' }); return false; } // only a precise block is a sure one
  h.stat.pblock = (h.stat.pblock || 0) + (b.q === 2 ? 1 : 0); if (b.q === 2) { blocked(h, o, true); later(.32, () => { if (S.loose) { word('ЗАБРАЛ', { font: 'dela', size: .6, y: .2, col: h.spec.c2, stroke: h.spec.ink, dur: .6, anim: 'zoom' }); grab(h); } }); style(300, 'ИДЕАЛЬНЫЙ БЛОК'); } else { blocked(h, o, true); style(150, 'БЛОК'); } return true;
}
// ---- dash: two charges, slips past a lunge, closes out on defence
export function dash(p) {
  if (p.dashN < 1 || ['fall', 'dunk', 'hang', 'shoot', 'dash', 'block', 'pass', 'skill', 'grab', 'emote'].includes(p.state)) return; if (p === M.hero && p.dashN < 1) return; let x = p.mx, z = p.mz; if (Math.hypot(x, z) < .25) { x = Math.sin(p.ch.yaw); z = Math.cos(p.ch.yaw); } const l = Math.hypot(x, z) || 1; p.dashN--; p.fx = x / l; p.fz = z / l; p.stat.dash = (p.stat.dash || 0) + 1; const f = p.foe, D = d2(p.pos, f.pos); p.set('dash', .05); for (let i = 0; i < 4; i++) later(i * .05, () => p.ch.ghost(.3, .8)); A.sfx('dash', { v: .9 }); burst('dust', p.pos, { n: 7, spd: 3, size: .3 }); if (p === M.hero) kick(.2, .02, .05, .6);
  if (p.has && D < 2.6 && (f.state === 'wind' || (f.state === 'steal' && f.st < .35))) { A.sfx('dodge'); if (p.team === 0) style(160, 'УВОРОТ'); if (slips(f)) ankles(p, f, true); else f.lag = .3; }
}
export function steal(p) {
  const f = M.holder; if (p.cdS > 0 || p.busy()) return; if (!f || f.team === p.team) { p.cdS = .5; p.set('steal', .04); p.fx = Math.sin(p.ch.yaw); p.fz = Math.cos(p.ch.yaw); return; } dir2(p.pos, f.pos, tv); p.fx = tv.x; p.fz = tv.z; p.cdS = .95; p.set('steal', .04); A.sfx('whoosh', { v: .5, rate: 1.2 });
  later(.12, () => { if (f.parry > 0 && f.has && d2(p.pos, f.pos) < 2.1) return stolen(p, f); if (p.parry > 0 && f.has && !(f.safe > 0) && d2(p.pos, f.pos) < 2.3 && ['move', 'feint', 'pump'].includes(f.state)) return stolen(p, f); if (f.safe > 0 && d2(p.pos, f.pos) < 2) { p.lag = .5; return; } if (!f.has || d2(p.pos, f.pos) > 1.75 || (f.state !== 'move' && f.state !== 'pump')) { if (f.state === 'feint' && d2(p.pos, f.pos) < 2.2 && p.team === 0 && Math.random() < .35 + M.diff * .4) ankles(f, p, true); return; } const ch = p === M.hero ? (f.exposed > 0 ? .9 : (.5 + p.sk.def * .15 - M.diff * .28 - M.edge * .12) * p.R.steal + UP.def.steal(p.up.def)) : p.team === 0 ? .35 : lerp(.35, .8, M.diff) * p.R.steal * (f.pk.p_hands ? .55 : 1); if (Math.random() < ch + has(p.team, 'thief')) stolen(p, f); else p.lag = .5; });
}
export function stolen(p, f) { if (f.parry > 0) return parry(f, p); p.stat.steal++; trapped(p); feed(p, .4); if (p.up.def >= 5) p.haste = 2; gain(p, .26); give(p); f.lag = .8; f.set('move', .1); A.sfx('snatch'); turnover(p); inkHit(p.spec.c2); hitstop(.06); slow(.4, .3); kick(.5, .025, .06, .6); word('ОТБОР', { font: 'dela', size: .7, y: .32, rot: .06, col: '#fff', stroke: p.spec.c1, dur: .65, anim: 'slam' }); sfxText('バシッ', { col: p.spec.c2, side: 1 }); burst('spark', ball.pos, { n: 18, col: p.spec.c2, spd: 7, life: .35 }); Rec.mark('steal', p, 2, 0); }
function parry(p, f) { // whoever reached for the ball gets hit back
  p.fx = Math.sign(p.pos.x - f.pos.x) || 1; p.fz = 0; if (f.state === 'fall') return; f.set('move', .04); ankles(p, f, true, true); A.sfx('sFist'); word('КОНТРАТАКА', { font: 'dela', size: .7, y: .34, rot: -.05, col: '#fff', stroke: p.spec.ink, dur: .8, anim: 'slam' }); for (let i = 0; i < 4; i++) later(i * .04, () => { ring(f.ch.chestPos(tv), { col: i % 2 ? '#fff' : p.spec.aura, r: 1 + i * .3, life: .25, axis: 'cam', width: .3 }); p.ch.ghost(.25, .9); }); if (!p.team) style(180, 'КОНТРАТАКА'); }
function turnover(p) { if (M.side !== p.team) { flipWorld(); assignMarks(1 - p.team); } M.clock = M.size > 2 ? 27 : 23; M.poss++; M.aim = M.blk = null; if (p.team === 1) { if (M.hero.state === 'fall') control(nearest(p, M.teams[0])); } focus(); ui.hud.mode(p.team === 0 ? 'off' : 'def'); ui.hud.ring(null); ui.hud.warn(null); M.press = null; }
function grab(p, high) { const was = M.side; give(p); p.gotFrom = null; if (!high) p.set('move', .12); A.sfx('rebound', { v: .5 }); if (was !== p.team) turnover(p); else { M.clock = Math.max(M.clock, 14); M.poss++; ui.hud.mode(p.team === 0 ? 'off' : 'def'); } if (p.team === 0) ui.hud.toast(was === 0 ? 'Подобрали' : 'Наш мяч', { col: M.hero.spec.c2 }); }

// ---------------------------------------------------------------- passing
export function lane(a, b) { let m = 9; const dx = b.pos.x - a.pos.x, dz = b.pos.z - a.pos.z, L = dx * dx + dz * dz || 1; for (const o of a.opps) { if (o.state === 'fall') continue; const u = clamp(((o.pos.x - a.pos.x) * dx + (o.pos.z - a.pos.z) * dz) / L, .12, 1); m = Math.min(m, Math.hypot(a.pos.x + dx * u - o.pos.x, a.pos.z + dz * u - o.pos.z)); } return m; }
export function inWay(a, b) { // the man who really stands on the line, not somebody next to it
  const dx = b.pos.x - a.pos.x, dz = b.pos.z - a.pos.z, L = dx * dx + dz * dz || 1; let w = null, bd = .55; for (const o of a.opps) { if (o.state === 'fall' || o.slowT > 0 || o.fooled > 0) continue; const u = ((o.pos.x - a.pos.x) * dx + (o.pos.z - a.pos.z) * dz) / L; if (u < .06 || u > .94) continue; const d = Math.hypot(a.pos.x + dx * u - o.pos.x, a.pos.z + dz * u - o.pos.z); if (d < bd) { bd = d; w = o; } } return w;
}
export function pickMate(h) { // stick direction first, otherwise the best open man
  if (!h.mates?.length) return null; const sx = h.mx, sz = h.mz, l = Math.hypot(sx, sz); let b = null, bs = -1e9; for (const m of h.mates) { if (m.state === 'fall') continue; const dx = m.pos.x - h.pos.x, dz = m.pos.z - h.pos.z, D = Math.hypot(dx, dz) || 1, dir = l > .35 ? (dx * sx + dz * sz) / (D * l) : 0, open = d2(m.pos, nearest(m, m.opps).pos); const s = dir * 3.2 + clamp(open, 0, 3) * .45 + clamp(lane(h, m), 0, 1.5) * .7 - (inWay(h, m) ? 1.1 : 0) - D * .05 - Math.hypot(m.pos.x, m.pos.z) * .06; if (s > bs) { bs = s; b = m; } } return b;
}
function passTo(h) { const m = pickMate(h); if (m && (!h.busy() || h.state === 'feint' || h.state === 'dash')) { h.set('move', .04); pass(h, m); } }
export function pass(p, m) {
  if (!p.has || !m) return; const D = d2(p.pos, m.pos), T0 = Math.max(.24, D / 15), px = m.pos.x + m.v.x * T0 * .9, pz = m.pos.z + m.v.z * T0 * .9, R = Math.hypot(px, pz), alley = R < 3.4 && (m.ai.cutting > 0 || (m.mx * m.pos.x + m.mz * m.pos.z) < -.3) && D > 2.4;
  p.set('pass', .05); p.pk = Math.abs(p.pos.x) + D > 9 ? 'passOver' : pick(['passChest', 'passNoLook', 'passChest']); p.pdir = Math.atan2(m.pos.x - p.pos.x, m.pos.z - p.pos.z); p.passTo = m; p.alley = alley; A.sfx('whoosh', { v: .4 });
}
function throwBall(p) {
  const m = p.passTo; if (!p.has || !m) return; p.has = false; M.holder = null; p.ch.palm(-1, ball.pos); const al = p.alley, D = d2(p.pos, m.pos), T = Math.max(al ? .55 : .17, D / (al ? 11 : 18)); B.st = 'pass'; B.who = B.pas = p; B.to = m; B.t = 0; B.T = T; B.tx = al ? m.pos.x * .3 : m.pos.x + m.v.x * T * .85; B.tz = al ? Math.max(.75, m.pos.z * .3) : m.pos.z + m.v.z * T * .85; const ty = al ? 3.0 : 1.35; B.v.set((B.tx - ball.pos.x) / T, (ty - ball.pos.y) / T + G * T / 2, (B.tz - ball.pos.z) / T); B.from = (B.from || V()).copy(ball.pos); B.wall = al ? null : inWay(p, m); B.tried = new Set(); B.alley = undefined; B.isAlley = al; S.loose = false; btrail.clear(); trailCol('#ffffff', p.spec.c2, .09, false); A.sfx('pass', { v: .8 }); p.stat.pass = (p.stat.pass || 0) + 1; if (p.team === 0) control(m); focus();
  if (al) { m.ai.cutting = 0; m.set('move', .05); m.alleyGo = 1; dunk(m, p.team === 0 ? undefined : 1); m.dk.alley = true; m.dk.dur = Math.max(.92, T / .42); if (p.team === 0) { M.aim = { kind: 'alley', who: m, t: 0, T, auto: S.auto ? rand(-.2, .2) : undefined }; slow(.5, .5); A.sfx('alley'); word('АЛЛЕЙ', { font: 'dela', size: .6, y: .36, col: '#fff', stroke: p.spec.c1, dur: .5, anim: 'slam' }); } }
}
function cut(o) { o.stat.steal++; trapped(o); feed(o, .4); give(o); if (o.state !== 'dash') o.set('move', .1); A.sfx('snatch'); inkHit(o.spec.c2); hitstop(.05); kick(.4, .02, .05, .5); word('ПЕРЕХВАТ', { font: 'dela', size: .7, y: .32, col: '#fff', stroke: o.spec.c1, dur: .65, anim: 'slam' }); gain(o, .2); Rec.mark('steal', o, 2, 0); turnover(o); }
function stepPass(dt) { // the ball homes in on the hands: only a man in the way, or a dash / lunge into the line, can take it
  const b = ball.pos, m = B.to; B.t += dt; const u = clamp(B.t / B.T), al = B.isAlley; tw.copy(b);
  if (al) tx.set(B.tx, 3.0, B.tz); else { m.ch.chestPos(tx); tx.x += Math.sin(m.ch.yaw) * .3; tx.z += Math.cos(m.ch.yaw) * .3; }
  b.lerpVectors(B.from, tx, u); b.y += Math.sin(u * Math.PI) * (al ? .7 : clamp(d2(B.from, tx) * .05, .08, .5)); if (dt > 0) B.v.subVectors(b, tw).divideScalar(dt); ball.spin.set(-7, 0, 0);
  const w = B.wall; if (w && !B.tried.has(w) && w.state !== 'fall' && Math.hypot(w.pos.x - b.x, w.pos.z - b.z) < .7) { B.tried.add(w); if (Math.random() < (w === M.hero ? .95 : w.team === 1 ? lerp(.5, .9, M.diff) : .5)) return cut(w); }
  if (B.t > .05 && u < .92) for (const o of B.who.opps) { if (o !== M.hero || o === w || B.tried.has(o) || o.state !== 'steal' && o.state !== 'dash' && o.state !== 'grab') continue; if (Math.hypot(o.pos.x - b.x, o.pos.z - b.z) < 1) { B.tried.add(o); return cut(o); } }
  if (u < 1) return;
  if (al && m.state === 'dunk') { const q = m.team === 0 ? B.alley ?? 1 : 1; B.st = 'held'; B.who = m; m.has = true; M.holder = m; m.dk.q = q === 2 ? 2 : 1; m.dk.rel = true; m.stat.alley = (m.stat.alley || 0) + 1; m.gotFrom = B.pas; m.gotT = M.t; B.isAlley = false; focus(); return; }
  const f = m.hand; give(m); m.hand = f; m.catchT = .22; m.gotFrom = B.pas; m.gotT = M.t; if (B.pas?.R.assist) { m.assist = 2.6; m.ch.auraK = .8; if (m === M.hero) ui.hud.toast('Заряжен пасом', { col: B.pas.spec.c2, dur: 900 }); } m.ai.t = rand(.15, .5); A.sfx('catch', { v: .7 }); if (m.state !== 'move') m.set('move', .12);
}
function blocked(d, o, big) {
  if (d.state !== 'block') { d.set('block', .05); d.st = .24; d.fx = d.fz = 0; }
  d.swat = d.st; d.stat.block++; trapped(d); gain(d, .36); feed(d, .45); o.has = false; B.st = 'free'; B.who = null; S.loose = true; B.hit = true; B.t = 0; B.block = .25; const s = Math.random() < .5 ? -1 : 1; B.v.set(s * rand(2.5, 4.5), 3, rand(3, 5.5)); if (o.state === 'dunk') { o.set('fall', .08); o.y = Math.max(0, o.y); o.v.set(-s, 0, 2); } else { o.set('move', .2); o.lag = .7; } o.ch.face(3); later(.9, () => o.ch.face(0));
  A.sfx('swat'); A.sfx('crowdOoh', { v: .5, delay: .15 }); inkHit(d.spec.c2); hitstop(.11); slow(.2, .55); kick(1, .05, .14, 1); focusPost(ball.pos); word('БЛОК', { font: 'dela', size: .85, y: .28, rot: -.08, col: '#fff', stroke: d.spec.c1, dur: .8, anim: 'slam' }); sfxText('ドガッ', { col: d.spec.c2, side: s }); burst('spark', ball.pos, { n: 34, col: d.spec.c2, spd: 11, life: .5 }); ring(ball.pos, { col: d.spec.c2, r: 2, life: .35, axis: B.v, width: .2 }); Rec.mark('block', d, 4, 0); ui.hud.ring(null); ui.hud.warn(null); M.press = null; court.hype(1);
  shot(t => { camSet(tw.set(d.pos.x + s * 2.6 * fit(), 1.1, d.pos.z + 2.6 * fit()), tx.set(d.pos.x, 2.1, d.pos.z), 56, s * .12); }, .5);
}
// ---- the flow: good plays in a row fill it, then for a while he is faster and more precise and wears his aura. A fall ends it
const FLOW = 14;
export function feed(p, k) {
  if (!M || M.over) return; if (p.flowT > 0) { p.flowT = Math.min(FLOW + p.up.flow + 4, p.flowT + k * 9); if (k >= .3 && p.ch.flowN < 3) { p.ch.flowN++; A.sfx('flowUp', { v: .7 }); } } else p.fl = Math.min(1.2, (p.fl || 0) + k);
}
export function flowIn(p) {
  p.fl = 0; p.flS = 0; p.flowT = (FLOW + p.up.flow) * (p.tal?.calm ? 1.5 : 1); p.ch.flowN = 1; p.ch.chestPos(tv); const c = p.spec.aura, me = p === M.hero, foe = p.team === 1; A.sfx('flowIn', { v: me ? 1 : .75 }); sig(p, .8, .25); flash(c, me ? .4 : .2); ring(tv2.set(p.pos.x, .04, p.pos.z), { col: c, r: 3.2, life: .7, axis: 'y', width: .22 }); pillar(tv2.set(p.pos.x, 0, p.pos.z), { col: p.spec.auraB, r: .5, h: 5, life: .45 }); burst('spark', tv, { n: 26, col: c, col2: p.spec.auraB, spd: 7, life: .5 }); kick(me ? .5 : .3, .02, 0, .5); if (me || M.size === 1) slow(.35, .45);
  if (me || M.size === 1) word(foe ? p.spec.name.toUpperCase() + ' В ПОТОКЕ' : 'ПОТОК', { font: 'dela', size: foe ? .55 : .8, y: .38, rot: -.05, col: '#fff', stroke: styleOf(p.spec).c[2], dur: .9, anim: 'slam' }); else ui.hud.toast(`${p.spec.name} в потоке`, { col: c, dur: 1100 });
  if (me) ui.hud.toast(`Окно +${UP.flow.pc(p.up.flow)}%, скорость +${8 + p.up.flow}%`, { col: c, dur: 1900 }); if (!foe) tip('flow', 'Поток: попасть легче, бежишь быстрее. Упадёшь, и он пропадёт'); else tip('flowFoe', 'Соперник в потоке. Урони его финтом, и поток собьётся');
}
export function flowOut(p, broken) {
  if (!(p.flowT > 0)) return; if (broken && p.up.flow >= 5 && (!p.flS || M.t - p.flS < 3)) { if (!p.flS) { p.flS = M.t || .01; ui.hud.toast('Поток устоял', { col: p.spec.aura, dur: 1000 }); } return; } // the last step of the upgrade: one fall is forgiven
  p.flowT = 0; if (broken) { A.sfx('flowOut', { v: .8 }); p.ch.chestPos(tv); burst('spark', tv, { n: 30, col: p.spec.aura, col2: p.spec.auraB, spd: 8, life: .5 }); ui.hud.toast(p.team ? 'Поток сбит' : `${p.spec.name} теряет поток`, { col: p.spec.aura, dur: 900 }); } }
function bossRules() { // campaign: a rival who starts in the flow, a boss who gets a second wind at half of the match
  const f = M.cfg.foe, b = M.teams[1][0]; if (!f || b.busy()) return; if (f.flow && !M.f1) { M.f1 = true; flowIn(b); return; }
  if (f.rage && !M.f2 && (M.rd ? M.rd.n > 1 : Math.max(...M.score) >= M.target / 2)) { M.f2 = true; flowOut(b); flowIn(b); b.flowT = 24; M.zone[1] = Math.min(1, M.zone[1] + .4); b.wind = b.en = 1; b.tired = false; A.sfx('roar', { v: 1 }); kick(1, .04, .1, 1); inkHit(b.spec.c2, true); word('ВТОРОЕ ДЫХАНИЕ', { font: 'dela', size: .66, y: .3, rot: -.05, col: '#fff', stroke: b.spec.c1, dur: 1.3, anim: 'slam' }); }
}
function stepFlow(dt, play) {
  if (play && M.cfg.foe) bossRules();
  let mask = 0; for (const p of M.all) {
    if (play) { if (p.flowT > 0) { p.flowT -= dt; if (p.state === 'fall') flowOut(p, true); else if (p.flowT <= 0) p.flowT = 0; } else { p.fl = Math.max(0, (p.fl || 0) - dt * .008); p.flW = p.fl >= 1 ? (p.flW || 0) + dt : 0; if (p.flW > 1.1 && !p.busy()) flowIn(p); } }
    const on = p.flowT > 0; if (on) mask |= 1 << (p.idx + p.team * 5); p.ch.flowTo = on && S.mode === 'play' && !inVoid() ? (p.flowT < 3 ? .6 + .25 * Math.sin(M.t * 14) : 1) : 0;
  }
  if (mask !== M.flowMask) { M.flowMask = mask; ui.hud.flow?.(mask); }
}
// the ult is a rare thing: right after one the gauge rests, and every next one in the same round takes longer. For both sides, whatever the cards are
const REST = 9, slowZ = t => (M.t < M.ultT[t] ? 0 : 1 / (1 + .45 * M.ultN[t])), spent = p => { p.zone = 0; M.ultN[p.team]++; M.ultT[p.team] = M.t + REST; };
export const fillZ = (t, v) => { M.zone[t] = clamp(M.zone[t] + v * slowZ(t)); };
export function gain(p, k) { const was = p.zone; p.zone = clamp(p.zone + k * .62 * slowZ(p.team) * (1 + (suit(p.team, 'fire') ? .33 : 0) + (mut('ults') ? 1 : 0) + (p.pk.p_rage ? .33 : 0)) * [1, 1, .85, .75, .7, .6][M.size] * (p.team === 0 ? lerp(.85, .62, M.diff) : (.5 + M.diff * .5) * (1 + (M.cfg.foe?.pow || 0) * .35))); if (p.team === 0) style(k * 400, null, p); if (p.team === 0 && was < 1 && p.zone >= 1) { A.sfx('charge', { v: 1 }); A.sfx('heartbeat', { v: 1 }); p.ch.auraK = 1.4; flash(p.spec.aura, .35); word('ЗОНА', { font: 'dela', size: .7, y: .3, col: p.spec.auraB, stroke: p.spec.ink, dur: .8, anim: 'zoom' }); kick(.4, .03); tip('ult', 'Зона полна. Жми «' + p.spec.kanji + '»'); } }

// ---------------------------------------------------------------- release, flight
function contest(p) { const f = nearest(p, p.opps), D = d2(p.pos, f.pos); if (f.state === 'fall' || f.state === 'steal') return 0; return clamp(1.25 - D * .5) * (f.airborne() ? 1.1 : .45) * (.7 + (f.sk?.def ?? .5) * .5) * f.R.cont * (p.pk.p_cold ? .5 : 1) - (p.freeLook ? .4 : 0); }
const gapK = p => (p.team === 0 ? .15 : -.07) * M.gap; // the stronger side hits more
function launch(p) {
  const f = p.foe, d = p.d0, st = p.sk; p.ch.palm(-1, ball.pos); if (p.kindS === 'cannon') { p.ch.palm(1, tv); ball.pos.lerp(tv, .5); }
  if (resolveBlk(p)) return; // block check
  const mega = p.mega > 0 && p.pts > 3, sure = p.focus > 0 || mega && Math.random() < .5; if (p.pts > 2) p.mega = 0; if (p.focus > 0 && !(p.beast > 0)) p.focus = 0; p.lock = 0; const wl = !sure && p.opps.find(o => o.wall > 0 && d2(p.pos, o.pos) < 2.7 && o.state !== 'fall'); if (wl && Math.random() < .85) return blocked(wl, p); const g = !sure && p.opps.find(o => o !== M.hero && o.airborne() && d2(p.pos, o.pos) < 1.75 + o.R.block * .5); if (g && Math.random() < (p.q === 2 ? .3 : .9)) return blocked(g, p);
  let q = p.q, make; const bot = p !== M.hero && !p.auto; /* anybody the machine plays for misses like a living man */ const c = sure ? -.3 : clamp(contest(p), -.4, 1.2) + missC(p, d2(nearest(p, p.opps).pos, p.pos) < 3.2) * 2.2; p.freeLook = 0; M.holder = null; const cursed = !sure && p.opps.find(o => o.curse > 0); if (cursed) { make = false; q = 0; cursed.ch.auraK = 1.2; p.ch.chestPos(tv); burst('smoke', tv, { n: 16, col: '#0a1a08', col2: cursed.spec.aura, spd: 2, size: .5 }); word('ПРОКЛЯТО', { font: 'dela', size: .5, y: .4, col: cursed.spec.auraB, stroke: '#050805', dur: .8, anim: 'zoom' }); A.sfx('sCurse', { v: .6, rate: 1.2 }); } else if (q === 2) make = !(suit(1 - p.team, 'wall') && Math.random() < .08); else if (q === 1) make = Math.random() < clamp((bot ? lerp(.36, .42, M.diff / 1.5) : lerp(.84, .64, M.diff)) + st.shot * .08 + (winK(p, p.pts > 2) - 1) * .16 - c * .42 - (bot && p.pts > 2 ? .1 : 0) - gapK(p) - Math.max(0, d - COURT.arc) * (mega || p.spec.id === 'dan' || p.spec.kin === 'dan' ? .02 : .09) - (d > 5 ? (M.windK || 0) * .18 : 0)); else make = Math.random() < clamp((bot ? .14 : lerp(.3, .12, M.diff)) - gapK(p) + st.shot * .1 + (winK(p, p.pts > 2) - 1) * .1 - c * .3 - Math.max(0, d - 5) * .06);
  p.sure2 = false; p.has = false; B.who = p; B.st = 'shot'; B.make = make; B.hit = false; B.through = false; B.t = 0; B.pts = p.pts; B.q = q; S.loose = false; const apex = Math.max(ball.pos.y + .5, RIM.y + .9 + d * .2 + (p.kindS === 'cannon' ? 2.4 : 0) + (q === 2 ? .5 : 0));
  tx.copy(HOOP); if (!make) { const a = Math.atan2(ball.pos.x, ball.pos.z) + (Math.random() < .5 ? 0 : Math.PI) + rand(-.5, .5), r = rand(.21, .33); tx.x += Math.sin(a) * r; tx.z += Math.cos(a) * r; }
  const vy = Math.sqrt(2 * G * (apex - ball.pos.y)), T = vy / G + Math.sqrt(2 * (apex - RIM.y) / G); B.v.set((tx.x - ball.pos.x) / T, vy, (tx.z - ball.pos.z) / T); B.T = T; ball.spin.set(-9, 0, 0);
  A.sfx('launch', { v: p.pts > 2 ? 1 : .8 }); ring(ball.pos, { col: q === 2 ? p.spec.auraB : '#fff', r: q === 2 ? 1.1 : .5, life: .3, axis: B.v, width: .1 });
  if (q === 2) { perfectFx(p); ball.setGlow(p.spec.aura, 1); trailCol(p.spec.auraB, p.spec.aura, .2, true); if ((p === M.hero || d > COURT.arc) && Math.random() < (d > COURT.arc ? .5 : .25)) { slow(.42, .28); ballCam(p, T); } } else { ball.setGlow(null, 0); trailCol('#ffffff', p.spec.c2, .1, false); }
  btrail.clear(); if (p === M.hero && q !== 2) ui.hud.toast(q === 1 ? 'Хорошо' : p.relT < .52 ? 'Рано' : 'Поздно', { col: q === 1 ? '#ffd400' : '#ffffff' });
}
function trailCol(a, b, w, add) { const ct = M && B.who?.team === 0 && prog.cos().trail; if (ct?.a) { a = ct.a; b = ct.b; w *= 1.15; add = ct.id !== 'ink'; } btrail.color = a; btrail.color2 = b; btrail.width = w; btrail.on = true; if (btrail.set) btrail.set({ color: a, color2: b, width: w }); }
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
  if (B.st === 'held') { const p = B.who; if (p.ric) return ricochet(p, dt); if (p.cine) { p.ch.palm(-1, b); } else if (p.lift < .25 && (p.state === 'move' || p.state === 'feint')) { p.dribPos(tv); const k = 1 - Math.exp(-40 * dt); b.lerp(tv, p.state === 'feint' ? .55 : Math.max(k, .5)); b.y = tv.y; if (p.state === 'feint') b.y = Math.min(b.y, .5); ball.spin.set(-4, 0, 2); } else { p.ch.palm(-1, tv); if (p.state === 'shoot' || p.state === 'pump' || (p.state === 'dunk' && (p.dk.df.two || p.dk.u < .16))) { p.ch.palm(1, tw); tv.lerp(tw, p.state === 'dunk' || p.kindS === 'cannon' || p.st < .2 ? .5 : .12); } b.lerp(tv, clamp(p.st * 9)); b.y = Math.max(b.y, BALL_R); } return; }
  if (B.st === 'undo') return undone(dt); if (B.st === 'cine') return; if (B.st === 'pass') return stepPass(dt);
  if (B.st === 'net') { // dropping through the net
    v.y -= G * .8 * dt; v.x *= Math.exp(-9 * dt); v.z *= Math.exp(-9 * dt); b.addScaledVector(v, dt); if (b.y < 2.5) { B.st = 'free'; B.dead = true; v.set(rand(-.6, .6), v.y, rand(.3, 1)); } btrail.on = b.y > 2.7; return; }
  const n = Math.max(1, Math.ceil(v.length() * dt / .07)), h = dt / n;
  for (let i = 0; i < n; i++) {
    const py = b.y; v.y -= G * h * (M.lowG && B.st === 'free' ? .5 : 1); b.addScaledVector(v, h); const guided = B.st === 'shot' && B.make;
    if (py >= RIM.y && b.y < RIM.y && Math.hypot(b.x, b.z) < .19 && !B.through && !B.dead) return through();
    if (!guided) {
      const r = Math.hypot(b.x, b.z) || 1e-5, qx = b.x / r * RIM.r, qz = b.z / r * RIM.r, dx = b.x - qx, dy = b.y - RIM.y, dz = b.z - qz, D = Math.hypot(dx, dy, dz);
      if (D < BALL_R + .012) { const nx = dx / D, ny = dy / D, nz = dz / D, vn = v.x * nx + v.y * ny + v.z * nz; if (vn < 0) { v.x -= 1.62 * vn * nx; v.y -= 1.62 * vn * ny; v.z -= 1.62 * vn * nz; if (vn < -1) { A.sfx('rim', { v: clamp(-vn / 7), rate: rand(.94, 1.08) }); hoop.clang(clamp(-vn / 8)); burst('spark', tv.set(qx, RIM.y, qz), { n: 6, col: '#ffb347', spd: 3, life: .25 }); kick(.2); } loose(); } b.set(qx + nx * (BALL_R + .013), RIM.y + ny * (BALL_R + .013), qz + nz * (BALL_R + .013)); }
      if (Math.abs(b.x) < BOARD.w / 2 + .05 && b.y > BOARD.y0 - .05 && b.y < BOARD.y0 + BOARD.h && b.z < BOARD.z + BALL_R && b.z > BOARD.z - .2 && v.z < 0) { b.z = BOARD.z + BALL_R; v.z *= -.62; A.sfx('board', { v: .7 }); hoop.clang(.4); loose(); }
    }
    if (b.y < BALL_R) { b.y = BALL_R; if (v.y < -1) { A.sfx('bounce', { v: clamp(-v.y / 9) }); if (v.y < -6) burst('dust', tv.set(b.x, .03, b.z), { n: 4, spd: 1.5, size: .2, life: .35 }); } v.y *= -.7; v.x *= .86; v.z *= .86; loose(); }
    if (Math.abs(b.x) > COURT.hw + .6) { b.x = Math.sign(b.x) * (COURT.hw + .6); v.x *= -.6; } if (b.z < -2.4) { b.z = -2.4; v.z = Math.abs(v.z) * .6 + 1; } if (b.z > COURT.z1 + .6) { b.z = COURT.z1 + .6; v.z *= -.6; }
  }
  if (B.st === 'free' && b.y < .6 && M.live) { const X = COURT.hw - .5, k = 9 * dt; if (Math.abs(b.x) > X) v.x -= Math.sign(b.x) * k; if (b.z < -.6) v.z += k; else if (b.z > COURT.z1 - .7) v.z -= k; } // behind the lines nobody can reach it, so it rolls back
  ball.spin.multiplyScalar(Math.exp(-.4 * dt));
}
// the shot is taken back: the ball stops in the air, returns the way it came and ends in his hands
export function undo(p) { const w = B.who; if (B.st !== 'shot' || B.through || B.dead || !w || w.team === p.team) return false; B.st = 'undo'; B.make = B.hit = false; B.un = { p, t: 0, a: ball.pos.clone(), v: B.v.clone().multiplyScalar(-1) }; S.cam = null; clearTime(); ball.setGlow(p.spec.aura, 1); trailCol('#ffffff', p.spec.aura, .24, true); btrail.clear(); return true; }
function undone(dt) {
  const c = B.un, b = ball.pos, p = c.p; c.t += dt; const u = clamp((c.t - .16) / .62), k = u * u * (3 - 2 * u), q = Math.max(0, c.t - .16) * 1.5; p.ch.palm(-1, tv); tw.set(c.a.x + c.v.x * q, Math.max(BALL_R + .4, c.a.y + c.v.y * q - G * q * q * .5), c.a.z + c.v.z * q); b.lerpVectors(tw, tv, k); ball.spin.set(22, 0, 9); btrail.on = true;
  if (u >= 1 || p.state === 'fall') { ball.setGlow(null, 0); if (p.state === 'fall') { B.st = 'free'; S.loose = true; B.v.set(0, 0, 0); return; } A.sfx('snatch'); hitstop(.05); kick(.5, .03, .06, .6); ring(tv, { col: p.spec.auraB, r: 1.6, life: .4, axis: 'cam', width: .2 }); p.stat.steal++; gain(p, .2); grab(p, true); p.haste = Math.max(p.haste || 0, 2); Rec.mark('steal', p, 5, 0); }
}
function ricochet(p, dt) { // the ball flies into a rival, knocks him down and comes back off the floor
  const c = p.ric, b = ball.pos; c.t += dt; if (p.state !== 'skill') { p.ric = null; return; } const u = c.t / .2, w = (c.t - .2) / .3; if (u < 1) { c.f.ch.chestPos(tv); b.lerpVectors(c.a, tv, u); } else { if (!c.hit) { c.hit = 1; c.b = b.clone(); c.on(); } p.ch.palm(-1, tv); b.lerpVectors(c.b, tv, clamp(w)); const h = Math.abs(1 - 2 * clamp(w)); b.y = lerp(BALL_R, b.y, h ** .8); if (w > .5 && !c.fl) { c.fl = 1; A.sfx('bounce'); } if (w >= 1) p.ric = null; } ball.spin.set(-20, 0, 8); btrail.on = true; btrail.push(b); }
function loose() { if (B.st === 'shot' && !B.hit) { if (B.who) { B.who.hot = 0; back(B.who); } missed(); B.hit = true; B.t = 0; B.st = 'free'; S.loose = true; btrail.on = false; ball.setGlow(null, 0); if (S.cam && B.q === 2) S.cam = null;  } }
function through() {
  const p = B.who; M.aim = null; ui.hud.target?.(null); if (p?.team === 0 && !B.dead) style(B.pts * 60 * (B.q === 2 ? 1.6 : 1), B.q === 2 ? 'ИДЕАЛЬНО' : null); B.through = true; if (B.dead || !p) return; B.st = 'net'; S.loose = false; const perfect = B.q === 2, three = B.pts > 2; if (B.pts > 3) { sfxText('ドカン', { col: p.spec.aura, side: 1 }); word('4 ОЧКА', { font: 'dela', size: .5, y: .1, col: '#fff', stroke: p.spec.ink, dur: .9, anim: 'slam' }); kick(.9, .04, .12, .7); burst('ember', HOOP, { n: 30, col: p.spec.aura, col2: p.spec.auraB, spd: 7 }); } hoop.swish(perfect ? 1 : .7); A.sfx('swish', { v: 1 }); A.sfx('bucket', { v: perfect || three ? 1 : .85 }); focusPost(HOOP); B.v.y = Math.max(B.v.y, -7) * .55;
  if (perfect || three) { A.sfx('pure', { v: perfect ? 1 : .8 }); sig(p, perfect ? .9 : .6, .06); inkHit(p.spec.c2); hitstop(.08); slow(.3, .55); kick(.8, .04, .12, 1); ring(HOOP, { col: p.spec.auraB, r: 2.6, life: .5, axis: 'y', width: .25 }); ring(HOOP, { col: p.spec.aura, r: 1.6, life: .35, axis: 'y', width: .3 }); elem(p, HOOP, 26); word(three ? pick(['ТРИ', 'ИЗ КОСМОСА', 'ЧИСТО']) : pick(['ЧИСТО', 'ИДЕАЛЬНО']), { font: 'dela', size: .85, y: .36, rot: -.05, col: '#fff', stroke: p.spec.c1, dur: .95, anim: 'slam' }); sfxText('スパッ', { col: p.spec.c2, side: pick([-1, 1]) }); }
  else { A.sfx('cheer', { v: .5 }); kick(.25, .01); word('+2', { font: 'dela', size: .3, y: .34, col: '#fff', stroke: p.spec.c1, dur: .7, anim: 'slam' }); }
  if (perfect) p.stat.perfect++; if (three) p.stat.three++; scored(p, B.pts, perfect ? (three ? 'three' : 'perfect') : three ? 'three' : 'shot');
}
// every fighter has a short sound of his own for the big moments
const SIG = { ren: 'sFire', yuki: 'sIce', kai: 'sVolt', kage: 'sShade', ryuga: 'sBeast', mika: 'sPetal', bruno: 'sStone', amara: 'sWind', jin: 'sBlade', goro: 'sStone', taro: 'sWind', nana: 'sPetal', tetsu: 'sChain', dan: 'sPop', riko: 'sBeast', noa: 'sGlass', rei: 'sClock', zero: 'sVoid', bit: 'sBeat', aiko: 'sString', hiro: 'sCard', gin: 'sMagnet', sena: 'sGate', vlad: 'sBat', jay: 'sBounce', lola: 'sSpring', nami: 'sWave', lei: 'sFist', anj: 'sHoly', rex: 'sRobot', astra: 'sStar', akuma: 'sCurse', absolute: 'sAbs' };
export const sig = (p, v = 1, delay = 0) => A.sfx(SIG[p.spec.kin || p.spec.id] || 'sPop', { v, delay });
const MVS = { cross: 'mvCross', doublecross: 'mvCross', legs: 'mvLegs', behind: 'mvBehind', shamgod: 'mvBehind', spin: 'mvSpin', step: 'mvStep', snatch: 'mvStep', hesi: 'mvHesi' }, LADDER = [1, 1.125, 1.26, 1.5, 1.68, 2];
export function elem(p, at, n = 20) { const s = p.spec, ek = s.ultKind || s.id, k = { ren: 'ember', yuki: 'snow', kai: 'spark', kage: 'smoke', ryuga: 'rock', taro: 'spark', nana: 'snow', tetsu: 'rock', dan: 'ember', riko: 'rock', noa: 'glass', rei: 'spark', zero: 'glass', bit: 'spark', aiko: 'petal', hiro: 'petal', gin: 'shard', sena: 'glint', vlad: 'smoke', jay: 'spark', lola: 'petal', nami: 'snow', lei: 'ember', anj: 'petal', rex: 'shard', astra: 'glint', akuma: 'smoke', absolute: 'glint' }[ek] || 'ember'; burst(k, at, { n, col: s.aura, col2: s.auraB, spd: 5, size: k === 'smoke' ? .5 : .16, life: .8 }); burst('spark', at, { n: n * .7 | 0, col: s.auraB, spd: 9, life: .4 }); if (ek === 'kai') for (let i = 0; i < 3; i++) bolt(tv.copy(at), tw.set(at.x + rand(-2, 2), at.y + rand(-2, 2), at.z + rand(-1, 2)), { col: s.auraB, w: .06, life: .22 }); }

function slamDown(p) {
  const f = nearest(p, p.opps), dk = p.dk; dk.slam = true; M.aim = null; ui.hud.target?.(null); M.holder = null; if (p.team === 0) style(dk.alley ? 320 : dk.q === 2 ? 240 : 130, dk.alley ? 'АЛЛЕЙ-УП' : 'ДАНК'); const q = dk.q, near = d2(f.pos, p.pos) < 2.2 && f.state !== 'fall', poster = q === 2 && near, big = true;
  p.has = false; B.who = p; B.pts = 2; B.q = q; B.st = 'free'; B.dead = true; B.through = true; S.loose = false; ball.pos.set(0, RIM.y - .1, 0); B.v.set((p.pos.x > 0 ? -1 : 1) * rand(1.5, 2.1), -15, rand(-.2, .3)); btrail.clear(); trailCol('#fff', p.spec.aura, .16, true);
  hoop.swish(1); hoop.clang(1.4); A.sfx('slam'); A.sfx('rimBoom', { v: q === 2 ? 1 : .75, delay: q === 2 ? .1 : .075 }); sig(p, q === 2 ? 1 : .6, .05); if (poster) A.sfx('crowdBig', { v: .8, delay: .1 }); focusPost(HOOP); if (poster || q === 2 && p === M.hero) inkHit(p.spec.c2, true); hitstop(q === 2 ? .13 : .08); if (q === 2) slow(.3, dk.fancy ? .6 : .25); kick(q === 2 ? 1.15 : .8, .05, .16, 1); ring(HOOP, { col: '#fff', r: 2.4, life: .4, axis: 'y', width: .25 }); ring(tv.set(0, .04, .2), { col: p.spec.aura, r: 3.4, life: .6, axis: 'y', width: .2 }); elem(p, HOOP, q === 2 ? 40 : 18); burst('dust', tv.set(0, .05, .2), { n: 14, spd: 4, size: .45 }); if (q === 2) { crack(tv.set(0, .01, .3), { r: 2.2, col: p.spec.aura }); pillar(tv.set(0, 0, 0), { col: p.spec.aura, r: .5, h: 6, life: .4 }); }
  if (near && (q === 2 || Math.random() < .5)) { f.fallK = 0; f.set('fall', .06); f.v.set((f.pos.x - p.pos.x) * 3, 0, 3.4); f.ch.face(3); later(1.3, () => f.ch.face(0)); }
  word(dk.alley ? 'АЛЛЕЙ-УП' : poster ? 'ПОСТЕР' : q === 2 ? pick(['ВКОЛОТИЛ', 'РАЗНЁС']) : 'ДАНК', { font: 'dela', size: poster || q === 2 ? .95 : .7, y: .36, rot: -.07, col: '#fff', stroke: p.spec.c1, dur: 1, anim: 'slam' }); sfxText(pick(['ドォン', 'ドガァン', 'バァン']), { col: p.spec.c2, side: pick([-1, 1]) });
  p.ch.face(2); later(.9, () => p.ch.face(0)); p.stat.dunk++; if (q === 2) p.stat.perfect++; p.hangP = PO[dk.df.hang] || PO.hang; p.hangD = dk.df.spin % 1 ? .06 : q === 2 ? .62 : .38; p.hard = dk.df.power >= .5 || q === 2; p.set('hang', .08); p.hold(dk.df.hang ? 'elbow' : dk.df.two ? 'two' : 'one'); scored(p, 2, poster ? 'poster' : 'dunk');
}

// ---------------------------------------------------------------- scoring
const RANK = { ult: 9, poster: 7, dunk: 5, three: 5, perfect: 4, shot: 1 };
// the bought score effect, also shown in the shop
export function boom(b, at, k = 1) {
  if (!b?.parts) return; for (const [w, n, c, d] of b.parts) if (w === 'pillar') pillar(tv2.set(at.x, 0, at.z), { col: c, r: .7 * k, h: 8, life: .7 }); else if (w === 'bolt') for (let i = 0; i < n; i++) bolt(at, tv2.set(at.x + rand(-2.4, 2.4) * k, at.y + rand(-1.6, 2) * k, at.z + rand(-1.2, 1.2) * k).clone(), { col: c, w: .07, life: .4 }); else burst(w, at, { n, col: c, col2: d, spd: 6.5 * k, life: w === 'smoke' ? .9 : 1.3, r: .3 });
}
export function scored(p, pts, kind) {
  if (M.over) return; M.live = false; const i = p.team; pts = bonus(p, pts, kind); if (kind !== 'ult') { const hs = paySpot(p); pts += hs && hs + has(i, 'spot'); } M.score[i] += pts; afterScore(i); M.lead[i] = p; if (i === 0) bank(); M.aim = M.blk = null; p.stat.pts += pts; const by = p.gotFrom; if (kind !== 'ult' && by && by !== p && by.team === i && M.t - p.gotT < 7) by.stat.assist = (by.stat.assist || 0) + 1; for (const q of M.all) q.gotFrom = null; feed(p, { ult: .35, poster: .75, dunk: p.q === 2 || p.dk?.q === 2 ? .6 : .5, three: .6, perfect: .5, shot: .35 }[kind] || .3); for (const q of p.opps) if (!(q.flowT > 0)) q.fl = (q.fl || 0) * .7; if (!i) { const bm = prog.cos().boom; if (bm.parts) { boom(bm, HOOP); sfxText(bm.jp, { col: bm.parts[0][2], side: -1, size: .34, dur: .8 }); } } ui.hud.score(M.score[0], M.score[1], i); ui.hud.ring(null); ui.hud.warn(null); M.press = null; court.hype(kind === 'shot' ? .5 : 1); A.sfx(kind === 'dunk' || kind === 'poster' ? 'hype' : 'cheer', { v: kind === 'shot' ? .4 : .8, delay: kind === 'dunk' || kind === 'poster' ? .35 : .15 }); if (kind !== 'ult') gain(p, { poster: .4, dunk: .28, three: .28, perfect: .22, shot: .12 }[kind]);
  if (kind !== 'ult') Rec.mark(kind, p, RANK[kind] + (p.team === 0 ? 2 : 0), 0, pts); const win = M.score[i] >= M.target; M.after = true; M.afterT = M.t; if (kind !== 'ult') p.hot = (p.hot || 0) + 1;
  if (M.rd && (M.rd.gold || M.rd.t <= 0)) { later(1.2, endRound); return; }
  if (win) { M.over = true; later(1.15, () => finish(p)); return; }
  if (kind !== 'ult' && kind !== 'shot') later(.4, () => { if (M.after && S.mode === 'play') for (const q of M.all) if (q !== p && !q.busy()) { const w = q.team === p.team; q.emote = PO.C[w ? 'celebrate' + pick([1, 3, 3, 6]) : pick(['sad1', 'sad2'])]; q.emD = 1.9; q.set('emote', .16); if (w) q.ch.face(2); } });
  later(kind === 'shot' ? 1.0 : kind === 'dunk' || kind === 'poster' ? 1.8 : 1.35, () => { if (S.mode !== 'cine') celebrate(p); });
}
function celebrate(p) {
  const f = M.teams[1 - p.team][M.size > 1 ? (M.poss % M.size) : 0]; if (Math.random() < (p.team === 0 ? .4 : .22) && !p.busy()) { p.emote = PO.C['celebrate' + (1 + (Math.random() * 6 | 0))]; p.emD = 1.2; p.set('emote', .12); p.ch.yaw = 0; p.ch.face(2); for (const q of M.all) if (q !== p && !q.busy()) { q.emote = q.team !== p.team ? PO.C[pick(['sad1', 'sad2'])] : PO.C['celebrate' + (1 + (Math.random() * 6 | 0))]; q.emD = 1.2; q.set('emote', .15); } shot(t => { const c = p.ch.chestPos(tv); camSet(tw.set(c.x + .9 - t * .5, c.y - .25, c.z + 2.5 * fit()), tx.set(c.x, c.y + .12, c.z), 46, -.05); }, 1.05); A.sfx('whoosh', { v: .5 }); later(1.05, () => { if (M.after) wipe(() => setup(f)); }); } else wipe(() => setup(f));
}
function finish(p) {
  const win = p.team === 0; if (win) p = M.teams[0].reduce((a, b) => b.stat.pts > a.stat.pts ? b : a, M.hero); const f = M.teams[1 - p.team][0]; Cine.stop(); marks.hide(); ui.hud.marks?.([]); M.aim = null; M.mvp = p; M.all.forEach((q, i) => { if (q === p || q === f) return; const s = q.team === p.team ? 1 : -1, k = q.idx + 1; q.place(s > 0 ? (k % 2 ? -1 : 1) * (1 + k * .5) : 2.6 + k * .7, s > 0 ? 2 - k * .35 : .8 - k * .2, .2); q.ch.visible = M.size < 5 || s > 0; q.act(s > 0 ? PO.C['celebrate' + (1 + (k * 2 + q.n) % 6)] : PO.C[k % 2 ? 'sad1' : 'sad2']); }); p.ch.setLod?.(0); f.ch.setLod?.(0); S.mode = 'play'; setVoid(null); hoop.visible = p.ch.visible = f.ch.visible = true; p.ch.sil(0); f.ch.sil(0); fx.linesHold = 0; fx.barsTo = 0; M.live = false; clearTime(); let sh = 0; ball.visible = false; btrail.clear(); p.place(0, 3.2, 0); f.place(1.5, 1.6, .3); p.act(win ? PO.flexUp : PO.cross); f.act(PO.sad); p.ch.face(win ? 2 : 1); p.ch.auraTo = 1; inkHit(p.spec.c2, true); kick(.8, .04, .1, 1); A.sfx('buzzer', { v: .6 }); A.sfx('drop'); A.sfx('cheer', { v: win ? 1 : .4 }); word(win ? 'ПОБЕДА' : 'ПОРАЖЕНИЕ', { font: 'dela', size: .95, y: .42, rot: -.05, col: '#fff', stroke: p.spec.c1, dur: 1.9, anim: 'slam' });
  shot(t => { const c = p.ch.chestPos(tv); const a = t * .12 - .3; sh = portrait() ? 0 : damp(sh, S.mode === 'result' ? 1.35 : 0, 5, .016); const rx = Math.cos(a) * sh, rz = -Math.sin(a) * sh; camSet(tw.set(Math.sin(a) * 3.1 * fit() + rx, .75, 3.2 + Math.cos(a) * 3.1 * fit() + rz), tx.set(rx, 1.4, 3.2 + rz), 48, -.05); });
  later(2.1, () => { p.ch.auraTo = .5; S.mode = 'result'; M.onEnd?.(win); });
}

// ---------------------------------------------------------------- ultimates
function hudRound() { const r = M.rd; ui.hud.round?.(r ? { n: r.n, wins: r.wins, gold: r.gold } : null); }
function endRound() {
  const r = M.rd; if (!r || M.over) return; if (S.mode !== 'play') return later(.3, endRound); if (r.ending) return; const [a, b] = M.score; M.live = false; M.aim = M.blk = null; ui.hud.target?.(null); M.press = null;
  if (a === b) { r.gold = true; r.t = 0; hudRound(); A.sfx('buzzer', { v: .8 }); word('ЗОЛОТОЙ МЯЧ', { font: 'dela', size: .7, y: .25, col: '#ffd400', stroke: '#14110f', dur: 1.1, anim: 'slam' }); const s = M.teams[1 - (M.holder?.team ?? M.side)][0]; later(1.1, () => { if (!M.over) wipe(() => setup(s)); }); return; }
  r.ending = true; const w = a > b ? 0 : 1; r.wins[w]++; hudRound(); A.sfx('buzzer', { v: .8 }); A.sfx('cheer', { v: w ? .3 : .9 }); const done = r.wins[w] > r.of / 2;
  if (done) { M.over = true; later(.8, () => { M.score = [...r.wins]; finish(M.teams[w][0]); }); return; }
  word(w ? 'РАУНД ЕГО' : 'РАУНД ТВОЙ', { font: 'dela', size: .75, y: .25, rot: -.05, col: '#fff', stroke: M.teams[w][0].spec.c1, dur: 1.4, anim: 'slam' });
  later(1.6, () => { r.ending = r.gold = false; M.ultN = [0, 0]; r.n++; r.t = r.len; spotOff(); M.score = [0, M.cfg.foe?.lead || 0]; ui.hud.score(M.score[0], M.score[1]); hudRound(); wipe(() => setup(M.teams[1 - w][0])); word('РАУНД ' + r.n, { font: 'dela', size: .6, y: .1, col: '#fff', stroke: '#14110f', dur: .8, anim: 'slam' }); });
}
function roundClock(dt) { const r = M.rd; if (!r || r.gold || r.ending) return; r.t = Math.max(0, r.t - dt); if (r.t < 30 && r.t > 1) lateRise(); if (r.t <= 10 && Math.ceil(r.t) !== r.tick && r.t > 0) { r.tick = Math.ceil(r.t); A.sfx('tick', { v: .7 }); } if (r.t > 0 || ['shot', 'net', 'pass'].includes(B.st) || M.holder && ['shoot', 'dunk'].includes(M.holder.state)) return; endRound(); }
// ---- a tap runs the scene to its end, silently
export function skip(force) { // ultimates always play to the end; only tests may force them through
  if (!M || M.over || Cine.wantTap || (S.mode === 'cine' && force !== true)) return; const cine = S.mode === 'cine' && Cine.g, on = () => M && !Cine.wantTap && (cine ? S.mode === 'cine' && Cine.g : M.intro || M.after && !M.over); if (!on()) return; if (!cine && M.after && M.t - M.afterT < .5) return;
  A.hush = true; Cine.fast = true; let n = 0; try { while (on() && n++ < 500) { S.stopT = 0; S.slowT = 0; updateMatch(1 / 30, 1 / 30); } } finally { A.hush = false; Cine.fast = false; } clearTime(); A.lowpass(20000, .05); A.duck(1, .05); if (Cine.wantTap) return; clearFx(); fx.linesHold = 0; flash('#fff', .6); A.sfx('whoosh', { v: .6 });
}

export function startUlt(p) { spent(p); ui.hud.zone(M.zone[0], M.zone[1]); p.stat.ult++; M.live = false; ui.hud.ring(null); ui.hud.warn(null); M.press = null; clearTime(); S.mode = 'cine'; ui.screen('cine', { keep: true }); btrail.clear(); Rec.cut();
  const foe = p.team === 1 ? M.hero : p.foe; M.all.forEach(q => { if (q !== p && q !== foe) q.ch.visible = false; }); marks.hide(); M.aim = null; ui.hud.target?.(null); ui.hud.marks?.([]); p.ch.setLod?.(0); foe.ch.setLod?.(0);
  ultimate(p, foe, { B, trail: trailCol, btrail, elem, eyeT, done(ok) { S.cam = null; setVoid(null); M.all.forEach(q => { q.ch.visible = true; }); [p, foe].forEach(q => { q.cine = null; q.ch.sil(0); q.ch.visible = true; q.ch.pitch = q.ch.roll = 0; q.y = 0; q.pos.y = 0; q.ch.auraTo = 0; q.ch.face(0); q.ch.meshes.shadow.visible = true; }); hoop.visible = true; ball.visible = true; ball.setGlow(null, 0); eyeT.forEach(t => t.clear()); if (ok) { S.mode = 'play'; ui.screen('match'); if (M.score[p.team] < M.target) wipe(() => setup(foe)); } else { wipe(() => { setup(foe); }); } }, score() { scored(p, p.tal?.crown ? 4 : 3, 'ult'); } }); }
function ultSteal(h) { const f = M.holder; if (!f) return; spent(h); h.ch.ghost(.5, 1); A.sfx('teleport'); A.sfx('thunder', { v: .5 }); inkHit(h.spec.c2); hitstop(.1); dir2(f.pos, V(0, 0, 0), tv); h.pos.set(f.pos.x + tv.x * .8, 0, f.pos.z + tv.z * .8); h.ch.last.copy(h.pos); elem(h, f.ch.chestPos(tw), 30); stolen(h, f); f.set('fall', .06); h.ch.auraK = 1.4; }

// ---------------------------------------------------------------- style meter: varied moves build a multiplier, a basket banks it
export function style(n, label, p) { if (!M || (p && p.team)) return; M.style += n * M.mult; M.mult = Math.min(5, M.mult + (label ? .5 : .12)); M.styleT = 5; if (label && M.mult >= 2) ui.hud.toast(label, { col: M.hero.spec.c2, dur: 700 }); }
function bank() { M.styleSum += M.style; M.style = 0; M.mult = Math.max(1, M.mult - 1); }

// ---------------------------------------------------------------- frame
const holderClock = dt => { const p = M.holder; if (!p && B.st !== 'pass') return; M.clock -= dt; if (M.clock <= 0 && p && !p.busy()) { A.sfx('buzzer', { v: .7 }); ui.hud.toast('Долго держишь мяч', { col: '#ffd400' }); M.live = false; later(.6, () => wipe(() => setup(M.teams[1 - p.team][0]))); } };
function stepShot(p) { // release timing
  const auto = p !== M.hero || S.auto; if (!p.rel) {
    if (p.want === null && (auto ? p.st >= (p === M.hero ? p.sl : .52) : p.st > .86)) p.want = p.st;
    if (p.lock > 0) p.q = 2; if (p.want !== null && p.st >= .46) { p.rel = true; p.relSt = p.st; p.relClip = .5; p.relT = p.want; if (p.q === undefined) { const e = Math.abs(p.want - .56), w = shotW(p); p.q = e < w ? 2 : e < Math.max(.13, w * 1.5) ? 1 : 0; } p.launch = .035; }
  } else if (p.launch > 0) { p.launch -= M.dt; if (p.launch <= 0 && p.has) { launch(p); if (p.team) ui.hud.warn(null); } }
}
function stepDunk(p) {
  if (!p.has && !p.dk.slam && !(B.st === 'pass' && B.to === p)) { // the ball is gone (stolen, or the lob was cut off): come down instead of staying in the air
    if (p.dk.cut === 1) { endVoid(); fx.linesHold = 0; } p.ch.auraTo = 0; if (M.aim?.who === p) { M.aim = null; ui.hud.target?.(null); } if (S.cam && p === M.hero) S.cam = null; if (p === M.hero) { M.press = null; ui.hud.ring(null); }
    p.hangP = PO.land; p.hangD = 0; p.hard = false; p.grabK = null; p.set('hang', .16); p.ch.spin = 0; return;
  }
  const d = p.dk, h = M.hero, mine = p.team === 0; if (d.q >= 0 && !d.rel && d.u > .57) { d.rel = true; if (d.q === 2) perfectFx(p); } if (d.q < 0 && !d.alley && !d.rel && d.u > .72) { d.rel = true; d.q = 0; M.press = null; }
  if (d.cut === 0 && d.u > .36) { d.cut = 1; if (d.fancy) { if (mine || !M.aim) slow(mine ? .3 : .42, mine ? .62 : .34); } else if (mine) slow(.62, .3, false); for (let i = 0; i < 3; i++) later(i * .1, () => p.ch.ghost(.3, .6)); fx.linesHold = .5; p.ch.auraTo = .9; if (mine && !d.alley && d.fancy) { const s = p.spec; later(.14, () => { if (p.state !== 'dunk') return; setVoid(pick([0, 1]), s.voidA, s.voidB, s.voidC, rand(-.6, .6)); hoop.visible = false; M.all.forEach(q => { q.ch.visible = q === p; }); A.sfx('reverse', { v: .5 }); }); } }
  if (!d.slam && !d.hush && p.has && d.u > PO.SLAM - .16) { d.hush = true; A.duck(.3, .12); } /* a breath before the blow */ if (d.cut === 1 && d.u > .6) { d.cut = 2; endVoid(); fx.linesHold = 0; p.ch.auraTo = 0; }
  if (!d.slam && p.has && d.u >= PO.SLAM - .015) { if (resolveBlk(p)) return; const g = p.opps.find(o => o !== h && o.airborne() && d2(o.pos, p.pos) < 1.9 + o.R.block * .4) || p.opps.find(o => o.wall > 0 && o.state !== 'fall' && d2(o.pos, p.pos) < 2.4); if (g && Math.random() < (d.q === 2 ? lerp(.06, .56, M.diff) + (p.team === 0 ? M.gap * .22 : -M.gap * .1) : .9) * (1 - clamp(p.R.thru + (p.beast > 0 ? .6 : 0) + UP.dunk.thru(p.up.dunk), 0, .93))) blocked(g, p); else if (Math.random() < clankP(p)) clank(p); else slamDown(p); ui.hud.warn(null); }
}
// a dunk released off the beat can bounce out, above all with a defender under the rim
function clankP(p) {
  const q = p.dk.q; if (q === 2 || p.dk.alley || p.beast > 0) return 0; const f = nearest(p, p.opps), near = f.state === 'fall' ? 0 : clamp(1.35 - d2(f.pos, p.pos) * .3), k = p.team ? .42 : lerp(.08, .74, M.diff); return clamp((q ? k * .28 : k) * (.35 + near * .65) * (1.25 - p.sk.dunk * .35) * (1 - p.up.dunk * .1));
}
function clank(p) {
  const s = p.pos.x > 0 ? -1 : 1; M.aim = null; ui.hud.target?.(null); p.has = false; M.holder = null; B.who = p; B.st = 'free'; B.hit = true; B.dead = false; B.t = 0; B.block = .2; S.loose = true; ball.pos.set(0, RIM.y + .2, RIM.r); B.v.set(s * rand(1, 2.6), rand(3, 4.6), rand(1.6, 3.6)); hoop.clang(1.5); A.sfx('rim', { v: 1, rate: .8 }); A.sfx('crowdOoh', { v: .5, delay: .1 }); kick(.6, .03, .1, .6); hitstop(.05); burst('spark', HOOP, { n: 12, col: '#ffffff', spd: 5, life: .35 }); ui.hud.ring(null); M.press = null; if (p.team === 0) { ui.hud.toast(p.dk.q === 1 ? 'Не залетело' : 'Отпусти в кольце, тогда залетит', { col: '#ffffff' }); p.hot = 0; }
}
const endVoid = () => { if (inVoid()) { setVoid(null); flash('#fff', .5); } hoop.visible = true; M.all.forEach(q => { q.ch.visible = true; }); };
function rams() { // Ren goes through people
  for (const p of M.all) if (p.ram > 0) for (const f of p.opps) if (f.state !== 'fall' && f.y < .3 && d2(f.pos, p.pos) < 1.15) { p.ram = 0; p.fx = Math.sign(f.pos.x - p.pos.x) * -.8 || .8; ankles(p, f, true, true); p.boost = .6; break; }
}
function bodies() { // nobody walks through anybody; the ball handler is slowed by contact
  const L = M.all; for (let i = 0; i < L.length; i++) for (let j = i + 1; j < L.length; j++) { const a = L[i], b = L[j]; if (a.y > .3 || b.y > .3 || a.lift > .3 || b.lift > .3 || a.state === 'fall' || b.state === 'fall' || a.state === 'dash' || b.state === 'dash') continue; const x = a.pos.x - b.pos.x, z = a.pos.z - b.pos.z, D = Math.hypot(x, z), R = a.team === b.team ? .85 : .72; if (D >= R) continue; if (D < .001) { a.pos.x += .02; continue; } const k = (R - D) / D, w = a.has ? (a.state === 'feint' ? .3 : clamp(.72 / a.R.body, .2, .85)) : b.has ? 1 - (b.state === 'feint' ? .3 : clamp(.72 / b.R.body, .2, .85)) : clamp(.5 * b.R.body / a.R.body, .2, .8); a.pos.x += x * k * w; a.pos.z += z * k * w; b.pos.x -= x * k * (1 - w); b.pos.z -= z * k * (1 - w); const at = a.has ? a : b.has ? b : null; if (at && a.team !== b.team && at.state === 'move') at.v.multiplyScalar(.86 ** (1 / at.R.body ** 2)); }
}
function pickup() { let b = null, bd = B.t > 5 ? 99 : .9; /* nobody could take it for too long: the closest one gets it */ for (const p of M.all) { if (p.busy() || B.claim && B.claim !== p) continue; const D = d2(p.pos, ball.pos) / p.R.reb; if (D < bd) { bd = D; b = p; } } if (b && !(B.block > 0) && B.t > .12 && ball.pos.y < 2.35) grab(b); }
const ringList = [], arrows = [];
function markers(dt) {
  const h = M.hero; ringList.length = arrows.length = 0; if (S.mode !== 'play' || M.over || S.cam && !M.aim) { marks.hide(); ui.hud.marks?.([]); return; } ringList.push({ p: h, col: h.flowT > 0 ? h.spec.aura : '#ffffff', big: true }); const mate = h.has && M.size > 1 ? pickMate(h) : null;
  if (M.size > 1) { for (const m of h.mates) { ringList.push({ p: m, col: h.kitCol, a: m === mate ? 1 : .6 }); if (m === mate) { m.ch.headPos(tv); tv.y += .42; } else tv.set(m.pos.x, 1.1, m.pos.z); const [x, y] = toScr(tv), W = innerWidth, H = innerHeight, off = x < 24 || x > W - 24 || y < 0 || y > H; if (m === mate && !off) arrows.push({ x, y, kind: inWay(h, m) ? 'shut' : 'open', col: h.spec.c2 }); else if (off && h.has) { const a = Math.atan2(y - H / 2, x - W / 2); arrows.push({ x: clamp(x, 34, W - 34), y: clamp(y, 84, H - 120), kind: 'off', col: m === mate ? h.spec.c2 : '#ffffff', rot: a }); } } if (M.holder?.team === 1) ringList.push({ p: M.holder, col: '#ff2a3d' }); }
  if (M.spot && !M.spot.done) { const [x, y] = toScr(tv.set(M.spot.x, .1, M.spot.z)), W = innerWidth, H = innerHeight; if (x < 24 || x > W - 24 || y < 0 || y > H) arrows.push({ x: clamp(x, 34, W - 34), y: clamp(y, 84, H - 120), kind: 'off', col: M.spot.pts > 2 ? '#ff4a50' : '#ffc02a', rot: Math.atan2(y - H / 2, x - W / 2) }); }
  ballMark(); marks.update(ringList, dt); ui.hud.marks?.(arrows);
}
// where is the ball: out of the picture a badge on the edge of the screen points at it, a loose ball in the picture gets an arrow above it
const bv = V();
function ballMark() {
  const h = M.hero, W = innerWidth, H = innerHeight, loose = B.st === 'free' && !B.dead && S.loose; if (h.has || !ball.visible || !M.live || B.isAlley) return; const [x, y] = toScr(bv.copy(ball.pos)); bv.copy(ball.pos).applyMatrix4(camera.matrixWorldInverse); const behind = bv.z > -.2;
  if (!behind && x > 14 && x < W - 14 && y > 8 && y < H - 8) { if (loose && !M.aim) arrows.push({ x, y: Math.max(52, y - 20), kind: 'ball' }); return; }
  if (B.st === 'shot' || B.st === 'net') return; // it flies to the rim and comes back by itself
  let dx = bv.x, dy = -bv.y; if (!behind) { dx = x - W / 2; dy = y - H / 2; } const l = Math.hypot(dx, dy) || 1; dx /= l; dy /= l; const mx = Math.max(44, W * .075), x0 = mx, x1 = W - mx, y0 = 92, y1 = H - 104, cx = W / 2, cy = H / 2, k = Math.min(dx > 0 ? (x1 - cx) / dx : dx < 0 ? (x0 - cx) / dx : 1e9, dy > 0 ? (y1 - cy) / dy : dy < 0 ? (y0 - cy) / dy : 1e9);
  let X = cx + dx * k, Y = cy + dy * k; if (X > W - 260 && Y > H - 235) { if (dx * H > dy * W) Y = Math.max(y0, H - 235); else X = W - 260; } if (X < 172 && Y > H - 184) { if (Math.abs(dx) * H > dy * W) Y = Math.max(y0, H - 184); else X = 172; } // never under the buttons and the stick
  arrows.push({ x: X, y: Y, kind: 'away', col: M.holder?.team === 1 ? '#1b8dff' : '#ffd400', rot: Math.atan2(dy, dx), t: Math.max(1, Math.round(d2(h.pos, ball.pos))) + ' м' });
}
const near2 = []; let hid = []; function clearView() { // on close shots nobody else may stand in front of the lens
  for (const p of hid) p.ch.visible = true; hid.length = 0; if (M.size === 1 || !S.cam || S.mode !== 'play' || inVoid()) return; const c = camBase.pos, l = camBase.look, dx = l.x - c.x, dz = l.z - c.z, L = Math.hypot(dx, dz) || 1; for (const p of M.all) { if (!p.ch.visible) continue; const x = p.pos.x - c.x, z = p.pos.z - c.z, u = (x * dx + z * dz) / L, w = Math.abs(x * dz - z * dx) / L; if (u > -.6 && u < Math.min(2.1, L - .75) && w < .6 + u * .75) { p.ch.visible = false; hid.push(p); } }
}
function lods() { // full meshes only for the two closest to the lens
  if (M.size === 1) return; if (gset.full) { for (const p of M.all) p.ch.setLod(0); return; } near2.length = 0; for (const p of M.all) { p._cd = p.pos.distanceTo(camera.position); near2.push(p); } near2.sort((a, b) => a._cd - b._cd); near2.forEach((p, i) => p.ch.setLod(i < (M.size === 2 ? 2 : 1) && (p._cd < 5 || S.mode === 'cine') ? 0 : 1));
}
export function updateMatch(dt, rdt) {
  A.calm = S.mode === 'play'; if (S.mode === 'pick') return;
  M.t += dt; for (let i = 0; i < M.seq.length; i++) { const s = M.seq[i]; s.d -= rdt; if (s.d <= 0) { M.seq.splice(i--, 1); s.f(); if (!M) return; } }
  if (S.mode === 'cine') Cine.update(rdt); if (!M) return; dt = S.mode === 'cine' ? Cine.dt : dt; M.dt = dt;
  if (S.mode === 'play') {
    focus(); const h = M.hero; if (M.styleT > 0) { M.styleT -= rdt; if (M.styleT <= 0) { M.style = 0; M.mult = 1; } } ui.hud.style?.(Math.round(M.style), M.mult, clamp(M.styleT / 5)); const ix = ui.input.x, iy = ui.input.y; toWorld(ix, iy, tv); h.mx = tv.x; h.mz = tv.z; h.sprint = !!ui.input.run;
    if (!M.live) { for (const p of M.all) { if (p !== h) p.mx = p.mz = 0; } if (M.wait > 0) { h.mx = h.mz = 0; M.wait -= dt; if (M.wait <= 0) M.live = true; } else { h.mx *= .3; h.mz *= .3; h.sprint = false; } }
    else {
      if (S.auto) auto(h, dt); else if (B.st === 'pass' && B.to === h && Math.hypot(ix, iy) < .35 && !B.isAlley) { h.mx = clamp((B.tx - h.pos.x) * 2, -1, 1); h.mz = clamp((B.tz - h.pos.z) * 2, -1, 1); }
      for (const p of M.all) { if (p !== M.hero && M.live) { think(p, dt); arena.steer(p); } if (S.mode !== 'play') return; } holderClock(dt); stepAim(dt); roundClock(dt); rams(); fields(dt); stepSpot(dt); arena.step(dt);
    }
    ui.hud.clock(M.rd ? M.rd.t : Math.max(0, M.clock), !!M.rd);
    for (const p of M.all) { if (p.state === 'shoot') stepShot(p); else if (p.state === 'dunk') stepDunk(p); else if (p.state === 'pass' && p.has && p.st > .13) throwBall(p); } if (S.loose && M.live) pickup(); bodies();
  }
  for (const p of M.all) p.update(dt, rdt, p.foe, ball); ballStep(dt); lods(); for (const p of M.all) p.ch.update(dt, rdt); ball.update(dt); { const h = (M.hero || M.all[0]).pos; court.dark.pool.set(h.x, h.z, ball.pos.x, ball.pos.z); } drawSpot(rdt, S.mode !== 'play' || inVoid()); arena.draw(rdt, S.mode !== 'play' && S.mode !== 'pick' || inVoid()); const h = M.hero, r = M.rival;
  if (B.st !== 'held') { M.heldT = 0; if (btrail.on) btrail.push(ball.pos); } else if (btrail.on && S.mode === 'play' && (M.heldT = (M.heldT || 0) + rdt) > .09) { btrail.clear(); btrail.on = false; } btrail.update(dt); for (const [i, t] of eyeT.entries()) { const z = S.eye || (M.zone[0] >= 1 ? h : M.zone[1] >= 1 ? r : null); if (z !== t.who) { t.clear(); t.who = z; } if (z && z.ch.visible) { t.on = true; t.set({ color: z.spec.auraB, color2: z.spec.aura }); z.ch.eyePos(i ? 1 : -1, tv); if (t.pts[0] && t.pts[0].distanceTo(tv) > .9) t.clear(); t.push(tv); } else t.on = false; t.update(dt); }
  if (S.mode === 'play') { ui.hud.zone(M.zone[0], M.zone[1]); ui.hud.dunk(h.has && inDunk(h)); ui.hud.energy?.(h.en, h.tired); ui.hud.wind?.(h.wind); ui.hud.skill?.(1 - clamp(h.skT / (h.skM || 1)), h.spec.id); ui.hud.dash?.(Math.floor(h.dashN), h.dashM, h.dashN % 1); if (M.hero.idx !== M._act) { M._act = h.idx; ui.hud.active?.(h.idx, 0); } if (r.idx !== M._ract) { M._ract = r.idx; ui.hud.active?.(r.idx, 1); }
    for (const p of M.all) { const z = p.zone >= 1 && (p === h || p === r); if (p.state === 'move') { p.ch.auraTo = z ? .35 : 0; if (z) p.ch.face(1); } } hudRing(h, r); }
  stepFlow(dt, S.mode === 'play' && M.live); clearView(); contact(inVoid() ? [] : M.all); markers(rdt); Rec.push(M.all, ball, dt);
}
const scr = V(); const toScr = v => { scr.copy(v).project(camera); return [(scr.x * .5 + .5) * innerWidth, (.5 - scr.y * .5) * innerHeight]; };
function hudRing(h, r) {
  if (h.state === 'shoot' && !h.rel && M.press) { h.ch.headPos(tv); const [x, y] = toScr(tv); ui.hud.ring({ x, y, t: clamp(h.st / .9), target: .56 / .9, w: shotW(h) * 200 }); }
  else if (h.state === 'dunk' && !h.dk.rel && !h.dk.alley) { h.ch.chestPos(tv); const [x, y] = toScr(tv); ui.hud.ring({ x, y, t: clamp((h.dk.u - .1) / .72), target: (.57 - .1) / .72, w: dunkW(h) * 238 }); } else ui.hud.ring(null);
  const w = r.state === 'wind' || r.state === 'pump' ? r : M.size > 1 && h.has ? h.opps.find(o => o.state === 'wind') : null; if (w) { w.ch.headPos(tv); tv.y += .45; const [x, y] = toScr(tv); ui.hud.warn(x, y); } else ui.hud.warn(null);
}
// stick and flicks are relative to the screen: right is always toward the hero's hoop side of the court
const YAW = .5, AIM = .18; // how far behind the attacker the sideline camera sits
export function toWorld(x, y, out) { const k = side(), a = AIM, c = Math.cos(a), s = Math.sin(a) * k, fx = -c * k, fz = -s * k, rx = s, rz = -c * k; return out.set(rx * x + fx * y, 0, rz * x + fz * y); }
// gameplay camera: rides along the sideline, close and low, drops and leans in near the rim
const cp = V(9, 3, 13), cl = V(0, 2, 3);
export function playCam(rdt, snap) {
  const n = M.size, h = M.hero, r = M.rival, k0 = side(), b = M.holder || (B.st === 'pass' ? B.to : null), f = tv, wide = [0, 0, 1, 1.6, 2, 2.3][n]; const gap = Math.max(clamp(d2(h.pos, r.pos) - 3, 0, 5), S.loose && !b ? clamp(d2(h.pos, ball.pos) - 2, 0, 5) : 0); /* a loose ball far away: the camera steps back */
  if (b) f.copy(b.pos).lerp(n === 1 ? b.foe.pos : tx.set(0, 0, 1.5), n === 1 ? clamp(1.1 - d2(h.pos, r.pos) * .13, .12, .4) : .14); else f.copy(ball.pos).lerp(h.pos, .45); if (n > 1 && b && b !== h) f.lerp(h.pos, .28); f.y = 0;
  const near = smooth(8, 2.5, Math.hypot(f.x, f.z)), D = 5.25 + wide * .72 + gap * (n === 1 ? .62 : .3) - near * .1, tall = portrait() ? 1.5 : 1, lead = lerp(1.5, .9, near) + wide * .25, cx = f.x * .8, cz = Math.max(f.z, 1.1);
  tw.set(cx + Math.cos(YAW) * D * k0 * tall, 2.05 + gap * .16 + wide * .42 - near * .65, cz + Math.sin(YAW) * D * tall); if (Math.abs(tw.x) > COURT.hw + 3) tw.x = Math.sign(tw.x) * (COURT.hw + 3); tw.z = clamp(tw.z, -3, COURT.L + 3); tx.set(cx * .85, lerp(1.3, 2.0, near) - wide * .1, cz - lead);
  const k = snap ? 1 : 1 - Math.exp(-(n > 1 ? 5 : 7) * rdt); if (S.camJump) { S.camJump = false; cp.copy(tw); cl.copy(tx); } if (cp.distanceTo(tw) > 11) { cp.copy(tw); cl.copy(tx); } cp.lerp(tw, k); cl.lerp(tx, k); camBase.pos.copy(cp); camBase.look.copy(cl); camBase.fov = (portrait() ? 58 : 44) + wide * 1.3 + Math.max(h.runK, r.runK) * 4; camBase.roll = 0;
}
