// Rings on the floor: who is under control, who is the pass target, who the defender guards. One draw call.
import * as THREE from 'three';
import { scene } from './gfx.js';
const N = 10, g = new THREE.PlaneGeometry(1, 1); g.rotateX(-Math.PI / 2); const aC = new THREE.InstancedBufferAttribute(new Float32Array(N * 3), 3), aK = new THREE.InstancedBufferAttribute(new Float32Array(N * 2), 2); g.setAttribute('aC', aC); g.setAttribute('aK', aK);
const mat = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -6, vertexShader: 'attribute vec3 aC; attribute vec2 aK; varying vec3 vC; varying vec2 vK,vP; void main(){vC=aC;vK=aK;vP=uv*2.-1.;gl_Position=projectionMatrix*viewMatrix*instanceMatrix*vec4(position,1.);}', fragmentShader: `varying vec3 vC; varying vec2 vK,vP; void main(){ float r=length(vP),w=fwidth(r)*1.2; float ring=smoothstep(.62-w,.62,r)*(1.-smoothstep(.74,.74+w,r)); float a=atan(vP.x,-vP.y); if(vK.x<1.5) ring*=step(.18,fract(a*1.9098)); float arrow=0.; if(vK.x>1.5){ vec2 q=vP; float t=(q.y+1.)/.3; arrow=step(-1.,q.y)*step(q.y,-.7)*step(abs(q.x),t*.22);} float k=max(ring,arrow); float o=smoothstep(.56,.62,r)*(1.-smoothstep(.76,.84,r)); gl_FragColor=vec4(mix(vec3(.06,.03,.08),vC,k),max(k,o*.45)*vK.y); }` });
const mesh = new THREE.InstancedMesh(g, mat, N); mesh.frustumCulled = false; mesh.renderOrder = 1; mesh.count = 0; scene.add(mesh); const m4 = new THREE.Matrix4(), c = new THREE.Color(); let popP = null, popT = 0;
export const marks = {
  hide() { mesh.count = 0; }, pop(p) { popP = p; popT = .25; },
  update(list, dt) { // [{p,col,big,a}]
    popT -= dt; let i = 0; for (const { p, col, big, a = 1 } of list) { if (i >= N || !p.ch.visible) continue; const s = (big ? 1.25 : .95) * (p === popP && popT > 0 ? 1 + popT * 4 : 1), y = p.ch.yaw, cs = Math.cos(y) * s, sn = Math.sin(y) * s; m4.set(cs, 0, sn, p.pos.x, 0, 1, 0, .018, -sn, 0, cs, p.pos.z, 0, 0, 0, 1); mesh.setMatrixAt(i, m4); c.set(col); aC.setXYZ(i, c.r, c.g, c.b); aK.setXY(i, big ? 2 : 1, a); i++; } mesh.count = i; mesh.instanceMatrix.needsUpdate = aC.needsUpdate = aK.needsUpdate = true;
  },
};
