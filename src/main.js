import { S, V, timeStep, runCam, shot, camSet, fit, fx, clamp, lerp, damp, camBase } from './core.js';
import { initGfx, render, updateFx, setVoid, adapt, camera, flash, noScale, post, resize } from './gfx.js';
import { Char, LIGHT, loadHuman, loadShared } from './char.js';
import * as PO from './poses.js';
import { ROSTER, byId } from './roster.js';
import { ball, updateFx3d, clearFx, burst } from './fx.js';
import { hoop, court, setTheme } from './court.js';
import { A } from './audio.js';
import { ui, ladder, markWin, nextRival, isUnlocked, store, releaseAll } from './ui.js';
import { B as G_B, M, startMatch, endMatch, updateMatch, playCam, press, release, flick } from './game.js';
import { Cine } from './cine.js';
import { Edit, recordEdit, Rec } from './edit.js';

const canvas = document.getElementById('c'), Q = new URLSearchParams(location.search);
let paused = false, menu = null, lastRes = null, lastPlay = null, video = null, theme = null;

// ---------------------------------------------------------------- menu stage
async function showHero(id, dir = 1, locked = false) {
  if (menu && menu.id === id && menu.ch) return; const tok = (menu = { id, ch: menu?.ch, old: null, t: 0, dir, locked, spin: 0, tw: 0 }); await loadHuman(id); if (menu !== tok) return; tok.ch?.dispose(); tok.ch = null; const spec = byId(id), c = tok.ch = new Char(spec); tok.t = 0; c.pose.set(PO.menuA); tok.from = c.pose.slice(); tok.pose = PO.menuA; tok.next = 3.2; c.yaw = 0; c.face(0); if (locked) c.sil(1, spec.ink); c.solve(); clearFx(); setVoid(2, '#ffffff', spec.voidB, spec.voidA, .28); if (S.mode === 'menu') { flash('#fff', .5); fx.tear = .06; }
}
function toMenu() { Edit.stop(); endMatch(); paused = false; S.mode = 'menu'; S.cam = null; hoop.visible = false; ball.visible = true; ball.setGlow(null, 0); fx.barsTo = 0; fx.linesHold = 0; const id = ui.hero || store.get('hero', 'ren') || 'ren'; if (menu) menu.id = null; showHero(id, 1, !isUnlocked(id)); ui.screen('menu'); A.music('menu', { fade: .6 }); }
const buf = PO.idle.slice();
function menuStep(dt) {
  const m = menu, c = m?.ch; if (!c) return; m.t += dt; m.next -= dt; m.tw += dt; if (m.next < 0) { m.from = c.pose.slice(); m.pose = PO[({ ren: ['menuA', 'flexUp', 'point'], yuki: ['menuA', 'cross', 'skyHold'], kai: ['menuA', 'crouchPow', 'point'], kage: ['menuA', 'cross', 'palmFwd'], ryuga: ['menuA', 'cross', 'roar'] })[m.id][(m.k = (m.k || 0) + 1) % 3]]; m.tw = 0; m.next = 3.6; }
  const b = Math.sin(m.t * 2.2) * .012; buf.set(m.pose); buf[0] += b; buf[9] -= b * 2; buf[16] += b; buf[24] += b; const u = clamp(m.tw / .35); PO.mixPose(c.pose, m.from, buf, PO.E.back(u) > 1 ? 1 : PO.E.back(u)); m.spin = damp(m.spin, 0, 5, dt); c.yaw = damp(c.yaw, .12 + m.spin, 10, dt); const inn = PO.E.out3(clamp(m.t / .4)); c.pos.set((1 - inn) * m.dir * 2.2, 0, 0); c.solve(); c.update(dt, dt); c.palm(-1, ball.pos); ball.spin.set(0, 7, 0); ball.visible = !m.locked; ball.update(dt);
  const p = innerWidth < innerHeight; if (p) camSet(V(.0, 1.02, 5.2), V(0, .72, 0), 40, -.035); else camSet(V(1.35, 1.0, 4.2), V(1.15, .98, 0), 36, -.035);
}

// ---------------------------------------------------------------- flow
async function play(hid, rid) {
  A.unlock(); lastPlay = [hid, rid]; const rung = Math.max(0, ROSTER.filter(r => r.id !== hid && r.id !== 'ryuga').findIndex(r => r.id === rid)); const boss = rid === 'ryuga'; ui.screen('load'); ui.progress(.1); S.mode = 'load'; A.music(null, { fade: .3 });
  await loadHuman(hid); ui.progress(.45); await loadHuman(rid); ui.progress(.75); menu?.ch?.dispose(); if (menu) menu.ch = null; menu = null; Edit.stop(); setVoid(null); await new Promise(r => setTimeout(r, 30)); if (theme !== rid) { await setTheme(rid); theme = rid; } hoop.visible = true; ui.progress(1);
  ui.screen('cine'); startMatch(byId(hid), byId(rid), boss ? 4 : rung); M.onEnd = win => { lastRes = { win }; if (win) { const had = isUnlocked('ryuga'); markWin(hid, rid); lastRes.unlocked = !had && isUnlocked('ryuga'); } finishScreen(); }; S.camJump = true; A.music(boss ? 'boss' : 'match', { fade: .1 });
}
function finishScreen() { const s = M.hero.stat, w = lastRes.win, nx = nextRival(M.hero.spec.id); ui.screen('result', { win: w, score: M.score.slice(), hero: M.hero.spec.id, rival: M.rival.spec.id, unlocked: lastRes.unlocked, next: nx, edit: Rec.count() > 0, stats: [{ label: 'Данки', value: s.dunk }, { label: 'Трёхочковые', value: s.three }, { label: 'Идеальные', value: s.perfect }, { label: 'Щиколотки', value: s.ankle }, { label: 'Блоки', value: s.block }, { label: 'Отборы', value: s.steal }] }); }
function toResult() { S.mode = 'result'; const { hero: h, rival: r } = M; h.place(0, 3.2, 0); r.place(1.5, 1.6, .3); h.act(lastRes.win ? PO.flexUp : PO.sad); r.act(lastRes.win ? PO.sad : PO.cross); ball.visible = false; shot(t => camSet(V(Math.sin(t * .35 - .4) * 3.1 * fit(), .75, 3.2 + Math.cos(t * .35 - .4) * 3.1 * fit()), V(0, 1.45, 3.2), 48, -.05)); finishScreen(); A.music(M.rival.spec.id === 'ryuga' ? 'boss' : 'match', { fade: .4, v: .7 }); }
const canSave = !!(window.MediaRecorder && canvas.captureStream);
function watchEdit() { if (!M || !Rec.count()) return; video = null; ui.screen('edit', { canSave }); ui.editState('play', { canSave }); Edit.start(M.hero, M.rival, lastRes?.win, () => { ui.editState('done', { canSave }); holdLast(); }); }
function holdLast() { S.mode = 'edit'; const h = M.hero, s = h.spec; h.ch.visible = true; M.rival.ch.visible = false; h.act(PO.flexUp, { hold: true }); hoop.visible = false; setVoid(2, '#ffffff', s.voidB, s.voidA, .25); shot(t => camSet(V(.38, .75, 4 + 2.9 * fit()), V(0, 1.12, 4), 46, -.06)); }
async function saveEdit() {
  if (video) { try { if (navigator.canShare?.({ files: [video] })) await navigator.share({ files: [video], title: 'Данк' }); else { const a = document.createElement('a'); a.href = URL.createObjectURL(video); a.download = video.name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 6e4); } } catch (e) { } return; }
  try { const len = 11; let t0 = performance.now(), iv = setInterval(() => ui.editState('rec', { k: Math.min(.98, (performance.now() - t0) / 1000 / Edit.length) }), 200); ui.editState('rec', { k: 0 }); const f = await recordEdit(canvas, M.hero, M.rival, lastRes?.win); clearInterval(iv); if (!M) return; video = f; holdLast(); ui.editState('ready', { canSave }); } catch (e) { console.warn(e); ui.editState('done', { canSave: false }); ui.hud.toast('Этот браузер не умеет писать видео', { col: '#ffd400' }); }
}
const cb = {
  hero(id, o = {}) { showHero(id, o.dir || 1, o.locked); A.sfx('select'); }, drag(px) { if (menu) menu.spin = px * .012; }, sfx(n) { A.sfx(n); }, play, press, release, flick, mute(b) { A.setMuted(b); },
  pause() { if (S.mode === 'play' || S.mode === 'cine') { paused = true; ui.screen('pause'); A.lowpass(380, .1); } }, resume() { paused = false; ui.screen(S.mode === 'cine' ? 'cine' : 'match'); A.lowpass(20000, .1); }, quit() { A.lowpass(20000, .1); toMenu(); },
  rematch() { play(...lastPlay); }, next() { const n = nextRival(lastPlay[0]); Edit.stop(); n ? play(lastPlay[0], n) : toMenu(); }, edit: watchEdit, save: saveEdit, skip() { if (S.mode === 'edit') Edit.skip(); else if (S.mode === 'cine') Cine.tap(); },
};

// ---------------------------------------------------------------- frame loop
let last = performance.now();
function step(rdt, draw = true) {
  const dt = S.mode === 'edit' ? rdt : timeStep(rdt); LIGHT.time.value = (LIGHT.time.value + rdt) % 1000;
  if (!paused) {
    if (S.mode === 'menu') menuStep(rdt);
    else if (S.mode === 'edit' && M) { if (Edit.on) Edit.update(rdt); else { const h = M.hero; h.update(rdt, rdt, M.rival, ball); h.ch.palm(-1, ball.pos); h.ch.update(rdt, rdt); ball.update(rdt); } runCam(rdt, dt); }
    else if (M && S.mode !== 'load') { updateMatch(dt, rdt); if (M && !runCam(rdt, dt)) playCam(rdt); }
    if (S.mode !== 'menu') { court.update(S.mode === 'edit' ? rdt : dt); hoop.update(S.mode === 'cine' ? Cine.dt : dt); } updateFx3d(S.mode === 'cine' ? Cine.dt : dt, rdt); updateFx(rdt);
  }
  if (draw) render();
}
function frame(now) { const rdt = Math.min(.05, (now - last) / 1000); last = now; if (!Q.has('manual')) { adapt(rdt); step(rdt); requestAnimationFrame(frame); } }
async function boot() {
  initGfx(canvas); ui.init(cb); ui.progress(.05); addEventListener('pointerdown', () => A.unlock(), { capture: true }); addEventListener('touchend', () => A.unlock(), { capture: true });
  await Promise.all(['Dela Gothic One', 'Reggae One'].map(f => document.fonts.load(`40px "${f}"`, 'Аあ1').catch(() => 0))); ui.progress(.2); await loadShared(); ui.progress(.45); let id = ui.hero || 'ren'; await loadHuman(id); ui.progress(.95); toMenu(); last = performance.now(); if (Q.has('manual')) noScale.on = true; requestAnimationFrame(frame);
  const idle = window.requestIdleCallback || (f => setTimeout(f, 800)); idle(async () => { for (const r of ROSTER) { try { await loadHuman(r.id); } catch { } } });
}
if (Q.has('manual') || Q.has('dev')) window.DEV = { S, get B() { return G_B; }, step, get M() { return M; }, play, Edit, Rec, Cine, ui, A, press, release, flick, watchEdit, toMenu, get menu() { return menu; }, startUlt: p => import('./game.js').then(g => g.startUlt(p)), fx, camBase, setVoid };
boot().catch(e => { console.error(e); ui.loadText?.('Не загрузилось. Проверь интернет и открой снова'); });
