import { S, V, timeStep, runCam, shot, camSet, fit, fx, clamp, lerp, damp, camBase } from './core.js';
import { initGfx, render, updateFx, setVoid, adapt, camera, flash, noScale, warmAll, post, resize, sunDir, setGfx, gfxInfo } from './gfx.js';
import { Char, LIGHT, loadHuman, loadShared, P } from './char.js';
import * as PO from './poses.js';
import { ROSTER, byId } from './roster.js';
import { gfx as gfxPrefs, pages as menuPages } from './pages.js';
import { ball, updateFx3d, clearFx, burst, sample } from './fx.js';
import { hoop, court, setTheme } from './court.js';
import { A } from './audio.js';
import { ui } from './ui.js';
import { prog } from './prog.js';
import { dress } from './looks.js';
import { after as modeAfter, tower } from './modes.js';
import { arena } from './arena.js';
import { ladder, daily, oldMeetings } from './ladder.js';
import './modepages.js';
import './leaguepage.js';
import './storypage.js';
import { story, STAGES } from './story.js';
import './taskpage.js';
import { TASKS } from './tasks.js';
import { loadMotion } from './anim.js';
import { lightSpot } from './spot.js';
import { B as G_B, M, startMatch, endMatch, updateMatch, playCam, press, release, flick, tap } from './game.js';
import { Cine } from './cine.js';
import { styleOf } from './flow.js';
import * as game from './game.js';
import { Edit, recordEdit, Rec } from './edit.js';

const canvas = document.getElementById('c'), Q = new URLSearchParams(location.search);
let paused = false, menu = null, lastRes = null, lastPlay = null, video = null, theme = null;

// ---------------------------------------------------------------- menu stage
const dark = m => m.ch?.sil(m.dark ? .97 : 0, '#120b14'); // not met yet: only his shadow
async function showHero(id, dir = 1, locked = false, dk = false) {
  if (menu && menu.id === id && menu.ch) { menu.dark = dk; dark(menu); return; } const tok = (menu = { t: 0, tw: 0, ...menu, id, dir, locked, dark: dk, spin: 0, rot: 0, rv: 0, drag: false }); // the previous fighter keeps moving until the new one has loaded
  try { await loadHuman(id); } catch { if (menu === tok) { tok.id = null; } return; } if (menu !== tok) return; tok.ch?.dispose(); tok.ch = null; const spec = byId(id), c = tok.ch = new Char(dress(spec, { ...prog.cos(), ...tryOn })); dark(tok); tok.t = tok.tw = tok.k = 0; const p0 = PO[(MOVES3[id] || [])[0]] || PO.menuA; c.pose.set(p0); tok.from = c.pose.slice(); tok.pose = p0; tok.next = 1.8; c.yaw = 0; c.face(0); c.solve(); clearFx(); setVoid(2, '#ffffff', '#ff4a1c', '#c9140f', .28); if (S.mode === 'menu') { flash('#fff', .5); fx.tear = .06; }
}
function toMenu() { Edit.stop(); endMatch(); paused = false; S.mode = 'menu'; S.cam = null; hoop.visible = false; ball.visible = true; ball.setGlow(null, 0); skinBall(); fx.barsTo = 0; fx.linesHold = 0; stage = 'menu'; if (menu) menu.id = null; showHero(prog.hero, 1); ui.screen('menu'); A.music('menu', { fade: .6 }); }
function skinBall() { ball.skin?.((tryOn.ball || prog.cos().ball)); }
let noBall = false, tryOn = {}; // what the shop shows on the fighter before it is bought
function wear(o) { tryOn = o || {}; skinBall(); const m = menu; if (!m?.ch || !byId(m.id)) return; const a = m.ch, c = m.ch = new Char(dress(byId(m.id), { ...prog.cos(), ...tryOn })); c.pose.set(a.pose); c.yaw = a.yaw; c.pos.copy(a.pos); c.last.copy(a.pos); c.face(0); c.solve(); a.dispose(); }
let stage = 'menu'; const mc = V(1.35, 1, 4.2), ml = V(1.15, .98, 0), STG = { menu: [[1.35, 1.0, 4.2], [1.15, .98, 0], 36], fighter: [[.98, 1.0, 4.3], [.95, .94, 0], 35], hero: [[.98, 1.0, 3.7], [.95, .96, 0], 35], reveal: [[.0, .75, 3.5], [0, 1.08, 0], 40], none: [[1.35, 1.0, 4.6], [1.6, .98, 0], 36], talkL: [[1, 1.22, 2.9], [1, 1.2, 0], 35], talkR: [[-1, 1.22, 2.9], [-1, 1.2, 0], 35] };
const MOVES3 = { ren: ['menuA', 'flexUp', 'point'], yuki: ['menuA', 'cross', 'skyHold'], kai: ['menuA', 'crouchPow', 'point'], kage: ['menuA', 'cross', 'palmFwd'], ryuga: ['menuA', 'cross', 'roar'], taro: ['menuA', 'flexUp', 'crouchPow'], nana: ['menuA', 'skyHold', 'point'], tetsu: ['menuA', 'cross', 'palmFwd'], dan: ['menuA', 'point', 'skyHold'], riko: ['menuA', 'roar', 'crouchPow'], noa: ['menuA', 'palmFwd', 'cross'], rei: ['menuA', 'cross', 'palmFwd'], zero: ['menuA', 'cross', 'skyHold'], bit: ['menuA', 'point', 'flexUp'], aiko: ['menuA', 'palmFwd', 'cross'], hiro: ['menuA', 'skyHold', 'point'], gin: ['menuA', 'palmFwd', 'cross'], sena: ['menuA', 'crouchPow', 'skyHold'], vlad: ['menuA', 'cross', 'roar'], jay: ['menuA', 'point', 'crouchPow'], lola: ['menuA', 'skyHold', 'flexUp'], nami: ['menuA', 'palmFwd', 'skyHold'], lei: ['menuA', 'crouchPow', 'palmFwd'], anj: ['menuA', 'skyHold', 'cross'], rex: ['menuA', 'cross', 'flexUp'], astra: ['menuA', 'skyHold', 'palmFwd'], akuma: ['menuA', 'cross', 'roar'], absolute: ['absStand', 'absFloat', 'absCross'] };
const MENU_ACT = { ren: ['skillTaunt', 'celebrate2'], yuki: ['celebrate4', 'celebrate5'], kai: ['celebrate6', 'skillTaunt'], kage: ['celebrate5', 'skillFocus'], ryuga: ['skillRoar', 'celebrate2'], mika: ['celebrate3', 'celebrate1'], bruno: ['celebrate2', 'skillRoar'], amara: ['skillGrab', 'celebrate1'], jin: ['skillFocus', 'celebrate5'], goro: ['skillWall', 'celebrate6'], taro: ['celebrate6', 'celebrate2'], nana: ['skillWhirl', 'celebrate3'], tetsu: ['skillGrab', 'celebrate2'], dan: ['celebrate1', 'skillTaunt'], riko: ['skillRoar', 'skillGrab'], noa: ['skillClone', 'celebrate5'], rei: ['skillFreeze', 'celebrate4'], zero: ['skillFocus', 'skillRoar'], bit: ['celebrate3', 'celebrate6'], aiko: ['skillClone', 'celebrate4'], hiro: ['skillTaunt', 'celebrate5'], gin: ['skillWall', 'skillGrab'], sena: ['skillBlink', 'celebrate1'], vlad: ['skillGrab', 'skillRoar'], jay: ['skillTaunt', 'celebrate6'], lola: ['celebrate3', 'celebrate6'], nami: ['skillWhirl', 'celebrate4'], lei: ['skillFocus', 'celebrate2'], anj: ['celebrate5', 'skillWhirl'], rex: ['skillWall', 'celebrate2'], astra: ['skillClone', 'celebrate4'], akuma: ['skillRoar', 'skillGrab'], absolute: ['absRise', 'absCall'] }; // between the poses
const buf = PO.idle.slice(), tv = V();
function menuStep(dt) {
  const m = menu, c = m?.ch; if (!c || !m.pose) return; if (m.act) { let n = m.act; m.act = null; if (c.reg && !n.startsWith('abs')) n = { point: 'absCall', cross: 'absCross' }[n] || 'absWide'; /* he does not roar and flex */ m.from = c.pose.slice(); m.clip = null; m.pose = PO[n] || PO.menuA; m.tw = 0; m.next = 1e9; } m.t += dt; m.next -= dt; m.tw += dt; if (m.next < 0) { m.from = c.pose.slice(); m.clip = null; if ((m.k || 0) % 2 === 0) { const L = MENU_ACT[byId(m.id)?.kin || m.id] || MENU_ACT.ren; m.clip = PO.C[L[(m.ka = (m.ka || 0) + 1) % L.length]]; } m.pose = PO[(MOVES3[m.id] || MOVES3[byId(m.id)?.ultKind] || MOVES3.ren)[(m.k = (m.k || 0) + 1) % 3]]; m.tw = 0; m.next = m.clip ? Math.min(3, PO.len(m.clip) + .5) : 2.8; }
  const b = Math.sin(m.t * 2.2) * .012; if (m.clip) PO.sample(m.clip, m.tw, buf); else buf.set(m.pose); buf[0] += b; buf[1] += Math.sin(m.t * 1.1) * .018; buf[8] -= Math.sin(m.t * 1.1) * .03; buf[13] += Math.sin(m.t * .7) * .07; buf[9] -= b * 2; buf[16] += b; buf[24] += b; const u = clamp(m.tw / .35); PO.mixPose(c.pose, m.from, buf, PO.E.back(u) > 1 ? 1 : PO.E.back(u)); m.spin = damp(m.spin, 0, 5, dt); if (!m.drag && m.rv) { m.rot += m.rv * dt; m.rv = Math.abs(m.rv) < .05 ? 0 : damp(m.rv, 0, 3.2, dt); } if (m.drag) m.rv = damp(m.rv, 0, 9, dt); c.yaw = damp(c.yaw, .12 + m.spin + (m.rot || 0), m.drag || m.rv ? 26 : 10, dt); const inn = PO.E.out3(clamp(m.t / .4)); c.pos.set((1 - inn) * m.dir * 2.2, 0, 0); c.carry(dt); c.update(dt, dt); if (c.reg) { const a = m.t * .85 + 2.4, r = .74 * c.scale; ball.pos.set(c.pos.x + Math.sin(a) * r, 1.06 * c.scale + Math.sin(m.t * 1.3) * .10, Math.cos(a) * r); } /* nobody holds it, it circles him */ else c.palm(-1, ball.pos); ball.spin.set(0, 7, 0); ball.visible = !noBall; ball.update(dt);
  const p = innerWidth < innerHeight; if (p) camSet(V(.0, 1.02, 5.2), V(0, .72, 0), 40, -.035); else { const g = STG[stage] || STG.menu; if (stage.startsWith('talk')) { const x = (stage === 'talkL' ? .235 : -.235) * 2 * 2.9 * Math.tan(17.5 * Math.PI / 180) * innerWidth / innerHeight; g[0][0] = g[1][0] = x; } if (stage === 'fighter' || stage === 'hero') { const f = ui.gap?.() ?? .34, x = (.5 - f) * 2 * g[0][2] * Math.tan(17.5 * Math.PI / 180) * innerWidth / innerHeight; g[0][0] = x + .03; g[1][0] = x; } mc.lerp(tv.set(...g[0]), 1 - Math.exp(-7 * dt)); ml.lerp(tv.set(...g[1]), 1 - Math.exp(-7 * dt)); camSet(mc, ml, g[2], -.035); }
}

// ---------------------------------------------------------------- flow
async function play(cfg) {
  A.unlock(); if (paused) { paused = false; A.lowpass(20000, .1); } /* restarted from the pause */ lastPlay = cfg; const boss = cfg.boss ?? (cfg.court === 'ryuga' && cfg.opp.includes('ryuga')), ids = [...new Set([...cfg.me.slice(0, cfg.size), ...cfg.opp.slice(0, cfg.size)])]; ui.screen('load'); ui.progress(.1); S.mode = 'load'; A.music(null, { fade: .3 }); let k = 0;
  try { await Promise.all(ids.map(async id => { await loadHuman(id); ui.progress(.1 + .65 * ++k / ids.length); })); } catch { toMenu(); ui.hud.toast('Не загрузилось. Проверь интернет', { col: '#ffd400', dur: 2600 }); return; } menu?.ch?.dispose(); if (menu) menu.ch = null; menu = null; Edit.stop(); setVoid(null); await new Promise(r => setTimeout(r, 30)); const th = cfg.court || cfg.opp[0]; if (theme !== th) { await setTheme(th); theme = th; } hoop.visible = true; ui.progress(1);
  ui.screen('cine'); skinBall(); startMatch(cfg); warm(); M.onEnd = win => { const st = {}; for (const p of M.teams[0]) for (const n in p.stat) st[n] = (st[n] || 0) + p.stat[n]; st.mvp = win && M.mvp.team === 0 ? 1 : 0; lastRes = { win, st, reward: prog.end({ cfg, win, score: M.score.slice(), hero: cfg.me[0], st, style: Math.round(M.styleSum) }) }; lastRes.reward.mode = modeAfter(cfg, win, M.score.slice(), st, Math.round(M.styleSum)); finishScreen(); }; S.camJump = true; A.music(boss ? 'boss' : 'match', { fade: .1 });
}
let warmed = 0; function warm() { // still behind the loading screen; the first match prepares everything, the next ones only what is new
  const L = [M.hero.ch, M.all.find(p => styleOf(p.spec).parts)?.ch].filter((c, i, l) => c && l.indexOf(c) === i); for (const c of L) c.warm(); const undo = warmed++ ? null : sample(); try { warmAll(); } catch (e) { console.warn(e); } for (const c of L) c.cool(); undo?.();
}
function finishScreen() { const s = lastRes.st, L = [['Данки', s.dunk], ['Трёхочковые', s.three], ['Идеальные', s.perfect], ['Щиколотки', s.ankle], ['Блоки', s.block], ['Отборы', s.steal], ['Пасы', s.pass || 0], ['Аллей-упы', s.alley || 0]].filter((q, i) => lastPlay.size > 1 || i < 6); ui.screen('result', { cfg: lastPlay, win: lastRes.win, score: M.score.slice(), stats: L.map(([label, value]) => ({ label, value })), reward: lastRes.reward, edit: Rec.count() > 0 }); }
function toResult() { S.mode = 'result'; const h = M.mvp; M.all.forEach(q => { q.ch.visible = q === h; q.cine = null; }); h.place(0, 3.2, 0); h.act(PO.flexUp); ball.visible = false; shot(t => camSet(V(Math.sin(t * .35 - .4) * 3.1 * fit() + 1.35, .75, 3.2 + Math.cos(t * .35 - .4) * 3.1 * fit()), V(1.35, 1.4, 3.2), 48, -.05)); finishScreen(); A.music('match', { fade: .4, v: .7 }); }
const star = () => M.mvp?.team === 0 ? M.mvp : M.teams[0].reduce((a, b) => b.stat.pts > a.stat.pts ? b : a);
const canSave = !!(window.MediaRecorder && canvas.captureStream);
function watchEdit() { if (!M || !Rec.count()) return; video = null; ui.screen('edit', { canSave }); ui.editState('play', { canSave }); Edit.start(star(), M.all, lastRes?.win, () => { ui.editState('done', { canSave }); holdLast(); }); }
function holdLast() { S.mode = 'edit'; const h = star(), s = h.spec; M.all.forEach(q => { q.ch.visible = q === h; }); h.act(PO.flexUp, { hold: true }); hoop.visible = false; setVoid(2, '#ffffff', s.voidB, s.voidA, .25); shot(t => camSet(V(.38, .75, 4 + 2.9 * fit()), V(0, 1.12, 4), 46, -.06)); }
async function saveEdit() {
  if (video) { try { if (navigator.canShare?.({ files: [video] })) await navigator.share({ files: [video], title: 'Данк' }); else { const a = document.createElement('a'); a.href = URL.createObjectURL(video); a.download = video.name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 6e4); } } catch (e) { } return; }
  try { const len = 11; let t0 = performance.now(), iv = setInterval(() => ui.editState('rec', { k: Math.min(.98, (performance.now() - t0) / 1000 / Edit.length) }), 200); ui.editState('rec', { k: 0 }); const f = await recordEdit(canvas, star(), M.all, lastRes?.win); clearInterval(iv); if (!M) return; video = f; holdLast(); ui.editState('ready', { canSave }); } catch (e) { console.warn(e); ui.editState('done', { canSave: false }); ui.hud.toast('Этот браузер не умеет писать видео', { col: '#ffd400' }); }
}
const cb = {
  hero(id, o = {}) { showHero(id, o.dir || 1, o.locked); A.sfx('select'); }, turnHero(px, on) { const m = menu; if (!m?.ch) return; m.drag = on; if (px) { const a = px * 4.6 / Math.min(innerWidth, innerHeight * 1.4), t = performance.now(), dt = Math.max(.008, Math.min(.1, (t - (m.rT || 0)) / 1000)); m.rT = t; m.rot += a * 1.5; m.rv = clamp(m.rv * .5 + a * 1.5 / dt * .5, -12, 12); } }, drag(px) { if (menu) menu.spin = px * .012; }, sfx(n, o) { A.sfx(n, o); }, play, press, release, flick, tap, show(id, o = {}) { showHero(id, o.dir || 1, o.locked, o.dark); }, stage(n) { stage = n; if (menu?.rot) { const m = menu, q = Math.round(m.rot / (Math.PI * 2)) * Math.PI * 2; if (m.ch) m.ch.yaw -= q; m.rot = m.rv = 0; m.drag = false; } } /* another page: he faces us again */, act(n) { if (menu) menu.act = n; }, preload(L) { for (const id of L) loadHuman(id).catch(() => 0); }, track(id) { A.pickTrack(id); }, ball: skinBall, hold(on) { noBall = !on; }, wear, async remake() { const m = menu; await loadHuman('my'); if (menu === m && m?.id === 'my') wear(tryOn); }, boom(b) { game.boom(b, V(menu?.ch?.pos.x || 0, 1.5, .3), .5); }, mute(b) { A.setMuted(b); }, gfx: applyGfx,
  pause() { if (S.mode === 'play' || S.mode === 'cine') { paused = true; ui.screen('pause'); A.lowpass(380, .1); } }, resume() { paused = false; ui.screen(S.mode === 'cine' ? 'cine' : 'match'); A.lowpass(20000, .1); }, quit() { A.lowpass(20000, .1); toMenu(); },
  rematch() { Edit.stop(); play(lastPlay); }, next() { toMenu(); }, edit: watchEdit, save: saveEdit, skip() { if (S.mode === 'edit') Edit.skip(); else game.skip(); }, touch() { if (M?.after) game.skip(); },
};

// ---------------------------------------------------------------- picture settings
let fpsEl = null, fpsT = 0; function applyGfx({ fps, ...o }) {
  setGfx(o); clearInterval(fpsT); if (!fps) { fpsEl?.remove(); fpsEl = null; return; }
  if (!fpsEl) { fpsEl = document.createElement('div'); fpsEl.className = 'fps'; fpsEl.setAttribute('aria-hidden', 'true'); document.body.append(fpsEl); } const f = () => { fpsEl.hidden = S.mode === 'menu' && menuPages.page !== 'gfx'; fpsEl.textContent = `Кадров: ${gfxInfo().fps}`; }; f(); fpsT = setInterval(f, 500);
}

// ---------------------------------------------------------------- frame loop
let last = performance.now();
function step(rdt, draw = true) {
  const dt = S.mode === 'edit' ? rdt : timeStep(rdt); LIGHT.time.value = (LIGHT.time.value + rdt) % 1000; sunDir.copy(LIGHT.dir.value);
  if (!paused) {
    if (S.mode === 'menu') menuStep(rdt);
    else if (S.mode === 'edit' && M) { if (Edit.on) Edit.update(rdt); else { const h = star(); h.update(rdt, rdt, null, ball); h.ch.carry(rdt); h.ch.palm(-1, ball.pos); h.ch.update(rdt, rdt); ball.update(rdt); } runCam(rdt, dt); }
    else if (M && S.mode !== 'load') { updateMatch(dt, rdt); if (M && !runCam(rdt, dt)) playCam(rdt); }
    if (S.mode !== 'menu') { court.update(S.mode === 'edit' ? rdt : dt); hoop.update(S.mode === 'cine' ? Cine.dt : dt); } updateFx3d(S.mode === 'cine' ? Cine.dt : dt, rdt); updateFx(rdt);
  }
  if (draw) render();
}
function frame(now) { const rdt = Math.min(.05, (now - last) / 1000); last = now; if (!Q.has('manual')) { requestAnimationFrame(frame); adapt(rdt); step(rdt); } } // next frame first: one failed frame must not stop the game
async function boot() {
  oldMeetings(STAGES.filter(q => story.won(q.id)).flatMap(q => q.opp)); initGfx(canvas); ui.init(cb); applyGfx(gfxPrefs()); ui.progress(.05); addEventListener('pointerdown', () => A.unlock(), { capture: true }); addEventListener('touchend', () => A.unlock(), { capture: true });
  await Promise.all(['Dela Gothic One', 'Reggae One'].map(f => document.fonts.load(`40px "${f}"`, 'Аあ1').catch(() => 0))); ui.progress(.2); await loadShared(); ui.tracks?.(A.tracks, A.picked || null); ui.progress(.45); await Promise.all([loadMotion(), loadHuman(prog.hero)]); ui.progress(.95); toMenu(); last = performance.now(); if (Q.has('manual')) noScale.on = true; requestAnimationFrame(frame);
  const idle = window.requestIdleCallback || (f => setTimeout(f, 800)); idle(async () => { for (const r of ROSTER.filter(r => prog.owned(r.id)).slice(0, 5)) { try { await loadHuman(r.id); } catch { } } });
}
if (Q.has('manual') || Q.has('dev')) window.DEV = { arena, ladder, daily, camera, court, tower, setTheme, story, STAGES, lightSpot, gfxInfo, setGfx, adapt, noScale, ballPos: () => ball.pos, TASKS, PO, S, game, get B() { return G_B; }, step, get M() { return M; }, play, Edit, Rec, Cine, ui, A, press, release, flick, watchEdit, toMenu, prog, tap, get menu() { return menu; }, startUlt: p => import('./game.js').then(g => g.startUlt(p)), fx, camBase, setVoid, P };
boot().catch(e => { console.error(e); ui.loadText?.('Не загрузилось. Проверь интернет и открой снова'); });
