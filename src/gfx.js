// Renderer, manga post-processing, camera rig
import * as THREE from 'three';
THREE.ColorManagement.enabled = false;
Math.hypot = (a, b = 0, c = 0) => Math.sqrt(a * a + b * b + c * c); // the built-in one is slow and leaves garbage; nothing here needs its overflow care
// The first material of every shader stays alive after dispose(): otherwise its program is thrown away with it and built again for the next word or ghost, in the middle of a dunk
{ const kept = new Set(), drop = THREE.Material.prototype.dispose; THREE.ShaderMaterial.prototype.dispose = function () { const k = this.vertexShader + this.fragmentShader + this.side + JSON.stringify(this.defines); if (kept.has(k) || !renderer?.properties.get(this).programs?.size) return drop.call(this); kept.add(k); held.push(this); this.uniforms = {}; }; }
const held = [];

export const clamp = (x, a = 0, b = 1) => (x < a ? a : x > b ? b : x);
export const lerp = (a, b, t) => a + (b - a) * t;
export const smooth = (a, b, x) => { x = clamp((x - a) / (b - a)); return x * x * (3 - 2 * x); };
export const damp = (a, b, k, dt) => lerp(a, b, 1 - Math.exp(-k * dt));
export const rand = (a = 1, b) => (b === undefined ? Math.random() * a : a + Math.random() * (b - a));
export const pick = a => a[(Math.random() * a.length) | 0];
export const angDiff = (a, b) => { let d = (b - a) % (Math.PI * 2); if (d > Math.PI) d -= Math.PI * 2; if (d < -Math.PI) d += Math.PI * 2; return d; };
export const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);

export const scene = new THREE.Scene();
export const world = new THREE.Group();      // everything that disappears in "void" cuts
scene.add(world);
export const overlay = new THREE.Scene();    // screen space quads, goes through post too
export const ocam = new THREE.OrthographicCamera(-1, 1, 1, -1, -10, 10);
export const camera = new THREE.PerspectiveCamera(60, 1, 0.08, 400);

export const FAR = 3; // layer: what the wet floor mirrors
export const mir = { tex: { value: null }, m: { value: new THREE.Matrix4() }, k: { value: 0 } }, outdoors = { value: 0 }, dim = { value: 1 };
export let renderer, rt;
const postU = {
  tScene: { value: null }, uRes: { value: new THREE.Vector2(1, 1) }, uTime: { value: 0 },
  uChroma: { value: 0 }, uZoom: { value: 0 }, uLines: { value: 0 }, uInk: { value: 0 }, uInkTh: { value: .45 },
  uBars: { value: 0 }, uVig: { value: .2 }, uSat: { value: 1.08 }, uCenter: { value: new THREE.Vector2(.5, .5) },
  uLineCol: { value: new THREE.Color('#fff') }, uInkA: { value: new THREE.Color('#0a0508') }, uInkB: { value: new THREE.Color('#fff') },
  uFlash: { value: new THREE.Vector4(1, 1, 1, 0) }, uTear: { value: 0 },
  tGlow: { value: null }, uBloom: { value: .5 }, uCon: { value: .28 }, uSh: { value: new THREE.Color('#1a1238') }, uHi: { value: new THREE.Color('#fff0d8') }, uSun: { value: new THREE.Vector3(.5, .5, 0) }, uSunC: { value: new THREE.Color('#ffe0b0') }, uSunK: { value: 1 }, uShaft: { value: .5 },
};
export const post = postU;

const postMat = new THREE.ShaderMaterial({
  uniforms: postU, depthTest: false, depthWrite: false,
  vertexShader: `varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }`,
  fragmentShader: `
precision highp float;
varying vec2 vUv;
uniform sampler2D tScene; uniform vec2 uRes,uCenter;
uniform float uTime,uChroma,uZoom,uLines,uInk,uInkTh,uBars,uVig,uSat,uTear;
uniform vec3 uLineCol,uInkA,uInkB,uSh,uHi,uSun,uSunC; uniform vec4 uFlash; uniform sampler2D tGlow; uniform float uBloom,uCon,uShaft;
float h1(float n){return fract(sin(n*12.9898)*43758.5453);}
float speed(vec2 p,float amt){
  float a=atan(p.y,p.x)/6.2831853, r=length(p), s=0., tk=floor(uTime*16.);
  for(int i=0;i<3;i++){
    float fi=float(i), n=54.+fi*43., k=a*n, id=mod(floor(k)+n,n), f=abs(fract(k)-.5)*2.;
    float h=h1(id+fi*91.+mod(tk,97.)*7.3), st=mix(1.15,.28,amt)*mix(.8,1.5,h1(id*1.7+fi*13.+mod(tk,89.)*3.1));
    float w=clamp((r-st)*1.1,0.,1.);
    s=max(s,step(.45,h)*step(st,r)*(1.-smoothstep(w-.12,w,f)));
  }
  return s;
}
// steps on edges are smoothed along the edge: catches what multisampling misses (cut out leaves, hair, stripes on the clothes)
const vec3 LU=vec3(.299,.587,.114);
vec3 edge(vec2 u){
  vec2 p=1./uRes; vec3 m=texture2D(tScene,u).rgb; float a=dot(texture2D(tScene,u+p*vec2(-1.,-1.)).rgb,LU),b=dot(texture2D(tScene,u+p*vec2(1.,-1.)).rgb,LU),c=dot(texture2D(tScene,u+p*vec2(-1.,1.)).rgb,LU),d=dot(texture2D(tScene,u+p).rgb,LU),l=dot(m,LU);
  float lo=min(l,min(min(a,b),min(c,d))),hi=max(l,max(max(a,b),max(c,d))); if(hi-lo<max(.05,hi*.13)) return m;
  vec2 q=vec2(c+d-a-b,a+c-b-d); q=clamp(q/(min(abs(q.x),abs(q.y))+max((a+b+c+d)*.03,.008)),-8.,8.)*p;
  vec3 A=.5*(texture2D(tScene,u-q/6.).rgb+texture2D(tScene,u+q/6.).rgb),B=A*.5+.25*(texture2D(tScene,u-q*.5).rgb+texture2D(tScene,u+q*.5).rgb); float k=dot(B,LU); return k<lo||k>hi?A:B;
}
void main(){
  vec2 uv=vUv, asp=vec2(uRes.x/uRes.y,1.); if(asp.x<1.) asp/=asp.x*1.25;
  if(uTear>.001){ float b=floor(uv.y*26.); uv.x+=(h1(b+floor(uTime*24.))-.5)*uTear*step(.55,h1(b*3.+floor(uTime*20.))); }
  vec2 d=uv-uCenter; vec3 c;
  if(uZoom>.002){ c=vec3(0.); float j=h1(dot(uv,vec2(91.7,37.3)))*.5;
    for(int i=0;i<9;i++){ float t=(float(i)+j)/9.; vec2 q=uCenter+d*(1.-uZoom*t);
      c+=vec3(texture2D(tScene,q+d*uChroma).r,texture2D(tScene,q).g,texture2D(tScene,q-d*uChroma).b); }
    c/=9.; }
  else if(uChroma>.001) c=vec3(texture2D(tScene,uv+d*uChroma).r,edge(uv).g,texture2D(tScene,uv-d*uChroma).b);
  else c=edge(uv);
  float l=dot(c,vec3(.299,.587,.114));
  if(uInk<.5){ vec3 gl=texture2D(tGlow,uv).rgb; c+=gl*uBloom*(1.-c*.65);
    if(uSun.z>.01){ if(uShaft>.01){ vec2 st=(uSun.xy-uv)*.075; vec2 su=uv+st*h1(dot(gl_FragCoord.xy,vec2(.0671,.0437))); float a=0.,w=1.; for(int i=0;i<11;i++){ a+=dot(texture2D(tGlow,su).rgb,vec3(.4,.4,.2))*w; w*=.90; su+=st; } c+=uSunC*uSun.z*uShaft*max(a/6.9-.10,0.)*(1.-c*.75); } vec2 q=(uv-uSun.xy)*vec2(uRes.x/uRes.y,1.); float r=length(q); c+=uSunC*uSun.z*(.30*exp(-r*2.6)+.10*exp(-r*r*.9)); }
    l=dot(c,vec3(.299,.587,.114)); vec3 k=clamp(c,0.,1.3); k=k*(1.+uCon*.16*k)/(1.+uCon*.16); k=mix(k,k*k*(3.-2.*min(k,1.)),uCon*step(k,vec3(1.))); k+=uSh*.10*(1.-smoothstep(0.,.45,l)); k*=mix(vec3(1.),uHi,smoothstep(.45,1.,l)*.55); c=k; l=dot(c,vec3(.299,.587,.114)); }
  c=mix(vec3(l),c,uSat);
  vec2 p=d*asp;
  float ln=uLines>.01?speed(p,uLines):0.;
  if(uInk>.5){
    vec2 g=mat2(.707,-.707,.707,.707)*gl_FragCoord.xy/max(3.,uRes.x/130.); g=fract(g)-.5;
    float dot_=length(g)*.5-.18;
    float v=smoothstep(uInkTh-.015,uInkTh+.015,l+dot_*.55*(1.-smoothstep(.0,.3,abs(l-uInkTh))));
    float rad=speed(p,.95)*step(.35,length(p));
    v=max(v,rad*step(.5,uInk));
    c=mix(uInkA,uInkB,v);
  } else c=mix(c,uLineCol,ln*.92);
  c*=1.-uVig*smoothstep(.45,1.25,length((vUv-.5)*vec2(1.25,1.)*1.5));
  c=mix(c,uFlash.rgb,uFlash.a);
  float by=(vUv.x-.5)*.035; float e=uBars;
  if(e>.001){ float m=max(step(vUv.y+by,e),step(1.-e,vUv.y+by)); c=mix(c,vec3(.03,.02,.03),m); }
  c+=(fract(sin(dot(gl_FragCoord.xy+uTime,vec2(12.9898,78.233)))*43758.5453)-.5)*.016;
  gl_FragColor=vec4(c,1.);
}` });
const postScene = new THREE.Scene();
const fsTri = new THREE.BufferGeometry();
fsTri.setAttribute('position', new THREE.BufferAttribute(new Float32Array([-1, -1, 0, 3, -1, 0, -1, 3, 0]), 3));
fsTri.setAttribute('uv', new THREE.BufferAttribute(new Float32Array([0, 0, 2, 0, 0, 2]), 2));
{ const m = new THREE.Mesh(fsTri, postMat); m.frustumCulled = false; postScene.add(m); }

// ---- glow: bright parts at a quarter size, blurred twice
const FS2 = f => new THREE.ShaderMaterial({ depthTest: false, depthWrite: false, uniforms: { t: { value: null }, d: { value: new THREE.Vector2() } }, vertexShader: 'varying vec2 v; void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}', fragmentShader: 'precision mediump float; varying vec2 v; uniform sampler2D t; uniform vec2 d; ' + f });
const brightM = FS2('void main(){vec3 c=(texture2D(t,v+d*vec2(-1.,-1.)).rgb+texture2D(t,v+d*vec2(1.,-1.)).rgb+texture2D(t,v+d*vec2(-1.,1.)).rgb+texture2D(t,v+d*vec2(1.,1.)).rgb)*.25;float m=max(c.r,max(c.g,c.b)),n=min(c.r,min(c.g,c.b));gl_FragColor=vec4(c*smoothstep(.72,1.05,m+(m-n)*.12),1.);}');
const blurM = FS2('void main(){vec3 c=texture2D(t,v).rgb*.227;c+=(texture2D(t,v+d*1.385).rgb+texture2D(t,v-d*1.385).rgb)*.316;c+=(texture2D(t,v+d*3.231).rgb+texture2D(t,v-d*3.231).rgb)*.0703;gl_FragColor=vec4(c,1.);}');
let gA, gB; const gScene = new THREE.Scene(), gMesh = new THREE.Mesh(fsTri, brightM); gMesh.frustumCulled = false; gScene.add(gMesh);
function pass(m, src, dst, x, y) { m.uniforms.t.value = src; m.uniforms.d.value.set(x, y); gMesh.material = m; renderer.setRenderTarget(dst); renderer.render(gScene, ocam); }
function glow() { const w = gA.width, h = gA.height; pass(brightM, rt.texture, gA, .8 / w, .8 / h); for (const k of [1.2, 2.6]) { pass(blurM, gA.texture, gB, k / w, 0); pass(blurM, gB.texture, gA, 0, k / h); } postU.tGlow.value = gA.texture; }
export const sunDir = new THREE.Vector3(0, 1, 0); const sv = new THREE.Vector3(), sf = new THREE.Vector3();

// ---- "void" backdrop: flat graphic backgrounds for edit cuts
export const voidU = { uMode: { value: 0 }, uA: { value: new THREE.Color() }, uB: { value: new THREE.Color() }, uC: { value: new THREE.Color() }, uTime: postU.uTime, uRes: postU.uRes, uDir: { value: 0 }, uP: { value: new THREE.Vector2(.5, .5) } };
const voidMesh = new THREE.Mesh(fsTri, new THREE.ShaderMaterial({
  uniforms: voidU, depthTest: false, depthWrite: false,
  vertexShader: `varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.9999,1.); }`,
  fragmentShader: `precision highp float; varying vec2 vUv; uniform float uMode,uTime,uDir; uniform vec2 uRes,uP; uniform vec3 uA,uB,uC;
float h1(float n){return fract(sin(n*12.9898)*43758.5453);}
float h2(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
void main(){
  vec2 p=(vUv-uP)*vec2(uRes.x/uRes.y,1.); float ca=cos(uDir),sa=sin(uDir); vec2 q=vec2(ca*p.x+sa*p.y,-sa*p.x+ca*p.y); vec3 c=uA;
  if(uMode<.5){ // directional speed streaks
    for(int i=0;i<4;i++){ float fi=float(i), n=14.+fi*17., id=floor(q.y*n+fi*3.7), f=abs(fract(q.y*n+fi*3.7)-.5)*2., h=h1(id+fi*31.);
      float x=q.x*(.35+h*.5)+uTime*(2.5+h*4.)+h*10.; float seg=fract(x), on=step(.42,h1(floor(x)+id*7.+fi));
      float w=on*smoothstep(0.,.75,seg)*step(seg,.97)*(.25+.75*h); vec3 k=mod(fi,2.)<.5?uB:uC; c=mix(c,k,step(f,w)*(fi<1.5?1.:.85)); }
  } else if(uMode<1.5){ // radial burst + halftone
    float a=atan(p.y,p.x)/6.2831853, r=length(p); float tk=floor(uTime*12.);
    for(int i=0;i<2;i++){ float fi=float(i),n=36.+fi*40.,k=a*n,id=mod(floor(k)+n,n),f=abs(fract(k)-.5)*2.;
      float st=.12+.35*h1(id+fi*17.+mod(tk,83.)*5.); c=mix(c,fi<.5?uB:uC,step(st,r)*step(f,clamp((r-st)*2.,0.,.95))*step(.35,h1(id*3.+fi+mod(tk,71.)))); }
  } else if(uMode<2.5){ // halftone panel: big diagonal field, dots fading
    vec2 g=mat2(.707,-.707,.707,.707)*gl_FragCoord.xy/(uRes.y/72.); vec2 f=fract(g)-.5; float t=clamp((q.y+.55)*1.05,0.,1.); c=mix(uB,uA,step(.72*(1.-t),length(f)));
    float s=smoothstep(.0,.002,abs(q.x+.05+q.y*.25)-.19); c=mix(mix(uC,uA,.0),c,s);
  } else if(uMode<3.5){ // space
    vec2 g=p*26.; vec2 id=floor(g); float h=h2(id); vec2 o=vec2(h2(id+3.),h2(id+9.))*.7+.15; float s=step(.8,h)*(1.-smoothstep(.02,.05+.06*h2(id+1.),length(fract(g)-o)));
    float n=ns(p*3.+vec2(0.,uTime*.1))*.6+ns(p*7.)*.4; c=mix(uA,uB,smoothstep(.45,.5,n)*.55); c=mix(c,uB*1.25,smoothstep(.62,.66,n)*.5); c=mix(c,vec3(1.),s);
  } else if(uMode>4.5){ // two worlds pushing each other, a bright crack between them
    float tk=floor(uTime*14.), y=p.y, tr=abs(fract(y*2.1+h1(mod(tk,61.))*.3)*2.-1.), t2=abs(fract(y*6.7+h1(mod(tk,53.)+7.))*2.-1.); float e=uDir+(tr-.5)*.13+(t2-.5)*.05-y*.16, d=p.x-e, px=1.5/uRes.y; vec3 k=d<0.?uA:uB;
    float a=atan(y,d)/6.2831853, r=length(vec2(d,y)), n=44.*a, id=mod(floor(n)+44.,44.), f=abs(fract(n)-.5)*2.; float st=.1+.4*h1(id+mod(tk,83.)*5.); c=mix(k*.34,k,smoothstep(-px*30.,px*30.,clamp((r-st)*1.8,0.,.92)-f)*step(st,r)); c=mix(c,mix(k,vec3(1.),.45),exp(-abs(d)*9.)*.75); c=mix(c,uC,1.-smoothstep(.012-px,.012+px*2.,abs(d)-.016*t2));
  } else { // ink flames rising
    float n=ns(vec2(p.x*5.,p.y*2.6-uTime*3.2))*.6+ns(vec2(p.x*12.,p.y*6.-uTime*5.))*.4; float y=p.y+.5; float v=n+ (.62-y)*.95;
    c=mix(uA,uB,step(.62,v)); c=mix(c,uC,step(.92,v)); }
  gl_FragColor=vec4(c,1.);
}` }));
voidMesh.frustumCulled = false; voidMesh.renderOrder = -1000; voidMesh.visible = false; scene.add(voidMesh);
export function setVoid(mode, a, b, c, dir = 0, px = .5, py = .5) {
  if (mode === null) { voidMesh.visible = false; world.visible = true; return; }
  voidMesh.visible = true; world.visible = false;
  voidU.uMode.value = mode; voidU.uA.value.set(a); voidU.uB.value.set(b); voidU.uC.value.set(c || b); if (calm.show()) for (const u of [voidU.uA, voidU.uB, voidU.uC]) { const v = u.value, l = v.r * .3 + v.g * .59 + v.b * .11; if (l > .78) v.multiplyScalar(.78 / l); } /* no glaring white behind the ults */ voidU.uDir.value = dir; voidU.uP.value.set(px, py);
}
export const inVoid = () => voidMesh.visible;

// ---- sizing with dynamic resolution
// what the player picked: q auto | low | mid | high | max, glow, full (detailed models for everybody), shake
export const gset = { q: 'auto', glow: true, mirror: true, full: false, shake: true, flash: true };
const DENS = { low: 1, mid: 1.5, high: 2, max: 3 }, AUTO = [1, .86, .74]; let auto = 0, W = 1, H = 1, dark = false;
function density() { const d = devicePixelRatio || 1; if (gset.q === 'auto') return Math.min(d, 2) * AUTO[auto]; const k = DENS[gset.q]; return d < 1.5 ? d * { low: .7, mid: .85, high: 1, max: 1.5 }[gset.q] : Math.min(d, k); }
export function setGfx(o) { Object.assign(gset, o); if (!DENS[gset.q]) gset.q = 'auto'; Object.assign(ad, { t: 0, n: 0, bad: 0, was: 0, good: 0, hold: 0, wait: 30, up: 0, need: 8 }); auto = 0; if (renderer) resize(); }
export const gfxInfo = () => ({ w: postU.uRes.value.x, h: postU.uRes.value.y, fps: ad.fps, auto });
export function initGfx(canvas) {
  renderer = new THREE.WebGLRenderer({ canvas, antialias: false, alpha: false, stencil: false, powerPreference: 'high-performance', preserveDrawingBuffer: false });
  renderer.outputColorSpace = THREE.LinearSRGBColorSpace;
  renderer.autoClear = false;
  rt = new THREE.WebGLRenderTarget(4, 4, { samples: 4, stencilBuffer: true, depthBuffer: true });
  postU.tScene.value = rt.texture; gA = new THREE.WebGLRenderTarget(4, 4, { depthBuffer: false }); gB = new THREE.WebGLRenderTarget(4, 4, { depthBuffer: false }); rM = new THREE.WebGLRenderTarget(4, 4, { depthBuffer: true, stencilBuffer: false }); mir.tex.value = rM.texture;
  resize(); addEventListener('resize', resize);
}
export let aspect = 1;
export function resize() {
  W = innerWidth; H = innerHeight; aspect = W / H;
  const pr = density(); if (rt.samples !== (pr > 2 ? 2 : 4)) { rt.dispose(); rt.samples = pr > 2 ? 2 : 4; } dark = false; // very dense pixels need less smoothing
  renderer.setPixelRatio(pr); renderer.setSize(W, H, false);
  const w = Math.round(W * pr), h = Math.round(H * pr);
  rt.setSize(w, h); gA.setSize(w >> 2, h >> 2); gB.setSize(w >> 2, h >> 2); const mk = Math.min(.5, 620 / w); rM.setSize(Math.round(w * mk), Math.round(h * mk)); postU.uRes.value.set(w, h);
  camera.aspect = aspect; camera.updateProjectionMatrix();
  ocam.left = -aspect; ocam.right = aspect; ocam.updateProjectionMatrix();
}
export const noScale = { on: false };
const ad = { t: 0, n: 0, bad: 0, was: 0, good: 0, hold: 0, wait: 30, up: 0, fps: 60, ft: 0, fn: 0 };
// auto: lower the density only while that really makes the game faster, and give it back as soon as the phone copes.
// A phone in power saving mode is locked at 30 frames: there a blurred picture would win nothing
export function adapt(dt) {
  ad.ft += dt; ad.fn++; if (ad.ft >= .5) { ad.fps = Math.round(ad.fn / ad.ft); ad.ft = ad.fn = 0; }
  if (noScale.on || gset.q !== 'auto') return; ad.t += dt; ad.n++; if (dt > 1 / 42) ad.bad++; if (ad.t < 2) return;
  const avg = ad.t / ad.n, bad = ad.bad / ad.n, go = n => { auto = n; resize(); }; ad.hold -= ad.t; ad.t = ad.n = ad.bad = 0;
  if (ad.was) { const helped = avg < ad.was * .92; ad.was = 0; if (!helped) { go(auto - 1); ad.hold = ad.wait; ad.wait = Math.min(600, ad.wait * 2); return; } }
  if (bad > .6) { ad.good = 0; if (auto < AUTO.length - 1 && ad.hold <= 0) { if (ad.up) { ad.up = 0; ad.need = Math.min(120, (ad.need || 8) * 2); } ad.was = avg; go(auto + 1); } }
  else if (bad < .1 && avg < 1 / 52 && auto > 0) { if (++ad.good >= (ad.need || 8)) { ad.good = 0; ad.up = 1; go(auto - 1); } }
}
// the court mirrored in the floor: the same picture seen from under it, small, only the big things
let rM; const mCam = new THREE.PerspectiveCamera(); mCam.layers.set(FAR); mCam.matrixAutoUpdate = true; const mP = new THREE.Vector3(), mF = new THREE.Vector3(), mU = new THREE.Vector3(), mC = new THREE.Color();
function mirror() {
  const on = gset.mirror && gset.q !== 'low' && auto < 2 && world.visible && !voidMesh.visible && camera.position.y > .05; mir.k.value = on ? 1 : 0; outdoors.value = world.visible && !voidMesh.visible ? 1 : 0; if (!on) return;
  camera.updateMatrixWorld(); mP.setFromMatrixPosition(camera.matrixWorld); camera.getWorldDirection(mF); mU.setFromMatrixColumn(camera.matrixWorld, 1); mCam.position.set(mP.x, -mP.y, mP.z); mCam.up.set(mU.x, -mU.y, mU.z); mCam.lookAt(mP.x + mF.x, -mP.y - mF.y, mP.z + mF.z); mCam.projectionMatrix.copy(camera.projectionMatrix); mCam.projectionMatrixInverse.copy(camera.projectionMatrixInverse); mCam.updateMatrixWorld();
  mir.m.value.multiplyMatrices(mCam.projectionMatrix, mCam.matrixWorldInverse); renderer.getClearColor(mC); const a = renderer.getClearAlpha(); renderer.setClearColor(0, 0); renderer.setRenderTarget(rM); renderer.clear(); renderer.render(scene, mCam); renderer.setClearColor(mC, a);
}
export function render() {
  mirror();
  renderer.setRenderTarget(rt); renderer.clear(); renderer.render(scene, camera);
  renderer.clearDepth(); renderer.render(overlay, ocam); if (want) photo();
  const vo = voidMesh.visible, on = world.visible && !vo; camera.getWorldDirection(sf); const fd = sf.dot(sunDir); sv.copy(camera.position).addScaledVector(sunDir, 50).project(camera); postU.uSun.value.set(sv.x * .5 + .5, sv.y * .5 + .5, on && fd > 0 ? postU.uSunK.value * smooth(.35, .95, fd) : 0);
  if (gset.glow) glow(); else if (!dark) { dark = true; renderer.setRenderTarget(gA); renderer.clear(); postU.tGlow.value = gA.texture; } renderer.setRenderTarget(null); renderer.render(postScene, ocam);
}

// draws every object once, hidden ones too, into a single pixel: shaders and buffers are ready before the match and not at the first dunk
export function warmAll() {
  const L = []; for (const s of [scene, overlay]) s.traverse(o => { L.push(o, o.visible, o.frustumCulled); o.visible = true; o.frustumCulled = false; }); renderer.setRenderTarget(rt); rt.scissorTest = true; rt.scissor.set(0, 0, 1, 1); renderer.setRenderTarget(rt);
  try { renderer.render(scene, camera); renderer.render(overlay, ocam); } finally { rt.scissorTest = false; rt.scissor.set(0, 0, rt.width, rt.height); renderer.setRenderTarget(null); for (let i = 0; i < L.length; i += 3) { L[i].visible = L[i + 1]; L[i].frustumCulled = L[i + 2]; } }
}

// a photograph of the frame for the ult that breaks the screen like a pane of glass
const copyM = FS2('void main(){gl_FragColor=texture2D(t,v);}'); let shotRT = null, want = false; export const snap = { tex: { value: null }, blind: false, take(b = false) { want = true; this.blind = b; }, get ready() { return !want; }, drop() { shotRT?.dispose(); shotRT = null; this.tex.value = null; } };
function photo() { want = false; const w = rt.width >> (rt.width > 1700 ? 1 : 0), h = rt.height >> (rt.width > 1700 ? 1 : 0); shotRT ||= new THREE.WebGLRenderTarget(w, h, { depthBuffer: false }); shotRT.setSize(w, h); pass(copyM, rt.texture, shotRT, 0, 0); snap.tex.value = shotRT.texture; if (snap.blind) { renderer.setRenderTarget(rt); renderer.setClearColor(0x000000, 1); renderer.clear(); renderer.setRenderTarget(null); } }

let st = 0; // seconds of real time
// ---- screen effect envelopes (values decay to rest)
export const fx = { shake: 0, chroma: 0, zoom: 0, lines: 0, linesHold: 0, bars: 0, barsTo: 0, flash: 0, tear: 0, grey: 0, greyTo: 0, ink: [], fov: 0, roll: 0 };
const _p = V();
export function focusPost(v3) { _p.copy(v3).project(camera); if (_p.z < 1) postU.uCenter.value.set(clamp(_p.x * .5 + .5, .1, .9), clamp(_p.y * .5 + .5, .1, .9)); }
// Flashes tire the eyes, so there is one gate for all of them: faint, never close to each other, no black-white blinking, and in plain play almost none
export const calm = { show: () => false, f: -9, k: -99 }; // show(): an ult or the replay is on
const tint = (col, a) => { const c = new THREE.Color(col); postU.uFlash.value.set(c.r, c.g, c.b, a); fx.flash = a; };
export function flash(col, a = 1) { const on = calm.show(); if (!gset.flash || !(a > 0) || st - calm.f < (on ? 1.2 : 6) && st >= calm.f) return; calm.f = st; tint(col, Math.min(on ? .26 : .14, a * .34)); }
export const dip = () => { if (gset.flash) tint('#0b0709', .3); }; // a cut between two shots: a short soft shade in place of a white screen
// ink(frames): list of [seconds, dark, light, threshold]
export function ink(...frames) { const on = calm.show(); if (!gset.flash || st - calm.k < (on ? 3 : 20) && st >= calm.k) return; calm.k = st; const f = frames[0]; fx.ink = [{ d: Math.max(f[0], .09), a: f[1], b: f[2], th: f[3] ?? .45 }]; } // one still frame
export const inkHit = (col = '#e8281e', big = false) => { if (big || calm.show()) ink([.09, '#0a0508', '#ffffff', .4]); }; // in play only for the rare big moments
export const camBase = { pos: V(0, 3, 9), look: V(0, 2, 0), fov: 60, roll: 0 };
export function updateFx(dt) { // real time
  st += dt; postU.uTime.value = (postU.uTime.value + dt) % 600;
  fx.shake *= Math.exp(-7 * dt); fx.chroma *= Math.exp(-6 * dt); fx.zoom *= Math.exp(-7 * dt); fx.lines *= Math.exp(-4 * dt);
  fx.flash *= Math.exp(-9 * dt); fx.tear *= Math.exp(-8 * dt); fx.fov *= Math.exp(-6 * dt); fx.roll *= Math.exp(-6 * dt);
  fx.bars = damp(fx.bars, fx.barsTo, 14, dt); fx.grey = damp(fx.grey, fx.greyTo, 12, dt); postU.uSat.value = 1.08 - 1.04 * fx.grey;
  postU.uChroma.value = fx.chroma; postU.uZoom.value = Math.min(.5, fx.zoom); postU.uLines.value = Math.max(fx.lines, fx.linesHold);
  postU.uFlash.value.w = fx.flash < .02 ? 0 : fx.flash; postU.uBars.value = fx.bars < .002 ? 0 : fx.bars; postU.uTear.value = fx.tear;
  const f = fx.ink[0];
  if (f) { postU.uInk.value = 1; postU.uInkA.value.set(f.a); postU.uInkB.value.set(f.b); postU.uInkTh.value = f.th; f.d -= dt; if (f.d <= 0) fx.ink.shift(); }
  else postU.uInk.value = 0;
  camera.position.copy(camBase.pos); camera.up.set(0, 1, 0); camera.lookAt(camBase.look);
  const s = fx.shake * fx.shake * (gset.shake ? 1 : .1), n = k => Math.sin(st * 61 * k + k * 9) * .6 + Math.sin(st * 97 * k + k * 3) * .4;
  camera.rotateZ(camBase.roll + fx.roll + n(1.1) * s * .06); camera.rotateX(n(1) * s * .05); camera.rotateY(n(.9) * s * .05);
  const fov = camBase.fov + fx.fov; if (Math.abs(fov - camera.fov) > .01) { camera.fov = fov; camera.updateProjectionMatrix(); }
  camera.updateMatrixWorld();
}
export function canvasTex(w, h, draw, opt = {}) {
  const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'); draw(g, w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.NoColorSpace; t.anisotropy = opt.aniso || 4;
  if (opt.repeat) t.wrapS = t.wrapT = THREE.RepeatWrapping; return t;
}
