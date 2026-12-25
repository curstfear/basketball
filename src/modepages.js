// Pages of the long modes: my career, my club, the tower
import { PAGES, ACT, PARENT, STAGE, G, top, tile, price, bar, step, num, sfx, col, coin, draw, go, show, ui_toast, setBack, P, mineFirst, COURTS } from './pages.js';
import { my, club, tower, sync, NAMES, LEAGUES, ATTR, AMAX, FANS, SPONSOR, WEEK, CLUBS, CCOL, BASE, BCOST, BUFFS, contract } from './modes.js';
import { ROSTER, byId } from './roster.js';
import { ROLES, UP } from './roles.js';
import { SKILLS } from './skilldata.js';
import { KITS, HAIR } from './looks.js';
import { prog } from './prog.js';
import { story, CHAPTERS } from './story.js';
import { $, I, call, pop, onAccent, cl } from './ui.js';

const ids = ROSTER.map(r => r.id), tabs = (k, on, L) => `<div class="tabs" role="tablist">${L.map(([id, t]) => `<button role="tab" aria-selected="${id === on}" data-do="${k}:${id}">${t}</button>`).join('')}</div>`;
const team = (n, c) => `<i class="tmb" style="background:${c};color:${onAccent(c)}">${n[0]}</i>`, tiles = L => L.map(x => tile(x)).join('');
const no = () => { sfx('deny'); pop($('.purse', P), 'no'); }, launch = (mode, cfg) => { setBack(mode); sfx('go'); call('play', cfg); };

// ---------- my career ----------
let myTab = 'season', draft = null;
const kits = () => KITS.filter(k => k.price && k.price <= 400 || k.price && prog.cosOwned(k.id)), hairs = () => HAIR.filter(h => h.price <= 300 || prog.cosOwned(h.id));
const cyc = (L, v, d) => L[(Math.max(0, L.indexOf(v)) + d + L.length) % L.length];
const look = m => `<div class="mk2">${step('mk:name', 'Имя', m.name)}${step('mk:body', 'Внешность', `${ids.indexOf(m.body) + 1} из ${ids.length}`)}${step('mk:role', 'Стиль игры', { mika: 'Дирижёр' }[m.role] || ROLES[m.role].name)}${step('mk:hair', 'Волосы', HAIR.find(h => h.id === m.hair)?.name || 'Свои')}${step('mk:kit', 'Форма', KITS.find(k => k.id === m.kit)?.name || 'Своя')}${step('mk:num', 'Номер', m.num)}</div><p class="ro"><b>${ROLES[m.role].name}</b> ${ROLES[m.role].plus}. <i>Способность: ${SKILLS[m.role].name}.</i></p>`;
PAGES.my = () => {
  const m = my.on; if (!m) { if (!draft) { draft = my.draft(); } sync(draft); return `${top('Моя карьера')}<div class="fp myp"><div class="fp-h"><h2>Новичок</h2></div>${look(draft)}<button class="go2" data-do="mynew">Начать карьеру</button></div>`; }
  const L = LEAGUES[m.lg], r = my.round(); let body = '';
  if (myTab === 'season') {
    const g = my.game(), D = my.deal(), pip = Array.from({ length: 8 }, (_, i) => `<i class="${i < m.wl.length ? (m.wl[i] ? 'w' : 'l') : i === m.wl.length ? 'now' : ''}${i > 5 ? ' po' : ''}"></i>`).join('');
    body = `<div class="sea"><p><b>Лига «${L.name}»</b><span>${r.po ? 'Плей-офф, проигрывать нельзя' : `Побед ${r.wins}, нужно ${r.need}`}</span></p><div class="pips" aria-hidden="true">${pip}</div></div>
    <div class="nx">${team(...g.team)}<p><b>${r.name}</b><span>Против «${g.team[0]}», ${g.size}х${g.size}</span></p><span class="tl">${tiles(g.opp)}</span></div>
    <div class="wk" role="group" aria-label="Дело перед матчем">${D.map(k => `<button data-do="week:${k}" class="${m.week === k ? 'on' : ''}" aria-pressed="${m.week === k}"><b>${WEEK[k].name}</b><span>${WEEK[k].text}</span></button>`).join('')}</div>
    <button class="go2" data-do="myplay" ${m.week ? '' : 'disabled'}>${m.week ? 'Играть' : 'Сначала выбери дело'}</button>`;
  } else if (myTab === 'grow') body = `<p class="dp">Очков развития <b>${m.dp}</b><span>Дают за оценку в матче</span></p><div class="sts">${ATTR.map(([k, t]) => { const a = my.attr(k), u = a.n >> 1; return `<div class="st o"><span>${t}</span><span class="br"><i style="transform:scaleX(${a.n / AMAX})"></i></span><small>${a.max ? UP[k].max : u ? UP[k].text(u) : 'Даст: ' + UP[k].text(1).toLowerCase()}</small>${a.max ? '<b class="mx">Макс</b>' : `<button data-do="myup:${k}" class="${a.ok ? '' : 'poor'}" aria-label="${t}: улучшить за ${a.cost}">+1 <em>за ${a.cost}</em></button>`}</div>`; }).join('')}</div>`;
  else { const i = m.sp, a = i ? FANS[i - 1] : 0; body = `${look(m)}<div class="fan"><p><b>${num(m.fans)}</b> фанатов, кубков: ${m.cups}</p>${i < FANS.length ? `${bar((m.fans - a) / (FANS[i] - a))}<small>На ${num(FANS[i])} спонсор заплатит ${SPONSOR[i]}</small>` : '<small>Все спонсоры уже твои</small>'}</div>`; }
  return `${top('Моя карьера')}<div class="fp myp"><div class="fp-h"><i class="ovr" aria-label="Рейтинг">${my.ovr()}</i><h2>${m.name}</h2></div>${tabs('mytab', myTab, [['season', 'Сезон'], ['grow', 'Развитие'], ['me', 'Игрок']])}${body}</div>`;
};
const redo = () => { call('remake'); draw(); };
Object.assign(ACT, {
  mytab(t) { myTab = t; sfx('click'); draw(); },
  mk(a) { const [k, d] = a.split(':'), m = my.on || draft, D = +d, v = { name: () => cyc(NAMES, m.name, D), body: () => cyc(ids, m.body, D), role: () => cyc(ids, m.role, D), hair: () => cyc(hairs().map(h => h.id), m.hair, D), kit: () => cyc(kits().map(h => h.id), m.kit, D), num: () => (m.num + D + 100) % 100 }[k](); if (my.on) my.look({ [k]: v }); else { draft[k] = v; sync(draft); } sfx('click'); redo(); },
  mynew() { my.create(draft); draft = null; myTab = 'season'; sfx('levelup'); redo(); }, week(k) { if (my.pickWeek(k)) { sfx('click'); draw(); pop($('.wk .on', P), 'hit'); } },
  myplay() { if (my.on?.week) launch('my', my.cfg()); }, myup(k) { if (my.up(k)) { sfx('levelup'); draw(); pop(P.querySelectorAll('.st')[ATTR.findIndex(q => q[0] === k)], 'hit'); } else { sfx('deny'); ui_toast('Не хватает очков развития'); } },
});

// ---------- my club ----------
let clTab = 'league', clNew = null, clSlot = null;
PAGES.club = () => {
  const c = club.on; if (!c) { clNew ||= { n: Math.random() * CLUBS.length | 0, c: 0 }; const cc = CCOL[clNew.c]; return `${top('Мой клуб')}<div class="cln"><div class="em" style="background:${cc};color:${onAccent(cc)}">${CLUBS[clNew.n][0]}</div><div><h2>«${CLUBS[clNew.n]}»</h2><p>Собери состав, выйди из пятого дивизиона в первый и построй базу, которая помогает в матчах.</p><div class="mk2">${step('cln:n', 'Название', CLUBS[clNew.n])}${step('cln:c', 'Цвет', `${clNew.c + 1} из ${CCOL.length}`)}</div><button class="go2" data-do="clnew">Основать клуб</button></div></div>`; }
  const t = tabs('cltab', clTab, [['league', 'Лига'], ['squad', 'Состав'], ['base', 'База']]); let body = '';
  if (clTab === 'league') { const g = club.game(), n = g.me.length; body = `<div class="lg"><table><tbody>${club.rows().map((r, i) => `<tr class="${r.me ? 'me' : ''}${i < 2 && c.div > 1 ? ' up' : i > 5 && c.div < 5 ? ' dn2' : ''}"><td>${i + 1}</td><td>${team(r.name, r.col)}${r.name}</td><td>${r.p}</td></tr>`).join('')}</tbody></table>
    <div class="lgr"><h3>Дивизион ${c.div}, сезон ${c.year}</h3><p>${c.div > 1 ? 'Первые два места поднимаются выше' : 'Займи первое место и возьми кубок'}. Кубков:\u00a0${c.cups}.</p><div class="nx">${team(...g.team)}<p><b>Матч ${c.md + 1} из 7</b><span>Против «${g.team[0]}»</span></p><span class="tl">${tiles(g.opp.slice(0, 5))}</span></div>${step('clsize', 'Формат', `${n}х${n}`)}<button class="go2" data-do="clplay">Играть</button></div></div>`; }
  else if (clTab === 'squad') { const L = club.squad(); body = `<div class="sqd"><div class="sqs">${Array.from({ length: 5 }, (_, i) => { const id = L[i], s = id && byId(id); return `<button class="sl${clSlot === i ? ' sel' : ''}" ${s ? `style="${col(s)}"` : ''} data-do="clslot:${i}" aria-label="${s ? s.name : 'Пусто'}"><i>${s ? s.kanji : '+'}</i><b>${s ? s.name : 'Пусто'}</b>${i ? '' : '<u>Ты</u>'}</button>`; }).join('')}</div><p>${clSlot === null ? 'Первые в ряду выходят на площадку. Нажми на место, чтобы сменить игрока. Чужих можно взять по контракту.' : clSlot ? 'Выбери, кто займёт это место' : 'За него играешь ты, поэтому нужен свой боец'}</p>
    <div class="strip scroll">${mineFirst(club.pool()).map(id => { const s = byId(id), h = club.has(id), at = L.indexOf(id); return `<button class="fc${at >= 0 ? ' cur' : ''}${h ? '' : ' no'}" style="${col(s)}" data-do="clput:${id}" aria-label="${s.name}${h ? '' : ', контракт ' + contract(id)}"><i>${s.kanji}</i><b>${h ? s.name : `${coin}${contract(id)}`}</b></button>`; }).join('')}</div></div>`; }
  else body = `<div class="pkp bs2"><div class="pks">${BASE.map(b => { const n = c.b[b.id], mx = n >= 5; return `<button class="pk${mx ? '' : prog.coins >= BCOST[n] ? ' y' : ' poor'}" data-do="clbuild:${b.id}" ${mx ? 'disabled' : ''}><b>${b.name}</b>${`<span class="lv" aria-label="Уровень ${n}">${[0, 1, 2, 3, 4].map(i => `<i class="${i < n ? 'on' : ''}"></i>`).join('')}</span>`}<span>${n ? b.text(n) : 'Пока не построено'}</span>${mx ? '' : `<small>Дальше: ${b.text(n + 1).toLowerCase()}</small><u aria-hidden="true">${{ gym: '鍛', coach: '師', arena: '場', shop: '店' }[b.id]}</u><em>${price(BCOST[n])}</em>`}</button>`; }).join('')}</div></div>`;
  return `${top(c.name, t)}${body}`;
};
Object.assign(ACT, {
  cln(a) { const [k, d] = a.split(':'), n = k === 'n' ? CLUBS.length : CCOL.length; clNew[k] = (clNew[k] + +d + n) % n; sfx('click'); draw(); }, clnew() { club.create(CLUBS[clNew.n], CCOL[clNew.c]); clTab = 'league'; sfx('levelup'); draw(true); },
  cltab(t) { clTab = t; clSlot = null; sfx('click'); draw(); }, clsize(d) { club.size(+d); sfx('click'); draw(); }, clplay() { launch('club', club.cfg()); }, clslot(i) { clSlot = clSlot === +i ? null : +i; sfx('click'); draw(); },
  clput(id) { if (!club.has(id)) { if (club.signUp(id)) { sfx('buy'); ui_toast(`${byId(id).name} подписывает контракт`); draw(); pop($('.purse', P)); } else no(); return; } if (clSlot === null) { ui_toast('Сначала нажми на место в составе'); return; } if (club.put(clSlot, id)) { clSlot = null; sfx('swap'); draw(); } else { sfx('deny'); ui_toast('Первым может быть только твой боец'); } },
  clbuild(k) { if (club.build(k)) { sfx('levelup'); draw(); pop($('.purse', P)); } else no(); },
});

// ---------- tower ----------
let twHero = null;
PAGES.tower = () => {
  const r = tower.run, best = tower.best; if (!r) { const L = ids.filter(i => prog.owned(i)); if (!L.includes(twHero)) twHero = prog.hero; const s = byId(twHero); return `${top('Башня')}<div class="tw"><div class="flr"><small>Рекорд</small><b>${best}</b><small>${best ? 'этаж' : 'ещё нет'}</small></div><div class="twr"><h3>Бесконечная башня</h3><p>Бои один на один до 9 очков, каждый этаж сложнее, а соперники хитрее. После победы выбираешь одно усиление из трёх, они складываются. Каждый пятый этаж держит босс. Проиграл два раза, и забег окончен.</p>${step('twhero', 'Твой боец', s.name)}<p class="ro"><b>${ROLES[twHero].name}</b> ${ROLES[twHero].plus}.</p><button class="go2" data-do="twstart">Начать забег</button></div></div>`; }
  const g = tower.game(), o = byId(g.opp), got = [...new Set(r.buff)];
  const mid = r.deal?.length ? `<h3>Выбери усиление</h3><div class="wk big">${r.deal.map(k => `<button data-do="twtake:${k}"><b>${BUFFS[k].name}</b><span>${BUFFS[k].text}</span></button>`).join('')}</div>` : `<h3>${g.bs ? 'Босс этажа' : 'Соперник'}: ${o.name}</h3><p class="ro" style="${col(o)}"><b>${ROLES[g.opp].name}</b> ${ROLES[g.opp].plus}. <i>Минус: ${ROLES[g.opp].minus}.</i></p><p>${COURTS[g.court]}, бой до ${g.target} очков. За победу ${g.pay} монет.</p>${g.rules.length ? `<p class="si-r hot">${g.bs ? 'Босс' : 'Соперник'}: ${g.rules.map(q => q[2]).join(', ')}</p>` : ''}<div class="twb"><button class="go2" data-do="twplay">В бой</button><button class="go2 w" data-do="twend">Закончить</button></div>`;
  return `${top('Башня')}<div class="tw"><div class="flr${g.bs ? ' bs' : ''}"><small>Этаж</small><b>${r.fl}</b><small>Рекорд ${best}</small></div><div class="twr">${mid}<div class="gt"><span>${byId(r.hero).name}, жизней: ${r.life + 1}</span>${got.map(k => `<i>${BUFFS[k].name}${tower.count(k) > 1 ? ' х2' : ''}</i>`).join('')}</div></div></div>`;
};
let sure = 0;
Object.assign(ACT, {
  twhero(d) { twHero = cyc(ids.filter(i => prog.owned(i)), twHero, +d); sfx('click'); draw(); }, twstart() { tower.start(twHero); sure = 0; sfx('levelup'); draw(true); }, twtake(k) { if (tower.take(k)) { sfx('levelup'); draw(); } },
  twplay() { launch('tower', tower.cfg()); }, twend() { if (!sure) { sure = 1; sfx('click'); ui_toast('Нажми ещё раз, чтобы закончить забег'); setTimeout(() => { sure = 0; }, 2500); return; } sure = 0; prog._save.tw = null; prog.commit(); sfx('back'); draw(true); },
});
STAGE.my = 'fighter';

// ---------- home ----------
PAGES.home = () => {
  const s = byId(prog.hero), x = prog.xp(s.id), nx = prog.next(), m = my.on, c = club.on, t = tower.run, can = ROSTER.some(r => !prog.owned(r.id) && prog.price(r.id) <= prog.coins);
  const card = (k, kan, t1, t2, cls = '') => `<button class="mc ${cls}" data-do="${k}"><u aria-hidden="true">${kan}</u><b>${t1}</b><small>${t2}</small></button>`;
  return `<div class="swipe"></div><div class="logo"><span class="lg-t">Данк</span><span class="lg-jp" aria-hidden="true">ダンク</span></div>
  <div class="hm-t">${purse()}<button class="ico" data-do="go:shop" aria-label="Магазин">${G.shop}</button><button class="ico${prog.ready() ? ' dot' : ''}" data-do="go:tasks" aria-label="Задания">${G.tasks}</button><button class="ico" data-do="go:settings" aria-label="Настройки">${G.gear}</button></div>
  <button class="me-p${can ? ' dot2' : ''}" data-do="fighter:${s.id}" aria-label="Бойцы. Сейчас ${s.name}, уровень ${x.level}">${tile(s.id)}<span><b>${s.name}</b><small>Уровень ${x.level}. Все бойцы</small>${bar(x.k)}</span></button>
  <nav class="hg">${storyCard()}${card('go:my', '我', 'Моя карьера', m ? `${m.name} ${my.ovr()}, лига «${LEAGUES[m.lg].name}»` : 'Создай своего игрока', 'sm')}${card('go:club', '団', 'Мой клуб', c ? `Дивизион ${c.div}, место ${club.place()} из 8` : 'Состав, лига и база', 'sm')}
  ${card('go:tower', '塔', 'Башня', t ? `Ты на ${t.fl} этаже` : tower.best ? `Рекорд: ${tower.best} этаж` : 'Один на один без конца')}${card('career', '街', 'Улицы', nx ? `${nx.district.name}, звёзд ${prog.allStars()} из 75` : 'Все районы пройдены')}
  <div class="qk"><button class="mc ac" data-do="points"><b>Быстрый матч</b><small>До 11, 15 или 21 очка</small></button><button class="mc" data-do="rounds"><b>Раунды</b><small>3 по минуте</small></button></div></nav>`;
};
const storyCard = () => { const n = story.next(), c = CHAPTERS[n ? n.ch : 4]; return `<button class="mc camp" data-do="story"><i style="background-image:url(assets/world/sky-${c.court}.webp)"></i><u aria-hidden="true">${byId(c.boss).kanji}</u><b>Кампания</b><small>${n ? n.id === '1-1' ? 'Верни городу его площадки' : `Глава ${n.ch + 1}, «${n.name}»` : `Пройдена. Звёзд ${story.stars()} из ${story.total}`}</small></button>`; };
const purse = () => `<button class="purse" data-do="go:shop" aria-label="Монеты: ${prog.coins}. Магазин">${coin}<b>${num(prog.coins)}</b></button>`;
