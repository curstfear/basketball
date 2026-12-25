// DOM shell: menu, HUD, touch + keyboard input, result and edit screens
import { ROSTER, byId } from './roster.js';

const $ = (s, r = document) => r.querySelector(s);
const el = (html) => { const t = document.createElement('template'); t.innerHTML = html.trim(); return t.content.firstChild; };
const cl = (x, a, b) => (x < a ? a : x > b ? b : x);
const HOT = { ren: 'c1' }; // which jersey colour represents the fighter in the UI (default c2)
export const accent = s => s[HOT[s.id] || 'c2'];
const onAccent = c => { const n = parseInt(c.slice(1), 16), l = ((n >> 16) * .299 + ((n >> 8) & 255) * .587 + (n & 255) * .114); return l > 150 ? '#0b0709' : '#ffffff'; };

// ---------- progress ----------
const LS = { get(k, d) { try { const v = JSON.parse(localStorage.getItem('dunk.' + k)); return v ?? d; } catch { return d; } }, set(k, v) { try { localStorage.setItem('dunk.' + k, JSON.stringify(v)); } catch { /* private mode */ } } };
export const store = LS;
const wins = () => LS.get('wins', {});
export function isUnlocked(id) { return id !== 'ryuga' || Object.values(wins()).some(w => w.includes('ryuga')); }
export function ladder(heroId) { // [{id, state:'beaten'|'next'|'locked'}]
  const w = wins()[heroId] || []; let open = true;
  return ROSTER.filter(r => r.id !== heroId).map(r => { const b = w.includes(r.id), state = b ? 'beaten' : open ? 'next' : 'locked'; if (!b) open = false; return { id: r.id, state }; });
}
export function markWin(heroId, rivalId) { const w = wins(), l = w[heroId] || (w[heroId] = []); if (!l.includes(rivalId)) l.push(rivalId); LS.set('wins', w); }
export const nextRival = heroId => ladder(heroId).find(r => r.state === 'next')?.id || null;

// ---------- icons ----------
const I = {
  sound: '<svg viewBox="0 0 24 24"><path d="M3 9v6h4l6 5V4L7 9z"/><path d="M16 8.2a5 5 0 0 1 0 7.6M18.6 5.4a9 9 0 0 1 0 13.2" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>',
  mute: '<svg viewBox="0 0 24 24"><path d="M3 9v6h4l6 5V4L7 9z"/><path d="m16 9 6 6m0-6-6 6" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/></svg>',
  pause: '<svg viewBox="0 0 24 24"><path d="M6 4h4.5v16H6zM13.500 4H18v16h-4.500z"/></svg>',
  lock: '<svg viewBox="0 0 24 24"><path d="M6 10V8a6 6 0 0 1 12 0v2h1.500v11h-15V10zm3 0h6V8a3 3 0 0 0-6 0z"/></svg>',
  share: '<svg viewBox="0 0 24 24"><path d="M12 15V3m0 0L7.500 7.500M12 3l4.500 4.500M8 10.500H5V21h14V10.500h-3" fill="none" stroke="currentColor" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  x: '<svg viewBox="0 0 24 24"><path d="m5 5 14 14M19 5 5 19" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg>',
  prev: '<svg viewBox="0 0 24 24"><path d="M17 2 5 12l12 10z"/></svg>', next: '<svg viewBox="0 0 24 24"><path d="m7 2 12 10L7 22z"/></svg>',
};
const burst = (n, r) => 'polygon(' + Array.from({ length: n * 2 }, (_, i) => { const a = i / (n * 2) * Math.PI * 2, k = i % 2 ? r : (i % 4 ? 50 : 46); return `${(50 + Math.sin(a) * k).toFixed(1)}% ${(50 - Math.cos(a) * k).toFixed(1)}%`; }).join(',') + ')';

const HTML = `
<section class="scr load"><div class="ld-in"><div class="ld-jp" aria-hidden="true">ダンク</div><h1 class="ld-t">Данк</h1><div class="ld-bar" role="progressbar" aria-label="Загрузка" aria-valuemin="0" aria-valuemax="100"><i></i></div><p class="ld-s">Качаем бойцов</p></div></section>

<section class="scr menu">
  <div class="swipe"></div>
  <header class="logo"><span class="lg-t">Данк</span><span class="lg-jp" aria-hidden="true">ダンク</span></header>
  <button class="ico mute" aria-label="Звук"></button>
  <div class="kana" aria-hidden="true"></div>
  <button class="arr prev" aria-label="Предыдущий боец">${I.prev}</button><button class="arr next" aria-label="Следующий боец">${I.next}</button>
  <div class="card">
    <div class="who"><span class="kj" aria-hidden="true"></span><div><h2 class="nm"></h2><p class="role"></p></div></div>
    <div class="sheet">
      <p class="line"></p>
      <dl class="stats"><div><dt>Бросок</dt><dd><i></i></dd></div><div><dt>Данк</dt><dd><i></i></dd></div><div><dt>Скорость</dt><dd><i></i></dd></div></dl>
      <p class="ult"><span>Ульта</span><b></b></p>
      <div class="lad" role="radiogroup" aria-label="Соперник"></div>
      <button class="go"><b>Играть</b><span></span></button>
    </div>
  </div>
  <aside class="a2hs" hidden><p>Поставь «Данк» на экран: нажми ${I.share} в Safari, потом «На экран "Домой"». Откроется на весь экран и без интернета.</p><button aria-label="Закрыть подсказку">${I.x}</button></aside>
</section>

<section class="scr match">
  <div class="z stickz"></div><div class="z btnz"></div>
  <div class="hud">
    <div class="sp me"><span class="kj"></span><span class="nm"></span><b class="sc">0</b><div class="zn"><i></i></div></div>
    <div class="ck"><b>14</b><span></span></div>
    <div class="sp op"><span class="kj"></span><span class="nm"></span><b class="sc">0</b><div class="zn"><i></i></div></div>
  </div>
  <button class="ico pz" aria-label="Пауза">${I.pause}</button>
  <div class="stick"><i></i></div>
  <div class="btn ult" data-b="ult"><em></em><span></span><small>Ульта</small></div>
  <div class="btn alt" data-b="alt"><i></i><i></i><i></i><i></i><span>Дрибл</span></div>
  <div class="btn main" data-b="main"><span>Бросок</span></div>
</section>

<section class="scr cine"><p class="sk">Тап, чтобы пропустить</p></section>

<div class="over">
  <svg class="ring" width="200" height="200" viewBox="-100 -100 200 200"><circle class="r0" r="36"/><circle class="r1" r="36"/><circle class="r2" r="90"/><circle class="r3" r="90"/></svg>
  <div class="warn"><b>!</b></div><p class="hint" role="status"></p><div class="toasts" aria-live="polite"></div>
</div>

<section class="scr pause"><div class="pp"><h2>Пауза</h2><button class="bt a" data-a="resume">Продолжить</button><button class="bt" data-a="rematch">Начать заново</button><button class="bt snd" data-a="mute"></button><button class="bt" data-a="quit">В меню</button></div></section>

<section class="scr result"><div class="rs-k" aria-hidden="true"></div>
  <div class="rs"><h2 class="rs-t"></h2><p class="rs-s"><b></b><i>:</i><b></b></p><p class="rs-n"></p>
  <div class="rs-p"><h3></h3><table><tbody></tbody></table>
  <div class="rs-b"><button class="bt w" data-a="edit">Смотреть эдит</button><button class="bt a" data-a="next">Дальше</button><button class="bt" data-a="quit">Меню</button></div></div></div></section>

<section class="scr edit"><p class="rec"><i></i><span></span></p><div class="ed"><button class="bt a" data-a="save">Сохранить видео</button><button class="bt" data-a="edit">Ещё раз</button><button class="bt" data-a="next">Дальше</button></div></section>`;

// ---------- state ----------
let cb = {}, R, cur = 'load', hero = 'ren', rival = null, muted = false, mode = 'off', isDunk = false, ultReady = false, ringOn = false, editSt = 'play', hintT = 0;
const call = (n, ...a) => cb[n] && cb[n](...a);
const input = { x: 0, y: 0, run: false };
const D = {}; // cached nodes
const put = (n, s) => { if (n && n.textContent !== s) n.textContent = s; };
const colours = (n, s) => { const a = accent(s); n.style.setProperty('--ac', a); n.style.setProperty('--on', onAccent(a)); };
const pop = (n, c = 'pop') => { n.classList.remove(c); void n.offsetWidth; n.classList.add(c); };

// ---------- menu ----------
function drawMenu(dir = 0) {
  const s = byId(hero), open = isUnlocked(hero), m = D.menu, L = ladder(hero); colours(m, s); m.classList.toggle('shut', !open);
  put($('.kana', m), s.jp); $('.kana', m).dataset.n = s.jp.length; put($('.who .kj', m), s.kanji); put($('.who .nm', m), s.name); put($('.role', m), s.role); put($('.line', m), open ? s.line : 'Победи Рюгу, и он будет играть за тебя.');
  $('.ult b', m).textContent = s.ult; [...m.querySelectorAll('.stats i')].forEach((i, k) => { i.style.transform = `scaleX(${[s.st.shot, s.st.dunk, s.st.spd][k]})`; });
  if (!rival || !L.some(r => r.id === rival && r.state !== 'locked')) rival = (L.find(r => r.state === 'next') || L[L.length - 1]).id;
  $('.lad', m).replaceChildren(...L.map(r => { const q = byId(r.id), b = el(`<button role="radio" class="rv ${r.state}" aria-checked="${r.id === rival}" ${r.state === 'locked' || !open ? 'disabled' : ''} aria-label="${q.name}, ${r.state === 'beaten' ? 'побеждён' : r.state === 'next' ? 'следующий' : 'закрыт'}"><span class="k">${r.state === 'locked' ? I.lock : q.kanji}</span><span class="n">${q.name}</span></button>`); colours(b, q); b.onclick = () => { rival = r.id; call('sfx', 'click'); drawMenu(); }; return b; }));
  const go = $('.go', m); go.disabled = !open; put($('b', go), open ? 'Играть' : 'Закрыт'); put($('span', go), open ? 'против ' + ({ ren: 'Рена', yuki: 'Юки', kai: 'Кая', kage: 'Кагэ', ryuga: 'Рюги' })[rival] : '');
  if (dir) { m.style.setProperty('--dir', dir); pop($('.who', m), 'swap'); pop($('.kana', m), 'swap'); }
}
function setHero(d) { const i = ROSTER.findIndex(r => r.id === hero); hero = ROSTER[(i + d + ROSTER.length) % ROSTER.length].id; rival = null; if (isUnlocked(hero)) LS.set('hero', hero); drawMenu(d); call('hero', hero, { locked: !isUnlocked(hero), dir: d }); }
function setMute(m, tell = true) { muted = m; LS.set('mute', m); const b = $('.mute', R); b.innerHTML = m ? I.mute : I.sound; b.setAttribute('aria-pressed', !m); put($('.snd', R), m ? 'Включить звук' : 'Выключить звук'); if (tell) call('mute', m); }
function installHint() {
  const ua = navigator.userAgent, ios = /iPhone|iPad|iPod/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1), saf = /Safari/.test(ua) && !/CriOS|FxiOS|EdgiOS|OPiOS|YaBrowser|GSA/.test(ua);
  const alone = navigator.standalone || (() => { try { return parent.navigator.standalone; } catch { return false; } })() || matchMedia('(display-mode: standalone),(display-mode: fullscreen)').matches;
  $('.a2hs', R).hidden = !(ios && saf && !alone && !LS.get('a2hs', false));
}

// ---------- input ----------
const held = new Map(); // pointerId / key -> button name
const down = (src, n) => { if (held.has(src)) return; if (n === 'ult' && !ultReady) return; const dup = [...held.values()].includes(n); held.set(src, n); if (!dup) { D.b[n].classList.add('on'); call('press', n); } };
const up = src => { const n = held.get(src); if (!n) return; held.delete(src); if (![...held.values()].includes(n)) { D.b[n].classList.remove('on'); call('release', n); } };
let sid = null, sx = 0, sy = 0, pad = null; const keys = new Set();
const STICK = 54;
function stick(e) { let x = e.clientX - sx, y = e.clientY - sy; const d = Math.hypot(x, y); input.run = d > STICK * 1.3; D.stick.classList.toggle('run', input.run); if (d > STICK * 1.75) { const k = 1 - STICK * 1.75 / d; sx += x * k; sy += y * k; x = e.clientX - sx; y = e.clientY - sy; place(); } // base trails the thumb
  const l = Math.hypot(x, y) || 1, m = cl(l / STICK, 0, 1.3), v = m < .14 ? 0 : Math.min(1, (m - .14) / .7); input.x = x / l * v; input.y = -y / l * v; D.knob.style.transform = `translate(${x / l * m * STICK}px,${y / l * m * STICK}px)`; }
const place = () => { D.stick.style.transform = `translate(${sx}px,${sy}px)`; };
function endStick() { sid = null; input.x = input.y = 0; input.run = false; D.stick.classList.remove('run'); D.stick.classList.remove('live'); D.stick.style.transform = ''; D.knob.style.transform = ''; }
export function releaseAll() { endStick(); keys.clear(); for (const k of [...held.keys()]) up(k); }
function bindInput() {
  const z = $('.stickz', R), bz = $('.btnz', R);
  z.addEventListener('pointerdown', e => { e.preventDefault(); if (sid !== null) return; sid = e.pointerId; cap(z, e); sx = e.clientX; sy = e.clientY; D.stick.classList.add('live'); place(); stick(e); });
  z.addEventListener('pointermove', e => { if (e.pointerId === sid) stick(e); });
  for (const t of ['pointerup', 'pointercancel', 'lostpointercapture']) z.addEventListener(t, e => { if (e.pointerId === sid) endStick(); });
  bz.addEventListener('pointerdown', e => { // nearest button wins, so a sloppy thumb still hits
    e.preventDefault(); cap(bz, e); let best = null, bd = 1e9; for (const n of ['main', 'alt', 'ult']) { if (n === 'ult' && !ultReady) continue; const r = D.b[n].getBoundingClientRect(), d = Math.hypot(e.clientX - r.x - r.width / 2, e.clientY - r.y - r.height / 2) - r.width / 2; if (d < bd) { bd = d; best = n; } } if (bd < 70) { if (best === 'alt' && mode === 'off') { pad = { id: e.pointerId, x: e.clientX, y: e.clientY, n: 0 }; D.b.alt.classList.add('on'); } else down(e.pointerId, best); } });
  // dribble pad: every 24 px of travel in one direction is a move, so one finger can chain them without lifting
  bz.addEventListener('pointermove', e => { if (!pad || e.pointerId !== pad.id) return; const x = e.clientX - pad.x, y = e.clientY - pad.y; if (Math.hypot(x, y) < 24) return; pad.n++; pad.x = e.clientX; pad.y = e.clientY; const now = performance.now(); if (now - pad.t < 170) return; pad.t = now; call('flick', x, -y); const a = Math.round(Math.atan2(y, x) / (Math.PI / 2)); D.b.alt.dataset.d = (a + 4) % 4; });
  const padUp = e => { if (!pad || e.pointerId !== pad.id) return; if (!pad.n && e.type === 'pointerup') call('flick', 0, 0); pad = null; D.b.alt.classList.remove('on'); delete D.b.alt.dataset.d; };
  for (const t of ['pointerup', 'pointercancel', 'lostpointercapture']) bz.addEventListener(t, padUp);
  for (const t of ['pointerup', 'pointercancel', 'lostpointercapture']) bz.addEventListener(t, e => up(e.pointerId));
  const K = { KeyJ: 'main', Space: 'main', KeyK: 'alt', KeyL: 'ult' }, A = { KeyW: [0, 1], ArrowUp: [0, 1], KeyS: [0, -1], ArrowDown: [0, -1], KeyA: [-1, 0], ArrowLeft: [-1, 0], KeyD: [1, 0], ArrowRight: [1, 0] };
  const axis = () => { let x = 0, y = 0; for (const k of keys) { x += A[k][0]; y += A[k][1]; } const l = Math.hypot(x, y) || 1; input.x = cl(x, -1, 1) / Math.max(1, l); input.y = cl(y, -1, 1) / Math.max(1, l); };
  const shift = e => { if (e.key === 'Shift') input.run = e.type === 'keydown'; }; addEventListener('keydown', shift); addEventListener('keyup', shift);
  addEventListener('keydown', e => {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    if (e.code === 'Escape' || e.code === 'KeyP') { if (cur === 'match') { releaseAll(); call('pause'); } else if (cur === 'pause') call('resume'); return; }
    if (cur === 'cine') { if (!e.repeat && (e.code === 'Space' || e.code === 'KeyJ' || e.code === 'Enter')) { e.preventDefault(); tapCine(); } return; }
    if (cur === 'menu') { if (e.code === 'ArrowLeft' || e.code === 'KeyA') setHero(-1); else if (e.code === 'ArrowRight' || e.code === 'KeyD') setHero(1); else if (e.code === 'Enter' && !(e.target instanceof HTMLButtonElement)) $('.go', R).click(); return; }
    if (cur !== 'match') return; if (A[e.code]) { e.preventDefault(); keys.add(e.code); axis(); } else if (K[e.code]) { e.preventDefault(); if (!e.repeat) down(e.code, K[e.code]); } });
  addEventListener('keyup', e => { if (keys.delete(e.code)) axis(); up(e.code); });
  addEventListener('blur', releaseAll);
}
const cap = (n, e) => { try { n.setPointerCapture(e.pointerId); } catch { /* pointer already gone */ } };
const tapCine = () => { if (ringOn) { call('press', 'main'); call('release', 'main'); } else call('skip'); };

// ---------- service worker ----------
function sw() {
  if (!('serviceWorker' in navigator) || !/^https:|^http:\/\/(localhost|127\.)/.test(location.href)) return;
  const had = !!navigator.serviceWorker.controller; let done = false;
  navigator.serviceWorker.addEventListener('controllerchange', () => { if (!had || done) return; const go = () => { if (cur === 'menu' || cur === 'load') { done = true; location.reload(); } else setTimeout(go, 1500); }; go(); });
  addEventListener('load', () => navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' }).then(r => document.addEventListener('visibilitychange', () => { if (!document.hidden) r.update().catch(() => {}); })).catch(() => {}));
}

// ---------- hud ----------
const label = () => { put($('span', D.b.main), mode === 'def' ? 'Блок' : isDunk ? 'Данк' : 'Бросок'); put($('span', D.b.alt), mode === 'def' ? 'Отбор' : 'Дрибл'); D.b.main.classList.toggle('dk', isDunk && mode !== 'def'); D.match.classList.toggle('def', mode === 'def'); };
const hud = {
  fighters(h, r, target = 11) { [[D.me, h], [D.op, r]].forEach(([n, s]) => { colours(n, s); put($('.kj', n), s.kanji); put($('.nm', n), s.name); }); colours(D.match, h); put(D.goal, 'до ' + target); put($('span', D.b.ult), h.kanji); hud.score(0, 0); hud.zone(0, 0); hud.mode('off'); hud.dunk(false); },
  score(a, b, who) { put(D.sa, '' + a); put(D.sb, '' + b); const w = who === 'hero' || who === 0 || who === 'a' ? D.me : who === 'rival' || who === 1 || who === 'b' ? D.op : null; if (w) pop(w); },
  clock(s) { const n = Math.max(0, Math.ceil(s)); if (n === D.ckn) return; D.ckn = n; put(D.ckb, '' + n); D.ck.classList.toggle('low', n <= 5); },
  zone(a, b) { D.za.style.transform = `scaleX(${cl(a, 0, 1)})`; D.zb.style.transform = `scaleX(${cl(b, 0, 1)})`; D.me.classList.toggle('full', a >= 1); D.op.classList.toggle('full', b >= 1); const r = a >= 1; if (r !== ultReady) { ultReady = r; D.b.ult.classList.toggle('rdy', r); } },
  mode(m) { if (m !== mode) { mode = m; label(); } }, dunk(d) { if (!!d !== isDunk) { isDunk = !!d; label(); } },
  ring(o) { if (!o) { if (ringOn) { ringOn = false; D.ring.classList.remove('on', 'ok'); } return; } if (!ringOn) { ringOn = true; D.ring.classList.add('on'); }
    D.ring.style.transform = `translate(${o.x - 100}px,${o.y - 100}px)`; const tg = o.target || .8, r = cl(o.t < tg ? 36 + (1 - o.t / tg) * 56 : 36 - (o.t - tg) / Math.max(.05, 1 - tg) * 26, 4, 96); D.r2.setAttribute('r', r); D.r3.setAttribute('r', r); D.ring.classList.toggle('ok', !!o.ok); },
  energy(k, tired) { const q = Math.round(k * 50) / 50; if (q !== D.en) { D.en = q; D.stick.style.setProperty('--en', q); } D.stick.classList.toggle('tired', !!tired); },
  hint(t) { D.hint.classList.toggle('on', !!t); if (t) put(D.hint, t); },
  toast(t, o = {}) { while (D.toasts.children.length > 1) D.toasts.firstChild.remove(); const n = el('<p><span></span></p>'); n.firstChild.textContent = t; const c = o.col || '#ffffff'; n.style.setProperty('--tc', c); n.style.setProperty('--ti', onAccent(c.length === 7 ? c : '#ffffff')); D.toasts.append(n); setTimeout(() => n.remove(), o.dur || 1300); },
  warn(x, y) { const on = x !== null && x !== undefined; if (on) D.warn.style.transform = `translate(${x}px,${y}px)`; if (on !== D.wOn) { D.wOn = on; D.warn.classList.toggle('on', on); } },
};

export const ui = {
  input, hud,
  get hero() { return hero; }, get rival() { return rival; }, get muted() { return muted; }, get screenName() { return cur; },
  init(callbacks = {}) {
    cb = callbacks; R = $('#ui') || document.body.appendChild(el('<div id="ui"></div>')); R.innerHTML = HTML;
    Object.assign(D, { menu: $('.menu', R), match: $('.match', R), me: $('.me', R), op: $('.op', R), sa: $('.me .sc', R), sb: $('.op .sc', R), za: $('.me .zn i', R), zb: $('.op .zn i', R), ck: $('.ck', R), ckb: $('.ck b', R), goal: $('.ck span', R), stick: $('.stick', R), knob: $('.stick i', R), ring: $('.ring', R), r2: $('.r2', R), r3: $('.r3', R), hint: $('.hint', R), toasts: $('.toasts', R), warn: $('.warn', R), b: { main: $('.btn.main', R), alt: $('.btn.alt', R), ult: $('.btn.ult', R) } });
    $('.btn.ult em', R).style.clipPath = burst(14, 37); $('.warn', R).style.setProperty('--bs', burst(9, 30));
    hero = LS.get('hero', 'ren'); if (!byId(hero) || !isUnlocked(hero)) hero = 'ren';
    $('.menu .prev', R).onclick = () => setHero(-1); $('.menu .next', R).onclick = () => setHero(1); $('.mute', R).onclick = () => setMute(!muted);
    $('.go', R).onclick = () => { if (isUnlocked(hero)) call('play', hero, rival); };
    $('.a2hs button', R).onclick = () => { LS.set('a2hs', true); $('.a2hs', R).hidden = true; };
    const sz = $('.swipe', R); let p0 = null; sz.addEventListener('pointerdown', e => { p0 = [e.clientX, e.clientY]; cap(sz, e); }); sz.addEventListener('pointermove', e => { if (!p0) return; const d = e.clientX - p0[0]; call('drag', d); if (Math.abs(d) > 56 && Math.abs(d) > Math.abs(e.clientY - p0[1])) { p0 = null; call('drag', 0); setHero(d < 0 ? 1 : -1); } }); for (const t of ['pointerup', 'pointercancel']) sz.addEventListener(t, () => { p0 = null; call('drag', 0); });
    $('.pz', R).addEventListener('click', () => { releaseAll(); call('pause'); });
    R.addEventListener('click', e => { const a = e.target.closest?.('[data-a]')?.dataset.a; if (!a) return; if (a === 'mute') setMute(!muted); else call(a); });
    $('.cine', R).addEventListener('pointerdown', e => { e.preventDefault(); tapCine(); });
    $('.edit', R).addEventListener('pointerdown', e => { if (e.target === e.currentTarget && editSt === 'play') D.edit?.classList.toggle('peek'); }); D.edit = $('.edit', R);
    for (const t of ['gesturestart', 'contextmenu', 'dblclick', 'selectstart']) document.addEventListener(t, e => e.preventDefault());
    document.addEventListener('touchmove', e => { if (e.cancelable) e.preventDefault(); }, { passive: false });
    document.addEventListener('visibilitychange', () => { if (document.hidden && cur === 'match') { releaseAll(); call('pause'); } });
    bindInput(); setMute(LS.get('mute', false)); label(); installHint(); drawMenu(); sw(); ui.screen('load');
  },
  progress(k) { const v = cl(k, 0, 1); $('.ld-bar i', R).style.transform = `scaleX(${v})`; $('.ld-bar', R).setAttribute('aria-valuenow', Math.round(v * 100)); },
  loadText(t) { put($('.ld-s', R), t); },
  screen(name, data = {}) {
    if (cur === 'match' && name !== 'match') releaseAll(); cur = name; document.body.dataset.screen = name; R.dataset.screen = name;
    for (const s of R.querySelectorAll('.scr')) { const on = s.classList.contains(name) || (name === 'pause' && s === D.match); s.classList.toggle('show', on); s.inert = !s.classList.contains(name); }
    if (name === 'menu') { if (data.hero) hero = data.hero; rival = data.rival || null; drawMenu(); installHint(); hud.hint(null); }
    if (name !== 'match' && name !== 'cine' && name !== 'pause') { hud.ring(null); hud.warn(null); hud.hint(null); }
    if (name === 'result') drawResult(data); if (name === 'edit') ui.editState('play', data);
  },
  // 'play' running, controls hidden | 'done' finished | 'rec' recording, {k:0..1} | 'ready' file ready to share
  editState(s, o = {}) { editSt = s; const n = D.edit; n.dataset.s = s; n.classList.remove('peek'); const b = $('[data-a=save]', n); if (o.canSave !== undefined) b.hidden = !o.canSave; put(b, s === 'ready' ? 'Поделиться видео' : 'Сохранить видео'); if (s === 'rec') put($('.rec span', n), `Пишу видео ${Math.round((o.k || 0) * 100)}%`); },
};
function drawResult({ win = true, score = [0, 0], hero: h = hero, rival: r = rival, best, stats = [], next, edit = true, title, unlocked }) {
  const n = $('.result', R), s = byId(win ? h : r), H = byId(h), O = byId(r); colours(n, s); n.classList.toggle('lose', !win); put($('.rs-k', n), win ? '勝' : '敗'); put($('.rs-t', n), title || (win ? 'Победа' : 'Поражение'));
  const b = n.querySelectorAll('.rs-s b'); put(b[0], '' + score[0]); put(b[1], '' + score[1]); put($('.rs-n', n), `${H.name} против ${({ ren: 'Рена', yuki: 'Юки', kai: 'Кая', kage: 'Кагэ', ryuga: 'Рюги' })[r]}`);
  put($('h3', n), unlocked ? 'Рюга теперь играет за тебя' : 'Матч в цифрах'); const rows = best !== undefined ? [...stats, { label: 'Рекорд', value: best }] : stats;
  $('tbody', n).replaceChildren(...rows.slice(0, 6).map(q => { const t = el('<table><tr><th scope="row"></th><td></td></tr></table>').querySelector('tr'); t.firstChild.textContent = q.label; t.lastChild.textContent = q.value; return t; }));
  $('[data-a=edit]', n).hidden = !edit; const go = n.querySelector('.rs-b .a'); go.dataset.a = win && next !== null ? 'next' : 'rematch'; put(go, win && next !== null ? 'Дальше' : 'Реванш');
}
