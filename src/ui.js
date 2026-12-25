// DOM shell: menu, HUD, touch + keyboard input, result and edit screens
import { ROSTER, byId } from './roster.js';
import { prog } from './prog.js';
import { pages, result, turn } from './pages.js';
import { watchFit } from './fit.js';

export const $ = (s, r = document) => r.querySelector(s);
export const el = (html) => { const t = document.createElement('template'); t.innerHTML = html.trim(); return t.content.firstChild; };
export const cl = (x, a, b) => (x < a ? a : x > b ? b : x);
const HOT = { ren: 'c1', mika: 'c1', goro: 'c1', jin: 'voidB', taro: 'c1', zero: 'c2', vlad: 'aura' }; // which jersey colour represents the fighter in the UI (default c2)
const vivid = c => { const n = parseInt(c.slice(1), 16), a = [n >> 16, n >> 8 & 255, n & 255], m = Math.max(...a); return (m - Math.min(...a)) * (m > 90 ? 1 : .3); };
export const accent = s => (s.id === 'my' ? [s.c1, s.c2, s.aura].find(c => vivid(c) > 90) || s.aura : s[HOT[s.id] || 'c2']);
export const onAccent = c => { const n = parseInt(c.slice(1), 16), l = ((n >> 16) * .299 + ((n >> 8) & 255) * .587 + (n & 255) * .114); return l > 150 ? '#0b0709' : '#ffffff'; };

// ---------- progress ----------
const LS = { get(k, d) { try { const v = JSON.parse(localStorage.getItem('dunk.' + k)); return v ?? d; } catch { return d; } }, set(k, v) { try { localStorage.setItem('dunk.' + k, JSON.stringify(v)); } catch { /* private mode */ } } };
export const store = LS;
export { LS };
export const isUnlocked = id => prog.owned(id);
// the first version's single ladder; kept until main.js stops importing them
export const ladder = id => ROSTER.filter(r => r.id !== id).map(r => ({ id: r.id, state: 'next' })), markWin = () => {}, nextRival = () => null;

// ---------- icons ----------
export const I = {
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

<section class="scr menu"></section>
<aside class="a2hs" hidden><p>Поставь «Данк» на экран: нажми ${I.share} в Safari, потом «На экран "Домой"». Откроется на весь экран и без интернета.</p><button aria-label="Закрыть подсказку">${I.x}</button></aside>

<section class="scr match">
  <div class="z stickz"></div><div class="z btnz"></div>
  <div class="marks" aria-hidden="true"></div>
  <div class="hud">
    <div class="sp me"><span class="tm"></span><b class="sc">0</b><div class="zn"><i></i></div></div>
    <div class="ck"><b>14</b><span></span></div>
    <div class="sp op"><span class="tm"></span><b class="sc">0</b><div class="zn"><i></i></div></div>
  </div>
  <div class="sty" aria-hidden="true"><b></b><span></span><i></i></div>
  <button class="ico pz" aria-label="Пауза">${I.pause}</button>
  <div class="stick"><i></i></div>
  <div class="btn ult" data-b="ult"><em></em><span></span><small>Ульта</small></div>
  <div class="btn alt" data-b="alt"><i></i><i></i><i></i><i></i><span>Дрибл</span></div>
  <div class="btn pass" data-b="pass"><span>Пас</span></div>
  <div class="btn dash" data-b="dash"><svg viewBox="0 0 100 100"><path/><path/><path/><path/></svg><span>Рывок</span></div>
  <div class="btn skill" data-b="skill"><svg viewBox="0 0 100 100"><path/></svg><span></span></div>
  <div class="btn main" data-b="main"><span>Бросок</span></div>
</section>

<section class="scr cine"><p class="sk">Тап, чтобы пропустить</p></section>

<div class="over">
  <svg class="ring" width="200" height="200" viewBox="-100 -100 200 200"><circle class="r0" r="36"/><circle class="r1" r="36"/><circle class="r2" r="90"/><circle class="r3" r="90"/></svg>
  <div class="warn"><b>!</b></div><div class="tgt"><em></em><i></i><u></u></div><div class="duel"><p class="dp a"><b></b><i></i><i></i><i></i></p><p class="dp b"><i></i><i></i><i></i><b></b></p>${[180, 270, 0].map((r, i) => `<div class="da d${i}"><s></s><svg viewBox="-50 -50 100 100"><path transform="rotate(${r})" d="M46 0L2-42V-19H-40V19H2V42Z"/></svg></div>`).join('')}</div><p class="hint" role="status"></p><div class="toasts" aria-live="polite"></div>
</div>

<section class="scr pause"><div class="pp"><h2>Пауза</h2><button class="bt a" data-a="resume">Продолжить</button><button class="bt" data-a="rematch">Начать заново</button><button class="bt snd" data-a="mute"></button><button class="bt" data-a="quit">В меню</button></div></section>

<section class="scr result"></section>

<section class="scr edit"><p class="rec"><i></i><span></span></p><div class="ed"><button class="bt a" data-a="save">Сохранить видео</button><button class="bt" data-a="edit">Ещё раз</button><button class="bt" data-a="next">Дальше</button></div></section>`;

// ---------- state ----------
let cb = {}, R, cur = 'load', muted = false, mode = 'off', isDunk = false, ultReady = false, ringOn = false, editSt = 'play', hintT = 0;
export const call = (n, ...a) => cb[n] && cb[n](...a);
const input = { x: 0, y: 0, run: false };
const D = {}; // cached nodes
export const put = (n, s) => { if (n && n.textContent !== s) n.textContent = s; };
export const colours = (n, s) => { const a = accent(s); n.style.setProperty('--ac', a); n.style.setProperty('--on', onAccent(a)); };
export const pop = (n, c = 'pop') => { n.classList.remove(c); void n.offsetWidth; n.classList.add(c); };

// ---------- menu ----------
function setMute(m, tell = true) { muted = m; LS.set('mute', m); put($('.snd', R), m ? 'Включить звук' : 'Выключить звук'); if (cur === 'menu') pages.draw(); if (tell) call('mute', m); }
export function installHint(home) {
  const ua = navigator.userAgent, ios = /iPhone|iPad|iPod/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1), saf = /Safari/.test(ua) && !/CriOS|FxiOS|EdgiOS|OPiOS|YaBrowser|GSA/.test(ua);
  const alone = navigator.standalone || (() => { try { return parent.navigator.standalone; } catch { return false; } })() || matchMedia('(display-mode: standalone),(display-mode: fullscreen)').matches;
  $('.a2hs', R).hidden = !(home && cur === 'menu' && prog.plays > 0 && ios && saf && !alone && !LS.get('a2hs', false));
}

// ---------- input ----------
const held = new Map(); // pointerId / key -> button name
const down = (src, n) => { if (held.has(src)) return; if (n === 'ult' && !ultReady) return; const dup = [...held.values()].includes(n); held.set(src, n); if (!dup) { D.b[n].classList.add('on'); call('press', n); } };
const up = src => { const n = held.get(src); if (!n) return; held.delete(src); if (![...held.values()].includes(n)) { D.b[n].classList.remove('on'); call('release', n); } };
const BTN = ['main', 'alt', 'pass', 'dash', 'skill', 'ult'];
let sid = null, sx = 0, sy = 0, pad = null; const keys = new Set();
const STICK = 46;
function stick(e) { let x = e.clientX - sx, y = e.clientY - sy; const d = Math.hypot(x, y); input.run = d > STICK * 1.3; D.stick.classList.toggle('run', input.run); if (d > STICK * 1.75) { const k = 1 - STICK * 1.75 / d; sx += x * k; sy += y * k; x = e.clientX - sx; y = e.clientY - sy; place(); } // base trails the thumb
  const l = Math.hypot(x, y) || 1, m = cl(l / STICK, 0, 1.3), v = m < .14 ? 0 : Math.min(1, (m - .14) / .7); input.x = x / l * v; input.y = -y / l * v; D.knob.style.transform = `translate(${x / l * m * STICK}px,${y / l * m * STICK}px)`; }
const place = () => { D.stick.style.transform = `translate(${sx}px,${sy}px)`; };
function endStick() { sid = null; input.x = input.y = 0; input.run = false; D.stick.classList.remove('run'); D.stick.classList.remove('live'); D.stick.style.transform = ''; D.knob.style.transform = ''; }
export function releaseAll() { endStick(); keys.clear(); for (const k of [...held.keys()]) up(k); }
function bindInput() {
  const z = $('.stickz', R), bz = $('.btnz', R);
  // the target wins over the stick and the buttons: capture phase, any finger. A near miss is reported as a miss, anything farther is an ordinary press
  R.addEventListener('pointerdown', e => { if (!tg || (cur !== 'match' && cur !== 'cine')) return; const d = Math.hypot(e.clientX - tg.x, e.clientY - tg.y) / tg.r; if (d > 1.75) return; e.preventDefault(); e.stopPropagation(); const hit = d <= 1.12, o = { hit, d, t: tg.t, kind: tg.kind }; tgFx(hit, tg); setTarget(null); call('tap', o); }, true);
  R.addEventListener('pointerdown', () => { if (cur === 'match') call('touch'); });
  R.addEventListener('pointerdown', e => { if (!dOn) return; e.preventDefault(); e.stopPropagation(); dq = { id: e.pointerId, x: e.clientX, y: e.clientY }; }, true);
  R.addEventListener('pointermove', e => { if (!dOn || dq?.id !== e.pointerId) return; const x = e.clientX - dq.x, y = e.clientY - dq.y; if (Math.hypot(x, y) < 22) return; const d = duelDir(x, y); dq = null; if (d >= 0) call('duel', d); }, true);
  R.addEventListener('pointerup', e => { if (!dOn || dq?.id !== e.pointerId) return; const x = dq.x / innerWidth; dq = null; call('duel', x < .36 ? 0 : x > .64 ? 2 : 1); }, true);
  z.addEventListener('pointerdown', e => { e.preventDefault(); if (sid !== null) return; sid = e.pointerId; cap(z, e); sx = e.clientX; sy = e.clientY; D.stick.classList.add('live'); place(); stick(e); });
  z.addEventListener('pointermove', e => { if (e.pointerId === sid) stick(e); });
  for (const t of ['pointerup', 'pointercancel', 'lostpointercapture']) z.addEventListener(t, e => { if (e.pointerId === sid) endStick(); });
  bz.addEventListener('pointerdown', e => { // nearest button wins, so a sloppy thumb still hits
    e.preventDefault(); cap(bz, e); let best = null, bd = 1e9; for (const n of BTN) { if (n === 'ult' && !ultReady || n === 'pass' && size === 1) continue; const r = D.b[n].getBoundingClientRect(), d = Math.hypot(e.clientX - r.x - r.width / 2, e.clientY - r.y - r.height / 2) - r.width / 2; if (d < bd) { bd = d; best = n; } } if (bd < 70) { if (best === 'alt' && mode === 'off') { const r = D.b.alt.getBoundingClientRect(); pad = { id: e.pointerId, x: e.clientX, y: e.clientY, n: 0, t: -1e9, cx: r.x + r.width / 2, cy: r.y + r.height / 2, r: r.width / 2 }; D.b.alt.classList.add('on'); knob(e); } else down(e.pointerId, best); } });
  // dribble pad: every 24 px of travel in one direction is a move, so one finger can chain them without lifting
  bz.addEventListener('pointermove', e => { if (!pad || e.pointerId !== pad.id) return; knob(e); const x = e.clientX - pad.x, y = e.clientY - pad.y; if (Math.hypot(x, y) < 20) return; pad.n++; pad.x = e.clientX; pad.y = e.clientY; const now = performance.now(); if (now - pad.t < 170) return; pad.t = now; move(x, y); });
  const move = (x, y) => { call('flick', x, -y); const a = Math.round(Math.atan2(y, x) / (Math.PI / 2)); D.b.alt.dataset.d = (a + 4) % 4; };
  const knob = e => { const s = $('span', D.b.alt); if (!e) { s.style.transform = ''; return; } const x = e.clientX - pad.cx, y = e.clientY - pad.cy, k = Math.min(1, pad.r * .55 / (Math.hypot(x, y) || 1)); s.style.transform = `translate(${x * k}px,${y * k}px)`; };
  const padUp = e => { if (!pad || e.pointerId !== pad.id) return; if (!pad.n && e.type === 'pointerup') { const x = pad.x - pad.cx, y = pad.y - pad.cy; if (Math.hypot(x, y) > pad.r * .48) move(x, y); else call('flick', 0, 0); } pad = null; knob(null); D.b.alt.classList.remove('on'); delete D.b.alt.dataset.d; };
  for (const t of ['pointerup', 'pointercancel', 'lostpointercapture']) bz.addEventListener(t, padUp);
  for (const t of ['pointerup', 'pointercancel', 'lostpointercapture']) bz.addEventListener(t, e => up(e.pointerId));
  const K = { KeyJ: 'main', Space: 'main', KeyK: 'alt', KeyL: 'ult', KeyI: 'pass', KeyU: 'dash', KeyO: 'skill' }, A = { KeyW: [0, 1], ArrowUp: [0, 1], KeyS: [0, -1], ArrowDown: [0, -1], KeyA: [-1, 0], ArrowLeft: [-1, 0], KeyD: [1, 0], ArrowRight: [1, 0] };
  const axis = () => { let x = 0, y = 0; for (const k of keys) { x += A[k][0]; y += A[k][1]; } const l = Math.hypot(x, y) || 1; input.x = cl(x, -1, 1) / Math.max(1, l); input.y = cl(y, -1, 1) / Math.max(1, l); };
  const shift = e => { if (e.key === 'Shift') input.run = e.type === 'keydown'; }; addEventListener('keydown', shift); addEventListener('keyup', shift);
  addEventListener('keydown', e => {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    if (e.code === 'Escape' || e.code === 'KeyP') { if (cur === 'match') { releaseAll(); call('pause'); } else if (cur === 'pause') call('resume'); return; }
    if (dOn) { const d = { ArrowLeft: 0, KeyA: 0, ArrowUp: 1, KeyW: 1, ArrowRight: 2, KeyD: 2 }[e.code]; if (d !== undefined && !e.repeat) { e.preventDefault(); call('duel', d); } return; }
    if (cur === 'cine') { if (!e.repeat && (e.code === 'Space' || e.code === 'KeyJ' || e.code === 'Enter')) { e.preventDefault(); tapCine(); } return; }
    if (cur === 'menu') { pages.key(e); return; }
    if (cur !== 'match') return; if (A[e.code]) { e.preventDefault(); keys.add(e.code); axis(); } else if (K[e.code]) { e.preventDefault(); if (!e.repeat) down(e.code, K[e.code]); } });
  addEventListener('keyup', e => { if (keys.delete(e.code)) axis(); up(e.code); });
  addEventListener('blur', releaseAll);
}
const cap = (n, e) => { try { n.setPointerCapture(e.pointerId); } catch { /* pointer already gone */ } };
const tapCine = () => { if (ringOn) { call('press', 'main'); call('release', 'main'); } else call('skip'); };

// ---------- taps ----------
// iOS drops the click when the finger slides even a little, because page scrolling is cancelled. So a tap is recognised here: finger down and up on the same button, some slip allowed
let lastTap = -1e9;
function bindTaps() {
  const SLIP = 34, key = b => b.dataset.do || b.dataset.a || b.className, act = new Map(); let mine = false;
  addEventListener('pointerdown', e => { if (e.button) return; const b = e.target.closest?.('button'); if (b) { act.set(e.pointerId, { b, k: key(b), x: e.clientX, y: e.clientY }); b.classList.add('dn'); } }, true);
  const end = e => { const o = act.get(e.pointerId); if (!o) return; act.delete(e.pointerId); o.b.classList.remove('dn'); if (e.type === 'pointercancel' && e.clientX === 0 && e.clientY === 0) { e = { clientX: o.x, clientY: o.y }; }
    if (Math.hypot(e.clientX - o.x, e.clientY - o.y) > SLIP) return; let b = o.b; if (!b.isConnected) b = [...R.querySelectorAll('button')].find(q => key(q) === o.k && q.getClientRects().length); // the page was redrawn under the finger
    if (!b || b.disabled) return; lastTap = performance.now(); mine = true; b.click(); mine = false; };
  addEventListener('pointerup', end, true); addEventListener('pointercancel', end, true);
  addEventListener('click', e => { if (!mine && e.isTrusted && e.detail && performance.now() - lastTap < 700) { e.stopPropagation(); e.preventDefault(); } }, true); // the browser's own late click for the same tap
}

// ---------- service worker ----------
function sw() {
  if (!('serviceWorker' in navigator) || !/^https:|^http:\/\/(localhost|127\.)/.test(location.href)) return;
  const had = !!navigator.serviceWorker.controller; let done = false;
  navigator.serviceWorker.addEventListener('controllerchange', () => { if (!had || done) return; const go = () => { if (cur === 'load' || cur === 'menu' && performance.now() - lastTap > 2500) { done = true; location.reload(); } else setTimeout(go, 700); }; go(); });
  const reg = () => navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' }).then(r => { navigator.serviceWorker.ready.then(q => q.active?.postMessage('music')); return r; }).then(r => { const note = () => { const w = r.installing; if (had && w) { document.body.dataset.upd = 1; w.addEventListener('statechange', () => { if (w.state === 'activated' || w.state === 'redundant') delete document.body.dataset.upd; }); } }; note(); r.addEventListener('updatefound', note); if (had) r.update().catch(() => {}); /* registering the same file again does not look for a new one */ setInterval(() => { if (cur === 'menu') r.update().catch(() => {}); }, 120000); return r; }).then(r => document.addEventListener('visibilitychange', () => { if (!document.hidden) r.update().catch(() => {}); })).catch(() => {});
  if (document.readyState === 'complete') reg(); else addEventListener('load', reg); // from the cache the page can be complete before we get here
}

// ---------- hud ----------
let tg = null, size = 1; const TK = { block: '#e3261b', rebound: '#ffd400', alley: '#c05cff', steal: '#1b8dff' };
function setTarget(o) { // x, y: point to land on, r: its radius, t 0..1: the ring closes on the point
  if (!o) { if (tg) { tg = null; D.tgt.classList.remove('on'); } return; }
  const was = tg; tg = { x: o.x, y: o.y, r: Math.max(24, o.r || 34), t: cl(o.t || 0, 0, 1), kind: o.kind || 'block' };
  if (!was || was.kind !== tg.kind || Math.abs(was.r - tg.r) > .5) { D.tgt.style.setProperty('--r', tg.r + 'px'); D.tgt.style.setProperty('--tk', TK[tg.kind] || TK.block); } if (!was) { D.tgt.classList.remove('on'); void D.tgt.offsetWidth; D.tgt.classList.add('on'); }
  D.tgt.style.transform = `translate(${tg.x}px,${tg.y}px)`; D.tgR.style.transform = `scale(${(1 + (1 - tg.t) * 2.1).toFixed(3)})`; D.tgt.classList.toggle('hot', tg.t > .74);
}
// the duel in the air: three arrows and the count. Swipe anywhere, or tap the side
let dOn = false, dq = null;
function setDuel(o) {
  if (!o || o.gone) { dOn = false; dq = null; D.duel.className = 'duel'; return; } if (!dOn) { dOn = true; for (const [c, q] of [['.a', o.me], ['.b', o.foe]]) { const n = $('.dp' + c, D.duel); put($('b', n), q.name); colours(n, q); } colours(D.duel, o.me); }
  D.duel.className = 'duel on' + (o.res ? ' ' + o.res : ''); for (const [c, v] of [['.a', o.a], ['.b', o.b]]) [...D.duel.querySelectorAll('.dp' + c + ' i')].forEach((n, i) => n.classList.toggle('on', c === '.a' ? i < v : i >= 3 - v)); D.da.forEach((n, i) => { n.className = `da d${i}` + (i === o.lit ? (o.fake ? ' fake' : o.res ? ' hit' : ' lit') : ''); if (i === o.lit && o.T) { void n.offsetWidth; n.style.setProperty('--T', o.T + 's'); } });
}
const duelDir = (x, y) => Math.abs(x) > Math.abs(y) * .85 ? (x < 0 ? 0 : 2) : y < 0 ? 1 : -1;
function tgFx(hit, q) { const n = el(`<div class="tgx ${hit ? 'ok' : 'no'}"><i></i></div>`); n.style.transform = `translate(${q.x}px,${q.y}px)`; n.style.setProperty('--r', q.r + 'px'); n.style.setProperty('--tk', TK[q.kind]); $('.over', R).append(n); setTimeout(() => n.remove(), 420); }
const MK = []; // pooled markers
function setMarks(l) {
  for (let i = 0; i < Math.max(l.length, MK.length); i++) {
    const o = l[i]; let m = MK[i]; if (!o) { if (m.on) { m.on = 0; m.n.style.display = 'none'; } continue; } if (!m) { m = MK[i] = { n: el('<div class="mk"><i></i></div>'), on: 1 }; D.marks.append(m.n); }
    if (!m.on) { m.on = 1; m.n.style.display = ''; } if (m.k !== o.kind) { m.k = o.kind; m.n.className = 'mk ' + o.kind; } if (o.col && m.c !== o.col) { m.c = o.col; m.n.style.setProperty('--mc', o.col); } m.n.style.transform = `translate(${o.x | 0}px,${o.y | 0}px)` + (o.rot !== undefined ? ` rotate(${o.rot.toFixed(2)}rad)` : '');
  }
}
const arc = (a, b, q = 46) => { const p = t => [50 + Math.sin(t * Math.PI * 2) * q, 50 - Math.cos(t * Math.PI * 2) * q].map(v => v.toFixed(1)).join(' '); return `M${p(a)}A${q} ${q} 0 ${b - a > .5 ? 1 : 0} 1 ${p(b)}`; };
let dN = -1, dM = -1, dK = -1, sP = -1, sM = -1, sOn = false;
function setDash(n, max, k = 0) { n |= 0; max = cl(max | 0, 1, 4); k = Math.round(cl(k, 0, 1) * 24) / 24; if (n === dN && max === dM && k === dK) return; dN = n; dK = k; const g = max > 1 ? .035 : 0; dM = max; D.dash.forEach((p, i) => { const f = i < n ? 1 : i === n ? k : 0, a = i / max + g, b = (i + 1) / max - g; p.style.display = i < max && f > .02 ? '' : 'none'; if (i < max && f > .02) { p.setAttribute('d', arc(a, a + (b - a) * Math.min(f, .999))); p.classList.toggle('full', f === 1); } }); D.b.dash.classList.toggle('empty', n < 1); }
function setStyle(points, mult = 1, k = 0) { const on = points > 0 && k > 0; if (on !== sOn) { sOn = on; D.sty.classList.toggle('on', on); if (!on) { sP = sM = -1; } } if (!on) return; const p = Math.round(points); if (p !== sP) { sP = p; D.stS.textContent = p; } if (mult !== sM) { if (mult > sM) pop(D.sty); sM = mult; D.stB.textContent = 'x' + (Math.round(mult * 10) / 10 + '').replace('.', ','); D.sty.dataset.l = mult >= 5 ? 3 : mult >= 3 ? 2 : 1; } D.stI.style.transform = `scaleX(${cl(k, 0, 1).toFixed(3)})`; }
let refit = null, kK = -1, kI = ''; const SHORT = { ren: 'Таран', yuki: 'Лёд', kai: 'Скачок', kage: 'Тень', ryuga: 'Гнёт', mika: 'Ветер', bruno: 'Удар', amara: 'Хватка', jin: 'Фокус', goro: 'Стена', taro: 'Сальто', nana: 'Пыльца', tetsu: 'Цепь', dan: 'Залп', riko: 'Зверь', noa: 'Копия', rei: 'Стоп', zero: 'Взлёт', bit: 'Бит', aiko: 'Сеть', hiro: 'Обмен', gin: 'Магнит', sena: 'Провал', vlad: 'Кража' };
function setSkill(k, id) { if (id !== kI) { kI = id; put(D.skS, SHORT[id] || ''); } k = Math.round(cl(k, 0, 1) * 50) / 50; if (k === kK) return; const was = kK; kK = k; D.skP.setAttribute('d', arc(0, Math.max(.001, k * .999))); D.b.skill.classList.toggle('rdy', k === 1); if (k === 1 && was >= 0) pop(D.b.skill, 'got'); }
const label = () => { put($('span', D.b.main), mode !== 'off' ? 'Прыжок' : isDunk ? 'Данк' : 'Бросок'); put($('span', D.b.alt), mode !== 'off' ? 'Отбор' : 'Дрибл'); put($('span', D.b.pass), mode !== 'off' ? 'Смена' : 'Пас'); D.b.main.classList.toggle('dk', isDunk && mode === 'off'); D.match.classList.toggle('def', mode !== 'off'); };
const hud = {
  // arrays of specs, the first one is the player's; single specs work too
  fighters(a, b, target = 11) { a = [].concat(a); b = [].concat(b); [[D.me, a], [D.op, b]].forEach(([n, t]) => { colours(n, t[0]); n.classList.toggle('team', t.length > 1); $('.tm', n).replaceChildren(...t.map((s, i) => { const q = el('<span><i></i><u></u></span>'); q.firstChild.textContent = s.kanji; q.lastChild.textContent = s.name; colours(q, s); if (!i) q.className = 'on'; return q; })); }); colours(D.match, a[0]); put(D.goal, target ? 'до ' + target : 'Раунд 1'); D.ck.classList.toggle('rd', !target); put($('span', D.b.ult), a[0].kanji); hud.score(0, 0); hud.zone(0, 0); hud.mode('off'); hud.dunk(false); hud.size(a.length); hud.dash(2, 2, 0); hud.style(0); hud.marks([]); hud.target(null); },
  // who the player controls now (index in team A), or who has the ball on side 1
  active(i, side = 0) { const n = side ? D.op : D.me; [...$('.tm', n).children].forEach((q, k) => q.classList.toggle('on', k === i)); if (!side) { const q = $('.tm', n).children[i]; if (q) { D.match.style.setProperty('--ac', q.style.getPropertyValue('--ac')); D.match.style.setProperty('--on', q.style.getPropertyValue('--on')); put($('span', D.b.ult), q.firstChild.textContent); } } },
  size(n) { size = n; D.match.dataset.size = n; }, target: setTarget, duel: setDuel, dash: setDash, style: setStyle, marks: setMarks,
  score(a, b, who) { put(D.sa, '' + a); put(D.sb, '' + b); const w = who === 'hero' || who === 0 || who === 'a' ? D.me : who === 'rival' || who === 1 || who === 'b' ? D.op : null; if (w) pop(w); },
  skill: setSkill,
  flow(mask) { [D.me, D.op].forEach((n, t) => { [...$('.tm', n).children].forEach((q, i) => q.classList.toggle('flw', !!(mask >> i + t * 5 & 1))); }); },
  round(r) { D.me.dataset.w = r ? '●'.repeat(r.wins[0]) : ''; D.op.dataset.w = r ? '●'.repeat(r.wins[1]) : ''; if (r) put(D.goal, r.gold ? 'Золотой' : 'Раунд ' + r.n); },
  clock(s) { const n = Math.max(0, Math.ceil(s)); if (n === D.ckn) return; D.ckn = n; put(D.ckb, '' + n); D.ck.classList.toggle('low', n <= 5); },
  zone(a, b) { D.za.style.transform = `scaleX(${cl(a, 0, 1)})`; D.zb.style.transform = `scaleX(${cl(b, 0, 1)})`; D.me.classList.toggle('full', a >= 1); D.op.classList.toggle('full', b >= 1); const r = a >= 1; if (r !== ultReady) { ultReady = r; D.b.ult.classList.toggle('rdy', r); } },
  mode(m) { if (m !== mode) { mode = m; label(); } }, dunk(d) { if (!!d !== isDunk) { isDunk = !!d; label(); } },
  ring(o) { if (!o) { if (ringOn) { ringOn = false; D.ring.classList.remove('on', 'ok'); } return; } if (!ringOn) { ringOn = true; D.ring.classList.add('on'); }
    D.ring.style.transform = `translate(${o.x - 100}px,${o.y - 100}px)`; const tg = o.target || .8, r = cl(o.t < tg ? 36 + (1 - o.t / tg) * 56 : 36 - (o.t - tg) / Math.max(.05, 1 - tg) * 26, 4, 96); D.r2.setAttribute('r', r); D.r3.setAttribute('r', r); if (o.w !== undefined) { const w = cl(o.w, 5, 40); if (Math.abs(w - (D.rw || 0)) > .5) { D.rw = w; D.r1.style.strokeWidth = w; D.r0.style.strokeWidth = w + 7; } } D.ring.classList.toggle('ok', Math.abs(r - 36) < (D.rw || 10) / 2); },
  wind(k) { const q = Math.round(k * 40) / 40; if (q !== D.wd) { D.wd = q; D.b.alt.style.setProperty('--wd', q); D.b.alt.classList.toggle('low', q < .2); } }, noWind() { pop(D.b.alt, 'no'); },
  energy(k, tired) { const q = Math.round(k * 50) / 50; if (q !== D.en) { D.en = q; D.stick.style.setProperty('--en', q); } D.stick.classList.toggle('tired', !!tired); },
  hint(t) { D.hint.classList.toggle('on', !!t); if (t) put(D.hint, t); },
  toast(t, o = {}) { for (const q of [...D.toasts.children]) if (o.k && q.dataset.k === o.k || q.textContent === t) q.remove(); /* a new dribble move takes the place of the last one */ while (D.toasts.children.length > 1) D.toasts.firstChild.remove(); const n = el('<p><span></span></p>'); if (o.k) n.dataset.k = o.k; n.firstChild.textContent = t; const c = o.col || '#ffffff'; n.style.setProperty('--tc', c); n.style.setProperty('--ti', onAccent(c.length === 7 ? c : '#ffffff')); D.toasts.append(n); setTimeout(() => n.remove(), o.dur || 1300); },
  warn(x, y) { const on = x !== null && x !== undefined; if (on) D.warn.style.transform = `translate(${x}px,${y}px)`; if (on !== D.wOn) { D.wOn = on; D.warn.classList.toggle('on', on); } },
};

export const ui = {
  input, hud,
  get hero() { return pages.hero; }, get rival() { return null; }, tracks: (l, id) => pages.tracks(l, id), get page() { return pages.page; }, get muted() { return muted; }, get screenName() { return cur; },
  init(callbacks = {}) {
    cb = callbacks; R = $('#ui') || document.body.appendChild(el('<div id="ui"></div>')); R.innerHTML = HTML; refit = watchFit(R);
    Object.assign(D, { menu: $('.menu', R), match: $('.match', R), me: $('.me', R), op: $('.op', R), sa: $('.me .sc', R), sb: $('.op .sc', R), za: $('.me .zn i', R), zb: $('.op .zn i', R), ck: $('.ck', R), ckb: $('.ck b', R), goal: $('.ck span', R), stick: $('.stick', R), knob: $('.stick i', R), ring: $('.ring', R), r0: $('.r0', R), r1: $('.r1', R), r2: $('.r2', R), r3: $('.r3', R), hint: $('.hint', R), toasts: $('.toasts', R), warn: $('.warn', R), b: { main: $('.btn.main', R), alt: $('.btn.alt', R), ult: $('.btn.ult', R), pass: $('.btn.pass', R), dash: $('.btn.dash', R), skill: $('.btn.skill', R) }, skP: $('.btn.skill path', R), skS: $('.btn.skill span', R), marks: $('.marks', R), tgt: $('.tgt', R), duel: $('.duel', R), da: [...R.querySelectorAll('.da')], tgR: $('.tgt i', R), sty: $('.sty', R), stB: $('.sty b', R), stS: $('.sty span', R), stI: $('.sty i', R), dash: [...R.querySelectorAll('.btn.dash path')] });
    $('.btn.ult em', R).style.clipPath = burst(14, 37); $('.warn', R).style.setProperty('--bs', burst(9, 30));
    pages.init(R); const say = cb._toast; cb._toast = t => { hud.toast(t); say?.(t); };
    bindTaps(); $('.a2hs button', R).onclick = () => { LS.set('a2hs', true); $('.a2hs', R).hidden = true; };
    $('.pz', R).addEventListener('click', () => { releaseAll(); call('pause'); });
    R.addEventListener('click', e => { const a = e.target.closest?.('[data-a]')?.dataset.a; if (!a) return; if (a === 'mute') setMute(!muted); else if (a === 'next') pages.next(); else call(a); });
    $('.cine', R).addEventListener('pointerdown', e => { e.preventDefault(); if (!tg) tapCine(); });
    $('.edit', R).addEventListener('pointerdown', e => { if (e.target === e.currentTarget && editSt === 'play') D.edit?.classList.toggle('peek'); }); D.edit = $('.edit', R);
    for (const t of ['gesturestart', 'contextmenu', 'dblclick', 'selectstart']) document.addEventListener(t, e => e.preventDefault());
    if (!location.search.includes('noguard')) addEventListener('scroll', e => { const t = e.target === document ? document.scrollingElement : e.target; if (!t.closest?.('.scroll') && (t.scrollTop || t.scrollLeft)) t.scrollTop = t.scrollLeft = 0; }, true); // nothing but the lists may move
    document.addEventListener('touchmove', e => { if (e.cancelable) e.preventDefault(); }, { passive: false });
    document.addEventListener('visibilitychange', () => { if (document.hidden && cur === 'match') { releaseAll(); call('pause'); } });
    bindInput(); setMute(!!LS.get('mute', false)); label(); sw(); ui.screen('load');
  },
  gap: () => pages.gap(),
  progress(k) { const v = cl(k, 0, 1); $('.ld-bar i', R).style.transform = `scaleX(${v})`; $('.ld-bar', R).setAttribute('aria-valuenow', Math.round(v * 100)); },
  loadText(t) { put($('.ld-s', R), t); },
  screen(name, data = {}) {
    if (cur === 'match' && name !== 'match') releaseAll(); cur = name; $('.sk', R).hidden = !!data.keep; // an ultimate cannot be skipped, so it must not offer it
    document.body.dataset.screen = name; R.dataset.screen = name;
    for (const s of R.querySelectorAll('.scr')) { const on = s.classList.contains(name) || (name === 'pause' && s === D.match); s.classList.toggle('show', on); s.inert = !s.classList.contains(name); } refit?.();
    if (name === 'menu') { pages.open(data.page); hud.hint(null); } else installHint(false);
    if (name !== 'match' && name !== 'cine' && name !== 'pause') { hud.ring(null); hud.warn(null); hud.hint(null); }
    if (name !== 'match' && name !== 'cine') { hud.target(null); }
    if (name === 'result') result($('.result', R), data); if (name === 'edit') ui.editState('play', data);
  },
  // 'play' running, controls hidden | 'done' finished | 'rec' recording, {k:0..1} | 'ready' file ready to share
  editState(s, o = {}) { editSt = s; const n = D.edit; n.dataset.s = s; n.classList.remove('peek'); const b = $('[data-a=save]', n); if (o.canSave !== undefined) b.hidden = !o.canSave; put($('[data-a=next]', n), 'Дальше'); put(b, s === 'ready' ? 'Поделиться видео' : 'Сохранить видео'); if (s === 'rec') put($('.rec span', n), `Пишу видео ${Math.round((o.k || 0) * 100)}%`); },
};
