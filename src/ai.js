// Brains for everybody who is not under the thumb: ball handler, spacing and cuts, man defence with help, loose balls
import { S, V, clamp, damp, lerp, d2, dir2 } from './core.js';
import { rand, pick } from './gfx.js';
import { M, B, inDunk, shoot, fakeAim, feint, block, steal, stolen, pass, dash, startUlt, lane, nearest, tip, winK } from './game.js';
import { COURT } from './const.js';
import { skill, wants } from './skills.js';
import { ball } from './fx.js';
import { ui } from './ui.js';
import { A } from './audio.js';

const tv = V(), tw = V();
// attacking spots around the rim at the origin
const SPOTS = { 1: [[0, 8]], 2: [[-2.4, 8.4], [6.7, 5]], 3: [[0, 9], [-7.4, 5.2], [7.4, 5.2]], 5: [[0, 9.8], [-7.4, 6.4], [7.4, 6.4], [-8.5, 1.2], [2.9, 1.6]] };
export const newBrain = () => ({ plan: null, t: rand(.4, .8), steal: rand(1.4, 2.6), px: 0, pz: 17, w: rand(6), cut: rand(2, 6), cutting: 0, jump: 0, seen: null, spot: 0, hold: 0 });

export function assignMarks(def) { // greedy man to man, the ball first
  const D = M.teams[def], O = M.teams[1 - def], left = D.slice(); for (const o of [...O].sort((a, b) => (b.has ? 1 : 0) - (a.has ? 1 : 0))) { left.sort((a, b) => d2(a.pos, o.pos) - d2(b.pos, o.pos)); const d = left.shift(); if (d) { d.mark = o; o.mark = d; } }
}
const go = (p, x, z, k = 1, slow = .5) => { tv.set(x - p.pos.x, 0, z - p.pos.z); const L = tv.length(); if (L < .12) { p.mx = p.mz = 0; return L; } const q = Math.min(1, L / slow) * k / L; p.mx = tv.x * q; p.mz = tv.z * q; return L; };

export function think(p, dt) {
  const a = p.ai, holder = M.holder, df = p.team ? Math.min(1.25, M.diff) : .6 + Math.max(0, M.diff - .5) * .62 - M.edge * .3; /* my team plays harder in harder games */ p.mx = p.mz = 0; p.sprint = false;
  if (p.state === 'wind') { if (p.st > lerp(.52, .36, df) - (p.team ? M.edge * .07 : 0)) { const h = holder; if (a.fk) { a.fk = false; a.steal = Math.min(a.steal, rand(.35, .8)); p.set('move'); } else if (h && h.team !== p.team) { p.set('steal', .03); dir2(p.pos, h.pos, tv); p.fx = tv.x; p.fz = tv.z; p.cdS = 1.2; M.later(.11, () => { if (h.has && h.state === 'move' && d2(p.pos, h.pos) < 1.7) stolen(p, h); }); } else p.set('move'); } return; }
  if (p.busy() || p.frozen > 0) return; if (p.fooled > 0 && p.decoy) { go(p, p.decoy.x, p.decoy.z, .6, .4); return; }
  if (p.skT <= 0 && Math.random() < dt * lerp(.5, 2.4, df) && wants(p) && skill(p)) return;
  if (B.st === 'pass' && B.to === p) { go(p, B.tx, B.tz, 1, .3); p.sprint = d2(p.pos, tv.set(B.tx, 0, B.tz)) > 2; return; }
  if (S.loose) return chase(p, df);
  if (p.has) return handler(p, a, df, dt);
  if (M.side === p.team) return offBall(p, a, df, dt);
  return defend(p, a, df, dt);
}

function chase(p, df) {
  const team = M.teams[p.team], me = d2(p.pos, ball.pos), rank = team.filter(q => q !== p && d2(q.pos, ball.pos) / q.R.reb < me / p.R.reb).length; if (rank > (M.size > 2 ? 1 : 0)) { const s = SPOTS[M.size][p.idx % M.size]; go(p, s[0] * .6, s[1] * .7, .7); return; }
  go(p, ball.pos.x + B.v.x * .15, ball.pos.z + B.v.z * .15, lerp(.7, .98, df), .2); p.sprint = me > 2;
}

function handler(r, a, df, dt) {
  const h = r.foe, D = d2(r.pos, h.pos), dr = Math.hypot(r.pos.x, r.pos.z); if (dr < 11) a.t -= dt;
  if (!a.plan) { const s = r.sk, w = [['three', s.shot * r.R.a3], ['mid', .5 * r.R.am], ['drive', s.dunk * lerp(1.5, 2.7, df) * r.R.ad]]; let t = Math.random() * w.reduce((q, y) => q + y[1], 0); a.plan = w.find(y => (t -= y[1]) <= 0)?.[0] || 'drive'; const an = rand(-1, 1), R = a.plan === 'three' ? COURT.arc + .7 : 3.6; a.x = Math.sin(an) * R; a.z = Math.cos(an) * R; a.w = rand(6); a.tm = 0; a.hold = 0; a.pump = Math.random() < df * .5 + (r.team ? M.edge * .2 : 0); }
  const hs = M.spot && !M.spot.done && M.spot.T - M.spot.t > 2 ? M.spot : null; if (hs && a.sp !== hs) { a.sp = hs; if (dr < 14 && Math.random() < lerp(.3, .85, df)) { a.plan = 'spot'; a.tm = 0; a.x = hs.x; a.z = hs.z; } } if (a.plan === 'spot' && (!M.spot || M.spot.done)) a.plan = null; if (!a.plan) return; // the hot spot pulls him in
  a.tm += dt; a.hold += dt; if (r.zone >= 1 && a.tm > .6 && dr < 10 && r.team === 1) { startUlt(r); return; }
  // passing: under pressure, or somebody is alone closer to the rim
  if (M.size > 1 && a.hold > .7 - (r.team ? M.edge * .3 : 0) && Math.random() < dt * (D < 1.6 ? 1.7 : .8) * (r.team ? 1 + M.edge * .8 : 1) * r.R.ap * (r.exposed > 0 ? .3 : 1)) { let best = null, bs = .9; for (const m of r.mates) { if (m.busy()) continue; const o = nearest(m, r.opps), open = d2(m.pos, o.pos), dm = Math.hypot(m.pos.x, m.pos.z); if (lane(r, m) < .7) continue; const s = open * .5 + clamp((dr - dm) / 6, -1, 1) * .7 + (m.ai.cutting > 0 ? .8 : 0) + rand(0, .5) - (D > 2.2 ? .6 : 0); if (s > bs) { bs = s; best = m; } } if (best) { a.plan = null; pass(r, best); return; } }
  if (a.plan === 'drive') { a.x = 0; a.z = .8; } tv.set(a.x - r.pos.x, 0, a.z - r.pos.z); const L = tv.length(); tv.multiplyScalar(1 / (L || 1));
  if (h.state !== 'fall' && D < 2.3 && L > .8) { tw.set(r.pos.x - h.pos.x, 0, r.pos.z - h.pos.z).normalize(); const side = Math.sign(tv.x * tw.z - tv.z * tw.x) || 1; tv.x += tw.z * side * .95; tv.z -= tw.x * side * .95; tv.normalize(); }
  r.sprint = (dr > 8 && dr < 13) || (D > 2.6 && dr < 13) || r.pos.z > 13 && D < 3 || (a.plan === 'drive' && df > .4); const k = a.t > 0 && dr < 9 ? .3 : lerp(.85, 1, df); r.mx = tv.x * k + Math.sin(M.t * 3 + a.w) * (dr > 9 ? .1 : .25); r.mz = tv.z * k;
  if (h.state === 'steal' && D < 2.4 && r.cdF < 0 && Math.random() < dt * lerp(2, 9, df)) { Math.random() < .4 && r.dashN > 0 ? dash(r) : feint(r); return; }
  if (D < 1.7 && r.cdF < 0 && a.t < 0 && Math.random() < dt * lerp(1.8, 5.2, df) * (.6 + r.sk.spd * .6) * r.R.af) { const s = Math.random() < .5 ? -1 : 1, hx = -r.pos.x / (dr || 1), hz = -r.pos.z / (dr || 1), kd = r.R.moves ? pick(r.R.moves) : pick(a.plan === 'drive' ? ['cross', 'behind', 'spin', 'hesi', 'cross'] : ['cross', 'step', 'behind', 'step']); if (kd === 'hesi') feint(r, kd, hx, hz); else if (kd === 'step') feint(r, kd, -hx, -hz); else feint(r, kd, -hz * s + hx * .35, hx * s + hz * .35); r.exposed = .8 - df * .3; r.cdF = lerp(1.1, .6, df); return; }
  const open = D > 1.5 || ['fall', 'steal'].includes(h.state) || (h.state === 'block' && h.st > .55), canD = inDunk(r) && dr < 4.4 + r.R.take * .8 + (r.hop > 0 ? 5 : 0), crowd = r.opps.filter(o => o.state !== 'fall' && d2(o.pos, r.pos) < 1.5).length;
  if (a.t < 0 && ((canD && a.plan === 'drive' && crowd < (r.foe.airborne() ? 1 : 2) + (r.R.thru > .3 ? 1 : 0)) || (L < .9 && (open || a.tm > 2.4)) || M.clock < 1.2 || (h.state === 'fall' && dr < 7))) {
    if (a.pump && !canD && !(r.lock > 0)) { a.pump = false; r.set('pump', .06); r.cdF = .6; fakeAim(r); return; } const x = Math.random(), q = x < (canD ? lerp(.12, .55, df) : lerp(.04, .17, df) * (.6 + r.sk.shot * .5) * clamp(winK(r, dr > COURT.arc), .5, 1.35)) ? 2 : x < lerp(.8, .97, df) ? 1 : 0; shoot(r, q === 1 && r.flowT > 0 && Math.random() < .2 ? 2 : q); }
}

function offBall(p, a, df, dt) {
  const h = M.holder, list = SPOTS[M.size], dh = h ? Math.hypot(h.pos.x, h.pos.z) : 9; a.cut -= dt; a.cutting -= dt;
  if (a.cutting > 0) { p.sprint = true; const L = go(p, Math.sign(a.sx || 1) * .9, 1.5, 1, .4); if (L < .5) a.cutting = 0; return; }
  // each man keeps his own spot; the one the handler stands on moves away
  let s = list[p.slot]; if (h && h !== p) { const hs = Math.hypot(h.pos.x - s[0], h.pos.z - s[1]); if (hs < 2.6) s = list[h.slot]; }
  if (M.spot && !M.spot.done && h && d2(h.pos, M.spot) > 3 && !M.teams[p.team].some(q => q !== p && q !== h && d2(q.pos, M.spot) < d2(p.pos, M.spot))) s = [M.spot.x, M.spot.z]; // the nearest one takes the hot spot
  else if (p.R.rim && M.size > 2) s = [Math.sign(s[0] || 1) * 2.3, 1.9]; // big men live next to the basket
  const far = p.pos.z > 14.5 || dh > 14.5, L = go(p, s[0] + Math.sin(M.t * .7 + a.w) * .5, s[1] + Math.cos(M.t * .9 + a.w) * .4, far ? 1 : .75, 1); p.sprint = L > 5.5;
  if (a.cut < 0 && dh < 11.5 && L < 2) { a.cut = rand(3.5, 7) * p.R.cut; a.cutting = 1.7; a.sx = -Math.sign(p.pos.x || 1); }
}

function defend(p, a, df, dt) {
  const h = M.holder || (B.st === 'shot' ? B.who : B.st === 'pass' ? B.to : null); let m = p.mark || p.foe; if (!m || !h) return;
  // help: the closest free defender steps up when the handler has beaten his man near the rim
  const dh0 = Math.hypot(h.pos.x, h.pos.z); if (M.size > 1 && m !== h && dh0 < 5 && h.mark && (h.mark.state === 'fall' || d2(h.mark.pos, h.pos) > 1.9 || Math.hypot(h.mark.pos.x, h.mark.pos.z) > dh0 + .4)) { const mine = d2(p.pos, h.pos) / p.R.help; if (!M.teams[p.team].some(q => q !== p && q !== h.mark && q !== M.hero && d2(q.pos, h.pos) / q.R.help < mine)) m = h; }
  if (m !== h) { const b = ball.pos, dm = Math.hypot(m.pos.x, m.pos.z) || 1, sag = clamp(d2(m.pos, b) / 14 * p.R.help, .12, .5), x = lerp(m.pos.x, 0, sag) + (b.x - m.pos.x) * .1, z = lerp(m.pos.z, 0, sag) + (b.z - m.pos.z) * .06; const L = go(p, x, z, lerp(.85, 1, df), .7); p.sprint = L > (p.sprint0 ? 2 : 3.4) || (p.pos.z > dm + 1 && L > 1.2); p.sprint0 = p.sprint; return; }
  const l = lerp(4.5, 9, df); a.px = damp(a.px, h.pos.x, l, dt); a.pz = damp(a.pz, h.pos.z, l, dt); if (Math.abs(a.px - h.pos.x) + Math.abs(a.pz - h.pos.z) > 5) { a.px = h.pos.x; a.pz = h.pos.z; }
  // a handler who just stands gets pressed wherever he is: the defender walks up, sways in front of him and goes for the ball
  a.lazy = h.state === 'move' && Math.hypot(h.v.x, h.v.z) < 1.6 ? Math.min(3, (a.lazy || 0) + dt) : Math.max(0, (a.lazy || 0) - dt * 1.5); const press = Math.max(clamp((a.lazy - lerp(.8, .3, df)) / .7), M.spot && !M.spot.done && Math.hypot(h.pos.x - M.spot.x, h.pos.z - M.spot.z) < 2.6 ? lerp(.3, 1, df) : 0);
  const mem = h === M.hero ? M.mem * (.3 + M.edge * .7) : 0; // he remembers what I do: drives make him step back to the rim, shots pull him closer
  const L0 = d2(p.pos, h.pos) - 1.6, dh = Math.hypot(a.px, a.pz) || 1, near = Math.min(dh * .5, h.state === 'dunk' ? .6 : lerp(lerp(1.55, 1.15, df) + Math.max(-.15, mem * .4), 1.12, press)), gap = lerp(Math.max(near, dh - lerp(10.8, 12.2, df)), near, press); p.sprint = Math.hypot(p.pos.x, p.pos.z) > dh + .3 || L0 > 2.2; const sw = press * (gap < 3 ? .42 : .8) * Math.sin(M.t * 2.6 + a.w); tv.set(a.px - a.px / dh * gap - a.pz / dh * sw - p.pos.x, 0, a.pz - a.pz / dh * gap + a.px / dh * sw - p.pos.z); const L = tv.length(); if (L > .08) { const k = clamp(L * 2.2) / L * lerp(.84, 1, df); p.mx = tv.x * k; p.mz = tv.z * k; }
  const D = d2(p.pos, h.pos); if (L0 > 1.4 && p.dashN > 0 && Math.random() < dt * (df * 1.2 + Math.max(0, df - .6) * 5)) { dash(p); return; }
  if ((h.state === 'shoot' || h.state === 'dunk') && a.seen !== h.state + M.poss) { a.seen = h.state + M.poss; const q = h.focus > 0 ? 0 : (h.state === 'dunk' ? lerp(.4, .95, df) + mem * .25 : lerp(.35, .9, df) - mem * .25) + (p.team ? M.gap * .2 : 0); if (Math.random() < q * Math.max(p.R.aj, df - .1) && D < 2.6 + p.R.block * .5 + df * .5 + (p.team ? M.edge * .8 : 0)) a.jump = h.state === 'dunk' ? rand(.28, .46) : rand(.2, lerp(.4, .3, df)); }
  if (h.state === 'move') a.seen = null; if (a.jump > 0) { a.jump -= dt; if (a.jump <= 0) block(p); }
  if (press > 0 !== !!a.prs) { a.prs = press > 0; if (a.prs) a.steal = Math.max(a.steal, lerp(1.7, .5, df)); } a.steal -= dt * (1 + press * df); if (h.state === 'move' && a.steal < 0 && !(h.safe > 0) && D < 1.75 && M.live) { a.steal = Math.max(.6, lerp(rand(2.2, 3.8), rand(.9, 1.8), df)) * (M.size > 1 ? 1.3 : 1) * (p.team ? 1 - Math.max(0, M.gap) * .3 : 1) / p.R.as; if (h.team === 1) { if (Math.random() < .3) steal(p); return; } a.fk = Math.random() < M.edge * .4 - .04; p.set('wind', .06); A.sfx('tick', { v: .7 }); p.ch.auraK = .7; tip('dodge', 'Вспышка? Сразу «Рывок» или финт, и он упадёт'); }
}

let aim = 0;
export function auto(h, dt) { // self-play for tests: a decent human
  const r = M.rival; h.mx = Math.sin(M.t * 1.7) * .7; h.mz = h.has ? -1 : 0; h.sprint = Math.hypot(h.pos.x, h.pos.z) > 8 || !h.has;
  if (B.st === 'pass' && B.to === h) go(h, B.tx, B.tz, 1, .3); else if (S.loose) go(h, ball.pos.x, ball.pos.z, 1, .2);
  else if (!h.has) { const m = M.holder && M.size === 1 ? M.holder : h.mark || r; go(h, m.pos.x * .7, m.pos.z * .7); if (!h.busy() && M.live && Math.random() < .008) steal(h); }
  else if (!h.busy() && M.live) { const hs = M.spot && !M.spot.done && M.spot; if (hs && h.pos.z < 14) { go(h, hs.x, hs.z); if (d2(h.pos, hs) < 1) return shoot(h); } if (h.zone >= 1) return startUlt(h); if (h.foe.state === 'wind' || Math.random() < .02) { if (Math.random() < .3 && h.dashN > 0) return dash(h); feint(h); } if (M.size > 1 && Math.random() < .012) { const m = pick(h.mates); if (!m.busy() && lane(h, m) > .9) return pass(h, m); } if (h.skT <= 0 && Math.random() < .05 && wants(h)) return skill(h); if (inDunk(h) || (Math.random() < .008 && Math.hypot(h.pos.x, h.pos.z) < 8)) shoot(h); }
}
