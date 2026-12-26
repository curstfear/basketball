// Progress: coins, fighters, upgrades, career, tasks, cosmetics. No DOM here, so node can simulate it.
import { ROSTER, byId } from './roster.js';
import { TASKS, taskById, advance, FIRST, SLOTS, SWAPS, SWAPMAX, CHEST } from './tasks.js';
import { cardById, CARDS, START_DECK, DECK, NEED, UPCOST } from './cards.js';
import { KITS, SHOES, GEAR, HAIR, NUMS, BOOMS, PERKS, SLOT2 } from './looks.js';

const KEY = 'dunk.save', V = 2, clamp = (x, a, b) => (x < a ? a : x > b ? b : x);
const mem = {}; // private mode and node fall back to memory
const get = k => { try { return localStorage.getItem(k); } catch { return mem[k] ?? null; } };
const put = (k, v) => { try { localStorage.setItem(k, v); } catch { mem[k] = v; } };
const json = (k, d) => { try { return JSON.parse(get(k)) ?? d; } catch { return d; } };

// ---------- economy ----------
export const STATS = [{ id: 'shot', name: 'Бросок' }, { id: 'dunk', name: 'Данк' }, { id: 'spd', name: 'Скорость' }, { id: 'def', name: 'Защита' }, { id: 'dash', name: 'Рывок' }, { id: 'flow', name: 'Поток' }];
export const STEPS = 5, STEP_COST = [80, 150, 260, 420, 640], STEP_LEVEL = [1, 2, 4, 6, 9];
const GAIN = { shot: .05, dunk: .05, spd: .045, def: .055, dash: .2, flow: .2 };
const PRICE = { ren: 0, yuki: 0, kai: 0, kage: 450, ryuga: 3600 }; // until the roster carries its own
export const price = id => byId(id)?.price ?? PRICE[id] ?? 1500;
const MAXL = 20, need = l => 90 + l * 55; // xp from level l to l + 1

export const BALLS = [
  { id: 'classic', name: 'Классика', price: 0, col: '#e0702a', seam: '#1d0f0a' },
  { id: 'street', name: 'Асфальт', price: 180, col: '#3a3d48', seam: '#f2f4ff' },
  { id: 'duo', name: 'Красно-белый', price: 260, col: '#e3261b', col2: '#ffffff', seam: '#14090a' },
  { id: 'ice', name: 'Лёд', price: 380, col: '#8fdcff', col2: '#e9fbff', seam: '#0f3f80' },
  { id: 'acid', name: 'Кислота', price: 520, col: '#c6ff1a', seam: '#16240a', glow: .35 },
  { id: 'galaxy', name: 'Космос', price: 800, col: '#2a1470', col2: '#7a3fe0', seam: '#e8d8ff', glow: .4 },
  { id: 'gold', name: 'Золото', price: 1400, col: '#ffc31f', col2: '#fff0a8', seam: '#5a2c00', glow: .5 },
  { id: 'demon', name: 'Демон', price: 2200, col: '#14060a', col2: '#2a0710', seam: '#ff1744', glow: .7 },
];
export const TRAILS = [
  { id: 'own', name: 'Свой цвет', price: 0, a: null, b: null },
  { id: 'fire', name: 'Пламя', price: 240, a: '#fff0a0', b: '#ff4a1c' },
  { id: 'frost', name: 'Мороз', price: 240, a: '#ffffff', b: '#38b6ff' },
  { id: 'volt', name: 'Разряд', price: 420, a: '#ffffff', b: '#ffe014' },
  { id: 'toxic', name: 'Яд', price: 420, a: '#eaffb0', b: '#4fd01a' },
  { id: 'ink', name: 'Тушь', price: 700, a: '#0b0709', b: '#0b0709' },
  { id: 'sakura', name: 'Сакура', price: 900, a: '#ffffff', b: '#ff7ab8' },
  { id: 'royal', name: 'Корона', price: 1600, a: '#fff3b0', b: '#ffb400' },
];
export const COS = { kit: KITS, shoe: SHOES, gear: GEAR, hair: HAIR, num: NUMS, boom: BOOMS, ball: BALLS, trail: TRAILS };

// ---------- career: five districts, 1x1 .. 5x5 and a boss ----------
export const GOALS = {
  dunk: n => ({ st: 'dunk', n, text: `Данки: ${n}` }), three: n => ({ st: 'three', n, text: `Трёхочковые: ${n}` }), ankle: n => ({ st: 'ankle', n, text: `Сломанные щиколотки: ${n}` }),
  block: n => ({ st: 'block', n, text: `Блоки: ${n}` }), steal: n => ({ st: 'steal', n, text: `Отборы: ${n}` }), pass: n => ({ st: 'assist', n, text: `Голевые пасы: ${n}` }), alley: n => ({ st: 'alley', n, text: `Аллей-упы: ${n}` }), perfect: n => ({ st: 'perfect', n, text: `Идеальные броски: ${n}` }), ult: n => ({ st: 'ult', n, text: `Ульты: ${n}` }), pblock: n => ({ st: 'pblock', n, text: `Блоки точно в цель: ${n}` }),
};
const D = (id, name, court, boss, diff, goals) => ({ id, name, court, boss, nodes: [1, 2, 3, 5, 1].map((size, i) => ({ id: `${id}-${i + 1}`, size, boss: i === 4, diff: clamp(.24 + diff * 1.02 + i * .05 + (i === 4 ? .06 : 0), 0, 1.3), target: size === 5 || i === 4 && id === 'temple' ? 15 : 11, goal: goals[i] })) });
export const CAREER = [
  D('park', 'Парк', 'kai', 'kai', .04, [GOALS.dunk(2), GOALS.pass(1), GOALS.three(1), GOALS.pass(2), GOALS.ankle(2)]),
  D('roof', 'Крыши', 'ren', 'ren', .24, [GOALS.ankle(2), GOALS.pass(2), GOALS.block(1), GOALS.alley(1), GOALS.dunk(3)]),
  D('north', 'Север', 'yuki', 'yuki', .42, [GOALS.three(2), GOALS.steal(2), GOALS.perfect(2), GOALS.pass(3), GOALS.three(2)]),
  D('neon', 'Неон', 'kage', 'kage', .6, [GOALS.steal(2), GOALS.alley(1), GOALS.block(2), GOALS.dunk(2), GOALS.ankle(3)]),
  D('temple', 'Храм', 'ryuga', 'ryuga', .78, [GOALS.perfect(3), GOALS.pblock(1), GOALS.alley(1), GOALS.pass(4), GOALS.ult(1)]),
];
const NODES = CAREER.flatMap(d => d.nodes.map(n => ({ ...n, district: d })));
export const nodeById = id => NODES.find(n => n.id === id);
const MARGIN = 4;
export const starGoals = n => ['Победа', `Отрыв ${MARGIN} очка и больше`, n.goal.text];
// opponents of a node: the boss leads his own match, the rest rotate through the roster
const RK = { C: 1, B: 1, A: 2, S: 4, SSS: 4 }, byRank = x => ROSTER.find(r => r.id === x).rank; // strong fighters wait in the later districts
export function nodeOpp(n) { n = nodeById(n.id || n); const d = CAREER.indexOf(n.district), pool = ROSTER.filter(r => !r.final).map(r => r.id).filter(x => x !== n.district.boss), k = d * 3 + n.district.nodes.findIndex(x => x.id === n.id) * 2, out = n.boss || n.size > 2 ? [n.district.boss] : []; for (let i = 0; out.length < n.size && i < 20; i++) { const x = pool[(k + i) % pool.length]; if (!out.includes(x) && !((RK[byRank(x)] || 0) > d)) out.push(x); } return out; }

// every fighter grows his own way: at these levels one of the two is chosen, and can be changed at any time
export const TALENTS = [
  { level: 3, a: ['quick', 'Быстрые руки', 'Навык готов на четверть быстрее'], b: ['charge', 'Заряд', 'Каждый навык добавляет ульте 10%'] },
  { level: 6, a: ['rush', 'Разгон', 'После навыка 3 секунды бежишь быстрее всех'], b: ['aim', 'Твёрдая рука', 'После навыка первый бросок попасть вдвое легче'] },
  { level: 10, a: ['twice', 'Двойной навык', 'С шансом 30% навык сразу готов снова'], b: ['calm', 'Долгий поток', 'Поток держится в полтора раза дольше'] },
  { level: 15, a: ['crown', 'Коронный удар', 'Ульта даёт ещё одно очко'], b: ['lead', 'Вожак', 'Вся команда бежит быстрее'] },
];
// ---------- save ----------
let S = null; export const TRIAL = []; // ids lent to everybody for a while: free, nothing is written to the save
export const START = ['ren', 'yuki', 'kai']; // one of them is free, the others cost gold
const blank = () => ({ v: V, coins: 0, own: [], up: {}, xp: {}, cosOwn: ['classic', 'own'], ball: 'classic', trail: 'own', base: null, perks: [], perkOwn: [], slot2: false, my: null, club: null, tw: null, twBest: 0, stars: {}, tasks: [], bag: [], tv: 0, swaps: SWAPS, chest: 0, plays: 0, wins: 0, streak: 0, best: 0, hero: 'ren', earned: 0 });
// a fresh task: never one that hangs on the board, a different kind if possible, and only a doable one
function newTask(not) {
  const on = S.tasks.map(q => q.id), kinds = on.map(id => taskById(id)?.ic), fits = id => { const t = taskById(id); return t && id !== not && !on.includes(id) && (!t.can || t.can(prog)); };
  for (let i = 0; i < 2; i++) { let k = S.bag.findIndex(id => fits(id) && kinds.filter(x => x === taskById(id).ic).length < (i ? 9 : 1)); if (k < 0 && i) { S.bag = TASKS.map(t => [Math.random(), t.id]).sort((a, b) => a[0] - b[0]).map(q => q[1]); k = S.bag.findIndex(fits); } if (k >= 0) return { id: S.bag.splice(k, 1)[0], k: 0 }; }
}
function spend(n) { S.coins -= n; bump('spend', n); }
function bump(how, n) { for (const q of S.tasks) { const t = taskById(q.id); if (t.how === how) q.k = Math.min(t.n, q.k + n); } }
function load() {
  const o = json(KEY, null); S = o && typeof o === 'object' ? { ...blank(), ...o, v: V } : blank();
  if (o && !Array.isArray(o.base) && (o.plays || o.earned || o.coins)) S.base = [...START]; // players from before the choice keep all three
  if (!o) { // saves of the first version: wins per fighter, and the boss opened by beating him
    const w = json('dunk.wins', null), h = json('dunk.hero', null); if (w || h) { S.base = [...START]; const all = Object.values(w || {}).filter(Array.isArray); S.own.push('kage'); if (all.some(l => l.includes('ryuga'))) S.own.push('ryuga'); S.wins = all.reduce((q, l) => q + l.length, 0); S.plays = S.wins; S.coins = Math.min(800, S.wins * 80); if (typeof h === 'string' && byId(h)) S.hero = h; }
    S.tasks = FIRST.map(id => ({ id, k: 0 })); S.tv = 1; save();
  }
  if (S.tv !== 1) { S.tv = 1; S.bag = []; } S.tasks = S.tasks.filter(q => taskById(q.id)); S.bag = S.bag.filter(taskById); while (S.tasks.length < SLOTS) S.tasks.push(newTask()); if (!prog.owned(S.hero)) S.hero = S.base?.[0] || 'ren';
  if (S.tw && !prog.owned(S.tw.hero)) S.tw.hero = S.hero; if (S.my) for (const k of ['body', 'role']) if (!prog.usable(S.my[k])) S.my[k] = 'ren'; // a lent fighter was taken back
}
const save = () => put(KEY, JSON.stringify(S));
const lvl = x => { let l = 1; while (l < MAXL && x >= need(l)) { x -= need(l); l++; } return { level: l, k: l >= MAXL ? 1 : x / need(l), left: l >= MAXL ? 0 : need(l) - x }; };

// hints: who has played before has already seen all of the old ones
const SEEN = ['role', 'move', 'pass', 'def', 'ring', 'dunk', 'wind', 'block', 'close', 'dodge', 'flow', 'flowFoe', 'reb', 'ult'];
export const prog = {
  tip(id) { if (!Array.isArray(S.tips)) S.tips = S.plays > 2 ? [...SEEN] : []; if (S.tips.includes(id)) return false; S.tips.push(id); save(); return true; }, // true only the first time ever
  get coins() { return S.coins; }, get hero() { return S.hero; }, set hero(id) { if (this.owned(id)) { S.hero = id; save(); } }, get plays() { return S.plays; }, get wins() { return S.wins; }, get streak() { return S.streak; },
  get first() { return !S.base; }, choose(id) { if (S.base || !START.includes(id)) return false; S.base = [id]; S.hero = id; save(); return true; },
  owned(id) { return !!S.base?.includes(id) || S.own.includes(id) || TRIAL.includes(id) && !!S.base; }, trial: TRIAL, lent: id => TRIAL.includes(id) && !S.own.includes(id), price, get crew() { return ROSTER.filter(r => this.owned(r.id)).length; }, canBuy(id) { return !this.owned(id) && this.met(id) && S.coins >= price(id); },
  usable(id) { return !byId(id)?.final || this.owned(id); }, // the last boss joins nobody until he is bought: no team-mate, no club contract, no looks for the own player
  met(id, real) { return !real && this.owned(id) || S.own.includes(id) || START.includes(id) || !!S.met?.includes(id); }, // a fighter is sold only after a match against him, in the league or in the campaign
  meet(L) { const n = [...new Set(L)].filter(id => byId(id) && id !== 'my' && !this.met(id, true)); if (n.length) { S.met = [...(S.met || []), ...n]; save(); } return n; },
  give(id) { if (!this.owned(id)) { S.own.push(id); save(); } },
  buy(id) { const p = price(id); if (this.owned(id) || !this.met(id) || S.coins < p) return false; spend(p); S.own.push(id); save(); return true; },
  level(id) { return lvl(S.xp[id] || 0).level; }, xp(id) { return lvl(S.xp[id] || 0); },
  commit() { save(); }, earn(n) { S.coins += n; S.earned += n; save(); }, pay(n) { if (S.coins < n) return false; spend(n); save(); return true; },
  ups(id) { if (id === 'my') { const a = S.my?.at || {}, o = {}; for (const { id: k } of STATS) o[k] = (a[k] || 0) >> 1; return o; } return { shot: 0, dunk: 0, spd: 0, def: 0, dash: 0, flow: 0, ...S.up[id] }; },
  power(id) { const u = this.ups(id); return Math.round(({ D: 10, C: 22, B: 34, A: 46, S: 58, SSS: 72 }[byId(id)?.rank] ?? 10) + STATS.reduce((a, q) => a + (u[q.id] || 0) * (q.id === 'flow' ? 1 : 1.4), 0) + this.tal(id).filter(v => v !== null && v !== undefined).length * 2); }, // one number: how strong is he. The league compares it with the rival's
  upInfo(id, stat) { const n = this.ups(id)[stat]; if (n >= STEPS) return { n, max: true }; const cost = STEP_COST[n], level = STEP_LEVEL[n]; return { n, cost, level, lvlOk: this.level(id) >= level, ok: this.owned(id) && S.coins >= cost && this.level(id) >= level }; },
  up(id, stat) { const i = this.upInfo(id, stat); if (!i.ok) return false; spend(i.cost); bump('up', 1); (S.up[id] ||= {})[stat] = i.n + 1; save(); return true; },
  stats(id) { const s = byId(id)?.st || {}, u = this.ups(id), b = { shot: .6, dunk: .6, spd: .7, def: ((s.spd ?? .7) + (s.dunk ?? .7)) / 2 * .9, ...s, dash: 0, flow: 0 }, o = {}; for (const { id: k } of STATS) o[k] = clamp((k === 'dash' ? 0 : b[k]) + u[k] * GAIN[k], 0, 1.3); return o; },
  base(id) { const s = byId(id)?.st || {}; return { def: ((s.spd ?? .7) + (s.dunk ?? .7)) / 2 * .9, ...s }; },
  // cosmetics: null trail colours mean the fighter's own
  cos() { const o = {}; for (const k in COS) o[k] = COS[k].find(b => b.id === S[k]) || COS[k][0]; return o; },
  cosOwned(id) { return S.cosOwn.includes(id) || id.endsWith('_own'); },
  // perks: owned for good, one or two are on
  perk(id) { return S.perks.includes(id); }, perkOwned(id) { return S.perkOwn.includes(id); }, get slots() { return S.slot2 ? 2 : 1; }, get perks() { return S.perks.slice(); },
  perkTap(id) { const p = PERKS.find(x => x.id === id); if (!p) return ''; if (!this.perkOwned(id)) { if (S.coins < p.price) return ''; spend(p.price); S.perkOwn.push(id); if (S.perks.length < this.slots) S.perks.push(id); save(); return 'buy'; } const i = S.perks.indexOf(id); if (i >= 0) S.perks.splice(i, 1); else { while (S.perks.length >= this.slots) S.perks.shift(); S.perks.push(id); } save(); return 'set'; },
  slotBuy() { if (S.slot2 || S.coins < SLOT2) return false; spend(SLOT2); S.slot2 = true; save(); return true; },
  cosTake(kind, id) { const it = COS[kind].find(x => x.id === id); if (!it) return false; if (!this.cosOwned(id)) { if (S.coins < it.price) return false; spend(it.price); S.cosOwn.push(id); } S[kind] = id; save(); return true; },
  // career
  stars(node) { return (S.stars[node] || 0).toString(2).replace(/0/g, '').length; }, starBits(node) { return S.stars[node] || 0; },
  districtStars(d) { return d.nodes.reduce((q, n) => q + this.stars(n.id), 0); }, allStars() { return NODES.reduce((q, n) => q + this.stars(n.id), 0); },
  open(node) { const i = NODES.findIndex(n => n.id === node); return i <= 0 || (S.stars[NODES[i - 1].id] || 0) > 0; },
  next() { return NODES.find(n => !(S.stars[n.id] || 0)) || null; },
  // tasks
  tasks() { return S.tasks.map((q, i) => { const t = taskById(q.id); return { i, id: t.id, ic: t.ic, hard: t.hard, text: t.text, n: t.n, k: Math.min(q.k, t.n), was: Math.min(q.s || 0, q.k), coins: t.coins, done: q.k >= t.n }; }); },
  seen() { for (const q of S.tasks) q.s = q.k; save(); },
  claim(i) { const t = this.tasks()[i]; if (!t?.done) return 0; S.coins += t.coins; S.earned += t.coins; S.chest = Math.min(CHEST, S.chest + 1); S.tasks[i] = newTask(t.id); save(); return t.coins; },
  ready() { return this.tasks().filter(t => t.done).length + +(S.chest >= CHEST); },
  get swaps() { return S.swaps; }, swap(i) { const t = this.tasks()[i]; if (!t || t.done || S.swaps < 1) return false; S.swaps--; S.tasks[i] = newTask(t.id); save(); return true; },
  // every fifth reward fills a chest: gold, sometimes a thing from the shop
  get chest() { return S.chest; }, chestMax: CHEST,
  openChest() {
    if (S.chest < CHEST) return null; S.chest = 0; const L = Object.keys(COS).flatMap(kind => COS[kind].filter(c => c.price && c.price <= 420 && !this.cosOwned(c.id)).map(it => ({ kind, it })));
    if (L.length && Math.random() < .25) { const w = L[Math.random() * L.length | 0]; S.cosOwn.push(w.it.id); save(); return w; }
    const r = Math.random(), coins = r < .5 ? 60 : r < .85 ? 100 : 200; S.coins += coins; S.earned += coins; save(); return { coins };
  },
  // cards: a collection, eight of them go to a match
  cards() { if (!S.cards || !S.deck || !S.packs) { S.cards = Object.fromEntries(START_DECK.map(id => [id, { n: 1, l: 1 }])); S.deck = [...START_DECK]; S.packs = S.plays > 5 ? [1, 1, 2] : []; save(); } return S.cards; },
  deckCards() { const c = this.cards(); return S.deck.filter(id => c[id]).map(id => ({ ...cardById(id), l: c[id].l })); },
  deckTap(id) { const c = this.cards(), i = S.deck.indexOf(id); if (!c[id]) return ''; if (i >= 0) { if (S.deck.length <= 5) return 'few'; S.deck.splice(i, 1); } else { if (S.deck.length >= DECK) return 'full'; S.deck.push(id); } save(); return i >= 0 ? 'out' : 'in'; },
  cardUp(id) { const c = this.cards()[id]; if (!c || c.l > 2) return null; return { need: NEED[c.l], n: c.n - 1, cost: UPCOST[c.l], can: c.n - 1 >= NEED[c.l], ok: c.n - 1 >= NEED[c.l] && S.coins >= UPCOST[c.l] }; },
  upCard(id) { const u = this.cardUp(id); if (!u?.ok) return false; spend(u.cost); S.cards[id].l++; S.cards[id].n -= u.need; save(); return true; },
  get packs() { this.cards(); return S.packs; }, addPack(k = 1, n = 1) { this.cards(); while (n--) S.packs.push(k); save(); },
  openPack() { // three cards; a golden pack always holds something rare
    const k = this.packs.shift(); if (!k) return null; const out = []; for (let i = 0; i < 3; i++) { const r = Math.random(), rar = k > 1 && !i ? (r < .22 ? 3 : 2) : r < .04 * k ? 3 : r < .27 + .1 * (k - 1) ? 2 : 1; let L = CARDS.filter(c => c.rar === rar && !out.some(q => q.id === c.id)); const nw = L.filter(c => !S.cards[c.id]); if (nw.length && Math.random() < .55) L = nw; const c = L[Math.random() * L.length | 0], h = S.cards[c.id]; if (!h) { S.cards[c.id] = { n: 1, l: 1 }; if (S.deck.length < DECK) S.deck.push(c.id); out.push({ id: c.id, fresh: true }); } else if (h.l > 2) { const v = [0, 40, 90, 250][c.rar]; S.coins += v; S.earned += v; out.push({ id: c.id, coins: v }); } else { h.n++; out.push({ id: c.id }); } } save(); return out; },
  newCards() { const c = this.cards(); return S.packs.length + Object.keys(c).filter(id => this.cardUp(id)?.ok).length; },
  // mastery: a fighter's way of using his skill, one of two at every step
  tal(id) { return S.tal?.[id] || []; }, talSet(id, i, v) { if (this.level(id) < TALENTS[i].level) return false; ((S.tal ||= {})[id] ||= [])[i] = v; save(); return true; }, talFree(id) { return this.owned(id) ? TALENTS.filter((t, i) => this.level(id) >= t.level && this.tal(id)[i] === undefined || this.level(id) >= t.level && this.tal(id)[i] === null).length : 0; },
  // match over
  end({ cfg = {}, win = false, score = [0, 0], hero = S.hero, st = {}, style = 0 } = {}) {
    const n = k => Math.max(0, Number(st[k]) || 0), size = cfg.size || 1, diff = clamp(cfg.diff ?? .3, 0, 1), long = cfg.mode === 'time' ? 1.7 : clamp((cfg.target || 11) / 11, 1, 1.7), parts = [], add = (label, value) => { value = Math.round(value); if (value > 0) parts.push({ label, value }); };
    S.plays++; if (win) { S.wins++; S.streak++; S.best = Math.max(S.best, S.streak); } else S.streak = 0;
    add(win ? 'Победа' : 'Матч сыгран', (win ? 45 : 14) * long * (1 + (size - 1) * .06)); add('Сложность', win ? 45 * diff * long : 8 * diff); add('Игра', Math.min(30, n('dunk') + n('three') * 2 + n('ankle') + n('block') * 2 + n('pblock') * 3 + n('steal') + n('pass') + n('alley') * 3 + n('ult') * 2)); add('Стиль', Math.min(20, style / 150)); if (st.mvp) add('Лучший игрок', 8); if (win && S.streak > 1) add('Серия побед: ' + S.streak, Math.min(5, S.streak - 1) * 4);
    if (S.club?.b.shop) add('Фан-шоп', S.club.b.shop * 3); if (this.perk('p_gold')) add('Золотая жила', parts.reduce((q, p) => q + p.value, 0) * .25);
    let stars = null; const node = cfg.career && nodeById(cfg.career); if (node) { const had = S.stars[node.id] || 0, got = win ? 1 | (score[0] - score[1] >= MARGIN ? 2 : 0) | (n(node.goal.st) >= node.goal.n ? 4 : 0) : 0, now = had | got, fresh = [1, 2, 4].filter(b => (now & b) && !(had & b)).length; if (now) S.stars[node.id] = now; stars = { got: [1, 2, 4].map(b => !!(got & b)), all: [1, 2, 4].map(b => !!(now & b)), fresh }; add('Новые звёзды', fresh * (node.boss ? 30 : 15)); if (node.boss && got && !had) add('Босс повержен', 80 + CAREER.indexOf(node.district) * 50); }
    const tasks = [], e = { cfg, size, win, score, n, style, hero, streak: S.streak, fresh: stars?.fresh || 0 }; for (const q of S.tasks) if (advance(q, e)) { const t = taskById(q.id); tasks.push({ text: t.text, k: q.k, n: t.n, done: q.k >= t.n, coins: t.coins }); } S.swaps = Math.min(SWAPMAX, S.swaps + 1);
    const coins = parts.reduce((q, p) => q + p.value, 0); const before = this.xp(hero), xp = Math.round((win ? 60 : 32) * long + Math.min(60, n('pts') * 2 + n('block') * 4 + n('steal') * 3 + n('pass') * 4)); S.xp[hero] = (S.xp[hero] || 0) + xp; const after = this.xp(hero); const could = ROSTER.filter(r => this.canBuy(r.id)).map(r => r.id), met = ['ladder', 'story'].includes(cfg.ctx) ? this.meet(cfg.opp) : []; S.coins += coins; S.earned += coins; save();
    const unlocked = ROSTER.filter(r => this.canBuy(r.id) && !could.includes(r.id)).map(r => r.id); // now affordable
    return { coins, parts, xp, before, after, up: after.level > before.level ? after.level : 0, tasks, stars, unlocked, met };
  },
  reset() { S = null; try { localStorage.removeItem(KEY); localStorage.removeItem('dunk.wins'); localStorage.removeItem('dunk.hero'); } catch { delete mem[KEY]; } load(); },
  _set(o) { Object.assign(S, o); save(); }, get _save() { return S; },
};
load();
