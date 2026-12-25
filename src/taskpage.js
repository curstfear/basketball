// The task board: six cards, a chest for every fifth reward, and everything that flies when a reward is taken
import { PAGES, ACT, P, G, top, num, price, coin, sfx, ui_toast, LIVE } from './pages.js';
import { $, I, put, pop, el } from './ui.js';
import { prog } from './prog.js';

const v = d => `<svg viewBox="0 0 24 24" aria-hidden="true"><path fill-rule="evenodd" d="${d}"/></svg>`;
const IC = { // one picture per kind of task
  win: v('M6 2h12v2h4v4c0 3-2 5-5 5.300A6 6 0 0 1 13.500 15.800V18H17v4H7v-4h3.500v-2.200A6 6 0 0 1 7 13.300C4 13 2 11 2 8V4h4zM4.500 6.500V8c0 1.300.6 2.200 1.500 2.600V6.500zm15 0H18v4.100c.9-.4 1.500-1.300 1.500-2.600z'), dunk: v('M12 1a4.500 4.500 0 1 1 0 9 4.500 4.500 0 0 1 0-9zM1.500 12h21v3H20l-2.500 8h-11L4 15H1.500zm6 3 1 3.500h2.200V15zm5.800 0v3.500h2.200l1-3.500z'),
  three: '<b>3</b>', ankle: v('M3 5h6l2.500 4.500L19 12c2 .7 3 2 3 4H3zM2 18h20v3H2z'), block: v('M12 1l9 3.500V11c0 6-4 10-9 12-5-2-9-6-9-12V4.500zM10.500 6v5h-5v2h5v5h3v-5h5v-2h-5V6z'), steal: v('M8 2v4h13v5H8v4L1 8.500zM16 13v3H4v4h12v3l7-5z'), pass: v('M13 3l10 9-10 9v-5H2V8h11z'), alley: v('M12 1l9.500 10H16v11H8V11H2.500z'),
  perfect: v('M12 1a11 11 0 1 1 0 22 11 11 0 0 1 0-22zm0 3.500a7.500 7.500 0 1 0 0 15 7.500 7.500 0 0 0 0-15zm0 4a3.500 3.500 0 1 1 0 7 3.500 3.500 0 0 1 0-7z'), ult: v('M14 1 4 14h6l-2 9 12-14h-7z'), style: v('m12 1.500 3.100 6.700 7.300.9-5.400 5 1.400 7.200L12 17.700l-6.400 3.600L7 14.100l-5.400-5 7.300-.9z'), pts: v('M2.500 13h5v9h-5zM9.500 7h5v15h-5zM16.500 2h5v20h-5z'),
  dash: v('M2 3l9 9-9 9zM12 3l10 9-10 9z'), skill: v('M13 1c1 5 6 7 6 13a7 7 0 0 1-14 0c0-3 2-5 3-6.500 0 2.500 1 3.500 2 3.500 1-3 0-6 3-10z'), team: G.crew, mode: v('M3 1h3.500v2H21l-4.500 5L21 13H6.500v10H3z'), foe: v('M12 2a5 5 0 1 1 0 10 5 5 0 0 1 0-10zM2 23c0-7 4-10 10-10s10 3 10 10z'), up: v('M12 1l10 10h-6v3H8v-3H2zM8 16h8v2.500H8zM8 20.500h8V23H8z'), money: coin,
};
const SWAP = v('M12 3a9 9 0 0 1 8.500 6H23l-4.500 5.500L14 9h3.200A6 6 0 0 0 6.800 9H3.600A9 9 0 0 1 12 3zm0 18a9 9 0 0 1-8.500-6H1l4.500-5.500L10 15H6.800a6 6 0 0 0 10.400 0h3.200A9 9 0 0 1 12 21z');
const BOX = '<svg class="box" viewBox="0 0 64 56" aria-hidden="true"><path class="bx-b" d="M4 26h56v28H4z"/><path class="bx-s" d="M12 26h7v28h-7zM45 26h7v28h-7z"/><g class="bx-l"><path class="bx-b" d="M4 26C4 10 12 3 20 3h24c8 0 16 7 16 23z"/><path class="bx-s" d="M12 26C12 12 16 6 21 3h7c-6 5-9 11-9 23zM52 26C52 12 48 6 43 3h-7c6 5 9 11 9 23z"/></g><path class="bx-k" d="M26 20h12v14H26z"/></svg>';
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches, wait = ms => new Promise(r => setTimeout(r, calm ? 0 : ms)), OUT = 'cubic-bezier(.1, .9, .3, 1)';
const go = (e, frames, ms, o = {}) => (calm || !e?.animate ? Promise.resolve() : e.animate(frames, { duration: ms, easing: OUT, fill: 'both', ...o }).finished.catch(() => {}));

const card = t => `<div class="tc${t.done ? ' ok' : ''}${t.hard ? ' hd' : ''}" data-i="${t.i}" style="--i:${t.i}"><i class="tc-i">${IC[t.ic] || IC.win}</i><div class="tc-t"><h3>${t.text}</h3><div class="tr-b"><span class="br"><i style="transform:scaleX(${(t.was / t.n).toFixed(3)})"></i></span><b>${num(t.k)} из ${num(t.n)}</b></div></div>${t.done ? `<button class="go2 y" data-do="claim:${t.i}" aria-label="Забрать ${t.coins}">${price(t.coins)}<small>Забрать</small></button>` : `<span class="tc-p">${price(t.coins)}</span><button class="tc-s" data-do="tswap:${t.i}" aria-label="Заменить задание">${SWAP}</button>`}</div>`;
const chest = () => { const n = prog.chest, m = prog.chestMax, r = n >= m; return `<button class="chs${r ? ' rdy' : ''}" data-do="chest" aria-label="${r ? 'Открыть сундук' : `Сундук: ${n} из ${m} наград`}">${BOX}<span>${r ? '<b>Открой</b>' : `<b>${n} из ${m}</b>`}<em>${Array.from({ length: m }, (_, i) => `<i class="${i < n ? 'on' : ''}"></i>`).join('')}</em></span></button>`; };
const foot = () => { const n = prog.tasks().filter(t => t.done).length, s = prog.swaps; return `<p>${s ? `Не нравится задание? Замен: ${s}.` : 'Замены кончились.'} За каждый матч даём ещё одну.</p>${n > 1 ? `<button class="go2 y" data-do="claimall">Забрать всё</button>` : ''}`; };
PAGES.tasks = () => `${top('Задания', chest())}<div class="tk2">${prog.tasks().map(card).join('')}<div class="tk-f">${foot()}</div></div>`;

const KIND = { kit: 'Форма', shoe: 'Кроссы', gear: 'Рукава', hair: 'Волосы', num: 'Номер', boom: 'Эффект', ball: 'Мяч', trail: 'След' };
// ---------- the board comes alive ----------
let gold = 0, busy = new Set(); // gold: coins still in the air
const refresh = () => { const f = $('.tk-f', P), c = $('.chs', P); if (f) f.innerHTML = foot(); if (c) c.outerHTML = chest(); };
const purse = n => { const b = $('.purse b', P); if (b) put(b, num(n)); };
function fill(c, t, late) { // the bar runs from what was seen last time to the present
  const bar = $('.br i', c), n = $('.tr-b b', c), d = t.k - t.was; if (d <= 0) return; if (calm) { bar.style.transform = `scaleX(${t.k / t.n})`; return; } put(n, `${num(t.was)} из ${num(t.n)}`);
  setTimeout(() => { if (!c.isConnected) return; bar.style.transition = 'transform .7s cubic-bezier(.2, .8, .2, 1)'; bar.style.transform = `scaleX(${t.k / t.n})`; c.classList.add('run'); const t0 = performance.now(), f = now => { if (!c.isConnected) return; const k = Math.min(1, (now - t0) / 650); put(n, `${num(Math.round(t.was + d * k))} из ${num(t.n)}`); if (k < 1) requestAnimationFrame(f); else { c.classList.remove('run'); if (t.done) { pop(c, 'hit'); sfx('targetHit'); } } }; requestAnimationFrame(f); }, late);
}
LIVE.tasks = () => { busy.clear(); gold = 0; const T = prog.tasks(); for (const c of P.querySelectorAll('.tc')) { const t = T[+c.dataset.i]; fill(c, t, 320 + t.i * 90); } prog.seen(); };

const mid = e => { const r = e.getBoundingClientRect(), p = P.getBoundingClientRect(); return [r.x + r.width / 2 - p.x, r.y + r.height / 2 - p.y]; };
// coins burst out of a place, hang for a moment and dive into the purse, which counts them one by one
function rain(from, sum, n = 10) {
  const to = $('.purse', P); if (!to || !from) return Promise.resolve(); if (calm) { purse(prog.coins); pop(to); return Promise.resolve(); }
  const [x, y] = from, [tx, ty] = mid($('.coin', to) || to), root = P.firstChild; gold += sum; purse(prog.coins - gold); let left = sum; const each = Math.floor(sum / n);
  return Promise.all(Array.from({ length: n }, async (_, i) => {
    const c = el('<i class="fly"></i>'), a = i / n * 6.283 + Math.random(), r = 34 + Math.random() * 46, mx = x + Math.cos(a) * r, my = y + Math.sin(a) * r * .8 - 16; c.innerHTML = coin; root.append(c); const s = (X, Y, k, o) => `translate(${X}px, ${Y}px) rotateY(${o}deg) scale(${k})`;
    await go(c, [{ transform: s(x, y, .3, 0), easing: 'cubic-bezier(.1, .8, .3, 1)' }, { transform: s(mx, my, 1.35, 240), offset: .42, easing: 'cubic-bezier(.6, 0, .9, .5)' }, { transform: s(tx, ty, .8, 720) }], 560 + i * 45); c.remove();
    const p = i === n - 1 ? left : each; left -= p; gold = Math.max(0, gold - p); if (!to.isConnected) return; purse(prog.coins - gold); pop(to); sfx('coin', { rate: 1 + i * .045, v: .6 });
  }));
}
function swapCard(old) { // the next task falls into the free place
  const c = el(card(prog.tasks()[+old.dataset.i])); old.replaceWith(c); fill(c, prog.tasks()[+c.dataset.i], 300); sfx('swap'); return go(c, [{ transform: 'perspective(500px) rotateX(-95deg)', opacity: 0 }, { transform: 'perspective(500px) rotateX(14deg)', opacity: 1, offset: .6 }, { transform: 'none', opacity: 1 }], 380, { fill: 'none' });
}
const cardAt = i => $(`.tc[data-i="${i}"]`, P);
async function take(i) {
  const c = cardAt(i); if (!c || busy.has(i)) return; const b = $('.go2', c), at = b ? mid(b) : mid(c), n = prog.claim(i); if (!n) return; busy.add(i); c.classList.add('paid');
  const m = el('<b class="stmp"></b>'); m.textContent = '勝'; c.append(m); sfx('impact', { v: .55, rate: 1.25 }); refresh(); pop($('.chs', P), 'hit'); const fly = rain(at, n); go(c, [{ transform: 'none' }, { transform: 'translate(3px, 4px) scale(.96)', offset: .3 }, { transform: 'none' }], 180, { fill: 'none' });
  await wait(430); if (c.isConnected) { sfx('whoosh', { v: .5 }); await go(c, [{ transform: 'none', opacity: 1 }, { transform: 'translate(-14px, 0) rotate(-2deg)', opacity: 1, offset: .25 }, { transform: `translate(${c.dataset.i % 2 ? 130 : -130}%, -30px) rotate(${c.dataset.i % 2 ? 14 : -14}deg)`, opacity: 1 }], 330, { easing: 'cubic-bezier(.6, 0, .9, .6)' }); }
  if (c.isConnected) await swapCard(c); busy.delete(i); prog.seen(); await fly;
}
Object.assign(ACT, {
  claim(i) { take(+i); },
  async claimall() { const b = $('.tk-f .go2', P); if (b) b.disabled = true; for (const t of prog.tasks().filter(q => q.done)) { if (!cardAt(t.i)) return; take(t.i); await wait(260); } },
  async tswap(i) {
    i = +i; const c = cardAt(i); if (!c || busy.has(i)) return; if (!prog.swap(i)) { sfx('deny'); pop(c, 'no'); ui_toast('Замены кончились, сыграй матч'); return; } busy.add(i); sfx('whoosh', { v: .5 }); refresh(); // crumpled and thrown away
    await go(c, [{ transform: 'none' }, { transform: 'scale(.8, .7) rotate(3deg)', offset: .3 }, { transform: 'scale(.5, .45) rotate(-10deg) translateY(-26px)', offset: .5 }, { transform: 'translateY(420px) scale(.3) rotate(80deg)' }], 460, { easing: 'ease-in' }); if (c.isConnected) await swapCard(c); busy.delete(i); prog.seen();
  },
  async chest() {
    const c = $('.chs', P); if ($('.cho', P)) return; const r = prog.openChest(); if (!r) { pop(c, 'no'); sfx('click'); ui_toast(`Забери ещё наград: ${prog.chestMax - prog.chest}`); return; } if (r.coins) { gold += r.coins; purse(prog.coins - gold); }
    const o = el('<button class="cho"></button>'), item = r.it; o.setAttribute('aria-label', 'Закрыть'); o.innerHTML = `<div class="cho-r"></div>${BOX}<h2>${item ? (r.kind === 'num' ? item.name : `${KIND[r.kind]} «${item.name}»`) : `${coin}+${r.coins}`}</h2><p>${item ? 'Лежит в магазине, надень бесплатно' : 'В сундуке было золото'}</p>`; P.firstChild.append(o); const x = $('.box', o); sfx('whoosh');
    await go(x, [{ transform: 'translateY(-300px) rotate(-14deg)' }, { transform: 'translateY(0) scale(1.15, .8)', offset: .6 }, { transform: 'none' }], 380); if (!o.isConnected) return; sfx('impact', { v: .6 });
    for (const [a, ms] of [[5, 210], [9, 210], [14, 230]]) { sfx('tick'); await go(x, [{ transform: 'none' }, { transform: `rotate(${-a}deg)`, offset: .25 }, { transform: `rotate(${a}deg)`, offset: .7 }, { transform: 'none' }], ms, { easing: 'linear' }); }
    if (!o.isConnected) return; o.classList.add('open'); sfx('reveal'); refresh(); if (r.coins) { gold -= r.coins; const f = rain(mid(x), r.coins, 18); await f; } else await wait(500); let t = 0; const end = () => { clearTimeout(t); o.remove(); }; o.addEventListener('click', end); t = setTimeout(end, 2600);
  },
});
