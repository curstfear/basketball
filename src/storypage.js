// Campaign pages: a manga strip of matches for every chapter and the short talks before and after them
import { PAGES, ACT, PARENT, STAGE, LIVE, top, tile, star, sfx, col, draw, go, show, setBack, P, talk, reveal } from './pages.js';
import { CHAPTERS, STAGES, GATE, stage, story, cast } from './story.js';
import { byId } from './roster.js';
import { ROLES } from './roles.js';
import { prog } from './prog.js';
import { $, I, call, pop } from './ui.js';

let ch = 0, sel = null, ran = null; const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const pickNext = () => { let n = story.next() || STAGES.find(s => story.count(s.id) < 3) || STAGES[STAGES.length - 1]; if (!story.open(n.id)) n = CHAPTERS[n.ch - 1].st.find(s => story.count(s.id) < 3); ch = n.ch; sel = n; };

PAGES.story = () => {
  if (ran) { if (story.won(ran.id)) pickNext(); ran = null; }
  if (!sel || !story.open(sel.id)) pickNext(); const c = CHAPTERS[ch], nx = story.next(), s = sel.ch === ch ? sel : null, opened = i => story.open(CHAPTERS[i].st[0].id);
  const tabs = `<div class="tabs chs2" role="tablist" aria-label="Глава">${CHAPTERS.map((q, i) => `<button role="tab" aria-selected="${i === ch}" class="${opened(i) ? '' : 'no'}" data-do="stch:${i}" aria-label="Глава ${i + 1}, ${q.name}${opened(i) ? '' : ', закрыта'}">${i + 1}</button>`).join('')}</div>`;
  const cells = c.st.map((q, i) => { const op = story.open(q.id), o = byId(cast(q.opp[0])), n = story.count(q.id); return `<button class="sc2${q.boss ? ' bs' : ''}${op ? '' : ' no'}${s === q ? ' sel' : ''}${q === nx ? ' new' : ''}" style="${col(o)};--i:${i}" data-do="st:${q.id}" ${op ? '' : 'disabled'} aria-label="Матч ${i + 1}, ${op ? `${q.name}, звёзд ${n} из 3` : 'закрыт'}"><i style="background-image:url(assets/world/sky-${c.court}.webp)"></i><u aria-hidden="true">${op ? o.kanji : ''}</u><em>${op ? i + 1 : I.lock}</em><span>${op ? [1, 2, 3].map(k => star(story.bits(q.id)[k - 1])).join('') : ''}</span></button>`; }).join('');
  let low; if (s) { const f = s.opp.map(i => cast(i)), n = story.size(s), g = story.goals(s), b = story.bits(s.id); low = `<div class="si"><div class="si-a"><h3>${s.name}</h3><p class="si-r${s.rule ? ' hot' : ''}">${story.rule(s)}</p><p class="cr-o"><span>${n}х${n} против</span>${f.map(x => tile(x)).join('')}</p></div><ul class="gl">${g.map((t, i) => `<li>${star(b[i])}${t}</li>`).join('')}</ul><div class="si-b"><button class="go2" data-do="stplay">Играть</button>${story.seen(s.id) ? '<button class="go2 l" data-do="sttalk">Разговор</button>' : ''}</div></div>`; }
  else { const pv = CHAPTERS[Math.max(0, ch - 1)], end = story.won(pv.st[pv.st.length - 1].id); low = `<div class="si"><p class="si-x">Глава закрыта. ${end ? `Собери ещё звёзды в главе «${pv.name}»: не хватает ${story.need(ch)}. Их дают за отрыв и за задания матчей.` : `Пройди «${pv.name}» и собери там ${GATE} звёзд.`}</p></div>`; }
  return `${top('Кампания', tabs)}<div class="sto"><h2><small>Глава ${ch + 1}</small>${c.title}<span>${star(true)}${c.st.reduce((q, x) => q + story.count(x.id), 0)} из ${c.st.length * 3}</span></h2><div class="scs" data-n="${c.st.length}">${cells}</div>${low}</div>`;
};
PARENT.story = () => 'home';

// ---------- talks ----------
let L = [], at = 0, done = null, typing = 0; const side = w => (w === 'h' || (stage(talk.st)?.me || []).includes(w) || talk.ally?.includes(w) ? 'L' : 'R'), idOf = w => (w === 'h' ? prog.hero : cast(w));
function start(s, part, then) { // the listener may skip everything
  L = s[part]; at = 0; done = then; talk.st = s.id; talk.ally = STAGES.filter(q => q.ch <= s.ch).flatMap(q => q.me || []); const ids = [...new Set(L.filter(q => q[0] !== 'n').map(q => idOf(q[0])))]; call('preload', ids); line(true);
}
function line(first) { const [w, , act] = L[at], n = w === 'n'; talk.who = n ? idOf((L.find(q => q[0] !== 'n') || ['h'])[0]) : idOf(w); const sd = side(n ? (L.find(q => q[0] !== 'n') || ['h'])[0] : w); STAGE.talk = 'talk' + sd; if (first) go('talk', sd === 'L' ? -1 : 1); else { draw(); call('stage', STAGE.talk); show(sd === 'L' ? -1 : 1); } call('act', act || 'menuA'); sfx(n ? 'cardIn' : first ? 'drop' : 'swap'); }
PAGES.talk = () => {
  const [w, t] = L[at], n = w === 'n', s = byId(idOf(w)), sd = side(w), c = CHAPTERS[stage(talk.st).ch], k = { n: 0 }, tx = t.split(' ').map(q => `<span>${[...q].map(x => `<i style="--i:${k.n++}">${x}</i>`).join('')}</span>`).join(' ');
  return `<button class="tk-a" data-do="tknext" aria-label="Дальше"></button>${n ? `<div class="tk-n"><i style="background-image:url(assets/world/sky-${c.court}.webp)"></i><p aria-label="${t}">${tx}</p></div>` : `<div class="tk-b ${sd}" style="${col(s)}"><b>${s.name}<small>${w === 'h' ? 'Ты' : ROLES[s.id].name}</small></b><p aria-label="${t}">${tx}</p><u aria-hidden="true"></u></div>`}<button class="tk-s" data-do="tkskip">Пропустить</button>`;
};
LIVE.talk = () => { clearTimeout(typing); const p = $('.pg-talk', P), n = L[at][1].length; if (calm) p.classList.add('all'); else typing = setTimeout(() => p.classList.add('all'), 120 + n * 22); };
const finish = () => { clearTimeout(typing); const f = done; done = null; talk.who = null; f?.(); };

function launch(s) { ran = story.won(s.id) ? null : s; setBack('story'); sfx('go'); call('play', story.cfg(s)); }
Object.assign(ACT, {
  story() { sfx('click'); pickNext(); go('story'); }, stch(i) { ch = +i; sfx('click'); const c = CHAPTERS[ch]; sel = c.st.find(q => story.open(q.id) && !story.won(q.id)) || (story.open(c.st[0].id) ? c.st[0] : sel); draw(); },
  st(id) { const q = stage(id); if (sel === q) return; sel = q; sfx('click'); draw(); pop($('.scs .sel', P), 'hit'); },
  stplay() { const s = sel; if (s.pre && !story.seen(s.id)) start(s, 'pre', () => { story.see(s.id); go('story'); launch(s); }); else launch(s); },
  sttalk() { const s = sel; sfx('click'); start(s, 'pre', () => (s.post && story.won(s.id) ? start(s, 'post', () => go('story')) : go('story'))); },
  tknext() { const p = $('.pg-talk', P); if (!p) return; if (!p.classList.contains('all')) { clearTimeout(typing); p.classList.add('all'); return; } if (++at < L.length) line(); else finish(); },
  tkskip() { sfx('click'); finish(); },
});
// back from a match: first the talk that belongs to the victory, then the next match is already chosen
LIVE.story = () => { if (story.fresh) return queueMicrotask(() => start({ id: '1-1', ch: 0, note: [['n', 'Кампания выросла: теперь в ней сорок три матча, и соперники злее.'], ['n', 'Поэтому она начинается сначала. Монеты за главы можно получить ещё раз.']] }, 'note', () => go('story'))); const id = story.post; if (!id) return; const s = stage(id); story.posted(); queueMicrotask(() => start(s, 'post', () => { pickNext(); const f = story.shown(); if (f) reveal(f); else go('story'); })); };
