// The hot spot: a burning circle on the floor. A basket started from inside of it is worth more, for either team
import * as THREE from 'three';
import { S, V, clamp, kick } from './core.js';
import { scene, rand, inkHit, flash } from './gfx.js';
import { burst, ring, pillar, word, sfxText, crack } from './fx.js';
import { COURT } from './const.js';
import { ui } from './ui.js';
import { A } from './audio.js';
import { M, B, tip, style } from './game.js';

export const SPOT_R = 1.3; const tv = V(), COL = { 2: ['#ff9a1a', '#ffe27a'], 3: ['#ff2a3d', '#ffb0a0'] };
let G = null;
function build() {
  const g = new THREE.Group(), u = { uT: { value: 0 }, uK: { value: 1 }, uA: { value: new THREE.Color() }, uB: { value: new THREE.Color() }, uP: { value: 0 }, uI: { value: 0 } };
  const disc = new THREE.Mesh(new THREE.PlaneGeometry(2, 2).rotateX(-Math.PI / 2), new THREE.ShaderMaterial({ uniforms: u, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -6, vertexShader: 'varying vec2 vP; void main(){ vP=uv*2.-1.; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }',
    fragmentShader: `varying vec2 vP; uniform vec3 uA,uB; uniform float uT,uK,uP,uI; void main(){ float r=length(vP),a=atan(vP.x,-vP.y)/6.28318+.5,w=fwidth(r)*1.3; float band=smoothstep(.80-w,.80,r)*(1.-smoothstep(.93,.93+w,r)); float left=step(a,uK); float dash=step(.42,fract((a+uT*.06)*26.)); float inn=smoothstep(.70-w,.70,r)*(1.-smoothstep(.75,.75+w,r))*dash;
 float wave=pow(.5+.5*sin(r*11.-uT*5.),3.)*(1.-smoothstep(.62,.78,r))*.42; float fill=(1.-smoothstep(.76,.8,r))*(.26+.24*uP+.3*uI); float al=max(max(band*mix(.32,1.,left),inn*.85),fill+wave); vec3 c=mix(uA,uB,max(band*left*(.35+.65*uP),wave)); if(al<.01) discard; gl_FragColor=vec4(c*(1.+uI*.35),al); }` }));
  disc.scale.setScalar(SPOT_R / .93); disc.position.y = .02; disc.renderOrder = 1;
  const wall = new THREE.Mesh(new THREE.CylinderGeometry(SPOT_R, SPOT_R, 1, 40, 1, true).translate(0, .5, 0), new THREE.ShaderMaterial({ uniforms: u, transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, vertexShader: 'varying vec2 vU; varying vec3 vN,vV; void main(){ vU=uv; vN=mat3(modelMatrix)*vec3(normal.x,0.,normal.z); vec4 w=modelMatrix*vec4(position,1.); vV=cameraPosition-w.xyz; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }',
    fragmentShader: 'varying vec2 vU; varying vec3 vN,vV; uniform vec3 uA; uniform float uT,uI; void main(){ float e=abs(dot(normalize(vN.xz),normalize(vV.xz))); e=smoothstep(.0,.62,e); float f=.5+.5*sin(vU.x*50.+uT*2.)*sin(vU.x*31.-uT*3.1),k=pow(1.-vU.y,1.6+f*1.6); gl_FragColor=vec4(uA*k*e*(.55+uI*.5),1.); }' })); wall.scale.y = 1.15; wall.renderOrder = 3;
  const tex = n => { const c = document.createElement('canvas'); c.width = 256; c.height = 160; const x = c.getContext('2d'); x.font = '118px "Dela Gothic One"'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.lineJoin = 'round'; x.lineWidth = 30; x.strokeStyle = '#1a0a06'; x.strokeText('+' + n, 128, 84); x.fillStyle = n > 2 ? '#ff4a50' : '#ffc02a'; x.fillText('+' + n, 128, 84); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; };
  const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex(2), transparent: true, depthWrite: false })), T = { 2: sp.material.map, 3: tex(3) }; sp.scale.set(1.15, .72, 1); sp.renderOrder = 5; g.add(disc, wall, sp); g.visible = false; scene.add(g); return { g, u, sp, wall, T };
}
const show = s => { G ||= build(); const [a, b] = COL[s.pts]; G.u.uA.value.set(a); G.u.uB.value.set(b); G.sp.material.map = G.T[s.pts]; G.g.position.set(s.x, 0, s.z); G.g.visible = true; };
export const spotOff = () => { if (G) G.g.visible = false; if (M) { M.spot = null; M.spotIn = M.cfg.hot ? 1.2 : rand(8, 13); } };
export const inSpot = p => { const s = M?.spot; return s && !s.done && Math.hypot(p.pos.x - s.x, p.pos.z - s.z) < SPOT_R + .12 ? s : null; };
export function lightSpot(pts) { // somewhere a shot can be taken from, never where somebody is standing now
  const gap = Math.abs(M.score[0] - M.score[1]); pts ||= !M.rd && gap >= 5 && Math.random() < .6 ? 3 : 2; let x = 0, z = 6; for (let i = 0; i < 12; i++) { const a = rand(-1.3, 1.3), r = Math.random() < .35 ? rand(COURT.arc + .5, COURT.arc + 1.3) : rand(3.6, 6); x = clamp(Math.sin(a) * r, -COURT.hw + 1.5, COURT.hw - 1.5); z = Math.max(1.3, Math.cos(a) * r); if (M.all.every(p => Math.hypot(p.pos.x - x, p.pos.z - z) > 2)) break; }
  const s = M.spot = { x, z, pts, T: M.cfg.hot ? 20 : 14, t: 0, done: false }; show(s); const c = COL[pts]; A.sfx('spotOn', { v: .9 }); ring(tv.set(x, .04, z), { col: c[0], r: 3, life: .6, axis: 'y', width: .2 }); pillar(tv.set(x, 0, z), { col: c[1], r: .7, h: 7, life: .7 }); burst('ember', tv.set(x, .2, z), { n: 18, col: c[0], col2: c[1], spd: 4, life: .8 }); word(pts > 2 ? 'КРАСНАЯ ТОЧКА +3' : 'ГОРЯЧАЯ ТОЧКА +2', { font: 'dela', size: .4, y: .5, col: c[1], stroke: '#2a0c06', dur: .9, anim: 'zoom' }); tip('spot', `Забей из горящего круга, и к броску прибавят ${pts} очка`);
}
export function stepSpot(dt) { // while the ball is live
  if (M.over || M.rd?.ending) return; const s = M.spot; if (!s) { M.spotIn = (M.spotIn ?? (M.cfg.hot ? 1.5 : rand(5, 8))) - dt; if (M.spotIn <= 0 && !['shot', 'net'].includes(B.st)) lightSpot(); return; }
  s.t += dt; if (s.t >= s.T && !M.all.some(p => p.spot === s && ['shoot', 'dunk'].includes(p.state)) && !['shot', 'net'].includes(B.st)) { A.sfx('flowOut', { v: .4 }); burst('smoke', tv.set(s.x, .1, s.z), { n: 8, col: '#5a3020', col2: '#201410', spd: 1, size: .5 }); spotOff(); }
}
// the shot has begun: does it count?
export function takeSpot(p) { const s = inSpot(p); p.spot = s; if (!s) return; const c = COL[s.pts]; s.hit = 1; ring(tv.set(s.x, .05, s.z), { col: c[1], r: 2, life: .35, axis: 'y', width: .2 }); burst('ember', tv.set(p.pos.x, .3, p.pos.z), { n: 16, col: c[0], col2: c[1], spd: 5, life: .6 }); p.ch.auraK = 1.2; A.sfx('spotIn', { v: .8 }); }
export function paySpot(p) { // the basket is good: how much is on top
  const s = p.spot; p.spot = null; if (!s || s !== M.spot || s.done) return 0; s.done = true; const c = COL[s.pts], mine = p.team === 0; p.stat.hot = (p.stat.hot || 0) + 1; M.later(.28, () => { A.sfx('spotHit', { v: mine ? 1 : .8 }); inkHit(c[0]); flash(c[0], .35); kick(.8, .04, .1, .8); word((mine ? 'ГОРЯЧО +' : 'ОН ЗАБРАЛ +') + s.pts, { font: 'dela', size: .7, y: .14, rot: .05, col: c[1], stroke: '#2a0c06', dur: 1.1, anim: 'slam' }); sfxText('ボワッ', { col: c[0], side: -1 }); crack(tv.set(s.x, .01, s.z), { r: 1.7, col: c[0] }); burst('ember', tv.set(s.x, .2, s.z), { n: 40, col: c[0], col2: c[1], spd: 8, life: 1 }); pillar(tv.set(s.x, 0, s.z), { col: c[1], r: 1, h: 8, life: .6 }); }); if (mine) style(200, 'ГОРЯЧО', p); M.later(.6, () => { if (M.spot === s) spotOff(); }); return s.pts;
}
export function drawSpot(rdt, hidden) {
  if (!G) return; const s = M?.spot; if (!s) { G.g.visible = false; return; } G.g.visible = !hidden; if (hidden) return; const u = G.u; u.uT.value += rdt; u.uK.value = clamp(1 - s.t / s.T); const low = s.T - s.t < 3.5; u.uP.value = .5 + .5 * Math.sin(u.uT.value * (low ? 14 : 5)); const on = M.all.some(p => p.has && inSpot(p)) || s.hit > 0; s.hit = Math.max(0, (s.hit || 0) - rdt); u.uI.value += ((on ? 1 : 0) - u.uI.value) * Math.min(1, rdt * 10); const k = Math.min(1, s.t * 4 + .01); G.g.scale.setScalar(k * (s.done ? 1.15 : 1)); G.sp.position.set(0, 2.35 + Math.sin(u.uT.value * 3) * .08, 0); G.wall.scale.y = 1.15 + u.uI.value * .9;
}
