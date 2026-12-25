// Signature skills: effects, and when a computer player uses them
import { S, V, slow, hitstop, kick, clamp, lerp, d2, dir2 } from './core.js';
import { rand, inkHit, flash } from './gfx.js';
import { M, B, ankles, stolen, nearest, style, tip } from './game.js';
import { COURT } from './const.js';
import { SKILLS } from './skilldata.js';
import { ball, burst, ring, crack, bolt, word } from './fx.js';
import { A } from './audio.js';
const tv = V(), tw = V(), CLIP = { ren: 'skillTaunt', yuki: 'skillFreeze', kai: 'skillBlink', kage: 'skillClone', ryuga: 'skillRoar', mika: 'skillWhirl', bruno: 'skillStomp', amara: 'skillGrab', jin: 'skillFocus', goro: 'skillWall' };
const floor = (p, r, col) => ring(tv.set(p.pos.x, .04, p.pos.z), { col, r, life: .5, axis: 'y', width: .18 });
const down = (p, f) => { p.fx = Math.sign(p.pos.x - f.pos.x) || 1; p.fz = 0; ankles(p, f, true, true); };
const stick = p => { let x = p.mx, z = p.mz; if (Math.hypot(x, z) < .25) { x = Math.sin(p.ch.yaw); z = Math.cos(p.ch.yaw); } const l = Math.hypot(x, z) || 1; return [x / l, z / l]; };
const pose = (p, d) => { p.skClip = CLIP[p.spec.kin || p.spec.id]; p.skD = d; p.set('skill', .06); };
const FX = {
  ren(p) { const [x, z] = stick(p); p.fx = x; p.fz = z; p.ram = .5; p.set('dash', .05); p.boost = .6; for (let i = 0; i < 6; i++) M.later(i * .05, () => { p.ch.ghost(.35, .9); burst('ember', p.ch.chestPos(tw), { n: 6, col: p.spec.aura, col2: p.spec.auraB, spd: 3 }); }); A.sfx('fire'); A.sfx('dash'); },
  yuki(p) { pose(p, .34); const n = M.size > 2 ? 2 : 1, L = [...p.opps].sort((a, b) => d2(a.pos, p.pos) - d2(b.pos, p.pos)).slice(0, n); A.sfx('ice'); M.later(.14, () => L.forEach(f => { if (d2(f.pos, p.pos) > 7) return; f.slowT = 1.8; f.v.set(0, 0, 0); burst('glass', f.ch.chestPos(tw), { n: 16, col: '#dff6ff', col2: p.spec.aura, spd: 4, size: .16, life: .8 }); burst('snow', tw, { n: 18, col: '#fff', col2: p.spec.aura, spd: 3 }); floor(f, 1.6, p.spec.aura); })); },
  kai(p) { let [x, z] = stick(p); let D = 3.6; if (!p.has && M.holder && M.holder.team !== p.team) { dir2(p.pos, M.holder.pos, tw); x = tw.x; z = tw.z; D = Math.min(5, Math.max(0, d2(p.pos, M.holder.pos) - .95)); } const a = p.ch.chestPos(V()); p.ch.ghost(.5, 1, p.spec.c2); p.pos.x = clamp(p.pos.x + x * D, -COURT.hw + .4, COURT.hw - .4); p.pos.z = clamp(p.pos.z + z * D, .7, COURT.z1 - .6); p.ch.last.copy(p.pos); pose(p, .16); p.ch.solve(); const b = p.ch.chestPos(V()); bolt(a, b, { col: p.spec.auraB, w: .1, life: .3 }); bolt(a, b, { col: p.spec.c2, w: .05, life: .4 }); burst('spark', b, { n: 18, col: p.spec.c2, spd: 7, life: .4 }); A.sfx('zap'); A.sfx('teleport'); p.boost = .5; if (p.has) { p.foe.lag = .5; ball.pos.copy(b); } },
  kage(p) { for (let i = 0; i < 3; i++) p.ch.ghost(1.3, 1, p.spec.aura); burst('smoke', p.ch.chestPos(tw), { n: 14, col: '#1c0b3d', col2: p.spec.aura, spd: 2, size: .5 }); A.sfx('teleport'); p.safe = 1.6; p.haste = 1.5; pose(p, .14); for (const f of p.opps) if (d2(f.pos, p.pos) < 4) { f.fooled = 1.3; f.decoy = V().copy(p.pos); if (f === M.hero) f.slowT = .7; } },
  ryuga(p) { pose(p, .5); A.sfx('roar'); flash(p.spec.c2, .25); kick(.7, .03, .06, .5); floor(p, 5, p.spec.aura); M.later(.12, () => { for (const f of p.opps) if (d2(f.pos, p.pos) < 4.6) { f.slowT = 1.3; dir2(p.pos, f.pos, tw); f.v.addScaledVector(tw, 5); } }); },
  mika(p) { pose(p, .38); A.sfx('whooshBig'); for (const m of [p, ...p.mates]) { m.haste = 4; m.en = m.wind = 1; m.tired = false; burst('snow', m.ch.chestPos(tw), { n: 12, col: p.spec.aura, col2: p.spec.auraB, spd: 3 }); floor(m, 1.3, p.spec.aura); } },
  bruno(p) { pose(p, .55); M.later(.28, () => { A.sfx('slam'); kick(1, .03, .08, .5); crack(tv.set(p.pos.x, .01, p.pos.z), { r: 2.6, col: p.spec.aura }); burst('rock', tv, { n: 18, spd: 5, size: .16, life: .8 }); burst('dust', tv, { n: 14, spd: 4, size: .5 }); floor(p, 3.4, p.spec.aura); let n = 0; for (const f of [...p.opps].sort((a, b) => d2(a.pos, p.pos) - d2(b.pos, p.pos))) { const D = d2(f.pos, p.pos); if (f.y > .2 || f.state === 'fall') continue; if (D < 2.2 && !n++) down(p, f); else if (D < 3.4) f.slowT = 1; } }); },
  amara(p) { const f = M.holder; if (p.has || !f || f.team === p.team) { p.safe = 3; p.haste = 1.6; pose(p, .16); A.sfx('steal'); return; } const D = d2(p.pos, f.pos); dir2(p.pos, f.pos, tw); p.fx = tw.x; p.fz = tw.z; p.reach = clamp((D - .7) / .24, 0, 19); p.set('grab', .05); A.sfx('dash'); for (let i = 0; i < 4; i++) M.later(i * .05, () => p.ch.ghost(.3, .9)); if (D < 5.2) M.later(.22, () => { if (f.has && d2(p.pos, f.pos) < 1.5 && !(f.safe > 0) && !['dunk', 'shoot'].includes(f.state) && Math.random() < .78) { p.set('move', .1); stolen(p, f); } }); },
  jin(p) { p.focus = 5; pose(p, .3); A.sfx('ice', { v: .5 }); A.sfx('perfect', { v: .6 }); burst('glint', p.ch.palm(-1, tw), { n: 6, col: '#fff', size: .8, life: .5, spd: .3 }); floor(p, 1.6, p.spec.auraB); },
  goro(p) { p.wall = 4.5; pose(p, .4); A.sfx('impact', { v: .6 }); kick(.4, .02); floor(p, 3.6, p.spec.aura); },
};
export function skill(p) {
  if (p.skT > 0 || !M.live || !['move', 'feint', 'dash'].includes(p.state)) return false; const s = SKILLS[p.spec.id]; p.skT = p.skM = s.cd * (p.team === 1 ? lerp(1.35, .9, M.diff) : 1); p.ch.auraK = 1.2; p.stat.skill = (p.stat.skill || 0) + 1; FX[p.spec.kin || p.spec.id](p); if (p.team === 0) style(80, null, p);
  word(s.name.toUpperCase(), { font: 'dela', size: .42, y: .5, rot: -.05, col: p.spec.auraB, stroke: p.spec.ink, dur: .6, anim: 'slam' }); return true;
}
// a computer player presses it when it makes sense
export function wants(p) {
  const D = d2(p.pos, p.foe.pos), dr = Math.hypot(p.pos.x, p.pos.z), h = M.holder, dh = h && h.team !== p.team ? d2(p.pos, h.pos) : 99; if (dr > 11) return false;
  switch (p.spec.kin || p.spec.id) {
    case 'ren': return p.has ? D < 2 && dr > 2.5 && dr < 8 : false; case 'yuki': return p.has ? D < 3 && dr < 9 : dh < 3 && Math.hypot(h.pos.x, h.pos.z) < 6; case 'kai': return p.has ? D < 1.8 && dr > 4 : dh > 2.4 && dh < 5; case 'kage': return p.has && D < 2.2; case 'ryuga': return p.has ? D < 2.4 && dr < 7 : dh < 3 && Math.hypot(h.pos.x, h.pos.z) < 6;
    case 'mika': return M.side === p.team; case 'bruno': return p.has ? D < 2 : dh < 2; case 'amara': return p.has ? D < 1.8 : dh < 4.2 && dh > 1.2; case 'jin': return p.has && dr > 4 && dr < 8.5; case 'goro': return dh < 5 && Math.hypot(h.pos.x, h.pos.z) < 7;
  } return false;
}
