// Long modes: my career, my club, the tower. Rules and saves only, no DOM, so node can simulate them
import { ROSTER, byId, setCustom } from './roster.js';
import { ROLES } from './roles.js';
import { SKILLS } from './skilldata.js';
import { HAIR, KITS, PERKS } from './looks.js';
import { prog } from './prog.js';
import { story } from './story.js';
import { ladder, daily } from './ladder.js';

const cl = (x, a, b) => (x < a ? a : x > b ? b : x), rnd = n => Math.random() * n | 0, any = L => L[rnd(L.length)], ids = ROSTER.map(r => r.id);
const mix = L => L.map(x => [Math.random(), x]).sort((a, b) => a[0] - b[0]).map(q => q[1]);
const S = () => prog._save, COURTS = ['kai', 'ren', 'yuki', 'kage', 'ryuga', 'sakura', 'beach', 'volcano', 'sky', 'moon'];
export const TEAMS = [['Асфальт', '#5a6072'], ['Гроза', '#e0b400'], ['Лисы', '#e8622a'], ['Полночь', '#3a2a8a'], ['Маяк', '#1b8dff'], ['Акулы', '#0f8f9a'], ['Вороны', '#22222c'], ['Кобры', '#2f9a3a'], ['Метеор', '#d81e5a'], ['Тигры', '#e88a00'], ['Призраки', '#8a5ad8'], ['Драконы', '#c81a1a'], ['Волки', '#6a7a94'], ['Сакура', '#ff6aa8']];
const RK = { D: 0, C: 1, B: 1, A: 2, S: 4, SSS: 4 }, rk = id => RK[byId(id).rank]; // the strongest fighters wait in the high leagues
const foes = (n, not, seed, max = 1) => { const L = ids.filter(i => !byId(i).final && !not.includes(i) && rk(i) <= max), o = []; for (let i = 0; o.length < n; i++) { const x = L[(seed * 3 + i * (1 + seed % 3)) % L.length]; if (!o.includes(x)) o.push(x); else if (i > 40) o.push(L.find(q => !o.includes(q))); } return o; };

// ---------- my career ----------
export const NAMES = ['Рей', 'Тору', 'Хиро', 'Акира', 'Сора', 'Рио', 'Юто', 'Нао', 'Кен', 'Мей', 'Алекс', 'Макс', 'Дэн', 'Ник', 'Лео', 'Саша', 'Зен', 'Ария', 'Ника', 'Тео'];
export const LEAGUES = [{ name: 'Двор', diff: .28, boss: 'kai', court: 'kai', prize: 150 }, { name: 'Город', diff: .5, boss: 'ren', court: 'ren', prize: 300 }, { name: 'Страна', diff: .72, boss: 'yuki', court: 'yuki', prize: 500 }, { name: 'Мир', diff: .94, boss: 'kage', court: 'kage', prize: 800 }, { name: 'Легенды', diff: 1.16, boss: 'ryuga', court: 'ryuga', prize: 1500 }];
const SIZES = [1, 3, 1, 2, 1, 3], PLAY = 6, NEED = 3; // six games, then a semi-final and a final for those with three wins
export const ATTR = [['shot', 'Бросок'], ['dunk', 'Данк'], ['spd', 'Скорость'], ['def', 'Защита'], ['dash', 'Рывок'], ['flow', 'Поток']], AMAX = 10;
const aCost = n => 1 + n;
export const FANS = [500, 2000, 6000, 15000, 40000], SPONSOR = [80, 200, 400, 800, 1500];
export const WEEK = { // one choice before every game. It can be changed until the match is over: everything is paid out after it
  train: { name: 'Качалка', text: '+2 очка развития за матч' }, ad: { name: 'Реклама', text: '+35 монет за матч' }, meet: { name: 'Фанаты', text: '+250 фанатов за матч' },
  rest: { name: 'Отдых', text: 'Матч начнёшь с половиной ульты' }, scout: { name: 'Разведка', text: 'Соперник будет слабее' }, bet: { name: 'Спор', text: 'Победа: развитие вдвойне. Проигрыш: ноль' }, lead: { name: 'Настрой', text: 'Начнёшь матч со счёта 2:0' }, team: { name: 'Команда', text: 'Напарники заметно сильнее', team: true },
};
export function mySpec(m) {
  const b = byId(m.body), r = byId(m.role), k = KITS.find(q => q.id === m.kit), h = HAIR.find(q => q.id === m.hair), st = {}; for (const q of ['shot', 'dunk', 'spd', 'def']) st[q] = cl(.3 + r.st[q] * .3 + (m.at?.[q] || 0) * .03, 0, 1);
  return { ...b, id: 'my', body: m.body, kin: m.role, name: m.name, kanji: '我', jp: 'エース', role: ROLES[m.role].name, line: '', c1: k?.c1 || r.c1, c2: k?.c2 || r.c2, shorts: k?.shorts || r.shorts, dressed: !!k?.c1, shoe: '#ffffff', shoeB: k?.c1 || r.c1, band: b.band ? k?.c2 || r.c2 : null, sleeve: b.sleeve ? k?.c2 || r.c2 : null, hair: h?.hair || b.hair, hairB: h?.hairB || b.hairB, num: m.num, aura: r.aura, auraB: r.auraB, voidA: r.voidA, voidB: r.voidB, voidC: r.voidC, ult: r.ult, ultJp: r.ultJp, ultKind: r.ultKind, st, price: 0, rank: 'R' };
}
export function sync(draft) { const m = draft || S().my; setCustom(m ? mySpec(m) : null); ROLES.my = ROLES[m?.role] || ROLES.kai; SKILLS.my = SKILLS[m?.role] || SKILLS.kai; }
const season = () => ({ wl: [], opp: mix(TEAMS.map((_, i) => i)).slice(0, 8), week: null, deal: null });
export const my = {
  get on() { return S().my; },
  draft: () => ({ name: any(NAMES), body: any(ids.filter(i => prog.usable(i))), role: any(ids.filter(i => byId(i).rank === 'D')), kit: any(KITS.slice(1)).id, hair: 'h_own', num: 1 + rnd(99), at: {} }),
  create(d) { S().my = { ...d, at: { shot: 0, dunk: 0, spd: 0, def: 0, dash: 0, flow: 0 }, dp: 3, fans: 0, sp: 0, lg: 0, cups: 0, years: 1, ...season() }; prog.commit(); sync(); this.deal(); },
  look(d) { Object.assign(S().my, d); prog.commit(); sync(); },
  ovr: (m = S().my) => 60 + Math.floor(Object.values(m.at || {}).reduce((q, x) => q + x, 0) / (AMAX * ATTR.length) * 39),
  attr(k) { const m = S().my, n = m.at[k] || 0; return { n, max: n >= AMAX, cost: aCost(n), ok: n < AMAX && m.dp >= aCost(n) }; },
  up(k) { const a = this.attr(k), m = S().my; if (!a.ok) return false; m.dp -= a.cost; m.at[k] = a.n + 1; prog.commit(); sync(); return true; },
  // the season: six games and the play-off
  round() { const m = S().my, i = m.wl.length, w = m.wl.filter(x => x).length; return { i, wins: w, po: i >= PLAY, name: i < PLAY ? `Игра ${i + 1} из ${PLAY}` : i === PLAY ? 'Полуфинал' : 'Финал', need: NEED }; },
  game() { const m = S().my, r = this.round(), L = LEAGUES[m.lg], size = r.i < PLAY ? SIZES[r.i] : r.i === PLAY ? 3 : 1, t = TEAMS[m.opp[r.i]], seed = m.years * 7 + r.i + m.lg, mates = foes(size - 1, [L.boss], seed + 2, m.lg), opp = r.i > PLAY ? [L.boss] : r.i === PLAY ? [L.boss, ...foes(size - 1, [...mates, L.boss], seed, m.lg)] : foes(size, [...mates, L.boss], seed, m.lg); return { size, team: t, me: ['my', ...mates], opp, court: r.i > PLAY ? L.court : COURTS[(m.lg + r.i) % 5], diff: cl(L.diff + r.i * .018 + Math.max(0, m.years - 1 - m.lg) * .02, 0, 1) }; },
  deal() { const m = S().my, g = this.game(); if (!m.deal) { m.deal = mix(Object.keys(WEEK).filter(k => g.size > 1 || !WEEK[k].team)).slice(0, 3); m.week = null; prog.commit(); } return m.deal; },
  pickWeek(k) { const m = S().my; if (m.week === k || !m.deal?.includes(k)) return false; m.week = k; prog.commit(); return true; },
  fans(n) { const m = S().my; m.fans += n; let c = 0; while (m.sp < FANS.length && m.fans >= FANS[m.sp]) c += SPONSOR[m.sp++]; if (c) prog.earn(c); return c; },
  cfg() { const g = this.game(), k = S().my.week; return { size: g.size, me: g.me, opp: g.opp, court: g.court, target: 11, diff: cl(g.diff - (k === 'scout' ? .14 : 0), .05, 1.3), mode: 'points', ctx: 'my', kits: null, buff: { zone: k === 'rest' ? .5 : 0, lead: k === 'lead' ? 2 : 0, mate: k === 'team' ? 1.4 : 1 } }; },
  after(win, score, st, style) {
    const m = S().my, r = this.round(), L = LEAGUES[m.lg], bet = m.week === 'bet', v = (st.pts || 0) + (st.block || 0) * 2 + (st.steal || 0) * 2 + (st.ankle || 0) + (st.pass || 0) + (st.perfect || 0) + (win ? 8 : 0), gi = v >= 32 ? 0 : v >= 24 ? 1 : v >= 16 ? 2 : v >= 9 ? 3 : 4, dp = [5, 4, 3, 2, 1][gi] * (bet ? (win ? 2 : 0) : 1) + (m.week === 'train' ? 2 : 0), fans = Math.round((60 + v * 9 + Math.min(300, style / 8)) * (win ? 1 : .4) * (1 + m.lg * .7)) + (m.week === 'meet' ? 250 : 0); m.dp += dp; if (m.week === 'ad') prog.earn(35); const sp = this.fans(fans), out = { grade: 'SABCD'[gi], lines: [`Оценка ${'SABCD'[gi]}`, `Развитие +${dp}`, `Фанаты +${fans}`], text: '', coins: 0 }; if (m.week === 'ad') out.lines.push('Реклама +35 монет'); if (sp) out.lines.push(`Спонсор +${sp} монет`);
    m.wl.push(win ? 1 : 0); m.deal = m.week = null; const w = m.wl.length;
    if (w === PLAY && r.wins + (win ? 1 : 0) < NEED) { out.text = `Мало побед для плей-офф. Новый сезон в лиге «${L.name}».`; m.years++; Object.assign(m, season()); }
    else if (w === PLAY) out.text = 'Ты в плей-офф! Впереди полуфинал.';
    else if (w > PLAY && !win) { out.text = `Вылет в плей-офф. Новый сезон в лиге «${L.name}».`; m.years++; Object.assign(m, season()); }
    else if (w === PLAY + 1) out.text = `Финал! Против тебя ${byId(L.boss).name}.`;
    else if (w > PLAY + 1) { prog.earn(L.prize); m.cups++; m.years++; m.dp += 5; const up = m.lg < LEAGUES.length - 1; if (up) m.lg++; out.lines.push(`Приз +${L.prize} монет`); out.text = up ? `Кубок лиги «${L.name}» твой! Теперь лига «${LEAGUES[m.lg].name}».` : 'Ты чемпион «Легенд»! Защити титул в новом сезоне.'; Object.assign(m, season()); }
    prog.commit(); return out;
  },
};

// ---------- my club ----------
export const CLUBS = ['Комета', 'Титаны', 'Ястребы', 'Буря', 'Север', 'Искра', 'Короли', 'Пантеры', 'Рассвет', 'Молот', 'Космос', 'Фениксы'], CCOL = ['#e3261b', '#1b8dff', '#19a86a', '#7a3fe0', '#f08a00', '#15151c', '#ff5aa8', '#0f8f9a'];
export const BASE = [{ id: 'gym', name: 'Зал', text: n => `Напарники сильнее на ${n * 8}%` }, { id: 'coach', name: 'Тренер', text: n => `Соперники в лиге слабее на ${n * 4}%` }, { id: 'arena', name: 'Арена', text: n => `+${n * 12} монет за победу клуба` }, { id: 'shop', name: 'Фан-шоп', text: n => `+${n * 3} монеты за любой матч` }];
export const BCOST = [150, 300, 600, 1100, 2000]; const DDIF = [0, 1.16, .95, .73, .52, .32], DPRIZE = [0, 500, 330, 220, 150, 100];
export const contract = id => Math.max(120, Math.round(prog.price(id) * .025) * 10);
const table = d => mix(TEAMS.map((_, i) => i)).slice(0, 7).map((t, i) => ({ t, p: 0, w: 0, s: .25 + i * .08 })); // s: how strong inside the division
export const club = {
  get on() { return S().club; },
  create(name, col) { S().club = { name, col, div: 5, year: 1, md: 0, w: 0, p: 0, tb: table(5), sq: [prog.hero, 'ren', 'yuki', 'kai'], sign: ['ren', 'yuki', 'kai'].filter(x => !prog.owned(x)), b: { gym: 0, coach: 0, arena: 0, shop: 0 }, cups: 0, size: 3 }; const c = S().club; if (S().my) c.sq = ['my', ...c.sq]; prog.commit(); },
  has(id) { return id === 'my' ? !!S().my : prog.owned(id) || prog.usable(id) && S().club.sign.includes(id); },
  pool() { return (S().my ? ['my'] : []).concat(ids.filter(i => prog.usable(i))); },
  squad() { const c = S().club, L = c.sq.filter((x, i, a) => this.has(x) && a.indexOf(x) === i); if (L[0] !== 'my' && !prog.owned(L[0])) { const i = L.findIndex(x => x === 'my' || prog.owned(x)); if (i > 0) L.unshift(L.splice(i, 1)[0]); } for (const x of this.pool()) if (L.length < 5 && this.has(x) && !L.includes(x)) L.push(x); return L.slice(0, 5); },
  put(i, id) { const c = S().club, L = this.squad(), j = L.indexOf(id); if (!this.has(id) || i === 0 && id !== 'my' && !prog.owned(id)) return false; if (j >= 0) { if (j === 0 && L[i] !== 'my' && !prog.owned(L[i])) return false; L[j] = L[i]; } L[i] = id; c.sq = L.filter(Boolean); prog.commit(); return true; },
  signUp(id) { const p = contract(id); if (this.has(id) || !prog.pay(p)) return false; S().club.sign.push(id); prog.commit(); return true; },
  build(k) { const b = S().club.b, n = b[k]; if (n >= 5 || !prog.pay(BCOST[n])) return false; b[k]++; prog.commit(); return true; },
  rows() { const c = S().club; return [{ me: true, name: c.name, col: c.col, p: c.p, w: c.w }, ...c.tb.map(t => ({ name: TEAMS[t.t][0], col: TEAMS[t.t][1], p: t.p, w: t.w }))].sort((a, b) => b.p - a.p || (b.me ? 1 : 0) - (a.me ? 1 : 0)); },
  place() { return this.rows().findIndex(r => r.me) + 1; },
  size(d) { const c = S().club, L = [2, 3, 5].filter(n => n <= this.squad().length); c.size = L[(Math.max(0, L.indexOf(c.size)) + d + L.length) % L.length]; prog.commit(); },
  get n() { return Math.min(S().club.size, this.squad().length); },
  game() { const c = S().club, r = c.tb[c.md], me = this.squad().slice(0, this.n); return { team: TEAMS[r.t], me, opp: foes(me.length, me.length > 4 ? [] : me, r.t + c.year, 6 - c.div), court: COURTS[(r.t + c.div) % 5], diff: cl(DDIF[c.div] + (r.s - .5) * .24 - c.b.coach * .04, .05, 1.3) }; },
  cfg() { const g = this.game(); return { size: g.me.length, me: g.me, opp: g.opp, court: g.court, diff: g.diff, target: 11, mode: 'points', ctx: 'club', kits: null, buff: { mate: 1 + S().club.b.gym * .08 } }; },
  after(win) {
    const c = S().club, r = c.tb[c.md], out = { lines: [], text: '', coins: 0 }; if (win) { c.p += 3; c.w++; const a = c.b.arena * 12; if (a) { prog.earn(a); out.lines.push(`Арена +${a} монет`); } } else { r.p += 3; r.w++; }
    const rest = mix(c.tb.filter(q => q !== r)); for (let i = 0; i + 1 < rest.length; i += 2) { const a = rest[i], b = rest[i + 1], w = Math.random() < a.s / (a.s + b.s) ? a : b; w.p += 3; w.w++; } c.md++; const pl = this.place(); out.lines.unshift(`Место ${pl} из 8`);
    if (c.md >= 7) { const prize = Math.round(DPRIZE[c.div] * [1.6, 1.2, .8, .6, .4, .3, .2, .2][pl - 1] / 10) * 10, d = c.div; prog.earn(prize); out.lines.push(`Приз +${prize} монет`); if (pl === 1) c.cups++; if (pl <= 2 && c.div > 1) c.div--; else if (pl >= 7 && c.div < 5) c.div++; out.text = c.div < d ? `Сезон окончен. Клуб выходит в дивизион ${c.div}!` : c.div > d ? `Сезон окончен. Вылет в дивизион ${c.div}.` : pl === 1 ? 'Чемпионы высшего дивизиона!' : `Сезон окончен, ${pl} место. Для повышения нужно первое или второе.`; c.year++; c.md = c.w = c.p = 0; c.tb = table(c.div); }
    else out.text = `До конца сезона матчей: ${7 - c.md}`; prog.commit(); return out;
  },
};

// ---------- tower ----------
const PK = PERKS.filter(p => p.id !== 'p_gold');
export const BUFFS = { ...Object.fromEntries(PK.map(p => [p.id, { name: p.name, text: p.text }])), shot: { name: 'Меткость', text: 'Окно идеала шире на 28%', n: 2 }, dunk: { name: 'Прыжок', text: 'Взлёт в данк дальше, накрыть труднее', n: 2 }, spd: { name: 'Ноги', text: 'Быстрее бег, меньше устаёшь', n: 2 }, def: { name: 'Стена', text: 'Чаще отбор, блок издалека', n: 2 }, dash: { name: 'Реактор', text: 'Рывок длиннее и чаще', n: 2 }, flow: { name: 'Поток', text: 'В потоке легче попасть, и он дольше', n: 2 }, lead: { name: 'Фора', text: 'Каждый бой начинаешь на 2 очка впереди', n: 2 }, zone: { name: 'Заряд', text: 'Каждый бой начинаешь с третью ульты', n: 2 }, life: { name: 'Вторая жизнь', text: 'Ещё одно право на ошибку', n: 9 } };
const TROOM = ['kai', 'sakura', 'ren', 'beach', 'yuki', 'kage', 'volcano', 'sky', 'ryuga', 'moon']; // a new place every three floors
const TRULE = [['lead', 2, 'начинает с 2 очками'], ['zone', .6, 'ульта почти готова'], ['flow', true, 'сразу в потоке'], ['rage', true, 'в середине боя второе дыхание']];
export const tower = {
  get run() { return S().tw; }, get best() { return S().twBest || 0; },
  start(hero) { S().tw = { hero: prog.owned(hero) ? hero : prog.hero, fl: 1, life: 1, buff: [], deal: null, won: 0, order: mix(ids.filter(i => !byId(i).final)).sort((a, b) => Math.max(1, rk(a)) - Math.max(1, rk(b))) }; prog.commit(); },
  boss: f => f % 5 === 0,
  game() { const r = S().tw, f = r.fl, bs = this.boss(f); let o = r.order[(f - 1) % r.order.length]; if (o === r.hero) o = r.order[f % r.order.length]; if (bs) { const L = ['kage', 'gin', 'riko', 'rex', 'ryuga', 'sena', 'rei', 'anj', 'vlad', 'astra', 'akuma', 'zero', 'absolute'].filter(x => x !== r.hero); o = L[(f / 5 - 1) % L.length]; } return { opp: o, bs, court: TROOM[Math.floor((f - 1) / 3) % 10], diff: cl(.5 + (f - 1) * .07 + (bs ? .12 : 0), 0, 1.7), target: (bs ? 13 : 9) + (f > 10 ? 2 : 0), pay: 14 + f * 3 + (bs ? 40 + f * 3 : 0), rules: this.rules(f) }; },
  rules(f) { const n = this.boss(f) ? (f > 15 ? [3, 2, 0] : f > 5 ? [3, 2] : [3]) : f < 3 ? [] : f > 15 ? [f % 3, (f + 1) % 3] : [f % 3]; return n.map(i => TRULE[i]); },
  count(k) { return S().tw.buff.filter(x => x === k).length; },
  take(k) { const r = S().tw; if (!r?.deal?.includes(k)) return false; r.deal = null; if (k === 'life') r.life++; else r.buff.push(k); prog.commit(); return true; },
  cfg() { const r = S().tw, g = this.game(), up = {}; for (const k of ['shot', 'dunk', 'spd', 'def', 'dash', 'flow']) up[k] = this.count(k) * 2; return { size: 1, me: [r.hero], opp: [g.opp], court: g.court, diff: g.diff, target: g.target, mode: 'points', ctx: 'tower', boss: g.bs, foe: g.rules.length ? Object.fromEntries(g.rules) : null, kits: null, buff: { pk: r.buff.filter(x => x.startsWith('p_')), up, lead: this.count('lead') * 2, zone: this.count('zone') * .34 } }; },
  after(win) {
    const r = S().tw, g = this.game(), out = { lines: [], text: '', coins: 0 };
    if (win) { prog.earn(g.pay); r.won += g.pay; out.lines.push(`Этаж ${r.fl} пройден`, `Добыча +${g.pay} монет`); S().twBest = Math.max(this.best, r.fl); r.fl++; r.deal = mix(Object.keys(BUFFS).filter(k => BUFFS[k].n ? this.count(k) < BUFFS[k].n : !r.buff.includes(k) && !prog.perk(k))).slice(0, 3); out.text = 'Выбери усиление перед следующим этажом'; }
    else if (r.life > 0) { r.life--; out.lines.push('Минус жизнь'); out.text = `Этаж ${r.fl} можно пройти ещё раз`; } else { out.lines.push(`Башня: этаж ${r.fl}`, `Всего добыто ${r.won}`); out.text = this.best >= r.fl ? `Забег окончен. Рекорд: ${this.best}` : 'Забег окончен. Начни новый!'; S().tw = null; }
    prog.commit(); return out;
  },
};
export const after = (cfg, win, score, st, style) => { const o = cfg.ctx === 'story' ? story.after(win, score, st, cfg) : { my, club, tower, ladder, daily }[cfg.ctx]?.after(win, score, st, style, cfg) || null; return o; };
sync();
