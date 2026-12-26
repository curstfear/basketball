// The match side of the cards: who holds what, when the next offer comes, what a basket is worth
import { S, clamp, V, kick } from './core.js';
import { rand, pick, flash, inkHit } from './gfx.js';
import { word, burst, ring, pillar, sfxText } from './fx.js';
import { A } from './audio.js';
import { ui } from './ui.js';
import { prog } from './prog.js';
import { CARDS, SUITS, cardById } from './cards.js';
import { M, B, flowIn, tip } from './game.js';

const tv = V();
// value of a card for a side, 0 if it does not have it
export const has = (t, id) => { const l = M?.cards?.[t]?.[id]; return l ? cardById(id).v[l - 1] : 0; };
export const own = (t, id) => !!M?.cards?.[t]?.[id];
export const suit = (t, s) => M?.suits?.[t]?.[s] >= 2; // two of a kind: the suit pays on top
export const mut = id => !!M?.cfg.mut?.includes(id);
const behind = p => M.score[p.team] < M.score[1 - p.team];

export function initRules(cfg) { // when the offers come: at the start and on the way to the target
  M.cards = [{}, {}]; M.suits = [{}, {}]; M.order = [[], []]; M.chain = [0, 0]; M.trap = [0, 0]; M.offN = 0;
  const T = M.target, on = cfg.cards !== false && cfg.ctx !== 'tower' && (prog.plays > 0 || cfg.cards); M.offs = !on ? [] : M.rd ? [0, 1, 2] : T <= 8 ? [0] : T < 14 ? [0, Math.ceil(T / 2)] : [0, Math.round(T / 3), Math.round(T * 2 / 3)];
  for (const [id, l] of cfg.foe?.cards || []) put(1, id, l); refresh();
}
function put(t, id, l) { M.cards[t][id] = l; M.order[t] = M.order[t].filter(x => x !== id).concat(id); count(t); }
function count(t) { const n = {}; for (const k in M.cards[t]) { const s = cardById(k).suit; n[s] = (n[s] || 0) + 1; } M.suits[t] = n; }
export function refresh() { // what the cards change for good
  for (const p of M.all) { const t = p.team; p.cSpd = (1 + has(t, 'turbo')) * (suit(t, 'bolt') ? 1.04 : 1) * (M.teams[t].some(q => q.tal?.lead) ? 1.04 : 1) * (mut('rush') ? 1.12 : 1); p.dashM = (p.up.dash >= 5 ? 3 : 2) + (own(t, 'react') ? 1 : 0) + (mut('rush') ? 1 : 0); p.dashK = (has(t, 'react') || 1) * (mut('rush') ? 1.5 : 1); }
  ui.hud.cards?.(M.order.map((L, t) => L.map(id => ({ id, k: cardById(id).k, c: SUITS[cardById(id).suit].c, l: M.cards[t][id] }))));
}
// ---- the offer
export function offerDue() { if (!M.offs?.length || M.offN >= M.offs.length || M.over) return false; const x = M.rd ? M.rd.n - 1 : Math.max(...M.score); return x >= M.offs[M.offN]; }
function foeCard() { // the rival takes his own: the harder the match, the better the card
  const d = M.cfg.diff ?? .5, n = M.offN; if (d < .5 || d < .8 && !n) return null; const L = CARDS.filter(c => !M.cards[1][c.id] && c.id !== 'mirror' && (c.rar < 2 || d > .7) && (c.rar < 3 || d > 1.15)); const c = pick(L); return c && { id: c.id, l: d > 1.4 ? 2 + (Math.random() < .3) : d > 1.05 ? 1 + (Math.random() < .5) : 1 };
}
export function offer() {
  M.offN++; const L = prog.deckCards().filter(c => !M.cards[0][c.id] && !(c.id === 'mirror' && !M.order[1].length)), foe = foeCard(), three = []; while (three.length < 3 && L.length) three.push(L.splice(Math.random() * L.length | 0, 1)[0]); if (!three.length) return;
  const done = id => { if (!M || S.mode !== 'pick') return; const c = three.find(q => q.id === id) || three[0]; S.mode = 'play'; ui.screen('match'); take(0, c.id, c.l); if (foe) take(1, foe.id, foe.l, true); M.later(3, () => tip('cards', 'Две карты одного цвета дают ещё и бонус масти')); }; M.pickCard = done; M.offer = three;
  if (S.auto) { S.mode = 'pick'; return done(pick(three).id); }
  S.mode = 'pick'; A.sfx('cardsIn', { v: .9 }); ui.pick({ cards: three, foe, first: M.offN === 1, have: M.suits[0], done });
}
function take(t, id, l, quiet) {
  if (id === 'mirror') { const u = 1 - t, x = M.order[u].at(-1); if (!x) return; l = Math.max(l, M.cards[u][x]); delete M.cards[u][x]; M.order[u] = M.order[u].filter(q => q !== x); count(u); id = x; ui.hud.toast(`Карта «${cardById(x).name}» теперь твоя`, { col: '#c08bff', dur: 1800 }); }
  const was = { ...M.suits[t] }; put(t, id, l); const c = cardById(id), v = c.v[l - 1], su = SUITS[c.suit];
  if (id === 'spark') M.zone[t] = Math.min(1, M.zone[t] + v); if (id === 'head') { M.score[t] = Math.min(M.target - 1, M.score[t] + v); ui.hud.score(M.score[0], M.score[1], t); } if (id === 'bet') M.bet = { ...M.bet, [t]: v }; if (id === 'react') M.teams[t].forEach(p => { p.dashN = 3; });
  refresh(); if (quiet) return; const h = M.hero; A.sfx('cardTake', { v: 1 }); flash(su.c, .35); kick(.35, .02, .04, .4); ring(tv.set(h.pos.x, .04, h.pos.z), { col: su.c, r: 3, life: .6, axis: 'y', width: .24 }); pillar(tv.set(h.pos.x, 0, h.pos.z), { col: su.c, r: .6, h: 6, life: .5 }); M.later(M.offN === 1 ? .75 : 0, () => word(c.name.toUpperCase(), { font: 'dela', size: c.name.length > 12 ? .5 : .66, y: .3, rot: -.04, col: '#fff', stroke: su.d, dur: 1, anim: 'slam' }));
  if (M.suits[t][c.suit] === 2 && was[c.suit] !== 2) ui.hud.toast(`${su.name} х2: ${su.plus}`, { col: su.c, dur: 2400 });
}
// ---- what a basket is worth
export function bonus(p, pts, kind) {
  const t = p.team, out = []; let n = pts; const add = (v, s) => { if (v) { n += v; out.push([v, s]); } }, dk = kind === 'dunk' || kind === 'poster', three = pts > 2 && kind !== 'ult' && !dk;
  if (mut('dunks') && kind !== 'ult') n = dk ? 3 : 1; if (mut('far') && three) n = 5;
  if (dk) add(has(t, 'hammer'), 'Кувалда'); if (three) add(has(t, 'sniper'), 'Дальний бой');
  const c = has(t, 'chain'); M.chain[1 - t] = 0; M.chain[t]++; if (c) add(Math.min(c, M.chain[t] - 1), 'Серия');
  if (M.bet?.[t]) { add(M.bet[t], 'Ва-банк'); M.bet[t] = 0; } if (Math.random() < has(t, 'jack')) add(2, 'Джекпот'); if (suit(t, 'luck') && Math.random() < .2) add(1, 'Удача');
  if (has(t, 'ice')) for (const o of p.opps) o.coldNext = has(t, 'ice');
  if (out.length) M.later(.5, () => { const s = out.map(q => q[1]).join(', '), v = out.reduce((a, q) => a + q[0], 0); ui.hud.toast(`${s}: +${v}`, { col: t ? '#ff5a5a' : '#ffd400', dur: 1600 }); if (!t) A.sfx('cardPay', { v: .9 }); });
  return n;
}
export function afterScore(t) { // the other side is one basket away from the end: the phoenix
  const u = 1 - t; if (M.rd || M.score[t] >= M.target || M.target - M.score[t] > 3) return; rise(u);
}
export function lateRise() { // by rounds: half a minute left and behind
  if (M.live) for (const u of [0, 1]) if (M.score[u] < M.score[1 - u]) rise(u);
}
function rise(u) {
  if (!own(u, 'phoenix') || M.phx?.[u]) return; M.phx = { ...M.phx, [u]: true }; M.score[u] = Math.min(M.target - 1, M.score[u] + has(u, 'phoenix')); M.zone[u] = 1; ui.hud.score(M.score[0], M.score[1], u); const h = M.teams[u][0]; M.later(.7, () => { word('ФЕНИКС', { font: 'dela', size: .85, y: .3, rot: -.05, col: '#ffe27a', stroke: '#5a1a08', dur: 1.2, anim: 'slam' }); A.sfx('levelup', { v: 1 }); flash('#ff8a2a', .6); inkHit('#ff8a2a', true); burst('ember', h.ch.chestPos(tv), { n: 50, col: '#ff8a2a', col2: '#ffe27a', spd: 9, life: 1 }); });
}
export function trapped(p) { // a block or a steal pays
  const t = p.team, v = has(t, 'trap'); if (!v || M.trap[t] >= v || M.over || !M.rd && M.score[t] + 1 >= M.target) return; M.trap[t]++; M.score[t]++; ui.hud.score(M.score[0], M.score[1], t); ui.hud.toast('Расплата: +1', { col: t ? '#ff5a5a' : '#ffd400', dur: 1200 }); A.sfx('cardPay', { v: .8 });
}
// a new possession: things that work from its first second
export function newBall(p) { const t = p.team; if (has(t, 'guard')) for (const q of M.teams[t]) q.safe = Math.max(q.safe || 0, has(t, 'guard')); for (const q of M.teams[t]) if (q.coldNext) { q.cold = q.coldNext; q.coldNext = 0; burst('snow', tv.set(q.pos.x, .8, q.pos.z), { n: 26, spd: 2, life: 1.2 }); ring(tv.set(q.pos.x, .04, q.pos.z), { col: '#8fdcff', r: 1.6, life: .6, axis: 'y', width: .2 }); } }
export const caught = p => { const v = has(p.team, 'start'); if (v && !(p.haste > v)) { p.haste = v; p.ch.auraK = Math.max(p.ch.auraK || 0, .6); } };
export const winC = p => (1 + has(p.team, 'ring')) * (behind(p) ? 1 + has(p.team, 'grudge') : 1);
export const spdC = p => (p.cSpd || 1) * (p.cold > 0 ? .62 : 1) * (behind(p) && own(p.team, 'grudge') ? 1.08 : 1);
export const missC = (p, near) => (near ? has(1 - p.team, 'anvil') : 0) + (suit(1 - p.team, 'wall') ? .06 : 0); // taken off the chance to score
export const leapC = p => has(p.team, 'leap') + (mut('moon') || M?.lowG ? 1.7 : 0);
export function snapped(p, f) { const n = has(p.team, 'snap'); if (!n) return false; p.snapN = (p.snapN || 0) + 1; if (p.snapN < n) return false; p.snapN = 0; return f.state !== 'fall'; }
export function back(p) { const v = has(p.team, 'boom'); if (v && Math.random() < v) { p.mag = 1.7; if (p === M.hero || p.team === 0) ui.hud.toast('Бумеранг', { col: '#c08bff', dur: 900 }); A.sfx('cardPay', { v: .6, rate: .8 }); } }
