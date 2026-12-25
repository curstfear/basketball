// text never leaves its button: whatever the words, the price or the phone, the type shrinks until it fits
const PADX = 7, MIN = .6;
function span(e) { // the horizontal extent of the visible words
  const w = document.createTreeWalker(e, NodeFilter.SHOW_TEXT), r = document.createRange(); let a = 1e9, b = -1e9;
  for (let n; (n = w.nextNode());) { if (!n.data.trim()) continue; let q = n.parentElement, skip = false; for (; q !== e; q = q.parentElement) if (q.hidden || getComputedStyle(q).position === 'absolute') { skip = true; break; } if (skip) continue; r.selectNodeContents(n); const c = r.getBoundingClientRect(); if (c.width) { a = Math.min(a, c.left); b = Math.max(b, c.right); } }
  return b > a ? [a, b] : null;
}
export function fitText(e) {
  const old = e.__fit; if (old) { for (const [q, s] of old) q.style.fontSize = s; e.__fit = null; }
  const W = e.offsetWidth; if (!W) return; let all = 1;
  for (let i = 0; i < 4; i++) {
    const s = span(e); if (!s) return; const r = e.getBoundingClientRect(), z = r.width / W || 1, pad = (e.classList.contains('btn') ? W * .15 : e.clientLeft + Math.min(PADX, W * .06)) * z, L = r.left + pad, R = r.right - pad, w = s[1] - s[0];
    let k = 1; if (w > R - L) k = (R - L) / w; else if (s[1] > R + .5) k = (R - s[0]) / w; else if (s[0] < L - .5) k = (s[1] - L) / w; if (k > .995 || all <= MIN) return;
    k = Math.max(k - .005, MIN / all); all *= k; const L0 = [e, ...e.querySelectorAll('*')].filter(q => q.style && !(q instanceof SVGElement)).map(q => [q, parseFloat(getComputedStyle(q).fontSize), q.style.fontSize]);
    if (!e.__fit) e.__fit = L0.map(q => [q[0], q[2]]); for (const [q, f] of L0) q.style.fontSize = (f * k).toFixed(2) + 'px';
  }
}
const SEL = 'button,.btn:not(.ult),.stp b';
export function watchFit(root) {
  const all = () => root.querySelectorAll(SEL).forEach(fitText);
  new MutationObserver(L => { // runs before the frame is painted, so nobody sees the long version
    const S = new Set(); for (const m of L) { const t = m.target.nodeType === 1 ? m.target : m.target.parentElement; if (!t || !t.isConnected) continue; const b = t.closest(SEL); if (b) S.add(b); else for (const n of m.addedNodes) if (n.nodeType === 1) { if (n.matches(SEL)) S.add(n); n.querySelectorAll(SEL).forEach(q => S.add(q)); } }
    S.forEach(fitText);
  }).observe(root, { childList: true, characterData: true, subtree: true });
  addEventListener('resize', () => requestAnimationFrame(all)); document.fonts?.ready.then(all); document.fonts?.addEventListener?.('loadingdone', all); return all;
}
