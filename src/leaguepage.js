// Home, the league, the card collection, packs, all modes, and the card table that opens in the middle of a match
import { PAGES, ACT, PARENT, STAGE, LIVE, G, top, tile, price, bar, num, sfx, col, coin, draw, go, ui_toast, setBack, P, COURTS, team, hooks } from './pages.js';
import { my, club, tower, LEAGUES } from './modes.js';
import { ROSTER, byId } from './roster.js';
import { ROLES } from './roles.js';
import { CARDS, SUITS, RAR, RULES, DECK, cardById } from './cards.js';
import { ARENA } from './arena.js';
import { ladder, daily, letter, stepName, rewOf, rewText, rewShort, TOP, OPEN, LET } from './ladder.js';
import { prog } from './prog.js';
import { story, CHAPTERS } from './story.js';
import { $, I, call, pop } from './ui.js';

const launch = (mode, cfg) => { setBack(mode); sfx('go'); call('play', cfg); }, no = () => { sfx('deny'); pop($('.purse', P), 'no'); };
const sky = c => `background-image:url(assets/world/sky-${c}.webp)`;
// ---------- one card, everywhere the same ----------
const pips = l => `<span class="cd-l" aria-hidden="true">${[1, 2, 3].map(i => `<i${i <= l ? ' class="on"' : ''}></i>`).join('')}</span>`;
export const cardIn = (c, l = 1, text = true) => `<span class="cd-a"><b aria-hidden="true">${c.k}</b><em>${SUITS[c.suit].name}</em></span><span class="cd-n">${c.name}</span>${text ? `<span class="cd-t">${c.text(c.v[l - 1])}</span>` : ''}${pips(l)}`;
const cs = c => `--s:${SUITS[c.suit].c};--d:${SUITS[c.suit].d}`;

// ---------- the table: three cards in the middle of a match ----------
export function pickTable(n, { cards, foe, first, have = {}, done }) {
  let ok = false; n.innerHTML = `<div class="pt"><h2>${first ? 'Возьми карту на матч' : 'Ещё одна карта'}</h2><div class="pt-c">${cards.map((c, i) => `<button class="cd r${c.rar}" style="${cs(c)};--i:${i}" data-card="${c.id}">${cardIn(c, c.l)}${have[c.suit] === 1 ? '<u>Бонус масти</u>' : ''}</button>`).join('')}</div>
  <p class="pt-f">${foe ? (() => { const c = cardById(foe.id); return `<i style="${cs(c)}">${c.k}</i><span><b>Соперник берёт «${c.name}»</b> ${c.text(c.v[foe.l - 1])}</span>`; })() : '<span>Соперник играет без карт</span>'}</p></div>`;
  n.querySelectorAll('[data-card]').forEach(b => b.addEventListener('click', () => { if (ok) return; ok = true; b.classList.add('got'); n.firstChild.classList.add('bye'); sfx('swap'); setTimeout(() => done(b.dataset.card), 260); }));
}

// ---------- home ----------
const purse = () => `<button class="purse" data-do="go:shop" aria-label="Монеты: ${prog.coins}. Магазин">${coin}<b>${num(prog.coins)}</b></button>`;
PAGES.home = () => {
  const s = byId(prog.hero), x = prog.xp(s.id), L = ladder.s, can = ROSTER.some(r => prog.canBuy(r.id)) || prog.talFree(s.id), n = story.next(), c = CHAPTERS[n ? n.ch : CHAPTERS.length - 1], g = daily.game(), nw = prog.newCards(), rw = L.i + 1 > L.best && rewOf(L.i + 1), door = ladder.door;
  return `<div class="swipe"></div><div class="logo"><span class="lg-t">Данк</span><span class="lg-jp" aria-hidden="true">ダンク</span></div>
  <div class="hm-t">${purse()}<button class="ico" data-do="go:shop" aria-label="Магазин">${G.shop}</button><button class="ico${prog.ready() ? ' dot' : ''}" data-do="go:tasks" aria-label="Задания">${G.tasks}</button><button class="ico" data-do="go:settings" aria-label="Настройки">${G.gear}</button></div>
  <button class="me-p${can ? ' dot2' : ''}" data-do="fighter:${s.id}" aria-label="Бойцы. Сейчас ${s.name}, уровень ${x.level}">${tile(s.id)}<span><b>${s.name}</b><small>Уровень ${x.level}. Все бойцы</small>${bar(x.k)}</span></button>
  <nav class="hx"><button class="lgb" data-r="${letter(L.i)}" data-do="go:ladder" aria-label="Лига. Ступень ${stepName(L.i)}, очков ${L.p} из 100"><span class="lt" aria-hidden="true">${L.i < TOP ? letter(L.i) : 'S+'}</span><span class="lgb-m"><b>${door ? 'Матч за ранг' : 'Играть в лиге'}</b><small>${stepName(L.i)}, очков ${L.p} из 100</small>${bar(L.p / 100)}<em>${door ? 'Победи босса и поднимись' : rw ? `На ${stepName(L.i + 1)}: ${rewText(rw)}` : 'Держи место и поднимайся'}</em></span></button>
  <button class="hb day${daily.done ? ' ok' : ''}" data-do="go:daily" style="${col(byId(g.hero))}"><u aria-hidden="true">${byId(g.hero).kanji}</u><b>Матч дня</b><small>${daily.done ? 'Пройден, новый завтра' : `Играешь за: ${byId(g.hero).name}`}</small></button>
  <button class="hb cds${nw ? ' dot3' : ''}" data-do="go:deck"><u aria-hidden="true">札</u><b>Карты</b><small>${prog.packs.length ? prog.packs.length > 1 ? `Открой наборы: ${prog.packs.length}` : 'Открой набор' : `Собрано ${Object.keys(prog.cards()).length} из ${CARDS.length}`}</small></button>
  <button class="hb cmp" data-do="story"><i style="${sky(c.court)}"></i><b>Кампания</b><small>${n ? `Глава ${n.ch + 1}, матч ${n.id.split('-')[1]}` : `Пройдена, звёзд ${story.stars()}`}</small></button>
  <button class="hb md" data-do="go:modes"><b>Все режимы</b><small>Быстрый матч, башня</small></button></nav>`;
};

// ---------- all modes ----------
PAGES.modes = () => {
  const nx = prog.next(), m = my.on, c = club.on, t = tower.run, B = (k, id, kan, name, text) => { const on = ladder.open(id); return `<button class="mdb${on ? '' : ' no'}" data-do="${on ? k : `shut:${id}`}"><u aria-hidden="true">${kan}</u><b>${name}</b><small>${on ? text : `${I.lock}Нужен ранг ${stepName(OPEN[id][1]).replace(' ', '\u00a0')}`}</small></button>`; };
  return `${top('Все режимы')}<div class="mds">${B('points', '', '試', 'Быстрый матч', 'Любой состав, от 1х1 до\u00a05х5')}${B('rounds', '', '時', 'Раунды', '3 раунда по 2 минуты')}${B('career', '', '街', 'Улицы', nx ? `${nx.district.name}, звёзд ${prog.allStars()} из 75` : 'Все районы пройдены')}
  ${B('go:my', 'my', '我', 'Моя карьера', m ? `${m.name} ${my.ovr()}, лига «${LEAGUES[m.lg].name}»` : 'Создай своего игрока')}${B('go:tower', 'tower', '塔', 'Башня', t ? `Ты на ${t.fl} этаже` : tower.best ? `Рекорд: ${tower.best} этаж` : 'Один на один без конца')}${B('go:club', 'club', '団', 'Мой клуб', c ? `Дивизион ${c.div}, место ${club.place()} из 8` : 'Состав, лига и база')}</div>`;
};

// ---------- the league ----------
const HOW = ['Полегче', 'Равный', 'Сильнее'];
const offer = (o, i) => {
  const s = byId(o.opp[0]), r = o.mut.map(m => RULES[m]), a = ARENA[o.court];
  return `<button class="of k${o.k}${o.door ? ' bs' : ''}" style="${col(s)}" data-do="lplay:${i}" aria-label="${o.door ? 'Босс' : HOW[o.k]}: ${o.opp.map(x => byId(x).name).join(', ')}. За победу ${o.door ? 'новый ранг' : `${ladder.pts(o)} очков`}"><i class="of-s" style="${sky(o.court)}"></i><span class="of-h"><b>${o.door ? 'Босс ранга' : HOW[o.k]}</b><em>${o.door ? letter(ladder.s.i + 1) + (ladder.s.i + 1 < TOP ? '' : '+') : `+${ladder.pts(o)}`}</em></span>
  <span class="of-r${o.opp.every(x => prog.met(x)) ? '' : ' nw'}"><i aria-hidden="true">${s.kanji}</i><span><b>${s.name}</b><small>${o.size > 1 ? `и ${o.opp.slice(1).map(x => byId(x).name).join(', ')}` : ROLES[s.id].name}</small></span></span>
  <span class="of-d"><span class="of-p${o.str > prog.power(prog.hero) + 4 ? ' hi' : ''}"><b>Сила ${o.str}</b> у тебя ${prog.power(prog.hero)}</span><span><b>${COURTS[o.court]}</b> ${a.plain ? 'без сюрпризов' : a.name.toLowerCase()}</span><span>${o.size}х${o.size}, 3 раунда по 2 минуты</span></span>${r.map(q => `<span class="of-m"><b>${q.name}</b> ${q.text}</span>`).join('')}${o.text ? `<span class="of-m"><b>${s.name}</b> ${o.text}</span>` : ''}</button>`;
};
PAGES.ladder = () => {
  const L = ladder.s, O = ladder.offers(), base = Math.max(0, Math.min(L.i - 1, L.i < TOP ? TOP - 5 : L.i - 1)), road = Array.from({ length: 6 }, (_, k) => base + k), ic = r => (r.hero ? '人' : r.pack ? '札' : r.open ? '新' : '金');
  return `${top('Лига', `<b class="cr-s">Побед подряд: ${L.run || 0}</b>`)}<div class="ld"><div class="ld-l" data-r="${letter(L.i)}"><span class="lt" aria-hidden="true">${L.i < TOP ? letter(L.i) : 'S+'}</span><b>${stepName(L.i)}</b>${bar(L.p / 100)}<small>${L.p} из 100 очков</small></div>
  <ol class="road">${road.map(i => { const r = i && rewOf(i), got = L.best >= i; return `<li class="${i === L.i ? 'me' : i < L.i ? 'was' : ''}${i % 3 === 0 && i ? ' dr' : ''}"><b>${stepName(i)}</b>${r ? `<small>${got ? 'Получено' : rewShort(r)}</small>` : '<small>Начало пути</small>'}</li>`; }).join('')}</ol>
  <div class="ofs${O[0].door ? ' one' : ''}">${O.map(offer).join('')}</div></div>`;
};
let up = null; // what the last match has changed
const RAYS = Array.from({ length: 18 }, (_, i) => { const a = i / 9 * Math.PI, b = a + .13, q = t => `${(Math.cos(t) * 100).toFixed(1)} ${(Math.sin(t) * 100).toFixed(1)}`; return `M0 0L${q(a)}L${q(b)}Z`; }).join('');
PAGES.rankup = () => { const i = up.i, big = i % 3 === 0 || i >= TOP; return `<button class="ru${big ? ' big' : ''}" data-r="${letter(i)}" data-do="ruok" aria-label="Дальше"><svg class="ru-b" viewBox="-100 -100 200 200" aria-hidden="true"><path d="${RAYS}"/><circle r="7"/></svg><span class="lt" aria-hidden="true">${i < TOP ? letter(i) : 'S+'}</span><span class="ru-t"><b>${big ? 'Новый ранг' : 'Новая ступень'}</b><strong>${stepName(i)}</strong><small>${up.text ? `Награда: ${up.text}` : ''}</small></span></button>`; };

// ---------- match of the day ----------
PAGES.daily = () => {
  const g = daily.game(), h = byId(g.hero), o = byId(g.opp), k = daily.prize(), run = daily.s.run;
  return `${top('Матч дня')}<div class="dy"><i class="of-s" style="${sky(g.court)}"></i><div class="dy-v"><span style="${col(h)}"><i aria-hidden="true">${h.kanji}</i><b>${h.name}</b><small>Сегодня играешь за ${h.fem ? 'неё' : 'него'}</small></span><strong aria-hidden="true">VS</strong><span style="${col(o)}"><i aria-hidden="true">${o.kanji}</i><b>${o.name}</b><small>Соперник</small></span></div>
  <div class="dy-r">${g.mut.map(m => `<p><b>${RULES[m].name}</b>${RULES[m].text}</p>`).join('')}<p><b>${COURTS[g.court]}</b>${ARENA[g.court].text}</p></div>
  <div class="dy-b"><p>${daily.done ? `Награда за сегодня получена. Дней подряд: ${run}` : `Приз: ${k > 1 ? 'золотой набор' : 'набор'} карт и 150 монет. ${(run + 1) % 3 ? `Золотой набор через ${3 - run % 3} ${3 - run % 3 === 1 ? 'день' : 'дня'} подряд` : 'Сегодня золотой день'}`}</p><button class="go2" data-do="dplay">${daily.done ? 'Сыграть ещё' : 'Играть'}</button></div></div>`;
};

// ---------- cards ----------
let sel = 'ring', pack = null, dsuit = '';
PAGES.deck = () => {
  const C = prog.cards(), D = prog._save.deck, c = cardById(sel), h = C[sel], u = h && prog.cardUp(sel), n = prog.packs.length, L = CARDS.filter(q => !dsuit || q.suit === dsuit).sort((a, b) => !!C[b.id] - !!C[a.id] || a.rar - b.rar), inD = D.includes(sel);
  return `${top('Карты', n ? `<button class="pkb${prog.packs[0] > 1 ? ' gd' : ''}" data-do="pack">Открыть набор${n > 1 ? `, ещё ${n - 1}` : ''}</button>` : '<span class="dk-h">Наборы дают в лиге и за матч дня</span>')}<div class="dk"><div class="dk-d"><h3>В колоде ${D.length} из ${DECK}</h3><div>${Array.from({ length: DECK }, (_, i) => { const q = D[i] && cardById(D[i]); return q ? `<button class="cm${q.id === sel ? ' cur' : ''}" style="${cs(q)}" data-do="csel:${q.id}" aria-label="${q.name}"><b>${q.k}</b>${pips(C[q.id].l)}</button>` : '<i class="cm e"></i>'; }).join('')}</div><p>В матче выпадают 3 карты из колоды, берёшь одну</p></div>
  <div class="dk-g"><div class="tabs su" role="tablist">${[['', 'Все'], ...Object.entries(SUITS).map(([k, q]) => [k, q.name])].map(([k, t]) => `<button role="tab" aria-selected="${dsuit === k}" data-do="csuit:${k}">${t}</button>`).join('')}</div><div class="dk-s scroll">${L.map(q => { const o = C[q.id]; return `<button class="cm${o ? '' : ' no'}${q.id === sel ? ' cur' : ''}${D.includes(q.id) ? ' in' : ''}${o && prog.cardUp(q.id)?.ok ? ' up' : ''}" style="${cs(q)}" data-do="csel:${q.id}" aria-label="${q.name}${o ? '' : ', ещё нет'}"><b>${q.k}</b>${o ? pips(o.l) : ''}</button>`; }).join('')}</div></div>
  <div class="dk-i"><div class="cd r${c.rar}${h ? '' : ' no'}" style="${cs(c)}">${cardIn(c, h?.l || 1)}</div><div class="dk-u"><p><b>${RAR[c.rar]}</b>${!h ? 'Этой карты ещё нет. Ищи в наборах' : h.l > 2 ? 'Прокачана полностью' : `Дальше: ${c.text(c.v[h.l])}`}</p>${u ? `<button class="go2 ${u.ok ? 'y' : 'poor'}" data-do="cup">${u.can ? `Улучшить ${price(u.cost)}` : `Копий ${u.n} из ${u.need}`}</button>` : ''}${h ? `<button class="go2 ${inD ? 'w' : ''}" data-do="cin">${inD ? 'Убрать' : 'В колоду'}</button>` : ''}</div></div></div>`;
};
PAGES.pack = () => { const all = pack.every(q => q.open); return `<div class="pk3"><h2>${pack.gold ? 'Золотой набор' : 'Набор карт'}</h2><div class="pt-c">${pack.map((q, i) => { const c = cardById(q.id); return `<button class="cd r${c.rar}${q.open ? ' op' : ' cbk'}${q.now ? ' now' : ''}" style="${cs(c)};--i:${i}" data-do="flip:${i}" ${q.open ? `aria-label="${c.name}"` : 'aria-label="Открыть карту"'}>${q.open ? cardIn(c, prog.cards()[q.id].l) + `<u>${q.fresh ? 'Новая' : q.coins ? `+${q.coins} монет` : 'Ещё копия'}</u>` : '<span class="cd-bk" aria-hidden="true">札</span>'}</button>`; }).join('')}</div><div class="pk3-b">${all ? `${prog.packs.length ? '<button class="go2 w" data-do="pack">Ещё набор</button>' : ''}<button class="go2" data-do="packok">Готово</button>` : '<p>Нажми на карту</p>'}</div></div>`; };

Object.assign(PARENT, { my: () => 'modes', club: () => 'modes', tower: () => 'modes', career: () => 'modes', pack: () => 'deck' });
Object.assign(ACT, {
  shut(id) { sfx('deny'); ui_toast(`Поднимись в лиге до ${stepName(OPEN[id][1])}`); },
  lplay(i) { const o = ladder.offers()[+i]; if (!o) return; launch('ladder', ladder.cfg(o, team(o.size, o.opp))); }, dplay() { launch('daily', daily.cfg()); },
  csel(id) { sel = id; sfx('click'); draw(); }, csuit(k) { dsuit = k; sfx('click'); draw(); },
  cin() { const r = prog.deckTap(sel); if (r === 'full') { sfx('deny'); return ui_toast(`В колоде уже ${DECK} карт. Сначала убери одну`); } if (r === 'few') { sfx('deny'); return ui_toast('Меньше 5 карт в колоде нельзя'); } sfx(r === 'in' ? 'cardTake' : 'swap'); draw(); },
  cup() { const u = prog.cardUp(sel); if (!u) return; if (!u.ok) { if (u.can) no(); else { sfx('deny'); ui_toast(`Нужно ещё копий: ${u.need - u.n}`); } return; } prog.upCard(sel); sfx('levelup'); draw(); pop($('.dk-i .cd', P)); },
  pack() { const gold = prog.packs[0] > 1; pack = prog.openPack(); if (!pack) return; pack.gold = gold; sfx('cardsIn'); go('pack'); },
  flip(i) { const q = pack?.[+i]; if (!q || q.open) return; pack.forEach(x => { x.now = false; }); q.open = q.now = true; const r = cardById(q.id).rar; sfx(r > 2 ? 'levelup' : r > 1 ? 'cardPay' : 'cardTake'); draw(); }, packok() { sfx('click'); go('deck'); },
  ruok() { sfx('click'); const q = up?.more?.shift(); if (q) { up = { ...q, more: up.more }; sfx('promo'); return draw(true); } if (up?.hero) { const h = up.hero; up = null; return ACT.fighter(h); } up = null; go('ladder'); },
});
export function rose(m) { if (!m?.got?.length) return false; const L = m.got.slice(); up = { ...L.shift() }; up.more = L; setTimeout(() => sfx('promo'), 60); return true; } // a page of its own for a new step
STAGE.home = 'menu';

// ---------- the league part of the result ----------
export function ladResult(m) {
  const up_ = m.now.i > m.was.i || m.now.p === 100 && m.was.p < 100, a = m.now.i !== m.was.i ? (m.d > 0 ? 0 : 1) : m.was.p / 100; return `<div class="lr" data-r="${letter(m.now.i)}"><span class="lt" aria-hidden="true">${m.now.i < TOP ? letter(m.now.i) : 'S+'}</span><div><b>${stepName(m.now.i)}<em class="${m.d < 0 ? 'mn' : ''}">${m.d > 0 ? '+' : ''}${m.d || (m.now.i > m.was.i ? 'Вверх' : '')}</em></b><span class="br"><i style="--a:${a.toFixed(2)};transform:scaleX(${(m.now.p / 100).toFixed(2)})"></i></span><small>${m.d < 0 && m.str?.[1] > m.str?.[0] + 4 ? `Его сила ${m.str[1]}, твоя ${m.str[0]}. Прокачай бойца` : m.door && m.now.p >= 100 ? 'Впереди матч за ранг' : up_ && m.got.length ? 'Дальше награда' : `${m.now.p} из 100 очков`}${m.pack ? '. Третья победа: набор карт' : ''}</small></div></div>`;
}
Object.assign(hooks, { rose, ladResult, pickTable });
