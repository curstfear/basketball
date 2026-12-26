// The flow: a living cloak of energy around a fighter, drawn as one smooth shape. Capsules follow the bones (plus tails, ears, horns, wings, blades of his own), melt into each other,
// and noise pulls tongues of fire out of them. Everything is computed per pixel on one camera-facing card, so the contour is smooth at any size.
import * as THREE from 'three';
const PI = Math.PI, { sin, cos } = Math, MAX = 32;
// w: thickness; up: how high it licks; fr: tongues per metre; sp: [height, count] of spikes round the body, lb: the same for round lobes; wv: slow swell; hz: jerks per second (0 = fluid); c: light, fill, contour
export const STYLE = {
  ren: { w: 1.05, up: .62, fr: 3.4, sp: [.05, 22], wv: .03, c: ['#ffd21a', '#ff5a00', '#ff1500'], ears: [.34, .07], tails: [3, 1.1, .1] },
  yuki: { w: 1.05, up: .3, fr: 2.2, wv: .07, c: ['#d8faff', '#38b8ff', '#0a86ff'], parts: { orbit: ['shard', 9, .72] } },
  kai: { w: .95, up: .22, fr: 4, sp: [.26, 18], hz: 11, wv: 0, c: ['#fffbd0', '#ffd800', '#ffb300'], parts: { bolts: [6] } },
  kage: { w: 1.15, up: .7, fr: 2.4, wv: .08, c: ['#d98cff', '#7a1cf0', '#a020ff'], tails: [3, 1.05, .085] },
  ryuga: { w: 1.15, up: .24, fr: 3.2, sp: [.17, 18], wv: .02, c: ['#ff7a5a', '#f0062c', '#ff0030'], horns: [.2, .035], tails: [1, 1.35, .12] },
  mika: { w: 1, up: .22, fr: 2, wv: .08, c: ['#ffd6ea', '#ff5cab', '#ff2a90'], parts: { orbit: ['petal', 12, .72], ribbon: [1] } },
  bruno: { w: 1.3, up: .14, fr: 1.8, lb: [.17, 16], wv: .02, c: ['#c8ff7a', '#1fb845', '#12d84a'], parts: { orbit: ['rock', 8, .95] } },
  amara: { w: 1.05, up: .4, fr: 1.8, wv: .09, c: ['#b8fff2', '#10cfc0', '#00e0cc'], parts: { ribbon: [3] } },
  jin: { w: .85, up: .16, fr: 4.2, sp: [.2, 26], wv: 0, c: ['#e8f2ff', '#5a8cff', '#2f62ff'], blades: [7, .92, .05] },
  goro: { w: 1.3, up: .1, fr: 2.4, sp: [.23, 14], wv: .02, c: ['#a8c8ff', '#2a5cff', '#1238ff'], horns: [.16, .05] },
  taro: { w: 1, up: .42, fr: 3, sp: [.06, 20], wv: .04, c: ['#ffe88a', '#ff9412', '#ff7a00'], ears: [.12, .1], tails: [1, 1.45, .05] },
  nana: { w: .9, up: .1, fr: 2, wv: .07, c: ['#d8ffe8', '#22dca0', '#00d890'], wings: 1, parts: { orbit: ['petal', 6, .8] } },
  tetsu: { w: 1.15, up: .12, fr: 2.4, sp: [.14, 16], wv: 0, c: ['#f2ff9a', '#a4c814', '#b8e600'], parts: { orbit: ['link', 15, .8] } },
  dan: { w: 1.05, up: .5, fr: 3, sp: [.12, 20], wv: .02, c: ['#ffc0f2', '#f020b4', '#ff10b8'], parts: { orbit: ['rock', 5, .8], bolts: [3] } },
  riko: { w: 1.05, up: .16, fr: 4, sp: [.15, 24], wv: .02, c: ['#e6ff80', '#3fd01e', '#2cf000'], ears: [.24, .09], tails: [1, 1.25, .085] },
  noa: { w: .95, up: .18, fr: 2, wv: .06, c: ['#ecebff', '#7c78ff', '#5a48ff'], blades: [6, .82, .09], parts: { orbit: ['shard', 5, .8] } },
  rei: { w: 1, up: .26, fr: 2, wv: .07, c: ['#fff0c8', '#ffac30', '#ff9000'], parts: { halo: [.52, 12] } },
  zero: { w: 1.1, up: .6, fr: 3.2, sp: [.17, 20], wv: .02, c: ['#ffffff', '#b8d0ff', '#08081a'], parts: { halo: [.56, 0], orbit: ['shard', 7, .85] } },
  bit: { w: 1, up: .12, fr: 3, lb: [.13, 22], hz: 0, wv: .05, c: ['#a8f6ff', '#6a3cff', '#ff2fd0'], parts: { orbit: ['bar', 16, .82] } },
  aiko: { w: .95, up: .2, fr: 2, wv: .08, c: ['#ffffff', '#dc8cff', '#b030f0'], parts: { ribbon: [4] } },
  hiro: { w: 1, up: .34, fr: 2.4, wv: .06, c: ['#ffe9a0', '#e01c4c', '#ffb400'], parts: { orbit: ['card', 9, .84] } },
  gin: { w: 1.2, up: .1, fr: 2.4, sp: [.18, 20], wv: .01, c: ['#ffc8b8', '#ff4426', '#2a6cff'], parts: { orbit: ['rock', 6, .9], bolts: [4] } },
  sena: { w: 1, up: .3, fr: 2.2, wv: .07, c: ['#ffe0b0', '#ff7a14', '#1090ff'], parts: { halo: [.6, 0], orbit: ['shard', 5, .8] } },
  vlad: { w: 1.1, up: .5, fr: 2.8, sp: [.1, 14], wv: .05, c: ['#ff8a9c', '#8c0424', '#ff1c48'], horns: [.15, .03], tails: [2, 1.2, .09], parts: { orbit: ['bat', 7, .9] } },
  jay: { w: .95, up: .34, fr: 3, sp: [.12, 20], hz: 7, wv: .02, c: ['#d6f2ff', '#1e9aff', '#ff3a30'], parts: { halo: [.62, 0], bolts: [2] } },
  lola: { w: 1, up: .2, fr: 2, lb: [.15, 16], wv: .05, c: ['#fff6e6', '#ff8a78', '#ff4a58'], ears: [.42, .055], parts: { orbit: ['petal', 7, .8] } },
  nami: { w: 1.1, up: .46, fr: 1.6, wv: .12, c: ['#e4ffff', '#18b4e8', '#0070e0'], tails: [2, 1.15, .1], parts: { ribbon: [4] } },
  lei: { w: .98, up: .55, fr: 3.6, sp: [.1, 26], wv: .02, c: ['#fff8c0', '#ffc400', '#ff9a00'], tails: [1, 1.5, .055] },
  anj: { w: .95, up: .24, fr: 2, wv: .07, c: ['#ffffff', '#ffe08a', '#ffb800'], wings: 1.25, parts: { halo: [.5, 12] } },
  rex: { w: 1.2, up: .08, fr: 2.6, sp: [.13, 12], hz: 5, wv: 0, c: ['#ffe2b8', '#ff7a14', '#ff5200'], blades: [4, .95, .1], parts: { orbit: ['bar', 8, .95] } },
  astra: { w: 1.05, up: .42, fr: 2, wv: .1, c: ['#ffe0fa', '#a060ff', '#ff50d0'], tails: [4, 1.15, .07], parts: { halo: [.6, 0], orbit: ['shard', 12, .9] } },
  absolute: { w: 1.25, up: .6, fr: 2.4, sp: [.11, 14], wv: .06, c: ['#ffd8b0', '#8a0c20', '#ffe2a0'], prism: .8, tails: [3, 1.45, .085] },
  akuma: { w: 1.2, up: .72, fr: 3, sp: [.16, 18], wv: .03, c: ['#eaffb0', '#38c81a', '#0a2a08'], horns: [.32, .05], tails: [3, 1.4, .1], parts: { bolts: [4] } },
};
// the player's own fighter keeps the shape of his body type and burns in his own colours
export const styleOf = s => { if (STYLE[s.id]) return STYLE[s.id]; const a = new THREE.Color(s.aura); return { ...(STYLE[s.body] || STYLE.ren), c: ['#' + a.clone().lerp(new THREE.Color('#fff'), .65).getHexString(), s.aura, s.aura] }; };

const CVS = `uniform vec4 uBox; uniform float uZ; varying vec2 vP; void main(){ vP=mix(uBox.xy,uBox.zw,position.xy); gl_Position=projectionMatrix*vec4(vP,uZ,1.);
 float zb=min(uZ+2.2,-.3); vec4 b=projectionMatrix*vec4(0.,0.,zb,1.); gl_Position.z=b.z/b.w*gl_Position.w; }`; // one depth for the whole card, a step towards the camera: the floor does not cut its hem
const CFS = `precision highp float; varying vec2 vP; uniform vec4 uSeg[${MAX}]; uniform vec2 uRad[${MAX}]; uniform int uCnt; uniform vec2 uUp2,uVl,uC0; uniform vec3 uCa,uCb,uCc; uniform vec4 uSp; uniform float uSee,uPr,uLick,uFr,uWv,uHz,uTime,uW,uPx;
float h2(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
float vn(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*f*(f*(f*6.-15.)+10.); return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y); }
float sd(vec2 p){ float d=9.; for(int i=0;i<${MAX};i++){ if(i>=uCnt) break; vec4 s=uSeg[i]; vec2 pa=p-s.xy,ba=s.zw-s.xy; float h=clamp(dot(pa,ba)/max(dot(ba,ba),1e-5),0.,1.),e=length(pa-ba*h)-mix(uRad[i].x,uRad[i].y,h),m=max(.12-abs(d-e),0.)/.12; d=min(d,e)-m*m*.03; } return d; }
void main(){ vec2 sd2=vec2(uUp2.y,-uUp2.x),r=vP-uC0; float s=dot(r,sd2),u=dot(r,uUp2),t=uTime;
 float n=vn(vec2(s*uFr+.6*sin(u*2.6-t*2.4),u*1.15-t*2.3)),n2=vn(vec2(s*uFr*1.9+9.,u*2.1-t*3.7)),tg=smoothstep(.22,.95,n*.72+n2*.28),hi=smoothstep(-1.,.8,u);
 vec2 q=vP-uUp2*uLick*uW*tg*(.18+.82*hi)+uVl*(.25+1.1*tg)+sd2*sin(u*4.2-t*3.1)*.035*uW*(.3+uLick);
 float d=sd(q),d0=d,an=atan(s,u);
 if(uSp.x>0.){ float x=an*uSp.y*.159155,c=floor(x),f=abs(fract(x)*2.-1.),tq=uHz>0.?floor(t*uHz)*3.7:t*1.5; d-=uSp.x*uW*pow(1.-f,1.55)*(.25+.95*vn(vec2(c*7.31+3.,tq))); }
 if(uSp.z>0.){ float x=an*uSp.w*.159155,c=floor(x); d-=uSp.z*uW*(sin(3.14159*fract(x)))*(.45+.55*vn(vec2(c*5.17,t*1.1))); }
 d-=uWv*uW*(.5+.3*sin(an*5.+t*1.9)+.2*sin(an*8.-t*2.7));
 float dg=d; float mpp=max(length(dFdx(vP)),1e-5),g=length(vec2(dFdx(d),dFdy(d)))/mpp; d/=clamp(g,.5,2.4);
 float cw=max(.03+.022*step(.1,uPr),uPx*2.6),aa=mpp*1.1;
 float flow=vn(vec2(s*3.1+sin(u*3.-t*2.)*.4,u*1.7-t*2.6)); float hot=smoothstep(.0,.05,-d0-.085-.17*flow),mid=smoothstep(.0,.04,-d0+.015-.15*vn(vec2(s*4.3+7.,u*1.9-t*3.1)));
 vec3 fc=mix(mix(uCb,uCc,.4*smoothstep(-.14,.06,d0)),mix(uCb,uCa,.62),hot*.55+mid*.3); float fa=mix(.82,.7,hot);
 float inn=smoothstep(aa,-aa,d+cw),out1=smoothstep(aa,-aa,d); vec3 rc=mix(uCc,.60+.40*cos(6.2832*(an*.159+u*.22-t*.16+vec3(0.,.33,.67))),uPr); if(uPr>.1){ vec3 r2=.60+.40*cos(6.2832*(an*.159+u*.22-t*.16+.10+vec3(0.,.33,.67))); float k1=smoothstep(-.02,.02,-d0+.03-.20*vn(vec2(s*3.6+7.,u*1.5-t*3.1))),k2=smoothstep(-.015,.015,-d0-.05-.22*flow); vec3 nt=mix(vec3(.09,.03,.26),r2*r2*.5,.45); fc=mix(mix(nt,r2*.80,k1),mix(r2,vec3(1.,.98,.95),.62),k2); fa=mix(mix(.80,.76,k1),.86,k2); } vec3 c=mix(rc,fc,inn); float a=mix(mix(.85,1.,uSee),fa*uSee,inn)*out1;
 float gl=exp(-max(dg,0.)*11.)*.5*(.4+.6*uSee)*(1.-out1); c=mix(c,rc,1.-out1); a=max(a,gl); a*=smoothstep(.02,.3,uW); if(a<.012) discard; gl_FragColor=vec4(c,a); }`;

// ---- parts that are not one with the cloud. Every vertex: aP (t along, phase, edge 0..1, kind), aQ (extra)
class Build {
  constructor() { this.o = []; this.p = []; this.q = []; this.n = []; }
  v(o, p, q = [0, 0, 0, 0], n = [0, 0, 0]) { this.o.push(...o); this.p.push(...p); this.q.push(...q); this.n.push(...n); }
  geo() { const g = new THREE.BufferGeometry(), at = (k, a, s) => g.setAttribute(k, new THREE.BufferAttribute(new Float32Array(a), s)); at('position', this.o, 3); at('aP', this.p, 4); at('aQ', this.q, 4); at('normal', this.n, 3); return g; }
  // flat shape: a fan from the centre, edge = 1 on the outline
  fan(kind, ph, c, pts, q) { for (let i = 0; i < pts.length; i++) { const a = pts[i], b = pts[(i + 1) % pts.length]; this.v(c, [0, ph, 0, kind], q); this.v(a, [1, ph, 1, kind], q); this.v(b, [1, ph, 1, kind], q); } }
}
const SHAPES = {
  card: s => [[-.62 * s, .9 * s, 0], [.62 * s, .9 * s, 0], [.62 * s, -.9 * s, 0], [-.62 * s, -.9 * s, 0]].map(p => p.map(v => v * 1.15)), bar: s => [[-.28 * s, 1.5 * s, 0], [.28 * s, 1.5 * s, 0], [.28 * s, -1.1 * s, 0], [-.28 * s, -1.1 * s, 0]], bat: s => [[0, .25, 0], [.35, .6, 0], [1.5, .75, 0], [1.25, -.2, 0], [.8, .05, 0], [.45, -.35, 0], [0, -.55, 0], [-.45, -.35, 0], [-.8, .05, 0], [-1.25, -.2, 0], [-1.5, .75, 0], [-.35, .6, 0]].map(p => p.map(v => v * s * 1.1)),
  shard: s => [[0, 1.5 * s, 0], [.42 * s, .25 * s, 0], [.2 * s, -.9 * s, 0], [-.3 * s, -.6 * s, 0], [-.4 * s, .3 * s, 0]], petal: s => Array.from({ length: 10 }, (_, i) => { const a = i / 10 * PI * 2; return [sin(a) * .5 * s * (1 - .35 * cos(a)), -cos(a) * .9 * s, 0]; }),
  rock: s => [[0, .8 * s, 0], [.75 * s, .35 * s, 0], [.6 * s, -.5 * s, 0], [-.15 * s, -.8 * s, 0], [-.8 * s, -.2 * s, 0], [-.5 * s, .55 * s, 0]], link: s => Array.from({ length: 10 }, (_, i) => { const a = i / 10 * PI * 2; return [cos(a) * 1.15 * s, sin(a) * .62 * s, 0]; }),
};
function partsGeo(P) {
  const g = new Build();
  if (P.halo) { const [R, tk] = P.halo, N = 40, y = 1.52; const ring = (r0, r1, sp) => { for (let i = 0; i < N; i++) { const A = i / N * PI * 2, B = (i + 1) / N * PI * 2, m = (r0 + r1) / 2, f = (r, a, e) => g.v([cos(a) * r, sin(a) * r, 0], [0, sp, e, 4], [0, y, -.28, 0]); for (const [a, b] of [[r0, m], [m, r1]]) { const e0 = a === m ? 0 : 1, e1 = b === m ? 0 : 1; f(a, A, e0); f(b, A, e1); f(b, B, e1); f(a, A, e0); f(b, B, e1); f(a, B, e0); } } }; ring(R * .92, R, 0); if (tk) { ring(R * .6, R * .64, 0); const bar = (a, r0, r1, w, sp) => { const c = [cos(a), sin(a)], s = [-sin(a), cos(a)], at = (r, v) => [c[0] * r + s[0] * v, c[1] * r + s[1] * v, 0]; g.fan(4, sp, at((r0 + r1) / 2, 0), [at(r0, -w), at(r1, -w * .6), at(r1, w * .6), at(r0, w)], [0, y, -.28, 0]); }; for (let i = 0; i < tk; i++) bar(i / tk * PI * 2, R * .7, R * .88, .014, 0); bar(PI / 2, -.03, R * .56, .018, -2.6); bar(PI / 2, -.03, R * .4, .022, -.4); } else for (let i = 0; i < 9; i++) { const a = i / 9 * PI * 2, w = .16, at = (r, q) => [cos(a + q) * r, sin(a + q) * r, 0]; g.fan(4, .5, at(R * 1.12, 0), [at(R, -w), at(R * 1.5, 0), at(R, w)], [0, y, -.28, 0]); } }
  if (P.orbit) { const [sh, n, r] = P.orbit; for (let i = 0; i < n; i++) { const link = sh === 'link', s = link ? .075 : sh === 'petal' ? .075 : sh === 'rock' ? .08 + .03 * (i % 3) : .06 + .025 * (i % 3), pts = SHAPES[sh](s), q = [r * (link ? 1 : .82 + .36 * ((i * .618) % 1)), link ? .98 : .25 + 1.5 * ((i * .382 + .1) % 1), link ? 1.5 : .9 + .7 * ((i * .73) % 1), link ? 0 : 1]; if (link) for (let k = 0; k < pts.length; k++) { const a = pts[k], b = pts[(k + 1) % pts.length], I = x => x.map(v => v * .5), P1 = [1, i / n, 1, 5], P0 = [1, i / n, .2, 5]; g.v(a, P1, q); g.v(b, P1, q); g.v(I(b), P0, q); g.v(a, P1, q); g.v(I(b), P0, q); g.v(I(a), P0, q); } else g.fan(5, i / n, [0, 0, 0], pts, q); } }
  if (P.ribbon) for (let k = 0; k < P.ribbon[0]; k++) for (let i = 0; i < 36; i++) for (const [t, e] of [[i, 0], [i + 1, 0], [i + 1, 1], [i, 0], [i + 1, 1], [i, 1], [i, 0], [i + 1, 0], [i + 1, -1], [i, 0], [i + 1, -1], [i, -1]]) g.v([0, e, 0], [t / 36, k / P.ribbon[0], Math.abs(e), 6], [0, 0, 0, 0]);
  if (P.bolts) for (let k = 0; k < P.bolts[0]; k++) for (let i = 0; i < 9; i++) for (const [t, e] of [[i, -1], [i + 1, -1], [i + 1, 1], [i, -1], [i + 1, 1], [i, 1]]) g.v([0, e, 0], [t / 9, k / P.bolts[0], .35, 7], [0, 0, 0, 0]);
  return g.geo();
}
const PVS = `attribute vec4 aP,aQ; uniform mat4 uCs; uniform vec3 uAt,uFl; uniform float uTime,uW,uSc; varying float vE;
float h1(float x){ return fract(sin(x*127.1)*43758.5453); }
void main(){ float k=aP.w,W=min(uW,1.); vec4 w; vE=aP.z; vec3 o=position;
 if(k<4.5){ float a=uTime*aP.y,c=cos(a),s=sin(a); vec3 q=vec3(c*o.x-s*o.y,s*o.x+c*o.y,0.)*W; w=uCs*vec4(q+aQ.xyz,1.); }
 else if(k<5.5){ float a=aP.y*6.28318+uTime*aQ.z*(aQ.w>.5?1.:1.), b=uTime*2.3+aP.y*40.; vec3 c=uAt+vec3(cos(a)*aQ.x,aQ.y+aQ.w*.12*sin(uTime*1.7+aP.y*20.),sin(a)*aQ.x)*vec3(W,1.,W)*uSc; vec3 rt=vec3(-sin(a),0.,cos(a)); vec2 q=aQ.w>.5?vec2(cos(b*.6)*o.x-sin(b*.6)*o.y,sin(b*.6)*o.x+cos(b*.6)*o.y):o.xy; vec3 up=vec3(0.,1.,0.); if(aQ.w>.5){ rt=normalize(cross(up,cameraPosition-c))*(.45+.55*abs(cos(b))); } w=vec4(c+(rt*q.x+up*q.y)*W*uSc-uFl*.4,1.); }
 else if(k<6.5){ float t=aP.x,a=t*7.6+uTime*2.6+aP.y*6.28318,r=(.5+.1*sin(t*5.+uTime))*uSc*W; vec3 c=uAt+vec3(cos(a)*r,(.12+1.6*t+.05*sin(a*2.))*uSc,sin(a)*r); w=vec4(c+vec3(0.,o.y*.075*sin(3.14159*t)*uSc,0.),1.); w.xyz-=uFl*.3; }
 else { float f=floor(uTime*13.)+aP.y*17.,i=floor(aP.x*9.+.5),a=h1(f)*6.28; float r=(.28+.34*h1(f+i*3.1))*uSc,y=(.1+h1(f+5.)*.7+aP.x*(.6+.5*h1(f+2.)))*uSc; vec3 c=uAt+vec3(cos(a+aP.x*1.5)*r,y,sin(a+aP.x*1.5)*r); vec3 rt=normalize(cross(vec3(0.,1.,0.),cameraPosition-c)); w=vec4(c+(rt+vec3(0.,.35,0.))*o.y*.022*sin(3.14159*(aP.x*.9+.05))*step(.3,h1(f+9.))*W,1.); }
 gl_Position=projectionMatrix*viewMatrix*w; }`;
const PFS = `precision highp float; varying float vE; uniform vec3 uCa,uCb,uCc; uniform float uW,uSee; void main(){ vec3 c=mix(mix(uCa,uCb,smoothstep(.3,.5,vE)),uCc,smoothstep(.68,.78,vE)); gl_FragColor=vec4(c,.95*smoothstep(.02,.3,uW)*(.1+.9*uSee)); }`;

const v1 = new THREE.Vector3(), v2 = new THREE.Vector3(), v3 = new THREE.Vector3(), COL = c => ({ value: new THREE.Color(c) }), card = new THREE.BufferGeometry(); card.setAttribute('position', new THREE.BufferAttribute(new Float32Array([0, 0, 0, 1, 0, 0, 1, 1, 0, 0, 1, 0]), 3)); card.setIndex([0, 1, 2, 0, 2, 3]);
export class Flow {
  constructor(ch, K) {
    const s = this.s = styleOf(ch.spec); this.ch = ch; this.K = K; this.k = 0; this.n = 1; this.nn = 1; this.on = false; this.fl = new THREE.Vector3(); this.seg = Array.from({ length: MAX }, () => new THREE.Vector4()); this.rad = Array.from({ length: MAX }, () => new THREE.Vector2()); this.uW = { value: 0 };
    const sp = s.sp || [0, 1], lb = s.lb || [0, 1]; this.u = { uSeg: { value: this.seg }, uRad: { value: this.rad }, uCnt: { value: 0 }, uBox: { value: new THREE.Vector4() }, uZ: { value: -5 }, uUp2: { value: new THREE.Vector2(0, 1) }, uVl: { value: new THREE.Vector2() }, uC0: { value: new THREE.Vector2() }, uCa: COL(s.c[0]), uCb: COL(s.c[1]), uCc: COL(s.c[2]), uSp: { value: new THREE.Vector4(sp[0], sp[1], lb[0], lb[1]) }, uPr: { value: s.prism || 0 }, uSee: { value: 1 }, uLick: { value: s.up }, uFr: { value: s.fr }, uWv: { value: s.wv }, uHz: { value: s.hz || 0 }, uTime: K.time, uW: this.uW, uPx: { value: .01 } };
    this.cloud = new THREE.Mesh(card, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, forceSinglePass: true, stencilWrite: true, stencilFunc: THREE.NotEqualStencilFunc, stencilRef: 7, stencilZPass: THREE.KeepStencilOp, vertexShader: CVS, fragmentShader: CFS, uniforms: this.u })); this.cloud.frustumCulled = false; this.cloud.renderOrder = 4; this.cloud.onBeforeRender = (r, sc, cam) => this.fit(cam); ch.group.add(this.cloud); this.meshes = [this.cloud];
    if (s.parts) { this.pu = { uSee: this.u.uSee, uCs: { value: new THREE.Matrix4() }, uAt: { value: new THREE.Vector3() }, uFl: { value: this.fl }, uTime: K.time, uW: this.uW, uSc: { value: ch.scale }, uCa: COL(s.c[0]), uCb: COL(s.c[1]), uCc: COL(s.c[2]) }; const m = new THREE.Mesh(partsGeo(s.parts), new THREE.ShaderMaterial({ side: THREE.DoubleSide, transparent: true, depthWrite: false, forceSinglePass: true, vertexShader: PVS, fragmentShader: PFS, uniforms: this.pu })); m.frustumCulled = false; m.renderOrder = 4.2; ch.group.add(m); this.meshes.push(m); }
    this.show(false);
  }
  show(v) { this.on = v; for (const m of this.meshes) m.visible = v; }
  cut() { this.k = 0; this.show(false); }
  update(rdt, to) {
    const ch = this.ch; this.k += (to - this.k) * (1 - Math.exp(-(to > this.k ? 9 : 5) * rdt)); const v = this.k > .03 && ch.visible && !ch.playback; if (v !== this.on) this.show(v); if (!v) return;
    this.u.uSee.value = ch.game && !ch.calmAura ? (this.s.prism ? .34 : .5) : 1; /* in play the court, the ball and the rival have to be seen through it */ this.uW.value = this.k; v1.copy(ch.vel).setY(ch.vel.y * .5).multiplyScalar(.05).clampLength(0, .32); this.fl.lerp(v1, 1 - Math.exp(-7 * rdt)); this.nn += (this.n - this.nn) * (1 - Math.exp(-4 * rdt)); if (this.pu) { this.pu.uCs.value.fromArray(ch.skel.boneMatrices, this.K.CHEST * 16); this.pu.uAt.value.copy(ch.pos); }
  }
  // bones to capsules in view metres at the depth of the body
  fit(cam) {
    const ch = this.ch, K = this.K, J = ch.h.J, H = ch.h.head, S = this.s, sc = ch.scale, W = Math.min(1, this.k), t = K.time.value, vm = cam.matrixWorldInverse, u = this.u; let n = 0, x0 = 1e3, y0 = 1e3, x1 = -1e3, y1 = -1e3;
    ch.pt(K.CHEST, J[K.CHEST].x, J[K.CHEST].y, J[K.CHEST].z, v3).applyMatrix4(vm); const zc = Math.min(-.4, v3.z); u.uC0.value.set(v3.x, v3.y); const pj = v => { v.applyMatrix4(vm); const k = zc / Math.min(-.2, v.z); v.x *= k; v.y *= k; v.z = Math.min(k, 2.5); return v; };
    const put = (a, b, ra, rb) => { if (n >= MAX) return; pj(a); pj(b); ra *= a.z; rb *= b.z; this.seg[n].set(a.x, a.y, b.x, b.y); this.rad[n++].set(ra, rb); x0 = Math.min(x0, a.x - ra, b.x - rb); x1 = Math.max(x1, a.x + ra, b.x + rb); y0 = Math.min(y0, a.y - ra, b.y - rb); y1 = Math.max(y1, a.y + ra, b.y + rb); };
    const jt = (i, o) => ch.pt(i, J[i].x, J[i].y, J[i].z, o), pad = .145 * S.w * W * sc, sh = Math.abs(J[K.UAL].x - J[K.UAR].x), bone = (a, b, ra, rb) => put(jt(a, v1), jt(b, v2), ra * sc + pad, rb * sc + pad);
    put(ch.pt(K.HEAD, H.x, H.y + .05, H.z, v1), ch.pt(K.HEAD, H.x, H.y - .02, H.z, v2), .15 * sc + pad, .13 * sc + pad); bone(K.CHEST, K.HIPS, sh * .5, .17); bone(K.UAL, K.UAR, .09, .09); bone(K.UAL, K.FAL, .08, .06); bone(K.UAR, K.FAR, .08, .06); bone(K.FAL, K.HAL, .055, .07); bone(K.FAR, K.HAR, .055, .07); bone(K.THL, K.SHL, .12, .08); bone(K.THR, K.SHR, .12, .08); bone(K.SHL, K.FTL, .07, .06); bone(K.SHR, K.FTR, .07, .06);
    const ex = (b, a, c, ra, rb) => put(ch.pt(b, ...a, v1), ch.pt(b, ...c, v2), ra * sc, rb * sc), hy = Math.max(H.y + .1, (ch.h.m.top || H.y + .15) - .1), pd = .13 * S.w;
    if (S.ears) for (const s of [-1, 1]) { const [L, r] = S.ears, w = 1 + .06 * sin(t * 8 + s); ex(K.HEAD, [s * .1, hy + .02, H.z - .04], [s * (.13 + L * .42) * w, hy + pd + L * W, H.z - .1], r + pd * .7, .012); }
    if (S.horns) for (const s of [-1, 1]) { const [L, r] = S.horns, a = [s * .1, hy, H.z], b = [s * (.17 + pd + L * .5), hy + .06 + L * .25 * W, H.z], c = [s * (.12 + pd + L * .42), hy + .1 + pd + L * W, H.z + .05]; ex(K.HEAD, a, b, r + .05, r * .85); ex(K.HEAD, b, c, r * .85, .01); }
    if (S.blades) { const [N, L, w] = S.blades; for (let i = 0; i < N; i++) { const a = ((i + .5) / N - .5) * PI * 1.3, l = L * (1 + .06 * sin(t * 4 + i * 2)) * W, d = [sin(a), cos(a)]; ex(K.CHEST, [d[0] * .2, 1.25 + d[1] * .2, -.15], [d[0] * l, 1.25 + d[1] * l, -.2], w * 1.5, .006); } }
    if (S.wings) { const f = .72 + .28 * sin(t * 5.2); for (const s of [-1, 1]) { ex(K.CHEST, [s * .16, 1.36, -.16], [s * .62 * f * W, 1.36 + .32 * W, -.2 - .3 * (1 - f)], .08, .3); ex(K.CHEST, [s * .16, 1.16, -.16], [s * .52 * f * W, 1.16 - .24 * W, -.2 - .3 * (1 - f)], .06, .2); } }
    if (S.tails) { const [N, L0, r] = S.tails, L = L0 * sc * W, hp = J[K.HIPS]; const at = ch.pt(K.HIPS, 0, hp.y + .02, hp.z - .1), bk = ch.pt(K.HIPS, 0, hp.y + .02, hp.z - 1.1).sub(at).setY(0).normalize(), sx = bk.z, sz = -bk.x, SEG = N > 1 ? 5 : 7;
      for (let i = 0; i < N; i++) { const on = Math.min(1, Math.max(0, this.nn - i)); if (on < .05) continue; const spr = N > 1 ? [0, -.8, .8][i] : .25, P = q => { const wv = (sin(t * 3.4 + i * 2.1 - q * 4.2) * q * .28 + sin(t * 5.1 + i - q * 6) * q * q * .1) * L + spr * q * (1.15 - .35 * q) * L * .65, b = (sin(q * 2.4) * .56) * L, y = (q * q * .98 - .2 * sin(q * 3.14)) * L; return [at.x + bk.x * b + sx * wv - this.fl.x * q * q * 2.6, Math.max(.08, at.y + y - this.fl.y * q * q), at.z + bk.z * b + sz * wv - this.fl.z * q * q * 2.6]; }, R = q => r * on * W * sc * (.55 + 1.35 * sin(PI * Math.pow(q, .8)) ** .9) * (1 - q * .2) + (q > .99 ? .008 : .02); for (let k = 0; k < SEG; k++) put(v1.set(...P(k / SEG)), v2.set(...P((k + 1) / SEG)), R(k / SEG), k === SEG - 1 ? .008 : R((k + 1) / SEG)); } }
    const m = .5 + (S.sp?.[0] || 0) * 1.25 + (S.lb?.[0] || 0) + S.wv + this.fl.length(), up = v1.set(0, 1, 0).transformDirection(vm), l = Math.hypot(up.x, up.y) || 1; u.uUp2.value.set(up.x / l, up.y / l); const ux = up.x / l * S.up, uy = up.y / l * S.up; u.uBox.value.set(x0 - m + Math.min(0, ux), y0 - m + Math.min(0, uy), x1 + m + Math.max(0, ux), y1 + m + Math.max(0, uy)); v2.copy(this.fl).transformDirection(vm).multiplyScalar(this.fl.length()); u.uVl.value.set(v2.x, v2.y); u.uCnt.value = n; u.uZ.value = zc; u.uPx.value = -zc * Math.tan(cam.fov * PI / 360) * 2 / 700; this.cloud.material.uniformsNeedUpdate = true;
  }
  dispose() { for (const m of this.meshes) m.material.dispose(); if (this.meshes[1]) this.meshes[1].geometry.dispose(); }
}
