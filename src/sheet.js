// dev only: character sheet
import * as THREE from 'three'; import * as G from './gfx.js'; import { Char } from './char.js'; import * as PO from './poses.js'; import { ROSTER } from './roster.js';
await Promise.all(["Dela Gothic One","Reggae One"].map(f=>document.fonts.load("40px \""+f+"\"","1Аア")));
const cv = document.createElement('canvas'); document.body.append(cv); document.body.style.margin = 0; G.initGfx(cv); G.noScale.on = true;
const q = new URLSearchParams(location.search), ids = (q.get('c') || 'ren,yuki,kai,kage,ryuga').split(','), poses = (q.get('p') || 'menuA').split(','), yaw = +(q.get('y') || 0);
const list = []; let n = 0; for (const p of poses) for (const id of ids) list.push([id, p]); const cols = +(q.get('n') || list.length), sx = +(q.get('sx') || 1.1), sy = 2.3;
for (const [id, p] of list) { const c = new Char(ROSTER.find(r => r.id === id)); const [nm, t] = p.split('@'); if (t) { PO.sample(PO.C[nm], +t, c.pose); } else c.pose.set(PO[nm]); c.pos.set(((n % cols) - (cols - 1) / 2) * sx, -((n / cols) | 0) * sy, 0); c.yaw = yaw; c.face(+(q.get('f') || 0)); c.auraTo = c.auraK = +(q.get('a') || 0); c.meshes.shadow.visible = false; c.solve(); c.update(.016, .016); n++; }
G.setVoid(2, '#f2f2f2', '#ffd400', '#ff5a1f'); const rows = Math.ceil(n / cols), look = +(q.get('ly') || (1 - (rows - 1) * sy / 2)), dist = +(q.get('d') || 5), lx = +(q.get('lx') || 0);
G.camBase.pos.set(lx, look, dist); G.camBase.look.set(lx, look, 0); G.camBase.fov = +(q.get('fov') || 35); G.updateFx(0.01); G.render(); G.render(); window.ready = 1;
