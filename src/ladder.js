// The league: the main road of the game. D, C, B, A, S, three steps in each, a boss at every door. Plus the match of the day. No DOM
import { ROSTER, COMMON, byId } from './roster.js';
import { prog } from './prog.js';
import { RULES } from './cards.js';

const cl = (x, a, b) => (x < a ? a : x > b ? b : x), rnd = n => Math.random() * n | 0, S = () => prog._save;
export const LET = ['D', 'C', 'B', 'A', 'S'], ROM = ['III', 'II', 'I'], TOP = 15;
export const letter = i => LET[Math.min(4, Math.floor(i / 3))];
export const stepName = i => (i < TOP ? `${letter(i)} ${ROM[i % 3]}` : `S+ ${i - TOP + 1}`);
const COURTS = ['kai', 'sakura', 'ren', 'beach', 'yuki', 'kage', 'volcano', 'sky', 'ryuga', 'moon'];
// who guards the door out of a letter, and what he does
export const DOORS = [
  { boss: 'kage', court: 'kage', foe: { zone: .5 }, cards: [['thief', 2]], text: 'ульта заряжена наполовину' },
  { boss: 'riko', court: 'volcano', foe: { zone: .6, flow: true }, cards: [['leap', 2], ['turbo', 1]], text: 'сразу в потоке' },
  { boss: 'rex', court: 'beach', foe: { lead: 2, rage: true }, cards: [['sniper', 2], ['anvil', 2]], text: 'начинает каждый раунд с 2 очками' },
  { boss: 'vlad', court: 'ryuga', foe: { zone: .8, rage: true, pow: .35 }, cards: [['trap', 2], ['ice', 2]], text: 'со второго раунда второе дыхание' },
  { boss: 'absolute', court: 'moon', foe: { flow: true, rage: true, zone: .6, pow: .8 }, cards: [['phoenix', 2], ['hammer', 3], ['guard', 3]], text: 'последний босс' },
];
// what waits on every step; given once
export const REW = [null, { pack: 1, n: 1 }, { open: 'my', coins: 200 }, { pack: 2, n: 1, open: 'tower' }, { coins: 500 }, { pack: 1, n: 2, open: 'club' }, { hero: 'C' }, { coins: 1000 }, { pack: 2, n: 2 }, { hero: 'B' }, { coins: 2000 }, { pack: 2, n: 2 }, { coins: 6000 }, { pack: 2, n: 3 }, { coins: 9000 }, { hero: 'A' }];
export const rewOf = i => REW[i] || (i > 15 ? { coins: 1500, pack: 2, n: 1 } : null);
export const OPEN = { my: ['Моя карьера', 2], tower: ['Башня', 3], club: ['Мой клуб', 5] };
export const rewShort = r => [r.hero && `Боец ранга ${r.hero}`, r.pack && (r.pack > 1 ? 'Золотой набор' : 'Набор карт') + (r.n > 1 ? ` х${r.n}` : ''), r.coins && `${r.coins} монет`, r.open && `«${OPEN[r.open][0]}»`].filter(Boolean).join(', ');
export const rewText = r => !r ? '' : [r.hero && `боец ранга ${r.hero}`, r.pack && `${r.n > 1 ? r.n + ' ' : ''}${r.pack > 1 ? (r.n > 1 ? 'золотых набора' : 'золотой набор') : r.n > 1 ? 'набора' : 'набор'} карт`, r.coins && `${r.coins} монет`, r.open && `режим «${OPEN[r.open][0]}»`].filter(Boolean).join(', ');
// how hard is every step: the brains of the rival and his strength. A fighter who is weaker than that has to be trained
const BASE = [.74, .92, 1.02, 1.05, 1.12, 1.18, 1.22, 1.27, 1.31, 1.35, 1.39, 1.42, 1.45, 1.48, 1.5], STR = [14, 22, 28, 34, 42, 50, 56, 64, 72, 78, 84, 90, 94, 98, 102], DSTR = [34, 54, 75, 92, 110], DDIF = [1.12, 1.25, 1.36, 1.46, 1.68];
const base = i => BASE[i] ?? 1.55, strOf = i => STR[i] ?? Math.min(116, 104 + (i - TOP) * 2);
const PTS = [18, 32, 48], LOSS = [20, 16, 12], RK = { D: 0, C: 1, B: 2, A: 3, S: 4, SSS: 5 };

// saves from before the meetings: everybody beaten in the campaign and every boss of a passed letter is known already
export function oldMeetings(st) { const s = S(); if (s.met) return; s.met = []; prog.meet([...st, ...DOORS.slice(0, Math.min(4, Math.floor((s.lg?.best || 0) / 3))).map(d => d.boss)]); if (s.lg) s.lg.of = null; prog.commit(); }

export const ladder = {
  get s() { const s = S(); if (!s.lg) { const old = s.plays > 5, i = old ? Math.min(5, Math.floor((s.wins || 0) / 14)) : 0; s.lg = { i, p: 0, best: i, of: null, run: 0 }; if (old) s.openAll = true; prog.commit(); } return s.lg; },
  open(k) { this.s; return !OPEN[k] || !!S().openAll || this.s.best >= OPEN[k][1]; },
  get door() { const s = this.s; return s.i % 3 === 2 && s.p >= 100 && s.i < TOP; }, // the last points of a letter are taken only from its boss
  offers() { const s = this.s; if (s.of?.some(o => !o.str)) s.of = null; /* offers from before the rivals had strength */ if (!s.of?.length || this.door !== !!s.of[0].door) { if (this.door) s.of = [this.boss()]; else { s.of = []; for (const k of [0, 1, 2]) s.of.push(this.make(k)); } prog.commit(); } return s.of; },
  boss() { const l = Math.floor(this.s.i / 3), d = DOORS[l], me = prog.hero; return { door: true, k: 2, opp: [d.boss === me ? (me === 'absolute' ? 'zero' : 'jin') : d.boss], court: d.court, size: 1, mode: 'time', target: 0, mut: [], str: DSTR[l], diff: DDIF[l], foe: { ...d.foe, cards: d.cards }, text: d.text }; },
  make(k) {
    if (k === 2 && this.s.i >= TOP && prog.hero !== 'absolute' && (!prog.met('absolute', true) || Math.random() < .25)) { const d = DOORS[4], n = strOf(this.s.i); return { k, opp: ['absolute'], court: d.court, size: 1, mode: 'time', target: 0, mut: [], str: n + 10, diff: 1.65, foe: { ...d.foe, cards: d.cards } }; } // who has already passed the last door meets him above it
    const s = this.s, i = s.i, lv = Math.floor(i / 3), r = Math.random(), size = i < 1 && !s.w ? 1 : r < .52 ? 1 : r < .84 ? 2 : 3; let L = COMMON.filter(q => q.id !== prog.hero && RK[q.rank] <= lv + (k === 2 ? 1 : 0) && RK[q.rank] >= lv - 2 + (k === 2 ? 1 : 0)).map(q => q.id), opp = [];
    const used = (s.of || []).filter(Boolean).map(q => q.opp[0]); const F = L.filter(x => !used.includes(x)); if (F.length >= size) L = F; const N = COMMON.filter(q => q.id !== prog.hero && !prog.met(q.id) && RK[q.rank] <= lv + (k === 2 ? 1 : 0) && !used.includes(q.id)).map(q => q.id); while (opp.length < size && N.length) opp.push(N.splice(rnd(N.length), 1)[0]); L = L.filter(x => !opp.includes(x)); /* somebody new comes first: the whole city has to be met on the way up */ while (opp.length < size && L.length) opp.push(L.splice(rnd(L.length), 1)[0]);
    const m = Object.keys(RULES).filter(q => q !== 'blitz'), mut = Math.random() < (i < 1 && !s.w ? 0 : [.15, .5, .85][k]) ? [m[rnd(m.length)]] : [], pow = cl((i - 5) / 12, 0, 1.4) * (k === 2 ? 1 : k ? .6 : .3);
    return { k, opp, court: COURTS[rnd(Math.min(10, 4 + i))], size, mode: 'time', target: 0, mut, str: Math.max(8, strOf(i) + [-6, 0, 8][k]), diff: cl(i < 1 && !s.w ? .45 + k * .12 : base(i) + [-.14, 0, .12][k], .3, 1.7), foe: { pow, cards: k === 2 && i > 1 ? [[['turbo', 'reach', 'ring', 'thief', 'anvil', 'sniper'][rnd(6)], i > 8 ? 2 : 1]] : [] } };
  },
  pts(o) { return o.door ? 0 : PTS[o.k] + Math.min(3, this.s.run || 0) * 2; }, loss: o => (o.door ? 30 : LOSS[o.k]),
  cfg(o, me) { return { size: o.size, me, opp: o.opp, court: o.court, diff: o.diff, target: 11, mode: 'time', ctx: 'ladder', gap: (o.str - prog.power(me[0])) / 20 + (this.s.w ? .15 : -.1), boss: !!o.door, foe: o.foe, mut: [...o.mut], kits: null, lad: o }; },
  give(i) { const r = rewOf(i), out = { i, text: rewText(r) }; if (!r) return out; if (r.coins) prog.earn(r.coins); if (r.pack) prog.addPack(r.pack, r.n); if (r.hero) { const L = COMMON.filter(q => q.rank === r.hero && !prog.owned(q.id)); if (L.length) { const h = L[rnd(L.length)]; prog.give(h.id); out.hero = h.id; out.text = `боец ${h.name}`; } else { prog.earn(3000); out.text = '3000 монет'; } } return out; },
  after(win, score, st, style, cfg) {
    const s = this.s, o = cfg.lad, was = { i: s.i, p: s.p }, out = { lad: true, str: [prog.power(cfg.me[0]), o.str], text: '', lines: [], was, got: [] }; let d;
    if (win) { s.w = (s.w || 0) + 1; d = this.pts(o); s.run = (s.run || 0) + 1; if (o.door) { s.i++; s.p = 0; } else { s.p += d; if (s.p >= 100) { if (s.i % 3 === 2 && s.i < TOP) s.p = 100; else { s.i++; s.p -= 100; } } } if (s.w % 3 === 0) { prog.addPack(1); out.pack = true; } }
    else { d = -this.loss(o); s.run = 0; s.p += d; if (s.p < 0) { if (s.i % 3 && s.i < TOP + 99 && was.p === 0) { s.i--; s.p = 70; } else s.p = 0; } }
    while (s.best < s.i) out.got.push(this.give(++s.best)); out.d = d; out.now = { i: s.i, p: s.p }; out.door = this.door; s.of = null; prog.commit(); this.offers(); return out;
  },
};

// ---------- the match of the day: a fighter to try, the same rules for everybody, one prize a day ----------
const day = () => { const d = new Date(); return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`; }, hash = s => { let h = 2166136261; for (const c of s) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return () => ((h = Math.imul(h ^ h >>> 15, 2246822507) ^ Math.imul(h ^ h >>> 13, 3266489909)) >>> 0) / 4294967296; };
export const daily = {
  get s() { const s = S(), k = day(); if (s.day?.d !== k) { const y = new Date(Date.now() - 864e5), yk = `${y.getFullYear()}-${y.getMonth() + 1}-${y.getDate()}`; s.day = { d: k, done: false, run: s.day?.d === yk && s.day.done ? s.day.run : 0 }; prog.commit(); } return s.day; },
  get done() { return this.s.done; },
  game() { const r = hash('dunk' + this.s.d), any = L => L[r() * L.length | 0], strong = COMMON.filter(q => 'BAS'.includes(q.rank)).map(q => q.id), hero = any(strong), opp = any(strong.filter(x => x !== hero)), m = Object.keys(RULES), a = any(m), b = any(m.filter(x => x !== a && !(a === 'dunks' && x === 'far') && !(a === 'far' && x === 'dunks'))); return { hero, opp, court: any(COURTS), mut: [a, b], target: 11, diff: .95 }; },
  prize() { return (this.s.run + 1) % 3 === 0 ? 2 : 1; }, // every third day in a row: gold
  cfg() { const g = this.game(); return { size: 1, me: [g.hero], opp: [g.opp], court: g.court, diff: g.diff, target: g.target, mode: 'points', ctx: 'daily', mut: [...g.mut], kits: null }; },
  after(win) { const s = this.s, out = { lines: [], daily: true, text: '', retry: !win }; if (win && !s.done) { const k = this.prize(); s.done = true; s.run++; prog.addPack(k); prog.earn(150); out.lines.push('Матч дня выигран', `${k > 1 ? 'Золотой набор' : 'Набор'} карт`, 'Награда +150 монет', `Дней подряд: ${s.run}`); } else out.lines.push(win ? 'Награда за сегодня уже твоя' : 'Попробуй ещё, сегодня можно сколько угодно'); prog.commit(); return out; },
};
