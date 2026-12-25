(()=>{var eM=Object.defineProperty;var Mi=(e,t,i)=>()=>{if(i)throw i[0];try{return e&&(t=e(e=0)),t}catch(n){throw i=[n],n}};var Yg=(e,t)=>{for(var i in t)eM(e,i,{get:t[i],enumerable:!0})};function iM(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function sM(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function tl(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function rx(){let e=tl("canvas");return e.style.display="block",e}function u0(...e){let t="THREE."+e.shift();el?el("log",t,...e):console.log(t,...e)}function ax(e){let t=e[0];if(typeof t=="string"&&t.startsWith("TSL:")){let i=e[1];i&&i.isStackTrace?e[0]+=" "+i.getLocation():e[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return e}function ee(...e){e=ax(e);let t="THREE."+e.shift();if(el)el("warn",t,...e);else{let i=e[0];i&&i.isStackTrace?console.warn(i.getError(t)):console.warn(t,...e)}}function re(...e){e=ax(e);let t="THREE."+e.shift();if(el)el("error",t,...e);else{let i=e[0];i&&i.isStackTrace?console.error(i.getError(t)):console.error(t,...e)}}function ar(...e){let t=e.join(" ");t in Kg||(Kg[t]=!0,ee(...e))}function ox(e,t,i){return new Promise(function(n,s){function r(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:s();break;case e.TIMEOUT_EXPIRED:setTimeout(r,i);break;default:n()}}setTimeout(r,i)})}function dl(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(_n[e&255]+_n[e>>8&255]+_n[e>>16&255]+_n[e>>24&255]+"-"+_n[t&255]+_n[t>>8&255]+"-"+_n[t>>16&15|64]+_n[t>>24&255]+"-"+_n[i&63|128]+_n[i>>8&255]+"-"+_n[i>>16&255]+_n[i>>24&255]+_n[n&255]+_n[n>>8&255]+_n[n>>16&255]+_n[n>>24&255]).toLowerCase()}function De(e,t,i){return Math.max(t,Math.min(i,e))}function rM(e,t){return(e%t+t)%t}function rm(e,t,i){return(1-i)*e+i*t}function ud(e){return Math.pow(2,Math.floor(Math.log2(e)))}function f0(e){switch(e.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function aM(e,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return e;let i=f0(t);if(i===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(e/i,-1)}function oM(e,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return e;let i=f0(t);if(i===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(e*i)}function lM(){let e={enabled:!0,workingColorSpace:qa,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Ye&&(s.r=Ar(s.r),s.g=Ar(s.g),s.b=Ar(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ye&&(s.r=jo(s.r),s.g=jo(s.g),s.b=jo(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ln?mc:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],i=[.2126,.7152,.0722],n=[.3127,.329];return e.define({[qa]:{primaries:t,whitePoint:n,transfer:mc,toXYZ:Jg,fromXYZ:jg,luminanceCoefficients:i,workingColorSpaceConfig:{unpackColorSpace:Kn},outputColorSpaceConfig:{drawingBufferColorSpace:Kn}},[Kn]:{primaries:t,whitePoint:n,transfer:Ye,toXYZ:Jg,fromXYZ:jg,luminanceCoefficients:i,outputColorSpaceConfig:{drawingBufferColorSpace:Kn}}}),e}function Ar(e){return e<.04045?e*.0773993808:Math.pow(e*.9478672986+.0521327014,2.4)}function jo(e){return e<.0031308?e*12.92:1.055*Math.pow(e,.41666)-.055}function lm(e){return typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap?af.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(ee("Texture: Unable to serialize Texture."),{})}function dm(e,t,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?e+(t-e)*6*i:i<1/2?t:i<2/3?e+(t-e)*6*(2/3-i):e}function Mm(e,t,i,n,s){for(let r=0,a=e.length-3;r<=a;r+=3){Ga.fromArray(e,r);let o=s.x*Math.abs(Ga.x)+s.y*Math.abs(Ga.y)+s.z*Math.abs(Ga.z),l=t.dot(Ga),c=i.dot(Ga),f=n.dot(Ga);if(Math.max(-Math.max(l,c,f),Math.min(l,c,f))>o)return!1}return!0}function TM(e,t,i,n,s,r,a,o){let l;if(t.side===gi?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===ur,o),l===null)return null;Fu.copy(o),Fu.applyMatrix4(e.matrixWorld);let c=i.ray.origin.distanceTo(Fu);return c<i.near||c>i.far?null:{distance:c,point:Fu.clone(),object:e}}function Ou(e,t,i,n,s,r,a,o,l,c){e.getVertexAttribute("position",o,Pu),e.getVertexAttribute("position",l,Iu),e.getVertexAttribute("position",c,Lu);let f=TM(e,t,i,n,Pu,Iu,Lu,fv);if(f){let d=new X;yc.getBarycoord(fv,Pu,Iu,Lu,d),s&&(e.getVertexAttribute("uv",o,Du),e.getVertexAttribute("uv",l,ku),e.getVertexAttribute("uv",c,Uu),f.uv=new ge().addScaledVector(Du,d.x).addScaledVector(ku,d.y).addScaledVector(Uu,d.z)),r&&(e.getVertexAttribute("uv1",o,Du),e.getVertexAttribute("uv1",l,ku),e.getVertexAttribute("uv1",c,Uu),f.uv1=new ge().addScaledVector(Du,d.x).addScaledVector(ku,d.y).addScaledVector(Uu,d.z)),a&&(e.getVertexAttribute("normal",o,cv),e.getVertexAttribute("normal",l,hv),e.getVertexAttribute("normal",c,uv),f.normal=new X().addScaledVector(cv,d.x).addScaledVector(hv,d.y).addScaledVector(uv,d.z),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));let h={a:o,b:l,c,normal:new X,materialIndex:0};yc.getNormal(Pu,Iu,Lu,h.normal),f.face=h,f.barycoord=d}return f}function Ja(e){let t={};for(let i in e){t[i]={};for(let n in e[i]){let s=e[i][n];if(Mv(s))s.isRenderTargetTexture?(ee("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[i][n]=null):t[i][n]=s.clone();else if(Array.isArray(s))if(Mv(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[i][n]=r}else t[i][n]=s.slice();else t[i][n]=s}}return t}function bn(e){let t={};for(let i=0;i<e.length;i++){let n=Ja(e[i]);for(let s in n)t[s]=n[s]}return t}function Mv(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function CM(e){let t=[];for(let i=0;i<e.length;i++)t.push(e[i].clone());return t}function d0(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ee.workingColorSpace}function Yo(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT=="number"?new t(e):Array.prototype.slice.call(e)}function Gu(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}function ux(e,t,i,n,s){let r=1-e;return r*r*r*t+3*r*r*e*i+3*r*e*e*n+e*e*e*s}function LM(e,t,i,n,s){let r=1-e;return 3*r*r*(i-t)+6*r*e*(n-i)+3*e*e*(s-n)}function DM(e,t,i,n,s){let r=(e-t)/(s-t);for(let a=0;a<8;a++){let o=ux(r,t,i,n,s)-e;if(Math.abs(o)<1e-10)break;let l=LM(r,t,i,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}function bv(e,t){for(let i=0,n=e.length;i!==n;i+=2)e[i]+=t}function Sv(e,t){for(let i=0,n=e.length;i!==n;i+=2)e[i]*=t}function wv(e){try{let t=e.slice(e.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}function g0(e,t,i,n){let s=GM(n);switch(i){case t0:return e*t;case Pf:return e*t/s.components*s.byteLength;case If:return e*t/s.components*s.byteLength;case ca:return e*t*2/s.components*s.byteLength;case Lf:return e*t*2/s.components*s.byteLength;case e0:return e*t*3/s.components*s.byteLength;case ms:return e*t*4/s.components*s.byteLength;case Df:return e*t*4/s.components*s.byteLength;case zc:case Bc:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Hc:case Gc:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Uf:case Ff:return Math.max(e,16)*Math.max(t,8)/4;case kf:case Nf:return Math.max(e,8)*Math.max(t,8)/2;case Of:case zf:case Hf:case Gf:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Bf:case Vc:case Vf:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Wf:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case qf:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case $f:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case Xf:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case Yf:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case Kf:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case Zf:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case Jf:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case jf:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case Qf:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case td:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case ed:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case id:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case nd:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case sd:case rd:case ad:return Math.ceil(e/4)*Math.ceil(t/4)*16;case od:case ld:return Math.ceil(e/4)*Math.ceil(t/4)*8;case Wc:case cd:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${i} format.`)}function GM(e){switch(e){case jn:case Zm:return{byteLength:1,components:1};case fl:case Jm:case Fs:return{byteLength:2,components:1};case Rf:case Cf:return{byteLength:2,components:4};case Ns:case Af:case On:return{byteLength:4,components:1};case jm:case Qm:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}var Av,Nm,Rv,kc,Cv,hl,ur,gi,ii,Ka,oa,Uc,Fm,Om,Tf,Cr,Pv,Iv,Lv,Dv,kv,Nc,Uv,Nv,zm,ul,Fv,Ov,zv,Bv,Hv,Gv,Vv,Wv,qv,Ku,Zu,Ju,Qo,ju,Qu,tf,ef,Bm,$v,Xv,fr,Hm,Gm,Vm,Wm,qm,$m,Xm,Cm,Yv,Ym,Pr,la,Fc,Oc,ea,rr,nf,bi,Ef,Km,mn,Kv,ps,jn,Zm,Jm,fl,Af,Ns,On,Fs,Rf,Cf,Za,jm,Qm,t0,e0,ms,or,dr,Pf,If,ca,Lf,Df,zc,Bc,Hc,Gc,kf,Uf,Nf,Ff,Of,zf,Bf,Hf,Gf,Vc,Vf,Wf,qf,$f,Xf,Yf,Kf,Zf,Jf,jf,Qf,td,ed,id,nd,sd,rd,ad,od,ld,Wc,cd,pc,sf,$u,Pm,Im,Lm,Dm,Zv,i0,Jv,Ln,Kn,qa,mc,Ye,Xu,hd,n0,s0,r0,jv,Qv,tx,ex,a0,ix,nx,o0,l0,sx,c0,h0,ds,gc,nM,Kg,el,lx,lr,_n,sm,rf,v0,ge,Ji,x0,X,am,Zg,y0,he,om,Jg,jg,Ee,Fo,af,cM,il,hM,cm,ln,_0,Ae,of,cn,vc,lf,wf,de,Oo,Cs,uM,fM,Jr,yu,Xn,Qg,tv,cr,xc,dM,ev,zo,br,_u,ac,pM,mM,iv,nv,sv,rv,gM,Bo,hm,um,fm,ks,Li,vM,nl,cx,Ps,Ba,Gt,Mn,hr,Is,Sr,pm,wr,Ho,Go,av,mm,gm,vm,xm,ym,_m,yc,Us,Tr,Ls,Mu,Vo,Wo,qo,jr,Qr,Ha,oc,bu,Su,Ga,xM,zi,wu,yM,Oe,_c,Mc,on,_M,lc,bm,Zn,MM,fs,Sm,$o,Yn,cc,nr,Tu,Eu,ei,wm,bM,SM,Ds,wM,$a,Er,Tm,Au,Ru,bc,sl,ov,Va,Cu,lv,Pu,Iu,Lu,cv,hv,uv,Du,ku,Uu,Em,Nu,fv,Fu,Jt,hc,dv,pv,mv,uc,zu,Am,gv,Rm,Sc,rl,al,vv,EM,wc,Fn,Xo,xv,Bu,yv,AM,fc,dc,Tc,Wa,RM,Hu,Xa,_v,cf,Ec,Ac,Rr,Rc,Cc,ol,Pc,Di,Ya,hx,PM,IM,ae,hf,uf,ff,ia,df,pf,mf,gf,Jn,na,vf,xf,yf,Ic,sa,_f,Yu,Mf,fx,ll,Ko,bf,Lc,Vu,Wu,sr,Dc,ta,Tv,Ev,In,ra,aa,Zo,Jo,cl,Sf,p0,kM,m0,UM,NM,FM,OM,zM,BM,HM,qu,km,hi,KA,M0,Um,b0=Mi(()=>{Av=0,Nm=1,Rv=2,kc=1,Cv=2,hl=3,ur=0,gi=1,ii=2,Ka=0,oa=1,Uc=2,Fm=3,Om=4,Tf=5,Cr=100,Pv=101,Iv=102,Lv=103,Dv=104,kv=200,Nc=201,Uv=202,Nv=203,zm=204,ul=205,Fv=206,Ov=207,zv=208,Bv=209,Hv=210,Gv=211,Vv=212,Wv=213,qv=214,Ku=0,Zu=1,Ju=2,Qo=3,ju=4,Qu=5,tf=6,ef=7,Bm=0,$v=1,Xv=2,fr=0,Hm=1,Gm=2,Vm=3,Wm=4,qm=5,$m=6,Xm=7,Cm="attached",Yv="detached",Ym=300,Pr=301,la=302,Fc=303,Oc=304,ea=1e3,rr=1001,nf=1002,bi=1003,Ef=1004,Km=1005,mn=1006,Kv=1007,ps=1008,jn=1009,Zm=1010,Jm=1011,fl=1012,Af=1013,Ns=1014,On=1015,Fs=1016,Rf=1017,Cf=1018,Za=1020,jm=35902,Qm=35899,t0=1021,e0=1022,ms=1023,or=1026,dr=1027,Pf=1028,If=1029,ca=1030,Lf=1031,Df=1033,zc=33776,Bc=33777,Hc=33778,Gc=33779,kf=35840,Uf=35841,Nf=35842,Ff=35843,Of=36196,zf=37492,Bf=37496,Hf=37488,Gf=37489,Vc=37490,Vf=37491,Wf=37808,qf=37809,$f=37810,Xf=37811,Yf=37812,Kf=37813,Zf=37814,Jf=37815,jf=37816,Qf=37817,td=37818,ed=37819,id=37820,nd=37821,sd=36492,rd=36494,ad=36495,od=36283,ld=36284,Wc=36285,cd=36286,pc=2300,sf=2301,$u=2302,Pm=2303,Im=2400,Lm=2401,Dm=2402,Zv=3200,i0=0,Jv=1,Ln="",Kn="srgb",qa="srgb-linear",mc="linear",Ye="srgb",Xu=7680,hd=7681,n0=7682,s0=514,r0=517,jv=519,Qv=512,tx=513,ex=514,a0=515,ix=516,nx=517,o0=518,l0=519,sx=35044,c0=35048,h0="300 es",ds=2e3,gc=2001;nM={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(nM.Float16Array=Float16Array);Kg={},el=null;lx={[Ku]:Ku,[Ju]:tf,[ju]:ju,[Qo]:Qu,[Zu]:Zu,[tf]:Ju,[ef]:ef,[Qu]:Qo},lr=class{addEventListener(t,i){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(i)===-1&&n[t].push(i)}hasEventListener(t,i){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(i)!==-1}removeEventListener(t,i){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(i);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let i=this._listeners;if(i===void 0)return;let n=i[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},_n=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],sm=Math.PI/180,rf=180/Math.PI;v0=class v0{constructor(t=0,i=0){this.x=t,this.y=i}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,i){return this.x=t,this.y=i,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let i=this.x,n=this.y,s=t.elements;return this.x=s[0]*i+s[3]*n+s[6],this.y=s[1]*i+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,i){return this.x=De(this.x,t.x,i.x),this.y=De(this.y,t.y,i.y),this}clampScalar(t,i){return this.x=De(this.x,t,i),this.y=De(this.y,t,i),this}clampLength(t,i){let n=this.length();return this.divideScalar(n||1).multiplyScalar(De(n,t,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let i=Math.sqrt(this.lengthSq()*t.lengthSq());if(i===0)return Math.PI/2;let n=this.dot(t)/i;return Math.acos(De(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let i=this.x-t.x,n=this.y-t.y;return i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this}lerpVectors(t,i,n){return this.x=t.x+(i.x-t.x)*n,this.y=t.y+(i.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this}rotateAround(t,i){let n=Math.cos(i),s=Math.sin(i),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};v0.prototype.isVector2=!0;ge=v0,Ji=class{constructor(t=0,i=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=i,this._z=n,this._w=s}static slerpFlat(t,i,n,s,r,a,o){let l=n[s+0],c=n[s+1],f=n[s+2],d=n[s+3],h=r[a+0],u=r[a+1],p=r[a+2],v=r[a+3];if(d!==v||l!==h||c!==u||f!==p){let m=l*h+c*u+f*p+d*v;m<0&&(h=-h,u=-u,p=-p,v=-v,m=-m);let g=1-o;if(m<.9995){let y=Math.acos(m),S=Math.sin(y);g=Math.sin(g*y)/S,o=Math.sin(o*y)/S,l=l*g+h*o,c=c*g+u*o,f=f*g+p*o,d=d*g+v*o}else{l=l*g+h*o,c=c*g+u*o,f=f*g+p*o,d=d*g+v*o;let y=1/Math.sqrt(l*l+c*c+f*f+d*d);l*=y,c*=y,f*=y,d*=y}}t[i]=l,t[i+1]=c,t[i+2]=f,t[i+3]=d}static multiplyQuaternionsFlat(t,i,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],f=n[s+3],d=r[a],h=r[a+1],u=r[a+2],p=r[a+3];return t[i]=o*p+f*d+l*u-c*h,t[i+1]=l*p+f*h+c*d-o*u,t[i+2]=c*p+f*u+o*h-l*d,t[i+3]=f*p-o*d-l*h-c*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,i,n,s){return this._x=t,this._y=i,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,i=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),f=o(s/2),d=o(r/2),h=l(n/2),u=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=h*f*d+c*u*p,this._y=c*u*d-h*f*p,this._z=c*f*p+h*u*d,this._w=c*f*d-h*u*p;break;case"YXZ":this._x=h*f*d+c*u*p,this._y=c*u*d-h*f*p,this._z=c*f*p-h*u*d,this._w=c*f*d+h*u*p;break;case"ZXY":this._x=h*f*d-c*u*p,this._y=c*u*d+h*f*p,this._z=c*f*p+h*u*d,this._w=c*f*d-h*u*p;break;case"ZYX":this._x=h*f*d-c*u*p,this._y=c*u*d+h*f*p,this._z=c*f*p-h*u*d,this._w=c*f*d+h*u*p;break;case"YZX":this._x=h*f*d+c*u*p,this._y=c*u*d+h*f*p,this._z=c*f*p-h*u*d,this._w=c*f*d-h*u*p;break;case"XZY":this._x=h*f*d-c*u*p,this._y=c*u*d-h*f*p,this._z=c*f*p+h*u*d,this._w=c*f*d+h*u*p;break;default:ee("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return i===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,i){let n=i/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let i=t.elements,n=i[0],s=i[4],r=i[8],a=i[1],o=i[5],l=i[9],c=i[2],f=i[6],d=i[10],h=n+o+d;if(h>0){let u=.5/Math.sqrt(h+1);this._w=.25/u,this._x=(f-l)*u,this._y=(r-c)*u,this._z=(a-s)*u}else if(n>o&&n>d){let u=2*Math.sqrt(1+n-o-d);this._w=(f-l)/u,this._x=.25*u,this._y=(s+a)/u,this._z=(r+c)/u}else if(o>d){let u=2*Math.sqrt(1+o-n-d);this._w=(r-c)/u,this._x=(s+a)/u,this._y=.25*u,this._z=(l+f)/u}else{let u=2*Math.sqrt(1+d-n-o);this._w=(a-s)/u,this._x=(r+c)/u,this._y=(l+f)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,i){let n=t.dot(i)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*i.z-t.z*i.y,this._y=t.z*i.x-t.x*i.z,this._z=t.x*i.y-t.y*i.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(De(this.dot(t),-1,1)))}rotateTowards(t,i){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,i/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,i){let n=t._x,s=t._y,r=t._z,a=t._w,o=i._x,l=i._y,c=i._z,f=i._w;return this._x=n*f+a*o+s*c-r*l,this._y=s*f+a*l+r*o-n*c,this._z=r*f+a*c+n*l-s*o,this._w=a*f-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,i){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-i;if(o<.9995){let c=Math.acos(o),f=Math.sin(c);l=Math.sin(l*c)/f,i=Math.sin(i*c)/f,this._x=this._x*l+n*i,this._y=this._y*l+s*i,this._z=this._z*l+r*i,this._w=this._w*l+a*i,this._onChangeCallback()}else this._x=this._x*l+n*i,this._y=this._y*l+s*i,this._z=this._z*l+r*i,this._w=this._w*l+a*i,this.normalize();return this}slerpQuaternions(t,i,n){return this.copy(t).slerp(i,n)}random(){let t=2*Math.PI*Math.random(),i=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(i),r*Math.cos(i))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,i=0){return this._x=t[i],this._y=t[i+1],this._z=t[i+2],this._w=t[i+3],this._onChangeCallback(),this}toArray(t=[],i=0){return t[i]=this._x,t[i+1]=this._y,t[i+2]=this._z,t[i+3]=this._w,t}fromBufferAttribute(t,i){return this._x=t.getX(i),this._y=t.getY(i),this._z=t.getZ(i),this._w=t.getW(i),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},x0=class x0{constructor(t=0,i=0,n=0){this.x=t,this.y=i,this.z=n}set(t,i,n){return n===void 0&&(n=this.z),this.x=t,this.y=i,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this.z=t.z+i.z,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this.z+=t.z*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this.z=t.z-i.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,i){return this.x=t.x*i.x,this.y=t.y*i.y,this.z=t.z*i.z,this}applyEuler(t){return this.applyQuaternion(Zg.setFromEuler(t))}applyAxisAngle(t,i){return this.applyQuaternion(Zg.setFromAxisAngle(t,i))}applyMatrix3(t){let i=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*i+r[3]*n+r[6]*s,this.y=r[1]*i+r[4]*n+r[7]*s,this.z=r[2]*i+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let i=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*i+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*i+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*i+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*i+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let i=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),f=2*(o*i-r*s),d=2*(r*n-a*i);return this.x=i+l*c+a*d-o*f,this.y=n+l*f+o*c-r*d,this.z=s+l*d+r*f-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let i=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*i+r[4]*n+r[8]*s,this.y=r[1]*i+r[5]*n+r[9]*s,this.z=r[2]*i+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,i){return this.x=De(this.x,t.x,i.x),this.y=De(this.y,t.y,i.y),this.z=De(this.z,t.z,i.z),this}clampScalar(t,i){return this.x=De(this.x,t,i),this.y=De(this.y,t,i),this.z=De(this.z,t,i),this}clampLength(t,i){let n=this.length();return this.divideScalar(n||1).multiplyScalar(De(n,t,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this.z+=(t.z-this.z)*i,this}lerpVectors(t,i,n){return this.x=t.x+(i.x-t.x)*n,this.y=t.y+(i.y-t.y)*n,this.z=t.z+(i.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,i){let n=t.x,s=t.y,r=t.z,a=i.x,o=i.y,l=i.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let i=t.lengthSq();if(i===0)return this.set(0,0,0);let n=t.dot(this)/i;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return am.copy(this).projectOnVector(t),this.sub(am)}reflect(t){return this.sub(am.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let i=Math.sqrt(this.lengthSq()*t.lengthSq());if(i===0)return Math.PI/2;let n=this.dot(t)/i;return Math.acos(De(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let i=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return i*i+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,i,n){let s=Math.sin(i)*t;return this.x=s*Math.sin(n),this.y=Math.cos(i)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,i,n){return this.x=t*Math.sin(i),this.y=n,this.z=t*Math.cos(i),this}setFromMatrixPosition(t){let i=t.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(t){let i=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=i,this.y=n,this.z=s,this}setFromMatrixColumn(t,i){return this.fromArray(t.elements,i*4)}setFromMatrix3Column(t,i){return this.fromArray(t.elements,i*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this.z=t[i+2],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t[i+2]=this.z,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this.z=t.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,i=Math.random()*2-1,n=Math.sqrt(1-i*i);return this.x=n*Math.cos(t),this.y=i,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};x0.prototype.isVector3=!0;X=x0,am=new X,Zg=new Ji,y0=class y0{constructor(t,i,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,i,n,s,r,a,o,l,c)}set(t,i,n,s,r,a,o,l,c){let f=this.elements;return f[0]=t,f[1]=s,f[2]=o,f[3]=i,f[4]=r,f[5]=l,f[6]=n,f[7]=a,f[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let i=this.elements,n=t.elements;return i[0]=n[0],i[1]=n[1],i[2]=n[2],i[3]=n[3],i[4]=n[4],i[5]=n[5],i[6]=n[6],i[7]=n[7],i[8]=n[8],this}extractBasis(t,i,n){return t.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let i=t.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,i){let n=t.elements,s=i.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],f=n[4],d=n[7],h=n[2],u=n[5],p=n[8],v=s[0],m=s[3],g=s[6],y=s[1],S=s[4],w=s[7],M=s[2],_=s[5],x=s[8];return r[0]=a*v+o*y+l*M,r[3]=a*m+o*S+l*_,r[6]=a*g+o*w+l*x,r[1]=c*v+f*y+d*M,r[4]=c*m+f*S+d*_,r[7]=c*g+f*w+d*x,r[2]=h*v+u*y+p*M,r[5]=h*m+u*S+p*_,r[8]=h*g+u*w+p*x,this}multiplyScalar(t){let i=this.elements;return i[0]*=t,i[3]*=t,i[6]*=t,i[1]*=t,i[4]*=t,i[7]*=t,i[2]*=t,i[5]*=t,i[8]*=t,this}determinant(){let t=this.elements,i=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],f=t[8];return i*a*f-i*o*c-n*r*f+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,i=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],f=t[8],d=f*a-o*c,h=o*l-f*r,u=c*r-a*l,p=i*d+n*h+s*u;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/p;return t[0]=d*v,t[1]=(s*c-f*n)*v,t[2]=(o*n-s*a)*v,t[3]=h*v,t[4]=(f*i-s*l)*v,t[5]=(s*r-o*i)*v,t[6]=u*v,t[7]=(n*l-c*i)*v,t[8]=(a*i-n*r)*v,this}transpose(){let t,i=this.elements;return t=i[1],i[1]=i[3],i[3]=t,t=i[2],i[2]=i[6],i[6]=t,t=i[5],i[5]=i[7],i[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let i=this.elements;return t[0]=i[0],t[1]=i[3],t[2]=i[6],t[3]=i[1],t[4]=i[4],t[5]=i[7],t[6]=i[2],t[7]=i[5],t[8]=i[8],this}setUvTransform(t,i,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+i,0,0,1),this}scale(t,i){return ar("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(om.makeScale(t,i)),this}rotate(t){return ar("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(om.makeRotation(-t)),this}translate(t,i){return ar("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(om.makeTranslation(t,i)),this}makeTranslation(t,i){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,i,0,0,1),this}makeRotation(t){let i=Math.cos(t),n=Math.sin(t);return this.set(i,-n,0,n,i,0,0,0,1),this}makeScale(t,i){return this.set(t,0,0,0,i,0,0,0,1),this}equals(t){let i=this.elements,n=t.elements;for(let s=0;s<9;s++)if(i[s]!==n[s])return!1;return!0}fromArray(t,i=0){for(let n=0;n<9;n++)this.elements[n]=t[n+i];return this}toArray(t=[],i=0){let n=this.elements;return t[i]=n[0],t[i+1]=n[1],t[i+2]=n[2],t[i+3]=n[3],t[i+4]=n[4],t[i+5]=n[5],t[i+6]=n[6],t[i+7]=n[7],t[i+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};y0.prototype.isMatrix3=!0;he=y0,om=new he,Jg=new he().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),jg=new he().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Ee=lM();af=class{static getDataURL(t,i="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Fo===void 0&&(Fo=tl("canvas")),Fo.width=t.width,Fo.height=t.height;let s=Fo.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Fo}return n.toDataURL(i)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let i=tl("canvas");i.width=t.width,i.height=t.height;let n=i.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ar(r[a]/255)*255;return n.putImageData(s,0,0),i}else if(t.data){let i=t.data.slice(0);for(let n=0;n<i.length;n++)i instanceof Uint8Array||i instanceof Uint8ClampedArray?i[n]=Math.floor(Ar(i[n]/255)*255):i[n]=Ar(i[n]);return{data:i,width:t.width,height:t.height}}else return ee("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},cM=0,il=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:cM++}),this.uuid=dl(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let i=this.data;return typeof HTMLVideoElement<"u"&&i instanceof HTMLVideoElement?t.set(i.videoWidth,i.videoHeight,0):typeof VideoFrame<"u"&&i instanceof VideoFrame?t.set(i.displayWidth,i.displayHeight,0):i!==null?t.set(i.width||0,i.height||0,i.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let i=t===void 0||typeof t=="string";if(!i&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(lm(s[a].image)):r.push(lm(s[a]))}else r=lm(s);n.url=r}return i||(t.images[this.uuid]=n),n}};hM=0,cm=new X,ln=class e extends lr{constructor(t=e.DEFAULT_IMAGE,i=e.DEFAULT_MAPPING,n=rr,s=rr,r=mn,a=ps,o=ms,l=jn,c=e.DEFAULT_ANISOTROPY,f=Ln){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:hM++}),this.uuid=dl(),this.name="",this.source=new il(t),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ge(0,0),this.repeat=new ge(1,1),this.center=new ge(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new he,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(cm).x}get height(){return this.source.getSize(cm).y}get depth(){return this.source.getSize(cm).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,i){this.updateRanges.push({start:t,count:i})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let i in t){let n=t[i];if(n===void 0){ee(`Texture.setValues(): parameter '${i}' has value of undefined.`);continue}let s=this[i];if(s===void 0){ee(`Texture.setValues(): property '${i}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[i]=n}}toJSON(t){let i=t===void 0||typeof t=="string";if(!i&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),i||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ym)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ea:t.x=t.x-Math.floor(t.x);break;case rr:t.x=t.x<0?0:1;break;case nf:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ea:t.y=t.y-Math.floor(t.y);break;case rr:t.y=t.y<0?0:1;break;case nf:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};ln.DEFAULT_IMAGE=null;ln.DEFAULT_MAPPING=Ym;ln.DEFAULT_ANISOTROPY=1;_0=class _0{constructor(t=0,i=0,n=0,s=1){this.x=t,this.y=i,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,i,n,s){return this.x=t,this.y=i,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this.z=t.z+i.z,this.w=t.w+i.w,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this.z+=t.z*i,this.w+=t.w*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this.z=t.z-i.z,this.w=t.w-i.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let i=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*i+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*i+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*i+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*i+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let i=De(t.w,-1,1);this.w=2*Math.acos(i);let n=Math.sqrt(1-i*i);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let i,n,s,r,l=t.elements,c=l[0],f=l[4],d=l[8],h=l[1],u=l[5],p=l[9],v=l[2],m=l[6],g=l[10];if(Math.abs(f-h)<.01&&Math.abs(d-v)<.01&&Math.abs(p-m)<.01){if(Math.abs(f+h)<.1&&Math.abs(d+v)<.1&&Math.abs(p+m)<.1&&Math.abs(c+u+g-3)<.1)return this.set(1,0,0,0),this;i=Math.PI;let S=(c+1)/2,w=(u+1)/2,M=(g+1)/2,_=(f+h)/4,x=(d+v)/4,b=(p+m)/4;return S>w&&S>M?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=_/n,r=x/n):w>M?w<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(w),n=_/s,r=b/s):M<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(M),n=x/r,s=b/r),this.set(n,s,r,i),this}let y=Math.sqrt((m-p)*(m-p)+(d-v)*(d-v)+(h-f)*(h-f));return Math.abs(y)<.001&&(y=1),this.x=(m-p)/y,this.y=(d-v)/y,this.z=(h-f)/y,this.w=Math.acos((c+u+g-1)/2),this}setFromMatrixPosition(t){let i=t.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this.w=i[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,i){return this.x=De(this.x,t.x,i.x),this.y=De(this.y,t.y,i.y),this.z=De(this.z,t.z,i.z),this.w=De(this.w,t.w,i.w),this}clampScalar(t,i){return this.x=De(this.x,t,i),this.y=De(this.y,t,i),this.z=De(this.z,t,i),this.w=De(this.w,t,i),this}clampLength(t,i){let n=this.length();return this.divideScalar(n||1).multiplyScalar(De(n,t,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this.z+=(t.z-this.z)*i,this.w+=(t.w-this.w)*i,this}lerpVectors(t,i,n){return this.x=t.x+(i.x-t.x)*n,this.y=t.y+(i.y-t.y)*n,this.z=t.z+(i.z-t.z)*n,this.w=t.w+(i.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this.z=t[i+2],this.w=t[i+3],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t[i+2]=this.z,t[i+3]=this.w,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this.z=t.getZ(i),this.w=t.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};_0.prototype.isVector4=!0;Ae=_0,of=class extends lr{constructor(t=1,i=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:mn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=i,this.depth=n.depth,this.scissor=new Ae(0,0,t,i),this.scissorTest=!1,this.viewport=new Ae(0,0,t,i),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new ln({width:t,height:i,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let i={minFilter:mn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(i.mapping=t.mapping),t.wrapS!==void 0&&(i.wrapS=t.wrapS),t.wrapT!==void 0&&(i.wrapT=t.wrapT),t.wrapR!==void 0&&(i.wrapR=t.wrapR),t.magFilter!==void 0&&(i.magFilter=t.magFilter),t.minFilter!==void 0&&(i.minFilter=t.minFilter),t.format!==void 0&&(i.format=t.format),t.type!==void 0&&(i.type=t.type),t.anisotropy!==void 0&&(i.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(i.colorSpace=t.colorSpace),t.flipY!==void 0&&(i.flipY=t.flipY),t.generateMipmaps!==void 0&&(i.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(i.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(i.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(i)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,i,n=1){if(this.width!==t||this.height!==i||this.depth!==n){this.width=t,this.height=i,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=i,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=i,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,i),this.scissor.set(0,0,t,i)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,n=t.textures.length;i<n;i++){this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;let s=Object.assign({},t.textures[i].image);this.textures[i].source=new il(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let i=t.depthTexture.clone();i.renderTarget=null,this.depthTexture=i}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},cn=class extends of{constructor(t=1,i=1,n={}){super(t,i,n),this.isWebGLRenderTarget=!0}},vc=class extends ln{constructor(t=null,i=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:i,height:n,depth:s},this.magFilter=bi,this.minFilter=bi,this.wrapR=rr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}},lf=class extends ln{constructor(t=null,i=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:i,height:n,depth:s},this.magFilter=bi,this.minFilter=bi,this.wrapR=rr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}},wf=class wf{constructor(t,i,n,s,r,a,o,l,c,f,d,h,u,p,v,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,i,n,s,r,a,o,l,c,f,d,h,u,p,v,m)}set(t,i,n,s,r,a,o,l,c,f,d,h,u,p,v,m){let g=this.elements;return g[0]=t,g[4]=i,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=f,g[10]=d,g[14]=h,g[3]=u,g[7]=p,g[11]=v,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new wf().fromArray(this.elements)}copy(t){let i=this.elements,n=t.elements;return i[0]=n[0],i[1]=n[1],i[2]=n[2],i[3]=n[3],i[4]=n[4],i[5]=n[5],i[6]=n[6],i[7]=n[7],i[8]=n[8],i[9]=n[9],i[10]=n[10],i[11]=n[11],i[12]=n[12],i[13]=n[13],i[14]=n[14],i[15]=n[15],this}copyPosition(t){let i=this.elements,n=t.elements;return i[12]=n[12],i[13]=n[13],i[14]=n[14],this}setFromMatrix3(t){let i=t.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(t,i,n){return this.determinantAffine()===0?(t.set(1,0,0),i.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,i,n){return this.set(t.x,i.x,n.x,0,t.y,i.y,n.y,0,t.z,i.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let i=this.elements,n=t.elements,s=1/Oo.setFromMatrixColumn(t,0).length(),r=1/Oo.setFromMatrixColumn(t,1).length(),a=1/Oo.setFromMatrixColumn(t,2).length();return i[0]=n[0]*s,i[1]=n[1]*s,i[2]=n[2]*s,i[3]=0,i[4]=n[4]*r,i[5]=n[5]*r,i[6]=n[6]*r,i[7]=0,i[8]=n[8]*a,i[9]=n[9]*a,i[10]=n[10]*a,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(t){let i=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),f=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let h=a*f,u=a*d,p=o*f,v=o*d;i[0]=l*f,i[4]=-l*d,i[8]=c,i[1]=u+p*c,i[5]=h-v*c,i[9]=-o*l,i[2]=v-h*c,i[6]=p+u*c,i[10]=a*l}else if(t.order==="YXZ"){let h=l*f,u=l*d,p=c*f,v=c*d;i[0]=h+v*o,i[4]=p*o-u,i[8]=a*c,i[1]=a*d,i[5]=a*f,i[9]=-o,i[2]=u*o-p,i[6]=v+h*o,i[10]=a*l}else if(t.order==="ZXY"){let h=l*f,u=l*d,p=c*f,v=c*d;i[0]=h-v*o,i[4]=-a*d,i[8]=p+u*o,i[1]=u+p*o,i[5]=a*f,i[9]=v-h*o,i[2]=-a*c,i[6]=o,i[10]=a*l}else if(t.order==="ZYX"){let h=a*f,u=a*d,p=o*f,v=o*d;i[0]=l*f,i[4]=p*c-u,i[8]=h*c+v,i[1]=l*d,i[5]=v*c+h,i[9]=u*c-p,i[2]=-c,i[6]=o*l,i[10]=a*l}else if(t.order==="YZX"){let h=a*l,u=a*c,p=o*l,v=o*c;i[0]=l*f,i[4]=v-h*d,i[8]=p*d+u,i[1]=d,i[5]=a*f,i[9]=-o*f,i[2]=-c*f,i[6]=u*d+p,i[10]=h-v*d}else if(t.order==="XZY"){let h=a*l,u=a*c,p=o*l,v=o*c;i[0]=l*f,i[4]=-d,i[8]=c*f,i[1]=h*d+v,i[5]=a*f,i[9]=u*d-p,i[2]=p*d-u,i[6]=o*f,i[10]=v*d+h}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(t){return this.compose(uM,t,fM)}lookAt(t,i,n){let s=this.elements;return Xn.subVectors(t,i),Xn.lengthSq()===0&&(Xn.z=1),Xn.normalize(),Jr.crossVectors(n,Xn),Jr.lengthSq()===0&&(Math.abs(n.z)===1?Xn.x+=1e-4:Xn.z+=1e-4,Xn.normalize(),Jr.crossVectors(n,Xn)),Jr.normalize(),yu.crossVectors(Xn,Jr),s[0]=Jr.x,s[4]=yu.x,s[8]=Xn.x,s[1]=Jr.y,s[5]=yu.y,s[9]=Xn.y,s[2]=Jr.z,s[6]=yu.z,s[10]=Xn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,i){let n=t.elements,s=i.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],f=n[1],d=n[5],h=n[9],u=n[13],p=n[2],v=n[6],m=n[10],g=n[14],y=n[3],S=n[7],w=n[11],M=n[15],_=s[0],x=s[4],b=s[8],P=s[12],R=s[1],k=s[5],N=s[9],L=s[13],z=s[2],$=s[6],K=s[10],q=s[14],nt=s[3],Y=s[7],rt=s[11],Pt=s[15];return r[0]=a*_+o*R+l*z+c*nt,r[4]=a*x+o*k+l*$+c*Y,r[8]=a*b+o*N+l*K+c*rt,r[12]=a*P+o*L+l*q+c*Pt,r[1]=f*_+d*R+h*z+u*nt,r[5]=f*x+d*k+h*$+u*Y,r[9]=f*b+d*N+h*K+u*rt,r[13]=f*P+d*L+h*q+u*Pt,r[2]=p*_+v*R+m*z+g*nt,r[6]=p*x+v*k+m*$+g*Y,r[10]=p*b+v*N+m*K+g*rt,r[14]=p*P+v*L+m*q+g*Pt,r[3]=y*_+S*R+w*z+M*nt,r[7]=y*x+S*k+w*$+M*Y,r[11]=y*b+S*N+w*K+M*rt,r[15]=y*P+S*L+w*q+M*Pt,this}multiplyScalar(t){let i=this.elements;return i[0]*=t,i[4]*=t,i[8]*=t,i[12]*=t,i[1]*=t,i[5]*=t,i[9]*=t,i[13]*=t,i[2]*=t,i[6]*=t,i[10]*=t,i[14]*=t,i[3]*=t,i[7]*=t,i[11]*=t,i[15]*=t,this}determinant(){let t=this.elements,i=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],f=t[2],d=t[6],h=t[10],u=t[14],p=t[3],v=t[7],m=t[11],g=t[15],y=l*u-c*h,S=o*u-c*d,w=o*h-l*d,M=a*u-c*f,_=a*h-l*f,x=a*d-o*f;return i*(v*y-m*S+g*w)-n*(p*y-m*M+g*_)+s*(p*S-v*M+g*x)-r*(p*w-v*_+m*x)}determinantAffine(){let t=this.elements,i=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],f=t[10];return i*(a*f-o*c)-n*(r*f-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,i;return i=t[1],t[1]=t[4],t[4]=i,i=t[2],t[2]=t[8],t[8]=i,i=t[6],t[6]=t[9],t[9]=i,i=t[3],t[3]=t[12],t[12]=i,i=t[7],t[7]=t[13],t[13]=i,i=t[11],t[11]=t[14],t[14]=i,this}setPosition(t,i,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=i,s[14]=n),this}invert(){let t=this.elements,i=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],f=t[8],d=t[9],h=t[10],u=t[11],p=t[12],v=t[13],m=t[14],g=t[15],y=i*o-n*a,S=i*l-s*a,w=i*c-r*a,M=n*l-s*o,_=n*c-r*o,x=s*c-r*l,b=f*v-d*p,P=f*m-h*p,R=f*g-u*p,k=d*m-h*v,N=d*g-u*v,L=h*g-u*m,z=y*L-S*N+w*k+M*R-_*P+x*b;if(z===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let $=1/z;return t[0]=(o*L-l*N+c*k)*$,t[1]=(s*N-n*L-r*k)*$,t[2]=(v*x-m*_+g*M)*$,t[3]=(h*_-d*x-u*M)*$,t[4]=(l*R-a*L-c*P)*$,t[5]=(i*L-s*R+r*P)*$,t[6]=(m*w-p*x-g*S)*$,t[7]=(f*x-h*w+u*S)*$,t[8]=(a*N-o*R+c*b)*$,t[9]=(n*R-i*N-r*b)*$,t[10]=(p*_-v*w+g*y)*$,t[11]=(d*w-f*_-u*y)*$,t[12]=(o*P-a*k-l*b)*$,t[13]=(i*k-n*P+s*b)*$,t[14]=(v*S-p*M-m*y)*$,t[15]=(f*M-d*S+h*y)*$,this}scale(t){let i=this.elements,n=t.x,s=t.y,r=t.z;return i[0]*=n,i[4]*=s,i[8]*=r,i[1]*=n,i[5]*=s,i[9]*=r,i[2]*=n,i[6]*=s,i[10]*=r,i[3]*=n,i[7]*=s,i[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,i=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(i,n,s))}makeTranslation(t,i,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,i,0,0,1,n,0,0,0,1),this}makeRotationX(t){let i=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,i,-n,0,0,n,i,0,0,0,0,1),this}makeRotationY(t){let i=Math.cos(t),n=Math.sin(t);return this.set(i,0,n,0,0,1,0,0,-n,0,i,0,0,0,0,1),this}makeRotationZ(t){let i=Math.cos(t),n=Math.sin(t);return this.set(i,-n,0,0,n,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,i){let n=Math.cos(i),s=Math.sin(i),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,f=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,f*o+n,f*l-s*a,0,c*l-s*o,f*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,i,n){return this.set(t,0,0,0,0,i,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,i,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,i,s,1,0,0,0,0,1),this}compose(t,i,n){let s=this.elements,r=i._x,a=i._y,o=i._z,l=i._w,c=r+r,f=a+a,d=o+o,h=r*c,u=r*f,p=r*d,v=a*f,m=a*d,g=o*d,y=l*c,S=l*f,w=l*d,M=n.x,_=n.y,x=n.z;return s[0]=(1-(v+g))*M,s[1]=(u+w)*M,s[2]=(p-S)*M,s[3]=0,s[4]=(u-w)*_,s[5]=(1-(h+g))*_,s[6]=(m+y)*_,s[7]=0,s[8]=(p+S)*x,s[9]=(m-y)*x,s[10]=(1-(h+v))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,i,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),i.identity(),this;let a=Oo.set(s[0],s[1],s[2]).length(),o=Oo.set(s[4],s[5],s[6]).length(),l=Oo.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Cs.copy(this);let c=1/a,f=1/o,d=1/l;return Cs.elements[0]*=c,Cs.elements[1]*=c,Cs.elements[2]*=c,Cs.elements[4]*=f,Cs.elements[5]*=f,Cs.elements[6]*=f,Cs.elements[8]*=d,Cs.elements[9]*=d,Cs.elements[10]*=d,i.setFromRotationMatrix(Cs),n.x=a,n.y=o,n.z=l,this}makePerspective(t,i,n,s,r,a,o=ds,l=!1){let c=this.elements,f=2*r/(i-t),d=2*r/(n-s),h=(i+t)/(i-t),u=(n+s)/(n-s),p,v;if(l)p=r/(a-r),v=a*r/(a-r);else if(o===ds)p=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===gc)p=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=f,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=d,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,i,n,s,r,a,o=ds,l=!1){let c=this.elements,f=2/(i-t),d=2/(n-s),h=-(i+t)/(i-t),u=-(n+s)/(n-s),p,v;if(l)p=1/(a-r),v=a/(a-r);else if(o===ds)p=-2/(a-r),v=-(a+r)/(a-r);else if(o===gc)p=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=f,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=d,c[9]=0,c[13]=u,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let i=this.elements,n=t.elements;for(let s=0;s<16;s++)if(i[s]!==n[s])return!1;return!0}fromArray(t,i=0){for(let n=0;n<16;n++)this.elements[n]=t[n+i];return this}toArray(t=[],i=0){let n=this.elements;return t[i]=n[0],t[i+1]=n[1],t[i+2]=n[2],t[i+3]=n[3],t[i+4]=n[4],t[i+5]=n[5],t[i+6]=n[6],t[i+7]=n[7],t[i+8]=n[8],t[i+9]=n[9],t[i+10]=n[10],t[i+11]=n[11],t[i+12]=n[12],t[i+13]=n[13],t[i+14]=n[14],t[i+15]=n[15],t}};wf.prototype.isMatrix4=!0;de=wf,Oo=new X,Cs=new de,uM=new X(0,0,0),fM=new X(1,1,1),Jr=new X,yu=new X,Xn=new X,Qg=new de,tv=new Ji,cr=class e{constructor(t=0,i=0,n=0,s=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=i,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,i,n,s=this._order){return this._x=t,this._y=i,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,i=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],f=s[9],d=s[2],h=s[6],u=s[10];switch(i){case"XYZ":this._y=Math.asin(De(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-f,u),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-De(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(o,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(De(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,u),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-De(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,u),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(De(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,u));break;case"XZY":this._z=Math.asin(-De(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-f,u),this._y=0);break;default:ee("Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,i,n){return Qg.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Qg,i,n)}setFromVector3(t,i=this._order){return this.set(t.x,t.y,t.z,i)}reorder(t){return tv.setFromEuler(this),this.setFromQuaternion(tv,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],i=0){return t[i]=this._x,t[i+1]=this._y,t[i+2]=this._z,t[i+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};cr.DEFAULT_ORDER="XYZ";xc=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},dM=0,ev=new X,zo=new Ji,br=new de,_u=new X,ac=new X,pM=new X,mM=new Ji,iv=new X(1,0,0),nv=new X(0,1,0),sv=new X(0,0,1),rv={type:"added"},gM={type:"removed"},Bo={type:"childadded",child:null},hm={type:"childremoved",child:null},um=!0,fm=!0,ks=class e extends lr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:dM++}),this.uuid=dl(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new X,i=new cr,n=new Ji,s=new X(1,1,1);function r(){n.setFromEuler(i,!1)}function a(){i.setFromQuaternion(n,void 0,!1)}i._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new de},normalMatrix:{value:new he}}),this.matrix=new de,this.matrixWorld=new de,this.matrixAutoUpdate=um,this.matrixWorldAutoUpdate=fm,this.matrixWorldNeedsUpdate=!1,this.layers=new xc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,i){this.quaternion.setFromAxisAngle(t,i)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,i){return zo.setFromAxisAngle(t,i),this.quaternion.multiply(zo),this}rotateOnWorldAxis(t,i){return zo.setFromAxisAngle(t,i),this.quaternion.premultiply(zo),this}rotateX(t){return this.rotateOnAxis(iv,t)}rotateY(t){return this.rotateOnAxis(nv,t)}rotateZ(t){return this.rotateOnAxis(sv,t)}translateOnAxis(t,i){return ev.copy(t).applyQuaternion(this.quaternion),this.position.add(ev.multiplyScalar(i)),this}translateX(t){return this.translateOnAxis(iv,t)}translateY(t){return this.translateOnAxis(nv,t)}translateZ(t){return this.translateOnAxis(sv,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(br.copy(this.matrixWorld).invert())}lookAt(t,i,n){t.isVector3?_u.copy(t):_u.set(t,i,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ac.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?br.lookAt(ac,_u,this.up):br.lookAt(_u,ac,this.up),this.quaternion.setFromRotationMatrix(br),s&&(br.extractRotation(s.matrixWorld),zo.setFromRotationMatrix(br),this.quaternion.premultiply(zo.invert()))}add(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return t===this?(re("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(rv),Bo.child=t,this.dispatchEvent(Bo),Bo.child=null):re("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let i=this.children.indexOf(t);return i!==-1&&(t.parent=null,this.children.splice(i,1),t.dispatchEvent(gM),hm.child=t,this.dispatchEvent(hm),hm.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),br.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),br.multiply(t.parent.matrixWorld)),t.applyMatrix4(br),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(rv),Bo.child=t,this.dispatchEvent(Bo),Bo.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,i){if(this[t]===i)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,i);if(a!==void 0)return a}}getObjectsByProperty(t,i,n=[]){this[t]===i&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,i,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ac,t,pM),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ac,mM,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let i=this.matrixWorld.elements;return t.set(i[8],i[9],i[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let i=this.children;for(let n=0,s=i.length;n<s;n++)i[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let i=this.children;for(let n=0,s=i.length;n<s;n++)i[n].traverseVisible(t)}traverseAncestors(t){let i=this.parent;i!==null&&(t(i),i.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let i=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=i-r[0]*i-r[4]*n-r[8]*s,r[13]+=n-r[1]*i-r[5]*n-r[9]*s,r[14]+=s-r[2]*i-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let i=this.children;for(let n=0,s=i.length;n<s;n++)i[n].updateMatrixWorld(t)}updateWorldMatrix(t,i,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),i===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let i=t===void 0||typeof t=="string",n={};i&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,f=l.length;c<f;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(i){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),f=a(t.images),d=a(t.shapes),h=a(t.skeletons),u=a(t.animations),p=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),f.length>0&&(n.images=f),d.length>0&&(n.shapes=d),h.length>0&&(n.skeletons=h),u.length>0&&(n.animations=u),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(o){let l=[];for(let c in o){let f=o[c];delete f.metadata,l.push(f)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,i=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),i===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ar('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),um}static set DEFAULT_MATRIX_AUTO_UPDATE(t){ar('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),um=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ar('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),fm}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){ar('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),fm=t}};ks.DEFAULT_UP=new X(0,1,0);Li=class extends ks{constructor(){super(),this.isGroup=!0,this.type="Group"}},vM={type:"move"},nl=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Li,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Li,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new X,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new X),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Li,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new X,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new X,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let i=this._hand;if(i)for(let n of t.hand.values())this._getHandJoint(i,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,i,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&i.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let v of t.hand.values()){let m=i.getJointPose(v,n),g=this._getHandJoint(c,v);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let f=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],h=f.position.distanceTo(d.position),u=.02,p=.005;c.inputState.pinching&&h>u+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&h<=u-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=i.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=i.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(vM)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,i){if(t.joints[i.jointName]===void 0){let n=new Li;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[i.jointName]=n,t.add(n)}return t.joints[i.jointName]}},cx={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ps={h:0,s:0,l:0},Ba={h:0,s:0,l:0};Gt=class{constructor(t,i,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,i,n)}set(t,i,n){if(i===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,i,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,i=Kn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ee.colorSpaceToWorking(this,i),this}setRGB(t,i,n,s=Ee.workingColorSpace){return this.r=t,this.g=i,this.b=n,Ee.colorSpaceToWorking(this,s),this}setHSL(t,i,n,s=Ee.workingColorSpace){if(t=rM(t,1),i=De(i,0,1),n=De(n,0,1),i===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+i):n+i-n*i,a=2*n-r;this.r=dm(a,r,t+1/3),this.g=dm(a,r,t),this.b=dm(a,r,t-1/3)}return Ee.colorSpaceToWorking(this,s),this}setStyle(t,i=Kn){function n(r){r!==void 0&&parseFloat(r)<1&&ee("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,i);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,i);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,i);break;default:ee("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,i);if(a===6)return this.setHex(parseInt(r,16),i);ee("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,i);return this}setColorName(t,i=Kn){let n=cx[t.toLowerCase()];return n!==void 0?this.setHex(n,i):ee("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ar(t.r),this.g=Ar(t.g),this.b=Ar(t.b),this}copyLinearToSRGB(t){return this.r=jo(t.r),this.g=jo(t.g),this.b=jo(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Kn){return Ee.workingToColorSpace(Mn.copy(this),t),Math.round(De(Mn.r*255,0,255))*65536+Math.round(De(Mn.g*255,0,255))*256+Math.round(De(Mn.b*255,0,255))}getHexString(t=Kn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,i=Ee.workingColorSpace){Ee.workingToColorSpace(Mn.copy(this),i);let n=Mn.r,s=Mn.g,r=Mn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,f=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=f<=.5?d/(a+o):d/(2-a-o),a){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=f,t}getRGB(t,i=Ee.workingColorSpace){return Ee.workingToColorSpace(Mn.copy(this),i),t.r=Mn.r,t.g=Mn.g,t.b=Mn.b,t}getStyle(t=Kn){Ee.workingToColorSpace(Mn.copy(this),t);let i=Mn.r,n=Mn.g,s=Mn.b;return t!==Kn?`color(${t} ${i.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(i*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,i,n){return this.getHSL(Ps),this.setHSL(Ps.h+t,Ps.s+i,Ps.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,i){return this.r=t.r+i.r,this.g=t.g+i.g,this.b=t.b+i.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,i){return this.r+=(t.r-this.r)*i,this.g+=(t.g-this.g)*i,this.b+=(t.b-this.b)*i,this}lerpColors(t,i,n){return this.r=t.r+(i.r-t.r)*n,this.g=t.g+(i.g-t.g)*n,this.b=t.b+(i.b-t.b)*n,this}lerpHSL(t,i){this.getHSL(Ps),t.getHSL(Ba),Ps.s===0&&(Ps.h=Ba.h),Ba.s===0&&(Ba.h=Ps.h);let n=rm(Ps.h,Ba.h,i),s=rm(Ps.s,Ba.s,i),r=rm(Ps.l,Ba.l,i);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let i=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*i+r[3]*n+r[6]*s,this.g=r[1]*i+r[4]*n+r[7]*s,this.b=r[2]*i+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,i=0){return this.r=t[i],this.g=t[i+1],this.b=t[i+2],this}toArray(t=[],i=0){return t[i]=this.r,t[i+1]=this.g,t[i+2]=this.b,t}fromBufferAttribute(t,i){return this.r=t.getX(i),this.g=t.getY(i),this.b=t.getZ(i),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Mn=new Gt;Gt.NAMES=cx;hr=class extends ks{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new cr,this.environmentIntensity=1,this.environmentRotation=new cr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,i){return super.copy(t,i),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let i=super.toJSON(t);return this.fog!==null&&(i.object.fog=this.fog.toJSON()),i.object.backgroundBlurriness=this.backgroundBlurriness,i.object.backgroundIntensity=this.backgroundIntensity,i.object.backgroundRotation=this.backgroundRotation.toArray(),i.object.environmentIntensity=this.environmentIntensity,i.object.environmentRotation=this.environmentRotation.toArray(),i}},Is=new X,Sr=new X,pm=new X,wr=new X,Ho=new X,Go=new X,av=new X,mm=new X,gm=new X,vm=new X,xm=new Ae,ym=new Ae,_m=new Ae,yc=class e{constructor(t=new X,i=new X,n=new X){this.a=t,this.b=i,this.c=n}static getNormal(t,i,n,s){s.subVectors(n,i),Is.subVectors(t,i),s.cross(Is);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,i,n,s,r){Is.subVectors(s,i),Sr.subVectors(n,i),pm.subVectors(t,i);let a=Is.dot(Is),o=Is.dot(Sr),l=Is.dot(pm),c=Sr.dot(Sr),f=Sr.dot(pm),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let h=1/d,u=(c*l-o*f)*h,p=(a*f-o*l)*h;return r.set(1-u-p,p,u)}static containsPoint(t,i,n,s){return this.getBarycoord(t,i,n,s,wr)===null?!1:wr.x>=0&&wr.y>=0&&wr.x+wr.y<=1}static getInterpolation(t,i,n,s,r,a,o,l){return this.getBarycoord(t,i,n,s,wr)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,wr.x),l.addScaledVector(a,wr.y),l.addScaledVector(o,wr.z),l)}static getInterpolatedAttribute(t,i,n,s,r,a){return xm.setScalar(0),ym.setScalar(0),_m.setScalar(0),xm.fromBufferAttribute(t,i),ym.fromBufferAttribute(t,n),_m.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(xm,r.x),a.addScaledVector(ym,r.y),a.addScaledVector(_m,r.z),a}static isFrontFacing(t,i,n,s){return Is.subVectors(n,i),Sr.subVectors(t,i),Is.cross(Sr).dot(s)<0}set(t,i,n){return this.a.copy(t),this.b.copy(i),this.c.copy(n),this}setFromPointsAndIndices(t,i,n,s){return this.a.copy(t[i]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,i,n,s){return this.a.fromBufferAttribute(t,i),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Is.subVectors(this.c,this.b),Sr.subVectors(this.a,this.b),Is.cross(Sr).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,i){return e.getBarycoord(t,this.a,this.b,this.c,i)}getInterpolation(t,i,n,s,r){return e.getInterpolation(t,this.a,this.b,this.c,i,n,s,r)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,i){let n=this.a,s=this.b,r=this.c,a,o;Ho.subVectors(s,n),Go.subVectors(r,n),mm.subVectors(t,n);let l=Ho.dot(mm),c=Go.dot(mm);if(l<=0&&c<=0)return i.copy(n);gm.subVectors(t,s);let f=Ho.dot(gm),d=Go.dot(gm);if(f>=0&&d<=f)return i.copy(s);let h=l*d-f*c;if(h<=0&&l>=0&&f<=0&&l-f>0)return a=l/(l-f),i.copy(n).addScaledVector(Ho,a);vm.subVectors(t,r);let u=Ho.dot(vm),p=Go.dot(vm);if(p>=0&&u<=p)return i.copy(r);let v=u*c-l*p;if(v<=0&&c>=0&&p<=0)return o=c/(c-p),i.copy(n).addScaledVector(Go,o);let m=f*p-u*d;if(m<=0&&d-f>=0&&u-p>=0)return av.subVectors(r,s),o=(d-f)/(d-f+(u-p)),i.copy(s).addScaledVector(av,o);let g=1/(m+v+h);return a=v*g,o=h*g,i.copy(n).addScaledVector(Ho,a).addScaledVector(Go,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Us=class{constructor(t=new X(1/0,1/0,1/0),i=new X(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=i}set(t,i){return this.min.copy(t),this.max.copy(i),this}setFromArray(t){this.makeEmpty();for(let i=0,n=t.length;i<n;i+=3)this.expandByPoint(Ls.fromArray(t,i));return this}setFromBufferAttribute(t){this.makeEmpty();for(let i=0,n=t.count;i<n;i++)this.expandByPoint(Ls.fromBufferAttribute(t,i));return this}setFromPoints(t){this.makeEmpty();for(let i=0,n=t.length;i<n;i++)this.expandByPoint(t[i]);return this}setFromCenterAndSize(t,i){let n=Ls.copy(i).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,i=!1){return this.makeEmpty(),this.expandByObject(t,i)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,i=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(i===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Ls):Ls.fromBufferAttribute(r,a),Ls.applyMatrix4(t.matrixWorld),this.expandByPoint(Ls);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Mu.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Mu.copy(n.boundingBox)),Mu.applyMatrix4(t.matrixWorld),this.union(Mu)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],i);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,i){return i.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Ls),Ls.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let i,n;return t.normal.x>0?(i=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(i=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(i+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(i+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(i+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(i+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),i<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(oc),bu.subVectors(this.max,oc),Vo.subVectors(t.a,oc),Wo.subVectors(t.b,oc),qo.subVectors(t.c,oc),!Mm(xM,Vo,Wo,qo,bu)))return!1;jr.subVectors(Wo,Vo),Qr.subVectors(qo,Wo),Ha.subVectors(Vo,qo);let i=[0,-jr.z,jr.y,0,-Qr.z,Qr.y,0,-Ha.z,Ha.y,jr.z,0,-jr.x,Qr.z,0,-Qr.x,Ha.z,0,-Ha.x,-jr.y,jr.x,0,-Qr.y,Qr.x,0,-Ha.y,Ha.x,0];return Mm(i,Vo,Wo,qo,bu)?(Su.crossVectors(jr,Qr),i=[Su.x,Su.y,Su.z],Mm(i,Vo,Wo,qo,bu)):!1}clampPoint(t,i){return i.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ls).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ls).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Tr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Tr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Tr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Tr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Tr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Tr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Tr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Tr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Tr),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Tr=[new X,new X,new X,new X,new X,new X,new X,new X],Ls=new X,Mu=new Us,Vo=new X,Wo=new X,qo=new X,jr=new X,Qr=new X,Ha=new X,oc=new X,bu=new X,Su=new X,Ga=new X,xM=[1,0,0,0,1,0,0,0,1];zi=new X,wu=new ge,yM=0,Oe=class extends lr{constructor(t,i,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:yM++}),this.name="",this.array=t,this.itemSize=i,this.count=t!==void 0?t.length/i:0,this.normalized=n,this.usage=sx,this.updateRanges=[],this.gpuType=On,this.version=0,this._normalizationScale=t!==void 0?f0(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,i){this.updateRanges.push({start:t,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,i,n){t*=this.itemSize,n*=i.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=i.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let i=0,n=this.count;i<n;i++)wu.fromBufferAttribute(this,i),wu.applyMatrix3(t),this.setXY(i,wu.x,wu.y);else if(this.itemSize===3)for(let i=0,n=this.count;i<n;i++)zi.fromBufferAttribute(this,i),zi.applyMatrix3(t),this.setXYZ(i,zi.x,zi.y,zi.z);return this}applyMatrix4(t){for(let i=0,n=this.count;i<n;i++)zi.fromBufferAttribute(this,i),zi.applyMatrix4(t),this.setXYZ(i,zi.x,zi.y,zi.z);return this}applyNormalMatrix(t){for(let i=0,n=this.count;i<n;i++)zi.fromBufferAttribute(this,i),zi.applyNormalMatrix(t),this.setXYZ(i,zi.x,zi.y,zi.z);return this}transformDirection(t){for(let i=0,n=this.count;i<n;i++)zi.fromBufferAttribute(this,i),zi.transformDirection(t),this.setXYZ(i,zi.x,zi.y,zi.z);return this}set(t,i=0){return this.array.set(t,i),this}getComponent(t,i){let n=this.array[t*this.itemSize+i];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,i,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+i]=n,this}getX(t){let i=this.array[t*this.itemSize];return this.normalized&&(i=this._denormalize(i)),i}setX(t,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize]=i,this}getY(t){let i=this.array[t*this.itemSize+1];return this.normalized&&(i=this._denormalize(i)),i}setY(t,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+1]=i,this}getZ(t){let i=this.array[t*this.itemSize+2];return this.normalized&&(i=this._denormalize(i)),i}setZ(t,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+2]=i,this}getW(t){let i=this.array[t*this.itemSize+3];return this.normalized&&(i=this._denormalize(i)),i}setW(t,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+3]=i,this}setXY(t,i,n){return t*=this.itemSize,this.normalized&&(i=this._normalize(i),n=this._normalize(n)),this.array[t+0]=i,this.array[t+1]=n,this}setXYZ(t,i,n,s){return t*=this.itemSize,this.normalized&&(i=this._normalize(i),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=i,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,i,n,s,r){return t*=this.itemSize,this.normalized&&(i=this._normalize(i),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=i,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let i=this._normalizationScale;return i!==void 0?Math.max(t/i,-1):aM(t,this.array)}_normalize(t){let i=this._normalizationScale;return i!==void 0?Math.round(t*i):oM(t,this.array)}},_c=class extends Oe{constructor(t,i,n){super(new Uint16Array(t),i,n)}},Mc=class extends Oe{constructor(t,i,n){super(new Uint32Array(t),i,n)}},on=class extends Oe{constructor(t,i,n){super(new Float32Array(t),i,n)}},_M=new Us,lc=new X,bm=new X,Zn=class{constructor(t=new X,i=-1){this.isSphere=!0,this.center=t,this.radius=i}set(t,i){return this.center.copy(t),this.radius=i,this}setFromPoints(t,i){let n=this.center;i!==void 0?n.copy(i):_M.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let i=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=i*i}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,i){let n=this.center.distanceToSquared(t);return i.copy(t),n>this.radius*this.radius&&(i.sub(this.center).normalize(),i.multiplyScalar(this.radius).add(this.center)),i}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;lc.subVectors(t,this.center);let i=lc.lengthSq();if(i>this.radius*this.radius){let n=Math.sqrt(i),s=(n-this.radius)*.5;this.center.addScaledVector(lc,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(bm.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(lc.copy(t.center).add(bm)),this.expandByPoint(lc.copy(t.center).sub(bm))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},MM=0,fs=new de,Sm=new ks,$o=new X,Yn=new Us,cc=new Us,nr=new X,Tu=new X,Eu=new X,ei=class e extends lr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:MM++}),this.uuid=dl(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(iM(t)?Mc:_c)(t,1):this.index=t,this}setIndirect(t,i=0){return this.indirect=t,this.indirectOffset=i,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,i){return this.attributes[t]=i,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,i,n=0){this.groups.push({start:t,count:i,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,i){this.drawRange.start=t,this.drawRange.count=i}applyMatrix4(t){let i=this.attributes.position;i!==void 0&&(i.applyMatrix4(t),i.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new he().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return fs.makeRotationFromQuaternion(t),this.applyMatrix4(fs),this}rotateX(t){return fs.makeRotationX(t),this.applyMatrix4(fs),this}rotateY(t){return fs.makeRotationY(t),this.applyMatrix4(fs),this}rotateZ(t){return fs.makeRotationZ(t),this.applyMatrix4(fs),this}translate(t,i,n){return fs.makeTranslation(t,i,n),this.applyMatrix4(fs),this}scale(t,i,n){return fs.makeScale(t,i,n),this.applyMatrix4(fs),this}lookAt(t){return Sm.lookAt(t),Sm.updateMatrix(),this.applyMatrix4(Sm.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter($o).negate(),this.translate($o.x,$o.y,$o.z),this}setFromPoints(t){let i=this.getAttribute("position");if(i===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new on(n,3))}else{let n=Math.min(t.length,i.count);for(let s=0;s<n;s++){let r=t[s];i.setXYZ(s,r.x,r.y,r.z||0)}t.length>i.count&&ee("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Us);let t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){re("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new X(-1/0,-1/0,-1/0),new X(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),i)for(let n=0,s=i.length;n<s;n++){let r=i[n];Yn.setFromBufferAttribute(r),this.morphTargetsRelative?(Tu.addVectors(this.boundingBox.min,Yn.min),Eu.addVectors(this.boundingBox.max,Yn.max),this.boundingBox.expandByPoint(Tu),this.boundingBox.expandByPoint(Eu)):(this.boundingBox.expandByPoint(Yn.min),this.boundingBox.expandByPoint(Yn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&re('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Zn);let t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){re("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new X,1/0);return}if(t){let n=this.boundingSphere.center;if(Yn.setFromBufferAttribute(t),i)for(let r=0,a=i.length;r<a;r++){let o=i[r];cc.setFromBufferAttribute(o),this.morphTargetsRelative?(Tu.addVectors(Yn.min,cc.min),Eu.addVectors(Yn.max,cc.max),Yn.expandByPoint(Tu),Yn.expandByPoint(Eu)):(Yn.expandByPoint(cc.min),Yn.expandByPoint(cc.max))}Yn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)nr.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(nr));if(i)for(let r=0,a=i.length;r<a;r++){let o=i[r],l=this.morphTargetsRelative;for(let c=0,f=o.count;c<f;c++)nr.fromBufferAttribute(o,c),l&&($o.fromBufferAttribute(t,c),nr.add($o)),s=Math.max(s,n.distanceToSquared(nr))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&re('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,i=this.attributes;if(t===null||i.position===void 0||i.normal===void 0||i.uv===void 0){re("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=i.position,s=i.normal,r=i.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Oe(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let P=0;P<n.count;P++)o[P]=new X,l[P]=new X;let f=new X,d=new X,h=new X,u=new ge,p=new ge,v=new ge,m=new X,g=new X;function y(P,R,k){c[P]=c[R]=c[k]=1,f.fromBufferAttribute(n,P),d.fromBufferAttribute(n,R),h.fromBufferAttribute(n,k),u.fromBufferAttribute(r,P),p.fromBufferAttribute(r,R),v.fromBufferAttribute(r,k),d.sub(f),h.sub(f),p.sub(u),v.sub(u);let N=1/(p.x*v.y-v.x*p.y);isFinite(N)&&(m.copy(d).multiplyScalar(v.y).addScaledVector(h,-p.y).multiplyScalar(N),g.copy(h).multiplyScalar(p.x).addScaledVector(d,-v.x).multiplyScalar(N),o[P].add(m),o[R].add(m),o[k].add(m),l[P].add(g),l[R].add(g),l[k].add(g))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let P=0,R=S.length;P<R;++P){let k=S[P],N=k.start,L=k.count;for(let z=N,$=Math.min(t.count,N+L);z<$;z+=3)y(t.getX(z+0),t.getX(z+1),t.getX(z+2))}let w=new X,M=new X,_=new X,x=new X;function b(P){_.fromBufferAttribute(s,P),x.copy(_);let R=o[P];w.copy(R),w.sub(_.multiplyScalar(_.dot(R))).normalize(),w.lengthSq()===0&&(Math.abs(x.x)<.9?w.set(1,0,0):w.set(0,1,0),w.crossVectors(x,w).normalize()),M.crossVectors(x,R);let N=M.dot(l[P])<0?-1:1;a.setXYZW(P,w.x,w.y,w.z,N)}for(let P=0,R=n.count;P<R;++P)c[P]&&b(P);this._transformed=!0}computeVertexNormals(){let t=this.index,i=this.getAttribute("position");if(i!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==i.count)n=new Oe(new Float32Array(i.count*3),3),this.setAttribute("normal",n);else for(let h=0,u=n.count;h<u;h++)n.setXYZ(h,0,0,0);let s=new X,r=new X,a=new X,o=new X,l=new X,c=new X,f=new X,d=new X;if(t)for(let h=0,u=t.count;h<u;h+=3){let p=t.getX(h+0),v=t.getX(h+1),m=t.getX(h+2);s.fromBufferAttribute(i,p),r.fromBufferAttribute(i,v),a.fromBufferAttribute(i,m),f.subVectors(a,r),d.subVectors(s,r),f.cross(d),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),o.add(f),l.add(f),c.add(f),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let h=0,u=i.count;h<u;h+=3)s.fromBufferAttribute(i,h+0),r.fromBufferAttribute(i,h+1),a.fromBufferAttribute(i,h+2),f.subVectors(a,r),d.subVectors(s,r),f.cross(d),n.setXYZ(h+0,f.x,f.y,f.z),n.setXYZ(h+1,f.x,f.y,f.z),n.setXYZ(h+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let i=0,n=t.count;i<n;i++)nr.fromBufferAttribute(t,i),nr.normalize(),t.setXYZ(i,nr.x,nr.y,nr.z)}toNonIndexed(){function t(o,l){let c=o.array,f=o.itemSize,d=o.normalized,h=new c.constructor(l.length*f),u=0,p=0;for(let v=0,m=l.length;v<m;v++){o.isInterleavedBufferAttribute?u=l[v]*o.data.stride+o.offset:u=l[v]*f;for(let g=0;g<f;g++)h[p++]=c[u++]}return new Oe(h,f,d)}if(this.index===null)return ee("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let i=new e,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);i.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let f=0,d=c.length;f<d;f++){let h=c[f],u=t(h,n);l.push(u)}i.morphAttributes[o]=l}i.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];i.addGroup(c.start,c.count,c.materialIndex)}return i}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let i=this.index;i!==null&&(t.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],f=[];for(let d=0,h=c.length;d<h;d++){let u=c[d];f.push(u.toJSON(t.data))}f.length>0&&(s[l]=f,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let i={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let f=s[c];this.setAttribute(c,f.clone(i))}let r=t.morphAttributes;for(let c in r){let f=[],d=r[c];for(let h=0,u=d.length;h<u;h++)f.push(d[h].clone(i));this.morphAttributes[c]=f}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,f=a.length;c<f;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},wm=new X,bM=new X,SM=new he,Ds=class{constructor(t=new X(1,0,0),i=0){this.isPlane=!0,this.normal=t,this.constant=i}set(t,i){return this.normal.copy(t),this.constant=i,this}setComponents(t,i,n,s){return this.normal.set(t,i,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,i){return this.normal.copy(t),this.constant=-i.dot(this.normal),this}setFromCoplanarPoints(t,i,n){let s=wm.subVectors(n,i).cross(bM.subVectors(t,i)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,i){return i.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,i,n=!0){let s=t.delta(wm),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?i.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:i.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let i=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return i<0&&n>0||n<0&&i>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,i){let n=i||SM.getNormalMatrix(t),s=this.coplanarPoint(wm).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},wM=0,$a=class extends lr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:wM++}),this.uuid=dl(),this.name="",this.type="Material",this.blending=oa,this.side=ur,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=zm,this.blendDst=ul,this.blendEquation=Cr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Gt(0,0,0),this.blendAlpha=0,this.depthFunc=Qo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=jv,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Xu,this.stencilZFail=Xu,this.stencilZPass=Xu,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let i in t){let n=t[i];if(n===void 0){ee(`Material: parameter '${i}' has value of undefined.`);continue}let s=this[i];if(s===void 0){ee(`Material: '${i}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[i]=n}}toJSON(t){let i=t===void 0||typeof t=="string";i&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(i){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,i){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Gt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Ds().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=i[t.map]||null),t.matcap!==void 0&&(this.matcap=i[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=i[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=i[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=i[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ge().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=i[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=i[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=i[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=i[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=i[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=i[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=i[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=i[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=i[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=i[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=i[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=i[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=i[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=i[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ge().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=i[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=i[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=i[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=i[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=i[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=i[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=i[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=i[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let i=t.clippingPlanes,n=null;if(i!==null){let s=i.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=i[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Er=new X,Tm=new X,Au=new X,Ru=new X,bc=class{constructor(t=new X,i=new X(0,0,-1)){this.origin=t,this.direction=i}set(t,i){return this.origin.copy(t),this.direction.copy(i),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,i){return i.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Er)),this}closestPointToPoint(t,i){i.subVectors(t,this.origin);let n=i.dot(this.direction);return n<0?i.copy(this.origin):i.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let i=Er.subVectors(t,this.origin).dot(this.direction);return i<0?this.origin.distanceToSquared(t):(Er.copy(this.origin).addScaledVector(this.direction,i),Er.distanceToSquared(t))}distanceSqToSegment(t,i,n,s){Tm.copy(t).add(i).multiplyScalar(.5),Au.copy(i).sub(t).normalize(),Ru.copy(this.origin).sub(Tm);let r=t.distanceTo(i)*.5,a=-this.direction.dot(Au),o=Ru.dot(this.direction),l=-Ru.dot(Au),c=Ru.lengthSq(),f=Math.abs(1-a*a),d,h,u,p;if(f>0)if(d=a*l-o,h=a*o-l,p=r*f,d>=0)if(h>=-p)if(h<=p){let v=1/f;d*=v,h*=v,u=d*(d+a*h+2*o)+h*(a*d+h+2*l)+c}else h=r,d=Math.max(0,-(a*h+o)),u=-d*d+h*(h+2*l)+c;else h=-r,d=Math.max(0,-(a*h+o)),u=-d*d+h*(h+2*l)+c;else h<=-p?(d=Math.max(0,-(-a*r+o)),h=d>0?-r:Math.min(Math.max(-r,-l),r),u=-d*d+h*(h+2*l)+c):h<=p?(d=0,h=Math.min(Math.max(-r,-l),r),u=h*(h+2*l)+c):(d=Math.max(0,-(a*r+o)),h=d>0?r:Math.min(Math.max(-r,-l),r),u=-d*d+h*(h+2*l)+c);else h=a>0?-r:r,d=Math.max(0,-(a*h+o)),u=-d*d+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Tm).addScaledVector(Au,h),u}intersectSphere(t,i){if(t.radius<0)return null;Er.subVectors(t.center,this.origin);let n=Er.dot(this.direction),s=Er.dot(Er)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,i):this.at(o,i)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let i=t.normal.dot(this.direction);if(i===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/i;return n>=0?n:null}intersectPlane(t,i){let n=this.distanceToPlane(t);return n===null?null:this.at(n,i)}intersectsPlane(t){let i=t.distanceToPoint(this.origin);return i===0||t.normal.dot(this.direction)*i<0}intersectBox(t,i){let n,s,r,a,o,l,c=1/this.direction.x,f=1/this.direction.y,d=1/this.direction.z,h=this.origin;return c>=0?(n=(t.min.x-h.x)*c,s=(t.max.x-h.x)*c):(n=(t.max.x-h.x)*c,s=(t.min.x-h.x)*c),f>=0?(r=(t.min.y-h.y)*f,a=(t.max.y-h.y)*f):(r=(t.max.y-h.y)*f,a=(t.min.y-h.y)*f),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(t.min.z-h.z)*d,l=(t.max.z-h.z)*d):(o=(t.max.z-h.z)*d,l=(t.min.z-h.z)*d),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,i)}intersectsBox(t){return this.intersectBox(t,Er)!==null}intersectTriangle(t,i,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,f=o.z,d=t.x-a.x,h=t.y-a.y,u=t.z-a.z,p=i.x-a.x,v=i.y-a.y,m=i.z-a.z,g=n.x-a.x,y=n.y-a.y,S=n.z-a.z,w=Math.abs(l),M=Math.abs(c),_=Math.abs(f),x,b,P,R,k,N,L,z,$,K,q,nt;if(w>=M&&w>=_?(P=l,N=d,$=p,nt=g,l>=0?(x=c,b=f,R=h,k=u,L=v,z=m,K=y,q=S):(x=f,b=c,R=u,k=h,L=m,z=v,K=S,q=y)):M>=_?(P=c,N=h,$=v,nt=y,c>=0?(x=f,b=l,R=u,k=d,L=m,z=p,K=S,q=g):(x=l,b=f,R=d,k=u,L=p,z=m,K=g,q=S)):(P=f,N=u,$=m,nt=S,f>=0?(x=l,b=c,R=d,k=h,L=p,z=v,K=g,q=y):(x=c,b=l,R=h,k=d,L=v,z=p,K=y,q=g)),P===0)return null;let Y=x/P,rt=b/P,Pt=1/P,Nt=R-Y*N,ue=k-rt*N,j=L-Y*$,Tt=z-rt*$,Ft=K-Y*nt,Xt=q-rt*nt,Rt=Ft*Tt-Xt*j,ce=Nt*Xt-ue*Ft,Ri=j*ue-Tt*Nt;if(s){if(Rt<0||ce<0||Ri<0)return null}else if((Rt<0||ce<0||Ri<0)&&(Rt>0||ce>0||Ri>0))return null;let te=Rt+ce+Ri;if(te===0)return null;let He=Pt*(Rt*N+ce*$+Ri*nt);return(te>0?He<0:He>0)?null:this.at(He/te,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},sl=class extends $a{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Gt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new cr,this.combine=Bm,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},ov=new de,Va=new bc,Cu=new Zn,lv=new X,Pu=new X,Iu=new X,Lu=new X,cv=new X,hv=new X,uv=new X,Du=new ge,ku=new ge,Uu=new ge,Em=new Ae,Nu=new Ae,fv=new X,Fu=new X,Jt=class extends ks{constructor(t=new ei,i=new sl){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,i){return super.copy(t,i),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let i=this.geometry.morphAttributes,n=Object.keys(i);if(n.length>0){let s=i[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,i){return this.getVertexAttribute("position",t,i)}getVertexAttribute(t,i,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,i);let l=this.morphTargetInfluences;if(a&&l){Nu.setScalar(0);for(let c=0,f=a.length;c<f;c++){let d=l[c];d!==0&&(Em.fromBufferAttribute(a[c],i),o?Nu.addScaledVector(Em,d):Nu.addScaledVector(Em.sub(n),d))}n.add(Nu)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,i){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Cu.copy(n.boundingSphere),Cu.applyMatrix4(r),Va.copy(t.ray).recast(t.near),!(Cu.containsPoint(Va.origin)===!1&&(Va.intersectSphere(Cu,lv)===null||Va.origin.distanceToSquared(lv)>(t.far-t.near)**2))&&(ov.copy(r).invert(),Va.copy(t.ray).applyMatrix4(ov),!(n.boundingBox!==null&&Va.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,i,Va)))}_computeIntersections(t,i,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,f=r.attributes.uv1,d=r.attributes.normal,h=r.groups,u=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,v=h.length;p<v;p++){let m=h[p],g=a[m.materialIndex],y=Math.max(m.start,u.start),S=Math.min(o.count,Math.min(m.start+m.count,u.start+u.count));for(let w=y,M=S;w<M;w+=3){let _=o.getX(w),x=o.getX(w+1),b=o.getX(w+2);s=Ou(this,g,t,n,c,f,d,_,x,b),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=m.materialIndex,i.push(s))}}else{let p=Math.max(0,u.start),v=Math.min(o.count,u.start+u.count);for(let m=p,g=v;m<g;m+=3){let y=o.getX(m),S=o.getX(m+1),w=o.getX(m+2);s=Ou(this,a,t,n,c,f,d,y,S,w),s&&(s.faceIndex=Math.floor(m/3),i.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,v=h.length;p<v;p++){let m=h[p],g=a[m.materialIndex],y=Math.max(m.start,u.start),S=Math.min(l.count,Math.min(m.start+m.count,u.start+u.count));for(let w=y,M=S;w<M;w+=3){let _=w,x=w+1,b=w+2;s=Ou(this,g,t,n,c,f,d,_,x,b),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=m.materialIndex,i.push(s))}}else{let p=Math.max(0,u.start),v=Math.min(l.count,u.start+u.count);for(let m=p,g=v;m<g;m+=3){let y=m,S=m+1,w=m+2;s=Ou(this,a,t,n,c,f,d,y,S,w),s&&(s.faceIndex=Math.floor(m/3),i.push(s))}}}};hc=new Ae,dv=new Ae,pv=new Ae,mv=new Ae,uc=new Ae,zu=new X,Am=new Zn,gv=new de,Rm=new bc,Sc=class extends Jt{constructor(t,i){super(t,i),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Cm,this.bindMatrix=new de,this.bindMatrixInverse=new de,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Us),this.boundingBox.makeEmpty();let i=t.getAttribute("position");for(let n=0;n<i.count;n++)this.getVertexPosition(n,zu),this.boundingBox.expandByPoint(zu)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Zn),this.boundingSphere.makeEmpty();let i=t.getAttribute("position");for(let n=0;n<i.count;n++)this.getVertexPosition(n,zu),this.boundingSphere.expandByPoint(zu)}copy(t,i){return super.copy(t,i),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}raycast(t,i){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Am.copy(this.boundingSphere),Am.applyMatrix4(s),t.ray.intersectsSphere(Am)!==!1&&(gv.copy(s).invert(),Rm.copy(t.ray).applyMatrix4(gv),!(this.boundingBox!==null&&Rm.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,i,Rm)))}getVertexAttribute(t,i,n){return super.getVertexAttribute(t,i,n),t==="position"?this.applyBoneTransform(i,n):(t==="normal"||t==="tangent")&&(uc.set(n.x,n.y,n.z,0),this.applyBoneTransform(i,uc),n.x=uc.x,n.y=uc.y,n.z=uc.z),n}bind(t,i){this.skeleton=t,i===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),i=this.matrixWorld),this.bindMatrix.copy(i),this.bindMatrixInverse.copy(i).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new Ae,i=this.geometry.attributes.skinWeight;for(let n=0,s=i.count;n<s;n++){t.fromBufferAttribute(i,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),i.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Cm?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Yv?this.bindMatrixInverse.copy(this.bindMatrix).invert():ee("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,i){let n=this.skeleton,s=this.geometry;dv.fromBufferAttribute(s.attributes.skinIndex,t),pv.fromBufferAttribute(s.attributes.skinWeight,t),i.isVector4?(hc.copy(i),i.set(0,0,0,0)):(hc.set(i.x,i.y,i.z,1),i.set(0,0,0)),hc.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=pv.getComponent(r);if(a!==0){let o=dv.getComponent(r);mv.copy(hc).applyMatrix4(n.boneInverses[o]).applyMatrix4(n.bones[o].matrixWorld),i.addScaledVector(mv,a)}}return i.isVector4&&(i.w=hc.w),i.applyMatrix4(this.bindMatrixInverse)}},rl=class extends ks{constructor(){super(),this.isBone=!0,this.type="Bone"}},al=class extends ln{constructor(t=null,i=1,n=1,s,r,a,o,l,c=bi,f=bi,d,h){super(null,a,o,l,c,f,s,r,d,h),this.isDataTexture=!0,this.image={data:t,width:i,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},vv=new de,EM=new de,wc=class e{constructor(t=[],i=[]){this.uuid=dl(),this.bones=t.slice(0),this.boneInverses=i,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let t=this.bones,i=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),i.length===0)this.calculateInverses();else if(t.length!==i.length){ee("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new de)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,i=this.bones.length;t<i;t++){let n=new de;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,i=this.bones.length;t<i;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,i=this.bones.length;t<i;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,i=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=t.length;r<a;r++){let o=t[r]?t[r].matrixWorld:EM;vv.multiplyMatrices(o,i[r]),vv.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new e(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let i=new Float32Array(t*t*4);i.set(this.boneMatrices);let n=new al(i,t,t,ms,On);return n.needsUpdate=!0,this.boneMatrices=i,this.boneTexture=n,this}getBoneByName(t){for(let i=0,n=this.bones.length;i<n;i++){let s=this.bones[i];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(t,i){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){let r=t.bones[n],a=i[r];a===void 0&&(ee("Skeleton: No bone found with UUID:",r),a=new rl),this.bones.push(a),this.boneInverses.push(new de().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let i=this.bones,n=this.boneInverses;for(let s=0,r=i.length;s<r;s++){let a=i[s];t.bones.push(a.uuid);let o=n[s];t.boneInverses.push(o.toArray())}return t}},Fn=class extends Oe{constructor(t,i,n,s=1){super(t,i,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Xo=new de,xv=new de,Bu=[],yv=new Us,AM=new de,fc=new Jt,dc=new Zn,Tc=class extends Jt{constructor(t,i,n){super(t,i),this.isInstancedMesh=!0,this.instanceMatrix=new Fn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,AM)}computeBoundingBox(){let t=this.geometry,i=this.count;this.boundingBox===null&&(this.boundingBox=new Us),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<i;n++)this.getMatrixAt(n,Xo),yv.copy(t.boundingBox).applyMatrix4(Xo),this.boundingBox.union(yv)}computeBoundingSphere(){let t=this.geometry,i=this.count;this.boundingSphere===null&&(this.boundingSphere=new Zn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<i;n++)this.getMatrixAt(n,Xo),dc.copy(t.boundingSphere).applyMatrix4(Xo),this.boundingSphere.union(dc)}copy(t,i){return super.copy(t,i),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,i){return this.instanceColor===null?i.setRGB(1,1,1):i.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,i){return i.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,i){let n=i.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,i){let n=this.matrixWorld,s=this.count;if(fc.geometry=this.geometry,fc.material=this.material,fc.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),dc.copy(this.boundingSphere),dc.applyMatrix4(n),t.ray.intersectsSphere(dc)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Xo),xv.multiplyMatrices(n,Xo),fc.matrixWorld=xv,fc.raycast(t,Bu);for(let a=0,o=Bu.length;a<o;a++){let l=Bu[a];l.instanceId=r,l.object=this,i.push(l)}Bu.length=0}}setColorAt(t,i){return this.instanceColor===null&&(this.instanceColor=new Fn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),i.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,i){return i.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,i){let n=i.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new al(new Float32Array(s*this.count),s,this.count,Pf,On));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Wa=new Zn,RM=new ge(.5,.5),Hu=new X,Xa=class{constructor(t=new Ds,i=new Ds,n=new Ds,s=new Ds,r=new Ds,a=new Ds){this.planes=[t,i,n,s,r,a]}set(t,i,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(i),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let i=this.planes;for(let n=0;n<6;n++)i[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,i=ds,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],f=r[4],d=r[5],h=r[6],u=r[7],p=r[8],v=r[9],m=r[10],g=r[11],y=r[12],S=r[13],w=r[14],M=r[15];if(s[0].setComponents(c-a,u-f,g-p,M-y).normalize(),s[1].setComponents(c+a,u+f,g+p,M+y).normalize(),s[2].setComponents(c+o,u+d,g+v,M+S).normalize(),s[3].setComponents(c-o,u-d,g-v,M-S).normalize(),n)s[4].setComponents(l,h,m,w).normalize(),s[5].setComponents(c-l,u-h,g-m,M-w).normalize();else if(s[4].setComponents(c-l,u-h,g-m,M-w).normalize(),i===ds)s[5].setComponents(c+l,u+h,g+m,M+w).normalize();else if(i===gc)s[5].setComponents(l,h,m,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+i);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Wa.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let i=t.geometry;i.boundingSphere===null&&i.computeBoundingSphere(),Wa.copy(i.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Wa)}intersectsSprite(t){Wa.center.set(0,0,0);let i=RM.distanceTo(t.center);return Wa.radius=.7071067811865476+i,Wa.applyMatrix4(t.matrixWorld),this.intersectsSphere(Wa)}intersectsSphere(t){let i=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(i[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let i=this.planes;for(let n=0;n<6;n++){let s=i[n];if(Hu.x=s.normal.x>0?t.max.x:t.min.x,Hu.y=s.normal.y>0?t.max.y:t.min.y,Hu.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Hu)<0)return!1}return!0}containsPoint(t){let i=this.planes;for(let n=0;n<6;n++)if(i[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},_v=new de,cf=class e{constructor(){this.coordinateSystem=ds,this._frustums=[],this._count=0}setFromArrayCamera(t){let i=t.cameras,n=this._frustums;for(let s=0;s<i.length;s++){let r=i[s];_v.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Xa),n[s].setFromProjectionMatrix(_v,r.coordinateSystem,r.reversedDepth)}return this._count=i.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let i=this._frustums;for(let n=0;n<this._count;n++)if(i[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let i=this._frustums;for(let n=0;n<this._count;n++)if(i[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let i=this._frustums;for(let n=0;n<this._count;n++)if(i[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let i=this._frustums;for(let n=0;n<this._count;n++)if(i[n].intersectsBox(t))return!0;return!1}containsPoint(t){let i=this._frustums;for(let n=0;n<this._count;n++)if(i[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let i=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)i[s]===void 0&&(i[s]=new Xa),i[s].copy(n[s]);return this._count=t._count,this}clone(){return new e().copy(this)}},Ec=class extends ln{constructor(t=[],i=Pr,n,s,r,a,o,l,c,f){super(t,i,n,s,r,a,o,l,c,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ac=class extends ln{constructor(t,i,n,s,r,a,o,l,c){super(t,i,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Rr=class extends ln{constructor(t,i,n=Ns,s,r,a,o=bi,l=bi,c,f=or,d=1){if(f!==or&&f!==dr)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:t,height:i,depth:d};super(h,s,r,a,o,l,f,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new il(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let i=super.toJSON(t);return i.compareFunction=this.compareFunction,i}},Rc=class extends Rr{constructor(t,i=Ns,n=Pr,s,r,a=bi,o=bi,l,c=or){let f={width:t,height:t,depth:1},d=[f,f,f,f,f,f];super(t,t,i,n,s,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Cc=class extends ln{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},ol=class e extends ei{constructor(t=1,i=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:i,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],f=[],d=[],h=0,u=0;p("z","y","x",-1,-1,n,i,t,a,r,0),p("z","y","x",1,-1,n,i,-t,a,r,1),p("x","z","y",1,1,t,n,i,s,a,2),p("x","z","y",1,-1,t,n,-i,s,a,3),p("x","y","z",1,-1,t,i,n,s,r,4),p("x","y","z",-1,-1,t,i,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new on(c,3)),this.setAttribute("normal",new on(f,3)),this.setAttribute("uv",new on(d,2));function p(v,m,g,y,S,w,M,_,x,b,P){let R=w/x,k=M/b,N=w/2,L=M/2,z=_/2,$=x+1,K=b+1,q=0,nt=0,Y=new X;for(let rt=0;rt<K;rt++){let Pt=rt*k-L;for(let Nt=0;Nt<$;Nt++){let ue=Nt*R-N;Y[v]=ue*y,Y[m]=Pt*S,Y[g]=z,c.push(Y.x,Y.y,Y.z),Y[v]=0,Y[m]=0,Y[g]=_>0?1:-1,f.push(Y.x,Y.y,Y.z),d.push(Nt/x),d.push(1-rt/b),q+=1}}for(let rt=0;rt<b;rt++)for(let Pt=0;Pt<x;Pt++){let Nt=h+Pt+$*rt,ue=h+Pt+$*(rt+1),j=h+(Pt+1)+$*(rt+1),Tt=h+(Pt+1)+$*rt;l.push(Nt,ue,Tt),l.push(ue,j,Tt),nt+=6}o.addGroup(u,nt,P),u+=nt,h+=q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Pc=class e extends ei{constructor(t=1,i=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:i,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let f=[],d=[],h=[],u=[],p=0,v=[],m=n/2,g=0;y(),a===!1&&(t>0&&S(!0),i>0&&S(!1)),this.setIndex(f),this.setAttribute("position",new on(d,3)),this.setAttribute("normal",new on(h,3)),this.setAttribute("uv",new on(u,2));function y(){let w=new X,M=new X,_=0,x=(i-t)/n;for(let b=0;b<=r;b++){let P=[],R=b/r,k=R*(i-t)+t;for(let N=0;N<=s;N++){let L=N/s,z=L*l+o,$=Math.sin(z),K=Math.cos(z);M.x=k*$,M.y=-R*n+m,M.z=k*K,d.push(M.x,M.y,M.z),w.set($,x,K).normalize(),h.push(w.x,w.y,w.z),u.push(L,1-R),P.push(p++)}v.push(P)}for(let b=0;b<s;b++)for(let P=0;P<r;P++){let R=v[P][b],k=v[P+1][b],N=v[P+1][b+1],L=v[P][b+1];(t>0||P!==0)&&(f.push(R,k,L),_+=3),(i>0||P!==r-1)&&(f.push(k,N,L),_+=3)}c.addGroup(g,_,0),g+=_}function S(w){let M=p,_=new ge,x=new X,b=0,P=w===!0?t:i,R=w===!0?1:-1;for(let N=1;N<=s;N++)d.push(0,m*R,0),h.push(0,R,0),u.push(.5,.5),p++;let k=p;for(let N=0;N<=s;N++){let z=N/s*l+o,$=Math.cos(z),K=Math.sin(z);x.x=P*K,x.y=m*R,x.z=P*$,d.push(x.x,x.y,x.z),h.push(0,R,0),_.x=$*.5+.5,_.y=K*.5*R+.5,u.push(_.x,_.y),p++}for(let N=0;N<s;N++){let L=M+N,z=k+N;w===!0?f.push(z,z+1,L):f.push(z+1,z,L),b+=3}c.addGroup(g,b,w===!0?1:2),g+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Di=class e extends ei{constructor(t=1,i=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:i,widthSegments:n,heightSegments:s};let r=t/2,a=i/2,o=Math.floor(n),l=Math.floor(s),c=o+1,f=l+1,d=t/o,h=i/l,u=[],p=[],v=[],m=[];for(let g=0;g<f;g++){let y=g*h-a;for(let S=0;S<c;S++){let w=S*d-r;p.push(w,-y,0),v.push(0,0,1),m.push(S/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let y=0;y<o;y++){let S=y+c*g,w=y+c*(g+1),M=y+1+c*(g+1),_=y+1+c*g;u.push(S,w,_),u.push(w,M,_)}this.setIndex(u),this.setAttribute("position",new on(p,3)),this.setAttribute("normal",new on(v,3)),this.setAttribute("uv",new on(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},Ya=class e extends ei{constructor(t=1,i=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:i,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},i=Math.max(3,Math.floor(i)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,f=[],d=new X,h=new X,u=[],p=[],v=[],m=[];for(let g=0;g<=n;g++){let y=[],S=g/n,w=a+S*o,M=t*Math.cos(w),_=Math.sqrt(t*t-M*M),x=0;g===0&&a===0?x=.5/i:g===n&&l===Math.PI&&(x=-.5/i);for(let b=0;b<=i;b++){let P=b/i,R=s+P*r;d.x=-_*Math.cos(R),d.y=M,d.z=_*Math.sin(R),p.push(d.x,d.y,d.z),h.copy(d).normalize(),v.push(h.x,h.y,h.z),m.push(P+x,1-S),y.push(c++)}f.push(y)}for(let g=0;g<n;g++)for(let y=0;y<i;y++){let S=f[g][y+1],w=f[g][y],M=f[g+1][y],_=f[g+1][y+1];(g!==0||a>0)&&u.push(S,w,_),(g!==n-1||l<Math.PI)&&u.push(w,M,_)}this.setIndex(u),this.setAttribute("position",new on(p,3)),this.setAttribute("normal",new on(v,3)),this.setAttribute("uv",new on(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};hx={clone:Ja,merge:bn},PM=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,IM=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ae=class extends $a{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=PM,this.fragmentShader=IM,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ja(t.uniforms),this.uniformsGroups=CM(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let i=super.toJSON(t);i.glslVersion=this.glslVersion,i.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?i.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?i.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?i.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?i.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?i.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?i.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?i.uniforms[s]={type:"m4",value:a.toArray()}:i.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(i.defines=this.defines),i.vertexShader=this.vertexShader,i.fragmentShader=this.fragmentShader,i.lights=this.lights,i.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(i.extensions=n),i}fromJSON(t,i){if(super.fromJSON(t,i),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=i[s.value]||null;break;case"c":this.uniforms[n].value=new Gt().setHex(s.value);break;case"v2":this.uniforms[n].value=new ge().fromArray(s.value);break;case"v3":this.uniforms[n].value=new X().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ae().fromArray(s.value);break;case"m3":this.uniforms[n].value=new he().fromArray(s.value);break;case"m4":this.uniforms[n].value=new de().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},hf=class extends ae{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},uf=class extends $a{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Zv,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ff=class extends $a{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};ia=class{constructor(t,i,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new i.constructor(n),this.sampleValues=i,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let i=this.parameterPositions,n=this._cachedIndex,s=i[n],r=i[n-1];i:{t:{let a;e:{n:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break n;return n=i.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=i[++n],t<s)break t}a=i.length;break e}if(!(t>=r)){let o=i[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=i[--n-1],t>=r)break t}a=n,n=0;break e}break i}for(;n<a;){let o=n+a>>>1;t<i[o]?a=o:n=o+1}if(s=i[n],r=i[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=i.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let i=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)i[a]=n[r+a];return i}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},df=class extends ia{constructor(t,i,n,s){super(t,i,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Im,endingEnd:Im}}intervalChanged_(t,i,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Lm:r=t,o=2*i-n;break;case Dm:r=s.length-2,o=i+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Lm:a=t,l=2*n-i;break;case Dm:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=i}let c=(n-i)*.5,f=this.valueSize;this._weightPrev=c/(i-o),this._weightNext=c/(l-n),this._offsetPrev=r*f,this._offsetNext=a*f}interpolate_(t,i,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,f=this._offsetPrev,d=this._offsetNext,h=this._weightPrev,u=this._weightNext,p=(n-i)/(s-i),v=p*p,m=v*p,g=-h*m+2*h*v-h*p,y=(1+h)*m+(-1.5-2*h)*v+(-.5+h)*p+1,S=(-1-u)*m+(1.5+u)*v+.5*p,w=u*m-u*v;for(let M=0;M!==o;++M)r[M]=g*a[f+M]+y*a[c+M]+S*a[l+M]+w*a[d+M];return r}},pf=class extends ia{constructor(t,i,n,s){super(t,i,n,s)}interpolate_(t,i,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,f=(n-i)/(s-i),d=1-f;for(let h=0;h!==o;++h)r[h]=a[c+h]*d+a[l+h]*f;return r}},mf=class extends ia{constructor(t,i,n,s){super(t,i,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},gf=class extends ia{interpolate_(t,i,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,f=this.inTangents,d=this.outTangents;if(!f||!d){let p=(n-i)/(s-i),v=1-p;for(let m=0;m!==o;++m)r[m]=a[c+m]*v+a[l+m]*p;return r}let h=o*2,u=t-1;for(let p=0;p!==o;++p){let v=a[c+p],m=a[l+p],g=u*h+p*2,y=d[g],S=d[g+1],w=t*h+p*2,M=f[w],_=f[w+1],x=DM(n,i,y,M,s);r[p]=ux(x,v,S,_,m)}return r}};Jn=class{constructor(t,i,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(i===void 0||i.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Yo(i,this.TimeBufferType),this.values=Yo(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let i=t.constructor,n;if(i.toJSON!==this.toJSON)n=i.toJSON(t);else{n={name:t.name,times:Yo(t.times,Array),values:Yo(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Gu(t.settings)&&(n.settings={inTangents:Yo(t.settings.inTangents,Array),outTangents:Yo(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new mf(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new pf(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new df(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let i=new gf(this.times,this.values,this.getValueSize(),t);return this.settings&&(i.inTangents=this.settings.inTangents,i.outTangents=this.settings.outTangents),i}setInterpolation(t){let i;switch(t){case pc:i=this.InterpolantFactoryMethodDiscrete;break;case sf:i=this.InterpolantFactoryMethodLinear;break;case $u:i=this.InterpolantFactoryMethodSmooth;break;case Pm:i=this.InterpolantFactoryMethodBezier;break}if(i===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ee("KeyframeTrack:",n),this}return this.createInterpolant=i,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return pc;case this.InterpolantFactoryMethodLinear:return sf;case this.InterpolantFactoryMethodSmooth:return $u;case this.InterpolantFactoryMethodBezier:return Pm}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let i=this.times;for(let n=0,s=i.length;n!==s;++n)i[n]+=t;Gu(this.settings)&&(bv(this.settings.inTangents,t),bv(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let i=this.times;for(let n=0,s=i.length;n!==s;++n)i[n]*=t;Gu(this.settings)&&(Sv(this.settings.inTangents,t),Sv(this.settings.outTangents,t))}return this}trim(t,i){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>i;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,i=this.getValueSize();i-Math.floor(i)!==0&&(re("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(re("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){re("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){re("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&sM(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){re("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),i=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===$u,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],f=t[o+1];if(c!==f&&(o!==1||c!==t[0]))if(s)l=!0;else{let d=o*n,h=d-n,u=d+n;for(let p=0;p!==n;++p){let v=i[d+p];if(v!==i[h+p]||v!==i[u+p]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let d=o*n,h=a*n;for(let u=0;u!==n;++u)i[h+u]=i[d+u]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)i[l+c]=i[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=i.slice(0,a*n)):(this.times=t,this.values=i),this}clone(){let t=this.times.slice(),i=this.values.slice(),n=this.constructor,s=new n(this.name,t,i);return s.createInterpolant=this.createInterpolant,Gu(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};Jn.prototype.ValueTypeName="";Jn.prototype.TimeBufferType=Float32Array;Jn.prototype.ValueBufferType=Float32Array;Jn.prototype.DefaultInterpolation=sf;na=class extends Jn{constructor(t,i,n){super(t,i,n)}};na.prototype.ValueTypeName="bool";na.prototype.ValueBufferType=Array;na.prototype.DefaultInterpolation=pc;na.prototype.InterpolantFactoryMethodLinear=void 0;na.prototype.InterpolantFactoryMethodSmooth=void 0;vf=class extends Jn{constructor(t,i,n,s){super(t,i,n,s)}};vf.prototype.ValueTypeName="color";xf=class extends Jn{constructor(t,i,n,s){super(t,i,n,s)}};xf.prototype.ValueTypeName="number";yf=class extends ia{constructor(t,i,n,s){super(t,i,n,s)}interpolate_(t,i,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-i)/(s-i),c=t*o;for(let f=c+o;c!==f;c+=4)Ji.slerpFlat(r,0,a,c-o,a,c,l);return r}},Ic=class extends Jn{constructor(t,i,n,s){super(t,i,n,s)}InterpolantFactoryMethodLinear(t){return new yf(this.times,this.values,this.getValueSize(),t)}};Ic.prototype.ValueTypeName="quaternion";Ic.prototype.InterpolantFactoryMethodSmooth=void 0;sa=class extends Jn{constructor(t,i,n){super(t,i,n)}};sa.prototype.ValueTypeName="string";sa.prototype.ValueBufferType=Array;sa.prototype.DefaultInterpolation=pc;sa.prototype.InterpolantFactoryMethodLinear=void 0;sa.prototype.InterpolantFactoryMethodSmooth=void 0;_f=class extends Jn{constructor(t,i,n,s){super(t,i,n,s)}};_f.prototype.ValueTypeName="vector";Yu={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(wv(e)||(this.files[e]=t))},get:function(e){if(this.enabled!==!1&&!wv(e))return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};Mf=class{constructor(t,i,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=i,this.onError=n,this._abortController=null,this.itemStart=function(f){o++,r===!1&&s.onStart!==void 0&&s.onStart(f,a,o),r=!0},this.itemEnd=function(f){a++,s.onProgress!==void 0&&s.onProgress(f,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return f=f.normalize("NFC"),l?l(f):f},this.setURLModifier=function(f){return l=f,this},this.addHandler=function(f,d){return c.push(f,d),this},this.removeHandler=function(f){let d=c.indexOf(f);return d!==-1&&c.splice(d,2),this},this.getHandler=function(f){for(let d=0,h=c.length;d<h;d+=2){let u=c[d],p=c[d+1];if(u.global&&(u.lastIndex=0),u.test(f))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},fx=new Mf,ll=class{constructor(t){this.manager=t!==void 0?t:fx,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,i){let n=this;return new Promise(function(s,r){n.load(t,s,i,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};ll.DEFAULT_MATERIAL_NAME="__DEFAULT";Ko=new WeakMap,bf=class extends ll{constructor(t){super(t)}load(t,i,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=Yu.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){i&&i(a),r.manager.itemEnd(t)},0);else{let d=Ko.get(a);d===void 0&&(d=[],Ko.set(a,d)),d.push({onLoad:i,onError:s})}return a}let o=tl("img");function l(){f(),i&&i(this);let d=Ko.get(this)||[];for(let h=0;h<d.length;h++){let u=d[h];u.onLoad&&u.onLoad(this)}Ko.delete(this),r.manager.itemEnd(t)}function c(d){f(),s&&s(d),Yu.remove(`image:${t}`);let h=Ko.get(this)||[];for(let u=0;u<h.length;u++){let p=h[u];p.onError&&p.onError(d)}Ko.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function f(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Yu.add(`image:${t}`,o),r.manager.itemStart(t),o.fetchPriority=this.priority,o.src=t,o}},Lc=class extends ll{constructor(t){super(t)}load(t,i,n,s){let r=new ln,a=new bf(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,i!==void 0&&i(r)},n,s),r}},Vu=new X,Wu=new Ji,sr=new X,Dc=class extends ks{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new de,this.projectionMatrix=new de,this.projectionMatrixInverse=new de,this.coordinateSystem=ds,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,i){return super.copy(t,i),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Vu,Wu,sr),sr.x===1&&sr.y===1&&sr.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Vu,Wu,sr.set(1,1,1)).invert()}updateWorldMatrix(t,i,n=!1){let s=super.updateWorldMatrix(t,i,n);return this.matrixWorld.decompose(Vu,Wu,sr),sr.x===1&&sr.y===1&&sr.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Vu,Wu,sr.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},ta=new X,Tv=new ge,Ev=new ge,In=class extends Dc{constructor(t=50,i=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=i,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,i){return super.copy(t,i),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let i=.5*this.getFilmHeight()/t;this.fov=rf*2*Math.atan(i),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(sm*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return rf*2*Math.atan(Math.tan(sm*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,i,n){ta.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ta.x,ta.y).multiplyScalar(-t/ta.z),ta.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ta.x,ta.y).multiplyScalar(-t/ta.z)}getViewSize(t,i){return this.getViewBounds(t,Tv,Ev),i.subVectors(Ev,Tv)}setViewOffset(t,i,n,s,r,a){this.aspect=t/i,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=i,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,i=t*Math.tan(sm*.5*this.fov)/this.zoom,n=2*i,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,i-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,i,i-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let i=super.toJSON(t);return i.object.fov=this.fov,i.object.zoom=this.zoom,i.object.near=this.near,i.object.far=this.far,i.object.focus=this.focus,i.object.aspect=this.aspect,this.view!==null&&(i.object.view=Object.assign({},this.view)),i.object.filmGauge=this.filmGauge,i.object.filmOffset=this.filmOffset,i}},ra=class extends Dc{constructor(t=-1,i=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=i,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,i){return super.copy(t,i),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,i,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=i,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),i=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+i,l=s-i;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=f*this.view.offsetY,l=o-f*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let i=super.toJSON(t);return i.object.zoom=this.zoom,i.object.left=this.left,i.object.right=this.right,i.object.top=this.top,i.object.bottom=this.bottom,i.object.near=this.near,i.object.far=this.far,this.view!==null&&(i.object.view=Object.assign({},this.view)),i}},aa=class extends ei{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}},Zo=-90,Jo=1,cl=class extends ks{constructor(t,i,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new In(Zo,Jo,t,i);s.layers=this.layers,this.add(s);let r=new In(Zo,Jo,t,i);r.layers=this.layers,this.add(r);let a=new In(Zo,Jo,t,i);a.layers=this.layers,this.add(a);let o=new In(Zo,Jo,t,i);o.layers=this.layers,this.add(o);let l=new In(Zo,Jo,t,i);l.layers=this.layers,this.add(l);let c=new In(Zo,Jo,t,i);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,i=this.children.concat(),[n,s,r,a,o,l]=i;for(let c of i)this.remove(c);if(t===ds)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===gc)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of i)this.add(c),c.updateMatrixWorld()}update(t,i){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,f]=this.children,d=t.getRenderTarget(),h=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(i,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(i,a),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(i,o),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(i,l),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(i,c),n.texture.mipmapsAutoUpdate=v,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(i,f),t.setRenderTarget(d,h,u),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Sf=class extends In{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},p0="\\[\\]\\.:\\/",kM=new RegExp("["+p0+"]","g"),m0="[^"+p0+"]",UM="[^"+p0.replace("\\.","")+"]",NM=/((?:WC+[\/:])*)/.source.replace("WC",m0),FM=/(WCOD+)?/.source.replace("WCOD",UM),OM=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",m0),zM=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",m0),BM=new RegExp("^"+NM+FM+OM+zM+"$"),HM=["material","materials","bones","map"],qu=["__proto__","constructor","prototype"],km=class{constructor(t,i,n){let s=n||hi.parseTrackName(i);this._targetGroup=t,this._bindings=t.subscribe_(i,s)}getValue(t,i){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,i)}setValue(t,i){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,i)}bind(){let t=this._bindings;for(let i=this._targetGroup.nCachedObjects_,n=t.length;i!==n;++i)t[i].bind()}unbind(){let t=this._bindings;for(let i=this._targetGroup.nCachedObjects_,n=t.length;i!==n;++i)t[i].unbind()}},hi=class e{constructor(t,i,n){this.path=i,this.parsedPath=n||e.parseTrackName(i),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,i,n){return t&&t.isAnimationObjectGroup?new e.Composite(t,i,n):new e(t,i,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(kM,"")}static parseTrackName(t){let i=BM.exec(t);if(i===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:i[2],objectName:i[3],objectIndex:i[4],propertyName:i[5],propertyIndex:i[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);HM.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,i){if(i===void 0||i===""||i==="."||i===-1||i===t.name||i===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(i);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===i||o.uuid===i)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,i){t[i]=this.targetObject[this.propertyName]}_getValue_array(t,i){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[i++]=n[s]}_getValue_arrayElement(t,i){t[i]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,i){this.resolvedProperty.toArray(t,i)}_setValue_direct(t,i){this.targetObject[this.propertyName]=t[i]}_setValue_direct_setNeedsUpdate(t,i){this.targetObject[this.propertyName]=t[i],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,i){this.targetObject[this.propertyName]=t[i],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,i){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[i++]}_setValue_array_setNeedsUpdate(t,i){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[i++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,i){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[i++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,i){this.resolvedProperty[this.propertyIndex]=t[i]}_setValue_arrayElement_setNeedsUpdate(t,i){this.resolvedProperty[this.propertyIndex]=t[i],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,i){this.resolvedProperty[this.propertyIndex]=t[i],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,i){this.resolvedProperty.fromArray(t,i)}_setValue_fromArray_setNeedsUpdate(t,i){this.resolvedProperty.fromArray(t,i),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,i){this.resolvedProperty.fromArray(t,i),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,i){this.bind(),this.getValue(t,i)}_setValue_unbound(t,i){this.bind(),this.setValue(t,i)}bind(){let t=this.node,i=this.parsedPath,n=i.objectName,s=i.propertyName,r=i.propertyIndex;if(t||(t=e.findNode(this.rootNode,i.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){ee("PropertyBinding: No target node found for track: "+this.path+".");return}if(qu.includes(n)||qu.includes(i.objectIndex)||qu.includes(s)||qu.includes(r)){re("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=i.objectIndex;switch(n){case"materials":if(!t.material){re("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){re("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){re("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let f=0;f<t.length;f++)if(t[f].name===c){c=f;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){re("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){re("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){re("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){re("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=i.nodeName;re("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){re("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){re("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){re("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};hi.Composite=km;hi.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};hi.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};hi.prototype.GetterByBindingType=[hi.prototype._getValue_direct,hi.prototype._getValue_array,hi.prototype._getValue_arrayElement,hi.prototype._getValue_toArray];hi.prototype.SetterByBindingTypeAndVersioning=[[hi.prototype._setValue_direct,hi.prototype._setValue_direct_setNeedsUpdate,hi.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[hi.prototype._setValue_array,hi.prototype._setValue_array_setNeedsUpdate,hi.prototype._setValue_array_setMatrixWorldNeedsUpdate],[hi.prototype._setValue_arrayElement,hi.prototype._setValue_arrayElement_setNeedsUpdate,hi.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[hi.prototype._setValue_fromArray,hi.prototype._setValue_fromArray_setNeedsUpdate,hi.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];KA=new Float32Array(1),M0=class M0{constructor(t,i,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,i,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,i=0){for(let n=0;n<4;n++)this.elements[n]=t[n+i];return this}set(t,i,n,s){let r=this.elements;return r[0]=t,r[2]=i,r[1]=n,r[3]=s,this}};M0.prototype.isMatrix2=!0;Um=M0;typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?ee("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188")});function kx(){let e=null,t=!1,i=null,n=null;function s(r,a){n=e.requestAnimationFrame(s),i(r,a)}return{start:function(){t!==!0&&i!==null&&e!==null&&(n=e.requestAnimationFrame(s),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){i=r},setContext:function(r){e=r}}}function WM(e){let t=new WeakMap;function i(l,c){let f=l.array,d=l.usage,h=f.byteLength,u=e.createBuffer();e.bindBuffer(c,u),e.bufferData(c,f,d),l.onUploadCallback();let p;if(f instanceof Float32Array)p=e.FLOAT;else if(typeof Float16Array<"u"&&f instanceof Float16Array)p=e.HALF_FLOAT;else if(f instanceof Uint16Array)p=e.UNSIGNED_SHORT;else if(f instanceof Int16Array)p=e.SHORT;else if(f instanceof Uint32Array)p=e.UNSIGNED_INT;else if(f instanceof Int32Array)p=e.INT;else if(f instanceof Int8Array)p=e.BYTE;else if(f instanceof Uint8Array)p=e.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)p=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:u,type:p,bytesPerElement:f.BYTES_PER_ELEMENT,version:l.version,size:h}}function n(l,c,f){let d=c.array,h=c.updateRanges;if(e.bindBuffer(f,l),h.length===0)e.bufferSubData(f,0,d);else{h.sort(s);let u=0;for(let p=1;p<h.length;p++){let v=h[u],m=h[p];m.start<=v.start+v.count+1?v.count=Math.max(v.count,m.start+m.count-v.start):(++u,h[u]=m)}h.length=u+1;for(let p=0,v=h.length;p<v;p++){let m=h[p];e.bufferSubData(f,m.start*d.BYTES_PER_ELEMENT,d,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(e.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=t.get(l);(!d||d.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let f=t.get(l);if(f===void 0)t.set(l,i(l,c));else if(f.version<l.version){if(f.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(f.buffer,l,c),f.version=l.version}}return{get:r,remove:a,update:o}}function md(e,t,i){return new Xc(e,{minFilter:ps,generateMipmaps:t,type:Fs,colorSpace:qa,depthBuffer:i})}function ml(e,t,i){return new ae({name:e,uniforms:t,vertexShader:_e.cube_vert,fragmentShader:i,side:gi,blending:Ka,depthTest:!1,depthWrite:!1})}function dx(e){return ml(e+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function px(e){return ml(e+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}function Ew(){return ml("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}function Rw(e,t,i,n,s,r){let a=new Gt(0),o=s===!0?0:1,l,c,f=null,d=0,h=null,u=new WeakMap,p=null;function v(M){let _=M.isScene===!0?M.background:null;if(_&&_.isTexture){let x=_.mapping;(x===Pr||x===la||x===Fc||x===Oc)&&M.backgroundBlurriness>0&&_.isPMREMTexture===!1?_=m(M):_=t.get(_)}return _}function m(M){let _=M.background,x=u.get(M);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},u.set(M,x));let b=M.backgroundBlurriness;if(x.texture!==_||x.version!==_.pmremVersion||x.blurriness!==b){let P=_.image;if(!(P&&(_.isCubeTexture===!0?P.length===6&&P.includes(void 0)===!1:P.height>0)))return null;p===null&&(p=new T0(e)),x.renderTarget=p.fromTexture(_,b,x.renderTarget),x.texture!==_&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),_.addEventListener("dispose",x.onTextureDispose),x.texture=_),x.version=_.pmremVersion,x.blurriness=b}return x.renderTarget.texture}function g(M){let _=!1,x=v(M);x===null?S(a,o):x&&x.isColor&&(S(x,1),_=!0);let b=e.xr.getEnvironmentBlendMode();b==="additive"?i.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,r),(e.autoClear||_)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function y(M,_){let x=v(_);x&&x.isCubeTexture?(c===void 0&&(c=new Jt(new ol(1,1,1),new ae({name:"BackgroundCubeMaterial",uniforms:Ja(mr.backgroundCube.uniforms),vertexShader:mr.backgroundCube.vertexShader,fragmentShader:mr.backgroundCube.fragmentShader,side:gi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,P,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Aw.makeRotationFromEuler(_.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Ux),c.material.toneMapped=Ee.getTransfer(x.colorSpace)!==Ye,(f!==x||d!==x.version||h!==e.toneMapping)&&(c.material.needsUpdate=!0,f=x,d=x.version,h=e.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new Jt(new Di(2,2),new ae({name:"BackgroundMaterial",uniforms:Ja(mr.background.uniforms),vertexShader:mr.background.vertexShader,fragmentShader:mr.background.fragmentShader,side:ur,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=Ee.getTransfer(x.colorSpace)!==Ye,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(f!==x||d!==x.version||h!==e.toneMapping)&&(l.material.needsUpdate=!0,f=x,d=x.version,h=e.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function S(M,_){M.getRGB(fd,d0(e)),i.buffers.color.setClear(fd.r,fd.g,fd.b,_,r)}function w(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),u=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(M,_=1){a.set(M),o=_,S(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(M){o=M,S(a,o)},render:g,addToRenderList:y,dispose:w}}function Cw(e,t){let i=e.getParameter(e.MAX_VERTEX_ATTRIBS),n={},s=h(null),r=s,a=!1;function o(k,N,L,z,$){let K=!1,q=d(k,z,L,N);r!==q&&(r=q,c(r.object)),K=u(k,z,L,$),K&&p(k,z,L,$),$!==null&&t.update($,e.ELEMENT_ARRAY_BUFFER),(K||a)&&(a=!1,w(k,N,L,z),$!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get($).buffer))}function l(){return e.createVertexArray()}function c(k){return e.bindVertexArray(k)}function f(k){return e.deleteVertexArray(k)}function d(k,N,L,z){let $=z.wireframe===!0,K=n[N.id];K===void 0&&(K={},n[N.id]=K);let q=k.isInstancedMesh===!0?k.id:0,nt=K[q];nt===void 0&&(nt={},K[q]=nt);let Y=nt[L.id];Y===void 0&&(Y={},nt[L.id]=Y);let rt=Y[$];return rt===void 0&&(rt=h(l()),Y[$]=rt),rt}function h(k){let N=[],L=[],z=[];for(let $=0;$<i;$++)N[$]=0,L[$]=0,z[$]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:L,attributeDivisors:z,object:k,attributes:{},index:null}}function u(k,N,L,z){let $=r.attributes,K=N.attributes,q=0,nt=L.getAttributes();for(let Y in nt)if(nt[Y].location>=0){let Pt=$[Y],Nt=K[Y];if(Nt===void 0&&(Y==="instanceMatrix"&&k.instanceMatrix&&(Nt=k.instanceMatrix),Y==="instanceColor"&&k.instanceColor&&(Nt=k.instanceColor)),Pt===void 0||Pt.attribute!==Nt||Nt&&Pt.data!==Nt.data)return!0;q++}return r.attributesNum!==q||r.index!==z}function p(k,N,L,z){let $={},K=N.attributes,q=0,nt=L.getAttributes();for(let Y in nt)if(nt[Y].location>=0){let Pt=K[Y];Pt===void 0&&(Y==="instanceMatrix"&&k.instanceMatrix&&(Pt=k.instanceMatrix),Y==="instanceColor"&&k.instanceColor&&(Pt=k.instanceColor));let Nt={};Nt.attribute=Pt,Pt&&Pt.data&&(Nt.data=Pt.data),$[Y]=Nt,q++}r.attributes=$,r.attributesNum=q,r.index=z}function v(){let k=r.newAttributes;for(let N=0,L=k.length;N<L;N++)k[N]=0}function m(k){g(k,0)}function g(k,N){let L=r.newAttributes,z=r.enabledAttributes,$=r.attributeDivisors;L[k]=1,z[k]===0&&(e.enableVertexAttribArray(k),z[k]=1),$[k]!==N&&(e.vertexAttribDivisor(k,N),$[k]=N)}function y(){let k=r.newAttributes,N=r.enabledAttributes;for(let L=0,z=N.length;L<z;L++)N[L]!==k[L]&&(e.disableVertexAttribArray(L),N[L]=0)}function S(k,N,L,z,$,K,q){q===!0?e.vertexAttribIPointer(k,N,L,$,K):e.vertexAttribPointer(k,N,L,z,$,K)}function w(k,N,L,z){v();let $=z.attributes,K=L.getAttributes(),q=N.defaultAttributeValues;for(let nt in K){let Y=K[nt];if(Y.location>=0){let rt=$[nt];if(rt===void 0&&(nt==="instanceMatrix"&&k.instanceMatrix&&(rt=k.instanceMatrix),nt==="instanceColor"&&k.instanceColor&&(rt=k.instanceColor)),rt!==void 0){let Pt=rt.normalized,Nt=rt.itemSize,ue=t.get(rt);if(ue===void 0)continue;let j=ue.buffer,Tt=ue.type,Ft=ue.bytesPerElement,Xt=Tt===e.INT||Tt===e.UNSIGNED_INT||rt.gpuType===Af;if(rt.isInterleavedBufferAttribute){let Rt=rt.data,ce=Rt.isInterleavedBuffer===!0?Rt.stride:Rt.itemSize,Ri=rt.offset;if(Rt.isInstancedInterleavedBuffer||Rt.isInstancedBufferAttribute){for(let te=0;te<Y.locationSize;te++)g(Y.location+te,Rt.meshPerAttribute);k.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=Rt.meshPerAttribute*Rt.count)}else for(let te=0;te<Y.locationSize;te++)m(Y.location+te);e.bindBuffer(e.ARRAY_BUFFER,j);for(let te=0;te<Y.locationSize;te++)S(Y.location+te,Nt/Y.locationSize,Tt,Pt,ce*Ft,(Ri+Nt/Y.locationSize*te)*Ft,Xt)}else{if(rt.isInstancedBufferAttribute){for(let Rt=0;Rt<Y.locationSize;Rt++)g(Y.location+Rt,rt.meshPerAttribute);k.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let Rt=0;Rt<Y.locationSize;Rt++)m(Y.location+Rt);e.bindBuffer(e.ARRAY_BUFFER,j);for(let Rt=0;Rt<Y.locationSize;Rt++)S(Y.location+Rt,Nt/Y.locationSize,Tt,Pt,Nt*Ft,Nt/Y.locationSize*Rt*Ft,Xt)}}else if(q!==void 0){let Pt=q[nt];if(Pt!==void 0)switch(Pt.length){case 2:e.vertexAttrib2fv(Y.location,Pt);break;case 3:e.vertexAttrib3fv(Y.location,Pt);break;case 4:e.vertexAttrib4fv(Y.location,Pt);break;default:e.vertexAttrib1fv(Y.location,Pt)}}}}y()}function M(){P();for(let k in n){let N=n[k];for(let L in N){let z=N[L];for(let $ in z){let K=z[$];for(let q in K)f(K[q].object),delete K[q];delete z[$]}}delete n[k]}}function _(k){if(n[k.id]===void 0)return;let N=n[k.id];for(let L in N){let z=N[L];for(let $ in z){let K=z[$];for(let q in K)f(K[q].object),delete K[q];delete z[$]}}delete n[k.id]}function x(k){for(let N in n){let L=n[N];for(let z in L){let $=L[z];if($[k.id]===void 0)continue;let K=$[k.id];for(let q in K)f(K[q].object),delete K[q];delete $[k.id]}}}function b(k){for(let N in n){let L=n[N],z=k.isInstancedMesh===!0?k.id:0,$=L[z];if($!==void 0){for(let K in $){let q=$[K];for(let nt in q)f(q[nt].object),delete q[nt];delete $[K]}delete L[z],Object.keys(L).length===0&&delete n[N]}}}function P(){R(),a=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:P,resetDefaultState:R,dispose:M,releaseStatesOfGeometry:_,releaseStatesOfObject:b,releaseStatesOfProgram:x,initAttributes:v,enableAttribute:m,disableUnusedAttributes:y}}function Pw(e,t,i){let n;function s(l){n=l}function r(l,c){e.drawArrays(n,l,c),i.update(c,n,1)}function a(l,c,f){f!==0&&(e.drawArraysInstanced(n,l,c,f),i.update(c,n,f))}function o(l,c,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,f);let h=0;for(let u=0;u<f;u++)h+=c[u];i.update(h,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Iw(e,t,i,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=e.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==ms&&n.convert(x)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let b=x===Fs&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==jn&&x!==On&&!b&&n.convert(x)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=i.precision!==void 0?i.precision:"highp",f=l(c);f!==c&&(ee("WebGLRenderer:",c,"not supported, using",f,"instead."),c=f);let d=i.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),h=i.logarithmicDepthBuffer===!0&&d===!1;i.reversedDepthBuffer===!0&&d===!1&&ee("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),i.logarithmicDepthBuffer===!0&&d===!0&&ee("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),p=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=e.getParameter(e.MAX_TEXTURE_SIZE),m=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),g=e.getParameter(e.MAX_VERTEX_ATTRIBS),y=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),S=e.getParameter(e.MAX_VARYING_VECTORS),w=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),M=e.getParameter(e.MAX_SAMPLES),_=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:u,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:y,maxVaryings:S,maxFragmentUniforms:w,maxSamples:M,samples:_}}function Lw(e){let t=this,i=null,n=0,s=!1,r=!1,a=new Ds,o=new he,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){let u=d.length!==0||h||n!==0||s;return s=h,n=d.length,u},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,h){i=f(d,h,0)},this.setState=function(d,h,u){let p=d.clippingPlanes,v=d.clipIntersection,m=d.clipShadows,g=e.get(d);if(!s||p===null||p.length===0||r&&!m)r?f(null):c();else{let y=r?0:n,S=y*4,w=g.clippingState||null;l.value=w,w=f(p,h,S,u);for(let M=0;M!==S;++M)w[M]=i[M];g.clippingState=w,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==i&&(l.value=i,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function f(d,h,u,p){let v=d!==null?d.length:0,m=null;if(v!==0){if(m=l.value,p!==!0||m===null){let g=u+v*4,y=h.matrixWorldInverse;o.getNormalMatrix(y),(m===null||m.length<g)&&(m=new Float32Array(g));for(let S=0,w=u;S!==v;++S,w+=4)a.copy(d[S]).applyMatrix4(y,o),a.normal.toArray(m,w),m[w+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}function Ow(){return ml("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Nx}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function zw(){return ml("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Fx}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Bw(){return ml("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${kw}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Hw(e){let t=new WeakMap,i=new WeakMap,n=null;function s(h,u=!1){return h==null?null:u?a(h):r(h)}function r(h){if(h&&h.isTexture){let u=h.mapping;if(u===Fc||u===Oc)if(t.has(h)){let p=t.get(h).texture;return o(p,h.mapping)}else{let p=h.image;if(p&&p.height>0){let v=new Xc(p.height);return v.fromEquirectangularTexture(e,h),t.set(h,v),h.addEventListener("dispose",c),o(v.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let u=h.mapping,p=u===Fc||u===Oc,v=u===Pr||u===la;if(p||v){let m=i.get(h),g=m!==void 0?m.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==g)return n===null&&(n=new gd(e)),m=p?n.fromEquirectangular(h,m):n.fromCubemap(h,m),m.texture.pmremVersion=h.pmremVersion,i.set(h,m),m.texture;if(m!==void 0)return m.texture;{let y=h.image;return p&&y&&y.height>0||v&&y&&l(y)?(n===null&&(n=new gd(e)),m=p?n.fromEquirectangular(h):n.fromCubemap(h),m.texture.pmremVersion=h.pmremVersion,i.set(h,m),h.addEventListener("dispose",f),m.texture):null}}}return h}function o(h,u){return u===Fc?h.mapping=Pr:u===Oc&&(h.mapping=la),h}function l(h){let u=0,p=6;for(let v=0;v<p;v++)h[v]!==void 0&&u++;return u===p}function c(h){let u=h.target;u.removeEventListener("dispose",c);let p=t.get(u);p!==void 0&&(t.delete(u),p.dispose())}function f(h){let u=h.target;u.removeEventListener("dispose",f);let p=i.get(u);p!==void 0&&(i.delete(u),p.dispose())}function d(){t=new WeakMap,i=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function Gw(e){let t={};function i(n){if(t[n]!==void 0)return t[n];let s=e.getExtension(n);return t[n]=s,s}return{has:function(n){return i(n)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(n){let s=i(n);return s===null&&ar("WebGLRenderer: "+n+" extension not supported."),s}}}function Vw(e,t,i,n){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let v=r.get(p);v&&(t.remove(v),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,i.memory.geometries--}function c(p,v){return s[v.id]!==void 0||(v.addEventListener("dispose",o),s[v.id]=new WeakRef(v),a.register(v,v.id,v),i.memory.geometries++),v}function f(p){let v=p.attributes;for(let m in v)t.update(v[m],e.ARRAY_BUFFER)}function d(p){let v=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let y=v!==null?v.count:m.count-1,S=m.count>=65535?Mc:_c,w=new S(Math.ceil(y/3)*6,1),M=w.array;if(v!==null){let x=v.array;g=v.version;for(let b=0,P=0;b<y;b+=3){let R=x[b+0],k=x[b+1],N=x[b+2];M[P++]=R,M[P++]=k,M[P++]=k,M[P++]=N,M[P++]=N,M[P++]=R}}else{g=m.version;for(let x=0,b=0;x<y;x+=3){let P=x+0,R=x+1,k=x+2;M[b++]=P,M[b++]=R,M[b++]=R,M[b++]=k,M[b++]=k,M[b++]=P}}w.version=g;let _=r.get(p);_&&t.remove(_),r.set(p,w)}function h(p){let v=r.get(p);if(v){let m=p.index;m!==null&&v.version<m.version&&d(p)}else d(p);return r.get(p)}function u(){for(let p in s){let v=s[p].deref();v!==void 0&&l(v)}}return{get:c,update:f,getWireframeAttribute:h,dispose:u}}function Ww(e,t,i){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,h){e.drawElements(n,h,r,d*a),i.update(h,n,1)}function c(d,h,u){u!==0&&(e.drawElementsInstanced(n,h,r,d*a,u),i.update(h,n,u))}function f(d,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,d,0,u);let v=0;for(let m=0;m<u;m++)v+=h[m];i.update(v,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=f}function qw(e){let t={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(i.calls++,a){case e.TRIANGLES:i.triangles+=o*(r/3);break;case e.LINES:i.lines+=o*(r/2);break;case e.LINE_STRIP:i.lines+=o*(r-1);break;case e.LINE_LOOP:i.lines+=o*r;break;case e.POINTS:i.points+=o*r;break;default:re("WebGLInfo: Unknown draw mode:",a);break}}function s(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:t,render:i,programs:null,autoReset:!0,reset:s,update:n}}function $w(e,t,i){let n=new WeakMap,s=new Ae;function r(a,o,l){let c=a.morphTargetInfluences,f=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=f!==void 0?f.length:0,h=n.get(o);if(h===void 0||h.count!==d){let P=function(){x.dispose(),n.delete(o),o.removeEventListener("dispose",P)};h!==void 0&&h.texture.dispose();let u=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],S=0;u===!0&&(S=1),p===!0&&(S=2),v===!0&&(S=3);let w=o.attributes.position.count*S,M=1;w>t.maxTextureSize&&(M=Math.ceil(w/t.maxTextureSize),w=t.maxTextureSize);let _=new Float32Array(w*M*4*d),x=new vc(_,w,M,d);x.type=On,x.needsUpdate=!0;let b=S*4;for(let R=0;R<d;R++){let k=m[R],N=g[R],L=y[R],z=w*M*4*R;for(let $=0;$<k.count;$++){let K=$*b;u===!0&&(s.fromBufferAttribute(k,$),_[z+K+0]=s.x,_[z+K+1]=s.y,_[z+K+2]=s.z,_[z+K+3]=0),p===!0&&(s.fromBufferAttribute(N,$),_[z+K+4]=s.x,_[z+K+5]=s.y,_[z+K+6]=s.z,_[z+K+7]=0),v===!0&&(s.fromBufferAttribute(L,$),_[z+K+8]=s.x,_[z+K+9]=s.y,_[z+K+10]=s.z,_[z+K+11]=L.itemSize===4?s.w:1)}}h={count:d,texture:x,size:new ge(w,M)},n.set(o,h),o.addEventListener("dispose",P)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(e,"morphTexture",a.morphTexture,i);else{let u=0;for(let v=0;v<c.length;v++)u+=c[v];let p=o.morphTargetsRelative?1:1-u;l.getUniforms().setValue(e,"morphTargetBaseInfluence",p),l.getUniforms().setValue(e,"morphTargetInfluences",c)}l.getUniforms().setValue(e,"morphTargetsTexture",h.texture,i),l.getUniforms().setValue(e,"morphTargetsTextureSize",h.size)}return{update:r}}function Xw(e,t,i,n,s){let r=new WeakMap;function a(c){let f=s.render.frame,d=c.geometry,h=t.get(c,d);if(r.get(h)!==f&&(t.update(h),r.set(h,f)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==f&&(i.update(c.instanceMatrix,e.ARRAY_BUFFER),c.instanceColor!==null&&i.update(c.instanceColor,e.ARRAY_BUFFER),r.set(c,f))),c.isSkinnedMesh){let u=c.skeleton;r.get(u)!==f&&(u.update(),r.set(u,f))}return h}function o(){r=new WeakMap}function l(c){let f=c.target;f.removeEventListener("dispose",l),n.releaseStatesOfObject(f),i.remove(f.instanceMatrix),f.instanceColor!==null&&i.remove(f.instanceColor)}return{update:a,dispose:o}}function Kw(e,t,i,n,s,r){let a=new cn(t,i,{type:e,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,f=new ei;f.setAttribute("position",new on([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute("uv",new on([0,2,0,0,2,0],2));let d=new hf({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),h=new Jt(f,d),u=new ra(-1,1,1,-1,0,1),p=null,v=null,m=!1,g,y=null,S=[],w=!1,M=performance.now();this.setSize=function(_,x){a.setSize(_,x),o!==null&&o.setSize(_,x),l!==null&&l.setSize(_,x);for(let b=0;b<S.length;b++){let P=S[b];P.setSize&&P.setSize(_,x)}},this.setEffects=function(_){S=_,w=S.length>0&&S[0].isRenderPass===!0;let x=a.width,b=a.height;S.length>0&&o===null&&(o=new cn(x,b,{type:Fs,depthBuffer:!1,stencilBuffer:!1}),l=new cn(x,b,{type:Fs,depthBuffer:!1,stencilBuffer:!1}));let P=s===!0&&S.some(R=>R.needsDepthTexture===!0);P!==(a.depthTexture!==null)&&(P===!0&&c===null&&(c=new Rr(x,b),r===!0&&(c.format=dr,c.type=Za)),a.dispose(),a.depthTexture=P?c:null,a.resolveDepthBuffer=P,a.storeMultisampledDepthBuffer=P);for(let R=0;R<S.length;R++){let k=S[R];k.setSize&&k.setSize(x,b),P&&k.needsDepthTexture===!0&&k.setDepthTexture&&k.setDepthTexture(c)}},this.begin=function(_,x){if(m||_.toneMapping===fr&&S.length===0)return!1;if(y=x,x!==null){let b=x.width,P=x.height;(a.width!==b||a.height!==P)&&this.setSize(b,P)}return w===!1&&_.setRenderTarget(a),g=_.toneMapping,_.toneMapping=fr,!0},this.hasRenderPass=function(){return w},this.end=function(_){_.toneMapping=g,m=!0;let x=performance.now(),b=(x-M)/1e3;M=x;let P=a,R=o;for(let k=0;k<S.length;k++){let N=S[k];N.enabled!==!1&&(N.render(_,R,P,b),N.needsSwap!==!1&&(P=R,R=R===o?l:o))}if(p!==_.outputColorSpace||v!==_.toneMapping){p=_.outputColorSpace,v=_.toneMapping,d.defines={},Ee.getTransfer(p)===Ye&&(d.defines.SRGB_TRANSFER="");let k=Yw[v];k&&(d.defines[k]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=P.texture,_.setRenderTarget(y),_.render(h,u),y=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),f.dispose(),d.dispose()}}function gl(e,t,i){let n=e[0];if(n<=0||n>0)return e;let s=t*i,r=vx[s];if(r===void 0&&(r=new Float32Array(s),vx[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=i,e[a].toArray(r,o)}return r}function ji(e,t){if(e.length!==t.length)return!1;for(let i=0,n=e.length;i<n;i++)if(e[i]!==t[i])return!1;return!0}function Qi(e,t){for(let i=0,n=t.length;i<n;i++)e[i]=t[i]}function xd(e,t){let i=xx[t];i===void 0&&(i=new Int32Array(t),xx[t]=i);for(let n=0;n!==t;++n)i[n]=e.allocateTextureUnit();return i}function Zw(e,t){let i=this.cache;i[0]!==t&&(e.uniform1f(this.addr,t),i[0]=t)}function Jw(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(ji(i,t))return;e.uniform2fv(this.addr,t),Qi(i,t)}}function jw(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else if(t.r!==void 0)(i[0]!==t.r||i[1]!==t.g||i[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),i[0]=t.r,i[1]=t.g,i[2]=t.b);else{if(ji(i,t))return;e.uniform3fv(this.addr,t),Qi(i,t)}}function Qw(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(ji(i,t))return;e.uniform4fv(this.addr,t),Qi(i,t)}}function t3(e,t){let i=this.cache,n=t.elements;if(n===void 0){if(ji(i,t))return;e.uniformMatrix2fv(this.addr,!1,t),Qi(i,t)}else{if(ji(i,n))return;Mx.set(n),e.uniformMatrix2fv(this.addr,!1,Mx),Qi(i,n)}}function e3(e,t){let i=this.cache,n=t.elements;if(n===void 0){if(ji(i,t))return;e.uniformMatrix3fv(this.addr,!1,t),Qi(i,t)}else{if(ji(i,n))return;_x.set(n),e.uniformMatrix3fv(this.addr,!1,_x),Qi(i,n)}}function i3(e,t){let i=this.cache,n=t.elements;if(n===void 0){if(ji(i,t))return;e.uniformMatrix4fv(this.addr,!1,t),Qi(i,t)}else{if(ji(i,n))return;yx.set(n),e.uniformMatrix4fv(this.addr,!1,yx),Qi(i,n)}}function n3(e,t){let i=this.cache;t=Number(t),i[0]!==t&&(e.uniform1i(this.addr,t),i[0]=t)}function s3(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(ji(i,t))return;e.uniform2iv(this.addr,t),Qi(i,t)}}function r3(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(ji(i,t))return;e.uniform3iv(this.addr,t),Qi(i,t)}}function a3(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(ji(i,t))return;e.uniform4iv(this.addr,t),Qi(i,t)}}function o3(e,t){let i=this.cache;i[0]!==t&&(e.uniform1ui(this.addr,t),i[0]=t)}function l3(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(ji(i,t))return;e.uniform2uiv(this.addr,t),Qi(i,t)}}function c3(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(ji(i,t))return;e.uniform3uiv(this.addr,t),Qi(i,t)}}function h3(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(ji(i,t))return;e.uniform4uiv(this.addr,t),Qi(i,t)}}function yd(e){return e.version===0&&(e.compareFunction=l0,e.needsUpdate=!0),e}function u3(e,t,i){let n=this.cache,s=i.allocateTextureUnit();n[0]!==s&&(e.uniform1i(this.addr,s),n[0]=s);let r;this.type===e.SAMPLER_2D_SHADOW?r=yd(zx):r=Ox,i.setTexture2D(t||r,s)}function f3(e,t,i){let n=this.cache,s=i.allocateTextureUnit();n[0]!==s&&(e.uniform1i(this.addr,s),n[0]=s),i.setTexture3D(t||Gx,s)}function d3(e,t,i){let n=this.cache,s=i.allocateTextureUnit();n[0]!==s&&(e.uniform1i(this.addr,s),n[0]=s);let r;this.type===e.SAMPLER_CUBE_SHADOW?r=yd(Bx):r=Vx,i.setTextureCube(t||r,s)}function p3(e,t,i){let n=this.cache,s=i.allocateTextureUnit();n[0]!==s&&(e.uniform1i(this.addr,s),n[0]=s),i.setTexture2DArray(t||Hx,s)}function m3(e){switch(e){case 5126:return Zw;case 35664:return Jw;case 35665:return jw;case 35666:return Qw;case 35674:return t3;case 35675:return e3;case 35676:return i3;case 5124:case 35670:return n3;case 35667:case 35671:return s3;case 35668:case 35672:return r3;case 35669:case 35673:return a3;case 5125:return o3;case 36294:return l3;case 36295:return c3;case 36296:return h3;case 35678:case 36198:case 36298:case 36306:case 35682:return u3;case 35679:case 36299:case 36307:return f3;case 35680:case 36300:case 36308:case 36293:return d3;case 36289:case 36303:case 36311:case 36292:return p3}}function g3(e,t){e.uniform1fv(this.addr,t)}function v3(e,t){let i=gl(t,this.size,2);e.uniform2fv(this.addr,i)}function x3(e,t){let i=gl(t,this.size,3);e.uniform3fv(this.addr,i)}function y3(e,t){let i=gl(t,this.size,4);e.uniform4fv(this.addr,i)}function _3(e,t){let i=gl(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,i)}function M3(e,t){let i=gl(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,i)}function b3(e,t){let i=gl(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,i)}function S3(e,t){e.uniform1iv(this.addr,t)}function w3(e,t){e.uniform2iv(this.addr,t)}function T3(e,t){e.uniform3iv(this.addr,t)}function E3(e,t){e.uniform4iv(this.addr,t)}function A3(e,t){e.uniform1uiv(this.addr,t)}function R3(e,t){e.uniform2uiv(this.addr,t)}function C3(e,t){e.uniform3uiv(this.addr,t)}function P3(e,t){e.uniform4uiv(this.addr,t)}function I3(e,t,i){let n=this.cache,s=t.length,r=xd(i,s);ji(n,r)||(e.uniform1iv(this.addr,r),Qi(n,r));let a;this.type===e.SAMPLER_2D_SHADOW?a=yd(zx):a=Ox;for(let o=0;o!==s;++o)i.setTexture2D(t[o]||a,r[o])}function L3(e,t,i){let n=this.cache,s=t.length,r=xd(i,s);ji(n,r)||(e.uniform1iv(this.addr,r),Qi(n,r));for(let a=0;a!==s;++a)i.setTexture3D(t[a]||Gx,r[a])}function D3(e,t,i){let n=this.cache,s=t.length,r=xd(i,s);ji(n,r)||(e.uniform1iv(this.addr,r),Qi(n,r));let a;this.type===e.SAMPLER_CUBE_SHADOW?a=yd(Bx):a=Vx;for(let o=0;o!==s;++o)i.setTextureCube(t[o]||a,r[o])}function k3(e,t,i){let n=this.cache,s=t.length,r=xd(i,s);ji(n,r)||(e.uniform1iv(this.addr,r),Qi(n,r));for(let a=0;a!==s;++a)i.setTexture2DArray(t[a]||Hx,r[a])}function U3(e){switch(e){case 5126:return g3;case 35664:return v3;case 35665:return x3;case 35666:return y3;case 35674:return _3;case 35675:return M3;case 35676:return b3;case 5124:case 35670:return S3;case 35667:case 35671:return w3;case 35668:case 35672:return T3;case 35669:case 35673:return E3;case 5125:return A3;case 36294:return R3;case 36295:return C3;case 36296:return P3;case 35678:case 36198:case 36298:case 36306:case 35682:return I3;case 35679:case 36299:case 36307:return L3;case 35680:case 36300:case 36308:case 36293:return D3;case 36289:case 36303:case 36311:case 36292:return k3}}function bx(e,t){e.seq.push(t),e.map[t.id]=t}function N3(e,t,i){let n=e.name,s=n.length;for(S0.lastIndex=0;;){let r=S0.exec(n),a=S0.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){bx(i,c===void 0?new E0(o,e,t):new A0(o,e,t));break}else{let d=i.map[o];d===void 0&&(d=new R0(o),bx(i,d)),i=d}}}function Sx(e,t,i){let n=e.createShader(t);return e.shaderSource(n,i),e.compileShader(n),n}function z3(e,t){let i=e.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,i.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${i[a]}`)}return n.join(`
`)}function B3(e){Ee._getMatrix(wx,Ee.workingColorSpace,e);let t=`mat3( ${wx.elements.map(i=>i.toFixed(4))} )`;switch(Ee.getTransfer(e)){case mc:return[t,"LinearTransferOETF"];case Ye:return[t,"sRGBTransferOETF"];default:return ee("WebGLProgram: Unsupported color space: ",e),[t,"LinearTransferOETF"]}}function Tx(e,t,i){let n=e.getShaderParameter(t,e.COMPILE_STATUS),r=(e.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return i.toUpperCase()+`

`+r+`

`+z3(e.getShaderSource(t),o)}else return r}function H3(e,t){let i=B3(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${i[1]}( vec4( ${i[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}function V3(e,t){let i=G3[t];return i===void 0?(ee("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+e+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+e+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}function W3(){Ee.getLuminanceCoefficients(dd);let e=dd.x.toFixed(4),t=dd.y.toFixed(4),i=dd.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${t}, ${i} );`,"	return dot( weights, rgb );","}"].join(`
`)}function q3(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter($c).join(`
`)}function $3(e){let t=[];for(let i in e){let n=e[i];n!==!1&&t.push("#define "+i+" "+n)}return t.join(`
`)}function X3(e,t){let i={},n=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=e.getActiveAttrib(t,s),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),i[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return i}function $c(e){return e!==""}function Ex(e,t){let i=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Ax(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}function C0(e){return e.replace(Y3,K3)}function K3(e,t){let i=_e[t];if(i===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return C0(i)}function Rx(e){return e.replace(Z3,J3)}function J3(e,t,i,n){let s="";for(let r=parseInt(t);r<parseInt(i);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Cx(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision==="highp"?t+=`
#define HIGH_PRECISION`:e.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:e.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Q3(e){return j3[e.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}function eT(e){return e.envMap===!1?"ENVMAP_MODE_REFLECTION":tT[e.envMapMode]||"ENVMAP_MODE_REFLECTION"}function nT(e){return e.envMap===!1?"ENVMAP_BLENDING_NONE":iT[e.combine]||"ENVMAP_BLENDING_NONE"}function sT(e,t,i,n){let s=e.getContext(),r=i.defines,a=i.vertexShader,o=i.fragmentShader,l=Q3(i),c=i.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",f=eT(i),d=nT(i),h=q3(i),u=$3(r),p=s.createProgram(),v,m,g=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(v=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,u].filter($c).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,u].filter($c).join(`
`),m.length>0&&(m+=`
`)):(v=[Cx(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,u,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+f:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+i.diffuseRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexNormals?"#define HAS_NORMAL":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+l:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter($c).join(`
`),m=[Cx(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,u,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+c:"",i.envMap?"#define "+f:"",i.envMap?"#define "+d:"",i.envMapPMREM?"#define ENVMAP_MAX_LOD "+i.envMapMaxLod+".0":"",i.envMapPMREM?"#define ENVMAP_SIZE "+i.envMapSize+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",i.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.retroreflection?"#define USE_RETROREFLECTION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor?"#define USE_COLOR":"",i.vertexAlphas||i.batchingColor?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+l:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==fr?"#define TONE_MAPPING":"",i.toneMapping!==fr?_e.tonemapping_pars_fragment:"",i.toneMapping!==fr?V3("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",_e.colorspace_pars_fragment,H3("linearToOutputTexel",i.outputColorSpace),W3(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter($c).join(`
`)),a=C0(a),a=Ex(a,i),a=Ax(a,i),o=C0(o),o=Ex(o,i),o=Ax(o,i),a=Rx(a),o=Rx(o),i.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,v=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",i.glslVersion===h0?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===h0?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let y=g+v+a,S=g+m+o,w=Sx(s,s.VERTEX_SHADER,y),M=Sx(s,s.FRAGMENT_SHADER,S);s.attachShader(p,w),s.attachShader(p,M),i.index0AttributeName!==void 0?s.bindAttribLocation(p,0,i.index0AttributeName):i.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function _(R){if(e.debug.checkShaderErrors){let k=s.getProgramInfoLog(p)||"",N=s.getShaderInfoLog(w)||"",L=s.getShaderInfoLog(M)||"",z=k.trim(),$=N.trim(),K=L.trim(),q=!0,nt=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(q=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(s,p,w,M);else{let Y=Tx(s,w,"vertex"),rt=Tx(s,M,"fragment");re("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+z+`
`+Y+`
`+rt)}else z!==""?ee("WebGLProgram: Program Info Log:",z):($===""||K==="")&&(nt=!1);nt&&(R.diagnostics={runnable:q,programLog:z,vertexShader:{log:$,prefix:v},fragmentShader:{log:K,prefix:m}})}s.deleteShader(w),s.deleteShader(M),x=new pl(s,p),b=X3(s,p)}let x;this.getUniforms=function(){return x===void 0&&_(this),x};let b;this.getAttributes=function(){return b===void 0&&_(this),b};let P=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(p,F3)),P},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=O3++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=w,this.fragmentShader=M,this}function aT(e){return e===ca||e===Vc||e===Wc}function oT(e,t,i,n,s,r){let a=new xc,o=new P0,l=new Set,c=[],f=new Map,d=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function u(x){return l.add(x),x===0?"uv":`uv${x}`}function p(x,b,P,R,k,N){let L=R.fog,z=k.geometry,$=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?R.environment:null,K=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,q=t.get(x.envMap||$,K),nt=h[x.type],Y=n.precision;x.precision!==null&&(Y=n.getMaxPrecision(x.precision),Y!==x.precision&&ee("WebGLProgram.getParameters:",x.precision,"not supported, using",Y,"instead."));let rt=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,Pt=rt!==void 0?rt.length:0,Nt=0;z.morphAttributes.position!==void 0&&(Nt=1),z.morphAttributes.normal!==void 0&&(Nt=2),z.morphAttributes.color!==void 0&&(Nt=3);let ue,j,Tt,Ft;if(nt){let Lt=mr[nt];ue=Lt.vertexShader,j=Lt.fragmentShader}else{ue=x.vertexShader,j=x.fragmentShader;let Lt=o.getVertexShaderStage(x),ye=o.getFragmentShaderStage(x);o.update(x,Lt,ye),Tt=Lt.id,Ft=ye.id}let Xt=e.getRenderTarget(),Rt=e.state.buffers.depth.getReversed(),ce=k.isInstancedMesh===!0,Ri=k.isBatchedMesh===!0,te=!!x.map,He=!!x.matcap,Qe=!!q,Ie=Qe&&q.isPMREMTexture===!0,dn=!!x.aoMap,Ci=!!x.lightMap,ls=!!x.bumpMap&&x.wireframe===!1,di=!!x.normalMap,Es=!!x.displacementMap,pn=!!x.emissiveMap,$n=!!x.metalnessMap,cs=!!x.roughnessMap,hs=x.anisotropy>0,F=x.clearcoat>0,us=x.diffuseRoughness>0,pi=x.dispersion>0,mi=x.retroreflectivity>0,Mt=x.iridescence>0,Ki=x.sheen>0,ne=x.transmission>0,fe=hs&&!!x.anisotropyMap,C=F&&!!x.clearcoatMap,T=F&&!!x.clearcoatNormalMap,H=F&&!!x.clearcoatRoughnessMap,ct=us&&!!x.diffuseRoughnessMap,st=Mt&&!!x.iridescenceMap,yt=Mt&&!!x.iridescenceThicknessMap,bt=Ki&&!!x.sheenColorMap,et=Ki&&!!x.sheenRoughnessMap,it=!!x.specularMap,_t=!!x.specularColorMap,Ot=!!x.specularIntensityMap,I=ne&&!!x.transmissionMap,Q=ne&&!!x.thicknessMap,ht=!!x.gradientMap,vt=!!x.alphaMap,Et=x.alphaTest>0,It=!!x.alphaHash,se=!!x.extensions,ut=fr;x.toneMapped&&(Xt===null||Xt.isXRRenderTarget===!0)&&(ut=e.toneMapping);let ve=Ie?q.isCompressedCubeTexture?q.image[0].mipmaps:q.mipmaps:null,Wt={shaderID:nt,shaderType:x.type,shaderName:x.name,vertexShader:ue,fragmentShader:j,defines:x.defines,customVertexShaderID:Tt,customFragmentShaderID:Ft,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:Y,batching:Ri,batchingColor:Ri&&k._colorsTexture!==null,instancing:ce,instancingColor:ce&&k.instanceColor!==null,instancingMorph:ce&&k.morphTexture!==null,outputColorSpace:Xt===null?e.outputColorSpace:Xt.isXRRenderTarget===!0?Xt.texture.colorSpace:Ee.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:te,matcap:He,envMap:Qe,envMapMode:Qe&&q.mapping,envMapPMREM:Ie,envMapMaxLod:Ie?ve.length-1:null,envMapSize:Ie?ve[0].width:null,aoMap:dn,lightMap:Ci,bumpMap:ls,normalMap:di,displacementMap:Es,emissiveMap:pn,normalMapObjectSpace:di&&x.normalMapType===Jv,normalMapTangentSpace:di&&x.normalMapType===i0,packedNormalMap:di&&x.normalMapType===i0&&aT(x.normalMap.format),metalnessMap:$n,roughnessMap:cs,anisotropy:hs,anisotropyMap:fe,clearcoat:F,clearcoatMap:C,clearcoatNormalMap:T,clearcoatRoughnessMap:H,diffuseRoughness:us,diffuseRoughnessMap:ct,dispersion:pi,retroreflection:mi,iridescence:Mt,iridescenceMap:st,iridescenceThicknessMap:yt,sheen:Ki,sheenColorMap:bt,sheenRoughnessMap:et,specularMap:it,specularColorMap:_t,specularIntensityMap:Ot,transmission:ne,transmissionMap:I,thicknessMap:Q,gradientMap:ht,opaque:x.transparent===!1&&x.blending===oa&&x.alphaToCoverage===!1,alphaMap:vt,alphaTest:Et,alphaHash:It,combine:x.combine,mapUv:te&&u(x.map.channel),aoMapUv:dn&&u(x.aoMap.channel),lightMapUv:Ci&&u(x.lightMap.channel),bumpMapUv:ls&&u(x.bumpMap.channel),normalMapUv:di&&u(x.normalMap.channel),displacementMapUv:Es&&u(x.displacementMap.channel),emissiveMapUv:pn&&u(x.emissiveMap.channel),metalnessMapUv:$n&&u(x.metalnessMap.channel),roughnessMapUv:cs&&u(x.roughnessMap.channel),anisotropyMapUv:fe&&u(x.anisotropyMap.channel),clearcoatMapUv:C&&u(x.clearcoatMap.channel),clearcoatNormalMapUv:T&&u(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:H&&u(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ct&&u(x.diffuseRoughnessMap.channel),iridescenceMapUv:st&&u(x.iridescenceMap.channel),iridescenceThicknessMapUv:yt&&u(x.iridescenceThicknessMap.channel),sheenColorMapUv:bt&&u(x.sheenColorMap.channel),sheenRoughnessMapUv:et&&u(x.sheenRoughnessMap.channel),specularMapUv:it&&u(x.specularMap.channel),specularColorMapUv:_t&&u(x.specularColorMap.channel),specularIntensityMapUv:Ot&&u(x.specularIntensityMap.channel),transmissionMapUv:I&&u(x.transmissionMap.channel),thicknessMapUv:Q&&u(x.thicknessMap.channel),alphaMapUv:vt&&u(x.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(di||hs),vertexNormals:!!z.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!z.attributes.uv&&(te||vt),fog:!!L,useFog:x.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||z.attributes.normal===void 0&&di===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:Rt,skinning:k.isSkinnedMesh===!0,hasPositionAttribute:z.attributes.position!==void 0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:Pt,morphTextureStride:Nt,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:N.filter(Lt=>Lt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:e.shadowMap.enabled&&P.length>0,shadowMapType:e.shadowMap.type,toneMapping:ut,decodeVideoTexture:te&&x.map.isVideoTexture===!0&&Ee.getTransfer(x.map.colorSpace)===Ye,decodeVideoTextureEmissive:pn&&x.emissiveMap.isVideoTexture===!0&&Ee.getTransfer(x.emissiveMap.colorSpace)===Ye,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===ii,flipSided:x.side===gi,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:se&&x.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(se&&x.extensions.multiDraw===!0||Ri)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Wt.vertexUv1s=l.has(1),Wt.vertexUv2s=l.has(2),Wt.vertexUv3s=l.has(3),l.clear(),Wt}function v(x){let b=[];if(x.shaderID?b.push(x.shaderID):(b.push(x.customVertexShaderID),b.push(x.customFragmentShaderID)),x.defines!==void 0)for(let P in x.defines)b.push(P),b.push(x.defines[P]);return x.isRawShaderMaterial===!1&&(m(b,x),g(b,x)),b.push(x.customProgramCacheKey),b.join()}function m(x,b){x.push(b.precision),x.push(b.outputColorSpace),x.push(b.envMapMode),x.push(b.envMapPMREM),x.push(b.envMapMaxLod),x.push(b.envMapSize),x.push(b.mapUv),x.push(b.alphaMapUv),x.push(b.lightMapUv),x.push(b.aoMapUv),x.push(b.bumpMapUv),x.push(b.normalMapUv),x.push(b.displacementMapUv),x.push(b.emissiveMapUv),x.push(b.metalnessMapUv),x.push(b.roughnessMapUv),x.push(b.anisotropyMapUv),x.push(b.clearcoatMapUv),x.push(b.clearcoatNormalMapUv),x.push(b.clearcoatRoughnessMapUv),x.push(b.diffuseRoughnessMapUv),x.push(b.iridescenceMapUv),x.push(b.iridescenceThicknessMapUv),x.push(b.sheenColorMapUv),x.push(b.sheenRoughnessMapUv),x.push(b.specularMapUv),x.push(b.specularColorMapUv),x.push(b.specularIntensityMapUv),x.push(b.transmissionMapUv),x.push(b.thicknessMapUv),x.push(b.combine),x.push(b.fogExp2),x.push(b.sizeAttenuation),x.push(b.morphTargetsCount),x.push(b.numSunLights),x.push(b.numDirLights),x.push(b.numPointLights),x.push(b.numSpotLights),x.push(b.numSpotLightMaps),x.push(b.numHemiLights),x.push(b.numRectAreaLights),x.push(b.numSunLightShadows),x.push(b.numDirLightShadows),x.push(b.numPointLightShadows),x.push(b.numSpotLightShadows),x.push(b.numSpotLightShadowsWithMaps),x.push(b.numLightProbeGrids),x.push(b.shadowMapType),x.push(b.toneMapping),x.push(b.numClippingPlanes),x.push(b.numClipIntersection),x.push(b.depthPacking)}function g(x,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function y(x){let b=h[x.type],P;if(b){let R=mr[b];P=hx.clone(R.uniforms)}else P=x.uniforms;return P}function S(x,b){let P=f.get(b);return P!==void 0?++P.usedTimes:(P=new sT(e,b,x,s),c.push(P),f.set(b,P)),P}function w(x){if(--x.usedTimes===0){let b=c.indexOf(x);c[b]=c[c.length-1],c.pop(),f.delete(x.cacheKey),x.destroy()}}function M(x){o.remove(x)}function _(){o.dispose()}return{getParameters:p,getProgramCacheKey:v,getUniforms:y,acquireProgram:S,releaseProgram:w,releaseShaderCache:M,programs:c,dispose:_}}function lT(){let e=new WeakMap;function t(a){return e.has(a)}function i(a){let o=e.get(a);return o===void 0&&(o={},e.set(a,o)),o}function n(a){e.delete(a)}function s(a,o,l){e.get(a)[o]=l}function r(){e=new WeakMap}return{has:t,get:i,remove:n,update:s,dispose:r}}function cT(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.material.id!==t.material.id?e.material.id-t.material.id:e.materialVariant!==t.materialVariant?e.materialVariant-t.materialVariant:e.z!==t.z?e.z-t.z:e.id-t.id}function Px(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.z!==t.z?t.z-e.z:e.id-t.id}function Ix(){let e=[],t=0,i=[],n=[],s=[];function r(){t=0,i.length=0,n.length=0,s.length=0}function a(h){let u=0;return h.isInstancedMesh&&(u+=2),h.isSkinnedMesh&&(u+=1),u}function o(h,u,p,v,m,g){let y=e[t];return y===void 0?(y={id:h.id,object:h,geometry:u,material:p,materialVariant:a(h),groupOrder:v,renderOrder:h.renderOrder,z:m,group:g},e[t]=y):(y.id=h.id,y.object=h,y.geometry=u,y.material=p,y.materialVariant=a(h),y.groupOrder=v,y.renderOrder=h.renderOrder,y.z=m,y.group=g),t++,y}function l(h,u,p,v,m,g,y){y.reversedDepth===!0&&(m=-m);let S=o(h,u,p,v,m,g);p.transmission>0?n.push(S):p.transparent===!0?s.push(S):i.push(S)}function c(h,u,p,v,m,g){let y=o(h,u,p,v,m,g);p.transmission>0?n.unshift(y):p.transparent===!0?s.unshift(y):i.unshift(y)}function f(h,u){i.length>1&&i.sort(h||cT),n.length>1&&n.sort(u||Px),s.length>1&&s.sort(u||Px)}function d(){for(let h=t,u=e.length;h<u;h++){let p=e[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:i,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:d,sort:f}}function hT(){let e=new WeakMap;function t(n,s){let r=e.get(n),a;return r===void 0?(a=new Ix,e.set(n,[a])):s>=r.length?(a=new Ix,r.push(a)):a=r[s],a}function i(){e=new WeakMap}return{get:t,dispose:i}}function uT(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let i;switch(t.type){case"SunLight":case"DirectionalLight":i={direction:new X,color:new Gt};break;case"SpotLight":i={position:new X,direction:new X,color:new Gt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new X,color:new Gt,distance:0,decay:0};break;case"HemisphereLight":i={direction:new X,skyColor:new Gt,groundColor:new Gt};break;case"RectAreaLight":i={color:new Gt,position:new X,halfWidth:new X,halfHeight:new X};break}return e[t.id]=i,i}}}function fT(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let i;switch(t.type){case"SunLight":case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[t.id]=i,i}}}function pT(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function mT(e){let t=new uT,i=fT(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new X,r=new de,a=new de;function o(c){let f=0,d=0,h=0,u=0,p=0,v=0,m=0,g=0,y=0,S=0,w=0,M=0,_=0,x=0,b=0,P=0;c.sort(pT);for(let k=0,N=c.length;k<N;k++){let L=c[k],z=L.color,$=L.intensity,K=L.distance,q=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===ca?q=L.shadow.map.texture:q=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)f+=z.r*$,d+=z.g*$,h+=z.b*$;else if(L.isSunLight){let nt=t.get(L);if(nt.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let Y=L.shadow,rt=i.get(L);rt.shadowIntensity=Y.intensity,rt.shadowBias=Y.bias,rt.shadowNormalBias=Y.normalBias,rt.shadowRadius=Y.radius,rt.shadowMapSize.copy(Y.mapSize).multiply(Y.getFrameExtents()),n.sunShadow[p]=rt,n.sunShadowMap[p]=q;let Pt=Y.getViewportCount();for(let Nt=0;Nt<Pt;Nt++)n.sunShadowMatrix[v+Nt]=Y.getMatrix(Nt),n.sunShadowCascade[v+Nt]=Y._cascadeData[Nt];v+=Pt,p++}n.sun[u]=nt,u++}else if(L.isDirectionalLight){let nt=t.get(L);if(nt.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let Y=L.shadow,rt=i.get(L);rt.shadowIntensity=Y.intensity,rt.shadowBias=Y.bias,rt.shadowNormalBias=Y.normalBias,rt.shadowRadius=Y.radius,rt.shadowMapSize=Y.mapSize,n.directionalShadow[m]=rt,n.directionalShadowMap[m]=q,n.directionalShadowMatrix[m]=L.shadow.matrix,M++}n.directional[m]=nt,m++}else if(L.isSpotLight){let nt=t.get(L);nt.position.setFromMatrixPosition(L.matrixWorld),nt.color.copy(z).multiplyScalar($),nt.distance=K,nt.coneCos=Math.cos(L.angle),nt.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),nt.decay=L.decay,n.spot[y]=nt;let Y=L.shadow;if(L.map&&(n.spotLightMap[b]=L.map,b++,Y.updateMatrices(L),L.castShadow&&P++),n.spotLightMatrix[y]=Y.matrix,L.castShadow){let rt=i.get(L);rt.shadowIntensity=Y.intensity,rt.shadowBias=Y.bias,rt.shadowNormalBias=Y.normalBias,rt.shadowRadius=Y.radius,rt.shadowMapSize=Y.mapSize,n.spotShadow[y]=rt,n.spotShadowMap[y]=q,x++}y++}else if(L.isRectAreaLight){let nt=t.get(L);nt.color.copy(z).multiplyScalar($),nt.halfWidth.set(L.width*.5,0,0),nt.halfHeight.set(0,L.height*.5,0),n.rectArea[S]=nt,S++}else if(L.isPointLight){let nt=t.get(L);if(nt.color.copy(L.color).multiplyScalar(L.intensity),nt.distance=L.distance,nt.decay=L.decay,L.castShadow){let Y=L.shadow,rt=i.get(L);rt.shadowIntensity=Y.intensity,rt.shadowBias=Y.bias,rt.shadowNormalBias=Y.normalBias,rt.shadowRadius=Y.radius,rt.shadowMapSize=Y.mapSize,rt.shadowCameraNear=Y.camera.near,rt.shadowCameraFar=Y.camera.far,n.pointShadow[g]=rt,n.pointShadowMap[g]=q,n.pointShadowMatrix[g]=L.shadow.matrix,_++}n.point[g]=nt,g++}else if(L.isHemisphereLight){let nt=t.get(L);nt.skyColor.copy(L.color).multiplyScalar($),nt.groundColor.copy(L.groundColor).multiplyScalar($),n.hemi[w]=nt,w++}}S>0&&(e.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Dt.LTC_FLOAT_1,n.rectAreaLTC2=Dt.LTC_FLOAT_2):(n.rectAreaLTC1=Dt.LTC_HALF_1,n.rectAreaLTC2=Dt.LTC_HALF_2)),n.ambient[0]=f,n.ambient[1]=d,n.ambient[2]=h;let R=n.hash;(R.sunLength!==u||R.directionalLength!==m||R.pointLength!==g||R.spotLength!==y||R.rectAreaLength!==S||R.hemiLength!==w||R.numSunShadows!==p||R.numDirectionalShadows!==M||R.numPointShadows!==_||R.numSpotShadows!==x||R.numSpotMaps!==b)&&(n.sun.length=u,n.directional.length=m,n.spot.length=y,n.rectArea.length=S,n.point.length=g,n.hemi.length=w,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.directionalShadowMatrix.length=M,n.pointShadow.length=_,n.pointShadowMap.length=_,n.pointShadowMatrix.length=_,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+b-P,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=P,R.sunLength=u,R.directionalLength=m,R.pointLength=g,R.spotLength=y,R.rectAreaLength=S,R.hemiLength=w,R.numSunShadows=p,R.numDirectionalShadows=M,R.numPointShadows=_,R.numSpotShadows=x,R.numSpotMaps=b,n.version=dT++)}function l(c,f){let d=0,h=0,u=0,p=0,v=0,m=0,g=f.matrixWorldInverse;for(let y=0,S=c.length;y<S;y++){let w=c[y];if(w.isSunLight){let M=n.sun[d];M.direction.setFromMatrixPosition(w.matrixWorld),M.direction.transformDirection(g),d++}else if(w.isDirectionalLight){let M=n.directional[h];M.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(g),h++}else if(w.isSpotLight){let M=n.spot[p];M.position.setFromMatrixPosition(w.matrixWorld),M.position.applyMatrix4(g),M.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(g),p++}else if(w.isRectAreaLight){let M=n.rectArea[v];M.position.setFromMatrixPosition(w.matrixWorld),M.position.applyMatrix4(g),a.identity(),r.copy(w.matrixWorld),r.premultiply(g),a.extractRotation(r),M.halfWidth.set(w.width*.5,0,0),M.halfHeight.set(0,w.height*.5,0),M.halfWidth.applyMatrix4(a),M.halfHeight.applyMatrix4(a),v++}else if(w.isPointLight){let M=n.point[u];M.position.setFromMatrixPosition(w.matrixWorld),M.position.applyMatrix4(g),u++}else if(w.isHemisphereLight){let M=n.hemi[m];M.direction.setFromMatrixPosition(w.matrixWorld),M.direction.transformDirection(g),m++}}}return{setup:o,setupView:l,state:n}}function Lx(e){let t=new mT(e),i=[],n=[],s=[];function r(d){f.camera=d,i.length=0,n.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):i.push(d)}function o(d){n.push(d)}function l(){t.setup(i),s.sort((d,h)=>d.priority-h.priority||d.id-h.id)}function c(d){t.setupView(i,d)}let f={lightsArray:i,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:f,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function gT(e){let t=new WeakMap;function i(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Lx(e),t.set(s,[o])):r>=a.length?(o=new Lx(e),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:i,dispose:n}}function MT(e,t,i){let n=new Xa,s=new ge,r=new ge,a=new Ae,o=new uf,l=new ff,c={},f=i.maxTextureSize,d={[ur]:gi,[gi]:ur,[ii]:ii},h=new ae({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ge},radius:{value:4}},vertexShader:vT,fragmentShader:xT}),u=h.clone();u.defines.HORIZONTAL_PASS=1;let p=new ei;p.setAttribute("position",new Oe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Jt(p,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=kc;let g=this.type;this.render=function(_,x,b){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||_.length===0)return;this.type===Cv&&(ee("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=kc);let P=e.getRenderTarget(),R=e.getActiveCubeFace(),k=e.getActiveMipmapLevel(),N=e.state;N.setBlending(Ka),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let L=g!==this.type;L&&x.traverse(function(z){z.material&&(Array.isArray(z.material)?z.material.forEach($=>$.needsUpdate=!0):z.material.needsUpdate=!0)});for(let z=0,$=_.length;z<$;z++){let K=_[z],q=K.shadow;if(q===void 0){ee("WebGLShadowMap:",K,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;s.copy(q.mapSize);let nt=q.getFrameExtents();s.multiply(nt),r.copy(q.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/nt.x),s.x=r.x*nt.x,q.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/nt.y),s.y=r.y*nt.y,q.mapSize.y=r.y));let Y=e.state.buffers.depth.getReversed();if(q.camera._reversedDepth=Y,q.map===null||L===!0){if(q.map!==null&&(q.map.depthTexture!==null&&(q.map.depthTexture.dispose(),q.map.depthTexture=null),q.map.dispose()),this.type===hl){if(K.isPointLight){ee("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}q.map=new cn(s.x,s.y,{format:ca,type:Fs,minFilter:mn,magFilter:mn,generateMipmaps:!1}),q.map.texture.name=K.name+".shadowMap",q.map.depthTexture=new Rr(s.x,s.y,On),q.map.depthTexture.name=K.name+".shadowMapDepth",q.map.depthTexture.format=or,q.map.depthTexture.compareFunction=null,q.map.depthTexture.minFilter=bi,q.map.depthTexture.magFilter=bi}else K.isPointLight?(q.map=new Xc(s.x),q.map.depthTexture=new Rc(s.x,Ns)):(q.map=new cn(s.x,s.y),q.map.depthTexture=new Rr(s.x,s.y,Ns)),q.map.depthTexture.name=K.name+".shadowMap",q.map.depthTexture.format=or,this.type===kc?(q.map.depthTexture.compareFunction=Y?o0:a0,q.map.depthTexture.minFilter=mn,q.map.depthTexture.magFilter=mn):(q.map.depthTexture.compareFunction=null,q.map.depthTexture.minFilter=bi,q.map.depthTexture.magFilter=bi);q.camera.updateProjectionMatrix()}q.map.isWebGLCubeRenderTarget!==!0&&(q.map.width!==s.x||q.map.height!==s.y)&&q.map.setSize(s.x,s.y);let rt=q.map.isWebGLCubeRenderTarget?6:q.getViewportCount();K.isPointLight!==!0&&q.updateMatrices(K,b);let Pt=(q.camera.layers.mask&4294967294)!==0?q.camera.layers:b.layers;for(let Nt=0;Nt<rt;Nt++){let ue=q.getCamera(Nt);if(K.isPointLight){let j=q.camera,Tt=q.matrix,Ft=K.distance||j.far;Ft!==j.far&&(j.far=Ft,j.updateProjectionMatrix()),qc.setFromMatrixPosition(K.matrixWorld),j.position.copy(qc),w0.copy(j.position),w0.add(yT[Nt]),j.up.copy(_T[Nt]),j.lookAt(w0),j.updateMatrixWorld(),Tt.makeTranslation(-qc.x,-qc.y,-qc.z),Dx.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),q._frustum.setFromProjectionMatrix(Dx,j.coordinateSystem,j.reversedDepth)}if(q.map.isWebGLCubeRenderTarget)e.setRenderTarget(q.map,Nt),e.clear();else{Nt===0&&(e.setRenderTarget(q.map),e.clear());let j=q.getViewport(Nt);a.set(r.x*j.x,r.y*j.y,r.x*j.z,r.y*j.w),N.viewport(a)}n=q.getFrustum(Nt),w(x,b,ue,K,Pt,this.type)}q.isPointLightShadow!==!0&&this.type===hl&&y(q,b),q.needsUpdate=!1}g=this.type,m.needsUpdate=!1,e.setRenderTarget(P,R,k)};function y(_,x){let b=t.update(v);h.defines.VSM_SAMPLES!==_.blurSamples&&(h.defines.VSM_SAMPLES=_.blurSamples,u.defines.VSM_SAMPLES=_.blurSamples,h.needsUpdate=!0,u.needsUpdate=!0),_.mapPass===null?_.mapPass=new cn(s.x,s.y,{format:ca,type:Fs}):(_.mapPass.width!==_.map.width||_.mapPass.height!==_.map.height)&&_.mapPass.setSize(_.map.width,_.map.height),h.uniforms.shadow_pass.value=_.map.depthTexture,h.uniforms.resolution.value.set(_.map.width,_.map.height),h.uniforms.radius.value=_.radius,e.setRenderTarget(_.mapPass),e.clear(),e.renderBufferDirect(x,null,b,h,v,null),u.uniforms.shadow_pass.value=_.mapPass.texture,u.uniforms.resolution.value.set(_.map.width,_.map.height),u.uniforms.radius.value=_.radius,e.setRenderTarget(_.map),e.clear(),e.renderBufferDirect(x,null,b,u,v,null)}function S(_,x,b,P){let R=null,k=b.isPointLight===!0?_.customDistanceMaterial:_.customDepthMaterial;if(k!==void 0)R=k;else if(R=b.isPointLight===!0?l:o,e.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let N=R.uuid,L=x.uuid,z=c[N];z===void 0&&(z={},c[N]=z);let $=z[L];$===void 0&&($=R.clone(),z[L]=$,x.addEventListener("dispose",M)),R=$}if(R.visible=x.visible,R.wireframe=x.wireframe,P===hl?R.side=x.shadowSide!==null?x.shadowSide:x.side:R.side=x.shadowSide!==null?x.shadowSide:d[x.side],R.alphaMap=x.alphaMap,R.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,R.map=x.map,R.clipShadows=x.clipShadows,R.clippingPlanes=x.clippingPlanes,R.clipIntersection=x.clipIntersection,R.displacementMap=x.displacementMap,R.displacementScale=x.displacementScale,R.displacementBias=x.displacementBias,R.wireframeLinewidth=x.wireframeLinewidth,R.linewidth=x.linewidth,b.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let N=e.properties.get(R);N.light=b}return R}function w(_,x,b,P,R,k){if(_.visible===!1)return;if(_.layers.test(R)&&(_.isMesh||_.isLine||_.isPoints)&&(_.castShadow||_.receiveShadow&&k===hl)&&(!_.frustumCulled||_.intersectsFrustum(n))){_.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,_.matrixWorld);let z=t.update(_),$=_.material;if(Array.isArray($)){let K=z.groups;for(let q=0,nt=K.length;q<nt;q++){let Y=K[q],rt=$[Y.materialIndex];if(rt&&rt.visible){let Pt=S(_,rt,P,k);_.onBeforeShadow(e,_,x,b,z,Pt,Y),e.renderBufferDirect(b,null,z,Pt,_,Y),_.onAfterShadow(e,_,x,b,z,Pt,Y)}}}else if($.visible){let K=S(_,$,P,k);_.onBeforeShadow(e,_,x,b,z,K,null),e.renderBufferDirect(b,null,z,K,_,null),_.onAfterShadow(e,_,x,b,z,K,null)}}let L=_.children;for(let z=0,$=L.length;z<$;z++)w(L[z],x,b,P,R,k)}function M(_){_.target.removeEventListener("dispose",M);for(let b in c){let P=c[b],R=_.target.uuid;R in P&&(P[R].dispose(),delete P[R])}}}function bT(e,t){function i(){let I=!1,Q=new Ae,ht=null,vt=new Ae(0,0,0,0);return{setMask:function(Et){ht!==Et&&!I&&(e.colorMask(Et,Et,Et,Et),ht=Et)},setLocked:function(Et){I=Et},setClear:function(Et,It,se,ut,ve){ve===!0&&(Et*=ut,It*=ut,se*=ut),Q.set(Et,It,se,ut),vt.equals(Q)===!1&&(e.clearColor(Et,It,se,ut),vt.copy(Q))},reset:function(){I=!1,ht=null,vt.set(-1,0,0,0)}}}function n(){let I=!1,Q=!1,ht=null,vt=null,Et=null;return{setReversed:function(It){if(Q!==It){let se=t.get("EXT_clip_control");It?se.clipControlEXT(se.LOWER_LEFT_EXT,se.ZERO_TO_ONE_EXT):se.clipControlEXT(se.LOWER_LEFT_EXT,se.NEGATIVE_ONE_TO_ONE_EXT),Q=It;let ut=Et;Et=null,this.setClear(ut)}},getReversed:function(){return Q},setTest:function(It){It?Rt(e.DEPTH_TEST):ce(e.DEPTH_TEST)},setMask:function(It){ht!==It&&!I&&(e.depthMask(It),ht=It)},setFunc:function(It){if(Q&&(It=lx[It]),vt!==It){switch(It){case Ku:e.depthFunc(e.NEVER);break;case Zu:e.depthFunc(e.ALWAYS);break;case Ju:e.depthFunc(e.LESS);break;case Qo:e.depthFunc(e.LEQUAL);break;case ju:e.depthFunc(e.EQUAL);break;case Qu:e.depthFunc(e.GEQUAL);break;case tf:e.depthFunc(e.GREATER);break;case ef:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}vt=It}},setLocked:function(It){I=It},setClear:function(It){Et!==It&&(Et=It,Q&&(It=1-It),e.clearDepth(It))},reset:function(){I=!1,ht=null,vt=null,Et=null,Q=!1}}}function s(){let I=!1,Q=null,ht=null,vt=null,Et=null,It=null,se=null,ut=null,ve=null;return{setTest:function(Wt){I||(Wt?Rt(e.STENCIL_TEST):ce(e.STENCIL_TEST))},setMask:function(Wt){Q!==Wt&&!I&&(e.stencilMask(Wt),Q=Wt)},setFunc:function(Wt,Lt,ye){(ht!==Wt||vt!==Lt||Et!==ye)&&(e.stencilFunc(Wt,Lt,ye),ht=Wt,vt=Lt,Et=ye)},setOp:function(Wt,Lt,ye){(It!==Wt||se!==Lt||ut!==ye)&&(e.stencilOp(Wt,Lt,ye),It=Wt,se=Lt,ut=ye)},setLocked:function(Wt){I=Wt},setClear:function(Wt){ve!==Wt&&(e.clearStencil(Wt),ve=Wt)},reset:function(){I=!1,Q=null,ht=null,vt=null,Et=null,It=null,se=null,ut=null,ve=null}}}let r=new i,a=new n,o=new s,l={},c=new WeakMap,f={},d={},h={},u=new WeakMap,p=[],v=null,m=!1,g=null,y=null,S=null,w=null,M=null,_=null,x=null,b=new Gt(0,0,0),P=0,R=!1,k=null,N=null,L=null,z=null,$=null,K=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),q=!1,nt=0,Y=e.getParameter(e.VERSION);Y.indexOf("WebGL")!==-1?(nt=parseFloat(/^WebGL (\d)/.exec(Y)[1]),q=nt>=1):Y.indexOf("OpenGL ES")!==-1&&(nt=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),q=nt>=2);let rt=null,Pt={},Nt=e.getParameter(e.SCISSOR_BOX),ue=e.getParameter(e.VIEWPORT),j=new Ae().fromArray(Nt),Tt=new Ae().fromArray(ue);function Ft(I,Q,ht,vt){let Et=new Uint8Array(4),It=e.createTexture();e.bindTexture(I,It),e.texParameteri(I,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(I,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let se=0;se<ht;se++)I===e.TEXTURE_3D||I===e.TEXTURE_2D_ARRAY?e.texImage3D(Q,0,e.RGBA,1,1,vt,0,e.RGBA,e.UNSIGNED_BYTE,Et):e.texImage2D(Q+se,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,Et);return It}let Xt={};Xt[e.TEXTURE_2D]=Ft(e.TEXTURE_2D,e.TEXTURE_2D,1),Xt[e.TEXTURE_CUBE_MAP]=Ft(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),Xt[e.TEXTURE_2D_ARRAY]=Ft(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),Xt[e.TEXTURE_3D]=Ft(e.TEXTURE_3D,e.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Rt(e.DEPTH_TEST),a.setFunc(Qo),di(!1),Es(Nm),Rt(e.CULL_FACE),Ci(Ka);function Rt(I){f[I]!==!0&&(e.enable(I),f[I]=!0)}function ce(I){f[I]!==!1&&(e.disable(I),f[I]=!1)}function Ri(I,Q){return I===e.FRAMEBUFFER?h[e.DRAW_FRAMEBUFFER]===Q&&h[e.READ_FRAMEBUFFER]===Q?!1:(e.bindFramebuffer(e.FRAMEBUFFER,Q),h[e.DRAW_FRAMEBUFFER]=Q,h[e.READ_FRAMEBUFFER]=Q,!0):h[I]===Q?!1:(e.bindFramebuffer(I,Q),h[I]=Q,!0)}function te(I){return I===e.FRAMEBUFFER&&(I=e.DRAW_FRAMEBUFFER),h[I]||null}function He(I,Q){let ht=p,vt=!1;if(I){ht=u.get(Q),ht===void 0&&(ht=[],u.set(Q,ht));let Et=I.textures;if(ht.length!==Et.length||ht[0]!==e.COLOR_ATTACHMENT0){for(let It=0,se=Et.length;It<se;It++)ht[It]=e.COLOR_ATTACHMENT0+It;ht.length=Et.length,vt=!0}}else ht[0]!==e.BACK&&(ht[0]=e.BACK,vt=!0);vt&&e.drawBuffers(ht)}function Qe(I){return v!==I?(e.useProgram(I),v=I,!0):!1}let Ie={[Cr]:e.FUNC_ADD,[Pv]:e.FUNC_SUBTRACT,[Iv]:e.FUNC_REVERSE_SUBTRACT};Ie[Lv]=e.MIN,Ie[Dv]=e.MAX;let dn={[kv]:e.ZERO,[Nc]:e.ONE,[Uv]:e.SRC_COLOR,[zm]:e.SRC_ALPHA,[Hv]:e.SRC_ALPHA_SATURATE,[zv]:e.DST_COLOR,[Fv]:e.DST_ALPHA,[Nv]:e.ONE_MINUS_SRC_COLOR,[ul]:e.ONE_MINUS_SRC_ALPHA,[Bv]:e.ONE_MINUS_DST_COLOR,[Ov]:e.ONE_MINUS_DST_ALPHA,[Gv]:e.CONSTANT_COLOR,[Vv]:e.ONE_MINUS_CONSTANT_COLOR,[Wv]:e.CONSTANT_ALPHA,[qv]:e.ONE_MINUS_CONSTANT_ALPHA};function Ci(I,Q,ht,vt,Et,It,se,ut,ve,Wt){if(I===Ka){m===!0&&(ce(e.BLEND),m=!1);return}if(m===!1&&(Rt(e.BLEND),m=!0),I!==Tf){if(I!==g||Wt!==R){if((y!==Cr||M!==Cr)&&(e.blendEquation(e.FUNC_ADD),y=Cr,M=Cr),Wt)switch(I){case oa:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Uc:e.blendFunc(e.ONE,e.ONE);break;case Fm:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case Om:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:re("WebGLState: Invalid blending: ",I);break}else switch(I){case oa:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Uc:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case Fm:re("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Om:re("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:re("WebGLState: Invalid blending: ",I);break}S=null,w=null,_=null,x=null,b.set(0,0,0),P=0,g=I,R=Wt}return}Et=Et||Q,It=It||ht,se=se||vt,(Q!==y||Et!==M)&&(e.blendEquationSeparate(Ie[Q],Ie[Et]),y=Q,M=Et),(ht!==S||vt!==w||It!==_||se!==x)&&(e.blendFuncSeparate(dn[ht],dn[vt],dn[It],dn[se]),S=ht,w=vt,_=It,x=se),(ut.equals(b)===!1||ve!==P)&&(e.blendColor(ut.r,ut.g,ut.b,ve),b.copy(ut),P=ve),g=I,R=!1}function ls(I,Q){I.side===ii?ce(e.CULL_FACE):Rt(e.CULL_FACE);let ht=I.side===gi;Q&&(ht=!ht),di(ht),I.blending===oa&&I.transparent===!1?Ci(Ka):Ci(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),a.setFunc(I.depthFunc),a.setTest(I.depthTest),a.setMask(I.depthWrite),r.setMask(I.colorWrite);let vt=I.stencilWrite;o.setTest(vt),vt&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),$n(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?Rt(e.SAMPLE_ALPHA_TO_COVERAGE):ce(e.SAMPLE_ALPHA_TO_COVERAGE)}function di(I){k!==I&&(I?e.frontFace(e.CW):e.frontFace(e.CCW),k=I)}function Es(I){I!==Av?(Rt(e.CULL_FACE),I!==N&&(I===Nm?e.cullFace(e.BACK):I===Rv?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):ce(e.CULL_FACE),N=I}function pn(I){I!==L&&(q&&e.lineWidth(I),L=I)}function $n(I,Q,ht){I?(Rt(e.POLYGON_OFFSET_FILL),(z!==Q||$!==ht)&&(z=Q,$=ht,a.getReversed()&&(Q=-Q,ht=-ht),e.polygonOffset(Q,ht))):ce(e.POLYGON_OFFSET_FILL)}function cs(I){I?Rt(e.SCISSOR_TEST):ce(e.SCISSOR_TEST)}function hs(I){I===void 0&&(I=e.TEXTURE0+K-1),rt!==I&&(e.activeTexture(I),rt=I)}function F(I,Q,ht){ht===void 0&&(rt===null?ht=e.TEXTURE0+K-1:ht=rt);let vt=Pt[ht];vt===void 0&&(vt={type:void 0,texture:void 0},Pt[ht]=vt),(vt.type!==I||vt.texture!==Q)&&(rt!==ht&&(e.activeTexture(ht),rt=ht),e.bindTexture(I,Q||Xt[I]),vt.type=I,vt.texture=Q)}function us(){let I=Pt[rt];I!==void 0&&I.type!==void 0&&(e.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function pi(){try{e.compressedTexImage2D(...arguments)}catch(I){re("WebGLState:",I)}}function mi(){try{e.compressedTexImage3D(...arguments)}catch(I){re("WebGLState:",I)}}function Mt(){try{e.texSubImage2D(...arguments)}catch(I){re("WebGLState:",I)}}function Ki(){try{e.texSubImage3D(...arguments)}catch(I){re("WebGLState:",I)}}function ne(){try{e.compressedTexSubImage2D(...arguments)}catch(I){re("WebGLState:",I)}}function fe(){try{e.compressedTexSubImage3D(...arguments)}catch(I){re("WebGLState:",I)}}function C(){try{e.texStorage2D(...arguments)}catch(I){re("WebGLState:",I)}}function T(){try{e.texStorage3D(...arguments)}catch(I){re("WebGLState:",I)}}function H(){try{e.texImage2D(...arguments)}catch(I){re("WebGLState:",I)}}function ct(){try{e.texImage3D(...arguments)}catch(I){re("WebGLState:",I)}}function st(I){return d[I]!==void 0?d[I]:e.getParameter(I)}function yt(I,Q){d[I]!==Q&&(e.pixelStorei(I,Q),d[I]=Q)}function bt(I){j.equals(I)===!1&&(e.scissor(I.x,I.y,I.z,I.w),j.copy(I))}function et(I){Tt.equals(I)===!1&&(e.viewport(I.x,I.y,I.z,I.w),Tt.copy(I))}function it(I,Q){let ht=c.get(Q);ht===void 0&&(ht=new WeakMap,c.set(Q,ht));let vt=ht.get(I);vt===void 0&&(vt=e.getUniformBlockIndex(Q,I.name),e.uniformBlockBinding(Q,vt,vt),ht.set(I,vt))}function _t(I,Q,ht){let Et=c.get(Q).get(I);l[Et]!==ht&&(e.bindBufferBase(e.UNIFORM_BUFFER,Et,ht),l[Et]=ht)}function Ot(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),a.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),f={},d={},rt=null,Pt={},h={},l={},u=new WeakMap,p=[],v=null,m=!1,g=null,y=null,S=null,w=null,M=null,_=null,x=null,b=new Gt(0,0,0),P=0,R=!1,k=null,N=null,L=null,z=null,$=null,j.set(0,0,e.canvas.width,e.canvas.height),Tt.set(0,0,e.canvas.width,e.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Rt,disable:ce,bindFramebuffer:Ri,getBoundFramebuffer:te,drawBuffers:He,useProgram:Qe,setBlending:Ci,setMaterial:ls,setFlipSided:di,setCullFace:Es,setLineWidth:pn,setPolygonOffset:$n,setScissorTest:cs,activeTexture:hs,bindTexture:F,unbindTexture:us,compressedTexImage2D:pi,compressedTexImage3D:mi,texImage2D:H,texImage3D:ct,pixelStorei:yt,getParameter:st,updateUBOMapping:it,uniformBlockBinding:_t,texStorage2D:C,texStorage3D:T,texSubImage2D:Mt,texSubImage3D:Ki,compressedTexSubImage2D:ne,compressedTexSubImage3D:fe,scissor:bt,viewport:et,reset:Ot}}function ST(e,t,i,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ge,f=new WeakMap,d=new Set,h,u=new WeakMap,p=new Set,v=new FinalizationRegistry(C=>p.delete(C)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,T){return m?new OffscreenCanvas(C,T):tl("canvas")}function y(C,T,H){let ct=1,st=fe(C);if((st.width>H||st.height>H)&&(ct=H/Math.max(st.width,st.height)),ct<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let yt=Math.floor(ct*st.width),bt=Math.floor(ct*st.height);h===void 0&&(h=g(yt,bt));let et=T?g(yt,bt):h;return et.width=yt,et.height=bt,et.getContext("2d").drawImage(C,0,0,yt,bt),ee("WebGLRenderer: Texture has been resized from ("+st.width+"x"+st.height+") to ("+yt+"x"+bt+")."),et}else return"data"in C&&ee("WebGLRenderer: Image in DataTexture is too big ("+st.width+"x"+st.height+")."),C;return C}function S(C){return C.type===On&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:C.generateMipmaps}function w(C){e.generateMipmap(C)}function M(C){return C.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?e.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function _(C,T,H,ct,st,yt=!1){if(C!==null){if(e[C]!==void 0)return e[C];ee("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let bt;ct&&(bt=t.get("EXT_texture_norm16"),bt||ee("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let et=T;if(T===e.RED&&(H===e.FLOAT&&(et=e.R32F),H===e.HALF_FLOAT&&(et=e.R16F),H===e.UNSIGNED_BYTE&&(et=e.R8),H===e.UNSIGNED_SHORT&&bt&&(et=bt.R16_EXT),H===e.SHORT&&bt&&(et=bt.R16_SNORM_EXT)),T===e.RED_INTEGER&&(H===e.UNSIGNED_BYTE&&(et=e.R8UI),H===e.UNSIGNED_SHORT&&(et=e.R16UI),H===e.UNSIGNED_INT&&(et=e.R32UI),H===e.BYTE&&(et=e.R8I),H===e.SHORT&&(et=e.R16I),H===e.INT&&(et=e.R32I)),T===e.RG&&(H===e.FLOAT&&(et=e.RG32F),H===e.HALF_FLOAT&&(et=e.RG16F),H===e.UNSIGNED_BYTE&&(et=e.RG8),H===e.UNSIGNED_SHORT&&bt&&(et=bt.RG16_EXT),H===e.SHORT&&bt&&(et=bt.RG16_SNORM_EXT)),T===e.RG_INTEGER&&(H===e.UNSIGNED_BYTE&&(et=e.RG8UI),H===e.UNSIGNED_SHORT&&(et=e.RG16UI),H===e.UNSIGNED_INT&&(et=e.RG32UI),H===e.BYTE&&(et=e.RG8I),H===e.SHORT&&(et=e.RG16I),H===e.INT&&(et=e.RG32I)),T===e.RGB_INTEGER&&(H===e.UNSIGNED_BYTE&&(et=e.RGB8UI),H===e.UNSIGNED_SHORT&&(et=e.RGB16UI),H===e.UNSIGNED_INT&&(et=e.RGB32UI),H===e.BYTE&&(et=e.RGB8I),H===e.SHORT&&(et=e.RGB16I),H===e.INT&&(et=e.RGB32I)),T===e.RGBA_INTEGER&&(H===e.UNSIGNED_BYTE&&(et=e.RGBA8UI),H===e.UNSIGNED_SHORT&&(et=e.RGBA16UI),H===e.UNSIGNED_INT&&(et=e.RGBA32UI),H===e.BYTE&&(et=e.RGBA8I),H===e.SHORT&&(et=e.RGBA16I),H===e.INT&&(et=e.RGBA32I)),T===e.RGB&&(H===e.UNSIGNED_SHORT&&bt&&(et=bt.RGB16_EXT),H===e.SHORT&&bt&&(et=bt.RGB16_SNORM_EXT),H===e.UNSIGNED_INT_5_9_9_9_REV&&(et=e.RGB9_E5),H===e.UNSIGNED_INT_10F_11F_11F_REV&&(et=e.R11F_G11F_B10F)),T===e.RGBA){let it=yt?mc:Ee.getTransfer(st);H===e.FLOAT&&(et=e.RGBA32F),H===e.HALF_FLOAT&&(et=e.RGBA16F),H===e.UNSIGNED_BYTE&&(et=it===Ye?e.SRGB8_ALPHA8:e.RGBA8),H===e.UNSIGNED_SHORT&&bt&&(et=bt.RGBA16_EXT),H===e.SHORT&&bt&&(et=bt.RGBA16_SNORM_EXT),H===e.UNSIGNED_SHORT_4_4_4_4&&(et=e.RGBA4),H===e.UNSIGNED_SHORT_5_5_5_1&&(et=e.RGB5_A1)}return(et===e.R16F||et===e.R32F||et===e.RG16F||et===e.RG32F||et===e.RGBA16F||et===e.RGBA32F)&&t.get("EXT_color_buffer_float"),et}function x(C,T){let H;return C?T===null||T===Ns||T===Za?H=e.DEPTH24_STENCIL8:T===On?H=e.DEPTH32F_STENCIL8:T===fl&&(H=e.DEPTH24_STENCIL8,ee("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Ns||T===Za?H=e.DEPTH_COMPONENT24:T===On?H=e.DEPTH_COMPONENT32F:T===fl&&(H=e.DEPTH_COMPONENT16),H}function b(C,T){return S(C)===!0||C.isFramebufferTexture&&C.minFilter!==bi&&C.minFilter!==mn?Math.log2(Math.max(T.width,T.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?T.mipmaps.length:1}function P(C){let T=new WeakRef(C);n.get(C).__ref=T,p.add(T),v.register(C,T,T)}function R(C){let T=n.get(C).__ref;T!==void 0&&(p.delete(T),v.unregister(T))}function k(C){L(C.target)}function N(C){z(C.target)}function L(C){C.removeEventListener("dispose",k),R(C),K(C),C.isVideoTexture&&f.delete(C),C.isHTMLTexture&&d.delete(C)}function z(C){C.removeEventListener("dispose",N),R(C),nt(C)}function $(){for(let C of p){let T=C.deref();T!==void 0&&(T.isRenderTarget===!0?z(T):L(T))}p.clear(),d.clear()}function K(C){let T=n.get(C);if(T.__webglInit===void 0)return;let H=C.source,ct=u.get(H);if(ct){let st=ct[T.__cacheKey];st.usedTimes--,st.usedTimes===0&&q(C),Object.keys(ct).length===0&&u.delete(H)}n.remove(C)}function q(C){let T=n.get(C);e.deleteTexture(T.__webglTexture);let H=C.source,ct=u.get(H);delete ct[T.__cacheKey],a.memory.textures--}function nt(C){let T=n.get(C);T.__depthDisposeCallback&&T.__depthDisposeCallback();let H=C.depthTexture;if(H&&H.renderTarget===C&&L(H),C.isWebGLCubeRenderTarget)for(let st=0;st<6;st++){if(Array.isArray(T.__webglFramebuffer[st]))for(let yt=0;yt<T.__webglFramebuffer[st].length;yt++)e.deleteFramebuffer(T.__webglFramebuffer[st][yt]);else e.deleteFramebuffer(T.__webglFramebuffer[st]);T.__webglDepthbuffer&&e.deleteRenderbuffer(T.__webglDepthbuffer[st])}else{if(Array.isArray(T.__webglFramebuffer))for(let st=0;st<T.__webglFramebuffer.length;st++)e.deleteFramebuffer(T.__webglFramebuffer[st]);else e.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&e.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&e.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let st=0;st<T.__webglColorRenderbuffer.length;st++)T.__webglColorRenderbuffer[st]&&e.deleteRenderbuffer(T.__webglColorRenderbuffer[st]);T.__webglDepthRenderbuffer&&e.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let ct=C.textures;for(let st=0,yt=ct.length;st<yt;st++){let bt=n.get(ct[st]);bt.__webglTexture&&(e.deleteTexture(bt.__webglTexture),a.memory.textures--),n.remove(ct[st])}n.remove(C)}let Y=0;function rt(){Y=0}function Pt(){return Y}function Nt(C){Y=C}function ue(){let C=Y;return C>=s.maxTextures&&ee("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),Y+=1,C}function j(C){let T=[];return T.push(C.wrapS),T.push(C.wrapT),T.push(C.wrapR||0),T.push(C.magFilter),T.push(C.minFilter),T.push(C.anisotropy),T.push(C.internalFormat),T.push(C.format),T.push(C.type),T.push(C.generateMipmaps),T.push(C.mipmapsAutoUpdate),T.push(C.premultiplyAlpha),T.push(C.flipY),T.push(C.unpackAlignment),T.push(C.colorSpace),T.join()}function Tt(C,T){let H=n.get(C);if(C.isVideoTexture&&Ki(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&H.__version!==C.version){let ct=C.image;if(ct===null)ee("WebGLRenderer: Texture marked for update but no image data found.");else if(ct.complete===!1)ee("WebGLRenderer: Texture marked for update but image is incomplete");else{Ci(H,C,T);return}}else C.isExternalTexture&&(H.__webglTexture=C.sourceTexture?C.sourceTexture:null);i.bindTexture(e.TEXTURE_2D,H.__webglTexture,e.TEXTURE0+T)}function Ft(C,T){let H=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&H.__version!==C.version){Ci(H,C,T);return}else C.isExternalTexture&&(H.__webglTexture=C.sourceTexture?C.sourceTexture:null);i.bindTexture(e.TEXTURE_2D_ARRAY,H.__webglTexture,e.TEXTURE0+T)}function Xt(C,T){let H=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&H.__version!==C.version){Ci(H,C,T);return}i.bindTexture(e.TEXTURE_3D,H.__webglTexture,e.TEXTURE0+T)}function Rt(C,T){let H=n.get(C);if(C.version>0&&H.__version!==C.version){ls(H,C,T);return}i.bindTexture(e.TEXTURE_CUBE_MAP,H.__webglTexture,e.TEXTURE0+T)}let ce={[ea]:e.REPEAT,[rr]:e.CLAMP_TO_EDGE,[nf]:e.MIRRORED_REPEAT},Ri={[bi]:e.NEAREST,[Ef]:e.NEAREST_MIPMAP_NEAREST,[Km]:e.NEAREST_MIPMAP_LINEAR,[mn]:e.LINEAR,[Kv]:e.LINEAR_MIPMAP_NEAREST,[ps]:e.LINEAR_MIPMAP_LINEAR},te={[Qv]:e.NEVER,[l0]:e.ALWAYS,[tx]:e.LESS,[a0]:e.LEQUAL,[ex]:e.EQUAL,[o0]:e.GEQUAL,[ix]:e.GREATER,[nx]:e.NOTEQUAL};function He(C,T){let H=T.magFilter,ct=T.minFilter;if(T.type===On&&T.format!==or&&T.format!==dr&&t.has("OES_texture_float_linear")===!1&&((H!==bi||ct!==bi&&ct!==Ef)&&ar("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),H=bi,ct=ct!==bi&&ct!==mn&&T.mipmaps.length>0?Ef:bi),e.texParameteri(C,e.TEXTURE_WRAP_S,ce[T.wrapS]),e.texParameteri(C,e.TEXTURE_WRAP_T,ce[T.wrapT]),(C===e.TEXTURE_3D||C===e.TEXTURE_2D_ARRAY)&&e.texParameteri(C,e.TEXTURE_WRAP_R,ce[T.wrapR]),e.texParameteri(C,e.TEXTURE_MAG_FILTER,Ri[H]),e.texParameteri(C,e.TEXTURE_MIN_FILTER,Ri[ct]),T.compareFunction&&(e.texParameteri(C,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(C,e.TEXTURE_COMPARE_FUNC,te[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===bi||T.minFilter!==Km&&T.minFilter!==ps||T.type===On&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let st=t.get("EXT_texture_filter_anisotropic");e.texParameterf(C,st.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function Qe(C,T){let H=!1;C.__webglInit===void 0&&(C.__webglInit=!0,T.addEventListener("dispose",k),P(T));let ct=T.source,st=u.get(ct);st===void 0&&(st={},u.set(ct,st));let yt=j(T);if(yt!==C.__cacheKey){st[yt]===void 0&&(st[yt]={texture:e.createTexture(),usedTimes:0},a.memory.textures++,H=!0),st[yt].usedTimes++;let bt=st[C.__cacheKey];bt!==void 0&&(st[C.__cacheKey].usedTimes--,bt.usedTimes===0&&q(T)),C.__cacheKey=yt,C.__webglTexture=st[yt].texture}return H}function Ie(C,T,H){return Math.floor(Math.floor(C/H)/T)}function dn(C,T,H,ct){let yt=C.updateRanges;if(yt.length===0)i.texSubImage2D(e.TEXTURE_2D,0,0,0,T.width,T.height,H,ct,T.data);else{yt.sort((Ot,I)=>Ot.start-I.start);let bt=0;for(let Ot=1;Ot<yt.length;Ot++){let I=yt[bt],Q=yt[Ot],ht=I.start+I.count,vt=Ie(Q.start,T.width,4),Et=Ie(I.start,T.width,4);Q.start<=ht+1&&vt===Et&&Ie(Q.start+Q.count-1,T.width,4)===vt?I.count=Math.max(I.count,Q.start+Q.count-I.start):(++bt,yt[bt]=Q)}yt.length=bt+1;let et=i.getParameter(e.UNPACK_ROW_LENGTH),it=i.getParameter(e.UNPACK_SKIP_PIXELS),_t=i.getParameter(e.UNPACK_SKIP_ROWS);i.pixelStorei(e.UNPACK_ROW_LENGTH,T.width);for(let Ot=0,I=yt.length;Ot<I;Ot++){let Q=yt[Ot],ht=Math.floor(Q.start/4),vt=Math.ceil(Q.count/4),Et=ht%T.width,It=Math.floor(ht/T.width),se=vt,ut=1;i.pixelStorei(e.UNPACK_SKIP_PIXELS,Et),i.pixelStorei(e.UNPACK_SKIP_ROWS,It),i.texSubImage2D(e.TEXTURE_2D,0,Et,It,se,ut,H,ct,T.data)}C.clearUpdateRanges(),i.pixelStorei(e.UNPACK_ROW_LENGTH,et),i.pixelStorei(e.UNPACK_SKIP_PIXELS,it),i.pixelStorei(e.UNPACK_SKIP_ROWS,_t)}}function Ci(C,T,H){let ct=e.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(ct=e.TEXTURE_2D_ARRAY),T.isData3DTexture&&(ct=e.TEXTURE_3D);let st=Qe(C,T),yt=T.source;i.bindTexture(ct,C.__webglTexture,e.TEXTURE0+H);let bt=n.get(yt);if(yt.version!==bt.__version||st===!0){if(i.activeTexture(e.TEXTURE0+H),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let ut=Ee.getPrimaries(Ee.workingColorSpace),ve=T.colorSpace===Ln?null:Ee.getPrimaries(T.colorSpace),Wt=T.colorSpace===Ln||ut===ve?e.NONE:e.BROWSER_DEFAULT_WEBGL;i.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Wt)}i.pixelStorei(e.UNPACK_ALIGNMENT,T.unpackAlignment);let it=y(T.image,!1,s.maxTextureSize);it=ne(T,it);let _t=r.convert(T.format,T.colorSpace),Ot=r.convert(T.type),I=_(T.internalFormat,_t,Ot,T.normalized,T.colorSpace,T.isVideoTexture);He(ct,T);let Q,ht=T.mipmaps,vt=T.isVideoTexture!==!0,Et=bt.__version===void 0||st===!0,It=yt.dataReady,se=b(T,it);if(T.isDepthTexture)I=x(T.format===dr,T.type),Et&&(vt?i.texStorage2D(e.TEXTURE_2D,1,I,it.width,it.height):i.texImage2D(e.TEXTURE_2D,0,I,it.width,it.height,0,_t,Ot,null));else if(T.isDataTexture)if(ht.length>0){vt&&Et&&i.texStorage2D(e.TEXTURE_2D,se,I,ht[0].width,ht[0].height);for(let ut=0,ve=ht.length;ut<ve;ut++)Q=ht[ut],vt?It&&i.texSubImage2D(e.TEXTURE_2D,ut,0,0,Q.width,Q.height,_t,Ot,Q.data):i.texImage2D(e.TEXTURE_2D,ut,I,Q.width,Q.height,0,_t,Ot,Q.data);T.generateMipmaps=!1}else vt?(Et&&i.texStorage2D(e.TEXTURE_2D,se,I,it.width,it.height),It&&dn(T,it,_t,Ot)):i.texImage2D(e.TEXTURE_2D,0,I,it.width,it.height,0,_t,Ot,it.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){vt&&Et&&i.texStorage3D(e.TEXTURE_2D_ARRAY,se,I,ht[0].width,ht[0].height,it.depth);for(let ut=0,ve=ht.length;ut<ve;ut++)if(Q=ht[ut],T.format!==ms)if(_t!==null)if(vt){if(It)if(T.layerUpdates.size>0){let Wt=g0(Q.width,Q.height,T.format,T.type);for(let Lt of T.layerUpdates){let ye=Q.data.subarray(Lt*Wt/Q.data.BYTES_PER_ELEMENT,(Lt+1)*Wt/Q.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,ut,0,0,Lt,Q.width,Q.height,1,_t,ye)}}else i.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,ut,0,0,0,Q.width,Q.height,it.depth,_t,Q.data)}else i.compressedTexImage3D(e.TEXTURE_2D_ARRAY,ut,I,Q.width,Q.height,it.depth,0,Q.data,0,0);else ee("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else vt?It&&i.texSubImage3D(e.TEXTURE_2D_ARRAY,ut,0,0,0,Q.width,Q.height,it.depth,_t,Ot,Q.data):i.texImage3D(e.TEXTURE_2D_ARRAY,ut,I,Q.width,Q.height,it.depth,0,_t,Ot,Q.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{vt&&Et&&i.texStorage2D(e.TEXTURE_2D,se,I,ht[0].width,ht[0].height);for(let ut=0,ve=ht.length;ut<ve;ut++)Q=ht[ut],T.format!==ms?_t!==null?vt?It&&i.compressedTexSubImage2D(e.TEXTURE_2D,ut,0,0,Q.width,Q.height,_t,Q.data):i.compressedTexImage2D(e.TEXTURE_2D,ut,I,Q.width,Q.height,0,Q.data):ee("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):vt?It&&i.texSubImage2D(e.TEXTURE_2D,ut,0,0,Q.width,Q.height,_t,Ot,Q.data):i.texImage2D(e.TEXTURE_2D,ut,I,Q.width,Q.height,0,_t,Ot,Q.data)}else if(T.isDataArrayTexture)if(vt){if(Et&&i.texStorage3D(e.TEXTURE_2D_ARRAY,se,I,it.width,it.height,it.depth),It)if(T.layerUpdates.size>0){let ut=g0(it.width,it.height,T.format,T.type);for(let ve of T.layerUpdates){let Wt=it.data.subarray(ve*ut/it.data.BYTES_PER_ELEMENT,(ve+1)*ut/it.data.BYTES_PER_ELEMENT);i.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,ve,it.width,it.height,1,_t,Ot,Wt)}T.clearLayerUpdates()}else i.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,it.width,it.height,it.depth,_t,Ot,it.data)}else i.texImage3D(e.TEXTURE_2D_ARRAY,0,I,it.width,it.height,it.depth,0,_t,Ot,it.data);else if(T.isData3DTexture)vt?(Et&&i.texStorage3D(e.TEXTURE_3D,se,I,it.width,it.height,it.depth),It&&i.texSubImage3D(e.TEXTURE_3D,0,0,0,0,it.width,it.height,it.depth,_t,Ot,it.data)):i.texImage3D(e.TEXTURE_3D,0,I,it.width,it.height,it.depth,0,_t,Ot,it.data);else if(T.isFramebufferTexture){if(Et)if(vt)i.texStorage2D(e.TEXTURE_2D,se,I,it.width,it.height);else{let ut=it.width,ve=it.height;for(let Wt=0;Wt<se;Wt++)i.texImage2D(e.TEXTURE_2D,Wt,I,ut,ve,0,_t,Ot,null),ut>>=1,ve>>=1}}else if(T.isHTMLTexture){if(typeof e.texElementSubImage2D=="function"){let ut=e.canvas;if(ut.getAttribute("content")!=="drawable"&&ut.setAttribute("content","drawable"),it.hasAttribute("drawable")||it.setAttribute("drawable",""),it.parentNode!==ut){ut.appendChild(it),d.add(T),ut.onpaint=ye=>{let Oi=ye.changedElements;for(let As of d)Oi.includes(As.image)&&(As.needsUpdate=!0)},ut.requestPaint();return}let ve;try{ve=ut.getElementImageDefaultSize(it)}catch(ye){if(ye.name!=="InvalidStateError")throw ye;ut.requestPaint();return}let Wt=Math.ceil(ve.width),Lt=Math.ceil(ve.height);if(Wt===0||Lt===0)return;(Et||C.__width!==Wt||C.__height!==Lt)&&(i.texImage2D(e.TEXTURE_2D,0,e.RGBA8,Wt,Lt,0,e.RGBA,e.UNSIGNED_BYTE,null),C.__width=Wt,C.__height=Lt),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,it,{width:Wt,height:Lt}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(ht.length>0){if(vt&&Et){let ut=fe(ht[0]);i.texStorage2D(e.TEXTURE_2D,se,I,ut.width,ut.height)}for(let ut=0,ve=ht.length;ut<ve;ut++)Q=ht[ut],vt?It&&i.texSubImage2D(e.TEXTURE_2D,ut,0,0,_t,Ot,Q):i.texImage2D(e.TEXTURE_2D,ut,I,_t,Ot,Q);T.generateMipmaps=!1}else if(vt){if(Et){let ut=fe(it);i.texStorage2D(e.TEXTURE_2D,se,I,ut.width,ut.height)}It&&i.texSubImage2D(e.TEXTURE_2D,0,0,0,_t,Ot,it)}else i.texImage2D(e.TEXTURE_2D,0,I,_t,Ot,it);S(T)&&T.mipmapsAutoUpdate===!0&&w(ct),bt.__version=yt.version,T.onUpdate&&T.onUpdate(T)}C.__version=T.version}function ls(C,T,H){if(T.image.length!==6)return;let ct=Qe(C,T),st=T.source;i.bindTexture(e.TEXTURE_CUBE_MAP,C.__webglTexture,e.TEXTURE0+H);let yt=n.get(st);if(st.version!==yt.__version||ct===!0){i.activeTexture(e.TEXTURE0+H);let bt=Ee.getPrimaries(Ee.workingColorSpace),et=T.colorSpace===Ln?null:Ee.getPrimaries(T.colorSpace),it=T.colorSpace===Ln||bt===et?e.NONE:e.BROWSER_DEFAULT_WEBGL;i.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(e.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,it);let _t=T.isCompressedTexture||T.image[0].isCompressedTexture,Ot=T.image[0]&&T.image[0].isDataTexture,I=[];for(let Lt=0;Lt<6;Lt++)!_t&&!Ot?I[Lt]=y(T.image[Lt],!0,s.maxCubemapSize):I[Lt]=Ot?T.image[Lt].image:T.image[Lt],I[Lt]=ne(T,I[Lt]);let Q=I[0],ht=r.convert(T.format,T.colorSpace),vt=r.convert(T.type),Et=_(T.internalFormat,ht,vt,T.normalized,T.colorSpace),It=T.isVideoTexture!==!0,se=yt.__version===void 0||ct===!0,ut=st.dataReady,ve=b(T,Q);He(e.TEXTURE_CUBE_MAP,T);let Wt;if(T.isDepthTexture){if(Et=x(T.format===dr,T.type),se)if(It)i.texStorage2D(e.TEXTURE_CUBE_MAP,1,Et,Q.width,Q.height);else for(let Lt=0;Lt<6;Lt++)i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,0,Et,Q.width,Q.height,0,ht,vt,null)}else if(_t){It&&se&&i.texStorage2D(e.TEXTURE_CUBE_MAP,ve,Et,Q.width,Q.height);for(let Lt=0;Lt<6;Lt++){Wt=I[Lt].mipmaps;for(let ye=0;ye<Wt.length;ye++){let Oi=Wt[ye];T.format!==ms?ht!==null?It?ut&&i.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,ye,0,0,Oi.width,Oi.height,ht,Oi.data):i.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,ye,Et,Oi.width,Oi.height,0,Oi.data):ee("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):It?ut&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,ye,0,0,Oi.width,Oi.height,ht,vt,Oi.data):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,ye,Et,Oi.width,Oi.height,0,ht,vt,Oi.data)}}}else{if(Wt=T.mipmaps,It&&se){Wt.length>0&&ve++;let Lt=fe(I[0]);i.texStorage2D(e.TEXTURE_CUBE_MAP,ve,Et,Lt.width,Lt.height)}for(let Lt=0;Lt<6;Lt++)if(Ot){It?ut&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,0,0,0,I[Lt].width,I[Lt].height,ht,vt,I[Lt].data):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,0,Et,I[Lt].width,I[Lt].height,0,ht,vt,I[Lt].data);for(let ye=0;ye<Wt.length;ye++){let As=Wt[ye].image[Lt].image;It?ut&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,ye+1,0,0,As.width,As.height,ht,vt,As.data):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,ye+1,Et,As.width,As.height,0,ht,vt,As.data)}}else{It?ut&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,0,0,0,ht,vt,I[Lt]):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,0,Et,ht,vt,I[Lt]);for(let ye=0;ye<Wt.length;ye++){let Oi=Wt[ye];It?ut&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,ye+1,0,0,ht,vt,Oi.image[Lt]):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,ye+1,Et,ht,vt,Oi.image[Lt])}}}S(T)&&T.mipmapsAutoUpdate===!0&&w(e.TEXTURE_CUBE_MAP),yt.__version=st.version,T.onUpdate&&T.onUpdate(T)}C.__version=T.version}function di(C,T,H,ct,st,yt){let bt=r.convert(H.format,H.colorSpace),et=r.convert(H.type),it=_(H.internalFormat,bt,et,H.normalized,H.colorSpace),_t=n.get(T),Ot=n.get(H);if(Ot.__renderTarget=T,!_t.__hasExternalTextures){let I=Math.max(1,T.width>>yt),Q=Math.max(1,T.height>>yt);st===e.TEXTURE_3D||st===e.TEXTURE_2D_ARRAY?i.texImage3D(st,yt,it,I,Q,T.depth,0,bt,et,null):i.texImage2D(st,yt,it,I,Q,0,bt,et,null)}i.bindFramebuffer(e.FRAMEBUFFER,C),Mt(T)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,ct,st,Ot.__webglTexture,0,mi(T)):(st===e.TEXTURE_2D||st>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&st<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,ct,st,Ot.__webglTexture,yt),i.bindFramebuffer(e.FRAMEBUFFER,null)}function Es(C,T,H){if(e.bindRenderbuffer(e.RENDERBUFFER,C),T.depthBuffer){let ct=T.depthTexture,st=ct&&ct.isDepthTexture?ct.type:null,yt=x(T.stencilBuffer,st),bt=T.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;Mt(T)?o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,mi(T),yt,T.width,T.height):H?e.renderbufferStorageMultisample(e.RENDERBUFFER,mi(T),yt,T.width,T.height):e.renderbufferStorage(e.RENDERBUFFER,yt,T.width,T.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,bt,e.RENDERBUFFER,C)}else{let ct=T.textures;for(let st=0;st<ct.length;st++){let yt=ct[st],bt=r.convert(yt.format,yt.colorSpace),et=r.convert(yt.type),it=_(yt.internalFormat,bt,et,yt.normalized,yt.colorSpace);Mt(T)?o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,mi(T),it,T.width,T.height):H?e.renderbufferStorageMultisample(e.RENDERBUFFER,mi(T),it,T.width,T.height):e.renderbufferStorage(e.RENDERBUFFER,it,T.width,T.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function pn(C,T,H){let ct=T.isWebGLCubeRenderTarget===!0;if(i.bindFramebuffer(e.FRAMEBUFFER,C),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let st=n.get(T.depthTexture);st.__renderTarget=T;let yt=ct?T.depthTexture.image[0]:T.depthTexture.image;(!st.__webglTexture||yt.width!==T.width||yt.height!==T.height)&&(yt.width=T.width,yt.height=T.height,T.depthTexture.needsUpdate=!0),ct?Rt(T.depthTexture,0):Tt(T.depthTexture,0);let bt=st.__webglTexture,et=mi(T),it=ct?e.TEXTURE_CUBE_MAP_POSITIVE_X+H:e.TEXTURE_2D,_t=T.depthTexture.format===dr?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(T.depthTexture.format===or)Mt(T)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,_t,it,bt,0,et):e.framebufferTexture2D(e.FRAMEBUFFER,_t,it,bt,0);else if(T.depthTexture.format===dr)Mt(T)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,_t,it,bt,0,et):e.framebufferTexture2D(e.FRAMEBUFFER,_t,it,bt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function $n(C){let T=n.get(C),H=C.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==C.depthTexture){let ct=C.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),ct){let st=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,ct.removeEventListener("dispose",st)};ct.addEventListener("dispose",st),T.__depthDisposeCallback=st}T.__boundDepthTexture=ct}if(C.depthTexture&&!T.__autoAllocateDepthBuffer)if(H)for(let ct=0;ct<6;ct++)pn(T.__webglFramebuffer[ct],C,ct);else C.texture.mipmaps.length>0?pn(T.__webglFramebuffer[0],C,0):pn(T.__webglFramebuffer,C,0);else if(H){T.__webglDepthbuffer=[];for(let ct=0;ct<6;ct++)if(i.bindFramebuffer(e.FRAMEBUFFER,T.__webglFramebuffer[ct]),T.__webglDepthbuffer[ct]===void 0)T.__webglDepthbuffer[ct]=e.createRenderbuffer(),Es(T.__webglDepthbuffer[ct],C,!1);else{let st=C.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,yt=T.__webglDepthbuffer[ct];e.bindRenderbuffer(e.RENDERBUFFER,yt),e.framebufferRenderbuffer(e.FRAMEBUFFER,st,e.RENDERBUFFER,yt)}}else if(C.texture.mipmaps.length>0?i.bindFramebuffer(e.FRAMEBUFFER,T.__webglFramebuffer[0]):i.bindFramebuffer(e.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=e.createRenderbuffer(),Es(T.__webglDepthbuffer,C,!1);else{let st=C.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,yt=T.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,yt),e.framebufferRenderbuffer(e.FRAMEBUFFER,st,e.RENDERBUFFER,yt)}i.bindFramebuffer(e.FRAMEBUFFER,null)}function cs(C,T,H){let ct=n.get(C);T!==void 0&&di(ct.__webglFramebuffer,C,C.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),H!==void 0&&$n(C)}function hs(C){let T=C.texture,H=n.get(C),ct=n.get(T);C.addEventListener("dispose",N),P(C);let st=C.textures,yt=C.isWebGLCubeRenderTarget===!0,bt=st.length>1;if(bt||(ct.__webglTexture===void 0&&(ct.__webglTexture=e.createTexture()),ct.__version=T.version,a.memory.textures++),yt){H.__webglFramebuffer=[];for(let et=0;et<6;et++)if(T.mipmaps.length>0){H.__webglFramebuffer[et]=[];for(let it=0;it<T.mipmaps.length;it++)H.__webglFramebuffer[et][it]=e.createFramebuffer()}else H.__webglFramebuffer[et]=e.createFramebuffer()}else{if(T.mipmaps.length>0){H.__webglFramebuffer=[];for(let et=0;et<T.mipmaps.length;et++)H.__webglFramebuffer[et]=e.createFramebuffer()}else H.__webglFramebuffer=e.createFramebuffer();if(bt)for(let et=0,it=st.length;et<it;et++){let _t=n.get(st[et]);_t.__webglTexture===void 0&&(_t.__webglTexture=e.createTexture(),a.memory.textures++)}if(C.samples>0&&Mt(C)===!1){H.__webglMultisampledFramebuffer=e.createFramebuffer(),H.__webglColorRenderbuffer=[],i.bindFramebuffer(e.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let et=0;et<st.length;et++){let it=st[et];H.__webglColorRenderbuffer[et]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,H.__webglColorRenderbuffer[et]);let _t=r.convert(it.format,it.colorSpace),Ot=r.convert(it.type),I=_(it.internalFormat,_t,Ot,it.normalized,it.colorSpace,C.isXRRenderTarget===!0),Q=mi(C);e.renderbufferStorageMultisample(e.RENDERBUFFER,Q,I,C.width,C.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+et,e.RENDERBUFFER,H.__webglColorRenderbuffer[et])}e.bindRenderbuffer(e.RENDERBUFFER,null),C.depthBuffer&&(H.__webglDepthRenderbuffer=e.createRenderbuffer(),Es(H.__webglDepthRenderbuffer,C,!0)),i.bindFramebuffer(e.FRAMEBUFFER,null)}}if(yt){i.bindTexture(e.TEXTURE_CUBE_MAP,ct.__webglTexture),He(e.TEXTURE_CUBE_MAP,T);for(let et=0;et<6;et++)if(T.mipmaps.length>0)for(let it=0;it<T.mipmaps.length;it++)di(H.__webglFramebuffer[et][it],C,T,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+et,it);else di(H.__webglFramebuffer[et],C,T,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+et,0);S(T)?w(e.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),i.unbindTexture()}else if(bt){for(let et=0,it=st.length;et<it;et++){let _t=st[et],Ot=n.get(_t),I=e.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(I=C.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),i.bindTexture(I,Ot.__webglTexture),He(I,_t),di(H.__webglFramebuffer,C,_t,e.COLOR_ATTACHMENT0+et,I,0),S(_t)&&w(I)}i.unbindTexture()}else{let et=e.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(et=C.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),i.bindTexture(et,ct.__webglTexture),He(et,T),T.mipmaps.length>0)for(let it=0;it<T.mipmaps.length;it++)di(H.__webglFramebuffer[it],C,T,e.COLOR_ATTACHMENT0,et,it);else di(H.__webglFramebuffer,C,T,e.COLOR_ATTACHMENT0,et,0);S(T)?w(et):T.mipmaps.length>0&&e.texParameteri(et,e.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),i.unbindTexture()}C.depthBuffer&&$n(C)}function F(C){let T=C.textures;for(let H=0,ct=T.length;H<ct;H++){let st=T[H];if(S(st)&&st.mipmapsAutoUpdate===!0){let yt=M(C),bt=n.get(st).__webglTexture;i.bindTexture(yt,bt),w(yt),i.unbindTexture()}}}let us=[];function pi(C){if(C.samples>0){if(Mt(C)===!1){let T=C.textures,H=C.width,ct=C.height,st=e.COLOR_BUFFER_BIT,yt=C.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,bt=n.get(C),et=T.length>1;if(et)for(let _t=0;_t<T.length;_t++)i.bindFramebuffer(e.FRAMEBUFFER,bt.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+_t,e.RENDERBUFFER,null),i.bindFramebuffer(e.FRAMEBUFFER,bt.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+_t,e.TEXTURE_2D,null,0);i.bindFramebuffer(e.READ_FRAMEBUFFER,bt.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?i.bindFramebuffer(e.DRAW_FRAMEBUFFER,bt.__webglFramebuffer[0]):i.bindFramebuffer(e.DRAW_FRAMEBUFFER,bt.__webglFramebuffer);for(let _t=0;_t<T.length;_t++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(st|=e.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(st|=e.STENCIL_BUFFER_BIT)),et){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,bt.__webglColorRenderbuffer[_t]);let Ot=n.get(T[_t]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,Ot,0)}e.blitFramebuffer(0,0,H,ct,0,0,H,ct,st,e.NEAREST),l===!0&&(us.length=0,us.push(e.COLOR_ATTACHMENT0+_t),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&us.push(yt),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,us))}if(i.bindFramebuffer(e.READ_FRAMEBUFFER,null),i.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),et)for(let _t=0;_t<T.length;_t++){i.bindFramebuffer(e.FRAMEBUFFER,bt.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+_t,e.RENDERBUFFER,bt.__webglColorRenderbuffer[_t]);let Ot=n.get(T[_t]).__webglTexture;i.bindFramebuffer(e.FRAMEBUFFER,bt.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+_t,e.TEXTURE_2D,Ot,0)}i.bindFramebuffer(e.DRAW_FRAMEBUFFER,bt.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){let T=C.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[T])}}}function mi(C){return Math.min(s.maxSamples,C.samples)}function Mt(C){let T=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Ki(C){let T=a.render.frame;f.get(C)!==T&&(f.set(C,T),C.update())}function ne(C,T){let H=C.colorSpace,ct=C.format,st=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||H!==qa&&H!==Ln&&(Ee.getTransfer(H)===Ye?(ct!==ms||st!==jn)&&ee("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):re("WebGLTextures: Unsupported texture color space:",H)),T}function fe(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=ue,this.resetTextureUnits=rt,this.getTextureUnits=Pt,this.setTextureUnits=Nt,this.setTexture2D=Tt,this.setTexture2DArray=Ft,this.setTexture3D=Xt,this.setTextureCube=Rt,this.rebindTextures=cs,this.setupRenderTarget=hs,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=pi,this.setupDepthRenderbuffer=$n,this.setupFrameBufferTexture=di,this.useMultisampledRTT=Mt,this.dispose=$}function wT(e,t){function i(n,s=Ln){let r,a=Ee.getTransfer(s);if(n===jn)return e.UNSIGNED_BYTE;if(n===Rf)return e.UNSIGNED_SHORT_4_4_4_4;if(n===Cf)return e.UNSIGNED_SHORT_5_5_5_1;if(n===jm)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===Qm)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===Zm)return e.BYTE;if(n===Jm)return e.SHORT;if(n===fl)return e.UNSIGNED_SHORT;if(n===Af)return e.INT;if(n===Ns)return e.UNSIGNED_INT;if(n===On)return e.FLOAT;if(n===Fs)return e.HALF_FLOAT;if(n===t0)return e.ALPHA;if(n===e0)return e.RGB;if(n===ms)return e.RGBA;if(n===or)return e.DEPTH_COMPONENT;if(n===dr)return e.DEPTH_STENCIL;if(n===Pf)return e.RED;if(n===If)return e.RED_INTEGER;if(n===ca)return e.RG;if(n===Lf)return e.RG_INTEGER;if(n===Df)return e.RGBA_INTEGER;if(n===zc||n===Bc||n===Hc||n===Gc)if(a===Ye)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===zc)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Bc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Hc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Gc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===zc)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Bc)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Hc)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Gc)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===kf||n===Uf||n===Nf||n===Ff)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===kf)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Uf)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Nf)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ff)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Of||n===zf||n===Bf||n===Hf||n===Gf||n===Vc||n===Vf)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Of||n===zf)return a===Ye?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Bf)return a===Ye?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Hf)return r.COMPRESSED_R11_EAC;if(n===Gf)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Vc)return r.COMPRESSED_RG11_EAC;if(n===Vf)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Wf||n===qf||n===$f||n===Xf||n===Yf||n===Kf||n===Zf||n===Jf||n===jf||n===Qf||n===td||n===ed||n===id||n===nd)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Wf)return a===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===qf)return a===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===$f)return a===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Xf)return a===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Yf)return a===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Kf)return a===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Zf)return a===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Jf)return a===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===jf)return a===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Qf)return a===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===td)return a===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ed)return a===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===id)return a===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===nd)return a===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===sd||n===rd||n===ad)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===sd)return a===Ye?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===rd)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ad)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===od||n===ld||n===Wc||n===cd)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===od)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ld)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Wc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===cd)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Za?e.UNSIGNED_INT_24_8:e[n]!==void 0?e[n]:null}return{convert:i}}function RT(e,t){function i(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,d0(e)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,y,S,w){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),d(m,g)):g.isMeshPhongMaterial?(r(m,g),f(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),h(m,g),g.isMeshPhysicalMaterial&&u(m,g,w)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),v(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,y,S):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,i(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,i(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,i(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===gi&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,i(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===gi&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,i(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,i(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,i(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let y=t.get(g),S=y.envMap,w=y.envMapRotation;S&&(m.envMap.value=S,m.envMapRotation.value.setFromMatrix4(AT.makeRotationFromEuler(w)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Wx),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,i(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,i(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,i(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,y,S){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*y,m.scale.value=S*.5,g.map&&(m.map.value=g.map,i(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,i(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,i(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,i(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function f(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function d(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function h(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,i(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,i(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function u(m,g,y){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,i(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,i(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,i(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,i(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,i(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,i(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===gi&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,i(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,i(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,i(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,i(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,i(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,i(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,i(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function v(m,g){let y=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function CT(e,t,i,n){let s={},r={};function a(y,S){let w=S.program;n.uniformBlockBinding(y,w,s[y.id])}function o(y,S){let w=s[y.id];w===void 0&&(p(y),w=l(y),s[y.id]=w,y.addEventListener("dispose",m));let M=S.program;n.updateUBOMapping(y,M);let _=t.render.frame;r[y.id]!==_&&(c(y),r[y.id]=_)}function l(y){let S=e.createBuffer(),w=y.__size,M=y.usage;return e.bindBuffer(e.UNIFORM_BUFFER,S),e.bufferData(e.UNIFORM_BUFFER,w,M),e.bindBuffer(e.UNIFORM_BUFFER,null),S}function c(y){let S=s[y.id],w=y.uniforms,M=y.__cache;e.bindBuffer(e.UNIFORM_BUFFER,S);for(let _=0,x=w.length;_<x;_++){let b=w[_];if(Array.isArray(b))for(let P=0,R=b.length;P<R;P++)f(b[P],_,P,M);else f(b,_,0,M)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function f(y,S,w,M){if(h(y,S,w,M)===!0){let _=y.__offset,x=y.value;if(Array.isArray(x)){let b=0;for(let P=0;P<x.length;P++){let R=x[P],k=v(R,!0);d(R,y.__data,b),b+=k.storage/Float32Array.BYTES_PER_ELEMENT}}else d(x,y.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,_,y.__data)}}function d(y,S,w){typeof y=="number"||typeof y=="boolean"?S[w]=y:y.isMatrix3?(S[w]=y.elements[0],S[w+1]=y.elements[1],S[w+2]=y.elements[2],S[w+3]=0,S[w+4]=y.elements[3],S[w+5]=y.elements[4],S[w+6]=y.elements[5],S[w+7]=0,S[w+8]=y.elements[6],S[w+9]=y.elements[7],S[w+10]=y.elements[8],S[w+11]=0):ArrayBuffer.isView(y)?S.set(y.subarray(0,S.length-w),w):y.toArray(S,w)}function h(y,S,w,M){let _=y.value,x=S+"_"+w;if(Array.isArray(_)){M[x]===void 0&&(M[x]=[]);let b=M[x],P=!1;for(let R=0;R<_.length;R++)u(_[R],b,R)===!0&&(P=!0);return P}return u(_,M,x)}function u(y,S,w){if(S[w]===void 0)return typeof y=="number"||typeof y=="boolean"?S[w]=y:ArrayBuffer.isView(y)?S[w]=y.slice():S[w]=y.clone(),!0;{let M=S[w];if(typeof y=="number"||typeof y=="boolean"){if(M!==y)return S[w]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(M.equals(y)===!1)return M.copy(y),!0}}return!1}function p(y){let S=y.uniforms,w=0,M=16;for(let x=0,b=S.length;x<b;x++){let P=Array.isArray(S[x])?S[x]:[S[x]];for(let R=0,k=P.length;R<k;R++){let N=P[R],L=Array.isArray(N.value)?N.value:[N.value],z=Array.isArray(S[x])||Array.isArray(N.value),$=w;for(let q=0,nt=L.length;q<nt;q++){let Y=L[q],rt=v(Y,z),Pt=w%M,Nt=Pt%rt.boundary,ue=Pt+Nt;w+=Nt,ue!==0&&M-ue<rt.storage&&(w+=M-ue),q===0&&($=w),w+=rt.storage}let K=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new K((w-$)/Float32Array.BYTES_PER_ELEMENT),N.__offset=$}}let _=w%M;return _>0&&(w+=M-_),y.__size=w,y.__cache={},this}function v(y,S){let w={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(w.boundary=4,w.storage=4):y.isVector2?(w.boundary=8,w.storage=8):y.isVector3||y.isColor?(w.boundary=16,w.storage=12):y.isVector4?(w.boundary=16,w.storage=16):y.isMatrix3?(w.boundary=16,w.storage=48):y.isMatrix4?(w.boundary=16,w.storage=64):y.isTexture?ee("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(w.boundary=16,w.storage=y.byteLength):ee("WebGLRenderer: Unsupported uniform value type.",y),S===!0&&(w.boundary=16,w.storage=Math.ceil(w.storage/16)*16),w}function m(y){let S=y.target;S.removeEventListener("dispose",m),e.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function g(){for(let y in s)e.deleteBuffer(s[y]);s={},r={}}return{bind:a,update:o,dispose:g}}function IT(){return pr===null&&(pr=new al(PT,16,16,ca,Fs),pr.name="DFG_LUT",pr.minFilter=mn,pr.magFilter=mn,pr.wrapS=rr,pr.wrapT=rr,pr.generateMipmaps=!1,pr.needsUpdate=!0),pr}var qM,$M,XM,YM,KM,ZM,JM,jM,QM,tb,eb,ib,nb,sb,rb,ab,ob,lb,cb,hb,ub,fb,db,pb,mb,gb,vb,xb,yb,_b,Mb,bb,Sb,wb,Tb,Eb,Ab,Rb,Cb,Pb,Ib,Lb,Db,kb,Ub,Nb,Fb,Ob,zb,Bb,Hb,Gb,Vb,Wb,qb,$b,Xb,Yb,Kb,Zb,Jb,jb,Qb,tS,eS,iS,nS,sS,rS,aS,oS,lS,cS,hS,uS,fS,dS,pS,mS,gS,vS,xS,yS,_S,MS,bS,SS,wS,TS,ES,AS,RS,CS,PS,IS,LS,DS,kS,US,NS,FS,OS,zS,BS,HS,GS,VS,WS,qS,$S,XS,YS,KS,ZS,JS,jS,QS,tw,ew,iw,nw,sw,rw,aw,ow,lw,cw,hw,uw,fw,dw,pw,mw,gw,vw,xw,yw,_w,Mw,bw,Sw,_e,Xc,pd,ww,mx,Tw,T0,Dt,mr,fd,Aw,Ux,gx,Dw,kw,Nx,Fx,Uw,Nw,Fw,gd,Yw,Ox,zx,Bx,Hx,Gx,Vx,vx,xx,yx,_x,Mx,E0,A0,R0,S0,pl,F3,O3,wx,G3,dd,Y3,Z3,j3,tT,iT,rT,P0,I0,dT,vT,xT,yT,_T,Dx,qc,w0,TT,ET,L0,D0,AT,Wx,PT,pr,vd,vl=Mi(()=>{b0();b0();qM=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,$M=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,XM=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,YM=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,KM=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ZM=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,JM=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,jM=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,QM=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,tb=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,eb=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ib=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,nb=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,sb=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,rb=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,ab=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,ob=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,lb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,cb=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,hb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,ub=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,fb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,db=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,pb=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,mb=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,gb=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,vb=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,xb=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,yb=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,_b="gl_FragColor = linearToOutputTexel( gl_FragColor );",Mb=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,bb=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,Sb=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,wb=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Tb=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Eb=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Ab=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Rb=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Cb=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Pb=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ib=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Lb=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Db=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,kb=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ub=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,Nb=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Fb=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ob=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,zb=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Bb=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Hb=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Gb=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,Vb=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Wb=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,qb=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,$b=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,Xb=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Yb=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Kb=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Zb=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Jb=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,jb=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Qb=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,tS=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,eS=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,iS=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,nS=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,sS=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,rS=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,aS=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,oS=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,lS=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,cS=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,hS=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,uS=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,fS=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,dS=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,pS=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,mS=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,gS=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,vS=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,xS=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,yS=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,_S=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,MS=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,bS=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,SS=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,wS=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,TS=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ES=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,AS=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,RS=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,CS=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,PS=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,IS=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,LS=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,DS=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,kS=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,US=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,NS=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,FS=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,OS=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,zS=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,BS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,HS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,GS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,VS=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,WS=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,qS=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$S=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,XS=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,YS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,KS=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ZS=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,JS=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,jS=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,QS=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,tw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ew=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,iw=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,nw=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sw=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,rw=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,aw=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,ow=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,lw=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,cw=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,hw=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,uw=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,fw=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,dw=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,pw=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,mw=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,gw=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,vw=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,xw=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,yw=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,_w=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Mw=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,bw=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Sw=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,_e={alphahash_fragment:qM,alphahash_pars_fragment:$M,alphamap_fragment:XM,alphamap_pars_fragment:YM,alphatest_fragment:KM,alphatest_pars_fragment:ZM,aomap_fragment:JM,aomap_pars_fragment:jM,batching_pars_vertex:QM,batching_vertex:tb,begin_vertex:eb,beginnormal_vertex:ib,bsdfs:nb,iridescence_fragment:sb,bumpmap_pars_fragment:rb,clipping_planes_fragment:ab,clipping_planes_pars_fragment:ob,clipping_planes_pars_vertex:lb,clipping_planes_vertex:cb,color_fragment:hb,color_pars_fragment:ub,color_pars_vertex:fb,color_vertex:db,common:pb,defaultnormal_vertex:mb,displacementmap_pars_vertex:gb,displacementmap_vertex:vb,emissivemap_fragment:xb,emissivemap_pars_fragment:yb,colorspace_fragment:_b,colorspace_pars_fragment:Mb,envmap_fragment:bb,envmap_common_pars_fragment:Sb,envmap_pars_fragment:wb,envmap_pars_vertex:Tb,envmap_physical_pars_fragment:Nb,envmap_vertex:Eb,fog_vertex:Ab,fog_pars_vertex:Rb,fog_fragment:Cb,fog_pars_fragment:Pb,gradientmap_pars_fragment:Ib,lightmap_pars_fragment:Lb,lights_lambert_fragment:Db,lights_lambert_pars_fragment:kb,lights_pars_begin:Ub,lights_toon_fragment:Fb,lights_toon_pars_fragment:Ob,lights_phong_fragment:zb,lights_phong_pars_fragment:Bb,lights_physical_fragment:Hb,lights_physical_pars_fragment:Gb,lights_fragment_begin:Vb,lights_fragment_maps:Wb,lights_fragment_end:qb,lightprobes_pars_fragment:$b,logdepthbuf_fragment:Xb,logdepthbuf_pars_fragment:Yb,logdepthbuf_pars_vertex:Kb,logdepthbuf_vertex:Zb,map_fragment:Jb,map_pars_fragment:jb,map_particle_fragment:Qb,map_particle_pars_fragment:tS,metalnessmap_fragment:eS,metalnessmap_pars_fragment:iS,morphinstance_vertex:nS,morphcolor_vertex:sS,morphnormal_vertex:rS,morphtarget_pars_vertex:aS,morphtarget_vertex:oS,normal_fragment_begin:lS,normal_fragment_maps:cS,normal_pars_fragment:hS,normal_pars_vertex:uS,normal_vertex:fS,normalmap_pars_fragment:dS,clearcoat_normal_fragment_begin:pS,clearcoat_normal_fragment_maps:mS,clearcoat_pars_fragment:gS,iridescence_pars_fragment:vS,opaque_fragment:xS,packing:yS,premultiplied_alpha_fragment:_S,project_vertex:MS,dithering_fragment:bS,dithering_pars_fragment:SS,roughnessmap_fragment:wS,roughnessmap_pars_fragment:TS,shadowmap_pars_fragment:ES,shadowmap_pars_vertex:AS,shadowmap_vertex:RS,shadowmask_pars_fragment:CS,skinbase_vertex:PS,skinning_pars_vertex:IS,skinning_vertex:LS,skinnormal_vertex:DS,specularmap_fragment:kS,specularmap_pars_fragment:US,tonemapping_fragment:NS,tonemapping_pars_fragment:FS,transmission_fragment:OS,transmission_pars_fragment:zS,uv_pars_fragment:BS,uv_pars_vertex:HS,uv_vertex:GS,worldpos_vertex:VS,background_vert:WS,background_frag:qS,backgroundCube_vert:$S,backgroundCube_frag:XS,cube_vert:YS,cube_frag:KS,depth_vert:ZS,depth_frag:JS,distance_vert:jS,distance_frag:QS,equirect_vert:tw,equirect_frag:ew,linedashed_vert:iw,linedashed_frag:nw,meshbasic_vert:sw,meshbasic_frag:rw,meshlambert_vert:aw,meshlambert_frag:ow,meshmatcap_vert:lw,meshmatcap_frag:cw,meshnormal_vert:hw,meshnormal_frag:uw,meshphong_vert:fw,meshphong_frag:dw,meshphysical_vert:pw,meshphysical_frag:mw,meshtoon_vert:gw,meshtoon_frag:vw,points_vert:xw,points_frag:yw,shadow_vert:_w,shadow_frag:Mw,sprite_vert:bw,sprite_frag:Sw},Xc=class extends cn{constructor(t=1,i={}){super(t,t,i),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Ec(s),this._setTextureOptions(i),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,i){this.texture.type=i.type,this.texture.colorSpace=i.colorSpace,this.texture.generateMipmaps=i.generateMipmaps,this.texture.minFilter=i.minFilter,this.texture.magFilter=i.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new ol(5,5,5),r=new ae({name:"CubemapFromEquirect",uniforms:Ja(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:gi,blending:Ka});r.uniforms.tEquirect.value=i;let a=new Jt(s,r),o=i.minFilter;return i.minFilter===ps&&(i.minFilter=mn),new cl(1,10,this).update(t,a),i.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,i=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(i,n,s);t.setRenderTarget(r)}},pd=class{constructor(t,i){this._renderer=t,this._name=i,this._cubeCamera=new cl(1,10,null),this._boxMesh=new Jt(new ol(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,i){let n;return t.mapping===Pr||t.mapping===la?(this._cubemapMaterial===null&&(this._cubemapMaterial=px(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=dx(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(i,0,n),i}render(t,i,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=i;let a=t.width>>i;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=px(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=dx(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};ww=256,mx=256,Tw=512,T0=class{constructor(t){this._cubeMapGenerator=new pd(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,i,n=null){let s=i*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(ud(6/r),16),ww),o=Math.min(2*a,mx),l=2/o,c=2/a,f=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=md(a,!1,!1),n.texture.minFilter=mn);let d=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Ew());let h=this._blurMaterial.uniforms;return h.envMap.value=d.texture,h.falloff.value=-.5/(f*f),h.level.value=Math.log2(d.width/o),h.sourceSize.value=o,h.radius.value=a>16?Math.ceil(4*f/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let i=t.image,s=t.mapping===Pr||t.mapping===la?i[0].width||i[0].image.width:i.width/8,r=Math.min(Math.max(ud(s),mx),Tw);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=md(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};Dt={common:{diffuse:{value:new Gt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new he},alphaMap:{value:null},alphaMapTransform:{value:new he},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new he}},envmap:{envMap:{value:null},envMapRotation:{value:new he},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new he}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new he}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new he},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new he},normalScale:{value:new ge(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new he},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new he}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new he}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new he}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Gt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Gt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new he},alphaTest:{value:0},uvTransform:{value:new he}},sprite:{diffuse:{value:new Gt(16777215)},opacity:{value:1},center:{value:new ge(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new he},alphaMap:{value:null},alphaMapTransform:{value:new he},alphaTest:{value:0}}},mr={basic:{uniforms:bn([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.fog]),vertexShader:_e.meshbasic_vert,fragmentShader:_e.meshbasic_frag},lambert:{uniforms:bn([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,Dt.lights,{emissive:{value:new Gt(0)},envMapIntensity:{value:1}}]),vertexShader:_e.meshlambert_vert,fragmentShader:_e.meshlambert_frag},phong:{uniforms:bn([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,Dt.lights,{emissive:{value:new Gt(0)},specular:{value:new Gt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:_e.meshphong_vert,fragmentShader:_e.meshphong_frag},standard:{uniforms:bn([Dt.common,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.roughnessmap,Dt.metalnessmap,Dt.fog,Dt.lights,{emissive:{value:new Gt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:_e.meshphysical_vert,fragmentShader:_e.meshphysical_frag},toon:{uniforms:bn([Dt.common,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.gradientmap,Dt.fog,Dt.lights,{emissive:{value:new Gt(0)}}]),vertexShader:_e.meshtoon_vert,fragmentShader:_e.meshtoon_frag},matcap:{uniforms:bn([Dt.common,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,{matcap:{value:null}}]),vertexShader:_e.meshmatcap_vert,fragmentShader:_e.meshmatcap_frag},points:{uniforms:bn([Dt.points,Dt.fog]),vertexShader:_e.points_vert,fragmentShader:_e.points_frag},dashed:{uniforms:bn([Dt.common,Dt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:_e.linedashed_vert,fragmentShader:_e.linedashed_frag},depth:{uniforms:bn([Dt.common,Dt.displacementmap]),vertexShader:_e.depth_vert,fragmentShader:_e.depth_frag},normal:{uniforms:bn([Dt.common,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,{opacity:{value:1}}]),vertexShader:_e.meshnormal_vert,fragmentShader:_e.meshnormal_frag},sprite:{uniforms:bn([Dt.sprite,Dt.fog]),vertexShader:_e.sprite_vert,fragmentShader:_e.sprite_frag},background:{uniforms:{uvTransform:{value:new he},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:_e.background_vert,fragmentShader:_e.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new he}},vertexShader:_e.backgroundCube_vert,fragmentShader:_e.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:_e.cube_vert,fragmentShader:_e.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:_e.equirect_vert,fragmentShader:_e.equirect_frag},distance:{uniforms:bn([Dt.common,Dt.displacementmap,{referencePosition:{value:new X},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:_e.distance_vert,fragmentShader:_e.distance_frag},shadow:{uniforms:bn([Dt.lights,Dt.fog,{color:{value:new Gt(0)},opacity:{value:1}}]),vertexShader:_e.shadow_vert,fragmentShader:_e.shadow_frag}};mr.physical={uniforms:bn([mr.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new he},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new he},clearcoatNormalScale:{value:new ge(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new he},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new he},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new he},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new he},sheen:{value:0},sheenColor:{value:new Gt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new he},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new he},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new he},transmissionSamplerSize:{value:new ge},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new he},attenuationDistance:{value:0},attenuationColor:{value:new Gt(0)},specularColor:{value:new Gt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new he},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new he},anisotropyVector:{value:new ge},anisotropyMap:{value:null},anisotropyMapTransform:{value:new he}}]),vertexShader:_e.meshphysical_vert,fragmentShader:_e.meshphysical_frag};fd={r:0,b:0,g:0},Aw=new de,Ux=new he;Ux.set(-1,0,0,0,1,0,0,0,1);gx=256,Dw=3,kw=20,Nx=256,Fx=16,Uw=3,Nw=new X,Fw=new Gt,gd=class e{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new pd(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,i=0,n=.1,s=100,r={}){let{size:a=256,position:o=Nw}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),f=this._getSourceTarget(!0);i>0&&(f.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,h=l.autoClearColor,u=l.autoClearDepth,p=l.autoClearStencil,v=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(t.background=l.getClearColor(Fw));let m=new cl(n,s,f);return m.position.copy(o),m.update(l,t),l.autoClear=d,l.autoClearColor=h,l.autoClearDepth=u,l.autoClearStencil=p,t.background=v,i>0&&(f.texture.mipmapsAutoUpdate=!0,this._blur(c,i)),this._applyPMREM(c),c}fromEquirectangular(t,i=null){return this._fromTexture(t,i)}fromCubemap(t,i=null){return this._fromTexture(t,i)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,i){return i>0?1-Math.sqrt(1-t/i):0}_setSize(t){this._cubeSize=Math.max(gx,ud(t))}_fromTexture(t,i){t.mapping===Pr||t.mapping===la?this._setSize(t.image.length===0?gx:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=i||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,i=md(t,!1,!1),n=Math.log2(t)-Dw;for(let s=0;s<=n;s++)i.texture.mipmaps.push({width:t>>s,height:t>>s});return i.texture.name="PMREM",i.texture.isPMREMTexture=!0,i}_getSourceTarget(t=!1){let i=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==i||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=md(i,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Ow(),this._integrationMaterial=zw());let i=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(i/Fx);for(let a=0;a<=n;a++){let o=e.lodToRoughness(a,n);if(a>n-Uw)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(i)+.5*Math.log2(6/(Nx*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,i){this._blurMaterial===null&&(this._blurMaterial=Bw());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(i,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};Yw={[Hm]:"LINEAR_TONE_MAPPING",[Gm]:"REINHARD_TONE_MAPPING",[Vm]:"CINEON_TONE_MAPPING",[Wm]:"ACES_FILMIC_TONE_MAPPING",[$m]:"AGX_TONE_MAPPING",[Xm]:"NEUTRAL_TONE_MAPPING",[qm]:"CUSTOM_TONE_MAPPING"};Ox=new ln,zx=new Rr(1,1),Bx=new Rc(1),Hx=new vc,Gx=new lf,Vx=new Ec,vx=[],xx=[],yx=new Float32Array(16),_x=new Float32Array(9),Mx=new Float32Array(4);E0=class{constructor(t,i,n){this.id=t,this.addr=n,this.cache=[],this.type=i.type,this.setValue=m3(i.type)}},A0=class{constructor(t,i,n){this.id=t,this.addr=n,this.cache=[],this.type=i.type,this.size=i.size,this.setValue=U3(i.type)}},R0=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,i,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,i[o.id],n)}}},S0=/(\w+)(\])?(\[|\.)?/g;pl=class{constructor(t,i){this.seq=[],this.map={};let n=t.getProgramParameter(i,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(i,a),l=t.getUniformLocation(i,o.name);N3(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,i,n,s){let r=this.map[i];r!==void 0&&r.setValue(t,n,s)}setOptional(t,i,n){let s=i[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,i,n,s){for(let r=0,a=i.length;r!==a;++r){let o=i[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,i){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in i&&n.push(a)}return n}};F3=37297,O3=0;wx=new he;G3={[Hm]:"Linear",[Gm]:"Reinhard",[Vm]:"Cineon",[Wm]:"ACESFilmic",[$m]:"AgX",[Xm]:"Neutral",[qm]:"Custom"};dd=new X;Y3=/^[ \t]*#include +<([\w\d./]+)>/gm;Z3=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;j3={[kc]:"SHADOWMAP_TYPE_PCF",[hl]:"SHADOWMAP_TYPE_VSM"};tT={[la]:"ENVMAP_MODE_REFRACTION"};iT={[Bm]:"ENVMAP_BLENDING_MULTIPLY",[$v]:"ENVMAP_BLENDING_MIX",[Xv]:"ENVMAP_BLENDING_ADD"};rT=0,P0=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,i,n){let s=this._getShaderCacheForMaterial(t);return s.has(i)===!1&&(s.add(i),i.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let i=this.materialCache.get(t);for(let n of i)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let i=this.materialCache,n=i.get(t);return n===void 0&&(n=new Set,i.set(t,n)),n}_getShaderStage(t){let i=this.shaderCache,n=i.get(t);return n===void 0&&(n=new I0(t),i.set(t,n)),n}},I0=class{constructor(t){this.id=rT++,this.code=t,this.usedTimes=0}};dT=0;vT=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,xT=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,yT=[new X(1,0,0),new X(-1,0,0),new X(0,1,0),new X(0,-1,0),new X(0,0,1),new X(0,0,-1)],_T=[new X(0,-1,0),new X(0,-1,0),new X(0,0,1),new X(0,0,-1),new X(0,-1,0),new X(0,-1,0)],Dx=new de,qc=new X,w0=new X;TT=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ET=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,L0=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,i){if(this.texture===null){let n=new Cc(t.texture);(t.depthNear!==i.depthNear||t.depthFar!==i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let i=t.cameras[0].viewport,n=new ae({vertexShader:TT,fragmentShader:ET,uniforms:{depthColor:{value:this.texture},depthWidth:{value:i.z},depthHeight:{value:i.w}}});this.mesh=new Jt(new Di(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},D0=class extends lr{constructor(t,i){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,f=null,d=null,h=null,u=null,p=null,v=typeof XRWebGLBinding<"u",m=new L0,g={},y=i.getContextAttributes(),S=null,w=null,M=[],_=[],x=new ge,b=null,P=null,R=new In;R.viewport=new Ae;let k=new In;k.viewport=new Ae;let N=[R,k],L=new Sf,z=null,$=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let Tt=M[j];return Tt===void 0&&(Tt=new nl,M[j]=Tt),Tt.getTargetRaySpace()},this.getControllerGrip=function(j){let Tt=M[j];return Tt===void 0&&(Tt=new nl,M[j]=Tt),Tt.getGripSpace()},this.getHand=function(j){let Tt=M[j];return Tt===void 0&&(Tt=new nl,M[j]=Tt),Tt.getHandSpace()};function K(j){let Tt=_.indexOf(j.inputSource);if(Tt===-1)return;let Ft=M[Tt];Ft!==void 0&&(Ft.update(j.inputSource,j.frame,c||a),Ft.dispatchEvent({type:j.type,data:j.inputSource}))}function q(){s.removeEventListener("select",K),s.removeEventListener("selectstart",K),s.removeEventListener("selectend",K),s.removeEventListener("squeeze",K),s.removeEventListener("squeezestart",K),s.removeEventListener("squeezeend",K),s.removeEventListener("end",q),s.removeEventListener("inputsourceschange",nt);for(let j=0;j<M.length;j++){let Tt=_[j];Tt!==null&&(_[j]=null,M[j].disconnect(Tt))}z=null,$=null,m.reset();for(let j in g)delete g[j];if(t.setRenderTarget(S),u=null,h=null,d=null,s=null,w=null,ue.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(x.width,x.height,!1),P!==null){let j=P.camera;j.fov=P.fov,j.zoom=P.zoom,j.updateProjectionMatrix(),P=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,n.isPresenting===!0&&ee("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){o=j,n.isPresenting===!0&&ee("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return h!==null?h:u},this.getBinding=function(){return d===null&&v&&(d=new XRWebGLBinding(s,i)),d},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(S=t.getRenderTarget(),s.addEventListener("select",K),s.addEventListener("selectstart",K),s.addEventListener("selectend",K),s.addEventListener("squeeze",K),s.addEventListener("squeezestart",K),s.addEventListener("squeezeend",K),s.addEventListener("end",q),s.addEventListener("inputsourceschange",nt),y.xrCompatible!==!0&&await i.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(x),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ft=null,Xt=null,Rt=null;y.depth&&(Rt=y.stencil?i.DEPTH24_STENCIL8:i.DEPTH_COMPONENT24,Ft=y.stencil?dr:or,Xt=y.stencil?Za:Ns);let ce={colorFormat:i.RGBA8,depthFormat:Rt,scaleFactor:r};d=this.getBinding(),h=d.createProjectionLayer(ce),s.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),w=new cn(h.textureWidth,h.textureHeight,{format:ms,type:jn,depthTexture:new Rr(h.textureWidth,h.textureHeight,Xt,void 0,void 0,void 0,void 0,void 0,void 0,Ft),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let Ft={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,i,Ft),s.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),w=new cn(u.framebufferWidth,u.framebufferHeight,{format:ms,type:jn,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),ue.setContext(s),ue.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function nt(j){for(let Tt=0;Tt<j.removed.length;Tt++){let Ft=j.removed[Tt],Xt=_.indexOf(Ft);Xt>=0&&(_[Xt]=null,M[Xt].disconnect(Ft))}for(let Tt=0;Tt<j.added.length;Tt++){let Ft=j.added[Tt],Xt=_.indexOf(Ft);if(Xt===-1){for(let ce=0;ce<M.length;ce++)if(ce>=_.length){_.push(Ft),Xt=ce;break}else if(_[ce]===null){_[ce]=Ft,Xt=ce;break}if(Xt===-1)break}let Rt=M[Xt];Rt&&Rt.connect(Ft)}}function Y(j,Tt){Tt===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(Tt.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;let Tt=j.near,Ft=j.far;m.texture!==null&&(m.depthNear>0&&(Tt=m.depthNear),m.depthFar>0&&(Ft=m.depthFar)),L.near=k.near=R.near=Tt,L.far=k.far=R.far=Ft,(z!==L.near||$!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),z=L.near,$=L.far),L.layers.mask=j.layers.mask|6,R.layers.mask=L.layers.mask&-5,k.layers.mask=L.layers.mask&-3;let Xt=j.parent,Rt=L.cameras;Y(L,Xt);for(let ce=0;ce<Rt.length;ce++)Y(Rt[ce],Xt);L.projectionMatrix.copy(R.projectionMatrix),L.projectionMatrixInverse.copy(R.projectionMatrixInverse),P===null&&j.isPerspectiveCamera&&(P={camera:j,fov:j.fov,zoom:j.zoom}),rt(j,L,Xt)};function rt(j,Tt,Ft){Ft===null?j.matrix.copy(Tt.matrixWorld):(j.matrix.copy(Ft.matrixWorld),j.matrix.invert(),j.matrix.multiply(Tt.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(Tt.projectionMatrix),j.projectionMatrixInverse.copy(Tt.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=rf*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(h===null&&u===null))return l},this.setFoveation=function(j){l=j,h!==null&&(h.fixedFoveation=j),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=j)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(L)},this.getCameraTexture=function(j){return g[j]};let Pt=null;function Nt(j,Tt){if(f=Tt.getViewerPose(c||a),p=Tt,f!==null){let Ft=f.views;u!==null&&(t.setRenderTargetFramebuffer(w,u.framebuffer),t.setRenderTarget(w));let Xt=!1;Ft.length!==L.cameras.length&&(L.cameras.length=0,Xt=!0);for(let te=0;te<Ft.length;te++){let He=Ft[te],Qe=null;if(u!==null)Qe=u.getViewport(He);else{let dn=d.getViewSubImage(h,He);Qe=dn.viewport,te===0&&(t.setRenderTargetTextures(w,dn.colorTexture,dn.depthStencilTexture),t.setRenderTarget(w))}let Ie=N[te];Ie===void 0&&(Ie=new In,Ie.layers.enable(te),Ie.viewport=new Ae,N[te]=Ie),Ie.matrix.fromArray(He.transform.matrix),Ie.matrix.decompose(Ie.position,Ie.quaternion,Ie.scale),Ie.projectionMatrix.fromArray(He.projectionMatrix),Ie.projectionMatrixInverse.copy(Ie.projectionMatrix).invert(),Ie.viewport.set(Qe.x,Qe.y,Qe.width,Qe.height),te===0&&(L.matrix.copy(Ie.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),Xt===!0&&L.cameras.push(Ie)}let Rt=s.enabledFeatures;if(Rt&&Rt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){d=n.getBinding();let te=d.getDepthInformation(Ft[0]);te&&te.isValid&&te.texture&&m.init(te,s.renderState)}if(Rt&&Rt.includes("camera-access")&&v){t.state.unbindTexture(),d=n.getBinding();for(let te=0;te<Ft.length;te++){let He=Ft[te].camera;if(He){let Qe=g[He];Qe||(Qe=new Cc,g[He]=Qe);let Ie=d.getCameraImage(He);Qe.sourceTexture=Ie}}}}for(let Ft=0;Ft<M.length;Ft++){let Xt=_[Ft],Rt=M[Ft];Xt!==null&&Rt!==void 0&&Rt.update(Xt,Tt,c||a)}Pt&&Pt(j,Tt),Tt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Tt}),p=null}let ue=new kx;ue.setAnimationLoop(Nt),this.setAnimationLoop=function(j){Pt=j},this.dispose=function(){}}},AT=new de,Wx=new he;Wx.set(-1,0,0,0,1,0,0,0,1);PT=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),pr=null;vd=class{constructor(t={}){let{canvas:i=rx(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1,outputBufferType:u=jn}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let v=u,m=new Set([Df,Lf,If]),g=new Set([jn,Ns,fl,Za,Rf,Cf]),y=new Uint32Array(4),S=new Int32Array(4),w={textures:[],min:[],max:[],resolution:[],intensity:[]},M=null,_=null,x=[],b=[],P=null;this.domElement=i,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=fr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,k=!1,N=null,L=null,z=null,$=null;this._outputColorSpace=Kn;let K=0,q=0,nt=null,Y=-1,rt=null,Pt=new Ae,Nt=new Ae,ue=null,j=new Gt(0),Tt=0,Ft=i.width,Xt=i.height,Rt=1,ce=null,Ri=null,te=new Ae(0,0,Ft,Xt),He=new Ae(0,0,Ft,Xt),Qe=!1,Ie=new Xa,dn=new cf,Ci=!1,ls=!1,di=new de,Es=new X,pn=new Ae,$n={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},cs=!1;function hs(){return nt===null?Rt:1}let F=n;function us(E,U){return i.getContext(E,U)}let pi,mi,Mt,Ki,ne,fe,C,T,H,ct,st,yt,bt,et,it,_t,Ot,I,Q,ht,vt,Et,It;try{let E={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:f,failIfMajorPerformanceCaveat:d};if("setAttribute"in i&&i.setAttribute("data-engine",`three.js r${"188"}`),i.addEventListener("webglcontextlost",ve,!1),i.addEventListener("webglcontextrestored",Wt,!1),i.addEventListener("webglcontextcreationerror",Lt,!1),F===null){let U="webgl2";if(F=us(U,E),F===null)throw us(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}se()}catch(E){throw i.removeEventListener("webglcontextlost",ve,!1),i.removeEventListener("webglcontextrestored",Wt,!1),i.removeEventListener("webglcontextcreationerror",Lt,!1),re("WebGLRenderer: "+E.message),E}function se(){pi=new Gw(F),pi.init(),vt=new wT(F,pi),mi=new Iw(F,pi,t,vt),Mt=new bT(F,pi),mi.reversedDepthBuffer&&h&&Mt.buffers.depth.setReversed(!0),L=F.createFramebuffer(),z=F.createFramebuffer(),$=F.createFramebuffer(),Ki=new qw(F),ne=new lT,fe=new ST(F,pi,Mt,ne,mi,vt,Ki),C=new Hw(R),T=new WM(F),Et=new Cw(F,T),H=new Vw(F,T,Ki,Et),ct=new Xw(F,H,T,Et,Ki),I=new $w(F,mi,fe),it=new Lw(ne),st=new oT(R,C,pi,mi,Et,it),yt=new RT(R,ne),bt=new hT,et=new gT(pi),Ot=new Rw(R,C,Mt,ct,p,l),_t=new MT(R,ct,mi),It=new CT(F,Ki,mi,Mt),Q=new Pw(F,pi,Ki),ht=new Ww(F,pi,Ki),Ki.programs=st.programs,R.capabilities=mi,R.extensions=pi,R.properties=ne,R.renderLists=bt,R.shadowMap=_t,R.state=Mt,R.info=Ki}v!==jn&&(P=new Kw(v,i.width,i.height,o,s,r));let ut=new D0(R,F);this.xr=ut,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let E=pi.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=pi.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return Rt},this.setPixelRatio=function(E){E===void 0||E===Rt||(Rt=E,this.setSize(Ft,Xt,!1))},this.getSize=function(E){return E.set(Ft,Xt)},this.setSize=function(E,U,Z=!0){if(ut.isPresenting){ee("WebGLRenderer: Can't change size while VR device is presenting.");return}Ft=E,Xt=U,i.width=Math.floor(E*Rt),i.height=Math.floor(U*Rt),Z===!0&&(i.style.width=E+"px",i.style.height=U+"px"),P!==null&&P.setSize(i.width,i.height),this.setViewport(0,0,E,U)},this.getDrawingBufferSize=function(E){return E.set(Ft*Rt,Xt*Rt).floor()},this.setDrawingBufferSize=function(E,U,Z){Ft=E,Xt=U,Rt=Z,i.width=Math.floor(E*Z),i.height=Math.floor(U*Z),P!==null&&P.setSize(i.width,i.height),this.setViewport(0,0,E,U)},this.setEffects=function(E){if(v===jn){re("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let U=0;U<E.length;U++)if(E[U].isOutputPass===!0){ee("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(Pt)},this.getViewport=function(E){return E.copy(te)},this.setViewport=function(E,U,Z,G){E.isVector4?te.set(E.x,E.y,E.z,E.w):te.set(E,U,Z,G),Mt.viewport(Pt.copy(te).multiplyScalar(hs()).round())},this.getScissor=function(E){return E.copy(He)},this.setScissor=function(E,U,Z,G){E.isVector4?He.set(E.x,E.y,E.z,E.w):He.set(E,U,Z,G),Mt.scissor(Nt.copy(He).multiplyScalar(hs()).round())},this.getScissorTest=function(){return Qe},this.setScissorTest=function(E){Mt.setScissorTest(Qe=E)},this.setOpaqueSort=function(E){ce=E},this.setTransparentSort=function(E){Ri=E},this.getClearColor=function(E){return E.copy(Ot.getClearColor())},this.setClearColor=function(){Ot.setClearColor(...arguments)},this.getClearAlpha=function(){return Ot.getClearAlpha()},this.setClearAlpha=function(){Ot.setClearAlpha(...arguments)},this.clear=function(E=!0,U=!0,Z=!0){let G=0;if(E){let W=!1;if(nt!==null){let St=nt.texture.format;W=m.has(St)}if(W){let St=nt.texture.type,Bt=g.has(St),wt=Ot.getClearColor(),Ut=Ot.getClearAlpha(),Kt=wt.r,oe=wt.g,Le=wt.b;Bt?(y[0]=Kt,y[1]=oe,y[2]=Le,y[3]=Ut,F.clearBufferuiv(F.COLOR,0,y)):(S[0]=Kt,S[1]=oe,S[2]=Le,S[3]=Ut,F.clearBufferiv(F.COLOR,0,S))}else G|=F.COLOR_BUFFER_BIT}U&&(G|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Z&&(G|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G!==0&&F.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),N=E},this.dispose=function(){i.removeEventListener("webglcontextlost",ve,!1),i.removeEventListener("webglcontextrestored",Wt,!1),i.removeEventListener("webglcontextcreationerror",Lt,!1),P!==null&&P.dispose(),Ot.dispose(),bt.dispose(),et.dispose(),fe.dispose(),ne.dispose(),C.dispose(),ct.dispose(),H.dispose(),Et.dispose(),It.dispose(),st.dispose(),ut.dispose(),ut.removeEventListener("sessionstart",Og),ut.removeEventListener("sessionend",zg),Fa.stop()};function ve(E){E.preventDefault(),u0("WebGLRenderer: Context Lost."),k=!0}function Wt(){u0("WebGLRenderer: Context Restored."),k=!1;let E=Ki.autoReset,U=_t.enabled,Z=_t.autoUpdate,G=_t.needsUpdate,W=_t.type;se(),Ki.autoReset=E,_t.enabled=U,_t.autoUpdate=Z,_t.needsUpdate=G,_t.type=W}function Lt(E){re("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function ye(E){let U=E.target;U.removeEventListener("dispose",ye),Oi(U)}function Oi(E){As(E),ne.remove(E)}function As(E){let U=ne.get(E).programs;U!==void 0&&(U.forEach(function(Z){st.releaseProgram(Z)}),(E.isShaderMaterial||E.isNodeMaterial)&&st.releaseShaderCache(E))}this.renderBufferDirect=function(E,U,Z,G,W,St){U===null&&(U=$n);let Bt=W.isMesh&&W.matrixWorld.determinantAffine()<0,wt=j_(E,U,Z,G,W);Mt.setMaterial(G,Bt);let Ut=Z.index,Kt=1;if(G.wireframe===!0){if(Ut=H.getWireframeAttribute(Z),Ut===void 0)return;Kt=2}let oe=Z.drawRange,Le=Z.attributes.position,Vt=oe.start*Kt,Te=(oe.start+oe.count)*Kt;St!==null&&(Vt=Math.max(Vt,St.start*Kt),Te=Math.min(Te,(St.start+St.count)*Kt)),Ut!==null?(Vt=Math.max(Vt,0),Te=Math.min(Te,Ut.count)):Le!=null&&(Vt=Math.max(Vt,0),Te=Math.min(Te,Le.count));let Pi=Te-Vt;if(Pi<0||Pi===1/0)return;Et.setup(W,G,wt,Z,Ut);let oi,ti=Q;if(Ut!==null&&(oi=T.get(Ut),ti=ht,ti.setIndex(oi)),W.isMesh)G.wireframe===!0?(Mt.setLineWidth(G.wireframeLinewidth*hs()),ti.setMode(F.LINES)):ti.setMode(F.TRIANGLES);else if(W.isLine){let xn=G.linewidth;xn===void 0&&(xn=1),Mt.setLineWidth(xn*hs()),W.isLineSegments?ti.setMode(F.LINES):W.isLineLoop?ti.setMode(F.LINE_LOOP):ti.setMode(F.LINE_STRIP)}else W.isPoints?ti.setMode(F.POINTS):W.isSprite&&ti.setMode(F.TRIANGLES);if(W.isBatchedMesh)if(pi.get("WEBGL_multi_draw"))ti.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let xn=W._multiDrawStarts,Ht=W._multiDrawCounts,Pn=W._multiDrawCount,Ve=Ut?T.get(Ut).bytesPerElement:1,Oa=ne.get(G).currentProgram.getUniforms();for(let yn=0;yn<Pn;yn++)Oa.setValue(F,"_gl_DrawID",yn),ti.render(xn[yn]/Ve,Ht[yn])}else if(W.isInstancedMesh)ti.renderInstances(Vt,Pi,W.count);else if(Z.isInstancedBufferGeometry){let xn=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,Ht=Math.min(Z.instanceCount,xn);ti.renderInstances(Vt,Pi,Ht)}else ti.render(Vt,Pi)};function Fg(E,U,Z,G){N!==null&&E.isNodeMaterial&&N.setObject(G,E),Ci===!0&&it.setState(E,Z,!1),E.transparent===!0&&E.side===ii&&E.forceSinglePass===!1?(E.side=gi,E.needsUpdate=!0,rc(E,U,G),E.side=ur,E.needsUpdate=!0,rc(E,U,G),E.side=ii):rc(E,U,G)}this.compile=function(E,U,Z=null){Z===null&&(Z=E),N!==null&&N.renderStart(E,U,Z),_=et.get(Z),_.init(U),b.push(_),Z.traverseVisible(function(W){W.isLight&&W.layers.test(U.layers)&&(_.pushLight(W),W.castShadow&&_.pushShadow(W))}),E!==Z&&E.traverseVisible(function(W){W.isLight&&W.layers.test(U.layers)&&(_.pushLight(W),W.castShadow&&_.pushShadow(W))}),_.setupLights(),N!==null&&N.updateLights(_.state.lightsArray),ls=this.localClippingEnabled,Ci=it.init(this.clippingPlanes,ls),Ci===!0&&it.setGlobalState(this.clippingPlanes,U),N!==null&&_t.render(_.state.shadowsArray,Z,U);let G=new Set;return E.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let St=W.material;if(St)if(Array.isArray(St))for(let Bt=0;Bt<St.length;Bt++){let wt=St[Bt];Fg(wt,Z,U,W),G.add(wt)}else Fg(St,Z,U,W),G.add(St)}),_=b.pop(),N!==null&&N.renderEnd(),G},this.compileAsync=function(E,U,Z=null){let G=this.compile(E,U,Z);return new Promise(W=>{function St(){if(G.forEach(function(Bt){let Ut=ne.get(Bt).currentProgram;(Ut===void 0||Ut.isReady())&&G.delete(Bt)}),G.size===0){W(E);return}setTimeout(St,10)}pi.get("KHR_parallel_shader_compile")!==null?St():setTimeout(St,10)})};let im=null;function Z_(E){im&&im(E)}function Og(){Fa.stop()}function zg(){Fa.start()}let Fa=new kx;Fa.setAnimationLoop(Z_),typeof self<"u"&&Fa.setContext(self),this.setAnimationLoop=function(E){im=E,ut.setAnimationLoop(E),E===null?Fa.stop():Fa.start()},ut.addEventListener("sessionstart",Og),ut.addEventListener("sessionend",zg),this.render=function(E,U){if(U!==void 0&&U.isCamera!==!0){re("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(k===!0)return;N!==null&&N.renderStart(E,U);let Z=ut.enabled===!0&&ut.isPresenting===!0,G=P!==null&&(nt===null||Z)&&P.begin(R,nt);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),ut.enabled===!0&&ut.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(ut.cameraAutoUpdate===!0&&ut.updateCamera(U),U=ut.getCamera()),E.isScene===!0&&E.onBeforeRender(R,E,U,nt),_=et.get(E,b.length),_.init(U),_.state.textureUnits=fe.getTextureUnits(),b.push(_),di.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),U.isArrayCamera?dn.setFromArrayCamera(U):Ie.setFromProjectionMatrix(di,ds,U.reversedDepth),ls=this.localClippingEnabled,Ci=it.init(this.clippingPlanes,ls),M=bt.get(E,x.length),M.init(),x.push(M),this.info.render.frame++,ut.enabled===!0&&ut.isPresenting===!0){let Bt=R.xr.getDepthSensingMesh();Bt!==null&&nm(Bt,U,-1/0,R.sortObjects)}nm(E,U,0,R.sortObjects),M.finish(),N!==null&&N.updateLights(_.state.lightsArray),R.sortObjects===!0&&M.sort(ce,Ri),cs=ut.enabled===!1||ut.isPresenting===!1||ut.hasDepthSensing()===!1,cs&&Ot.addToRenderList(M,E),this.info.autoReset===!0&&this.info.reset(),Ci===!0&&it.beginShadows();let W=_.state.shadowsArray;if(_t.render(W,E,U),Ci===!0&&it.endShadows(),(G&&P.hasRenderPass())===!1){let Bt=M.opaque,wt=M.transmissive;if(_.setupLights(),U.isArrayCamera){let Ut=U.cameras;if(wt.length>0)for(let Kt=0,oe=Ut.length;Kt<oe;Kt++){let Le=Ut[Kt];Hg(Bt,wt,E,Le)}cs&&Ot.render(E);for(let Kt=0,oe=Ut.length;Kt<oe;Kt++){let Le=Ut[Kt];Bg(M,E,Le,Le.viewport)}}else wt.length>0&&Hg(Bt,wt,E,U),cs&&Ot.render(E),Bg(M,E,U)}nt!==null&&q===0&&(fe.updateMultisampleRenderTarget(nt),fe.updateRenderTargetMipmap(nt)),G&&P.end(R),E.isScene===!0&&E.onAfterRender(R,E,U),Et.resetDefaultState(),Y=-1,rt=null,b.pop(),b.length>0?(_=b[b.length-1],fe.setTextureUnits(_.state.textureUnits),Ci===!0&&it.setGlobalState(R.clippingPlanes,_.state.camera)):_=null,x.pop(),x.length>0?M=x[x.length-1]:M=null,N!==null&&N.renderEnd()};function nm(E,U,Z,G){if(E.visible===!1)return;if(E.layers.test(U.layers)){if(E.isGroup)Z=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(U);else if(E.isLight)_.pushLight(E),E.castShadow&&_.pushShadow(E);else if(E.isSprite){let Bt=U.isArrayCamera?dn:Ie;if(!E.frustumCulled||E.intersectsFrustum(Bt)){G&&pn.setFromMatrixPosition(E.matrixWorld).applyMatrix4(di);let wt=ct.update(E),Ut=E.material;Ut.visible&&M.push(E,wt,Ut,Z,pn.z,null,U)}}else if(E.isMesh||E.isLine||E.isPoints){let Bt=U.isArrayCamera?dn:Ie;if(!E.frustumCulled||E.intersectsFrustum(Bt)){let wt=ct.update(E),Ut=E.material;if(G&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),pn.copy(E.boundingSphere.center)):(wt.boundingSphere===null&&wt.computeBoundingSphere(),pn.copy(wt.boundingSphere.center)),pn.applyMatrix4(E.matrixWorld).applyMatrix4(di)),Array.isArray(Ut)){let Kt=wt.groups;for(let oe=0,Le=Kt.length;oe<Le;oe++){let Vt=Kt[oe],Te=Ut[Vt.materialIndex];Te&&Te.visible&&M.push(E,wt,Te,Z,pn.z,Vt,U)}}else Ut.visible&&M.push(E,wt,Ut,Z,pn.z,null,U)}}}let St=E.children;for(let Bt=0,wt=St.length;Bt<wt;Bt++)nm(St[Bt],U,Z,G)}function Bg(E,U,Z,G){let{opaque:W,transmissive:St,transparent:Bt}=E;_.setupLightsView(Z),Ci===!0&&it.setGlobalState(R.clippingPlanes,Z),G&&Mt.viewport(Pt.copy(G)),W.length>0&&vu(W,U,Z),St.length>0&&vu(St,U,Z),Bt.length>0&&vu(Bt,U,Z),Mt.buffers.depth.setTest(!0),Mt.buffers.depth.setMask(!0),Mt.buffers.color.setMask(!0),Mt.setPolygonOffset(!1)}function Hg(E,U,Z,G){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;if(_.state.transmissionRenderTarget[G.id]===void 0){let Vt=pi.has("EXT_color_buffer_half_float")||pi.has("EXT_color_buffer_float");_.state.transmissionRenderTarget[G.id]=new cn(1,1,{generateMipmaps:!0,type:Vt?Fs:jn,minFilter:ps,samples:Math.max(4,mi.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ee.workingColorSpace})}let St=_.state.transmissionRenderTarget[G.id],Bt=G.viewport||Pt;St.setSize(Bt.z*R.transmissionResolutionScale,Bt.w*R.transmissionResolutionScale);let wt=R.getRenderTarget(),Ut=R.getActiveCubeFace(),Kt=R.getActiveMipmapLevel();R.setRenderTarget(St),R.getClearColor(j),Tt=R.getClearAlpha(),Tt<1&&R.setClearColor(16777215,.5),R.clear(),cs&&Ot.render(Z);let oe=R.toneMapping;R.toneMapping=fr;let Le=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),_.setupLightsView(G),Ci===!0&&it.setGlobalState(R.clippingPlanes,G),vu(E,Z,G),fe.updateMultisampleRenderTarget(St),fe.updateRenderTargetMipmap(St),pi.has("WEBGL_multisampled_render_to_texture")===!1){let Vt=!1;for(let Te=0,Pi=U.length;Te<Pi;Te++){let oi=U[Te],{object:ti,geometry:xn,material:Ht,group:Pn}=oi;if(Ht.side===ii&&ti.layers.test(G.layers)){let Ve=Ht.side;Ht.side=gi,Ht.needsUpdate=!0,Gg(ti,Z,G,xn,Ht,Pn),Ht.side=Ve,Ht.needsUpdate=!0,Vt=!0}}Vt===!0&&(fe.updateMultisampleRenderTarget(St),fe.updateRenderTargetMipmap(St))}R.setRenderTarget(wt,Ut,Kt),R.setClearColor(j,Tt),Le!==void 0&&(G.viewport=Le),R.toneMapping=oe}function vu(E,U,Z){let G=U.isScene===!0?U.overrideMaterial:null;for(let W=0,St=E.length;W<St;W++){let Bt=E[W],{object:wt,geometry:Ut,group:Kt}=Bt,oe=Bt.material;oe.allowOverride===!0&&G!==null&&(oe=G),wt.layers.test(Z.layers)&&Gg(wt,U,Z,Ut,oe,Kt)}}function Gg(E,U,Z,G,W,St){N!==null&&W.isNodeMaterial&&N.setObject(E,W),E.onBeforeRender(R,U,Z,G,W,St),E.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),W.onBeforeRender(R,U,Z,G,E,St),W.transparent===!0&&W.side===ii&&W.forceSinglePass===!1?(W.side=gi,W.needsUpdate=!0,R.renderBufferDirect(Z,U,G,W,E,St),W.side=ur,W.needsUpdate=!0,R.renderBufferDirect(Z,U,G,W,E,St),W.side=ii):R.renderBufferDirect(Z,U,G,W,E,St),E.onAfterRender(R,U,Z,G,W,St)}function Vg(E){let U=0;for(let Z of E)Z.texture!==null&&U++;return U}function rc(E,U,Z){U.isScene!==!0&&(U=$n);let G=ne.get(E),W=_.state.lights,St=_.state.shadowsArray,Bt=W.state.version,wt=st.getParameters(E,W.state,St,U,Z,_.state.lightProbeGridArray),Ut=st.getProgramCacheKey(wt),Kt=G.programs;G.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?U.environment:null,G.fog=U.fog;let oe=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;G.envMap=C.get(E.envMap||G.environment,oe),G.envMapRotation=G.environment!==null&&E.envMap===null?U.environmentRotation:E.envMapRotation,Kt===void 0&&(E.addEventListener("dispose",ye),Kt=new Map,G.programs=Kt,G.programVariants=new Map);let Le=Kt.get(Ut);if(Le!==void 0){if(G.currentProgram===Le&&G.lightsStateVersion===Bt)return qg(E,wt),Le}else wt.uniforms=st.getUniforms(E),N!==null&&E.isNodeMaterial&&N.build(E,Z,wt),E.onBeforeCompile(wt,R),Le=st.acquireProgram(wt,Ut),Kt.set(Ut,Le),G.uniforms=wt.uniforms;let Vt=G.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Vt.clippingPlanes=it.uniform),qg(E,wt),G.needsLights=tM(E),G.lightsStateVersion=Bt,G.needsLights&&(Vt.ambientLightColor.value=W.state.ambient,Vt.sunLights.value=W.state.sun,Vt.sunLightShadows.value=W.state.sunShadow,Vt.directionalLights.value=W.state.directional,Vt.directionalLightShadows.value=W.state.directionalShadow,Vt.spotLights.value=W.state.spot,Vt.spotLightShadows.value=W.state.spotShadow,Vt.rectAreaLights.value=W.state.rectArea,Vt.ltc_1.value=W.state.rectAreaLTC1,Vt.ltc_2.value=W.state.rectAreaLTC2,Vt.pointLights.value=W.state.point,Vt.pointLightShadows.value=W.state.pointShadow,Vt.hemisphereLights.value=W.state.hemi,Vt.sunShadowMatrix.value=W.state.sunShadowMatrix,Vt.sunShadowCascade.value=W.state.sunShadowCascade,Vt.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Vt.spotLightMatrix.value=W.state.spotLightMatrix,Vt.spotLightMap.value=W.state.spotLightMap,Vt.pointShadowMatrix.value=W.state.pointShadowMatrix),G.numLightProbeGrids=Vg(_.state.lightProbeGridArray),G.currentProgram=Le,G.uniformsList=null,Le}function J_(E,U,Z,G,W){let St=ne.get(E),Bt=St.currentProgram.id+","+G+","+W,wt=St.programVariants.get(Bt);return wt===void 0?(wt=rc(E,U,Z),St.programVariants.set(Bt,wt)):(St.currentProgram=wt,St.uniformsList=null,St.outputColorSpace=G,St.toneMapping=W),wt}function Wg(E){if(E.uniformsList===null){let U=E.currentProgram.getUniforms();E.uniformsList=pl.seqWithValue(U.seq,E.uniforms)}return E.uniformsList}function qg(E,U){let Z=ne.get(E);Z.outputColorSpace=U.outputColorSpace,Z.batching=U.batching,Z.batchingColor=U.batchingColor,Z.instancing=U.instancing,Z.instancingColor=U.instancingColor,Z.instancingMorph=U.instancingMorph,Z.skinning=U.skinning,Z.morphTargets=U.morphTargets,Z.morphNormals=U.morphNormals,Z.morphColors=U.morphColors,Z.morphTargetsCount=U.morphTargetsCount,Z.numClippingPlanes=U.numClippingPlanes,Z.numIntersection=U.numClipIntersection,Z.vertexAlphas=U.vertexAlphas,Z.vertexTangents=U.vertexTangents,Z.toneMapping=U.toneMapping}function j_(E,U,Z,G,W){U.isScene!==!0&&(U=$n),fe.resetTextureUnits();let St=U.fog,Bt=G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial?U.environment:null,wt=nt===null?R.outputColorSpace:nt.isXRRenderTarget===!0?nt.texture.colorSpace:Ee.workingColorSpace,Ut=G.isMeshStandardMaterial||G.isMeshLambertMaterial&&!G.envMap||G.isMeshPhongMaterial&&!G.envMap,Kt=C.get(G.envMap||Bt,Ut),oe=G.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,Le=!!Z.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),Vt=!!Z.morphAttributes.position,Te=!!Z.morphAttributes.normal,Pi=!!Z.morphAttributes.color,oi=fr;G.toneMapped&&(nt===null||nt.isXRRenderTarget===!0)&&(oi=R.toneMapping);let ti=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,xn=ti!==void 0?ti.length:0,Ht=ne.get(G),Pn=_.state.lights;if(Ci===!0&&(ls===!0||E!==rt)){let ci=E===rt&&G.id===Y;it.setState(G,E,ci)}let Ve=!1,Oa=!1;G.version===Ht.__version?Ht.needsLights&&Ht.lightsStateVersion!==Pn.state.version||W.isBatchedMesh&&Ht.batching===!1||!W.isBatchedMesh&&Ht.batching===!0||W.isBatchedMesh&&Ht.batchingColor===!0&&W._colorsTexture===null||W.isBatchedMesh&&Ht.batchingColor===!1&&W._colorsTexture!==null||W.isInstancedMesh&&Ht.instancing===!1||!W.isInstancedMesh&&Ht.instancing===!0||W.isSkinnedMesh&&Ht.skinning===!1||!W.isSkinnedMesh&&Ht.skinning===!0||W.isInstancedMesh&&Ht.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&Ht.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&Ht.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&Ht.instancingMorph===!1&&W.morphTexture!==null||Ht.envMap!==Kt||G.fog===!0&&Ht.fog!==St||Ht.numClippingPlanes!==void 0&&(Ht.numClippingPlanes!==it.numPlanes||Ht.numIntersection!==it.numIntersection)||Ht.vertexAlphas!==oe||Ht.vertexTangents!==Le||Ht.morphTargets!==Vt||Ht.morphNormals!==Te||Ht.morphColors!==Pi||Ht.morphTargetsCount!==xn||Ht.numLightProbeGrids!==Vg(_.state.lightProbeGridArray)?Ve=!0:(Ht.outputColorSpace!==wt||Ht.toneMapping!==oi)&&(Oa=!0):(Ve=!0,Ht.__version=G.version);let yn=Ht.currentProgram;(Ve===!0||Oa===!0)&&(yn=Oa===!0?J_(G,U,W,wt,oi):rc(G,U,W),N&&G.isNodeMaterial&&N.onUpdateProgram(G,yn,Ht));let xu=!1,Zr=!1,za=!1,Fe=yn.getUniforms(),an=Ht.uniforms;if(Mt.useProgram(yn.program)&&(xu=!0,Zr=!0,za=!0),G.id!==Y&&(Y=G.id,Zr=!0),xu||rt!==E){Mt.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),Fe.setValue(F,"projectionMatrix",E.projectionMatrix),Fe.setValue(F,"viewMatrix",E.matrixWorldInverse);let Zi=Fe.map.cameraPosition;Zi!==void 0&&Zi.setValue(F,Es.setFromMatrixPosition(E.matrixWorld)),mi.logarithmicDepthBuffer&&Fe.setValue(F,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&Fe.setValue(F,"isOrthographic",E.isOrthographicCamera===!0),rt!==E&&(rt=E,Zr=!0,za=!0)}if(Ht.needsLights&&(Pn.state.sunShadowMap.length>0&&Fe.setValue(F,"sunShadowMap",Pn.state.sunShadowMap,fe),Pn.state.directionalShadowMap.length>0&&Fe.setValue(F,"directionalShadowMap",Pn.state.directionalShadowMap,fe),Pn.state.spotShadowMap.length>0&&Fe.setValue(F,"spotShadowMap",Pn.state.spotShadowMap,fe),Pn.state.pointShadowMap.length>0&&Fe.setValue(F,"pointShadowMap",Pn.state.pointShadowMap,fe)),W.isSkinnedMesh){Fe.setOptional(F,W,"bindMatrix"),Fe.setOptional(F,W,"bindMatrixInverse");let ci=W.skeleton;ci&&(ci.boneTexture===null&&ci.computeBoneTexture(),Fe.setValue(F,"boneTexture",ci.boneTexture,fe))}W.isBatchedMesh&&(Fe.setOptional(F,W,"batchingTexture"),Fe.setValue(F,"batchingTexture",W._matricesTexture,fe),Fe.setOptional(F,W,"batchingIdTexture"),Fe.setValue(F,"batchingIdTexture",W._indirectTexture,fe),Fe.setOptional(F,W,"batchingColorTexture"),W._colorsTexture!==null&&Fe.setValue(F,"batchingColorTexture",W._colorsTexture,fe));let Rs=Z.morphAttributes;if((Rs.position!==void 0||Rs.normal!==void 0||Rs.color!==void 0)&&I.update(W,Z,yn),(Zr||Ht.receiveShadow!==W.receiveShadow)&&(Ht.receiveShadow=W.receiveShadow,Fe.setValue(F,"receiveShadow",W.receiveShadow)),(G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial)&&G.envMap===null&&U.environment!==null&&(an.envMapIntensity.value=U.environmentIntensity),an.dfgLUT!==void 0&&(an.dfgLUT.value=IT()),Zr){if(Fe.setValue(F,"toneMappingExposure",R.toneMappingExposure),Ht.needsLights&&Q_(an,za),St&&G.fog===!0&&yt.refreshFogUniforms(an,St),yt.refreshMaterialUniforms(an,G,Rt,Xt,_.state.transmissionRenderTarget[E.id]),Ht.needsLights&&Ht.numLightProbeGrids>0){let ci=w,Zi=0;for(let ir of _.state.lightProbeGridArray)ir.texture!==null&&(ci.textures[Zi]=ir.texture,ci.min[Zi]=ir.boundingBox.min,ci.max[Zi]=ir.boundingBox.max,ci.resolution[Zi]=ir.resolution,ci.intensity[Zi]=ir.intensity,Zi++);for(let ir in ci)ci[ir].length=Zi;an.probesSH.value=ci.textures,an.probesMin.value=ci.min,an.probesMax.value=ci.max,an.probesResolution.value=ci.resolution,an.probesIntensity.value=ci.intensity}pl.upload(F,Wg(Ht),an,fe)}if(G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(pl.upload(F,Wg(Ht),an,fe),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&Fe.setValue(F,"center",W.center),Fe.setValue(F,"modelViewMatrix",W.modelViewMatrix),Fe.setValue(F,"normalMatrix",W.normalMatrix),Fe.setValue(F,"modelMatrix",W.matrixWorld),G.uniformsGroups!==void 0){let ci=G.uniformsGroups;for(let Zi=0,ir=ci.length;Zi<ir;Zi++){let Xg=ci[Zi];It.update(Xg,yn),It.bind(Xg,yn)}}return yn}function Q_(E,U){E.ambientLightColor.needsUpdate=U,E.sunLights.needsUpdate=U,E.sunLightShadows.needsUpdate=U,E.directionalLights.needsUpdate=U,E.directionalLightShadows.needsUpdate=U,E.pointLights.needsUpdate=U,E.pointLightShadows.needsUpdate=U,E.spotLights.needsUpdate=U,E.spotLightShadows.needsUpdate=U,E.rectAreaLights.needsUpdate=U,E.hemisphereLights.needsUpdate=U}function tM(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return K},this.getActiveMipmapLevel=function(){return q},this.getRenderTarget=function(){return nt},this.setRenderTargetTextures=function(E,U,Z){let G=ne.get(E);G.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),ne.get(E.texture).__webglTexture=U,ne.get(E.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:Z,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,U){let Z=ne.get(E);Z.__webglFramebuffer=U,Z.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(E,U=0,Z=0){nt=E,K=U,q=Z;let G=null,W=!1,St=!1;if(E){let wt=ne.get(E);if(wt.__useDefaultFramebuffer!==void 0){Mt.bindFramebuffer(F.FRAMEBUFFER,wt.__webglFramebuffer),Pt.copy(E.viewport),Nt.copy(E.scissor),ue=E.scissorTest,Mt.viewport(Pt),Mt.scissor(Nt),Mt.setScissorTest(ue),Y=-1;return}else if(wt.__webglFramebuffer===void 0)fe.setupRenderTarget(E);else if(wt.__hasExternalTextures)fe.rebindTextures(E,ne.get(E.texture).__webglTexture,ne.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let oe=E.depthTexture;if(wt.__boundDepthTexture!==oe){if(oe!==null&&ne.has(oe)&&(E.width!==oe.image.width||E.height!==oe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");fe.setupDepthRenderbuffer(E)}}let Ut=E.texture;(Ut.isData3DTexture||Ut.isDataArrayTexture||Ut.isCompressedArrayTexture)&&(St=!0);let Kt=ne.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Kt[U])?G=Kt[U][Z]:G=Kt[U],W=!0):E.samples>0&&fe.useMultisampledRTT(E)===!1?G=ne.get(E).__webglMultisampledFramebuffer:Array.isArray(Kt)?G=Kt[Z]:G=Kt,Pt.copy(E.viewport),Nt.copy(E.scissor),ue=E.scissorTest}else Pt.copy(te).multiplyScalar(Rt).round(),Nt.copy(He).multiplyScalar(Rt).round(),ue=Qe;if(Z!==0&&(G=L),Mt.bindFramebuffer(F.FRAMEBUFFER,G)&&Mt.drawBuffers(E,G),Mt.viewport(Pt),Mt.scissor(Nt),Mt.setScissorTest(ue),W){let wt=ne.get(E.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+U,wt.__webglTexture,Z)}else if(St){let wt=U;for(let Ut=0;Ut<E.textures.length;Ut++){let Kt=ne.get(E.textures[Ut]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+Ut,Kt.__webglTexture,Z,wt)}}else if(E!==null&&Z!==0){let wt=ne.get(E.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,wt.__webglTexture,Z)}Y=-1};function $g(E){let U=ne.get(E);return(U.__readFormat!==E.format||U.__readType!==E.type)&&(U.__readFormat=E.format,U.__readType=E.type,U.__formatReadable=mi.textureFormatReadable(E.format),U.__typeReadable=mi.textureTypeReadable(E.type)),U}this.readRenderTargetPixels=function(E,U,Z,G,W,St,Bt,wt=0){if(!(E&&E.isWebGLRenderTarget)){re("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ut=ne.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Bt!==void 0&&(Ut=Ut[Bt]),Array.isArray(Ut)&&(Ut=Ut[0]),Ut){let Kt=Mt.getBoundFramebuffer(F.READ_FRAMEBUFFER);Mt.bindFramebuffer(F.READ_FRAMEBUFFER,Ut);try{let oe=E.textures[wt],Le=oe.format,Vt=oe.type;E.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+wt);let Te=$g(oe);if(Te.__formatReadable===!1){re("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Te.__typeReadable===!1){re("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=E.width-G&&Z>=0&&Z<=E.height-W&&F.readPixels(U,Z,G,W,vt.convert(Le),vt.convert(Vt),St)}finally{Mt.bindFramebuffer(F.READ_FRAMEBUFFER,Kt)}}},this.readRenderTargetPixelsAsync=async function(E,U,Z,G,W,St,Bt,wt=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ut=ne.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Bt!==void 0&&(Ut=Ut[Bt]),Array.isArray(Ut)&&(Ut=Ut[0]),Ut)if(U>=0&&U<=E.width-G&&Z>=0&&Z<=E.height-W){let Kt=Mt.getBoundFramebuffer(F.READ_FRAMEBUFFER);Mt.bindFramebuffer(F.READ_FRAMEBUFFER,Ut);let oe=E.textures[wt],Le=oe.format,Vt=oe.type;E.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+wt);let Te=$g(oe);if(Te.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Te.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Pi=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,Pi),F.bufferData(F.PIXEL_PACK_BUFFER,St.byteLength,F.STREAM_READ),F.readPixels(U,Z,G,W,vt.convert(Le),vt.convert(Vt),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),Mt.bindFramebuffer(F.READ_FRAMEBUFFER,Kt);let oi=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await ox(F,oi,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,Pi),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,St),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(Pi),F.deleteSync(oi),St}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,U=null,Z=0){let G=Math.pow(2,-Z),W=Math.floor(E.image.width*G),St=Math.floor(E.image.height*G),Bt=U!==null?U.x:0,wt=U!==null?U.y:0;fe.setTexture2D(E,0),Mt.activeTexture(F.TEXTURE0),F.copyTexSubImage2D(F.TEXTURE_2D,Z,0,0,Bt,wt,W,St),Mt.unbindTexture()},this.copyTextureToTexture=function(E,U,Z=null,G=null,W=0,St=0){let Bt,wt,Ut,Kt,oe,Le,Vt,Te,Pi,oi=E.isCompressedTexture?E.mipmaps[St]:E.image;if(Z!==null)Bt=Z.max.x-Z.min.x,wt=Z.max.y-Z.min.y,Ut=Z.isBox3?Z.max.z-Z.min.z:1,Kt=Z.min.x,oe=Z.min.y,Le=Z.isBox3?Z.min.z:0;else{let Fe=Math.pow(2,-W);Bt=Math.floor(E.width*Fe),wt=Math.floor(E.height*Fe),E.isDataArrayTexture?Ut=oi.depth:E.isData3DTexture?Ut=Math.floor(oi.depth*Fe):Ut=1,Kt=0,oe=0,Le=0}G!==null?(Vt=G.x,Te=G.y,Pi=G.z):(Vt=0,Te=0,Pi=0);let ti=vt.convert(U.format),xn=vt.convert(U.type),Ht;U.isData3DTexture?(fe.setTexture3D(U,0),Ht=F.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(fe.setTexture2DArray(U,0),Ht=F.TEXTURE_2D_ARRAY):(fe.setTexture2D(U,0),Ht=F.TEXTURE_2D),Mt.activeTexture(F.TEXTURE0),Mt.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,U.flipY),Mt.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),Mt.pixelStorei(F.UNPACK_ALIGNMENT,U.unpackAlignment);let Pn=Mt.getParameter(F.UNPACK_ROW_LENGTH),Ve=Mt.getParameter(F.UNPACK_IMAGE_HEIGHT),Oa=Mt.getParameter(F.UNPACK_SKIP_PIXELS),yn=Mt.getParameter(F.UNPACK_SKIP_ROWS),xu=Mt.getParameter(F.UNPACK_SKIP_IMAGES);Mt.pixelStorei(F.UNPACK_ROW_LENGTH,oi.width),Mt.pixelStorei(F.UNPACK_IMAGE_HEIGHT,oi.height),Mt.pixelStorei(F.UNPACK_SKIP_PIXELS,Kt),Mt.pixelStorei(F.UNPACK_SKIP_ROWS,oe),Mt.pixelStorei(F.UNPACK_SKIP_IMAGES,Le);let Zr=E.isDataArrayTexture||E.isData3DTexture,za=U.isDataArrayTexture||U.isData3DTexture;if(E.isDepthTexture){let Fe=ne.get(E),an=ne.get(U),Rs=ne.get(Fe.__renderTarget),ci=ne.get(an.__renderTarget);Mt.bindFramebuffer(F.READ_FRAMEBUFFER,Rs.__webglFramebuffer),Mt.bindFramebuffer(F.DRAW_FRAMEBUFFER,ci.__webglFramebuffer);for(let Zi=0;Zi<Ut;Zi++)Zr&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,ne.get(E).__webglTexture,W,Le+Zi),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,ne.get(U).__webglTexture,St,Pi+Zi)),F.blitFramebuffer(Kt,oe,Kt+Bt,oe+wt,Vt,Te,Vt+Bt,Te+wt,F.DEPTH_BUFFER_BIT,F.NEAREST);Mt.bindFramebuffer(F.READ_FRAMEBUFFER,null),Mt.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(W!==0||E.isRenderTargetTexture||ne.has(E)){let Fe=ne.get(E),an=ne.get(U);Mt.bindFramebuffer(F.READ_FRAMEBUFFER,z),Mt.bindFramebuffer(F.DRAW_FRAMEBUFFER,$);for(let Rs=0;Rs<Ut;Rs++)Zr?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Fe.__webglTexture,W,Le+Rs):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Fe.__webglTexture,W),za?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,an.__webglTexture,St,Pi+Rs):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,an.__webglTexture,St),W!==0?F.blitFramebuffer(Kt,oe,Kt+Bt,oe+wt,Vt,Te,Vt+Bt,Te+wt,F.COLOR_BUFFER_BIT,F.NEAREST):za?F.copyTexSubImage3D(Ht,St,Vt,Te,Pi+Rs,Kt,oe,Bt,wt):F.copyTexSubImage2D(Ht,St,Vt,Te,Kt,oe,Bt,wt);Mt.bindFramebuffer(F.READ_FRAMEBUFFER,null),Mt.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else za?E.isDataTexture||E.isData3DTexture?F.texSubImage3D(Ht,St,Vt,Te,Pi,Bt,wt,Ut,ti,xn,oi.data):U.isCompressedArrayTexture?F.compressedTexSubImage3D(Ht,St,Vt,Te,Pi,oi.width,oi.height,Ut,ti,oi.data):F.texSubImage3D(Ht,St,Vt,Te,Pi,Bt,wt,Ut,ti,xn,oi):E.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,St,Vt,Te,Bt,wt,ti,xn,oi.data):E.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,St,Vt,Te,oi.width,oi.height,ti,oi.data):F.texSubImage2D(F.TEXTURE_2D,St,Vt,Te,Bt,wt,ti,xn,oi);Mt.pixelStorei(F.UNPACK_ROW_LENGTH,Pn),Mt.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Ve),Mt.pixelStorei(F.UNPACK_SKIP_PIXELS,Oa),Mt.pixelStorei(F.UNPACK_SKIP_ROWS,yn),Mt.pixelStorei(F.UNPACK_SKIP_IMAGES,xu),St===0&&U.generateMipmaps===!0&&U.mipmapsAutoUpdate===!0&&F.generateMipmap(Ht),Mt.unbindTexture()},this.initRenderTarget=function(E){ne.get(E).__webglFramebuffer===void 0&&fe.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?fe.setTextureCube(E,0):E.isData3DTexture?fe.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?fe.setTexture2DArray(E,0):fe.setTexture2D(E,0),Mt.unbindTexture()},this.resetState=function(){K=0,q=0,nt=null,Mt.reset(),Et.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ds}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let i=this.getContext();i.drawingBufferColorSpace=Ee._getDrawingBufferColorSpace(t),i.unpackColorSpace=Ee._getUnpackColorSpace()}}});function Ue(e,t,i,n,s=0,r=.5,a=.5){if(e===null){to.visible=!1,Qa.visible=!0;return}to.visible=!0,Qa.visible=!1,ja.uMode.value=e,ja.uA.value.set(t),ja.uB.value.set(i),ja.uC.value.set(n||i),ja.uDir.value=s,ja.uP.value.set(r,a)}function $x(e){wi=new vd({canvas:e,antialias:!1,alpha:!1,stencil:!1,powerPreference:"high-performance",preserveDrawingBuffer:!1}),wi.outputColorSpace=qa,wi.autoClear=!1,Sd=new cn(4,4,{samples:4,stencilBuffer:!0,depthBuffer:!0}),Bi.tScene.value=Sd.texture,N0(),addEventListener("resize",N0)}function N0(){_d=innerWidth,Md=innerHeight,Hi=_d/Md;let e=Math.min(devicePixelRatio||1,2)*U0;wi.setPixelRatio(e),wi.setSize(_d,Md,!1);let t=Math.round(_d*e),i=Math.round(Md*e);Sd.setSize(t,i),Bi.uRes.value.set(t,i),Si.aspect=Hi,Si.updateProjectionMatrix(),Zc.left=-Hi,Zc.right=Hi,Zc.updateProjectionMatrix()}function Xx(e){O0.on||(e>1/42?Kc+=e:Kc=Math.max(0,Kc-e*.6),Kc>1.6&&U0>.55&&(U0-=.15,Kc=0,N0()))}function Yx(){wi.setRenderTarget(Sd),wi.clear(),wi.render(ui,Si),wi.clearDepth(),wi.render(Jc,Zc),wi.setRenderTarget(null),wi.render(qx,Zc)}function gr(e){bd.copy(e).project(Si),bd.z<1&&Bi.uCenter.value.set(lt(bd.x*.5+.5,.1,.9),lt(bd.y*.5+.5,.1,.9))}function We(e,t=1){let i=new Gt(e);Bi.uFlash.value.set(i.r,i.g,i.b,t),At.flash=t}function Os(...e){At.ink=e.map(t=>({d:t[0],a:t[1],b:t[2],th:t[3]??.45}))}function Kx(e){k0+=e,Bi.uTime.value=(Bi.uTime.value+e)%600,At.shake*=Math.exp(-7*e),At.chroma*=Math.exp(-6*e),At.zoom*=Math.exp(-7*e),At.lines*=Math.exp(-4*e),At.flash*=Math.exp(-9*e),At.tear*=Math.exp(-8*e),At.fov*=Math.exp(-6*e),At.roll*=Math.exp(-6*e),At.bars=Ti(At.bars,At.barsTo,14,e),Bi.uChroma.value=At.chroma,Bi.uZoom.value=Math.min(.5,At.zoom),Bi.uLines.value=Math.max(At.lines,At.linesHold),Bi.uFlash.value.w=At.flash<.02?0:At.flash,Bi.uBars.value=At.bars<.002?0:At.bars,Bi.uTear.value=At.tear;let t=At.ink[0];t?(Bi.uInk.value=1,Bi.uInkA.value.set(t.a),Bi.uInkB.value.set(t.b),Bi.uInkTh.value=t.th,t.d-=e,t.d<=0&&At.ink.shift()):Bi.uInk.value=0,Si.position.copy(Gi.pos),Si.up.set(0,1,0),Si.lookAt(Gi.look);let i=At.shake*At.shake,n=r=>Math.sin(k0*61*r+r*9)*.6+Math.sin(k0*97*r+r*3)*.4;Si.rotateZ(Gi.roll+At.roll+n(1.1)*i*.06),Si.rotateX(n(1)*i*.05),Si.rotateY(n(.9)*i*.05);let s=Gi.fov+At.fov;Math.abs(s-Si.fov)>.01&&(Si.fov=s,Si.updateProjectionMatrix()),Si.updateMatrixWorld()}function zs(e,t,i,n={}){let s=document.createElement("canvas");s.width=e,s.height=t;let r=s.getContext("2d");i(r,e,t);let a=new Ac(s);return a.colorSpace=Ln,a.anisotropy=n.aniso||4,n.repeat&&(a.wrapS=a.wrapT=ea),a}var lt,ot,Je,Ti,qt,ze,ha,V,ui,Qa,Jc,Zc,Si,wi,Sd,Bi,LT,qx,wd,ja,to,F0,U0,_d,Md,Kc,Hi,O0,At,bd,tn,k0,Gi,zn=Mi(()=>{vl();Ee.enabled=!1;lt=(e,t=0,i=1)=>e<t?t:e>i?i:e,ot=(e,t,i)=>e+(t-e)*i,Je=(e,t,i)=>(i=lt((i-e)/(t-e)),i*i*(3-2*i)),Ti=(e,t,i,n)=>ot(e,t,1-Math.exp(-i*n)),qt=(e=1,t)=>t===void 0?Math.random()*e:e+Math.random()*(t-e),ze=e=>e[Math.random()*e.length|0],ha=(e,t)=>{let i=(t-e)%(Math.PI*2);return i>Math.PI&&(i-=Math.PI*2),i<-Math.PI&&(i+=Math.PI*2),i},V=(e=0,t=0,i=0)=>new X(e,t,i),ui=new hr,Qa=new Li;ui.add(Qa);Jc=new hr,Zc=new ra(-1,1,1,-1,-10,10),Si=new In(60,1,.08,400),Bi={tScene:{value:null},uRes:{value:new ge(1,1)},uTime:{value:0},uChroma:{value:0},uZoom:{value:0},uLines:{value:0},uInk:{value:0},uInkTh:{value:.45},uBars:{value:0},uVig:{value:.25},uSat:{value:1.08},uCenter:{value:new ge(.5,.5)},uLineCol:{value:new Gt("#fff")},uInkA:{value:new Gt("#0a0508")},uInkB:{value:new Gt("#fff")},uFlash:{value:new Ae(1,1,1,0)},uTear:{value:0}},LT=new ae({uniforms:Bi,depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }",fragmentShader:`
precision highp float;
varying vec2 vUv;
uniform sampler2D tScene; uniform vec2 uRes,uCenter;
uniform float uTime,uChroma,uZoom,uLines,uInk,uInkTh,uBars,uVig,uSat,uTear;
uniform vec3 uLineCol,uInkA,uInkB; uniform vec4 uFlash;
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
void main(){
  vec2 uv=vUv, asp=vec2(uRes.x/uRes.y,1.); if(asp.x<1.) asp/=asp.x*1.25;
  if(uTear>.001){ float b=floor(uv.y*26.); uv.x+=(h1(b+floor(uTime*24.))-.5)*uTear*step(.55,h1(b*3.+floor(uTime*20.))); }
  vec2 d=uv-uCenter; vec3 c;
  if(uZoom>.002){ c=vec3(0.); float j=h1(dot(uv,vec2(91.7,37.3)))*.5;
    for(int i=0;i<9;i++){ float t=(float(i)+j)/9.; vec2 q=uCenter+d*(1.-uZoom*t);
      c+=vec3(texture2D(tScene,q+d*uChroma).r,texture2D(tScene,q).g,texture2D(tScene,q-d*uChroma).b); }
    c/=9.; }
  else if(uChroma>.001) c=vec3(texture2D(tScene,uv+d*uChroma).r,texture2D(tScene,uv).g,texture2D(tScene,uv-d*uChroma).b);
  else c=texture2D(tScene,uv).rgb;
  float l=dot(c,vec3(.299,.587,.114));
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
  gl_FragColor=vec4(c,1.);
}`}),qx=new hr,wd=new ei;wd.setAttribute("position",new Oe(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3));wd.setAttribute("uv",new Oe(new Float32Array([0,0,2,0,0,2]),2));{let e=new Jt(wd,LT);e.frustumCulled=!1,qx.add(e)}ja={uMode:{value:0},uA:{value:new Gt},uB:{value:new Gt},uC:{value:new Gt},uTime:Bi.uTime,uRes:Bi.uRes,uDir:{value:0},uP:{value:new ge(.5,.5)}},to=new Jt(wd,new ae({uniforms:ja,depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.9999,1.); }",fragmentShader:`precision highp float; varying vec2 vUv; uniform float uMode,uTime,uDir; uniform vec2 uRes,uP; uniform vec3 uA,uB,uC;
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
  } else { // ink flames rising
    float n=ns(vec2(p.x*5.,p.y*2.6-uTime*3.2))*.6+ns(vec2(p.x*12.,p.y*6.-uTime*5.))*.4; float y=p.y+.5; float v=n+ (.62-y)*.95;
    c=mix(uA,uB,step(.62,v)); c=mix(c,uC,step(.92,v)); }
  gl_FragColor=vec4(c,1.);
}`}));to.frustumCulled=!1;to.renderOrder=-1e3;to.visible=!1;ui.add(to);F0=()=>to.visible,U0=1,_d=1,Md=1,Kc=0;Hi=1;O0={on:!1};At={shake:0,chroma:0,zoom:0,lines:0,linesHold:0,bars:0,barsTo:0,flash:0,tear:0,ink:[],fov:0,roll:0},bd=V();tn=(e="#e8281e")=>Os([.05,"#0a0508","#ffffff",.4],[.05,"#ffffff","#0a0508",.45],[.05,"#0a0508",e,.42],[.04,"#ffffff","#0a0508",.5]),k0=0,Gi={pos:V(0,3,9),look:V(0,2,0),fov:60,roll:0}});var Qn,Zx=Mi(()=>{Qn={bpm:140,tracks:{menu:{at:.1,dur:27.428571,loop:0},match:{at:.1,dur:27.428571,loop:0},boss:{at:.1,dur:27.428571,loop:0},edit:{at:.1,dur:24.428571,loop:.428571},m_drift:{at:.1,dur:49.230771,loop:0,bpm:156},m_montage:{at:.1,dur:51.692313,loop:0,bpm:130},m_redzone:{at:.1,dur:52.602744,loop:0,bpm:146},m_turbo:{at:.1,dur:55.172404,loop:0,bpm:174},m_jersey:{at:.1,dur:56.47059,loop:0,bpm:136},m_asphalt:{at:.1,dur:52.173923,loop:0,bpm:92},m_last_shot:{at:.1,dur:52.747256,loop:0,bpm:182},m_eclipse:{at:.1,dur:53.333333,loop:0,bpm:144},m_rooftop:{at:.1,dur:46.829274,loop:0,bpm:82},m_neon:{at:.1,dur:53.333333,loop:0,bpm:108}},sfx:{bounce:[[.1,.2631],[.41308,.2632],[.72628,.2527],[1.02898,.2397]],swish:[[1.31868,.7701],[2.13875,.7531],[2.94186,.7445],[3.73633,.7613]],rim:[[4.5476,.999],[5.59658,.9905],[6.63705,.9744]],board:[[7.66145,.3708],[8.08227,.3904]],slam:[[8.52265,1.9795],[10.5522,1.9008]],don:[[12.50304,2.1651],[14.71819,2.2195]],impact:[[16.98773,3.3647],[20.4024,3.3814]],drop:[[23.83381,1.7234]],block:[[25.60719,1.0517],[26.70887,1.0502]],whoosh:[[27.80912,.4617],[28.32084,.4076],[28.77848,.4431],[29.27154,.4143],[29.73583,.429]],whooshBig:[[30.21481,1.3597],[31.62454,1.465]],dash:[[33.13957,.4134],[33.60299,.4086],[34.06161,.4501]],steal:[[34.56168,.4756],[35.08726,.4912]],squeak:[[35.62844,.3593],[36.03769,.3208],[36.40846,.4178],[36.87626,.4191],[37.34537,.3763],[37.7717,.3585]],fall:[[38.18025,.5278]],perfect:[[38.758,2.0708],[40.8788,2.0294]],teleport:[[42.95819,.726],[43.73415,.717],[44.50111,.7162]],zap:[[45.26732,.5906],[45.90791,.6734],[46.63127,.562]],thunder:[[47.24329,3.8094]],ice:[[51.10268,1.9842]],shatter:[[53.13692,1.1023],[54.28923,1.1331]],fire:[[55.47231,2.1993]],roar:[[57.72159,3.4]],charge:[[61.17156,1.718]],riser:[[62.93959,1.7126]],reverse:[[64.7022,.8559]],heartbeat:[[65.6081,.5164]],click:[[66.17454,.1274]],select:[[66.3519,.7279]],tick:[[67.12977,.11]],whistle:[[67.28977,1.02]],buzzer:[[68.35977,1.65]],cheer:[[70.05977,2.8943],[73.0041,2.4943]],aww:[[75.54837,1.9452]],pass:[[77.54361,.3504],[77.94397,.3308],[78.32474,.3402]],catch:[[78.71492,.2733],[79.03825,.2751],[79.36338,.2831]],rebound:[[79.69649,.4505],[80.19703,.41]],dodge:[[80.65698,1.2831]],targetOn:[[81.99011,.3568]],targetHit:[[82.39696,.4354],[82.88234,.4593]],targetPerfect:[[83.39163,1.7406]],targetMiss:[[85.18227,.3604]],coin:[[85.5927,.7141],[86.35683,.7305],[87.13737,.6969]],levelup:[[87.88431,1.9875]],buy:[[89.92179,1.0805]],reveal:[[91.05234,3.9646]],star:[[95.06698,.8495],[95.96644,.8135],[96.82998,.8638]],tick2:[[97.74374,.0959]],whistle2:[[97.88964,1.26]],crowdBig:[[99.19964,3.4947],[102.74433,3.0972]],crowdOoh:[[105.89152,1.8878],[107.82927,1.8887]],alley:[[109.76796,1.2298]]},list:[{id:"m_drift",name:"\u0414\u0440\u0438\u0444\u0442 \u043F\u043E\u0434 \u043C\u043E\u0441\u0442\u043E\u043C",use:["match"]},{id:"m_montage",name:"\u0424\u0430\u0432\u0435\u043B\u0430",use:["match"]},{id:"m_redzone",name:"\u041A\u0440\u0430\u0441\u043D\u0430\u044F \u0437\u043E\u043D\u0430",use:["match","boss"]},{id:"m_turbo",name:"\u0411\u044B\u0441\u0442\u0440\u044B\u0439 \u043E\u0442\u0440\u044B\u0432",use:["match"]},{id:"m_jersey",name:"\u041A\u0440\u043E\u0441\u0441\u043E\u0432\u0435\u0440",use:["match"]},{id:"m_last_shot",name:"\u041F\u043E\u0441\u043B\u0435\u0434\u043D\u0438\u0439 \u0431\u0440\u043E\u0441\u043E\u043A",use:["match","boss"]},{id:"m_eclipse",name:"\u0417\u0430\u0442\u043C\u0435\u043D\u0438\u0435",use:["boss"]},{id:"m_asphalt",name:"\u0410\u0441\u0444\u0430\u043B\u044C\u0442",use:["match","menu"]},{id:"m_rooftop",name:"\u041A\u0440\u044B\u0448\u0430 \u0432 \u043F\u043E\u043B\u043D\u043E\u0447\u044C",use:["menu"]},{id:"m_neon",name:"\u041D\u0435\u043E\u043D",use:["menu"]},{id:"match",name:"\u0423\u043B\u0438\u0447\u043D\u044B\u0439 \u043A\u043E\u043B\u043E\u043A\u043E\u043B",use:["match"]},{id:"boss",name:"\u0422\u0451\u043C\u043D\u044B\u0439 \u0437\u0432\u043E\u043D",use:["boss"]},{id:"menu",name:"\u041D\u043E\u0447\u043D\u043E\u0439 \u0434\u0432\u043E\u0440",use:["menu"]}]}});function Pd(e){let t=eh[e];return(!t||!t.length)&&(t=eh[e]=rh.filter(i=>i.use.includes(e)).map(i=>i.id).sort(()=>Math.random()-.5),t.length>1&&t[0]===eh[e+"#"]&&t.push(t.shift())),t[0]}function Rd(e){let t=Pd(e);return eh[e].shift(),eh[e+"#"]=t}function OT(e){let t=xl.indexOf(e);t>=0&&xl.splice(t,1),xl.push(e);let i=xl.filter(n=>n!=="edit"&&n!==gt.name);for(;i.length>1;){let n=i.shift();xl.splice(xl.indexOf(n),1),delete Ml[n]}}function iy(e){return new Promise((t,i)=>{let n=jt.decodeAudioData(e,t,i);n&&n.then&&n.then(t,i)})}function ny(e){let t=e.getChannelData(0),i=Math.min(t.length,e.sampleRate*.14|0),n=0,s=0,r=0;for(;n<i&&Math.abs(t[n])<.3;)n++;if(n>=i)return .05;let a=n+40;for(;n<a;n++){let o=Math.abs(t[n]);o>s&&(s=o,r=n)}return r/e.sampleRate}function q0(e){return Ml[e]||(Ml[e]=bl(e).then(t=>iy(t)).then(t=>(delete io[e],OT(e),{b:t,off:ny(t),at:0})).catch(t=>{throw delete Ml[e],delete io[e],t}))}function ih(){yl||ih.p||(ih.p=bl("sfx").then(iy).then(e=>{V0=ny(e),yl=e,O.ready=!0,delete io.sfx}).catch(()=>{ih.p=null,delete io.sfx}))}function zT(){let e=window.AudioContext||window.webkitAudioContext;if(!e)return!1;try{navigator.audioSession&&(navigator.audioSession.type="playback")}catch{}jt=new e({latencyHint:"interactive"});let t=(s,r)=>{let a=jt.createGain();return a.gain.value=s,r&&a.connect(r),a};Cd=t(_l?0:1,jt.destination);let i=t(.84,Cd);vr=jt.createDynamicsCompressor(),vr.threshold.value=-3.5,vr.knee.value=3,vr.ratio.value=20,vr.attack.value=.002,vr.release.value=.14,vr.connect(i),O._tap=i,H0=t(.92,vr),Jx=t(.72,vr),G0=t(1,Jx),eo=jt.createBiquadFilter(),eo.type="lowpass",eo.frequency.value=gt.lp,eo.Q.value=.8,eo.connect(G0);let n=jt.createBufferSource();return n.buffer=jt.createBuffer(1,1,22050),n.connect(jt.destination),n.start(0),!0}function Id(e){let t=gt.seg;if(!t)return 0;let i=e-t.t;return i<=0?t.p:i<t.sec?t.p+t.r0*i+(t.r1-t.r0)*i*i/(2*t.sec):t.p+t.sec*(t.r0+t.r1)/2+t.r1*(i-t.sec)}function sh(e){let t=gt.seg;if(!t)return 1;let i=e-t.t;return i<=0?t.r0:i>=t.sec?t.r1:t.r0+(t.r1-t.r0)*i/t.sec}function sy(e){let{src:t,g:i}=gt;if(!t)return;let n=jt.currentTime;i.gain.cancelScheduledValues(n),i.gain.setValueAtTime(i.gain.value,n),i.gain.linearRampToValueAtTime(0,n+e);try{t.stop(n+e+.02)}catch{}gt.src=gt.g=null}function BT(e,t){let i=Qn.tracks[gt.name],n=Bs(),s=jt.currentTime,r=Math.max(0,gt.seg.t-n),a=e.off+i.at,o=jt.createBufferSource(),l=jt.createGain(),c=Id(n+r),f=i.dur-i.loop;c>=i.dur&&(c=i.loop+(c-i.loop)%f),o.buffer=e.b,o.loop=!0,o.loopStart=a+i.loop,o.loopEnd=a+i.dur,o.playbackRate.setValueAtTime(sh(n+r),s),gt.seg.r1!==gt.seg.r0&&n<gt.seg.t+gt.seg.sec&&o.playbackRate.linearRampToValueAtTime(gt.seg.r1,s+gt.seg.t+gt.seg.sec-n),l.gain.setValueAtTime(t>.02?0:gt.v,s),t>.02&&l.gain.linearRampToValueAtTime(gt.v,s+r+t),o.connect(l),l.connect(eo),o.start(s+r,a+c),gt.src=o,gt.g=l}function ry(e){let t=gt.name,i=++gt.tok;!t||!jt||q0(t).then(n=>{i!==gt.tok||gt.name!==t||gt.src||(gt.cat!=="edit"&&!gt.live&&(gt.seg={t:Bs()+.03,p:0,r0:sh(Bs()),r1:sh(Bs()),sec:0}),gt.live=!0,BT(n,e))}).catch(()=>{i===gt.tok&&gt.name===t&&t!==gt.cat&&Qn.tracks[gt.cat]&&nh(gt.cat,e)})}function nh(e,t){jt&&sy(Math.min(t,.5)),gt.name=e,gt.v=gt.vol*(ey[gt.cat]||1)*(Qn.tracks[e].v||1),gt.tok++,gt.live=!1,gt.seg={t:Bs()+(jt&&Ml[e]?.06:.25),p:0,r0:1,r1:1,sec:0};let i=th(e);i&&W0.forEach(n=>{try{n(i)}catch(s){console.warn("audio",s)}}),jt&&ry(gt.cat==="edit"?0:t)}function ty(e,t,i){let n=G0.gain,s=jt.currentTime;e<jx&&t>Qx||(n.cancelScheduledValues(s),n.setValueAtTime(n.value,s),n.setTargetAtTime(t,e,.012),n.setTargetAtTime(1,e+i,.16),jx=e+i,Qx=t)}var kT,UT,Bs,NT,FT,jt,H0,eo,G0,Jx,Cd,vr,Td,yl,V0,_l,Ed,io,Ml,z0,Ad,B0,ey,rh,th,W0,eh,xl,ts,jc,gt,bl,Qc,O,jx,Qx,ua=Mi(()=>{Zx();kT="assets/audio/",UT=60/Qn.bpm,Bs=()=>performance.now()/1e3,NT={slam:[.3,.22],impact:[.22,.4],don:[.4,.22],drop:[.3,.5],thunder:[.4,.4],block:[.45,.15],roar:[.45,.6],perfect:[.6,.25],targetPerfect:[.3,.3],targetHit:[.6,.12],dodge:[.4,.5],reveal:[.35,1.3],levelup:[.55,.6],crowdBig:[.75,.8]},FT={bounce:.06,swish:.06,rim:.04,board:.05,whoosh:.1,dash:.07,squeak:.1,fall:.05,steal:.05,block:.03,zap:.08,teleport:.05,slam:.025,click:.02,cheer:.03,pass:.07,catch:.07,rebound:.05,coin:.03,targetHit:.03,tick2:.02,crowdBig:.03,crowdOoh:.04,alley:.03},jt=null,Td=null,yl=null,V0=0,_l=!1,Ed=0;try{_l=localStorage.getItem("dunk.mute")==="1"}catch{}io={},Ml={},z0={},Ad={},B0=0,ey={edit:1.3,boss:1.05,match:.95},rh=Qn.list.map(e=>({author:"DUNK",credit:"\u0421\u0434\u0435\u043B\u0430\u043D\u043E \u0434\u043B\u044F \u0438\u0433\u0440\u044B",...e})),th=e=>rh.find(t=>t.id===e),W0=new Set,eh={},xl=[],ts=null;try{ts=localStorage.getItem("dunk.track"),th(ts)||(ts=null)}catch{}jc=e=>rh.some(t=>t.use.includes(e));gt={cat:null,live:!1,name:null,src:null,g:null,v:1,seg:null,tok:0,lp:2e4},bl=e=>io[e]||(io[e]=fetch(kT+e+".mp3").then(t=>{if(!t.ok)throw new Error(e+" "+t.status);return t.arrayBuffer()}).catch(t=>{throw delete io[e],t}));Qc=()=>{if(jt&&jt.state!=="running"&&jt.state!=="closed"&&!document.hidden){let e=jt.resume();e&&e.catch&&e.catch(()=>{})}};O={tracks:rh,get track(){return th(gt.name)||null},get picked(){return ts},next(){!gt.cat||!jc(gt.cat)||(ts&&O.pickTrack(null,!0),nh(Rd(gt.cat),.25))},pickTrack(e,t){ts=th(e)?e:null;try{ts?localStorage.setItem("dunk.track",ts):localStorage.removeItem("dunk.track")}catch{}if(t||!gt.cat||!jc(gt.cat))return;let i=ts||(th(gt.name).use.includes(gt.cat)?gt.name:Rd(gt.cat));i!==gt.name&&nh(i,.2)},onTrack(e){return W0.add(e),()=>W0.delete(e)},ready:!1,BEAT:UT,bpm:Qn.bpm,get muted(){return _l},unlock(){try{if(!jt){if(!zT())return;ih(),gt.name&&ry(.4),setTimeout(()=>q0("edit").catch(()=>{}).then(()=>bl(ts||Pd("match"))).catch(()=>{}),2500)}Qc(),yl||ih()}catch(e){console.warn("audio",e)}},preload(){bl("sfx").catch(()=>{}),bl(gt.name||ts||Pd("menu")).catch(()=>{})},sfx(e,{v:t=1,rate:i=1,pan:n=0,delay:s=0,vary:r=!0}={}){try{if(!jt||!yl||jt.state!=="running")return null;let a=Qn.sfx[e];if(!a||B0>26)return null;let o=jt.currentTime+Math.max(0,s);if(z0[e]!==void 0&&Math.abs(o-z0[e])<.028)return null;z0[e]=o;let l=Ad[e];if(!l||!l.length){let v=Ad[e+"#"];l=Ad[e]=a.map((m,g)=>g).sort(()=>Math.random()-.5),l.length>1&&l[l.length-1]===v&&l.unshift(l.pop())}let c=Ad[e+"#"]=l.pop(),[f,d]=a[c],h=jt.createBufferSource(),u=jt.createGain();if(h.buffer=yl,h.playbackRate.value=i*(r?1+(Math.random()*2-1)*(FT[e]||0):1),u.gain.value=t,h.connect(u),n&&jt.createStereoPanner){let v=jt.createStereoPanner();v.pan.value=Math.max(-1,Math.min(1,n)),u.connect(v),v.connect(H0)}else u.connect(H0);h.start(o,V0+f,d+.02),B0++,h.onended=()=>{B0--,u.disconnect()};let p=NT[e];return p&&t>.5&&ty(o,p[0],p[1]),{stop(v=.08){try{let m=jt.currentTime;u.gain.setValueAtTime(u.gain.value,m),u.gain.linearRampToValueAtTime(0,m+v),h.stop(m+v+.02)}catch{}}}}catch{return null}},music(e,{fade:t=.35,v:i=1,restart:n=!1}={}){try{if(e&&!jc(e)&&!Qn.tracks[e]&&(e=null),e===gt.cat&&!n){if(gt.vol=i,!e)return;gt.v=i*(ey[e]||1)*(Qn.tracks[gt.name].v||1),gt.g&&gt.g.gain.setTargetAtTime(gt.v,jt.currentTime,.1);return}let s=e===gt.cat;if(gt.cat=e,gt.vol=i,!e){jt&&sy(t),gt.name=null,gt.tok++,gt.seg=null;return}nh(jc(e)?s?gt.name:ts||Rd(e):e,t)}catch(s){console.warn("audio",s)}},prepare(e){return jt?q0(e).then(()=>!0,()=>!1):Promise.resolve(!1)},musicTime(){if(!gt.seg)return 0;let e=jt&&jt.state==="running"?Math.min(.25,jt.outputLatency||jt.baseLatency||0):0;return Math.max(0,Id(Bs())-e*sh(Bs()))},musicBeat(){let e=Qn.tracks[gt.name];return O.musicTime()*(e&&e.bpm||Qn.bpm)/60},lowpass(e,t=.25){if(gt.lp=e=Math.max(60,Math.min(2e4,e||2e4)),!jt)return;let i=eo.frequency,n=jt.currentTime,s=Math.max(60,i.value);i.cancelScheduledValues(n),i.setValueAtTime(s,n),i.exponentialRampToValueAtTime(e,n+Math.max(.01,t))},rate(e,t=.2){if(!gt.seg)return;e=Math.max(.2,Math.min(2,e)),t=Math.max(.01,t);let i=Bs();if(i<gt.seg.t){gt.seg.r0=gt.seg.r1=e,gt.src&&(gt.src.playbackRate.value=e);return}let n=sh(i);if(gt.seg={t:i,p:Id(i),r0:n,r1:e,sec:t},gt.src){let s=gt.src.playbackRate,r=jt.currentTime;s.cancelScheduledValues(r),s.setValueAtTime(n,r),s.linearRampToValueAtTime(e,r+t)}},slowmo(e=1,t=.15){O.lowpass(e>=.99?2e4:350+2600*e*e,t),O.rate(e>=.99?1:.55+.45*e,t)},duck(e=.3,t=.3){jt&&ty(jt.currentTime,e,t)},setMuted(e){_l=!!e;try{localStorage.setItem("dunk.mute",_l?"1":"0")}catch{}jt&&Cd.gain.setTargetAtTime(_l?0:1,jt.currentTime,.015)},stream(){try{return jt?(Td||(Td=jt.createMediaStreamDestination(),O._tap.connect(Td)),Td.stream):null}catch{return null}},_dbg:()=>({ctx:jt,cur:gt,sfxOff:V0,sfxBuf:yl,bufs:Ml,mute:Cd,limiter:vr})};typeof window<"u"&&setInterval(()=>{let e=Qn.tracks[gt.name];if(!e||!gt.src||ts||!jc(gt.cat)||document.hidden||rh.filter(i=>i.use.includes(gt.cat)).length<2)return;let t=e.dur*2-e.loop-Id(Bs());t<12&&bl(Pd(gt.cat)).catch(()=>{}),t<.3&&nh(Rd(gt.cat),.05)},250);jx=0,Qx=1;if(typeof window<"u"){for(let t of["touchend","pointerup","mousedown","keydown","click"])addEventListener(t,()=>{(!jt||jt.state!=="running")&&O.unlock()},{capture:!0,passive:!0});document.addEventListener("visibilitychange",()=>{document.hidden?(Ed=Bs(),jt&&jt.state==="running"&&jt.suspend().catch(()=>{})):(Ed&&gt.seg&&(gt.seg.t+=Bs()-Ed),Ed=0,Qc(),setTimeout(Qc,400))}),addEventListener("pageshow",Qc),addEventListener("focus",Qc);let e=window.requestIdleCallback||(t=>setTimeout(t,1200));addEventListener("load",()=>setTimeout(()=>e(()=>O.preload()),800))}});function Hs(e,t,i=!0){J.slowS=e,J.slowT=t,J.ts=e,i&&t>.18&&(O.lowpass(420+e*2200,.06),O.rate(ot(.62,1,e),.08),J.slowSnd=!0)}function Dn(e){J.stopT=Math.max(J.stopT,e)}function ay(e){return J.stopT>0?(J.stopT-=e,0):(J.slowT>0?(J.slowT-=e,J.ts=J.slowS,J.slowT<=0&&J.slowSnd&&(J.slowSnd=!1,O.lowpass(2e4,.18),O.rate(1,.15))):J.ts=Ti(J.ts,1,16,e),e*J.ts)}function ah(){J.slowT=0,J.stopT=0,J.ts=1,J.slowSnd&&(J.slowSnd=!1,O.lowpass(2e4,.1),O.rate(1,.1))}function ki(e,t=1e9){J.cam=e,J.camT=0,J.camD=t}function Qt(e,t,i=50,n=0){Gi.pos.copy(e),Gi.look.copy(t),Gi.fov=i*(Hi<1?1.12:1),Gi.roll=n}function $0(e,t){return J.cam?(J.camT+=e,J.camT>J.camD?(J.cam=null,!1):(J.cam(J.camT,t),!0)):!1}var J,no,ie,le,Sl,Me,so=Mi(()=>{zn();ua();J={mode:"boot",ts:1,slowS:1,slowT:0,stopT:0,t:0,hero:null,rival:null,cam:null,camT:0,auto:!1};no=()=>Hi<1,ie=()=>Hi<1?1.42:1;le=(e,t=0,i=0,n=0)=>{At.shake=Math.max(At.shake,e),At.chroma=Math.max(At.chroma,t),At.zoom=Math.max(At.zoom,i),At.lines=Math.max(At.lines,n)},Sl=(e,t,i=V())=>{i.set(t.x-e.x,0,t.z-e.z);let n=i.length()||1e-5;return i.multiplyScalar(1/n)},Me=(e,t)=>Math.hypot(e.x-t.x,e.z-t.z)});function Ld(e,t){var i=jT(e),n=e.length-i-8,s=QT(e);return(n<0||s>n*1032)&&Vs(6,"invalid gzip data"),ZT(e.subarray(i,-8),{i:2},t&&t.out||new es(s),t&&t.dictionary)}var es,wl,HT,oy,ly,GT,cy,hy,uy,VT,fy,WT,AP,K0,Ir,qe,oh,lh,qe,qe,qe,qe,dy,qe,qT,$T,X0,Gs,Y0,XT,YT,KT,Vs,ZT,JT,jT,QT,tE,eE,Z0=Mi(()=>{es=Uint8Array,wl=Uint16Array,HT=Int32Array,oy=new es([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),ly=new es([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),GT=new es([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),cy=function(e,t){for(var i=new wl(31),n=0;n<31;++n)i[n]=t+=1<<e[n-1];for(var s=new HT(i[30]),n=1;n<30;++n)for(var r=i[n];r<i[n+1];++r)s[r]=r-i[n]<<5|n;return{b:i,r:s}},hy=cy(oy,2),uy=hy.b,VT=hy.r;uy[28]=258,VT[258]=28;fy=cy(ly,0),WT=fy.b,AP=fy.r,K0=new wl(32768);for(qe=0;qe<32768;++qe)Ir=(qe&43690)>>1|(qe&21845)<<1,Ir=(Ir&52428)>>2|(Ir&13107)<<2,Ir=(Ir&61680)>>4|(Ir&3855)<<4,K0[qe]=((Ir&65280)>>8|(Ir&255)<<8)>>1;oh=(function(e,t,i){for(var n=e.length,s=0,r=new wl(t);s<n;++s)e[s]&&++r[e[s]-1];var a=new wl(t);for(s=1;s<t;++s)a[s]=a[s-1]+r[s-1]<<1;var o;if(i){o=new wl(1<<t);var l=15-t;for(s=0;s<n;++s)if(e[s])for(var c=s<<4|e[s],f=t-e[s],d=a[e[s]-1]++<<f,h=d|(1<<f)-1;d<=h;++d)o[K0[d]>>l]=c}else for(o=new wl(n),s=0;s<n;++s)e[s]&&(o[s]=K0[a[e[s]-1]++]>>15-e[s]);return o}),lh=new es(288);for(qe=0;qe<144;++qe)lh[qe]=8;for(qe=144;qe<256;++qe)lh[qe]=9;for(qe=256;qe<280;++qe)lh[qe]=7;for(qe=280;qe<288;++qe)lh[qe]=8;dy=new es(32);for(qe=0;qe<32;++qe)dy[qe]=5;qT=oh(lh,9,1),$T=oh(dy,5,1),X0=function(e){for(var t=e[0],i=1;i<e.length;++i)e[i]>t&&(t=e[i]);return t},Gs=function(e,t,i){var n=t/8|0;return(e[n]|e[n+1]<<8)>>(t&7)&i},Y0=function(e,t){var i=t/8|0;return(e[i]|e[i+1]<<8|e[i+2]<<16)>>(t&7)},XT=function(e){return(e+7)/8|0},YT=function(e,t,i){return(t==null||t<0)&&(t=0),(i==null||i>e.length)&&(i=e.length),new es(e.subarray(t,i))},KT=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","invalid extra field","date not in range 1980-2099","filename too long","stream finishing","invalid zip data","comment too long"],Vs=function(e,t,i){var n=new Error(t||KT[e]);if(n.code=e,Error.captureStackTrace&&Error.captureStackTrace(n,Vs),!i)throw n;return n},ZT=function(e,t,i,n){var s=e.length,r=n?n.length:0,a=s*8,o=!i,l=t.i,c=o||l!=2,f=t.f||0,d=t.p||0,h=t.b||0,u=t.l,p=t.d,v=t.m,m=t.n;if(!s||f&&!u)return o?new es(0):i.subarray(0,t.b||0);o&&(i=new es(s*3));var g=function(te){var He=i.length;if(te>He){var Qe=new es(Math.max(He*2,te));Qe.set(i),i=Qe}};do{if(!u){f=Gs(e,d,1);var y=Gs(e,d+1,3);if(d+=3,y)if(y==1)u=qT,p=$T,v=9,m=5;else if(y==2){var _=Gs(e,d,31)+257,x=Gs(e,d+10,15)+4,b=_+Gs(e,d+5,31)+1;d+=14;for(var P=new es(b),R=new es(19),k=0;k<x;++k)R[GT[k]]=Gs(e,d+k*3,7);d+=x*3;for(var N=X0(R),L=(1<<N)-1,z=oh(R,N,1),k=0;k<b;){var $=z[Gs(e,d,L)];d+=$&15;var S=$>>4;if(S<16)P[k++]=S;else{var K=0,q=0;for(S==16?(q=3+Gs(e,d,3),d+=2,K=P[k-1]):S==17?(q=3+Gs(e,d,7),d+=3):S==18&&(q=11+Gs(e,d,127),d+=7);q--;)P[k++]=K}}var nt=P.subarray(0,_),Y=P.subarray(_);v=X0(nt),m=X0(Y),u=oh(nt,v,1),p=oh(Y,m,1)}else Vs(1);else{var S=XT(d)+4,w=e[S-4]|e[S-3]<<8,M=S+w;if(M>s){l&&Vs(0);break}c&&g(h+w),i.set(e.subarray(S,Math.min(M,S+i.length-h)),h),t.b=h+=w,t.p=d=M*8,t.f=f;continue}if(d>a){l&&Vs(0);break}}c&&g(h+131072);for(var rt=(1<<v)-1,Pt=(1<<m)-1,Nt=d;;Nt=d){var K=u[Y0(e,d)&rt],ue=K>>4;if(d+=K&15,d>a){l&&Vs(0);break}if(K||Vs(2),ue<256)i[h++]=ue;else if(ue==256){Nt=d,u=null;break}else{var j=ue-254;if(ue>264){var k=ue-257,Tt=oy[k];j=Gs(e,d,(1<<Tt)-1)+uy[k],d+=Tt}var Ft=p[Y0(e,d)&Pt],Xt=Ft>>4;Ft||Vs(3),d+=Ft&15;var Y=WT[Xt];if(Xt>3){var Tt=ly[Xt];Y+=Y0(e,d)&(1<<Tt)-1,d+=Tt}if(d>a){l&&Vs(0);break}c&&g(h+131072);var Rt=h+j;if(h<Y){var ce=r-Y,Ri=Math.min(Y,Rt);for(ce+h<0&&Vs(3);h<Ri;++h)i[h]=n[ce+h]}for(;h<Rt;++h)i[h]=i[h-Y]}}t.l=u,t.p=Nt,t.b=h,t.f=f,u&&(f=1,t.m=v,t.d=p,t.n=m)}while(!f&&(c||h<i.length));return h!=i.length&&o?YT(i,0,h):i.subarray(0,h)},JT=new es(0),jT=function(e){(e[0]!=31||e[1]!=139||e[2]!=8)&&Vs(6,"invalid gzip data");var t=e[3],i=10;t&4&&(i+=(e[10]|e[11]<<8)+2);for(var n=(t>>3&1)+(t>>4&1);n>0;n-=!e[i++]);return i+(t&2)},QT=function(e){var t=e.length;return(e[t-4]|e[t-3]<<8|e[t-2]<<16|e[t-1]<<24)>>>0};tE=typeof TextDecoder<"u"&&new TextDecoder,eE=0;try{tE.decode(JT,{stream:!0}),eE=1}catch{}});var is,$e,ro=Mi(()=>{is=[{id:"ren",name:"\u0420\u0435\u043D",jp:"\u30EC\u30F3",kanji:"\u708E",role:"\u0414\u0430\u043D\u043A\u0435\u0440",ult:"\u0414\u0440\u0430\u043A\u043E\u043D\u0438\u0439 \u0434\u0430\u043D\u043A",ultJp:"\u9F8D\u708E",line:"\u041A\u043E\u043B\u044C\u0446\u043E \u0441\u043E\u0433\u043D\u0451\u0442\u0441\u044F \u043F\u0435\u0440\u0432\u044B\u043C.",c1:"#e3261b",c2:"#ffc31f",ink:"#2a0a0c",aura:"#ff6a1a",auraB:"#ffd84a",voidA:"#c9140f",voidB:"#ff4a1c",voidC:"#ffc31f",skin:"#ffd0a8",hair:"#c81f1c",hairB:"#ff5a34",eye:"#ff8a1a",shorts:"#e3261b",shoe:"#ffffff",shoeB:"#e3261b",band:"#ffffff",num:10,style:"flame",sleeve:null,scale:1.02,bulk:1.06,st:{shot:.55,dunk:1,spd:.7,def:.62},ultKind:"ren",price:0,rank:"R"},{id:"yuki",name:"\u042E\u043A\u0438",jp:"\u30E6\u30AD",kanji:"\u6C37",role:"\u0421\u043D\u0430\u0439\u043F\u0435\u0440",ult:"\u041B\u0443\u043D\u043D\u044B\u0439 \u0431\u0440\u043E\u0441\u043E\u043A",ultJp:"\u6708\u6C37",line:"\u0414\u0443\u0433\u0430 \u0432\u044B\u0448\u0435 \u043E\u0431\u043B\u0430\u043A\u043E\u0432. \u041F\u0440\u043E\u043C\u0430\u0445\u0430 \u043D\u0435\u0442.",c1:"#f4fbff",c2:"#1b8dff",ink:"#0d1f3f",aura:"#54c8ff",auraB:"#e8fbff",voidA:"#0b4fd1",voidB:"#38b6ff",voidC:"#ffffff",skin:"#ffe3d0",hair:"#a9dcff",hairB:"#e9f8ff",eye:"#1b8dff",shorts:"#f4fbff",shoe:"#1b8dff",shoeB:"#ffffff",band:null,num:7,style:"pony",sleeve:"#1b8dff",scale:.955,bulk:.87,st:{shot:1,dunk:.45,spd:.72,def:.55},ultKind:"yuki",price:0,rank:"R"},{id:"kai",name:"\u041A\u0430\u0439",jp:"\u30AB\u30A4",kanji:"\u96F7",role:"\u0414\u0440\u0438\u0431\u043B\u0435\u0440",ult:"\u0413\u0440\u043E\u043C\u043E\u0432\u043E\u0439 \u0440\u044B\u0432\u043E\u043A",ultJp:"\u96F7\u9583",line:"\u041C\u043E\u0440\u0433\u043D\u0451\u0448\u044C \u2014 \u0438 \u0443\u0436\u0435 \u0434\u0432\u0430 \u043E\u0447\u043A\u0430.",c1:"#1d2440",c2:"#ffe014",ink:"#0b0e1e",aura:"#ffe935",auraB:"#ffffff",voidA:"#ffd500",voidB:"#fff27a",voidC:"#14182c",skin:"#eab583",hair:"#f2bd2a",hairB:"#ffe98f",eye:"#ffb400",shorts:"#1d2440",shoe:"#ffe014",shoeB:"#1d2440",band:"#f4f6ff",num:23,style:"swept",sleeve:null,scale:.985,bulk:.95,st:{shot:.65,dunk:.7,spd:1,def:.5},ultKind:"kai",price:0,rank:"R"},{id:"kage",name:"\u041A\u0430\u0433\u044D",jp:"\u30AB\u30B2",kanji:"\u5F71",role:"\u041F\u0440\u0438\u0437\u0440\u0430\u043A",ult:"\u0422\u0435\u0430\u0442\u0440 \u0442\u0435\u043D\u0435\u0439",ultJp:"\u5E7B\u5F71",line:"\u0422\u044B \u0434\u0435\u0440\u0436\u0430\u043B \u043D\u0435 \u043C\u0435\u043D\u044F.",c1:"#3a2466",c2:"#c05cff",ink:"#120a22",aura:"#9a3dff",auraB:"#f0b8ff",voidA:"#1c0b3d",voidB:"#6a1fd0",voidC:"#d58bff",skin:"#f3d9d0",hair:"#2c2145",hairB:"#7a3fe0",eye:"#b04dff",shorts:"#3a2466",shoe:"#17121f",shoeB:"#c05cff",band:null,num:0,style:"veil",sleeve:"#17121f",scale:.99,bulk:.93,st:{shot:.8,dunk:.75,spd:.88,def:.8},ultKind:"kage",price:1400,rank:"S"},{id:"ryuga",name:"\u0420\u044E\u0433\u0430",jp:"\u30EA\u30E5\u30A6\u30AC",kanji:"\u738B",role:"\u041A\u043E\u0440\u043E\u043B\u044C \u0434\u0432\u043E\u0440\u0430",ult:"\u041A\u0440\u043E\u0432\u0430\u0432\u0430\u044F \u043B\u0443\u043D\u0430",ultJp:"\u7D05\u6708",line:"\u041D\u0430 \u043C\u043E\u0451\u043C \u0434\u0432\u043E\u0440\u0435 \u043D\u0435\u0431\u043E \u043F\u0430\u0434\u0430\u0435\u0442 \u043F\u043E \u043A\u043E\u043C\u0430\u043D\u0434\u0435.",c1:"#15101a",c2:"#ff1744",ink:"#0a0508",aura:"#ff1744",auraB:"#ffd0d8",voidA:"#12040a",voidB:"#c2002f",voidC:"#ff3d5f",skin:"#b98262",hair:"#f3eef2",hairB:"#ffffff",eye:"#ff1744",shorts:"#15101a",shoe:"#ff1744",shoeB:"#15101a",band:"#ff1744",num:1,style:"mane",sleeve:"#15101a",scale:1.09,bulk:1.14,st:{shot:.9,dunk:1,spd:.9,def:.95},ultKind:"ryuga",price:5e3,rank:"SS"},{id:"mika",name:"\u041C\u0438\u043A\u0430",jp:"\u30DF\u30AB",kanji:"\u685C",role:"\u0420\u0430\u0437\u044B\u0433\u0440\u044B\u0432\u0430\u044E\u0449\u0430\u044F",ult:"\u0412\u0438\u0445\u0440\u044C \u043B\u0435\u043F\u0435\u0441\u0442\u043A\u043E\u0432",ultJp:"\u685C\u5D50",line:"\u041C\u0430\u043B\u0435\u043D\u044C\u043A\u0430\u044F? \u0417\u0430\u0442\u043E \u0442\u044B \u0443\u0436\u0435 \u043D\u0430 \u043F\u043E\u043B\u0443.",body:"yuki",c1:"#ff4f93",c2:"#fff3d6",ink:"#3a0a22",aura:"#ff6fae",auraB:"#ffe3ef",voidA:"#d81b6a",voidB:"#ff7db4",voidC:"#fff3d6",skin:"#e8b58e",hair:"#5a2230",hairB:"#ff7aa8",eye:"#e0447f",shorts:"#ff4f93",shoe:"#fff3d6",shoeB:"#ff4f93",band:null,num:3,style:"buns",sleeve:null,scale:.885,bulk:.85,st:{shot:.7,dunk:.35,spd:.98,def:.6},ultKind:"kai",price:600,rank:"R"},{id:"bruno",name:"\u0411\u0440\u0443\u043D\u043E",jp:"\u30D6\u30EB\u30FC\u30CE",kanji:"\u5CA9",role:"\u0421\u0438\u043B\u043E\u0432\u0438\u043A",ult:"\u041A\u0430\u043C\u043D\u0435\u043F\u0430\u0434",ultJp:"\u5CA9\u7815",line:"\u041F\u043E\u0434 \u0449\u0438\u0442\u043E\u043C \u0442\u0435\u0441\u043D\u043E. \u041C\u043D\u0435 \u2014 \u043D\u0435\u0442.",body:"ryuga",c1:"#1f7a43",c2:"#ffb52e",ink:"#08200f",aura:"#4fdc6a",auraB:"#ffe08a",voidA:"#0d4a26",voidB:"#2fae58",voidC:"#ffb52e",skin:"#a8714c",hair:"#2a1a14",hairB:"#7a4a30",eye:"#d98a1e",shorts:"#1f7a43",shoe:"#2a1a14",shoeB:"#ffb52e",band:null,num:55,style:"beard",sleeve:null,scale:1.06,bulk:1.3,st:{shot:.42,dunk:.92,spd:.5,def:.9},ultKind:"ren",price:1e3,rank:"R"},{id:"amara",name:"\u0410\u043C\u0430\u0440\u0430",jp:"\u30A2\u30DE\u30E9",kanji:"\u5D50",role:"\u041E\u0445\u043E\u0442\u043D\u0438\u0446\u0430",ult:"\u041E\u043A\u043E \u0448\u0442\u043E\u0440\u043C\u0430",ultJp:"\u5D50\u773C",line:"\u041C\u044F\u0447 \u0443\u0436\u0435 \u0443 \u043C\u0435\u043D\u044F. \u041F\u0440\u043E\u0432\u0435\u0440\u044C \u0440\u0443\u043A\u0438.",body:"yuki",c1:"#00a7a0",c2:"#ff7a2f",ink:"#04262a",aura:"#1fe0d0",auraB:"#ffd0a8",voidA:"#04606a",voidB:"#12c2b8",voidC:"#ff7a2f",skin:"#7d4a30",hair:"#1d1216",hairB:"#5a3440",eye:"#ffb03a",shorts:"#00a7a0",shoe:"#ff7a2f",shoeB:"#ffffff",band:null,num:21,style:"braids",sleeve:"#ff7a2f",scale:1,bulk:.95,st:{shot:.72,dunk:.68,spd:.86,def:1},ultKind:"kage",price:1900,rank:"S"},{id:"jin",name:"\u0414\u0436\u0438\u043D",jp:"\u30B8\u30F3",kanji:"\u5203",role:"\u041C\u0430\u0441\u0442\u0435\u0440 \u0442\u0440\u0451\u0445\u0438",ult:"\u0423\u0434\u0430\u0440 \u043A\u0430\u0442\u0430\u043D\u044B",ultJp:"\u4E00\u9583",line:"\u041E\u0434\u0438\u043D \u0431\u0440\u043E\u0441\u043E\u043A \u2014 \u043E\u0434\u0438\u043D \u0440\u0430\u0437\u0440\u0435\u0437.",body:"kage",c1:"#e9e4d8",c2:"#20232b",ink:"#111318",aura:"#cfe0f0",auraB:"#ffffff",voidA:"#1a1d26",voidB:"#8493a8",voidC:"#d8263a",skin:"#efcdb4",hair:"#1a1c22",hairB:"#5a6880",eye:"#7f8ea3",shorts:"#20232b",shoe:"#d8263a",shoeB:"#20232b",band:null,num:88,style:"topknot",sleeve:"#20232b",scale:1.01,bulk:.97,st:{shot:.96,dunk:.6,spd:.8,def:.7},ultKind:"yuki",price:2700,rank:"S"},{id:"goro",name:"\u0413\u043E\u0440\u043E",jp:"\u30B4\u30ED\u30A6",kanji:"\u5854",role:"\u0426\u0435\u043D\u0442\u0440\u043E\u0432\u043E\u0439",ult:"\u041F\u0430\u0434\u0435\u043D\u0438\u0435 \u0431\u0430\u0448\u043D\u0438",ultJp:"\u5854\u843D",line:"\u041A\u043E\u043B\u044C\u0446\u043E \u0432\u044B\u0441\u043E\u043A\u043E? \u0414\u043B\u044F \u043A\u043E\u0433\u043E \u043A\u0430\u043A.",body:"ryuga",c1:"#2447c9",c2:"#e8edf5",ink:"#08103a",aura:"#5b86ff",auraB:"#dfe8ff",voidA:"#0e1f7a",voidB:"#3f6bff",voidC:"#e8edf5",skin:"#d9a07a",hair:"#3b2a22",hairB:"#8a6248",eye:"#4a7bff",shorts:"#2447c9",shoe:"#e8edf5",shoeB:"#2447c9",band:null,num:99,style:"flat",sleeve:null,scale:1.17,bulk:1.12,st:{shot:.5,dunk:1,spd:.45,def:.97},ultKind:"ryuga",price:3600,rank:"SS"}],$e=e=>is.find(t=>t.id===e)});function dt(e={},t=null){let i=new Float32Array(Ge);if(t)i.set(t);else for(let n in py)my(i,n,py[n]);for(let n in e)my(i,n,e[n]);return i}function my(e,t,i){let[n,s]=dE[t];if(s===1)e[n]=i;else for(let r=0;r<3;r++)e[n+r]=i[r]}function Dr(e){let t=new Float32Array(e),i=(n,s,r)=>{for(let a=0;a<r;a++)t[n+a]=e[s+a],t[s+a]=e[n+a]};t[1]=-e[1];for(let n of[3,6,9,12])t[n+1]=-e[n+1],t[n+2]=-e[n+2];return i(15,23,8),i(31,38,7),t}function gy(e,t,i,n,s){let r=Math.hypot(t[s],t[s+1],t[s+2])||1e-4,a=Math.hypot(i[s],i[s+1],i[s+2])||1e-4,o=ot(t[s]/r,i[s]/a,n),l=ot(t[s+1]/r,i[s+1]/a,n),c=ot(t[s+2]/r,i[s+2]/a,n);Math.hypot(o,l,c)<.25&&(o+=.35,c+=.1);let d=ot(r,a,n)/Math.hypot(o,l,c);e[s]=o*d,e[s+1]=l*d,e[s+2]=c*d}function qs(e,t,i,n){if(n<=0)return e!==t&&e.set(t),e;if(n>=1)return e!==i&&e.set(i),e;for(let s=0;s<Ge;s++)kd[s]=t[s]+(i[s]-t[s])*n;return gy(kd,t,i,n,15),gy(kd,t,i,n,23),e.set(kd),e}function a1(){return vy||(vy=Promise.all([["cloth","assets/cloth.jpg"],["shoe","assets/shoe.jpg"],["eye","assets/eye.jpg"],["cards","assets/cards.png"]].map(async([e,t])=>{oo[e]=await ky(t)})).then(()=>oo))}async function pE(e,t){let i=await fetch(e);if(!i.ok)throw new Error(e+" "+i.status);let n=+i.headers.get("content-length")||0;if(!i.body||!t||!n)return new Uint8Array(await i.arrayBuffer());let s=i.body.getReader(),r=[],a=0;for(;;){let{done:c,value:f}=await s.read();if(c)break;r.push(f),a+=f.length,t(Math.min(1,a/n))}let o=new Uint8Array(a),l=0;for(let c of r)o.set(c,l),l+=c.length;return o}function Al(e,t){return hh[e]?(t?.(1),Promise.resolve(hh[e])):j0[e]||(j0[e]=Promise.all([pE(`assets/${e}.bin`,t&&(i=>t(i*.9))),ky(`assets/${e}_skin.jpg`),a1()]).then(([i,n])=>{i[0]===31&&i[1]===139&&(i=Ld(i));let s=i.buffer.byteLength===i.length&&i.byteOffset===0?i.buffer:i.slice().buffer,r=new DataView(s).getUint32(0,!0),a=JSON.parse(new TextDecoder().decode(new Uint8Array(s,4,r))),o=4+r,l=(m,g)=>{let y=new m(s,o,g);return o+=Math.ceil(y.byteLength/4)*4,y},c=m=>{let g=m.n,y=new ei,S=(x,b,P,R)=>y.setAttribute(x,new Oe(l(b,g*P),P,R));S("position",Uint16Array,4,!0),S("normal",Int8Array,4,!0),S("uv",Uint16Array,2,!0),S("skinIndex",Uint8Array,4,!1),S("skinWeight",Uint8Array,4,!0),S("aMisc",Uint8Array,4,!0);for(let x=1;x<5;x++)S("aM"+x,Int8Array,4,!0);let w=l(m.wide?Uint32Array:Uint16Array,m.tri*3),M=(m.tri-m.cards)*3;if(y.setIndex(new Oe(w.slice(0,M),1)),!m.cards)return[y,null];let _=new ei;for(let x in y.attributes)_.setAttribute(x,y.attributes[x]);return _.setIndex(new Oe(w.slice(M),1)),[y,_]},[f,d]=c(a),h=a.lod1?c(a.lod1)[0]:f,u=a.joints.map(m=>V(...m)),p=a.eye.map(m=>V(...m)),v={m:a,geo:f,geo1:h,cards:d,skin:n,J:u,eye:p,head:V(...a.head),tail:a.tail&&V(...a.tail)};return v.dir=_E(v),hh[e]=v,t?.(1),v}).catch(i=>{let n=$e(e)?.body;if(n&&n!==e)return Al(n,t).then(s=>hh[e]=s);throw delete j0[e],i}))}function _E(e){let t=e.J,i=(n,s,r,a,o,l,c,f,d,h,u)=>{let p=t[n].distanceTo(t[s]),v=t[s].distanceTo(t[r]),m=t[s].clone().sub(t[n]).normalize(),g=t[r].clone().sub(t[s]).normalize(),y=V(0,0,-1),S=V(...l).normalize(),w=t[a].clone().sub(t[r]).normalize(),M=V().crossVectors(w,S).multiplyScalar(u).normalize(),_=V().crossVectors(g,y).normalize(),x=V().crossVectors(g,_),b=M.clone().addScaledVector(g,-M.dot(g)).normalize(),P=Math.atan2(V().crossVectors(x,b).dot(g),x.dot(b)),R=t[c].distanceTo(t[f]),k=t[f].distanceTo(t[d]),N=t[f].clone().sub(t[c]).normalize(),L=t[d].clone().sub(t[f]).normalize(),z=V(0,0,1);return{la:p,lb:v,iu:Ud(m,y),il:Ud(g,y),phi:P,kn:S,palm:M,pc:t[r].clone().lerp(t[a],.78),lt:R,ls:k,it:Ud(N,z),is:Ud(L,z),hip:t[c].clone().sub(t[da]),ank:t[d].y,toe:t[h].clone().sub(t[d])}};return{L:i(Ty,iE,Ey,Py,cE,e.m.knuck[0],Ay,sE,Ry,Ly,1),R:i(Nd,nE,i1,Iy,hE,e.m.knuck[1],Cy,rE,aE,Dy,-1)}}function My(e,t,i,n){_y.crossVectors(t,i),yy.makeBasis(t,i,_y),e.setFromRotationMatrix(yy).multiply(n)}function by(){let e=new wc(Array.from({length:n1},()=>new rl),Array.from({length:n1},()=>new de));return e.update=()=>{},e.computeBoneTexture(),e}function Sy(e,t,i,n){let s=new Sc(e,t);return s.bind(i,new de),s.frustumCulled=!1,s.renderOrder=n,s}var da,Dd,Bn,ma,Ty,iE,Ey,Nd,nE,i1,Ay,sE,Ry,Cy,rE,aE,J0,oE,lE,Py,cE,Iy,hE,Ly,Dy,uE,fE,n1,dE,Ge,py,kd,ky,vy,oo,hh,j0,en,Q0,mE,uh,fa,xy,Ws,ao,Lr,pa,Uy,gE,t1,DP,vE,xE,yE,ch,Ud,yy,_y,vi,s1,Tl,ME,e1,wy,El,r1,lo=Mi(()=>{vl();Z0();zn();ro();da=0,Dd=1,Bn=2,ma=3,Ty=4,iE=5,Ey=6,Nd=7,nE=8,i1=9,Ay=10,sE=11,Ry=12,Cy=13,rE=14,aE=15,J0=16,oE=17,lE=18,Py=19,cE=20,Iy=21,hE=22,Ly=23,Dy=24,uE=25,fE=26,n1=27,dE={hy:[0,1],hx:[1,1],hz:[2,1],hr:[3,3],sp:[6,3],ch:[9,3],hd:[12,3],lh:[15,3],le:[18,3],lb:[21,1],lt:[22,1],rh:[23,3],re:[26,3],rb:[29,1],rt:[30,1],lf:[31,3],lp:[34,1],lk:[35,3],rf:[38,3],rp:[41,1],rk:[42,3]},Ge=45,py={hy:-.05,hx:0,hz:0,hr:[0,0,0],sp:[.06,0,0],ch:[.04,0,0],hd:[-.06,0,0],lh:[.28,-.86,.2],le:[.5,-.2,-1],lb:.1,lt:1.5,rh:[.28,-.86,.2],re:[.5,-.2,-1],rb:.1,rt:1.5,lf:[.14,0,.03],lp:0,lk:[.25,0,1],rf:[.14,0,-.05],rp:0,rk:[.25,0,1]};kd=new Float32Array(Ge);ky=(e,t={})=>new Promise((i,n)=>{let s=new Image;s.onload=()=>{let r=new ln(s);r.colorSpace=Ln,r.anisotropy=t.aniso||4,r.generateMipmaps=!0,r.minFilter=ps,r.needsUpdate=!0,i(r)},s.onerror=()=>n(new Error("texture "+e)),s.src=e}),vy=null,oo={};hh={},j0={};en=new Ji,Q0=new Ji,mE=new Ji,uh=new cr(0,0,0,"YXZ"),fa=new de,xy=new de,Ws=V(),ao=V(),Lr=V(),pa=V(),Uy=V(),gE=V(),t1=V(),DP=V(),vE=V(1,1,1),xE=V(0,1,0),yE=V(1,0,0),ch=(e,t,i,n=1)=>e.setFromEuler(uh.set(t[i]*n,t[i+1]*n,t[i+2]*n,"YXZ")),Ud=(e,t)=>{let i=V().crossVectors(e,t).normalize(),n=V().crossVectors(e,i);return new Ji().setFromRotationMatrix(new de().makeBasis(e,i,n)).invert()};yy=new de,_y=V();vi={dir:{value:V(.45,.8,.5).normalize()},shade:{value:new Gt("#9a86c8")},rim:{value:new Gt("#fff4d8")},time:{value:0},amb:{value:new Gt("#ffffff")}},s1=`uniform vec4 uCutA,uCutB; // sx,sy,neckY,neckZ | hem,sock,-,-
float tank(vec3 p){ float ax=abs(p.x), t=(uCutA.y+.045-p.y)/uCutB.w, c=clamp(t,0.,1.); float xb=t<1.?uCutA.x*(.70-.10*sin(c*3.14159)+.62*c*c*c*c):9.; float fr=smoothstep(-.03,.03,p.z-uCutA.w), ry=.05+.075*fr; float d2=(length(vec2(p.x/.088,min(p.y-uCutA.z-.02,0.)/ry))-1.)*.088; return min(xb-ax,d2); }
bool gone(float k,vec3 p){ return (k==1.&&tank(p)<0.)||(k==2.&&p.y<uCutB.x); }`,Tl=(e,t="")=>`attribute vec4 aMisc; attribute vec3 aM1,aM2,aM3,aM4; varying vec3 vN,vW,vB,vNb; varying vec2 vUv; varying vec4 vM; varying float vK; uniform vec3 uSway,uMin,uExt; uniform vec4 uEx; uniform float uW,uTime,uMs; uniform vec3 uLightDir;
#include <common>
#include <skinning_pars_vertex>
void main(){ vUv=uv; vM=aMisc; vK=floor(aMisc.x*12.75+.5);
 vec3 transformed=position*uExt+uMin; vB=transformed; vec3 mo=aM1*uEx.x+aM2*uEx.y+aM3*uEx.z+aM4*uEx.w; transformed+=mo*uMs; vec3 objectNormal=normal; vNb=normal;
 #include <skinbase_vertex>
 #include <skinnormal_vertex>
 #include <skinning_vertex>
 vec4 w=vec4(transformed,1.); vN=normalize(objectNormal); float aFlex=aMisc.z;
 w.xyz+=uSway*aFlex; float wv=sin(uTime*6.+vB.x*11.+vB.y*9.)*aFlex; w.xyz+=vK<3.5?vN*wv*.012:vec3(.012,.004,-.008)*wv;
 ${e}
 vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; ${t} }`,ME=`precision highp float; varying vec3 vN,vW,vB,vNb; varying vec2 vUv; varying vec4 vM; varying float vK;
uniform sampler2D uSkin,uCloth,uShoeT,uEyeT,uNum,uCards; uniform vec3 uBrow; uniform vec3 uLightDir,uShade,uRim,uSil,uAmb; uniform float uSilK,uHit,uGlow;
uniform vec3 c1,c2,cSh,cShoe,cShoeB,cHair,cHairB,cEye,cBand,cGlow,cSleeve,cLeg; uniform vec4 uSl; uniform vec3 uSlS,uSlD;
${s1}
float h1(float n){return fract(sin(n*12.9898)*43758.5453);}
void main(){
 float k=floor(vK+.5); if(gone(k,vB)) discard;
 vec3 N=normalize(vN), Vw=normalize(cameraPosition-vW), H=normalize(uLightDir+Vw), a=vec3(1.); float ao=vM.y, sp=0., gl=30., soft=.09, rimK=.5, sss=0., wrap=0.;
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
  if(k==1.){ a=c1; float d=tank(vB), ax=abs(vB.x), sd=abs(vB.z+.012); float side=step(.095,ax)*step(vB.y,uCutA.y-.10); float pw=.034+.05*smoothstep(uCutA.y-.12,uCutA.y-.62,vB.y); if(side>.5&&sd<pw){ a=c2; } if(side>.5&&abs(sd-pw)<.0045) a=vec3(.97);
   if(d<.017) a=c2; if(d<.021&&d>.017) a=vec3(.97);
   float fr=vNb.z>0.?0.:1.; vec2 q=vec2((fr<.5?vB.x:-vB.x)/.30+.5,(vB.y-(uCutA.z-(fr<.5?.40:.40)))/.30); if(q.x>0.&&q.x<1.&&q.y>0.&&q.y<1.&&d>.02){ vec4 t=texture2D(uNum,vec2((q.x+fr)*.5,q.y)); a=mix(a,t.rgb/max(t.a,.01),t.a); }
  } else { a=cSh; float an=abs(vB.z+.0+(.5-vB.y)*.03), ax=abs(vB.x); float lim=.026+.05*smoothstep(1.,uCutB.x,vB.y); float outer=step(.12+.03*smoothstep(1.,.7,vB.y),ax)*step(.35,abs(vNb.x)); if(outer>.5&&an<lim) a=c2; if(outer>.5&&abs(an-lim)<.0045) a=vec3(.97); if(vB.y<uCutB.x+.018) a=c2; if(abs(vB.y-uCutB.x-.021)<.003) a=vec3(.97); }
  a*=1.-ms; sp=.10; gl=9.; rimK=.45;
 } else if(k==0.){
  a=tS.rgb; sss=1.; sp=.11; gl=22.; rimK=.6; soft=.17;
  a=mix(a,cHair*.8,smoothstep(.25,.75,vM.w));
  if(vB.y<uCutB.y){ a=vec3(.96); float s=uCutB.y-vB.y; if(s>.022&&s<.036||s>.046&&s<.052) a=c2; a*=.94+.06*sin(vB.y*900.); sss=0.; sp=.03; }
  else if(uSl.w>.5&&vB.y<.62&&vB.x<0.){ a=cLeg; sss=0.; sp=.22; }
  if(uSl.x>.5){ float s=dot(vB-uSlS,uSlD); if(vB.x<-uCutA.x*.95&&s>uSl.y&&s<uSl.z){ a=cSleeve; if(s<uSl.y+.014) a=c2; sss=0.; sp=.22; gl=16.; } }
 } else if(k==3.){ a=mix(mix(cShoeB,cShoe,smoothstep(.4,.6,tB.r))*(tB.g*2.),vec3(.97),smoothstep(.4,.6,tB.b)); if(vB.y<.040) a=vec3(.95)*(.8+.2*step(.012,vB.y)); sp=.35; gl=40.;
 } else if(k==4.){ a=vec3(.95); a*=.94+.06*sin(vB.y*900.); sp=.02; if(vB.y<uCutB.z){ a=mix(cShoeB,cShoe,.0); if(vB.y>uCutB.z-.012) a=c2; sp=.2; }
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
 } else if(k==6.){
  vec2 c=vUv.x-vUv.y*.0>.5?vec2(.7045,.7885):vec2(.2925,.3805); vec2 e=(vUv-c)/.118; float rr=length(e); vec3 t=texture2D(uEyeT,c+(vUv-c)*.80).rgb; float iris=1.-smoothstep(1.13,1.2,rr); float lum=t.g;
  vec3 ic=cEye*(.35+1.25*lum)*(1.15-.45*e.y*.6); ic=mix(ic,cEye*.18,smoothstep(.92,1.15,rr)); ic*=1.-.55*smoothstep(.1,.95,e.y); ic=mix(ic,vec3(.02,.01,.03),1.-smoothstep(.40,.48,rr));
  a=mix(vec3(.93,.92,.95)*(1.-.35*smoothstep(.2,1.3,e.y)),ic,iris); vec3 g=mix(cGlow*1.15,vec3(1.),1.-smoothstep(.25,.62,rr)); a=mix(a,mix(vec3(1.)*.96,g,iris),uGlow);
  float cl=1.-smoothstep(.26,.32,length(e-vec2(-.42,.42))); cl=max(cl,1.-smoothstep(.10,.15,length(e-vec2(.38,-.42)))); a=mix(a,vec3(1.),cl*(1.-uGlow)); a=mix(a*mix(uShade,vec3(1.),.72),a,uGlow);
  a=mix(a,uGlow>.3?mix(a,cGlow,.6):uSil,uSilK*(1.-uGlow)); gl_FragColor=vec4(mix(a,vec3(1.),uHit),1.); return;
 } else if(k==7.){ a=cBand; a*=.95+.05*sin(vB.y*700.); sp=.04; soft=.12; }
 else { a=vec3(.93,.91,.88); ao*=.8; sp=.3; }
 if(!gl_FrontFacing&&k!=5.) N=-N; if(k==5.&&!gl_FrontFacing) N=-N;
 float d=dot(N,uLightDir), h=(d*.5+.5)*mix(.62,1.,ao); float l=smoothstep(.50-soft*.5,.50+soft*.5,h), l2=smoothstep(.20,.30,h);
 vec3 sh=a*uShade; if(sss>.5) sh=a*mix(uShade,vec3(uShade.r*1.30,uShade.g*1.02,uShade.b*.92),.75);
 vec3 o=mix(mix(sh*vec3(.74,.70,.84),sh,l2),a*uAmb*(.90+.14*clamp(d,0.,1.)),l); if(sss>.5) o+=a*vec3(.30,.05,.02)*(l*(1.-l)*4.)*.22;
 o*=mix(vec3(.62,.52,.66),vec3(1.),smoothstep(.15,.85,ao)); float s=pow(max(dot(N,H),0.),gl); o+=uAmb*sp*smoothstep(.25,.75,s)*l;
 float fr=1.-max(dot(N,Vw),0.); float rm=smoothstep(.62,.74,fr)*smoothstep(-.25,.25,d+N.y*.25); o=mix(o,mix(uRim,a+uRim*.4,.35),rm*rimK*.8);
 vec3 ks=mix(uSil,uRim,smoothstep(.68,.74,fr)*step(-.15,d)*.85); o=mix(o,ks,uSilK); gl_FragColor=vec4(mix(o,vec3(1.),uHit),1.); }`;e1=e=>{let t=new Gt(e);return t.r*.3+t.g*.59+t.b*.11},wy=(e,t)=>zs(t?512:1024,t?256:512,(i,n,s)=>{t&&i.scale(.5,.5),i.textAlign="center",i.textBaseline="middle",i.lineJoin="round";let r=e.id==="yuki"||e.id==="ren"||Math.max(e1(e.c1),e1(e.c2))<.42?"#ffffff":e1(e.c2)<.25?e.voidC||"#ffffff":e.ink,a=(o,l,c,f,d,h)=>{i.font=`${f}px "Dela Gothic One", sans-serif`,i.lineWidth=h,i.strokeStyle=r,i.fillStyle=e.c2;let u=Math.min(d,i.measureText(o).width);i.strokeText(o,l,c,u),i.fillText(o,l,c,u)};a(""+e.num,256,330,300,400,26),a(e.jp,256,118,92,380,14),a(""+e.num,768,320,330,430,26),a(e.jp,768,88,84,400,14)},{aniso:8}),El=class{constructor(t,i=!1,{kit:n=null,lod:s=0}={}){this.spec=n?{...t,...n,band:t.band?n.band||n.c2:null,sleeve:t.sleeve?n.sleeve||n.c2:null}:i?{...t,c1:t.c2,c2:t.c1,shorts:t.c2,band:t.band?t.c1:null}:t;let r=this.spec,a=hh[r.id];if(!a)throw new Error("loadHuman first: "+r.id);this.h=a,this.pos=V(),this.yaw=0,this.pitch=0,this.roll=0,this.scale=r.scale,this.sq=1,this.pivot=1.05,this.grip=[.45,.45],this.pose=dt(),this.ik={L:{w:0,p:V()},R:{w:0,p:V()}},this.bq=a.J.map(()=>new Ji),this.bp=a.J.map(()=>V()),this.M=new de,this.sway=V(),this.swv=V(),this.last=V(),this.vel=V(),this.auraK=0,this.auraTo=0,this.eyeK=0,this.visible=!0,this.playback=!1,this.ex=[0,0,0,0],this.exT=[0,0,0,0],this.glowT=0,this.blinkT=1+Math.random()*3,this.skel=by();let o=_=>({value:new Gt(_)}),l=a.m.cut,c=a.J,f=c[i1].clone().sub(c[Nd]),d=f.length();f.normalize();let h={uSway:{value:this.sway},uMin:{value:V(...a.m.min)},uExt:{value:V(...a.m.ext)},uMs:{value:a.m.morphScale},uEx:{value:new Ae},uCutA:{value:new Ae(l.sx,l.sy,l.ny,a.m.neckZ)},uCutB:{value:new Ae(l.hem,l.sock,a.J[Ry].y+.062,l.ah||.215)},uTime:vi.time,uLightDir:vi.dir},u=_=>({...h,uW:{value:0},..._});this.numS=s>0,this.num=wy(r,this.numS),this.u={uSil:o("#0a0508"),uSilK:{value:0},uHit:{value:0},uGlow:{value:0},uEx:h.uEx};let p=new Gt(r.hair),v={...this.u,uShade:vi.shade,uRim:vi.rim,uAmb:vi.amb},m=p.clone().multiplyScalar(r.style==="pony"?.62:.42).lerp(new Gt("#2a1418"),r.style==="pony"?.1:.55);this.uNum={value:this.num};let g=u({...v,uCards:{value:oo.cards},uBrow:{value:m},uSkin:{value:a.skin},uCloth:{value:oo.cloth},uShoeT:{value:oo.shoe},uEyeT:{value:oo.eye},uNum:this.uNum,c1:o(r.c1),c2:o(r.c2),cSh:o(r.shorts),cShoe:o(r.shoe),cShoeB:o(r.shoeB),cHair:o(r.hair),cHairB:o(r.hairB),cEye:o(r.eye),cBand:o(r.band||r.c2),cGlow:o(r.aura),cSleeve:o(r.sleeve||"#fff"),cLeg:o(r.leg||"#fff"),uSl:{value:new Ae(r.sleeve?1:0,d*.2,d*.93,r.leg?1:0)},uSlS:{value:c[Nd]},uSlD:{value:f}});this.mats=[null,null],this.mat=_=>this.mats[_]||(this.mats[_]=new ae({side:ii,stencilWrite:!0,stencilRef:7,stencilZPass:hd,defines:_?{LITE:1}:{},vertexShader:Tl(""),fragmentShader:ME,uniforms:g})),this.uOut=o(r.ink);let y=new ae({side:gi,uniforms:u({uC:this.uOut}),vertexShader:Tl("float ds=length(cameraPosition-w.xyz); float kw=vK==5.?.45:(vK==0.&&vB.y>uNeck)?.55:1.; w.xyz+=vN*clamp(ds*.00125,.0012,.012)*kw;","if(vK==6.||vK>=8.) gl_Position=vec4(3.,3.,3.,1.);").replace("void main",`uniform float uNeck;
void main`),fragmentShader:`varying float vK; varying vec3 vB; ${s1} uniform vec3 uC; void main(){ if(gone(floor(vK+.5),vB)) discard; gl_FragColor=vec4(uC,1.); }`});y.uniforms.uNeck={value:c[ma].y-.02};let S=new ae({transparent:!0,depthWrite:!1,side:ii,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4,uniforms:u({...v,uMap:{value:oo.cards},uA:{value:m},uB:o("#1a0c12")}),vertexShader:Tl("w.xyz+=vN*.0012+normalize(cameraPosition-w.xyz)*mix(.002,.006,step(.5,vM.w));"),fragmentShader:"varying vec2 vUv; varying vec4 vM; uniform sampler2D uMap; uniform vec3 uA,uB,uSil; uniform float uSilK,uHit; void main(){ float a=texture2D(uMap,vUv).r; a=smoothstep(.12,.6,a); if(a<.03) discard; vec3 c=mix(uB,uA,step(.5,vM.w)); c=mix(c,uSil,uSilK); gl_FragColor=vec4(mix(c,vec3(1.),uHit),a); }"});this.uAura={value:0};let w=`varying float vK; varying vec3 vB; ${s1}`;this.mkAura=()=>new ae({side:gi,transparent:!0,depthWrite:!1,stencilWrite:!0,stencilFunc:r0,stencilRef:7,stencilZPass:hd,uniforms:u({uW:this.uAura,uC:o(r.aura),uD:o(r.auraB)}),vertexShader:Tl("float n1=sin(w.y*13.-uTime*17.+w.x*9.)*.5+sin(w.y*29.-uTime*26.+w.z*17.)*.3+.55; w.xyz+=vN*uW*(.04+.06*max(n1,0.)); w.y+=uW*max(vN.y+.35,0.)*(.04+.11*max(n1,0.));"),fragmentShader:`${w} uniform vec3 uC,uD; uniform float uW,uTime; varying vec3 vN,vW; void main(){ if(gone(floor(vK+.5),vB)) discard; float b=step(.35,fract(vW.y*3.-uTime*2.6+sin(vW.x*8.)*.3)); float r=1.-abs(dot(normalize(vN),normalize(cameraPosition-vW))); gl_FragColor=vec4(mix(uC,uD,b*.6),min(uW,1.)*.38*(.18+.82*smoothstep(.15,.75,r))); }`});let M=new ae({side:ii,transparent:!0,depthWrite:!1,stencilWrite:!0,stencilFunc:s0,stencilRef:0,stencilZPass:n0,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4,uniforms:u({}),vertexShader:Tl("float hh=max(w.y,0.); w.xz-=uLightDir.xz/uLightDir.y*hh; w.y=.012;"),fragmentShader:`${w} void main(){ if(gone(floor(vK+.5),vB)) discard; gl_FragColor=vec4(.09,.04,.2,.42); }`});this.mkGhost=()=>new ae({transparent:!0,depthWrite:!1,uniforms:u({uSway:{value:V()},uC:o(r.aura),uA:{value:0}}),vertexShader:Tl(""),fragmentShader:`${w} uniform vec3 uC; uniform float uA; varying vec3 vN,vW; void main(){ if(gone(floor(vK+.5),vB)) discard; float r=1.-abs(dot(normalize(vN),normalize(cameraPosition-vW))); gl_FragColor=vec4(uC*(.7+r*.8),uA*(.35+.65*step(.35,r))); }`}),this.bs=new Zn(V(),1.7*r.scale),this.bsS=new Zn(V(),2.6*r.scale),this.group=new Li,this.meshes={},this.add("shadow",a.geo1,M,0,this.bsS),this.add("out",a.geo,y,1),this.add("body",a.geo,this.mat(s?1:0),2),a.cards&&this.add("face",a.cards,S,3),ui.add(this.group),this.ghosts=[],this.gi=0,this.tails=r.band&&a.tail?new r1(this,r.band):null,this.setLod(s),this.solve()}add(t,i,n,s,r=this.bs){let a=this.meshes[t]=Sy(i,n,this.skel,s);return a.boundingSphere=r,a.frustumCulled=!0,this.group.add(a),a}setLod(t){if(t=t?1:0,this.lod===t)return;this.lod=t;let i=this.h,n=this.meshes,s=i.geo1!==i.geo;n.out.geometry=n.body.geometry=t?i.geo1:i.geo,n.body.material=this.mat(t&&s?1:0),n.face&&(n.face.visible=!(t&&s)),!t&&this.numS&&(this.numS=!1,this.num.dispose(),this.uNum.value=this.num=wy(this.spec,!1))}aura(){return this.meshes.aura||this.add("aura",this.h.geo1,this.mkAura(),4)}newGhost(){let t=Sy(this.h.geo1,this.mkGhost(),by(),5);return t.visible=!1,t.life=0,t.rate=3,this.ghosts.push(t),ui.add(t),t}warm(){this.mat(0),this.mat(1),this.aura().visible=!1,this.ghosts.length||this.newGhost()}dispose(){ui.remove(this.group),this.ghosts.forEach(t=>{ui.remove(t),t.material.dispose(),t.skeleton.dispose()}),this.tails&&(ui.remove(this.tails.mesh),this.tails.mesh.geometry.dispose(),this.tails.mesh.material.dispose()),Object.values(this.meshes).forEach(t=>t.material.dispose()),this.mats.forEach(t=>t?.dispose()),this.num.dispose(),this.skel.dispose()}face(t){let i=this.exT;i[0]=t===1?1:0,i[1]=t===2?1:0,i[2]=t===3?1:0,this.glowT=t===1?1:0,this._seen||(this._seen=1,this.expr(1))}expr(t){for(let i=0;i<4;i++)this.ex[i]+=(this.exT[i]-this.ex[i])*t;this.u.uEx.value.fromArray(this.ex),this.u.uGlow.value+=(Math.max(this.glowT,this.eyeK)-this.u.uGlow.value)*t}sil(t,i){this.u.uSilK.value=t,i&&this.u.uSil.value.set(i)}ghost(t=.35,i=.8,n){let s=this.ghosts.find(r=>!r.visible)||(this.ghosts.length<6?this.newGhost():this.ghosts[this.gi++%6]);s.skeleton.boneMatrices.set(this.skel.boneMatrices),s.skeleton.boneTexture.needsUpdate=!0,s.visible=!0,s.life=1,s.rate=1/t,s.a=i,s.material.uniforms.uC.value.set(n||this.spec.aura),s.material.uniforms.uSway.value.copy(this.sway)}clearGhosts(){this.ghosts.forEach(t=>{t.visible=!1,t.life=0})}body(){let t=this.scale,i=t*this.sq,n=t/Math.sqrt(this.sq);en.setFromEuler(uh.set(this.pitch,this.yaw,this.roll,"YXZ")),Ws.set(this.pos.x,this.pos.y+this.pivot*t,this.pos.z),this.M.compose(Ws,en,ao.set(n,i,n)),fa.makeTranslation(0,-this.pivot,0),this.M.multiply(fa)}child(t,i){let n=this.h.J;return this.bp[t].copy(n[t]).sub(n[i]).applyQuaternion(this.bq[i]).add(this.bp[i])}solve(){if(this.playback)return;let t=this.pose,i=this.bq,n=this.bp,s=this.h.J;this.body(),n[da].set(t[1],s[da].y+t[0],t[2]),ch(i[da],t,3),this.child(Dd,da),i[Dd].copy(i[da]).multiply(ch(en,t,6)),this.child(Bn,Dd),i[Bn].copy(i[Dd]).multiply(ch(en,t,9)),this.child(J0,Bn),i[J0].copy(i[Bn]).multiply(ch(en,t,12,.45)),this.child(ma,J0),i[ma].copy(i[Bn]).multiply(ch(en,t,12));let r=this.h.dir;this.arm(1,Ty,15,this.ik.L,r.L,oE,Py,uE,this.grip[0]),this.arm(-1,Nd,23,this.ik.R,r.R,lE,Iy,fE,this.grip[1]),this.leg(1,Ay,31,r.L,Ly),this.leg(-1,Cy,38,r.R,Dy);let a=this.skel.boneMatrices;for(let o=0;o<n1;o++)fa.compose(n[o],i[o],vE),xy.makeTranslation(-s[o].x,-s[o].y,-s[o].z),fa.multiply(xy),fa.premultiply(this.M),fa.toArray(a,o*16);this.skel.boneTexture.needsUpdate=!0,this.bound()}bound(){let t=this.chestPos(this.bs.center),i=vi.dir.value,n=Math.max(t.y,0)/Math.max(i.y,.2);this.bsS.center.set(t.x-i.x*n*.9,0,t.z-i.z*n*.9)}limb(t,i,n,s,r,a,o,l,c){let f=this.bq,d=this.bp,h=Lr.copy(i).sub(t),u=h.length()||1e-4;h.multiplyScalar(1/u),u=lt(u,.12,(s+r)*.9985);let p=pa.copy(n).addScaledVector(h,-n.dot(h));p.lengthSq()<1e-5&&p.set(.01,0,1).addScaledVector(h,-h.z),p.normalize();let v=Uy.crossVectors(h,p),m=lt((s*s+u*u-r*r)/(2*s*u),-1,1),g=Math.sqrt(1-m*m),y=gE.copy(h).multiplyScalar(m).addScaledVector(p,g);d[l].copy(t),d[c].copy(t).addScaledVector(y,s),My(f[l],y,v,a),Ws.copy(t).addScaledVector(h,u);let S=y.copy(Ws).sub(d[c]).normalize();My(f[c],S,v,o),d[c+1].copy(Ws),this._d=S,this._n=v}arm(t,i,n,s,r,a,o,l,c){let f=this.pose,d=this.h.J,h=this.bq,u=this.bp,p=r.la+r.lb,v=this._t||(this._t=V()),m=this._s||(this._s=V());m.copy(d[i]).sub(d[Bn]).applyQuaternion(h[Bn]).add(u[Bn]),Ws.set(f[n]*t,f[n+1],f[n+2]).multiplyScalar(p).applyQuaternion(h[Bn]),v.copy(m).add(Ws),s.w>0&&v.lerp(s.p,s.w),t1.copy(v).sub(m).applyQuaternion(en.copy(h[Bn]).invert()).normalize();let g=Je(-.35,1,t1.y),y=t1.z;h[a].copy(h[Bn]).multiply(en.setFromEuler(uh.set(0,-t*lt(y,-.6,1)*.22,t*(g*.52-.06),"YXZ"))),this.child(a,Bn),this.child(i,a),m.copy(u[i]);let S=this._pl||(this._pl=V());S.set(f[n+3]*t,f[n+4],f[n+5]).applyQuaternion(h[Bn]),this.limb(m,v,S,r.la,r.lb,r.iu,r.il,i,i+1);let M=f[n+7]*t-r.phi;for(;M>Math.PI;)M-=Math.PI*2;for(;M<-Math.PI;)M+=Math.PI*2;let _=h[i+2];_.copy(h[i+1]).premultiply(en.setFromAxisAngle(this._d,-r.phi)).premultiply(en.setFromAxisAngle(this._n,-f[n+6])).premultiply(en.setFromAxisAngle(this._d,f[n+7]*t)),h[l].copy(h[i+1]).premultiply(en.setFromAxisAngle(this._d,M*.62)),u[l].copy(u[i+1]),h[i+1].premultiply(en.setFromAxisAngle(this._d,M*.18)),this.child(o,i+2),h[o].copy(_).multiply(en.setFromAxisAngle(r.kn,-t*c*.75)),this.child(o+1,o),h[o+1].copy(h[o]).multiply(en.setFromAxisAngle(r.kn,-t*c*1.05))}leg(t,i,n,s,r){let a=this.pose,o=this.bq,l=this.bp,c=ao.copy(s.hip).applyQuaternion(o[da]).add(l[da]),f=this._t2||(this._t2=V()),d=this._p2||(this._p2=V());f.set(a[n]*t,a[n+1]+s.ank,a[n+2]),d.set(a[n+4]*t,a[n+5],a[n+6]).applyQuaternion(en.setFromAxisAngle(xE,a[4]));let h=Math.max(0,a[n+3])*(1-Je(.05,.3,a[n+1]));f.y+=Math.sin(Math.min(h,1.2))*s.toe.z*.55,this.limb(c,f,d,s.lt,s.ls,s.it,s.is,i,i+1),en.setFromEuler(uh.set(a[n+3],a[4]*.7+t*.1,0,"YXZ"));let u=Je(.04,.24,a[n+1]);u>0&&(Q0.setFromEuler(uh.set(.35+a[n+3]*.5,0,0)),Q0.premultiply(o[i+1]),en.slerp(Q0,u)),o[i+2].copy(en),this.child(r,i+2),o[r].copy(o[i+2]).multiply(mE.setFromAxisAngle(yE,-Math.min(h,.85)*.8))}pt(t,i,n,s,r=V()){return r.set(i,n,s).applyMatrix4(fa.fromArray(this.skel.boneMatrices,t*16))}palm(t,i=V(),n=.15){let s=t>0?this.h.dir.L:this.h.dir.R;return this.pt(t>0?Ey:i1,s.pc.x+s.palm.x*n,s.pc.y+s.palm.y*n,s.pc.z+s.palm.z*n,i)}headPos(t=V()){let i=this.h.head;return this.pt(ma,i.x,i.y,i.z,t)}chestPos(t=V()){return this.pt(Bn,0,1.3,0,t)}eyePos(t,i=V()){let n=this.h.eye[t>0?0:1];return this.pt(ma,n.x,n.y,n.z+.02,i)}toBody(t,i){return this.body(),i.copy(t).applyMatrix4(fa.copy(this.M).invert())}update(t,i){this.bound(),this.chestPos(Ws),t>0&&(ao.copy(Ws).sub(this.last).multiplyScalar(1/Math.max(t,.004)),(!this._l||ao.length()>30)&&(ao.set(0,0,0),this._l=1),this.vel.lerp(ao,1-Math.exp(-14*t)),this.last.copy(Ws),Lr.copy(this.vel).multiplyScalar(-.06).clampLength(0,.42),this.swv.addScaledVector(Lr.sub(this.sway),t*200).multiplyScalar(Math.exp(-11*t)),this.sway.addScaledVector(this.swv,t).clampLength(0,.5)),this.auraK=ot(this.auraK,this.auraTo,1-Math.exp(-8*i)),this.uAura.value=this.auraK,this.auraK>.03&&this.visible?this.aura().visible=!0:this.meshes.aura&&(this.meshes.aura.visible=!1);for(let s of this.ghosts)s.visible&&(s.life-=i*s.rate,s.life<=0?s.visible=!1:s.material.uniforms.uA.value=s.life*s.a);this.blinkT-=i;let n=this.exT[0]+this.exT[1]+this.exT[2]===0;this.exT[3]=n&&this.blinkT<.09?1:0,this.blinkT<0&&(this.blinkT=1.2+Math.random()*3.5),this.expr(1-Math.exp(-26*i)),this.group.visible=this.visible,this.tails?.update(t),this.u.uHit.value*=Math.exp(-14*i)}},r1=class{constructor(t,i){this.ch=t;let n=this.n=9,s=[];this.s=[.014,-.014].map(a=>({x:a,p:Array.from({length:n},()=>V()),o:Array.from({length:n},()=>V()),t:a*100}));for(let a of[0,n*2])for(let o=0;o<n-1;o++){let l=a+o*2;s.push(l,l+1,l+2,l+1,l+3,l+2)}let r=new ei;this.a=new Float32Array(n*12),r.setAttribute("position",new Oe(this.a,3)),r.setIndex(s),this.mesh=new Jt(r,new sl({color:i,side:ii})),r.boundingSphere=t.bs,this.mesh.renderOrder=2,ui.add(this.mesh),this.init=!1}update(t){let i=this.ch,n=i.h.tail,s=this.n;if(this.mesh.visible=i.visible,!i.visible){this.init=!1;return}t=Math.min(t,.033);let r=.042*i.scale;this.s.forEach((a,o)=>{a.t+=t;let{p:l,o:c,x:f}=a,d=i.pt(ma,f,n.y,n.z,Ws);if(!this.init||d.distanceTo(l[0])>1.2)for(let p=0;p<s;p++)l[p].copy(d),l[p].y-=p*r,c[p].copy(l[p]);l[0].copy(d);let h=i.pt(ma,f*3,n.y-.02,n.z-.26,ao).sub(d),u=i.pt(ma,f+1,n.y,n.z,Uy).sub(d).normalize();if(t>0)for(let p=1;p<s;p++){let v=l[p].x,m=l[p].y,g=l[p].z;l[p].x+=(v-c[p].x)*.93+(h.x*6+Math.sin(a.t*9+p)*2.2)*t*t*3,l[p].y+=(m-c[p].y)*.93+(-6+Math.sin(a.t*12+p*1.3)*5)*t*t,l[p].z+=(g-c[p].z)*.93+h.z*6*t*t*3,c[p].set(v,m,g)}for(let p=0;p<3;p++)for(let v=1;v<s;v++){Lr.copy(l[v]).sub(l[v-1]);let m=Lr.length()||1e-4;l[v].copy(l[v-1]).addScaledVector(Lr,r/m)}for(let p=0;p<s;p++){let v=.013*(1-p/s*.15);Lr.copy(l[Math.min(p+1,s-1)]).sub(l[Math.max(p-1,0)]).normalize(),pa.crossVectors(Lr,u).addScaledVector(u,.3+2.5*Math.abs(Lr.y)).normalize().multiplyScalar(v),this.a.set([l[p].x+pa.x,l[p].y+pa.y,l[p].z+pa.z,l[p].x-pa.x,l[p].y-pa.y,l[p].z-pa.z],(o*s+p)*6)}}),this.init=!0,this.mesh.geometry.attributes.position.needsUpdate=!0}}});var _a={};Yg(_a,{C:()=>Ke,DR:()=>Zs,E:()=>D,P:()=>dt,SLAM:()=>ya,blockUp:()=>va,cock2h:()=>Vd,cockTom:()=>gs,cross:()=>Ks,crouchPow:()=>Il,dash:()=>xa,drib:()=>$s,flexUp:()=>Xs,hang:()=>mh,hold2:()=>Bd,idle:()=>ni,land:()=>gn,len:()=>p1,loco:()=>m1,menuA:()=>Pl,mirror:()=>Dr,mixPose:()=>qs,palmFwd:()=>$d,point:()=>kr,reach:()=>ho,ready:()=>Ei,roar:()=>Ys,runArms:()=>Yd,sad:()=>qd,sample:()=>kn,shRel:()=>fo,shSet:()=>Cl,skyHold:()=>Xd,slam:()=>vs,slide:()=>v1,sprint:()=>g1,swat:()=>ph,tuck:()=>u1,windLow:()=>d1});function kn(e,t,i){if(e.m)return e.m(t,i);let n=0;for(;n<e.length-1&&e[n+1][0]<=t;)n++;if(n>=e.length-1)return i.set(e[e.length-1][1]),i;let s=e[n],r=e[n+1],a=lt((t-s[0])/(r[0]-s[0]));return qs(i,s[1],r[1],(r[2]||D.io)(a))}function m1(e,t,i,n,s,r,a=6){e.set(t);let o=lt(r/a),l=Je(.02,.3,o);if(l<.01){let d=Math.sin(i*.8)*.012;return e[0]+=d,e[16]+=d*.5,e}let c=ot(.18,.5,o),f=s<-.2?.7:1;for(let[d,h,u]of[[31,0,1],[38,ns,-1]]){let p=i+h,v=Math.cos(p),m=Math.sin(p),g=Math.max(0,m),y=-v*c*f;e[d]=ot(e[d],.1+n*y*u*.7,l),e[d+2]=ot(e[d+2],s*y*(m>0?1.05:1)+.02,l),e[d+1]=ot(e[d+1],g*ot(.1,.34,o)*(s>0?1:.55)+(s>.3&&m>0?Math.max(0,Math.cos(p))*.2*o:0),l),e[d+3]=ot(e[d+3],m<0&&v<0?0:v>.3?.6*s:-.25*s,l)}return e[0]+=(Math.abs(Math.sin(i))*.06-.03)*l,e[6]+=.2*o*s,e[12]-=.16*o*s,e[8]-=n*.16*o,e[4]+=Math.cos(i)*.16*l*s,e[10]-=Math.cos(i)*.2*l*s,e}function Yd(e,t,i,n=3){let s=Je(.1,.5,i),r=(a,o)=>{let l=Math.cos(t)*o;ga.set(e),ga[a]=.22,ga[a+1]=-.52+Math.abs(l)*.12,ga[a+2]=.12+l*.62,ga[a+3]=.4,ga[a+4]=-.3,ga[a+5]=-1;for(let c=0;c<6;c++)e[a+c]=ot(e[a+c],ga[a+c],s)};return n&1&&r(15,1),n&2&&r(23,-1),e}function g1(e,t,i=1,n=0){Sn.set(DE);let s=Math.cos(t),r=(a,o,l,c)=>{Sn[a]=o,Sn[a+1]=l,Sn[a+2]=c};for(let[a,o]of[[31,0],[38,Math.PI]]){let l=t+o,c=Math.cos(l),f=Math.sin(l),d=Math.max(0,f);r(a,.09,d*.36+d*Math.max(0,c)*.4+c*c*.03,-c*.58+d*.1),Sn[a+3]=f>0?c>0?1:ot(1,-.18,Je(0,.8,-c)):c>0?c*.95:-.18*-c,Sn[a+4]=.12}Sn[0]+=s*s*.07,Sn[4]+=s*.2,Sn[7]-=s*.1,Sn[10]-=s*.32,Sn[13]+=s*.2;for(let[a,o]of[[15,1],[23,-1]]){let l=s*o,c=l*.5+.5;r(a,ot(.34,.02,c),ot(-.5,-.2,c)-(1-l*l)*.22,ot(-.62,.66,c)),r(a+3,.45,ot(.35,-.5,c),-1),Sn[a+6]=0,Sn[a+7]=.9}if(n){let a=n>0?15:23;r(a,.34,-.55,.5),r(a+3,.6,-.4,-.8),Sn[a+6]=-.25,Sn[a+7]=2.8}return Zy.set(e),qs(e,Zy,Sn,lt(i))}function v1(e,t,i=0,n=0){e.set(f1);let s=lt(Math.hypot(i,n)),r=.15;for(let[o,l,c]of[[31,0,1],[38,Math.PI,-1]]){let f=t+l,d=Math.cos(f),h=Math.max(0,Math.sin(f));e[o]=.38-i*r*d*c,e[o+1]=h*.09*s,e[o+2]=.05*c-n*.24*d,e[o+3]=h*.35*s}let a=Math.sin(t*2)*.02;return e[0]+=a*(.4+.6*s),e[8]-=i*.12,e[11]-=i*.05,e[14]+=i*.12,e[6]+=n*.08,e[16]+=a*2,e[24]-=a*2,e}var ns,D,ni,Ei,$s,Bd,fh,Cl,fo,Ny,Fy,Oy,zy,By,Hy,Gy,Vy,gn,va,Hd,ph,Wy,o1,bE,SE,Gd,co,Rl,gs,Vd,d1,wE,d2,TE,ho,vs,Wd,p2,mh,Pl,kr,Xs,Ys,Ks,qd,Il,xa,$d,Xd,u1,uo,EE,l1,qy,AE,RE,CE,$y,PE,Xy,IE,Yy,Ky,LE,Ke,Zs,ya,ga,p1,DE,Sn,Zy,f1,kE,Jy,UE,jy,NE,Qy,t2,e2,c1,i2,FE,n2,s2,r2,a2,o2,Fd,OE,zE,BE,Od,h1,l2,dh,c2,h2,zd,u2,f2,po=Mi(()=>{lo();zn();ns=Math.PI,D={lin:e=>e,in:e=>e*e,in3:e=>e*e*e,out:e=>1-(1-e)**2,out3:e=>1-(1-e)**3,out5:e=>1-(1-e)**5,io:e=>e*e*(3-2*e),back:e=>1+(1.9+1)*(e-1)**3+1.9*(e-1)**2,hold:e=>e<.999?0:1,snap:e=>e<.25?.72*(e/.25):.72+.28*(1-(1-(e-.25)/.75)**2)},ni=dt({hy:-.09,sp:[.12,0,0],ch:[.06,0,0],hd:[-.14,0,0],lh:[.24,-.84,.26],rh:[.24,-.84,.26],lt:.85,rt:.85,lf:[.18,0,.06],rf:[.18,0,-.08]}),Ei=dt({hy:-.2,sp:[.28,0,0],ch:[.12,.05,0],hd:[-.3,0,0],lh:[.46,-.36,.6],rh:[.52,-.46,.5],lt:1.7,rt:1.7,lb:-.4,rb:-.4,lf:[.27,0,.1],rf:[.27,0,-.08],lk:[.35,0,1],rk:[.35,0,1]}),$s=dt({hy:-.2,sp:[.26,.12,0],ch:[.1,.1,0],hd:[-.28,-.2,0],lh:[.36,-.42,.58],lt:1.4,lb:-.15,rh:[.3,-.62,.5],re:[.6,-.4,-.8],rt:2.9,rb:-.25,lf:[.2,0,.18],rf:[.22,0,-.16],lk:[.3,0,1],rk:[.3,0,1]}),Bd=dt({hy:-.2,sp:[.3,.1,0],hd:[-.25,0,0],lh:[-.12,-.5,.52],rh:[-.12,-.5,.52],le:[.9,-.4,-.4],re:[.9,-.4,-.4],lt:1.2,rt:1.6,lf:[.16,0,.12],rf:[.16,0,-.06]}),fh=dt({hy:-.3,sp:[.35,.08,0],ch:[.1,0,0],hd:[-.35,0,0],lh:[-.1,-.45,.55],rh:[-.12,-.45,.55],le:[.9,-.5,-.3],re:[.9,-.5,-.3],rt:2.2,lf:[.14,0,.08],rf:[.14,0,-.06]}),Cl=dt({hy:0,sp:[-.02,-.06,0],ch:[-.08,0,0],hd:[-.12,0,0],rh:[-.16,.52,.42],re:[.25,-.6,1],rt:ns,rb:-1.15,lh:[-.3,.5,.45],le:[.9,-.6,.5],lt:1.2,lb:-.2,lf:[.1,.08,-.02],lp:.7,rf:[.1,.02,-.08],rp:.7}),fo=dt({hy:.03,sp:[-.04,-.1,0],ch:[-.04,-.1,0],hd:[-.18,.1,0],rh:[-.16,.92,.34],re:[.2,-.5,1],rt:ns,rb:1.15,lh:[0,.62,.42],le:[.9,-.4,.3],lt:1.3,lb:-.1,lf:[.09,.03,-.08],lp:.85,rf:[.1,.1,-.16],rp:.85}),Ny=dt({sp:[-.32,-.1,0],ch:[-.18,-.1,0],hd:[.18,.1,0],hr:[-.12,0,0],lf:[.12,.42,.46],lp:.3,rf:[.1,.06,.1],rp:.8,lh:[.35,.35,.5]},fo),Fy=dt({sp:[-.25,-.06,0],ch:[-.15,0,0],hd:[.1,0,0],lf:[.12,.4,.42],lp:.3,rf:[.1,.02,.05]},Cl),Oy=dt({sp:[-.36,.1,.1],ch:[-.2,-.1,0],hd:[.2,.05,0],lf:[.05,.06,.1],rf:[.18,.62,.3],rp:.4,lh:[.6,.1,.3]},fo),zy=dt({sp:[-.3,.1,.1],hd:[.12,0,0],rf:[.18,.6,.26],rp:.4,lf:[.05,0,.06]},Cl),By=dt({hy:-.05,sp:[-.1,-.75,.35],ch:[-.1,-.45,.1],hd:[-.05,.8,0],rh:[.95,.1,-.4],re:[.3,-.8,-.4],rt:ns,rb:-.6,lh:[.35,.3,.7],lf:[.18,.35,.2],rf:[.2,.1,-.3],rp:.9}),Hy=dt({hy:0,sp:[-.05,.4,.4],ch:[0,.3,.15],hd:[-.1,-.45,0],rh:[.35,.82,.5],re:[.6,-.6,-.2],rt:ns,rb:.9,lh:[.8,-.2,-.3],lf:[.2,.5,.1],rf:[.16,.25,-.4],rp:.9}),Gy=dt({hy:-.34,sp:[-.15,0,0],ch:[-.2,0,0],hd:[-.35,0,0],rh:[-.12,.55,-.1],re:[.9,.3,.6],rt:ns,rb:-1.2,lh:[-.12,.55,-.1],le:[.9,.3,.6],lt:ns,lb:-1.2,lf:[.2,0,.1],rf:[.2,0,-.1]}),Vy=dt({hy:.05,sp:[-.12,0,0],ch:[-.12,0,0],hd:[-.4,0,0],rh:[.12,.97,.12],rb:1.1,rt:ns,lh:[.12,.97,.12],lb:1.1,lt:ns,lf:[.09,0,-.02],lp:1,rf:[.09,.02,-.08],rp:1}),gn=dt({hy:-.34,sp:[.45,0,0],ch:[.15,0,0],hd:[-.45,0,0],lh:[.62,-.55,.22],rh:[.62,-.55,.22],lt:1,rt:1,lf:[.24,0,.1],rf:[.24,0,-.1],lk:[.4,0,1],rk:[.4,0,1]}),va=dt({hy:.04,sp:[-.1,-.1,.08],ch:[-.1,-.15,.1],hd:[-.35,0,0],rh:[.12,.98,.2],rt:ns,rb:-.4,lh:[.75,.15,.3],lf:[.12,.32,.1],lp:.5,rf:[.12,.05,-.25],rp:.9}),Hd=dt({hy:-.36,sp:[.4,0,0],ch:[.15,0,0],hd:[-.5,0,0],lh:[.5,-.6,-.55],rh:[.5,-.6,-.55],lf:[.2,0,.1],rf:[.2,0,-.1]}),ph=dt({sp:[.3,.5,-.15],ch:[.25,.4,0],rh:[-.35,.25,.9],rb:1,hd:[-.2,-.4,0],lf:[.14,.4,-.1],rf:[.14,.2,-.4]},va),Wy=dt({hy:-.36,hz:.1,sp:[.62,.5,0],ch:[.25,.35,0],hd:[-.65,-.5,0],rh:[.05,-.12,1],rt:2.6,lh:[.6,-.1,-.8],lf:[.2,0,-.42],lp:.7,rf:[.2,0,.5],lk:[.2,0,1]}),o1=dt({hy:-.3,sp:[.35,-.5,0],ch:[.1,-.35,0],hd:[-.35,.6,0],rh:[.8,-.3,-.4],lh:[.4,-.2,.8],lf:[.25,0,.2],rf:[.25,0,-.25]}),bE=dt({hy:-.18,sp:[-.45,.3,.3],ch:[-.2,0,.1],hd:[.5,-.2,0],lh:[.95,.3,.1],rh:[.95,.5,-.1],lf:[.1,.1,.5],rf:[.42,0,.1],rp:.4,lk:[-.4,0,1]}),SE=dt({hy:-.72,hz:-.12,hr:[-.5,0,0],sp:[-.15,0,0],ch:[.1,0,0],hd:[.5,0,0],lh:[.6,-.7,-.75],rh:[.6,-.7,-.75],lf:[.25,.22,.72],rf:[.3,.05,.62],lk:[.5,.4,1],rk:[.5,.4,1]}),Gd=dt({hy:-.82,hz:-.12,hr:[-.42,0,0],sp:[.05,0,0],ch:[.12,0,0],hd:[.1,0,0],lh:[.55,-.62,-.62],rh:[.55,-.62,-.62],lf:[.25,0,.72],rf:[.3,0,.55],lk:[.4,.6,1],rk:[.4,.6,1]}),co=dt({hy:-.36,sp:[.5,.1,0],ch:[.15,.1,0],hd:[-.55,0,0],lh:[-.05,-.55,.5],rh:[-.05,-.55,.5],rt:1.8,lt:1.4,lf:[.14,0,.34],rf:[.14,.12,-.5],rp:.9}),Rl=dt({hy:0,sp:[-.05,-.1,0],ch:[-.05,-.1,0],hd:[-.3,0,0],lh:[-.1,.05,.7],rh:[-.12,0,.72],rt:2.2,lt:1.4,lf:[.1,.02,-.25],lp:.9,rf:[.12,.62,.36],rp:.3}),gs=dt({hy:0,hr:[-.1,-.1,0],sp:[-.22,-.35,.05],ch:[-.3,-.45,.05],hd:[-.05,.6,0],rh:[.42,.78,-.5],re:[.9,.2,.1],rt:2.2,rb:-.4,lh:[.3,.55,.8],lt:2,lf:[.16,.58,.38],lp:.3,rf:[.16,.42,-.52],rp:.8}),Vd=dt({hy:0,hr:[-.15,0,0],sp:[-.32,0,0],ch:[-.4,0,0],hd:[.1,0,0],rh:[-.12,.62,-.58],re:[.9,.6,.2],rt:2.4,rb:-.6,lh:[-.12,.62,-.58],le:[.9,.6,.2],lt:2.4,lb:-.6,lf:[.2,.58,-.42],lp:1,rf:[.2,.5,-.5],rp:1,lk:[.6,0,1],rk:[.6,0,1]}),d1=dt({hr:[-.05,-.2,0],sp:[.1,-.5,0],ch:[0,-.4,0],hd:[-.3,.7,0],rh:[.65,-.75,-.55],re:[.6,.2,-1],rt:1,lh:[.7,.5,.5],lf:[.2,.55,.42],rf:[.2,.4,-.48],rp:.8},gs),wE=dt({sp:[.2,.1,0],ch:[.1,.1,0],hd:[-.35,0,0],rh:[.05,-.2,.95],rt:2.2},d1),d2=dt({hr:[.05,.1,0],sp:[.55,.1,0],ch:[.35,.25,0],hd:[-.35,-.2,0],rh:[-.35,-.85,.42],re:[.8,0,-.6],rt:2,lh:[-.1,-.95,.1],lf:[.12,.98,.62],lp:-.2,rf:[.2,.3,-.4],rp:.9}),TE=dt({sp:[.3,-.3,0],ch:[.1,-.35,0],rh:[.5,-.5,-.2],lh:[.6,.2,.4]},d2),ho=dt({hy:.02,sp:[-.05,-.12,.08],ch:[-.02,-.2,.1],hd:[-.35,.15,0],rh:[.1,1,.22],re:[.8,.1,.3],rt:2.6,rb:.3,lh:[.75,.2,.3],lf:[.18,.5,.1],lp:.6,rf:[.16,.42,-.3],rp:.9}),vs=dt({hy:0,hr:[.12,.1,0],sp:[.35,.25,0],ch:[.35,.25,0],hd:[-.35,-.3,0],rh:[-.05,.55,.78],re:[.8,.3,0],rt:2.4,rb:1.1,lh:[.95,.05,-.3],lf:[.3,.55,.3],lp:.2,rf:[.3,.5,.15],rp:.4,lk:[.7,0,1],rk:[.7,0,1]}),Wd=dt({lh:[-.05,.55,.78],le:[.8,.3,0],lt:2.4,lb:1.1,sp:[.4,0,0],ch:[.4,0,0],hr:[.15,0,0],hd:[-.4,0,0]},vs),p2=dt({lh:[.05,1,.22],le:[.8,.1,.3],lt:2.6,lb:.3,sp:[-.1,0,0],ch:[-.1,0,0]},ho),mh=dt({hy:0,hr:[-.25,0,.05],sp:[-.05,-.05,0],ch:[0,-.15,.12],hd:[-.1,.2,0],rh:[.1,1,.12],re:[.8,.1,.3],rt:2.8,rb:1.2,lh:[.7,-.5,.2],lf:[.16,.35,.42],lp:.6,rf:[.18,.22,.3],rp:.7,lk:[.5,0,1],rk:[.4,0,1]}),Pl=dt({hy:-.03,hx:.03,hr:[0,-.25,.05],sp:[0,.1,-.05],ch:[-.06,.1,-.03],hd:[.02,.12,.06],lh:[.42,-.56,-.1],le:[1,.1,-.6],lt:.5,rh:[.55,-.05,.52],re:[.5,-1,0],rt:.1,rb:.2,lf:[.17,0,.1],rf:[.12,0,-.06]}),kr=dt({hy:-.05,hr:[0,-.5,0],sp:[-.05,-.2,0],ch:[-.05,-.25,0],hd:[.02,.85,0],lh:[.3,.1,.98],lt:1.6,rh:[.4,-.5,.25],re:[1,0,-.8],lf:[.2,0,.16],rf:[.2,0,-.14]}),Xs=dt({hy:-.04,sp:[-.12,0,0],ch:[-.2,0,0],hd:[-.35,0,0],lh:[.55,-.35,.5],le:[1,-.6,-.4],lt:2.6,lb:.9,rh:[.25,.98,.1],rt:1.5,rb:.2,lf:[.24,0,.04],rf:[.24,0,-.04]}),Ys=dt({hy:-.2,sp:[-.2,0,0],ch:[-.25,0,0],hd:[-.3,0,0],lh:[.85,-.35,.3],le:[.6,-.8,-.6],lt:2.4,lb:.9,rh:[.85,-.35,.3],re:[.6,-.8,-.6],rt:2.4,rb:.9,lf:[.3,0,.05],rf:[.3,0,-.05],lk:[.5,0,1],rk:[.5,0,1]}),Ks=dt({hy:-.02,hr:[0,.2,-.04],ch:[-.04,0,0],hd:[-.02,-.15,.05],lh:[-.38,-.28,.42],le:[1,-.7,.1],lt:1.2,rh:[-.42,-.2,.48],re:[1,-.7,.1],rt:1.2,lf:[.16,0,.03],rf:[.14,0,-.04]}),qd=dt({hy:-.3,sp:[.55,0,0],ch:[.2,0,0],hd:[.35,0,0],lh:[.1,-.75,.5],rh:[.1,-.75,.5],lf:[.2,0,.05],rf:[.2,0,-.05]}),Il=dt({hy:-.46,hr:[.1,.4,0],sp:[.5,.1,0],ch:[.15,.15,0],hd:[-.5,-.5,0],rh:[.9,-.2,-.5],re:[.5,.5,-1],rt:2,lh:[.1,-.95,.5],lf:[.3,0,.3],rf:[.2,0,-.4],rp:.7,lk:[.6,0,1],rk:[.3,0,1]}),xa=dt({hy:-.32,hz:.1,hr:[.35,0,0],sp:[.5,.1,0],ch:[.1,0,0],hd:[-.75,0,0],rh:[.25,-.5,-.9],re:[.6,.6,-1],lh:[.3,-.55,-.85],le:[.6,.6,-1],lf:[.13,.02,.5],rf:[.12,.28,-.7],rp:1}),$d=dt({hy:-.12,hr:[0,-.3,0],sp:[.05,-.2,0],ch:[0,-.2,0],hd:[-.05,.6,0],lh:[.2,.15,.97],lt:ns,lb:-1.2,rh:[.45,-.6,-.2],lf:[.22,0,.2],rf:[.24,0,-.2]}),Xd=dt({hy:-.02,sp:[-.08,0,0],ch:[-.12,0,.05],hd:[-.45,0,0],rh:[.1,.95,.1],rt:ns,rb:-1.3,lh:[.35,-.7,.15],lf:[.13,.04,.02],lp:.8,rf:[.13,0,-.06],rp:.6}),u1=dt({hy:0,sp:[.55,0,0],ch:[.4,0,0],hd:[.2,0,0],lh:[-.05,-.3,.55],rh:[-.05,-.3,.55],lf:[.12,.78,.32],rf:[.12,.74,.28]}),uo=dt({hy:-.3,hx:-.09,sp:[.42,-.28,.16],ch:[.1,-.2,.06],hd:[-.38,.4,-.1],rh:[.5,-.72,.3],rt:2.4,lh:[.5,-.3,.5],lt:1.4,lf:[.32,0,.12],rf:[.36,0,-.02],rp:-.05,lk:[.35,0,1],rk:[.6,0,1]}),EE=dt({hy:-.42,hx:.1,sp:[.6,.38,-.3],ch:[.14,.3,-.12],hd:[-.6,-.45,.22],rh:[-.2,-.82,.45],rt:2.4,lh:[.3,-.78,.42],lt:2.4,lf:[.46,.03,.22],rf:[.46,0,-.16],rp:.3,lk:[.7,0,1],rk:[.2,0,1]}),l1=dt({hy:-.3,hx:.06,sp:[.52,.2,-.18],ch:[.1,.12,-.06],hd:[-.52,-.2,.12],rh:[.5,-.3,.5],rt:1.5,rb:-.2,lh:[.3,-.62,.5],lt:2.6,lf:[.26,0,.3],rf:[.16,.06,-.42],rp:.9}),qy=dt({hy:-.36,sp:[.56,-.12,.05],ch:[.14,-.12,0],hd:[-.55,.2,0],rh:[.05,-.9,.12],rt:1.8,lh:[.55,-.4,.45],lt:1.6,lf:[.2,0,.46],rf:[.24,0,-.44],rp:.55,lk:[.55,0,1],rk:[.5,0,1]}),AE=dt({hy:-.32,hx:.05,sp:[.5,.28,-.12],ch:[.1,.2,-.05],hd:[-.5,-.35,.08],rh:[.55,-.35,.4],rt:1.5,lh:[.34,-.78,.15],lt:2.2,lf:[.24,0,.42],rf:[.2,.05,-.36],rp:.8,lk:[.5,0,1]}),RE=dt({hy:-.24,hz:.05,hx:-.03,sp:[.22,-.34,.08],ch:[-.04,-.3,.04],hd:[-.18,.5,-.05],rh:[.05,-.78,-.52],re:[1,.2,-.5],rt:1.2,lh:[.55,-.25,.5],lt:1.4,lf:[.24,.06,.3],rf:[.24,0,-.14],rp:.2}),CE=dt({hy:-.32,hx:.08,sp:[.42,.3,-.2],ch:[.06,.22,-.08],hd:[-.42,-.35,.14],rh:[.45,-.6,-.35],re:[.8,.2,-.7],rt:1,lh:[.42,-.78,.18],lt:2.3,lf:[.38,0,.28],rf:[.2,.05,-.4],rp:.85,lk:[.55,0,1]}),$y=dt({hy:-.36,sp:[.4,-.4,.1],ch:[.18,-.3,0],hd:[-.4,.6,0],rh:[.12,-.66,.34],re:[.8,-.2,-.8],rt:2,lh:[.02,-.36,.46],le:[.9,-.3,-.4],lt:1.2,lf:[.1,0,.08],lp:.45,rf:[.18,.2,-.22],rp:.7,lk:[.3,0,1],rk:[.4,0,1]}),PE=dt({hy:-.38,hx:.04,sp:[.44,.35,-.14],ch:[.14,.3,-.05],hd:[-.46,-.4,.08],rh:[.3,-.4,.5],re:[.9,-.2,-.5],rt:1.4,lh:[.34,-.74,.22],lt:2.3,lf:[.2,0,-.02],lp:.3,rf:[.34,.06,.3],lk:[.4,0,1],rk:[.5,0,1]}),Xy=dt({hy:-.38,hz:.08,sp:[.46,.14,0],ch:[.1,.1,0],hd:[-.5,-.15,0],rh:[.3,-.7,.4],rt:2.6,lh:[.42,-.42,.5],lt:1.4,lf:[.16,0,.5],lp:-.12,rf:[.2,0,-.12],rp:.5,lk:[.3,0,1],rk:[.35,0,1]}),IE=dt({hy:0,hz:-.08,sp:[-.1,-.08,0],ch:[-.06,0,0],hd:[.02,0,0],rh:[.1,-.5,.52],re:[.9,-.3,-.5],rt:1.8,lh:[.05,-.45,.55],le:[.9,-.3,-.5],lt:1.4,lf:[.15,.16,.38],lp:.5,rf:[.17,.12,.1],rp:.8}),Yy=dt({hy:-.26,sp:[.2,.04,0],ch:[.04,0,0],hd:[-.22,0,0],rh:[-.05,-.48,.52],re:[.9,-.4,-.4],rt:1.7,lh:[-.02,-.46,.52],le:[.9,-.4,-.4],lt:1.5,lf:[.2,0,.1],rf:[.2,0,-.06],lk:[.3,0,1],rk:[.3,0,1]}),Ky=dt({hy:-.03,hz:-.03,sp:[.03,-.08,0],ch:[-.05,-.06,0],hd:[-.04,.1,0],rh:[.34,-.68,.36],rt:2.6,lh:[.42,-.36,.5],lt:1.2,lf:[.15,0,.2],rf:[.15,0,-.16],rp:.5}),LE=dt({hy:-.36,hz:.08,hr:[.12,0,0],sp:[.62,.18,-.1],ch:[.12,.14,0],hd:[-.72,-.2,0],rh:[.35,-.5,-.6],re:[.5,.3,-1],rt:1,lh:[.3,-.62,.5],lt:2.6,lf:[.15,.03,.5],rf:[.15,.02,-.56],rp:1,rk:[.2,0,1]}),Ke={shoot:[[0,$s],[.13,fh,D.out],[.3,Cl,D.io],[.5,Cl,D.lin],[.58,fo,D.back],[.95,fo,D.lin],[1.1,gn,D.out],[1.35,ni,D.io]],fade:[[0,$s],[.13,fh,D.out],[.32,Fy,D.io],[.5,Fy,D.lin],[.58,Ny,D.back],[.95,Ny,D.lin],[1.12,gn,D.out],[1.4,ni,D.io]],flamingo:[[0,$s],[.13,fh,D.out],[.32,zy,D.io],[.5,zy,D.lin],[.58,Oy,D.back],[.95,Oy,D.lin],[1.12,gn,D.out],[1.4,ni,D.io]],formless:[[0,$s],[.12,fh,D.out],[.32,By,D.io],[.5,By,D.lin],[.57,Hy,D.snap],[.95,Hy,D.lin],[1.12,gn,D.out],[1.4,ni,D.io]],cannon:[[0,$s],[.14,fh,D.out],[.34,Gy,D.io],[.5,Gy,D.lin],[.57,Vy,D.snap],[1,Vy,D.lin],[1.15,gn,D.out],[1.4,ni,D.io]],block:[[0,Ei],[.09,Hd,D.out],[.24,va,D.snap],[.55,va,D.lin],[.75,gn,D.io],[.95,Ei,D.io]],swat:[[0,va],[.08,ph,D.snap],[.4,ph,D.lin],[.6,gn,D.io],[.85,Ei,D.io]],steal:[[0,o1],[.1,Wy,D.snap],[.3,Wy,D.lin],[.5,Ei,D.io]],wind:[[0,Ei],[.12,o1,D.out],[1,o1,D.lin]],fall:[[0,Ei],[.14,bE,D.out],[.42,SE,D.in],[.55,Gd,D.out],[1.35,Gd,D.lin],[1.75,Ei,D.io]],tomahawk:[[0,co],[.14,Rl,D.out],[.36,gs,D.io],[.62,gs,D.lin],[.69,ho,D.in],[.76,vs,D.snap],[1,vs,D.lin]],hammer2:[[0,co],[.14,Rl,D.out],[.36,Vd,D.io],[.62,Vd,D.lin],[.69,p2,D.in],[.76,Wd,D.snap],[1,Wd,D.lin]],windmill:[[0,co],[.12,Rl,D.out],[.24,wE,D.io],[.36,d1,D.io],[.5,gs,D.io],[.62,gs,D.lin],[.69,ho,D.in],[.76,vs,D.snap],[1,vs,D.lin]],spin360:[[0,co],[.14,Rl,D.out],[.3,gs,D.io],[.62,gs,D.lin],[.69,ho,D.in],[.76,vs,D.snap],[1,vs,D.lin]],legs:[[0,co],[.12,Rl,D.out],[.26,d2,D.io],[.38,TE,D.lin],[.52,gs,D.io],[.62,gs,D.lin],[.69,ho,D.in],[.76,vs,D.snap],[1,vs,D.lin]],flip:[[0,co],[.12,Rl,D.out],[.22,u1,D.io],[.46,u1,D.lin],[.56,gs,D.io],[.63,gs,D.lin],[.69,ho,D.in],[.76,vs,D.snap],[1,vs,D.lin]]},Zs={cross:[[0,uo],[.08,uo,D.lin],[.2,EE,D.out],[.34,l1,D.io]],legs:[[0,uo],[.13,qy,D.out],[.22,qy,D.lin],[.36,AE,D.io]],behind:[[0,uo],[.14,RE,D.out],[.27,CE,D.io],[.38,l1,D.io]],spin:[[0,uo],[.12,$y,D.out],[.26,$y,D.lin],[.36,PE,D.io],[.46,l1,D.io]],step:[[0,Xy],[.12,Xy,D.lin],[.24,IE,D.out],[.36,Yy,D.in],[.46,Yy,D.lin]],hesi:[[0,$s],[.1,Ky,D.out],[.26,Ky,D.lin],[.4,LE,D.snap]]};Ke.cross=Zs.cross;Ke.thru=Zs.legs;Ke.behind=Zs.behind;Ke.spin=Zs.spin;Ke.step=Zs.step;Ke.hesi=Zs.hesi;ya=.74,ga=new Float32Array(Ge);p1=e=>e[e.length-1][0];DE=dt({hy:-.12,hr:[.16,0,0],sp:[.32,0,0],ch:[.1,0,0],hd:[-.5,0,0]}),Sn=new Float32Array(Ge),Zy=new Float32Array(Ge);f1=dt({hy:-.35,sp:[.34,0,0],ch:[.1,0,0],hd:[-.4,0,0],lh:[.84,-.16,.4],le:[.5,-.8,-.5],lt:2.8,lb:-1,rh:[.8,-.02,.46],re:[.5,-.8,-.5],rt:2.8,rb:-1,lk:[.5,0,1],rk:[.5,0,1]});kE=dt({hy:-.16,hz:-.03,sp:[.16,-.1,0],ch:[.06,-.12,0],hd:[-.16,.1,0],lh:[-.02,-.26,.42],rh:[-.02,-.26,.42],le:[1,-.35,-.2],re:[1,-.35,-.2],lt:1.7,rt:1.7,lb:-.5,rb:-.5,lf:[.15,0,.06],rf:[.17,0,-.12],rp:.2}),Jy=dt({hy:-.2,hz:.1,hr:[.06,.06,0],sp:[.3,.08,0],ch:[.12,.06,0],hd:[-.36,-.06,0],lh:[.08,.02,.97],rh:[.08,.02,.97],le:[.9,-.3,0],re:[.9,-.3,0],lt:.7,rt:.7,lb:.5,rb:.5,lf:[.15,0,.46],rf:[.18,0,-.26],rp:.6,lk:[.3,0,1]}),UE=dt({hy:-.05,sp:[-.1,-.08,0],ch:[-.12,-.08,0],hd:[-.05,.1,0],lh:[-.1,.82,.05],rh:[-.1,.82,.05],le:[.9,.2,.5],re:[.9,.2,.5],lt:2.6,rt:2.6,lb:-.6,rb:-.6,lf:[.15,0,.16],rf:[.16,0,-.16],rp:.3}),jy=dt({hy:-.12,hz:.1,sp:[.24,.06,0],ch:[.2,.06,0],hd:[-.34,-.06,0],lh:[.04,.62,.76],rh:[.04,.62,.76],le:[.9,.1,.3],re:[.9,.1,.3],lt:2.4,rt:2.4,lb:.7,rb:.7,lf:[.15,0,.42],rf:[.17,0,-.28],rp:.7}),NE=dt({hy:-.22,sp:[.2,-.4,.06],ch:[.06,-.3,0],hd:[-.2,-.3,0],rh:[.5,-.5,-.3],re:[.7,.1,-1],rt:1.6,rb:-.4,lh:[.45,-.4,.5],lf:[.2,0,.2],rf:[.2,0,-.2],rp:.3}),Qy=dt({hy:-.2,hx:.04,sp:[.22,.5,-.06],ch:[.08,.4,0],hd:[-.2,-.95,0],rh:[-.42,-.12,.84],re:[.7,-.5,-.3],rt:.8,rb:.6,lh:[.6,-.4,-.1],lf:[.24,0,.3],rf:[.18,0,-.3],rp:.7}),t2=dt({hy:-.18,hz:.03,sp:[.2,0,0],ch:[.06,0,0],hd:[-.22,0,0],lh:[-.02,0,.86],rh:[-.02,0,.86],le:[.9,-.6,0],re:[.9,-.6,0],lt:2.3,rt:2.3,lb:-.7,rb:-.7,lf:[.2,0,.14],rf:[.2,0,-.12]}),e2=dt({hy:-.26,sp:[.3,-.1,0],ch:[.1,-.1,0],hd:[-.3,.08,0],lh:[-.12,-.42,.46],rh:[-.12,-.42,.46],le:[1,-.3,-.4],re:[1,-.3,-.4],lt:1.6,rt:1.6,lf:[.22,0,.16],rf:[.22,0,-.1],lk:[.35,0,1],rk:[.35,0,1]}),c1=dt({hy:-.22,hz:.04,sp:[.36,.12,0],ch:[.1,.12,0],hd:[-.5,-.1,0],lh:[0,-.4,.5],rh:[-.1,-.42,.5],le:[.9,-.3,-.4],re:[.9,-.3,-.4],rt:1.8,lt:1.4,lf:[.08,.22,-.42],lp:.9,rf:[.1,0,.42],rk:[.2,0,1]}),i2=dt({hy:-.2,hz:.02,sp:[.16,-.05,0],ch:[0,-.05,0],hd:[-.4,0,0],lh:[.05,-.2,.55],rh:[-.02,-.25,.52],re:[.9,-.4,-.2],rt:2,lf:[.07,0,.3],rf:[.12,.3,-.3],rp:.9}),FE=dt({hy:.04,sp:[-.06,-.18,.06],ch:[-.06,-.2,.06],hd:[-.4,.12,0],rh:[-.02,.78,.55],re:[.7,-.4,.3],rt:0,rb:-.9,lh:[.45,.15,.62],le:[.9,-.3,.1],lt:1.6,lf:[.09,.04,-.2],lp:1,rf:[.12,.56,.34],rp:.3}),n2=dt({hy:.05,sp:[-.1,-.28,.1],ch:[-.08,-.28,.12],hd:[-.42,.2,0],rh:[.02,.96,.36],re:[.7,-.3,.3],rt:.1,rb:.35,lh:[.62,-.1,.4],lt:1.4,lf:[.1,.06,-.24],lp:1,rf:[.14,.4,.2],rp:.5}),s2=dt({hy:-.36,hz:.12,hr:[.22,0,0],sp:[.46,.22,-.06],ch:[.1,.16,0],hd:[-.62,-.24,0],lh:[.42,-.3,.62],le:[.9,-.3,-.5],lt:1.2,rh:[.32,-.62,.42],re:[.6,.1,-1],rt:2.8,lf:[.14,.03,.6],rf:[.14,.04,-.62],rp:1,lk:[.2,0,1]}),r2=dt({hy:-.42,hz:.06,sp:[.5,0,0],ch:[.1,0,0],hd:[-.55,0,0],lh:[.9,-.12,.38],le:[.5,-.8,-.5],lt:2.8,lb:-1,rh:[.75,-.3,.55],re:[.5,-.8,-.5],rt:2.8,rb:-1,lf:[.62,.03,.06],rf:[.44,0,-.08],rp:.5,lk:[.7,0,1],rk:[.3,0,1]}),a2=dt({hy:-.16,sp:[.08,0,0],ch:[.05,0,0],hd:[-.1,0,0],lh:[-.32,-.5,.42],rh:[-.32,-.44,.46],le:[1,-.5,-.2],re:[1,-.5,-.2],lt:1.2,rt:1.2,lf:[.3,0,.04],rf:[.3,0,-.04],lk:[.45,0,1],rk:[.45,0,1]}),o2=dt({hy:-.02,sp:[-.02,-.08,.06],ch:[-.06,-.1,.06],hd:[-.28,0,0],rh:[.12,.92,.4],re:[.8,0,.3],rt:ns,rb:-.5,lh:[.72,-.2,.4],lt:2.4,lf:[.18,0,.22],rf:[.18,.04,-.22],rp:.8}),Fd=dt({lh:[.05,.95,.26],le:[.8,0,.4],lt:2.7,lb:-.5,rh:[.05,.95,.26],re:[.8,0,.4],rt:2.7,rb:-.5,sp:[-.06,0,0],ch:[-.12,0,0]},va),OE=dt({hy:-.02,sp:[.2,.15,0],ch:[.1,.1,0],hd:[-.2,-.1,0],lh:[-.12,-.1,.5],rh:[-.12,-.1,.5],le:[1,-.1,-.2],re:[1,-.1,-.2],lt:1.8,rt:1.8,lf:[.24,.1,.1],rf:[.24,.06,-.12],rp:.6}),zE=dt({hy:-.36,sp:[.4,.1,0],ch:[.12,.1,0],hd:[-.42,-.1,0],lh:[-.12,-.28,.46],rh:[-.12,-.28,.46],le:[1.1,0,-.2],re:[1.1,0,-.2],lt:1.6,rt:1.6,lf:[.3,0,.1],rf:[.3,0,-.1],lk:[.45,0,1],rk:[.45,0,1]}),BE=dt({hy:-.62,hx:.06,hz:-.05,hr:[-.1,-.5,0],sp:[.4,.1,0],ch:[.2,.1,0],hd:[-.2,.3,0],rh:[.5,-.8,-.2],lh:[.4,-.5,.5],lf:[.24,0,.34],rf:[.2,0,-.3],rp:1,lk:[.4,.5,1],rk:[.6,0,1]}),Od=dt({hy:-.14,sp:[-.1,.2,0],ch:[-.16,.15,0],hd:[-.2,-.1,0],rh:[.18,.28,.5],re:[.9,-.8,-.2],rt:2.6,rb:.8,lh:[.4,-.5,.3],lt:1.6,lb:.7,lf:[.24,0,.12],rf:[.24,0,-.1]}),h1=dt({hy:-.24,sp:[.24,-.3,0],ch:[.1,-.25,0],hd:[-.1,.2,0],rh:[.12,-.3,.5],re:[.9,-.2,-.8],rt:2.4,rb:.8,lh:[.5,-.4,.4],lt:1.6,lb:.7,lf:[.26,0,.12],rf:[.26,0,-.1]}),l2=dt({hy:-.02,sp:[-.1,0,0],ch:[-.16,0,0],hd:[-.35,0,0],lh:[.5,.84,.1],rh:[.5,.84,.1],lt:2.4,rt:2.4,lb:-.2,rb:-.2,lf:[.2,0,.04],rf:[.2,0,-.04]}),dh=dt({hy:-.05,hr:[0,-.2,.03],sp:[.02,.05,0],ch:[-.05,.05,0],hd:[-.05,.1,0],rh:[-.5,-.18,.4],re:[1,-.4,0],rt:.6,lh:[.3,-.6,.2],lf:[.18,0,.1],rf:[.16,0,-.06]}),c2=dt({rh:[-.35,0,.44],hd:[-.02,-.12,.06],ch:[-.05,-.06,0]},dh),h2=dt({hy:-.05,hr:[0,-.3,0],sp:[.06,-.06,0],ch:[0,-.06,0],hd:[.02,.34,.05],rh:[-.36,.16,.4],re:[.8,-.9,0],rt:1.3,lh:[.4,-.58,-.02],le:[1,.1,-.6],lf:[.2,0,.12],rf:[.18,0,-.1]}),zd=dt({hy:-.06,sp:[.16,0,0],ch:[.06,0,0],hd:[.24,0,0],lh:[.3,-.62,-.04],rh:[.3,-.62,-.04],le:[1,0,-.5],re:[1,0,-.5],lt:.4,rt:.4,lf:[.2,0,.04],rf:[.2,0,-.06]}),u2=dt({hy:-.1,sp:[-.08,0,0],ch:[-.05,0,0],hd:[.12,0,0],lh:[-.12,.46,.1],rh:[-.12,.46,.1],le:[1,.2,.3],re:[1,.2,.3],lt:2.4,rt:2.4,lf:[.2,0,.04],rf:[.2,0,-.06]}),f2=dt({hy:-.2,hz:-.1,hr:[.2,0,0],sp:[.62,0,0],ch:[.2,0,0],hd:[-.3,0,0],lh:[.14,-.86,.3],rh:[.14,-.86,.3],le:[1,0,-.2],re:[1,0,-.2],lt:1.8,rt:1.8,lf:[.26,0,.02],rf:[.26,0,-.04]});Object.assign(Ke,{dashOff:[[0,uo],[.07,uo,D.out],[.17,s2,D.out],[.27,s2,D.lin],[.38,$s,D.io]],dashDef:[[0,f1],[.08,r2,D.out],[.24,r2,D.lin],[.36,f1,D.io]],passChest:[[0,Bd],[.1,kE,D.out],[.18,Jy,D.snap],[.3,Jy,D.lin],[.46,ni,D.io]],passOver:[[0,Bd],[.16,UE,D.out],[.25,jy,D.snap],[.36,jy,D.lin],[.54,ni,D.io]],passNoLook:[[0,$s],[.1,NE,D.out],[.19,Qy,D.snap],[.32,Qy,D.lin],[.48,ni,D.io]],catch:[[0,t2],[.08,t2,D.lin],[.22,e2,D.out],[.36,Bd,D.io]],layupR:[[0,c1],[.14,c1,D.lin],[.27,i2,D.io],[.42,FE,D.out],[.58,n2,D.io],[.74,n2,D.lin],[.92,gn,D.io],[1.1,ni,D.io]],alley:[[0,co],[.16,Fd,D.out],[.42,Fd,D.lin],[.52,Vd,D.io],[.62,p2,D.in],[.7,Wd,D.snap],[1,Wd,D.lin]],rebound:[[0,Ei],[.12,Hd,D.out],[.3,Fd,D.snap],[.46,Fd,D.lin],[.6,OE,D.out],[.8,zE,D.io],[1,e2,D.io]],contest:[[0,Ei],[.18,o2,D.snap],[.42,o2,D.lin],[.66,Ei,D.io]],screen:[[0,Ei],[.18,a2,D.out],[1,a2,D.lin]],floater:[[0,c1],[.12,i2,D.io],[.3,Cl,D.out],[.42,fo,D.back],[.66,fo,D.lin],[.84,gn,D.out],[1.05,ni,D.io]],getup:[[0,Gd],[.3,Gd,D.lin],[.62,BE,D.io],[1,Ei,D.io]],land:[[0,gn],[.1,gn,D.lin],[.36,ni,D.io]],celebrate1:[[0,ni],[.22,h1,D.out],[.4,Od,D.snap],[.62,h1,D.io],[.8,Od,D.snap],[1.02,h1,D.io],[1.2,Od,D.snap],[2,Od,D.lin]],celebrate2:[[0,ni],[.3,Xs,D.back],[1.2,Xs,D.lin],[1.5,Ys,D.snap],[2.2,Ys,D.lin]],celebrate3:[[0,ni],[.25,Hd,D.out],[.45,l2,D.snap],[2,l2,D.lin]],celebrate4:[[0,ni],[.35,dh,D.io],[.6,c2,D.io],[.85,dh,D.io],[1.1,c2,D.io],[1.35,dh,D.io],[2,dh,D.lin]],celebrate5:[[0,ni],[.4,h2,D.io],[2,h2,D.lin]],celebrate6:[[0,ni],[.3,kr,D.back],[1.2,kr,D.lin],[1.6,Ks,D.io],[2.4,Ks,D.lin]],sad1:[[0,ni],[.35,u2,D.io],[1.2,u2,D.lin],[1.7,zd,D.io],[2.6,zd,D.lin]],sad2:[[0,ni],[.6,f2,D.io],[2.6,f2,D.lin]],bench:[[0,zd],[3,zd,D.lin]]});Ke.layupL=Ke.layupR.map(e=>[e[0],Dr(e[1]),e[2]]);Ke.blockSwat=[[0,Ei],[.09,Hd,D.out],[.24,va,D.snap],[.32,va,D.lin],[.4,ph,D.snap],[.62,ph,D.lin],[.78,gn,D.io],[1,Ei,D.io]]});var xe,Ze,nn,hn,HE,xs,mo=Mi(()=>{xe={x:0,y:3.05,z:0,r:.23},Ze={z:-.38,w:1.8,y0:2.9,h:1.07},nn={hw:7,z0:-1.2,z1:21.2,mid:10,L:20,arc:6.2,key:2.2,ft:4.6},hn=.125,HE=140,xs=60/HE});function Ma(e,t,i,n,s,r,a="20,16,30",o=.05){for(let l=0;l<r;l++){let c=t+tt(n),f=i+tt(s),d=tt(6,60),h=e.createRadialGradient(c,f,0,c,f,d);h.addColorStop(0,`rgba(${a},${tt(o)})`),h.addColorStop(1,`rgba(${a},0)`),e.fillStyle=h,e.fillRect(c-d,f-d,d*2,d*2)}}function kl(e,t,i,n,s,r,a=.12){for(let o=0;o<r;o++){let l=t+tt(n),c=tt(20,s*.7),f=i+tt(s-c),d=e.createLinearGradient(0,f,0,f+c);d.addColorStop(0,`rgba(30,22,34,${tt(a)})`),d.addColorStop(1,"rgba(30,22,34,0)"),e.fillStyle=d,e.fillRect(l,f,tt(1,6),c)}}function VE(e,t){vo(77);let i=(r,a,o,l,c)=>{e.fillStyle=c,e.fillRect(r,a,o,l)};i(0,0,512,512,"#d9cfc0"),Ma(e,0,0,512,512,60);for(let r=0;r<4;r++)for(let a=0;a<4;a++){let o=a*128,l=r*128;i(o+10,l+14,108,88,"#8d8478"),Ur(e,o+16,l+20,46,82),Ur(e,o+66,l+20,46,82),i(o+62,l+20,4,82,"#e9e4da"),tt()<.6&&(e.fillStyle=tt()<.5?"rgba(240,232,214,.9)":"rgba(190,205,215,.9)",e.fillRect(o+18,l+22,tt(12,30),78)),i(o+4,l+96,120,26,"#f0ebe0"),i(o+4,l+96,120,4,"#ffffff"),i(o+4,l+120,120,6,"#8a8076");for(let c=0;c<14;c++)i(o+10+c*8,l+102,2,18,"#b8afa2");if(tt()<.5&&(i(o+78,l+78,32,20,"#e6e6e6"),e.strokeStyle="#777",e.lineWidth=2,e.beginPath(),e.arc(o+90,l+88,7,0,7),e.stroke()),tt()<.45)for(let c=0;c<4;c++)i(o+14+c*12,l+74,9,tt(14,22),["#e86a5a","#5a8ad8","#f3f3f3","#e8c24a","#7ac08a"][tt(5)|0])}kl(e,0,0,512,512,50),i(512,0,512,512,"#b9c4d2");for(let r=0;r<4;r++)for(let a=0;a<4;a++){let o=512+a*128,l=r*128;for(let c=0;c<2;c++)Ur(e,o+5+c*62,l+26,56,92,"#86b4dc","#2f5480");i(o,l,128,22,"#cdd6e0"),i(o,l+20,128,4,"#8b97a8")}i(1024,0,512,512,"#a7776a");for(let r=0;r<512;r+=8)for(let a=0;a<512;a+=16)i(1024+a+(r%16?8:0),r,15,7,`rgba(${tt()<.5?"255,220,200":"60,20,20"},${tt(.14)})`);for(let r=0;r<4;r++)for(let a=0;a<4;a++){let o=1024+a*128,l=r*128;i(o+26,l+22,76,82,"#efe6da"),Ur(e,o+32,l+28,30,70),Ur(e,o+66,l+28,30,70),i(o+20,l+102,88,8,"#dccfc0"),i(o+20,l+110,88,3,"rgba(20,0,20,.35)")}kl(e,1024,0,512,512,40,.2),i(1536,0,512,512,"#c5c9c4"),Ma(e,1536,0,512,512,90,"40,50,40",.08);for(let r=0;r<4;r++)for(let a=0;a<4;a++){let o=1536+a*128,l=r*128;if(i(o,l+122,128,6,"#9aa09a"),i(o+18,l+30,92,66,"#6d716c"),Ur(e,o+22,l+34,41,58,"#6d8fa4","#26384a"),Ur(e,o+66,l+34,41,58,"#6d8fa4","#26384a"),tt()<.35)for(let c=0;c<9;c++)i(o+20,l+32+c*7,88,5,"#aeb4ae");tt()<.4&&(i(o+34,l+98,40,22,"#dcdcd8"),i(o+38,l+102,20,14,"#8a8f8a"))}for(let r of[122,378])i(1536+r,0,7,512,"#8f948f"),i(1536+r+7,0,3,512,"rgba(0,0,0,.25)");kl(e,1536,0,512,512,70,.25),i(0,512,512,512,"#b9b4b2"),Ma(e,0,512,512,512,220,"40,34,48",.07),Ma(e,0,512,512,512,120,"255,250,240",.07);for(let r of[512,768])i(0,r,512,3,"rgba(0,0,0,.28)"),i(0,r+3,512,2,"rgba(255,255,255,.2)");for(let r of[0,256]){i(r,512,3,512,"rgba(0,0,0,.25)");for(let a of[560,700,820,960])for(let o of[40,210])e.fillStyle="rgba(30,24,34,.5)",e.beginPath(),e.arc(r+o,a,5,0,7),e.fill()}kl(e,0,512,512,512,60,.2),e.strokeStyle="rgba(30,20,34,.35)";for(let r=0;r<8;r++){let a=tt(512),o=512+tt(420);e.lineWidth=tt(.6,2),e.beginPath(),e.moveTo(a,o);for(let l=0;l<9;l++)e.lineTo(a+=tt(-14,14),o=Math.min(1020,o+tt(3,16)));e.stroke()}i(512,512,256,512,"#a5754c");for(let r=0;r<6;r++)i(512+r*43,512,41,512,`rgba(${tt()<.5?"255,210,160":"60,26,10"},${tt(.22)})`),i(512+r*43+41,512,2,512,"#4c2e1c");for(let r=0;r<160;r++)i(512+tt(250),512+tt(480),1,tt(20,100),"rgba(60,26,12,.16)");for(let r=0;r<256;r++)i(768+r,512,1,512,`rgb(${[168,178,188].map(a=>a+Math.sin(r/256*me*32)*34|0)})`);Ma(e,768,512,256,512,60,"90,50,20",.16),kl(e,768,512,256,512,30,.3),e.clearRect(1024,512,512,512),e.save(),e.beginPath(),e.rect(1028,516,504,504),e.clip();for(let r=0;r<5;r++)for(let a=0;a<260;a++){let o=tt(me*2),l=Math.sqrt(tt())*215*(1-r*.07),c=1280+Math.cos(o)*l-r*6,f=768+Math.sin(o)*l-r*9,d=tt(10,19),h=150+r*22+tt(-14,14);e.save(),e.translate(c,f),e.rotate(tt(me*2)),e.fillStyle=`rgb(${h},${h},${h})`,e.beginPath(),e.moveTo(-d,0),e.quadraticCurveTo(0,-d*.62,d,0),e.quadraticCurveTo(0,d*.62,-d,0),e.fill(),e.restore()}e.restore(),e.clearRect(1024,1024,512,512),e.save(),e.beginPath(),e.rect(1028,1028,504,504),e.clip(),e.lineCap="round";let n=(r,a,o,l,c)=>{if(c<1.4)return;let f=r+Math.cos(o)*l,d=a+Math.sin(o)*l;e.strokeStyle="#6a5a66",e.lineWidth=c,e.beginPath(),e.moveTo(r,a),e.lineTo(f,d),e.stroke(),e.strokeStyle="#ffffff",e.lineWidth=c*.6,e.beginPath(),e.moveTo(r,a-c*.4),e.lineTo(f,d-c*.4),e.stroke();for(let h=0;h<2+(tt()<.6);h++)n(f,d,o+tt(-.75,.75),l*tt(.66,.86),c*.68)};for(let r=0;r<3;r++)n(1280+tt(-20,20),1534,-me/2+(r-1)*.4,88,13);e.restore(),[["\u5C45\u9152\u5C4B","#ff3b5c","#fff"],["\u30AB\u30E9\u30AA\u30B1","#18c8ff","#fff"],["\u30B2\u30FC\u30E0","#ffd21e","#20104a"],["\u30E9\u30FC\u30E1\u30F3","#ff6a1a","#fff"],["\u30D0\u30B9\u30B1","#b14dff","#fff"],["\u85AC","#1fd48a","#fff"],["\u9152\u5834","#ff4ad0","#fff"],["24\u6642","#f4f4ff","#d01040"]].forEach(([r,a,o],l)=>{let c=1536+l*64;i(c,512,64,512,"#1a1426"),i(c+3,515,58,506,a),e.strokeStyle=o,e.lineWidth=3,e.strokeRect(c+8,520,48,496),e.fillStyle=o,e.textAlign="center",e.textBaseline="middle";let f=r.length,d=Math.min(52,460/f);e.font=`${d}px ${Hn.dela}`,[...r].forEach((h,u)=>e.fillText(h==="\u30FC"?"\uFF5C":h,c+32,768+(u-(f-1)/2)*Math.min(104,470/f)))}),i(0,1024,256,512,"#d8202a"),i(8,1032,240,496,"#e8343c"),i(20,1046,216,250,"#f7fbff");for(let r=0;r<3;r++)for(let a=0;a<7;a++){let o=28+a*29,l=1054+r*80,c=["#2a7de0","#e8a020","#26a060","#d03040","#40302a","#f0f0f0","#8a3ad0"][tt(7)|0];i(o,l,20,52,c),i(o+2,l,4,52,"rgba(255,255,255,.5)"),i(o+2,l+18,16,14,"rgba(255,255,255,.75)"),i(o-2,l+56,24,12,"#1a2a4a"),i(o+4,l+59,12,5,tt()<.8?"#7affb0":"#ff5050")}i(20,1310,216,60,"#b81820"),e.fillStyle="#fff",e.font=`34px ${Hn.dela}`,e.textAlign="center",e.fillText("\u30C9\u30EA\u30F3\u30AF",128,1341,200),i(30,1392,130,96,"#20202a"),i(38,1400,114,40,"#3a3a48"),i(180,1386,46,70,"#c8ccd4"),i(190,1396,26,6,"#111"),i(190,1412,26,22,"#2a4030"),i(256,1024,512,512,"#6a5a52"),i(256,1024,512,110,t.mural[1]),e.fillStyle="#fff",e.font=`70px ${Hn.dela}`,e.fillText("\u30B9\u30C8\u30EA\u30FC\u30C8",512,1082,460),Ur(e,270,1150,236,330,"#9ab8c8","#3a4a5a"),Ur(e,518,1150,236,330,"#9ab8c8","#3a4a5a"),i(256,1480,512,56,"#4a3e3a");for(let r=0;r<9;r++)i(256+r*57,1130,57,34,r%2?"#ffffff":t.mural[0]);i(768,1024,256,512,"#a8a29c");for(let r=0;r<8;r++)for(let a=-1;a<3;a++){let o=768+a*104+(r%2?52:0),l=1024+r*64,c=Math.max(768,o+2),f=Math.min(1024,o+102);f>c&&(i(c,l+2,f-c,60,`rgba(${tt()<.5?"255,245,230":"40,30,40"},${tt(.2)})`),i(c,l+60,f-c,4,"rgba(20,10,20,.5)"),i(c,l+2,f-c,3,"rgba(255,255,255,.25)"))}Ma(e,768,1024,256,512,70,"40,60,30",.1);{let r=e.createLinearGradient(1536,1024,2048,1536);r.addColorStop(0,t.mural[1]),r.addColorStop(1,t.mural[2]),e.fillStyle=r,e.fillRect(1536,1024,512,512),e.save(),e.beginPath(),e.rect(1536,1024,512,512),e.clip(),e.fillStyle=t.mural[0],e.beginPath(),e.arc(1880,1180,150,0,7),e.fill(),e.strokeStyle=t.mural[2],e.lineWidth=9,e.beginPath(),e.arc(1880,1180,150,0,7),e.moveTo(1730,1180),e.lineTo(2030,1180),e.moveTo(1880,1030),e.lineTo(1880,1330),e.stroke(),e.beginPath(),e.arc(1700,1180,130,-1,1),e.stroke(),e.beginPath(),e.arc(2060,1180,130,2.1,4.2),e.stroke(),e.fillStyle="#fff",e.font=`150px ${Hn.dela}`,e.textAlign="left",e.lineJoin="round",e.strokeStyle=t.mural[2],e.lineWidth=22,e.strokeText("\u0414\u0410\u041D\u041A",1562,1420,460),e.fillText("\u0414\u0410\u041D\u041A",1562,1420,460),e.restore()}e.save(),e.translate(0,1536),e.scale(2048/5600,1),e.beginPath(),e.rect(0,0,5600,512),e.clip(),WE(e,0,0,5600,512,t),e.restore()}function WE(e,t,i,n,s,r){let[a,o,l,c]=r.mural;e.save(),e.beginPath(),e.rect(t,i,n,s),e.clip(),e.translate(t,i),e.fillStyle="#a9a3a3",e.fillRect(0,0,n,s),Ma(e,0,0,n,s,200,"40,30,46",.08);let f=e.createLinearGradient(0,0,n,0);f.addColorStop(0,l),f.addColorStop(.5,o),f.addColorStop(1,l),e.fillStyle=f,e.beginPath(),e.moveTo(40,60);for(let h=40;h<=n-40;h+=60)e.lineTo(h,34+tt(40));for(let h=n-40;h>=40;h-=60)e.lineTo(h,s-26-tt(50));e.fill(),e.globalAlpha=.9;for(let h=0;h<90;h++){let u=tt(n),p=tt(s),v=tt(4,34);e.fillStyle=[a,o,c,l][tt(4)|0],e.beginPath(),e.arc(u,p,v,0,7),e.fill();for(let m=0;m<7;m++){let g=tt(me*2),y=v+tt(6,34);e.beginPath(),e.arc(u+Math.cos(g)*y,p+Math.sin(g)*y,tt(1,6),0,7),e.fill()}}e.globalAlpha=1;for(let h=0;h<24;h++){e.strokeStyle=[a,c,o][h%3],e.lineWidth=tt(8,26),e.lineCap="round";let u=tt(60,s-60),p=tt(n);e.beginPath(),e.moveTo(p,u),e.bezierCurveTo(p+160,u-tt(200),p+260,u+tt(200),p+tt(300,560),u-tt(-120,120)),e.stroke()}let d=(h,u,p,v,m,g,y,S)=>{e.save(),e.translate(u,p),e.rotate(m),e.transform(1,0,-.16,1,0,0),e.font=`${v}px ${S}`,e.textAlign="center",e.textBaseline="middle",e.lineJoin="round";for(let M=22;M>0;M-=2)e.fillStyle=l,e.strokeStyle=l,e.lineWidth=26,e.strokeText(h,M*.8,M*.7);e.strokeStyle="#fff",e.lineWidth=34,e.strokeText(h,0,0),e.strokeStyle="#140a18",e.lineWidth=20,e.strokeText(h,0,0);let w=e.createLinearGradient(0,-v/2,0,v/2);w.addColorStop(0,"#fff"),w.addColorStop(.3,g),w.addColorStop(1,y),e.fillStyle=w,e.fillText(h,0,0),e.globalCompositeOperation="source-atop",e.restore()};d("\u30B9\u30C8\u30EA\u30FC\u30C8",n*.13,s*.52,235,-.03,c,o,Hn.reg),d("\u30C0\u30F3\u30AF",n*.355,s*.5,330,-.05,a,o,Hn.reg),d("\u0414\u0410\u041D\u041A",n*.655,s*.52,300,.03,c,o,Hn.dela),d("\u30D0\u30B9\u30B1",n*.885,s*.52,290,-.03,a,o,Hn.reg),e.save(),e.translate(n*.5,s*.52);for(let h=0;h<16;h++){let u=h/16*me*2,p=tt(180,250);e.fillStyle=h%2?a:c,e.beginPath(),e.moveTo(Math.cos(u-.16)*130,Math.sin(u-.16)*130),e.lineTo(Math.cos(u+.1)*p,Math.sin(u+.1)*p),e.lineTo(Math.cos(u+.2)*130,Math.sin(u+.2)*130),e.fill()}e.fillStyle="#e8762a",e.strokeStyle="#140a18",e.lineWidth=12,e.beginPath(),e.arc(0,0,148,0,7),e.fill(),e.stroke(),e.beginPath(),e.moveTo(-148,0),e.lineTo(148,0),e.moveTo(0,-148),e.lineTo(0,148),e.moveTo(-105,-105),e.quadraticCurveTo(-30,0,-105,105),e.moveTo(105,-105),e.quadraticCurveTo(30,0,105,105),e.stroke(),e.fillStyle="rgba(255,255,255,.28)",e.beginPath(),e.ellipse(-50,-70,60,34,-.6,0,7),e.fill(),e.restore();for(let h=0;h<60;h++){let u=tt(n),p=tt(s*.5,s*.85),v=tt(20,110);e.fillStyle=[a,o,c,"#fff"][tt(4)|0],e.globalAlpha=.8,e.fillRect(u,p,tt(2,5),v)}e.globalAlpha=.85,e.font=`34px ${Hn.reg}`,e.fillStyle="#fff";for(let[h,u,p,v]of[["\u738B\u8005",90,90,-.2],["1 \u043D\u0430 1",2560,60,.05],["\u52DD\u3064",4400,440,.2],["\u041D\u0415 \u0421\u0414\u0410\u0412\u0410\u0419\u0421\u042F",2480,480,-.02],["\u6700\u5F37",1420,90,.1]])e.save(),e.translate(u,p),e.rotate(v),e.fillText(h,0,0),e.restore();e.globalAlpha=1,Ma(e,0,0,n,s,80,"20,14,26",.1),kl(e,0,0,n,s,70,.25),e.restore()}function qE(e,t,i){vo(4242);let n=t/_h,s=["#e8e4e0","#d8433a","#2f5fc4","#f0b428","#3a9a6a","#8a4ac0","#40424e","#e87a9a","#5ab8d8","#c8c0b0","#d86a2a","#26283a"],r=["#2a1e22","#4a2e22","#1a1a24","#7a4a2a","#c89a50","#33222e"],a=["#f2c8a4","#ffdcc0","#d8a078","#a87050"];for(let o=0;o<_h;o++){e.save(),e.beginPath(),e.rect(o*n,0,n,i),e.clip(),e.translate(o*n+n/2,0);let l=s[o],c=a[tt(4)|0],f=r[tt(6)|0],d=o%3===1,h=o%5,u=Xe(l).multiplyScalar(.7).getStyle(),p=Xe(c).multiplyScalar(.8).getStyle(),v=(S,w,M)=>{e.fillStyle=S,e.beginPath(),M(),e.fill(),e.save(),e.clip(),e.fillStyle=w,e.fillRect(-n/2,0,n*.42,i),e.restore()},m=(S,w,M)=>{e.strokeStyle=S,e.lineWidth=w,e.lineCap=e.lineJoin="round",e.beginPath(),M.forEach((_,x)=>x?e.lineTo(..._):e.moveTo(..._)),e.stroke()},g=["#2a3050","#3a3a42","#5a6a8a","#22222a"][tt(4)|0];m(g,21,[[-12,330],[-14,420],[-14,492]]),m(g,21,[[12,330],[15,420],[16,492]]),e.fillStyle="#f0f0f0",e.beginPath(),e.ellipse(-16,500,16,8,0,0,7),e.ellipse(18,500,16,8,0,0,7),e.fill(),d&&(e.fillStyle=f,e.beginPath(),e.ellipse(0,158,34,62,0,0,7),e.fill()),v(l,u,()=>{e.moveTo(-36,206),e.quadraticCurveTo(0,180,36,206),e.lineTo(31,345),e.lineTo(-31,345)}),e.fillStyle="rgba(255,255,255,.5)",tt()<.6&&e.fillRect(-16,240,32,20),m(p,14,[[0,170],[0,192]]),v(c,p,()=>{e.ellipse(0,144,21,27,0,0,7)}),e.fillStyle="#3a1a1a",h!==2&&(e.beginPath(),e.ellipse(3,157,6,7,0,0,7),e.fill()),e.fillStyle="#201420",e.fillRect(-9,140,5,6),e.fillRect(7,140,5,6),e.fillStyle=f,e.beginPath(),e.moveTo(-24,148);for(let S=0;S<=8;S++){let w=me+S/8*me;e.lineTo(Math.cos(w)*(26+S%2*5),136+Math.sin(w)*(26+S%2*6))}e.lineTo(22,148),e.quadraticCurveTo(14,126,2,132),e.quadraticCurveTo(-12,126,-24,148),e.fill(),o%4===2&&(e.fillStyle=s[(o+5)%12],e.beginPath(),e.ellipse(0,122,26,15,0,me,7),e.fill(),e.fillRect(-28,120,60,6));let y=(S,w=1)=>{m(w?l:c,17,S.slice(0,2)),m(c,12,S.slice(1)),e.fillStyle=c;let M=S[S.length-1];e.beginPath(),e.arc(M[0],M[1],9,0,7),e.fill()};h===0?(y([[-32,214],[-52,150],[-44,84]]),y([[32,214],[54,154],[50,78]])):h===1?(y([[-32,214],[-50,262],[-14,252]]),y([[32,214],[50,260],[10,246]])):h===2?(y([[32,214],[46,178],[22,150]]),y([[-32,214],[-46,180],[-22,150]]),e.fillStyle="#16161e",e.fillRect(-20,128,40,24),e.fillStyle="#cfeaff",e.fillRect(-15,131,30,17)):h===3?(y([[-32,214],[-52,262],[-46,312]]),y([[32,214],[52,148],[40,82]])):(y([[-32,214],[-56,172],[-70,118]]),y([[32,214],[56,170],[72,112]]),e.save(),e.translate(0,96),e.fillStyle="#fff",e.fillRect(-74,-34,148,40),e.fillStyle="#d81e2a",e.font=`30px ${Hn.dela}`,e.textAlign="center",e.fillText(o%2?"\u30C0\u30F3\u30AF":"\u0414\u0410\u041D\u041A",0,-4,130),e.restore()),e.restore()}}function $E(e,t,i,n){let s=t/sp,r=i/rp,a=v=>(v-Mh)*s,o=v=>(v-xr)*r;e.fillStyle="#000",e.fillRect(0,0,t,i),e.globalCompositeOperation="lighter";let{hw:l,z0:c,arc:f,key:d,ft:h}=nn,u=(v,m,g,y,S,w)=>{e.save(),e.fillStyle="rgb(0,255,0)",e.translate(a(m),o(g)),e.scale(1,r/s),e.rotate(y),e.font=`${S*s}px ${w}`,e.textAlign="center",e.textBaseline="middle",e.fillText(v,0,0),e.restore()};u(n.kanji,0,_s,-me/2,5.4,Hn.reg);let p=()=>{e.fillStyle="rgb(0,0,255)",e.fillRect(a(-d),o(c),d*2*s,(h-c)*r),e.beginPath(),e.ellipse(a(0),o(h),1.8*s,1.8*r,0,0,me),e.fill(),e.strokeStyle="rgb(255,0,0)",e.lineWidth=.075*s;let v=(...g)=>{e.beginPath(),g.forEach(([y,S],w)=>w?e.lineTo(a(y),o(S)):e.moveTo(a(y),o(S))),e.stroke()},m=(g,y,S,w,M)=>{e.beginPath(),e.ellipse(a(g),o(y),S*s,S*r,0,w,M),e.stroke()};v([-l,_s],[-l,c],[l,c],[l,_s]),v([-d,c],[-d,h],[d,h],[d,c]),m(0,h,1.8,0,me),e.setLineDash([.3*s,.3*s]),m(0,h,1.8,me,me*2),e.setLineDash([]),m(0,0,1.25,0,me),v([-f,c],[-f,0]),v([f,c],[f,0]),m(0,0,f,0,me),m(0,_s,1.8,me,me*2),m(0,_s,.6,me,me*2),v([-l,_s],[0,_s]);for(let g of[-1,1])for(let y of[.9,1.9,2.2,3.2])v([g*d,y],[g*(d+.18),y])};p(),e.save(),e.translate(t,i),e.rotate(me),p(),e.restore();for(let v of[2.3,Fr-2.3])u("\u30C0\u30F3\u30AF",0,v,-me/2,1.15,Hn.dela);u("\u30B9\u30C8\u30EA\u30FC\u30C8",-8.75,_s,-me/2,1.5,Hn.dela),u("\u30B9\u30C8\u30EA\u30FC\u30C8",8.75,_s,me/2,1.5,Hn.dela),e.globalCompositeOperation="source-over"}function C1(e,t,i,n,s=!0){let r=new cn(e,t,{depthBuffer:!1,generateMipmaps:s,minFilter:s?ps:mn});r.texture.anisotropy=8;let a=new ae({uniforms:n,depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 vUv; void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 vUv;
`+i});R1.material=a;let o=wi.getRenderTarget();return wi.setRenderTarget(r),wi.render(T2,E2),wi.setRenderTarget(o),a.dispose(),r}function x2(e){let t=w1[e].sky;return v2[t]||(v2[t]=new Lc().loadAsync(`assets/world/sky-${t}.webp`).then(i=>(i.colorSpace=Ln,i.wrapS=ea,i.anisotropy=4,i.generateMipmaps=!0,i.minFilter=ps,i)))}function D1(){return y1||(y1=C1(1024,1024,P1+"void main(){ vec2 p=(vUv-.5)*2.12; float r=length(p); float z=sqrt(max(0.,1.-r*r)); vec2 q=p/(.55+.45*z)*1.6; float mar=smoothstep(.42,.62,fbm(q*1.15+3.)); float c=.93-.34*mar+(fbm(q*7.)-.5)*.26; for(int k=0;k<4;k++){ float s=2.3*pow(1.85,float(k)); vec2 g=q*s+float(k)*7.7,i=floor(g),f=fract(g); for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){ vec2 o=vec2(x,y); float h=h2(i+o+5.); if(h>.5){ vec2 e=o+vec2(h2(i+o+1.),h2(i+o+2.))-f; float R=.10+.26*h2(i+o+8.)*h2(i+o+4.),d=length(e)/R; float w=1./(1.+float(k)*.35); c+=w*(.16*smoothstep(.22,0.,abs(d-1.))-.13*smoothstep(1.,.72,d)*(1.+.8*dot(normalize(e+1e-4),vec2(.6,.6)))); if(d<3.2&&d>1.) c+=w*.05*step(.6,h2(vec2(floor(atan(e.y,e.x)*7.),h)))*(1.-d/3.2); } } } c*=.62+.42*pow(z,.45); gl_FragColor=vec4(vec3(clamp(c,0.,1.2)),1.); }",{})),y1.texture}function YE(e,t,i,n,s,r,a,o={}){let l=o.y0||0,c=Ai[a],f=12,d=Xe(o.col||"#fff");e.box(t-n/2,l,i-s/2,t+n/2,l+r,i+s/2,{cell:c,tile:f,col:d,top:"#8a8a92",ux:tt(4)|0});let h=l+r;for(let[v,m,g,y]of[[t-n/2,i-s/2,t+n/2,i-s/2+.3],[t-n/2,i+s/2-.3,t+n/2,i+s/2],[t-n/2,i-s/2,t-n/2+.3,i+s/2],[t+n/2-.3,i-s/2,t+n/2,i+s/2]])e.box(v-.05,h-.2,m-.05,g+.05,h+.9,y+.05,{col:d.clone().multiplyScalar(.82)});if(o.far)return;let u=()=>t+tt(-.32,.32)*n,p=()=>i+tt(-.32,.32)*s;{let v=u(),m=p();e.box(v-1.6,h,m-1.4,v+1.6,h+2.6,m+1.4,{cell:Ai.conc,tile:5,col:"#e2ddd8"})}for(let v=0;v<3;v++){let m=u(),g=p();e.box(m-.6,h,g-.5,m+.6,h+1.1,g+.5,{col:"#c9ced4"}),e.cyl([m,h+1.1,g],[m,h+1.25,g],.4,.4,{col:"#5a5f68"})}if(tt()<.6){let v=u(),m=p();for(let[g,y]of[[-.8,-.8],[.8,-.8],[.8,.8],[-.8,.8]])e.cyl([v+g,h,m+y],[v+g*.9,h+2.2,m+y*.9],.07,.07,{n:4,col:"#6a6a72"});e.cyl([v,h+2.2,m],[v,h+4.4,m],1.25,1.25,{n:14,cell:Ai.metal,uw:3,uh:1,col:"#d8d0c8"}),e.cyl([v,h+4.4,m],[v,h+5,m],1.3,.1,{n:14,col:"#a09890"})}if(tt()<.5){let v=u(),m=p(),g=tt(4,8);e.cyl([v,h,m],[v,h+g,m],.06,.03,{n:4,col:"#9a9aa2"});for(let y=0;y<4;y++)e.cyl([v-.8+y*.12,h+g-.5-y*.5,m],[v+.8-y*.12,h+g-.5-y*.5,m],.025,.025,{n:3,col:"#9a9aa2"})}}function Kd(e,t,i,n,s,r,a={}){let o=a.y0||0,l=[t,o,i];for(let p=1;p<=4;p++){let v=[t+tt(-.12,.12)*p,o+n*.55*p/4,i+tt(-.12,.12)*p];e.cyl(l,v,.2*(1-p*.15),.2*(1-p*.19),{n:7,col:"#5e4638",cap:0}),l=v}for(let p=0;p<5;p++){let v=tt(me*2);e.cyl(l,[l[0]+Math.cos(v)*s*.7,l[1]+n*tt(.1,.3),l[2]+Math.sin(v)*s*.7],.08,.03,{n:5,col:"#5e4638",cap:0})}let c=t,f=o+n*.74,d=i,h=a.n||130,u=Array.from({length:9},(p,v)=>{let m=v*2.4,g=v<6?.78:.3;return[Math.cos(m)*s*g,(v<6?tt(-.4,.15):tt(.3,.7))*s,Math.sin(m)*s*g,s*tt(.4,.6)]});for(let p=0;p<h;p++){let v=u[p%9],m=tt(me*2),g=Math.acos(tt(-1,1)),y=[Math.sin(g)*Math.cos(m),Math.cos(g),Math.sin(g)*Math.sin(m)],S=[c+v[0]+y[0]*v[3],f+v[1]+y[1]*v[3]*.85,d+v[2]+y[2]*v[3]],w=tt(.6,1)*s*.36,M=V(...y).add(V(tt(-.6,.6),tt(-.6,.6),tt(-.6,.6))).normalize(),_=V().crossVectors(M,V(0,1,0)).normalize().applyAxisAngle(M,tt(me)),x=V().crossVectors(M,_),b=(N,L)=>[S[0]+(_.x*N+x.x*L)*w,S[1]+(_.y*N+x.y*L)*w,S[2]+(_.z*N+x.z*L)*w],P=lt((S[1]-f+s*.8)/(s*1.7)),R=Xe(r[0]).lerp(Xe(r[1]),lt(P*1.15-.1+tt(-.14,.14))),k=V(S[0]-c,(S[1]-f)*1.3+s*.15,S[2]-d).normalize().toArray();e.quad(b(-1,-1),b(1,-1),b(1,1),b(-1,1),{cell:Ai.leaf,col:R,n:k,sw:.05})}}function _2(e,t,i,n,s=0){for(let r=0;r<3;r++){let a=r/3*me+tt(.3),o=Math.cos(a)*n*.5,l=Math.sin(a)*n*.5;e.quad([t-o,s,i-l],[t+o,s,i+l],[t+o,s+n,i+l],[t-o,s+n,i-l],{cell:Ai.pine,sw:.015,n:[0,.7,.7]})}}function KE(e,t,i,n=0){e.cyl([t,n,i],[t,n+10,i],.16,.12,{n:9,col:"#a49d98"});for(let[s,r]of[[9.3,1.1],[8.5,.9]]){e.box(t-r,n+s,i-.06,t+r,n+s+.12,i+.06,{col:"#7a7472",bot:1});for(let a of[-.85,-.45,.45,.85])e.cyl([t+a*r,n+s+.12,i],[t+a*r,n+s+.34,i],.05,.035,{n:6,col:"#f0f0ea"})}e.cyl([t+.42,n+6.7,i],[t+.42,n+7.8,i],.27,.27,{n:10,col:"#8f9aa2"});for(let s=0;s<9;s++)e.cyl([t-.3,n+2+s*.5,i],[t+.3,n+2+s*.5,i],.018,.018,{n:3,col:"#6a6664",cap:0})}function ZE(e,t,i,n,s,r){let a="#4a4e5a";e.cyl([t,0,i],[t,6.4,i],.1,.07,{n:8,col:a}),e.cyl([t,6.4,i],[t+n,6.8,i+s],.06,.05,{n:6,col:a}),e.box(t+n-.45,6.62,i+s-.2,t+n+.45,6.82,i+s+.2,{col:a}),e.quad([t+n-.4,6.61,i+s-.16],[t+n+.4,6.61,i+s-.16],[t+n+.4,6.61,i+s+.16],[t+n-.4,6.61,i+s+.16],{col:r.lampCol,em:r.night>.1?1.4:.5})}function S1(e,t,i,n,s,r=0){let a=n*.045,o="#d0281e",l="#1c1418";for(let d of[-1,1])e.cyl([t+d*s*.54,r,i],[t+d*s*.47,r+n*.92,i],a*1.15,a,{n:14,col:o}),e.cyl([t+d*s*.54,r,i],[t+d*s*.535,r+n*.07,i],a*1.5,a*1.45,{n:14,col:l});e.box(t-s*.62,r+n*.68,i-a*.5,t+s*.62,r+n*.75,i+a*.5,{col:o,bot:1}),e.box(t-a,r+n*.75,i-a*.4,t+a,r+n*.9,i+a*.4,{col:o}),e.box(t-s*.1,r+n*.755,i+a*.5,t+s*.1,r+n*.895,i+a*.8,{col:"#e8b040"});let c=12,f=d=>.055*n*(2*d-1)**2;for(let d=0;d<c;d++){let h=d/c,u=(d+1)/c,p=m=>t+(m-.5)*s*1.5,v=(m,g)=>r+n*(.9+g)+f(m);for(let[m,g,y,S]of[[0,.055,a,o],[.055,.1,a*1.35,l]])e.quad([p(h),v(h,m),i+y],[p(u),v(u,m),i+y],[p(u),v(u,g),i+y],[p(h),v(h,g),i+y],{col:S}),e.quad([p(u),v(u,m),i-y],[p(h),v(h,m),i-y],[p(h),v(h,g),i-y],[p(u),v(u,g),i-y],{col:S}),e.quad([p(h),v(h,m),i-y],[p(u),v(u,m),i-y],[p(u),v(u,m),i+y],[p(h),v(h,m),i+y],{col:Xe(S).multiplyScalar(.6)}),e.quad([p(h),v(h,g),i+y],[p(u),v(u,g),i+y],[p(u),v(u,g),i-y],[p(h),v(h,g),i-y],{col:S})}}function M2(e,t,i,n=0){e.box(t-.4,n,i-.4,t+.4,n+.25,i+.4,{cell:Ai.stone,tile:2}),e.cyl([t,n+.25,i],[t,n+1.3,i],.16,.14,{col:"#a8a098"}),e.box(t-.32,n+1.3,i-.32,t+.32,n+1.42,i+.32,{col:"#b8b0a8",bot:1}),e.box(t-.24,n+1.42,i-.24,t+.24,n+1.9,i+.24,{col:"#ffb45a",em:1.35});for(let[s,r]of[[-1,-1],[1,-1],[1,1],[-1,1]])e.box(t+s*.24-.04,n+1.42,i+r*.24-.04,t+s*.24+.04,n+1.9,i+r*.24+.04,{col:"#8a827c"});e.cyl([t,n+1.9,i],[t,n+2.25,i],.52,.12,{n:6,col:"#a8a098"})}function b2(e,t,i,n){let s=n?(a,o,l,c)=>[t+l,i+a,t+c,i+o]:(a,o,l,c)=>[t+a,i+l,t+o,i+c],r=(a,o,l,c,f,d,h)=>{let u=s(a,o,f,d);e.box(u[0],l,u[1],u[2],c,u[3],h)};for(let a=0;a<3;a++)r(-.9,.9,.42,.47,-.2+a*.14,-.08+a*.14,{cell:Ai.wood,tile:2,col:"#e8c8a0",bot:1});for(let a of[-.7,.62])r(a,a+.08,0,.42,-.18,.2,{col:"#3a3e48"})}function JE(e){vo(1234+e.kanji.charCodeAt(0));let t=new Ul,i=e.feat==="roof"?-26:0,n=e.ground,s=e.feat==="park"?"#2f7a5c":e.feat==="snow"?"#8fa2c0":"#5a5e6c",r=["apt","office","tile","old"],a=["#fff","#f0dcd0","#d8e4f0","#efe6d0","#dcd0e0"],o=(u,p,v,m,g,y,S={})=>YE(t,u,p,v,m,g,y||r[tt(4)|0],{col:a[tt(5)|0],y0:i,...S}),l=(u,p)=>{t.box(u-.55,0,p-.42,u+.55,1.95,p+.42,{col:"#d02832"}),t.quad([u-.55,0,p+.42+.01],[u+.55,0,p+.42+.01],[u+.55,1.95,p+.42+.01],[u-.55,1.95,p+.42+.01],{cell:Ai.vend,em:.3+e.night*.8})},c=(u,p,v,m)=>{let g=xr+.2,y=-u,S=u;t.quad([y,0,g],[S,0,g],[S,ss,g],[y,ss,g],{cell:Ai.mural,ux:p,uw:v,colB:"#b9b4c4"}),t.quad([S,0,g-.3],[y,0,g-.3],[y,ss,g-.3],[S,ss,g-.3],{cell:Ai.conc,uw:u*.6,uh:.5}),t.box(y-.08,ss,g-.36,S+.08,ss+.1,g+.07,{col:"#cfc8c6",bot:1}),t.box(y,0,g,S,.09,g+.05,{col:"#8c868c"});let w=Math.round(u/1.13),M=g-.14,_=x=>t.cyl([x,ss,M],[x,yh,M],.045,.045,{n:6,col:s});for(let x=0;x<=w;x++)_(y+x*(S-y)/w);for(let x of[ss+.2,3,yh])t.cyl([y,x,M],[S,x,M],.032,.032,{n:6,col:s,cap:0});for(let x=0;x<2;x++)t.box(y+.4,0,-5.3-x,S-.4,.55+x*.5,-4.3-x,{cell:Ai.wood,tile:3,col:"#c8a888"});for(let x of m)ZE(t,x,-3.95,0,1.5,e);if(e.feat==="snow"){t.box(y-.1,ss+.1,g-.38,S+.1,ss+.22,g+.09,{col:"#ffffff"});for(let x=0;x<u*2.4;x++){let b=tt(.35,1),P=tt(y+.4,S-.4),R=tt(.05,.2);t.cyl([P,-.02,g+.12],[P,R,g+.1],b,b*.42,{n:9,col:"#ffffff"})}}};if(c(bh,.15,w2/17.6,[]),l(-9.7,-2.85),l(-8.5,-2.85),t.cyl([8.3,0,-2.85],[8.3,.75,-2.85],.26,.3,{n:12,cell:Ai.metal,uw:2,uh:1,col:"#7a8a9a"}),t.cyl([8.3+.7,0,-2.85],[8.3+.7,.75,-2.85],.26,.3,{n:12,cell:Ai.metal,uw:2,uh:1,col:"#c87a5a"}),e.feat==="park"){for(let u=0;u<5;u++)Kd(t,-10+u*5+tt(-1,1),-9.5-tt(2),tt(5.4,7.2),tt(2.1,2.8),u%2?["#1c5a3a","#7cc84a"]:["#1f6a44","#a8dc50"],{n:70});o(-7,-26,11,9,12,"tile"),o(7,-30,12,9,15,"office")}if(e.feat==="snow"){for(let u=0;u<5;u++)_2(t,-10+u*5+tt(-1,1),-10-tt(3),tt(7,9));o(-7,-26,11,8,9,"apt"),o(8,-30,11,8,12,"office")}if(e.feat==="roof"&&(o(-9,-26,12,9,30,"office"),o(5,-29,11,9,24,"apt"),o(18,-25,9,9,33,"tile")),e.feat==="neon"&&(o(-9,-15,9,8,12,"apt"),o(1,-16,8,8,17,"office"),o(10.5,-15,8,8,10,"old")),e.feat==="shrine"){for(let u of[-8,-2.7,2.7,8])M2(t,u,-8);for(let u=0;u<4;u++)Kd(t,-11+u*7,-13-tt(3),tt(6,8.5),tt(2.3,3),["#2a0610","#c01e2c"],{n:75})}t.M=A2,c(ip/2,.02,ip/17.6,[-11.5,0,11.5]),b2(t,-4.6,-2.95),b2(t,4.6,-2.95),t.box(6.2,0,-3.2,6.8,.5,-2.7,{col:"#2f74d0",top:"#f4f4f4"});for(let[u,p,v]of[[2.7,-3,"#e8762a"],[3,-2.7,"#d8602a"]])for(let m=0;m<6;m++){let g=m/6*me,y=(m+1)/6*me;t.cyl([u,.13-Math.cos(g)*.13,p],[u,.13-Math.cos(y)*.13,p],Math.sin(g)*.13+.001,Math.sin(y)*.13+.001,{n:12,col:v,cap:0})}if(e.feat==="park"){for(let u=0;u<8;u++)u===3||u===5||Kd(t,-19+u*5.6+tt(-1,1),-11-tt(3),tt(5.2,7.4),tt(2.1,2.9),u%3?["#1c5a3a","#7cc84a"]:["#1f6a44","#a8dc50"],{n:85});o(-15,-30,11,9,11.5,"apt"),o(-2,-44,12,9,8,"old"),o(9.5,-34,9,9,13.5,"tile"),o(23,-34,12,10,10,"apt"),o(-30,-36,12,10,18,"office")}if(e.feat==="snow"){for(let u=0;u<7;u++)_2(t,-20+u*6.6+tt(-1,1),-11-tt(4),tt(7,9.5));o(-17,-28,10,8,8.6,"old"),o(-5,-46,10,8,6.4,"tile"),o(20,-34,11,8,9.6,"apt");for(let u=0;u<3;u++){let p=[-70,26,96][u],v=[44,62,38][u],m=[70,92,66][u];vo(9+u);let g=26,y=S=>v*Math.pow(1-Math.abs(S*2-1),1.25)*(1+Math.sin(S*40)*.03);for(let S=0;S<g;S++){let w=S/g,M=(S+1)/g,_=N=>p+(N-.5)*m*1.6,x=-170+u*4,b=y(w),P=y(M),R=v*.56,k=(N,L)=>Math.min(L,R-5+Math.sin(N*90)*2.6+Math.sin(N*37)*2);t.quad([_(w),0,x],[_(M),0,x],[_(M),k(M,P),x],[_(w),k(w,b),x],{col:"#8fa6d8",em:.45,n:[.3,.4,.8]}),(b>R-8||P>R-8)&&t.quad([_(w),k(w,b),x],[_(M),k(M,P),x],[_(M),P,x],[_(w),b,x],{col:M>.5?"#ffffff":"#dbe4fa",em:.6,n:[.3,.4,.8]})}}}if(e.feat==="roof"){vo(88),o(-19,-26,12,10,25,"apt"),o(-5.5,-30,11,9,31,"office"),o(8,-25,9,8,23.5,"old"),o(21,-30,11,10,34,"tile");{for(let[v,m]of[[-1,-1],[1,-1],[1,1],[-1,1]])t.cyl([-11+v,0,-9+m],[-11+v*.85,4.2,-9+m*.85],.09,.08,{n:5,col:"#5a4a50"});t.cyl([-12,.3,-8],[-11+.85,4,-9+.85],.04,.04,{n:4,col:"#5a4a50"}),t.cyl([-10,.3,-8],[-11-.85,4,-9+.85],.04,.04,{n:4,col:"#5a4a50"}),t.cyl([-11,4.2,-9],[-11,7.2,-9],1.6,1.6,{n:18,cell:Ai.wood,uw:4,uh:1,col:"#e0a888"}),t.cyl([-11,7.2,-9],[-11,8.4,-9],1.75,.1,{n:18,col:"#7a4a4a"})}{t.quad([7.5-3.4,3.4,-8.4],[7.5+2.4,3.4,-8.4],[7.5+2.4,7.2,-8.4],[7.5-3.4,7.2,-8.4],{cell:Ai.bill,em:.35});for(let v of[-3,-.5,2])t.cyl([7.5+v,0,-8.4-.15],[7.5+v,7.2,-8.4-.15],.08,.08,{n:5,col:"#4a4048"})}for(let u=0;u<4;u++)t.wire([-15,6-u*.25,-9.4],[15,6.6-u*.3,-9.4],.9,.016,"#3a2030")}if(e.feat==="neon"){o(-13,-14,9,7,13,"old"),o(-4,-17,7.6,7,9.5,"office"),o(4.6,-14.5,7,7,8.4,"tile"),o(14,-15,9,8,14.5,"apt"),o(-15,-36,11,9,27,"office"),o(-2,-52,9,9,23,"office"),o(17,-38,11,9,30,"office");let u=(p,v,m,g,y,S=1.25)=>{t.box(p-g*.07,v,m-.1,p+g*.07,v+g,m,{col:"#141020"}),t.quad([p-g*.0625,v,m+.01],[p+g*.0625,v,m+.01],[p+g*.0625,v+g,m+.01],[p-g*.0625,v+g,m+.01],{cell:GE(Ai.signs,y/8,0,1/8,1),em:S})};u(-15.6,5,-10.2,7,0),u(-9.9,4.6,-10.2,7.4,1),u(-6.4,4.6,-13.2,5.6,6),u(-2.2,4.8,-13.2,5.4,2),u(2.2,4.4,-10.8,5,3),u(6.6,4.4,-10.8,5.6,4),u(11.2,5,-10.8,7.6,5),u(16.6,5.6,-10.8,7.4,7),u(21.5,9,-12.2,9,0),u(-21,8,-12.2,9,3),t.quad([-13.4,8,-10.35],[-11.6,8,-10.35],[-11.6,9.8,-10.35],[-13.4,9.8,-10.35],{cell:Ai.bill,em:1.1}),t.quad([12,10.2,-10.95],[15.6,10.2,-10.95],[15.6,13.8,-10.95],[12,13.8,-10.95],{cell:Ai.bill,em:1.15});for(let p of[-14,-3.6,5,13])t.quad([p-3,0,-10.6],[p+3,0,-10.6],[p+3,4,-10.6],[p-3,4,-10.6],{cell:Ai.shop,em:.55})}if(e.feat==="shrine"){S1(t,3,-21,10.6,11.5),S1(t,3,-44,13.5,13),S1(t,3,-72,17,16);for(let u of[-10.8,-5.2,0,6,10.8])M2(t,u,-8.2);for(let u of[-1,1]){for(let m=0;m<2;m++)Kd(t,3+u*(10+m*6),-14-tt(4),tt(6.5,9),tt(2.5,3.3),["#2a0610","#d02a30"],{n:85});if(u>0)continue;let p=u*24,v=-26;t.box(p-7,0,v-4,p+7,1.2,v+4,{cell:Ai.stone,tile:4,col:"#a89a98"}),t.box(p-5.6,1.2,v-3,p+5.6,6,v+3,{cell:Ai.wood,tile:5,col:"#d8604a"});for(let m=0;m<6;m++)t.cyl([p-6+m*2.4,1.2,v+3.6],[p-6+m*2.4,6,v+3.6],.2,.2,{col:"#c0281e"});for(let m=0;m<2;m++){let g=6+m*3.6,y=8.4-m*2.4,S=5.2-m*1.5;for(let w of[1,-1])t.quad([p-w*y,g,v+w*S],[p+w*y,g,v+w*S],[p+w*y*.62,g+2.6,v],[p-w*y*.62,g+2.6,v],{col:"#2a1c26",colB:"#40303a"});t.box(p-y*.6,g+2.5,v-.3,p+y*.6,g+3,v+.3,{col:"#1a1218"})}}}if(e.feat!=="roof"&&e.feat!=="shrine"){let u=[-21,-7.4,7.4,21],p=-9.2;u.forEach(v=>KE(t,v,p));for(let v=0;v<3;v++)for(let[m,g]of[[9.64,-.93],[9.64,-.5],[9.64,.5],[9.64,.93],[8.84,-.76],[8.84,.76],[7.4,0],[7.15,.05]])t.wire([u[v]+g,m,p],[u[v+1]+g,m,p],.5+Math.abs(g)*.2,.017,"#26222e")}t.M=null,vo(501);for(let u=0;u<22;u++){let p=(u+.5)/22*me,v=tt(66,120),m=-Math.sin(p)*v,g=_s-Math.cos(p)*v;e.feat==="shrine"&&Math.abs(g-7)<24||o(m,g,tt(9,18),tt(9,16),(e.feat==="neon"?tt(22,62):e.feat==="roof"?tt(20,48):tt(8,22))+(e.feat==="park"&&tt()<.15?18:0),null,{far:1})}t.twin();let f=18,d=-10.5,h=Fr+10.5;if(t.box(-f,-.5,d,f,-.012,h,{col:n,top:n}),i){t.box(-f-.2,-30,d-.2,f+.2,-.5,h+.2,{cell:Ai.conc,tile:6,col:"#b0a0a0"});for(let[u,p,v,m]of[[-f,d,f,d+.3],[-f,h-.3,f,h],[-f,d,-f+.3,h],[f-.3,d,f,h]])t.box(u,-.1,p,v,.9,m,{cell:Ai.conc,tile:5,col:"#d8c8c4"})}return t.quad([-190,i-.03,200],[190,i-.03,200],[190,i-.03,-180],[-190,i-.03,-180],{col:Xe(n).multiplyScalar(.9)}),t.build()}function jE(){let e=new Ul,t=i=>e.quad([-i,ss,xr+.06],[i,ss,xr+.06],[i,yh,xr+.06],[-i,yh,xr+.06],{uw:i*2/.9,uh:(yh-ss)/.9});return t(bh),e.M=A2,t(ip/2),e.twin(),e.build()}function t5(){vo(900);let e=[],t=(a,o,l,c,f)=>e.push([a,o,l,c,f,tt(_h)|0,tt(7),tt(.75,1.05)]),i=(a,o,l,c,f)=>{t(a,o,l,c,f),t(-a,o,Fr-l,c+me,tt(1.62,1.86))};for(let a=0;a<2;a++){for(let o=0;o<19;o++)i(-9.6+o*1.05+tt(-.25,.25)+a*.5,.55+a*.5,-4.75-a,0,tt(1.62,1.86));for(let o=0;o<25;o++)i(-11.75-a,.55+a*.5,_s-12.6+o*1.03+tt(-.25,.25)+a*.5,me/2,tt(1.62,1.86))}let n=new aa,s=new Di(1,1);n.index=s.index,n.setAttribute("position",s.attributes.position),n.setAttribute("uv",s.attributes.uv),n.instanceCount=e.length,n.setAttribute("iA",new Fn(new Float32Array(e.flatMap(a=>a.slice(0,4))),4)),n.setAttribute("iB",new Fn(new Float32Array(e.flatMap(a=>a.slice(4,8))),4));let r=new Jt(n,new ae({uniforms:np,side:ii,vertexShader:`attribute vec4 iA,iB; uniform float uTime,uHype; varying vec2 vUv; varying float vK,vD; void main(){ float t=uTime*(5.2+iB.z*.35)+iB.z*9.; float j=abs(sin(t)); float up=j*(.025+uHype*.34*step(.12,fract(iB.z*1.7))); float s=iB.x/.92; vec3 p=vec3(position.x*s*.3125*(1.+.06*uHype*j),(position.y+.5)*s*(1.+.03*sin(t*2.)*uHype),0.); p.x+=sin(t*.5)*p.y*(.02+.05*uHype); float c=cos(iA.w),q=sin(iA.w); vec3 w=iA.xyz+vec3(c*p.x,p.y+up,-q*p.x); vUv=vec2((uv.x+iB.y)/${_h}.,uv.y); vK=iB.w; vec4 v=modelViewMatrix*vec4(w,1.); vD=-v.z; gl_Position=projectionMatrix*v; }`,fragmentShader:"uniform sampler2D uMap; uniform vec3 uTint,uFog; varying vec2 vUv; varying float vK,vD; void main(){ vec4 t=texture2D(uMap,vUv); if(t.a<.5) discard; vec3 c=t.rgb*uTint*vK*(.68+.4*vUv.y); gl_FragColor=vec4(mix(c,uFog,.05+.007*min(vD,24.)),1.); }"}));return r.frustumCulled=!1,r}function e5(e){let[t,i]=e.amb3,n={snow:260,petal:90,ember:130,dust:90,mote:90}[t],s=new aa,r=new Di(1,1);s.index=r.index,s.setAttribute("position",r.attributes.position),s.setAttribute("uv",r.attributes.uv),s.instanceCount=n;let a=new Float32Array(n*4);for(let c=0;c<a.length;c++)a[c]=Math.random();s.setAttribute("iS",new Fn(a,4));let o={snow:[.05,-1,0],petal:[.09,-.55,1],ember:[.045,.9,2],dust:[.03,.08,2],mote:[.04,.12,2]}[t],l=new Jt(s,new ae({transparent:!0,depthWrite:!1,side:ii,blending:o[2]===2?Uc:oa,uniforms:{uTime:Ui.uTime,uC:{value:Xe(i)}},vertexShader:`attribute vec4 iS; uniform float uTime; varying vec2 vUv; varying float vA; void main(){ vUv=uv; vec3 b=vec3(23.,9.,28.); vec3 p=vec3(iS.x*b.x,iS.y*b.y,iS.z*b.z)+vec3(uTime*(.3+iS.w*.5),uTime*${o[1].toFixed(2)}*(.6+iS.w*.8),uTime*.12); p.x+=sin(uTime*1.3+iS.w*30.)*.5; p=mod(p,b)-vec3(b.x*.5,0.,4.); float a=uTime*(1.+iS.w*3.)+iS.x*20.; vec2 q=position.xy*${o[0].toFixed(3)}*(.5+iS.w); ${o[2]===1?"q.y*=.35+.65*abs(sin(a)); q=mat2(cos(a),-sin(a),sin(a),cos(a))*q;":""} vA=smoothstep(0.,1.,p.y)*smoothstep(9.,7.5,p.y)*${o[2]===2?"(.45+.55*sin(a*1.7))":"1."}; vec4 v=modelViewMatrix*vec4(p,1.); v.xy+=q; gl_Position=projectionMatrix*v; }`,fragmentShader:`uniform vec3 uC; varying vec2 vUv; varying float vA; void main(){ float d=length(vUv-.5)*2.; float a=${o[2]===1?"step(length((vUv-.5)*vec2(1.,1.9))*2.,1.)":"smoothstep(1.,.1,d)"}; gl_FragColor=vec4(uC${o[2]===1?"*(.75+.4*vUv.x)":""},a*max(vA,0.)*.95); }`}));return l.frustumCulled=!1,l.renderOrder=8,l}function i5(e){jd?.dispose(),jd=new cn(1280,1600,{depthBuffer:!1});let t=(o,l)=>new ae({side:ii,depthTest:!1,depthWrite:!1,transparent:l,uniforms:{uL:vi.dir,uMap:{value:o}},vertexShader:`attribute vec4 aCell; attribute vec2 aFx; varying vec2 vUv; varying vec4 vC; varying float vH; uniform vec3 uL; void main(){ vUv=uv; vC=aCell; vec4 w=modelMatrix*vec4(position,1.); vH=w.y; w.xz-=uL.xz/uL.y*w.y; gl_Position=vec4((w.x-(${Mh.toFixed(2)}))/${sp.toFixed(2)}*2.-1.,1.-(w.z-(${xr.toFixed(2)}))/${rp.toFixed(2)}*2.,0.,1.); }`,fragmentShader:`uniform sampler2D uMap; varying vec2 vUv; varying vec4 vC; varying float vH; void main(){ if(vH<.02||vH>7.5) discard; ${l?"float a=texture2D(uMap,vUv).a; gl_FragColor=vec4(vec3(1.),a*.75);":"if(vC.z>0.&&texture2D(uMap,vC.xy+fract(vUv)*vC.zw).a<.35) discard; gl_FragColor=vec4(1.);"} }`}),i=t(vh,!1),n=t(tp.uniforms.uMap.value,!0),s=new hr,r=wi.getRenderTarget(),a=[new Jt(go.geometry,i),new Jt(pe.solid.geometry,i),new Jt(pe.solid.geometry,i),new Jt(Qd.geometry,n)];a[2].position.z=Fr,a[2].rotation.y=me,a.forEach(o=>{o.frustumCulled=!1,s.add(o)}),wi.setRenderTarget(jd),wi.setClearColor(0,1),wi.clear(),wi.render(s,E2),wi.setRenderTarget(r),i.dispose(),n.dispose()}function n5(e){i5(e);let t=zs(m2,g2,(r,a,o)=>$E(r,a,o,e));x1?.dispose();let i=e.floor,n=e.feat==="snow"?1:0,s={uM:{value:t},uS:{value:jd.texture},uO:{value:Xe(i.outer)},uC:{value:Xe(i.court)},uK:{value:Xe(i.key)},uLn:{value:Xe(i.line)},uAr:{value:Xe(i.art)},uSun:Ui.uSun,uSh:Ui.uShade,uSn:{value:n},uNeon:{value:e.feat==="neon"?1:0}};x1=C1(m2,g2,P1+`uniform sampler2D uM,uS; uniform vec3 uO,uC,uK,uLn,uAr,uSun,uSh; uniform float uSn,uNeon;
void main(){ vec2 uv=vUv; vec2 w=vec2(${Mh.toFixed(2)}+uv.x*${sp.toFixed(2)},${E1.toFixed(2)}-uv.y*${rp.toFixed(2)}); vec3 m=texture2D(uM,uv).rgb; vec2 q=w.y>10.?vec2(-w.x,20.-w.y):w; float wall=min(q.y-(${(xr+.2).toFixed(2)}),${(bh-.2).toFixed(2)}-abs(w.x));
 float inC=step(abs(w.x),${nn.hw.toFixed(2)})*step(${nn.z0.toFixed(2)},q.y); float arc=inC*step(length(vec2(q.x,max(q.y,0.))),${nn.arc.toFixed(2)});
 float n1=fbm(w*.55),n2=fbm(w*2.6+5.),n3=fbm(w*9.),g=h2(floor(w*140.)),g2=ns(w*46.);
 vec3 asph=mix(vec3(.30,.29,.32),vec3(.44,.42,.44),n2)*(.82+.36*g); vec3 pc=mix(uO,mix(uC*vec3(.9,.9,.96),uC,arc),inC); pc=mix(pc,uAr,m.g*.92*(1.-m.b)); pc=mix(pc,uK,m.b); pc=mix(pc,mix(uK,uLn,.72),m.b*m.g); pc*=.86+.2*n1+.14*(n3-.5)+.09*(g2-.5)+.07*(g-.5);
 float traffic=exp(-dot((q-vec2(0.,4.6))/vec2(3.4,2.6),(q-vec2(0.,4.6))/vec2(3.4,2.6)))*.5+exp(-dot((q-vec2(0.,1.4))/vec2(1.7,1.5),(q-vec2(0.,1.4))/vec2(1.7,1.5)))*.35; float wear=smoothstep(.66,.8,n2*.62+n3*.34+traffic*.20+n1*.10);
 vec3 c=mix(pc,mix(asph,pc,.35),wear*.85); float ln=smoothstep(.25,.7,m.r); float lw=smoothstep(.62,.5,n3*.7+n2*.35-.02+traffic*.06); c=mix(c,uLn*(.9+.14*n3),ln*mix(.45,1.,lw));
 float ck=smoothstep(.018,.004,crack(w*.34+13.))*smoothstep(.5,.66,fbm(w*.6+27.)); c*=1.-.5*ck; c=mix(c,c*vec3(.72,.7,.76),smoothstep(.6,.72,fbm(w*.9+40.))*.3); // stains
 for(int i=0;i<22;i++){ float f=float(i); vec2 a=vec2(h2(vec2(f,1.))-.5,h2(vec2(f,2.)))*vec2(12.,20.); float an=h2(vec2(f,3.))*6.28; vec2 d=w-a; float r=length(d); float R=.6+h2(vec2(f,4.))*1.6; float s=smoothstep(.022,.006,abs(r-R))*smoothstep(.9,1.,cos(atan(d.y,d.x)-an)); c*=1.-s*.35*step(.4,n3+.12); }
 float ao=smoothstep(0.,1.,wall); c*=mix(.62,1.,ao);
 float sh=0.; for(int y=-2;y<=2;y++)for(int x=-2;x<=2;x++) sh+=texture2D(uS,uv+vec2(x,y)*.0011).r; sh/=25.; vec3 lit=c*uSun, sd=c*uSh*1.12; c=mix(lit,sd,clamp(sh,0.,1.)*.85);
 float puddle=smoothstep(.56,.6,fbm(w*.42+vec2(7.,2.))); float gl=.25+.55*(1.-wear)+.3*n2; if(uNeon>.5){ float e=exp(-wall*.42), wt=w.x+w.y; vec3 k=mix(vec3(1.,.2,.7),vec3(.15,.75,1.),smoothstep(.35,.65,ns(vec2(wt*.5,1.)))); k=mix(k,vec3(1.,.55,.15),smoothstep(.6,.8,ns(vec2(wt*.7,7.)))); c+=k*e*.55*(.45+.55*ns(w*.8))*(.5+puddle); gl=gl*.7+puddle*.9; c*=1.-puddle*.25; }
 if(uSn>.5){ float e=smoothstep(1.7,.1,wall+n2*1.3-.6); float s=smoothstep(.42,.55,e*(.6+.8*n3)); c=mix(c,vec3(.95,.97,1.)*mix(vec3(1.),uSh*1.35,clamp(sh,0.,1.)*.8)*(.93+.1*n3),s); gl*=1.-s; }
 gl_FragColor=vec4(c,clamp(gl,0.,1.)); }`,s),xh.uMap.value=x1.texture,t.dispose()}function R2(e){let t=w1[e]||w1.kai;if(t===M1)return x2(e);M1=t,s5=t;let i=ep;if(Gn.flip(0),vi.dir.value.set(...t.dir).normalize(),vi.shade.value.set(t.charShade),vi.amb.value.set(t.amb),vi.rim.value.set(t.rim),Ui.uSun.value.set(t.sun),Ui.uShade.value.set(t.shade),Ui.uFog.value.set(t.fog),Ui.uFogK.value=t.fogK,Ui.uNight.value=t.night,Ui.uLamp.value.set(t.lampCol),xh.uWet.value=t.wet,np.uTint.value.set(t.crowd),vh?.dispose(),vh=zs(2048,2048,n=>VE(n,t),{aniso:8}),vh.premultiplyAlpha=!0,Ui.uMap.value=vh,_1||(_1=zs(_h*160,512,qE),np.uMap.value=_1,tp.uniforms.uMap.value=QE(),Qd=new Jt(jE(),tp),Qd.renderOrder=-5,Ms.add(Qd),y2=t5(),Ms.add(y2)),tp.uniforms.uC.value.set(t.sun).multiplyScalar(t.night>.9?.42:t.feat==="shrine"?.5:.85),go&&(Ms.remove(go),go.geometry.dispose()),go=new Jt(JE(t),gh),go.frustumCulled=!1,Ms.add(go),Ll&&(Ms.remove(Ll),Ll.geometry.dispose(),Ll.material.dispose()),Ll=e5(t),Ms.add(Ll),t.feat==="shrine"?(Nr.uMoonK.value=1,Nr.uMoonD.value.set(.14,.235,-1).normalize(),Nr.uMoonR.value=.19,t._moon||(t._moon=C1(1024,1024,"uniform sampler2D uM; void main(){ float l=texture2D(uM,vUv).r; gl_FragColor=vec4(mix(vec3(.28,.0,.03),mix(vec3(.93,.10,.09),vec3(1.,.62,.42),smoothstep(.6,1.,l)),smoothstep(.12,.72,l)),1.); }",{uM:{value:D1()}}).texture),Nr.uMoon.value=t._moon):Nr.uMoonK.value=0,pe.paint(t),n5(t),Gn.flip(i),!Nr.uMap.value){let n=zs(2,64,(s,r,a)=>{let o=s.createLinearGradient(0,0,0,a);o.addColorStop(0,t.shade),o.addColorStop(1,t.fog),s.fillStyle=o,s.fillRect(0,0,r,a)});Nr.uMap.value=n,xh.uSky.value=n}return x2(e).then(n=>{M1===t&&(Nr.uMap.value=n,xh.uSky.value=n)})}var Xe,me,Mh,bh,xr,E1,Fr,_s,w2,ip,A1,Ms,Hn,w1,Ui,gh,Ul,Jd,vo,tt,Un,Ai,GE,Ur,_h,sp,rp,m2,g2,T2,E2,R1,P1,xh,XE,I1,x1,jd,Nr,L1,v2,y1,go,Qd,y2,Ll,vh,_1,M1,b1,Dl,np,ss,yh,A2,QE,tp,s5,ep,Gn,Zd,ys,S2,r5,T1,pe,Nl=Mi(()=>{vl();zn();lo();mo();Xe=e=>new Gt(e),me=Math.PI,Mh=-10.6,bh=10.6,xr=-3.6,E1=23.6,Fr=20,_s=Fr/2,w2=bh-Mh,ip=E1-xr,A1={value:1},Ms=new Li;Qa.add(Ms);Hn={dela:'"Dela Gothic One", sans-serif',reg:'"Reggae One", "Dela Gothic One", sans-serif'},w1={ren:{sky:"ren",dir:[.62,.6,-.42],sun:"#ffd9a0",shade:"#8a5a92",charShade:"#a878a8",amb:"#fff0dc",rim:"#ffd890",fog:"#f2946a",fogK:.0105,night:.42,lampCol:"#ffd27a",floor:{outer:"#7c3440",court:"#c8573a",key:"#2b2a55",line:"#fff3dc",art:"#a03f33"},kanji:"\u708E",mural:["#ffb52e","#ff4a24","#3a1650","#ff8a5a"],crowd:"#e8a8a4",amb3:["dust","#ffd9a0"],feat:"roof",wet:.5,ground:"#6d4050"},yuki:{sky:"yuki",dir:[.5,.74,-.5],sun:"#fff4ea",shade:"#8fa3d8",charShade:"#a9b4e2",amb:"#ffffff",rim:"#ffffff",fog:"#dfe2f2",fogK:.012,night:.05,lampCol:"#ffe9c0",floor:{outer:"#54688f",court:"#3f74b8",key:"#1d3f86",line:"#ffffff",art:"#5d92d2"},kanji:"\u6C37",mural:["#bfeaff","#2a86e8","#142a5c","#ffffff"],crowd:"#ccd4ee",amb3:["snow","#ffffff"],feat:"snow",wet:.55,ground:"#e4eaf6"},kai:{sky:"kai",dir:[.5,.82,-.42],sun:"#fffaf0",shade:"#6f86c4",charShade:"#9a98cc",amb:"#ffffff",rim:"#ffffff",fog:"#b9dcf6",fogK:.0085,night:0,lampCol:"#ffffff",floor:{outer:"#2f7d72",court:"#d08a45",key:"#234288",line:"#ffffff",art:"#c9731f"},kanji:"\u96F7",mural:["#ffe23a","#ff7a1a","#12306e","#22c0e8"],crowd:"#dcdcea",amb3:["petal","#d8f08a"],feat:"park",wet:.28,ground:"#8f9a90"},kage:{sky:"kage",dir:[.42,.8,.36],sun:"#b9b2ff",shade:"#3a3180",charShade:"#6a5cb4",amb:"#dcd4ff",rim:"#ff9af0",fog:"#3b2270",fogK:.016,night:1,lampCol:"#ffe6b0",floor:{outer:"#1a1c3e",court:"#3a2a70",key:"#c02a8a",line:"#f2e6ff",art:"#53399a"},kanji:"\u5F71",mural:["#ff4ad0","#7a2cff","#0d0b2a","#2ce0ff"],crowd:"#8a76d0",amb3:["mote","#c79aff"],feat:"neon",wet:1.5,ground:"#1b1a38"},ryuga:{sky:"ryuga",dir:[.3,.74,-.5],sun:"#ffb8a0",shade:"#5a2844",charShade:"#7c3a52",amb:"#ffd8d0",rim:"#ff4a4a",fog:"#5a0c1c",fogK:.012,night:.55,lampCol:"#ffb060",floor:{outer:"#231a28",court:"#3c2e3e",key:"#93172a",line:"#ffe6da",art:"#8a1f30"},kanji:"\u738B",mural:["#ff4a3a","#a01024","#170a1c","#ffd08a"],crowd:"#a84a52",amb3:["ember","#ff7a3a"],feat:"shrine",wet:.9,ground:"#2a1218"}},Ui={uMap:{value:null},uSun:{value:Xe("#fff")},uShade:{value:Xe("#888")},uL:vi.dir,uFog:{value:Xe("#fff")},uFogK:{value:.01},uNight:{value:0},uLamp:{value:Xe("#fff")},uTime:{value:0}},gh=new ae({uniforms:Ui,side:ii,vertexShader:`attribute vec3 color; attribute vec4 aCell; attribute vec2 aFx; varying vec3 vC,vN,vW; varying vec2 vUv,vFx; varying vec4 vCell; uniform float uTime;
void main(){ vC=color; vUv=uv; vCell=aCell; vFx=aFx; vec4 w=modelMatrix*vec4(position,1.); if(aFx.y>0.) {vec3 o=position;w.xyz+=vec3(sin(uTime*1.7+o.x*.9+o.y*1.3),sin(uTime*2.3+o.z*2.)*.5,cos(uTime*1.3+o.z))*aFx.y;}; vW=w.xyz; vN=mat3(modelMatrix)*normal; gl_Position=projectionMatrix*viewMatrix*w; }`,fragmentShader:`uniform sampler2D uMap; uniform vec3 uSun,uShade,uL,uFog,uLamp; uniform float uFogK,uNight; varying vec3 vC,vN,vW; varying vec2 vUv,vFx; varying vec4 vCell;
float h2(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
void main(){ vec3 c=vC; float em=vFx.x; vec3 N=normalize(vN); vec3 V=normalize(cameraPosition-vW); if(vFx.y>0.||dot(N,V)>=0.){} else N=-N;
 if(vCell.z>0.){ vec2 f=fract(vUv); vec2 dx=dFdx(vUv)*vCell.zw,dy=dFdy(vUv)*vCell.zw; vec4 t=textureGrad(uMap,vCell.xy+(f*.985+.0075)*vCell.zw,dx,dy); if(t.a<.35) discard; c*=t.rgb/t.a;
   if(t.a<.8&&(vCell.y>.7||(vCell.x<.2&&vCell.y<.3))){ vec2 id=floor(vUv*4.); float q=h2(id+floor(vCell.xy*8.+.5)*7.3); float on=step(1.-.62*uNight,q)*step(.05,uNight); vec3 R=reflect(-V,N); c=mix(c,uFog*1.05,.22+.35*clamp(R.y,0.,1.)); c=mix(c,mix(uLamp,vec3(.75,.9,1.),step(.8,h2(id*3.1)))*(.75+.5*h2(id+9.)),on*.92); if(on>.5) em=1.; } }
 float d=dot(N,uL); float l=smoothstep(-.05,.35,d); float sky=.5+.5*N.y; vec3 s=c*uShade*(.72+.42*sky); if(vFx.y>0.) l=smoothstep(-.35,.5,d); vec3 o=mix(s,c*uSun,l); o=mix(o,c,clamp(em,0.,1.)); o+=c*max(em-1.,0.);
 float dist=length(cameraPosition-vW); float fg=1.-exp(-max(dist-14.,0.)*uFogK); fg*=exp(-max(vW.y,0.)*.012); if(em>.44&&em<.7) fg*=.42; o=mix(o,uFog,clamp(fg,0.,.93)*(1.-.55*clamp(em,0.,1.)*uNight)); gl_FragColor=vec4(o,1.); }`}),Ul=class{constructor(){this.p=[],this.n=[],this.c=[],this.u=[],this.cell=[],this.f=[],this.ix=[]}v(t,i,n,s,r,a,o){let l=this.M;return l&&(t=[t[0]*l[0]+t[2]*l[1]+l[2],t[1],-t[0]*l[1]+t[2]*l[0]+l[3]],i=[i[0]*l[0]+i[2]*l[1],i[1],-i[0]*l[1]+i[2]*l[0]]),this.p.push(t[0],t[1],t[2]),this.n.push(i[0],i[1],i[2]),this.c.push(n.r,n.g,n.b),this.u.push(s[0],s[1]),this.cell.push(...r),this.f.push(a,o),this.p.length/3-1}quad(t,i,n,s,r={}){let a=r.col?.isColor?r.col:Xe(r.col||"#fff"),o=r.cell||[0,0,0,0],l=r.ux||0,c=r.uy||0,f=r.uw??1,d=r.uh??1,h=r.n;if(!h){let v=[i[0]-t[0],i[1]-t[1],i[2]-t[2]],m=[s[0]-t[0],s[1]-t[1],s[2]-t[2]];h=[v[1]*m[2]-v[2]*m[1],v[2]*m[0]-v[0]*m[2],v[0]*m[1]-v[1]*m[0]];let g=Math.hypot(...h)||1;h=h.map(y=>y/g)}let u=r.colB?Xe(r.colB):a,p=this.v(t,h,u,[l,c],o,r.em||0,r.sw||0);this.v(i,h,u,[l+f,c],o,r.em||0,r.sw||0),this.v(n,h,a,[l+f,c+d],o,r.em||0,r.sw||0),this.v(s,h,a,[l,c+d],o,r.em||0,r.sw||0),this.ix.push(p,p+1,p+2,p,p+2,p+3)}box(t,i,n,s,r,a,o={}){let l=o.s||1,c=o.cell&&o.tile,f=s-t,d=r-i,h=a-n,u=(g,y)=>c?{uw:g/o.tile,uh:y/o.tile}:{},p=(g,y={})=>({...o,...y}),v=o.ux||0;this.quad([t,i,a],[s,i,a],[s,r,a],[t,r,a],p(0,{...u(f,d),ux:v})),this.quad([s,i,n],[t,i,n],[t,r,n],[s,r,n],p(0,{...u(f,d),ux:v+3})),this.quad([s,i,a],[s,i,n],[s,r,n],[s,r,a],p(0,{...u(h,d),ux:v+5})),this.quad([t,i,n],[t,i,a],[t,r,a],[t,r,n],p(0,{...u(h,d),ux:v+7}));let m=o.top?{col:o.top,colB:null,cell:null}:u(f,h);this.quad([t,r,a],[s,r,a],[s,r,n],[t,r,n],p(0,{...m})),o.bot&&this.quad([t,i,n],[s,i,n],[s,i,a],[t,i,a],p(0,u(f,h)))}cyl(t,i,n,s=n,r={}){let a=r.n||8,o=V(...t),l=V(...i),c=l.clone().sub(o).normalize(),f=Math.abs(c.y)>.9?V(1,0,0):V(0,1,0),d=V().crossVectors(c,f).normalize(),h=V().crossVectors(c,d),u=Xe(r.col||"#888"),p=this.p.length/3,v=r.cell||[0,0,0,0],m=o.distanceTo(l);for(let g=0;g<=a;g++){let y=g/a*me*2,S=Math.cos(y),w=Math.sin(y),M=[d.x*S+h.x*w,d.y*S+h.y*w,d.z*S+h.z*w];this.v([o.x+M[0]*n,o.y+M[1]*n,o.z+M[2]*n],M,u,[g/a*(r.uw||1),0],v,r.em||0,0),this.v([l.x+M[0]*s,l.y+M[1]*s,l.z+M[2]*s],M,u,[g/a*(r.uw||1),r.uh||m],v,r.em||0,0)}for(let g=0;g<a;g++){let y=p+g*2;this.ix.push(y,y+1,y+2,y+1,y+3,y+2)}if(r.cap!==0){let g=this.v(i,c.toArray(),u,[0,0],[0,0,0,0],r.em||0,0);for(let y=0;y<a;y++)this.ix.push(p+y*2+1,p+y*2+3,g)}}twin(){let t=this.p.length/3,i=this.ix.length;for(let n=0;n<t;n++){let s=n*3;this.p.push(-this.p[s],this.p[s+1],Fr-this.p[s+2]),this.n.push(-this.n[s],this.n[s+1],-this.n[s+2]),this.c.push(this.c[s],this.c[s+1],this.c[s+2]),this.u.push(this.u[n*2],this.u[n*2+1]),this.f.push(this.f[n*2],this.f[n*2+1]);for(let r=0;r<4;r++)this.cell.push(this.cell[n*4+r])}for(let n=0;n<i;n++)this.ix.push(this.ix[n]+t)}wire(t,i,n,s,r){let o=t;for(let l=1;l<=10;l++){let c=l/10,f=[ot(t[0],i[0],c),ot(t[1],i[1],c)-n*4*c*(1-c),ot(t[2],i[2],c)];this.cyl(o,f,s,s,{n:3,col:r,cap:0}),o=f}}build(){let t=new ei,i=(n,s,r)=>t.setAttribute(n,new Oe(new Float32Array(s),r));return i("position",this.p,3),i("normal",this.n,3),i("color",this.c,3),i("uv",this.u,2),i("aCell",this.cell,4),i("aFx",this.f,2),t.setIndex(this.ix),t}},Jd=7,vo=e=>{Jd=e},tt=(e=1,t)=>{Jd=Jd*16807%2147483647;let i=Jd/2147483647;return t===void 0?i*e:e+i*(t-e)},Un=(e,t,i,n)=>[e/2048,1-(t+n)/2048,i/2048,n/2048],Ai={apt:Un(0,0,512,512),office:Un(512,0,512,512),tile:Un(1024,0,512,512),old:Un(1536,0,512,512),conc:Un(0,512,512,512),wood:Un(512,512,256,512),metal:Un(768,512,256,512),leaf:Un(1024,512,512,512),signs:Un(1536,512,512,512),vend:Un(0,1024,256,512),shop:Un(256,1024,512,512),stone:Un(768,1024,256,512),pine:Un(1024,1024,512,512),bill:Un(1536,1024,512,512),mural:Un(0,1536,2048,512)},GE=(e,t,i,n,s)=>[e[0]+e[2]*t,e[1]+e[3]*(1-i-s),e[2]*n,e[3]*s];Ur=(e,t,i,n,s,r="#5a7fa8",a="#22354f")=>{let o=e.createLinearGradient(t,i,t+n*.4,i+s);o.addColorStop(0,r),o.addColorStop(1,a),e.fillStyle=o,e.fillRect(t,i,n,s),e.save(),e.beginPath(),e.rect(t,i,n,s),e.clip(),e.fillStyle="rgba(255,255,255,.16)",e.beginPath(),e.moveTo(t+n*.15,i+s),e.lineTo(t+n*.6,i),e.lineTo(t+n*.85,i),e.lineTo(t+n*.4,i+s),e.fill(),e.restore(),e.globalCompositeOperation="destination-out",e.fillStyle="rgba(0,0,0,.4)",e.fillRect(t,i,n,s),e.globalCompositeOperation="source-over"};_h=12;sp=w2,rp=ip,m2=2048,g2=2560;T2=new hr,E2=new ra(-1,1,1,-1,-1,1),R1=new Jt(new Di(2,2));T2.add(R1);R1.frustumCulled=!1;P1=`float h2(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);} float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);} float fbm(vec2 p){float s=0.,a=.5;for(int i=0;i<5;i++){s+=a*ns(p);p=p*2.07+11.3;a*=.5;}return s;}
float crack(vec2 p){vec2 q=p+vec2(fbm(p*1.7),fbm(p*1.7+9.))*1.1;vec2 i=floor(q),f=fract(q);float a=9.,b=9.;for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 g=vec2(x,y);vec2 o=vec2(h2(i+g),h2(i+g+31.7));float d=length(g+o-f);if(d<a){b=a;a=d;}else if(d<b)b=d;}return b-a;}`,xh={uF:A1,uMap:{value:null},uSky:{value:null},uWet:{value:.3},uFogC:Ui.uFog,uTime:Ui.uTime,uGlowC:{value:Xe("#000")}},XE=new ae({uniforms:xh,vertexShader:"varying vec2 vUv; varying vec3 vW; void main(){vUv=uv;vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:`uniform sampler2D uMap,uSky; uniform float uWet,uF; varying vec2 vUv; varying vec3 vW; ${P1}
void main(){ vec4 t=texture2D(uMap,vUv); vec3 c=t.rgb; vec2 E=uF>0.?vW.xz:vec2(-vW.x,20.-vW.z); vec3 I=vW-cameraPosition; float D=length(I); I/=D; I.xz*=uF; float nr=smoothstep(9.,2.5,D); if(nr>0.){ float g=h2(floor(E.xy*210.)); float g2=ns(E.xy*62.); c*=1.+((g-.5)*.17+(g2-.5)*.16)*nr; }
 float n=ns(E.xy*7.)*.6+ns(E.xy*19.)*.4; vec3 N=normalize(vec3((n-.5)*.05,1.,(ns(E.yx*9.)-.5)*.05)); vec3 R=reflect(I,N); float el=degrees(asin(clamp(R.y,0.,1.))); vec2 su=vec2(atan(-R.z,-R.x)/6.2831853+.5,pow((el+4.)/84.,1./1.5)); vec3 s=textureLod(uSky,su,3.5).rgb;
 float fr=pow(1.-max(dot(-I,N),0.),3.5); c=mix(c,s*1.04,clamp(fr*uWet*(.25+1.1*t.a),0.,.85)); gl_FragColor=vec4(c,1.); }`}),I1=new Jt(new Di(sp,rp),XE);I1.rotation.x=-me/2;I1.position.set((Mh+bh)/2,0,(xr+E1)/2);Ms.add(I1);x1=null,jd=null,Nr={uF:A1,uMap:{value:null},uHor:{value:Xe("#fff")},uMoon:{value:null},uMoonK:{value:0},uMoonD:{value:V(0,.3,-1)},uMoonR:{value:.2},uTime:Ui.uTime},L1=new Jt(new Ya(190,48,24),new ae({uniforms:Nr,side:gi,depthWrite:!1,vertexShader:"varying vec3 vD; void main(){vD=position;vec4 p=projectionMatrix*viewMatrix*vec4(position+cameraPosition,1.);gl_Position=p.xyww;}",fragmentShader:`uniform sampler2D uMap,uMoon; uniform vec3 uHor,uMoonD; uniform float uMoonK,uMoonR,uTime,uF; varying vec3 vD;
void main(){ vec3 d=normalize(vD); d=vec3(-uF*d.z,d.y,uF*d.x); float el=degrees(asin(d.y)); vec2 uv=vec2(atan(d.x,-d.z)/6.2831853+.5,pow(clamp((el+4.)/84.,0.,1.),1./1.5)); vec2 dx=dFdx(uv),dy=dFdy(uv); if(abs(dx.x)>.5)dx.x=0.; if(abs(dy.x)>.5)dy.x=0.; vec3 c=textureGrad(uMap,uv,dx,dy).rgb;
 if(uMoonK>0.){ vec3 r=normalize(cross(uMoonD,vec3(0,1,0))),u=cross(r,uMoonD); vec2 m=vec2(dot(d,r),dot(d,u))/uMoonR; float q=length(m); if(dot(d,uMoonD)>0.){ float cl=smoothstep(.25,.75,dot(c,vec3(.5,.4,.1))); vec4 t=texture2D(uMoon,m*.5*.94+.5); vec3 mc=t.rgb; c=mix(c,mc,(1.-smoothstep(.985,1.,q))*uMoonK*(1.-smoothstep(.34,.5,dot(c,vec3(.6,.3,.1)))*step(m.y,.35)*.93)); c+=vec3(1.,.16,.1)*exp(-max(q-1.,0.)*2.4)*.34*step(1.,q)*uMoonK; } }
 gl_FragColor=vec4(c,1.); }`}));L1.renderOrder=-900;L1.frustumCulled=!1;Qa.add(L1);v2={};y1=null;go=null,Qd=null,y2=null,Ll=null,vh=null,_1=null,M1=null,b1=0,Dl=0,np={uMap:{value:null},uTime:Ui.uTime,uTint:{value:Xe("#fff")},uFog:Ui.uFog,uHype:{value:0}},ss=1.55,yh=4.4;A2=[0,1,-7,_s];QE=()=>zs(256,256,(e,t)=>{e.clearRect(0,0,t,t),e.lineCap="round";let i=4,n=t/i;for(let[s,r,a]of[["rgba(20,18,34,.85)",7.5,1.2],["rgba(210,216,228,1)",4,0]]){e.strokeStyle=s,e.lineWidth=r;for(let o=-i;o<=i*2;o++)e.beginPath(),e.moveTo(o*n+a,0),e.lineTo(o*n+t+a,t),e.moveTo(o*n+a,0),e.lineTo(o*n-t+a,t),e.stroke()}},{repeat:1,aniso:8}),tp=new ae({transparent:!0,depthWrite:!1,side:ii,uniforms:{uMap:{value:null},uC:{value:Xe("#fff")}},vertexShader:"varying vec2 vUv; void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"uniform sampler2D uMap; uniform vec3 uC; varying vec2 vUv; void main(){vec4 t=texture2D(uMap,vUv); gl_FragColor=vec4(t.rgb*uC,t.a*.82);}"});s5=null;ep=!1,Gn={get flipped(){return ep},env:Ms,flip(e){if(e=!!e,e===ep)return;ep=e,A1.value=e?-1:1,Ms.rotation.y=e?me:0,Ms.position.z=e?Fr:0,Ms.updateMatrixWorld(!0);let t=vi.dir.value;t.x=-t.x,t.z=-t.z},update(e){Ui.uTime.value=(Ui.uTime.value+e)%3600,b1=Ti(b1,Dl,7,e),Dl=Ti(Dl,.06,.5,e),np.uHype.value=b1},hype(e){Dl=Math.max(Dl,e),e===0&&(Dl=0)}},Zd=7,ys=12,S2=3,r5=V(),T1=class{constructor(){this.group=new Li,ui.add(this.group),this.tilt=new Li,this.tilt.position.set(0,xe.y,Ze.z+.06),this.group.add(this.tilt),this.solid=new Jt(new ei,gh),this.solid.frustumCulled=!1,this.group.add(this.solid),this.far=new Li,this.far.position.z=Fr,this.far.rotation.y=me,Qa.add(this.far),this.rimM=new Jt(new ei,gh),this.tilt.add(this.rimM);let t=zs(1024,608,(s,r,a)=>{s.clearRect(0,0,r,a);let o=s.createLinearGradient(0,0,r,a);o.addColorStop(0,"rgba(225,240,255,.40)"),o.addColorStop(.5,"rgba(190,215,240,.20)"),o.addColorStop(1,"rgba(225,240,255,.34)"),s.fillStyle=o,s.fillRect(0,0,r,a),s.fillStyle="rgba(255,255,255,.22)";for(let[c,f]of[[150,110],[320,40],[720,150]])s.beginPath(),s.moveTo(c,a),s.lineTo(c+260,0),s.lineTo(c+260+f,0),s.lineTo(c+f,a),s.fill();s.strokeStyle="#fff",s.lineWidth=26,s.strokeRect(20,20,r-40,a-40);let l=r/Ze.w;s.lineWidth=24,s.strokeRect(r/2-.295*l,a-.62*l,.59*l,.45*l)});this.glassU={uMap:{value:t},uA:{value:1},uHit:{value:0},uK:{value:Xe("#fff")}},this.glass=new Jt(new Di(Ze.w,Ze.h),new ae({transparent:!0,depthWrite:!1,side:ii,uniforms:this.glassU,vertexShader:"varying vec2 vUv; varying vec3 vW; void main(){vUv=uv;vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:"uniform sampler2D uMap; uniform float uHit; uniform vec3 uK; varying vec2 vUv; varying vec3 vW; void main(){ vec4 t=texture2D(uMap,vUv); vec3 V=normalize(cameraPosition-vW); float f=pow(1.-abs(V.z),3.); float s=smoothstep(.07,.0,abs(fract(vUv.x*.9+vUv.y*.5+V.x*.8+V.y*.4)-.5)-.05); t.rgb=mix(t.rgb*uK,vec3(1.),uHit); t.a=clamp(t.a+f*.3+s*.14+uHit*.6,0.,1.); gl_FragColor=t; }"})),this.glass.position.set(0,Ze.y0+Ze.h/2,Ze.z),this.glass.renderOrder=6,this.group.add(this.glass),this.p=[],this.o=[],this.rest=[];for(let s=0;s<Zd;s++)for(let r=0;r<ys;r++){let a=this.home(s,r);this.p.push(a.clone()),this.o.push(a.clone()),this.rest.push(a)}this.links=[];for(let s=0;s<Zd-1;s++)for(let r=0;r<ys;r++){let a=s*ys+r;for(let o of[0,1]){let l=(s+1)*ys+(r+(s%2?o:o-1)+ys)%ys;this.links.push([a,l,this.rest[a].distanceTo(this.rest[l])])}}this.nseg=this.links.length;let i=new ei;this.np=new Float32Array(this.nseg*4*3),this.nu=new Float32Array(this.nseg*4*2);let n=[];for(let s=0;s<this.nseg;s++){let r=s*4;n.push(r,r+1,r+2,r+1,r+3,r+2),this.nu.set([0,0,1,0,0,1,1,1],s*8)}i.setAttribute("position",new Oe(this.np,3)),i.setAttribute("uv",new Oe(this.nu,2)),i.setIndex(n),this.netU={uC:{value:Xe("#fff")},uS:{value:Xe("#99a")}},this.net=new Jt(i,new ae({side:ii,uniforms:this.netU,vertexShader:"varying vec2 vUv; void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"uniform vec3 uC,uS; varying vec2 vUv; void main(){ float tw=.5+.5*sin(vUv.y*34.+vUv.x*3.); gl_FragColor=vec4(mix(uS,uC,smoothstep(.1,.55,vUv.x))*(.86+.16*tw),1.); }"})),this.net.frustumCulled=!1,this.group.add(this.net);{let s=i.clone();this.np2=s.attributes.position.array;let r=this.net.clone();r.geometry=s;let a=new Jt(this.glass.geometry,this.glass.material.clone());a.material.uniforms.uMap.value=t,a.material.uniforms.uK=this.glassU.uK,a.position.copy(this.glass.position),a.renderOrder=5,this.solid2=new Jt(this.solid.geometry,gh),this.rim2=new Jt(this.rimM.geometry,gh),this.rim2.position.copy(this.tilt.position),this.solid2.frustumCulled=this.rim2.frustumCulled=!1,this.net2=r,this.far.add(r,a,this.solid2,this.rim2)}this.a=0,this.va=0,this.hang=0,this.vib=0,this.sw=null,this.broken=!1,this.awake=1,this.t=0,this.ball=V(9,9,9),this.draw()}home(t,i){let n=t/(Zd-1),s=xe.r*(1-.16*t)*(t>2?.92:1),r=[1,.9,.8,.7,.62,.57,.6][t]*xe.r,a=(i+(t%2?.5:0))/ys*me*2;return V(Math.cos(a)*r,xe.y-.03-n*.43,Math.sin(a)*r)}paint(t){let i=new Ul,n=Xe(t.floor.key).lerp(Xe("#ffffff"),t.feat==="snow"?0:.08),s="#"+(t.feat==="snow"?Xe("#2f5fa8"):n).getHexString(),r="#6b7078",a=-2.35;i.cyl([0,0,a],[0,2.75,a],.11,.1,{n:14,col:r}),i.cyl([0,0,a],[0,.06,a],.28,.28,{n:16,col:"#3a3e48"});for(let M=0;M<6;M++){let _=M/6*me*2;i.cyl([Math.cos(_)*.22,.06,a+Math.sin(_)*.22],[Math.cos(_)*.22,.1,a+Math.sin(_)*.22],.025,.025,{n:6,col:"#9aa"})}i.box(-.19,.12,a-.19,.19,1.95,a+.19,{col:s,colB:Xe(s).multiplyScalar(.7).getHexString().padStart(6,"0").replace(/^/,"#")});let o=[0,2.75,a],l=[[0,3.05,a+.12],[0,3.28,a+.42],[0,3.42,a+.9],[0,3.45,Ze.z-.22]];for(let M of l)i.cyl(o,M,.1,.1,{n:12,col:r,cap:0}),o=M;for(let M of[-1,1])i.cyl([0,2.45,a+.05],[M*.5,3.12,Ze.z-.1],.035,.035,{n:7,col:r}),i.cyl([0,3.45,a+1],[M*.62,3.75,Ze.z-.1],.035,.035,{n:7,col:r});i.box(-.3,3.2,Ze.z-.24,.3,3.62,Ze.z-.1,{col:"#4a4e58",bot:1});let c=Ze.w/2,f=Ze.y0,d=Ze.y0+Ze.h,h=Ze.z,u=.035;for(let[M,_,x,b]of[[-c-u,f-u,c+u,f+.02],[-c-u,d-.02,c+u,d+u],[-c-u,f,-c+.02,d],[c-.02,f,c+u,d]])i.box(M,_,h-.05,x,b,h+.025,{col:"#d6dae2",bot:1});i.box(-c-.05,f-.06,h-.06,c+.05,f+.03,h+.045,{col:s,bot:1});for(let M of[-1,1])i.box(M*c-.05,f-.06,h-.06,M*c+.05,f+.36,h+.045,{col:s,bot:1});this.solid.geometry.dispose(),this.solid.geometry=this.solid2.geometry=i.build();let p=new Ul,v="#ff5a1a",m=0,g=-(Ze.z+.06),y=28,S=8,w=.0135;for(let M=0;M<y;M++){let _=M/y*me*2,x=(M+1)/y*me*2;p.cyl([Math.cos(_)*(xe.r+w),m,g+Math.sin(_)*(xe.r+w)],[Math.cos(x)*(xe.r+w),m,g+Math.sin(x)*(xe.r+w)],w,w,{n:S,col:v,cap:0,em:.12})}for(let M=0;M<12;M++){let _=M/12*me*2;p.cyl([Math.cos(_)*xe.r,-.012,g+Math.sin(_)*xe.r],[Math.cos(_)*xe.r,-.034,g+Math.sin(_)*xe.r],.007,.007,{n:4,col:v})}p.box(-.16,-.045,-.05,.16,.012,.12,{col:v,bot:1}),p.box(-.12,-.16,-.05,.12,-.02,-.01,{col:"#d8480f",bot:1});for(let M of[-1,1])p.cyl([M*.1,-.01,.08],[M*.19,0,g-.13],.012,.012,{n:5,col:v}),p.cyl([M*.08,-.13,0],[M*.12,-.02,.14],.011,.011,{n:5,col:v});this.rimM.geometry.dispose(),this.rimM.geometry=this.rim2.geometry=p.build(),this.rimM.frustumCulled=!1,this.netU.uC.value.set("#ffffff").multiply(Ui.uSun.value),this.netU.uS.value.set("#c8c8d8").multiply(Ui.uShade.value).lerp(this.netU.uC.value,.2),this.glassU.uK.value.set("#ffffff").lerp(Ui.uSun.value,.6).multiplyScalar(t.night>.9?.8:1)}get visible(){return this.group.visible}set visible(t){this.group.visible=t}swish(t=1){this.sw={t:0,k:t,y:xe.y+.1},this.awake=2.4}clang(t=1){this.va+=3.2*t,this.vib=Math.max(this.vib,t),this.glassU.uHit.value=.5*t,this.awake=2;for(let i of this.o)i.x+=(Math.random()-.5)*.02*t,i.z+=(Math.random()-.5)*.02*t}hangY(t){this.hang=t,this.awake=2}shatter(){this.broken=!0,this.glass.visible=!1,this.va+=9,this.awake=3}reset(){this.broken=!1,this.glass.visible=!0,this.hang=0,this.vib=0,this.a=this.va=0,this.sw=null,this.rest.forEach((t,i)=>{this.p[i].copy(t),this.o[i].copy(t)}),this.awake=1}update(t,i){t=Math.min(t,.034),this.t+=t,this.glassU.uHit.value*=Math.exp(-9*t),this.vib*=Math.exp(-5*t);let n=this.hang*.34;this.va+=((n-this.a)*420-this.va*9)*t,this.a=lt(this.a+this.va*t,-.2,.62),this.tilt.rotation.x=this.a,this.group.position.y=0;let s=Math.sin(this.t*74)*this.vib*.012;if(this.glass.position.z=Ze.z+s,this.solid.position.set(Math.sin(this.t*61)*this.vib*.006,s*.5,s*.6),i&&i.distanceToSquared(this.p[0])<1.2&&(this.awake=Math.max(this.awake,1.2)),this.awake-=t,this.awake>0&&t>0){let r=t/S2;for(let a=0;a<S2;a++)this.step(r,i)}this.draw()}step(t,i){let{p:n,o:s,rest:r}=this,a=Ze.z+.06,o=Math.cos(this.a),l=Math.sin(this.a),c=null,f=.13;if(this.sw){let d=this.sw;if(d.t+=t,d.y-=t*3.4,d.y>xe.y-.62)c=this.ball.set(0,d.y,0),f=.15+.03*d.k;else{for(let h=ys*3;h<n.length;h++){let u=(h/ys|0)/Zd;s[h].y-=.034*d.k*u,s[h].x-=n[h].x*.05*d.k,s[h].z-=n[h].z*.05*d.k}this.sw=null}}else i&&Math.hypot(i.x,i.z)<.22&&i.y<xe.y+.1&&i.y>xe.y-.7&&(c=i,f=.135);for(let d=0;d<n.length;d++){let h=r[d],u=h.z-a,p=h.y-xe.y,v=xe.y+p*o-u*l*.9,m=a+u*o+p*l*.2;if(d<ys){n[d].set(h.x,xe.y-.03-u*l,m),s[d].copy(n[d]);continue}let g=n[d],y=s[d],S=g.x,w=g.y,M=g.z,_=.985;if(g.x+=(S-y.x)*_+(h.x-S)*26*t*t,g.y+=(w-y.y)*_-9.8*t*t*.55+(v-w)*34*t*t,g.z+=(M-y.z)*_+(m-M)*26*t*t,y.set(S,w,M),c){let x=g.x-c.x,b=g.y-c.y,P=g.z-c.z,R=Math.hypot(x,b,P);if(R<f&&R>1e-4){let k=f/R;g.set(c.x+x*k,c.y+b*k-t*.8,c.z+P*k)}}}for(let d=0;d<4;d++)for(let[h,u,p]of this.links){let v=n[h],m=n[u],g=m.x-v.x,y=m.y-v.y,S=m.z-v.z,w=Math.hypot(g,y,S)||1e-5;if(w<p*.8)continue;let M=(w-p)/w*(h<ys?1:.5);h>=ys&&(v.x+=g*M,v.y+=y*M,v.z+=S*M),m.x-=g*M,m.y-=y*M,m.z-=S*M}}draw(){let t=Si.position;this.ribbon(t,this.np,this.p,.0075),this.net.geometry.attributes.position.needsUpdate=!0,this.far.parent.visible&&(this.ribbon(r5.set(-t.x,t.y,Fr-t.z),this.np2,this.rest,.0095),this.net2.geometry.attributes.position.needsUpdate=!0)}ribbon(t,i,n,s){let r=0;for(let[a,o]of this.links){let l=n[a],c=n[o],f=c.x-l.x,d=c.y-l.y,h=c.z-l.z,u=t.x-l.x,p=t.y-l.y,v=t.z-l.z,m=d*v-h*p,g=h*u-f*v,y=f*p-d*u,S=s/(Math.hypot(m,g,y)||1);m*=S,g*=S,y*=S,i[r++]=l.x-m,i[r++]=l.y-g,i[r++]=l.z-y,i[r++]=l.x+m,i[r++]=l.y+g,i[r++]=l.z+y,i[r++]=c.x-m,i[r++]=c.y-g,i[r++]=c.z-y,i[r++]=c.x+m,i[r++]=c.y+g,i[r++]=c.z+y}}},pe=new T1});function Re(e,t,i={}){let n=P2[e]||P2.spark,s=I2[e]||I2.spark,r=i.n??14,a=Vi(i.col||s[0]),o=Vi(i.col2||(i.col?n.sh===2||n.sh===6?a.clone().multiplyScalar(n.dark?2:.66):"#ffffff":s[1])),l=i.spd??n.spd,c=i.dir&&(i.dir.isVector3?i.dir:V(...i.dir)),f=i.spread??.8;for(let d=0;d<r;d++){let h=Be.i=(Be.i+1)%rs,u=h*3;wn.set(je(-1,1),je(-1,1),je(-1,1)).normalize(),n.flat&&!c&&(wn.y=Math.abs(wn.y)*.25,wn.normalize()),c&&wn.multiplyScalar(f).add(vn.copy(c).normalize()).normalize();let p=l*je(.35,1.15),v=i.r||0;Be.x[u]=t.x+wn.x*je(v),Be.x[u+1]=Math.max(.02,t.y+wn.y*je(v)),Be.x[u+2]=t.z+wn.z*je(v),Be.v[u]=wn.x*p,Be.v[u+1]=wn.y*p,Be.v[u+2]=wn.z*p,Be.K[h]=n,Be.L[h]=(i.life??n.life)*je(.65,1.2),Be.l[h]=Be.L[h],Be.s[h]=(i.size??n.size)*je(.55,1.25),Be.r[h]=je(6.28),Be.w[h]=(n.spin||0)*je(-1,1),Be.g[h]=i.grav??n.grav;let m=je()<.35&&n.sh!==2&&n.sh!==6;Be.c.set(m?[o.r,o.g,o.b,a.r,a.g,a.b]:[a.r,a.g,a.b,o.r,o.g,o.b],h*6)}}function o5(e){let t=0;for(let i=0;i<rs;i++){if(Be.l[i]<=0||(Be.l[i]-=e,Be.l[i]<=0))continue;let n=Be.K[i],s=i*3,r=Be.x,a=Be.v,o=Math.exp(-n.drag*e);a[s]*=o,a[s+1]=a[s+1]*o-Be.g[i]*e,a[s+2]*=o,r[s]+=a[s]*e,r[s+1]+=a[s+1]*e,r[s+2]+=a[s+2]*e,n.bounce&&r[s+1]<.04&&(r[s+1]=.04,a[s+1]*=-.35,a[s]*=.6,a[s+2]*=.6,Be.w[i]*=.5),Be.r[i]+=Be.w[i]*e;let l=1-Be.l[i]/Be.L[i],c=Be.s[i]*(n.grow?.55+n.grow*(1-(1-l)**2.4):n.sh===1?1:1-l*.45)*(n.flick?.75+.25*Math.sin(Br.value*30+i):1);as.iP.array.set([r[s],r[s+1],r[s+2],c],t*4),as.iV.array.set([a[s],a[s+1],a[s+2],n.st||0],t*4);let f=Be.c,d=i*6;as.iA.array.set([f[d],f[d+1],f[d+2]],t*3),as.iB.array.set([f[d+3],f[d+4],f[d+5]],t*3),as.iF.array.set([n.sh,l,i*.377%1,Be.r[i]],t*4),t++}if(Fl.instanceCount=t,Th.visible=t>0,t)for(let i in as)as[i].clearUpdateRanges(),as[i].addUpdateRange(0,t*as[i].itemSize),as[i].needsUpdate=!0}function un(e,{col:t="#ffffff",r:i=2,life:n=.5,axis:s="y",width:r=.13}={}){let a=N1.get(n),o=a.m;o.position.copy(e),s==="y"?(o.rotation.set(-Or/2,0,0),o.position.y=Math.max(.03,e.y)):s==="cam"?o.quaternion.copy(Si.quaternion):o.quaternion.setFromUnitVectors(wn.set(0,0,1),(s.isVector3?vn.copy(s):vn.set(...s)).normalize()),o.scale.setScalar(i),o.material.uniforms.uC.value.copy(Vi(t)),o.material.uniforms.uW.value=r}function Sa(e,{r:t=1.8,col:i="#ffb04a",life:n=3.4}={}){let s=F1.get(n);s.m.position.set(e.x,.016,e.z),s.m.rotation.set(-Or/2,0,je(6.28)),s.m.scale.setScalar(t),s.m.material.uniforms.uC.value.copy(Vi(i))}function Ol(e,{col:t="#ffd24a",r:i=.8,h:n=9,life:s=.8}={}){let r=O1.get(s);r.r=i,r.h=n,r.m.position.copy(e),r.m.material.uniforms.uC.value.copy(Vi(t)),r.m.scale.set(.01,n,.01)}function Gr(e,t,{col:i="#ffe935",w:n=.1,life:s=.28,jag:r=.16,branch:a=.5}={}){_o.length>9&&_o.shift(),_o.push({a:e.clone(),b:t.clone(),c:Vi(i).clone(),w:n,L:s,t:0,jag:r,br:a,next:0,P:[]})}function L2(e,t,i,n){let s=[e.clone(),t.clone()],r=e.distanceTo(t)*i;for(let a=0;a<n;a++){let o=[s[0]];for(let l=1;l<s.length;l++){let c=s[l-1].clone().lerp(s[l],je(.38,.62));c.x+=je(-r,r),c.y+=je(-r,r)*.7,c.z+=je(-r,r),o.push(c,s[l])}s=o,r*=.54}return s}function l5(e){let t=0,i=Si.position;for(let n of _o){if(n.t+=e,n.t>=n.next){n.next=n.t+.045;let r=L2(n.a,n.b,n.jag,4);n.P=[[r,1]];for(let a=2;a<r.length-1;a++)if(je()<n.br*.3){let o=n.b.clone().sub(n.a).multiplyScalar(je(.12,.3));o.add(V(je(-1,1),je(-1,1),je(-1,1)).multiplyScalar(o.length()*.9)),n.P.push([L2(r[a],r[a].clone().add(o),.2,3),.45])}}let s=n.t<.05?1:Math.max(0,1-n.t/n.L)**.6;for(let[r,a]of n.P)for(let o=1;o<r.length&&t<Eh;o++){let l=r[o-1],c=r[o],f=n.w*2.6*a*(a<1?1-o/r.length*.8:1);wn.copy(c).sub(l),vn.copy(i).sub(l).cross(wn).normalize().multiplyScalar(f),N2.set([l.x-vn.x,l.y-vn.y,l.z-vn.z,l.x+vn.x,l.y+vn.y,l.z+vn.z,c.x-vn.x,c.y-vn.y,c.z-vn.z,c.x+vn.x,c.y+vn.y,c.z+vn.z],t*12),F2.set([-1,0,s,1,0,s,-1,1,s,1,1,s],t*12);for(let d=0;d<4;d++)O2.set([n.c.r,n.c.g,n.c.b],t*12+d*3);t++}}if(_o=_o.filter(n=>n.t<n.L),yo.setDrawRange(0,t*6),zl.visible=t>0,t)for(let n of["position","aU","aC"])yo.attributes[n].needsUpdate=!0}function c5(e,t,i,n,s){let r=[e,t,i,n,s].join("|"),a=xo.get(r);if(a)return xo.delete(r),xo.set(r,a),a;let o=e.length>9?150:210,l=`${o}px ${t==="reggae"?'"Reggae One","Dela Gothic One"':'"Dela Gothic One"'}, sans-serif`,c=document.createElement("canvas").getContext("2d");c.font=l;let f=c.measureText(e).width,d=o*.3,h=Math.ceil(f+d*2+o*.2),u=Math.ceil(o*1.12+d*2),p=zs(h,u,v=>{if(v.font=l,v.textBaseline="middle",v.lineJoin="round",v.translate(d+o*.1,u/2),v.transform(1,0,-.17,1,0,0),s){v.fillStyle=i,v.fillText(e,0,0);return}let m=o/210;v.fillStyle=v.strokeStyle=n,v.lineWidth=50*m,v.strokeText(e,0,0);for(let w=1;w<9;w++)v.lineWidth=34*m,v.strokeText(e,w*1.7*m,w*2.1*m);v.strokeStyle="#ffffff",v.lineWidth=25*m,v.strokeText(e,0,0),v.strokeStyle=n,v.lineWidth=7*m,v.strokeText(e,0,0);let g=Vi(i),y=w=>"#"+w.getHexString(),S=v.createLinearGradient(0,-o*.5,0,o*.5);S.addColorStop(0,y(g.clone().lerp(new Gt("#fff"),.55))),S.addColorStop(.42,y(g)),S.addColorStop(.43,y(g.clone().multiplyScalar(.93))),S.addColorStop(1,y(g.clone().multiplyScalar(.72))),v.fillStyle=S,v.fillText(e,0,0)});if(p.premultiplyAlpha=!0,a={t:p,w:h,h:u},xo.set(r,a),xo.size>30){let[v,m]=xo.entries().next().value;zr.some(g=>g.e===m)||(m.t.dispose(),xo.delete(v))}return a}function si(e,{font:t="dela",size:i=.8,x:n=0,y:s=0,rot:r=-.08,col:a="#ffffff",stroke:o="#12060c",dur:l=.9,anim:c="slam",delay:f=0,plain:d=!1,maxH:h=.3,free:u=!1}={}){let p=c5(e,t,a,o,d),v=new Jt(h5,new ae({...ba,depthTest:!1,uniforms:{uM:{value:p.t},uA:{value:0},uSm:{value:new ge},uW:{value:1},uH:{value:0}},vertexShader:"varying vec2 vUv; void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"uniform sampler2D uM; uniform float uA,uW,uH; uniform vec2 uSm; varying vec2 vUv; vec4 s(vec2 u){return (u.x<0.||u.x>1.||u.y<0.||u.y>1.)?vec4(0.):texture2D(uM,u);} void main(){ vec4 t; if(dot(uSm,uSm)>1e-6){ t=vec4(0.); for(int i=0;i<7;i++) t+=s(vUv+uSm*(float(i)/6.-.5)); t/=7.; t=clamp(t*1.5,0.,1.); } else t=s(vUv); if(uW<1.) t*=step(vUv.x+(vUv.y-.5)*.12,uW); t.rgb=mix(t.rgb,vec3(t.a),uH); gl_FragColor=t*uA; }"}));!u&&Hi>1&&s<-.2&&(s=-.72,h=Math.min(h,.17)),!u&&Hi>1&&s>.2&&s<.5&&(s=.44,h=Math.min(h,.17)),v.visible=!1,v.frustumCulled=!1,v.renderOrder=100+zr.length,Jc.add(v),zr.push({m:v,e:p,t:-f,dur:l,x:n,y:s,rot:r,anim:c,size:i,maxH:h,free:u,sx:je(-1,1),sd:n<0?-1:1})}function Tn(e,{col:t="#ffffff",side:i=1,stroke:n="#12060c",size:s=.3,dur:r=.75,y:a=.22,delay:o=0}={}){let l=[...e],c=Math.min(Hi,1),f=Math.min(s*2*c,1.3/l.length);l.forEach((d,h)=>si(d,{font:"reggae",size:f*(h?1:1.2)/2/Hi,x:i*(1-(f*.5+h%2*f*.22)/Hi),y:a+((l.length-1)/2-h)*f*.82,rot:i*-.14+je(-.18,.18),col:t,stroke:n,dur:r+h*.03,delay:o+h*.035,anim:"zoom",maxH:1,free:!0}))}function f5(e){for(let t of zr){t.t+=e;let i=t.t,n=t.m,s=n.material.uniforms;if(i<0)continue;n.visible=!0;let r=Math.min(t.size,1)*2*Hi,a=r*t.e.h/t.e.w,o=t.maxH*2;a>o&&(r*=o/a,a=o);let l=t.x*Hi;if(!t.free){let g=Math.abs(Math.cos(t.rot))*r+Math.abs(Math.sin(t.rot))*a,y=2*Hi*.99;g>y&&(r*=y/g,a*=y/g);let S=Math.max(0,Hi-Math.min(g,y)/2);l=lt(l,-S,S)}let c=1,f=0,d=0,h=t.rot,u=1,p=0,v=0,m=t.dur-i;if(t.anim==="slam"){let g=lt(i/.09);if(c=ot(3.1,1,g*g),u=lt(i/.035),g>=1){let y=i-.09;c=1-.03*Math.min(1,y/t.dur)+Math.exp(-y*22)*.1*Math.cos(y*90),f=Math.exp(-y*14)*.03*Math.sin(y*130),d=Math.exp(-y*14)*.03*Math.cos(y*110),v=y<.04?1:0}if(m<.1){let y=1-lt(m/.1);c*=1+y*1.1,u=1-y,p=y*.12}}else if(t.anim==="slide"){let g=lt(i/.14),y=(1-g)**3;if(f=-t.sd*y*Hi*2.4,p=y*.5,v=g<.5?1:0,m<.12){let S=1-lt(m/.12);f+=t.sd*S*S*Hi*2.6,p=S*.5}}else if(t.anim==="zoom"){let g=lt(i/.13);if(c=.25+.75*u5(g),h+=(1-g)*.5*t.sx,u=lt(i/.03),f=Math.sin(i*71+t.sx*9)*.006,d=Math.cos(i*83+t.sx*5)*.006,v=i<.04?1:0,m<.1){let y=1-lt(m/.1);c*=1+y*.5,u=1-y}}else s.uW.value=lt(i/Math.min(.35,t.dur*.4))*1.12,u=lt(m/.1);n.position.set(l+f,t.y+d,0),n.rotation.z=h,n.scale.set(r*c,a*c,1),s.uA.value=u,s.uSm.value.set(p,0),s.uH.value=v,i>=t.dur&&(Jc.remove(n),n.material.dispose(),t.dead=1)}zr.some(t=>t.dead)&&(zr=zr.filter(t=>!t.dead))}function d5(){zr.forEach(e=>{Jc.remove(e.m),e.m.material.dispose()}),zr=[]}function z2(e,t=e){Br.value=(Br.value+t)%1200,o5(e),N1.step(t),F1.step(e),O1.step(t,(i,n)=>{let s=1-(1-lt(n*6))**3,r=i.r*(.25+.75*s+.04*Math.sin(i.t*50))*(1-Je(.6,1,n)*.8);i.m.scale.set(r,i.h*s+.01,r)}),l5(t),f5(t),En.update()}function Bl(){Be.l.fill(0),Th.visible=!1,N1.clear(),F1.clear(),O1.clear(),_o=[],zl.visible=!1,d5()}var Or,Br,je,Vi,wh,ba,wn,vn,a5,D2,C2,k1,at,Hr,rs,P2,I2,Be,Fl,as,Th,Sh,k2,N1,F1,U2,O1,Eh,N2,F2,O2,yo,zl,_o,xo,zr,h5,u5,ap,op,U1,En,Mo=Mi(()=>{vl();zn();lo();mo();Nl();Or=Math.PI,Br={value:0},je=(e=1,t)=>t===void 0?Math.random()*e:e+Math.random()*(t-e),Vi=e=>e?.isColor?e:new Gt(e),wh="float h1(float n){return fract(sin(n*12.9898)*43758.5453);} float h2(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);} float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);} float fbm(vec2 p){return ns(p)*.55+ns(p*2.1+7.)*.28+ns(p*4.3+3.)*.17;}",ba={transparent:!0,depthWrite:!1,blending:Tf,blendEquation:Cr,blendSrc:Nc,blendDst:ul,blendSrcAlpha:Nc,blendDstAlpha:ul,side:ii},wn=V(),vn=V(),a5=V(),D2=V(),C2=new Ji,k1=class{constructor(){this.pos=V(0,hn,5),this.spin=V(),this.scale=1,this.squash=0,this.group=new Li,ui.add(this.group),this._vis=!0,this.u={uL:vi.dir,uSh:vi.shade,uAmb:vi.amb,uRim:vi.rim,uG:{value:new Gt("#fff")},uK:{value:0},uT:Br,uC1:{value:new Gt("#e66b21")},uC2:{value:new Gt("#fff")},uSe:{value:new Gt("#1a0f12")},uTwo:{value:0}};let t=new Ya(hn,40,28);this.mesh=new Jt(t,new ae({uniforms:this.u,vertexShader:"varying vec3 vO,vN,vW; void main(){vO=normalize(position);vN=normalize(mat3(modelMatrix)*normal);vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:`uniform vec3 uL,uSh,uAmb,uRim,uG; uniform vec3 uC1,uC2,uSe; uniform float uTwo; uniform float uK,uT; varying vec3 vO,vN,vW; float h3(vec3 p){return fract(sin(dot(p,vec3(127.1,311.7,74.7)))*43758.5453);}
vec2 peb(vec3 p){vec3 i=floor(p),f=fract(p);float a=9.,b=9.;for(int x=-1;x<=1;x++)for(int y=-1;y<=1;y++)for(int z=-1;z<=1;z++){vec3 g=vec3(x,y,z);vec3 o=vec3(h3(i+g),h3(i+g+5.3),h3(i+g+9.1));float d=length(g+o*.8-f);if(d<a){b=a;a=d;}else if(d<b)b=d;}return vec2(a,b-a);}
void main(){ vec3 n=normalize(vO),N=normalize(vN),Vw=normalize(cameraPosition-vW); float D=length(cameraPosition-vW); float s=min(min(abs(n.x),abs(n.y)),abs(abs(n.x)-.70)*.9); float w=.026+D*.0012; float seam=1.-smoothstep(w,w+.012+D*.0012,s); float edge=1.-smoothstep(w+.01,w+.06,s);
 float bump=0.; if(D<5.){vec2 p=peb(n*24.);bump=smoothstep(.0,.35,p.y)*smoothstep(5.,2.5,D);} vec3 c=mix(uC1,uC1*.84,.5+.25*sin(n.x*5.+n.y*7.)); c=mix(c,uC2,step(0.,n.x*n.y*n.z)*uTwo); c*=mix(1.,.72+.36*bump,smoothstep(5.,2.5,D)); c*=1.-.28*edge; c=mix(c,uSe,seam);
 float d=dot(N,uL); float l=smoothstep(-.06,.16,d); vec3 o=mix(c*uSh*(.85+.2*N.y),c*uAmb,l); vec3 H=normalize(uL+Vw); float sp=pow(max(dot(N,H),0.),34.)*(.35+.65*bump)*(1.-seam); o+=uAmb*sp*.42*l; float f=1.-max(dot(N,Vw),0.); o=mix(o,uRim,smoothstep(.62,.86,f)*smoothstep(-.1,.4,d)*.6);
 float pl=.8+.2*sin(uT*40.); o=mix(o,uG,uK*(.30+.70*smoothstep(.15,.85,f))*pl); o+=vec3(1.)*uK*.35*pow(max(dot(N,Vw),0.),5.); gl_FragColor=vec4(o,1.); }`})),this.out=new Jt(t,new ae({side:gi,uniforms:{uG:this.u.uG,uK:this.u.uK},vertexShader:"void main(){vec4 w=modelMatrix*vec4(position,1.);float d=length(cameraPosition-w.xyz);w.xyz+=normalize(mat3(modelMatrix)*normal)*clamp(d*.0021,.0025,.02);gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:"uniform vec3 uG; uniform float uK; void main(){gl_FragColor=vec4(mix(vec3(.13,.05,.05),uG,uK),1.);}"})),this.group.add(this.mesh,this.out),this.halo=new Jt(new Di(1,1),new ae({...ba,uniforms:{uG:this.u.uG,uK:this.u.uK,uT:Br},vertexShader:"varying vec2 vUv; void main(){vUv=uv;vec4 v=viewMatrix*vec4(modelMatrix[3].xyz,1.);v.xy+=position.xy*1.25;gl_Position=projectionMatrix*v;}",fragmentShader:`uniform vec3 uG; uniform float uK,uT; varying vec2 vUv; ${wh} void main(){vec2 p=(vUv-.5)*2.;float r=length(p),a=atan(p.y,p.x);float n=fbm(vec2(a*2.2+uT*2.,r*3.-uT*5.));float g=pow(max(1.-r,0.),2.4)*1.1+smoothstep(.75,.2,r)*step(.5,n+(.55-r)*.7)*.35;float s=pow(max(1.-abs(p.x*1.2),0.),12.)*max(1.-abs(p.y)*18.,0.)+pow(max(1.-abs(p.y*1.2),0.),12.)*max(1.-abs(p.x)*18.,0.);g=(g+s*.6)*uK;gl_FragColor=vec4(mix(uG,vec3(1.),clamp(g*.45,0.,1.))*g,0.);}`})),this.halo.renderOrder=7,this.group.add(this.halo),this.shadow=new Jt(new Di(1,1),new ae({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4,uniforms:{uA:{value:.4}},vertexShader:"varying vec2 vUv; void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"uniform float uA; varying vec2 vUv; void main(){float r=length(vUv-.5)*2.;gl_FragColor=vec4(.07,.03,.16,uA*(1.-smoothstep(.72,1.,r)));}"})),this.shadow.rotation.x=-Or/2,this.shadow.renderOrder=0,ui.add(this.shadow),this.k=0,this.kTo=0,this.noShadow=!1}skin(t){this.u.uC1.value.set(t.id==="classic"?"#e66b21":t.col),this.u.uTwo.value=t.col2?1:0,t.col2&&this.u.uC2.value.set(t.col2),this.u.uSe.value.set(t.seam),this.base=t.glow?{c:Vi(t.id==="demon"?t.seam:t.col),k:t.glow*.5}:null,(!this.kTo||this._b)&&this.setGlow(null)}setGlow(t,i=1){if(!t&&this.base){this._b=!0,this.u.uG.value.copy(this.base.c),this.kTo=this.base.k;return}this._b=!1,t&&this.u.uG.value.copy(Vi(t)),this.kTo=t?i:0}set visible(t){this._vis=t,this.group.visible=t,t||(this.shadow.visible=!1)}get visible(){return this._vis}update(t){let i=this.spin,n=i.length();n>.001&&t>0&&(C2.setFromAxisAngle(wn.copy(i).multiplyScalar(1/n),n*t),this.mesh.quaternion.premultiply(C2)),this.k+=(this.kTo-this.k)*(1-Math.exp(-14*Math.max(t,.004))),this.u.uK.value=this.k<.01?0:this.k,this.halo.visible=this.k>.01,this.squash*=Math.exp(-16*t),this.group.position.copy(this.pos),this.group.scale.set(this.scale*(1+this.squash*.16),this.scale*(1-this.squash*.26),this.scale*(1+this.squash*.16));let s=vi.dir.value,r=Math.max(this.pos.y-hn,0);this.shadow.visible=this._vis&&!this.noShadow&&r<9,this.shadow.position.set(this.pos.x-s.x/s.y*this.pos.y,.013,this.pos.z-s.z/s.y*this.pos.y);let a=hn*2.1*this.scale*(1+r*.05);this.shadow.scale.set(a*1.12,a,1),this.shadow.material.uniforms.uA.value=.5/(1+r*.28)}},at=new k1,Hr=class{constructor({color:t="#ffffff",color2:i=null,width:n=.16,n:s=26,add:r=!0,spiral:a=0,life:o=0}={}){this.n=s,this.w=n,this.on=!1,this.pts=[],this.life=o,this.strands=a?3:1,this.sp=a,this.a=0,this.t=0;let l=s*this.strands,c=new ei;this.p=new Float32Array(l*6),this.uv=new Float32Array(l*6);let f=[];for(let d=0;d<this.strands;d++)for(let h=0;h<s;h++){let u=(d*s+h)*2;this.uv.set([h/(s-1),0,d,h/(s-1),1,d],u*3),h<s-1&&f.push(u,u+1,u+2,u+1,u+3,u+2)}c.setAttribute("position",new Oe(this.p,3)),c.setAttribute("aU",new Oe(this.uv,3)),c.setIndex(f),this.u={uA:{value:Vi(t).clone()},uB:{value:Vi(i||t).clone()},uK:{value:0},uAdd:{value:r?1:0},uT:Br,uLen:{value:1}},this.mesh=new Jt(c,new ae({...ba,uniforms:this.u,vertexShader:"attribute vec3 aU; varying vec3 vU; void main(){vU=aU;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",fragmentShader:`uniform vec3 uA,uB; uniform float uK,uAdd,uT,uLen; varying vec3 vU; ${wh} void main(){ float t=vU.x,y=abs(vU.y-.5)*2.; if(vU.z>.5){ float a=(1.-y)*pow(max(1.-t,0.),1.2)*uK*1.6; a=clamp(a,0.,1.); gl_FragColor=vec4(mix(uB,vec3(1.),a*.6)*a,a*(1.-uAdd)); return; }
 float n=fbm(vec2(t*uLen*2.6-uT*5.,vU.y*3.+floor(uT*18.)*3.1)); float ed=smoothstep(1.,.55,y+t*.55*(.4+n)); float body=ed*step(t*1.05-.12,n*.75+.38*(1.-t)); float core=smoothstep(.55*(1.-t)+.001,.0,y)*(1.-t); vec3 c=mix(uB,uA,clamp((1.-t)*1.3-y*.4,0.,1.)); c=mix(c,vec3(1.),core*.85); float a=clamp(body*(.92-t*.5)+core,0.,1.)*uK; gl_FragColor=vec4(c*a,a*(1.-uAdd*.75)); }`})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=7,this.mesh.visible=!1,ui.add(this.mesh)}set({color:t,color2:i,width:n}={}){return t&&(this.u.uA.value.copy(Vi(t)),this.u.uB.value.copy(Vi(i||t))),n&&(this.w=n),this}push(t){let i=this.pts[0];if(i&&i.distanceToSquared(t)<9e-4){i.copy(t);return}let n=this.pts.length>=this.n?this.pts.pop():V();n.copy(t),n.t=0,this.pts.unshift(n)}clear(){this.pts.length=0,this.a=0,this.mesh.visible=!1}update(t){this.t+=t,this.a=lt(this.a+(this.on?12:-4.5)*Math.max(t,.002));let i=this.pts;if(this.life)for(;i.length>2&&(i[i.length-1].t+=t)>this.life;)i.pop();!this.on&&this.a<=0&&(i.length=0);let n=i.length;if(n<2||this.a<=0){this.mesh.visible=!1;return}this.mesh.visible=!0,this.u.uK.value=this.a;let s=0;for(let c=1;c<n;c++)s+=i[c].distanceTo(i[c-1]);this.u.uLen.value=s;let r=Si.position,a=this.n,o=this.t*26,l=0;for(let c=0;c<a;c++){let f=c/(a-1)*(n-1),d=Math.min(Math.floor(f),n-2),h=d+1,u=wn.copy(i[d]).lerp(i[h],f-d),p=vn.copy(i[h]).sub(i[d]);p.lengthSq()<1e-8&&p.set(0,1,0),p.normalize();let v=a5.copy(r).sub(u).cross(p).normalize(),m=c/(a-1),g=this.w*(1-m*.8)*(c===0?.55:1);if(this._put(c,u,v,g),this.strands>1){let y=v.x,S=v.y,w=v.z,M=p.y*w-p.z*S,_=p.z*y-p.x*w,x=p.x*S-p.y*y;l+=c?s/(a-1):0;let b=this.w*this.sp*(.75+m*1.5);for(let P=0;P<2;P++){let R=o-l*5.5+P*Or,k=Math.cos(R)*b,N=Math.sin(R)*b;this._put(a*(P+1)+c,D2.set(u.x+y*k+M*N,u.y+S*k+_*N,u.z+w*k+x*N),v,this.w*.13*(1-m))}}}this.mesh.geometry.attributes.position.needsUpdate=!0}_put(t,i,n,s){this.p.set([i.x-n.x*s,i.y-n.y*s,i.z-n.z*s,i.x+n.x*s,i.y+n.y*s,i.z+n.z*s],t*6)}dispose(){ui.remove(this.mesh),this.mesh.geometry.dispose(),this.mesh.material.dispose()}},rs=720,P2={spark:{sh:1,size:.05,life:.45,grav:7,drag:2.2,st:.055,spd:8},smoke:{sh:2,size:.42,life:.8,grav:-.5,drag:4.2,spd:3,grow:1.5,spin:1},dust:{sh:2,size:.26,life:.5,grav:-.3,drag:5,spd:2.2,grow:1.6,flat:1,spin:1},shard:{sh:3,size:.15,life:.6,grav:5,drag:1.4,spd:7,spin:9},ember:{sh:0,size:.07,life:1.1,grav:-2.2,drag:1.6,spd:2.6,flick:1},glint:{sh:4,size:.42,life:.32,grav:0,drag:5,spd:1.4,spin:1.4},snow:{sh:4,size:.12,life:1.1,grav:2,drag:2.4,spd:4,spin:3},petal:{sh:5,size:.11,life:1.6,grav:1.4,drag:2.2,spd:3.6,spin:6},shadow:{sh:2,size:.5,life:.7,grav:-1.6,drag:3.4,spd:2.4,grow:1.1,spin:2,dark:1},rock:{sh:6,size:.17,life:1.2,grav:12,drag:.4,spd:6,spin:7,bounce:1},glass:{sh:7,size:.17,life:1.5,grav:9,drag:.5,spd:5,spin:10,bounce:1}},I2={spark:["#ffd24a","#fff"],smoke:["#ffffff","#c9c2d8"],dust:["#f3e6d6","#b9a79c"],shard:["#ffffff","#ffe070"],ember:["#ff8a2a","#ffd060"],glint:["#ffffff","#ffffff"],snow:["#dff4ff","#8fd4ff"],petal:["#ffb7d0","#ff8fb4"],shadow:["#2a1050","#7a2cff"],rock:["#9a8f90","#4e4350"],glass:["#e8f8ff","#9fd8ff"]},Be={i:0,x:new Float32Array(rs*3),v:new Float32Array(rs*3),l:new Float32Array(rs),L:new Float32Array(rs),K:new Array(rs),s:new Float32Array(rs),r:new Float32Array(rs),w:new Float32Array(rs),g:new Float32Array(rs),c:new Float32Array(rs*6)},Fl=new aa;{let e=new Di(1,1);Fl.index=e.index,Fl.setAttribute("position",e.attributes.position),Fl.setAttribute("uv",e.attributes.uv)}as={};for(let[e,t]of[["iP",4],["iV",4],["iA",3],["iB",3],["iF",4]])as[e]=new Fn(new Float32Array(rs*t),t),as[e].setUsage(c0),Fl.setAttribute(e,as[e]);Th=new Jt(Fl,new ae({...ba,uniforms:{uT:Br},vertexShader:"attribute vec4 iP,iV,iF; attribute vec3 iA,iB; varying vec2 vUv; varying vec3 vA,vB; varying vec4 vF; void main(){ vUv=uv; vA=iA; vB=iB; vF=iF; vec4 v=viewMatrix*vec4(iP.xyz,1.); vec2 q=position.xy; if(iV.w>0.){ vec3 vv=mat3(viewMatrix)*iV.xyz; float l=length(vv.xy); vec2 d=l>.001?vv.xy/l:vec2(0.,1.); q=d*q.y*(iP.w+l*iV.w)+vec2(-d.y,d.x)*q.x*iP.w; } else { float c=cos(iF.w),s=sin(iF.w); if(iF.x>2.5&&iF.x!=4.) q.x*=.25+.75*abs(cos(iF.w*1.7+iP.w*40.)); q=mat2(c,s,-s,c)*q*iP.w; } v.xy+=q; gl_Position=projectionMatrix*v; }",fragmentShader:`uniform float uT; varying vec2 vUv; varying vec3 vA,vB; varying vec4 vF; ${wh}
void main(){ vec2 p=(vUv-.5)*2.; float r=length(p),t=vF.y,sd=vF.z; int k=int(vF.x+.5); float a=0.; vec3 c=vA; float ad=0.;
 if(k==0){ a=pow(max(1.-r,0.),1.5); c=mix(vB,vec3(1.),smoothstep(.55,1.,a)); c=mix(vA,c,a); a*=(1.-t*t); ad=1.; }
 else if(k==1){ float w=max(1.-abs(p.x)*1.05,0.),h=smoothstep(-1.,.7,p.y)*smoothstep(1.,.85,p.y); a=w*h*(1.-t*t); c=mix(vA,vec3(1.),smoothstep(.45,1.,w*h)); a=clamp(a*1.6,0.,1.); ad=1.; }
 else if(k==2){ float n=fbm(p*1.35+sd*19.+vec2(0.,t*.8)),n2=fbm(p*2.8+sd*7.-t); float rr=r+(n-.5)*.75; a=smoothstep(.80,.66,rr)*smoothstep(t*1.15-.18,t*1.15+.03,n2*.75+.28*(1.-r)); float li=smoothstep(-.35,.45,p.y*.7+p.x*.35+(n2-.5)*1.5); c=mix(vB,vA,li); a*=.94; }
 else if(k==3){ float e=max(abs(p.x)*1.4+p.y*.55-.3,-p.y-.55); a=step(e,.15); c=mix(vA,vB,step(0.,p.x)); a*=1.-t*t*t; ad=.35; }
 else if(k==4){ float s=max(pow(max(1.-abs(p.x),0.),5.)*max(1.-abs(p.y)*13.,0.),pow(max(1.-abs(p.y),0.),5.)*max(1.-abs(p.x)*13.,0.)); a=s*1.6+pow(max(1.-r*1.7,0.),3.); a=clamp(a*(1.-t),0.,1.); c=mix(vA,vec3(1.),smoothstep(.3,.9,a)); ad=.9; }
 else if(k==5){ float e=length(p+vec2(0.,.15*p.x*p.x))+.35*abs(p.x)*step(0.,p.y); a=step(e,.8)*(1.-smoothstep(.8,1.,t)); c=mix(vA,vB,smoothstep(-.8,.8,p.y)); }
 else if(k==6){ float an=atan(p.y,p.x); float e=r*(1.+.22*sin(an*3.+sd*9.)+.12*sin(an*5.+sd*20.)); a=step(e,.74)*(1.-smoothstep(.85,1.,t)); c=mix(vB,vA,step(-.05,p.y*.8+p.x*.5+.25*sin(sd*30.))); c=mix(vec3(.08,.05,.09),c,step(e,.62)); }
 else { float e=max(abs(p.x)*1.5+p.y*.5-.35,-p.y-.6); a=step(e,.12)*(.42+.58*step(-.06,e)); c=mix(vA,vec3(1.),step(.4,fract(p.x*.7+p.y+vF.w*.4))); a*=1.-smoothstep(.75,1.,t); ad=.5; }
 if(a<.004) discard; gl_FragColor=vec4(c*a,a*(1.-ad)); }`}));Th.frustumCulled=!1;Th.renderOrder=9;ui.add(Th);Sh=class{constructor(t,i,n,s=6,r={}){this.a=[];for(let a=0;a<t;a++){let o=new Jt(i,new ae({...ba,...r,uniforms:{uT:Br,uC:{value:new Gt},uP:{value:0},uS:{value:0},uW:{value:.1}},vertexShader:"varying vec2 vUv; varying vec3 vN,vW; void main(){vUv=uv;vN=normalize(mat3(modelMatrix)*normal);vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:`uniform float uT,uP,uS,uW; uniform vec3 uC; varying vec2 vUv; varying vec3 vN,vW; ${wh}
${n}`}));o.visible=!1,o.renderOrder=s,o.frustumCulled=!1,ui.add(o),this.a.push({m:o,t:0,L:1,on:!1})}this.i=0}get(t){let i=this.a.find(n=>!n.on)||this.a[this.i++%this.a.length];return i.on=!0,i.t=0,i.L=t,i.m.visible=!0,i.m.material.uniforms.uS.value=je(100),i.m.material.uniforms.uP.value=0,i}step(t,i){for(let n of this.a)n.on&&(n.t+=t,n.t>=n.L?(n.on=!1,n.m.visible=!1):(n.m.material.uniforms.uP.value=n.t/n.L,i?.(n,n.t/n.L)))}clear(){this.a.forEach(t=>{t.on=!1,t.m.visible=!1})}},k2=new Di(2,2),N1=new Sh(12,k2,"void main(){ vec2 p=(vUv-.5)*2.; float r=length(p),a=atan(p.y,p.x); float k=1.-pow(1.-uP,3.2); vec2 ca=vec2(cos(a),sin(a)); float n=fbm(ca*2.4+uS+uT*2.),n2=ns(ca*9.+uS+floor(uT*20.)); float R=k*.92; float w=uW*(1.-uP)*(.6+.9*n)+.001; float d=abs(r-R); float core=smoothstep(w*.55,w*.2,d); float halo=smoothstep(w*3.2,0.,R-r)*step(r,R)*.55; float rays=step(.62,n2)*smoothstep(w*7.,0.,abs(r-R*.9))*step(r,R)*.5; float x=clamp(core+halo*(1.-uP)+rays*.35*(1.-uP),0.,1.)*(1.-smoothstep(.55,1.,uP)); if(x<.004||r>1.) discard; vec3 c=mix(uC,vec3(1.),core*.8); gl_FragColor=vec4(c*x,x*.35); }");F1=new Sh(4,k2,`float crk(vec2 p){float a=atan(p.y,p.x)/6.2831853,r=length(p);float o=0.;for(int i=0;i<2;i++){float n=i==0?9.:17.;float x=a*n+(ns(vec2(r*7.+uS,float(i)*9.+3.))-.5)*.9+(ns(vec2(r*23.,uS+float(i)*5.))-.5)*.3;float id=mod(floor(x)+n,n);float f=abs(fract(x)-.5);float len=(i==0?.95:.55)*(.45+.55*h1(id*7.+uS+float(i)));float w=max(1.-r/len,0.)*.012*n/(6.2831853*max(r,.05))*2.2;o=max(o,step(r,len)*smoothstep(w,w*.45,f));}
 vec2 g=p*4.+uS;vec2 c=vec2(ns(g),ns(g+9.));float rr=length(p+(c-.5)*.16)*4.2;float rg=abs(fract(rr)-.5);o=max(o,smoothstep(.055*(1.-r)+.001,.02*(1.-r),rg)*step(.5,ns(vec2(cos(a*6.283)*5.+uS,sin(a*6.283)*5.+floor(rr)*3.)))*step(r,.72));return o;}
void main(){ vec2 p=(vUv-.5)*2.; float r=length(p); float gr=1.-pow(1.-clamp(uP*9.,0.,1.),2.); if(r>gr) discard; float c=crk(p),c2=crk(p+vec2(.012,.018)); float hot=pow(1.-clamp(uP*1.7,0.,1.),1.4); float fd=1.-smoothstep(.75,1.,uP); float crater=smoothstep(.34,.0,r+.1*ns(p*9.+uS)); vec3 dk=vec3(.05,.03,.06); vec3 col=mix(dk,mix(uC,vec3(1.),smoothstep(.35,0.,r)*.8),hot); float a=max(c,crater*.65)*fd; float hi=max(c2-c,0.)*.35*fd; float gl=smoothstep(.75,0.,r)*hot*.5; gl_FragColor=vec4(col*a+vec3(1.)*hi*.5+uC*gl,a*(1.-hot*.6)+hi*.3); }`,0,{polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-6});U2=new Pc(1,1,1,28,1,!0);U2.translate(0,.5,0);O1=new Sh(4,U2,"void main(){ vec3 Vw=normalize(cameraPosition-vW); float f=abs(dot(normalize(vN),Vw)); float an=vUv.x*6.2831853; vec2 ca=vec2(cos(an),sin(an)); float n=fbm(ca*3.4+vec2(uS,vUv.y*2.2-uT*7.)),s=ns(ca*9.+vec2(uS,vUv.y*1.3-uT*11.)); float in_=smoothstep(0.,.08,uP),out_=1.-smoothstep(.6,1.,uP); float x=smoothstep(.38,.8,n+f*.32)*.8+step(.72,s)*.5*f+pow(f,3.)*.55; x*=in_*out_*smoothstep(1.,.25,vUv.y+(1.-out_)*.5); x=clamp(x,0.,1.); vec3 c=mix(uC,vec3(1.),smoothstep(.75,1.,x)*.5); x*=.5; gl_FragColor=vec4(c*x,x*.2); }",7,{side:ur});Eh=420,N2=new Float32Array(Eh*12),F2=new Float32Array(Eh*12),O2=new Float32Array(Eh*12),yo=new ei;{let e=[];for(let t=0;t<Eh;t++){let i=t*4;e.push(i,i+1,i+2,i+1,i+3,i+2)}yo.setIndex(e),yo.setAttribute("position",new Oe(N2,3)),yo.setAttribute("aU",new Oe(F2,3)),yo.setAttribute("aC",new Oe(O2,3))}zl=new Jt(yo,new ae({...ba,vertexShader:"attribute vec3 aU,aC; varying vec3 vU,vC; void main(){vU=aU;vC=aC;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",fragmentShader:"varying vec3 vU,vC; void main(){float y=abs(vU.x);float c=smoothstep(.24,.13,y),h=pow(max(1.-y,0.),2.2)*.75;float a=clamp(c+h,0.,1.)*vU.z;gl_FragColor=vec4(mix(vC,vec3(1.),c)*a,c*vU.z*.5);}"}));zl.frustumCulled=!1;zl.renderOrder=10;zl.visible=!1;ui.add(zl);_o=[];xo=new Map,zr=[];h5=new Di(1,1);u5=e=>1+(2.2+1)*(e-1)**3+2.2*(e-1)**2;ap=class{constructor(){this.p=[],this.c=[],this.f=[],this.ix=[]}tube(t,i,{n=9,caps:s=1,f:r=0,g:a=0}={}){let o=this.p.length/3,l=t.map(h=>V(...h[0])),c=Vi(i),f=(h,u,p)=>{this.p.push(h.x,h.y,h.z),this.c.push(u.r,u.g,u.b),this.f.push(r*p/(t.length-1),a)},d=V(0,1,0);for(let h=0;h<t.length;h++){let u=l[Math.min(h+1,t.length-1)].clone().sub(l[Math.max(h-1,0)]).normalize();Math.abs(u.y)>.95&&(d=V(0,0,1));let p=V().crossVectors(d,u).normalize(),v=V().crossVectors(u,p),m=t[h][3]?Vi(t[h][3]):c;for(let g=0;g<n;g++){let y=g/n*Or*2;f(l[h].clone().addScaledVector(p,Math.cos(y)*t[h][1]).addScaledVector(v,Math.sin(y)*t[h][2]),m,h)}}for(let h=0;h<t.length-1;h++)for(let u=0;u<n;u++){let p=o+h*n+u,v=o+h*n+(u+1)%n;this.ix.push(p,v,p+n,v,v+n,p+n)}if(s)for(let[h,u]of[[0,1],[t.length-1,0]]){let p=this.p.length/3;f(l[h],t[h][3]?Vi(t[h][3]):c,h);for(let v=0;v<n;v++){let m=o+h*n+v,g=o+h*n+(v+1)%n;u?this.ix.push(g,m,p):this.ix.push(m,g,p)}}}build(){let t=new ei,i=(n,s,r)=>t.setAttribute(n,new Oe(new Float32Array(s),r));return i("position",this.p,3),i("color",this.c,3),i("aF",this.f,2),t.setIndex(this.ix),t.computeVertexNormals(),t}},op=class{constructor(t="#e02a12",i="#ffc22a",n=1){this.size=n,this.n=84,this.m=12,this.seg=.125*n,this.hist=[],this.t=0,this.fire=1,this.jaw=.32,this.group=new Li,this.group.visible=!1,ui.add(this.group);let s=Vi(t).clone(),r=Vi(i).clone(),a=s.clone().multiplyScalar(.42),o=s.clone().lerp(r,.45),l="#fff1cc";this.u={uT:Br,uA:{value:s.clone()},uB:{value:r.clone()},uL:vi.dir,uSil:{value:0}};let c=_=>`attribute vec3 color; attribute vec2 aF; varying vec3 vC,vN,vW; varying vec2 vF; uniform float uT; void main(){vC=color;vF=aF;vec3 p=position;p.x+=sin(uT*9.+position.z*5.+position.y*6.)*aF.x*.16;p.y+=sin(uT*11.+position.z*6.+position.x*7.)*aF.x*.14;vec4 w=modelMatrix*vec4(p,1.);vN=normalize(mat3(modelMatrix)*normal);${_} vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`,f="uniform vec3 uA,uB,uL; uniform float uT,uSil; varying vec3 vC,vN,vW; varying vec2 vF; void main(){vec3 N=normalize(vN),V=normalize(cameraPosition-vW);float d=dot(N,uL),f=1.-abs(dot(N,V));vec3 c=vC*mix(.62,1.12,smoothstep(-.1,.12,d));c=mix(c,uB*1.15,smoothstep(.6,.9,f)*.7);c=mix(c,vC*1.25,vF.y);c+=uB*vF.x*.35;gl_FragColor=vec4(mix(c,uA*.2+uB*smoothstep(.5,.8,f),uSil),1.);}",d=new ae({side:ii,uniforms:this.u,vertexShader:c(""),fragmentShader:f}),h=new ae({side:gi,uniforms:this.u,vertexShader:c("w.xyz+=vN*clamp(length(cameraPosition-w.xyz)*.0024,.006,.03);"),fragmentShader:"void main(){gl_FragColor=vec4(.10,.01,.03,1.);}"}),u=new ap,p=new ap;u.tube([[[0,.04,-.42],.3,.27],[[0,.07,-.16],.36,.33],[[0,.08,.1],.34,.29],[[0,.04,.34],.25,.2],[[0,0,.6],.19,.135],[[0,-.01,.84],.185,.13],[[0,-.01,1],.16,.115],[[0,-.03,1.09],.08,.06]],s,{n:14}),u.tube([[[0,.33,-.3],.05,.05],[[0,.36,.02],.06,.05],[[0,.25,.34],.045,.04],[[0,.14,.66],.035,.03],[[0,.12,.92],.03,.03]],o,{n:6});for(let _ of[1,-1]){let x=(b,P,R)=>[_*b,P,R];u.tube([[x(.28,.16,-.12),.05,.05],[x(.3,.26,.1),.08,.06],[x(.23,.22,.33),.06,.045],[x(.13,.12,.47),.02,.02]],a,{n:7}),u.tube([[x(.26,.13,.06),.015,.02],[x(.285,.135,.17),.05,.055],[x(.245,.11,.28),.012,.015]],r.clone().lerp(Vi("#fff"),.5),{n:7,g:1}),u.tube([[x(.1,.1,.9),.05,.045],[x(.125,.11,1),.055,.05],[x(.11,.06,1.08),.02,.02]],a,{n:7}),u.tube([[x(.16,.3,-.2),.085,.085,a],[x(.24,.52,-.46),.07,.07,o],[x(.3,.66,-.82),.055,.055,l],[x(.4,.92,-1.12),.035,.035,l],[x(.42,1.16,-1.2),.006,.006,l]],l,{n:8}),u.tube([[x(.28,.62,-.72),.045,.045],[x(.46,.74,-.82),.03,.03],[x(.6,.96,-.86),.004,.004]],l,{n:6});for(let[b,P,R]of[[-.02,-.1,.5],[.12,-.22,.55],[-.2,-.05,.42]])u.tube([[x(.3,b,-.1+P),.08,.05],[x(.44,b+.02,-.32+P),.055,.035],[x(.5,b+.1,-.36+P-R*.5),.004,.004]],o,{n:6,f:.3});for(let b=0;b<8;b++){let P=1-b*.098,R=b<2?.1+b*.05:.165+(b-2)*.012,k=b===1?.21:b%2?.1:.075;u.tube([[x(R,-.09+(b>4?-.02:0),P),.028,.028],[x(R*.97,-.09-k,P+.02),.002,.002]],"#fffbe8",{n:5})}for(let b=0;b<6;b++){let P=.84-b*.1,R=.09+Math.min(b,2)*.025,k=b===0?.19:.085;p.tube([[x(R,.05,P),.026,.026],[x(R*1.04,.05+k,P+.015),.002,.002]],"#fffbe8",{n:5})}}p.tube([[[0,-.02,-.12],.24,.1],[[0,-.03,.15],.215,.1],[[0,-.03,.45],.155,.075],[[0,-.02,.72],.135,.065],[[0,0,.9],.09,.05],[[0,.02,.96],.03,.03]],s.clone().multiplyScalar(.82),{n:12}),p.tube([[[0,.055,0],.12,.03],[[0,.07,.35],.09,.03],[[0,.12,.62],.05,.02],[[0,.16,.74],.01,.01]],"#ff6a7a",{n:7});for(let _=0;_<5;_++)p.tube([[[(_-2)*.05,-.09,.62-Math.abs(_-2)*.12],.05,.04],[[(_-2)*.08,-.3,.42],.035,.03],[[(_-2)*.1,-.52,.1],.003,.003]],r,{n:6,f:.8});for(let _=0;_<3;_++)for(let x=0;x<13;x++){let b=-.5+(x+_%2*.5)/12.5*(Or+1),P=.3,R=je(.75,1.25)*(1-_*.12),k=Math.cos(b),N=Math.sin(b),L=-.08-_*.15;u.tube([[[k*P,.05+N*P*.95,L],.075,.055,a],[[k*(P+.2*R),.07+N*(P+.2*R),L-.28*R],.07,.045,s],[[k*(P+.27*R),.1+N*(P+.29*R),L-.62*R],.045,.03,o],[[k*(P+.24*R),.16+N*(P+.42*R),L-1*R],.003,.003,r]],s,{n:6,f:.85,caps:0})}this.head=new Li,this.jawG=new Li,this.jawG.position.set(0,-.13,.02);for(let[_,x]of[[u,this.head],[p,this.jawG]]){let b=_.build(),P=new Jt(b,d),R=new Jt(b,h);P.frustumCulled=R.frustumCulled=!1,P.renderOrder=R.renderOrder=2,x.add(P,R)}this.head.add(this.jawG),this.group.add(this.head),this.mouth=new Jt(new Di(1.5,1.5),new ae({...ba,uniforms:{uB:this.u.uB},vertexShader:"varying vec2 vUv; void main(){vUv=uv;vec4 v=viewMatrix*modelMatrix*vec4(0.,0.,0.,1.);v.xy+=position.xy;gl_Position=projectionMatrix*v;}",fragmentShader:"uniform vec3 uB; varying vec2 vUv; void main(){float r=length(vUv-.5)*2.;float a=pow(max(1.-r,0.),2.2)*.8;gl_FragColor=vec4(mix(uB,vec3(1.),a)*a,0.);}"})),this.mouth.position.set(0,-.1,.75),this.mouth.frustumCulled=!1,this.mouth.renderOrder=7,this.head.add(this.mouth),this.wh=[0,1].map(()=>{let _=new Hr({color:i,color2:t,width:.035,n:16});for(let x=0;x<16;x++)_.pts.push(V());return _});let v=this.n,m=this.m,g=new ei;this.bp=new Float32Array((v*(m+1)+v*2)*3),this.bn=new Float32Array(this.bp.length);let y=new Float32Array(this.bp.length),S=[];for(let _=0;_<v;_++)for(let x=0;x<=m;x++)if(y.set([_/(v-1),x/m,0],(_*(m+1)+x)*3),_<v-1&&x<m){let b=_*(m+1)+x;S.push(b,b+m+1,b+1,b+1,b+m+1,b+m+2)}let w=v*(m+1);for(let _=0;_<v;_++)if(y.set([_/(v-1),0,1,_/(v-1),1,1],(w+_*2)*3),_<v-1){let x=w+_*2;S.push(x,x+1,x+2,x+1,x+3,x+2)}g.setAttribute("position",new Oe(this.bp,3)),g.setAttribute("normal",new Oe(this.bn,3)),g.setAttribute("aU",new Oe(y,3)),g.setIndex(S),this.bodyGeo=g;let M=_=>`attribute vec3 aU; varying vec3 vU,vN,vW; void main(){vU=aU;vN=normal;vec3 w=position;${_} vW=w;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}`;this.body=new Jt(g,new ae({side:ii,uniforms:this.u,vertexShader:M(""),fragmentShader:`uniform vec3 uA,uB,uL; uniform float uT,uSil; varying vec3 vU,vN,vW; ${wh} void main(){ if(vU.z>.5){ float x=vU.x*46.,f=abs(fract(x)-.5)*2.;float h=.35+.65*ns(vec2(floor(x),uT*4.)); float e=vU.y+f*.55+.18*sin(vU.x*140.-uT*16.); if(e>h+.25) discard; gl_FragColor=vec4(mix(uB*1.25,uA*1.2,smoothstep(.0,.7,vU.y+f*.2)),1.); return; }
 vec3 N=normalize(vN),V=normalize(cameraPosition-vW);float d=dot(N,uL),f=1.-abs(dot(N,V)); float a=abs(vU.y-.5)*2.; float bel=smoothstep(.70,.74,a); vec2 q=vec2(vU.x*84.,vU.y*15.); q.x+=mod(floor(q.y),2.)*.5; vec2 s=fract(q)-.5; float sc=length(vec2(s.x*.9+.25,s.y)); vec3 c=mix(uA*1.05,uA*.38,smoothstep(.42,.60,sc)); c=mix(c,mix(uA,uB,.65),smoothstep(.16,.0,abs(sc-.38))*.75); vec3 b=mix(uB*1.05,uB*vec3(.62,.36,.3),step(.82,fract(vU.x*62.))); c=mix(c,b,bel); c*=mix(.55,1.1,smoothstep(-.12,.12,d)); c=mix(c,uB*1.2,smoothstep(.68,.92,f)*.75); float fl=fbm(vec2(vU.x*22.-uT*3.4,vU.y*7.)); c=mix(c,uB*1.3,smoothstep(.60,.70,fl)*(.25+vU.x*.75)); if(vU.x>.80&&fl<(vU.x-.80)*4.2) discard; gl_FragColor=vec4(mix(c,uA*.2+uB*smoothstep(.5,.8,f),uSil),1.); }`})),this.bodyO=new Jt(g,new ae({side:gi,uniforms:this.u,vertexShader:M("if(aU.z<.5) w+=normal*clamp(length(cameraPosition-w)*.0026,.007,.035);"),fragmentShader:"varying vec3 vU; void main(){ if(vU.z>.5||vU.x>.8) discard; gl_FragColor=vec4(.10,.01,.03,1.); }"}));for(let _ of[this.body,this.bodyO])_.frustumCulled=!1,_.renderOrder=2,this.group.add(_);this.qh=new Ji,this.mb=new de}get visible(){return this.group.visible}set visible(t){t&&!this.group.visible&&(this.hist.length=0),this.group.visible=t,t||this.wh.forEach(i=>{i.mesh.visible=!1})}update(t,i,n){if(!this.group.visible)return;this.t+=t;let s=this.size,r=this.hist,a=n.clone().normalize();if(a.lengthSq()<.5&&a.set(0,0,-1),r.length&&r[0].distanceTo(i)>5*s&&(r.length=0),!r.length)for(let S=0;S<180;S++)r.push(i.clone().addScaledVector(a,-S*this.seg));let o=0;for(;r[0].distanceTo(i)>this.seg&&o++<60;){let S=r.length>=180?r.pop():V();S.copy(i).sub(r[0]).setLength(this.seg).add(r[0]),r.unshift(S)}let l=Math.abs(a.y)>.93?V(1,0,0):V(0,1,0),c=V().crossVectors(l,a).normalize(),f=V().crossVectors(a,c);this.qh.setFromRotationMatrix(this.mb.makeBasis(c,f,a)),this.head.position.copy(i),this.head.quaternion.copy(this.qh),this.head.scale.setScalar(s);let d=this.jaw+Math.sin(this.t*7)*.05;this.jawG.rotation.x=d,this.mouth.scale.setScalar(lt(d*2)),this.mouth.visible=this.fire>0;let h=this.n,u=this.m,p=f.clone(),v=V(),m=V(),g=V(),y=V();for(let S=0;S<h;S++){let w=S*1.9+1.2,M=Math.min(w|0,r.length-2),_=S/(h-1);v.copy(r[M]).lerp(r[M+1],w%1),m.copy(r[Math.max(M-2,0)]).sub(r[Math.min(M+3,r.length-1)]).normalize(),g.crossVectors(p,m).normalize(),y.crossVectors(m,g),p.copy(y);let x=Je(.02,.3,_)*.55*s,b=this.t*6-S*.27;v.addScaledVector(g,Math.sin(b)*x).addScaledVector(y,Math.cos(b*.83)*x*.75);let P=s*(_<.12?ot(.25,.33,_/.12):ot(.33,.03,((_-.12)/.88)**1.25));for(let N=0;N<=u;N++){let L=N/u*Or*2-Or/2,z=Math.cos(L),$=Math.sin(L),K=(S*(u+1)+N)*3,q=g.x*z+y.x*$,nt=g.y*z+y.y*$,Y=g.z*z+y.z*$;this.bp[K]=v.x+q*P,this.bp[K+1]=v.y+nt*P,this.bp[K+2]=v.z+Y*P,this.bn[K]=q,this.bn[K+1]=nt,this.bn[K+2]=Y}let R=(h*(u+1)+S*2)*3,k=P+s*(.36*Math.sin(Math.min(1,_*5)*Or/2)*(1-_*.7));this.bp.set([v.x+y.x*P*.8,v.y+y.y*P*.8,v.z+y.z*P*.8,v.x+y.x*k-m.x*.14*s,v.y+y.y*k-m.y*.14*s,v.z+y.z*k-m.z*.14*s],R),this.bn.set([g.x,g.y,g.z,g.x,g.y,g.z],R),this.fire&&t>0&&je()<t*1.1&&Re("ember",v,{n:1,col:this.u.uB.value,spd:2,size:.12*s,r:P*2})}this.bodyGeo.attributes.position.needsUpdate=this.bodyGeo.attributes.normal.needsUpdate=!0,this.wh.forEach((S,w)=>{let M=w?1:-1;for(let _=0;_<16;_++){let x=_/15;S.pts[_].set(M*(.14+x*.85+Math.sin(this.t*6-_*.45)*.16*x),-.02+Math.sin(this.t*7.4-_*.5)*.3*x+x*.15,.98-x*2.1).applyQuaternion(this.qh).multiplyScalar(s).add(i)}S.on=!0,S.a=1,S.w=.035*s,S.update(t)}),this.fire&&je()<t*40&&Re("ember",D2.copy(i).addScaledVector(a,s*.9),{n:2,col:this.u.uB.value,spd:4,dir:a,size:.12*s})}dispose(){ui.remove(this.group),this.wh.forEach(t=>t.dispose()),this.group.traverse(t=>{t.geometry?.dispose(),t.material?.dispose()})}},U1=class{constructor(){this.pos=V(0,12,-40),this.scale=10,this.u={uM:{value:null},uC:{value:new Gt("#ffffff")},uE:{value:0}},this.mesh=new Jt(new Di(2,2),new ae({...ba,uniforms:this.u,vertexShader:"varying vec2 vUv; void main(){vUv=uv;vec4 v=viewMatrix*vec4(modelMatrix[3].xyz,1.);v.xy+=position.xy*length(modelMatrix[0].xyz)*2.;gl_Position=projectionMatrix*v;}",fragmentShader:"uniform sampler2D uM; uniform vec3 uC; uniform float uE; varying vec2 vUv; void main(){vec2 p=(vUv-.5)*4.;float r=length(p);float d=1.-smoothstep(.985,1.,r);float l=texture2D(uM,p*.47+.5).r;vec3 c=mix(uC*.34,mix(uC,vec3(1.),.45),smoothstep(.2,1.,l))*d;float h=exp(-max(r-1.,0.)*3.2)*smoothstep(2.,1.2,r)*(1.-d)*.7;c=mix(c,vec3(.02,.01,.03),uE*d);c+=uC*h*(1.+uE*.8);gl_FragColor=vec4(c,d);}"})),this.mesh.renderOrder=-800,this.mesh.frustumCulled=!1,this.mesh.visible=!1,ui.add(this.mesh)}get visible(){return this.mesh.visible}set visible(t){t&&!this.u.uM.value&&(this.u.uM.value=D1()),this.mesh.visible=t}get col(){return this.u.uC.value}set col(t){this.u.uC.value.copy(Vi(t))}set eclipse(t){this.u.uE.value=t}update(){this.mesh.position.copy(this.pos),this.mesh.scale.setScalar(this.scale?.x??this.scale)}},En=new U1});function V1(e){e=bo(e.id||e);let t=yr.indexOf(e.district),i=is.map(r=>r.id).filter(r=>r!==e.district.boss),n=t*3+e.district.nodes.findIndex(r=>r.id===e.id)*2,s=e.boss||e.size>2?[e.district.boss]:[];for(let r=0;s.length<e.size&&r<20;r++){let a=i[(n+r)%i.length];!s.includes(a)&&!(a==="ryuga"&&t<3)&&s.push(a)}return s}function W2(){return Ct.bag.length||(Ct.bag=Ph.map(t=>t.id).filter(t=>!Ct.tasks.some(i=>i.id===t)).map(t=>[Math.random(),t]).sort((t,i)=>t[0]-i[0]).map(t=>t[1])),{id:Ct.bag.pop(),k:0}}function q2(){let e=z1(hp,null);if(Ct=e&&typeof e=="object"?{...B2(),...e,v:G2}:B2(),!e){let t=z1("dunk.wins",null),i=z1("dunk.hero",null);if(t||i){let n=Object.values(t||{}).filter(Array.isArray);Ct.own.push("kage"),n.some(s=>s.includes("ryuga"))&&Ct.own.push("ryuga"),Ct.wins=n.reduce((s,r)=>s+r.length,0),Ct.plays=Ct.wins,Ct.coins=Math.min(800,Ct.wins*80),typeof i=="string"&&$e(i)&&(Ct.hero=i)}Ct.tasks=[{id:"dunk6",k:0},{id:"team",k:0},{id:"win2",k:0}],wa()}for(Ct.tasks=Ct.tasks.filter(t=>Ph.some(i=>i.id===t.id)),Ct.bag=Ct.bag.filter(t=>Ph.some(i=>i.id===t));Ct.tasks.length<3;)Ct.tasks.push(W2());mt.owned(Ct.hero)||(Ct.hero="ren")}var hp,G2,cp,H1,p5,m5,z1,Ih,g5,v5,x5,y5,_5,Ah,B1,lp,Hl,Gl,M5,fi,Rh,yr,Ch,bo,V2,G1,An,Ph,Ct,B2,wa,H2,mt,Lh=Mi(()=>{ro();hp="dunk.save",G2=2,cp=(e,t,i)=>e<t?t:e>i?i:e,H1={},p5=e=>{try{return localStorage.getItem(e)}catch{return H1[e]??null}},m5=(e,t)=>{try{localStorage.setItem(e,t)}catch{H1[e]=t}},z1=(e,t)=>{try{return JSON.parse(p5(e))??t}catch{return t}},Ih=[{id:"shot",name:"\u0411\u0440\u043E\u0441\u043E\u043A"},{id:"dunk",name:"\u0414\u0430\u043D\u043A"},{id:"spd",name:"\u0421\u043A\u043E\u0440\u043E\u0441\u0442\u044C"},{id:"def",name:"\u0417\u0430\u0449\u0438\u0442\u0430"},{id:"dash",name:"\u0420\u044B\u0432\u043E\u043A"}],g5=5,v5=[80,150,260,420,640],x5=[1,2,4,6,9],y5={shot:.05,dunk:.05,spd:.045,def:.055,dash:.2},_5={ren:0,yuki:0,kai:0,kage:450,ryuga:3600},Ah=e=>$e(e)?.price??_5[e]??1500,B1=20,lp=e=>90+e*55,Hl=[{id:"classic",name:"\u041A\u043B\u0430\u0441\u0441\u0438\u043A\u0430",price:0,col:"#e0702a",seam:"#1d0f0a"},{id:"street",name:"\u0410\u0441\u0444\u0430\u043B\u044C\u0442",price:180,col:"#3a3d48",seam:"#f2f4ff"},{id:"duo",name:"\u041A\u0440\u0430\u0441\u043D\u043E-\u0431\u0435\u043B\u044B\u0439",price:260,col:"#e3261b",col2:"#ffffff",seam:"#14090a"},{id:"ice",name:"\u041B\u0451\u0434",price:380,col:"#8fdcff",col2:"#e9fbff",seam:"#0f3f80"},{id:"acid",name:"\u041A\u0438\u0441\u043B\u043E\u0442\u0430",price:520,col:"#c6ff1a",seam:"#16240a",glow:.35},{id:"galaxy",name:"\u041A\u043E\u0441\u043C\u043E\u0441",price:800,col:"#2a1470",col2:"#7a3fe0",seam:"#e8d8ff",glow:.4},{id:"gold",name:"\u0417\u043E\u043B\u043E\u0442\u043E",price:1400,col:"#ffc31f",col2:"#fff0a8",seam:"#5a2c00",glow:.5},{id:"demon",name:"\u0414\u0435\u043C\u043E\u043D",price:2200,col:"#14060a",col2:"#2a0710",seam:"#ff1744",glow:.7}],Gl=[{id:"own",name:"\u0421\u0432\u043E\u0439 \u0446\u0432\u0435\u0442",price:0,a:null,b:null},{id:"fire",name:"\u041F\u043B\u0430\u043C\u044F",price:240,a:"#fff0a0",b:"#ff4a1c"},{id:"frost",name:"\u041C\u043E\u0440\u043E\u0437",price:240,a:"#ffffff",b:"#38b6ff"},{id:"volt",name:"\u0420\u0430\u0437\u0440\u044F\u0434",price:420,a:"#ffffff",b:"#ffe014"},{id:"toxic",name:"\u042F\u0434",price:420,a:"#eaffb0",b:"#4fd01a"},{id:"ink",name:"\u0422\u0443\u0448\u044C",price:700,a:"#0b0709",b:"#0b0709"},{id:"sakura",name:"\u0421\u0430\u043A\u0443\u0440\u0430",price:900,a:"#ffffff",b:"#ff7ab8"},{id:"royal",name:"\u041A\u043E\u0440\u043E\u043D\u0430",price:1600,a:"#fff3b0",b:"#ffb400"}],M5={ball:Hl,trail:Gl},fi={dunk:e=>({st:"dunk",n:e,text:`\u0414\u0430\u043D\u043A\u0438: ${e}`}),three:e=>({st:"three",n:e,text:`\u0422\u0440\u0451\u0445\u043E\u0447\u043A\u043E\u0432\u044B\u0435: ${e}`}),ankle:e=>({st:"ankle",n:e,text:`\u0421\u043B\u043E\u043C\u0430\u043D\u043D\u044B\u0435 \u0449\u0438\u043A\u043E\u043B\u043E\u0442\u043A\u0438: ${e}`}),block:e=>({st:"block",n:e,text:`\u0411\u043B\u043E\u043A\u0438: ${e}`}),steal:e=>({st:"steal",n:e,text:`\u041E\u0442\u0431\u043E\u0440\u044B: ${e}`}),pass:e=>({st:"pass",n:e,text:`\u0413\u043E\u043B\u0435\u0432\u044B\u0435 \u043F\u0430\u0441\u044B: ${e}`}),alley:e=>({st:"alley",n:e,text:`\u0410\u043B\u043B\u0435\u0439-\u0443\u043F\u044B: ${e}`}),perfect:e=>({st:"perfect",n:e,text:`\u0418\u0434\u0435\u0430\u043B\u044C\u043D\u044B\u0435 \u0431\u0440\u043E\u0441\u043A\u0438: ${e}`}),ult:e=>({st:"ult",n:e,text:`\u0423\u043B\u044C\u0442\u044B: ${e}`}),pblock:e=>({st:"pblock",n:e,text:`\u0411\u043B\u043E\u043A\u0438 \u0442\u043E\u0447\u043D\u043E \u0432 \u0446\u0435\u043B\u044C: ${e}`})},Rh=(e,t,i,n,s,r)=>({id:e,name:t,court:i,boss:n,nodes:[1,2,3,5,1].map((a,o)=>({id:`${e}-${o+1}`,size:a,boss:o===4,diff:cp(s+o*.045+(o===4?.04:0),0,1),target:a===5||o===4&&e==="temple"?15:11,goal:r[o]}))}),yr=[Rh("park","\u041F\u0430\u0440\u043A","kai","kai",.04,[fi.dunk(2),fi.pass(1),fi.three(1),fi.pass(2),fi.ankle(2)]),Rh("roof","\u041A\u0440\u044B\u0448\u0438","ren","ren",.24,[fi.ankle(2),fi.pass(2),fi.block(1),fi.alley(1),fi.dunk(3)]),Rh("north","\u0421\u0435\u0432\u0435\u0440","yuki","yuki",.42,[fi.three(2),fi.steal(2),fi.perfect(2),fi.pass(3),fi.three(2)]),Rh("neon","\u041D\u0435\u043E\u043D","kage","kage",.6,[fi.steal(2),fi.alley(1),fi.block(2),fi.dunk(2),fi.ankle(3)]),Rh("temple","\u0425\u0440\u0430\u043C","ryuga","ryuga",.78,[fi.perfect(3),fi.pblock(1),fi.alley(1),fi.pass(4),fi.ult(1)])],Ch=yr.flatMap(e=>e.nodes.map(t=>({...t,district:e}))),bo=e=>Ch.find(t=>t.id===e),V2=4,G1=e=>["\u041F\u043E\u0431\u0435\u0434\u0430",`\u041E\u0442\u0440\u044B\u0432 ${V2} \u043E\u0447\u043A\u0430 \u0438 \u0431\u043E\u043B\u044C\u0448\u0435`,e.goal.text];An=(e,t,i,n,s)=>({id:e,st:t,n:i,text:n,coins:s}),Ph=[An("win2","win",2,"\u0412\u044B\u0438\u0433\u0440\u0430\u0439 2 \u043C\u0430\u0442\u0447\u0430",120),An("team","team",2,"\u0421\u044B\u0433\u0440\u0430\u0439 2 \u043A\u043E\u043C\u0430\u043D\u0434\u043D\u044B\u0445 \u043C\u0430\u0442\u0447\u0430",110),An("five","five",1,"\u0421\u044B\u0433\u0440\u0430\u0439 \u043C\u0430\u0442\u0447 5\u04455",120),An("dunk6","dunk",6,"\u0417\u0430\u0431\u0435\u0439 6 \u0434\u0430\u043D\u043A\u043E\u0432",110),An("three4","three",4,"\u0417\u0430\u0431\u0435\u0439 4 \u0442\u0440\u0451\u0445\u043E\u0447\u043A\u043E\u0432\u044B\u0445",120),An("ankle5","ankle",5,"\u0423\u0440\u043E\u043D\u0438 \u0441\u043E\u043F\u0435\u0440\u043D\u0438\u043A\u0430 5 \u0440\u0430\u0437",120),An("block4","block",4,"\u041F\u043E\u0441\u0442\u0430\u0432\u044C 4 \u0431\u043B\u043E\u043A\u0430",130),An("pblock2","pblock",2,"\u041F\u043E\u0441\u0442\u0430\u0432\u044C 2 \u0431\u043B\u043E\u043A\u0430 \u0442\u043E\u0447\u043D\u043E \u0432 \u0446\u0435\u043B\u044C",140),An("steal4","steal",4,"\u041E\u0442\u0431\u0435\u0440\u0438 \u043C\u044F\u0447 4 \u0440\u0430\u0437\u0430",110),An("pass5","pass",5,"\u041E\u0442\u0434\u0430\u0439 5 \u0433\u043E\u043B\u0435\u0432\u044B\u0445 \u043F\u0430\u0441\u043E\u0432",130),An("alley2","alley",2,"\u0417\u0430\u0432\u0435\u0440\u0448\u0438 2 \u0430\u043B\u043B\u0435\u0439-\u0443\u043F\u0430",150),An("perf6","perfect",6,"\u041F\u043E\u043F\u0430\u0434\u0438 6 \u0440\u0430\u0437 \u0432 \u0438\u0434\u0435\u0430\u043B\u044C\u043D\u044B\u0439 \u0442\u0430\u0439\u043C\u0438\u043D\u0433",120),An("ult3","ult",3,"\u0412\u044B\u043F\u0443\u0441\u0442\u0438 3 \u0443\u043B\u044C\u0442\u044B",130),An("style","style",3e3,"\u041D\u0430\u0431\u0435\u0440\u0438 3000 \u043E\u0447\u043A\u043E\u0432 \u0441\u0442\u0438\u043B\u044F",130),An("pts30","pts",30,"\u041D\u0430\u0431\u0435\u0440\u0438 30 \u043E\u0447\u043A\u043E\u0432",110),An("dash15","dash",15,"\u0421\u0434\u0435\u043B\u0430\u0439 15 \u0440\u044B\u0432\u043A\u043E\u0432",100)],Ct=null,B2=()=>({v:G2,coins:0,own:[],up:{},xp:{},cosOwn:["classic","own"],ball:"classic",trail:"own",stars:{},tasks:[],bag:[],plays:0,wins:0,streak:0,best:0,hero:"ren",earned:0});wa=()=>m5(hp,JSON.stringify(Ct)),H2=e=>{let t=1;for(;t<B1&&e>=lp(t);)e-=lp(t),t++;return{level:t,k:t>=B1?1:e/lp(t),left:t>=B1?0:lp(t)-e}},mt={get coins(){return Ct.coins},get hero(){return Ct.hero},set hero(e){this.owned(e)&&(Ct.hero=e,wa())},get plays(){return Ct.plays},get wins(){return Ct.wins},get streak(){return Ct.streak},owned(e){return Ah(e)===0||Ct.own.includes(e)},price:Ah,buy(e){let t=Ah(e);return this.owned(e)||Ct.coins<t?!1:(Ct.coins-=t,Ct.own.push(e),wa(),!0)},level(e){return H2(Ct.xp[e]||0).level},xp(e){return H2(Ct.xp[e]||0)},ups(e){return{shot:0,dunk:0,spd:0,def:0,dash:0,...Ct.up[e]}},upInfo(e,t){let i=this.ups(e)[t];if(i>=g5)return{n:i,max:!0};let n=v5[i],s=x5[i];return{n:i,cost:n,level:s,lvlOk:this.level(e)>=s,ok:this.owned(e)&&Ct.coins>=n&&this.level(e)>=s}},up(e,t){let i=this.upInfo(e,t);return i.ok?(Ct.coins-=i.cost,(Ct.up[e]||={})[t]=i.n+1,wa(),!0):!1},stats(e){let t=$e(e)?.st||{},i=this.ups(e),n={shot:.6,dunk:.6,spd:.7,def:((t.spd??.7)+(t.dunk??.7))/2*.9,dash:0,...t},s={};for(let{id:r}of Ih)s[r]=cp((r==="dash"?0:n[r])+i[r]*y5[r],0,1.3);return s},base(e){let t=$e(e)?.st||{};return{def:((t.spd??.7)+(t.dunk??.7))/2*.9,...t}},cos(){return{ball:Hl.find(e=>e.id===Ct.ball)||Hl[0],trail:Gl.find(e=>e.id===Ct.trail)||Gl[0]}},cosOwned(e){return Ct.cosOwn.includes(e)},cosTake(e,t){let i=M5[e].find(n=>n.id===t);if(!i)return!1;if(!this.cosOwned(t)){if(Ct.coins<i.price)return!1;Ct.coins-=i.price,Ct.cosOwn.push(t)}return Ct[e]=t,wa(),!0},stars(e){return(Ct.stars[e]||0).toString(2).replace(/0/g,"").length},starBits(e){return Ct.stars[e]||0},districtStars(e){return e.nodes.reduce((t,i)=>t+this.stars(i.id),0)},allStars(){return Ch.reduce((e,t)=>e+this.stars(t.id),0)},open(e){let t=Ch.findIndex(i=>i.id===e);return t<=0||(Ct.stars[Ch[t-1].id]||0)>0},next(){return Ch.find(e=>!Ct.stars[e.id])||null},tasks(){return Ct.tasks.map((e,t)=>{let i=Ph.find(n=>n.id===e.id);return{i:t,id:i.id,text:i.text,n:i.n,k:Math.min(e.k,i.n),coins:i.coins,done:e.k>=i.n}})},claim(e){let t=this.tasks()[e];return t?.done?(Ct.coins+=t.coins,Ct.earned+=t.coins,Ct.tasks[e]=W2(),wa(),t.coins):0},ready(){return this.tasks().filter(e=>e.done).length},end({cfg:e={},win:t=!1,score:i=[0,0],hero:n=Ct.hero,st:s={},style:r=0}={}){let a=M=>Math.max(0,Number(s[M])||0),o=e.size||1,l=cp(e.diff??.3,0,1),c=cp((e.target||11)/11,1,1.7),f=[],d=(M,_)=>{_=Math.round(_),_>0&&f.push({label:M,value:_})};Ct.plays++,t?(Ct.wins++,Ct.streak++,Ct.best=Math.max(Ct.best,Ct.streak)):Ct.streak=0,d(t?"\u041F\u043E\u0431\u0435\u0434\u0430":"\u041C\u0430\u0442\u0447 \u0441\u044B\u0433\u0440\u0430\u043D",(t?90:40)*c*(1+(o-1)*.06)),d("\u0421\u043B\u043E\u0436\u043D\u043E\u0441\u0442\u044C",t?70*l*c:20*l),d("\u0418\u0433\u0440\u0430",Math.min(70,a("dunk")*3+a("three")*4+a("ankle")*3+a("block")*4+a("pblock")*6+a("steal")*3+a("pass")*3+a("alley")*6+a("ult")*4)),d("\u0421\u0442\u0438\u043B\u044C",Math.min(60,r/50)),s.mvp&&d("\u041B\u0443\u0447\u0448\u0438\u0439 \u0438\u0433\u0440\u043E\u043A",20),t&&Ct.streak>1&&d("\u0421\u0435\u0440\u0438\u044F \u043F\u043E\u0431\u0435\u0434: "+Ct.streak,Math.min(5,Ct.streak-1)*10);let h=null,u=e.career&&bo(e.career);if(u){let M=Ct.stars[u.id]||0,_=t?1|(i[0]-i[1]>=V2?2:0)|(a(u.goal.st)>=u.goal.n?4:0):0,x=M|_,b=[1,2,4].filter(P=>x&P&&!(M&P)).length;x&&(Ct.stars[u.id]=x),h={got:[1,2,4].map(P=>!!(_&P)),all:[1,2,4].map(P=>!!(x&P)),fresh:b},d("\u041D\u043E\u0432\u044B\u0435 \u0437\u0432\u0451\u0437\u0434\u044B",b*(u.boss?60:35)),u.boss&&_&&!M&&d("\u0411\u043E\u0441\u0441 \u043F\u043E\u0432\u0435\u0440\u0436\u0435\u043D",150+yr.indexOf(u.district)*100)}let p=[];for(let M of Ct.tasks){let _=Ph.find(P=>P.id===M.id),x=_.st==="win"?+t:_.st==="team"?+(o>1):_.st==="five"?+(o===5):_.st==="style"?r:a(_.st),b=M.k;M.k=Math.min(_.n,M.k+x),M.k!==b&&p.push({text:_.text,k:M.k,n:_.n,done:M.k>=_.n,coins:_.coins})}let v=f.reduce((M,_)=>M+_.value,0),m=this.xp(n),g=Math.round((t?60:32)*c+Math.min(60,a("pts")*2+a("block")*4+a("steal")*3+a("pass")*4));Ct.xp[n]=(Ct.xp[n]||0)+g;let y=this.xp(n),S=is.filter(M=>!this.owned(M.id)&&Ah(M.id)<=Ct.coins).map(M=>M.id);Ct.coins+=v,Ct.earned+=v,wa();let w=is.filter(M=>!this.owned(M.id)&&Ah(M.id)<=Ct.coins&&!S.includes(M.id)).map(M=>M.id);return{coins:v,parts:f,xp:g,before:m,after:y,up:y.level>m.level?y.level:0,tasks:p,stars:h,unlocked:w}},reset(){Ct=null;try{localStorage.removeItem(hp),localStorage.removeItem("dunk.wins"),localStorage.removeItem("dunk.hero")}catch{delete H1[hp]}q2()},_set(e){Object.assign(Ct,e),wa()},get _save(){return Ct}};q2()});function ql(){js.set("pick",we)}function X2(e,t=[]){let i=(we.me[e]||[]).filter((n,s,r)=>$e(n)&&r.indexOf(n)===s&&(!s||!t.includes(n)));if(!i.length||!mt.owned(i[0])){let n=mt.hero,s=i.indexOf(n);s>=0&&i.splice(s,1),i.unshift(n)}for(let n of[..._r.filter(s=>mt.owned(s)),..._r])i.length<e&&!i.includes(n)&&!t.includes(n)&&i.push(n);return i.slice(0,e)}function S5(e,t){let i=(we.opp[e]||[]).filter((s,r,a)=>$e(s)&&a.indexOf(s)===r&&!t.includes(s)),n=_r.filter(s=>!t.includes(s)&&!i.includes(s)).map(s=>[Math.random()+(mt.plays<3&&b5[$e(s).rank]===2?1:0),s]).sort((s,r)=>s[0]-r[0]).map(s=>s[1]);for(;i.length<e;)i.push(n.shift());return i.slice(0,e)}function J1(){if(be){let n=V1(be);return{n:be.size,me:X2(be.size,n),opp:n}}let e=we.size,t=X2(e),i=S5(e,t);return we.me[e]=t,we.opp[e]=i,{n:e,me:t,opp:i}}function w5(){let{n:e,me:t,opp:i}=J1();return be?{size:e,me:t,opp:i,court:be.district.court,diff:be.diff,target:be.target,career:be.id,kits:null}:{size:e,me:t,opp:i,court:we.court,diff:Nh[we.diff][1],target:we.target,career:null,kits:null}}function Y2(e){mt.hero=e;for(let t of K1){let i=we.me[t];if(i){let n=i.indexOf(e);n>0&&(i[n]=i[0]),i[0]=e}}ql()}function T5(){let e=w5();mt.hero=e.me[0],Z1=e.career?"career":"home",ql(),!e.career&&!we.pin&&(we.opp={}),Ne("go"),ai("play",e)}function xi(e){let t=$e(Ce==="fighters"||Ce==="reveal"?ri:mt.hero),i=kt(".scroll",sn)?.scrollTop||0;$l(sn,Ce==="career"&&be?.boss?$e(be.district.boss):t),sn.dataset.p=Ce,sn.innerHTML=`<div class="pg pg-${Ce}${j1[Ce]?"":" full"}">${E5[Ce]()}</div>`,e?bs(sn.firstChild,"in"):kt(".scroll",sn)&&(kt(".scroll",sn).scrollTop=i),cancelAnimationFrame(X1),Ce==="shop"&&I5(),C5(),Q1(Ce==="home")}function Fh(e=0,t){let i=Ce==="fighters"||Ce==="reveal"?ri:mt.hero,n=i+mt.owned(i);!j1[Ce]||n===gp&&!t||(gp=n,ai("show",i,{locked:!mt.owned(i),dir:e}))}function Ea(e,t=0){e!=="settings"&&(mp=0),e!=="play"&&(Wi=null),e==="home"&&(be=null),Ce=e,xi(!0),ai("stage",j1[e]||"none"),Fh(t)}function Q2(){we={size:1,me:{},opp:{},court:"kai",diff:0,target:11,pin:!1,...js.get("pick",{})},K1.includes(we.size)||(we.size=1),pp[we.court]||(we.court="kai"),Nh[we.diff]||(we.diff=0),$1.includes(we.target)||(we.target=11)}function C5(){let e=kt(".swipe",sn);if(!e)return;let t=null;e.addEventListener("pointerdown",i=>{t=i.clientX;try{e.setPointerCapture(i.pointerId)}catch{}}),e.addEventListener("pointermove",i=>{if(t===null)return;let n=i.clientX-t;ai("drag",n),Math.abs(n)>56&&(t=null,ai("drag",0),Y1(n<0?1:-1))});for(let i of["pointerup","pointercancel"])e.addEventListener(i,()=>{t=null,ai("drag",0)})}function Y1(e){if(Ce==="home"){let t=_r.filter(i=>mt.owned(i));ri=t[(t.indexOf(mt.hero)+e+t.length)%t.length],Ne("swap"),Aa.use(),Fh(e)}else Ce==="fighters"&&(ri=_r[(_r.indexOf(ri)+e+_r.length)%_r.length],Ne("swap"),xi(),Fh(e))}function K2(e,t,i,n,s,r=0){e.save(),s.glow&&(e.shadowColor=s.seam,e.shadowBlur=n*s.glow),e.beginPath(),e.arc(t,i,n,0,7),e.fillStyle=s.col,e.fill(),e.shadowBlur=0,e.clip(),e.translate(t,i),e.rotate(r),s.col2&&(e.fillStyle=s.col2,e.beginPath(),e.ellipse(-n*1.05,0,n*.82,n*1.3,0,0,7),e.fill(),e.beginPath(),e.ellipse(n*1.05,0,n*.82,n*1.3,0,0,7),e.fill()),e.strokeStyle=s.seam,e.lineWidth=Math.max(1.6,n*.075),e.beginPath(),e.moveTo(-n,0),e.lineTo(n,0),e.moveTo(0,-n),e.lineTo(0,n),e.stroke();for(let a of[-1,1])e.beginPath(),e.ellipse(a*n*1.05,0,n*.82,n*1.3,0,0,7),e.stroke();e.rotate(-r),e.fillStyle="rgba(11,7,9,.3)",e.beginPath(),e.arc(0,0,n*1.6,0,7),e.arc(-n*.22,-n*.24,n*1.02,0,7,!0),e.fill(),e.fillStyle="rgba(255,255,255,.75)",e.beginPath(),e.ellipse(-n*.42,-n*.5,n*.2,n*.12,-.7,0,7),e.fill(),e.restore(),e.strokeStyle="#0b0709",e.lineWidth=Math.max(2.5,n*.07),e.beginPath(),e.arc(t,i,n,0,7),e.stroke()}function Z2(e,t,i,n){let[s,r]=P5(i);for(let[a,o]of[[1.16,"#0b0709"],[1,r],[.5,s]]){e.fillStyle=o,e.beginPath();let l=[],c=[];t.forEach((f,d)=>{let h=t[Math.min(d+1,t.length-1)],u=t[Math.max(0,d-1)],p=h[0]-u[0],v=h[1]-u[1],m=Math.hypot(p,v)||1,g=n*a*(d/(t.length-1))**.8;l.push([f[0]-v/m*g,f[1]+p/m*g]),c.unshift([f[0]+v/m*g,f[1]-p/m*g])}),[...l,...c].forEach((f,d)=>d?e.lineTo(...f):e.moveTo(...f)),e.fill()}}function I5(){let e=mt.cos(),t=Js==="ball"?Hl:Gl,i=t.find(u=>u.id===Wl)||t[0],n=Js==="ball"?i:e.ball,s=Js==="trail"?i:e.trail;for(let u of sn.querySelectorAll(".sw canvas")){let[p,v,m]=J2(u),g=t.find(S=>S.id===u.dataset.i),y=Math.min(v,m)*.4;Js==="ball"?K2(p,v/2,m/2,y,g,.4):Z2(p,Array.from({length:14},(S,w)=>[v*(.1+w/13*.74),m*(.74-Math.sin(w/13*2.4)*.46)]),g,y*.5)}let r=kt(".sh-v canvas",sn),[a,o,l]=J2(r),c=Math.min(o,l)*.17,f=performance.now(),d=u=>[o*(.5+Math.sin(u*1.7)*.27),l*(.76-Math.abs(Math.sin(u*2.6))*.42)],h=u=>{if(Ce!=="shop"||!r.isConnected||!sn.classList.contains("show"))return;let p=(u-f)/1e3+.5;a.clearRect(0,0,o,l),a.fillStyle="rgba(11,7,9,.9)";let v=d(p);a.beginPath(),a.ellipse(v[0],l*.76+c+5,c*(.5+.5*v[1]/l),c*.13,0,0,7),a.fill(),Z2(a,Array.from({length:22},(m,g)=>d(p-(21-g)*.03)),s,c*.9),K2(a,v[0],v[1],c,n,p*3),X1=requestAnimationFrame(h)};X1=requestAnimationFrame(h)}function t_(e,{cfg:t={},win:i=!0,score:n=[0,0],stats:s=[],reward:r=null,edit:a=!0,hero:o}){cancelAnimationFrame(q1);let l=t.me||[o||mt.hero],c=$e(o||l[0]),f=r||{coins:0,parts:[],tasks:[]},d=t.career&&bo(t.career);$l(e,c),e.classList.toggle("lose",!i);let h=0,u=()=>`style="--d:${(.25+h++*.16).toFixed(2)}s"`,p=f.parts.slice(0,8),v=f.after&&f.before;e.innerHTML=`<div class="rs-k" aria-hidden="true">${i?"\u52DD":"\u6557"}</div><div class="rs"><div class="rs-h"><h2>${i?"\u041F\u043E\u0431\u0435\u0434\u0430":"\u041F\u043E\u0440\u0430\u0436\u0435\u043D\u0438\u0435"}</h2><p><b>${n[0]}</b>:<b>${n[1]}</b></p></div>
  <div class="rs-r">${d?`<p class="rs-g" aria-label="\u0417\u0432\u0451\u0437\u0434\u044B">${G1(d).map((M,_)=>`<span ${u()}>${kh(f.stars?.all[_])}<small>${M.replace(" \u043E\u0447\u043A\u0430 \u0438 \u0431\u043E\u043B\u044C\u0448\u0435","")}</small></span>`).join("")}</p>`:`<p class="rs-q">${s.filter(M=>M.value&&M.value!=="0").slice(0,6).map(M=>`<span>${M.label} <b>${M.value}</b></span>`).join("")}</p>`}<p class="rs-m">${xp}<b>0</b></p></div>
  <dl class="rs-c">${p.map(M=>`<div ${u()}><dt>${M.label}</dt><dd>${M.value}</dd></div>`).join("")}</dl>
  ${v?`<div class="xp" ${u()}><span>${c.name}, \u0443\u0440\u043E\u0432\u0435\u043D\u044C ${f.after.level}</span>${dp(f.after.k)}${f.up?"<strong>\u041D\u043E\u0432\u044B\u0439 \u0443\u0440\u043E\u0432\u0435\u043D\u044C</strong>":`<small>\u043E\u043F\u044B\u0442 ${f.xp}</small>`}</div>`:""}
  <p class="rs-x" ${u()}>${f.unlocked?.length?`\u0425\u0432\u0430\u0442\u0430\u0435\u0442 \u043D\u0430 \u0431\u043E\u0439\u0446\u0430: ${f.unlocked.map(M=>$e(M).name).join(", ")}`:f.tasks?.some(M=>M.done)?"\u0417\u0430\u0434\u0430\u043D\u0438\u0435 \u0432\u044B\u043F\u043E\u043B\u043D\u0435\u043D\u043E, \u0437\u0430\u0431\u0435\u0440\u0438 \u043D\u0430\u0433\u0440\u0430\u0434\u0443 \u0432 \u043C\u0435\u043D\u044E":f.tasks?.length?`${f.tasks[0].text}: ${ws(f.tasks[0].k)} \u0438\u0437 ${ws(f.tasks[0].n)}`:""}</p>
  <div class="rs-b">${f.unlocked?.length?`<button class="go2 y" data-do="toFighter:${f.unlocked[0]}">\u041A \u0431\u043E\u0439\u0446\u0443</button>`:'<button class="go2" data-do="toMenu">\u0414\u0430\u043B\u044C\u0448\u0435</button>'}<button class="go2 l" data-a="rematch">${i?"\u0415\u0449\u0451 \u0440\u0430\u0437":"\u0420\u0435\u0432\u0430\u043D\u0448"}</button>${a?'<button class="go2 w" data-a="edit">\u042D\u0434\u0438\u0442</button>':""}</div></div>`;let m=kt(".rs-m b",e),g=performance.now(),y=500+p.length*160,S=0;qi(m,ws(f.coins)),m.parentNode.style.minWidth=m.parentNode.offsetWidth+"px",qi(m,"0");let w=M=>{if(!e.classList.contains("show")){qi(m,ws(f.coins));return}let _=Vn((M-g-250)/y,0,1),x=Math.round(f.coins*_);qi(m,ws(x)),x&&M-S>90&&_<1&&(S=M,Ne("tick2")),_<1?q1=requestAnimationFrame(w):(f.coins&&Ne("coin"),bs(m.parentNode),f.up&&Ne("levelup"))};q1=requestAnimationFrame(w),f.stars?.got.forEach((M,_)=>M&&setTimeout(()=>e.classList.contains("show")&&Ne("star"),250+_*160))}var pp,up,Nh,$1,K1,b5,_r,ws,xp,kh,Vl,So,sn,Ce,ri,Wi,be,wo,Js,Wl,fp,To,mp,X1,we,Z1,gp,Uh,$2,Dh,Ne,Ta,j2,W1,dp,E5,A5,j1,Aa,R5,P5,J2,q1,Vr,e_=Mi(()=>{ro();Lh();Xl();pp={kai:"\u041F\u0430\u0440\u043A",ren:"\u041A\u0440\u044B\u0448\u0438",yuki:"\u0421\u0435\u0432\u0435\u0440",kage:"\u041D\u0435\u043E\u043D",ryuga:"\u0425\u0440\u0430\u043C"},up=Object.keys(pp),Nh=[["\u041B\u0435\u0433\u043A\u043E",.12],["\u041D\u043E\u0440\u043C\u0430",.4],["\u0416\u0451\u0441\u0442\u043A\u043E",.68],["\u0411\u0435\u0437\u0443\u043C\u0438\u0435",.95]],$1=[11,15,21],K1=[1,2,3,5],b5={R:0,S:1,SS:2},_r=is.map(e=>e.id),ws=e=>String(e).replace(/\B(?=(\d{3})+(?!\d))/g," "),xp='<svg class="coin" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10.500" fill="#0b0709"/><circle cx="12" cy="12" r="8.200" fill="#ffd400"/><path d="M12 6.500 15.200 12 12 17.500 8.800 12z" fill="#0b0709"/></svg>',kh=e=>`<svg class="star${e?" on":""}" viewBox="0 0 24 24" aria-hidden="true"><path d="m12 1.800 3.100 6.700 7.300.9-5.400 5 1.400 7.200L12 18l-6.400 3.600L7 14.400l-5.400-5 7.300-.9z"/></svg>`,Vl={crew:'<svg viewBox="0 0 24 24"><circle cx="8" cy="7" r="4"/><path d="M1 21c0-6 2-9 7-9s7 3 7 9zM16 3.500a4 4 0 0 1 0 7.500M17 13c4 0 6 3 6 8h-5"/></svg>',shop:'<svg viewBox="0 0 24 24"><path d="M3 8h18l-1.500 14h-15zM8 10V6a4 4 0 0 1 8 0v4" stroke="currentColor" stroke-width="2.400" fill="none"/><path d="M4 10h16l-1.200 11H5.200z"/></svg>',tasks:'<svg viewBox="0 0 24 24"><path d="M4 2h16v20H4zm3.500 6 2 2 3.500-3.500-1.300-1.300-2.200 2.200-.7-.7zM14 8h4v2h-4zm-6.500 8 2 2 3.500-3.500-1.300-1.300-2.200 2.200-.7-.7zM14 16h4v2h-4z" fill-rule="evenodd"/></svg>',gear:'<svg viewBox="0 0 24 24"><path fill-rule="evenodd" d="M10 1h4l.6 3 2.200 1 2.700-1.600 2.700 2.800-1.600 2.700.9 2.100 3 .7v3.800l-3 .7-.9 2.100 1.600 2.700-2.700 2.800-2.700-1.600-2.200 1-.6 3h-4l-.6-3-2.200-1-2.700 1.600L1.800 21l1.600-2.700-.9-2.100-3-.7v-3.800l3-.7.900-2.100L1.800 6.200l2.700-2.800L7.200 5l2.200-1zM12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z"/></svg>',back:'<svg viewBox="0 0 24 24"><path d="M17 2 5 12l12 10z"/></svg>',dice:'<svg viewBox="0 0 24 24"><path d="M3 7h4c5 0 5 10 10 10h3m0 0-3-3m3 3-3 3M3 17h4c1.500 0 2.500-1 3.300-2.300M13.500 9.500C14.300 8 15.400 7 17 7h3m0 0-3-3m3 3-3 3" fill="none" stroke="currentColor" stroke-width="2.600" stroke-linecap="round" stroke-linejoin="round"/></svg>'},Ce="home",ri="ren",Wi=null,be=null,wo=0,Js="ball",Wl="classic",fp=[],To=null,mp=0,X1=0,Z1="home",gp="",Uh=e=>`--ac:${vp(e)};--on:${yp(vp(e))}`,$2=(e,t="")=>{let i=$e(e);return`<i class="kt ${t}" style="${Uh(i)}">${i.kanji}</i>`},Dh=(e,t="")=>`<span class="pr ${t}">${xp}${ws(e)}</span>`,Ne=e=>ai("sfx",e);Ta=(e,t="")=>`<header class="tb"><button class="bk" data-do="back" aria-label="\u041D\u0430\u0437\u0430\u0434">${Vl.back}<b>${e}</b></button><div class="tb-m">${t}</div>${j2()}</header>`,j2=()=>`<button class="purse" data-do="go:shop" aria-label="\u041C\u043E\u043D\u0435\u0442\u044B: ${mt.coins}. \u041C\u0430\u0433\u0430\u0437\u0438\u043D">${xp}<b>${ws(mt.coins)}</b></button>`,W1=(e,t,i)=>`<div class="stp"><span>${t}</span><div><button data-do="${e}:-1" aria-label="${t}: \u043D\u0430\u0437\u0430\u0434">${Ss.prev}</button><b>${i}</b><button data-do="${e}:1" aria-label="${t}: \u0432\u043F\u0435\u0440\u0451\u0434">${Ss.next}</button></div></div>`,dp=(e,t="")=>`<span class="br ${t}"><i style="transform:scaleX(${Vn(e,0,1).toFixed(3)})"></i></span>`,E5={home(){let e=$e(mt.hero),t=mt.xp(e.id),i=mt.next(),n=mt.ready(),{n:s}={n:we.size},r=is.some(a=>!mt.owned(a.id)&&mt.price(a.id)<=mt.coins)||Ih.some(a=>mt.upInfo(e.id,a.id).ok);return`<div class="swipe"></div><div class="logo"><span class="lg-t">\u0414\u0430\u043D\u043A</span><span class="lg-jp" aria-hidden="true">\u30C0\u30F3\u30AF</span></div>
    <div class="hm-t">${j2()}<button class="ico" data-do="go:settings" aria-label="\u041D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0438">${Vl.gear}</button></div>
    <button class="me-p" data-do="fighter:${e.id}" aria-label="${e.name}, \u0443\u0440\u043E\u0432\u0435\u043D\u044C ${t.level}">${$2(e.id)}<span><b>${e.name}</b><small>\u0423\u0440\u043E\u0432\u0435\u043D\u044C ${t.level}</small>${dp(t.k)}</span></button>
    <nav class="hm"><button class="slab big" data-do="quick"><span><b>\u0418\u0433\u0440\u0430\u0442\u044C</b><small>${s}\u0445${s}, ${pp[we.court].toLowerCase()}</small></span></button>
    <button class="slab" data-do="career"><span><b>\u041A\u0430\u0440\u044C\u0435\u0440\u0430</b><small>${i?`${i.district.name}, ${i.boss?"\u0431\u043E\u0441\u0441":`${i.size}\u0445${i.size}`}`:"\u041F\u0440\u043E\u0439\u0434\u0435\u043D\u0430"}</small></span><em>${kh(!0)}${mt.allStars()}</em></button>
    <div class="slabs"><button class="slab sm${r?" dot":""}" data-do="fighter:${e.id}"><span>${Vl.crew}<b>\u0411\u043E\u0439\u0446\u044B</b></span></button><button class="slab sm" data-do="go:shop"><span>${Vl.shop}<b>\u041C\u0430\u0433\u0430\u0437\u0438\u043D</b></span></button><button class="slab sm${n?" dot":""}" data-do="go:tasks"><span>${Vl.tasks}<b>\u0417\u0430\u0434\u0430\u043D\u0438\u044F</b></span></button></div></nav>`},play(){let{n:e,me:t,opp:i}=J1(),n=(l,c,f)=>{let d=$e(l),h=f+c,u=!f&&!mt.owned(l),p=!be||!f;return`<button class="sl${Wi===h?" sel":""}" style="${Uh(d)}" ${p?`data-do="slot:${h}"`:"disabled"} aria-label="${f?"\u0421\u043E\u043F\u0435\u0440\u043D\u0438\u043A":c?"\u041D\u0430\u043F\u0430\u0440\u043D\u0438\u043A":"\u0422\u044B"}: ${d.name}"><i>${d.kanji}</i><b>${d.name}</b>${!f&&!c?"<u>\u0422\u044B</u>":u?`<u class="lk">${Ss.lock}</u>`:""}</button>`},s=be?`<b class="nd-t">${be.district.name}, ${e}\u0445${e}</b>`:`<div class="tabs" role="tablist">${K1.map(l=>`<button role="tab" aria-selected="${l===e}" data-do="size:${l}">${l}\u0445${l}</button>`).join("")}</div>`,r=Wi!==null&&Wi<5,a=[...t,...i],o=Wi!==null?`<div class="strip" role="group" aria-label="\u0412\u044B\u0431\u043E\u0440 \u0431\u043E\u0439\u0446\u0430">${is.map(l=>{let c=Wi===0&&!mt.owned(l.id)||be&&i.includes(l.id);return`<button class="fc${a[Wi]===l.id?" cur":""}${c?" no":""}" style="${Uh(l)}" data-do="put:${l.id}" ${c?"disabled":""} aria-label="${l.name}${c?", \u0437\u0430\u043A\u0440\u044B\u0442":""}"><i>${l.kanji}</i><b>${l.name}</b>${c?Ss.lock:""}</button>`}).join("")}</div>`:be?`<p class="nd-g">${be.goal.text}. \u041C\u0430\u0442\u0447 \u0434\u043E ${be.target}.</p>`:`<div class="opts">${W1("court","\u041F\u043B\u043E\u0449\u0430\u0434\u043A\u0430",pp[we.court])}${W1("diff","\u0421\u043E\u043F\u0435\u0440\u043D\u0438\u043A",Nh[we.diff][0])}${W1("target","\u0418\u0433\u0440\u0430\u0435\u043C \u0434\u043E",we.target)}</div>`;return`${Ta(be?"\u0421\u043E\u0441\u0442\u0430\u0432":"\u041C\u0430\u0442\u0447",s)}<div class="pl" data-n="${e}"><div class="tms"><div class="tmr">${t.map((l,c)=>n(l,c,0)).join("")}</div><strong class="vs" aria-hidden="true">VS</strong><div class="tmr op">${i.map((l,c)=>n(l,c,5)).join("")}</div></div>${o}
    <div class="pl-b"><p>${Wi===null?"\u041D\u0430\u0436\u043C\u0438 \u043D\u0430 \u0431\u043E\u0439\u0446\u0430, \u0447\u0442\u043E\u0431\u044B \u0437\u0430\u043C\u0435\u043D\u0438\u0442\u044C":r&&Wi?"\u0412 \u043D\u0430\u043F\u0430\u0440\u043D\u0438\u043A\u0438 \u043C\u043E\u0436\u043D\u043E \u0432\u0437\u044F\u0442\u044C \u0438 \u0437\u0430\u043A\u0440\u044B\u0442\u043E\u0433\u043E \u0431\u043E\u0439\u0446\u0430":r?"\u0417\u0430 \u044D\u0442\u043E\u0433\u043E \u0431\u043E\u0439\u0446\u0430 \u0438\u0433\u0440\u0430\u0435\u0448\u044C \u0442\u044B":"\u041A\u043E\u0433\u043E \u0432\u044B\u0441\u0442\u0430\u0432\u0438\u0442\u044C \u043F\u0440\u043E\u0442\u0438\u0432 \u0442\u0435\u0431\u044F"}</p>${Wi!==null?'<button class="go2 w" data-do="slot:">\u0413\u043E\u0442\u043E\u0432\u043E</button>':`${be?"":`<button class="ico2" data-do="dice" aria-label="\u0414\u0440\u0443\u0433\u0438\u0435 \u0441\u043E\u043F\u0435\u0440\u043D\u0438\u043A\u0438">${Vl.dice}</button>`}<button class="go2" data-do="start">\u0418\u0433\u0440\u0430\u0442\u044C</button>`}</div></div>`},career(){let e=yr[wo],t=be&&be.district===e?be:null,i=[[12,70],[30,34],[49,70],[67,34],[87,66]],n=i.map(a=>a.join(" ")).join(" L"),s=e.nodes.map((a,o)=>{let l=mt.open(a.id),c=mt.stars(a.id),f=$e(e.boss);return`<button class="nd${a.boss?" bs":""}${l?"":" no"}${t?.id===a.id?" sel":""}${l&&!c?" new":""}" style="left:${i[o][0]}%;top:${i[o][1]}%;${a.boss?Uh(f):""}" data-do="node:${a.id}" ${l?"":"disabled"} aria-label="${a.boss?"\u0411\u043E\u0441\u0441 "+f.name:`\u041C\u0430\u0442\u0447 ${a.size}\u0445${a.size}`}${l?`, \u0437\u0432\u0451\u0437\u0434 ${c} \u0438\u0437 3`:", \u0437\u0430\u043A\u0440\u044B\u0442"}"><b>${l?a.boss?f.kanji:`${a.size}\u0445${a.size}`:Ss.lock}</b><span>${[1,2,3].map(d=>kh(d<=c)).join("")}</span></button>`}).join(""),r="";if(t){let a=mt.starBits(t.id),o=V1(t);r=`<h3>${t.boss?`\u0411\u043E\u0441\u0441: ${$e(e.boss).name}`:`\u041C\u0430\u0442\u0447 ${t.size}\u0445${t.size}`}</h3><p class="cr-o" aria-label="\u0421\u043E\u043F\u0435\u0440\u043D\u0438\u043A\u0438: ${o.map(l=>$e(l).name).join(", ")}"><span>\u041F\u0440\u043E\u0442\u0438\u0432</span>${o.map(l=>$2(l)).join("")}</p><ul class="gl">${G1(t).map((l,c)=>`<li>${kh(a>>c&1)}${l}</li>`).join("")}</ul><div class="cr-b"><button class="go2" data-do="start">\u0418\u0433\u0440\u0430\u0442\u044C</button><button class="go2 l" data-do="go:play">\u0421\u043E\u0441\u0442\u0430\u0432</button></div>`}else r=`<h3>${e.name} \u0437\u0430\u043A\u0440\u044B\u0442</h3><p>\u0421\u043D\u0430\u0447\u0430\u043B\u0430 \u043F\u043E\u0431\u0435\u0434\u0438 \u0431\u043E\u0441\u0441\u0430 \u0440\u0430\u0439\u043E\u043D\u0430 \xAB${yr[wo-1]?.name}\xBB.</p>`;return`${Ta("\u041A\u0430\u0440\u044C\u0435\u0440\u0430",`<b class="cr-s">${kh(!0)}${mt.allStars()} \u0438\u0437 75</b>`)}<div class="cr"><div class="ds" role="tablist">${yr.map((a,o)=>`<button role="tab" aria-selected="${o===wo}" class="${mt.open(a.nodes[0].id)?"":"no"}" data-do="dist:${o}"><b>${a.name}</b><small>${mt.open(a.nodes[0].id)?`${mt.districtStars(a)} \u0438\u0437 15`:"\u0437\u0430\u043A\u0440\u044B\u0442"}</small></button>`).join("")}</div>
    <div class="mp"><div class="sky" style="background-image:url(assets/world/sky-${e.court}.webp)"></div><svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="M${n}" class="a"/><path d="M${n}" class="b"/></svg>${s}</div><div class="cr-p">${r}</div></div>`},fighters(){let e=$e(ri),t=mt.owned(ri),i=mt.xp(ri),n=mt.stats(ri),s=mt.base(ri),r=mt.price(ri),a=Ih.map(o=>{let l=mt.upInfo(ri,o.id),c=o.id==="dash"?n.dash:n[o.id]/1.3,f=o.id==="dash"?0:(s[o.id]||0)/1.3;return`<div class="st"><span>${o.name}</span><span class="br"><i style="transform:scaleX(${c.toFixed(3)})"></i>${t?`<u style="transform:scaleX(${f.toFixed(3)})"></u>`:""}</span>${t?l.max?'<b class="mx">\u041C\u0430\u043A\u0441</b>':l.lvlOk?`<button data-do="up:${o.id}" ${l.ok?"":'class="poor"'} aria-label="${o.name}: \u0443\u043B\u0443\u0447\u0448\u0438\u0442\u044C \u0437\u0430 ${l.cost}">${Dh(l.cost)}</button>`:`<b class="mx">\u0441 ${l.level} \u0443\u0440.</b>`:""}</div>`}).join("");return`${Ta("\u0411\u043E\u0439\u0446\u044B")}<div class="swipe low"></div><div class="fl" role="radiogroup" aria-label="\u0411\u043E\u0435\u0446">${is.map(o=>`<button role="radio" aria-checked="${o.id===ri}" class="fc${mt.owned(o.id)?"":" no"}" style="${Uh(o)}" data-do="fighter:${o.id}" aria-label="${o.name}${mt.owned(o.id)?"":", \u0437\u0430\u043A\u0440\u044B\u0442"}"><i>${o.kanji}</i>${mt.owned(o.id)?"":Ss.lock}</button>`).join("")}</div>
    <div class="fp"><div class="fp-h"><h2>${e.name}</h2><i class="rk" data-r="${e.rank||"R"}">${e.rank||"R"}</i>${t?`<p>${e.role}</p>`:""}</div>${t?`<div class="xp"><span>\u0423\u0440\u043E\u0432\u0435\u043D\u044C ${i.level}</span>${dp(i.k)}<small>${i.left?`\u0435\u0449\u0451 ${i.left}`:"\u043C\u0430\u043A\u0441\u0438\u043C\u0443\u043C"}</small></div>`:`<p class="ln">${e.role}. ${e.line}</p>`}<div class="sts">${a}</div><p class="ul${t?" own":""}"><span>\u0423\u043B\u044C\u0442\u0430</span><b>${e.ult}</b></p>
    ${t?`<button class="go2" data-do="use" ${mt.hero===ri?"disabled":""}>${mt.hero===ri?"\u0423\u0436\u0435 \u0432 \u0438\u0433\u0440\u0435":"\u0418\u0433\u0440\u0430\u0442\u044C \u0437\u0430 \u043D\u0435\u0433\u043E"}</button>`.replace("\u0437\u0430 \u043D\u0435\u0433\u043E",["yuki","mika","amara"].includes(ri)?"\u0437\u0430 \u043D\u0435\u0451":"\u0437\u0430 \u043D\u0435\u0433\u043E"):`<button class="go2 ${mt.coins>=r?"y":"poor"}" data-do="buy">${mt.coins>=r?"\u041E\u0442\u043A\u0440\u044B\u0442\u044C":`\u041D\u0435 \u0445\u0432\u0430\u0442\u0430\u0435\u0442 ${ws(r-mt.coins)}`}${Dh(r)}</button>`}</div>`},shop(){let e=Js==="ball"?Hl:Gl,t=e.find(s=>s.id===Wl)||e[0],i=mt.cosOwned(t.id),n=mt.cos()[Js].id===t.id;return`${Ta("\u041C\u0430\u0433\u0430\u0437\u0438\u043D",`<div class="tabs" role="tablist"><button role="tab" aria-selected="${Js==="ball"}" data-do="tab:ball">\u041C\u044F\u0447\u0438</button><button role="tab" aria-selected="${Js==="trail"}" data-do="tab:trail">\u0421\u043B\u0435\u0434\u044B</button></div>`)}<div class="sh"><div class="sh-v"><canvas></canvas><h3>${t.name}</h3></div><div class="sh-r"><div class="sw">${e.map(s=>`<button class="${s.id===t.id?"sel":""}" data-do="item:${s.id}" aria-label="${s.name}${mt.cosOwned(s.id)?"":`, ${s.price}`}"><canvas data-i="${s.id}"></canvas>${mt.cos()[Js].id===s.id?'<small class="on">\u0421\u0442\u043E\u0438\u0442</small>':mt.cosOwned(s.id)?"<small>\u0415\u0441\u0442\u044C</small>":`<small>${xp}${ws(s.price)}</small>`}</button>`).join("")}</div>
    <button class="go2 ${i?"":mt.coins>=t.price?"y":"poor"}" data-do="take" ${n?"disabled":""}>${n?"\u0423\u0436\u0435 \u0441\u0442\u043E\u0438\u0442":i?"\u041F\u043E\u0441\u0442\u0430\u0432\u0438\u0442\u044C":`${mt.coins>=t.price?"\u041A\u0443\u043F\u0438\u0442\u044C":`\u041D\u0435 \u0445\u0432\u0430\u0442\u0430\u0435\u0442 ${ws(t.price-mt.coins)}`}${Dh(t.price)}`}</button></div></div>`},tasks(){return`${Ta("\u0417\u0430\u0434\u0430\u043D\u0438\u044F")}<div class="tk">${mt.tasks().map(e=>`<div class="tr${e.done?" ok":""}"><div><h3>${e.text}</h3><div class="tr-b">${dp(e.k/e.n)}<b>${ws(e.k)} \u0438\u0437 ${ws(e.n)}</b></div></div>${e.done?`<button class="go2 y" data-do="claim:${e.i}">\u0417\u0430\u0431\u0440\u0430\u0442\u044C${Dh(e.coins)}</button>`:Dh(e.coins,"lg")}</div>`).join("")}<p>\u0417\u0430\u0431\u0435\u0440\u0438 \u043D\u0430\u0433\u0440\u0430\u0434\u0443, \u0438 \u043D\u0430 \u0435\u0451 \u043C\u0435\u0441\u0442\u0435 \u043F\u043E\u044F\u0432\u0438\u0442\u0441\u044F \u043D\u043E\u0432\u043E\u0435 \u0437\u0430\u0434\u0430\u043D\u0438\u0435. ${mt.streak>1?`\u0421\u0435\u0440\u0438\u044F \u043F\u043E\u0431\u0435\u0434: ${mt.streak}.`:""}</p></div>`},settings(){let e=js.get("mute",!1);return`${Ta("\u041D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0438")}<div class="se"><div class="se-l"><button class="rw" data-a="mute" aria-pressed="${!e}"><span>\u0417\u0432\u0443\u043A</span><b>${e?"\u0412\u044B\u043A\u043B\u044E\u0447\u0435\u043D":"\u0412\u043A\u043B\u044E\u0447\u0451\u043D"}</b></button><button class="rw" data-do="go:help"><span>\u041A\u0430\u043A \u0438\u0433\u0440\u0430\u0442\u044C</span>${Ss.next}</button><button class="rw" data-do="go:about"><span>\u0410\u0432\u0442\u043E\u0440\u044B</span>${Ss.next}</button><button class="rw dng" data-do="wipe"><span>${mp?"\u0422\u043E\u0447\u043D\u043E \u0441\u0442\u0435\u0440\u0435\u0442\u044C \u0432\u0441\u0451?":"\u041D\u0430\u0447\u0430\u0442\u044C \u0441 \u043D\u0443\u043B\u044F"}</span></button></div>
    <div class="se-r"><h3>\u041C\u0443\u0437\u044B\u043A\u0430 \u0432 \u043C\u0430\u0442\u0447\u0435</h3><div class="scroll" role="radiogroup" aria-label="\u041C\u0443\u0437\u044B\u043A\u0430 \u0432 \u043C\u0430\u0442\u0447\u0435"><button role="radio" aria-checked="${!To}" data-do="track:"><b>\u041F\u043E\u0434\u0440\u044F\u0434, \u0431\u0435\u0437 \u043F\u043E\u0432\u0442\u043E\u0440\u043E\u0432</b></button>${fp.filter(t=>!t.use||t.use.includes("match")||t.use.includes("boss")).map(t=>`<button role="radio" aria-checked="${To===t.id}" data-do="track:${t.id}"><b>${t.name}</b><small>${t.author||""}</small></button>`).join("")}</div></div></div>`},help(){return`${Ta("\u041A\u0430\u043A \u0438\u0433\u0440\u0430\u0442\u044C")}<div class="hp scroll"><dl><dt>\u0411\u0435\u0433</dt><dd>\u041B\u0435\u0432\u044B\u0439 \u043F\u0430\u043B\u0435\u0446. \u041E\u0442\u0432\u0435\u0434\u0438 \u0434\u0430\u043B\u044C\u0448\u0435, \u0438 \u0431\u043E\u0435\u0446 \u0440\u0432\u0430\u043D\u0451\u0442 \u0441\u043F\u0440\u0438\u043D\u0442\u043E\u043C.</dd><dt>\u0411\u0440\u043E\u0441\u043E\u043A</dt><dd>\u0417\u0430\u0436\u043C\u0438 \u0438 \u043E\u0442\u043F\u0443\u0441\u0442\u0438, \u043A\u043E\u0433\u0434\u0430 \u043A\u043E\u043B\u044C\u0446\u0430 \u0441\u043E\u0439\u0434\u0443\u0442\u0441\u044F. \u041F\u043E\u0434 \u0449\u0438\u0442\u043E\u043C \u0441 \u0440\u0430\u0437\u0431\u0435\u0433\u0430 \u0432\u044B\u0439\u0434\u0435\u0442 \u0434\u0430\u043D\u043A.</dd><dt>\u0414\u0440\u0438\u0431\u043B</dt><dd>\u0412\u0435\u0434\u0438 \u043F\u0430\u043B\u044C\u0446\u0435\u043C \u043F\u043E \u043A\u043D\u043E\u043F\u043A\u0435: \u043A\u0430\u0436\u0434\u043E\u0435 \u0434\u0432\u0438\u0436\u0435\u043D\u0438\u0435 \u044D\u0442\u043E \u0444\u0438\u043D\u0442. \u041F\u043E\u0439\u043C\u0430\u043B \u0441\u043E\u043F\u0435\u0440\u043D\u0438\u043A\u0430 \u043D\u0430 \u0448\u0430\u0433\u0435, \u0438 \u043E\u043D \u0443\u043F\u0430\u0434\u0451\u0442.</dd><dt>\u0420\u044B\u0432\u043E\u043A</dt><dd>\u0414\u0432\u0430 \u0437\u0430\u0440\u044F\u0434\u0430, \u043F\u043E\u0442\u043E\u043C \u043D\u0443\u0436\u043D\u0430 \u043F\u0435\u0440\u0435\u0434\u044B\u0448\u043A\u0430. \u0423\u0445\u043E\u0434\u0438 \u0438\u043C \u043E\u0442 \u0437\u0430\u0449\u0438\u0442\u044B \u0438\u043B\u0438 \u0434\u043E\u0433\u043E\u043D\u044F\u0439.</dd></dl><dl><dt>\u0411\u043B\u043E\u043A</dt><dd>\u041F\u0440\u044B\u0433\u043D\u0438 \u0438 \u043F\u043E\u043F\u0430\u0434\u0438 \u043F\u0430\u043B\u044C\u0446\u0435\u043C \u043F\u0440\u044F\u043C\u043E \u0432 \u0442\u043E\u0447\u043A\u0443 \u043D\u0430 \u043C\u044F\u0447\u0435, \u043F\u043E\u043A\u0430 \u043A\u043E\u043B\u044C\u0446\u043E \u043D\u0435 \u0441\u0436\u0430\u043B\u043E\u0441\u044C. \u041C\u0438\u043C\u043E \u0442\u043E\u0447\u043A\u0438 \u043D\u0435 \u0441\u0447\u0438\u0442\u0430\u0435\u0442\u0441\u044F.</dd><dt>\u041E\u0442\u0431\u043E\u0440</dt><dd>\u0416\u043C\u0438, \u043A\u043E\u0433\u0434\u0430 \u043C\u044F\u0447 \u0434\u0430\u043B\u0435\u043A\u043E \u043E\u0442 \u0442\u0435\u043B\u0430 \u0441\u043E\u043F\u0435\u0440\u043D\u0438\u043A\u0430.</dd><dt>\u041F\u0430\u0441</dt><dd>\u041E\u0442\u0434\u0430\u0451\u0442 \u043E\u0442\u043A\u0440\u044B\u0442\u043E\u043C\u0443 \u043D\u0430\u043F\u0430\u0440\u043D\u0438\u043A\u0443. \u0411\u0435\u0437 \u043C\u044F\u0447\u0430 \u0442\u0430 \u0436\u0435 \u043A\u043D\u043E\u043F\u043A\u0430 \u043C\u0435\u043D\u044F\u0435\u0442 \u0431\u043E\u0439\u0446\u0430.</dd><dt>\u0423\u043B\u044C\u0442\u0430</dt><dd>\u041A\u043E\u043F\u0438\u0442\u0441\u044F \u043E\u0442 \u043A\u0440\u0430\u0441\u0438\u0432\u043E\u0439 \u0438\u0433\u0440\u044B. \u041F\u043E\u043B\u043D\u0430\u044F \u0448\u043A\u0430\u043B\u0430, \u0438 \u0435\u0451 \u043D\u0435 \u043E\u0441\u0442\u0430\u043D\u043E\u0432\u0438\u0442\u044C.</dd></dl></div>`},about(){return`${Ta("\u0410\u0432\u0442\u043E\u0440\u044B")}<div class="hp scroll ab"><dl><dt>\u041C\u0443\u0437\u044B\u043A\u0430</dt>${fp.length?fp.map(e=>`<dd><b>${e.name}</b> ${e.author||""}${e.credit?`, ${e.credit}`:""}</dd>`).join(""):"<dd>\u0421\u043F\u0438\u0441\u043E\u043A \u043E\u0442\u043A\u0440\u043E\u0435\u0442\u0441\u044F \u043F\u043E\u0441\u043B\u0435 \u0437\u0430\u0433\u0440\u0443\u0437\u043A\u0438.</dd>"}</dl><dl><dt>\u041C\u043E\u0434\u0435\u043B\u0438 \u0438 \u0434\u0432\u0438\u0436\u0435\u043D\u0438\u0435</dt><dd>MakeHuman, CC0</dd><dd>CMU Graphics Lab Motion Capture Database</dd><dt>\u0428\u0440\u0438\u0444\u0442\u044B</dt><dd>Dela Gothic One, Reggae One, M PLUS 1p, OFL</dd><dt>\u0414\u0432\u0438\u0436\u043E\u043A</dt><dd>three.js, MIT</dd></dl></div>`},reveal(){let e=$e(ri);return`<button class="rv-t" data-do="revealed" aria-label="\u0414\u0430\u043B\u044C\u0448\u0435"></button><div class="rv-b" aria-hidden="true"></div><div class="rv-j" aria-hidden="true">${e.jp}</div><div class="rv-n"><i class="rk" data-r="${e.rank||"R"}">${e.rank||"R"}</i><h2>${e.name}</h2><p>${e.role}. ${e.line}</p></div>`}},A5={play:()=>be?"career":"home",help:()=>"settings",about:()=>"settings"},j1={home:"menu",fighters:"fighter",reveal:"reveal"};Aa={go(e){Ne("click"),!(e==="shop"&&Ce==="shop")&&Ea(e)},back(){if(Ne("back"),Wi!==null)return Wi=null,xi();Ea(A5[Ce]?.()||"home")},quick(){Ne("click"),be=null,Ea("play")},career(){Ne("click");let e=mt.next()||bo("temple-5");be=e,wo=yr.indexOf(e.district),Ea("career")},dist(e){Ne("click"),wo=+e;let t=yr[wo];be=t.nodes.filter(i=>mt.open(i.id)).find(i=>!mt.stars(i.id))||(mt.open(t.nodes[0].id)?t.nodes[4]:null),be&&(be=bo(be.id)),xi()},node(e){Ne("click"),be=bo(e),xi()},size(e){Ne("click"),we.size=+e,Wi=null,ql(),xi()},slot(e){Ne("click"),e=e===""?null:+e,Wi=e===Wi?null:e,xi()},put(e){let{n:t,me:i,opp:n}=J1(),s=Wi<5?i:n,r=Wi%5,a=s[r],o=i.indexOf(e),l=n.indexOf(e);if(!(Wi===0&&!mt.owned(e))&&!(be&&l>=0)){if(o===0&&!mt.owned(a))return R5("\u0417\u0430 \u0437\u0430\u043A\u0440\u044B\u0442\u043E\u0433\u043E \u0431\u043E\u0439\u0446\u0430 \u0438\u0433\u0440\u0430\u0442\u044C \u043D\u0435\u043B\u044C\u0437\u044F");o>=0?i[o]=a:l>=0&&(n[l]=a),s[r]=e,we.me[t]=i,be||(we.opp[t]=n,Wi>=5&&(we.pin=!0)),Y2(i[0]),Ne("swap"),Wi=null,xi()}},court(e){we.court=up[(up.indexOf(we.court)+ +e+up.length)%up.length],Ne("click"),ql(),xi()},diff(e){we.diff=(we.diff+ +e+Nh.length)%Nh.length,Ne("click"),ql(),xi()},target(e){we.target=$1[($1.indexOf(we.target)+ +e+3)%3],Ne("click"),ql(),xi()},dice(){we.opp[we.size]=[],we.pin=!1,Ne("swap"),xi()},start:T5,fighter(e){let t=Math.sign(_r.indexOf(e)-_r.indexOf(ri));ri=e,Ne("swap"),Ce==="fighters"?(xi(),Fh(t)):Ea("fighters")},use(){Y2(ri),Ne("click"),xi()},up(e){mt.up(ri,e)?(Ne("levelup"),xi(),bs(sn.querySelectorAll(".st")[Ih.findIndex(t=>t.id===e)],"hit"),bs(kt(".purse",sn))):(Ne("deny"),bs(kt(".purse",sn),"no"))},buy(){mt.buy(ri)?(Ne("buy"),mt.hero=ri,Aa.use(),Ce="reveal",xi(!0),ai("stage","reveal"),Fh(0,!0),setTimeout(()=>Ne("reveal"),120)):(Ne("deny"),bs(kt(".purse",sn),"no"))},revealed(){Ea("fighters")},tab(e){Js=e,Wl=mt.cos()[e].id,Ne("click"),xi()},item(e){Wl=e,Ne("click"),xi()},take(){let e=mt.cosOwned(Wl);mt.cosTake(Js,Wl)?(Ne(e?"click":"buy"),xi(),e||bs(kt(".purse",sn))):(Ne("deny"),bs(kt(".purse",sn),"no"))},claim(e){mt.claim(+e)&&(Ne("coin"),xi(),bs(kt(".purse",sn)))},track(e){To=e||null,js.set("track",To),Ne("click"),ai("track",To),xi()},wipe(){if(!mp)return mp=1,Ne("click"),xi();mt.reset(),js.set("pick",null),Q2(),ri=mt.hero,gp="",Ea("home")}},R5=e=>ai("_toast",e);P5=e=>{let t=$e(mt.hero);return[e.a||t.auraB,e.b||t.aura]};J2=e=>{let t=Math.min(2,devicePixelRatio||1),i=e.clientWidth,n=e.clientHeight;e.width=i*t,e.height=n*t;let s=e.getContext("2d");return s.scale(t,t),[s,i,n]};q1=0;Object.assign(Aa,{toMenu(){Ne("click"),Z1==="career"?(be=mt.next()||be,be&&(wo=yr.indexOf(be.district)),Ce=be?"career":"home"):Ce="home",ai("quit")},toFighter(e){ri=e,Ce="fighters",ai("quit")}});Vr={init(e){So=e,sn=kt(".menu",So),Q2(),To=js.get("track",null),ri=mt.hero,So.addEventListener("click",s=>{let r=s.target.closest?.("[data-do]");if(!r||r.disabled)return;let[a,...o]=r.dataset.do.split(":");Aa[a]?.(o.join(":"))});let t=null,i=null,n=0;So.addEventListener("pointerdown",s=>{i=s.target.closest?.(".scroll"),t=s.clientY,n=0}),So.addEventListener("pointermove",s=>{!i||t===null||(i.scrollTop-=s.clientY-t,n+=Math.abs(s.clientY-t),t=s.clientY)});for(let s of["pointerup","pointercancel"])So.addEventListener(s,()=>{t=null,i=null});So.addEventListener("click",s=>{n>10&&(s.stopPropagation(),n=0)},!0)},open(e){e&&(Ce=e),(Ce==="play"||Ce==="reveal")&&(Ce=Ce==="play"&&Z1==="career"?"career":"home"),gp="",Ea(Ce)},draw:()=>xi(),next:()=>Aa.toMenu(),tracks(e,t){fp=e||[],t!==void 0&&(To=t),(Ce==="settings"||Ce==="about")&&xi()},key(e){e.code==="ArrowLeft"||e.code==="KeyA"?Y1(-1):e.code==="ArrowRight"||e.code==="KeyD"?Y1(1):e.code==="Escape"?Ce!=="home"&&Aa.back():e.code==="Enter"&&!(e.target instanceof HTMLButtonElement)&&(Ce==="home"?Aa.quick:Ce==="play"||Ce==="career"&&be?Aa.start:()=>{})()},get page(){return Ce},get hero(){return Ce==="fighters"||Ce==="reveal"?ri:mt.hero}}});function s_(e,t=!0){ig=e,js.set("mute",e),qi(kt(".snd",$t),e?"\u0412\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u0437\u0432\u0443\u043A":"\u0412\u044B\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u0437\u0432\u0443\u043A"),Nn==="menu"&&Vr.draw(),t&&ai("mute",e)}function Q1(e){let t=navigator.userAgent,i=/iPhone|iPad|iPod/.test(t)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1,n=/Safari/.test(t)&&!/CriOS|FxiOS|EdgiOS|OPiOS|YaBrowser|GSA/.test(t),s=navigator.standalone||(()=>{try{return parent.navigator.standalone}catch{return!1}})()||matchMedia("(display-mode: standalone),(display-mode: fullscreen)").matches;kt(".a2hs",$t).hidden=!(e&&Nn==="menu"&&mt.plays>0&&i&&n&&!s&&!js.get("a2hs",!1))}function a_(e){let t=e.clientX-Hh,i=e.clientY-Gh,n=Math.hypot(t,i);if(Qs.run=n>Yl*1.3,xt.stick.classList.toggle("run",Qs.run),n>Yl*1.75){let o=1-Yl*1.75/n;Hh+=t*o,Gh+=i*o,t=e.clientX-Hh,i=e.clientY-Gh,f_()}let s=Math.hypot(t,i)||1,r=Vn(s/Yl,0,1.3),a=r<.14?0:Math.min(1,(r-.14)/.7);Qs.x=t/s*a,Qs.y=-i/s*a,xt.knob.style.transform=`translate(${t/s*r*Yl}px,${i/s*r*Yl}px)`}function d_(){zh=null,Qs.x=Qs.y=0,Qs.run=!1,xt.stick.classList.remove("run"),xt.stick.classList.remove("live"),xt.stick.style.transform="",xt.knob.style.transform=""}function Vh(){d_(),Mp.clear();for(let e of[...Eo.keys()])ng(e)}function U5(){let e=kt(".stickz",$t),t=kt(".btnz",$t);$t.addEventListener("pointerdown",o=>{if(!rn||Nn!=="match"&&Nn!=="cine")return;let l=Math.hypot(o.clientX-rn.x,o.clientY-rn.y)/rn.r;if(l>1.75)return;o.preventDefault(),o.stopPropagation();let c=l<=1.12,f={hit:c,d:l,t:rn.t,kind:rn.kind};F5(c,rn),g_(null),ai("tap",f)},!0),e.addEventListener("pointerdown",o=>{o.preventDefault(),zh===null&&(zh=o.pointerId,o_(e,o),Hh=o.clientX,Gh=o.clientY,xt.stick.classList.add("live"),f_(),a_(o))}),e.addEventListener("pointermove",o=>{o.pointerId===zh&&a_(o)});for(let o of["pointerup","pointercancel","lostpointercapture"])e.addEventListener(o,l=>{l.pointerId===zh&&d_()});t.addEventListener("pointerdown",o=>{o.preventDefault(),o_(t,o);let l=null,c=1e9;for(let f of k5){if(f==="ult"&&!Sp||f==="pass"&&m_===1)continue;let d=xt.b[f].getBoundingClientRect(),h=Math.hypot(o.clientX-d.x-d.width/2,o.clientY-d.y-d.height/2)-d.width/2;h<c&&(c=h,l=f)}c<70&&(l==="alt"&&Ra==="off"?(Wn={id:o.pointerId,x:o.clientX,y:o.clientY,n:0},xt.b.alt.classList.add("on")):r_(o.pointerId,l))}),t.addEventListener("pointermove",o=>{if(!Wn||o.pointerId!==Wn.id)return;let l=o.clientX-Wn.x,c=o.clientY-Wn.y;if(Math.hypot(l,c)<24)return;Wn.n++,Wn.x=o.clientX,Wn.y=o.clientY;let f=performance.now();if(f-Wn.t<170)return;Wn.t=f,ai("flick",l,-c);let d=Math.round(Math.atan2(c,l)/(Math.PI/2));xt.b.alt.dataset.d=(d+4)%4});let i=o=>{!Wn||o.pointerId!==Wn.id||(!Wn.n&&o.type==="pointerup"&&ai("flick",0,0),Wn=null,xt.b.alt.classList.remove("on"),delete xt.b.alt.dataset.d)};for(let o of["pointerup","pointercancel","lostpointercapture"])t.addEventListener(o,i);for(let o of["pointerup","pointercancel","lostpointercapture"])t.addEventListener(o,l=>ng(l.pointerId));let n={KeyJ:"main",Space:"main",KeyK:"alt",KeyL:"ult",KeyI:"pass",KeyU:"dash"},s={KeyW:[0,1],ArrowUp:[0,1],KeyS:[0,-1],ArrowDown:[0,-1],KeyA:[-1,0],ArrowLeft:[-1,0],KeyD:[1,0],ArrowRight:[1,0]},r=()=>{let o=0,l=0;for(let f of Mp)o+=s[f][0],l+=s[f][1];let c=Math.hypot(o,l)||1;Qs.x=Vn(o,-1,1)/Math.max(1,c),Qs.y=Vn(l,-1,1)/Math.max(1,c)},a=o=>{o.key==="Shift"&&(Qs.run=o.type==="keydown")};addEventListener("keydown",a),addEventListener("keyup",a),addEventListener("keydown",o=>{if(!(o.metaKey||o.ctrlKey||o.altKey)){if(o.code==="Escape"||o.code==="KeyP"){Nn==="match"?(Vh(),ai("pause")):Nn==="pause"&&ai("resume");return}if(Nn==="cine"){!o.repeat&&(o.code==="Space"||o.code==="KeyJ"||o.code==="Enter")&&(o.preventDefault(),p_());return}if(Nn==="menu"){Vr.key(o);return}Nn==="match"&&(s[o.code]?(o.preventDefault(),Mp.add(o.code),r()):n[o.code]&&(o.preventDefault(),o.repeat||r_(o.code,n[o.code])))}}),addEventListener("keyup",o=>{Mp.delete(o.code)&&r(),ng(o.code)}),addEventListener("blur",Vh)}function N5(){if(!("serviceWorker"in navigator)||!/^https:|^http:\/\/(localhost|127\.)/.test(location.href))return;let e=!!navigator.serviceWorker.controller,t=!1;navigator.serviceWorker.addEventListener("controllerchange",()=>{if(!e||t)return;let i=()=>{Nn==="menu"||Nn==="load"?(t=!0,location.reload()):setTimeout(i,1500)};i()}),addEventListener("load",()=>navigator.serviceWorker.register("sw.js",{updateViaCache:"none"}).then(i=>document.addEventListener("visibilitychange",()=>{document.hidden||i.update().catch(()=>{})})).catch(()=>{}))}function g_(e){if(!e){rn&&(rn=null,xt.tgt.classList.remove("on"));return}let t=rn;rn={x:e.x,y:e.y,r:Math.max(24,e.r||34),t:Vn(e.t||0,0,1),kind:e.kind||"block"},(!t||t.kind!==rn.kind||Math.abs(t.r-rn.r)>.5)&&(xt.tgt.style.setProperty("--r",rn.r+"px"),xt.tgt.style.setProperty("--tk",sg[rn.kind]||sg.block)),t||(xt.tgt.classList.remove("on"),xt.tgt.offsetWidth,xt.tgt.classList.add("on")),xt.tgt.style.transform=`translate(${rn.x}px,${rn.y}px)`,xt.tgR.style.transform=`scale(${(1+(1-rn.t)*2.1).toFixed(3)})`,xt.tgt.classList.toggle("hot",rn.t>.74)}function F5(e,t){let i=Wh(`<div class="tgx ${e?"ok":"no"}"><i></i></div>`);i.style.transform=`translate(${t.x}px,${t.y}px)`,i.style.setProperty("--r",t.r+"px"),i.style.setProperty("--tk",sg[t.kind]),kt(".over",$t).append(i),setTimeout(()=>i.remove(),420)}function O5(e){for(let t=0;t<Math.max(e.length,tg.length);t++){let i=e[t],n=tg[t];if(!i){n.on&&(n.on=0,n.n.style.display="none");continue}n||(n=tg[t]={n:Wh('<div class="mk"><i></i></div>'),on:1},xt.marks.append(n.n)),n.on||(n.on=1,n.n.style.display=""),n.k!==i.kind&&(n.k=i.kind,n.n.className="mk "+i.kind),i.col&&n.c!==i.col&&(n.c=i.col,n.n.style.setProperty("--mc",i.col)),n.n.style.transform=`translate(${i.x|0}px,${i.y|0}px)`+(i.rot!==void 0?` rotate(${i.rot.toFixed(2)}rad)`:"")}}function B5(e,t,i=0){if(e|=0,t=Vn(t|0,1,4),i=Math.round(Vn(i,0,1)*24)/24,e===l_&&t===c_&&i===h_)return;l_=e,h_=i;let n=t>1?.035:0;c_=t,xt.dash.forEach((s,r)=>{let a=r<e?1:r===e?i:0,o=r/t+n,l=(r+1)/t-n;s.style.display=r<t&&a>.02?"":"none",r<t&&a>.02&&(s.setAttribute("d",z5(o,o+(l-o)*Math.min(a,.999))),s.classList.toggle("full",a===1))}),xt.b.dash.classList.toggle("empty",e<1)}function H5(e,t=1,i=0){let n=e>0&&i>0;if(n!==u_&&(u_=n,xt.sty.classList.toggle("on",n),n||(eg=_p=-1)),!n)return;let s=Math.round(e);s!==eg&&(eg=s,xt.stS.textContent=s),t!==_p&&(t>_p&&bs(xt.sty),_p=t,xt.stB.textContent="x"+(Math.round(t*10)/10+"").replace(".",","),xt.sty.dataset.l=t>=5?3:t>=3?2:1),xt.stI.style.transform=`scaleX(${Vn(i,0,1).toFixed(3)})`}var kt,Wh,Vn,L5,vp,yp,js,Ss,i_,D5,Bh,$t,Nn,ig,Ra,bp,Sp,Oh,n_,ai,Qs,xt,qi,$l,bs,Eo,r_,ng,k5,zh,Hh,Gh,Wn,Mp,Yl,f_,o_,p_,rn,m_,sg,tg,z5,l_,c_,h_,eg,_p,u_,rg,Rn,ft,Xl=Mi(()=>{ro();Lh();e_();kt=(e,t=document)=>t.querySelector(e),Wh=e=>{let t=document.createElement("template");return t.innerHTML=e.trim(),t.content.firstChild},Vn=(e,t,i)=>e<t?t:e>i?i:e,L5={ren:"c1",mika:"c1",goro:"c1",jin:"voidB"},vp=e=>e[L5[e.id]||"c2"],yp=e=>{let t=parseInt(e.slice(1),16);return(t>>16)*.299+(t>>8&255)*.587+(t&255)*.114>150?"#0b0709":"#ffffff"},js={get(e,t){try{return JSON.parse(localStorage.getItem("dunk."+e))??t}catch{return t}},set(e,t){try{localStorage.setItem("dunk."+e,JSON.stringify(t))}catch{}}},Ss={sound:'<svg viewBox="0 0 24 24"><path d="M3 9v6h4l6 5V4L7 9z"/><path d="M16 8.2a5 5 0 0 1 0 7.6M18.6 5.4a9 9 0 0 1 0 13.2" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>',mute:'<svg viewBox="0 0 24 24"><path d="M3 9v6h4l6 5V4L7 9z"/><path d="m16 9 6 6m0-6-6 6" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/></svg>',pause:'<svg viewBox="0 0 24 24"><path d="M6 4h4.5v16H6zM13.500 4H18v16h-4.500z"/></svg>',lock:'<svg viewBox="0 0 24 24"><path d="M6 10V8a6 6 0 0 1 12 0v2h1.500v11h-15V10zm3 0h6V8a3 3 0 0 0-6 0z"/></svg>',share:'<svg viewBox="0 0 24 24"><path d="M12 15V3m0 0L7.500 7.500M12 3l4.500 4.500M8 10.500H5V21h14V10.500h-3" fill="none" stroke="currentColor" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round"/></svg>',x:'<svg viewBox="0 0 24 24"><path d="m5 5 14 14M19 5 5 19" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg>',prev:'<svg viewBox="0 0 24 24"><path d="M17 2 5 12l12 10z"/></svg>',next:'<svg viewBox="0 0 24 24"><path d="m7 2 12 10L7 22z"/></svg>'},i_=(e,t)=>"polygon("+Array.from({length:e*2},(i,n)=>{let s=n/(e*2)*Math.PI*2,r=n%2?t:n%4?50:46;return`${(50+Math.sin(s)*r).toFixed(1)}% ${(50-Math.cos(s)*r).toFixed(1)}%`}).join(",")+")",D5=`
<section class="scr load"><div class="ld-in"><div class="ld-jp" aria-hidden="true">\u30C0\u30F3\u30AF</div><h1 class="ld-t">\u0414\u0430\u043D\u043A</h1><div class="ld-bar" role="progressbar" aria-label="\u0417\u0430\u0433\u0440\u0443\u0437\u043A\u0430" aria-valuemin="0" aria-valuemax="100"><i></i></div><p class="ld-s">\u041A\u0430\u0447\u0430\u0435\u043C \u0431\u043E\u0439\u0446\u043E\u0432</p></div></section>

<section class="scr menu"></section>
<aside class="a2hs" hidden><p>\u041F\u043E\u0441\u0442\u0430\u0432\u044C \xAB\u0414\u0430\u043D\u043A\xBB \u043D\u0430 \u044D\u043A\u0440\u0430\u043D: \u043D\u0430\u0436\u043C\u0438 ${Ss.share} \u0432 Safari, \u043F\u043E\u0442\u043E\u043C \xAB\u041D\u0430 \u044D\u043A\u0440\u0430\u043D "\u0414\u043E\u043C\u043E\u0439"\xBB. \u041E\u0442\u043A\u0440\u043E\u0435\u0442\u0441\u044F \u043D\u0430 \u0432\u0435\u0441\u044C \u044D\u043A\u0440\u0430\u043D \u0438 \u0431\u0435\u0437 \u0438\u043D\u0442\u0435\u0440\u043D\u0435\u0442\u0430.</p><button aria-label="\u0417\u0430\u043A\u0440\u044B\u0442\u044C \u043F\u043E\u0434\u0441\u043A\u0430\u0437\u043A\u0443">${Ss.x}</button></aside>

<section class="scr match">
  <div class="z stickz"></div><div class="z btnz"></div>
  <div class="marks" aria-hidden="true"></div>
  <div class="hud">
    <div class="sp me"><span class="tm"></span><b class="sc">0</b><div class="zn"><i></i></div></div>
    <div class="ck"><b>14</b><span></span></div>
    <div class="sp op"><span class="tm"></span><b class="sc">0</b><div class="zn"><i></i></div></div>
  </div>
  <div class="sty" aria-hidden="true"><b></b><span></span><i></i></div>
  <button class="ico pz" aria-label="\u041F\u0430\u0443\u0437\u0430">${Ss.pause}</button>
  <div class="stick"><i></i></div>
  <div class="btn ult" data-b="ult"><em></em><span></span><small>\u0423\u043B\u044C\u0442\u0430</small></div>
  <div class="btn alt" data-b="alt"><i></i><i></i><i></i><i></i><span>\u0414\u0440\u0438\u0431\u043B</span></div>
  <div class="btn pass" data-b="pass"><span>\u041F\u0430\u0441</span></div>
  <div class="btn dash" data-b="dash"><svg viewBox="0 0 100 100"><path/><path/><path/><path/></svg><span>\u0420\u044B\u0432\u043E\u043A</span></div>
  <div class="btn main" data-b="main"><span>\u0411\u0440\u043E\u0441\u043E\u043A</span></div>
</section>

<section class="scr cine"><p class="sk">\u0422\u0430\u043F, \u0447\u0442\u043E\u0431\u044B \u043F\u0440\u043E\u043F\u0443\u0441\u0442\u0438\u0442\u044C</p></section>

<div class="over">
  <svg class="ring" width="200" height="200" viewBox="-100 -100 200 200"><circle class="r0" r="36"/><circle class="r1" r="36"/><circle class="r2" r="90"/><circle class="r3" r="90"/></svg>
  <div class="warn"><b>!</b></div><div class="tgt"><em></em><i></i><u></u></div><p class="hint" role="status"></p><div class="toasts" aria-live="polite"></div>
</div>

<section class="scr pause"><div class="pp"><h2>\u041F\u0430\u0443\u0437\u0430</h2><button class="bt a" data-a="resume">\u041F\u0440\u043E\u0434\u043E\u043B\u0436\u0438\u0442\u044C</button><button class="bt" data-a="rematch">\u041D\u0430\u0447\u0430\u0442\u044C \u0437\u0430\u043D\u043E\u0432\u043E</button><button class="bt snd" data-a="mute"></button><button class="bt" data-a="quit">\u0412 \u043C\u0435\u043D\u044E</button></div></section>

<section class="scr result"></section>

<section class="scr edit"><p class="rec"><i></i><span></span></p><div class="ed"><button class="bt a" data-a="save">\u0421\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C \u0432\u0438\u0434\u0435\u043E</button><button class="bt" data-a="edit">\u0415\u0449\u0451 \u0440\u0430\u0437</button><button class="bt" data-a="next">\u0414\u0430\u043B\u044C\u0448\u0435</button></div></section>`,Bh={},Nn="load",ig=!1,Ra="off",bp=!1,Sp=!1,Oh=!1,n_="play",ai=(e,...t)=>Bh[e]&&Bh[e](...t),Qs={x:0,y:0,run:!1},xt={},qi=(e,t)=>{e&&e.textContent!==t&&(e.textContent=t)},$l=(e,t)=>{let i=vp(t);e.style.setProperty("--ac",i),e.style.setProperty("--on",yp(i))},bs=(e,t="pop")=>{e.classList.remove(t),e.offsetWidth,e.classList.add(t)};Eo=new Map,r_=(e,t)=>{if(Eo.has(e)||t==="ult"&&!Sp)return;let i=[...Eo.values()].includes(t);Eo.set(e,t),i||(xt.b[t].classList.add("on"),ai("press",t))},ng=e=>{let t=Eo.get(e);t&&(Eo.delete(e),[...Eo.values()].includes(t)||(xt.b[t].classList.remove("on"),ai("release",t)))},k5=["main","alt","pass","dash","ult"],zh=null,Hh=0,Gh=0,Wn=null,Mp=new Set,Yl=54;f_=()=>{xt.stick.style.transform=`translate(${Hh}px,${Gh}px)`};o_=(e,t)=>{try{e.setPointerCapture(t.pointerId)}catch{}},p_=()=>{Oh?(ai("press","main"),ai("release","main")):ai("skip")};rn=null,m_=1,sg={block:"#e3261b",rebound:"#ffd400",alley:"#c05cff",steal:"#1b8dff"};tg=[];z5=(e,t,i=46)=>{let n=s=>[50+Math.sin(s*Math.PI*2)*i,50-Math.cos(s*Math.PI*2)*i].map(r=>r.toFixed(1)).join(" ");return`M${n(e)}A${i} ${i} 0 ${t-e>.5?1:0} 1 ${n(t)}`},l_=-1,c_=-1,h_=-1,eg=-1,_p=-1,u_=!1;rg=()=>{qi(kt("span",xt.b.main),Ra!=="off"?"\u041F\u0440\u044B\u0436\u043E\u043A":bp?"\u0414\u0430\u043D\u043A":"\u0411\u0440\u043E\u0441\u043E\u043A"),qi(kt("span",xt.b.alt),Ra!=="off"?"\u041E\u0442\u0431\u043E\u0440":"\u0414\u0440\u0438\u0431\u043B"),qi(kt("span",xt.b.pass),Ra!=="off"?"\u0421\u043C\u0435\u043D\u0430":"\u041F\u0430\u0441"),xt.b.main.classList.toggle("dk",bp&&Ra==="off"),xt.match.classList.toggle("def",Ra!=="off")},Rn={fighters(e,t,i=11){e=[].concat(e),t=[].concat(t),[[xt.me,e],[xt.op,t]].forEach(([n,s])=>{$l(n,s[0]),n.classList.toggle("team",s.length>1),kt(".tm",n).replaceChildren(...s.map((r,a)=>{let o=Wh("<span><i></i><u></u></span>");return o.firstChild.textContent=r.kanji,o.lastChild.textContent=r.name,$l(o,r),a||(o.className="on"),o}))}),$l(xt.match,e[0]),qi(xt.goal,"\u0434\u043E "+i),qi(kt("span",xt.b.ult),e[0].kanji),Rn.score(0,0),Rn.zone(0,0),Rn.mode("off"),Rn.dunk(!1),Rn.size(e.length),Rn.dash(2,2,0),Rn.style(0),Rn.marks([]),Rn.target(null)},active(e,t=0){let i=t?xt.op:xt.me;if([...kt(".tm",i).children].forEach((n,s)=>n.classList.toggle("on",s===e)),!t){let n=kt(".tm",i).children[e];n&&(xt.match.style.setProperty("--ac",n.style.getPropertyValue("--ac")),xt.match.style.setProperty("--on",n.style.getPropertyValue("--on")),qi(kt("span",xt.b.ult),n.firstChild.textContent))}},size(e){m_=e,xt.match.dataset.size=e},target:g_,dash:B5,style:H5,marks:O5,score(e,t,i){qi(xt.sa,""+e),qi(xt.sb,""+t);let n=i==="hero"||i===0||i==="a"?xt.me:i==="rival"||i===1||i==="b"?xt.op:null;n&&bs(n)},clock(e){let t=Math.max(0,Math.ceil(e));t!==xt.ckn&&(xt.ckn=t,qi(xt.ckb,""+t),xt.ck.classList.toggle("low",t<=5))},zone(e,t){xt.za.style.transform=`scaleX(${Vn(e,0,1)})`,xt.zb.style.transform=`scaleX(${Vn(t,0,1)})`,xt.me.classList.toggle("full",e>=1),xt.op.classList.toggle("full",t>=1);let i=e>=1;i!==Sp&&(Sp=i,xt.b.ult.classList.toggle("rdy",i))},mode(e){e!==Ra&&(Ra=e,rg())},dunk(e){!!e!==bp&&(bp=!!e,rg())},ring(e){if(!e){Oh&&(Oh=!1,xt.ring.classList.remove("on","ok"));return}Oh||(Oh=!0,xt.ring.classList.add("on")),xt.ring.style.transform=`translate(${e.x-100}px,${e.y-100}px)`;let t=e.target||.8,i=Vn(e.t<t?36+(1-e.t/t)*56:36-(e.t-t)/Math.max(.05,1-t)*26,4,96);xt.r2.setAttribute("r",i),xt.r3.setAttribute("r",i),xt.ring.classList.toggle("ok",!!e.ok)},energy(e,t){let i=Math.round(e*50)/50;i!==xt.en&&(xt.en=i,xt.stick.style.setProperty("--en",i)),xt.stick.classList.toggle("tired",!!t)},hint(e){xt.hint.classList.toggle("on",!!e),e&&qi(xt.hint,e)},toast(e,t={}){for(;xt.toasts.children.length>1;)xt.toasts.firstChild.remove();let i=Wh("<p><span></span></p>");i.firstChild.textContent=e;let n=t.col||"#ffffff";i.style.setProperty("--tc",n),i.style.setProperty("--ti",yp(n.length===7?n:"#ffffff")),xt.toasts.append(i),setTimeout(()=>i.remove(),t.dur||1300)},warn(e,t){let i=e!=null;i&&(xt.warn.style.transform=`translate(${e}px,${t}px)`),i!==xt.wOn&&(xt.wOn=i,xt.warn.classList.toggle("on",i))}},ft={input:Qs,hud:Rn,get hero(){return Vr.hero},get rival(){return null},tracks:(e,t)=>Vr.tracks(e,t),get page(){return Vr.page},get muted(){return ig},get screenName(){return Nn},init(e={}){Bh=e,$t=kt("#ui")||document.body.appendChild(Wh('<div id="ui"></div>')),$t.innerHTML=D5,Object.assign(xt,{menu:kt(".menu",$t),match:kt(".match",$t),me:kt(".me",$t),op:kt(".op",$t),sa:kt(".me .sc",$t),sb:kt(".op .sc",$t),za:kt(".me .zn i",$t),zb:kt(".op .zn i",$t),ck:kt(".ck",$t),ckb:kt(".ck b",$t),goal:kt(".ck span",$t),stick:kt(".stick",$t),knob:kt(".stick i",$t),ring:kt(".ring",$t),r2:kt(".r2",$t),r3:kt(".r3",$t),hint:kt(".hint",$t),toasts:kt(".toasts",$t),warn:kt(".warn",$t),b:{main:kt(".btn.main",$t),alt:kt(".btn.alt",$t),ult:kt(".btn.ult",$t),pass:kt(".btn.pass",$t),dash:kt(".btn.dash",$t)},marks:kt(".marks",$t),tgt:kt(".tgt",$t),tgR:kt(".tgt i",$t),sty:kt(".sty",$t),stB:kt(".sty b",$t),stS:kt(".sty span",$t),stI:kt(".sty i",$t),dash:[...$t.querySelectorAll(".btn.dash path")]}),kt(".btn.ult em",$t).style.clipPath=i_(14,37),kt(".warn",$t).style.setProperty("--bs",i_(9,30)),Vr.init($t);let t=Bh._toast;Bh._toast=i=>{Rn.toast(i),t?.(i)},kt(".a2hs button",$t).onclick=()=>{js.set("a2hs",!0),kt(".a2hs",$t).hidden=!0},kt(".pz",$t).addEventListener("click",()=>{Vh(),ai("pause")}),$t.addEventListener("click",i=>{let n=i.target.closest?.("[data-a]")?.dataset.a;n&&(n==="mute"?s_(!ig):n==="next"?Vr.next():ai(n))}),kt(".cine",$t).addEventListener("pointerdown",i=>{i.preventDefault(),p_()}),kt(".edit",$t).addEventListener("pointerdown",i=>{i.target===i.currentTarget&&n_==="play"&&xt.edit?.classList.toggle("peek")}),xt.edit=kt(".edit",$t);for(let i of["gesturestart","contextmenu","dblclick","selectstart"])document.addEventListener(i,n=>n.preventDefault());document.addEventListener("touchmove",i=>{i.cancelable&&i.preventDefault()},{passive:!1}),document.addEventListener("visibilitychange",()=>{document.hidden&&Nn==="match"&&(Vh(),ai("pause"))}),U5(),s_(!!js.get("mute",!1)),rg(),N5(),ft.screen("load")},progress(e){let t=Vn(e,0,1);kt(".ld-bar i",$t).style.transform=`scaleX(${t})`,kt(".ld-bar",$t).setAttribute("aria-valuenow",Math.round(t*100))},loadText(e){qi(kt(".ld-s",$t),e)},screen(e,t={}){Nn==="match"&&e!=="match"&&Vh(),Nn=e,document.body.dataset.screen=e,$t.dataset.screen=e;for(let i of $t.querySelectorAll(".scr")){let n=i.classList.contains(e)||e==="pause"&&i===xt.match;i.classList.toggle("show",n),i.inert=!i.classList.contains(e)}e==="menu"?(Vr.open(t.page),Rn.hint(null)):Q1(!1),e!=="match"&&e!=="cine"&&e!=="pause"&&(Rn.ring(null),Rn.warn(null),Rn.hint(null)),e!=="match"&&e!=="cine"&&Rn.target(null),e==="result"&&t_(kt(".result",$t),t),e==="edit"&&ft.editState("play",t)},editState(e,t={}){n_=e;let i=xt.edit;i.dataset.s=e,i.classList.remove("peek");let n=kt("[data-a=save]",i);t.canSave!==void 0&&(n.hidden=!t.canSave),qi(kt("[data-a=next]",i),"\u0414\u0430\u043B\u044C\u0448\u0435"),qi(n,e==="ready"?"\u041F\u043E\u0434\u0435\u043B\u0438\u0442\u044C\u0441\u044F \u0432\u0438\u0434\u0435\u043E":"\u0421\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C \u0432\u0438\u0434\u0435\u043E"),e==="rec"&&qi(kt(".rec span",i),`\u041F\u0438\u0448\u0443 \u0432\u0438\u0434\u0435\u043E ${Math.round((t.k||0)*100)}%`)}}});function G5(e){e[0]===31&&e[1]===139&&(e=Ld(e));let t=new DataView(e.buffer,e.byteOffset).getUint32(0,!0),i=JSON.parse(new TextDecoder().decode(e.subarray(4,4+t))),n=e.slice(4+t),s=new Int16Array(n.buffer,0,n.length>>1);for(let r of i.clips){let a=new Float32Array(r.n*Ge);for(let o=0;o<Ge;o++){let l=0;for(let c=0;c<r.n;c++)l+=s[r.o+o*r.n+c],a[c*Ge+o]=l*i.q[o]}qn[r.name]={...r,d:a}}for(let r of["cross","spin","shoot"])qn[r]&&(Yh(r).m=(a,o)=>Xh(qn[r],a*qn[r].fps,o));return fn=null,qn}function Xh(e,t,i){let n=e.n,s=e.d,r=Math.floor(t),a=t-r,o;e.loop?(r=(r%n+n)%n,o=(r+1)%n):(r>=n-1?(r=n-1,a=0):r<0&&(r=a=0),o=Math.min(n-1,r+1)),r*=Ge,o*=Ge;for(let l=0;l<Ge;l++)i[l]=s[r+l]+(s[o+l]-s[r+l])*a;return i}function $5(){fn={free:{},drib:{},slide:{}};for(let e in qn){let t=qn[e];t.set&&(fn[t.set][t.dir]||(fn[t.set][t.dir]=[])).push(t)}for(let e in fn)for(let t in fn[e])fn[e][t].sort((i,n)=>i.sp-n.sp)}function y_(e,t,i,n){let s=0;for(;s<e.length-1&&i>e[s+1].sp;)s++;let r=e[s],a=e[Math.min(s+1,e.length-1)],o=r===a?0:lt((i-r.sp)/(a.sp-r.sp));Xh(r,t*r.n,n);let l=r.stride;if(o>0){Xh(a,t*a.n,$h);for(let h=0;h<Ge;h++)n[h]+=($h[h]-n[h])*o;l=ot(l,a.stride,o)}let c=ot(r.sp,a.sp,o),f=lt(i/c,.35,1.6),d=f>1?Math.pow(f,.45):Math.pow(f,.6);if(Math.abs(d-1)>.01)for(let h of[31,38])n[h]=ot(.12,n[h],1),n[h+2]*=d,n[h+1]*=f<1?d:1;return qh.s=l*d,n}function Y5(e,t,i,n){if(Math.abs(e)<1e-5&&Math.abs(t)<1e-4||(e*t<0&&(n=Math.min(n,Math.max(.06,-5*e/t))),i>=n))return 0;let s=e*t<0?Math.max(0,(-8*Math.abs(t)*n-20*Math.abs(e))/(n*n))*Math.sign(e):0,r=n*n,a=r*n,o=-(s*r+6*t*n+12*e)/(2*a*r),l=(3*s*r+16*t*n+30*e)/(2*r*r),c=-(3*s*r+12*t*n+20*e)/(2*a);return((((o*i+l)*i+c)*i+s/2)*i+t)*i+e}function b_(e,t,i,n,s=.98,r=0){let a=(s-r*.35)*t,o=.2;if(n.k=0,e<o){let l=e/o;n.y=a-(1-Math.cos(l*Math.PI/2))*.12*t,n.k=1}else if(e<.5){let l=(e-o)/(.5-o);n.y=ot(a-.12*t,i,.72*l+.28*l*l)}else if(e<.84){let l=(e-.5)/.34;n.y=ot(i,a-.06*t,1.42*l-.42*l*l)}else{let l=(e-.84)/.16;n.y=a-.06*t*(1-l)**2,n.k=1}return n}var v_,qn,x_,M_,V5,W5,Yh,q5,fn,Ao,wp,$h,ag,qh,X5,__,og,Tp,lg=Mi(()=>{Z0();lo();po();zn();v_=Math.PI*2,qn={},x_=null;M_=(e="assets/mocap.bin")=>x_||(x_=fetch(e).then(t=>{if(!t.ok)throw new Error("mocap "+t.status);return t.arrayBuffer()}).then(t=>G5(new Uint8Array(t))).catch(t=>(console.warn(t.message),qn)));V5={cross:.17,legs:.18,behind:.2,spin:.2,step:.3,hesi:.26,dashOff:.1,dashDef:.08,passChest:.16,passOver:.23,passNoLook:.17,catch:.06,layupR:.56,layupL:.56,alley:.68,rebound:.38,contest:.16,screen:.18,steal:.1,blockSwat:.42,shoot:.56,fade:.56,floater:.42,fall:.42,getup:.7,land:.05},W5={layupR:[.27,.84,.75],layupL:[.27,.84,.75],alley:[.16,.8,.95],rebound:[.14,.7,.75],blockSwat:[.1,.72,1],shoot:[.15,.97,.62],fade:[.15,.97,.62],floater:[.16,.74,.45]},Yh=e=>Zs[e]||Ke[e],q5=e=>Yh(e)?p1(Yh(e)):0,fn=null,Ao=new Float32Array(Ge),wp=new Float32Array(Ge),$h=new Float32Array(Ge),ag=new Float32Array(Ge),qh={s:0};X5=(e,t,i)=>{for(let n=0;n<Ge;n++)e[n]+=t[n]*i};__=[31,38],og=new Float32Array(4),Tp=class{constructor(t){this.p=t,this.ph=Math.random(),this.t=Math.random()*9,this.moving=!1,this.last=new Float32Array(Ge),this.prev=new Float32Array(Ge),this.x0=new Float32Array(Ge),this.v0=new Float32Array(Ge),this.bt=9,this.bT=.2,this.sw=0,this.has0=!1,this.ax=this.az=this.lx=this.lz=0,this.vx=this.vz=0,this.idW=1,this.rate=2,this.step=0,this.hs=[0,1].map(()=>({x:new Float32Array(3),v:new Float32Array(3),p:[0,0,0],w:0,on:!1})),this.lk=[0,0],this.lkv=[0,0],this.cb=0,this.cbv=0,this.ft=[0,1].map(()=>({on:!1,x:0,z:0,ox:0,oz:0,tx:0,tz:0,st:9,h:0,init:!1})),this.slip=0,this.plant=!0}get KEY(){return V5}get AIR(){return W5}dur(t){let i=qn[t];return i?(i.n-(i.loop?0:1))/i.fps:q5(t)}clip(t,i,n){if(t==="layupL"&&qn.layupR)return this.clip("layupR",i,n),n.set(Dr(n)),n;let s=qn[t];if(this.mvd||(this.moving=!1),s)return Xh(s,i*s.fps,n);let r=Yh(t);return r?(kn(r,i,n),kn(r,i+.035,$h),kn(r,i+.018,ag),n.set($h.subarray(0,6),0),n.set($h.subarray(31,45),31),n.set(ag.subarray(6,12),6),n):(n.set(ni),n)}has(t){return!!(qn[t]||Yh(t))}move(t,i,{mx:n=0,mz:s=0,sp:r=0,run:a=0,has:o=!1,hand:l=-1,def:c=!1,u:f=-1}={}){fn||$5(),this.moving=this.mvd=!0,this.t+=i;let d=this.p,h=d.ch.scale,u=Math.hypot(n,s)||1;if(n/=u,s/=u,r/=h,i>1e-5){let L=d.ch.yaw,z=(d.v.x-this.vx)/i,$=(d.v.z-this.vz)/i,K=1-Math.exp(-14*i);this.vx=d.v.x,this.vz=d.v.z,this.ax+=(lt((z*Math.cos(L)-$*Math.sin(L))/h,-26,26)-this.ax)*K,this.az+=(lt((z*Math.sin(L)+$*Math.cos(L))/h,-26,26)-this.az)*K}let p=o&&l>0,v=o?fn.drib:c&&a<.5?fn.slide:fn.free,m=o?qn.idleD:c?null:qn.idleF,g=m?Xh(m,this.t*m.fps,ag):o?$s:c?Ei:ni;p&&(n=-n);let y=Je(.12,1.1,r),S=this.ph+(p?.5:0),w=1.4;if(fn.free.F){wp.fill(0);let L=0,z=0,$=[["F",Math.max(0,s)**2],["B",Math.max(0,-s)**2],["L",Math.max(0,n)**2],["R",Math.max(0,-n)**2]];for(let[K,q]of $)if(q>.02){let nt=v[K]||fn.free[K]||fn.drib[K]||fn.free.F;y_(nt,S,r,Ao);let Y=nt[nt.length-1].sp;if(o&&K==="F"&&fn.free.F&&r>Y){let rt=Je(Y,Y*1.35,r),Pt=qh.s,Nt=Ao.slice(23,31),ue=Ao[0];y_(fn.free.F,S,r,og.q||(og.q=new Float32Array(Ge)));for(let j=0;j<Ge;j++)Ao[j]+=(og.q[j]-Ao[j])*rt;Ao.set(Nt,23),qh.s=ot(Pt,qh.s,rt)}X5(wp,Ao,q),z+=qh.s*q,L+=q}if(L>0){for(let K=0;K<Ge;K++)wp[K]/=L;w=z/L}t.set(g),y>0&&L>0&&qs(t,t,wp,y)}else{let L=S*v_;m1(t,g,L,n,s,r),c&&!o&&r>.4&&a<.5&&v1(t,L,n,s),a>.02?g1(t,L,a,o?-1:0):!o&&!c&&s>.5?Yd(t,L,r/6):o&&Yd(t,L,r/7,1),w=ot(1.1,2.5,Je(1,6.5,r))}o&&fn.free.F&&a>.3&&(t[23]=ot(t[23],.34,.5)),p&&t.set(Dr(t)),this.ph=(this.ph+i*Math.max(r/Math.max(.5,w),r>.12?.55*y:0))%1,this.stride=w*h,this.idW=1-y;let M=this.ax,_=this.az,x=Math.hypot(M,_),b=lt(M*.011,-.17,.17),P=lt(_*.0085,-.14,.13);t[1]+=b*.75,t[2]+=P*.7,t[3]+=P*.7,t[5]-=b*.8,t[6]+=P*.5,t[8]-=b*.5,t[12]-=P*1,t[14]+=b*1.1,t[0]-=Math.min(.1,x*.0055);let R=this.idW,k=Math.sin(this.t*1.15),N=Math.sin(this.t*2.5);if(R>.01){let L=c||o?.6:1;if(t[1]+=k*.022*R*L,t[5]+=k*.035*R*L,t[8]-=k*.03*R*L,t[4]+=Math.sin(this.t*.7)*.05*R,t[0]+=(N*.005-Math.abs(k)*.006)*R,o){let z=f>=0?Math.cos(f*v_):Math.sin(this.t*5),$=p?-1:1;t[0]+=(z*.5+.5)*.035*R-.03*R,t[6]-=z*.035*R,t[8]+=(.5-z*.5)*.05*R*$,t[10]+=z*.05*R*$,t[12]+=z*.03*R}}return this.rate=r>.6?lt(r/Math.max(.5,w)*(r/w<1.15?2:1),1.35,2.5):1.9,t}switch(t=.24){this.sw=t}blend(t,i,n){if(this.has0||(this.last.set(i),this.prev.set(i),this.pd=1/60,this.has0=!0),this.sw){let a=Math.max(this.pd||.016666666666666666,.001);for(let o=0;o<Ge;o++){let l=this.last[o]-i[o],c=(this.last[o]-this.prev[o])/a;c*l>0&&(c*=.25),this.x0[o]=l,this.v0[o]=lt(c,-9,9)}this.bt=0,this.bT=this.sw,this.sw=0}this.bt+=n;let s=this.bt,r=i;if(n>1e-5&&this.prev.set(this.last),s<this.bT)for(let a=0;a<Ge;a++)t[a]=r[a]+Y5(this.x0[a],this.v0[a],s,this.bT);else t!==r&&t.set(r);return n>1e-5&&(this.pd=n),this.last.set(t),t}post(t,i,n=null){let s=this.p,r=s.ch,a=r.scale;i<1e-5&&(i=0);let o=Math.min(i,1/30),l=this.moving?this.az:0;if(this.cbv+=((-l*.006-this.cb)*130-this.cbv*13)*o,this.cb=lt(this.cb+this.cbv*o,-.16,.16),t[9]+=this.cb,t[12]-=this.cb*.8,!this.moving&&s.pos.y<.02){this.t+=i;let u=Math.sin(this.t*1.3),p=Math.sin(this.t*2.9);t[0]+=p*.005,t[1]+=u*.012,t[5]+=u*.02,t[8]-=u*.025,t[7]+=Math.sin(this.t*.83)*.04,t[9]-=p*.022,t[12]+=p*.018,t[16]+=p*.015,t[24]+=p*.015,t[17]+=Math.sin(this.t*1.9)*.015,t[25]+=Math.cos(this.t*1.7)*.015}let c=0,f=0;if(n){let u=n.x-s.pos.x,p=n.z-s.pos.z,v=Math.hypot(u,p);if(v>.4){let m=t[4]+t[7]+t[10],g=ha(r.yaw+m+t[13],Math.atan2(u,p));Math.abs(g)<2.3&&(c=lt(g,-1.05,1.05),f=lt(-Math.atan2(n.y-(s.pos.y+1.62*a),v)-(t[3]+t[6]+t[9]+t[12]),-.5,.5)*.7)}}for(let[u,p]of[[0,c],[1,f]])this.lkv[u]+=((p-this.lk[u])*150-this.lkv[u]*21)*o,this.lk[u]+=this.lkv[u]*o;t[13]+=this.lk[0]*.8,t[10]+=this.lk[0]*.16,t[12]+=this.lk[1];let d=this.moving?420:2200,h=this.moving?25:62;for(let[u,p]of[[0,15],[1,23]]){let v=this.hs[u];if(!v.on||!i){if(!v.on)for(let m=0;m<3;m++)v.x[m]=t[p+m],v.v[m]=0;v.on=!0}else for(let m=0;m<2;m++)for(let g=0;g<3;g++)v.v[g]+=((t[p+g]-v.x[g])*d-v.v[g]*h)*o/2,v.x[g]+=v.v[g]*o/2,Math.abs(v.x[g]-t[p+g])>.5&&(v.x[g]=t[p+g],v.v[g]=0);for(let m=0;m<3;m++)t[p+m]=v.x[m]}for(let u=0;u<2;u++){let p=u?r.ik.R:r.ik.L,v=this.hs[u];p.w>0&&(v.p[0]=p.p.x,v.p[1]=p.p.y,v.p[2]=p.p.z),v.w+=(p.w-v.w)*(1-Math.exp(-(p.w>v.w?30:18)*i)),v.w>.01?(p.w=v.w,p.p.set(v.p[0],v.p[1],v.p[2])):p.w=0}return this.mvd=!1,this.feet(t,i),t}feet(t,i){let n=this.p,s=n.ch,r=s.scale,a=Math.cos(s.yaw),o=Math.sin(s.yaw),l=n.pos.x,c=n.pos.z,f=this.plant&&n.pos.y<.02&&Math.abs(s.pitch||0)<.02&&Math.abs(s.roll||0)<.02&&!s.spin,d=Math.hypot(n.v.x,n.v.z);this.slip=0;for(let h=0;h<2;h++){let u=this.ft[h],p=this.ft[1-h],v=__[h],m=h?-1:1,g=t[v]*m*r,y=t[v+2]*r,S=l+g*a+y*o,w=c-g*o+y*a;if(!f||!u.init){u.on=!1,u.ox=u.oz=0,u.tx=S,u.tz=w,u.st=9,u.init=f;continue}if(!i){this.put(t,v,m,S+u.ox,w+u.oz,a,o,r,l,c);continue}let M=Math.hypot(S-u.tx,w-u.tz)/i,_=t[v+1];if(u.tx=S,u.tz=w,M>25){u.on=!1,u.ox=u.oz=0,u.st=9;continue}u.st+=i;let x=_<.055,b=d>.6?.3*r:.13*r,P=0;if(u.on){let R=u.x-S,k=u.z-w,N=Math.hypot(R,k);u.ox=R,u.oz=k,x?N>b&&(d>.6||p.on||N>.34*r)&&(u.on=!1,u.st=0,u.h=Math.min(.1,.035+N*.18)*(d>2.5?.4:1)):u.on=!1}if(!u.on){let R=u.st<.22?15:11,k=Math.exp(-R*i);u.ox*=k,u.oz*=k,u.st<.2&&(P=Math.sin(u.st/.2*Math.PI)*u.h),x&&u.st>.19&&M<(d>.6?1.5:.8)&&(u.on=!0,u.x=S+u.ox,u.z=w+u.oz)}this.put(t,v,m,S+u.ox,w+u.oz,a,o,r,l,c),t[v+1]+=P,P>.01&&(t[v+3]+=P*3)}if(f){let h=0;for(let u=0;u<2;u++)if(this.ft[u].on){let p=__[u],v=t[p]*(u?-1:1)-t[1]-(u?-.09:.09),m=t[p+2]-t[2],g=.98+t[0]-.084-t[p+1]-Math.sin(Math.max(0,Math.min(1.2,t[p+3])))*.075,y=.885*.885-v*v-m*m;y>.1&&(h=Math.max(h,g-Math.sqrt(y)))}this.dr=ot(this.dr||0,lt(h,0,.16),1-Math.exp(-25*i)),t[0]-=this.dr}}put(t,i,n,s,r,a,o,l,c,f){let d=s-c,h=r-f;t[i]=(d*a-h*o)/l*n,t[i+2]=(d*o+h*a)/l}}});var Kl,K5,Ca,Ni,bI,Ep,cg,Z5,Ap,J5,S_=Mi(()=>{lo();po();so();zn();mo();ua();Mo();lg();Kl={cross:{d:.3,v:7.4,b:.35},legs:{d:.32,v:2.2,b:.3},behind:{d:.34,v:7,b:.4},spin:{d:.42,v:7.2,b:.4},step:{d:.4,v:7.8,b:0},hesi:{d:.36,v:8.6,b:.75}},K5={cross:.34,legs:.36,behind:.38,spin:.46,step:.46,hesi:.4},Ca=new Float32Array(Ge),Ni=new Float32Array(Ge),bI=V(0,0,0),Ep=V(),cg=V(),Z5={},Ap=class{constructor(t,i,n){this.ch=new El(t,i,n),this.an=new Tp(this),this.sk=t.st,this.team=0,this.mates=[],this.opps=[],this.dashN=this.dashM=2,this.catchT=0,this.spec=this.ch.spec,this.v=V(),this.mx=0,this.mz=0,this.state="move",this.st=0,this.has=!1,this.hand=-1,this.dph=0,this.ph=0,this.cdF=0,this.cdS=0,this.cdJ=0,this.combo=0,this.comboT=0,this.y=0,this.lag=0,this.exposed=0,this.en=1,this.sprint=!1,this.boost=0,this.sep=0,this.kind="cross",this.runK=0,this.ai=null,this.cine=null,this.stat={pts:0,dunk:0,three:0,ankle:0,block:0,steal:0,perfect:0,ult:0,best:0}}get pos(){return this.ch.pos}set(t,i=.1){this.an.switch(lt(i*1.8,.08,.3)),this.state=t,this.st=0}tune(){let t=this.sk;this.spd=4.3+t.spd,this.dashM=this.dashN=(t.dash||0)>.75?3:2,this.dashR=1/ot(3.2,1.9,lt(t.dash||0))}busy(){return this.state!=="move"}airborne(){return this.state==="block"&&this.st>.13&&this.st<.62}place(t,i,n){this.pos.set(t,0,i),this.v.set(0,0,0),this.ch.yaw=n,this.ch.pitch=this.ch.roll=0,this.ch.sq=1,this.y=0,this.state="move",this.st=0,this.catchT=0,this.lag=0,this.exposed=0,this.combo=0,this.boost=this.sep=0,this.en=1,this.runK=0,this.ch.last.copy(this.pos)}act(t,{rate:i=1,fade:n=.08,from:s=0,hold:r=!1}={}){this.an.switch(Math.max(.02,n*1.6)),this.cine={clip:t,t:s,rate:i,hold:r}}dribPos(t){let i=this.ch.scale,n=this.ch.yaw,s=this.hand*(.4-this.runK*.04)*i,r=(.4+this.runK*.42)*i;t.set(this.pos.x+Math.cos(n)*s+Math.sin(n)*r,0,this.pos.z-Math.sin(n)*s+Math.cos(n)*r);let a=b_(this.dph,i,hn,Z5);return t.y=a.y,t}update(t,i,n,s){let r=this.ch;this.st+=t,this.catchT-=t,this.dashN=Math.min(this.dashM,this.dashN+t*this.dashR),this.cdF-=t,this.cdS-=t,this.cdJ-=t,this.lag-=t,this.exposed-=t,this.comboT-=t,this.boost-=t,this.sep-=t,this.comboT<0&&(this.combo=0);let a=1;if(r.ik.L.w=r.ik.R.w=0,this.cine)this.cine.t+=t*this.cine.rate,this.cine.clip instanceof Float32Array?Ni.set(this.cine.clip):kn(this.cine.clip,this.cine.t,Ni);else{let o=this.v.x,l=this.v.z,c=this.state==="move"&&Math.hypot(this.mx,this.mz)>.5,f=this.sprint&&c&&this.en>0&&!this.tired;this.run=f,this.en=lt(this.en+t*(f?-.2:c?.16:.3)),this.en<=0?this.tired=!0:this.en>.3&&(this.tired=!1),this.runK=Ti(this.runK,f?1:0,8,t);let d=this.spd*(this.has?.94:1)*(f?1.46:1)*(this.boost>0?1.28:1),h=0,u=0,p=this.state;if(p==="move"){let _=Math.hypot(this.mx,this.mz),x=_>1?1/_:1;this.lag>0&&(d*=.35),h=this.mx*x*d,u=this.mz*x*d;let b=f?7:12;this.v.x=Ti(this.v.x,h,b,t),this.v.z=Ti(this.v.z,u,b,t)}else if(p==="feint"){let _=Kl[this.kind],x=this.kind==="hesi"?Je(.2,.3,this.st):1-Je(_.d*.55,_.d,this.st),b=this.kind==="hesi"?.15*(1-x):1-x;this.v.x=this.fx*_.v*x+this.mx*this.spd*b,this.v.z=this.fz*_.v*x+this.mz*this.spd*b,this.st>_.d&&(this.boost=_.b,this.set("move",.1))}else if(p==="dash"){let x=1-Je(.14300000000000002,.26,this.st),b=10.5+(this.sk.dash||0)*2;this.v.x=this.fx*b*x+this.mx*this.spd*1.3*(1-x),this.v.z=this.fz*b*x+this.mz*this.spd*1.3*(1-x),this.st>.26&&(this.boost=.45,this.set("move",.1))}else if(p==="pass")this.v.multiplyScalar(Math.exp(-4*t)),this.st>.42&&this.set("move",.14);else if(p==="steal"){let _=this.st<.16?1:0;this.v.x=Ti(this.v.x,this.fx*9*_,30,t),this.v.z=Ti(this.v.z,this.fz*9*_,30,t),this.st>.5&&this.set("move",.15)}else p==="dunk"||p==="hang"||p==="shoot"?p==="shoot"?this.v.multiplyScalar(Math.exp(-5*t)):this.v.set(0,0,0):p==="block"?(this.st<.3?(this.v.x=Ti(this.v.x,this.fx||0,14,t),this.v.z=Ti(this.v.z,this.fz||0,14,t)):this.v.multiplyScalar(Math.exp(-3*t)),this.st>.95&&this.set("move",.15)):this.v.multiplyScalar(Math.exp(-7*t));p!=="dunk"&&p!=="hang"&&(this.pos.x=lt(this.pos.x+this.v.x*t,-nn.hw+.3,nn.hw-.3),this.pos.z=lt(this.pos.z+this.v.z*t,nn.z0+.5,nn.z1-.4)),Math.hypot(this.v.x-o,this.v.z-l)>42*t&&p==="move"&&t>0&&Math.random()<6*t&&O.sfx("squeak",{v:.3,rate:qt(.9,1.15)});let m=Math.hypot(this.v.x,this.v.z);this.ph+=t*(3+m*2.05);let g=Math.atan2(-this.pos.x,-this.pos.z);if(p==="move"){let _;if(this.has){if(_=g,m>1.2&&(this.run||Math.hypot(this.pos.x,this.pos.z)>9.5))_=Math.atan2(this.v.x,this.v.z);else if(m>1.2){let x=Math.atan2(this.v.x,this.v.z);_=g+lt(ha(g,x),-1.9,1.9)*.8}}else _=n?n.has||J.loose!==!0?Math.atan2(n.pos.x-this.pos.x,n.pos.z-this.pos.z):Math.atan2(s.pos.x-this.pos.x,s.pos.z-this.pos.z):g;r.yaw+=ha(r.yaw,_)*(1-Math.exp(-11*t))}let y=Math.sin(r.yaw),S=Math.cos(r.yaw),w=m>.1?(this.v.x*y+this.v.z*S)/m:0,M=m>.1?(this.v.x*S-this.v.z*y)/m:0;if(p==="move"||p==="feint"||p==="dash"){let _=!this.has&&n&&(n.has||n.state==="shoot")&&Math.hypot(n.pos.x-this.pos.x,n.pos.z-this.pos.z)<5;if(this.an.move(Ni,t,{mx:M,mz:w,sp:m,run:this.runK,has:this.has,hand:this.hand,def:_}),p==="dash"&&(this.an.clip(this.has?"dashOff":"dashDef",this.st,Ca),this.has&&this.hand>0&&Ca.set(Dr(Ca)),qs(Ni,Ni,Ca,Math.min(1,Math.sin(lt(this.st/.28)*Math.PI)*1.5))),this.has){this.dph+=t*(p==="feint"?1/Kl[this.kind].d:this.an.rate||1.9+m*.1),this.dph>=1&&(this.dph-=1);let x=this._b;this._b=this.dph>.5,this._b&&!x&&(O.sfx("bounce",{v:.55,rate:qt(.95,1.06)}),m>3&&Re("dust",Ep.set(s.pos.x,.03,s.pos.z),{n:2,spd:.8,size:.16,life:.3})),this.dribPos(Ep);let b=this.hand<0?r.ik.R:r.ik.L,P=r.scale;cg.copy(Ep),cg.y=Math.max(Ep.y+.15*P,.8*P),r.toBody(cg,b.p),b.w=p==="feint"?.5:.95}if(p==="feint"){let x=Kl[this.kind],b=lt(this.st/x.d),P=Zs[this.kind];P?(kn(P,b*K5[this.kind],Ca),this.from0>0&&Ca.set(Dr(Ca)),qs(Ni,Ni,Ca,Math.min(1,Math.sin(b*Math.PI)*1.6))):Ni[0]-=Math.sin(b*Math.PI)*.16,Ni[8]-=M*.4*Math.sin(b*Math.PI),this.kind==="spin"&&(r.yaw=this.y0+D.io(b)*Math.PI*2*this.fs)}}else if(p==="shoot"){let _=Math.min(this.st,this.rel?9:.5)+0;!this.rel&&this.st>.5&&(this.st=Math.min(this.st,1.05)),this.ct=this.rel?this.relClip+(this.st-this.relSt):Math.min(this.st,.5),kn(this.clip,this.ct,Ni);let x=lt((this.ct-.15)/.82);this.y=4*x*(1-x)*.62;let b=g;r.yaw+=ha(r.yaw,b)*(1-Math.exp(-16*t)),this.rel&&this.ct>1.35&&this.set("move",.15)}else if(p==="pass")this.an.clip(this.pk||"passChest",this.st,Ni),this.pk!=="passNoLook"&&(r.yaw+=ha(r.yaw,this.pdir)*(1-Math.exp(-22*t)));else if(p==="pump")kn(Ke.shoot,this.st<.26?this.st:Math.max(0,.52-this.st),Ni),this.st>.5&&this.set("move",.1);else if(p==="dunk")this.dunkPose(t,g);else if(p==="hang"){Ni.set(mh);let _=Math.sin(this.st*7)*Math.exp(-this.st*1.6);r.pitch=-.28*_,this.st>this.hangD&&(this.y=Math.max(0,this.y-(this.st-this.hangD)*9*t*3),r.pitch=Ti(r.pitch,0,10,t),this.y<=0&&(this.set("land",.06),O.sfx("bounce",{v:.5,rate:.6}),Re("dust",this.pos,{n:8,spd:2,size:.35})))}else if(p==="land")Ni.set(gn),r.pitch=0,this.st>.28&&this.set("move",.2);else if(p==="block"){kn(this.swat?Ke.swat:Ke.block,this.swat?this.st-this.swat:this.st,Ni);let _=lt((this.st-.1)/.56);this.y=4*_*(1-_)*1.05}else p==="steal"?kn(Ke.steal,this.st,Ni):p==="wind"?kn(Ke.wind,this.st,Ni):p==="fall"?(kn(Ke.fall,this.st,Ni),this.st>1.72&&this.set("move",.15)):p==="emote"&&(Ni.set(this.emote),this.st>this.emD&&this.set("move",.2));this.pos.y=this.y,(p==="move"||p==="fall"||p==="feint"||p==="steal")&&(this.y=Math.max(0,this.y-6*t))}this.an.plant=!this.cine,this.an.blend(r.pose,Ni,t),this.an.post(r.pose,t,this.cine?null:this.has?n&&this.state==="move"&&this.runK<.4?n.ch.headPos(J5):null:this.state==="fall"?null:s.pos),r.solve()}dunkPose(t,i){let n=this.ch,s=this.dk;s.u+=t/s.dur;let r=s.u;kn(s.clip,Math.min(r,.999),Ni);let a=Je(.08,ya-.03,r),o=n.scale,l=3.2-2.18*o;this.pos.x=ot(s.x0,s.x1,a),this.pos.z=ot(s.z0,s.z1,a);let c=lt((r-.1)/(.5-.1));this.y=r<.5?s.peak*(1-(1-c)**2):ot(s.peak,l,Je(.5,ya,r)),r<.1&&(this.y=0);let f=Math.atan2(s.x1-s.x0,s.z1-s.z0);s.d<.5&&(f=i),n.yaw+=ha(n.yaw,f)*.3,n.spin=0,n.pitch=0,s.name==="spin360"&&(n.yaw=f-D.io(lt((r-.14)/.46))*Math.PI*2),s.name==="flip"&&(n.pitch=D.io(lt((r-.15)/.4))*Math.PI*2)}},J5=V()});async function T_(e,t,i,n,s){let r=window.MediaRecorder;if(!r||!e.captureStream)throw new Error("unsupported");let a=["video/mp4;codecs=avc1.42E01E,mp4a.40.2","video/mp4","video/webm;codecs=vp9,opus","video/webm"].find(d=>r.isTypeSupported(d));if(!a)throw new Error("unsupported");let o=e.captureStream(60);O.stream?.()?.getAudioTracks().forEach(d=>o.addTrack(d));let c=new r(o,{mimeType:a,videoBitsPerSecond:12e6}),f=[];return c.ondataavailable=d=>d.data.size&&f.push(d.data),new Promise((d,h)=>{c.onerror=h,c.onstop=()=>{d(new File(f,"dunk-edit."+(a.includes("mp4")?"mp4":"webm"),{type:a.split(";")[0]}))},c.start(500),s?.("rec"),tr.start(t,i,n,()=>setTimeout(()=>c.state!=="inactive"&&c.stop(),150))})}var Rp,hg,Zl,Kh,Zh,Pa,$i,w_,Se,Wr,Ia,Ro,Zt,La,tr,Cp,Pp=Mi(()=>{so();zn();Mo();Nl();mo();ua();po();Rp=330,hg=[],Zl=0,Kh=0,Zh=0,Pa=[],$i={clips:[],reset(){this.clips=[],Pa=[],Zl=Kh=0,Zh=0},cut(){for(let e of Pa)this.save(e);Pa=[],Kh=0},push(e,t,i){if(i<=0)return;Zh+=i;let n=e[0].ch.skel.boneMatrices.length,s=hg[Zl];(!s||s.m.length!==n*e.length)&&(s=hg[Zl]={m:new Float32Array(n*e.length),p:new Float32Array(3),t:0});for(let r=0;r<e.length;r++)s.m.set(e[r].ch.skel.boneMatrices,r*n);s.p[0]=t.pos.x,s.p[1]=t.pos.y,s.p[2]=t.pos.z,s.t=Zh,Zl=(Zl+1)%Rp,Kh=Math.min(Rp,Kh+1);for(let r=Pa.length-1;r>=0;r--)Zh>Pa[r].t+.8&&(this.save(Pa[r]),Pa.splice(r,1))},mark(e,t,i,n=0,s=0){Pa.push({kind:e,who:t,foe:t.foe,hero:t.team===0,rank:i,t:Zh+n,pts:s})},save(e){let t=[],i=e.who.ch.skel.boneMatrices.length,n=(r,a)=>r.m.slice(a.n*i,a.n*i+i);for(let r=Kh-1;r>=0;r--){let a=hg[(Zl-1-r+Rp*2)%Rp];a.t>=e.t-1.9&&a.t<=e.t+.8&&t.push({a:n(a,e.who),b:n(a,e.foe),p:a.p.slice(),t:a.t-e.t})}if(t.length<20||t[0].t>-.3)return;this.clips.push({...e,fr:t});let s=this.clips.length>9?this.clips.reduce((r,a)=>a.rank+(a.hero?5:0)<r.rank+(r.hero?5:0)?a:r):null;s&&this.clips.splice(this.clips.indexOf(s),1)},count(){return this.cut(),this.clips.length}},w_={ult:["\u0417\u041E\u041D\u0410","\u6975"],poster:["\u041F\u041E\u0421\u0422\u0415\u0420","\u30C9\u30A9\u30F3"],dunk:["\u0414\u0410\u041D\u041A","\u30C9\u30AC\u30A1\u30F3"],three:["\u0418\u0417 \u041A\u041E\u0421\u041C\u041E\u0421\u0410","\u30B9\u30D1\u30C3"],perfect:["\u0418\u0414\u0415\u0410\u041B\u042C\u041D\u041E","\u30B9\u30C3"],ankle:["\u0423\u041F\u0410\u041B","\u30BA\u30B6\u30A1"],block:["\u041D\u0415\u0422","\u30C9\u30AC\u30C3"],steal:["\u041C\u041E\u0401","\u30D0\u30B7\u30C3"],shot:["\u0427\u0418\u0421\u0422\u041E","\u30B9\u30D1\u30C3"]},Se=V(),Wr=V(),Ia=V(),Ro=V(),Zt=null,La=null,tr={get on(){return!!Zt},length:11,start(e,t,i,n){this.stop();let s=$i.clips.filter(a=>a.hero).sort((a,o)=>o.rank-a.rank).slice(0,5);if(s.length<3&&(s=s.concat($i.clips.filter(a=>!a.hero).sort((a,o)=>o.rank-a.rank).slice(0,3-s.length))),!s.length){n();return}let r=s[0];s=s.filter(a=>a!==r).sort((a,o)=>a.t-o.t),s.push(r),Bl(),at.visible=!0;for(let a of t)a.cine=null,a.ch.playback=!0,a.ch.visible=!1,a.ch.auraTo=0,a.ch.clearGhosts(),a.ch.sil(0);La||=new Hr({color:"#fff",color2:"#fff",width:.16,n:26,add:!0}),Zt={h:e,r:t.find(a=>a.team),all:t,cl:s,t:0,done:n,i:-1,seg:-1,win:i,ofs:2,last:-1},O.lowpass(2e4,.01),O.rate(1,.01),O.duck(1,.01),O.music(null,{fade:.15}),O.prepare?.("edit"),J.mode="edit",this.length=(Zt.ofs+s.length*4+5)*xs,At.barsTo=innerWidth<innerHeight?.035:.07},stop(){if(Zt){for(let e of Zt.all)e.ch.playback=!1,e.ch.sil(0),e.ch.visible=!0,e.ch.face(0);Ue(null),pe.visible=!0,La?.clear(),At.barsTo=0,At.linesHold=0,J.cam=null,Zt=null}},skip(){if(Zt){let e=Zt.done;this.stop(),e()}},update(e){if(!Zt)return;let{h:t,r:i}=Zt;if(Zt.t+=e,!Zt.mus&&Zt.t>=xs-.02)Zt.mus=1,Zt.t=xs,O.music("edit",{fade:0,v:1,restart:!0});else if(Zt.mus){let u=xs+O.musicTime();Math.abs(u-Zt.t)<.6&&(Zt.t=Math.max(Zt.t-e*.5,ot(Zt.t,u,.25)))}let n=Zt.t/xs;if(at.update(e),n<Zt.ofs){if(Zt.seg!==0){Zt.seg=0;let u=t.spec;t.ch.playback=!1,t.ch.visible=!0,t.ch.setLod?.(0),t.pos.set(0,0,4),t.ch.yaw=0,t.ch.pitch=0,t.y=0,t.act(xa,{fade:.001,hold:!0}),t.ch.face(1),i.ch.visible=!1,at.visible=!1,pe.visible=!1,Ue(1,"#0a0508","#2a2026",u.c1),O.sfx("heartbeat",{v:.8}),Os([.4,"#0a0508","#ffffff",.42]),ki(p=>{t.ch.headPos(Se),Qt(Wr.set(Se.x+.1,Se.y,Se.z+(.75-p*.22)*ie()),Ia.set(Se.x,Se.y,Se.z),40,-.12+p*.1)})}n>1&&Zt.seg===0&&!Zt.nm&&(Zt.nm=1,si(t.spec.name,{font:"dela",size:.8,y:-.35,rot:-.08,col:"#fff",stroke:t.spec.c1,dur:.5,anim:"slam"}),O.sfx("don",{v:.8}),le(.6,.04)),t.update(e,e,i,at),t.ch.update(e,e);return}let s=n-Zt.ofs,r=Math.floor(s/4),a=s-r*4;if(Gn.hype(.7),r>=Zt.cl.length)return this.outro(s-Zt.cl.length*4,e);let o=Zt.cl[r],l=o.who,c=o.foe,f=l.spec,d=r*100+(a<1?0:a<2?1:a<2.5?2:a<3?3:a<3.5?4:5);if(r!==Zt.i){Zt.i=r;for(let u of Zt.all)u.ch.playback=!0,u.ch.visible=u===l||u===c,u.ch.clearGhosts();l.ch.setLod?.(0),c.ch.setLod?.(0),at.visible=!0,La.clear(),La.set?.({color:f.auraB,color2:f.aura,width:.2}),l.ch.face(1),c.ch.face(3),Zt.pat=ze([0,1,2]),Zt.sd=Math.random()<.5?-1:1}let h=a<1?ot(-1.75,-.55,a):a<1.35?ot(-.55,-.3,(a-1)/.35):a<2?ot(-.3,0,((a-1.35)/.65)**1.4):a<3?ot(0,.12,a-2):ot(.12,.78,a-3);this.pose(o,h),Zt.now=h,d!==Zt.seg&&(Zt.seg=d,this.cut(d%100,o,l,c,f,r)),a<2&&Math.floor(Zt.t*14)!==Zt.last&&(Zt.last=Math.floor(Zt.t*14),a<1&&l.ch.ghost(.22,.55)),La.on=!0,La.push(at.pos),La.update(e),l.ch.update(e,e),c.ch.update(e,e)},pose(e,t){let i=e.fr,n=1;for(;n<i.length-1&&i[n].t<t;)n++;let s=i[n-1],r=i[n],a=lt((t-s.t)/Math.max(1e-4,r.t-s.t)),o=Math.hypot(s.p[0]-r.p[0],s.p[1]-r.p[1],s.p[2]-r.p[2])>1.5;for(let[l,c]of[[e.who.ch,"a"],[e.foe.ch,"b"]]){let f=l.skel.boneMatrices,d=s[c],h=r[c];for(let u=0;u<f.length;u++)f[u]=d[u]+(h[u]-d[u])*a;l.skel.boneTexture.needsUpdate=!0}at.pos.set(ot(s.p[0],r.p[0],o?1:a),ot(s.p[1],r.p[1],o?1:a),ot(s.p[2],r.p[2],o?1:a))},subject(e,t){return e.ch.chestPos(t)},cut(e,t,i,n,s,r){let a=ie(),o=Zt.sd,l=["ult","poster","dunk"].includes(t.kind),c=["three","perfect","shot"].includes(t.kind),f=h=>(i.ch.chestPos(h),h),d=[h=>{f(Se),Qt(Wr.set(Se.x+o*(2.7-h)*a,.55,Se.z+2*a),Ia.set(Se.x,Se.y+.1,Se.z),56,o*.14)},h=>{f(Se),i.ch.headPos(Ro),Qt(Wr.set(Ro.x-o*.85*a,Ro.y-.1,Ro.z+(1.1-h*.3)*a),Ia.set(Ro.x,Ro.y-.12,Ro.z),48,-o*.15)},h=>{f(Se),Qt(Wr.set(Se.x-o*3.2*a,1.5,Se.z+.5),Ia.set(Se.x,Se.y+.1,Se.z),50,o*.08)},h=>{f(Se),Qt(Wr.set(Se.x+o*1.2,Se.y+2.2,Se.z+1.7*a),Ia.set(Se.x,Se.y,Se.z),58,o*.22)},h=>{Qt(Wr.set(o*1.6,3.5+h*.3,-1),Ia.set(ot(0,f(Se).x,.8),ot(3,Se.y+.3,.8),Se.z*.8),64,-o*.1)},h=>{Qt(Wr.set(o*(2-h*.5)*a,.5,2.5*a),Ia.set(0,2.7,.1),58,o*.12)},h=>{Se.copy(at.pos),Qt(Wr.set(Se.x+o*.6,Math.max(.6,Se.y-.7*a),Se.z+1.9*a),Ia.set(Se.x,Se.y+.1,Se.z),58,o*.1)}];if(e===0)Ue(null),pe.visible=!0,Cp(i,0),Cp(n,0),ki(d[ze([0,2])]),We("#fff",.55),le(.5,.04,.22,.8),At.linesHold=.35,O.sfx("whoosh",{v:.35});else if(e===1)Zt.sd=-o,Math.random()<.55&&(Ue(ze([0,1,0]),s.voidA,s.voidB,s.voidC,qt(-.8,.8)),pe.visible=!1,n.ch.visible=t.kind==="ankle"||t.kind==="block"||t.kind==="steal",Math.random()<.4&&i.ch.sil(1,s.ink)),ki(d[ze(c?[1,6]:[1,0,3])]),At.linesHold=.15,le(.35,.03,.08,.4);else if(e===2){Ue(null),pe.visible=!0,i.ch.sil(0),n.ch.visible=!0,ki(d[l?ze([4,5]):c?5:ze([0,2])]),gr(l||c?Se.set(0,xe.y,0):at.pos),tn(s.c2),le(1.2,.06,.25,1),At.linesHold=0;let h=w_[t.kind]||w_.shot;si(h[0],{font:"dela",size:.92,y:.34,rot:ze([-.09,.08]),col:"#fff",stroke:s.c1,dur:xs*1.4,anim:"slam"}),Tn(h[1],{col:s.c2,side:o}),Re("spark",at.pos,{n:26,col:s.auraB,spd:9,life:.5}),un(l||c?Se.set(0,xe.y,0):at.pos,{col:s.aura,r:3,life:.5,axis:"y",width:.2}),O.sfx(l?"slam":"impact",{v:.55}),(l||c)&&pe.swish(1)}else e===3?(Ue(2,s.voidA,s.voidB,s.voidC,qt(-.4,.4)),pe.visible=!1,i.ch.sil(1,s.ink),n.ch.sil(1,s.voidB),ki(d[ze([2,0,3])]),le(.5,.05,.1,.3)):e===4?(Ue(null),pe.visible=!0,Cp(i,0),Cp(n,0),ki(d[ze([0,3,1])]),We(s.c2,.45),le(.4,.03,.1)):(ki(d[ze([2,5])]),At.tear=.1,le(.35,.03,.15))},outro(e,t){let{h:i,r:n}=Zt,s=i.spec;if(Zt.seg!==9999){Zt.seg=9999;for(let r of Zt.all)r.ch.playback=!1,r.ch.visible=r===i;i.ch.setLod?.(0),pe.visible=!1,La.clear(),at.visible=!0,i.ch.sil(0),i.pos.set(0,0,4),i.y=0,i.ch.pitch=i.ch.roll=0,i.ch.yaw=.15,i.act(ze([kr,Xs,Pl]),{fade:.001,hold:!0}),i.ch.face(0),i.ch.auraTo=1,Ue(2,"#ffffff",s.voidB,s.voidA,.25),tn(s.c2),le(1.2,.06,.2,1),O.sfx("impact",{v:.6}),ki(r=>Qt(Se.set(.5-r*.12,.75,4+(3.1-r*.22)*ie()),Wr.set(0,1.12,4),46,-.06))}if(e>1&&!Zt.o1&&(Zt.o1=1,si(s.name,{font:"dela",size:.85,y:.5,rot:-.06,col:"#fff",stroke:s.c1,dur:1.8,anim:"slam"}),le(.5,.03)),e>2&&!Zt.o2&&(Zt.o2=1,si("\u0414\u0410\u041D\u041A",{font:"dela",size:.3,y:-.72,rot:-.06,col:s.c2,stroke:s.ink,dur:1.4,anim:"slam"}),le(.4,.03),Os([.05,"#0a0508","#fff"],[.05,"#fff","#0a0508"])),i.update(t,t,n,at),i.ch.palm(-1,at.pos),i.ch.update(t,t),e>5){let r=Zt.done;this.stop(),r()}}},Cp=(e,t)=>e.ch.sil(t)});function E_(e,t,i){at.visible=!0,i.B.st="cine",e.cine=t.cine=null,e.state=t.state="move",e.v.set(0,0,0),t.v.set(0,0,0),e.y=t.y=0,Yt.play(tA(e,t,i))}function*Q5(e,t,i){let n=e.spec,s=e.ch;j5(e),pe.visible=!1,t.ch.visible=!1,s.meshes.shadow.visible=!1,s.clearGhosts(),e.act(xa,{fade:.01,hold:!0}),s.face(1),s.auraTo=1.2,J.eye=e,at.visible=!1,O.duck(.12,.05),O.sfx("heartbeat"),O.sfx("reverse",{v:.7}),tn(n.c2),Dn(.1),Ue(1,n.voidA,n.voidB,n.voidC),At.barsTo=no()?.045:.09,At.linesHold=.25,yi(a=>{s.headPos(pt);let o=s.yaw,l=(.62-a*.1)*ie(),c=.16-a*.1;Qt(Pe.set(pt.x+Math.sin(o)*l+Math.cos(o)*c,pt.y+0,pt.z+Math.cos(o)*l-Math.sin(o)*c),li.set(pt.x,pt.y+.01,pt.z),42,-.12+a*.06)}),yield xs,O.sfx("charge"),Tn(n.kanji,{col:n.c2,side:1}),le(.3,.03),yield xs,Os([.05,"#0a0508",n.c2],[.05,n.c2,"#0a0508"],[.04,"#0a0508","#ffffff"]),O.sfx("drop"),O.sfx("whooshBig"),le(.8,.05,.2,1),At.tear=.2;let r=e.spec.ult.split(" ");si(r[0].toUpperCase(),{font:"dela",size:.9,y:.16,rot:-.07,col:"#fff",stroke:n.c1,dur:1.05,anim:"slam"}),si(r.slice(1).join(" ").toUpperCase(),{font:"dela",size:.72,y:-.12,rot:-.07,col:n.c2,stroke:n.ink,dur:1.05,anim:"slam",delay:.1}),e.act(Il,{fade:.1,hold:!0}),Ue(2,n.voidA,n.voidB,n.voidC,.3),yi(a=>{s.chestPos(pt);let o=s.yaw+.5+a*.35,l=(3-a*.5)*ie();Qt(Pe.set(pt.x+Math.sin(o)*l,.45,pt.z+Math.cos(o)*l),li.set(pt.x,.95,pt.z),50,.12)}),yield xs*2.4,At.linesHold=0}function os(e,t){Ue(null),pe.visible=!0,t.ch.visible=!0,at.visible=!0,e.ch.meshes.shadow.visible=!0}function Lp(e,t,i){let{x0:n,z0:s,dur:r,peak:a=1.7,x1:o=0,z1:l=.47,spin:c=0,flip:f=0}=i,d=e.ch.scale,h=3.2-2.18*d;e.act(Ke[t],{fade:.05,rate:0});let u=e.cine,p=Math.atan2(o-n,l-s);Yt.tween(r,v=>{u.t=v*ya;let m=Je(.05,.97,v);e.pos.x=ot(n,o,m),e.pos.z=ot(s,l,m);let g=lt(v/.62);e.y=e.pos.y=v<.62?a*(1-(1-g)**2):ot(a,h,Je(.62,1,v)),e.ch.yaw=p+(c?-Xi.io(lt((v-.1)/.6))*Math.PI*2*c:0),e.ch.pitch=f?Xi.io(lt((v-.1)/.5))*Math.PI*2*f:0},Xi.lin)}function*jh(e,t,i){if(!e.team||J.auto)return!1;Yt.wantTap=!0,Yt.tapped=0;let n=Yt.ts;Yt.ts=.07,O.lowpass(500,.05),O.sfx("targetOn");let s=performance.now(),r=800,a=!1;At.linesHold=.4,ft.hud.toast("\u0411\u0435\u0439 \u0442\u043E\u0447\u043D\u043E \u0432 \u0442\u043E\u0447\u043A\u0443!",{col:"#ffd400"});let o=innerWidth*qt(.36,.64),l=innerHeight*qt(.36,.6);for(;performance.now()-s<r*1.3;){let c=(performance.now()-s)/r;if(Yt.tapped){a=Yt.good&&Math.abs((Yt.tapped-s)/r-1)<.2,O.sfx(a?"targetPerfect":"targetMiss");break}ft.hud.target?.({x:o,y:l,t:lt(c),r:50,kind:"block"}),yield 1e-4}return ft.hud.target?.(null),Yt.wantTap=!1,Yt.ts=n,At.linesHold=0,O.lowpass(2e4,.05),a}function*Qh(e,t,i){O.duck(1,.2);let n=e.ch.palm(-1,V());Ue(null),pe.visible=!0,t.ch.visible=!0,e.ch.sil(0),t.pos.set(n.x+.35,0,n.z+.5),t.y=t.pos.y=1.25,t.ch.yaw=Math.atan2(e.pos.x-t.pos.x,e.pos.z-t.pos.z),t.act(Ke.swat,{fade:.02}),t.ch.auraTo=1,i.B.st="cine",at.pos.copy(n),tn(t.spec.c2),Dn(.16),O.sfx("block"),O.sfx("impact"),O.sfx("shatter",{v:.6}),le(1.2,.06,.2,1),t.stat.block++,i.elem(t,n,40),un(n,{col:t.spec.aura,r:3,life:.5,axis:V(.3,.2,1),width:.25}),jl("\u041D\u0415 \u0421\u0415\u0413\u041E\u0414\u041D\u042F",t),Tn("\u30AC\u30AD\u30A3\u30F3",{col:t.spec.c2,side:-1}),$i.mark("block",t,8,0),Yt.ts=.35;let s=V(-3,5,7);e.act(Ke.fall),Yt.tween(1,(r,a)=>{at.pos.addScaledVector(s,a),s.y-=9*a,e.pos.z+=2.4*a,e.y=e.pos.y=Math.max(0,e.pos.y-1.7*a),t.y=t.pos.y=Math.max(0,t.pos.y-1.2*a)},Xi.lin),Da(V(n.x,1.9,n.z),3.4,1.1,.9,-.5,56,.1),yield .5,Yt.ts=1,yield .7}function Dp(e,t,i,n={}){let s=e.spec;i.B.st="free",i.B.dead=!0,i.B.who=e,at.pos.set(0,xe.y-.1,0),i.B.v.set(qt(-1,1),-18,1),i.trail(s.auraB,s.aura,.22,!0),pe.swish(1),pe.clang(1.6),n.shatter&&(pe.shatter(),O.sfx("shatter")),O.duck(1,.05),O.sfx("slam"),O.sfx("impact"),O.sfx("drop",{v:.8}),gr(qr),Os([.06,"#0a0508","#ffffff",.4],[.05,"#ffffff","#0a0508",.45],[.06,"#0a0508",s.c2,.42],[.05,s.c2,"#0a0508",.5],[.05,"#ffffff",s.c1,.45]),Dn(.16),le(1.5,.07,.25,1),We(s.auraB,0),un(qr,{col:s.auraB,r:4,life:.6,axis:"y",width:.3}),un(Pe.set(0,.05,.2),{col:s.aura,r:6,life:.8,axis:"y",width:.25}),Sa(Pe.set(0,.01,.3),{r:3.2,col:s.aura}),Ol(Pe.set(0,0,0),{col:s.aura,r:.9,h:12,life:.7}),i.elem(e,qr,60),Re("rock",Pe.set(0,.1,.3),{n:22,spd:7,size:.22,life:1}),Re("dust",Pe.set(0,.1,.3),{n:20,spd:5,size:.7,life:.8}),Gn.hype(1),$i.mark("ult",e,10,0,3),e.ch.face(2)}function kp(e){e.ch.pitch=0,e.act(mh,{fade:.08,hold:!0}),e.y=e.pos.y=xe.y-2.2*e.ch.scale+.07,Yt.tween(1.2,t=>{e.ch.pitch=-Math.sin(t*9)*.26*(1-t)},Xi.lin)}function tu(e,t,i){e.act(Ke.fall,{fade:.05}),e.ch.face(3),Yt.tween(.7,(n,s)=>{e.pos.x+=t*s*(1-n),e.pos.z+=i*s*(1-n),e.y=e.pos.y=Math.sin(lt(n)*Math.PI)*.5},Xi.lin)}function*Up(e,t,i){J.eye=null,Da(V(0,2.2,.4),3.1,.9,.8,.5,56,-.1,.15),Yt.ts=.4,yield .32,i.score(),Yt.ts=1,yield .4,We("#fff",.5),At.tear=.1,O.sfx("whoosh"),le(.4,.03,.12),yi(n=>{e.ch.headPos(pt),Qt(Pe.set(pt.x+.75,pt.y-.35,pt.z+(1.35-n*.15)*ie()),li.set(pt.x+.02,pt.y+.02,pt.z),46,.16)}),yield .75,Yt.tween(.22,n=>{e.y=e.pos.y=ot(xe.y-2.2*e.ch.scale,0,n)},Xi.in),e.act(gn,{fade:.1,hold:!0}),yield .24,le(.5),O.sfx("bounce",{rate:.6}),Re("dust",e.pos,{n:12,spd:3,size:.5}),e.act(Il,{fade:.2,hold:!0}),e.ch.yaw=.3,yi(n=>Qt(Pe.set(e.pos.x+.8,.7,e.pos.z+(2.6-n*.3)*ie()),li.set(e.pos.x,.95,e.pos.z),48,.07)),yield .75}function*tA(e,t,i){let n=e.pos.x,s=Math.max(e.pos.z,3.4);e.pos.z=s,t.pos.set(n*.45,0,s*.45),Ip(t,e.pos),t.act(Ei,{hold:!0}),t.ch.face(3),yield*Q5(e,t,i);let r=yield*{ren:eA,yuki:iA,kai:nA,kage:sA,ryuga:rA}[e.spec.ultKind||e.spec.id](e,t,i,n,s);At.barsTo=0,At.linesHold=0,O.duck(1,.2),i.done(r!==!1)}function*eA(e,t,i,n,s){let r=e.spec,a=e.ch;Po||=new op(r.aura,r.auraB),Po.visible=!0,Ue(4,r.voidA,r.voidB,r.voidC),e.act(Ys,{fade:.1,hold:!0}),a.face(2),O.sfx("roar"),O.sfx("fire"),We(r.c2,.8),le(1,.04,.1),Yt.tween(1.3,f=>{let d=f*8.5+1;Co.set(e.pos.x+Math.sin(d)*(1.5-f*.3),.3+f*2.6,e.pos.z+Math.cos(d)*(1.5-f*.3)),Jl.set(Math.cos(d),.35,-Math.sin(d)).normalize(),Re("ember",pt.copy(Co),{n:2,col:r.aura,col2:r.auraB,spd:2,size:.14})},Xi.lin),Da(V(e.pos.x,1.35,e.pos.z),3.3,.5,a.yaw+.5,-.5,50,.1),yield 1.25,os(e,t),Jh(e,i),a.face(1),We("#fff",.9),O.sfx("dash"),O.sfx("whooshBig"),e.act(xa,{fade:.03,hold:!0}),At.linesHold=.8;let o=2.9,l=n*(o/s);Ip(e,qr);let c=0;if(Yt.tween(.42,(f,d)=>{e.pos.x=ot(n,l,f),e.pos.z=ot(s,o,f),Co.set(e.pos.x+.5,1.3,e.pos.z+.9),Jl.set(-n,0,-s).normalize(),c+=d,c>.05&&(c=0,a.ghost(.35,.9),Re("ember",a.chestPos(pt),{n:5,col:r.aura,col2:r.auraB,spd:3}))},Xi.in),yi(f=>Qt(Pe.set(e.pos.x+2.6*ie(),.75,e.pos.z+1),li.set(e.pos.x-.2,1,e.pos.z-.5),58,-.13)),yield .28,tu(t,5,2),O.sfx("impact",{v:.6}),tn(r.c2),le(.6,.03),yield .14,At.linesHold=.4,Lp(e,"tomahawk",{x0:e.pos.x,z0:e.pos.z,dur:1.35,peak:1.9}),O.sfx("whooshBig"),Sa(e.pos,{r:1.4,col:r.aura}),Re("dust",e.pos,{n:16,spd:4,size:.5}),yi(f=>{a.chestPos(pt),Qt(Pe.set(-1.7*ie(),.35,1.3+1.9*ie()),li.set(pt.x,pt.y+.35,pt.z),60,-.14)}),Yt.tween(1.3,f=>{let d=f*5;Co.set(e.pos.x+Math.sin(d)*.9,e.y+1.2+f*.9,e.pos.z+.8+Math.cos(d)*.5),Jl.set(-.2,.6,-1).normalize()},Xi.lin),yield .55,Ue(4,"#14060a",r.voidA,r.voidB),pe.visible=!1,t.ch.visible=!1,O.sfx("roar",{v:.8,rate:.85}),Os([.05,"#0a0508","#fff",.4],[.05,"#fff","#0a0508",.4]),Yt.ts=.3,le(.7,.05),Yt.tween(.3,f=>{Co.set(e.pos.x+.1,e.y+2.6,e.pos.z-.55),Jl.set(.12,-.05,1).normalize()},Xi.lin),yi(f=>{a.chestPos(pt),Qt(Pe.set(pt.x+1.1,pt.y-.75,pt.z+(3.1-f*.5)*ie()),li.set(pt.x,pt.y+.35,pt.z),58,.1)}),yield .24,os(e,t),yield*jh(e,t,i))return Po.visible=!1,yield*Qh(e,t,i),!1;Yt.ts=1,We("#fff",.6),yi(f=>{a.chestPos(pt),Qt(Pe.set(1.6,3.6,-1),li.set(pt.x,pt.y+.3,pt.z),64,.1)}),yield Math.max(.05,1.35-.79-.02),Dp(e,t,i,{shatter:!0}),kp(e),Yt.tween(1,f=>{Co.set(Math.sin(f*5)*2.2,3+f*9,Math.cos(f*5)*2.2-1),Jl.set(0,1,-.2).normalize()},Xi.in),jl("\u0421\u0413\u041E\u0420\u0415\u041B",e),Tn("\u30B4\u30A9\u30A9",{col:r.c2,side:1}),yield*Up(e,t,i)}function*iA(e,t,i,n,s){let r=e.spec,a=e.ch;Ue(3,r.voidA,"#1f6fe0",r.voidC),Jh(e,i),at.visible=!0,e.act(Xd,{fade:.15,hold:!0}),O.sfx("ice"),We("#fff",.8),un(Pe.set(n,.03,s),{col:r.auraB,r:3,life:1,axis:"y",width:.15}),Yt.tween(.9,()=>{Math.random()<.7&&Re("snow",pt.set(n+qt(-1.6,1.6),qt(0,1),s+qt(-1.6,1.6)),{n:2,col:"#fff",col2:r.aura,spd:.6,dir:V(0,1.4,0),size:.12,life:1})},Xi.lin),Da(V(n,1.45,s),3.4,.4,a.yaw-.5,.6,52,-.1,.25),yield .85,os(e,t),We("#fff",.5),e.act(Ke.cannon,{fade:.06}),O.sfx("charge"),yi(c=>{Qt(Pe.set(n+1.4,.35,s+2.3*ie()),li.set(n,1.6+c*.5,s-.3),58,.1)}),Yt.tween(.55,c=>{e.y=e.pos.y=Math.max(0,c-.3)*.8},Xi.out),yield .55,i.B.st="cine";let o=a.palm(-1,V());i.trail("#ffffff",r.aura,.3,!0),i.btrail.clear(),at.setGlow(r.aura,1),O.sfx("whooshBig"),O.sfx("impact",{v:.8}),tn(r.c2),Dn(.08),le(.9,.05,.1,1),Ol(Pe.set(o.x,0,o.z),{col:r.aura,r:.5,h:40,life:.6}),un(o,{col:"#fff",r:2.4,life:.5,axis:"y",width:.2}),i.elem(e,o,30),Tn("\u30D2\u30E5\u30F3",{col:r.c2,side:1}),Yt.tween(.8,c=>{at.pos.set(o.x,o.y+c*c*60,o.z-c*2)},Xi.lin),yield .3,yi(c=>Qt(Pe.set(at.pos.x+.5,at.pos.y-2.4*ie(),at.pos.z+1.1*ie()),li.copy(at.pos),66,c*.5)),At.linesHold=.8,yield .5,Ue(3,"#050a24","#12408f","#fff"),pe.visible=!1,t.ch.visible=a.visible=!1,At.linesHold=0,i.btrail.clear();let l=V(0,100,0);if(at.pos.copy(l),En.visible=!0,En.pos.set(1.6,101.5,-14),En.scale=5.2,En.col="#e8f6ff",O.lowpass(260,.05),O.sfx("ice",{v:.6,rate:.7}),We("#fff",.7),yi(c=>Qt(Pe.set(-.5+c*.3,99.6,2.5*ie()),li.set(.12,100.3,0),48,.15-c*.12)),Yt.tween(1,c=>{at.pos.set(0,100+Math.sin(c*3)*.12,0),at.spin.set(0,1.5,0)},Xi.lin),si("\u6708",{font:"reggae",size:.5,x:-.45,y:.5,col:"#fff",stroke:"#0b2a6e",dur:.95,anim:"zoom"}),Re("glint",l,{n:6,col:"#fff",size:.7,life:.8,spd:.3}),yield .72,Re("glass",l,{n:16,col:r.aura,spd:1.2,size:.16,life:.8}),O.sfx("perfect"),yield .28,O.lowpass(2e4,.05),os(e,t),En.visible=!1,a.visible=t.ch.visible=!0,e.y=e.pos.y=0,e.act(Ks,{fade:.01,hold:!0}),e.ch.yaw=0,a.face(0),t.act(Xd,{fade:.01,hold:!0}),t.pos.set(n*.3+.9,0,2.4),t.ch.yaw=Math.PI,i.btrail.clear(),i.trail("#ffffff",r.aura,.45,!0),O.sfx("whooshBig",{rate:.8}),O.sfx("riser",{v:.5}),Yt.tween(.62,c=>{at.pos.set(ot(2.5,0,c),ot(46,3.35,c),ot(-9,0,c))},Xi.in),t.ch.headPos(pt),yi(c=>{t.ch.headPos(pt),Qt(Pe.set(pt.x-.5,pt.y-.5,pt.z+1.5*ie()),li.set(pt.x*.4,pt.y+1.7,0),66,-.1)}),At.linesHold=.5,yield .42,yield*jh(e,t,i))return yield*Qh(e,t,i),!1;yield .19,i.B.st="net",i.B.who=e,i.B.dead=!1,i.B.v.set(0,-7,0),i.B.through=!0,pe.swish(1),O.duck(1,.05),O.sfx("swish"),O.sfx("impact"),O.sfx("ice"),O.sfx("drop",{v:.8}),gr(qr),Os([.06,"#0b2a6e","#ffffff",.45],[.05,"#ffffff","#0b2a6e",.45],[.06,"#0a0508",r.c2,.42],[.05,"#fff",r.c2,.5]),Dn(.14),le(1.2,.06,.22,1),At.linesHold=0;for(let c=0;c<3;c++)un(qr,{col:c%2?r.aura:"#fff",r:2+c*1.6,life:.5+c*.15,axis:"y",width:.2});Ol(Pe.set(0,0,0),{col:r.aura,r:.7,h:40,life:.7}),Re("glass",qr,{n:40,col:"#dff6ff",col2:r.aura,spd:7,size:.2,life:1}),Re("snow",qr,{n:40,col:"#fff",col2:r.aura,spd:4,size:.14,life:1.4}),Sa(Pe.set(0,.01,.2),{r:3,col:r.aura}),tu(t,1.5,3),$i.mark("ult",e,10,0,3),jl("\u0422\u041E\u0427\u041D\u041E \u0412 \u041B\u0423\u041D\u0423",e,{dur:1.1}),Gn.hype(1),Da(V(0,2.6,0),3.6,1.2,.5,.4,56,.09),Yt.ts=.4,yield .3,i.score(),Yt.ts=1,yield .75,e.pos.set(0,0,5),yi(c=>Qt(Pe.set(.75,1.15,5+(2-c*.25)*ie()),li.set(-.05,1.35,5),48,-.07)),We("#fff",.5),yield .9}function*nA(e,t,i,n,s){let r=e.spec,a=e.ch;os(e,t),Jh(e,i),We("#fff",1),O.sfx("thunder");let o=V(n*.45,0,s*.45);t.pos.copy(o);let l=[[1.5,1.1],[-1.4,.5],[1.1,-.9],[-1.2,-1],[.1,1.3]],c=a.chestPos(V());for(let u=0;u<l.length;u++){a.ghost(.5,1,r.c2),e.pos.set(o.x+l[u][0],0,o.z+l[u][1]),a.last.copy(e.pos),Ip(e,o),e.ch.yaw+=u%2?.7:-.7,e.act(u===4?$d:ze([xa,Il]),{fade:.01,hold:!0}),a.solve();let p=a.chestPos(V());Gr(c,p,{col:r.auraB,w:.09,life:.3}),Gr(c,p,{col:r.c2,w:.05,life:.35}),c.copy(p),Re("spark",p,{n:14,col:r.auraB,spd:8,life:.3}),t.ch.yaw=Math.atan2(e.pos.x-o.x,e.pos.z-o.z)+2.4,O.sfx("zap",{rate:.9+u*.08}),O.sfx("teleport",{v:.6}),le(.5,.035,.04,.5),u%2?(Ue(0,r.voidA,r.voidB,r.voidC,u*1.3),pe.visible=!1,a.sil(1,"#14182c"),t.ch.sil(1,"#5a4500")):(os(e,t),a.sil(0),t.ch.sil(0),We("#fff",.5));let v=u*2.1;yi(m=>Qt(Pe.set(o.x+Math.sin(v)*3*ie(),.5+u%3*.75,o.z+Math.cos(v)*3*ie()),li.set(o.x+l[u][0]*.4,1.15,o.z+l[u][1]*.4),54,u%2?.16:-.16)),yield xs*.5}os(e,t),a.sil(0),t.ch.sil(0),tu(t,1,-1),tn(r.c2),Dn(.09),O.sfx("impact"),Tn("\u30D0\u30C1\u30D0\u30C1",{col:r.c2,side:-1}),le(.7,.04,.1,1),Yt.ts=.4,Da(V(o.x,1,o.z),3,.45,.6,.3,52,.1),yield .26,Yt.ts=1;let f=3;e.pos.set(n*.5,0,f),Lp(e,"spin360",{x0:n*.5,z0:f,dur:1.15,peak:2.3,spin:1}),O.sfx("dash"),O.sfx("whooshBig"),At.linesHold=.6,yi(u=>{a.chestPos(pt),Qt(Pe.set(1.9*ie(),.4,2.6*ie()),li.copy(pt),60,.14)});let d=0;Yt.tween(1,(u,p)=>{d+=p,d>.07&&(d=0,a.ghost(.3,.8),a.chestPos(pt),Gr(pt,li.set(pt.x+qt(-1.5,1.5),pt.y+qt(-1,1.5),pt.z+qt(-1,1)),{col:r.auraB,w:.04,life:.14}))},Xi.lin),yield .62,Ue(1,"#14182c",r.voidA,"#fff"),pe.visible=t.ch.visible=!1,Yt.ts=.25;let h=a.palm(-1,V());if(Gr(Pe.set(h.x+1,h.y+14,h.z-2),h,{col:"#fff",w:.3,life:.5}),Gr(Pe.set(h.x-1,h.y+14,h.z-2),h,{col:r.c2,w:.2,life:.5}),O.sfx("thunder"),Os([.05,"#14182c","#fff",.4],[.05,"#ffe014","#14182c",.45],[.05,"#14182c","#ffe014",.45]),le(1,.06,.15),yi(u=>{a.chestPos(pt),Qt(Pe.set(pt.x-1.2,pt.y-.7,pt.z+2.6*ie()),li.set(pt.x,pt.y+.4,pt.z),56,-.12)}),yield .15,os(e,t),At.linesHold=0,yield*jh(e,t,i))return yield*Qh(e,t,i),!1;Yt.ts=1,We(r.c2,.7),yi(u=>Qt(Pe.set(-1.3,4.9,2*ie()),li.set(0,2.9,.2),58,-.15)),yield Math.max(.05,1.15-.77),Dp(e,t,i);for(let u=0;u<5;u++)Gr(Pe.set(qt(-6,6),16,qt(-5,3)),li.set(qt(-1,1),u?0:3,qt(-1,1)),{col:u%2?r.c2:"#fff",w:.16,life:.45});O.sfx("thunder"),kp(e),jl("\u0420\u0410\u0417\u0420\u042F\u0414",e),yield*Up(e,t,i)}function*sA(e,t,i,n,s){let r=e.spec,a=e.ch,o=V(0,0,3.4);os(e,t),pe.visible=!1,Ue(1,"#0c0518","#1c0b3d","#2c1160"),t.pos.copy(o),t.ch.yaw=0,t.act(Ei,{hold:!0,fade:.01}),t.ch.sil(0),O.sfx("heartbeat"),O.lowpass(700,.1),a.visible=!1,at.visible=!1,J.eye=null;let l=1.9,c=6,f=0;Da(V(o.x,1.2,o.z),4.6,1.5,.2,.55,52,.1),yield .3,a.visible=!0,a.sil(1,"#1a0833");for(let d=0;d<c;d++){let h=d/c*Math.PI*2+.3;e.pos.set(o.x+Math.sin(h)*l,0,o.z+Math.cos(h)*l),a.last.copy(e.pos),Ip(e,o),e.act(ze([Ks,$d,xa,Il]),{fade:.001,hold:!0}),a.pose.set(e.cine.clip),a.solve(),a.ghost(2.2,1,d%2?r.aura:r.voidB),Re("shadow",pt.set(e.pos.x,.8,e.pos.z),{n:8,col:r.voidB,col2:r.aura,spd:1.5,size:.5,life:.5}),O.sfx("teleport",{v:.7,rate:.8+d*.07}),le(.25,.02),t.ch.yaw=h+.5,yield .12}a.visible=!1,si("\u0413\u0414\u0415?",{font:"dela",size:.5,x:.3,y:.5,rot:.1,col:"#fff",stroke:r.voidB,dur:.6,anim:"zoom"}),t.act(Ke.swat,{fade:.05}),O.sfx("whoosh"),yield .22;for(let d=0;d<3;d++)Re("shadow",pt.set(o.x+qt(-1,1),qt(.5,1.6),o.z+1),{n:14,col:"#2a0f5a",col2:r.aura,spd:4,size:.6,life:.6});if(O.sfx("zap",{v:.5,rate:.6}),tn(r.c2),t.act(Ei,{hold:!0}),t.ch.face(3),yield .4,O.lowpass(2e4,.05),os(e,t),a.clearGhosts(),a.visible=!0,a.sil(1,"#1a0833"),Jh(e,i),J.eye=e,We("#fff",.8),O.sfx("perfect"),O.sfx("whooshBig"),t.ch.yaw=0,Lp(e,"hammer2",{x0:-.9,z0:1.9,dur:1.15,peak:2}),yi(d=>{t.ch.headPos(pt),Qt(Pe.set(pt.x+.55,pt.y+.02,pt.z+1.25*ie()),li.set(pt.x-.45,pt.y+.55,pt.z-2),54,-.08)}),yield .48,t.ch.yaw=Math.PI*.85,a.sil(0),Ue(1,"#1c0b3d",r.voidB,r.voidC),pe.visible=t.ch.visible=!1,Yt.ts=.3,Os([.05,"#1c0b3d","#fff",.4],[.05,r.c2,"#1c0b3d",.45]),O.sfx("reverse"),le(.7,.05),Tn("\u30BE\u30AF\u30C3",{col:r.c2,side:1}),yi(d=>{a.chestPos(pt),Qt(Pe.set(pt.x+1.3,pt.y-.7,pt.z+2.6*ie()),li.set(pt.x,pt.y+.3,pt.z),56,.13)}),yield .2,os(e,t),yield*jh(e,t,i))return yield*Qh(e,t,i),!1;Yt.ts=1,We("#fff",.5),yi(d=>Qt(Pe.set(-1.6,3.6,-1),li.set(0,2.9,.4),64,-.1)),yield Math.max(.05,1.15-.7),Dp(e,t,i),Re("shadow",qr,{n:40,col:"#2a0f5a",col2:r.aura,spd:6,size:.8,life:.9}),kp(e),tu(t,1.5,2.5),jl("\u0422\u042B \u041E\u041F\u041E\u0417\u0414\u0410\u041B",e),yield*Up(e,t,i)}function*rA(e,t,i,n,s){let r=e.spec,a=e.ch;if(Ue(4,"#0a0205",r.voidA,r.voidB),e.act(Ys,{fade:.1,hold:!0}),a.face(2),O.sfx("roar",{rate:.7}),O.sfx("thunder",{rate:.7}),le(1.3,.05,.1,1),We(r.c2,1),Sa(e.pos,{r:3,col:r.aura}),Yt.tween(1.2,()=>{Math.random()<.6&&Re("rock",pt.set(e.pos.x+qt(-2.4,2.4),.05,e.pos.z+qt(-2.4,2.4)),{n:1,spd:.5,dir:V(0,2.4,0),size:qt(.12,.35),life:1.6,grav:-.6}),At.shake=Math.max(At.shake,.35)},Xi.lin),Da(V(e.pos.x,1.4,e.pos.z),3.2,.3,a.yaw-.4,.45,58,-.12),yield 1.2,os(e,t),Jh(e,i),a.face(1),Lp(e,"windmill",{x0:n,z0:s,dur:1.75,peak:3.6}),O.sfx("whooshBig",{rate:.7}),O.sfx("slam",{v:.6,rate:.8}),Sa(Pe.set(n,.01,s),{r:2.5,col:r.aura}),Re("dust",e.pos,{n:24,spd:6,size:.7}),Re("rock",e.pos,{n:14,spd:6,size:.25}),le(.9,.04),yi(o=>{a.chestPos(pt),Qt(Pe.set(n+1.4,.3,s+1.8*ie()),li.set(pt.x,pt.y,pt.z),62,.12)}),yield .5,Ue(1,r.voidA,"#2a0710","#3d0a16"),pe.visible=t.ch.visible=!1,a.sil(1,"#0a0205"),a.chestPos(pt),En.visible=!0,En.pos.set(pt.x+.2,pt.y+.7,pt.z-14),En.scale=7.5,En.col=r.c2,O.lowpass(300,.05),O.sfx("heartbeat"),Yt.ts=.28,We("#fff",.5),yi(o=>{a.chestPos(pt),Qt(Pe.set(pt.x,pt.y-.5,pt.z+(4.2-o*.4)*ie()),li.set(pt.x,pt.y+.15,pt.z),50,.06)}),si("\u7D05\u6708",{font:"reggae",size:.55,x:-.35,y:-.6,col:"#fff",stroke:r.voidA,dur:.95,anim:"zoom"}),yield .27,En.visible=!1,a.sil(0),os(e,t),O.lowpass(2e4,.05),yield*jh(e,t,i))return yield*Qh(e,t,i),!1;Yt.ts=1,We(r.c2,.8),At.linesHold=.9,O.sfx("riser",{v:.5,rate:1.4}),t.pos.set(.7,0,1.6),yi(o=>{a.chestPos(pt),Qt(Pe.set(pt.x*.5-.8,pt.y+1.7,pt.z+1.6*ie()),li.set(0,2.4,0),70,o*.4)}),yield Math.max(.05,1.75-.78),At.linesHold=0,Dp(e,t,i,{shatter:!0}),le(1.8,.08,.3,1),tu(t,3,4);for(let o=0;o<4;o++)un(Pe.set(0,.05+o*.02,.2),{col:o%2?"#fff":r.aura,r:4+o*2,life:.6+o*.15,axis:"y",width:.2});kp(e),jl("\u041D\u0410 \u041A\u041E\u041B\u0415\u041D\u0418",e),Tn("\u30C9\u30B4\u30A9\u30F3",{col:r.c2,side:-1}),yield*Up(e,t,i)}var Xi,qr,Pe,li,pt,Yt,Po,Co,Jl,yi,Da,Ip,j5,jl,Jh,ug=Mi(()=>{so();zn();po();Mo();Nl();mo();ua();Xl();Pp();Xi=D,qr=V(0,xe.y,0),Pe=V(),li=V(),pt=V(),Yt={g:null,w:0,tw:[],dt:0,ts:1,tapped:0,wantTap:!1,play(e){this.stop(),this.g=e,this.w=0,this.ts=1,this.age=0,this.step(0)},stop(){this.g=null,this.tw.length=0,this.dt=0,this.wantTap=!1,J.eye=null,Po&&(Po.visible=!1),En.visible=!1},tap(){},hit(e){this.wantTap&&(this.tapped=performance.now(),this.good=e)},tween(e,t,i=Xi.io){this.tw.push({d:e,t:0,fn:t,ease:i}),t(i(0),0)},step(){let e=this.g.next();if(e.done){this.g=null;return}this.w+=e.value??0},update(e){if(J.stopT>0){J.stopT-=e,this.dt=0;return}let t=this.dt=e*this.ts;if(!this.g)return;for(let n=0;n<this.tw.length;n++){let s=this.tw[n];s.t+=t;let r=lt(s.t/s.d);s.fn(s.ease(r),t),r>=1&&this.tw.splice(n--,1)}this.w-=t;let i=0;for(;this.g&&this.w<=0&&i++<8;)this.step();Po?.visible&&Po.update(t,Co,Jl),En.visible&&En.update&&En.update(t)}},Po=null,Co=V(),Jl=V(0,0,1),yi=(e,t)=>ki(e,t),Da=(e,t,i,n,s,r,a=0,o=0)=>yi(l=>Qt(Pe.set(e.x+Math.sin(n+s*l)*t*ie(),i,e.z+Math.cos(n+s*l)*t*ie()),li.set(e.x,e.y+o,e.z),r,a)),Ip=(e,t)=>{e.ch.yaw=Math.atan2(t.x-e.pos.x,t.z-e.pos.z)},j5=e=>{e.ch.yaw=Math.atan2(-e.pos.x,-e.pos.z)},jl=(e,t,i={})=>si(e,{font:"dela",size:.95,y:.38,rot:-.07,col:"#fff",stroke:t.spec.c1,dur:1,anim:"slam",...i});Jh=(e,t)=>{t.B.st="held",t.B.who=e}});function dg(e){let t=A.teams[e],i=A.teams[1-e],n=t.slice();for(let s of[...i].sort((r,a)=>(a.has?1:0)-(r.has?1:0))){n.sort((a,o)=>Me(a.pos,s.pos)-Me(o.pos,s.pos));let r=n.shift();r&&(r.mark=s,s.mark=r)}}function R_(e,t){let i=e.ai,n=A.holder,s=e.team?A.diff:.55;if(e.mx=e.mz=0,e.sprint=!1,e.state==="wind"){if(e.st>ot(.52,.36,s)){let r=n;r&&r.team!==e.team?(e.set("steal",.03),Sl(e.pos,r.pos,Ii),e.fx=Ii.x,e.fz=Ii.z,e.cdS=1.2,A.later(.11,()=>{r.has&&r.state==="move"&&Me(e.pos,r.pos)<1.7&&su(e,r)})):e.set("move")}return}if(!e.busy()){if(B.st==="pass"&&B.to===e){Xr(e,B.tx,B.tz,1,.3),e.sprint=Me(e.pos,Ii.set(B.tx,0,B.tz))>2;return}return J.loose?aA(e,s):e.has?oA(e,i,s,t):A.side===e.team?lA(e,i,s,t):cA(e,i,s,t)}}function aA(e,t){let i=A.teams[e.team],n=Me(e.pos,at.pos);if(i.filter(r=>r!==e&&Me(r.pos,at.pos)<n).length>(A.size>2?1:0)){let r=A_[A.size][e.idx%A.size];Xr(e,r[0]*.6,r[1]*.7,.7);return}Xr(e,at.pos.x+B.v.x*.15,at.pos.z+B.v.z*.15,ot(.7,.98,t),.2),e.sprint=n>2}function oA(e,t,i,n){let s=e.foe,r=Me(e.pos,s.pos),a=Math.hypot(e.pos.x,e.pos.z);if(a<10&&(t.t-=n),!t.plan){let h=e.sk,u=[["three",h.shot],["mid",.5],["drive",h.dunk*1.5]],p=Math.random()*u.reduce((g,y)=>g+y[1],0);t.plan=u.find(g=>(p-=g[1])<=0)?.[0]||"drive";let v=qt(-1,1),m=t.plan==="three"?7:3.6;t.x=Math.sin(v)*m,t.z=Math.cos(v)*m,t.w=qt(6),t.tm=0,t.hold=0,t.pump=Math.random()<i*.5}if(t.tm+=n,t.hold+=n,e.zone>=1&&t.tm>.6&&e.team===1&&a<10){ou(e);return}if(A.size>1&&t.hold>.7&&Math.random()<n*(r<1.6?1.7:.8)*(e.exposed>0?.3:1)){let h=null,u=.9;for(let p of e.mates){if(p.busy())continue;let v=er(p,e.opps),m=Me(p.pos,v.pos),g=Math.hypot(p.pos.x,p.pos.z);if(ru(e,p)<.95)continue;let y=m*.5+lt((a-g)/6,-1,1)*.7+(p.ai.cutting>0?.8:0)+qt(0,.5)-(r>2.2?.6:0);y>u&&(u=y,h=p)}if(h){t.plan=null,au(e,h);return}}t.plan==="drive"&&(t.x=0,t.z=.8),Ii.set(t.x-e.pos.x,0,t.z-e.pos.z);let o=Ii.length();if(Ii.multiplyScalar(1/(o||1)),s.state!=="fall"&&r<2.3&&o>.8){eu.set(e.pos.x-s.pos.x,0,e.pos.z-s.pos.z).normalize();let h=Math.sign(Ii.x*eu.z-Ii.z*eu.x)||1;Ii.x+=eu.z*h*.95,Ii.z-=eu.x*h*.95,Ii.normalize()}e.sprint=a>8||r>2.6||t.plan==="drive"&&i>.4;let l=t.t>0&&a<9?.3:ot(.85,1,i);if(e.mx=Ii.x*l+Math.sin(A.t*3+t.w)*(a>9?.1:.25),e.mz=Ii.z*l,s.state==="steal"&&r<2.4&&e.cdF<0&&Math.random()<n*ot(2,9,i)){Math.random()<.4&&e.dashN>0?tc(e):$r(e);return}if(r<1.7&&e.cdF<0&&t.t<0&&Math.random()<n*ot(1.8,4.2,i)*(.6+e.sk.spd*.6)){let h=Math.random()<.5?-1:1,u=-e.pos.x/(a||1),p=-e.pos.z/(a||1),v=ze(t.plan==="drive"?["cross","behind","spin","hesi","cross"]:["cross","step","behind","step"]);v==="hesi"?$r(e,v,u,p):v==="step"?$r(e,v,-u,-p):$r(e,v,-p*h+u*.35,u*h+p*.35),e.exposed=.8-i*.3,e.cdF=ot(1.1,.6,i);return}let c=r>1.5||["fall","steal"].includes(s.state)||s.state==="block"&&s.st>.55,f=Ql(e)&&a<4.4,d=e.opps.filter(h=>h.state!=="fall"&&Me(h.pos,e.pos)<1.5).length;if(t.t<0&&(f&&t.plan==="drive"&&d<2||o<.9&&(c||t.tm>2.4)||A.clock<1.2||s.state==="fall"&&a<7)){if(t.pump&&!f){t.pump=!1,e.set("pump",.06),e.cdF=.6;return}let h=Math.random(),u=h<(f?ot(.2,.68,i):ot(.14,.52,i)*(.6+e.sk.shot*.5))?2:h<ot(.8,.97,i)?1:0;iu(e,u)}}function lA(e,t,i,n){let s=A.holder,r=A_[A.size],a=s?Math.hypot(s.pos.x,s.pos.z):9;if(t.cut-=n,t.cutting-=n,t.cutting>0){e.sprint=!0,Xr(e,Math.sign(t.sx||1)*.9,1.5,1,.4)<.5&&(t.cutting=0);return}let o=r[e.slot];s&&s!==e&&Math.hypot(s.pos.x-o[0],s.pos.z-o[1])<2.6&&(o=r[s.slot]);let l=e.pos.z>11||a>11,c=Xr(e,o[0]+Math.sin(A.t*.7+t.w)*.5,o[1]+Math.cos(A.t*.9+t.w)*.4,l?1:.75,1);e.sprint=c>3.5,t.cut<0&&a<10&&c<2&&(t.cut=qt(3.5,7),t.cutting=1.7,t.sx=-Math.sign(e.pos.x||1))}function cA(e,t,i,n){let s=A.holder||(B.st==="shot"?B.who:B.st==="pass"?B.to:null),r=e.mark||e.foe;if(!r||!s)return;let a=Math.hypot(s.pos.x,s.pos.z);if(A.size>1&&r!==s&&a<5&&s.mark&&(s.mark.state==="fall"||Me(s.mark.pos,s.pos)>1.9||Math.hypot(s.mark.pos.x,s.mark.pos.z)>a+.4)){let u=Me(e.pos,s.pos);A.teams[e.team].some(p=>p!==e&&p!==s.mark&&p!==A.hero&&Me(p.pos,s.pos)<u)||(r=s)}if(r!==s){let u=at.pos,p=Math.hypot(r.pos.x,r.pos.z)||1,v=lt(Me(r.pos,u)/14,.12,.38),m=ot(r.pos.x,0,v)+(u.x-r.pos.x)*.1,g=ot(r.pos.z,0,v)+(u.z-r.pos.z)*.06,y=Xr(e,m,g,ot(.85,1,i),.7);e.sprint=y>2.2||e.pos.z>p+1&&y>1.2;return}let o=ot(4.5,9,i);t.px=Ti(t.px,s.pos.x,o,n),t.pz=Ti(t.pz,s.pos.z,o,n),Math.abs(t.px-s.pos.x)+Math.abs(t.pz-s.pos.z)>5&&(t.px=s.pos.x,t.pz=s.pos.z);let l=Me(e.pos,s.pos)-1.6,c=Math.hypot(t.px,t.pz)||1,f=Math.max(Math.min(c*.5,s.state==="dunk"?.6:ot(1.55,1.15,i)),c-8.6);e.sprint=Math.hypot(e.pos.x,e.pos.z)>c+.3||l>2.2,Ii.set(t.px-t.px/c*f-e.pos.x,0,t.pz-t.pz/c*f-e.pos.z);let d=Ii.length();if(d>.08){let u=lt(d*2.2)/d*ot(.84,1,i);e.mx=Ii.x*u,e.mz=Ii.z*u}let h=Me(e.pos,s.pos);if(l>1.4&&e.dashN>0&&Math.random()<n*i*1.2){tc(e);return}if((s.state==="shoot"||s.state==="dunk")&&t.seen!==s.state+A.poss){t.seen=s.state+A.poss;let u=s.state==="dunk"?ot(.4,.85,i):ot(.3,.75,i);Math.random()<u&&h<2.7&&(t.jump=s.state==="dunk"?qt(.28,.46):qt(.16,.34))}if(s.state==="move"&&(t.seen=null),t.jump>0&&(t.jump-=n,t.jump<=0&&Io(e)),t.steal-=n,s.state==="move"&&t.steal<0&&h<1.75&&A.live){if(t.steal=ot(qt(2.2,3.8),qt(1.2,2.2),i)*(A.size>1?1.3:1),s.team===1){Math.random()<.3&&nu(e);return}e.set("wind",.06),O.sfx("tick",{v:.7}),e.ch.auraK=.7,Ts("dodge","\u0412\u0441\u043F\u044B\u0448\u043A\u0430? \u0421\u0440\u0430\u0437\u0443 \xAB\u0420\u044B\u0432\u043E\u043A\xBB \u0438\u043B\u0438 \u0444\u0438\u043D\u0442, \u0438 \u043E\u043D \u0443\u043F\u0430\u0434\u0451\u0442")}}function C_(e,t){let i=A.rival;if(e.mx=Math.sin(A.t*1.7)*.7,e.mz=e.has?-1:0,e.sprint=Math.hypot(e.pos.x,e.pos.z)>8||!e.has,B.st==="pass"&&B.to===e)Xr(e,B.tx,B.tz,1,.3);else if(J.loose)Xr(e,at.pos.x,at.pos.z,1,.2);else if(e.has){if(!e.busy()&&A.live){if(e.zone>=1)return ou(e);if(e.foe.state==="wind"||Math.random()<.02){if(Math.random()<.3&&e.dashN>0)return tc(e);$r(e)}if(A.size>1&&Math.random()<.012){let n=ze(e.mates);if(!n.busy()&&ru(e,n)>.9)return au(e,n)}(Ql(e)||Math.random()<.008&&Math.hypot(e.pos.x,e.pos.z)<8)&&iu(e)}}else{let n=A.holder&&A.size===1?A.holder:e.mark||i;Xr(e,n.pos.x*.7,n.pos.z*.7),!e.busy()&&A.live&&Math.random()<.008&&nu(e)}}var Ii,eu,A_,fg,Xr,P_=Mi(()=>{so();zn();lu();Mo();Xl();ua();Ii=V(),eu=V(),A_={1:[[0,7]],2:[[-1.5,7.4],[4.8,4.2]],3:[[0,7.7],[-5.3,4.3],[5.3,4.3]],5:[[0,8.2],[-5.4,5.2],[5.4,5.2],[-5.9,1],[2.4,1.4]]},fg=()=>({plan:null,t:qt(.4,.8),steal:qt(1.4,2.6),px:0,pz:14,w:qt(6),cut:qt(2,6),cutting:0,jump:0,seen:null,spot:0,hold:0});Xr=(e,t,i,n=1,s=.5)=>{Ii.set(t-e.pos.x,0,i-e.pos.z);let r=Ii.length();if(r<.12)return e.mx=e.mz=0,r;let a=Math.min(1,r/s)*n/r;return e.mx=Ii.x*a,e.mz=Ii.z*a,r}});var Op,zp,pg,mg,hA,ka,I_,Np,L_,Fp,Ua,D_=Mi(()=>{vl();zn();Op=10,zp=new Di(1,1);zp.rotateX(-Math.PI/2);pg=new Fn(new Float32Array(Op*3),3),mg=new Fn(new Float32Array(Op*2),2);zp.setAttribute("aC",pg);zp.setAttribute("aK",mg);hA=new ae({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-6,vertexShader:"attribute vec3 aC; attribute vec2 aK; varying vec3 vC; varying vec2 vK,vP; void main(){vC=aC;vK=aK;vP=uv*2.-1.;gl_Position=projectionMatrix*viewMatrix*instanceMatrix*vec4(position,1.);}",fragmentShader:"varying vec3 vC; varying vec2 vK,vP; void main(){ float r=length(vP),w=fwidth(r)*1.2; float ring=smoothstep(.62-w,.62,r)*(1.-smoothstep(.74,.74+w,r)); float a=atan(vP.x,-vP.y); if(vK.x<1.5) ring*=step(.18,fract(a*1.9098)); float arrow=0.; if(vK.x>1.5){ vec2 q=vP; float t=(q.y+1.)/.3; arrow=step(-1.,q.y)*step(q.y,-.7)*step(abs(q.x),t*.22);} float k=max(ring,arrow); float o=smoothstep(.56,.62,r)*(1.-smoothstep(.76,.84,r)); gl_FragColor=vec4(mix(vec3(.06,.03,.08),vC,k),max(k,o*.45)*vK.y); }"}),ka=new Tc(zp,hA,Op);ka.frustumCulled=!1;ka.renderOrder=1;ka.count=0;ui.add(ka);I_=new de,Np=new Gt,L_=null,Fp=0,Ua={hide(){ka.count=0},pop(e){L_=e,Fp=.25},update(e,t){Fp-=t;let i=0;for(let{p:n,col:s,big:r,a=1}of e){if(i>=Op||!n.ch.visible)continue;let o=(r?1.25:.95)*(n===L_&&Fp>0?1+Fp*4:1),l=n.ch.yaw,c=Math.cos(l)*o,f=Math.sin(l)*o;I_.set(c,0,f,n.pos.x,0,1,0,.018,-f,0,c,n.pos.z,0,0,0,1),ka.setMatrixAt(i,I_),Np.set(s),pg.setXYZ(i,Np.r,Np.g,Np.b),mg.setXY(i,r?2:1,a),i++}ka.count=i,ka.instanceMatrix.needsUpdate=pg.needsUpdate=mg.needsUpdate=!0}}});var Kp={};Yg(Kp,{B:()=>B,M:()=>A,block:()=>Io,control:()=>Uo,dash:()=>tc,elem:()=>gu,endMatch:()=>Wp,feint:()=>$r,flick:()=>pu,gain:()=>Kr,give:()=>Lo,inDunk:()=>Ql,lane:()=>ru,nearest:()=>er,pass:()=>au,pickMate:()=>Ag,playCam:()=>Yp,press:()=>qp,release:()=>$p,scored:()=>Xp,setup:()=>Do,shoot:()=>iu,side:()=>Mg,startMatch:()=>_g,startUlt:()=>ou,steal:()=>nu,stolen:()=>su,tap:()=>mu,tip:()=>Ts,toWorld:()=>Cg,updateMatch:()=>Rg});function uA(e){if(e.size===1)return[null,null];let t=e.me[0],i=$e(t),n=a=>({c1:a.c1,c2:a.c2,shorts:a.shorts,shoe:a.shoe,shoeB:a.shoeB}),s=n(i),r=null;for(let a of e.opp){let o=n($e(a));if(k_(o.c1,s.c1)>150){r=o;break}}return r||=k_("#16131c",s.c1)>150?{c1:"#16131c",c2:"#ffffff",shorts:"#16131c",shoe:"#ffffff",shoeB:"#16131c"}:{c1:"#f6f7fb",c2:"#e3261b",shorts:"#f6f7fb",shoe:"#e3261b",shoeB:"#ffffff"},[s,r]}function _g(e){Wp();let t=e.size,i=uA(e),n=(r,a,o)=>{let l=$e(r),c=(a?e.me:e.opp).includes(r)&&a===1,f=new Ap(l,c&&t===1,{kit:i[a],lod:t>2?1:0});return f.team=a,f.idx=o,f.slot=o,f.sk=a===0?{...U_,dash:0,...l.st,...mt.stats(r)}:{...U_,dash:.2,...l.st},f.kitCol=(i[a]||l).c1,f.tune(),f.ai=fg(),f},s=[e.me.slice(0,t).map((r,a)=>n(r,0,a)),e.opp.slice(0,t).map((r,a)=>n(r,1,a))];s[0].forEach(r=>{r.mates=s[0].filter(a=>a!==r),r.opps=s[1]}),s[1].forEach(r=>{r.mates=s[1].filter(a=>a!==r),r.opps=s[0]}),A={cfg:e,size:t,teams:s,all:[...s[0],...s[1]],hero:s[0][0],rival:s[1][0],holder:null,side:0,flip:0,diff:lt(e.diff??.3),target:e.target||11,score:[0,0],zone:[0,0],clock:20,live:!1,wait:0,over:!1,t:0,seq:[],poss:0,hints:new Set,lastDunk:"",press:null,aim:null,style:0,mult:1,styleT:0,styleSum:0,blk:null,later:Yi},A.all.forEach((r,a)=>{r.n=a,r.foe=r.opps[Math.min(r.idx,t-1)],r.mark=r.foe,Object.defineProperty(r,"zone",{configurable:!0,get:()=>A?A.zone[r.team]:0,set:o=>{A&&(A.zone[r.team]=o)}})}),J.hero=A.hero,J.rival=A.rival,A.lead=[s[0][0],s[1][0]],Fi||=new Hr({color:"#ffffff",color2:"#ffffff",width:.16,n:26,add:!1}),ic||=[new Hr({color:"#fff",color2:"#fff",width:.035,n:22,add:!0}),new Hr({color:"#fff",color2:"#fff",width:.035,n:22,add:!0})],ft.hud.size?.(t),ft.hud.fighters(s[0].map(r=>r.spec),s[1].map(r=>r.spec),A.target),ft.hud.score(0,0),ft.hud.zone(0,0),$i.reset(),at.visible=!0,pe.reset(),J.mode="play",fA()}function Wp(){A&&(Yt.stop(),A.all.forEach(e=>e.ch.dispose()),A=null,J.hero=J.rival=null,J.cam=null,Bl(),Ue(null),ah(),Ua.hide(),ft.hud.target?.(null),ft.hud.marks?.([]),Fi?.clear(),ic?.forEach(e=>e.clear()),at.setGlow(null,0))}function ko(){if(!A||A.size===1&&(A.rival=A.teams[1][0]))return;let e=A.holder||(B.st==="shot"?B.who:B.st==="pass"?B.to:null);for(let t of A.all)t.foe=t===e?er(t,t.opps):e&&e.team!==t.team?e:t.mark&&Me(t.mark.pos,t.pos)<4?t.mark:er(t,t.opps);A.rival=e&&e.team===1?e:A.hero.foe,J.rival=A.rival}function Uo(e){if(!e||A.hero===e)return;let t=A.hero;A.press==="main"&&(A.press=null),t.sprint=!1,t.ch.auraTo=0,A.hero=J.hero=e,e.ai.jump=0,Ua.pop(e)}function fA(){let{hero:e,rival:t}=A;Gn.flip?.(0),A.side=0;let i=(a,o,l,c)=>a.forEach((f,d)=>f.place(d?(d%2?1:-1)*(1.3+(d>>1)*1.2):0,o+l*(d?.7+(d>>1)*.35:0),c));i(A.teams[0],11.2,1,Math.PI),i(A.teams[1],8.8,-1,0),Lo(e),A.live=!1,A.all.forEach(a=>a.act(a===e?kr:a===t?t.spec.id==="ryuga"?Ks:Ys:ze([Ks,ni,Ei]))),t.ch.face(1),A.size>2&&(e.ch.setLod?.(0),t.ch.setLod?.(0)),Ua.hide(),O.sfx("whistle",{v:.5,delay:1.9});let n=A.size>1?.9:0,s=A.size;ki(a=>{if(a<.95)t.ch.headPos(zt),Qt(ke.set(zt.x+.55-a*.22,zt.y-.28,zt.z+(1.55+n)*ie()),_i.set(zt.x,zt.y-.12,zt.z),40,-.07);else{e.ch.headPos(zt);let o=a-.95;Qt(ke.set(zt.x-.75+o*.3,zt.y-.2,zt.z-(1.6+n)*ie()),_i.set(zt.x,zt.y-.14,zt.z),40,.07)}},1.95);let r=a=>si(a.spec.name,{font:"dela",size:.62,x:0,y:-.52,rot:-.09,col:"#fff",stroke:a.spec.c1,dur:.85,anim:"slam"});r(t),O.sfx("impact",{v:.7}),le(.4,.02),Yi(.95,()=>{We("#fff",.8),le(.4,.02),O.sfx("don"),r(e)}),Yi(1.95,()=>{A.all.forEach(a=>{a.cine=null}),s>2&&(e.ch.setLod?.(1),t.ch.setLod?.(1)),t.ch.face(0),J.cam=null,We("#fff",.5),si("\u0414\u041E "+A.target,{font:"dela",size:.5,y:.1,col:"#fff",stroke:"#14110f",dur:.7,anim:"slam"}),O.sfx("drop",{v:.7}),Do(e,!0)})}function Lo(e){B.st="held",B.who=e,B.to=null;for(let t of A.all)t.has=t===e;A.holder=e,B.hit=B.through=B.make=B.dead=!1,J.loose=!1,e.hand=-1,e.ai.plan=null,e.ai.hold=0,e.ai.cutting=0,e.team===0&&Uo(e),ko()}function O_(){A.flip^=1;let e=nn.L,t=n=>{n.x=-n.x,n.z=e-n.z},i=n=>{n.x=-n.x,n.z=-n.z};for(let n of A.all)t(n.pos),i(n.v),n.ch.yaw+=Math.PI,n.y0+=Math.PI,n.fx=-(n.fx||0),n.fz=-(n.fz||0),n.ch.sway&&(i(n.ch.sway),i(n.ch.swv)),n.ch.last.copy(n.pos),n.ch.clearGhosts();t(at.pos),i(B.v),t(ec),t(hu),t(Gi.pos),t(Gi.look),Fi.clear(),ic.forEach(n=>n.clear()),J.cam=null,Gn.flip?.(A.flip),A.side^=1,B.st==="pass"&&(B.tx=-B.tx,B.tz=e-B.tz)}function Do(e,t){let i=A.teams[e.team],n=A.teams[1-e.team];if(A.side!==e.team&&O_(),ah(),J.cam=null,$i.cut(),A.blk=A.aim=null,[e,...e.mates].forEach((r,a)=>{r.slot=a;let o=N_[a];r.place(a?o[0]:qt(-1.2,1.2),o[1],Math.PI)}),n.forEach((r,a)=>{r.slot=a;let o=N_[a],l=a?Math.max(1.5,o[1]-4.6):9.6;r.place(a?o[0]*.85:0,l,0)}),J.camJump=!0,A.all.forEach(r=>{r.ch.clearGhosts(),r.ch.sil(0),r.ch.face(0),r.ch.visible=!0,r.ch.auraTo=0,r.cine=null,r.ai=Object.assign(r.ai,fg(),{t:qt(.4,.8),pz:14}),A.size>2&&r.ch.setLod?.(1)}),pe.reset(),Lo(e),Fi.clear(),at.setGlow(null,0),e.team===1&&Uo(er(e,A.teams[0])),dg(1-e.team),e.team===1&&A.hero.mark!==e){let r=e.mark,a=A.hero.mark;A.hero.mark=e,e.mark=A.hero,r.mark=a,a&&(a.mark=r)}ko(),A.clock=A.size>2?24:20,A.live=!1,A.wait=t?.75:.45,ft.hud.mode(e.team===0?"off":"def"),A.press=null,ft.hud.ring(null),ft.hud.warn(null),ft.hud.target?.(null),J.mode="play",ft.screen("match"),e.team===0?(Ts("move","\u0421\u0442\u0438\u043A \u0434\u043E \u0443\u043F\u043E\u0440\u0430: \u0441\u043F\u0440\u0438\u043D\u0442. \xAB\u0414\u0440\u0438\u0431\u043B\xBB \u0441\u043E \u0441\u0432\u0430\u0439\u043F\u043E\u043C: \u0444\u0438\u043D\u0442\u044B"),A.size>1&&Ts("pass","\xAB\u041F\u0430\u0441\xBB \u043E\u0442\u0434\u0430\u0451\u0442 \u0442\u0443\u0434\u0430, \u043A\u0443\u0434\u0430 \u0441\u043C\u043E\u0442\u0440\u0438\u0442 \u0441\u0442\u0438\u043A")):Ts("def","\u041A\u043E\u0433\u0434\u0430 \u043E\u043D \u0431\u0440\u043E\u0441\u0430\u0435\u0442, \u0431\u0435\u0439 \u043F\u0430\u043B\u044C\u0446\u0435\u043C \u0442\u043E\u0447\u043D\u043E \u0432 \u0442\u043E\u0447\u043A\u0443 \u043D\u0430 \u043C\u044F\u0447\u0435")}function Ts(e,t){A.hints.has(e)||mt.tips?.(e)===!1||(A.hints.add(e),ft.hud.hint(t),Yi(3.4,()=>ft.hud.hint(null)))}function fu(e){We("#ffffff",1),At.tear=.12,O.sfx("whoosh",{v:.5}),e()}function qp(e){let t=A?.hero;if(!(!t||A.over)){if(J.mode==="cine"){Yt.tap();return}if(!(J.mode!=="play"||!A.live)){if(e==="ult"){t.zone>=1&&!t.busy()&&t.has?ou(t):t.zone>=1&&!t.has&&A.holder?.team===1&&t.state!=="fall"&&PA(t);return}if(e==="dash")return tc(t);if(e==="pass")return t.has?xA(t):A.side===0&&A.holder?.team===0?void 0:dA();t.has?e==="main"&&(!t.busy()||t.state==="feint"||t.state==="dash")?(t.busy()&&(t.boost=0,t.set("move",.05)),iu(t),A.press="main"):e==="alt"&&pu(0,0):e==="main"?Io(t):e==="alt"&&nu(t)}}}function dA(){let e=A.holder||A.hero,t=A.teams[0].filter(i=>i!==A.hero&&i.state!=="fall").sort((i,n)=>Me(i.pos,at.pos)-Me(n.pos,at.pos))[0];t&&(Uo(t),O.sfx("tick",{v:.5}),ko())}function pu(e,t){let i=A?.hero;if(!i||!A.live||J.mode!=="play"||!i.has)return;let n=Math.hypot(e,t);if(n<.01&&(e=ft.input.x,t=ft.input.y,n=Math.hypot(e,t),n<.35))return $r(i,"legs");Cg(e/n,t/n,ke);let s=Math.hypot(i.pos.x,i.pos.z)||1,r=-i.pos.x/s,a=-i.pos.z/s,o=ke.x*r+ke.z*a,l=ke.z*r-ke.x*a,c=o<-.62?"step":o>.72?"hesi":l>0==i.hand<0?"spin":i.lastKind==="cross"&&i.comboT>0?"behind":"cross";$r(i,c,ke.x,ke.z)}function $p(e){if(!A||e!=="main")return;let t=A.hero;A.press==="main"&&(A.press=null,pA(t))}function iu(e,t){if(Ql(e))return z_(e,t);let i=Math.hypot(e.pos.x,e.pos.z),n=-(e.v.x*e.pos.x+e.v.z*e.pos.z)/(i||1),s=Math.hypot(e.v.x,e.v.z),r="shoot";n<-1.4?r=Math.random()<.5?"fade":"flamingo":s>3?r="formless":i>nn.arc?r=e.spec.id==="yuki"||Math.random()<.3?"cannon":"shoot":Math.random()<.25&&(r="flamingo"),e.sep>0&&i>3&&(r="fade"),e.clip=Ke[r],e.kindS=r,e.contested=0,e.rel=!1,e.want=null,e.q=t,e.set("shoot",.06),e.d0=i,e.pts=i>nn.arc?3:2,O.sfx("squeak",{v:.4}),O.sfx("charge",{v:.35}),e===A.hero?Ts("ring","\u041E\u0442\u043F\u0443\u0441\u0442\u0438, \u043A\u043E\u0433\u0434\u0430 \u043A\u043E\u043B\u044C\u0446\u043E \u0441\u043E\u0436\u043C\u0451\u0442\u0441\u044F"):e.team===1&&B_(e)}function pA(e){if(e.state==="shoot"&&!e.rel&&e.want===null)e.want=e.st;else if(e.state==="dunk"&&!e.dk.rel){e.dk.rel=!0;let t=Math.abs(e.dk.u-.57);e.dk.q=t<ot(.046,.028,A.diff)+e.sk.dunk*.014?2:t<.12?1:0,e.dk.q===2&&bg(e)}}function bg(e){O.sfx("perfect",{v:1}),e.ch.auraK=1.3,e.ch.headPos(zt),Re("glint",e.ch.palm(-1,ke),{n:5,col:"#fff",size:.9,life:.4,spd:.2}),le(.25,.02,0,.5)}function z_(e,t){let i=Math.hypot(e.pos.x,e.pos.z),n=Math.hypot(e.v.x,e.v.z),s=Math.atan2(e.pos.x,Math.max(.35,e.pos.z)),r=lt(s,-1.25,1.25),a=.47,o=i>3.4?["spin360","flip","legs","windmill"]:i>2.2?["windmill","spin360","tomahawk","hammer2"]:["tomahawk","hammer2"];o=o.filter(c=>c!==A.lastDunk);let l=ze(o);A.lastDunk=l,e.dk={u:0,dur:1.02,name:l,clip:Ke[l],x0:e.pos.x,z0:e.pos.z,x1:Math.sin(r)*a,z1:Math.cos(r)*a,d:i,peak:1.35+e.sk.dunk*.28,rel:!1,q:t??-1,slam:!1,cut:0},e.set("dunk",.05),e.pts=2,e.d0=i,O.sfx("whooshBig",{v:.7}),O.sfx("squeak",{v:.6}),Re("dust",e.pos,{n:10,spd:3,size:.4}),un(zt.set(e.pos.x,.03,e.pos.z),{col:"#fff",r:1.4,life:.35,axis:"y",width:.12}),le(.25,.01,.06,.7),e===A.hero?Ts("dunk","\u041E\u0442\u043F\u0443\u0441\u0442\u0438 \u0432 \u043A\u043E\u043B\u044C\u0446\u0435 \u2014 \u0431\u0443\u0434\u0435\u0442 \u043F\u043E\u0441\u0442\u0435\u0440"):e.team===1&&B_(e),(A.size<3||e===A.hero||Math.random()<.5)&&mA(e)}function mA(e){let t=ze([0,1,3,1]),i=e.dk.x0>0?-1:1;e.dk.cam=t,ki(n=>{let s=e.state==="dunk"?e.dk.u:1,r=e.ch.chestPos(zt),a=no()?1.5:1.05,o=Je(.5,.8,s)*.55;if(s<.12||e.team===1&&A.aim&&s<.5)return Yp(.016);_i.set(ot(r.x,0,o),ot(r.y+.15,2.95,o),ot(r.z,.1,o)),t===0?Qt(ke.set(r.x+i*(1.5+n*.15)*a,.45,r.z+1.75*a),_i,56,i*.1):t===1?Qt(ke.set(r.x+i*3*a,r.y+.1,r.z+.5),_i,50,-i*.06):t===2?Qt(ke.set(i*1.55,3.5+n*.25,-1),_i,66,i*.12):Qt(ke.set(r.x+i*1.3*a,r.y+1.9,r.z+1.7*a),_i,56,i*.14)},4)}function $r(e,t,i,n){if(e.cdF>0||!e.has||e.state!=="move"&&!(e.state==="feint"&&e.st>Kl[e.kind].d*.7))return;let s=e.foe,r=Math.hypot(e.pos.x,e.pos.z)||1,a=-e.pos.x/r,o=-e.pos.z/r;if(i===void 0&&(i=e.mx,n=e.mz,Math.hypot(i,n)<.3)){let h=e.hand<0?1:-1;i=-o*h+a*.3,n=a*h+o*.3}let l=Math.hypot(i,n)||1;i/=l,n/=l,t||=ze(["cross","behind","spin","cross","step"]),t==="step"&&i*a+n*o>-.3&&(i=-a,n=-o),e.fx=i,e.fz=n;let c=e.lastF!==void 0&&A.t-e.lastF>.3&&A.t-e.lastF<.72,f=e.lastKind===t&&e.comboT>0;if(e.lastF=A.t,e.combo=e.comboT>0?e.combo+(f?.4:c?1.25:1):1,e.comboT=1.25,e.cdF=Kl[t].d*.75,e.lastKind=t,e.kind=t,e.from0=e.hand,e.fs=i*o-n*a>0?1:-1,e.y0=e.ch.yaw,e.set("feint",.05),t!=="hesi"&&t!=="step"&&(e.hand*=-1),t==="step"&&(e.sep=1.1),O.sfx("whoosh",{v:.7}),O.sfx("squeak",{v:.55}),O.sfx("dash",{v:.35}),t!=="legs")for(let h=0;h<4;h++)A.seq.push({d:h*.055,f:()=>e.ch.ghost(.32,.7)});if(le(.12,.012,0,.25),Re("dust",e.pos,{n:5,spd:2,size:.25}),e===A.hero){let h=Math.floor(e.combo);ft.hud.toast(gA[t]+(h>1?" x"+h:""),{col:c?e.spec.c2:"#ffffff",dur:700}),c&&Kr(e,.025),Na(t===e.prevKind?20:45*(c?1.6:1)),e.prevKind=t}if(Me(e.pos,s.pos)<2.6&&s.state!=="fall"){s.state==="steal"&&(s.cdS=Math.max(s.cdS,1.1));let h=s.state==="wind"||s.state==="steal"&&s.st<.3||s.state==="block",u=[0,.07,.26,.46,.62][Math.min(4,Math.floor(e.combo))]*(t==="step"||t==="hesi"?1.2:1)*(s.team===1?1.15-A.diff*.5:.28);h||Math.random()<u?Sg(e,s,h):(s.lag=s.team===1?ot(.42,.2,A.diff):0,Kr(e,.07))}}function Sg(e,t,i){t.set("fall",.06),t.v.set(-e.fx*2.4,0,-e.fz*1.2-.4),e.stat.ankle++,Kr(e,.3),e.ch.auraK=1;let n=e.team===0;ft.hud.warn(null),t.ch.face(3),Yi(1.4,()=>t.ch.face(0)),O.sfx("fall"),O.sfx("impact",{v:.85}),tn(e.spec.c2),Dn(.07),Hs(.22,n?.85:.45),le(.7,.035,.1,.9),Tn("\u30BA\u30B6\u30A1",{col:e.spec.c2,side:e.fx>0?-1:1}),si(n?"\u0429\u0418\u041A\u041E\u041B\u041E\u0422\u041A\u0418":"\u041F\u041E\u0419\u041C\u0410\u041B",{font:"dela",size:.9,y:.34,rot:-.06,col:"#fff",stroke:e.spec.c1,dur:.8,anim:"slam"}),$i.mark("ankle",e,3,.1),n&&ki(s=>{let r=t.ch.chestPos(zt),a=e.pos.x>t.pos.x?-1:1;Qt(ke.set(r.x+a*2.3*ie(),.55,r.z+1.9*ie()-s*.5),_i.set(ot(r.x,e.pos.x,.35),.95,ot(r.z,e.pos.z,.35)),52,a*.09)},.8)}function Io(e,t){if(e.cdJ>0||e.busy())return!1;let i=e.foe,n=Me(e.pos,i.pos);e.swat=0,e.set("block",.05),e.cdJ=1.05,e.fx=e.fz=0;let s=t?13:7;if(n<(t||3)&&(i.has||t)){let r=i.state==="dunk"?zt.set(i.dk.x1,0,i.dk.z1+.55):zt.copy(i.pos).add(ke.set(-i.pos.x,0,-i.pos.z).normalize().multiplyScalar(.75));e.fx=(r.x-e.pos.x)/.32,e.fz=(r.z-e.pos.z)/.32;let a=Math.hypot(e.fx,e.fz);a>s&&(e.fx*=s/a,e.fz*=s/a)}else e.fx=e.v.x,e.fz=e.v.z;return O.sfx("whoosh",{v:.5}),!0}function B_(e){let t=A.hero,i=Me(t.pos,e.pos),n=t;if(i>=Gp||t.state==="fall"){let s=er(e,A.teams[0]),r=Me(s.pos,e.pos);s!==t&&r<2.6&&s.state==="move"&&(n=s,i=r)}if(t=n,J.auto){i<Gp&&!t.busy()&&(A.aim={kind:"block",by:n,who:e,D:i,auto:qt(-.3,.3)});return}i<Gp&&t.state!=="fall"?(A.aim={kind:"block",by:n,who:e,D:i},Hs(e.state==="dunk"?.62:ot(.5,.66,A.diff),.5,!1),O.sfx("targetOn",{v:.7}),Ts("block","\u0411\u0435\u0439 \u0442\u043E\u0447\u043D\u043E \u0432 \u0442\u043E\u0447\u043A\u0443, \u043A\u043E\u0433\u0434\u0430 \u043A\u043E\u043B\u044C\u0446\u043E \u0441\u043E\u0439\u0434\u0451\u0442\u0441\u044F")):i<7&&Ts("close","\u0414\u0430\u043B\u0435\u043A\u043E. \u0421\u043E\u043A\u0440\u0430\u0449\u0430\u0439 \u0434\u0438\u0441\u0442\u0430\u043D\u0446\u0438\u044E \xAB\u0420\u044B\u0432\u043A\u043E\u043C\xBB")}function vA(e){let t=A.aim,i=A.hero;if(t){t.t=(t.t||0)+e;let n=yg();t.kind==="block"&&(n>1.35||!["shoot","dunk"].includes(t.who.state)||t.who.dk?.slam&&t.who.state==="dunk")||t.kind==="rebound"&&(!J.loose||n>1.3)||t.kind==="alley"&&B.st!=="pass"?t=A.aim=null:t.auto!==void 0&&n>1+t.auto&&(mu({hit:Math.random()<.5,d:qt(.1,.9),t:n}),t=A.aim)}if(!t&&J.loose&&B.hit&&!B.dead&&B.v.y<0&&at.pos.y>2.2&&!i.busy()&&Me(i.pos,at.pos)<3.6&&B.reb!==A.poss){B.reb=A.poss;let n=Math.max(.28,(-B.v.y+Math.sqrt(Math.max(0,B.v.y*B.v.y+2*Yr*(at.pos.y-2.3))))/Yr);t=A.aim={kind:"rebound",who:null,t:0,T:n,auto:J.auto?qt(-.2,.2):void 0},J.auto||(Hs(.6,.3,!1),O.sfx("targetOn",{v:.5,rate:1.2}),Ts("reb","\u041F\u043E\u0434\u0431\u043E\u0440: \u0442\u043E\u0436\u0435 \u0431\u0435\u0439 \u0432 \u0442\u043E\u0447\u043A\u0443 \u043D\u0430 \u043C\u044F\u0447\u0435"))}if(t&&!J.auto){let[n,s]=uu(at.pos);ft.hud.target?.({x:n,y:s,t:lt(yg()),r:46,kind:t.kind})}else ft.hud.target?.(null)}function mu({hit:e,d:t=1}){if(J.mode==="cine")return Yt.hit(e);let i=A?.aim,n=A?.hero;if(!i||J.mode!=="play")return;let s=yg(),r=Math.abs(s-1),a=e?r<.13&&t<.62?2:r<.3?1:0:0;if(A.aim=null,ft.hud.target?.(null),i.kind==="alley"){B.alley=a,O.sfx(a===2?"targetPerfect":a?"targetHit":"targetMiss");return}if(i.kind==="rebound"){if(!a){O.sfx("targetMiss"),Io(n);return}n.set("block",.05),n.cdJ=.8;let l=.16;n.fx=lt((at.pos.x-n.pos.x)/l,-14,14),n.fz=lt((at.pos.z-n.pos.z)/l,-14,14),O.sfx(a===2?"targetPerfect":"targetHit"),B.claim=n,Yi(l,()=>{B.claim=null,!(!J.loose||n.state!=="block")&&(Eg(n,!0),a===2&&(Na(120,"\u041F\u041E\u0414\u0411\u041E\u0420"),Kr(n,.08)))});return}let o=i.who;if(a&&i.by&&i.by!==n&&Uo(i.by),n=A.hero,!["fall","steal"].includes(n.state)){if(n.set("move",.04),n.cdJ=0,!a){O.sfx("targetMiss"),Io(n),o.freeLook=1,ft.hud.toast(e?s<1?"\u0420\u0430\u043D\u043E":"\u041F\u043E\u0437\u0434\u043D\u043E":"\u041C\u0438\u043C\u043E \u0442\u043E\u0447\u043A\u0438",{col:"#ffffff"});return}O.sfx(a===2?"targetPerfect":"targetHit"),Io(n,Gp+1);for(let l=0;l<3;l++)Yi(l*.04,()=>n.ch.ghost(.3,.8));if(A.blk={by:n,q:a,who:o},o.state==="shoot"&&o.rel&&!o.has)return wg(o)}}function wg(e){let t=A.blk;if(!t||t.who!==e)return!1;A.blk=null;let i=t.by;return i.stat.pblock=(i.stat.pblock||0)+(t.q===2?1:0),t.q===2?(Vp(i,e,!0),Yi(.32,()=>{J.loose&&(si("\u0417\u0410\u0411\u0420\u0410\u041B",{font:"dela",size:.6,y:.2,col:i.spec.c2,stroke:i.spec.ink,dur:.6,anim:"zoom"}),Eg(i))}),Na(300,"\u0418\u0414\u0415\u0410\u041B\u042C\u041D\u042B\u0419 \u0411\u041B\u041E\u041A")):(Vp(i,e,!0),Na(150,"\u0411\u041B\u041E\u041A")),!0}function tc(e){if(e.dashN<1||["fall","dunk","hang","shoot","dash","block","pass"].includes(e.state)||e===A.hero&&e.dashN<1)return;let t=e.mx,i=e.mz;Math.hypot(t,i)<.25&&(t=Math.sin(e.ch.yaw),i=Math.cos(e.ch.yaw));let n=Math.hypot(t,i)||1;e.dashN--,e.fx=t/n,e.fz=i/n,e.stat.dash=(e.stat.dash||0)+1;let s=e.foe,r=Me(e.pos,s.pos);e.set("dash",.05);for(let a=0;a<4;a++)Yi(a*.05,()=>e.ch.ghost(.3,.8));O.sfx("dash",{v:.9}),Re("dust",e.pos,{n:7,spd:3,size:.3}),e===A.hero&&le(.2,.02,.05,.6),e.has&&r<2.6&&(s.state==="wind"||s.state==="steal"&&s.st<.35)&&(O.sfx("dodge"),e.team===0&&Na(160,"\u0423\u0412\u041E\u0420\u041E\u0422"),Sg(e,s,!0))}function nu(e){let t=A.holder;if(!(e.cdS>0||e.busy())){if(!t||t.team===e.team){e.cdS=.5,e.set("steal",.04),e.fx=Math.sin(e.ch.yaw),e.fz=Math.cos(e.ch.yaw);return}Sl(e.pos,t.pos,zt),e.fx=zt.x,e.fz=zt.z,e.cdS=.95,e.set("steal",.04),O.sfx("whoosh",{v:.5,rate:1.2}),Yi(.12,()=>{if(!t.has||Me(e.pos,t.pos)>1.75||t.state!=="move"&&t.state!=="pump"){t.state==="feint"&&Me(e.pos,t.pos)<2.2&&e.team===0&&Math.random()<.35+A.diff*.4&&Sg(t,e,!0);return}let i=e===A.hero?t.exposed>0?1:.6+e.sk.def*.15-A.diff*.25:e.team===0?.35:ot(.35,.8,A.diff);Math.random()<i?su(e,t):e.lag=.5})}}function su(e,t){e.stat.steal++,Kr(e,.26),Lo(e),t.lag=.8,t.set("move",.1),O.sfx("steal"),O.sfx("impact",{v:.5}),Tg(e),tn(e.spec.c2),Dn(.06),Hs(.4,.3),le(.5,.025,.06,.6),si("\u041E\u0422\u0411\u041E\u0420",{font:"dela",size:.7,y:.32,rot:.06,col:"#fff",stroke:e.spec.c1,dur:.65,anim:"slam"}),Tn("\u30D0\u30B7\u30C3",{col:e.spec.c2,side:1}),Re("spark",at.pos,{n:18,col:e.spec.c2,spd:7,life:.35}),$i.mark("steal",e,2,0)}function Tg(e){A.side!==e.team&&(O_(),dg(1-e.team)),A.clock=A.size>2?24:20,A.poss++,A.aim=A.blk=null,e.team===1&&A.hero.state==="fall"&&Uo(er(e,A.teams[0])),ko(),ft.hud.mode(e.team===0?"off":"def"),ft.hud.ring(null),ft.hud.warn(null),A.press=null}function Eg(e,t){let i=A.side;Lo(e),t||e.set("move",.12),O.sfx("rebound",{v:.5}),i!==e.team?Tg(e):(A.clock=Math.max(A.clock,14),A.poss++,ft.hud.mode(e.team===0?"off":"def")),e.team===0&&ft.hud.toast(i===0?"\u041F\u043E\u0434\u043E\u0431\u0440\u0430\u043B\u0438":"\u041D\u0430\u0448 \u043C\u044F\u0447",{col:A.hero.spec.c2})}function ru(e,t){let i=9,n=t.pos.x-e.pos.x,s=t.pos.z-e.pos.z,r=n*n+s*s||1;for(let a of e.opps){if(a.state==="fall")continue;let o=lt(((a.pos.x-e.pos.x)*n+(a.pos.z-e.pos.z)*s)/r,.12,1);i=Math.min(i,Math.hypot(e.pos.x+n*o-a.pos.x,e.pos.z+s*o-a.pos.z))}return i}function Ag(e){if(!e.mates?.length)return null;let t=e.mx,i=e.mz,n=Math.hypot(t,i),s=null,r=-1e9;for(let a of e.mates){if(a.state==="fall")continue;let o=a.pos.x-e.pos.x,l=a.pos.z-e.pos.z,c=Math.hypot(o,l)||1,f=n>.35?(o*t+l*i)/(c*n):0,d=Me(a.pos,er(a,a.opps).pos),h=f*3.2+lt(d,0,3)*.45+lt(ru(e,a),0,1.5)*.7-c*.05-Math.hypot(a.pos.x,a.pos.z)*.06;h>r&&(r=h,s=a)}return s}function xA(e){let t=Ag(e);t&&(!e.busy()||e.state==="feint"||e.state==="dash")&&(e.set("move",.04),au(e,t))}function au(e,t){if(!e.has||!t)return;let i=Me(e.pos,t.pos),n=Math.max(.24,i/15),s=t.pos.x+t.v.x*n*.9,r=t.pos.z+t.v.z*n*.9,a=Math.hypot(s,r),o=a<3.4&&(t.ai.cutting>0||t.mx*t.pos.x+t.mz*t.pos.z<-.3)&&i>2.4;e.set("pass",.05),e.pk=Math.abs(e.pos.x)+i>9?"passOver":ze(["passChest","passNoLook","passChest"]),e.pdir=Math.atan2(t.pos.x-e.pos.x,t.pos.z-e.pos.z),e.passTo=t,e.alley=o,O.sfx("whoosh",{v:.4})}function yA(e){let t=e.passTo;if(!e.has||!t)return;e.has=!1,A.holder=null,e.ch.palm(-1,at.pos);let i=e.alley,n=Me(e.pos,t.pos),s=Math.max(i?.55:.2,n/(i?11:15.5));B.st="pass",B.who=e,B.to=t,B.t=0,B.T=s,B.tx=i?t.pos.x*.3:t.pos.x+t.v.x*s*.85,B.tz=i?Math.max(.75,t.pos.z*.3):t.pos.z+t.v.z*s*.85;let r=i?3:1.35;B.v.set((B.tx-at.pos.x)/s,(r-at.pos.y)/s+Yr*s/2,(B.tz-at.pos.z)/s),B.tried=new Set,B.alley=void 0,B.isAlley=i,J.loose=!1,Fi.clear(),du("#ffffff",e.spec.c2,.09,!1),O.sfx("pass",{v:.8}),e.stat.pass=(e.stat.pass||0)+1,e.team===0&&Uo(t),ko(),i&&(t.ai.cutting=0,t.set("move",.05),t.alleyGo=1,z_(t,e.team===0?void 0:1),t.dk.alley=!0,t.dk.dur=Math.max(.92,s/.42),e.team===0&&(A.aim={kind:"alley",who:t,t:0,T:s,auto:J.auto?qt(-.2,.2):void 0},Hs(.5,.5),O.sfx("alley"),si("\u0410\u041B\u041B\u0415\u0419",{font:"dela",size:.6,y:.36,col:"#fff",stroke:e.spec.c1,dur:.5,anim:"slam"})))}function _A(e){let t=at.pos,i=B.to;if(B.t+=e,B.v.y-=Yr*e,t.addScaledVector(B.v,e),t.y<hn&&(t.y=hn,B.v.y=Math.abs(B.v.y)*.6),B.t>.07)for(let s of B.who.opps){if(B.tried.has(s)||s.busy()&&s.state!=="steal"&&s.state!=="dash")continue;let r=s.state==="steal"||s.state==="dash"?1.25:.72;if(Math.hypot(s.pos.x-t.x,s.pos.z-t.z)<r&&t.y<2.35&&(B.tried.add(s),Math.random()<(s===A.hero?.95:s.team===1?ot(.12,.5,A.diff):.25))){s.stat.steal++,Lo(s),s.set("move",.1),O.sfx("steal"),tn(s.spec.c2),Dn(.05),le(.4,.02,.05,.5),si("\u041F\u0415\u0420\u0415\u0425\u0412\u0410\u0422",{font:"dela",size:.7,y:.32,col:"#fff",stroke:s.spec.c1,dur:.65,anim:"slam"}),Kr(s,.2),$i.mark("steal",s,2,0),Tg(s);return}}if(B.isAlley){if(B.t>=B.T){let s=i.team===0?B.alley??0:Math.random()<.8?1:0;if(i.state!=="dunk"){B.st="free",J.loose=!0,B.hit=!0;return}s||i.team===0&&J.auto&&Math.random()<.7?(B.st="held",B.who=i,i.has=!0,A.holder=i,i.dk.q=s===2?2:1,i.dk.rel=!0,i.stat.alley=(i.stat.alley||0)+1,B.isAlley=!1,ko()):(B.st="free",J.loose=!0,B.hit=!0,B.t=0,i.set("hang",.1),i.hangD=0)}return}let n=Math.hypot(i.pos.x-t.x,i.pos.z-t.z);if(B.t>B.T*.75&&n<.85&&t.y<2.5){let s=i.hand;Lo(i),i.hand=s,i.catchT=.22,i.ai.t=qt(.15,.5),O.sfx("catch",{v:.7}),i.state!=="move"&&i.set("move",.12);return}B.t>B.T+.5&&(B.st="free",B.hit=!0,B.t=0,J.loose=!0)}function Vp(e,t,i){e.swat=e.st,e.stat.block++,Kr(e,.36),t.has=!1,B.st="free",B.who=null,J.loose=!0,B.hit=!0,B.t=0,B.block=.25;let n=Math.random()<.5?-1:1;B.v.set(n*qt(2.5,4.5),3,qt(3,5.5)),t.state==="dunk"?(t.set("fall",.08),t.y=Math.max(0,t.y),t.v.set(-n,0,2)):(t.set("move",.2),t.lag=.7),t.ch.face(3),Yi(.9,()=>t.ch.face(0)),O.sfx("block"),O.sfx("impact"),tn(e.spec.c2),Dn(.11),Hs(.2,.55),le(1,.05,.14,1),gr(at.pos),si("\u0411\u041B\u041E\u041A",{font:"dela",size:.85,y:.28,rot:-.08,col:"#fff",stroke:e.spec.c1,dur:.8,anim:"slam"}),Tn("\u30C9\u30AC\u30C3",{col:e.spec.c2,side:n}),Re("spark",at.pos,{n:34,col:e.spec.c2,spd:11,life:.5}),un(at.pos,{col:e.spec.c2,r:2,life:.35,axis:B.v,width:.2}),$i.mark("block",e,4,0),ft.hud.ring(null),ft.hud.warn(null),A.press=null,Gn.hype(1),ki(s=>{Qt(ke.set(e.pos.x+n*2.6*ie(),1.1,e.pos.z+2.6*ie()),_i.set(e.pos.x,2.1,e.pos.z),56,n*.12)},.5)}function Kr(e,t){let i=e.zone;e.zone=lt(e.zone+t*[1,1,.85,.75,.7,.6][A.size]*(e.team===0?1:.5+A.diff*.5)),e.team===0&&Na(t*400,null,e),e.team===0&&i<1&&e.zone>=1&&(O.sfx("charge",{v:1}),O.sfx("heartbeat",{v:1}),e.ch.auraK=1.4,We(e.spec.aura,.35),si("\u0417\u041E\u041D\u0410",{font:"dela",size:.7,y:.3,col:e.spec.auraB,stroke:e.spec.ink,dur:.8,anim:"zoom"}),le(.4,.03),Ts("ult","\u0417\u043E\u043D\u0430 \u043F\u043E\u043B\u043D\u0430. \u0416\u043C\u0438 \xAB"+e.spec.kanji+"\xBB"))}function MA(e){let t=er(e,e.opps),i=Me(e.pos,t.pos);return t.state==="fall"||t.state==="steal"?0:lt(1.25-i*.5)*(t.airborne()?1.1:.45)*(.7+(t.sk?.def??.5)*.5)-(e.freeLook?.4:0)}function bA(e){let t=e.foe,i=e.d0,n=e.sk;if(e.ch.palm(-1,at.pos),e.kindS==="cannon"&&(e.ch.palm(1,zt),at.pos.lerp(zt,.5)),wg(e))return;let s=e.opps.find(d=>d!==A.hero&&d.airborne()&&Me(e.pos,d.pos)<1.65);if(s&&Math.random()<(e.q===2?.25:.85))return Vp(s,e);let r=e.q,a,o=lt(MA(e),-.4,1.2);e.freeLook=0,A.holder=null,r===2?a=!0:r===1?a=Math.random()<lt(.86+n.shot*.08-o*.4-Math.max(0,i-6.2)*.09):a=Math.random()<lt(.32+n.shot*.1-o*.3-Math.max(0,i-5)*.06),e.has=!1,B.who=e,B.st="shot",B.make=a,B.hit=!1,B.through=!1,B.t=0,B.pts=e.pts,B.q=r,J.loose=!1;let l=Math.max(at.pos.y+.5,xe.y+.9+i*.2+(e.kindS==="cannon"?2.4:0)+(r===2?.5:0));if(_i.copy(Mr),!a){let d=Math.atan2(at.pos.x,at.pos.z)+(Math.random()<.5?0:Math.PI)+qt(-.5,.5),h=qt(.21,.33);_i.x+=Math.sin(d)*h,_i.z+=Math.cos(d)*h}let c=Math.sqrt(2*Yr*(l-at.pos.y)),f=c/Yr+Math.sqrt(2*(l-xe.y)/Yr);B.v.set((_i.x-at.pos.x)/f,c,(_i.z-at.pos.z)/f),B.T=f,at.spin.set(-9,0,0),O.sfx("whoosh",{v:.6,rate:.9}),un(at.pos,{col:r===2?e.spec.auraB:"#fff",r:r===2?1.1:.5,life:.3,axis:B.v,width:.1}),r===2?(bg(e),at.setGlow(e.spec.aura,1),du(e.spec.auraB,e.spec.aura,.2,!0),(e===A.hero||i>nn.arc)&&(Hs(.42,.28),SA(e,f))):(at.setGlow(null,0),du("#ffffff",e.spec.c2,.1,!1)),Fi.clear(),e===A.hero&&r!==2&&ft.hud.toast(r===1?"\u0425\u043E\u0440\u043E\u0448\u043E":e.relT<.52?"\u0420\u0430\u043D\u043E":"\u041F\u043E\u0437\u0434\u043D\u043E",{col:r===1?"#ffd400":"#ffffff"})}function du(e,t,i,n){let s=A&&B.who?.team===0&&mt.cos().trail;s?.a&&(e=s.a,t=s.b,i*=1.15,n=s.id!=="ink"),Fi.color=e,Fi.color2=t,Fi.width=i,Fi.on=!0,Fi.set&&Fi.set({color:e,color2:t,width:i})}function SA(e,t){let i=Math.random()<.55?0:1,n=at.pos.x>0?-1:1,s=at.pos.x,r=at.pos.z;ki(a=>{let o=at.pos;if(a<.26){let l=e.ch.headPos(zt);Qt(ke.set(l.x+n*1.5*ie(),l.y-.55,l.z-1.7*ie()),_i.set(l.x,l.y+.2,l.z),50,n*.1);return}if(B.st!=="shot"&&B.st!=="net"){J.cam=null;return}i===0?(Sl(o,Mr,zt),Me(o,Mr)<.4&&zt.set(-Math.sin(Math.atan2(s,r)),0,-Math.cos(Math.atan2(s,r))),Qt(ke.set(o.x-zt.x*2*ie()+n*.5,Math.max(1,o.y+.55),o.z-zt.z*2*ie()),_i.set(ot(o.x,0,.5),ot(o.y,3.05,.5),ot(o.z,0,.5)),62,n*.05)):Qt(ke.set(n*1.7*ie(),2.1,2.1*ie()),_i.set(ot(0,o.x,.25),ot(3.1,o.y,.35),ot(0,o.z,.2)),60,n*.07)},6)}function wA(e){let t=at.pos,i=B.v;if(B.t+=e,B.block>0&&(B.block-=e),e<=0)return;if(B.st==="held"){let r=B.who;if(r.cine)r.ch.palm(-1,t);else if(r.state==="move"||r.state==="feint"){r.dribPos(zt);let a=1-Math.exp(-40*e);t.lerp(zt,r.state==="feint"?.55:Math.max(a,.5)),t.y=zt.y,r.state==="feint"&&(t.y=Math.min(t.y,.5)),at.spin.set(-4,0,2)}else r.ch.palm(-1,zt),(r.state==="shoot"||r.state==="pump"||r.state==="dunk"&&(r.dk.name==="hammer2"||r.dk.u<.16))&&(r.ch.palm(1,ke),zt.lerp(ke,r.state==="dunk"||r.kindS==="cannon"||r.st<.2?.5:.12)),t.lerp(zt,lt(r.st*9));return}if(B.st==="cine")return;if(B.st==="pass")return _A(e);if(B.st==="net"){i.y-=Yr*.8*e,i.x*=Math.exp(-9*e),i.z*=Math.exp(-9*e),t.addScaledVector(i,e),t.y<2.5&&(B.st="free",B.dead=!0,i.set(qt(-.6,.6),i.y,qt(.3,1))),Fi.on=t.y>2.7;return}let n=Math.max(1,Math.ceil(i.length()*e/.07)),s=e/n;for(let r=0;r<n;r++){let a=t.y;i.y-=Yr*s,t.addScaledVector(i,s);let o=B.st==="shot"&&B.make;if(a>=xe.y&&t.y<xe.y&&Math.hypot(t.x,t.z)<.19&&!B.through&&!B.dead)return TA();if(!o){let l=Math.hypot(t.x,t.z)||1e-5,c=t.x/l*xe.r,f=t.z/l*xe.r,d=t.x-c,h=t.y-xe.y,u=t.z-f,p=Math.hypot(d,h,u);if(p<hn+.012){let v=d/p,m=h/p,g=u/p,y=i.x*v+i.y*m+i.z*g;y<0&&(i.x-=1.62*y*v,i.y-=1.62*y*m,i.z-=1.62*y*g,y<-1&&(O.sfx("rim",{v:lt(-y/7),rate:qt(.94,1.08)}),pe.clang(lt(-y/8)),Re("spark",zt.set(c,xe.y,f),{n:6,col:"#ffb347",spd:3,life:.25}),le(.2)),gg()),t.set(c+v*(hn+.013),xe.y+m*(hn+.013),f+g*(hn+.013))}Math.abs(t.x)<Ze.w/2+.05&&t.y>Ze.y0-.05&&t.y<Ze.y0+Ze.h&&t.z<Ze.z+hn&&t.z>Ze.z-.2&&i.z<0&&(t.z=Ze.z+hn,i.z*=-.62,O.sfx("board",{v:.7}),pe.clang(.4),gg())}t.y<hn&&(t.y=hn,i.y<-1&&(O.sfx("bounce",{v:lt(-i.y/9)}),i.y<-6&&Re("dust",zt.set(t.x,.03,t.z),{n:4,spd:1.5,size:.2,life:.35})),i.y*=-.7,i.x*=.86,i.z*=.86,gg()),Math.abs(t.x)>nn.hw+.6&&(t.x=Math.sign(t.x)*(nn.hw+.6),i.x*=-.6),t.z<-2.4&&(t.z=-2.4,i.z=Math.abs(i.z)*.6+1),t.z>nn.z1+.6&&(t.z=nn.z1+.6,i.z*=-.6)}at.spin.multiplyScalar(Math.exp(-.4*e))}function gg(){B.st==="shot"&&!B.hit&&(B.hit=!0,B.t=0,B.st="free",J.loose=!0,Fi.on=!1,at.setGlow(null,0),J.cam&&B.q===2&&(J.cam=null))}function TA(){let e=B.who;if(A.aim=null,ft.hud.target?.(null),e?.team===0&&!B.dead&&Na(B.pts*60*(B.q===2?1.6:1),B.q===2?"\u0418\u0414\u0415\u0410\u041B\u042C\u041D\u041E":null),B.through=!0,B.dead||!e)return;B.st="net",J.loose=!1;let t=B.q===2,i=B.pts===3;pe.swish(t?1:.7),O.sfx("swish",{v:1}),gr(Mr),B.v.y=Math.max(B.v.y,-7)*.55,t||i?(O.sfx("impact",{v:.9}),tn(e.spec.c2),Dn(.08),Hs(.3,.55),le(.8,.04,.12,1),un(Mr,{col:e.spec.auraB,r:2.6,life:.5,axis:"y",width:.25}),un(Mr,{col:e.spec.aura,r:1.6,life:.35,axis:"y",width:.3}),gu(e,Mr,26),si(i?ze(["\u0422\u0420\u0418","\u0418\u0417 \u041A\u041E\u0421\u041C\u041E\u0421\u0410","\u0427\u0418\u0421\u0422\u041E"]):ze(["\u0427\u0418\u0421\u0422\u041E","\u0418\u0414\u0415\u0410\u041B\u042C\u041D\u041E"]),{font:"dela",size:.85,y:.36,rot:-.05,col:"#fff",stroke:e.spec.c1,dur:.95,anim:"slam"}),Tn("\u30B9\u30D1\u30C3",{col:e.spec.c2,side:ze([-1,1])})):(O.sfx("cheer",{v:.5}),le(.25,.01),si("+2",{font:"dela",size:.3,y:.34,col:"#fff",stroke:e.spec.c1,dur:.7,anim:"slam"})),t&&e.stat.perfect++,i&&e.stat.three++,Xp(e,B.pts,t?i?"three":"perfect":i?"three":"shot")}function gu(e,t,i=20){let n=e.spec,s=n.ultKind||n.id,r={ren:"ember",yuki:"snow",kai:"spark",kage:"smoke",ryuga:"rock"}[s]||"ember";if(Re(r,t,{n:i,col:n.aura,col2:n.auraB,spd:5,size:r==="smoke"?.5:.16,life:.8}),Re("spark",t,{n:i*.7|0,col:n.auraB,spd:9,life:.4}),s==="kai")for(let a=0;a<3;a++)Gr(zt.copy(t),ke.set(t.x+qt(-2,2),t.y+qt(-2,2),t.z+qt(-1,2)),{col:n.auraB,w:.06,life:.22})}function EA(e){let t=er(e,e.opps),i=e.dk;i.slam=!0,A.aim=null,ft.hud.target?.(null),A.holder=null,e.team===0&&Na(i.alley?320:i.q===2?240:130,i.alley?"\u0410\u041B\u041B\u0415\u0419-\u0423\u041F":"\u0414\u0410\u041D\u041A");let n=i.q,s=Me(t.pos,e.pos)<2.2&&t.state!=="fall",r=n===2&&s,a=!0;e.has=!1,B.who=e,B.pts=2,B.q=n,B.st="free",B.dead=!0,B.through=!0,J.loose=!1,at.pos.set(0,xe.y-.1,0),B.v.set(qt(-1,1),-15,qt(.5,1.5)),Fi.clear(),du("#fff",e.spec.aura,.16,!0),pe.swish(1),pe.clang(1.4),O.sfx("slam"),O.sfx("rim",{v:.6,rate:.7}),O.sfx("impact",{v:n===2?1:.7}),gr(Mr),tn(e.spec.c2),Dn(n===2?.13:.08),n===2&&Hs(.25,.6),le(n===2?1.15:.8,.05,.16,1),un(Mr,{col:"#fff",r:2.4,life:.4,axis:"y",width:.25}),un(zt.set(0,.04,.2),{col:e.spec.aura,r:3.4,life:.6,axis:"y",width:.2}),gu(e,Mr,n===2?40:18),Re("dust",zt.set(0,.05,.2),{n:14,spd:4,size:.45}),n===2&&(Sa(zt.set(0,.01,.3),{r:2.2,col:e.spec.aura}),Ol(zt.set(0,0,0),{col:e.spec.aura,r:.5,h:6,life:.4})),s&&(n===2||Math.random()<.5)&&(t.set("fall",.06),t.v.set((t.pos.x-e.pos.x)*3,0,3.4),t.ch.face(3),Yi(1.3,()=>t.ch.face(0))),si(i.alley?"\u0410\u041B\u041B\u0415\u0419-\u0423\u041F":r?"\u041F\u041E\u0421\u0422\u0415\u0420":n===2?ze(["\u0412\u041A\u041E\u041B\u041E\u0422\u0418\u041B","\u0420\u0410\u0417\u041D\u0401\u0421"]):"\u0414\u0410\u041D\u041A",{font:"dela",size:r||n===2?.95:.7,y:.36,rot:-.07,col:"#fff",stroke:e.spec.c1,dur:1,anim:"slam"}),Tn(ze(["\u30C9\u30A9\u30F3","\u30C9\u30AC\u30A1\u30F3","\u30D0\u30A1\u30F3"]),{col:e.spec.c2,side:ze([-1,1])}),e.ch.face(2),Yi(.9,()=>e.ch.face(0)),e.stat.dunk++,n===2&&e.stat.perfect++;let o=e.ch.scale;e.hangD=n===2?.62:.38,e.set("hang",.08),e.y=xe.y-2.2*o+.07,Xp(e,2,r?"poster":"dunk")}function Xp(e,t,i){if(A.over)return;A.live=!1;let n=e.team;if(A.score[n]+=t,A.lead[n]=e,n===0&&IA(),A.aim=A.blk=null,e.stat.pts+=t,ft.hud.score(A.score[0],A.score[1],n),ft.hud.ring(null),ft.hud.warn(null),ft.hud.hint(null),A.press=null,Gn.hype(i==="shot"?.5:1),O.sfx("cheer",{v:i==="shot"?.4:.8,delay:.15}),i!=="ult"&&Kr(e,{poster:.4,dunk:.28,three:.28,perfect:.22,shot:.12}[i]),i!=="ult"&&$i.mark(i,e,AA[i]+(e.team===0?2:0),0,t),A.score[n]>=A.target){A.over=!0,Yi(1.15,()=>CA(e));return}Yi(i==="shot"?1:1.35,()=>{J.mode!=="cine"&&RA(e)})}function RA(e){let t=A.teams[1-e.team][A.size>1?A.poss%A.size:0];e.team===0&&Math.random()<.6&&!e.busy()?(e.emote=ze([Xs,kr,Ks,Ys]),e.emD=.9,e.set("emote",.12),e.ch.yaw=0,e.ch.face(e.emote===Ys?2:0),ki(i=>{let n=e.ch.chestPos(zt);Qt(ke.set(n.x+.9-i*.5,n.y-.25,n.z+2.5*ie()),_i.set(n.x,n.y+.12,n.z),46,-.05)},.8),O.sfx("whoosh",{v:.5}),We("#fff",.5),Yi(.8,()=>{fu(()=>Do(t))})):fu(()=>Do(t))}function CA(e){let t=e.team===0;t&&(e=A.teams[0].reduce((s,r)=>r.stat.pts>s.stat.pts?r:s,A.hero));let i=A.teams[1-e.team][0];Yt.stop(),Ua.hide(),ft.hud.marks?.([]),A.aim=null,A.mvp=e,A.all.forEach((s,r)=>{if(s===e||s===i)return;let a=s.team===e.team?1:-1,o=s.idx+1;s.place(a>0?(o%2?-1:1)*(1+o*.5):2.6+o*.7,a>0?2-o*.35:.8-o*.2,.2),s.ch.visible=A.size<5||a>0,s.act(a>0?ze([Xs,Ys,kr]):qd)}),e.ch.setLod?.(0),i.ch.setLod?.(0),J.mode="play",Ue(null),pe.visible=e.ch.visible=i.ch.visible=!0,e.ch.sil(0),i.ch.sil(0),At.linesHold=0,At.barsTo=0,A.live=!1,ah();let n=0;at.visible=!1,Fi.clear(),e.place(0,3.2,0),i.place(1.5,1.6,.3),e.act(t?Xs:Ks),i.act(qd),e.ch.face(t?2:1),e.ch.auraTo=1,We("#fff",1),tn(e.spec.c2),le(.8,.04,.1,1),O.sfx("buzzer",{v:.6}),O.sfx("drop"),O.sfx("cheer",{v:t?1:.4}),si(t?"\u041F\u041E\u0411\u0415\u0414\u0410":"\u041F\u041E\u0420\u0410\u0416\u0415\u041D\u0418\u0415",{font:"dela",size:.95,y:.42,rot:-.05,col:"#fff",stroke:e.spec.c1,dur:1.9,anim:"slam"}),ki(s=>{let r=e.ch.chestPos(zt),a=s*.12-.3;n=no()?0:Ti(n,J.mode==="result"?1.35:0,5,.016);let o=Math.cos(a)*n,l=-Math.sin(a)*n;Qt(ke.set(Math.sin(a)*3.1*ie()+o,.75,3.2+Math.cos(a)*3.1*ie()+l),_i.set(o,1.4,3.2+l),48,-.05)}),Yi(2.1,()=>{e.ch.auraTo=.5,J.mode="result",A.onEnd?.(t)})}function ou(e){e.zone=0,ft.hud.zone(A.zone[0],A.zone[1]),e.stat.ult++,A.live=!1,ft.hud.ring(null),ft.hud.warn(null),A.press=null,ah(),J.mode="cine",ft.screen("cine"),Fi.clear(),$i.cut();let t=e.team===1?A.hero:e.foe;A.all.forEach(i=>{i!==e&&i!==t&&(i.ch.visible=!1)}),Ua.hide(),A.aim=null,ft.hud.target?.(null),ft.hud.marks?.([]),e.ch.setLod?.(0),t.ch.setLod?.(0),E_(e,t,{B,trail:du,btrail:Fi,elem:gu,eyeT:ic,done(i){J.cam=null,Ue(null),A.all.forEach(n=>{n.ch.visible=!0}),[e,t].forEach(n=>{n.cine=null,n.ch.sil(0),n.ch.visible=!0,n.ch.pitch=n.ch.roll=0,n.y=0,n.pos.y=0,n.ch.auraTo=0,n.ch.face(0),n.ch.meshes.shadow.visible=!0}),pe.visible=!0,at.visible=!0,at.setGlow(null,0),ic.forEach(n=>n.clear()),i?(J.mode="play",ft.screen("match"),A.score[e.team]<A.target&&fu(()=>Do(t))):fu(()=>{Do(t)})},score(){Xp(e,3,"ult")}})}function PA(e){let t=A.holder;t&&(e.zone=.4,e.ch.ghost(.5,1),O.sfx("teleport"),O.sfx("thunder",{v:.5}),tn(e.spec.c2),Dn(.1),Sl(t.pos,V(0,0,0),zt),e.pos.set(t.pos.x+zt.x*.8,0,t.pos.z+zt.z*.8),e.ch.last.copy(e.pos),gu(e,t.ch.chestPos(ke),30),su(e,t),t.set("fall",.06),e.ch.auraK=1.4)}function Na(e,t,i){!A||i&&i.team||(A.style+=e*A.mult,A.mult=Math.min(5,A.mult+(t?.5:.12)),A.styleT=5,t&&A.mult>=2&&ft.hud.toast(t,{col:A.hero.spec.c2,dur:700}))}function IA(){A.styleSum+=A.style,A.style=0,A.mult=Math.max(1,A.mult-1)}function DA(e){let t=e!==A.hero||J.auto;if(e.rel)e.launch>0&&(e.launch-=A.dt,e.launch<=0&&e.has&&(bA(e),e.team&&ft.hud.warn(null)));else if(e.want===null&&(t?e.st>=.52:e.st>.86)&&(e.want=e.st),e.want!==null&&e.st>=.46){if(e.rel=!0,e.relSt=e.st,e.relClip=.5,e.relT=e.want,e.q===void 0){let i=Math.abs(e.want-.56),n=(.038+e.sk.shot*.026)*(e.sep>0?1.5:1)*(e.runK>.5?.7:1);e.q=i<n?2:i<.13?1:0}e.launch=.035}}function kA(e){let t=e.dk,i=A.hero,n=e.team===0;if(t.q>=0&&!t.rel&&t.u>.57&&(t.rel=!0,t.q===2&&bg(e)),t.q<0&&!t.alley&&!t.rel&&t.u>.72&&(t.rel=!0,t.q=0,A.press=null),t.cut===0&&t.u>.36){t.cut=1,(n||!A.aim)&&Hs(n?.3:.42,n?.62:.34);for(let s=0;s<3;s++)Yi(s*.1,()=>e.ch.ghost(.3,.6));if(At.linesHold=.5,e.ch.auraTo=.9,n&&!t.alley&&Math.random()<.5){let s=e.spec;Yi(.14,()=>{e.state==="dunk"&&(Ue(ze([0,1]),s.voidA,s.voidB,s.voidC,qt(-.6,.6)),pe.visible=!1,A.all.forEach(r=>{r.ch.visible=r===e}),O.sfx("reverse",{v:.5}))})}}if(t.cut===1&&t.u>.6&&(t.cut=2,UA(),At.linesHold=0,e.ch.auraTo=0),!t.slam&&e.has&&t.u>=ya-.015){if(wg(e))return;let s=e.opps.find(r=>r!==i&&r.airborne()&&Me(r.pos,e.pos)<1.9);s&&t.q!==2&&Math.random()<.8?Vp(s,e):EA(e),ft.hud.warn(null)}}function NA(){let e=A.all;for(let t=0;t<e.length;t++)for(let i=t+1;i<e.length;i++){let n=e[t],s=e[i];if(n.y>.3||s.y>.3||n.state==="fall"||s.state==="fall"||n.state==="dash"||s.state==="dash")continue;let r=n.pos.x-s.pos.x,a=n.pos.z-s.pos.z,o=Math.hypot(r,a),l=n.team===s.team?.85:.72;if(o>=l||o<.001)continue;let c=(l-o)/o,f=n.has?n.state==="feint"?.3:.72:s.has?1-(s.state==="feint"?.3:.72):.5;n.pos.x+=r*c*f,n.pos.z+=a*c*f,s.pos.x-=r*c*(1-f),s.pos.z-=a*c*(1-f);let d=n.has?n:s.has?s:null;d&&n.team!==s.team&&d.state==="move"&&d.v.multiplyScalar(.86)}}function FA(){let e=null,t=.9;for(let i of A.all){if(i.busy()||B.claim&&B.claim!==i)continue;let n=Me(i.pos,at.pos);n<t&&(t=n,e=i)}e&&!(B.block>0)&&B.t>.12&&at.pos.y<2.35&&Eg(e)}function OA(e){let t=A.hero;if(cu.length=Bp.length=0,J.mode!=="play"||A.over||J.cam&&!A.aim){Ua.hide(),ft.hud.marks?.([]);return}cu.push({p:t,col:"#ffffff",big:!0});let i=t.has&&A.size>1?Ag(t):null;if(A.size>1){for(let n of t.mates){cu.push({p:n,col:t.kitCol,a:n===i?1:.6}),n===i?(n.ch.headPos(zt),zt.y+=.42):zt.set(n.pos.x,1.1,n.pos.z);let[s,r]=uu(zt),a=innerWidth,o=innerHeight,l=s<24||s>a-24||r<0||r>o;if(n===i&&!l)Bp.push({x:s,y:r,kind:"open",col:t.spec.c2});else if(l&&t.has){let c=Math.atan2(r-o/2,s-a/2);Bp.push({x:lt(s,34,a-34),y:lt(r,84,o-120),kind:"off",col:n===i?t.spec.c2:"#ffffff",rot:c})}}A.holder?.team===1&&cu.push({p:A.holder,col:"#ff2a3d"})}Ua.update(cu,e),ft.hud.marks?.(Bp)}function zA(){for(let r of vg)r.ch.visible=!0;if(vg.length=0,A.size===1||!J.cam||J.mode!=="play"||F0())return;let e=Gi.pos,t=Gi.look,i=t.x-e.x,n=t.z-e.z,s=Math.hypot(i,n)||1;for(let r of A.all){if(!r.ch.visible)continue;let a=r.pos.x-e.x,o=r.pos.z-e.z,l=(a*i+o*n)/s,c=Math.abs(a*n-o*i)/s;l>-.6&&l<Math.min(2.1,s-.75)&&c<.6+l*.75&&(r.ch.visible=!1,vg.push(r))}}function BA(){if(A.size!==1){Hp.length=0;for(let e of A.all)e._cd=e.pos.distanceTo(Si.position),Hp.push(e);Hp.sort((e,t)=>e._cd-t._cd),Hp.forEach((e,t)=>e.ch.setLod(t<(A.size===2?2:1)&&(e._cd<5||J.mode==="cine")?0:1))}}function Rg(e,t){A.t+=e;for(let s=0;s<A.seq.length;s++){let r=A.seq[s];if(r.d-=t,r.d<=0&&(A.seq.splice(s--,1),r.f(),!A))return}if(J.mode==="cine"&&Yt.update(t),!A)return;if(e=J.mode==="cine"?Yt.dt:e,A.dt=e,J.mode==="play"){ko();let s=A.hero;A.styleT>0&&(A.styleT-=t,A.styleT<=0&&(A.style=0,A.mult=1)),ft.hud.style?.(Math.round(A.style),A.mult,lt(A.styleT/5));let r=ft.input.x,a=ft.input.y;if(Cg(r,a,zt),s.mx=zt.x,s.mz=zt.z,s.sprint=!!ft.input.run,A.live){J.auto?C_(s,e):B.st==="pass"&&B.to===s&&Math.hypot(r,a)<.35&&!B.isAlley&&(s.mx=lt((B.tx-s.pos.x)*2,-1,1),s.mz=lt((B.tz-s.pos.z)*2,-1,1));for(let o of A.all)if(o!==A.hero&&A.live&&R_(o,e),J.mode!=="play")return;LA(e),vA(e)}else{for(let o of A.all)o!==s&&(o.mx=o.mz=0);A.wait>0?(s.mx=s.mz=0,A.wait-=e,A.wait<=0&&(A.live=!0)):(s.mx*=.3,s.mz*=.3,s.sprint=!1)}ft.hud.clock(Math.max(0,A.clock));for(let o of A.all)o.state==="shoot"?DA(o):o.state==="dunk"?kA(o):o.state==="pass"&&o.has&&o.st>.13&&yA(o);J.loose&&A.live&&FA(),NA()}for(let s of A.all)s.update(e,t,s.foe,at);wA(e),BA();for(let s of A.all)s.ch.update(e,t);at.update(e);let i=A.hero,n=A.rival;Fi.on&&B.st!=="held"&&Fi.push(at.pos),Fi.update(e);for(let[s,r]of ic.entries()){let a=J.eye||(A.zone[0]>=1?i:A.zone[1]>=1?n:null);a!==r.who&&(r.clear(),r.who=a),a&&a.ch.visible?(r.on=!0,r.set({color:a.spec.auraB,color2:a.spec.aura}),r.push(a.ch.eyePos(s?1:-1,zt))):r.on=!1,r.update(e)}if(J.mode==="play"){ft.hud.zone(A.zone[0],A.zone[1]),ft.hud.dunk(i.has&&Ql(i)),ft.hud.energy?.(i.en,i.tired),ft.hud.dash?.(Math.floor(i.dashN),i.dashM,i.dashN%1),A.hero.idx!==A._act&&(A._act=i.idx,ft.hud.active?.(i.idx,0)),n.idx!==A._ract&&(A._ract=n.idx,ft.hud.active?.(n.idx,1));for(let s of A.all){let r=s.zone>=1&&(s===i||s===n);s.state==="move"&&(s.ch.auraTo=r?.35:0,r&&s.ch.face(1))}HA(i,n)}zA(),OA(t),$i.push(A.all,at,e)}function HA(e,t){if(e.state==="shoot"&&!e.rel&&A.press){e.ch.headPos(zt);let[n,s]=uu(zt);ft.hud.ring({x:n,y:s,t:lt(e.st/.9),target:.56/.9,ok:.09})}else if(e.state==="dunk"&&!e.dk.rel&&!e.dk.alley){e.ch.chestPos(zt);let[n,s]=uu(zt);ft.hud.ring({x:n,y:s,t:lt((e.dk.u-.1)/.72),target:(.57-.1)/.72,ok:.1})}else ft.hud.ring(null);let i=t.state==="wind"||t.state==="pump"?t:A.size>1&&e.has?e.opps.find(n=>n.state==="wind"):null;if(i){i.ch.headPos(zt),zt.y+=.45;let[n,s]=uu(zt);ft.hud.warn(n,s)}else ft.hud.warn(null)}function Cg(e,t,i){let n=Mg(),s=GA,r=Math.cos(s),a=Math.sin(s)*n,o=-r*n,l=-a*n,c=a,f=-r*n;return i.set(c*e+o*t,0,f*e+l*t)}function Yp(e,t){let i=A.size,n=A.hero,s=A.rival,r=Mg(),a=A.holder||(B.st==="pass"?B.to:null),o=zt,l=[0,0,1,1.6,2,2.3][i],c=lt(Me(n.pos,s.pos)-3,0,5);a?o.copy(a.pos).lerp(i===1?a.foe.pos:_i.set(0,0,1.5),i===1?lt(1.1-Me(n.pos,s.pos)*.13,.12,.4):.14):o.copy(at.pos).lerp(n.pos,.45),i>1&&a&&a!==n&&o.lerp(n.pos,.28),o.y=0;let f=Je(8,2.5,Math.hypot(o.x,o.z)),d=4.7+l*.72+c*(i===1?.62:.3)-f*.1,h=no()?1.5:1,u=ot(1.5,.9,f)+l*.25,p=o.x*.8,v=Math.max(o.z,1.1);ke.set(p+Math.cos(F_)*d*r*h,2.05+c*.16+l*.42-f*.65,v+Math.sin(F_)*d*h),Math.abs(ke.x)>10&&(ke.x=Math.sign(ke.x)*10),ke.z=lt(ke.z,-3,23),_i.set(p*.85,ot(1.3,2,f)-l*.1,v-u);let m=t?1:1-Math.exp(-(i>1?5:7)*e);J.camJump&&(J.camJump=!1,ec.copy(ke),hu.copy(_i)),ec.distanceTo(ke)>11&&(ec.copy(ke),hu.copy(_i)),ec.lerp(ke,m),hu.lerp(_i,m),Gi.pos.copy(ec),Gi.look.copy(hu),Gi.fov=(no()?58:44)+l*1.3+Math.max(n.runK,s.runK)*4,Gi.roll=0}var Mr,Yr,zt,ke,_i,B,A,Fi,ic,k_,U_,er,Yi,Mg,N_,Ql,gA,Gp,yg,AA,LA,UA,cu,Bp,Hp,vg,xg,uu,F_,GA,ec,hu,lu=Mi(()=>{so();zn();po();S_();mo();Mo();Nl();ua();Xl();Pp();ug();P_();D_();Lh();ro();Mr=V(0,xe.y,0),Yr=12.5,zt=V(),ke=V(),_i=V(),B={st:"held",v:V(),who:null,make:!1,t:0,hit:!1,through:!1,pts:2,to:null,tx:0,tz:0,T:1},A=null,k_=(e,t)=>{let i=parseInt(e.slice(1),16),n=parseInt(t.slice(1),16);return Math.hypot((i>>16)-(n>>16),(i>>8&255)-(n>>8&255),(i&255)-(n&255))};U_={shot:.5,dunk:.5,spd:.6,def:.5};er=(e,t)=>{let i=t[0],n=1e9;for(let s of t){let r=Me(e.pos,s.pos)+(s.state==="fall"?1.2:0);r<n&&(n=r,i=s)}return i};Yi=(e,t)=>A.seq.push({d:e,f:t});Mg=()=>A&&A.side===1?-1:1,N_=[[0,14.6],[-4.2,12.6],[4.2,12.6],[-2.6,9.4],[2.6,9.4]];Ql=e=>{let t=Math.hypot(e.pos.x,e.pos.z),i=3.3+e.sk.dunk*1.5+(e.runK>.5?.9:0),n=-(e.v.x*e.pos.x+e.v.z*e.pos.z)/(t||1);return t<2||t<i&&n>1.2};gA={cross:"\u041A\u0420\u041E\u0421\u0421\u041E\u0412\u0415\u0420",legs:"\u041C\u0415\u0416\u0414\u0423 \u041D\u041E\u0413",behind:"\u0417\u0410 \u0421\u041F\u0418\u041D\u041E\u0419",spin:"\u0420\u0410\u0417\u0412\u041E\u0420\u041E\u0422",step:"\u0421\u0422\u0415\u041F\u0411\u042D\u041A",hesi:"\u0425\u0415\u0417\u0418"};Gp=3.7;yg=()=>{let e=A.aim,t=e.who;return e.kind==="block"?t.state==="shoot"?t.st/.52:t.state==="dunk"?(t.dk.u-.1)/.42:9:(e.kind==="rebound",e.t/e.T)};AA={ult:9,poster:7,dunk:5,three:5,perfect:4,shot:1};LA=e=>{let t=A.holder;!t&&B.st!=="pass"||(A.clock-=e,A.clock<=0&&t&&!t.busy()&&(O.sfx("buzzer",{v:.7}),ft.hud.toast("\u0412\u0440\u0435\u043C\u044F \u0432\u044B\u0448\u043B\u043E",{col:"#ffd400"}),A.live=!1,Yi(.6,()=>fu(()=>Do(A.teams[1-t.team][0])))))};UA=()=>{F0()&&(Ue(null),We("#fff",.5)),pe.visible=!0,A.all.forEach(e=>{e.ch.visible=!0})};cu=[],Bp=[];Hp=[],vg=[];xg=V(),uu=e=>(xg.copy(e).project(Si),[(xg.x*.5+.5)*innerWidth,(.5-xg.y*.5)*innerHeight]);F_=.5,GA=.18;ec=V(9,3,13),hu=V(0,2,3)});so();zn();lo();po();ro();Mo();Nl();ua();Xl();Lh();lg();lu();ug();lu();Pp();var kg=document.getElementById("c"),Jp=new URLSearchParams(location.search),jp=!1,Cn=null,sc=null,Qp=null,No=null,H_=null;async function Ig(e,t=1,i=!1){if(Cn&&Cn.id===e&&Cn.ch)return;let n=Cn={id:e,ch:Cn?.ch,old:null,t:0,dir:t,locked:i,spin:0,tw:0};if(await Al(e),Cn!==n)return;n.ch?.dispose(),n.ch=null;let s=$e(e),r=n.ch=new El(s);n.t=0,r.pose.set(Pl),n.from=r.pose.slice(),n.pose=Pl,n.next=3.2,r.yaw=0,r.face(0),i&&r.sil(1,s.ink),r.solve(),Bl(),Ue(2,"#ffffff",s.voidB,s.voidA,.28),J.mode==="menu"&&(We("#fff",.5),At.tear=.06)}function tm(){tr.stop(),Wp(),jp=!1,J.mode="menu",J.cam=null,pe.visible=!1,at.visible=!0,at.setGlow(null,0),Ug(),At.barsTo=0,At.linesHold=0,Ng="menu",Cn&&(Cn.id=null),Ig(mt.hero,1),ft.screen("menu"),O.music("menu",{fade:.6})}function Ug(){at.skin?.(mt.cos().ball)}var Ng="menu",G_=V(1.35,1,4.2),V_=V(1.15,.98,0),W_={menu:[[1.35,1,4.2],[1.15,.98,0],36],fighter:[[-.95,1.05,4],[-1,.98,0],35],reveal:[[0,.75,3.5],[0,1.08,0],40],none:[[1.35,1,4.6],[1.6,.98,0],36]},Pg={ren:["menuA","flexUp","point"],yuki:["menuA","cross","skyHold"],kai:["menuA","crouchPow","point"],kage:["menuA","cross","palmFwd"],ryuga:["menuA","cross","roar"]},nc=ni.slice(),q_=V();function VA(e){let t=Cn,i=t?.ch;if(!i)return;t.t+=e,t.next-=e,t.tw+=e,t.next<0&&(t.from=i.pose.slice(),t.pose=_a[(Pg[t.id]||Pg[$e(t.id)?.ultKind]||Pg.ren)[(t.k=(t.k||0)+1)%3]],t.tw=0,t.next=3.6);let n=Math.sin(t.t*2.2)*.012;nc.set(t.pose),nc[0]+=n,nc[9]-=n*2,nc[16]+=n,nc[24]+=n;let s=lt(t.tw/.35);qs(i.pose,t.from,nc,D.back(s)>1?1:D.back(s)),t.spin=Ti(t.spin,0,5,e),i.yaw=Ti(i.yaw,.12+t.spin,10,e);let r=D.out3(lt(t.t/.4));if(i.pos.set((1-r)*t.dir*2.2,0,0),i.solve(),i.update(e,e),i.palm(-1,at.pos),at.spin.set(0,7,0),at.visible=!t.locked,at.update(e),innerWidth<innerHeight)Qt(V(0,1.02,5.2),V(0,.72,0),40,-.035);else{let o=W_[Ng]||W_.menu;G_.lerp(q_.set(...o[0]),1-Math.exp(-7*e)),V_.lerp(q_.set(...o[1]),1-Math.exp(-7*e)),Qt(G_,V_,o[2],-.035)}}async function Lg(e){O.unlock(),Qp=e;let t=e.boss??(e.court==="ryuga"&&e.opp.includes("ryuga")),i=[...new Set([...e.me.slice(0,e.size),...e.opp.slice(0,e.size)])];ft.screen("load"),ft.progress(.1),J.mode="load",O.music(null,{fade:.3});let n=0;await Promise.all(i.map(async r=>{await Al(r),ft.progress(.1+.65*++n/i.length)})),Cn?.ch?.dispose(),Cn&&(Cn.ch=null),Cn=null,tr.stop(),Ue(null),await new Promise(r=>setTimeout(r,30));let s=e.court||e.opp[0];H_!==s&&(await R2(s),H_=s),pe.visible=!0,ft.progress(1),ft.screen("cine"),Ug(),_g(e),A.onEnd=r=>{let a={};for(let o of A.teams[0])for(let l in o.stat)a[l]=(a[l]||0)+o.stat[l];a.mvp=r&&A.mvp.team===0?1:0,sc={win:r,st:a,reward:mt.end({cfg:e,win:r,score:A.score.slice(),hero:e.me[0],st:a,style:Math.round(A.styleSum)})},WA()},J.camJump=!0,O.music(t?"boss":"match",{fade:.1})}function WA(){let e=sc.st,t=[["\u0414\u0430\u043D\u043A\u0438",e.dunk],["\u0422\u0440\u0451\u0445\u043E\u0447\u043A\u043E\u0432\u044B\u0435",e.three],["\u0418\u0434\u0435\u0430\u043B\u044C\u043D\u044B\u0435",e.perfect],["\u0429\u0438\u043A\u043E\u043B\u043E\u0442\u043A\u0438",e.ankle],["\u0411\u043B\u043E\u043A\u0438",e.block],["\u041E\u0442\u0431\u043E\u0440\u044B",e.steal],["\u041F\u0430\u0441\u044B",e.pass||0],["\u0410\u043B\u043B\u0435\u0439-\u0443\u043F\u044B",e.alley||0]].filter((i,n)=>Qp.size>1||n<6);ft.screen("result",{cfg:Qp,win:sc.win,score:A.score.slice(),stats:t.map(([i,n])=>({label:i,value:n})),reward:sc.reward,edit:$i.count()>0})}var em=()=>A.mvp?.team===0?A.mvp:A.teams[0].reduce((e,t)=>t.stat.pts>e.stat.pts?t:e),Zp=!!(window.MediaRecorder&&kg.captureStream);function $_(){!A||!$i.count()||(No=null,ft.screen("edit",{canSave:Zp}),ft.editState("play",{canSave:Zp}),tr.start(em(),A.all,sc?.win,()=>{ft.editState("done",{canSave:Zp}),X_()}))}function X_(){J.mode="edit";let e=em(),t=e.spec;A.all.forEach(i=>{i.ch.visible=i===e}),e.act(Xs,{hold:!0}),pe.visible=!1,Ue(2,"#ffffff",t.voidB,t.voidA,.25),ki(i=>Qt(V(.38,.75,4+2.9*ie()),V(0,1.12,4),46,-.06))}async function qA(){if(No){try{if(navigator.canShare?.({files:[No]}))await navigator.share({files:[No],title:"\u0414\u0430\u043D\u043A"});else{let e=document.createElement("a");e.href=URL.createObjectURL(No),e.download=No.name,e.click(),setTimeout(()=>URL.revokeObjectURL(e.href),6e4)}}catch{}return}try{let t=performance.now(),i=setInterval(()=>ft.editState("rec",{k:Math.min(.98,(performance.now()-t)/1e3/tr.length)}),200);ft.editState("rec",{k:0});let n=await T_(kg,em(),A.all,sc?.win);if(clearInterval(i),!A)return;No=n,X_(),ft.editState("ready",{canSave:Zp})}catch(e){console.warn(e),ft.editState("done",{canSave:!1}),ft.hud.toast("\u042D\u0442\u043E\u0442 \u0431\u0440\u0430\u0443\u0437\u0435\u0440 \u043D\u0435 \u0443\u043C\u0435\u0435\u0442 \u043F\u0438\u0441\u0430\u0442\u044C \u0432\u0438\u0434\u0435\u043E",{col:"#ffd400"})}}var $A={hero(e,t={}){Ig(e,t.dir||1,t.locked),O.sfx("select")},drag(e){Cn&&(Cn.spin=e*.012)},sfx(e){O.sfx(e)},play:Lg,press:qp,release:$p,flick:pu,tap:mu,show(e,t={}){Ig(e,t.dir||1,t.locked)},stage(e){Ng=e},track(e){O.pickTrack(e)},ball:Ug,mute(e){O.setMuted(e)},pause(){(J.mode==="play"||J.mode==="cine")&&(jp=!0,ft.screen("pause"),O.lowpass(380,.1))},resume(){jp=!1,ft.screen(J.mode==="cine"?"cine":"match"),O.lowpass(2e4,.1)},quit(){O.lowpass(2e4,.1),tm()},rematch(){tr.stop(),Lg(Qp)},next(){tm()},edit:$_,save:qA,skip(){J.mode==="edit"?tr.skip():J.mode==="cine"&&Yt.tap()}},Dg=performance.now();function Y_(e,t=!0){let i=J.mode==="edit"?e:ay(e);if(vi.time.value=(vi.time.value+e)%1e3,!jp){if(J.mode==="menu")VA(e);else if(J.mode==="edit"&&A){if(tr.on)tr.update(e);else{let n=em();n.update(e,e,null,at),n.ch.palm(-1,at.pos),n.ch.update(e,e),at.update(e)}$0(e,i)}else A&&J.mode!=="load"&&(Rg(i,e),A&&!$0(e,i)&&Yp(e));J.mode!=="menu"&&(Gn.update(J.mode==="edit"?e:i),pe.update(J.mode==="cine"?Yt.dt:i)),z2(J.mode==="cine"?Yt.dt:i,e),Kx(e)}t&&Yx()}function K_(e){let t=Math.min(.05,(e-Dg)/1e3);Dg=e,Jp.has("manual")||(Xx(t),Y_(t),requestAnimationFrame(K_))}async function XA(){$x(kg),ft.init($A),ft.progress(.05),addEventListener("pointerdown",()=>O.unlock(),{capture:!0}),addEventListener("touchend",()=>O.unlock(),{capture:!0}),await Promise.all(["Dela Gothic One","Reggae One"].map(t=>document.fonts.load(`40px "${t}"`,"\u0410\u30421").catch(()=>0))),ft.progress(.2),await a1(),ft.tracks?.(O.tracks,O.picked||null),ft.progress(.45),await Promise.all([M_(),Al(mt.hero)]),ft.progress(.95),tm(),Dg=performance.now(),Jp.has("manual")&&(O0.on=!0),requestAnimationFrame(K_),(window.requestIdleCallback||(t=>setTimeout(t,800)))(async()=>{for(let t of is)try{await Al(t.id)}catch{}})}(Jp.has("manual")||Jp.has("dev"))&&(window.DEV={S:J,game:Kp,get B(){return B},step:Y_,get M(){return A},play:Lg,Edit:tr,Rec:$i,Cine:Yt,ui:ft,A:O,press:qp,release:$p,flick:pu,watchEdit:$_,toMenu:tm,prog:mt,tap:mu,get menu(){return Cn},startUlt:e=>Promise.resolve().then(()=>(lu(),Kp)).then(t=>t.startUlt(e)),fx:At,camBase:Gi,setVoid:Ue});XA().catch(e=>{console.error(e),ft.loadText?.("\u041D\u0435 \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u043B\u043E\u0441\u044C. \u041F\u0440\u043E\u0432\u0435\u0440\u044C \u0438\u043D\u0442\u0435\u0440\u043D\u0435\u0442 \u0438 \u043E\u0442\u043A\u0440\u043E\u0439 \u0441\u043D\u043E\u0432\u0430")});})();
