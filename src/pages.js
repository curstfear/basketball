// Menus: home, match picker, career, fighters, shop, tasks, settings, purchase reveal, result
import { SKILLS } from './skilldata.js';
import { ROSTER, byId } from './roster.js';
import { prog, STATS, STEPS, BALLS, TRAILS, CAREER, nodeById, nodeOpp, starGoals } from './prog.js';
import { $, el, I, LS, put, pop, call, colours, accent, onAccent, cl, installHint } from './ui.js';

export const COURTS = { kai: 'Парк', ren: 'Крыши', yuki: 'Север', kage: 'Неон', ryuga: 'Храм' };
const CK = Object.keys(COURTS), DIFF = [['Легко', .28], ['Норма', .6], ['Жёстко', .85], ['Безумие', 1]], TARGETS = [11, 15, 21, 0], SIZES = [1, 2, 3, 5], RANK = { R: 0, S: 1, SS: 2 };
const ids = ROSTER.map(r => r.id), num = n => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
const plural = (n, a, b, c) => { const d = n % 10, h = n % 100; return h > 10 && h < 15 ? c : d === 1 ? a : d > 1 && d < 5 ? b : c; };
const coin = '<svg class="coin" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10.500" fill="#0b0709"/><circle cx="12" cy="12" r="8.200" fill="#ffd400"/><path d="M12 6.500 15.200 12 12 17.500 8.800 12z" fill="#0b0709"/></svg>';
const star = on => `<svg class="star${on ? ' on' : ''}" viewBox="0 0 24 24" aria-hidden="true"><path d="m12 1.800 3.100 6.700 7.300.9-5.400 5 1.400 7.200L12 18l-6.400 3.600L7 14.400l-5.400-5 7.300-.9z"/></svg>`;
const G = { // glyphs of the menu buttons
  crew: '<svg viewBox="0 0 24 24"><circle cx="8" cy="7" r="4"/><path d="M1 21c0-6 2-9 7-9s7 3 7 9zM16 3.500a4 4 0 0 1 0 7.500M17 13c4 0 6 3 6 8h-5"/></svg>', shop: '<svg viewBox="0 0 24 24"><path d="M3 8h18l-1.500 14h-15zM8 10V6a4 4 0 0 1 8 0v4" stroke="currentColor" stroke-width="2.400" fill="none"/><path d="M4 10h16l-1.200 11H5.200z"/></svg>', tasks: '<svg viewBox="0 0 24 24"><path d="M4 2h16v20H4zm3.500 6 2 2 3.500-3.500-1.300-1.300-2.200 2.200-.7-.7zM14 8h4v2h-4zm-6.500 8 2 2 3.500-3.500-1.300-1.300-2.200 2.200-.7-.7zM14 16h4v2h-4z" fill-rule="evenodd"/></svg>', gear: '<svg viewBox="0 0 24 24"><path fill-rule="evenodd" d="M10 1h4l.6 3 2.200 1 2.700-1.600 2.700 2.800-1.600 2.700.9 2.100 3 .7v3.800l-3 .7-.9 2.100 1.600 2.700-2.700 2.800-2.700-1.600-2.200 1-.6 3h-4l-.6-3-2.200-1-2.700 1.600L1.800 21l1.600-2.700-.9-2.100-3-.7v-3.800l3-.7.900-2.100L1.800 6.200l2.700-2.800L7.200 5l2.200-1zM12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z"/></svg>', back: '<svg viewBox="0 0 24 24"><path d="M17 2 5 12l12 10z"/></svg>', dice: '<svg viewBox="0 0 24 24"><path d="M3 7h4c5 0 5 10 10 10h3m0 0-3-3m3 3-3 3M3 17h4c1.500 0 2.500-1 3.300-2.300M13.500 9.500C14.300 8 15.400 7 17 7h3m0 0-3-3m3 3-3 3" fill="none" stroke="currentColor" stroke-width="2.600" stroke-linecap="round" stroke-linejoin="round"/></svg>',
};

let R, P, page = 'home', view = 'ren', slot = null, node = null, dist = 0, shopTab = 'ball', shopSel = 'classic', tracks = [], track = null, wipe = 0, raf = 0, pick, back = 'home', shown = '';
const col = s => `--ac:${accent(s)};--on:${onAccent(accent(s))}`;
const tile = (id, c = '') => { const s = byId(id); return `<i class="kt ${c}" style="${col(s)}">${s.kanji}</i>`; };
const price = (n, c = '') => `<span class="pr ${c}">${coin}${num(n)}</span>`;
const sfx = n => call('sfx', n);

// ---------- teams ----------
const goal = () => (pick.size > 1 && !pick.target ? 11 : pick.target); // timed rounds are for one on one
function savePick() { LS.set('pick', pick); }
function team(n, ban = []) { const t = (pick.me[n] || []).filter((id, i, a) => byId(id) && a.indexOf(id) === i && (!i || !ban.includes(id))); if (!t.length || !prog.owned(t[0])) { const h = prog.hero, i = t.indexOf(h); if (i >= 0) t.splice(i, 1); t.unshift(h); } for (const id of [...ids.filter(x => prog.owned(x)), ...ids]) if (t.length < n && !t.includes(id) && !ban.includes(id)) t.push(id); return t.slice(0, n); }
function rivals(n, me) { let t = (pick.opp[n] || []).filter((id, i, a) => byId(id) && a.indexOf(id) === i && !me.includes(id)); const rest = ids.filter(id => !me.includes(id) && !t.includes(id)).map(id => [Math.random() + (prog.plays < 3 && RANK[byId(id).rank] === 2 ? 1 : 0), id]).sort((a, b) => a[0] - b[0]).map(q => q[1]); while (t.length < n) t.push(rest.shift()); return t.slice(0, n); }
function squad() { if (node) { const o = nodeOpp(node); return { n: node.size, me: team(node.size, o), opp: o }; } const n = pick.size, me = team(n), opp = rivals(n, me); pick.me[n] = me; pick.opp[n] = opp; return { n, me, opp }; }
function cfgOf() { const { n, me, opp } = squad(); return node ? { size: n, me, opp, court: node.district.court, diff: node.diff, target: node.target, career: node.id, kits: null } : { size: n, me, opp, court: pick.court, diff: DIFF[pick.diff][1], target: goal() || 11, mode: goal() ? 'points' : 'time', career: null, kits: null }; }
function leader(id) { prog.hero = id; for (const n of SIZES) { const t = pick.me[n]; if (t) { const i = t.indexOf(id); if (i > 0) t[i] = t[0]; t[0] = id; } } savePick(); } // the same fighter leads every line-up
function play() { const c = cfgOf(); prog.hero = c.me[0]; back = c.career ? 'career' : 'home'; savePick(); if (!c.career && !pick.pin) pick.opp = {}; sfx('go'); call('play', c); }

// ---------- pages ----------
const top = (title, mid = '') => `<header class="tb"><button class="bk" data-do="back" aria-label="Назад">${G.back}<b>${title}</b></button><div class="tb-m">${mid}</div>${purse()}</header>`;
const purse = () => `<button class="purse" data-do="go:shop" aria-label="Монеты: ${prog.coins}. Магазин">${coin}<b>${num(prog.coins)}</b></button>`;
const step = (k, label, v) => `<div class="stp"><span>${label}</span><div><button data-do="${k}:-1" aria-label="${label}: назад">${I.prev}</button><b>${v}</b><button data-do="${k}:1" aria-label="${label}: вперёд">${I.next}</button></div></div>`;
const bar = (k, c = '') => `<span class="br ${c}"><i style="transform:scaleX(${cl(k, 0, 1).toFixed(3)})"></i></span>`;

const PAGES = {
  home() {
    const s = byId(prog.hero), x = prog.xp(s.id), nx = prog.next(), ready = prog.ready(), { n } = { n: pick.size };
    const can = ROSTER.some(r => !prog.owned(r.id) && prog.price(r.id) <= prog.coins) || STATS.some(q => prog.upInfo(s.id, q.id).ok);
    return `<div class="swipe"></div><div class="logo"><span class="lg-t">Данк</span><span class="lg-jp" aria-hidden="true">ダンク</span></div>
    <div class="hm-t">${purse()}<button class="ico" data-do="go:settings" aria-label="Настройки">${G.gear}</button></div>
    <button class="me-p" data-do="fighter:${s.id}" aria-label="${s.name}, уровень ${x.level}">${tile(s.id)}<span><b>${s.name}</b><small>Уровень ${x.level}</small>${bar(x.k)}</span></button>
    <nav class="hm"><button class="slab big" data-do="quick"><span><b>Играть</b><small>${n}х${n}, ${COURTS[pick.court].toLowerCase()}</small></span></button>
    <button class="slab" data-do="career"><span><b>Карьера</b><small>${nx ? `${nx.district.name}, ${nx.boss ? 'босс' : `${nx.size}х${nx.size}`}` : 'Пройдена'}</small></span><em>${star(true)}${prog.allStars()}</em></button>
    <div class="slabs"><button class="slab sm${can ? ' dot' : ''}" data-do="fighter:${s.id}"><span>${G.crew}<b>Бойцы</b></span></button><button class="slab sm" data-do="go:shop"><span>${G.shop}<b>Магазин</b></span></button><button class="slab sm${ready ? ' dot' : ''}" data-do="go:tasks"><span>${G.tasks}<b>Задания</b></span></button></div></nav>`;
  },
  play() {
    const { n, me, opp } = squad(), sl = (id, i, side) => { const s = byId(id), k = side + i, lock = !side && !prog.owned(id), ed = !node || !side; return `<button class="sl${slot === k ? ' sel' : ''}" style="${col(s)}" ${ed ? `data-do="slot:${k}"` : 'disabled'} aria-label="${side ? 'Соперник' : i ? 'Напарник' : 'Ты'}: ${s.name}"><i>${s.kanji}</i><b>${s.name}</b>${!side && !i ? '<u>Ты</u>' : lock ? `<u class="lk">${I.lock}</u>` : ''}</button>`; };
    const tabs = node ? `<b class="nd-t">${node.district.name}, ${n}х${n}</b>` : `<div class="tabs" role="tablist">${SIZES.map(q => `<button role="tab" aria-selected="${q === n}" data-do="size:${q}">${q}х${q}</button>`).join('')}</div>`;
    const mine = slot !== null && slot < 5, used = [...me, ...opp];
    const low = slot !== null ? `<div class="strip" role="group" aria-label="Выбор бойца">${ROSTER.map(s => { const no = slot === 0 && !prog.owned(s.id) || node && opp.includes(s.id); return `<button class="fc${used[slot] === s.id ? ' cur' : ''}${no ? ' no' : ''}" style="${col(s)}" data-do="put:${s.id}" ${no ? 'disabled' : ''} aria-label="${s.name}${no ? ', закрыт' : ''}"><i>${s.kanji}</i><b>${s.name}</b>${no ? I.lock : ''}</button>`; }).join('')}</div>`
      : node ? `<p class="nd-g">${node.goal.text}. Матч до ${node.target}.</p>` : `<div class="opts">${step('court', 'Площадка', COURTS[pick.court])}${step('diff', 'Соперник', DIFF[pick.diff][0])}${step('target', 'Режим', goal() ? `До ${goal()} очков` : '3 раунда по минуте')}</div>`;
    return `${top(node ? 'Состав' : 'Матч', tabs)}<div class="pl" data-n="${n}"><div class="tms"><div class="tmr">${me.map((id, i) => sl(id, i, 0)).join('')}</div><strong class="vs" aria-hidden="true">VS</strong><div class="tmr op">${opp.map((id, i) => sl(id, i, 5)).join('')}</div></div>${low}
    <div class="pl-b"><p>${slot === null ? 'Нажми на бойца, чтобы заменить' : mine && slot ? 'В напарники можно взять и закрытого бойца' : mine ? 'За этого бойца играешь ты' : 'Кого выставить против тебя'}</p>${slot !== null ? '<button class="go2 w" data-do="slot:">Готово</button>' : `${node ? '' : `<button class="ico2" data-do="dice" aria-label="Другие соперники">${G.dice}</button>`}<button class="go2" data-do="start">Играть</button>`}</div></div>`;
  },
  career() {
    const d = CAREER[dist], sel = node && node.district === d ? node : null, XY = [[12, 70], [30, 34], [49, 70], [67, 34], [87, 66]];
    const path = XY.map(p => p.join(' ')).join(' L');
    const nodes = d.nodes.map((n, i) => { const op = prog.open(n.id), st = prog.stars(n.id), s = byId(d.boss); return `<button class="nd${n.boss ? ' bs' : ''}${op ? '' : ' no'}${sel?.id === n.id ? ' sel' : ''}${op && !st ? ' new' : ''}" style="left:${XY[i][0]}%;top:${XY[i][1]}%;${n.boss ? col(s) : ''}" data-do="node:${n.id}" ${op ? '' : 'disabled'} aria-label="${n.boss ? 'Босс ' + s.name : `Матч ${n.size}х${n.size}`}${op ? `, звёзд ${st} из 3` : ', закрыт'}"><b>${op ? n.boss ? s.kanji : `${n.size}х${n.size}` : I.lock}</b><span>${[1, 2, 3].map(k => star(k <= st)).join('')}</span></button>`; }).join('');
    let right = ''; if (sel) { const bits = prog.starBits(sel.id), o = nodeOpp(sel); right = `<h3>${sel.boss ? `Босс: ${byId(d.boss).name}` : `Матч ${sel.size}х${sel.size}`}</h3><p class="cr-o" aria-label="Соперники: ${o.map(x => byId(x).name).join(', ')}"><span>Против</span>${o.map(x => tile(x)).join('')}</p><ul class="gl">${starGoals(sel).map((t, i) => `<li>${star(bits >> i & 1)}${t}</li>`).join('')}</ul><div class="cr-b"><button class="go2" data-do="start">Играть</button><button class="go2 l" data-do="go:play">Состав</button></div>`; }
    else right = `<h3>${d.name} закрыт</h3><p>Сначала победи босса района «${CAREER[dist - 1]?.name}».</p>`;
    return `${top('Карьера', `<b class="cr-s">${star(true)}${prog.allStars()} из 75</b>`)}<div class="cr"><div class="ds" role="tablist">${CAREER.map((q, i) => `<button role="tab" aria-selected="${i === dist}" class="${prog.open(q.nodes[0].id) ? '' : 'no'}" data-do="dist:${i}"><b>${q.name}</b><small>${prog.open(q.nodes[0].id) ? `${prog.districtStars(q)} из 15` : 'закрыт'}</small></button>`).join('')}</div>
    <div class="mp"><div class="sky" style="background-image:url(assets/world/sky-${d.court}.webp)"></div><svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="M${path}" class="a"/><path d="M${path}" class="b"/></svg>${nodes}</div><div class="cr-p">${right}</div></div>`;
  },
  fighters() {
    const s = byId(view), own = prog.owned(view), x = prog.xp(view), v = prog.stats(view), b = prog.base(view), p = prog.price(view), rows = STATS.map(q => { const i = prog.upInfo(view, q.id), k = q.id === 'dash' ? v.dash : v[q.id] / 1.3, b0 = q.id === 'dash' ? 0 : (b[q.id] || 0) / 1.3; return `<div class="st"><span>${q.name}</span><span class="br"><i style="transform:scaleX(${k.toFixed(3)})"></i>${own ? `<u style="transform:scaleX(${b0.toFixed(3)})"></u>` : ''}</span>${own ? i.max ? '<b class="mx">Макс</b>' : !i.lvlOk ? `<b class="mx">с ${i.level} ур.</b>` : `<button data-do="up:${q.id}" ${i.ok ? '' : 'class="poor"'} aria-label="${q.name}: улучшить за ${i.cost}">${price(i.cost)}</button>` : ''}</div>`; }).join('');
    return `${top('Бойцы')}<div class="swipe low"></div><div class="fl" role="radiogroup" aria-label="Боец">${ROSTER.map(r => `<button role="radio" aria-checked="${r.id === view}" class="fc${prog.owned(r.id) ? '' : ' no'}" style="${col(r)}" data-do="fighter:${r.id}" aria-label="${r.name}${prog.owned(r.id) ? '' : ', закрыт'}"><i>${r.kanji}</i>${prog.owned(r.id) ? '' : I.lock}</button>`).join('')}</div>
    <div class="fp"><div class="fp-h"><h2>${s.name}</h2><i class="rk" data-r="${s.rank || 'R'}">${s.rank || 'R'}</i>${own ? `<p>${s.role}</p>` : ''}</div>${own ? `<div class="xp"><span>Уровень ${x.level}</span>${bar(x.k)}<small>${x.left ? `ещё ${x.left}` : 'максимум'}</small></div>` : `<p class="ln">${s.role}. ${s.line}</p>`}<div class="sts">${rows}</div><p class="ul sk1"><span>${SKILLS[view].name}</span><b>${SKILLS[view].text}</b></p><p class="ul${own ? ' own' : ''}"><span>Ульта</span><b>${s.ult}</b></p>
    ${own ? `<button class="go2" data-do="use" ${prog.hero === view ? 'disabled' : ''}>${prog.hero === view ? 'Уже в игре' : 'Играть за него'}</button>`.replace('за него', ['yuki', 'mika', 'amara'].includes(view) ? 'за неё' : 'за него') : `<button class="go2 ${prog.coins >= p ? 'y' : 'poor'}" data-do="buy">${prog.coins >= p ? 'Открыть' : `Не хватает ${num(p - prog.coins)}`}${price(p)}</button>`}</div>`;
  },
  shop() {
    const L = shopTab === 'ball' ? BALLS : TRAILS, it = L.find(q => q.id === shopSel) || L[0], own = prog.cosOwned(it.id), on = prog.cos()[shopTab].id === it.id;
    return `${top('Магазин', `<div class="tabs" role="tablist"><button role="tab" aria-selected="${shopTab === 'ball'}" data-do="tab:ball">Мячи</button><button role="tab" aria-selected="${shopTab === 'trail'}" data-do="tab:trail">Следы</button></div>`)}<div class="sh"><div class="sh-v"><canvas></canvas><h3>${it.name}</h3></div><div class="sh-r"><div class="sw">${L.map(q => `<button class="${q.id === it.id ? 'sel' : ''}" data-do="item:${q.id}" aria-label="${q.name}${prog.cosOwned(q.id) ? '' : `, ${q.price}`}"><canvas data-i="${q.id}"></canvas>${prog.cos()[shopTab].id === q.id ? '<small class="on">Стоит</small>' : prog.cosOwned(q.id) ? '<small>Есть</small>' : `<small>${coin}${num(q.price)}</small>`}</button>`).join('')}</div>
    <button class="go2 ${own ? '' : prog.coins >= it.price ? 'y' : 'poor'}" data-do="take" ${on ? 'disabled' : ''}>${on ? 'Уже стоит' : own ? 'Поставить' : `${prog.coins >= it.price ? 'Купить' : `Не хватает ${num(it.price - prog.coins)}`}${price(it.price)}`}</button></div></div>`;
  },
  tasks() { return `${top('Задания')}<div class="tk">${prog.tasks().map(t => `<div class="tr${t.done ? ' ok' : ''}"><div><h3>${t.text}</h3><div class="tr-b">${bar(t.k / t.n)}<b>${num(t.k)} из ${num(t.n)}</b></div></div>${t.done ? `<button class="go2 y" data-do="claim:${t.i}">Забрать${price(t.coins)}</button>` : price(t.coins, 'lg')}</div>`).join('')}<p>Забери награду, и на её месте появится новое задание. ${prog.streak > 1 ? `Серия побед: ${prog.streak}.` : ''}</p></div>`; },
  settings() {
    const m = LS.get('mute', false);
    return `${top('Настройки')}<div class="se"><div class="se-l"><button class="rw" data-a="mute" aria-pressed="${!m}"><span>Звук</span><b>${m ? 'Выключен' : 'Включён'}</b></button><div class="rw"><span>Без интернета</span><b class="offl">Проверяю</b></div><button class="rw" data-do="go:help"><span>Как играть</span>${I.next}</button><button class="rw" data-do="go:about"><span>Авторы</span>${I.next}</button><button class="rw dng" data-do="wipe"><span>${wipe ? 'Точно стереть всё?' : 'Начать с нуля'}</span></button></div>
    <div class="se-r"><h3>Музыка в матче</h3><div class="scroll" role="radiogroup" aria-label="Музыка в матче"><button role="radio" aria-checked="${!track}" data-do="track:"><b>Подряд, без повторов</b></button>${tracks.filter(t => !t.use || t.use.includes('match') || t.use.includes('boss')).map(t => `<button role="radio" aria-checked="${track === t.id}" data-do="track:${t.id}"><b>${t.name}</b><small>${t.author || ''}</small></button>`).join('')}</div></div></div>`;
  },
  help() { return `${top('Как играть')}<div class="hp scroll"><dl><dt>Бег</dt><dd>Левый палец. Отведи дальше, и боец рванёт спринтом.</dd><dt>Бросок</dt><dd>Зажми и отпусти, когда кольца сойдутся. Под щитом с разбега выйдет данк.</dd><dt>Дрибл</dt><dd>Веди пальцем по кнопке: каждое движение это финт. Поймал соперника на шаге, и он упадёт.</dd><dt>Рывок</dt><dd>Два заряда, потом нужна передышка. Уходи им от защиты или догоняй.</dd></dl><dl><dt>Блок</dt><dd>Прыгни и попади пальцем прямо в точку на мяче, пока кольцо не сжалось. Мимо точки не считается.</dd><dt>Отбор</dt><dd>Жми, когда мяч далеко от тела соперника.</dd><dt>Пас</dt><dd>Летит прямо в руки, если на линии нет соперника. Красный кружок: линия закрыта. Без мяча та же кнопка меняет бойца.</dd><dt>Ульта</dt><dd>Копится от красивой игры. Соперник может её накрыть, но редко. Его ульту отбивай тапом в точку.</dd><dt>Способность</dt><dd>У каждого бойца своя, восстанавливается сама. Описание на странице бойца.</dd></dl></div>`; },
  about() { return `${top('Авторы')}<div class="hp scroll ab"><dl><dt>Музыка</dt>${tracks.length ? tracks.map(t => `<dd><b>${t.name}</b> ${t.author || ''}${t.credit ? `, ${t.credit}` : ''}</dd>`).join('') : '<dd>Список откроется после загрузки.</dd>'}</dl><dl><dt>Модели и движение</dt><dd>MakeHuman, CC0</dd><dd>CMU Graphics Lab Motion Capture Database</dd><dt>Шрифты</dt><dd>Dela Gothic One, Reggae One, M PLUS 1p, OFL</dd><dt>Движок</dt><dd>three.js, MIT</dd></dl></div>`; },
  reveal() { const s = byId(view); return `<button class="rv-t" data-do="revealed" aria-label="Дальше"></button><div class="rv-b" aria-hidden="true"></div><div class="rv-j" aria-hidden="true">${s.jp}</div><div class="rv-n"><i class="rk" data-r="${s.rank || 'R'}">${s.rank || 'R'}</i><h2>${s.name}</h2><p>${s.role}. ${s.line}</p></div>`; },
};
async function offline() { // how much of the game already lives on the phone
  let t = 'Нужен сайт'; try { const ks = await caches.keys(), n = async q => { const k = ks.filter(x => x.startsWith(q)); return k.length ? (await (await caches.open(k[k.length - 1])).keys()).length : 0; }, a = await n('dunk-'), m = await n('dunkm-'), T = tracks.length || 1; t = !a ? 'Ещё не скачано' : m >= T ? 'Всё скачано' : a > 30 ? `Работает, музыка ${m} из ${T}` : 'Качается'; } catch { /* no caches */ } const q = $('.offl', P); if (q) { put(q, t); if (t !== 'Всё скачано') setTimeout(() => page === 'settings' && offline(), 2000); }
}
const PARENT = { play: () => (node ? 'career' : 'home'), help: () => 'settings', about: () => 'settings' };
const STAGE = { home: 'menu', fighters: 'fighter', reveal: 'reveal' };

function draw(anim) {
  const s = byId(page === 'fighters' || page === 'reveal' ? view : prog.hero), top0 = $('.scroll', P)?.scrollTop || 0; colours(P, page === 'career' && node?.boss ? byId(node.district.boss) : s); P.dataset.p = page; P.innerHTML = `<div class="pg pg-${page}${STAGE[page] ? '' : ' full'}">${PAGES[page]()}</div>`; if (anim) pop(P.firstChild, 'in'); else if ($('.scroll', P)) $('.scroll', P).scrollTop = top0;
  cancelAnimationFrame(raf); if (page === 'shop') shopLoop(); if (page === 'settings') offline(); bindSwipe(); installHint(page === 'home');
}
function show(dir = 0, force) { const id = page === 'fighters' || page === 'reveal' ? view : prog.hero, k = id + prog.owned(id); if (!STAGE[page] || (k === shown && !force)) return; shown = k; call('show', id, { locked: !prog.owned(id), dir }); }
export function go(p, dir = 0) { if (p !== 'settings') wipe = 0; if (p !== 'play') slot = null; if (p === 'home') node = null; page = p; draw(true); call('stage', STAGE[p] || 'none'); show(dir); }

const ACT = {
  go(p) { sfx('click'); if (p === 'shop' && page === 'shop') return; go(p); }, back() { sfx('back'); if (slot !== null) { slot = null; return draw(); } go(PARENT[page]?.() || 'home'); },
  quick() { sfx('click'); node = null; go('play'); },
  career() { sfx('click'); const n = prog.next() || nodeById('temple-5'); node = n; dist = CAREER.indexOf(n.district); go('career'); },
  dist(i) { sfx('click'); dist = +i; const d = CAREER[dist]; node = d.nodes.filter(n => prog.open(n.id)).find(n => !prog.stars(n.id)) || (prog.open(d.nodes[0].id) ? d.nodes[4] : null); if (node) node = nodeById(node.id); draw(); }, node(id) { sfx('click'); node = nodeById(id); draw(); },
  size(n) { sfx('click'); pick.size = +n; slot = null; savePick(); draw(); },
  slot(k) { sfx('click'); k = k === '' ? null : +k; slot = k === slot ? null : k; draw(); },
  put(id) { // swaps when the fighter already stands somewhere, so nobody is doubled
    const { n, me, opp } = squad(), arr = slot < 5 ? me : opp, i = slot % 5, old = arr[i], a = me.indexOf(id), b = opp.indexOf(id); if (slot === 0 && !prog.owned(id)) return; if (node && b >= 0) return;
    if (a === 0 && !prog.owned(old)) return ui_toast('За закрытого бойца играть нельзя'); if (a >= 0) me[a] = old; else if (b >= 0) opp[b] = old; arr[i] = id; pick.me[n] = me; if (!node) { pick.opp[n] = opp; if (slot >= 5) pick.pin = true; } leader(me[0]); sfx('swap'); slot = null; draw(); },
  court(d) { pick.court = CK[(CK.indexOf(pick.court) + +d + CK.length) % CK.length]; sfx('click'); savePick(); draw(); }, diff(d) { pick.diff = (pick.diff + +d + DIFF.length) % DIFF.length; sfx('click'); savePick(); draw(); }, target(d) { const L = pick.size === 1 ? TARGETS : TARGETS.slice(0, 3); pick.target = L[(L.indexOf(goal()) + +d + L.length) % L.length]; sfx('click'); savePick(); draw(); },
  dice() { pick.opp[pick.size] = []; pick.pin = false; sfx('swap'); draw(); }, start: play,
  fighter(id) { const d = Math.sign(ids.indexOf(id) - ids.indexOf(view)); view = id; sfx('swap'); if (page === 'fighters') { draw(); show(d); } else go('fighters'); },
  use() { leader(view); sfx('click'); draw(); },
  up(k) { if (prog.up(view, k)) { sfx('levelup'); draw(); pop(P.querySelectorAll('.st')[STATS.findIndex(q => q.id === k)], 'hit'); pop($('.purse', P)); } else { sfx('deny'); pop($('.purse', P), 'no'); } },
  buy() { if (prog.buy(view)) { sfx('buy'); prog.hero = view; ACT.use(); page = 'reveal'; draw(true); call('stage', 'reveal'); show(0, true); setTimeout(() => sfx('reveal'), 120); } else { sfx('deny'); pop($('.purse', P), 'no'); } }, revealed() { go('fighters'); },
  tab(t) { shopTab = t; shopSel = prog.cos()[t].id; sfx('click'); draw(); }, item(id) { shopSel = id; sfx('click'); draw(); }, take() { const had = prog.cosOwned(shopSel); if (prog.cosTake(shopTab, shopSel)) { sfx(had ? 'click' : 'buy'); draw(); if (!had) pop($('.purse', P)); } else { sfx('deny'); pop($('.purse', P), 'no'); } },
  claim(i) { if (prog.claim(+i)) { sfx('coin'); draw(); pop($('.purse', P)); } }, track(id) { track = id || null; LS.set('track', track); sfx('click'); call('track', track); draw(); },
  wipe() { if (!wipe) { wipe = 1; sfx('click'); return draw(); } prog.reset(); LS.set('pick', null); loadPick(); view = prog.hero; shown = ''; go('home'); },
};
const ui_toast = t => call('_toast', t);
function loadPick() { pick = { size: 1, me: {}, opp: {}, court: 'kai', diff: 0, target: 11, pin: false, ...LS.get('pick', {}) }; if (!SIZES.includes(pick.size)) pick.size = 1; if (!COURTS[pick.court]) pick.court = 'kai'; if (!DIFF[pick.diff]) pick.diff = 0; if (!TARGETS.includes(pick.target)) pick.target = 11; }

function bindSwipe() { const z = $('.swipe', P); if (!z) return; let x0 = null; z.addEventListener('pointerdown', e => { x0 = e.clientX; try { z.setPointerCapture(e.pointerId); } catch { /* gone */ } }); z.addEventListener('pointermove', e => { if (x0 === null) return; const d = e.clientX - x0; call('drag', d); if (Math.abs(d) > 56) { x0 = null; call('drag', 0); turn(d < 0 ? 1 : -1); } }); for (const t of ['pointerup', 'pointercancel']) z.addEventListener(t, () => { x0 = null; call('drag', 0); }); }
export function turn(d) { if (page === 'home') { const L = ids.filter(i => prog.owned(i)); view = L[(L.indexOf(prog.hero) + d + L.length) % L.length]; sfx('swap'); ACT.use(); show(d); } else if (page === 'fighters') { view = ids[(ids.indexOf(view) + d + ids.length) % ids.length]; sfx('swap'); draw(); show(d); } }

// ---------- shop preview ----------
function drawBall(g, x, y, r, b, a = 0) {
  g.save(); if (b.glow) { g.shadowColor = b.seam; g.shadowBlur = r * b.glow; } g.beginPath(); g.arc(x, y, r, 0, 7); g.fillStyle = b.col; g.fill(); g.shadowBlur = 0; g.clip(); g.translate(x, y); g.rotate(a);
  if (b.col2) { g.fillStyle = b.col2; g.beginPath(); g.ellipse(-r * 1.05, 0, r * .82, r * 1.3, 0, 0, 7); g.fill(); g.beginPath(); g.ellipse(r * 1.05, 0, r * .82, r * 1.3, 0, 0, 7); g.fill(); }
  g.strokeStyle = b.seam; g.lineWidth = Math.max(1.6, r * .075); g.beginPath(); g.moveTo(-r, 0); g.lineTo(r, 0); g.moveTo(0, -r); g.lineTo(0, r); g.stroke(); for (const k of [-1, 1]) { g.beginPath(); g.ellipse(k * r * 1.05, 0, r * .82, r * 1.3, 0, 0, 7); g.stroke(); } g.rotate(-a);
  g.fillStyle = 'rgba(11,7,9,.3)'; g.beginPath(); g.arc(0, 0, r * 1.6, 0, 7); g.arc(-r * .22, -r * .24, r * 1.02, 0, 7, true); g.fill(); g.fillStyle = 'rgba(255,255,255,.75)'; g.beginPath(); g.ellipse(-r * .42, -r * .5, r * .2, r * .12, -.7, 0, 7); g.fill(); g.restore(); g.strokeStyle = '#0b0709'; g.lineWidth = Math.max(2.5, r * .07); g.beginPath(); g.arc(x, y, r, 0, 7); g.stroke();
}
const trailCol = t => { const s = byId(prog.hero); return [t.a || s.auraB, t.b || s.aura]; };
function drawTrail(g, pts, t, r) { const [a, b] = trailCol(t); for (const [k, c] of [[1.16, '#0b0709'], [1, b], [.5, a]]) { g.fillStyle = c; g.beginPath(); const L = [], Q = []; pts.forEach((p, i) => { const n = pts[Math.min(i + 1, pts.length - 1)], o = pts[Math.max(0, i - 1)], dx = n[0] - o[0], dy = n[1] - o[1], l = Math.hypot(dx, dy) || 1, w = r * k * (i / (pts.length - 1)) ** .8; L.push([p[0] - dy / l * w, p[1] + dx / l * w]); Q.unshift([p[0] + dy / l * w, p[1] - dx / l * w]); }); [...L, ...Q].forEach((p, i) => (i ? g.lineTo(...p) : g.moveTo(...p))); g.fill(); } }
const size = c => { const d = Math.min(2, devicePixelRatio || 1), w = c.clientWidth, h = c.clientHeight; c.width = w * d; c.height = h * d; const g = c.getContext('2d'); g.scale(d, d); return [g, w, h]; };
function shopLoop() {
  const cos = prog.cos(), L = shopTab === 'ball' ? BALLS : TRAILS, it = L.find(q => q.id === shopSel) || L[0], b = shopTab === 'ball' ? it : cos.ball, t = shopTab === 'trail' ? it : cos.trail;
  for (const c of P.querySelectorAll('.sw canvas')) { const [g, w, h] = size(c), q = L.find(x => x.id === c.dataset.i), r = Math.min(w, h) * .4; if (shopTab === 'ball') drawBall(g, w / 2, h / 2, r, q, .4); else drawTrail(g, Array.from({ length: 14 }, (_, i) => [w * (.1 + i / 13 * .74), h * (.74 - Math.sin(i / 13 * 2.4) * .46)]), q, r * .5); }
  const cv = $('.sh-v canvas', P), [g, w, h] = size(cv), r = Math.min(w, h) * .17, t0 = performance.now(), at = q => [w * (.5 + Math.sin(q * 1.7) * .27), h * (.76 - Math.abs(Math.sin(q * 2.6)) * .42)];
  const f = now => { if (page !== 'shop' || !cv.isConnected || !P.classList.contains('show')) return; const q = (now - t0) / 1000 + .5; g.clearRect(0, 0, w, h); g.fillStyle = 'rgba(11,7,9,.9)'; const p = at(q); g.beginPath(); g.ellipse(p[0], h * .76 + r + 5, r * (.5 + .5 * p[1] / h), r * .13, 0, 0, 7); g.fill(); drawTrail(g, Array.from({ length: 22 }, (_, i) => at(q - (21 - i) * .03)), t, r * .9); drawBall(g, p[0], p[1], r, b, q * 3); raf = requestAnimationFrame(f); }; raf = requestAnimationFrame(f);
}

// ---------- result ----------
let ct = 0;
export function result(n, { cfg = {}, win = true, score = [0, 0], stats = [], reward = null, edit = true, hero }) {
  cancelAnimationFrame(ct); const me = cfg.me || [hero || prog.hero], h = byId(hero || me[0]), w = reward || { coins: 0, parts: [], tasks: [] }, nd = cfg.career && nodeById(cfg.career); colours(n, h); n.classList.toggle('lose', !win); let k = 0; const dl = () => `style="--d:${(.25 + k++ * .16).toFixed(2)}s"`;
  const lines = w.parts.slice(0, 8), up = w.after && w.before;
  n.innerHTML = `<div class="rs-k" aria-hidden="true">${win ? '勝' : '敗'}</div><div class="rs"><div class="rs-h"><h2>${win ? 'Победа' : 'Поражение'}</h2><p><b>${score[0]}</b>:<b>${score[1]}</b></p></div>
  <div class="rs-r">${nd ? `<p class="rs-g" aria-label="Звёзды">${starGoals(nd).map((t, i) => `<span ${dl()}>${star(w.stars?.all[i])}<small>${t.replace(' очка и больше', '')}</small></span>`).join('')}</p>` : `<p class="rs-q">${stats.filter(q => q.value && q.value !== '0').slice(0, 6).map(q => `<span>${q.label} <b>${q.value}</b></span>`).join('')}</p>`}<p class="rs-m">${coin}<b>0</b></p></div>
  <dl class="rs-c">${lines.map(q => `<div ${dl()}><dt>${q.label}</dt><dd>${q.value}</dd></div>`).join('')}</dl>
  ${up ? `<div class="xp" ${dl()}><span>${h.name}, уровень ${w.after.level}</span>${bar(w.after.k)}${w.up ? '<strong>Новый уровень</strong>' : `<small>опыт ${w.xp}</small>`}</div>` : ''}
  <p class="rs-x" ${dl()}>${w.unlocked?.length ? `Хватает на бойца: ${w.unlocked.map(i => byId(i).name).join(', ')}` : w.tasks?.some(t => t.done) ? 'Задание выполнено, забери награду в меню' : w.tasks?.length ? `${w.tasks[0].text}: ${num(w.tasks[0].k)} из ${num(w.tasks[0].n)}` : ''}</p>
  <div class="rs-b">${w.unlocked?.length ? `<button class="go2 y" data-do="toFighter:${w.unlocked[0]}">К бойцу</button>` : `<button class="go2" data-do="toMenu">Дальше</button>`}<button class="go2 l" data-a="rematch">${win ? 'Ещё раз' : 'Реванш'}</button>${edit ? '<button class="go2 w" data-a="edit">Эдит</button>' : ''}</div></div>`;
  const m = $('.rs-m b', n), t0 = performance.now(), T = 500 + lines.length * 160; let last = 0; put(m, num(w.coins)); m.parentNode.style.minWidth = m.parentNode.offsetWidth + 'px'; put(m, '0'); const f = now => { if (!n.classList.contains('show')) { put(m, num(w.coins)); return; } const q = cl((now - t0 - 250) / T, 0, 1), v = Math.round(w.coins * q); put(m, num(v)); if (v && now - last > 90 && q < 1) { last = now; sfx('tick2'); } if (q < 1) ct = requestAnimationFrame(f); else { if (w.coins) sfx('coin'); pop(m.parentNode); if (w.up) sfx('levelup'); } }; ct = requestAnimationFrame(f);
  w.stars?.got.forEach((g, i) => g && setTimeout(() => n.classList.contains('show') && sfx('star'), 250 + i * 160));
}
Object.assign(ACT, { toMenu() { sfx('click'); if (back === 'career') { const nx = prog.next(); node = nx || node; if (node) dist = CAREER.indexOf(node.district); page = node ? 'career' : 'home'; } else page = 'home'; call('quit'); }, toFighter(id) { view = id; page = 'fighters'; call('quit'); } });

export const pages = {
  init(root) { R = root; P = $('.menu', R); loadPick(); track = LS.get('track', null); view = prog.hero; R.addEventListener('click', e => { const b = e.target.closest?.('[data-do]'); if (!b || b.disabled) return; const [k, ...a] = b.dataset.do.split(':'); ACT[k]?.(a.join(':')); }); let y = null, sc = null, mv = 0; // own scrolling: page touches are cancelled everywhere and the shell may be rotated
    R.addEventListener('pointerdown', e => { sc = e.target.closest?.('.scroll'); y = e.clientY; mv = 0; }); R.addEventListener('pointermove', e => { if (!sc || y === null) return; sc.scrollTop -= e.clientY - y; mv += Math.abs(e.clientY - y); y = e.clientY; }); for (const t of ['pointerup', 'pointercancel']) R.addEventListener(t, () => { y = null; sc = null; }); R.addEventListener('click', e => { if (mv > 10) { e.stopPropagation(); mv = 0; } }, true); },
  open(p) { if (p) page = p; if (page === 'play' || page === 'reveal') page = page === 'play' && back === 'career' ? 'career' : 'home'; shown = ''; go(page); }, draw: () => draw(), next: () => ACT.toMenu(),
  tracks(l, id) { tracks = l || []; if (id !== undefined) track = id; if (page === 'settings' || page === 'about') draw(); },
  key(e) { if (e.code === 'ArrowLeft' || e.code === 'KeyA') turn(-1); else if (e.code === 'ArrowRight' || e.code === 'KeyD') turn(1); else if (e.code === 'Escape') { if (page !== 'home') ACT.back(); } else if (e.code === 'Enter' && !(e.target instanceof HTMLButtonElement)) (page === 'home' ? ACT.quick : page === 'play' || page === 'career' && node ? ACT.start : () => {})(); },
  get page() { return page; }, get hero() { return page === 'fighters' || page === 'reveal' ? view : prog.hero; },
};
