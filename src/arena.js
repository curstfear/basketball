// Every court plays differently: ice, speed pads, gates, a wave, lava, wind. Same for both teams; places are mirrored together with the court
import * as THREE from 'three';
import { V, S, clamp, d2, kick, damp, lerp } from './core.js';
import { scene, rand, pick, flash, inkHit } from './gfx.js';
import { burst, ring, pillar, word, crack } from './fx.js';
import { COURT, BALL_R } from './const.js';
import { ball } from './fx.js';
import { ui } from './ui.js';
import { A } from './audio.js';
import { M, B, tip, gain, flowOut } from './game.js';

export const ARENA = {
  kai: { name: 'Чистая игра', text: 'Обычная площадка, без сюрпризов' },
  ren: { name: 'Порывы ветра', text: 'Ветер сносит бойцов, издалека попасть труднее' },
  yuki: { name: 'Лёд', text: 'На льду ноги едут, зато и соперника заносит' },
  kage: { name: 'Ускорители', text: 'Пробеги по стрелкам, и полетишь быстрее' },
  ryuga: { name: 'Врата', text: 'Вошёл в один круг, вышел из другого' },
  sakura: { name: 'Лепестки', text: 'Подбирай светящиеся цветы, они заряжают ульту' },
  beach: { name: 'Прилив', text: 'Волна накрывает полплощадки, в воде бежать тяжело' },
  volcano: { name: 'Гейзеры', text: 'Пол загорелся красным? Уходи, сейчас рванёт' },
  sky: { name: 'Батуты', text: 'Наступи с мячом, и данк достанет издалека' },
  moon: { name: 'Слабое притяжение', text: 'Все прыгают в данк издалека, мяч летает медленнее' },
};
const tv = V(), L = COURT.L, KIND = { ice: 0, pad: 1, gate: 2, lava: 3, jump: 4, bloom: 5 }, COL = { ice: ['#a8e6ff', '#ffffff'], pad: ['#ff2bd6', '#6af6ff'], gate: ['#ff5a2a', '#ffd27a'], gate2: ['#7a5cff', '#d8c8ff'], lava: ['#ff3a12', '#ffd04a'], jump: ['#38c8ff', '#ffffff'], bloom: ['#ff7ab8', '#ffffff'] };
let Z = [], id = null, T = 0, next = 0, wave = null, wind = null, pool = [], used = 0, waveM = null, windM = null, flips = 0;

const VS = 'varying vec2 vP; void main(){ vP=uv*2.-1.; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }';
const FS = `varying vec2 vP; uniform vec3 uA,uB; uniform float uT,uV,uI,uD; uniform int uK;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);} float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
void main(){ float r=length(vP),w=fwidth(r)*1.4,a=atan(vP.y,vP.x); vec3 c=uA; float al=0.;
 if(uK==0){ float e=r+(n(vP*3.+uD)-.5)*.34+(n(vP*7.)-.5)*.1; float in_=1.-smoothstep(.8-w,.8,e); float cr=1.-smoothstep(.0,.035,abs(n(vP*4.+uD*2.)-.5)); float sh=smoothstep(.55,.62,fract((vP.x+vP.y)*.6+n(vP*2.)*.25)); c=mix(mix(vec3(.42,.72,.93),vec3(.78,.93,1.),n(vP*2.5+uD)),vec3(1.),max(cr*.55,sh*.35)); float ed=smoothstep(.70,.8,e)*in_; c=mix(c,vec3(1.),ed); al=in_*(.62+.3*ed); }
 else if(uK==1){ vec2 q=abs(vP); float box=1.-smoothstep(.86-w,.86,max(q.x,q.y)); float ch=fract(vP.y*1.5*uD+q.x*.9*1.5-uT*1.4); float st=smoothstep(.0,.05,ch)*(1.-smoothstep(.42,.47,ch)); float fr=smoothstep(.76,.78,max(q.x,q.y)); c=mix(uA,uB,st); al=box*max(st*.85,max(.22,fr*.95)); c*=1.+uI*.7; }
 else if(uK==2){ float sp=sin(a*3.+log(r+.05)*7.-uT*5.); float in_=1.-smoothstep(.9-w,.9,r); float rim=smoothstep(.74,.78,r)*in_; float arms=smoothstep(.1,.75,sp)*(1.-smoothstep(.72,.8,r)); c=mix(mix(vec3(.04,.02,.09),uA,arms),uB,max(rim,(1.-smoothstep(.0,.2,r)))); al=in_*.95; c*=1.+uI*.5; }
 else if(uK==3){ float in_=1.-smoothstep(.93-w,.93,r); float cr=smoothstep(.36,.62,n(vP*3.4+uT*.25)+.25*n(vP*9.)); float fillr=1.-smoothstep(uV-w*2.,uV,r/.9); float rim=smoothstep(.83,.86,r)*in_; c=mix(vec3(.18,.03,.02),mix(uA,uB,cr),max(fillr*.85,cr*.4)); c=mix(c,uB,rim*(.6+.4*sin(uT*22.*(.4+uV)))); al=in_*(.55+.42*max(fillr,rim)); }
 else if(uK==4){ float in_=1.-smoothstep(.92-w,.92,r); float rr=fract(r*2.4-uT*1.3); float b=smoothstep(.0,.06,rr)*(1.-smoothstep(.4,.46,rr)); float rim=smoothstep(.8,.83,r)*in_; c=mix(uA*.6,uB,max(b*.75,rim)); al=in_*max(.4,max(b*.8,rim)); c*=1.+uI*.8; }
 else { float pet=.52+.34*abs(cos(a*2.5+uT*.7)); float in_=1.-smoothstep(pet-w*2.,pet,r); float hs=1.-smoothstep(.16,.19,r); float glow=pow(max(0.,1.-r),2.)*.7; c=mix(mix(uA,uB,smoothstep(.15,pet,r)*.6),vec3(1.,.85,.3),hs); al=max(in_,glow); c=mix(uA*1.2,c,in_); }
 al*=clamp(uV*8.,0.,1.); if(al<.01) discard; gl_FragColor=vec4(c,al); }`;
const WALL = 'varying vec2 vP; uniform vec3 uA; uniform float uT,uI,uV; void main(){ float y=vP.y*.5+.5,f=.5+.5*sin(vP.x*24.+uT*2.)*sin(vP.x*15.-uT*3.); gl_FragColor=vec4(uA*pow(1.-y,1.8+f*1.4)*(.35+uI*.8)*clamp(uV*8.,0.,1.),1.); }';
function mk() {
  const u = { uT: { value: 0 }, uV: { value: 1 }, uI: { value: 0 }, uD: { value: 1 }, uK: { value: 0 }, uA: { value: new THREE.Color() }, uB: { value: new THREE.Color() } }, g = new THREE.Group();
  const d = new THREE.Mesh(new THREE.PlaneGeometry(2, 2).rotateX(-Math.PI / 2), new THREE.ShaderMaterial({ uniforms: u, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -4, vertexShader: VS, fragmentShader: FS })); d.position.y = .014; d.renderOrder = 1;
  const w = new THREE.Mesh(new THREE.CylinderGeometry(.9, .9, 1, 32, 1, true).translate(0, .5, 0), new THREE.ShaderMaterial({ uniforms: u, transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, vertexShader: VS, fragmentShader: WALL })); w.renderOrder = 3; g.add(d, w); g.visible = false; scene.add(g); return { g, u, w };
}
const add = (k, x, z, r, o = {}) => { const q = { k, x, z, r, t: 0, hit: 0, ...o }; Z.push(q); return q; };
const pair = (k, x, z, r, o) => [add(k, x, z, r, { dir: 1, ...o }), add(k, -x, L - z, r, { dir: -1, ...o })]; // the same thing on both halves
const at = (k, p) => Z.find(q => q.k === k && !q.off && Math.hypot(p.pos.x - q.x, p.pos.z - q.z) < q.r * .92);

export const arena = {
  get id() { return id; }, zones: () => Z, wave: () => wave && wave.x > 7,
  start(court) {
    Z = []; T = 0; wave = wind = null; id = court && ARENA[court] ? court : null; next = rand(4, 6); flips = 0; M.lowG = id === 'moon';
    if (id === 'yuki') { pair('ice', -5.6, 6.2, 2.1, { d: 1 }); pair('ice', 4.6, 9.8, 1.9, { d: 4 }); add('ice', 0, L / 2, 1.7, { d: 7 }); }
    if (id === 'kage') { pair('pad', -5.2, 8.6, 1.15); pair('pad', 5.2, 11, 1.15); }
    if (id === 'ryuga') { const g = (a, b) => { a.to = b; b.to = a; }, [a, a2] = pair('gate', -7.6, 10, 1, {}), [b, b2] = pair('gate', 6.6, 3.4, 1, {}); g(a, b); g(a2, b2); }
    if (id === 'sky') { pair('jump', 0, 8.8, 1.05); pair('jump', -6, 5, 1.05); }
  },
  stop() { Z = []; id = null; wave = wind = null; if (M) M.lowG = false; for (const m of pool) m.g.visible = false; if (waveM) waveM.visible = false; if (windM) windM.visible = false; },
  flip() { for (const q of Z) { q.x = -q.x; q.z = L - q.z; if (q.dir) q.dir = -q.dir; } if (wave) wave.s = -wave.s; if (wind) wind.d = -wind.d; flips ^= 1; },
  steer(p) { // the machine sees the danger too, the better the harder
    if (id === 'volcano') for (const q of Z) if (q.k === 'lava' && !p.busy()) { const x = p.pos.x - q.x, z = p.pos.z - q.z, D = Math.hypot(x, z); if (D < q.r + .3) { q.see ||= {}; q.see[p.n] ??= Math.random() < .25 + M.diff * .42; if (q.see[p.n]) { p.mx = x / (D || 1); p.mz = z / (D || 1); p.sprint = true; } } }
  },
  step(dt) {
    if (!id) return; T += dt; if (T > 1.2) tip('ar_' + id, ARENA[id].name + '. ' + ARENA[id].text); next -= dt;
    const busy = ['fall', 'dunk', 'hang', 'shoot', 'skill', 'grab', 'emote'];
    if (id === 'yuki') for (const p of M.all) if (p.y < .1 && !(p.fly > 0) && at('ice', p)) { if (!(p.slip > 0) && Math.hypot(p.v.x, p.v.z) > 3.5) { burst('snow', p.pos, { n: 7, spd: 2, size: .12, life: .5 }); if (p === M.hero) A.sfx('slip', { v: .35, rate: 1.3 }); } p.slip = .16; }
    if (id === 'kage') for (const p of M.all) { if ((p.padT = (p.padT || 0) - dt) > 0 || busy.includes(p.state)) continue; const q = at('pad', p); if (!q) continue; p.padT = 2.4; q.hit = 1; p.boost = Math.max(p.boost, 1); p.haste = Math.max(p.haste, 1.6); p.wind = Math.min(1, p.wind + .35); p.en = Math.min(1, p.en + .3); const l = Math.hypot(p.v.x, p.v.z) || 1, k = Math.max(1, 8.5 / l); if (l > 1) { p.v.x *= k; p.v.z *= k; } for (let i = 0; i < 4; i++) M.later(i * .06, () => p.ch.ghost(.35, .8)); burst('spark', p.pos, { n: 12, col: COL.pad[0], col2: COL.pad[1], spd: 5, life: .4 }); A.sfx('padGo', { v: p === M.hero ? .9 : .4 }); if (p === M.hero) kick(.2, .02, .08, .8); }
    if (id === 'sky') for (const p of M.all) { if ((p.padT = (p.padT || 0) - dt) > 0 || busy.includes(p.state)) continue; const q = at('jump', p); if (!q) continue; p.padT = 3; q.hit = 1; if (p.has) { p.hop = 1.5; if (p === M.hero) ui.hud.toast('Данк отсюда!', { col: '#6adcff', dur: 1100 }); } else p.haste = Math.max(p.haste, 1.4); ring(tv.set(q.x, .05, q.z), { col: '#fff', r: 2.2, life: .4, axis: 'y', width: .2 }); pillar(tv.set(q.x, 0, q.z), { col: COL.jump[0], r: .6, h: 4, life: .35 }); A.sfx('padJump', { v: p === M.hero ? .9 : .4 }); }
    if (id === 'ryuga') for (const p of M.all) { if ((p.padT = (p.padT || 0) - dt) > 0 || busy.includes(p.state) || p.state === 'steal') continue; const q = at('gate', p); if (!q || q.cd > 0) continue; const to = q.to; p.padT = 2; q.cd = to.cd = .7; q.hit = to.hit = 1; p.ch.ghost(.4, 1); ring(tv.set(p.pos.x, 1, p.pos.z), { col: COL.gate[0], r: 1.6, life: .35, axis: 'cam', width: .3 }); burst('ember', tv.set(p.pos.x, .9, p.pos.z), { n: 18, spd: 5 }); const l = Math.hypot(p.v.x, p.v.z) || 1; p.pos.x = to.x + p.v.x / l * .4; p.pos.z = to.z + p.v.z / l * .4; p.ch.last.copy(p.pos); p.ch.clearGhosts(); if (p.has && B.st === 'held') { p.dribPos(tv); ball.pos.copy(tv); } ring(tv.set(p.pos.x, 1, p.pos.z), { col: COL.gate2[0], r: 1.8, life: .4, axis: 'cam', width: .3 }); burst('ember', tv.set(p.pos.x, .9, p.pos.z), { n: 18, col: COL.gate2[0], col2: COL.gate2[1], spd: 5 }); A.sfx('teleport', { v: p === M.hero ? .8 : .4 }); if (p === M.hero) { flash('#ffd27a', .35); kick(.3, .03, .05, .5); } }
    for (const q of Z) { q.t += dt; if (q.cd > 0) q.cd -= dt; }
    if (id === 'sakura') { if (next < 0 && Z.length < 3) { next = rand(4, 7); add('bloom', rand(-7.5, 7.5), rand(2, 15), .72, { life: 13 }); A.sfx('pluck', { v: .35 }); } for (const q of Z) { if (q.off) continue; const p = M.all.find(p => p.y < 1 && Math.hypot(p.pos.x - q.x, p.pos.z - q.z) < q.r + .25); if (p) { q.off = true; p.wind = p.en = 1; p.tired = false; gain(p, .3); p.skT = Math.max(0, p.skT - 2.5); p.ch.auraK = 1; burst('petal', tv.set(q.x, .6, q.z), { n: 34, col: '#ff9ac8', col2: '#ffffff', spd: 5, life: 1.2 }); ring(tv.set(q.x, .05, q.z), { col: '#ff9ac8', r: 2, life: .45, axis: 'y', width: .2 }); A.sfx(p.team ? 'pluck' : 'coin', { v: .7 }); if (p === M.hero) ui.hud.toast('Силы вернулись', { col: '#ff9ac8', dur: 900 }); } else if (q.t > q.life) q.off = true; } Z = Z.filter(q => !q.off); }
    if (id === 'volcano') {
      if (next < 0) { next = lerp(4.6, 2.4, clamp(M.diff / 1.5)); const n = 1 + (Math.random() < .5) + (M.size > 2); for (let i = 0; i < n; i++) { const p = i ? pick(M.all) : Math.random() < .6 && M.holder || pick(M.all), z = p.pos.z + (i ? rand(-2, 2) : p.v.z * .5); if (z < 1.6 || Z.some(q => Math.hypot(q.x - p.pos.x, q.z - z) < 2)) continue; add('lava', clamp(p.pos.x + (i ? rand(-2, 2) : p.v.x * .5), -9, 9), clamp(z, 1.6, 25), 1.45, { T: 1.35 }); } if (Z.some(q => q.t === 0)) A.sfx('tick', { v: .8, rate: .6 }); }
      for (const q of Z) if (q.t >= q.T && !q.off) { q.off = true; erupt(q); } Z = Z.filter(q => !q.off); }
    if (id === 'beach') {
      if (!wave && next < 0) { wave = { s: Math.random() < .5 ? -1 : 1, t: 0, T: 5.2, x: 0 }; A.sfx('waveIn', { v: .8 }); }
      if (wave) { wave.t += dt; const u = wave.t / wave.T; wave.x = Math.sin(clamp(u) * Math.PI) * (COURT.hw + 2.5); if (u >= 1) { wave = null; next = rand(7, 10); } else for (const p of M.all) if (p.y < .25 && !(p.fly > 0) && inWave(p.pos.x)) { p.cold = Math.max(p.cold, .12); if (Math.random() < dt * 9 && Math.hypot(p.v.x, p.v.z) > 1.5) burst('dust', tv.set(p.pos.x, .1, p.pos.z), { n: 3, col: '#ffffff', col2: '#8fe4ff', spd: 2.4, size: .16 }); } } }
    if (id === 'ren') {
      if (!wind && next < 0) { wind = { d: Math.random() < .5 ? -1 : 1, t: 0, T: rand(4, 5.5), k: 0 }; A.sfx('windIn', { v: .8 }); }
      if (wind) { wind.t += dt; wind.k = clamp(wind.t * 2) * clamp((wind.T - wind.t) * 2); if (wind.t > wind.T) { wind = null; next = rand(6, 9); } else { for (const p of M.all) if (!['dunk', 'hang', 'skill', 'grab'].includes(p.state)) p.pos.x = clamp(p.pos.x + wind.d * wind.k * 1.7 * dt * (p.y > .1 ? 1.5 : 1), -COURT.hw, COURT.hw); if (B.st === 'free') B.v.x += wind.d * wind.k * 5 * dt; } } }
    M.windK = wind ? wind.k : 0;
  },
  draw(rdt, hidden) {
    if (!id && !Z.length) return; used = 0; for (const q of Z) { const m = pool[used] ||= mk(); used++; const c = COL[q.k === 'gate' && q.dir < 0 ? 'gate' : q.k], u = m.u; m.g.visible = !hidden; m.g.position.set(q.x, 0, q.z); m.g.scale.set(q.r / .92, 1, q.r / .92); u.uK.value = KIND[q.k]; u.uA.value.set(c[0]); u.uB.value.set(c[1]); u.uT.value += rdt; q.hit = Math.max(0, q.hit - rdt * 1.6); u.uI.value = q.hit; u.uD.value = q.d ?? q.dir ?? 1; u.uV.value = q.k === 'lava' ? clamp(q.t / q.T, .13, 1) : q.k === 'bloom' ? clamp(Math.min(q.t * 2, (q.life - q.t) * 2), .01, 1) : 1; m.w.visible = q.k !== 'ice'; m.w.scale.y = q.k === 'lava' ? .4 + q.t * .9 : q.k === 'gate' ? 1.9 + q.hit : q.k === 'jump' ? .9 + q.hit * 2.4 : .55 + q.hit; }
    for (let i = used; i < pool.length; i++) pool[i].g.visible = false; drawWave(rdt, hidden); drawWind(rdt, hidden);
  },
};
export const inWave = x => wave && (wave.s < 0 ? x < -COURT.hw + wave.x - 1.2 : x > COURT.hw - wave.x + 1.2);
function erupt(q) {
  A.sfx('burstUp', { v: .9 }); kick(.45, .02, .03, .4); crack(tv.set(q.x, .01, q.z), { r: 1.6, col: '#ff5a1a' }); pillar(tv.set(q.x, 0, q.z), { col: '#ffb03a', r: 1, h: 6, life: .5 }); pillar(tv.set(q.x, 0, q.z), { col: '#ff3a12', r: 1.4, h: 4, life: .6 }); burst('ember', tv.set(q.x, .3, q.z), { n: 46, spd: 10, life: 1, dir: [0, 1, 0], spread: .5 }); burst('smoke', tv.set(q.x, .3, q.z), { n: 10, col: '#4a2018', col2: '#1a0c08', spd: 2.4, size: .8 });
  for (const p of M.all) { if (['fall', 'dunk', 'hang', 'skill', 'grab'].includes(p.state) || p.y > .5 || p.lift > .3 || p.fly > 0 || Math.hypot(p.pos.x - q.x, p.pos.z - q.z) > q.r + .15) continue; const x = (p.pos.x - q.x) || .1, z = (p.pos.z - q.z) || .1, l = Math.hypot(x, z); if (p.has) { p.has = false; M.holder = null; B.st = 'free'; B.who = null; B.hit = true; B.dead = false; B.t = 0; B.block = .3; S.loose = true; B.v.set(rand(-2, 2), 5.5, rand(-2, 2)); ui.hud.ring(null); M.press = null; } flowOut(p, true); p.set('fall', .06); p.v.set(x / l * 3, 0, z / l * 3); A.sfx('slip', { v: .8 }); if (p === M.hero) { kick(.9, .04, .06, .8); inkHit('#ff5a1a'); } }
}
function drawWave(rdt, hidden) {
  if (!wave) { if (waveM) waveM.visible = false; return; }
  if (!waveM) { const g = new THREE.PlaneGeometry(1, 1, 40, 24).rotateX(-Math.PI / 2).translate(-.5, 0, 0); waveM = new THREE.Mesh(g, new THREE.ShaderMaterial({ uniforms: { uT: { value: 0 } }, transparent: true, depthWrite: false, side: THREE.DoubleSide, vertexShader: 'varying vec2 vU; varying float vH; uniform float uT; void main(){ vU=uv; vec3 p=position; float e=uv.x; float ed=.03*sin(uv.y*21.+uT*2.)+.02*sin(uv.y*47.-uT*3.); p.x+=ed*e; vH=smoothstep(.80,.95,e)*(1.-smoothstep(.965,1.,e)); p.y=.06+vH*(.42+.1*sin(uv.y*17.+uT*4.))+.025*sin(uv.x*30.+uv.y*20.-uT*5.); gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.); }',
    fragmentShader: 'varying vec2 vU; varying float vH; uniform float uT; float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);} float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);} void main(){ vec2 q=vec2(vU.x*9.,vU.y*22.); float net=1.-smoothstep(.02,.10,abs(n(q+uT*.5)-n(q*1.7-uT*.35))); vec3 c=mix(vec3(.0,.10,.20),vec3(.02,.42,.46),n(q*.6+uT*.3)*.8+vH*.6); float foam=clamp(net*.35*smoothstep(.1,.9,vU.x)+smoothstep(.915,.965,vU.x+.045*n(q*3.+uT)),0.,1.); c=mix(c,vec3(.86,.95,1.),foam); float al=mix(.62,.95,foam)*smoothstep(1.,.985,vU.x); gl_FragColor=vec4(c,al); }' })); waveM.renderOrder = 2; waveM.frustumCulled = false; scene.add(waveM); }
  waveM.visible = !hidden; waveM.material.uniforms.uT.value += rdt; const w = COURT.hw * 2 + 6; waveM.scale.set(w, 1, L + 9); waveM.rotation.y = wave.s < 0 ? 0 : Math.PI; waveM.position.set(wave.s * (COURT.hw - wave.x), 0, L / 2);
}
function drawWind(rdt, hidden) {
  if (!wind) { if (windM) windM.visible = false; return; }
  if (!windM) { const n = 90, g = new THREE.InstancedBufferGeometry(), b = new THREE.PlaneGeometry(1, 1); g.index = b.index; g.attributes.position = b.attributes.position; g.attributes.uv = b.attributes.uv; g.setAttribute('aS', new THREE.InstancedBufferAttribute(new Float32Array(n * 4).map(() => Math.random()), 4)); g.instanceCount = n;
    windM = new THREE.Mesh(g, new THREE.ShaderMaterial({ uniforms: { uT: { value: 0 }, uK: { value: 0 }, uD: { value: 1 } }, transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, vertexShader: 'attribute vec4 aS; varying vec2 vU; varying float vA; uniform float uT,uD; void main(){ vU=uv; float u=fract(aS.x+uT*(.45+aS.w*.4)); float l=1.2+aS.y*2.6; vec3 p=vec3((u*2.-1.)*15.*uD+position.x*l,.25+aS.y*aS.y*3.6+.18*sin(u*9.+aS.z*6.)+position.y*.022,aS.z*32.-3.); vA=sin(u*3.1416); gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }', fragmentShader: 'varying vec2 vU; varying float vA; uniform float uK; void main(){ gl_FragColor=vec4(vec3(.8,.9,1.)*sin(vU.x*3.1416)*vA*uK*.55,1.); }' })); windM.frustumCulled = false; windM.renderOrder = 8; scene.add(windM); }
  const u = windM.material.uniforms; windM.visible = !hidden; u.uT.value += rdt; u.uK.value = wind.k; u.uD.value = wind.d;
}
