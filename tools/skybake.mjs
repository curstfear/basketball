// Offline sky baker: raymarched cumulus in WebGL tiles -> assets/world/sky-<id>.webp
// node tools/skybake.mjs [ids] [width]
import { createRequire } from 'module'; import fs from 'fs'; import { execFileSync } from 'child_process'; const { chromium } = createRequire('/')('playwright');
let seed = 1; const R = (a = 1, b) => { seed = (seed * 16807) % 2147483647; const r = seed / 2147483647; return b === undefined ? r * a : a + r * (b - a); };
const D = Math.PI / 180;
// cumulus tower: azimuth deg (0 = behind the hoop, + right), distance km, base height, width, height
function tower(out, az, dist, y, w, h, n) { const cx = Math.sin(az * D) * dist, cz = -Math.cos(az * D) * dist, tx = Math.cos(az * D), tz = Math.sin(az * D);
  const rows = Math.max(3, Math.round(n / 3.2)), tilt = R(-.25, .25); for (let j = 0; j < rows; j++) { const v = j / (rows - 1), ww = w * (1 - v ** .7 * .8), m = Math.max(1, Math.round((1 - v) * 5 + 1)); for (let i = 0; i < m; i++) { const s = (m > 1 ? (i / (m - 1) - .5) * ww : 0) + R(-.09, .09) * w + tilt * v * w, r = w * R(.13, .2) * (1 - .25 * v), dz = R(-.18, .18) * w; out.push([cx + tx * s + Math.sin(az * D) * dz, y + r * .25 + v * h + R(-.05, .05) * h, cz + tz * s - Math.cos(az * D) * dz, r]); } } }
function strip(out, az, dist, y, w, h, n) { const cx = Math.sin(az * D) * dist, cz = -Math.cos(az * D) * dist, tx = Math.cos(az * D), tz = Math.sin(az * D); n = Math.round(n * 1.5); for (let i = 0; i < n; i++) { const s = ((i + R(-.4, .4)) / (n - 1) - .5) * w, e = 1 - Math.abs(s / w * 2) ** 1.6 * .6, r = h * R(.75, 1.7) * e + .12; out.push([cx + tx * s, y + r * .55, cz + tz * s, r]); } }
const T = {
  kai: { seed: 11, sun: [.62, .72, .32], zen: '#0b55cf', mid: '#2f8ff0', hor: '#bfe9ff', lit: '#ffffff', sh: '#6a98d8', dk: '#3f70bd', glow: '#ffffff', gk: .25, cl: o => { tower(o,-17,17,1.0,9,9.5,16);tower(o,-40,22,1.1,13,5.5,11);tower(o,20,25,1.1,14,8,13);tower(o,44,20,1.2,9,4,8);tower(o,-75,20,1.2,11,6,9);tower(o,85,20,1.2,12,9,11);tower(o,125,24,1.2,13,5,8);tower(o,170,20,1.2,13,8,11);tower(o,-125,22,1.2,14,9,11);strip(o,3,10,2.6,3.4,.5,6);strip(o,-60,11,3.6,4,.5,6); } },
  ren: { seed: 5, sun: [.80, .20, -.46], zen: '#27306f', mid: '#c4578a', hor: '#ffc46a', lit: '#ffdca0', sh: '#c9587c', dk: '#6a3a86', glow: '#fff0b0', gk: 1.0, cl: o => { tower(o,-22,18,1.0,10,8,15);tower(o,-48,22,1,13,5,10);tower(o,12,27,1.0,16,6.5,13);tower(o,38,22,1,9,3.4,8);strip(o,2,13,4.2,8,.5,9);strip(o,-36,12,5.4,6,.4,8);strip(o,26,12,5.6,5,.35,7);tower(o,85,24,1,12,4,8);tower(o,-100,20,1,13,7,11);tower(o,165,22,1,15,7,11); } },
  yuki: { seed: 21, sun: [.66, .42, .34], zen: '#5f8fd6', mid: '#a9cdf2', hor: '#ffe6e0', lit: '#fffaf6', sh: '#a5b8e6', dk: '#8296cf', glow: '#fff2e8', gk: .5, cl: o => { strip(o,-22,17,2.0,13,1.3,10);strip(o,18,21,2.8,15,1.4,10);strip(o,0,12,3.9,8,.55,9);strip(o,-30,12,5.4,6,.4,8);tower(o,-6,30,.8,20,4,10);tower(o,60,24,1,14,4,9);tower(o,-90,22,1,15,4,9);strip(o,160,18,2,16,1.3,10);strip(o,110,16,3,9,.9,8); } },
  kage: { seed: 33, sun: [-.45, .55, -.5], zen: '#070b26', mid: '#1b1d57', hor: '#6b3a9a', lit: '#9a7ae0', sh: '#2a2468', dk: '#141238', glow: '#c8b8ff', gk: .3, stars: 1, cl: o => { tower(o,-28,18,.8,11,6,14);tower(o,20,22,.8,14,7,14);strip(o,0,12,4.0,9,.5,9);strip(o,34,12,5,6,.4,8);tower(o,60,22,.8,12,4,8);tower(o,95,22,1,14,5,10);tower(o,-75,22,1,13,4,8);tower(o,-125,22,1,14,6,10);tower(o,170,22,1,14,5,9); } },
  ryuga: { seed: 44, sun: [.18, .34, -.92], zen: '#0c0208', mid: '#4a0614', hor: '#d8202a', lit: '#ff5a3c', sh: '#4c0819', dk: '#1a030b', glow: '#ff5040', gk: .9, stars: .5, cl: o => { tower(o,-32,17,.8,11,8,15);tower(o,36,18,.8,12,8.5,15);tower(o,2,30,.8,18,3.4,9);strip(o,8,12,2.9,8,.55,9);strip(o,-10,13,5.6,10,.5,10);tower(o,-70,20,1,12,5,9);tower(o,80,20,1,12,6,9);tower(o,130,20,1,14,7,10);tower(o,-125,20,1,14,7,10); } },
};
const FS = N => `#version 300 es
precision highp float; out vec4 o; uniform vec2 uRes,uOff; uniform vec4 S[${N}]; uniform vec3 uSun,uZen,uMid,uHor,uLit,uSh,uDk,uGlow; uniform float uGk,uStars;
float h(vec3 p){p=fract(p*.3183099+vec3(.1,.17,.13));p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float n3(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*f*(f*(f*6.-15.)+10.);return mix(mix(mix(h(i),h(i+vec3(1,0,0)),f.x),mix(h(i+vec3(0,1,0)),h(i+vec3(1,1,0)),f.x),f.y),mix(mix(h(i+vec3(0,0,1)),h(i+vec3(1,0,1)),f.x),mix(h(i+vec3(0,1,1)),h(i+vec3(1,1,1)),f.x),f.y),f.z);}
float bil(vec3 p,int oc){float s=0.,a=.5;for(int i=0;i<oc;i++){s+=a*abs(n3(p)*2.-1.);p=p*2.13+7.7;a*=.52;}return s;}
float base(vec3 p){float m=-9.;for(int i=0;i<${N};i++){vec3 d=p-S[i].xyz;d.y*=d.y<0.?(S[i].y<S[i].w*1.6+.9?3.2:1.25):1.;float f=S[i].w-length(d);float k=.22;float hh=clamp(.5+.5*(f-m)/k,0.,1.);m=mix(m,f,hh)+k*hh*(1.-hh);}return m;}
float den(vec3 p,int oc){float b=base(p);if(b<-1.4)return b;return b+(bil(p*.62+3.,oc)-.26)*1.75;}
vec3 sky(vec3 d){float e=max(d.y,0.);vec3 c=mix(uHor,uMid,smoothstep(0.,.24,e));c=mix(c,uZen,smoothstep(.16,.85,e));float s=max(dot(d,uSun),0.);c+=uGlow*uGk*(pow(s,6.)*.22+pow(s,40.)*.45+pow(s,900.)*1.5);
 if(uStars>0.){vec3 g=d*150.;vec3 id=floor(g);float q=h(id);c+=vec3(.9,.92,1.)*step(.9965,q)*(1.-smoothstep(.1,.45,length(fract(g)-.5)))*uStars*smoothstep(.05,.4,e);}
 float ci=bil(vec3(d.xz/(d.y+.12)*vec2(1.1,3.2),2.),5);c=mix(c,mix(uLit,c,.35),smoothstep(.30,.62,ci)*smoothstep(.12,.5,e)*.35);return c;}
void main(){vec2 uv=(gl_FragCoord.xy+uOff)/uRes;float az=(uv.x-.5)*6.2831853,el=radians(mix(-4.,80.,pow(uv.y,1.5)));vec3 d=vec3(sin(az)*cos(el),sin(el),-cos(az)*cos(el));
 vec3 c=sky(d);float t=6.,T=1.;vec3 acc=vec3(0.);
 for(int i=0;i<110;i++){vec3 p=d*t;if(p.y>13.||t>38.||p.y<-2.)break;float b=den(p,4);
  if(b>0.){ // surface hit: refine, then a few volumetric steps
   float st=.10; float dn=clamp(den(p,6)*3.2,0.,1.);if(dn>0.){float oc=0.;for(int j=1;j<=6;j++){float s=float(j)*float(j)*.075;oc+=clamp(den(p+uSun*s,j<4?5:3)*1.6+.05,0.,1.)*(.35/float(j)+.06);}
     float li=exp(-oc*2.5);float up=clamp(den(p+vec3(0,.55,0),4)*1.1,0.,1.);float cav=clamp(1.-den(p,4)*.5,0.,1.);
     float s=max(dot(d,uSun),0.);float sil=pow(s,5.)*uGk; vec3 k=mix(uDk,uSh,1.-up*.85);k=mix(k,uLit,smoothstep(.08,.78,li));k+=uGlow*sil*smoothstep(.4,1.,li)*.55;k=mix(k,uDk,.25*smoothstep(1.6,.6,p.y)*(1.-li));
     float hz=1.-exp(-t*.026);k=mix(k,mix(uHor,uMid,smoothstep(0.,.3,d.y)),hz*.62);float a=1.-exp(-dn*st*26.);acc+=T*a*k;T*=1.-a;if(T<.02)break;}
   t+=st;}
  else t+=clamp(-b*.62,.07,1.6);
 }
 c=acc+T*c; c=mix(c,uHor,.75*exp(-max(d.y,0.)*26.)); o=vec4(c,1.);}`;
const only = process.argv[2] && process.argv[2] !== 'all' ? process.argv[2].split(',') : Object.keys(T), W = +(process.argv[3] || 4096), H = W / 4, TILE = 256, out = process.argv[4] || 'assets/world';
const hex = s => [1, 3, 5].map(i => parseInt(s.slice(i, i + 2), 16) / 255);
async function one(id) {
  const b = await chromium.launch(), p = await b.newPage(); p.on('console', m => /GL Driver/.test(m.text()) || console.log(m.text().slice(0, 900))); const t = T[id]; seed = t.seed; const cl = []; t.cl(cl); const l = Math.hypot(...t.sun);
  await p.setContent('<canvas id=c></canvas>');
  await p.evaluate(({ W, H, TILE, fs, cl, u }) => { const c = window.cv = Object.assign(document.createElement('canvas'), { width: W, height: H }), x = c.getContext('2d'); const g = document.getElementById('c'); g.width = g.height = TILE; const gl = g.getContext('webgl2', { preserveDrawingBuffer: true }); const P = gl.createProgram();
    for (const [ty, s] of [[gl.VERTEX_SHADER, '#version 300 es\nin vec2 a;void main(){gl_Position=vec4(a,0,1);}'], [gl.FRAGMENT_SHADER, fs]]) { const h = gl.createShader(ty); gl.shaderSource(h, s); gl.compileShader(h); if (!gl.getShaderParameter(h, gl.COMPILE_STATUS)) console.log(gl.getShaderInfoLog(h)); gl.attachShader(P, h); } gl.linkProgram(P); gl.useProgram(P); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    gl.uniform2f(gl.getUniformLocation(P, 'uRes'), W, H); gl.uniform4fv(gl.getUniformLocation(P, 'S'), cl.flat()); for (const k in u) { const L = gl.getUniformLocation(P, k); Array.isArray(u[k]) ? gl.uniform3fv(L, u[k]) : gl.uniform1f(L, u[k]); }
    window.tile = (i, j) => { gl.uniform2f(gl.getUniformLocation(P, 'uOff'), i * TILE, j * TILE); gl.viewport(0, 0, TILE, TILE); gl.drawArrays(gl.TRIANGLES, 0, 3); gl.finish(); x.drawImage(g, i * TILE, H - (j + 1) * TILE); }; }, { W, H, TILE, fs: FS(cl.length), cl, u: { uSun: t.sun.map(v => v / l), uZen: hex(t.zen), uMid: hex(t.mid), uHor: hex(t.hor), uLit: hex(t.lit), uSh: hex(t.sh), uDk: hex(t.dk), uGlow: hex(t.glow), uGk: t.gk, uStars: t.stars || 0 } });
  const t0 = Date.now(); for (let j = 0; j < H / TILE; j++) for (let i = 0; i < W / TILE; i++) await p.evaluate(([i, j]) => tile(i, j), [i, j]);
  const d = await p.evaluate(() => cv.toDataURL('image/webp', .8)); fs.writeFileSync(`${out}/sky-${id}.webp`, Buffer.from(d.split(',')[1], 'base64')); console.log(id, W, fs.statSync(`${out}/sky-${id}.webp`).size, (Date.now() - t0) / 1000 + 's'); await b.close();
}
await Promise.all(only.map(one));
