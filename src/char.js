// Cel-shaded realistic fighter: loads the prebuilt body (tools/humans.py), solves poses with IK, draws outline, aura, ghosts, shadow, cloth tails
import * as THREE from 'three';
import { gunzipSync } from 'fflate';
import { outdoors, dim, FAR as MIR, scene, V, canvasTex, clamp, lerp, smooth } from './gfx.js';
import { byId } from './roster.js';
import { Flow } from './flow.js';
import { Regalia, SKY } from './regalia.js';

export const HIPS = 0, SPINE = 1, CHEST = 2, HEAD = 3, UAL = 4, FAL = 5, HAL = 6, UAR = 7, FAR = 8, HAR = 9, THL = 10, SHL = 11, FTL = 12, THR = 13, SHR = 14, FTR = 15,
  NECK = 16, CLL = 17, CLR = 18, F1L = 19, F2L = 20, F1R = 21, F2R = 22, TOL = 23, TOR = 24, TWL = 25, TWR = 26, NB = 27;
export const ARM = .56;

// ---------- pose vectors ----------
const LAY = { hy: [0, 1], hx: [1, 1], hz: [2, 1], hr: [3, 3], sp: [6, 3], ch: [9, 3], hd: [12, 3], lh: [15, 3], le: [18, 3], lb: [21, 1], lt: [22, 1], rh: [23, 3], re: [26, 3], rb: [29, 1], rt: [30, 1], lf: [31, 3], lp: [34, 1], lk: [35, 3], rf: [38, 3], rp: [41, 1], rk: [42, 3] };
export const PN = 45;
const BASE = { hy: -.05, hx: 0, hz: 0, hr: [0, 0, 0], sp: [.06, 0, 0], ch: [.04, 0, 0], hd: [-.06, 0, 0], lh: [.28, -.86, .2], le: [.5, -.2, -1], lb: .1, lt: 1.5, rh: [.28, -.86, .2], re: [.5, -.2, -1], rb: .1, rt: 1.5, lf: [.14, 0, .03], lp: 0, lk: [.25, 0, 1], rf: [.14, 0, -.05], rp: 0, rk: [.25, 0, 1] };
export function P(o = {}, from = null) {
  const a = new Float32Array(PN);
  if (from) a.set(from); else for (const k in BASE) put(a, k, BASE[k]);
  for (const k in o) put(a, k, o[k]); return a;
}
function put(a, k, v) { const [i, n] = LAY[k]; if (n === 1) a[i] = v; else for (let j = 0; j < 3; j++) a[i + j] = v[j]; }
export function mirror(p) {
  const o = new Float32Array(p), sw = (a, b, n) => { for (let i = 0; i < n; i++) { o[a + i] = p[b + i]; o[b + i] = p[a + i]; } };
  o[1] = -p[1]; for (const k of [3, 6, 9, 12]) { o[k + 1] = -p[k + 1]; o[k + 2] = -p[k + 2]; }
  sw(15, 23, 8); sw(31, 38, 7); return o;
}
function sph(o, a, b, t, i) { // blend hand targets around the shoulder
  const la = Math.hypot(a[i], a[i + 1], a[i + 2]) || 1e-4, lb = Math.hypot(b[i], b[i + 1], b[i + 2]) || 1e-4;
  let x = lerp(a[i] / la, b[i] / lb, t), y = lerp(a[i + 1] / la, b[i + 1] / lb, t), z = lerp(a[i + 2] / la, b[i + 2] / lb, t);
  const l = Math.hypot(x, y, z); if (l < .25) { x += .35; z += .1; } const k = lerp(la, lb, t) / Math.hypot(x, y, z); o[i] = x * k; o[i + 1] = y * k; o[i + 2] = z * k;
}
const _tmp = new Float32Array(PN);
export function mixPose(out, a, b, t) {
  if (t <= 0) { if (out !== a) out.set(a); return out; } if (t >= 1) { if (out !== b) out.set(b); return out; }
  for (let i = 0; i < PN; i++) _tmp[i] = a[i] + (b[i] - a[i]) * t; sph(_tmp, a, b, t, 15); sph(_tmp, a, b, t, 23); out.set(_tmp); return out;
}

// ---------- assets ----------
const tex = (url, o = {}) => new Promise((ok, no) => { const im = new Image(); im.onload = () => { const t = new THREE.Texture(im); t.colorSpace = THREE.NoColorSpace; t.anisotropy = o.aniso || 4; t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter; t.needsUpdate = true; ok(t); }; im.onerror = () => no(new Error('texture ' + url)); im.src = url; });
let sharedP = null; export const shared = {};
export function loadShared() { return sharedP || (sharedP = Promise.all([['cloth', 'assets/cloth.jpg'], ['shoe', 'assets/shoe.jpg'], ['eye', 'assets/eye.jpg'], ['cards', 'assets/cards.png']].map(async ([k, u]) => { shared[k] = await tex(u); })).then(() => shared)); }
const humans = {}, pending = {}, used = new Map(); let clock = 0; // used: when a fighter was last on stage
// a phone does not have room for everybody at once: beyond ten, those not on stage for the longest time leave (their files stay in the offline cache)
function evict() {
  const ids = Object.keys(humans).filter(k => k !== 'my'); if (ids.length <= 10) return; const busy = new Set([...live].map(c => c.h)); if (humans.my) busy.add(humans.my);
  ids.sort((a, b) => (used.get(a) || 0) - (used.get(b) || 0)); let n = ids.length; for (const k of ids) { if (n <= 10) break; const h = humans[k]; if (busy.has(h) || clock - (used.get(k) || 0) < 10) continue; delete humans[k]; delete pending[k]; n--; if (!Object.values(humans).includes(h)) { for (const g of [h.geo, h.geo1, h.cards]) g?.dispose(); h.skin.dispose(); } }
}
const live = new Set();
async function grab(url, onp) {
  const r = await fetch(url); if (!r.ok) throw new Error(url + ' ' + r.status); const total = +r.headers.get('content-length') || 0;
  if (!r.body || !onp || !total) return new Uint8Array(await r.arrayBuffer());
  const rd = r.body.getReader(), ch = []; let n = 0; for (; ;) { const { done, value } = await rd.read(); if (done) break; ch.push(value); n += value.length; onp(Math.min(1, n / total)); }
  const o = new Uint8Array(n); let k = 0; for (const c of ch) { o.set(c, k); k += c.length; } return o;
}
// Loads both LODs. While a fighter has no mesh of its own yet, the stand-in named by spec.body is used.
export function loadHuman(id, onProgress) {
  if (id === 'my') return loadHuman(byId(id).body, onProgress).then(h => humans.my = h);
  used.set(id, ++clock); if (humans[id]) { onProgress?.(1); return Promise.resolve(humans[id]); }
  return pending[id] || (pending[id] = Promise.all([grab(`assets/${id}.bin`, onProgress && (k => onProgress(k * .9))), tex(`assets/${id}_skin.jpg`), loadShared()]).then(([z, skin]) => {
    if (z[0] === 0x1f && z[1] === 0x8b) z = gunzipSync(z); // some hosts already decode it
    const b = z.buffer.byteLength === z.length && z.byteOffset === 0 ? z.buffer : z.slice().buffer, hl = new DataView(b).getUint32(0, true), m = JSON.parse(new TextDecoder().decode(new Uint8Array(b, 4, hl))); let o = 4 + hl;
    const take = (T, c) => { const a = new T(b, o, c); o += Math.ceil(a.byteLength / 4) * 4; return a; };
    const geom = q => {
      const n = q.n, g = new THREE.BufferGeometry(), at = (k, T, s, norm) => g.setAttribute(k, new THREE.BufferAttribute(take(T, n * s), s, norm));
      at('position', Uint16Array, 4, true); at('normal', Int8Array, 4, true); at('uv', Uint16Array, 2, true); at('skinIndex', Uint8Array, 4, false); at('skinWeight', Uint8Array, 4, true); at('aMisc', Uint8Array, 4, true); for (let i = 1; i < 5; i++) at('aM' + i, Int8Array, 4, true);
      const ix = take(q.wide ? Uint32Array : Uint16Array, q.tri * 3), cut = (q.tri - q.cards) * 3; g.setIndex(new THREE.BufferAttribute(ix.slice(0, cut), 1)); if (!q.cards) return [g, null];
      const cg = new THREE.BufferGeometry(); for (const k in g.attributes) cg.setAttribute(k, g.attributes[k]); cg.setIndex(new THREE.BufferAttribute(ix.slice(cut), 1)); return [g, cg];
    };
    const [geo, cards] = geom(m), geo1 = m.lod1 ? geom(m.lod1)[0] : geo, J = m.joints.map(a => V(...a)), eye = m.eye.map(a => V(...a)), h = { m, geo, geo1, cards, skin, J, eye, head: V(...m.head), tail: m.tail && V(...m.tail) };
    h.dir = rigDirs(h); humans[id] = h; evict(); onProgress?.(1); return h;
  }).catch(e => { const alt = byId(id)?.body; if (alt && alt !== id) return loadHuman(alt, onProgress).then(h => humans[id] = h); delete pending[id]; throw e; }));
}

// ---------- solver ----------
const q1 = new THREE.Quaternion(), q2 = new THREE.Quaternion(), q3 = new THREE.Quaternion(), eu = new THREE.Euler(0, 0, 0, 'YXZ'), m1 = new THREE.Matrix4(), m2 = new THREE.Matrix4(), v1 = V(), v2 = V(), v3 = V(), v4 = V(), v5 = V(), v6 = V(), v7 = V(), v8 = V(), ONE = V(1, 1, 1), UP = V(0, 1, 0), AX = V(1, 0, 0);
const setE = (q, a, i, k = 1) => q.setFromEuler(eu.set(a[i] * k, a[i + 1] * k, a[i + 2] * k, 'YXZ'));
const bindInv = (d, pole) => { const n = V().crossVectors(d, pole).normalize(), b = V().crossVectors(d, n); return new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(d, n, b)).invert(); };
function rigDirs(h) {
  const J = h.J, side = (ua, fa, ha, f1, f2, kn, th, sh, ft, to, sg) => {
    const la = J[ua].distanceTo(J[fa]), lb = J[fa].distanceTo(J[ha]), du = J[fa].clone().sub(J[ua]).normalize(), dl = J[ha].clone().sub(J[fa]).normalize(), back = V(0, 0, -1), k = V(...kn).normalize();
    const fd = J[f1].clone().sub(J[ha]).normalize(), palm = V().crossVectors(fd, k).multiplyScalar(sg).normalize(); // palm normal in bind
    const n = V().crossVectors(dl, back).normalize(), b = V().crossVectors(dl, n), pp = palm.clone().addScaledVector(dl, -palm.dot(dl)).normalize(), phi = Math.atan2(V().crossVectors(b, pp).dot(dl), b.dot(pp));
    const lt = J[th].distanceTo(J[sh]), ls = J[sh].distanceTo(J[ft]), dt = J[sh].clone().sub(J[th]).normalize(), ds = J[ft].clone().sub(J[sh]).normalize(), fw = V(0, 0, 1);
    return { la, lb, iu: bindInv(du, back), il: bindInv(dl, back), phi, kn: k, palm, fd, hl: J[f1].distanceTo(J[ha]), ih: gripBasis(new THREE.Quaternion(), fd, palm).invert(), pc: J[ha].clone().lerp(J[f1], .78), lt, ls, it: bindInv(dt, fw), is: bindInv(ds, fw), hip: J[th].clone().sub(J[HIPS]), ank: J[ft].y, toe: J[to].clone().sub(J[ft]) };
  };
  return { L: side(UAL, FAL, HAL, F1L, F2L, h.m.knuck[0], THL, SHL, FTL, TOL, 1), R: side(UAR, FAR, HAR, F1R, F2R, h.m.knuck[1], THR, SHR, FTR, TOR, -1) };
}
const bm = new THREE.Matrix4(), bb = V();
function gripBasis(q, d, n) { const y = V().copy(n).addScaledVector(d, -n.dot(d)).normalize(); return q.setFromRotationMatrix(new THREE.Matrix4().makeBasis(d, y, V().crossVectors(d, y))); }
function basis(q, d, n, bi) { bb.crossVectors(d, n); bm.makeBasis(d, n, bb); q.setFromRotationMatrix(bm).multiply(bi); }

// ---------- shading ----------
export const LIGHT = { dir: { value: V(.45, .8, .5).normalize() }, shade: { value: new THREE.Color('#9a86c8') }, rim: { value: new THREE.Color('#fff4d8') }, time: { value: 0 }, amb: { value: new THREE.Color('#ffffff') }, sky: { value: new THREE.Color('#b9c8ff') }, bounce: { value: new THREE.Color('#c8573a') }, lm: { value: null }, uF: { value: 1 }, lamp: { value: new THREE.Color('#fff') } };
const CUT = `uniform vec4 uCutA,uCutB; // sx,sy,neckY,neckZ | hem,sock,-,-
float tank(vec3 p){ float ax=abs(p.x), t=(uCutA.y+.045-p.y)/uCutB.w, c=clamp(t,0.,1.); float xb=t<1.?uCutA.x*(.70-.10*sin(c*3.14159)+.62*c*c*c*c):9.; float fr=smoothstep(-.03,.03,p.z-uCutA.w), ry=.05+.075*fr; float d2=(length(vec2(p.x/.088,min(p.y-uCutA.z-.02,0.)/ry))-1.)*.088; return min(xb-ax,d2); }
bool gone(float k,vec3 p){ return (k==1.&&tank(p)<0.)||(k==2.&&p.y<uCutB.x); }`;
const VS = (body, pre = '') => `attribute vec4 aMisc; attribute vec3 aM1,aM2,aM3,aM4; varying vec3 vN,vW,vB,vNb; varying vec2 vUv; varying vec4 vM; varying float vK; uniform vec3 uSway,uMin,uExt; uniform float uLegX,uMaxS; uniform vec3 uHeadC; uniform vec4 uEx; uniform float uW,uTime,uMs; uniform vec3 uLightDir;
#include <common>
#include <skinning_pars_vertex>
void main(){ vUv=uv; vM=aMisc; vK=floor(aMisc.x*12.75+.5);
 vec3 transformed=position*uExt+uMin; vB=transformed; vec3 mo=aM1*uEx.x+aM2*uEx.y+aM3*uEx.z+aM4*uEx.w; transformed+=mo*uMs; vec3 objectNormal=normal; vNb=normal;
 #include <skinbase_vertex>
 #include <skinnormal_vertex>
 #include <skinning_vertex>
 vec4 w=vec4(transformed,1.); vN=normalize(objectNormal); float aFlex=aMisc.z;
 vec3 sw=uSway*aFlex; if(vK<3.5&&aFlex>0.){ vec3 rd=vec3(vK<1.5?vB.x:vB.x-sign(vB.x)*uLegX,0.,vB.z+.01); // cloth billows off the body on the trailing side only: the leading side is pressed to the skin, so nothing opens up
 #ifdef USE_SKINNING
  rd=(skinMatrix*vec4(rd,0.)).xyz;
 #endif
  float sl=length(sw); sw*=smoothstep(-.35,.75,dot(normalize(rd+1e-5),sw/max(sl,1e-5)))*min(1.,uMaxS/max(sl,1e-5)); }
 if(vK>4.5&&vK<5.5){ vec3 rd=vB-uHeadC; // hair never sinks into the skull
 #ifdef USE_SKINNING
  rd=(skinMatrix*vec4(rd,0.)).xyz;
 #endif
  sw*=mix(.18,1.,smoothstep(-.5,.35,dot(normalize(rd+1e-5),sw/max(length(sw),1e-5)))); }
 w.xyz+=sw; float wv=sin(uTime*6.+vB.x*11.+vB.y*9.)*aFlex; w.xyz+=vK<3.5?vN*wv*.012:vec3(.012,.004,-.008)*wv;
 ${body}
 vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; ${pre} }`;
const FS = `precision highp float; varying vec3 vN,vW,vB,vNb; varying vec2 vUv; varying vec4 vM; varying float vK;
uniform sampler2D uSkin,uCloth,uShoeT,uEyeT,uNum,uCards; uniform vec3 uBrow; uniform vec3 uLightDir,uShade,uRim,uSil,uAmb,uSky,uBounce; uniform float uSilK,uHit,uGlow; uniform sampler2D uLM; uniform vec4 uLR; uniform vec3 uLampC; uniform float uLF,uLK,uDim;
vec3 tm(vec3 x){ vec3 e=max(x-.74,0.); return min(x,.74)+.30*(1.-exp(-e*3.1)); }
uniform vec3 c1,c2,cSh,cShoe,cShoeB,cHair,cHairB,cEye,cBand,cGlow,cSleeve,cLeg; uniform vec4 uSl; uniform vec3 uSlS,uSlD;
${CUT}
float h1(float n){return fract(sin(n*12.9898)*43758.5453);}
#ifdef ABS
uniform vec3 uAbC; uniform float uAbT; ${SKY}
float crk(vec2 p){ vec2 i=floor(p),f=fract(p); float a=9.,b=9.; for(int y=-1;y<2;y++) for(int x=-1;x<2;x++){ vec2 g=vec2(float(x),float(y)),o=vec2(rh(i+g),rh(i+g+17.3)); float d=length(g+o-f); if(d<a){ b=a; a=d; } else b=min(b,d); } return b-a; }
#endif
void main(){
 float k=floor(vK+.5); vec3 fB=min(fwidth(vB)*.75+1e-5,vec3(.006)); float dT=tank(vB), fD=min(fwidth(dT)*.75+1e-5,.004); if(gone(k,vB)) discard;
 vec3 N=normalize(vN), Vw=normalize(cameraPosition-vW), H=normalize(uLightDir+Vw), a=vec3(1.),eC=vec3(0.); float eK=0.,ao=vM.y, sp=0., gl=30., soft=.09, rimK=.5, sss=0., wrap=0.;
#ifdef ABS
 vec3 aV=(viewMatrix*vec4(vW,1.)).xyz,aW=(viewMatrix*vec4(uAbC,1.)).xyz; vec2 aQ=aV.xy-aW.xy+aW.xy/min(aW.z,-.5)*.8;
#endif
 vec4 tS=texture2D(uSkin,vUv), tB=texture2D(uShoeT,vUv);
#ifndef LITE
 vec4 tC=texture2D(uCloth,vUv);
#endif
 if(k==1.||k==2.){
#ifdef LITE
  float ms=0.; soft=.13; ao=mix(ao,1.,.2);
#else
  vec3 p1=dFdx(vW),p2=dFdy(vW); vec2 u1=dFdx(vUv),u2=dFdy(vUv); vec3 q1=cross(p2,N),q2=cross(N,p1); vec3 T=q1*u1.x+q2*u2.x,B=q1*u1.y+q2*u2.y; float iv=inversesqrt(max(max(dot(T,T),dot(B,B)),1e-20));
  vec2 n2=(tC.rg*2.-1.)*(k==1.?mix(2.3,.7,smoothstep(.085,.115,abs(vB.x))):2.); N=normalize(N+(T*iv*n2.x+B*iv*n2.y)*1.); ao*=mix(.55,1.,smoothstep(.1,.9,k==1.?max(tC.b,.6):max(tC.b,.4))); soft=.13;
  float fw=fwidth(vUv.x)*520.; float ms=sin(vUv.x*1650.)*sin(vUv.y*1650.); ms=step(.55,ms)*clamp(1.-fw*1.4,0.,1.)*.10;
#endif
  if(k==1.){ a=c1; float d=dT, ax=abs(vB.x), sd=abs(vB.z+.012); float side=step(.095,ax)*step(vB.y,uCutA.y-.10); float pw=.034+.05*smoothstep(uCutA.y-.12,uCutA.y-.62,vB.y); a=mix(a,c2,side*(1.-smoothstep(pw-fB.z,pw+fB.z,sd))); a=mix(a,vec3(.97),side*(1.-smoothstep(.0045-fB.z,.0045+fB.z,abs(sd-pw))));
   a=mix(a,c2,1.-smoothstep(.017-fD,.017+fD,d)); a=mix(a,vec3(.97),1.-smoothstep(.002-fD,.002+fD,abs(d-.019))); // stripes keep a soft edge at any distance
   float fr=vNb.z>0.?0.:1.; vec2 q=vec2((fr<.5?vB.x:-vB.x)/.30+.5,(vB.y-(uCutA.z-(fr<.5?.40:.40)))/.30); if(q.x>0.&&q.x<1.&&q.y>0.&&q.y<1.&&d>.02){ vec4 t=texture2D(uNum,vec2((q.x+fr)*.5,q.y)); a=mix(a,t.rgb/max(t.a,.01),t.a); }
  } else { a=cSh; float an=abs(vB.z+.0+(.5-vB.y)*.03), ax=abs(vB.x); float lim=.026+.05*smoothstep(1.,uCutB.x,vB.y); float outer=step(.12+.03*smoothstep(1.,.7,vB.y),ax)*step(.35,abs(vNb.x)); a=mix(a,c2,outer*(1.-smoothstep(lim-fB.z,lim+fB.z,an))); a=mix(a,vec3(.97),outer*(1.-smoothstep(.0045-fB.z,.0045+fB.z,abs(an-lim)))); a=mix(a,c2,1.-smoothstep(.018-fB.y,.018+fB.y,vB.y-uCutB.x)); a=mix(a,vec3(.97),1.-smoothstep(.003-fB.y,.003+fB.y,abs(vB.y-uCutB.x-.021))); }
 #ifdef ABS
  vec3 aB=k==1.?c1:cSh; eK=(1.-smoothstep(.0,.10,distance(a,aB)))*.93; eC=space(aQ*1.5,uAbT)*1.25*mix(vec3(1.),aB*2.2+.35,.30); if(eK<.5){ eC=a*(1.05+.25*sin(vB.y*7.-uAbT*2.4)); eK=.62; }
#endif
 a*=1.-ms; sp=.10; gl=9.; rimK=.45;
 } else if(k==0.){
  a=tS.rgb; sss=1.; sp=.11; gl=22.; rimK=.6; soft=.17;
  a=mix(a,cHair*.8,smoothstep(.25,.75,vM.w));
  if(vB.y<uCutB.y){ a=vec3(.96); float s=uCutB.y-vB.y; if(s>.022&&s<.036||s>.046&&s<.052) a=c2; 
#ifdef ABS
 a=vec3(.055,.05,.11); if(s>.022&&s<.036||s>.046&&s<.052) a=c2;
#endif
 a*=.94+.06*sin(vB.y*900.); sss=0.; sp=.03; }
  else if(uSl.w>.5&&vB.y<.62&&vB.x<0.){ a=cLeg; sss=0.; sp=.22; }
#ifdef ABS
  { float hd=smoothstep(uCutA.z+.045,uCutA.z+.075,vB.y),m=smoothstep(.40,.60,rn(vec2(vB.x*6.5+3.,vB.y*5.+vB.z*3.))); m*=1.-hd; vec2 cq=vec2(vB.x+vB.z*.7,vB.y-vB.z*.35)*mix(9.,20.,hd); float cr=crk(cq),fw=fwidth(cr)+.004,ln=1.-smoothstep(.022,.022+fw*1.6,cr); float pu=.72+.40*sin(vB.y*8.-uAbT*2.6); eC=mix(vec3(.78,.0,.03),vec3(1.,.16,.08),pu*.8)*1.18; eK=ln*m*step(uCutB.y,vB.y); a=mix(a,a*vec3(1.05,.52,.48),(1.-smoothstep(.0,.20,cr))*m*.85); }
#endif
  if(uSl.x>.5){ float s=dot(vB-uSlS,uSlD); if(vB.x<-uCutA.x*.95&&s>uSl.y&&s<uSl.z){ a=cSleeve; if(s<uSl.y+.014) a=c2; sss=0.; sp=.22; gl=16.; } }
 } else if(k==3.){ a=mix(mix(cShoeB,cShoe,smoothstep(.4,.6,tB.r))*(tB.g*2.),vec3(.97),smoothstep(.4,.6,tB.b)); if(vB.y<.040) a=vec3(.95)*(.8+.2*step(.012,vB.y)); sp=.35; gl=40.;
#ifdef ABS
 if(vB.y<.040){ eC=mix(cShoeB,prism(vB.z*2.-uAbT*.25),.55)*1.25; eK=.95; } else { a=mix(a,cShoe,.8*step(.8,a.r)*step(.8,a.b)); eC=space(aQ*2.,uAbT)*1.4; eK=(1.-smoothstep(.05,.25,max(a.r,a.g)))*.8; }
#endif
 } else if(k==4.){ a=vec3(.95);
#ifdef ABS
 a=vec3(.055,.05,.11);
#endif
 a*=.94+.06*sin(vB.y*900.); sp=.02; if(vB.y<uCutB.z){ a=mix(cShoeB,cShoe,.0); if(vB.y>uCutB.z-.012) a=c2; sp=.2; }
#ifdef LITE
 } else if(k==9.){ if(texture2D(uCards,vUv).r<.3) discard; a=uBrow; sp=0.; rimK=0.; wrap=1.;
 } else if(k==5.){
  a=mix(cHair*.74,cHair,smoothstep(.0,.35,vUv.y)); a=mix(a,cHairB,smoothstep(.45,1.,vUv.y+(vM.w-.5)*.3)*.75); a*=.95+.12*(vM.w-.5); a+=(cHairB*.5+.22)*smoothstep(.72,.86,dot(N,H))*.16; soft=.10; rimK=.75; ao=.55+.45*smoothstep(0.,.4,vUv.y);
#else
 } else if(k==5.){
  float u=abs(vUv.x*2.-1.)*0.+vUv.x, r=vM.w; float ln=h1(floor(u*5.+r*37.)+floor(r*91.)), l2=h1(floor(u*13.+r*53.)*1.7);
  a=mix(cHair*.74,cHair,smoothstep(.0,.35,vUv.y)); a=mix(a,cHairB,smoothstep(.45,1.,vUv.y+(ln-.5)*.35)*.75); a*=.92+.10*ln+.06*l2+.10*(r-.5);
  vec3 p1=dFdx(vW),p2=dFdy(vW); float y1=dFdx(vUv.y),y2=dFdy(vUv.y); vec3 T=normalize(p1*y2-p2*y1+1e-9); float th=dot(T,H)+(ln-.5)*.12; float an=pow(max(1.-th*th,0.),34.); float s=smoothstep(.45,.62,an)*smoothstep(-.1,.25,dot(N,uLightDir)); a+=(cHairB*.5+.22)*s*.42; soft=.10; rimK=.75; ao=.55+.45*smoothstep(0.,.4,vUv.y);
#endif
#ifdef ABS
  { float y=smoothstep(.30,1.,vUv.y+(vM.w-.5)*.35); eC=mix(space(aQ*1.7,uAbT)*1.5,mix(vec3(1.,.80,.44),vec3(1.,.96,.86),smoothstep(.6,1.,y))*1.1,smoothstep(.55,1.,y)); eK=.42+.5*y; }
#endif
 } else if(k==6.){
  vec2 c=vUv.x-vUv.y*.0>.5?vec2(.7045,.7885):vec2(.2925,.3805); vec2 e=(vUv-c)/.118; float rr=length(e); vec3 t=texture2D(uEyeT,c+(vUv-c)*.80).rgb; float iris=1.-smoothstep(1.13,1.2,rr); float lum=t.g;
  vec3 ic=cEye*(.35+1.25*lum)*(1.15-.45*e.y*.6); ic=mix(ic,cEye*.18,smoothstep(.92,1.15,rr)); ic*=1.-.55*smoothstep(.1,.95,e.y); ic=mix(ic,vec3(.02,.01,.03),1.-smoothstep(.40,.48,rr));
  a=mix(vec3(.93,.92,.95)*(1.-.35*smoothstep(.2,1.3,e.y)),ic,iris); vec3 g=mix(cGlow*1.15,vec3(1.),1.-smoothstep(.25,.62,rr)); a=mix(a,mix(vec3(1.)*.96,g,iris),uGlow);
  float cl=1.-smoothstep(.26,.32,length(e-vec2(-.42,.42))); cl=max(cl,1.-smoothstep(.10,.15,length(e-vec2(.38,-.42)))); a=mix(a,vec3(1.),cl*(1.-uGlow)); a=mix(a*mix(uShade,vec3(1.),.72),a,uGlow);
#ifdef ABS
  { float pu=.90+.10*sin(uAbT*3.1); vec2 w=e+vec2(0.,.30); float ir=length(w), an=atan(w.y,w.x); vec2 q=vec2(w.x/(.19*(1.-.75*min(1.,w.y*w.y*1.4))+.012),w.y/.86); float sl=1.-smoothstep(.80,1.08,max(abs(q.x),abs(q.y))); float ray=.82+.30*sin(an*23.)*smoothstep(.25,.6,ir); vec3 r=mix(vec3(1.,.55,.14),vec3(1.,.05,.02),smoothstep(.18,.60,ir))*ray*1.35*pu; r=mix(r,vec3(.40,.0,.0),smoothstep(.74,.92,ir)); vec3 sc=vec3(.10,.0,.015)+vec3(.75,.02,.02)*exp(-max(ir-.92,0.)*4.2)*pu; r=mix(r,sc,smoothstep(.90,1.0,ir)); r=mix(r,vec3(.03,.0,.0),sl); r=mix(r,vec3(1.,.93,.88),1.-smoothstep(.12,.18,length(w-vec2(-.36,.34)))); gl_FragColor=vec4(mix(r,vec3(1.),uHit),1.); return; }
#endif
  a=mix(a,uGlow>.3?mix(a,cGlow,.6):uSil,uSilK*(1.-uGlow)); gl_FragColor=vec4(mix(a,vec3(1.),uHit),1.); return;
 } else if(k==7.){ a=cBand; a*=.95+.05*sin(vB.y*700.); sp=.04; soft=.12; }
 else { a=vec3(.93,.91,.88); ao*=.8; sp=.3; }
 if(!gl_FrontFacing&&k!=5.) N=-N; if(k==5.&&!gl_FrontFacing) N=-N;
 float sd=0.,lp=0.; if(uLK>.5){ vec3 g=vW-uLightDir*(max(vW.y,0.)/max(uLightDir.y,.25)); vec2 e=uLF>0.?g.xz:vec2(-g.x,27.-g.z), e2=uLF>0.?vW.xz:vec2(-vW.x,27.-vW.z); sd=texture2D(uLM,(e-uLR.xy)*uLR.zw).r; lp=texture2D(uLM,(e2-uLR.xy)*uLR.zw).g; }
 float d=dot(N,uLightDir), h=(d*.5+.5)*mix(.62,1.,ao)*(1.-.52*sd); float w=sss>.5?.20:soft+.06; float l=smoothstep(.50-w,.50+w,h), l2=smoothstep(.10,.42,h);
 float up=N.y*.5+.5, low=1.-smoothstep(0.,1.5,vW.y); vec3 fill=mix(uShade,uSky*.80+uShade*.28,up*.62)+uBounce*(1.-up)*(.24+.34*low);
 fill*=1.-.12*sd; fill+=uLampC*lp*(.16+.44*max(N.y*.7+.3,0.)); vec3 sh=a*fill; if(sss>.5) sh*=vec3(1.20,1.0,.93);
 vec3 o=mix(mix(sh*vec3(.66,.62,.74),sh,l2),a*uAmb*(.84+.28*clamp(d,0.,1.)),l); if(sss>.5) o+=a*vec3(.42,.09,.035)*(l*(1.-l)*4.)*.34;
 o*=mix(vec3(.50,.42,.52),vec3(1.),smoothstep(.08,.85,ao)); float nh=max(dot(N,H),0.), nv=max(dot(N,Vw),0.), s=pow(nh,gl);
 o+=uAmb*sp*(smoothstep(.25,.75,s)*.55+s*.6)*l; if(sss>.5) o+=uAmb*(pow(nh,58.)*.20+pow(nh,9.)*.055)*l; else if(k<3.) o+=a*uSky*pow(1.-nv,3.)*.30;
 float fr=1.-nv, back=clamp(dot(-Vw,uLightDir)*.5+.62,0.,1.); float rm=smoothstep(.52,.86,fr)*smoothstep(-.35,.35,d+N.y*.3); o=mix(o,mix(uRim,a+uRim*.4,.35),rm*rimK*(.42+.62*back)); o+=uSky*pow(fr,3.5)*.10*(1.-l);
 o=tm(o); o=mix(o,eC+uSky*pow(1.-nv,3.)*.35,eK*(1.-uSilK)); vec3 ks=mix(uSil,uRim,smoothstep(.68,.74,fr)*step(-.15,d)*.85); o=mix(o,ks,uSilK); gl_FragColor=vec4(mix(o,vec3(1.),uHit),1.); }`;

function skel() { const s = new THREE.Skeleton(Array.from({ length: NB }, () => new THREE.Bone()), Array.from({ length: NB }, () => new THREE.Matrix4())); s.update = () => { }; s.computeBoneTexture(); return s; }
function mk(geo, mat, sk, order) { const m = new THREE.SkinnedMesh(geo, mat); m.bind(sk, new THREE.Matrix4()); m.frustumCulled = false; m.renderOrder = order; return m; }
const lum = c => { const q = new THREE.Color(c); return q.r * .3 + q.g * .59 + q.b * .11; };
const numTex = (s, small) => canvasTex(small ? 512 : 1024, small ? 256 : 512, (c, w, h) => {
  if (small) c.scale(.5, .5); c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineJoin = 'round'; const edge = s.dressed ? (lum(s.c2) > .42 ? '#0b0709' : '#ffffff') : s.id === 'yuki' || s.id === 'ren' || Math.max(lum(s.c1), lum(s.c2)) < .42 ? '#ffffff' : lum(s.c2) < .25 ? (s.voidC || '#ffffff') : s.ink, tx = (t, x, y, sz, mw, lw) => { c.font = `${sz}px "Dela Gothic One", sans-serif`; c.lineWidth = lw; c.strokeStyle = edge; c.fillStyle = s.c2; const m = Math.min(mw, c.measureText(t).width); c.strokeText(t, x, y, m); c.fillText(t, x, y, m); };
  tx('' + s.num, 256, 330, 300, 400, 26); tx(s.jp, 256, 118, 92, 380, 14); tx('' + s.num, 768, 320, 330, 430, 26); tx(s.jp, 768, 88, 84, 400, 14);
}, { aniso: 8 });

export class Char {
  // kit = { c1, c2, shorts, shoe, shoeB } dresses a team alike; lod 1 = light mesh and shader for a full court
  constructor(spec, alt = false, { kit = null, lod = 0 } = {}) {
    this.spec = kit ? { ...spec, ...kit, band: spec.band ? kit.band || kit.c2 : null, sleeve: spec.sleeve ? kit.sleeve || kit.c2 : null } : alt ? { ...spec, c1: spec.c2, c2: spec.c1, shorts: spec.c2, band: spec.band ? spec.c1 : null } : spec; const s = this.spec, h = humans[s.id]; if (!h) throw new Error('loadHuman first: ' + s.id); this.h = h;
    this.pos = V(); this.yaw = 0; this.pitch = 0; this.roll = 0; this.scale = s.scale; this.sq = 1; this.pivot = 1.05; this.grip = [.45, .45];
    this.pose = P(); this.ik = { L: { w: 0, p: V() }, R: { w: 0, p: V() } }; this.bq = h.J.map(() => new THREE.Quaternion()); this.bp = h.J.map(() => V()); this.M = new THREE.Matrix4();
    this.sway = V(); this.swv = V(); this.last = V(); this.vel = V(); this.auraK = 0; this.auraTo = 0; this.eyeK = 0; this._vis = true; this.playback = false; this.ex = [0, 0, 0, 0]; this.exT = [0, 0, 0, 0]; this.glowT = 0; this.blinkT = 1 + Math.random() * 3; this.skel = skel();
    const C = c => ({ value: new THREE.Color(c) }), c = h.m.cut, J = h.J, arm = J[HAR].clone().sub(J[UAR]), al = arm.length(); arm.normalize();
    const base = { uSway: { value: this.sway }, uMin: { value: V(...h.m.min) }, uExt: { value: V(...h.m.ext) }, uMs: { value: h.m.morphScale }, uLegX: { value: Math.abs(h.J[THL].x) * 1.06 }, uMaxS: { value: .055 }, uHeadC: { value: V(...h.m.head) }, uEx: { value: new THREE.Vector4() }, uCutA: { value: new THREE.Vector4(c.sx, c.sy, c.ny, h.m.neckZ) }, uCutB: { value: new THREE.Vector4(c.hem, c.sock, h.J[FTL].y + .062, c.ah || .215) }, uTime: LIGHT.time, uLightDir: LIGHT.dir };
    const uni = o => ({ ...base, uW: { value: 0 }, ...o });
    this.numS = lod > 0; this.num = numTex(s, this.numS); this.u = { uSil: C('#0a0508'), uSilK: { value: 0 }, uHit: { value: 0 }, uGlow: { value: 0 }, uEx: base.uEx };
    const hair = new THREE.Color(s.hair), look = { ...this.u, uShade: LIGHT.shade, uRim: LIGHT.rim, uAmb: LIGHT.amb, uSky: LIGHT.sky, uBounce: LIGHT.bounce, uLM: LIGHT.lm, uLR: LIGHT.lr, uLF: LIGHT.uF, uLK: outdoors, uLampC: LIGHT.lamp, uDim: dim };
    const brow = hair.clone().multiplyScalar(s.style === 'pony' ? .62 : .42).lerp(new THREE.Color('#2a1418'), s.style === 'pony' ? .1 : .55);
    this.uNum = { value: this.num }; const bodyU = uni({ ...(s.regal ? { uAbC: { value: V() }, uAbT: LIGHT.time } : {}), ...look, uCards: { value: shared.cards }, uBrow: { value: brow }, uSkin: { value: h.skin }, uCloth: { value: shared.cloth }, uShoeT: { value: shared.shoe }, uEyeT: { value: shared.eye }, uNum: this.uNum, c1: C(s.c1), c2: C(s.c2), cSh: C(s.shorts), cShoe: C(s.shoe), cShoeB: C(s.shoeB), cHair: C(s.hair), cHairB: C(s.hairB), cEye: C(s.eye), cBand: C(s.band || s.c2), cGlow: C(s.aura), cSleeve: C(s.sleeve || '#fff'), cLeg: C(s.leg || '#fff'), uSl: { value: new THREE.Vector4(s.sleeve ? 1 : 0, al * .2, al * .93, s.leg ? 1 : 0) }, uSlS: { value: J[UAR] }, uSlD: { value: arm } });
    this.mats = [null, null]; this.mat = i => this.mats[i] || (this.mats[i] = new THREE.ShaderMaterial({ side: THREE.DoubleSide, stencilWrite: true, stencilRef: 7, stencilZPass: THREE.ReplaceStencilOp, defines: { ...(i ? { LITE: 1 } : {}), ...(s.regal ? { ABS: 1 } : {}) }, vertexShader: VS(''), fragmentShader: FS, uniforms: bodyU }));
    this.uOut = C(s.ink);
    const out = new THREE.ShaderMaterial({ side: THREE.BackSide, uniforms: uni({ uC: this.uOut }), vertexShader: VS('float ds=length(cameraPosition-w.xyz); float kw=vK==5.?.45:(vK==0.&&vB.y>uNeck)?.55:1.; w.xyz+=vN*clamp(ds*.00125,.0012,.012)*kw;', 'if(vK==6.||vK>=8.) gl_Position=vec4(3.,3.,3.,1.);').replace('void main', `uniform float uNeck;\nvoid main`), fragmentShader: `varying float vK; varying vec3 vB; ${CUT} uniform vec3 uC; void main(){ if(gone(floor(vK+.5),vB)) discard; gl_FragColor=vec4(uC,1.); }` }); out.uniforms.uNeck = { value: J[HEAD].y - .02 };
    const card = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -4, uniforms: uni({ ...look, uMap: { value: shared.cards }, uA: { value: brow }, uB: C('#1a0c12') }), vertexShader: VS('w.xyz+=vN*.0012+normalize(cameraPosition-w.xyz)*mix(.002,.006,step(.5,vM.w));'), fragmentShader: `varying vec2 vUv; varying vec4 vM; uniform sampler2D uMap; uniform vec3 uA,uB,uSil; uniform float uSilK,uHit; void main(){ float a=texture2D(uMap,vUv).r; a=smoothstep(.12,.6,a); if(a<.03) discard; vec3 c=mix(uB,uA,step(.5,vM.w)); c=mix(c,uSil,uSilK); gl_FragColor=vec4(mix(c,vec3(1.),uHit),a); }` });
    this.uAura = { value: 0 }; const noCut = `varying float vK; varying vec3 vB; ${CUT}`;
    this.mkAura = () => new THREE.ShaderMaterial({ side: THREE.BackSide, transparent: true, depthWrite: false, stencilWrite: true, stencilFunc: THREE.NotEqualStencilFunc, stencilRef: 7, stencilZPass: THREE.ReplaceStencilOp, uniforms: uni({ uW: this.uAura, uC: C(s.aura), uD: C(s.auraB) }),
      vertexShader: VS(`float n1=sin(w.y*13.-uTime*17.+w.x*9.)*.5+sin(w.y*29.-uTime*26.+w.z*17.)*.3+.55; w.xyz+=vN*uW*(.04+.06*max(n1,0.)); w.y+=uW*max(vN.y+.35,0.)*(.04+.11*max(n1,0.));`),
      fragmentShader: `${noCut} uniform vec3 uC,uD; uniform float uW,uTime; varying vec3 vN,vW; void main(){ if(gone(floor(vK+.5),vB)) discard; float b=step(.35,fract(vW.y*3.-uTime*2.6+sin(vW.x*8.)*.3)); float r=1.-abs(dot(normalize(vN),normalize(cameraPosition-vW))); gl_FragColor=vec4(mix(uC,uD,b*.6),min(uW,1.)*.38*(.18+.82*smoothstep(.15,.75,r))); }` });
    this.flowTo = 0; this.flowN = 1; this.mkFlow = () => new Flow(this, { HIPS, CHEST, HEAD, UAL, FAL, HAL, UAR, FAR, HAR, THL, SHL, FTL, THR, SHR, FTR, time: LIGHT.time });
    const shadow = new THREE.ShaderMaterial({ side: THREE.DoubleSide, transparent: true, depthWrite: false, stencilWrite: true, stencilFunc: THREE.EqualStencilFunc, stencilRef: 0, stencilZPass: THREE.IncrementStencilOp, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -4, uniforms: uni({}), vertexShader: VS('float hh=max(w.y,0.); w.xz-=uLightDir.xz/uLightDir.y*hh; w.y=.012;'), fragmentShader: `${noCut} void main(){ if(gone(floor(vK+.5),vB)) discard; gl_FragColor=vec4(.09,.04,.2,.42); }` });
    this.mkGhost = () => new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: uni({ uSway: { value: V() }, uC: C(s.aura), uA: { value: 0 } }), vertexShader: VS(''), fragmentShader: `${noCut} uniform vec3 uC; uniform float uA; varying vec3 vN,vW; void main(){ if(gone(floor(vK+.5),vB)) discard; float r=1.-abs(dot(normalize(vN),normalize(cameraPosition-vW))); gl_FragColor=vec4(uC*(.7+r*.8),uA*(.35+.65*step(.35,r))); }` });
    this.bs = new THREE.Sphere(V(), 1.7 * s.scale); this.bsS = new THREE.Sphere(V(), 2.6 * s.scale); this.group = new THREE.Group(); this.meshes = {};
    this.add('shadow', h.geo1, shadow, 0, this.bsS); this.add('out', h.geo, out, 1); this.add('body', h.geo, this.mat(lod ? 1 : 0), 2); if (h.cards) this.add('face', h.cards, card, 3); scene.add(this.group);
    this.ghosts = []; this.gi = 0; this.tails = s.band && h.tail ? new Tails(this, s.band) : null; this.setLod(lod); this.solve(); live.add(this); if (s.regal) { this.reg = new Regalia(this, { CHEST, HEAD }, LIGHT.time); this.abC = bodyU.uAbC.value; this.eyeMin = 1; }
  }
  add(k, geo, mat, order, bs = this.bs) { const m = this.meshes[k] = mk(geo, mat, this.skel, order); m.boundingSphere = bs; m.frustumCulled = true; if (k === 'body') m.layers.enable(MIR); this.group.add(m); return m; }
  setLod(n) { // 0 = full mesh for the hero and close-ups, 1 = light one; safe to call every frame
    n = n ? 1 : 0; if (this.lod === n) return; this.lod = n; const h = this.h, m = this.meshes, own = h.geo1 !== h.geo; m.out.geometry = m.body.geometry = n ? h.geo1 : h.geo; m.body.material = this.mat(n && own ? 1 : 0); if (m.face) m.face.visible = !(n && own);
    if (!n && this.numS) { this.numS = false; this.num.dispose(); this.uNum.value = this.num = numTex(this.spec, false); }
  }
  cool() { this.group.remove(this.meshes.warm); delete this.meshes.warm; }
  aura() { return this.meshes.aura || this.add('aura', this.h.geo1, this.mkAura(), 4); }
  newGhost() { const g = mk(this.h.geo1, this.mkGhost(), skel(), 5); g.visible = false; g.life = 0; g.rate = 3; this.ghosts.push(g); scene.add(g); return g; }
  warm() { this.mat(0); this.mat(1); this.aura().visible = false; (this.flow ||= this.mkFlow()).show(false); const m = this.meshes.body, k = m.clone(); k.material = this.mat(1 - (this.lod && this.h.geo1 !== this.h.geo ? 1 : 0)); this.group.add(k); this.meshes.warm = k; if (!this.ghosts.length) this.newGhost(); } // call on one fighter before warmAll(): the other body shader, aura, flow and ghost get ready too
  dispose() { live.delete(this); scene.remove(this.group); this.reg?.dispose(); this.flow?.dispose(); this.ghosts.forEach(g => { scene.remove(g); g.material.dispose(); g.skeleton.dispose(); }); if (this.tails) { scene.remove(this.tails.mesh); this.tails.mesh.geometry.dispose(); this.tails.mesh.material.dispose(); } Object.values(this.meshes).forEach(m => m.material.dispose()); this.mats.forEach(m => m?.dispose()); this.num.dispose(); this.skel.dispose(); }
  face(i) { const t = this.exT; t[0] = i === 1 ? 1 : 0; t[1] = i === 2 ? 1 : 0; t[2] = i === 3 ? 1 : 0; this.glowT = i === 1 ? 1 : 0; if (!this._seen) { this._seen = 1; this.expr(1); } }
  expr(k) { for (let i = 0; i < 4; i++) this.ex[i] += (this.exT[i] - this.ex[i]) * k; this.u.uEx.value.fromArray(this.ex); this.u.uGlow.value += (Math.max(this.glowT, this.eyeK, this.eyeMin || 0) - this.u.uGlow.value) * k; }
  sil(k, col) { this.u.uSilK.value = k; if (col) this.u.uSil.value.set(col); }
  ghost(life = .35, a = .8, col) { const g = this.ghosts.find(q => !q.visible) || (this.ghosts.length < 6 ? this.newGhost() : this.ghosts[this.gi++ % 6]); g.skeleton.boneMatrices.set(this.skel.boneMatrices); g.skeleton.boneTexture.needsUpdate = true; g.visible = true; g.life = 1; g.rate = 1 / life; g.a = a; g.material.uniforms.uC.value.set(col || this.spec.aura); g.material.uniforms.uSway.value.copy(this.sway); }
  clearGhosts() { this.ghosts.forEach(g => { g.visible = false; g.life = 0; }); }
  body() { // body matrix: pos, yaw, tilt around pivot, squash
    const s = this.scale, sy = s * this.sq, sx = s / Math.sqrt(this.sq);
    q1.setFromEuler(eu.set(this.pitch, this.yaw, this.roll, 'YXZ')); v1.set(this.pos.x, this.pos.y + this.pivot * s, this.pos.z); this.M.compose(v1, q1, v2.set(sx, sy, sx)); m1.makeTranslation(0, -this.pivot, 0); this.M.multiply(m1);
  }
  child(b, par) { const J = this.h.J; return this.bp[b].copy(J[b]).sub(J[par]).applyQuaternion(this.bq[par]).add(this.bp[par]); }
  solve() {
    if (this.playback) return; const p = this.pose, bq = this.bq, bp = this.bp, J = this.h.J; this.body();
    bp[HIPS].set(p[1], J[HIPS].y + p[0], p[2]); setE(bq[HIPS], p, 3);
    this.child(SPINE, HIPS); bq[SPINE].copy(bq[HIPS]).multiply(setE(q1, p, 6)); this.child(CHEST, SPINE); bq[CHEST].copy(bq[SPINE]).multiply(setE(q1, p, 9));
    this.child(NECK, CHEST); bq[NECK].copy(bq[CHEST]).multiply(setE(q1, p, 12, .45)); this.child(HEAD, NECK); bq[HEAD].copy(bq[CHEST]).multiply(setE(q1, p, 12));
    const d = this.h.dir; this.arm(1, UAL, 15, this.ik.L, d.L, CLL, F1L, TWL, this.grip[0]); this.arm(-1, UAR, 23, this.ik.R, d.R, CLR, F1R, TWR, this.grip[1]); this.leg(1, THL, 31, d.L, TOL); this.leg(-1, THR, 38, d.R, TOR);
    const a = this.skel.boneMatrices; for (let i = 0; i < NB; i++) { m1.compose(bp[i], bq[i], ONE); m2.makeTranslation(-J[i].x, -J[i].y, -J[i].z); m1.multiply(m2); m1.premultiply(this.M); m1.toArray(a, i * 16); }
    this.skel.boneTexture.needsUpdate = true; this.bound();
  }
  bound() { const c = this.chestPos(this.bs.center), l = LIGHT.dir.value, k = Math.max(c.y, 0) / Math.max(l.y, .2); this.bsS.center.set(c.x - l.x * k * .9, 0, c.z - l.z * k * .9); }
  limb(S, T, pole, la, lb, iu, il, u, l) { // two-bone ik; writes bones u, l
    const bq = this.bq, bp = this.bp, d = v3.copy(T).sub(S); let D = d.length() || 1e-4; d.multiplyScalar(1 / D); D = clamp(D, .12, (la + lb) * .9985);
    const pp = v4.copy(pole).addScaledVector(d, -pole.dot(d)); if (pp.lengthSq() < 1e-5) pp.set(.01, 0, 1).addScaledVector(d, -d.z); pp.normalize(); const n = v5.crossVectors(d, pp);
    const c = clamp((la * la + D * D - lb * lb) / (2 * la * D), -1, 1), s = Math.sqrt(1 - c * c); const ud = v6.copy(d).multiplyScalar(c).addScaledVector(pp, s);
    bp[u].copy(S); bp[l].copy(S).addScaledVector(ud, la); basis(bq[u], ud, n, iu); v1.copy(S).addScaledVector(d, D); const ld = ud.copy(v1).sub(bp[l]).normalize(); basis(bq[l], ld, n, il); bp[l + 1].copy(v1); this._d = ld; this._n = n;
  }
  arm(sg, u, i, ik, R, cl, f1, tw, grip) {
    const p = this.pose, J = this.h.J, bq = this.bq, bp = this.bp, L = R.la + R.lb;
    // shoulder girdle lifts and slides with the arm
    const T = this._t || (this._t = V()), S = this._s || (this._s = V()); S.copy(J[u]).sub(J[CHEST]).applyQuaternion(bq[CHEST]).add(bp[CHEST]);
    v1.set(p[i] * sg, p[i + 1], p[i + 2]).multiplyScalar(L).applyQuaternion(bq[CHEST]); T.copy(S).add(v1); if (ik.w > 0) T.lerp(ik.p, ik.w);
    v7.copy(T).sub(S).applyQuaternion(q1.copy(bq[CHEST]).invert()).normalize(); const el = smooth(-.35, 1, v7.y), fw = v7.z;
    bq[cl].copy(bq[CHEST]).multiply(q1.setFromEuler(eu.set(0, -sg * clamp(fw, -.6, 1) * .22, sg * (el * .52 - .06), 'YXZ'))); this.child(cl, CHEST); this.child(u, cl); S.copy(bp[u]);
    const pole = this._pl || (this._pl = V()); pole.set(p[i + 3] * sg, p[i + 4], p[i + 5]).applyQuaternion(bq[CHEST]); this.limb(S, T, pole, R.la, R.lb, R.iu, R.il, u, u + 1);
    const G = ik.w > .5 && ik.d ? ik : null; let tw7 = p[i + 7] * sg; // a gripping hand has its own direction (d: to the knuckles, n: out of the palm, body space), the forearm twists to match
    if (G) { v7.copy(R.palm).applyQuaternion(q1.copy(bq[u + 1]).premultiply(q2.setFromAxisAngle(this._d, -R.phi))); v7.addScaledVector(this._d, -v7.dot(this._d)); v8.copy(G.n).addScaledVector(this._d, -G.n.dot(this._d)); tw7 = Math.atan2(v1.crossVectors(v7, v8).dot(this._d), v7.dot(v8)); }
    const t = tw7 - R.phi; let tt = t; while (tt > Math.PI) tt -= Math.PI * 2; while (tt < -Math.PI) tt += Math.PI * 2; const hand = bq[u + 2];
    hand.copy(bq[u + 1]).premultiply(q1.setFromAxisAngle(this._d, -R.phi)).premultiply(q1.setFromAxisAngle(this._n, -p[i + 6])).premultiply(q1.setFromAxisAngle(this._d, tw7)); if (G) hand.slerp(gripBasis(q2, G.d, G.n).multiply(R.ih), clamp(G.w * 2 - 1));
    bq[tw].copy(bq[u + 1]).premultiply(q1.setFromAxisAngle(this._d, tt * .62)); bp[tw].copy(bp[u + 1]); bq[u + 1].premultiply(q1.setFromAxisAngle(this._d, tt * .18));
    this.child(f1, u + 2); bq[f1].copy(hand).multiply(q1.setFromAxisAngle(R.kn, -sg * grip * .75)); this.child(f1 + 1, f1); bq[f1 + 1].copy(bq[f1]).multiply(q1.setFromAxisAngle(R.kn, -sg * grip * 1.05));
  }
  leg(sg, u, i, R, toe) {
    const p = this.pose, bq = this.bq, bp = this.bp, S = v2.copy(R.hip).applyQuaternion(bq[HIPS]).add(bp[HIPS]), T = this._t2 || (this._t2 = V()), pole = this._p2 || (this._p2 = V());
    T.set(p[i] * sg, p[i + 1] + R.ank, p[i + 2]); pole.set(p[i + 4] * sg, p[i + 5], p[i + 6]).applyQuaternion(q1.setFromAxisAngle(UP, p[4]));
    const tip = Math.max(0, p[i + 3]) * (1 - smooth(.05, .3, p[i + 1])); T.y += Math.sin(Math.min(tip, 1.2)) * R.toe.z * .55; // heel rises, ball of the foot stays down
    this.limb(S, T, pole, R.lt, R.ls, R.it, R.is, u, u + 1);
    q1.setFromEuler(eu.set(p[i + 3], p[4] * .7 + sg * .10, 0, 'YXZ')); const h = smooth(.04, .24, p[i + 1]); if (h > 0) { q2.setFromEuler(eu.set(.35 + p[i + 3] * .5, 0, 0)); q2.premultiply(bq[u + 1]); q1.slerp(q2, h); } bq[u + 2].copy(q1);
    this.child(toe, u + 2); bq[toe].copy(bq[u + 2]).multiply(q3.setFromAxisAngle(AX, -Math.min(tip, .85) * .8));
  }
  pt(i, x, y, z, out = V()) { return out.set(x, y, z).applyMatrix4(m1.fromArray(this.skel.boneMatrices, i * 16)); }
  palm(sg, out = V(), r = .15) { const R = sg > 0 ? this.h.dir.L : this.h.dir.R; return this.pt(sg > 0 ? HAL : HAR, R.pc.x + R.palm.x * r, R.pc.y + R.palm.y * r, R.pc.z + R.palm.z * r, out); }
  carry(dt = 0) { // showing off with the ball: it lies on the open right palm whatever the pose does. A hanging arm bends to the waist, a hand at the chest moves the ball in front of the body
    if (this.playback) return; const I = this.ik.R, K = this._c || (this._c = { p: V(), d: V(0, 0, 1), n: V(0, 1, 0), t: 0 }), bp = this.bp; I.w = 0; I.d = null; this.solve(); const s = bp[UAR], P = v1.copy(bp[HAR]), c = bp[CHEST], hl = this.h.dir.R.hl;
    const low = 1 - smooth(s.y - .3, s.y - .06, P.y), high = smooth(s.y + .15, s.y + .4, P.y); P.lerp(v2.set(s.x - .13, s.y - .27, s.z + .27), low); const d = v2.set(P.x - s.x - .1, 0, P.z - s.z + .06); d.normalize().addScaledVector(v3.set(-.75, 0, -.35), high * 1.4).normalize();
    const bx = P.x + d.x * hl - c.x, bz = P.z + d.z * hl - c.z, r = Math.hypot(bx, bz), need = .36 * (1 - smooth(s.y + .35, s.y + .5, P.y)); if (r < need) { const a = Math.max(bz, .1), l = Math.hypot(bx, a); P.x += bx / l * (need - r); P.z += a / l * (need - r) + Math.max(0, -bz); }
    const mid = (1 - smooth(.22, .5, Math.abs(P.x + d.x * hl - c.x))) * smooth(-.05, .1, P.z + d.z * hl - c.z) * (1 - smooth(s.y + .3, s.y + .45, P.y)); if (mid > 0) P.y = lerp(P.y, Math.min(P.y, s.y - .36), mid); const k = dt > 0 && K.t > 0 ? 1 - Math.exp(-16 * dt) : 1; K.t = 1; K.p.lerp(P, k); K.d.lerp(d, k).normalize(); K.n.set(-K.d.x * .16, 1, -K.d.z * .16).normalize(); I.p.copy(K.p); I.d = K.d; I.n = K.n; I.w = 1; const g = this.grip[1]; this.grip[1] = .3; this.solve(); this.grip[1] = g; I.w = 0;
  }
  get visible() { return this._vis; }
  set visible(v) { this._vis = v; this.group.visible = v; if (this.reg) this.reg.show(v); if (!v) { if (this.tails) this.tails.mesh.visible = false; if (this.flow?.on) this.flow.show(false); } } // at once: a hidden fighter is not updated any more
  shoulder(sg, out = V()) { const i = sg > 0 ? UAL : UAR, j = this.h.J[i]; return this.pt(i, j.x, j.y, j.z, out); }
  headPos(out = V()) { const h = this.h.head; return this.pt(HEAD, h.x, h.y, h.z, out); }
  chestPos(out = V()) { return this.pt(CHEST, 0, 1.3, 0, out); }
  eyePos(sg, out = V()) { const e = this.h.eye[sg > 0 ? 0 : 1]; return this.pt(HEAD, e.x, e.y, e.z + .02, out); }
  toBody(w, out) { this.body(); return out.copy(w).applyMatrix4(m1.copy(this.M).invert()); }
  dirBody(w, out) { this.body(); return out.copy(w).transformDirection(m1.copy(this.M).invert()); }
  update(dt, rdt) { // cloth, ghosts, aura, face
    this.bound(); this.chestPos(v1); if (dt > 0) { v2.copy(v1).sub(this.last).multiplyScalar(1 / Math.max(dt, .004)); if (!this._l || v2.length() > 30) { v2.set(0, 0, 0); this._l = 1; } this.vel.lerp(v2, 1 - Math.exp(-14 * dt)); this.last.copy(v1);
      v3.copy(this.vel).multiplyScalar(-.06).clampLength(0, .42); this.swv.addScaledVector(v3.sub(this.sway), dt * 200).multiplyScalar(Math.exp(-11 * dt)); this.sway.addScaledVector(this.swv, dt).clampLength(0, .5); }
    this.auraK = lerp(this.auraK, this.auraTo, 1 - Math.exp(-8 * rdt)); this.uAura.value = this.auraK; if (this.auraK > .03 && this.visible) this.aura().visible = true; else if (this.meshes.aura) this.meshes.aura.visible = false;
    const fT = this.reg && this.u.uSilK.value < .9 ? Math.max(this.flowTo, this.calmAura ?? .85) : this.flowTo; if (fT > .03 && !this.flow) this.flow = this.mkFlow(); if (this.flow) { this.flow.n = this.flowN; this.flow.update(rdt, fT); } if (this.reg) { this.chestPos(this.abC); this.reg.update(dt, rdt, Math.max(this.flowTo, this.auraK)); }
    for (const g of this.ghosts) if (g.visible) { g.life -= rdt * g.rate; if (g.life <= 0) g.visible = false; else g.material.uniforms.uA.value = g.life * g.a; }
    this.blinkT -= rdt; const calm = this.exT[0] + this.exT[1] + this.exT[2] === 0; this.exT[3] = calm && this.blinkT < .09 ? 1 : 0; if (this.blinkT < 0) this.blinkT = 1.2 + Math.random() * 3.5; this.expr(1 - Math.exp(-26 * rdt));
    this.group.visible = this.visible; this.tails?.update(dt); this.u.uHit.value *= Math.exp(-14 * rdt);
  }
}

// headband tails: two small verlet strips in one mesh
class Tails {
  constructor(ch, col) {
    this.ch = ch; const n = this.n = 9, ix = []; this.s = [.014, -.014].map(x => ({ x, p: Array.from({ length: n }, () => V()), o: Array.from({ length: n }, () => V()), t: x * 100 })); for (const k of [0, n * 2]) for (let i = 0; i < n - 1; i++) { const q = k + i * 2; ix.push(q, q + 1, q + 2, q + 1, q + 3, q + 2); }
    const g = new THREE.BufferGeometry(); this.a = new Float32Array(n * 12); g.setAttribute('position', new THREE.BufferAttribute(this.a, 3)); g.setIndex(ix);
    this.mesh = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ color: col, side: THREE.DoubleSide })); g.boundingSphere = ch.bs; this.mesh.renderOrder = 2; scene.add(this.mesh); this.init = false;
  }
  update(dt) {
    const c = this.ch, q = c.h.tail, n = this.n; this.mesh.visible = c.visible; if (!c.visible) { this.init = false; return; } dt = Math.min(dt, .033); const L = .042 * c.scale;
    this.s.forEach((s, side) => {
      s.t += dt; const { p, o, x: X } = s, a = c.pt(HEAD, X, q.y, q.z, v1); if (!this.init || a.distanceTo(p[0]) > 1.2) for (let i = 0; i < n; i++) { p[i].copy(a); p[i].y -= i * L; o[i].copy(p[i]); }
      p[0].copy(a); const back = c.pt(HEAD, X * 3, q.y - .02, q.z - .26, v2).sub(a), rt = c.pt(HEAD, X + 1, q.y, q.z, v5).sub(a).normalize();
      if (dt > 0) for (let i = 1; i < n; i++) { const x = p[i].x, y = p[i].y, z = p[i].z; p[i].x += (x - o[i].x) * .93 + (back.x * 6 + Math.sin(s.t * 9 + i) * 2.2) * dt * dt * 3; p[i].y += (y - o[i].y) * .93 + (-6 + Math.sin(s.t * 12 + i * 1.3) * 5) * dt * dt; p[i].z += (z - o[i].z) * .93 + back.z * 6 * dt * dt * 3; o[i].set(x, y, z); }
      for (let k = 0; k < 3; k++) for (let i = 1; i < n; i++) { v3.copy(p[i]).sub(p[i - 1]); const d = v3.length() || 1e-4; p[i].copy(p[i - 1]).addScaledVector(v3, L / d); }
      for (let i = 0; i < n; i++) { const w = .013 * (1 - i / n * .15); v3.copy(p[Math.min(i + 1, n - 1)]).sub(p[Math.max(i - 1, 0)]).normalize(); v4.crossVectors(v3, rt).addScaledVector(rt, .3 + 2.5 * Math.abs(v3.y)).normalize().multiplyScalar(w); this.a.set([p[i].x + v4.x, p[i].y + v4.y, p[i].z + v4.z, p[i].x - v4.x, p[i].y - v4.y, p[i].z - v4.z], (side * n + i) * 6); }
    }); this.init = true; this.mesh.geometry.attributes.position.needsUpdate = true;
  }
}
