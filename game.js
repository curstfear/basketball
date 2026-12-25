(()=>{var bx=Object.defineProperty;var zn=(n,t,e)=>()=>{if(e)throw e[0];try{return n&&(t=n(n=0)),t}catch(i){throw e=[i],i}};var d0=(n,t)=>{for(var e in t)bx(n,e,{get:t[e],enumerable:!0})};function Sx(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Tx(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function ja(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function bg(){let n=ja("canvas");return n.style.display="block",n}function cp(...n){let t="THREE."+n.shift();Qa?Qa("log",t,...n):console.log(t,...n)}function Sg(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function $t(...n){n=Sg(n);let t="THREE."+n.shift();if(Qa)Qa("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function ee(...n){n=Sg(n);let t="THREE."+n.shift();if(Qa)Qa("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function bs(...n){let t=n.join(" ");t in p0||(p0[t]=!0,$t(...n))}function wg(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}function ho(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(ei[n&255]+ei[n>>8&255]+ei[n>>16&255]+ei[n>>24&255]+"-"+ei[t&255]+ei[t>>8&255]+"-"+ei[t>>16&15|64]+ei[t>>24&255]+"-"+ei[e&63|128]+ei[e>>8&255]+"-"+ei[e>>16&255]+ei[e>>24&255]+ei[i&255]+ei[i>>8&255]+ei[i>>16&255]+ei[i>>24&255]).toLowerCase()}function Re(n,t,e){return Math.max(t,Math.min(e,n))}function Ex(n,t){return(n%t+t)%t}function ed(n,t,e){return(1-e)*n+e*t}function Au(n){return Math.pow(2,Math.floor(Math.log2(n)))}function hp(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Ax(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=hp(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function Rx(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=hp(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}function Cx(){let n={enabled:!0,workingColorSpace:ia,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Be&&(s.r=Ws(s.r),s.g=Ws(s.g),s.b=Ws(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Be&&(s.r=Za(s.r),s.g=Za(s.g),s.b=Za(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===fi?al:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[ia]:{primaries:t,whitePoint:i,transfer:al,toXYZ:g0,fromXYZ:v0,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Si},outputColorSpaceConfig:{drawingBufferColorSpace:Si}},[Si]:{primaries:t,whitePoint:i,transfer:Be,toXYZ:g0,fromXYZ:v0,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Si}}}),n}function Ws(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Za(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}function sd(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?wh.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:($t("Texture: Unable to serialize Texture."),{})}function cd(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}function vd(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){ta.fromArray(n,r);let o=s.x*Math.abs(ta.x)+s.y*Math.abs(ta.y)+s.z*Math.abs(ta.z),l=t.dot(ta),c=e.dot(ta),f=i.dot(ta);if(Math.max(-Math.max(l,c,f),Math.min(l,c,f))>o)return!1}return!0}function Xx(n,t,e,i,s,r,a,o){let l;if(t.side===en?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,t.side===As,o),l===null)return null;ih.copy(o),ih.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(ih);return c<e.near||c>e.far?null:{distance:c,point:ih.clone(),object:n}}function sh(n,t,e,i,s,r,a,o,l,c){n.getVertexAttribute("position",o,Zc),n.getVertexAttribute("position",l,Jc),n.getVertexAttribute("position",c,jc);let f=Xx(n,t,e,i,Zc,Jc,jc,I0);if(f){let u=new W;hl.getBarycoord(I0,Zc,Jc,jc,u),s&&(n.getVertexAttribute("uv",o,Qc),n.getVertexAttribute("uv",l,th),n.getVertexAttribute("uv",c,eh),f.uv=new de().addScaledVector(Qc,u.x).addScaledVector(th,u.y).addScaledVector(eh,u.z)),r&&(n.getVertexAttribute("uv1",o,Qc),n.getVertexAttribute("uv1",l,th),n.getVertexAttribute("uv1",c,eh),f.uv1=new de().addScaledVector(Qc,u.x).addScaledVector(th,u.y).addScaledVector(eh,u.z)),a&&(n.getVertexAttribute("normal",o,R0),n.getVertexAttribute("normal",l,C0),n.getVertexAttribute("normal",c,P0),f.normal=new W().addScaledVector(R0,u.x).addScaledVector(C0,u.y).addScaledVector(P0,u.z),f.normal.dot(i.direction)>0&&f.normal.multiplyScalar(-1));let h={a:o,b:l,c,normal:new W,materialIndex:0};hl.getNormal(Zc,Jc,jc,h.normal),f.face=h,f.barycoord=u}return f}function ca(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(B0(s))s.isRenderTargetTexture?($t("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(B0(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function ii(n){let t={};for(let e=0;e<n.length;e++){let i=ca(n[e]);for(let s in i)t[s]=i[s]}return t}function B0(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function $x(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function up(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:be.workingColorSpace}function Xa(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function oh(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}function Rg(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function jx(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function Qx(n,t,e,i,s){let r=(n-t)/(s-t);for(let a=0;a<8;a++){let o=Rg(r,t,e,i,s)-n;if(Math.abs(o)<1e-10)break;let l=jx(r,t,e,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}function z0(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function k0(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}function H0(n){try{let t=n.slice(n.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}function pp(n,t,e,i){let s=ly(i);switch(e){case Zd:return n*t;case jd:return n*t/s.components*s.byteLength;case Kh:return n*t/s.components*s.byteLength;case Pr:return n*t*2/s.components*s.byteLength;case $h:return n*t*2/s.components*s.byteLength;case Jd:return n*t*3/s.components*s.byteLength;case zi:return n*t*4/s.components*s.byteLength;case Zh:return n*t*4/s.components*s.byteLength;case Pl:case Il:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Ll:case Dl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case jh:case tu:return Math.max(n,16)*Math.max(t,8)/4;case Jh:case Qh:return Math.max(n,8)*Math.max(t,8)/2;case eu:case nu:case su:case ru:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case iu:case Ul:case au:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case ou:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case lu:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case cu:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case hu:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case uu:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case fu:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case du:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case pu:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case mu:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case gu:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case vu:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case xu:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case yu:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case _u:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Mu:case bu:case Su:return Math.ceil(n/4)*Math.ceil(t/4)*16;case wu:case Tu:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Nl:case Eu:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function ly(n){switch(n){case Ti:case Xd:return{byteLength:1,components:1};case co:case Yd:case ss:return{byteLength:2,components:1};case Xh:case Yh:return{byteLength:2,components:4};case is:case qh:case Ei:return{byteLength:4,components:1};case Kd:case $d:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}var W0,Ld,q0,Tl,X0,oo,As,en,Xe,oa,Rr,El,Dd,Ud,Gh,Ks,Y0,K0,$0,Z0,J0,Al,j0,Q0,Nd,lo,tg,eg,ng,ig,sg,rg,ag,og,lg,ph,mh,gh,Ja,vh,xh,yh,_h,Fd,cg,hg,Rs,Od,Bd,zd,kd,Hd,Vd,Gd,Td,ug,Wd,$s,Cr,Rl,Cl,Mr,Ms,Mh,rn,Wh,qd,Zn,fg,Bi,Ti,Xd,Yd,co,qh,is,Ei,ss,Xh,Yh,la,Kd,$d,Zd,Jd,zi,Ss,Cs,jd,Kh,Pr,$h,Zh,Pl,Il,Ll,Dl,Jh,jh,Qh,tu,eu,nu,iu,su,ru,Ul,au,ou,lu,cu,hu,uu,fu,du,pu,mu,gu,vu,xu,yu,_u,Mu,bu,Su,wu,Tu,Nl,Eu,rl,bh,uh,Ed,Ad,Rd,Cd,dg,Qd,pg,fi,Si,ia,al,Be,fh,tp,ep,np,ip,mg,gg,vg,xg,sp,yg,_g,rp,ap,Mg,op,lp,Oi,ol,wx,p0,Qa,Tg,ws,ei,td,Sh,mp,de,Pn,gp,W,nd,m0,vp,oe,id,g0,v0,be,Fa,wh,Px,to,Ix,rd,Hn,xp,Se,Th,Vn,ll,Eh,Vh,xe,Oa,Ji,Lx,Dx,vr,zc,Mi,x0,y0,Ts,cl,Ux,_0,Ba,zs,kc,Qo,Nx,Fx,M0,b0,S0,w0,Ox,za,ad,od,ld,ns,xn,Bx,eo,Eg,ji,jr,Vt,ni,Es,Qi,ks,hd,Hs,ka,Ha,T0,ud,fd,dd,pd,md,gd,hl,qs,Vs,ts,Hc,Va,Ga,Wa,xr,yr,Qr,tl,Vc,Gc,ta,zx,bn,Wc,kx,Ie,ul,fl,kn,Hx,el,xd,br,Vx,Fi,yd,qa,bi,nl,ys,qc,Xc,qe,_d,Gx,Wx,es,qx,sa,Gs,Md,Yc,Kc,dl,no,E0,ea,$c,A0,Zc,Jc,jc,R0,C0,P0,Qc,th,eh,bd,nh,I0,ih,Zt,il,L0,D0,U0,sl,rh,Sd,N0,wd,pl,io,ml,F0,Yx,gl,Xs,na,Kx,ah,ra,O0,Ah,vl,xl,Ys,yl,_l,so,Ml,In,aa,Ag,Zx,Jx,re,Rh,Ch,Ph,Sr,Ih,Lh,Dh,Uh,wi,wr,Nh,Fh,Oh,bl,Tr,Bh,dh,zh,Cg,ro,Ya,kh,Sl,lh,ch,_s,wl,_r,V0,G0,ui,Er,Ar,Ka,$a,ao,Hh,fp,ty,dp,ey,ny,iy,sy,ry,ay,oy,hh,Pd,Ze,x3,yp,Id,_p=zn(()=>{W0=0,Ld=1,q0=2,Tl=1,X0=2,oo=3,As=0,en=1,Xe=2,oa=0,Rr=1,El=2,Dd=3,Ud=4,Gh=5,Ks=100,Y0=101,K0=102,$0=103,Z0=104,J0=200,Al=201,j0=202,Q0=203,Nd=204,lo=205,tg=206,eg=207,ng=208,ig=209,sg=210,rg=211,ag=212,og=213,lg=214,ph=0,mh=1,gh=2,Ja=3,vh=4,xh=5,yh=6,_h=7,Fd=0,cg=1,hg=2,Rs=0,Od=1,Bd=2,zd=3,kd=4,Hd=5,Vd=6,Gd=7,Td="attached",ug="detached",Wd=300,$s=301,Cr=302,Rl=303,Cl=304,Mr=1e3,Ms=1001,Mh=1002,rn=1003,Wh=1004,qd=1005,Zn=1006,fg=1007,Bi=1008,Ti=1009,Xd=1010,Yd=1011,co=1012,qh=1013,is=1014,Ei=1015,ss=1016,Xh=1017,Yh=1018,la=1020,Kd=35902,$d=35899,Zd=1021,Jd=1022,zi=1023,Ss=1026,Cs=1027,jd=1028,Kh=1029,Pr=1030,$h=1031,Zh=1033,Pl=33776,Il=33777,Ll=33778,Dl=33779,Jh=35840,jh=35841,Qh=35842,tu=35843,eu=36196,nu=37492,iu=37496,su=37488,ru=37489,Ul=37490,au=37491,ou=37808,lu=37809,cu=37810,hu=37811,uu=37812,fu=37813,du=37814,pu=37815,mu=37816,gu=37817,vu=37818,xu=37819,yu=37820,_u=37821,Mu=36492,bu=36494,Su=36495,wu=36283,Tu=36284,Nl=36285,Eu=36286,rl=2300,bh=2301,uh=2302,Ed=2303,Ad=2400,Rd=2401,Cd=2402,dg=3200,Qd=0,pg=1,fi="",Si="srgb",ia="srgb-linear",al="linear",Be="srgb",fh=7680,tp=7681,ep=7682,np=514,ip=517,mg=519,gg=512,vg=513,xg=514,sp=515,yg=516,_g=517,rp=518,ap=519,Mg=35044,op=35048,lp="300 es",Oi=2e3,ol=2001;wx={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(wx.Float16Array=Float16Array);p0={},Qa=null;Tg={[ph]:ph,[gh]:yh,[vh]:vh,[Ja]:xh,[mh]:mh,[yh]:gh,[_h]:_h,[xh]:Ja},ws=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},ei=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],td=Math.PI/180,Sh=180/Math.PI;mp=class mp{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Re(this.x,t.x,e.x),this.y=Re(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Re(this.x,t,e),this.y=Re(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Re(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Re(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};mp.prototype.isVector2=!0;de=mp,Pn=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let l=i[s+0],c=i[s+1],f=i[s+2],u=i[s+3],h=r[a+0],d=r[a+1],g=r[a+2],x=r[a+3];if(u!==x||l!==h||c!==d||f!==g){let m=l*h+c*d+f*g+u*x;m<0&&(h=-h,d=-d,g=-g,x=-x,m=-m);let p=1-o;if(m<.9995){let y=Math.acos(m),S=Math.sin(y);p=Math.sin(p*y)/S,o=Math.sin(o*y)/S,l=l*p+h*o,c=c*p+d*o,f=f*p+g*o,u=u*p+x*o}else{l=l*p+h*o,c=c*p+d*o,f=f*p+g*o,u=u*p+x*o;let y=1/Math.sqrt(l*l+c*c+f*f+u*u);l*=y,c*=y,f*=y,u*=y}}t[e]=l,t[e+1]=c,t[e+2]=f,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],f=i[s+3],u=r[a],h=r[a+1],d=r[a+2],g=r[a+3];return t[e]=o*g+f*u+l*d-c*h,t[e+1]=l*g+f*h+c*u-o*d,t[e+2]=c*g+f*d+o*h-l*u,t[e+3]=f*g-o*u-l*h-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),f=o(s/2),u=o(r/2),h=l(i/2),d=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=h*f*u+c*d*g,this._y=c*d*u-h*f*g,this._z=c*f*g+h*d*u,this._w=c*f*u-h*d*g;break;case"YXZ":this._x=h*f*u+c*d*g,this._y=c*d*u-h*f*g,this._z=c*f*g-h*d*u,this._w=c*f*u+h*d*g;break;case"ZXY":this._x=h*f*u-c*d*g,this._y=c*d*u+h*f*g,this._z=c*f*g+h*d*u,this._w=c*f*u-h*d*g;break;case"ZYX":this._x=h*f*u-c*d*g,this._y=c*d*u+h*f*g,this._z=c*f*g-h*d*u,this._w=c*f*u+h*d*g;break;case"YZX":this._x=h*f*u+c*d*g,this._y=c*d*u+h*f*g,this._z=c*f*g-h*d*u,this._w=c*f*u-h*d*g;break;case"XZY":this._x=h*f*u-c*d*g,this._y=c*d*u-h*f*g,this._z=c*f*g+h*d*u,this._w=c*f*u+h*d*g;break;default:$t("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],f=e[6],u=e[10],h=i+o+u;if(h>0){let d=.5/Math.sqrt(h+1);this._w=.25/d,this._x=(f-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(i>o&&i>u){let d=2*Math.sqrt(1+i-o-u);this._w=(f-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>u){let d=2*Math.sqrt(1+o-i-u);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+f)/d}else{let d=2*Math.sqrt(1+u-i-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+f)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Re(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,f=e._w;return this._x=i*f+a*o+s*c-r*l,this._y=s*f+a*l+r*o-i*c,this._z=r*f+a*c+i*l-s*o,this._w=a*f-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),f=Math.sin(c);l=Math.sin(l*c)/f,e=Math.sin(e*c)/f,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},gp=class gp{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(m0.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(m0.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*i),f=2*(o*e-r*s),u=2*(r*i-a*e);return this.x=e+l*c+a*u-o*f,this.y=i+l*f+o*c-r*u,this.z=s+l*u+r*f-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Re(this.x,t.x,e.x),this.y=Re(this.y,t.y,e.y),this.z=Re(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Re(this.x,t,e),this.y=Re(this.y,t,e),this.z=Re(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Re(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return nd.copy(this).projectOnVector(t),this.sub(nd)}reflect(t){return this.sub(nd.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Re(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};gp.prototype.isVector3=!0;W=gp,nd=new W,m0=new Pn,vp=class vp{constructor(t,e,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c)}set(t,e,i,s,r,a,o,l,c){let f=this.elements;return f[0]=t,f[1]=s,f[2]=o,f[3]=e,f[4]=r,f[5]=l,f[6]=i,f[7]=a,f[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],f=i[4],u=i[7],h=i[2],d=i[5],g=i[8],x=s[0],m=s[3],p=s[6],y=s[1],S=s[4],T=s[7],E=s[2],_=s[5],v=s[8];return r[0]=a*x+o*y+l*E,r[3]=a*m+o*S+l*_,r[6]=a*p+o*T+l*v,r[1]=c*x+f*y+u*E,r[4]=c*m+f*S+u*_,r[7]=c*p+f*T+u*v,r[2]=h*x+d*y+g*E,r[5]=h*m+d*S+g*_,r[8]=h*p+d*T+g*v,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],f=t[8];return e*a*f-e*o*c-i*r*f+i*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],f=t[8],u=f*a-o*c,h=o*l-f*r,d=c*r-a*l,g=e*u+i*h+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=u*x,t[1]=(s*c-f*i)*x,t[2]=(o*i-s*a)*x,t[3]=h*x,t[4]=(f*e-s*l)*x,t[5]=(s*r-o*e)*x,t[6]=d*x,t[7]=(i*l-c*e)*x,t[8]=(a*e-i*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return bs("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(id.makeScale(t,e)),this}rotate(t){return bs("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(id.makeRotation(-t)),this}translate(t,e){return bs("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(id.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};vp.prototype.isMatrix3=!0;oe=vp,id=new oe,g0=new oe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),v0=new oe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);be=Cx();wh=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Fa===void 0&&(Fa=ja("canvas")),Fa.width=t.width,Fa.height=t.height;let s=Fa.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Fa}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ja("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ws(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Ws(e[i]/255)*255):e[i]=Ws(e[i]);return{data:e,width:t.width,height:t.height}}else return $t("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Px=0,to=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Px++}),this.uuid=ho(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(sd(s[a].image)):r.push(sd(s[a]))}else r=sd(s);i.url=r}return e||(t.images[this.uuid]=i),i}};Ix=0,rd=new W,Hn=class n extends ws{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Ms,s=Ms,r=Zn,a=Bi,o=zi,l=Ti,c=n.DEFAULT_ANISOTROPY,f=fi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ix++}),this.uuid=ho(),this.name="",this.source=new to(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new de(0,0),this.repeat=new de(1,1),this.center=new de(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new oe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(rd).x}get height(){return this.source.getSize(rd).y}get depth(){return this.source.getSize(rd).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){$t(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){$t(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Wd)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Mr:t.x=t.x-Math.floor(t.x);break;case Ms:t.x=t.x<0?0:1;break;case Mh:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Mr:t.y=t.y-Math.floor(t.y);break;case Ms:t.y=t.y<0?0:1;break;case Mh:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Hn.DEFAULT_IMAGE=null;Hn.DEFAULT_MAPPING=Wd;Hn.DEFAULT_ANISOTROPY=1;xp=class xp{constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Re(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],f=l[4],u=l[8],h=l[1],d=l[5],g=l[9],x=l[2],m=l[6],p=l[10];if(Math.abs(f-h)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(f+h)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let S=(c+1)/2,T=(d+1)/2,E=(p+1)/2,_=(f+h)/4,v=(u+x)/4,M=(g+m)/4;return S>T&&S>E?S<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(S),s=_/i,r=v/i):T>E?T<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(T),i=_/s,r=M/s):E<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),i=v/r,s=M/r),this.set(i,s,r,e),this}let y=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(h-f)*(h-f));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(u-x)/y,this.z=(h-f)/y,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Re(this.x,t.x,e.x),this.y=Re(this.y,t.y,e.y),this.z=Re(this.z,t.z,e.z),this.w=Re(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Re(this.x,t,e),this.y=Re(this.y,t,e),this.z=Re(this.z,t,e),this.w=Re(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Re(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};xp.prototype.isVector4=!0;Se=xp,Th=class extends ws{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Zn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Se(0,0,t,e),this.scissorTest=!1,this.viewport=new Se(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new Hn({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Zn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new to(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Vn=class extends Th{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},ll=class extends Hn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=rn,this.minFilter=rn,this.wrapR=Ms,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}},Eh=class extends Hn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=rn,this.minFilter=rn,this.wrapR=Ms,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}},Vh=class Vh{constructor(t,e,i,s,r,a,o,l,c,f,u,h,d,g,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c,f,u,h,d,g,x,m)}set(t,e,i,s,r,a,o,l,c,f,u,h,d,g,x,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=f,p[10]=u,p[14]=h,p[3]=d,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Vh().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/Oa.setFromMatrixColumn(t,0).length(),r=1/Oa.setFromMatrixColumn(t,1).length(),a=1/Oa.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),f=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let h=a*f,d=a*u,g=o*f,x=o*u;e[0]=l*f,e[4]=-l*u,e[8]=c,e[1]=d+g*c,e[5]=h-x*c,e[9]=-o*l,e[2]=x-h*c,e[6]=g+d*c,e[10]=a*l}else if(t.order==="YXZ"){let h=l*f,d=l*u,g=c*f,x=c*u;e[0]=h+x*o,e[4]=g*o-d,e[8]=a*c,e[1]=a*u,e[5]=a*f,e[9]=-o,e[2]=d*o-g,e[6]=x+h*o,e[10]=a*l}else if(t.order==="ZXY"){let h=l*f,d=l*u,g=c*f,x=c*u;e[0]=h-x*o,e[4]=-a*u,e[8]=g+d*o,e[1]=d+g*o,e[5]=a*f,e[9]=x-h*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let h=a*f,d=a*u,g=o*f,x=o*u;e[0]=l*f,e[4]=g*c-d,e[8]=h*c+x,e[1]=l*u,e[5]=x*c+h,e[9]=d*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let h=a*l,d=a*c,g=o*l,x=o*c;e[0]=l*f,e[4]=x-h*u,e[8]=g*u+d,e[1]=u,e[5]=a*f,e[9]=-o*f,e[2]=-c*f,e[6]=d*u+g,e[10]=h-x*u}else if(t.order==="XZY"){let h=a*l,d=a*c,g=o*l,x=o*c;e[0]=l*f,e[4]=-u,e[8]=c*f,e[1]=h*u+x,e[5]=a*f,e[9]=d*u-g,e[2]=g*u-d,e[6]=o*f,e[10]=x*u+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Lx,t,Dx)}lookAt(t,e,i){let s=this.elements;return Mi.subVectors(t,e),Mi.lengthSq()===0&&(Mi.z=1),Mi.normalize(),vr.crossVectors(i,Mi),vr.lengthSq()===0&&(Math.abs(i.z)===1?Mi.x+=1e-4:Mi.z+=1e-4,Mi.normalize(),vr.crossVectors(i,Mi)),vr.normalize(),zc.crossVectors(Mi,vr),s[0]=vr.x,s[4]=zc.x,s[8]=Mi.x,s[1]=vr.y,s[5]=zc.y,s[9]=Mi.y,s[2]=vr.z,s[6]=zc.z,s[10]=Mi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],f=i[1],u=i[5],h=i[9],d=i[13],g=i[2],x=i[6],m=i[10],p=i[14],y=i[3],S=i[7],T=i[11],E=i[15],_=s[0],v=s[4],M=s[8],C=s[12],R=s[1],I=s[5],N=s[9],L=s[13],F=s[2],q=s[6],K=s[10],V=s[14],nt=s[3],Y=s[7],st=s[11],At=s[15];return r[0]=a*_+o*R+l*F+c*nt,r[4]=a*v+o*I+l*q+c*Y,r[8]=a*M+o*N+l*K+c*st,r[12]=a*C+o*L+l*V+c*At,r[1]=f*_+u*R+h*F+d*nt,r[5]=f*v+u*I+h*q+d*Y,r[9]=f*M+u*N+h*K+d*st,r[13]=f*C+u*L+h*V+d*At,r[2]=g*_+x*R+m*F+p*nt,r[6]=g*v+x*I+m*q+p*Y,r[10]=g*M+x*N+m*K+p*st,r[14]=g*C+x*L+m*V+p*At,r[3]=y*_+S*R+T*F+E*nt,r[7]=y*v+S*I+T*q+E*Y,r[11]=y*M+S*N+T*K+E*st,r[15]=y*C+S*L+T*V+E*At,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],f=t[2],u=t[6],h=t[10],d=t[14],g=t[3],x=t[7],m=t[11],p=t[15],y=l*d-c*h,S=o*d-c*u,T=o*h-l*u,E=a*d-c*f,_=a*h-l*f,v=a*u-o*f;return e*(x*y-m*S+p*T)-i*(g*y-m*E+p*_)+s*(g*S-x*E+p*v)-r*(g*T-x*_+m*v)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],f=t[10];return e*(a*f-o*c)-i*(r*f-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],f=t[8],u=t[9],h=t[10],d=t[11],g=t[12],x=t[13],m=t[14],p=t[15],y=e*o-i*a,S=e*l-s*a,T=e*c-r*a,E=i*l-s*o,_=i*c-r*o,v=s*c-r*l,M=f*x-u*g,C=f*m-h*g,R=f*p-d*g,I=u*m-h*x,N=u*p-d*x,L=h*p-d*m,F=y*L-S*N+T*I+E*R-_*C+v*M;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let q=1/F;return t[0]=(o*L-l*N+c*I)*q,t[1]=(s*N-i*L-r*I)*q,t[2]=(x*v-m*_+p*E)*q,t[3]=(h*_-u*v-d*E)*q,t[4]=(l*R-a*L-c*C)*q,t[5]=(e*L-s*R+r*C)*q,t[6]=(m*T-g*v-p*S)*q,t[7]=(f*v-h*T+d*S)*q,t[8]=(a*N-o*R+c*M)*q,t[9]=(i*R-e*N-r*M)*q,t[10]=(g*_-x*T+p*y)*q,t[11]=(u*T-f*_-d*y)*q,t[12]=(o*C-a*I-l*M)*q,t[13]=(e*I-i*C+s*M)*q,t[14]=(x*S-g*E-m*y)*q,t[15]=(f*E-u*S+h*y)*q,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,f=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,f*o+i,f*l-s*a,0,c*l-s*o,f*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,f=a+a,u=o+o,h=r*c,d=r*f,g=r*u,x=a*f,m=a*u,p=o*u,y=l*c,S=l*f,T=l*u,E=i.x,_=i.y,v=i.z;return s[0]=(1-(x+p))*E,s[1]=(d+T)*E,s[2]=(g-S)*E,s[3]=0,s[4]=(d-T)*_,s[5]=(1-(h+p))*_,s[6]=(m+y)*_,s[7]=0,s[8]=(g+S)*v,s[9]=(m-y)*v,s[10]=(1-(h+x))*v,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=Oa.set(s[0],s[1],s[2]).length(),o=Oa.set(s[4],s[5],s[6]).length(),l=Oa.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Ji.copy(this);let c=1/a,f=1/o,u=1/l;return Ji.elements[0]*=c,Ji.elements[1]*=c,Ji.elements[2]*=c,Ji.elements[4]*=f,Ji.elements[5]*=f,Ji.elements[6]*=f,Ji.elements[8]*=u,Ji.elements[9]*=u,Ji.elements[10]*=u,e.setFromRotationMatrix(Ji),i.x=a,i.y=o,i.z=l,this}makePerspective(t,e,i,s,r,a,o=Oi,l=!1){let c=this.elements,f=2*r/(e-t),u=2*r/(i-s),h=(e+t)/(e-t),d=(i+s)/(i-s),g,x;if(l)g=r/(a-r),x=a*r/(a-r);else if(o===Oi)g=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===ol)g=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=f,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=Oi,l=!1){let c=this.elements,f=2/(e-t),u=2/(i-s),h=-(e+t)/(e-t),d=-(i+s)/(i-s),g,x;if(l)g=1/(a-r),x=a/(a-r);else if(o===Oi)g=-2/(a-r),x=-(a+r)/(a-r);else if(o===ol)g=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=f,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};Vh.prototype.isMatrix4=!0;xe=Vh,Oa=new W,Ji=new xe,Lx=new W(0,0,0),Dx=new W(1,1,1),vr=new W,zc=new W,Mi=new W,x0=new xe,y0=new Pn,Ts=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],f=s[9],u=s[2],h=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(Re(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-f,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Re(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Re(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Re(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(h,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Re(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-Re(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-f,d),this._y=0);break;default:$t("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return x0.makeRotationFromQuaternion(t),this.setFromRotationMatrix(x0,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return y0.setFromEuler(this),this.setFromQuaternion(y0,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ts.DEFAULT_ORDER="XYZ";cl=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Ux=0,_0=new W,Ba=new Pn,zs=new xe,kc=new W,Qo=new W,Nx=new W,Fx=new Pn,M0=new W(1,0,0),b0=new W(0,1,0),S0=new W(0,0,1),w0={type:"added"},Ox={type:"removed"},za={type:"childadded",child:null},ad={type:"childremoved",child:null},od=!0,ld=!0,ns=class n extends ws{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ux++}),this.uuid=ho(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new W,e=new Ts,i=new Pn,s=new W(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new xe},normalMatrix:{value:new oe}}),this.matrix=new xe,this.matrixWorld=new xe,this.matrixAutoUpdate=od,this.matrixWorldAutoUpdate=ld,this.matrixWorldNeedsUpdate=!1,this.layers=new cl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ba.setFromAxisAngle(t,e),this.quaternion.multiply(Ba),this}rotateOnWorldAxis(t,e){return Ba.setFromAxisAngle(t,e),this.quaternion.premultiply(Ba),this}rotateX(t){return this.rotateOnAxis(M0,t)}rotateY(t){return this.rotateOnAxis(b0,t)}rotateZ(t){return this.rotateOnAxis(S0,t)}translateOnAxis(t,e){return _0.copy(t).applyQuaternion(this.quaternion),this.position.add(_0.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(M0,t)}translateY(t){return this.translateOnAxis(b0,t)}translateZ(t){return this.translateOnAxis(S0,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(zs.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?kc.copy(t):kc.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Qo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?zs.lookAt(Qo,kc,this.up):zs.lookAt(kc,Qo,this.up),this.quaternion.setFromRotationMatrix(zs),s&&(zs.extractRotation(s.matrixWorld),Ba.setFromRotationMatrix(zs),this.quaternion.premultiply(Ba.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ee("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(w0),za.child=t,this.dispatchEvent(za),za.child=null):ee("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Ox),ad.child=t,this.dispatchEvent(ad),ad.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),zs.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),zs.multiply(t.parent.matrixWorld)),t.applyMatrix4(zs),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(w0),za.child=t,this.dispatchEvent(za),za.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qo,t,Nx),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qo,Fx,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,f=l.length;c<f;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),f=a(t.images),u=a(t.shapes),h=a(t.skeletons),d=a(t.animations),g=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),f.length>0&&(i.images=f),u.length>0&&(i.shapes=u),h.length>0&&(i.skeletons=h),d.length>0&&(i.animations=d),g.length>0&&(i.nodes=g)}return i.object=s,i;function a(o){let l=[];for(let c in o){let f=o[c];delete f.metadata,l.push(f)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return bs('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),od}static set DEFAULT_MATRIX_AUTO_UPDATE(t){bs('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),od=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return bs('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ld}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){bs('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ld=t}};ns.DEFAULT_UP=new W(0,1,0);xn=class extends ns{constructor(){super(),this.isGroup=!0,this.type="Group"}},Bx={type:"move"},eo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new xn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new xn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new xn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,i),p=this._getHandJoint(c,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let f=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],h=f.position.distanceTo(u.position),d=.02,g=.005;c.inputState.pinching&&h>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&h<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Bx)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new xn;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Eg={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ji={h:0,s:0,l:0},jr={h:0,s:0,l:0};Vt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Si){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,be.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=be.workingColorSpace){return this.r=t,this.g=e,this.b=i,be.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=be.workingColorSpace){if(t=Ex(t,1),e=Re(e,0,1),i=Re(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=cd(a,r,t+1/3),this.g=cd(a,r,t),this.b=cd(a,r,t-1/3)}return be.colorSpaceToWorking(this,s),this}setStyle(t,e=Si){function i(r){r!==void 0&&parseFloat(r)<1&&$t("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:$t("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);$t("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Si){let i=Eg[t.toLowerCase()];return i!==void 0?this.setHex(i,e):$t("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ws(t.r),this.g=Ws(t.g),this.b=Ws(t.b),this}copyLinearToSRGB(t){return this.r=Za(t.r),this.g=Za(t.g),this.b=Za(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Si){return be.workingToColorSpace(ni.copy(this),t),Math.round(Re(ni.r*255,0,255))*65536+Math.round(Re(ni.g*255,0,255))*256+Math.round(Re(ni.b*255,0,255))}getHexString(t=Si){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=be.workingColorSpace){be.workingToColorSpace(ni.copy(this),e);let i=ni.r,s=ni.g,r=ni.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,f=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=f<=.5?u/(a+o):u/(2-a-o),a){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=f,t}getRGB(t,e=be.workingColorSpace){return be.workingToColorSpace(ni.copy(this),e),t.r=ni.r,t.g=ni.g,t.b=ni.b,t}getStyle(t=Si){be.workingToColorSpace(ni.copy(this),t);let e=ni.r,i=ni.g,s=ni.b;return t!==Si?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(ji),this.setHSL(ji.h+t,ji.s+e,ji.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(ji),t.getHSL(jr),ji.s===0&&(ji.h=jr.h),jr.s===0&&(jr.h=ji.h);let i=ed(ji.h,jr.h,e),s=ed(ji.s,jr.s,e),r=ed(ji.l,jr.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ni=new Vt;Vt.NAMES=Eg;Es=class extends ns{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ts,this.environmentIntensity=1,this.environmentRotation=new Ts,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Qi=new W,ks=new W,hd=new W,Hs=new W,ka=new W,Ha=new W,T0=new W,ud=new W,fd=new W,dd=new W,pd=new Se,md=new Se,gd=new Se,hl=class n{constructor(t=new W,e=new W,i=new W){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Qi.subVectors(t,e),s.cross(Qi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Qi.subVectors(s,e),ks.subVectors(i,e),hd.subVectors(t,e);let a=Qi.dot(Qi),o=Qi.dot(ks),l=Qi.dot(hd),c=ks.dot(ks),f=ks.dot(hd),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let h=1/u,d=(c*l-o*f)*h,g=(a*f-o*l)*h;return r.set(1-d-g,g,d)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Hs)===null?!1:Hs.x>=0&&Hs.y>=0&&Hs.x+Hs.y<=1}static getInterpolation(t,e,i,s,r,a,o,l){return this.getBarycoord(t,e,i,s,Hs)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Hs.x),l.addScaledVector(a,Hs.y),l.addScaledVector(o,Hs.z),l)}static getInterpolatedAttribute(t,e,i,s,r,a){return pd.setScalar(0),md.setScalar(0),gd.setScalar(0),pd.fromBufferAttribute(t,e),md.fromBufferAttribute(t,i),gd.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(pd,r.x),a.addScaledVector(md,r.y),a.addScaledVector(gd,r.z),a}static isFrontFacing(t,e,i,s){return Qi.subVectors(i,e),ks.subVectors(t,e),Qi.cross(ks).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Qi.subVectors(this.c,this.b),ks.subVectors(this.a,this.b),Qi.cross(ks).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,o;ka.subVectors(s,i),Ha.subVectors(r,i),ud.subVectors(t,i);let l=ka.dot(ud),c=Ha.dot(ud);if(l<=0&&c<=0)return e.copy(i);fd.subVectors(t,s);let f=ka.dot(fd),u=Ha.dot(fd);if(f>=0&&u<=f)return e.copy(s);let h=l*u-f*c;if(h<=0&&l>=0&&f<=0&&l-f>0)return a=l/(l-f),e.copy(i).addScaledVector(ka,a);dd.subVectors(t,r);let d=ka.dot(dd),g=Ha.dot(dd);if(g>=0&&d<=g)return e.copy(r);let x=d*c-l*g;if(x<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(i).addScaledVector(Ha,o);let m=f*g-d*u;if(m<=0&&u-f>=0&&d-g>=0)return T0.subVectors(r,s),o=(u-f)/(u-f+(d-g)),e.copy(s).addScaledVector(T0,o);let p=1/(m+x+h);return a=x*p,o=h*p,e.copy(i).addScaledVector(ka,a).addScaledVector(Ha,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},qs=class{constructor(t=new W(1/0,1/0,1/0),e=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(ts.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(ts.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=ts.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,ts):ts.fromBufferAttribute(r,a),ts.applyMatrix4(t.matrixWorld),this.expandByPoint(ts);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Hc.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Hc.copy(i.boundingBox)),Hc.applyMatrix4(t.matrixWorld),this.union(Hc)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,ts),ts.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(tl),Vc.subVectors(this.max,tl),Va.subVectors(t.a,tl),Ga.subVectors(t.b,tl),Wa.subVectors(t.c,tl),!vd(zx,Va,Ga,Wa,Vc)))return!1;xr.subVectors(Ga,Va),yr.subVectors(Wa,Ga),Qr.subVectors(Va,Wa);let e=[0,-xr.z,xr.y,0,-yr.z,yr.y,0,-Qr.z,Qr.y,xr.z,0,-xr.x,yr.z,0,-yr.x,Qr.z,0,-Qr.x,-xr.y,xr.x,0,-yr.y,yr.x,0,-Qr.y,Qr.x,0];return vd(e,Va,Ga,Wa,Vc)?(Gc.crossVectors(xr,yr),e=[Gc.x,Gc.y,Gc.z],vd(e,Va,Ga,Wa,Vc)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ts).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ts).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Vs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Vs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Vs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Vs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Vs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Vs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Vs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Vs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Vs),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Vs=[new W,new W,new W,new W,new W,new W,new W,new W],ts=new W,Hc=new qs,Va=new W,Ga=new W,Wa=new W,xr=new W,yr=new W,Qr=new W,tl=new W,Vc=new W,Gc=new W,ta=new W,zx=[1,0,0,0,1,0,0,0,1];bn=new W,Wc=new de,kx=0,Ie=class extends ws{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:kx++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Mg,this.updateRanges=[],this.gpuType=Ei,this.version=0,this._normalizationScale=t!==void 0?hp(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Wc.fromBufferAttribute(this,e),Wc.applyMatrix3(t),this.setXY(e,Wc.x,Wc.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)bn.fromBufferAttribute(this,e),bn.applyMatrix3(t),this.setXYZ(e,bn.x,bn.y,bn.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)bn.fromBufferAttribute(this,e),bn.applyMatrix4(t),this.setXYZ(e,bn.x,bn.y,bn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)bn.fromBufferAttribute(this,e),bn.applyNormalMatrix(t),this.setXYZ(e,bn.x,bn.y,bn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)bn.fromBufferAttribute(this,e),bn.transformDirection(t),this.setXYZ(e,bn.x,bn.y,bn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Ax(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Rx(t,this.array)}},ul=class extends Ie{constructor(t,e,i){super(new Uint16Array(t),e,i)}},fl=class extends Ie{constructor(t,e,i){super(new Uint32Array(t),e,i)}},kn=class extends Ie{constructor(t,e,i){super(new Float32Array(t),e,i)}},Hx=new qs,el=new W,xd=new W,br=class{constructor(t=new W,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Hx.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;el.subVectors(t,this.center);let e=el.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(el,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(xd.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(el.copy(t.center).add(xd)),this.expandByPoint(el.copy(t.center).sub(xd))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Vx=0,Fi=new xe,yd=new ns,qa=new W,bi=new qs,nl=new qs,ys=new W,qc=new W,Xc=new W,qe=class n extends ws{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Vx++}),this.uuid=ho(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Sx(t)?fl:ul)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new oe().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Fi.makeRotationFromQuaternion(t),this.applyMatrix4(Fi),this}rotateX(t){return Fi.makeRotationX(t),this.applyMatrix4(Fi),this}rotateY(t){return Fi.makeRotationY(t),this.applyMatrix4(Fi),this}rotateZ(t){return Fi.makeRotationZ(t),this.applyMatrix4(Fi),this}translate(t,e,i){return Fi.makeTranslation(t,e,i),this.applyMatrix4(Fi),this}scale(t,e,i){return Fi.makeScale(t,e,i),this.applyMatrix4(Fi),this}lookAt(t){return yd.lookAt(t),yd.updateMatrix(),this.applyMatrix4(yd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(qa).negate(),this.translate(qa.x,qa.y,qa.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new kn(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&$t("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new qs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ee("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];bi.setFromBufferAttribute(r),this.morphTargetsRelative?(qc.addVectors(this.boundingBox.min,bi.min),Xc.addVectors(this.boundingBox.max,bi.max),this.boundingBox.expandByPoint(qc),this.boundingBox.expandByPoint(Xc)):(this.boundingBox.expandByPoint(bi.min),this.boundingBox.expandByPoint(bi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ee('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new br);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ee("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new W,1/0);return}if(t){let i=this.boundingSphere.center;if(bi.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];nl.setFromBufferAttribute(o),this.morphTargetsRelative?(qc.addVectors(bi.min,nl.min),Xc.addVectors(bi.max,nl.max),bi.expandByPoint(qc),bi.expandByPoint(Xc)):(bi.expandByPoint(nl.min),bi.expandByPoint(nl.max))}bi.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)ys.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(ys));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,f=o.count;c<f;c++)ys.fromBufferAttribute(o,c),l&&(qa.fromBufferAttribute(t,c),ys.add(qa)),s=Math.max(s,i.distanceToSquared(ys))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ee('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ee("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Ie(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let C=0;C<i.count;C++)o[C]=new W,l[C]=new W;let f=new W,u=new W,h=new W,d=new de,g=new de,x=new de,m=new W,p=new W;function y(C,R,I){c[C]=c[R]=c[I]=1,f.fromBufferAttribute(i,C),u.fromBufferAttribute(i,R),h.fromBufferAttribute(i,I),d.fromBufferAttribute(r,C),g.fromBufferAttribute(r,R),x.fromBufferAttribute(r,I),u.sub(f),h.sub(f),g.sub(d),x.sub(d);let N=1/(g.x*x.y-x.x*g.y);isFinite(N)&&(m.copy(u).multiplyScalar(x.y).addScaledVector(h,-g.y).multiplyScalar(N),p.copy(h).multiplyScalar(g.x).addScaledVector(u,-x.x).multiplyScalar(N),o[C].add(m),o[R].add(m),o[I].add(m),l[C].add(p),l[R].add(p),l[I].add(p))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let C=0,R=S.length;C<R;++C){let I=S[C],N=I.start,L=I.count;for(let F=N,q=Math.min(t.count,N+L);F<q;F+=3)y(t.getX(F+0),t.getX(F+1),t.getX(F+2))}let T=new W,E=new W,_=new W,v=new W;function M(C){_.fromBufferAttribute(s,C),v.copy(_);let R=o[C];T.copy(R),T.sub(_.multiplyScalar(_.dot(R))).normalize(),T.lengthSq()===0&&(Math.abs(v.x)<.9?T.set(1,0,0):T.set(0,1,0),T.crossVectors(v,T).normalize()),E.crossVectors(v,R);let N=E.dot(l[C])<0?-1:1;a.setXYZW(C,T.x,T.y,T.z,N)}for(let C=0,R=i.count;C<R;++C)c[C]&&M(C);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new Ie(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let h=0,d=i.count;h<d;h++)i.setXYZ(h,0,0,0);let s=new W,r=new W,a=new W,o=new W,l=new W,c=new W,f=new W,u=new W;if(t)for(let h=0,d=t.count;h<d;h+=3){let g=t.getX(h+0),x=t.getX(h+1),m=t.getX(h+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,m),f.subVectors(a,r),u.subVectors(s,r),f.cross(u),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,m),o.add(f),l.add(f),c.add(f),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let h=0,d=e.count;h<d;h+=3)s.fromBufferAttribute(e,h+0),r.fromBufferAttribute(e,h+1),a.fromBufferAttribute(e,h+2),f.subVectors(a,r),u.subVectors(s,r),f.cross(u),i.setXYZ(h+0,f.x,f.y,f.z),i.setXYZ(h+1,f.x,f.y,f.z),i.setXYZ(h+2,f.x,f.y,f.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)ys.fromBufferAttribute(t,e),ys.normalize(),t.setXYZ(e,ys.x,ys.y,ys.z)}toNonIndexed(){function t(o,l){let c=o.array,f=o.itemSize,u=o.normalized,h=new c.constructor(l.length*f),d=0,g=0;for(let x=0,m=l.length;x<m;x++){o.isInterleavedBufferAttribute?d=l[x]*o.data.stride+o.offset:d=l[x]*f;for(let p=0;p<f;p++)h[g++]=c[d++]}return new Ie(h,f,u)}if(this.index===null)return $t("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,i);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let f=0,u=c.length;f<u;f++){let h=c[f],d=t(h,i);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],f=[];for(let u=0,h=c.length;u<h;u++){let d=c[u];f.push(d.toJSON(t.data))}f.length>0&&(s[l]=f,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let f=s[c];this.setAttribute(c,f.clone(e))}let r=t.morphAttributes;for(let c in r){let f=[],u=r[c];for(let h=0,d=u.length;h<d;h++)f.push(u[h].clone(e));this.morphAttributes[c]=f}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,f=a.length;c<f;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},_d=new W,Gx=new W,Wx=new oe,es=class{constructor(t=new W(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=_d.subVectors(i,e).cross(Gx.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(_d),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Wx.getNormalMatrix(t),s=this.coplanarPoint(_d).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},qx=0,sa=class extends ws{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:qx++}),this.uuid=ho(),this.name="",this.type="Material",this.blending=Rr,this.side=As,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Nd,this.blendDst=lo,this.blendEquation=Ks,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Vt(0,0,0),this.blendAlpha=0,this.depthFunc=Ja,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=mg,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=fh,this.stencilZFail=fh,this.stencilZPass=fh,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){$t(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){$t(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Vt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new es().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new de().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new de().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Gs=new W,Md=new W,Yc=new W,Kc=new W,dl=class{constructor(t=new W,e=new W(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Gs)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Gs.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Gs.copy(this.origin).addScaledVector(this.direction,e),Gs.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Md.copy(t).add(e).multiplyScalar(.5),Yc.copy(e).sub(t).normalize(),Kc.copy(this.origin).sub(Md);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Yc),o=Kc.dot(this.direction),l=-Kc.dot(Yc),c=Kc.lengthSq(),f=Math.abs(1-a*a),u,h,d,g;if(f>0)if(u=a*l-o,h=a*o-l,g=r*f,u>=0)if(h>=-g)if(h<=g){let x=1/f;u*=x,h*=x,d=u*(u+a*h+2*o)+h*(a*u+h+2*l)+c}else h=r,u=Math.max(0,-(a*h+o)),d=-u*u+h*(h+2*l)+c;else h=-r,u=Math.max(0,-(a*h+o)),d=-u*u+h*(h+2*l)+c;else h<=-g?(u=Math.max(0,-(-a*r+o)),h=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+h*(h+2*l)+c):h<=g?(u=0,h=Math.min(Math.max(-r,-l),r),d=h*(h+2*l)+c):(u=Math.max(0,-(a*r+o)),h=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+h*(h+2*l)+c);else h=a>0?-r:r,u=Math.max(0,-(a*h+o)),d=-u*u+h*(h+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Md).addScaledVector(Yc,h),d}intersectSphere(t,e){if(t.radius<0)return null;Gs.subVectors(t.center,this.origin);let i=Gs.dot(this.direction),s=Gs.dot(Gs)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,l,c=1/this.direction.x,f=1/this.direction.y,u=1/this.direction.z,h=this.origin;return c>=0?(i=(t.min.x-h.x)*c,s=(t.max.x-h.x)*c):(i=(t.max.x-h.x)*c,s=(t.min.x-h.x)*c),f>=0?(r=(t.min.y-h.y)*f,a=(t.max.y-h.y)*f):(r=(t.max.y-h.y)*f,a=(t.min.y-h.y)*f),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-h.z)*u,l=(t.max.z-h.z)*u):(o=(t.max.z-h.z)*u,l=(t.min.z-h.z)*u),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Gs)!==null}intersectTriangle(t,e,i,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,f=o.z,u=t.x-a.x,h=t.y-a.y,d=t.z-a.z,g=e.x-a.x,x=e.y-a.y,m=e.z-a.z,p=i.x-a.x,y=i.y-a.y,S=i.z-a.z,T=Math.abs(l),E=Math.abs(c),_=Math.abs(f),v,M,C,R,I,N,L,F,q,K,V,nt;if(T>=E&&T>=_?(C=l,N=u,q=g,nt=p,l>=0?(v=c,M=f,R=h,I=d,L=x,F=m,K=y,V=S):(v=f,M=c,R=d,I=h,L=m,F=x,K=S,V=y)):E>=_?(C=c,N=h,q=x,nt=y,c>=0?(v=f,M=l,R=d,I=u,L=m,F=g,K=S,V=p):(v=l,M=f,R=u,I=d,L=g,F=m,K=p,V=S)):(C=f,N=d,q=m,nt=S,f>=0?(v=l,M=c,R=u,I=h,L=g,F=x,K=p,V=y):(v=c,M=l,R=h,I=u,L=x,F=g,K=y,V=p)),C===0)return null;let Y=v/C,st=M/C,At=1/C,Lt=R-Y*N,ue=I-st*N,tt=L-Y*q,_t=F-st*q,Dt=K-Y*nt,Gt=V-st*nt,St=Dt*_t-Gt*tt,ae=Lt*Gt-ue*Dt,dn=tt*ue-_t*Lt;if(s){if(St<0||ae<0||dn<0)return null}else if((St<0||ae<0||dn<0)&&(St>0||ae>0||dn>0))return null;let Yt=St+ae+dn;if(Yt===0)return null;let De=At*(St*N+ae*q+dn*nt);return(Yt>0?De<0:De>0)?null:this.at(De/Yt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},no=class extends sa{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Vt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ts,this.combine=Fd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},E0=new xe,ea=new dl,$c=new br,A0=new W,Zc=new W,Jc=new W,jc=new W,R0=new W,C0=new W,P0=new W,Qc=new de,th=new de,eh=new de,bd=new Se,nh=new Se,I0=new W,ih=new W,Zt=class extends ns{constructor(t=new qe,e=new no){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;i.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){nh.setScalar(0);for(let c=0,f=a.length;c<f;c++){let u=l[c];u!==0&&(bd.fromBufferAttribute(a[c],e),o?nh.addScaledVector(bd,u):nh.addScaledVector(bd.sub(i),u))}i.add(nh)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),$c.copy(i.boundingSphere),$c.applyMatrix4(r),ea.copy(t.ray).recast(t.near),!($c.containsPoint(ea.origin)===!1&&(ea.intersectSphere($c,A0)===null||ea.origin.distanceToSquared(A0)>(t.far-t.near)**2))&&(E0.copy(r).invert(),ea.copy(t.ray).applyMatrix4(E0),!(i.boundingBox!==null&&ea.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,ea)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,f=r.attributes.uv1,u=r.attributes.normal,h=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,x=h.length;g<x;g++){let m=h[g],p=a[m.materialIndex],y=Math.max(m.start,d.start),S=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let T=y,E=S;T<E;T+=3){let _=o.getX(T),v=o.getX(T+1),M=o.getX(T+2);s=sh(this,p,t,i,c,f,u,_,v,M),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),x=Math.min(o.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){let y=o.getX(m),S=o.getX(m+1),T=o.getX(m+2);s=sh(this,a,t,i,c,f,u,y,S,T),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,x=h.length;g<x;g++){let m=h[g],p=a[m.materialIndex],y=Math.max(m.start,d.start),S=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let T=y,E=S;T<E;T+=3){let _=T,v=T+1,M=T+2;s=sh(this,p,t,i,c,f,u,_,v,M),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){let y=m,S=m+1,T=m+2;s=sh(this,a,t,i,c,f,u,y,S,T),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};il=new Se,L0=new Se,D0=new Se,U0=new Se,sl=new Se,rh=new W,Sd=new br,N0=new xe,wd=new dl,pl=class extends Zt{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Td,this.bindMatrix=new xe,this.bindMatrixInverse=new xe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new qs),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,rh),this.boundingBox.expandByPoint(rh)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new br),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,rh),this.boundingSphere.expandByPoint(rh)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}raycast(t,e){let i=this.material,s=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Sd.copy(this.boundingSphere),Sd.applyMatrix4(s),t.ray.intersectsSphere(Sd)!==!1&&(N0.copy(s).invert(),wd.copy(t.ray).applyMatrix4(N0),!(this.boundingBox!==null&&wd.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,wd)))}getVertexAttribute(t,e,i){return super.getVertexAttribute(t,e,i),t==="position"?this.applyBoneTransform(e,i):(t==="normal"||t==="tangent")&&(sl.set(i.x,i.y,i.z,0),this.applyBoneTransform(e,sl),i.x=sl.x,i.y=sl.y,i.z=sl.z),i}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new Se,e=this.geometry.attributes.skinWeight;for(let i=0,s=e.count;i<s;i++){t.fromBufferAttribute(e,i);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(i,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Td?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===ug?this.bindMatrixInverse.copy(this.bindMatrix).invert():$t("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let i=this.skeleton,s=this.geometry;L0.fromBufferAttribute(s.attributes.skinIndex,t),D0.fromBufferAttribute(s.attributes.skinWeight,t),e.isVector4?(il.copy(e),e.set(0,0,0,0)):(il.set(e.x,e.y,e.z,1),e.set(0,0,0)),il.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=D0.getComponent(r);if(a!==0){let o=L0.getComponent(r);U0.copy(il).applyMatrix4(i.boneInverses[o]).applyMatrix4(i.bones[o].matrixWorld),e.addScaledVector(U0,a)}}return e.isVector4&&(e.w=il.w),e.applyMatrix4(this.bindMatrixInverse)}},io=class extends ns{constructor(){super(),this.isBone=!0,this.type="Bone"}},ml=class extends Hn{constructor(t=null,e=1,i=1,s,r,a,o,l,c=rn,f=rn,u,h){super(null,a,o,l,c,f,s,r,u,h),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},F0=new xe,Yx=new xe,gl=class n{constructor(t=[],e=[]){this.uuid=ho(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){$t("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,s=this.bones.length;i<s;i++)this.boneInverses.push(new xe)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let i=new xe;this.bones[t]&&i.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let i=this.bones[t];i&&i.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let i=this.bones[t];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let t=this.bones,e=this.boneInverses,i=this.boneMatrices,s=this.boneTexture;for(let r=0,a=t.length;r<a;r++){let o=t[r]?t[r].matrixWorld:Yx;F0.multiplyMatrices(o,e[r]),F0.toArray(i,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let i=new ml(e,t,t,zi,Ei);return i.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=i,this}getBoneByName(t){for(let e=0,i=this.bones.length;e<i;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let i=0,s=t.bones.length;i<s;i++){let r=t.bones[i],a=e[r];a===void 0&&($t("Skeleton: No bone found with UUID:",r),a=new io),this.bones.push(a),this.boneInverses.push(new xe().fromArray(t.boneInverses[i]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,i=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let a=e[s];t.bones.push(a.uuid);let o=i[s];t.boneInverses.push(o.toArray())}return t}},Xs=class extends Ie{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},na=new br,Kx=new de(.5,.5),ah=new W,ra=class{constructor(t=new es,e=new es,i=new es,s=new es,r=new es,a=new es){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Oi,i=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],f=r[4],u=r[5],h=r[6],d=r[7],g=r[8],x=r[9],m=r[10],p=r[11],y=r[12],S=r[13],T=r[14],E=r[15];if(s[0].setComponents(c-a,d-f,p-g,E-y).normalize(),s[1].setComponents(c+a,d+f,p+g,E+y).normalize(),s[2].setComponents(c+o,d+u,p+x,E+S).normalize(),s[3].setComponents(c-o,d-u,p-x,E-S).normalize(),i)s[4].setComponents(l,h,m,T).normalize(),s[5].setComponents(c-l,d-h,p-m,E-T).normalize();else if(s[4].setComponents(c-l,d-h,p-m,E-T).normalize(),e===Oi)s[5].setComponents(c+l,d+h,p+m,E+T).normalize();else if(e===ol)s[5].setComponents(l,h,m,T).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),na.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),na.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(na)}intersectsSprite(t){na.center.set(0,0,0);let e=Kx.distanceTo(t.center);return na.radius=.7071067811865476+e,na.applyMatrix4(t.matrixWorld),this.intersectsSphere(na)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(ah.x=s.normal.x>0?t.max.x:t.min.x,ah.y=s.normal.y>0?t.max.y:t.min.y,ah.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ah)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},O0=new xe,Ah=class n{constructor(){this.coordinateSystem=Oi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];O0.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new ra),i[s].setFromProjectionMatrix(O0,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new ra),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}},vl=class extends Hn{constructor(t=[],e=$s,i,s,r,a,o,l,c,f){super(t,e,i,s,r,a,o,l,c,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},xl=class extends Hn{constructor(t,e,i,s,r,a,o,l,c){super(t,e,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ys=class extends Hn{constructor(t,e,i=is,s,r,a,o=rn,l=rn,c,f=Ss,u=1){if(f!==Ss&&f!==Cs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:t,height:e,depth:u};super(h,s,r,a,o,l,f,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new to(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},yl=class extends Ys{constructor(t,e=is,i=$s,s,r,a=rn,o=rn,l,c=Ss){let f={width:t,height:t,depth:1},u=[f,f,f,f,f,f];super(t,t,e,i,s,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},_l=class extends Hn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},so=class n extends qe{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],f=[],u=[],h=0,d=0;g("z","y","x",-1,-1,i,e,t,a,r,0),g("z","y","x",1,-1,i,e,-t,a,r,1),g("x","z","y",1,1,t,i,e,s,a,2),g("x","z","y",1,-1,t,i,-e,s,a,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new kn(c,3)),this.setAttribute("normal",new kn(f,3)),this.setAttribute("uv",new kn(u,2));function g(x,m,p,y,S,T,E,_,v,M,C){let R=T/v,I=E/M,N=T/2,L=E/2,F=_/2,q=v+1,K=M+1,V=0,nt=0,Y=new W;for(let st=0;st<K;st++){let At=st*I-L;for(let Lt=0;Lt<q;Lt++){let ue=Lt*R-N;Y[x]=ue*y,Y[m]=At*S,Y[p]=F,c.push(Y.x,Y.y,Y.z),Y[x]=0,Y[m]=0,Y[p]=_>0?1:-1,f.push(Y.x,Y.y,Y.z),u.push(Lt/v),u.push(1-st/M),V+=1}}for(let st=0;st<M;st++)for(let At=0;At<v;At++){let Lt=h+At+q*st,ue=h+At+q*(st+1),tt=h+(At+1)+q*(st+1),_t=h+(At+1)+q*st;l.push(Lt,ue,_t),l.push(ue,tt,_t),nt+=6}o.addGroup(d,nt,C),d+=nt,h+=V}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Ml=class n extends qe{constructor(t=1,e=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let f=[],u=[],h=[],d=[],g=0,x=[],m=i/2,p=0;y(),a===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(f),this.setAttribute("position",new kn(u,3)),this.setAttribute("normal",new kn(h,3)),this.setAttribute("uv",new kn(d,2));function y(){let T=new W,E=new W,_=0,v=(e-t)/i;for(let M=0;M<=r;M++){let C=[],R=M/r,I=R*(e-t)+t;for(let N=0;N<=s;N++){let L=N/s,F=L*l+o,q=Math.sin(F),K=Math.cos(F);E.x=I*q,E.y=-R*i+m,E.z=I*K,u.push(E.x,E.y,E.z),T.set(q,v,K).normalize(),h.push(T.x,T.y,T.z),d.push(L,1-R),C.push(g++)}x.push(C)}for(let M=0;M<s;M++)for(let C=0;C<r;C++){let R=x[C][M],I=x[C+1][M],N=x[C+1][M+1],L=x[C][M+1];(t>0||C!==0)&&(f.push(R,I,L),_+=3),(e>0||C!==r-1)&&(f.push(I,N,L),_+=3)}c.addGroup(p,_,0),p+=_}function S(T){let E=g,_=new de,v=new W,M=0,C=T===!0?t:e,R=T===!0?1:-1;for(let N=1;N<=s;N++)u.push(0,m*R,0),h.push(0,R,0),d.push(.5,.5),g++;let I=g;for(let N=0;N<=s;N++){let F=N/s*l+o,q=Math.cos(F),K=Math.sin(F);v.x=C*K,v.y=m*R,v.z=C*q,u.push(v.x,v.y,v.z),h.push(0,R,0),_.x=q*.5+.5,_.y=K*.5*R+.5,d.push(_.x,_.y),g++}for(let N=0;N<s;N++){let L=E+N,F=I+N;T===!0?f.push(F,F+1,L):f.push(F+1,F,L),M+=3}c.addGroup(p,M,T===!0?1:2),p+=M}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},In=class n extends qe{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(s),c=o+1,f=l+1,u=t/o,h=e/l,d=[],g=[],x=[],m=[];for(let p=0;p<f;p++){let y=p*h-a;for(let S=0;S<c;S++){let T=S*u-r;g.push(T,-y,0),x.push(0,0,1),m.push(S/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let y=0;y<o;y++){let S=y+c*p,T=y+c*(p+1),E=y+1+c*(p+1),_=y+1+c*p;d.push(S,T,_),d.push(T,E,_)}this.setIndex(d),this.setAttribute("position",new kn(g,3)),this.setAttribute("normal",new kn(x,3)),this.setAttribute("uv",new kn(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},aa=class n extends qe{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,f=[],u=new W,h=new W,d=[],g=[],x=[],m=[];for(let p=0;p<=i;p++){let y=[],S=p/i,T=a+S*o,E=t*Math.cos(T),_=Math.sqrt(t*t-E*E),v=0;p===0&&a===0?v=.5/e:p===i&&l===Math.PI&&(v=-.5/e);for(let M=0;M<=e;M++){let C=M/e,R=s+C*r;u.x=-_*Math.cos(R),u.y=E,u.z=_*Math.sin(R),g.push(u.x,u.y,u.z),h.copy(u).normalize(),x.push(h.x,h.y,h.z),m.push(C+v,1-S),y.push(c++)}f.push(y)}for(let p=0;p<i;p++)for(let y=0;y<e;y++){let S=f[p][y+1],T=f[p][y],E=f[p+1][y],_=f[p+1][y+1];(p!==0||a>0)&&d.push(S,T,_),(p!==i-1||l<Math.PI)&&d.push(T,E,_)}this.setIndex(d),this.setAttribute("position",new kn(g,3)),this.setAttribute("normal",new kn(x,3)),this.setAttribute("uv",new kn(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};Ag={clone:ca,merge:ii},Zx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Jx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,re=class extends sa{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Zx,this.fragmentShader=Jx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ca(t.uniforms),this.uniformsGroups=$x(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new Vt().setHex(s.value);break;case"v2":this.uniforms[i].value=new de().fromArray(s.value);break;case"v3":this.uniforms[i].value=new W().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Se().fromArray(s.value);break;case"m3":this.uniforms[i].value=new oe().fromArray(s.value);break;case"m4":this.uniforms[i].value=new xe().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Rh=class extends re{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ch=class extends sa{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=dg,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ph=class extends sa{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};Sr=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break n}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ih=class extends Sr{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ad,endingEnd:Ad}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Rd:r=t,o=2*e-i;break;case Cd:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Rd:a=t,l=2*i-e;break;case Cd:a=1,l=i+s[1]-s[0];break;default:a=t-1,l=e}let c=(i-e)*.5,f=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=r*f,this._offsetNext=a*f}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,f=this._offsetPrev,u=this._offsetNext,h=this._weightPrev,d=this._weightNext,g=(i-e)/(s-e),x=g*g,m=x*g,p=-h*m+2*h*x-h*g,y=(1+h)*m+(-1.5-2*h)*x+(-.5+h)*g+1,S=(-1-d)*m+(1.5+d)*x+.5*g,T=d*m-d*x;for(let E=0;E!==o;++E)r[E]=p*a[f+E]+y*a[c+E]+S*a[l+E]+T*a[u+E];return r}},Lh=class extends Sr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,f=(i-e)/(s-e),u=1-f;for(let h=0;h!==o;++h)r[h]=a[c+h]*u+a[l+h]*f;return r}},Dh=class extends Sr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Uh=class extends Sr{interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,f=this.inTangents,u=this.outTangents;if(!f||!u){let g=(i-e)/(s-e),x=1-g;for(let m=0;m!==o;++m)r[m]=a[c+m]*x+a[l+m]*g;return r}let h=o*2,d=t-1;for(let g=0;g!==o;++g){let x=a[c+g],m=a[l+g],p=d*h+g*2,y=u[p],S=u[p+1],T=t*h+g*2,E=f[T],_=f[T+1],v=Qx(i,e,y,E,s);r[g]=Rg(v,x,S,_,m)}return r}};wi=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Xa(e,this.TimeBufferType),this.values=Xa(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Xa(t.times,Array),values:Xa(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),oh(t.settings)&&(i.settings={inTangents:Xa(t.settings.inTangents,Array),outTangents:Xa(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Dh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Lh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ih(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Uh(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case rl:e=this.InterpolantFactoryMethodDiscrete;break;case bh:e=this.InterpolantFactoryMethodLinear;break;case uh:e=this.InterpolantFactoryMethodSmooth;break;case Ed:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return $t("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return rl;case this.InterpolantFactoryMethodLinear:return bh;case this.InterpolantFactoryMethodSmooth:return uh;case this.InterpolantFactoryMethodBezier:return Ed}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;oh(this.settings)&&(z0(this.settings.inTangents,t),z0(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;oh(this.settings)&&(k0(this.settings.inTangents,t),k0(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(ee("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(ee("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){ee("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){ee("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Tx(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){ee("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===uh,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],f=t[o+1];if(c!==f&&(o!==1||c!==t[0]))if(s)l=!0;else{let u=o*i,h=u-i,d=u+i;for(let g=0;g!==i;++g){let x=e[u+g];if(x!==e[h+g]||x!==e[d+g]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*i,h=a*i;for(let d=0;d!==i;++d)e[h+d]=e[u+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,oh(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};wi.prototype.ValueTypeName="";wi.prototype.TimeBufferType=Float32Array;wi.prototype.ValueBufferType=Float32Array;wi.prototype.DefaultInterpolation=bh;wr=class extends wi{constructor(t,e,i){super(t,e,i)}};wr.prototype.ValueTypeName="bool";wr.prototype.ValueBufferType=Array;wr.prototype.DefaultInterpolation=rl;wr.prototype.InterpolantFactoryMethodLinear=void 0;wr.prototype.InterpolantFactoryMethodSmooth=void 0;Nh=class extends wi{constructor(t,e,i,s){super(t,e,i,s)}};Nh.prototype.ValueTypeName="color";Fh=class extends wi{constructor(t,e,i,s){super(t,e,i,s)}};Fh.prototype.ValueTypeName="number";Oh=class extends Sr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(s-e),c=t*o;for(let f=c+o;c!==f;c+=4)Pn.slerpFlat(r,0,a,c-o,a,c,l);return r}},bl=class extends wi{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new Oh(this.times,this.values,this.getValueSize(),t)}};bl.prototype.ValueTypeName="quaternion";bl.prototype.InterpolantFactoryMethodSmooth=void 0;Tr=class extends wi{constructor(t,e,i){super(t,e,i)}};Tr.prototype.ValueTypeName="string";Tr.prototype.ValueBufferType=Array;Tr.prototype.DefaultInterpolation=rl;Tr.prototype.InterpolantFactoryMethodLinear=void 0;Tr.prototype.InterpolantFactoryMethodSmooth=void 0;Bh=class extends wi{constructor(t,e,i,s){super(t,e,i,s)}};Bh.prototype.ValueTypeName="vector";dh={enabled:!1,files:{},add:function(n,t){this.enabled!==!1&&(H0(n)||(this.files[n]=t))},get:function(n){if(this.enabled!==!1&&!H0(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};zh=class{constructor(t,e,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(f){o++,r===!1&&s.onStart!==void 0&&s.onStart(f,a,o),r=!0},this.itemEnd=function(f){a++,s.onProgress!==void 0&&s.onProgress(f,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return f=f.normalize("NFC"),l?l(f):f},this.setURLModifier=function(f){return l=f,this},this.addHandler=function(f,u){return c.push(f,u),this},this.removeHandler=function(f){let u=c.indexOf(f);return u!==-1&&c.splice(u,2),this},this.getHandler=function(f){for(let u=0,h=c.length;u<h;u+=2){let d=c[u],g=c[u+1];if(d.global&&(d.lastIndex=0),d.test(f))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Cg=new zh,ro=class{constructor(t){this.manager=t!==void 0?t:Cg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};ro.DEFAULT_MATERIAL_NAME="__DEFAULT";Ya=new WeakMap,kh=class extends ro{constructor(t){super(t)}load(t,e,i,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=dh.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let u=Ya.get(a);u===void 0&&(u=[],Ya.set(a,u)),u.push({onLoad:e,onError:s})}return a}let o=ja("img");function l(){f(),e&&e(this);let u=Ya.get(this)||[];for(let h=0;h<u.length;h++){let d=u[h];d.onLoad&&d.onLoad(this)}Ya.delete(this),r.manager.itemEnd(t)}function c(u){f(),s&&s(u),dh.remove(`image:${t}`);let h=Ya.get(this)||[];for(let d=0;d<h.length;d++){let g=h[d];g.onError&&g.onError(u)}Ya.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function f(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),dh.add(`image:${t}`,o),r.manager.itemStart(t),o.fetchPriority=this.priority,o.src=t,o}},Sl=class extends ro{constructor(t){super(t)}load(t,e,i,s){let r=new Hn,a=new kh(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},i,s),r}},lh=new W,ch=new Pn,_s=new W,wl=class extends ns{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new xe,this.projectionMatrix=new xe,this.projectionMatrixInverse=new xe,this.coordinateSystem=Oi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(lh,ch,_s),_s.x===1&&_s.y===1&&_s.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(lh,ch,_s.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let s=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(lh,ch,_s),_s.x===1&&_s.y===1&&_s.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(lh,ch,_s.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},_r=new W,V0=new de,G0=new de,ui=class extends wl{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Sh*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(td*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Sh*2*Math.atan(Math.tan(td*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){_r.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(_r.x,_r.y).multiplyScalar(-t/_r.z),_r.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(_r.x,_r.y).multiplyScalar(-t/_r.z)}getViewSize(t,e){return this.getViewBounds(t,V0,G0),e.subVectors(G0,V0)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(td*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Er=class extends wl{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=f*this.view.offsetY,l=o-f*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Ar=class extends qe{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}},Ka=-90,$a=1,ao=class extends ns{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new ui(Ka,$a,t,e);s.layers=this.layers,this.add(s);let r=new ui(Ka,$a,t,e);r.layers=this.layers,this.add(r);let a=new ui(Ka,$a,t,e);a.layers=this.layers,this.add(a);let o=new ui(Ka,$a,t,e);o.layers=this.layers,this.add(o);let l=new ui(Ka,$a,t,e);l.layers=this.layers,this.add(l);let c=new ui(Ka,$a,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Oi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ol)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,f]=this.children,u=t.getRenderTarget(),h=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=x,t.setRenderTarget(i,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,f),t.setRenderTarget(u,h,d),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Hh=class extends ui{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},fp="\\[\\]\\.:\\/",ty=new RegExp("["+fp+"]","g"),dp="[^"+fp+"]",ey="[^"+fp.replace("\\.","")+"]",ny=/((?:WC+[\/:])*)/.source.replace("WC",dp),iy=/(WCOD+)?/.source.replace("WCOD",ey),sy=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",dp),ry=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",dp),ay=new RegExp("^"+ny+iy+sy+ry+"$"),oy=["material","materials","bones","map"],hh=["__proto__","constructor","prototype"],Pd=class{constructor(t,e,i){let s=i||Ze.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Ze=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(ty,"")}static parseTrackName(t){let e=ay.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);oy.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){$t("PropertyBinding: No target node found for track: "+this.path+".");return}if(hh.includes(i)||hh.includes(e.objectIndex)||hh.includes(s)||hh.includes(r)){ee("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){ee("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){ee("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){ee("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let f=0;f<t.length;f++)if(t[f].name===c){c=f;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){ee("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){ee("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){ee("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){ee("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;ee("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){ee("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){ee("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){ee("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ze.Composite=Pd;Ze.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ze.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ze.prototype.GetterByBindingType=[Ze.prototype._getValue_direct,Ze.prototype._getValue_array,Ze.prototype._getValue_arrayElement,Ze.prototype._getValue_toArray];Ze.prototype.SetterByBindingTypeAndVersioning=[[Ze.prototype._setValue_direct,Ze.prototype._setValue_direct_setNeedsUpdate,Ze.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ze.prototype._setValue_array,Ze.prototype._setValue_array_setNeedsUpdate,Ze.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ze.prototype._setValue_arrayElement,Ze.prototype._setValue_arrayElement_setNeedsUpdate,Ze.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ze.prototype._setValue_fromArray,Ze.prototype._setValue_fromArray_setNeedsUpdate,Ze.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];x3=new Float32Array(1),yp=class yp{constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};yp.prototype.isMatrix2=!0;Id=yp;typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?$t("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188")});function Jg(){let n=null,t=!1,e=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function hy(n){let t=new WeakMap;function e(l,c){let f=l.array,u=l.usage,h=f.byteLength,d=n.createBuffer();n.bindBuffer(c,d),n.bufferData(c,f,u),l.onUploadCallback();let g;if(f instanceof Float32Array)g=n.FLOAT;else if(typeof Float16Array<"u"&&f instanceof Float16Array)g=n.HALF_FLOAT;else if(f instanceof Uint16Array)g=n.UNSIGNED_SHORT;else if(f instanceof Int16Array)g=n.SHORT;else if(f instanceof Uint32Array)g=n.UNSIGNED_INT;else if(f instanceof Int32Array)g=n.INT;else if(f instanceof Int8Array)g=n.BYTE;else if(f instanceof Uint8Array)g=n.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)g=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:d,type:g,bytesPerElement:f.BYTES_PER_ELEMENT,version:l.version,size:h}}function i(l,c,f){let u=c.array,h=c.updateRanges;if(n.bindBuffer(f,l),h.length===0)n.bufferSubData(f,0,u);else{h.sort(s);let d=0;for(let g=1;g<h.length;g++){let x=h[d],m=h[g];m.start<=x.start+x.count+1?x.count=Math.max(x.count,m.start+m.count-x.start):(++d,h[d]=m)}h.length=d+1;for(let g=0,x=h.length;g<x;g++){let m=h[g];n.bufferSubData(f,m.start*u.BYTES_PER_ELEMENT,u,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(n.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=t.get(l);(!u||u.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let f=t.get(l);if(f===void 0)t.set(l,e(l,c));else if(f.version<l.version){if(f.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(f.buffer,l,c),f.version=l.version}}return{get:r,remove:a,update:o}}function Iu(n,t,e){return new Bl(n,{minFilter:Bi,generateMipmaps:t,type:ss,colorSpace:ia,depthBuffer:e})}function fo(n,t,e){return new re({name:n,uniforms:t,vertexShader:ye.cube_vert,fragmentShader:e,side:en,blending:oa,depthTest:!1,depthWrite:!1})}function Pg(n){return fo(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Ig(n){return fo(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}function X2(){return fo("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}function K2(n,t,e,i,s,r){let a=new Vt(0),o=s===!0?0:1,l,c,f=null,u=0,h=null,d=new WeakMap,g=null;function x(E){let _=E.isScene===!0?E.background:null;if(_&&_.isTexture){let v=_.mapping;(v===$s||v===Cr||v===Rl||v===Cl)&&E.backgroundBlurriness>0&&_.isPMREMTexture===!1?_=m(E):_=t.get(_)}return _}function m(E){let _=E.background,v=d.get(E);v===void 0&&(v={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){v.texture.removeEventListener("dispose",v.onTextureDispose),v.texture=null,v.renderTarget.dispose(),v.renderTarget=null}},d.set(E,v));let M=E.backgroundBlurriness;if(v.texture!==_||v.version!==_.pmremVersion||v.blurriness!==M){let C=_.image;if(!(C&&(_.isCubeTexture===!0?C.length===6&&C.includes(void 0)===!1:C.height>0)))return null;g===null&&(g=new Sp(n)),v.renderTarget=g.fromTexture(_,M,v.renderTarget),v.texture!==_&&(v.texture!==null&&v.texture.removeEventListener("dispose",v.onTextureDispose),_.addEventListener("dispose",v.onTextureDispose),v.texture=_),v.version=_.pmremVersion,v.blurriness=M}return v.renderTarget.texture}function p(E){let _=!1,v=x(E);v===null?S(a,o):v&&v.isColor&&(S(v,1),_=!0);let M=n.xr.getEnvironmentBlendMode();M==="additive"?e.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||_)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function y(E,_){let v=x(_);v&&v.isCubeTexture?(c===void 0&&(c=new Zt(new so(1,1,1),new re({name:"BackgroundCubeMaterial",uniforms:ca(Is.backgroundCube.uniforms),vertexShader:Is.backgroundCube.vertexShader,fragmentShader:Is.backgroundCube.fragmentShader,side:en,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,C,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Y2.makeRotationFromEuler(_.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(jg),c.material.toneMapped=be.getTransfer(v.colorSpace)!==Be,(f!==v||u!==v.version||h!==n.toneMapping)&&(c.material.needsUpdate=!0,f=v,u=v.version,h=n.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new Zt(new In(2,2),new re({name:"BackgroundMaterial",uniforms:ca(Is.background.uniforms),vertexShader:Is.background.vertexShader,fragmentShader:Is.background.fragmentShader,side:As,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=be.getTransfer(v.colorSpace)!==Be,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(f!==v||u!==v.version||h!==n.toneMapping)&&(l.material.needsUpdate=!0,f=v,u=v.version,h=n.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null))}function S(E,_){E.getRGB(Ru,up(n)),e.buffers.color.setClear(Ru.r,Ru.g,Ru.b,_,r)}function T(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return a},setClearColor:function(E,_=1){a.set(E),o=_,S(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(E){o=E,S(a,o)},render:p,addToRenderList:y,dispose:T}}function $2(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=h(null),r=s,a=!1;function o(I,N,L,F,q){let K=!1,V=u(I,F,L,N);r!==V&&(r=V,c(r.object)),K=d(I,F,L,q),K&&g(I,F,L,q),q!==null&&t.update(q,n.ELEMENT_ARRAY_BUFFER),(K||a)&&(a=!1,T(I,N,L,F),q!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(q).buffer))}function l(){return n.createVertexArray()}function c(I){return n.bindVertexArray(I)}function f(I){return n.deleteVertexArray(I)}function u(I,N,L,F){let q=F.wireframe===!0,K=i[N.id];K===void 0&&(K={},i[N.id]=K);let V=I.isInstancedMesh===!0?I.id:0,nt=K[V];nt===void 0&&(nt={},K[V]=nt);let Y=nt[L.id];Y===void 0&&(Y={},nt[L.id]=Y);let st=Y[q];return st===void 0&&(st=h(l()),Y[q]=st),st}function h(I){let N=[],L=[],F=[];for(let q=0;q<e;q++)N[q]=0,L[q]=0,F[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:L,attributeDivisors:F,object:I,attributes:{},index:null}}function d(I,N,L,F){let q=r.attributes,K=N.attributes,V=0,nt=L.getAttributes();for(let Y in nt)if(nt[Y].location>=0){let At=q[Y],Lt=K[Y];if(Lt===void 0&&(Y==="instanceMatrix"&&I.instanceMatrix&&(Lt=I.instanceMatrix),Y==="instanceColor"&&I.instanceColor&&(Lt=I.instanceColor)),At===void 0||At.attribute!==Lt||Lt&&At.data!==Lt.data)return!0;V++}return r.attributesNum!==V||r.index!==F}function g(I,N,L,F){let q={},K=N.attributes,V=0,nt=L.getAttributes();for(let Y in nt)if(nt[Y].location>=0){let At=K[Y];At===void 0&&(Y==="instanceMatrix"&&I.instanceMatrix&&(At=I.instanceMatrix),Y==="instanceColor"&&I.instanceColor&&(At=I.instanceColor));let Lt={};Lt.attribute=At,At&&At.data&&(Lt.data=At.data),q[Y]=Lt,V++}r.attributes=q,r.attributesNum=V,r.index=F}function x(){let I=r.newAttributes;for(let N=0,L=I.length;N<L;N++)I[N]=0}function m(I){p(I,0)}function p(I,N){let L=r.newAttributes,F=r.enabledAttributes,q=r.attributeDivisors;L[I]=1,F[I]===0&&(n.enableVertexAttribArray(I),F[I]=1),q[I]!==N&&(n.vertexAttribDivisor(I,N),q[I]=N)}function y(){let I=r.newAttributes,N=r.enabledAttributes;for(let L=0,F=N.length;L<F;L++)N[L]!==I[L]&&(n.disableVertexAttribArray(L),N[L]=0)}function S(I,N,L,F,q,K,V){V===!0?n.vertexAttribIPointer(I,N,L,q,K):n.vertexAttribPointer(I,N,L,F,q,K)}function T(I,N,L,F){x();let q=F.attributes,K=L.getAttributes(),V=N.defaultAttributeValues;for(let nt in K){let Y=K[nt];if(Y.location>=0){let st=q[nt];if(st===void 0&&(nt==="instanceMatrix"&&I.instanceMatrix&&(st=I.instanceMatrix),nt==="instanceColor"&&I.instanceColor&&(st=I.instanceColor)),st!==void 0){let At=st.normalized,Lt=st.itemSize,ue=t.get(st);if(ue===void 0)continue;let tt=ue.buffer,_t=ue.type,Dt=ue.bytesPerElement,Gt=_t===n.INT||_t===n.UNSIGNED_INT||st.gpuType===qh;if(st.isInterleavedBufferAttribute){let St=st.data,ae=St.isInterleavedBuffer===!0?St.stride:St.itemSize,dn=st.offset;if(St.isInstancedInterleavedBuffer||St.isInstancedBufferAttribute){for(let Yt=0;Yt<Y.locationSize;Yt++)p(Y.location+Yt,St.meshPerAttribute);I.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=St.meshPerAttribute*St.count)}else for(let Yt=0;Yt<Y.locationSize;Yt++)m(Y.location+Yt);n.bindBuffer(n.ARRAY_BUFFER,tt);for(let Yt=0;Yt<Y.locationSize;Yt++)S(Y.location+Yt,Lt/Y.locationSize,_t,At,ae*Dt,(dn+Lt/Y.locationSize*Yt)*Dt,Gt)}else{if(st.isInstancedBufferAttribute){for(let St=0;St<Y.locationSize;St++)p(Y.location+St,st.meshPerAttribute);I.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=st.meshPerAttribute*st.count)}else for(let St=0;St<Y.locationSize;St++)m(Y.location+St);n.bindBuffer(n.ARRAY_BUFFER,tt);for(let St=0;St<Y.locationSize;St++)S(Y.location+St,Lt/Y.locationSize,_t,At,Lt*Dt,Lt/Y.locationSize*St*Dt,Gt)}}else if(V!==void 0){let At=V[nt];if(At!==void 0)switch(At.length){case 2:n.vertexAttrib2fv(Y.location,At);break;case 3:n.vertexAttrib3fv(Y.location,At);break;case 4:n.vertexAttrib4fv(Y.location,At);break;default:n.vertexAttrib1fv(Y.location,At)}}}}y()}function E(){C();for(let I in i){let N=i[I];for(let L in N){let F=N[L];for(let q in F){let K=F[q];for(let V in K)f(K[V].object),delete K[V];delete F[q]}}delete i[I]}}function _(I){if(i[I.id]===void 0)return;let N=i[I.id];for(let L in N){let F=N[L];for(let q in F){let K=F[q];for(let V in K)f(K[V].object),delete K[V];delete F[q]}}delete i[I.id]}function v(I){for(let N in i){let L=i[N];for(let F in L){let q=L[F];if(q[I.id]===void 0)continue;let K=q[I.id];for(let V in K)f(K[V].object),delete K[V];delete q[I.id]}}}function M(I){for(let N in i){let L=i[N],F=I.isInstancedMesh===!0?I.id:0,q=L[F];if(q!==void 0){for(let K in q){let V=q[K];for(let nt in V)f(V[nt].object),delete V[nt];delete q[K]}delete L[F],Object.keys(L).length===0&&delete i[N]}}}function C(){R(),a=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:C,resetDefaultState:R,dispose:E,releaseStatesOfGeometry:_,releaseStatesOfObject:M,releaseStatesOfProgram:v,initAttributes:x,enableAttribute:m,disableUnusedAttributes:y}}function Z2(n,t,e){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function a(l,c,f){f!==0&&(n.drawArraysInstanced(i,l,c,f),e.update(c,i,f))}function o(l,c,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,f);let h=0;for(let d=0;d<f;d++)h+=c[d];e.update(h,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function J2(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let v=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(v){return!(v!==zi&&i.convert(v)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(v){let M=v===ss&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(v!==Ti&&v!==Ei&&!M&&i.convert(v)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",f=l(c);f!==c&&($t("WebGLRenderer:",c,"not supported, using",f,"instead."),c=f);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),h=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&$t("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&$t("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),S=n.getParameter(n.MAX_VARYING_VECTORS),T=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),E=n.getParameter(n.MAX_SAMPLES),_=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:y,maxVaryings:S,maxFragmentUniforms:T,maxSamples:E,samples:_}}function j2(n){let t=this,e=null,i=0,s=!1,r=!1,a=new es,o=new oe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,h){let d=u.length!==0||h||i!==0||s;return s=h,i=u.length,d},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,h){e=f(u,h,0)},this.setState=function(u,h,d){let g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,p=n.get(u);if(!s||g===null||g.length===0||r&&!m)r?f(null):c();else{let y=r?0:i,S=y*4,T=p.clippingState||null;l.value=T,T=f(g,h,S,d);for(let E=0;E!==S;++E)T[E]=e[E];p.clippingState=T,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function f(u,h,d,g){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let p=d+x*4,y=h.matrixWorldInverse;o.getNormalMatrix(y),(m===null||m.length<p)&&(m=new Float32Array(p));for(let S=0,T=d;S!==x;++S,T+=4)a.copy(u[S]).applyMatrix4(y,o),a.normal.toArray(m,T),m[T+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function sM(){return fo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Qg}u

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
	`)}function rM(){return fo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:tv}},`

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
	`)}function aM(){return fo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${tM}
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
	`)}function oM(n){let t=new WeakMap,e=new WeakMap,i=null;function s(h,d=!1){return h==null?null:d?a(h):r(h)}function r(h){if(h&&h.isTexture){let d=h.mapping;if(d===Rl||d===Cl)if(t.has(h)){let g=t.get(h).texture;return o(g,h.mapping)}else{let g=h.image;if(g&&g.height>0){let x=new Bl(g.height);return x.fromEquirectangularTexture(n,h),t.set(h,x),h.addEventListener("dispose",c),o(x.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let d=h.mapping,g=d===Rl||d===Cl,x=d===$s||d===Cr;if(g||x){let m=e.get(h),p=m!==void 0?m.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==p)return i===null&&(i=new Lu(n)),m=g?i.fromEquirectangular(h,m):i.fromCubemap(h,m),m.texture.pmremVersion=h.pmremVersion,e.set(h,m),m.texture;if(m!==void 0)return m.texture;{let y=h.image;return g&&y&&y.height>0||x&&y&&l(y)?(i===null&&(i=new Lu(n)),m=g?i.fromEquirectangular(h):i.fromCubemap(h),m.texture.pmremVersion=h.pmremVersion,e.set(h,m),h.addEventListener("dispose",f),m.texture):null}}}return h}function o(h,d){return d===Rl?h.mapping=$s:d===Cl&&(h.mapping=Cr),h}function l(h){let d=0,g=6;for(let x=0;x<g;x++)h[x]!==void 0&&d++;return d===g}function c(h){let d=h.target;d.removeEventListener("dispose",c);let g=t.get(d);g!==void 0&&(t.delete(d),g.dispose())}function f(h){let d=h.target;d.removeEventListener("dispose",f);let g=e.get(d);g!==void 0&&(e.delete(d),g.dispose())}function u(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:u}}function lM(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&bs("WebGLRenderer: "+i+" extension not supported."),s}}}function cM(n,t,e,i){let s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){l(g.target)}function l(g){g.index!==null&&t.remove(g.index);for(let m in g.attributes)t.remove(g.attributes[m]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);let x=r.get(g);x&&(t.remove(x),r.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function c(g,x){return s[x.id]!==void 0||(x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),a.register(x,x.id,x),e.memory.geometries++),x}function f(g){let x=g.attributes;for(let m in x)t.update(x[m],n.ARRAY_BUFFER)}function u(g){let x=g.index,m=g.attributes.position,p=0;if(m===void 0)return;let y=x!==null?x.count:m.count-1,S=m.count>=65535?fl:ul,T=new S(Math.ceil(y/3)*6,1),E=T.array;if(x!==null){let v=x.array;p=x.version;for(let M=0,C=0;M<y;M+=3){let R=v[M+0],I=v[M+1],N=v[M+2];E[C++]=R,E[C++]=I,E[C++]=I,E[C++]=N,E[C++]=N,E[C++]=R}}else{p=m.version;for(let v=0,M=0;v<y;v+=3){let C=v+0,R=v+1,I=v+2;E[M++]=C,E[M++]=R,E[M++]=R,E[M++]=I,E[M++]=I,E[M++]=C}}T.version=p;let _=r.get(g);_&&t.remove(_),r.set(g,T)}function h(g){let x=r.get(g);if(x){let m=g.index;m!==null&&x.version<m.version&&u(g)}else u(g);return r.get(g)}function d(){for(let g in s){let x=s[g].deref();x!==void 0&&l(x)}}return{get:c,update:f,getWireframeAttribute:h,dispose:d}}function hM(n,t,e){let i;function s(u){i=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,h){n.drawElements(i,h,r,u*a),e.update(h,i,1)}function c(u,h,d){d!==0&&(n.drawElementsInstanced(i,h,r,u*a,d),e.update(h,i,d))}function f(u,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,r,u,0,d);let x=0;for(let m=0;m<d;m++)x+=h[m];e.update(x,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=f}function uM(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:ee("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function fM(n,t,e){let i=new WeakMap,s=new Se;function r(a,o,l){let c=a.morphTargetInfluences,f=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=f!==void 0?f.length:0,h=i.get(o);if(h===void 0||h.count!==u){let C=function(){v.dispose(),i.delete(o),o.removeEventListener("dispose",C)};h!==void 0&&h.texture.dispose();let d=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],S=0;d===!0&&(S=1),g===!0&&(S=2),x===!0&&(S=3);let T=o.attributes.position.count*S,E=1;T>t.maxTextureSize&&(E=Math.ceil(T/t.maxTextureSize),T=t.maxTextureSize);let _=new Float32Array(T*E*4*u),v=new ll(_,T,E,u);v.type=Ei,v.needsUpdate=!0;let M=S*4;for(let R=0;R<u;R++){let I=m[R],N=p[R],L=y[R],F=T*E*4*R;for(let q=0;q<I.count;q++){let K=q*M;d===!0&&(s.fromBufferAttribute(I,q),_[F+K+0]=s.x,_[F+K+1]=s.y,_[F+K+2]=s.z,_[F+K+3]=0),g===!0&&(s.fromBufferAttribute(N,q),_[F+K+4]=s.x,_[F+K+5]=s.y,_[F+K+6]=s.z,_[F+K+7]=0),x===!0&&(s.fromBufferAttribute(L,q),_[F+K+8]=s.x,_[F+K+9]=s.y,_[F+K+10]=s.z,_[F+K+11]=L.itemSize===4?s.w:1)}}h={count:u,texture:v,size:new de(T,E)},i.set(o,h),o.addEventListener("dispose",C)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];let g=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",h.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:r}}function dM(n,t,e,i,s){let r=new WeakMap;function a(c){let f=s.render.frame,u=c.geometry,h=t.get(c,u);if(r.get(h)!==f&&(t.update(h),r.set(h,f)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==f&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,f))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==f&&(d.update(),r.set(d,f))}return h}function o(){r=new WeakMap}function l(c){let f=c.target;f.removeEventListener("dispose",l),i.releaseStatesOfObject(f),e.remove(f.instanceMatrix),f.instanceColor!==null&&e.remove(f.instanceColor)}return{update:a,dispose:o}}function mM(n,t,e,i,s,r){let a=new Vn(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,f=new qe;f.setAttribute("position",new kn([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute("uv",new kn([0,2,0,0,2,0],2));let u=new Rh({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new Zt(f,u),d=new Er(-1,1,1,-1,0,1),g=null,x=null,m=!1,p,y=null,S=[],T=!1,E=performance.now();this.setSize=function(_,v){a.setSize(_,v),o!==null&&o.setSize(_,v),l!==null&&l.setSize(_,v);for(let M=0;M<S.length;M++){let C=S[M];C.setSize&&C.setSize(_,v)}},this.setEffects=function(_){S=_,T=S.length>0&&S[0].isRenderPass===!0;let v=a.width,M=a.height;S.length>0&&o===null&&(o=new Vn(v,M,{type:ss,depthBuffer:!1,stencilBuffer:!1}),l=new Vn(v,M,{type:ss,depthBuffer:!1,stencilBuffer:!1}));let C=s===!0&&S.some(R=>R.needsDepthTexture===!0);C!==(a.depthTexture!==null)&&(C===!0&&c===null&&(c=new Ys(v,M),r===!0&&(c.format=Cs,c.type=la)),a.dispose(),a.depthTexture=C?c:null,a.resolveDepthBuffer=C,a.storeMultisampledDepthBuffer=C);for(let R=0;R<S.length;R++){let I=S[R];I.setSize&&I.setSize(v,M),C&&I.needsDepthTexture===!0&&I.setDepthTexture&&I.setDepthTexture(c)}},this.begin=function(_,v){if(m||_.toneMapping===Rs&&S.length===0)return!1;if(y=v,v!==null){let M=v.width,C=v.height;(a.width!==M||a.height!==C)&&this.setSize(M,C)}return T===!1&&_.setRenderTarget(a),p=_.toneMapping,_.toneMapping=Rs,!0},this.hasRenderPass=function(){return T},this.end=function(_){_.toneMapping=p,m=!0;let v=performance.now(),M=(v-E)/1e3;E=v;let C=a,R=o;for(let I=0;I<S.length;I++){let N=S[I];N.enabled!==!1&&(N.render(_,R,C,M),N.needsSwap!==!1&&(C=R,R=R===o?l:o))}if(g!==_.outputColorSpace||x!==_.toneMapping){g=_.outputColorSpace,x=_.toneMapping,u.defines={},be.getTransfer(g)===Be&&(u.defines.SRGB_TRANSFER="");let I=pM[x];I&&(u.defines[I]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=C.texture,_.setRenderTarget(y),_.render(h,d),y=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),f.dispose(),u.dispose()}}function po(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=Ug[s];if(r===void 0&&(r=new Float32Array(s),Ug[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function Ln(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Dn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Uu(n,t){let e=Ng[t];e===void 0&&(e=new Int32Array(t),Ng[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function gM(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function vM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ln(e,t))return;n.uniform2fv(this.addr,t),Dn(e,t)}}function xM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ln(e,t))return;n.uniform3fv(this.addr,t),Dn(e,t)}}function yM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ln(e,t))return;n.uniform4fv(this.addr,t),Dn(e,t)}}function _M(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ln(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Dn(e,t)}else{if(Ln(e,i))return;Bg.set(i),n.uniformMatrix2fv(this.addr,!1,Bg),Dn(e,i)}}function MM(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ln(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Dn(e,t)}else{if(Ln(e,i))return;Og.set(i),n.uniformMatrix3fv(this.addr,!1,Og),Dn(e,i)}}function bM(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ln(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Dn(e,t)}else{if(Ln(e,i))return;Fg.set(i),n.uniformMatrix4fv(this.addr,!1,Fg),Dn(e,i)}}function SM(n,t){let e=this.cache;t=Number(t),e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function wM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ln(e,t))return;n.uniform2iv(this.addr,t),Dn(e,t)}}function TM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ln(e,t))return;n.uniform3iv(this.addr,t),Dn(e,t)}}function EM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ln(e,t))return;n.uniform4iv(this.addr,t),Dn(e,t)}}function AM(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function RM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ln(e,t))return;n.uniform2uiv(this.addr,t),Dn(e,t)}}function CM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ln(e,t))return;n.uniform3uiv(this.addr,t),Dn(e,t)}}function PM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ln(e,t))return;n.uniform4uiv(this.addr,t),Dn(e,t)}}function Nu(n){return n.version===0&&(n.compareFunction=ap,n.needsUpdate=!0),n}function IM(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Nu(nv):r=ev,e.setTexture2D(t||r,s)}function LM(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||rv,s)}function DM(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Nu(iv):r=av,e.setTextureCube(t||r,s)}function UM(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||sv,s)}function NM(n){switch(n){case 5126:return gM;case 35664:return vM;case 35665:return xM;case 35666:return yM;case 35674:return _M;case 35675:return MM;case 35676:return bM;case 5124:case 35670:return SM;case 35667:case 35671:return wM;case 35668:case 35672:return TM;case 35669:case 35673:return EM;case 5125:return AM;case 36294:return RM;case 36295:return CM;case 36296:return PM;case 35678:case 36198:case 36298:case 36306:case 35682:return IM;case 35679:case 36299:case 36307:return LM;case 35680:case 36300:case 36308:case 36293:return DM;case 36289:case 36303:case 36311:case 36292:return UM}}function FM(n,t){n.uniform1fv(this.addr,t)}function OM(n,t){let e=po(t,this.size,2);n.uniform2fv(this.addr,e)}function BM(n,t){let e=po(t,this.size,3);n.uniform3fv(this.addr,e)}function zM(n,t){let e=po(t,this.size,4);n.uniform4fv(this.addr,e)}function kM(n,t){let e=po(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function HM(n,t){let e=po(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function VM(n,t){let e=po(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function GM(n,t){n.uniform1iv(this.addr,t)}function WM(n,t){n.uniform2iv(this.addr,t)}function qM(n,t){n.uniform3iv(this.addr,t)}function XM(n,t){n.uniform4iv(this.addr,t)}function YM(n,t){n.uniform1uiv(this.addr,t)}function KM(n,t){n.uniform2uiv(this.addr,t)}function $M(n,t){n.uniform3uiv(this.addr,t)}function ZM(n,t){n.uniform4uiv(this.addr,t)}function JM(n,t,e){let i=this.cache,s=t.length,r=Uu(e,s);Ln(i,r)||(n.uniform1iv(this.addr,r),Dn(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=Nu(nv):a=ev;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function jM(n,t,e){let i=this.cache,s=t.length,r=Uu(e,s);Ln(i,r)||(n.uniform1iv(this.addr,r),Dn(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||rv,r[a])}function QM(n,t,e){let i=this.cache,s=t.length,r=Uu(e,s);Ln(i,r)||(n.uniform1iv(this.addr,r),Dn(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=Nu(iv):a=av;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function tb(n,t,e){let i=this.cache,s=t.length,r=Uu(e,s);Ln(i,r)||(n.uniform1iv(this.addr,r),Dn(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||sv,r[a])}function eb(n){switch(n){case 5126:return FM;case 35664:return OM;case 35665:return BM;case 35666:return zM;case 35674:return kM;case 35675:return HM;case 35676:return VM;case 5124:case 35670:return GM;case 35667:case 35671:return WM;case 35668:case 35672:return qM;case 35669:case 35673:return XM;case 5125:return YM;case 36294:return KM;case 36295:return $M;case 36296:return ZM;case 35678:case 36198:case 36298:case 36306:case 35682:return JM;case 35679:case 36299:case 36307:return jM;case 35680:case 36300:case 36308:case 36293:return QM;case 36289:case 36303:case 36311:case 36292:return tb}}function zg(n,t){n.seq.push(t),n.map[t.id]=t}function nb(n,t,e){let i=n.name,s=i.length;for(Mp.lastIndex=0;;){let r=Mp.exec(i),a=Mp.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){zg(e,c===void 0?new wp(o,n,t):new Tp(o,n,t));break}else{let u=e.map[o];u===void 0&&(u=new Ep(o),zg(e,u)),e=u}}}function kg(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}function rb(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}function ab(n){be._getMatrix(Hg,be.workingColorSpace,n);let t=`mat3( ${Hg.elements.map(e=>e.toFixed(4))} )`;switch(be.getTransfer(n)){case al:return[t,"LinearTransferOETF"];case Be:return[t,"sRGBTransferOETF"];default:return $t("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Vg(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+rb(n.getShaderSource(t),o)}else return r}function ob(n,t){let e=ab(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}function cb(n,t){let e=lb[t];return e===void 0?($t("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function hb(){be.getLuminanceCoefficients(Cu);let n=Cu.x.toFixed(4),t=Cu.y.toFixed(4),e=Cu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ub(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ol).join(`
`)}function fb(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function db(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function Ol(n){return n!==""}function Gg(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Wg(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}function Ap(n){return n.replace(pb,mb)}function mb(n,t){let e=ye[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Ap(e)}function qg(n){return n.replace(gb,vb)}function vb(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Xg(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function yb(n){return xb[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}function Mb(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":_b[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}function Sb(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":bb[n.combine]||"ENVMAP_BLENDING_NONE"}function wb(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=yb(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",f=Mb(e),u=Sb(e),h=ub(e),d=fb(r),g=s.createProgram(),x,m,p=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Ol).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Ol).join(`
`),m.length>0&&(m+=`
`)):(x=[Xg(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+f:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ol).join(`
`),m=[Xg(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+f:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Rs?"#define TONE_MAPPING":"",e.toneMapping!==Rs?ye.tonemapping_pars_fragment:"",e.toneMapping!==Rs?cb("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ye.colorspace_pars_fragment,ob("linearToOutputTexel",e.outputColorSpace),hb(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ol).join(`
`)),a=Ap(a),a=Gg(a,e),a=Wg(a,e),o=Ap(o),o=Gg(o,e),o=Wg(o,e),a=qg(a),o=qg(o),e.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,x=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",e.glslVersion===lp?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===lp?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let y=p+x+a,S=p+m+o,T=kg(s,s.VERTEX_SHADER,y),E=kg(s,s.FRAGMENT_SHADER,S);s.attachShader(g,T),s.attachShader(g,E),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function _(R){if(n.debug.checkShaderErrors){let I=s.getProgramInfoLog(g)||"",N=s.getShaderInfoLog(T)||"",L=s.getShaderInfoLog(E)||"",F=I.trim(),q=N.trim(),K=L.trim(),V=!0,nt=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(V=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,g,T,E);else{let Y=Vg(s,T,"vertex"),st=Vg(s,E,"fragment");ee("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+F+`
`+Y+`
`+st)}else F!==""?$t("WebGLProgram: Program Info Log:",F):(q===""||K==="")&&(nt=!1);nt&&(R.diagnostics={runnable:V,programLog:F,vertexShader:{log:q,prefix:x},fragmentShader:{log:K,prefix:m}})}s.deleteShader(T),s.deleteShader(E),v=new uo(s,g),M=db(s,g)}let v;this.getUniforms=function(){return v===void 0&&_(this),v};let M;this.getAttributes=function(){return M===void 0&&_(this),M};let C=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(g,ib)),C},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=sb++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=T,this.fragmentShader=E,this}function Eb(n){return n===Pr||n===Ul||n===Nl}function Ab(n,t,e,i,s,r){let a=new cl,o=new Rp,l=new Set,c=[],f=new Map,u=i.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(v){return l.add(v),v===0?"uv":`uv${v}`}function g(v,M,C,R,I,N){let L=R.fog,F=I.geometry,q=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?R.environment:null,K=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,V=t.get(v.envMap||q,K),nt=h[v.type],Y=i.precision;v.precision!==null&&(Y=i.getMaxPrecision(v.precision),Y!==v.precision&&$t("WebGLProgram.getParameters:",v.precision,"not supported, using",Y,"instead."));let st=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,At=st!==void 0?st.length:0,Lt=0;F.morphAttributes.position!==void 0&&(Lt=1),F.morphAttributes.normal!==void 0&&(Lt=2),F.morphAttributes.color!==void 0&&(Lt=3);let ue,tt,_t,Dt;if(nt){let Tt=Is[nt];ue=Tt.vertexShader,tt=Tt.fragmentShader}else{ue=v.vertexShader,tt=v.fragmentShader;let Tt=o.getVertexShaderStage(v),ve=o.getFragmentShaderStage(v);o.update(v,Tt,ve),_t=Tt.id,Dt=ve.id}let Gt=n.getRenderTarget(),St=n.state.buffers.depth.getReversed(),ae=I.isInstancedMesh===!0,dn=I.isBatchedMesh===!0,Yt=!!v.map,De=!!v.matcap,Ge=!!V,Ee=Ge&&V.isPMREMTexture===!0,Kn=!!v.aoMap,pn=!!v.lightMap,Li=!!v.bumpMap&&v.wireframe===!1,je=!!v.normalMap,Ki=!!v.displacementMap,$n=!!v.emissiveMap,_i=!!v.metalnessMap,Di=!!v.roughnessMap,Ui=v.anisotropy>0,U=v.clearcoat>0,Ni=v.diffuseRoughness>0,Qe=v.dispersion>0,tn=v.retroreflectivity>0,gt=v.iridescence>0,Rn=v.sheen>0,Qt=v.transmission>0,ce=Ui&&!!v.anisotropyMap,A=U&&!!v.clearcoatMap,b=U&&!!v.clearcoatNormalMap,O=U&&!!v.clearcoatRoughnessMap,rt=Ni&&!!v.diffuseRoughnessMap,et=gt&&!!v.iridescenceMap,dt=gt&&!!v.iridescenceThicknessMap,vt=Rn&&!!v.sheenColorMap,j=Rn&&!!v.sheenRoughnessMap,Q=!!v.specularMap,mt=!!v.specularColorMap,Nt=!!v.specularIntensityMap,P=Qt&&!!v.transmissionMap,$=Qt&&!!v.thicknessMap,at=!!v.gradientMap,ct=!!v.alphaMap,Mt=v.alphaTest>0,wt=!!v.alphaHash,te=!!v.extensions,ot=Rs;v.toneMapped&&(Gt===null||Gt.isXRRenderTarget===!0)&&(ot=n.toneMapping);let me=Ee?V.isCompressedCubeTexture?V.image[0].mipmaps:V.mipmaps:null,kt={shaderID:nt,shaderType:v.type,shaderName:v.name,vertexShader:ue,fragmentShader:tt,defines:v.defines,customVertexShaderID:_t,customFragmentShaderID:Dt,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:Y,batching:dn,batchingColor:dn&&I._colorsTexture!==null,instancing:ae,instancingColor:ae&&I.instanceColor!==null,instancingMorph:ae&&I.morphTexture!==null,outputColorSpace:Gt===null?n.outputColorSpace:Gt.isXRRenderTarget===!0?Gt.texture.colorSpace:be.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Yt,matcap:De,envMap:Ge,envMapMode:Ge&&V.mapping,envMapPMREM:Ee,envMapMaxLod:Ee?me.length-1:null,envMapSize:Ee?me[0].width:null,aoMap:Kn,lightMap:pn,bumpMap:Li,normalMap:je,displacementMap:Ki,emissiveMap:$n,normalMapObjectSpace:je&&v.normalMapType===pg,normalMapTangentSpace:je&&v.normalMapType===Qd,packedNormalMap:je&&v.normalMapType===Qd&&Eb(v.normalMap.format),metalnessMap:_i,roughnessMap:Di,anisotropy:Ui,anisotropyMap:ce,clearcoat:U,clearcoatMap:A,clearcoatNormalMap:b,clearcoatRoughnessMap:O,diffuseRoughness:Ni,diffuseRoughnessMap:rt,dispersion:Qe,retroreflection:tn,iridescence:gt,iridescenceMap:et,iridescenceThicknessMap:dt,sheen:Rn,sheenColorMap:vt,sheenRoughnessMap:j,specularMap:Q,specularColorMap:mt,specularIntensityMap:Nt,transmission:Qt,transmissionMap:P,thicknessMap:$,gradientMap:at,opaque:v.transparent===!1&&v.blending===Rr&&v.alphaToCoverage===!1,alphaMap:ct,alphaTest:Mt,alphaHash:wt,combine:v.combine,mapUv:Yt&&d(v.map.channel),aoMapUv:Kn&&d(v.aoMap.channel),lightMapUv:pn&&d(v.lightMap.channel),bumpMapUv:Li&&d(v.bumpMap.channel),normalMapUv:je&&d(v.normalMap.channel),displacementMapUv:Ki&&d(v.displacementMap.channel),emissiveMapUv:$n&&d(v.emissiveMap.channel),metalnessMapUv:_i&&d(v.metalnessMap.channel),roughnessMapUv:Di&&d(v.roughnessMap.channel),anisotropyMapUv:ce&&d(v.anisotropyMap.channel),clearcoatMapUv:A&&d(v.clearcoatMap.channel),clearcoatNormalMapUv:b&&d(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:O&&d(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:rt&&d(v.diffuseRoughnessMap.channel),iridescenceMapUv:et&&d(v.iridescenceMap.channel),iridescenceThicknessMapUv:dt&&d(v.iridescenceThicknessMap.channel),sheenColorMapUv:vt&&d(v.sheenColorMap.channel),sheenRoughnessMapUv:j&&d(v.sheenRoughnessMap.channel),specularMapUv:Q&&d(v.specularMap.channel),specularColorMapUv:mt&&d(v.specularColorMap.channel),specularIntensityMapUv:Nt&&d(v.specularIntensityMap.channel),transmissionMapUv:P&&d(v.transmissionMap.channel),thicknessMapUv:$&&d(v.thicknessMap.channel),alphaMapUv:ct&&d(v.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(je||Ui),vertexNormals:!!F.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!F.attributes.uv&&(Yt||ct),fog:!!L,useFog:v.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||F.attributes.normal===void 0&&je===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:St,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:F.attributes.position!==void 0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:At,morphTextureStride:Lt,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbeGrids:N.filter(Tt=>Tt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:n.shadowMap.enabled&&C.length>0,shadowMapType:n.shadowMap.type,toneMapping:ot,decodeVideoTexture:Yt&&v.map.isVideoTexture===!0&&be.getTransfer(v.map.colorSpace)===Be,decodeVideoTextureEmissive:$n&&v.emissiveMap.isVideoTexture===!0&&be.getTransfer(v.emissiveMap.colorSpace)===Be,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Xe,flipSided:v.side===en,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:te&&v.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(te&&v.extensions.multiDraw===!0||dn)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return kt.vertexUv1s=l.has(1),kt.vertexUv2s=l.has(2),kt.vertexUv3s=l.has(3),l.clear(),kt}function x(v){let M=[];if(v.shaderID?M.push(v.shaderID):(M.push(v.customVertexShaderID),M.push(v.customFragmentShaderID)),v.defines!==void 0)for(let C in v.defines)M.push(C),M.push(v.defines[C]);return v.isRawShaderMaterial===!1&&(m(M,v),p(M,v)),M.push(v.customProgramCacheKey),M.join()}function m(v,M){v.push(M.precision),v.push(M.outputColorSpace),v.push(M.envMapMode),v.push(M.envMapPMREM),v.push(M.envMapMaxLod),v.push(M.envMapSize),v.push(M.mapUv),v.push(M.alphaMapUv),v.push(M.lightMapUv),v.push(M.aoMapUv),v.push(M.bumpMapUv),v.push(M.normalMapUv),v.push(M.displacementMapUv),v.push(M.emissiveMapUv),v.push(M.metalnessMapUv),v.push(M.roughnessMapUv),v.push(M.anisotropyMapUv),v.push(M.clearcoatMapUv),v.push(M.clearcoatNormalMapUv),v.push(M.clearcoatRoughnessMapUv),v.push(M.diffuseRoughnessMapUv),v.push(M.iridescenceMapUv),v.push(M.iridescenceThicknessMapUv),v.push(M.sheenColorMapUv),v.push(M.sheenRoughnessMapUv),v.push(M.specularMapUv),v.push(M.specularColorMapUv),v.push(M.specularIntensityMapUv),v.push(M.transmissionMapUv),v.push(M.thicknessMapUv),v.push(M.combine),v.push(M.fogExp2),v.push(M.sizeAttenuation),v.push(M.morphTargetsCount),v.push(M.numSunLights),v.push(M.numDirLights),v.push(M.numPointLights),v.push(M.numSpotLights),v.push(M.numSpotLightMaps),v.push(M.numHemiLights),v.push(M.numRectAreaLights),v.push(M.numSunLightShadows),v.push(M.numDirLightShadows),v.push(M.numPointLightShadows),v.push(M.numSpotLightShadows),v.push(M.numSpotLightShadowsWithMaps),v.push(M.numLightProbeGrids),v.push(M.shadowMapType),v.push(M.toneMapping),v.push(M.numClippingPlanes),v.push(M.numClipIntersection),v.push(M.depthPacking)}function p(v,M){a.disableAll(),M.instancing&&a.enable(0),M.instancingColor&&a.enable(1),M.instancingMorph&&a.enable(2),M.matcap&&a.enable(3),M.envMap&&a.enable(4),M.normalMapObjectSpace&&a.enable(5),M.normalMapTangentSpace&&a.enable(6),M.clearcoat&&a.enable(7),M.iridescence&&a.enable(8),M.alphaTest&&a.enable(9),M.vertexColors&&a.enable(10),M.vertexAlphas&&a.enable(11),M.vertexUv1s&&a.enable(12),M.vertexUv2s&&a.enable(13),M.vertexUv3s&&a.enable(14),M.vertexTangents&&a.enable(15),M.anisotropy&&a.enable(16),M.alphaHash&&a.enable(17),M.batching&&a.enable(18),M.dispersion&&a.enable(19),M.retroreflection&&a.enable(24),M.diffuseRoughness&&a.enable(25),M.batchingColor&&a.enable(20),M.gradientMap&&a.enable(21),M.packedNormalMap&&a.enable(22),M.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),M.numLightProbeGrids>0&&a.enable(22),M.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function y(v){let M=h[v.type],C;if(M){let R=Is[M];C=Ag.clone(R.uniforms)}else C=v.uniforms;return C}function S(v,M){let C=f.get(M);return C!==void 0?++C.usedTimes:(C=new wb(n,M,v,s),c.push(C),f.set(M,C)),C}function T(v){if(--v.usedTimes===0){let M=c.indexOf(v);c[M]=c[c.length-1],c.pop(),f.delete(v.cacheKey),v.destroy()}}function E(v){o.remove(v)}function _(){o.dispose()}return{getParameters:g,getProgramCacheKey:x,getUniforms:y,acquireProgram:S,releaseProgram:T,releaseShaderCache:E,programs:c,dispose:_}}function Rb(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function Cb(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function Yg(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Kg(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(h){let d=0;return h.isInstancedMesh&&(d+=2),h.isSkinnedMesh&&(d+=1),d}function o(h,d,g,x,m,p){let y=n[t];return y===void 0?(y={id:h.id,object:h,geometry:d,material:g,materialVariant:a(h),groupOrder:x,renderOrder:h.renderOrder,z:m,group:p},n[t]=y):(y.id=h.id,y.object=h,y.geometry=d,y.material=g,y.materialVariant=a(h),y.groupOrder=x,y.renderOrder=h.renderOrder,y.z=m,y.group=p),t++,y}function l(h,d,g,x,m,p,y){y.reversedDepth===!0&&(m=-m);let S=o(h,d,g,x,m,p);g.transmission>0?i.push(S):g.transparent===!0?s.push(S):e.push(S)}function c(h,d,g,x,m,p){let y=o(h,d,g,x,m,p);g.transmission>0?i.unshift(y):g.transparent===!0?s.unshift(y):e.unshift(y)}function f(h,d){e.length>1&&e.sort(h||Cb),i.length>1&&i.sort(d||Yg),s.length>1&&s.sort(d||Yg)}function u(){for(let h=t,d=n.length;h<d;h++){let g=n[h];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:u,sort:f}}function Pb(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new Kg,n.set(i,[a])):s>=r.length?(a=new Kg,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function Ib(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new W,color:new Vt};break;case"SpotLight":e={position:new W,direction:new W,color:new Vt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new W,color:new Vt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new W,skyColor:new Vt,groundColor:new Vt};break;case"RectAreaLight":e={color:new Vt,position:new W,halfWidth:new W,halfHeight:new W};break}return n[t.id]=e,e}}}function Lb(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}function Ub(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function Nb(n){let t=new Ib,e=Lb(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new W,r=new xe,a=new xe;function o(c){let f=0,u=0,h=0,d=0,g=0,x=0,m=0,p=0,y=0,S=0,T=0,E=0,_=0,v=0,M=0,C=0;c.sort(Ub);for(let I=0,N=c.length;I<N;I++){let L=c[I],F=L.color,q=L.intensity,K=L.distance,V=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===Pr?V=L.shadow.map.texture:V=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)f+=F.r*q,u+=F.g*q,h+=F.b*q;else if(L.isSunLight){let nt=t.get(L);if(nt.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let Y=L.shadow,st=e.get(L);st.shadowIntensity=Y.intensity,st.shadowBias=Y.bias,st.shadowNormalBias=Y.normalBias,st.shadowRadius=Y.radius,st.shadowMapSize.copy(Y.mapSize).multiply(Y.getFrameExtents()),i.sunShadow[g]=st,i.sunShadowMap[g]=V;let At=Y.getViewportCount();for(let Lt=0;Lt<At;Lt++)i.sunShadowMatrix[x+Lt]=Y.getMatrix(Lt),i.sunShadowCascade[x+Lt]=Y._cascadeData[Lt];x+=At,g++}i.sun[d]=nt,d++}else if(L.isDirectionalLight){let nt=t.get(L);if(nt.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let Y=L.shadow,st=e.get(L);st.shadowIntensity=Y.intensity,st.shadowBias=Y.bias,st.shadowNormalBias=Y.normalBias,st.shadowRadius=Y.radius,st.shadowMapSize=Y.mapSize,i.directionalShadow[m]=st,i.directionalShadowMap[m]=V,i.directionalShadowMatrix[m]=L.shadow.matrix,E++}i.directional[m]=nt,m++}else if(L.isSpotLight){let nt=t.get(L);nt.position.setFromMatrixPosition(L.matrixWorld),nt.color.copy(F).multiplyScalar(q),nt.distance=K,nt.coneCos=Math.cos(L.angle),nt.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),nt.decay=L.decay,i.spot[y]=nt;let Y=L.shadow;if(L.map&&(i.spotLightMap[M]=L.map,M++,Y.updateMatrices(L),L.castShadow&&C++),i.spotLightMatrix[y]=Y.matrix,L.castShadow){let st=e.get(L);st.shadowIntensity=Y.intensity,st.shadowBias=Y.bias,st.shadowNormalBias=Y.normalBias,st.shadowRadius=Y.radius,st.shadowMapSize=Y.mapSize,i.spotShadow[y]=st,i.spotShadowMap[y]=V,v++}y++}else if(L.isRectAreaLight){let nt=t.get(L);nt.color.copy(F).multiplyScalar(q),nt.halfWidth.set(L.width*.5,0,0),nt.halfHeight.set(0,L.height*.5,0),i.rectArea[S]=nt,S++}else if(L.isPointLight){let nt=t.get(L);if(nt.color.copy(L.color).multiplyScalar(L.intensity),nt.distance=L.distance,nt.decay=L.decay,L.castShadow){let Y=L.shadow,st=e.get(L);st.shadowIntensity=Y.intensity,st.shadowBias=Y.bias,st.shadowNormalBias=Y.normalBias,st.shadowRadius=Y.radius,st.shadowMapSize=Y.mapSize,st.shadowCameraNear=Y.camera.near,st.shadowCameraFar=Y.camera.far,i.pointShadow[p]=st,i.pointShadowMap[p]=V,i.pointShadowMatrix[p]=L.shadow.matrix,_++}i.point[p]=nt,p++}else if(L.isHemisphereLight){let nt=t.get(L);nt.skyColor.copy(L.color).multiplyScalar(q),nt.groundColor.copy(L.groundColor).multiplyScalar(q),i.hemi[T]=nt,T++}}S>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Et.LTC_FLOAT_1,i.rectAreaLTC2=Et.LTC_FLOAT_2):(i.rectAreaLTC1=Et.LTC_HALF_1,i.rectAreaLTC2=Et.LTC_HALF_2)),i.ambient[0]=f,i.ambient[1]=u,i.ambient[2]=h;let R=i.hash;(R.sunLength!==d||R.directionalLength!==m||R.pointLength!==p||R.spotLength!==y||R.rectAreaLength!==S||R.hemiLength!==T||R.numSunShadows!==g||R.numDirectionalShadows!==E||R.numPointShadows!==_||R.numSpotShadows!==v||R.numSpotMaps!==M)&&(i.sun.length=d,i.directional.length=m,i.spot.length=y,i.rectArea.length=S,i.point.length=p,i.hemi.length=T,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.directionalShadowMatrix.length=E,i.pointShadow.length=_,i.pointShadowMap.length=_,i.pointShadowMatrix.length=_,i.spotShadow.length=v,i.spotShadowMap.length=v,i.spotLightMatrix.length=v+M-C,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=C,R.sunLength=d,R.directionalLength=m,R.pointLength=p,R.spotLength=y,R.rectAreaLength=S,R.hemiLength=T,R.numSunShadows=g,R.numDirectionalShadows=E,R.numPointShadows=_,R.numSpotShadows=v,R.numSpotMaps=M,i.version=Db++)}function l(c,f){let u=0,h=0,d=0,g=0,x=0,m=0,p=f.matrixWorldInverse;for(let y=0,S=c.length;y<S;y++){let T=c[y];if(T.isSunLight){let E=i.sun[u];E.direction.setFromMatrixPosition(T.matrixWorld),E.direction.transformDirection(p),u++}else if(T.isDirectionalLight){let E=i.directional[h];E.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(p),h++}else if(T.isSpotLight){let E=i.spot[g];E.position.setFromMatrixPosition(T.matrixWorld),E.position.applyMatrix4(p),E.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(p),g++}else if(T.isRectAreaLight){let E=i.rectArea[x];E.position.setFromMatrixPosition(T.matrixWorld),E.position.applyMatrix4(p),a.identity(),r.copy(T.matrixWorld),r.premultiply(p),a.extractRotation(r),E.halfWidth.set(T.width*.5,0,0),E.halfHeight.set(0,T.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),x++}else if(T.isPointLight){let E=i.point[d];E.position.setFromMatrixPosition(T.matrixWorld),E.position.applyMatrix4(p),d++}else if(T.isHemisphereLight){let E=i.hemi[m];E.direction.setFromMatrixPosition(T.matrixWorld),E.direction.transformDirection(p),m++}}}return{setup:o,setupView:l,state:i}}function $g(n){let t=new Nb(n),e=[],i=[],s=[];function r(u){f.camera=u,e.length=0,i.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):e.push(u)}function o(u){i.push(u)}function l(){t.setup(e),s.sort((u,h)=>u.priority-h.priority||u.id-h.id)}function c(u){t.setupView(e,u)}let f={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:f,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Fb(n){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new $g(n),t.set(s,[o])):r>=a.length?(o=new $g(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}function Hb(n,t,e){let i=new ra,s=new de,r=new de,a=new Se,o=new Ch,l=new Ph,c={},f=e.maxTextureSize,u={[As]:en,[en]:As,[Xe]:Xe},h=new re({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new de},radius:{value:4}},vertexShader:Ob,fragmentShader:Bb}),d=h.clone();d.defines.HORIZONTAL_PASS=1;let g=new qe;g.setAttribute("position",new Ie(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Zt(g,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Tl;let p=this.type;this.render=function(_,v,M){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||_.length===0)return;this.type===X0&&($t("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Tl);let C=n.getRenderTarget(),R=n.getActiveCubeFace(),I=n.getActiveMipmapLevel(),N=n.state;N.setBlending(oa),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let L=p!==this.type;L&&v.traverse(function(F){F.material&&(Array.isArray(F.material)?F.material.forEach(q=>q.needsUpdate=!0):F.material.needsUpdate=!0)});for(let F=0,q=_.length;F<q;F++){let K=_[F],V=K.shadow;if(V===void 0){$t("WebGLShadowMap:",K,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);let nt=V.getFrameExtents();s.multiply(nt),r.copy(V.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/nt.x),s.x=r.x*nt.x,V.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/nt.y),s.y=r.y*nt.y,V.mapSize.y=r.y));let Y=n.state.buffers.depth.getReversed();if(V.camera._reversedDepth=Y,V.map===null||L===!0){if(V.map!==null&&(V.map.depthTexture!==null&&(V.map.depthTexture.dispose(),V.map.depthTexture=null),V.map.dispose()),this.type===oo){if(K.isPointLight){$t("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}V.map=new Vn(s.x,s.y,{format:Pr,type:ss,minFilter:Zn,magFilter:Zn,generateMipmaps:!1}),V.map.texture.name=K.name+".shadowMap",V.map.depthTexture=new Ys(s.x,s.y,Ei),V.map.depthTexture.name=K.name+".shadowMapDepth",V.map.depthTexture.format=Ss,V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=rn,V.map.depthTexture.magFilter=rn}else K.isPointLight?(V.map=new Bl(s.x),V.map.depthTexture=new yl(s.x,is)):(V.map=new Vn(s.x,s.y),V.map.depthTexture=new Ys(s.x,s.y,is)),V.map.depthTexture.name=K.name+".shadowMap",V.map.depthTexture.format=Ss,this.type===Tl?(V.map.depthTexture.compareFunction=Y?rp:sp,V.map.depthTexture.minFilter=Zn,V.map.depthTexture.magFilter=Zn):(V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=rn,V.map.depthTexture.magFilter=rn);V.camera.updateProjectionMatrix()}V.map.isWebGLCubeRenderTarget!==!0&&(V.map.width!==s.x||V.map.height!==s.y)&&V.map.setSize(s.x,s.y);let st=V.map.isWebGLCubeRenderTarget?6:V.getViewportCount();K.isPointLight!==!0&&V.updateMatrices(K,M);let At=(V.camera.layers.mask&4294967294)!==0?V.camera.layers:M.layers;for(let Lt=0;Lt<st;Lt++){let ue=V.getCamera(Lt);if(K.isPointLight){let tt=V.camera,_t=V.matrix,Dt=K.distance||tt.far;Dt!==tt.far&&(tt.far=Dt,tt.updateProjectionMatrix()),Fl.setFromMatrixPosition(K.matrixWorld),tt.position.copy(Fl),bp.copy(tt.position),bp.add(zb[Lt]),tt.up.copy(kb[Lt]),tt.lookAt(bp),tt.updateMatrixWorld(),_t.makeTranslation(-Fl.x,-Fl.y,-Fl.z),Zg.multiplyMatrices(tt.projectionMatrix,tt.matrixWorldInverse),V._frustum.setFromProjectionMatrix(Zg,tt.coordinateSystem,tt.reversedDepth)}if(V.map.isWebGLCubeRenderTarget)n.setRenderTarget(V.map,Lt),n.clear();else{Lt===0&&(n.setRenderTarget(V.map),n.clear());let tt=V.getViewport(Lt);a.set(r.x*tt.x,r.y*tt.y,r.x*tt.z,r.y*tt.w),N.viewport(a)}i=V.getFrustum(Lt),T(v,M,ue,K,At,this.type)}V.isPointLightShadow!==!0&&this.type===oo&&y(V,M),V.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(C,R,I)};function y(_,v){let M=t.update(x);h.defines.VSM_SAMPLES!==_.blurSamples&&(h.defines.VSM_SAMPLES=_.blurSamples,d.defines.VSM_SAMPLES=_.blurSamples,h.needsUpdate=!0,d.needsUpdate=!0),_.mapPass===null?_.mapPass=new Vn(s.x,s.y,{format:Pr,type:ss}):(_.mapPass.width!==_.map.width||_.mapPass.height!==_.map.height)&&_.mapPass.setSize(_.map.width,_.map.height),h.uniforms.shadow_pass.value=_.map.depthTexture,h.uniforms.resolution.value.set(_.map.width,_.map.height),h.uniforms.radius.value=_.radius,n.setRenderTarget(_.mapPass),n.clear(),n.renderBufferDirect(v,null,M,h,x,null),d.uniforms.shadow_pass.value=_.mapPass.texture,d.uniforms.resolution.value.set(_.map.width,_.map.height),d.uniforms.radius.value=_.radius,n.setRenderTarget(_.map),n.clear(),n.renderBufferDirect(v,null,M,d,x,null)}function S(_,v,M,C){let R=null,I=M.isPointLight===!0?_.customDistanceMaterial:_.customDepthMaterial;if(I!==void 0)R=I;else if(R=M.isPointLight===!0?l:o,n.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let N=R.uuid,L=v.uuid,F=c[N];F===void 0&&(F={},c[N]=F);let q=F[L];q===void 0&&(q=R.clone(),F[L]=q,v.addEventListener("dispose",E)),R=q}if(R.visible=v.visible,R.wireframe=v.wireframe,C===oo?R.side=v.shadowSide!==null?v.shadowSide:v.side:R.side=v.shadowSide!==null?v.shadowSide:u[v.side],R.alphaMap=v.alphaMap,R.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,R.map=v.map,R.clipShadows=v.clipShadows,R.clippingPlanes=v.clippingPlanes,R.clipIntersection=v.clipIntersection,R.displacementMap=v.displacementMap,R.displacementScale=v.displacementScale,R.displacementBias=v.displacementBias,R.wireframeLinewidth=v.wireframeLinewidth,R.linewidth=v.linewidth,M.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let N=n.properties.get(R);N.light=M}return R}function T(_,v,M,C,R,I){if(_.visible===!1)return;if(_.layers.test(R)&&(_.isMesh||_.isLine||_.isPoints)&&(_.castShadow||_.receiveShadow&&I===oo)&&(!_.frustumCulled||_.intersectsFrustum(i))){_.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,_.matrixWorld);let F=t.update(_),q=_.material;if(Array.isArray(q)){let K=F.groups;for(let V=0,nt=K.length;V<nt;V++){let Y=K[V],st=q[Y.materialIndex];if(st&&st.visible){let At=S(_,st,C,I);_.onBeforeShadow(n,_,v,M,F,At,Y),n.renderBufferDirect(M,null,F,At,_,Y),_.onAfterShadow(n,_,v,M,F,At,Y)}}}else if(q.visible){let K=S(_,q,C,I);_.onBeforeShadow(n,_,v,M,F,K,null),n.renderBufferDirect(M,null,F,K,_,null),_.onAfterShadow(n,_,v,M,F,K,null)}}let L=_.children;for(let F=0,q=L.length;F<q;F++)T(L[F],v,M,C,R,I)}function E(_){_.target.removeEventListener("dispose",E);for(let M in c){let C=c[M],R=_.target.uuid;R in C&&(C[R].dispose(),delete C[R])}}}function Vb(n,t){function e(){let P=!1,$=new Se,at=null,ct=new Se(0,0,0,0);return{setMask:function(Mt){at!==Mt&&!P&&(n.colorMask(Mt,Mt,Mt,Mt),at=Mt)},setLocked:function(Mt){P=Mt},setClear:function(Mt,wt,te,ot,me){me===!0&&(Mt*=ot,wt*=ot,te*=ot),$.set(Mt,wt,te,ot),ct.equals($)===!1&&(n.clearColor(Mt,wt,te,ot),ct.copy($))},reset:function(){P=!1,at=null,ct.set(-1,0,0,0)}}}function i(){let P=!1,$=!1,at=null,ct=null,Mt=null;return{setReversed:function(wt){if($!==wt){let te=t.get("EXT_clip_control");wt?te.clipControlEXT(te.LOWER_LEFT_EXT,te.ZERO_TO_ONE_EXT):te.clipControlEXT(te.LOWER_LEFT_EXT,te.NEGATIVE_ONE_TO_ONE_EXT),$=wt;let ot=Mt;Mt=null,this.setClear(ot)}},getReversed:function(){return $},setTest:function(wt){wt?St(n.DEPTH_TEST):ae(n.DEPTH_TEST)},setMask:function(wt){at!==wt&&!P&&(n.depthMask(wt),at=wt)},setFunc:function(wt){if($&&(wt=Tg[wt]),ct!==wt){switch(wt){case ph:n.depthFunc(n.NEVER);break;case mh:n.depthFunc(n.ALWAYS);break;case gh:n.depthFunc(n.LESS);break;case Ja:n.depthFunc(n.LEQUAL);break;case vh:n.depthFunc(n.EQUAL);break;case xh:n.depthFunc(n.GEQUAL);break;case yh:n.depthFunc(n.GREATER);break;case _h:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ct=wt}},setLocked:function(wt){P=wt},setClear:function(wt){Mt!==wt&&(Mt=wt,$&&(wt=1-wt),n.clearDepth(wt))},reset:function(){P=!1,at=null,ct=null,Mt=null,$=!1}}}function s(){let P=!1,$=null,at=null,ct=null,Mt=null,wt=null,te=null,ot=null,me=null;return{setTest:function(kt){P||(kt?St(n.STENCIL_TEST):ae(n.STENCIL_TEST))},setMask:function(kt){$!==kt&&!P&&(n.stencilMask(kt),$=kt)},setFunc:function(kt,Tt,ve){(at!==kt||ct!==Tt||Mt!==ve)&&(n.stencilFunc(kt,Tt,ve),at=kt,ct=Tt,Mt=ve)},setOp:function(kt,Tt,ve){(wt!==kt||te!==Tt||ot!==ve)&&(n.stencilOp(kt,Tt,ve),wt=kt,te=Tt,ot=ve)},setLocked:function(kt){P=kt},setClear:function(kt){me!==kt&&(n.clearStencil(kt),me=kt)},reset:function(){P=!1,$=null,at=null,ct=null,Mt=null,wt=null,te=null,ot=null,me=null}}}let r=new e,a=new i,o=new s,l={},c=new WeakMap,f={},u={},h={},d=new WeakMap,g=[],x=null,m=!1,p=null,y=null,S=null,T=null,E=null,_=null,v=null,M=new Vt(0,0,0),C=0,R=!1,I=null,N=null,L=null,F=null,q=null,K=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,nt=0,Y=n.getParameter(n.VERSION);Y.indexOf("WebGL")!==-1?(nt=parseFloat(/^WebGL (\d)/.exec(Y)[1]),V=nt>=1):Y.indexOf("OpenGL ES")!==-1&&(nt=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),V=nt>=2);let st=null,At={},Lt=n.getParameter(n.SCISSOR_BOX),ue=n.getParameter(n.VIEWPORT),tt=new Se().fromArray(Lt),_t=new Se().fromArray(ue);function Dt(P,$,at,ct){let Mt=new Uint8Array(4),wt=n.createTexture();n.bindTexture(P,wt),n.texParameteri(P,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(P,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let te=0;te<at;te++)P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY?n.texImage3D($,0,n.RGBA,1,1,ct,0,n.RGBA,n.UNSIGNED_BYTE,Mt):n.texImage2D($+te,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Mt);return wt}let Gt={};Gt[n.TEXTURE_2D]=Dt(n.TEXTURE_2D,n.TEXTURE_2D,1),Gt[n.TEXTURE_CUBE_MAP]=Dt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Gt[n.TEXTURE_2D_ARRAY]=Dt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Gt[n.TEXTURE_3D]=Dt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),St(n.DEPTH_TEST),a.setFunc(Ja),je(!1),Ki(Ld),St(n.CULL_FACE),pn(oa);function St(P){f[P]!==!0&&(n.enable(P),f[P]=!0)}function ae(P){f[P]!==!1&&(n.disable(P),f[P]=!1)}function dn(P,$){return P===n.FRAMEBUFFER?h[n.DRAW_FRAMEBUFFER]===$&&h[n.READ_FRAMEBUFFER]===$?!1:(n.bindFramebuffer(n.FRAMEBUFFER,$),h[n.DRAW_FRAMEBUFFER]=$,h[n.READ_FRAMEBUFFER]=$,!0):h[P]===$?!1:(n.bindFramebuffer(P,$),h[P]=$,!0)}function Yt(P){return P===n.FRAMEBUFFER&&(P=n.DRAW_FRAMEBUFFER),h[P]||null}function De(P,$){let at=g,ct=!1;if(P){at=d.get($),at===void 0&&(at=[],d.set($,at));let Mt=P.textures;if(at.length!==Mt.length||at[0]!==n.COLOR_ATTACHMENT0){for(let wt=0,te=Mt.length;wt<te;wt++)at[wt]=n.COLOR_ATTACHMENT0+wt;at.length=Mt.length,ct=!0}}else at[0]!==n.BACK&&(at[0]=n.BACK,ct=!0);ct&&n.drawBuffers(at)}function Ge(P){return x!==P?(n.useProgram(P),x=P,!0):!1}let Ee={[Ks]:n.FUNC_ADD,[Y0]:n.FUNC_SUBTRACT,[K0]:n.FUNC_REVERSE_SUBTRACT};Ee[$0]=n.MIN,Ee[Z0]=n.MAX;let Kn={[J0]:n.ZERO,[Al]:n.ONE,[j0]:n.SRC_COLOR,[Nd]:n.SRC_ALPHA,[sg]:n.SRC_ALPHA_SATURATE,[ng]:n.DST_COLOR,[tg]:n.DST_ALPHA,[Q0]:n.ONE_MINUS_SRC_COLOR,[lo]:n.ONE_MINUS_SRC_ALPHA,[ig]:n.ONE_MINUS_DST_COLOR,[eg]:n.ONE_MINUS_DST_ALPHA,[rg]:n.CONSTANT_COLOR,[ag]:n.ONE_MINUS_CONSTANT_COLOR,[og]:n.CONSTANT_ALPHA,[lg]:n.ONE_MINUS_CONSTANT_ALPHA};function pn(P,$,at,ct,Mt,wt,te,ot,me,kt){if(P===oa){m===!0&&(ae(n.BLEND),m=!1);return}if(m===!1&&(St(n.BLEND),m=!0),P!==Gh){if(P!==p||kt!==R){if((y!==Ks||E!==Ks)&&(n.blendEquation(n.FUNC_ADD),y=Ks,E=Ks),kt)switch(P){case Rr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case El:n.blendFunc(n.ONE,n.ONE);break;case Dd:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Ud:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:ee("WebGLState: Invalid blending: ",P);break}else switch(P){case Rr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case El:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Dd:ee("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ud:ee("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ee("WebGLState: Invalid blending: ",P);break}S=null,T=null,_=null,v=null,M.set(0,0,0),C=0,p=P,R=kt}return}Mt=Mt||$,wt=wt||at,te=te||ct,($!==y||Mt!==E)&&(n.blendEquationSeparate(Ee[$],Ee[Mt]),y=$,E=Mt),(at!==S||ct!==T||wt!==_||te!==v)&&(n.blendFuncSeparate(Kn[at],Kn[ct],Kn[wt],Kn[te]),S=at,T=ct,_=wt,v=te),(ot.equals(M)===!1||me!==C)&&(n.blendColor(ot.r,ot.g,ot.b,me),M.copy(ot),C=me),p=P,R=!1}function Li(P,$){P.side===Xe?ae(n.CULL_FACE):St(n.CULL_FACE);let at=P.side===en;$&&(at=!at),je(at),P.blending===Rr&&P.transparent===!1?pn(oa):pn(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),a.setFunc(P.depthFunc),a.setTest(P.depthTest),a.setMask(P.depthWrite),r.setMask(P.colorWrite);let ct=P.stencilWrite;o.setTest(ct),ct&&(o.setMask(P.stencilWriteMask),o.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),o.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),_i(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?St(n.SAMPLE_ALPHA_TO_COVERAGE):ae(n.SAMPLE_ALPHA_TO_COVERAGE)}function je(P){I!==P&&(P?n.frontFace(n.CW):n.frontFace(n.CCW),I=P)}function Ki(P){P!==W0?(St(n.CULL_FACE),P!==N&&(P===Ld?n.cullFace(n.BACK):P===q0?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ae(n.CULL_FACE),N=P}function $n(P){P!==L&&(V&&n.lineWidth(P),L=P)}function _i(P,$,at){P?(St(n.POLYGON_OFFSET_FILL),(F!==$||q!==at)&&(F=$,q=at,a.getReversed()&&($=-$,at=-at),n.polygonOffset($,at))):ae(n.POLYGON_OFFSET_FILL)}function Di(P){P?St(n.SCISSOR_TEST):ae(n.SCISSOR_TEST)}function Ui(P){P===void 0&&(P=n.TEXTURE0+K-1),st!==P&&(n.activeTexture(P),st=P)}function U(P,$,at){at===void 0&&(st===null?at=n.TEXTURE0+K-1:at=st);let ct=At[at];ct===void 0&&(ct={type:void 0,texture:void 0},At[at]=ct),(ct.type!==P||ct.texture!==$)&&(st!==at&&(n.activeTexture(at),st=at),n.bindTexture(P,$||Gt[P]),ct.type=P,ct.texture=$)}function Ni(){let P=At[st];P!==void 0&&P.type!==void 0&&(n.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function Qe(){try{n.compressedTexImage2D(...arguments)}catch(P){ee("WebGLState:",P)}}function tn(){try{n.compressedTexImage3D(...arguments)}catch(P){ee("WebGLState:",P)}}function gt(){try{n.texSubImage2D(...arguments)}catch(P){ee("WebGLState:",P)}}function Rn(){try{n.texSubImage3D(...arguments)}catch(P){ee("WebGLState:",P)}}function Qt(){try{n.compressedTexSubImage2D(...arguments)}catch(P){ee("WebGLState:",P)}}function ce(){try{n.compressedTexSubImage3D(...arguments)}catch(P){ee("WebGLState:",P)}}function A(){try{n.texStorage2D(...arguments)}catch(P){ee("WebGLState:",P)}}function b(){try{n.texStorage3D(...arguments)}catch(P){ee("WebGLState:",P)}}function O(){try{n.texImage2D(...arguments)}catch(P){ee("WebGLState:",P)}}function rt(){try{n.texImage3D(...arguments)}catch(P){ee("WebGLState:",P)}}function et(P){return u[P]!==void 0?u[P]:n.getParameter(P)}function dt(P,$){u[P]!==$&&(n.pixelStorei(P,$),u[P]=$)}function vt(P){tt.equals(P)===!1&&(n.scissor(P.x,P.y,P.z,P.w),tt.copy(P))}function j(P){_t.equals(P)===!1&&(n.viewport(P.x,P.y,P.z,P.w),_t.copy(P))}function Q(P,$){let at=c.get($);at===void 0&&(at=new WeakMap,c.set($,at));let ct=at.get(P);ct===void 0&&(ct=n.getUniformBlockIndex($,P.name),n.uniformBlockBinding($,ct,ct),at.set(P,ct))}function mt(P,$,at){let Mt=c.get($).get(P);l[Mt]!==at&&(n.bindBufferBase(n.UNIFORM_BUFFER,Mt,at),l[Mt]=at)}function Nt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),f={},u={},st=null,At={},h={},l={},d=new WeakMap,g=[],x=null,m=!1,p=null,y=null,S=null,T=null,E=null,_=null,v=null,M=new Vt(0,0,0),C=0,R=!1,I=null,N=null,L=null,F=null,q=null,tt.set(0,0,n.canvas.width,n.canvas.height),_t.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:St,disable:ae,bindFramebuffer:dn,getBoundFramebuffer:Yt,drawBuffers:De,useProgram:Ge,setBlending:pn,setMaterial:Li,setFlipSided:je,setCullFace:Ki,setLineWidth:$n,setPolygonOffset:_i,setScissorTest:Di,activeTexture:Ui,bindTexture:U,unbindTexture:Ni,compressedTexImage2D:Qe,compressedTexImage3D:tn,texImage2D:O,texImage3D:rt,pixelStorei:dt,getParameter:et,updateUBOMapping:Q,uniformBlockBinding:mt,texStorage2D:A,texStorage3D:b,texSubImage2D:gt,texSubImage3D:Rn,compressedTexSubImage2D:Qt,compressedTexSubImage3D:ce,scissor:vt,viewport:j,reset:Nt}}function Gb(n,t,e,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new de,f=new WeakMap,u=new Set,h,d=new WeakMap,g=new Set,x=new FinalizationRegistry(A=>g.delete(A)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(A,b){return m?new OffscreenCanvas(A,b):ja("canvas")}function y(A,b,O){let rt=1,et=ce(A);if((et.width>O||et.height>O)&&(rt=O/Math.max(et.width,et.height)),rt<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let dt=Math.floor(rt*et.width),vt=Math.floor(rt*et.height);h===void 0&&(h=p(dt,vt));let j=b?p(dt,vt):h;return j.width=dt,j.height=vt,j.getContext("2d").drawImage(A,0,0,dt,vt),$t("WebGLRenderer: Texture has been resized from ("+et.width+"x"+et.height+") to ("+dt+"x"+vt+")."),j}else return"data"in A&&$t("WebGLRenderer: Image in DataTexture is too big ("+et.width+"x"+et.height+")."),A;return A}function S(A){return A.type===Ei&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:A.generateMipmaps}function T(A){n.generateMipmap(A)}function E(A){return A.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?n.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function _(A,b,O,rt,et,dt=!1){if(A!==null){if(n[A]!==void 0)return n[A];$t("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let vt;rt&&(vt=t.get("EXT_texture_norm16"),vt||$t("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let j=b;if(b===n.RED&&(O===n.FLOAT&&(j=n.R32F),O===n.HALF_FLOAT&&(j=n.R16F),O===n.UNSIGNED_BYTE&&(j=n.R8),O===n.UNSIGNED_SHORT&&vt&&(j=vt.R16_EXT),O===n.SHORT&&vt&&(j=vt.R16_SNORM_EXT)),b===n.RED_INTEGER&&(O===n.UNSIGNED_BYTE&&(j=n.R8UI),O===n.UNSIGNED_SHORT&&(j=n.R16UI),O===n.UNSIGNED_INT&&(j=n.R32UI),O===n.BYTE&&(j=n.R8I),O===n.SHORT&&(j=n.R16I),O===n.INT&&(j=n.R32I)),b===n.RG&&(O===n.FLOAT&&(j=n.RG32F),O===n.HALF_FLOAT&&(j=n.RG16F),O===n.UNSIGNED_BYTE&&(j=n.RG8),O===n.UNSIGNED_SHORT&&vt&&(j=vt.RG16_EXT),O===n.SHORT&&vt&&(j=vt.RG16_SNORM_EXT)),b===n.RG_INTEGER&&(O===n.UNSIGNED_BYTE&&(j=n.RG8UI),O===n.UNSIGNED_SHORT&&(j=n.RG16UI),O===n.UNSIGNED_INT&&(j=n.RG32UI),O===n.BYTE&&(j=n.RG8I),O===n.SHORT&&(j=n.RG16I),O===n.INT&&(j=n.RG32I)),b===n.RGB_INTEGER&&(O===n.UNSIGNED_BYTE&&(j=n.RGB8UI),O===n.UNSIGNED_SHORT&&(j=n.RGB16UI),O===n.UNSIGNED_INT&&(j=n.RGB32UI),O===n.BYTE&&(j=n.RGB8I),O===n.SHORT&&(j=n.RGB16I),O===n.INT&&(j=n.RGB32I)),b===n.RGBA_INTEGER&&(O===n.UNSIGNED_BYTE&&(j=n.RGBA8UI),O===n.UNSIGNED_SHORT&&(j=n.RGBA16UI),O===n.UNSIGNED_INT&&(j=n.RGBA32UI),O===n.BYTE&&(j=n.RGBA8I),O===n.SHORT&&(j=n.RGBA16I),O===n.INT&&(j=n.RGBA32I)),b===n.RGB&&(O===n.UNSIGNED_SHORT&&vt&&(j=vt.RGB16_EXT),O===n.SHORT&&vt&&(j=vt.RGB16_SNORM_EXT),O===n.UNSIGNED_INT_5_9_9_9_REV&&(j=n.RGB9_E5),O===n.UNSIGNED_INT_10F_11F_11F_REV&&(j=n.R11F_G11F_B10F)),b===n.RGBA){let Q=dt?al:be.getTransfer(et);O===n.FLOAT&&(j=n.RGBA32F),O===n.HALF_FLOAT&&(j=n.RGBA16F),O===n.UNSIGNED_BYTE&&(j=Q===Be?n.SRGB8_ALPHA8:n.RGBA8),O===n.UNSIGNED_SHORT&&vt&&(j=vt.RGBA16_EXT),O===n.SHORT&&vt&&(j=vt.RGBA16_SNORM_EXT),O===n.UNSIGNED_SHORT_4_4_4_4&&(j=n.RGBA4),O===n.UNSIGNED_SHORT_5_5_5_1&&(j=n.RGB5_A1)}return(j===n.R16F||j===n.R32F||j===n.RG16F||j===n.RG32F||j===n.RGBA16F||j===n.RGBA32F)&&t.get("EXT_color_buffer_float"),j}function v(A,b){let O;return A?b===null||b===is||b===la?O=n.DEPTH24_STENCIL8:b===Ei?O=n.DEPTH32F_STENCIL8:b===co&&(O=n.DEPTH24_STENCIL8,$t("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===is||b===la?O=n.DEPTH_COMPONENT24:b===Ei?O=n.DEPTH_COMPONENT32F:b===co&&(O=n.DEPTH_COMPONENT16),O}function M(A,b){return S(A)===!0||A.isFramebufferTexture&&A.minFilter!==rn&&A.minFilter!==Zn?Math.log2(Math.max(b.width,b.height))+1:A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?b.mipmaps.length:1}function C(A){let b=new WeakRef(A);i.get(A).__ref=b,g.add(b),x.register(A,b,b)}function R(A){let b=i.get(A).__ref;b!==void 0&&(g.delete(b),x.unregister(b))}function I(A){L(A.target)}function N(A){F(A.target)}function L(A){A.removeEventListener("dispose",I),R(A),K(A),A.isVideoTexture&&f.delete(A),A.isHTMLTexture&&u.delete(A)}function F(A){A.removeEventListener("dispose",N),R(A),nt(A)}function q(){for(let A of g){let b=A.deref();b!==void 0&&(b.isRenderTarget===!0?F(b):L(b))}g.clear(),u.clear()}function K(A){let b=i.get(A);if(b.__webglInit===void 0)return;let O=A.source,rt=d.get(O);if(rt){let et=rt[b.__cacheKey];et.usedTimes--,et.usedTimes===0&&V(A),Object.keys(rt).length===0&&d.delete(O)}i.remove(A)}function V(A){let b=i.get(A);n.deleteTexture(b.__webglTexture);let O=A.source,rt=d.get(O);delete rt[b.__cacheKey],a.memory.textures--}function nt(A){let b=i.get(A);b.__depthDisposeCallback&&b.__depthDisposeCallback();let O=A.depthTexture;if(O&&O.renderTarget===A&&L(O),A.isWebGLCubeRenderTarget)for(let et=0;et<6;et++){if(Array.isArray(b.__webglFramebuffer[et]))for(let dt=0;dt<b.__webglFramebuffer[et].length;dt++)n.deleteFramebuffer(b.__webglFramebuffer[et][dt]);else n.deleteFramebuffer(b.__webglFramebuffer[et]);b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer[et])}else{if(Array.isArray(b.__webglFramebuffer))for(let et=0;et<b.__webglFramebuffer.length;et++)n.deleteFramebuffer(b.__webglFramebuffer[et]);else n.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&n.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let et=0;et<b.__webglColorRenderbuffer.length;et++)b.__webglColorRenderbuffer[et]&&n.deleteRenderbuffer(b.__webglColorRenderbuffer[et]);b.__webglDepthRenderbuffer&&n.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let rt=A.textures;for(let et=0,dt=rt.length;et<dt;et++){let vt=i.get(rt[et]);vt.__webglTexture&&(n.deleteTexture(vt.__webglTexture),a.memory.textures--),i.remove(rt[et])}i.remove(A)}let Y=0;function st(){Y=0}function At(){return Y}function Lt(A){Y=A}function ue(){let A=Y;return A>=s.maxTextures&&$t("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+s.maxTextures),Y+=1,A}function tt(A){let b=[];return b.push(A.wrapS),b.push(A.wrapT),b.push(A.wrapR||0),b.push(A.magFilter),b.push(A.minFilter),b.push(A.anisotropy),b.push(A.internalFormat),b.push(A.format),b.push(A.type),b.push(A.generateMipmaps),b.push(A.mipmapsAutoUpdate),b.push(A.premultiplyAlpha),b.push(A.flipY),b.push(A.unpackAlignment),b.push(A.colorSpace),b.join()}function _t(A,b){let O=i.get(A);if(A.isVideoTexture&&Rn(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&O.__version!==A.version){let rt=A.image;if(rt===null)$t("WebGLRenderer: Texture marked for update but no image data found.");else if(rt.complete===!1)$t("WebGLRenderer: Texture marked for update but image is incomplete");else{pn(O,A,b);return}}else A.isExternalTexture&&(O.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,O.__webglTexture,n.TEXTURE0+b)}function Dt(A,b){let O=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&O.__version!==A.version){pn(O,A,b);return}else A.isExternalTexture&&(O.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,O.__webglTexture,n.TEXTURE0+b)}function Gt(A,b){let O=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&O.__version!==A.version){pn(O,A,b);return}e.bindTexture(n.TEXTURE_3D,O.__webglTexture,n.TEXTURE0+b)}function St(A,b){let O=i.get(A);if(A.version>0&&O.__version!==A.version){Li(O,A,b);return}e.bindTexture(n.TEXTURE_CUBE_MAP,O.__webglTexture,n.TEXTURE0+b)}let ae={[Mr]:n.REPEAT,[Ms]:n.CLAMP_TO_EDGE,[Mh]:n.MIRRORED_REPEAT},dn={[rn]:n.NEAREST,[Wh]:n.NEAREST_MIPMAP_NEAREST,[qd]:n.NEAREST_MIPMAP_LINEAR,[Zn]:n.LINEAR,[fg]:n.LINEAR_MIPMAP_NEAREST,[Bi]:n.LINEAR_MIPMAP_LINEAR},Yt={[gg]:n.NEVER,[ap]:n.ALWAYS,[vg]:n.LESS,[sp]:n.LEQUAL,[xg]:n.EQUAL,[rp]:n.GEQUAL,[yg]:n.GREATER,[_g]:n.NOTEQUAL};function De(A,b){let O=b.magFilter,rt=b.minFilter;if(b.type===Ei&&b.format!==Ss&&b.format!==Cs&&t.has("OES_texture_float_linear")===!1&&((O!==rn||rt!==rn&&rt!==Wh)&&bs("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),O=rn,rt=rt!==rn&&rt!==Zn&&b.mipmaps.length>0?Wh:rn),n.texParameteri(A,n.TEXTURE_WRAP_S,ae[b.wrapS]),n.texParameteri(A,n.TEXTURE_WRAP_T,ae[b.wrapT]),(A===n.TEXTURE_3D||A===n.TEXTURE_2D_ARRAY)&&n.texParameteri(A,n.TEXTURE_WRAP_R,ae[b.wrapR]),n.texParameteri(A,n.TEXTURE_MAG_FILTER,dn[O]),n.texParameteri(A,n.TEXTURE_MIN_FILTER,dn[rt]),b.compareFunction&&(n.texParameteri(A,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(A,n.TEXTURE_COMPARE_FUNC,Yt[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===rn||b.minFilter!==qd&&b.minFilter!==Bi||b.type===Ei&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||i.get(b).__currentAnisotropy){let et=t.get("EXT_texture_filter_anisotropic");n.texParameterf(A,et.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),i.get(b).__currentAnisotropy=b.anisotropy}}}function Ge(A,b){let O=!1;A.__webglInit===void 0&&(A.__webglInit=!0,b.addEventListener("dispose",I),C(b));let rt=b.source,et=d.get(rt);et===void 0&&(et={},d.set(rt,et));let dt=tt(b);if(dt!==A.__cacheKey){et[dt]===void 0&&(et[dt]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,O=!0),et[dt].usedTimes++;let vt=et[A.__cacheKey];vt!==void 0&&(et[A.__cacheKey].usedTimes--,vt.usedTimes===0&&V(b)),A.__cacheKey=dt,A.__webglTexture=et[dt].texture}return O}function Ee(A,b,O){return Math.floor(Math.floor(A/O)/b)}function Kn(A,b,O,rt){let dt=A.updateRanges;if(dt.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,b.width,b.height,O,rt,b.data);else{dt.sort((Nt,P)=>Nt.start-P.start);let vt=0;for(let Nt=1;Nt<dt.length;Nt++){let P=dt[vt],$=dt[Nt],at=P.start+P.count,ct=Ee($.start,b.width,4),Mt=Ee(P.start,b.width,4);$.start<=at+1&&ct===Mt&&Ee($.start+$.count-1,b.width,4)===ct?P.count=Math.max(P.count,$.start+$.count-P.start):(++vt,dt[vt]=$)}dt.length=vt+1;let j=e.getParameter(n.UNPACK_ROW_LENGTH),Q=e.getParameter(n.UNPACK_SKIP_PIXELS),mt=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,b.width);for(let Nt=0,P=dt.length;Nt<P;Nt++){let $=dt[Nt],at=Math.floor($.start/4),ct=Math.ceil($.count/4),Mt=at%b.width,wt=Math.floor(at/b.width),te=ct,ot=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,Mt),e.pixelStorei(n.UNPACK_SKIP_ROWS,wt),e.texSubImage2D(n.TEXTURE_2D,0,Mt,wt,te,ot,O,rt,b.data)}A.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,j),e.pixelStorei(n.UNPACK_SKIP_PIXELS,Q),e.pixelStorei(n.UNPACK_SKIP_ROWS,mt)}}function pn(A,b,O){let rt=n.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(rt=n.TEXTURE_2D_ARRAY),b.isData3DTexture&&(rt=n.TEXTURE_3D);let et=Ge(A,b),dt=b.source;e.bindTexture(rt,A.__webglTexture,n.TEXTURE0+O);let vt=i.get(dt);if(dt.version!==vt.__version||et===!0){if(e.activeTexture(n.TEXTURE0+O),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){let ot=be.getPrimaries(be.workingColorSpace),me=b.colorSpace===fi?null:be.getPrimaries(b.colorSpace),kt=b.colorSpace===fi||ot===me?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,kt)}e.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment);let Q=y(b.image,!1,s.maxTextureSize);Q=Qt(b,Q);let mt=r.convert(b.format,b.colorSpace),Nt=r.convert(b.type),P=_(b.internalFormat,mt,Nt,b.normalized,b.colorSpace,b.isVideoTexture);De(rt,b);let $,at=b.mipmaps,ct=b.isVideoTexture!==!0,Mt=vt.__version===void 0||et===!0,wt=dt.dataReady,te=M(b,Q);if(b.isDepthTexture)P=v(b.format===Cs,b.type),Mt&&(ct?e.texStorage2D(n.TEXTURE_2D,1,P,Q.width,Q.height):e.texImage2D(n.TEXTURE_2D,0,P,Q.width,Q.height,0,mt,Nt,null));else if(b.isDataTexture)if(at.length>0){ct&&Mt&&e.texStorage2D(n.TEXTURE_2D,te,P,at[0].width,at[0].height);for(let ot=0,me=at.length;ot<me;ot++)$=at[ot],ct?wt&&e.texSubImage2D(n.TEXTURE_2D,ot,0,0,$.width,$.height,mt,Nt,$.data):e.texImage2D(n.TEXTURE_2D,ot,P,$.width,$.height,0,mt,Nt,$.data);b.generateMipmaps=!1}else ct?(Mt&&e.texStorage2D(n.TEXTURE_2D,te,P,Q.width,Q.height),wt&&Kn(b,Q,mt,Nt)):e.texImage2D(n.TEXTURE_2D,0,P,Q.width,Q.height,0,mt,Nt,Q.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){ct&&Mt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,te,P,at[0].width,at[0].height,Q.depth);for(let ot=0,me=at.length;ot<me;ot++)if($=at[ot],b.format!==zi)if(mt!==null)if(ct){if(wt)if(b.layerUpdates.size>0){let kt=pp($.width,$.height,b.format,b.type);for(let Tt of b.layerUpdates){let ve=$.data.subarray(Tt*kt/$.data.BYTES_PER_ELEMENT,(Tt+1)*kt/$.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ot,0,0,Tt,$.width,$.height,1,mt,ve)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ot,0,0,0,$.width,$.height,Q.depth,mt,$.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ot,P,$.width,$.height,Q.depth,0,$.data,0,0);else $t("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ct?wt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,ot,0,0,0,$.width,$.height,Q.depth,mt,Nt,$.data):e.texImage3D(n.TEXTURE_2D_ARRAY,ot,P,$.width,$.height,Q.depth,0,mt,Nt,$.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{ct&&Mt&&e.texStorage2D(n.TEXTURE_2D,te,P,at[0].width,at[0].height);for(let ot=0,me=at.length;ot<me;ot++)$=at[ot],b.format!==zi?mt!==null?ct?wt&&e.compressedTexSubImage2D(n.TEXTURE_2D,ot,0,0,$.width,$.height,mt,$.data):e.compressedTexImage2D(n.TEXTURE_2D,ot,P,$.width,$.height,0,$.data):$t("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ct?wt&&e.texSubImage2D(n.TEXTURE_2D,ot,0,0,$.width,$.height,mt,Nt,$.data):e.texImage2D(n.TEXTURE_2D,ot,P,$.width,$.height,0,mt,Nt,$.data)}else if(b.isDataArrayTexture)if(ct){if(Mt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,te,P,Q.width,Q.height,Q.depth),wt)if(b.layerUpdates.size>0){let ot=pp(Q.width,Q.height,b.format,b.type);for(let me of b.layerUpdates){let kt=Q.data.subarray(me*ot/Q.data.BYTES_PER_ELEMENT,(me+1)*ot/Q.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,me,Q.width,Q.height,1,mt,Nt,kt)}b.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,mt,Nt,Q.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,P,Q.width,Q.height,Q.depth,0,mt,Nt,Q.data);else if(b.isData3DTexture)ct?(Mt&&e.texStorage3D(n.TEXTURE_3D,te,P,Q.width,Q.height,Q.depth),wt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,mt,Nt,Q.data)):e.texImage3D(n.TEXTURE_3D,0,P,Q.width,Q.height,Q.depth,0,mt,Nt,Q.data);else if(b.isFramebufferTexture){if(Mt)if(ct)e.texStorage2D(n.TEXTURE_2D,te,P,Q.width,Q.height);else{let ot=Q.width,me=Q.height;for(let kt=0;kt<te;kt++)e.texImage2D(n.TEXTURE_2D,kt,P,ot,me,0,mt,Nt,null),ot>>=1,me>>=1}}else if(b.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let ot=n.canvas;if(ot.getAttribute("content")!=="drawable"&&ot.setAttribute("content","drawable"),Q.hasAttribute("drawable")||Q.setAttribute("drawable",""),Q.parentNode!==ot){ot.appendChild(Q),u.add(b),ot.onpaint=ve=>{let Mn=ve.changedElements;for(let $i of u)Mn.includes($i.image)&&($i.needsUpdate=!0)},ot.requestPaint();return}let me;try{me=ot.getElementImageDefaultSize(Q)}catch(ve){if(ve.name!=="InvalidStateError")throw ve;ot.requestPaint();return}let kt=Math.ceil(me.width),Tt=Math.ceil(me.height);if(kt===0||Tt===0)return;(Mt||A.__width!==kt||A.__height!==Tt)&&(e.texImage2D(n.TEXTURE_2D,0,n.RGBA8,kt,Tt,0,n.RGBA,n.UNSIGNED_BYTE,null),A.__width=kt,A.__height=Tt),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,Q,{width:kt,height:Tt}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(at.length>0){if(ct&&Mt){let ot=ce(at[0]);e.texStorage2D(n.TEXTURE_2D,te,P,ot.width,ot.height)}for(let ot=0,me=at.length;ot<me;ot++)$=at[ot],ct?wt&&e.texSubImage2D(n.TEXTURE_2D,ot,0,0,mt,Nt,$):e.texImage2D(n.TEXTURE_2D,ot,P,mt,Nt,$);b.generateMipmaps=!1}else if(ct){if(Mt){let ot=ce(Q);e.texStorage2D(n.TEXTURE_2D,te,P,ot.width,ot.height)}wt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,mt,Nt,Q)}else e.texImage2D(n.TEXTURE_2D,0,P,mt,Nt,Q);S(b)&&b.mipmapsAutoUpdate===!0&&T(rt),vt.__version=dt.version,b.onUpdate&&b.onUpdate(b)}A.__version=b.version}function Li(A,b,O){if(b.image.length!==6)return;let rt=Ge(A,b),et=b.source;e.bindTexture(n.TEXTURE_CUBE_MAP,A.__webglTexture,n.TEXTURE0+O);let dt=i.get(et);if(et.version!==dt.__version||rt===!0){e.activeTexture(n.TEXTURE0+O);let vt=be.getPrimaries(be.workingColorSpace),j=b.colorSpace===fi?null:be.getPrimaries(b.colorSpace),Q=b.colorSpace===fi||vt===j?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);let mt=b.isCompressedTexture||b.image[0].isCompressedTexture,Nt=b.image[0]&&b.image[0].isDataTexture,P=[];for(let Tt=0;Tt<6;Tt++)!mt&&!Nt?P[Tt]=y(b.image[Tt],!0,s.maxCubemapSize):P[Tt]=Nt?b.image[Tt].image:b.image[Tt],P[Tt]=Qt(b,P[Tt]);let $=P[0],at=r.convert(b.format,b.colorSpace),ct=r.convert(b.type),Mt=_(b.internalFormat,at,ct,b.normalized,b.colorSpace),wt=b.isVideoTexture!==!0,te=dt.__version===void 0||rt===!0,ot=et.dataReady,me=M(b,$);De(n.TEXTURE_CUBE_MAP,b);let kt;if(b.isDepthTexture){if(Mt=v(b.format===Cs,b.type),te)if(wt)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,Mt,$.width,$.height);else for(let Tt=0;Tt<6;Tt++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,Mt,$.width,$.height,0,at,ct,null)}else if(mt){wt&&te&&e.texStorage2D(n.TEXTURE_CUBE_MAP,me,Mt,$.width,$.height);for(let Tt=0;Tt<6;Tt++){kt=P[Tt].mipmaps;for(let ve=0;ve<kt.length;ve++){let Mn=kt[ve];b.format!==zi?at!==null?wt?ot&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,ve,0,0,Mn.width,Mn.height,at,Mn.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,ve,Mt,Mn.width,Mn.height,0,Mn.data):$t("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):wt?ot&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,ve,0,0,Mn.width,Mn.height,at,ct,Mn.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,ve,Mt,Mn.width,Mn.height,0,at,ct,Mn.data)}}}else{if(kt=b.mipmaps,wt&&te){kt.length>0&&me++;let Tt=ce(P[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,me,Mt,Tt.width,Tt.height)}for(let Tt=0;Tt<6;Tt++)if(Nt){wt?ot&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,0,0,P[Tt].width,P[Tt].height,at,ct,P[Tt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,Mt,P[Tt].width,P[Tt].height,0,at,ct,P[Tt].data);for(let ve=0;ve<kt.length;ve++){let $i=kt[ve].image[Tt].image;wt?ot&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,ve+1,0,0,$i.width,$i.height,at,ct,$i.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,ve+1,Mt,$i.width,$i.height,0,at,ct,$i.data)}}else{wt?ot&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,0,0,at,ct,P[Tt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,Mt,at,ct,P[Tt]);for(let ve=0;ve<kt.length;ve++){let Mn=kt[ve];wt?ot&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,ve+1,0,0,at,ct,Mn.image[Tt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,ve+1,Mt,at,ct,Mn.image[Tt])}}}S(b)&&b.mipmapsAutoUpdate===!0&&T(n.TEXTURE_CUBE_MAP),dt.__version=et.version,b.onUpdate&&b.onUpdate(b)}A.__version=b.version}function je(A,b,O,rt,et,dt){let vt=r.convert(O.format,O.colorSpace),j=r.convert(O.type),Q=_(O.internalFormat,vt,j,O.normalized,O.colorSpace),mt=i.get(b),Nt=i.get(O);if(Nt.__renderTarget=b,!mt.__hasExternalTextures){let P=Math.max(1,b.width>>dt),$=Math.max(1,b.height>>dt);et===n.TEXTURE_3D||et===n.TEXTURE_2D_ARRAY?e.texImage3D(et,dt,Q,P,$,b.depth,0,vt,j,null):e.texImage2D(et,dt,Q,P,$,0,vt,j,null)}e.bindFramebuffer(n.FRAMEBUFFER,A),gt(b)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,rt,et,Nt.__webglTexture,0,tn(b)):(et===n.TEXTURE_2D||et>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&et<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,rt,et,Nt.__webglTexture,dt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Ki(A,b,O){if(n.bindRenderbuffer(n.RENDERBUFFER,A),b.depthBuffer){let rt=b.depthTexture,et=rt&&rt.isDepthTexture?rt.type:null,dt=v(b.stencilBuffer,et),vt=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;gt(b)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,tn(b),dt,b.width,b.height):O?n.renderbufferStorageMultisample(n.RENDERBUFFER,tn(b),dt,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,dt,b.width,b.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,vt,n.RENDERBUFFER,A)}else{let rt=b.textures;for(let et=0;et<rt.length;et++){let dt=rt[et],vt=r.convert(dt.format,dt.colorSpace),j=r.convert(dt.type),Q=_(dt.internalFormat,vt,j,dt.normalized,dt.colorSpace);gt(b)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,tn(b),Q,b.width,b.height):O?n.renderbufferStorageMultisample(n.RENDERBUFFER,tn(b),Q,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,Q,b.width,b.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function $n(A,b,O){let rt=b.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,A),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let et=i.get(b.depthTexture);et.__renderTarget=b;let dt=rt?b.depthTexture.image[0]:b.depthTexture.image;(!et.__webglTexture||dt.width!==b.width||dt.height!==b.height)&&(dt.width=b.width,dt.height=b.height,b.depthTexture.needsUpdate=!0),rt?St(b.depthTexture,0):_t(b.depthTexture,0);let vt=et.__webglTexture,j=tn(b),Q=rt?n.TEXTURE_CUBE_MAP_POSITIVE_X+O:n.TEXTURE_2D,mt=b.depthTexture.format===Cs?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(b.depthTexture.format===Ss)gt(b)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,mt,Q,vt,0,j):n.framebufferTexture2D(n.FRAMEBUFFER,mt,Q,vt,0);else if(b.depthTexture.format===Cs)gt(b)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,mt,Q,vt,0,j):n.framebufferTexture2D(n.FRAMEBUFFER,mt,Q,vt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function _i(A){let b=i.get(A),O=A.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==A.depthTexture){let rt=A.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),rt){let et=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,rt.removeEventListener("dispose",et)};rt.addEventListener("dispose",et),b.__depthDisposeCallback=et}b.__boundDepthTexture=rt}if(A.depthTexture&&!b.__autoAllocateDepthBuffer)if(O)for(let rt=0;rt<6;rt++)$n(b.__webglFramebuffer[rt],A,rt);else A.texture.mipmaps.length>0?$n(b.__webglFramebuffer[0],A,0):$n(b.__webglFramebuffer,A,0);else if(O){b.__webglDepthbuffer=[];for(let rt=0;rt<6;rt++)if(e.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[rt]),b.__webglDepthbuffer[rt]===void 0)b.__webglDepthbuffer[rt]=n.createRenderbuffer(),Ki(b.__webglDepthbuffer[rt],A,!1);else{let et=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,dt=b.__webglDepthbuffer[rt];n.bindRenderbuffer(n.RENDERBUFFER,dt),n.framebufferRenderbuffer(n.FRAMEBUFFER,et,n.RENDERBUFFER,dt)}}else if(A.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=n.createRenderbuffer(),Ki(b.__webglDepthbuffer,A,!1);else{let et=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,dt=b.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,dt),n.framebufferRenderbuffer(n.FRAMEBUFFER,et,n.RENDERBUFFER,dt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Di(A,b,O){let rt=i.get(A);b!==void 0&&je(rt.__webglFramebuffer,A,A.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),O!==void 0&&_i(A)}function Ui(A){let b=A.texture,O=i.get(A),rt=i.get(b);A.addEventListener("dispose",N),C(A);let et=A.textures,dt=A.isWebGLCubeRenderTarget===!0,vt=et.length>1;if(vt||(rt.__webglTexture===void 0&&(rt.__webglTexture=n.createTexture()),rt.__version=b.version,a.memory.textures++),dt){O.__webglFramebuffer=[];for(let j=0;j<6;j++)if(b.mipmaps.length>0){O.__webglFramebuffer[j]=[];for(let Q=0;Q<b.mipmaps.length;Q++)O.__webglFramebuffer[j][Q]=n.createFramebuffer()}else O.__webglFramebuffer[j]=n.createFramebuffer()}else{if(b.mipmaps.length>0){O.__webglFramebuffer=[];for(let j=0;j<b.mipmaps.length;j++)O.__webglFramebuffer[j]=n.createFramebuffer()}else O.__webglFramebuffer=n.createFramebuffer();if(vt)for(let j=0,Q=et.length;j<Q;j++){let mt=i.get(et[j]);mt.__webglTexture===void 0&&(mt.__webglTexture=n.createTexture(),a.memory.textures++)}if(A.samples>0&&gt(A)===!1){O.__webglMultisampledFramebuffer=n.createFramebuffer(),O.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let j=0;j<et.length;j++){let Q=et[j];O.__webglColorRenderbuffer[j]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,O.__webglColorRenderbuffer[j]);let mt=r.convert(Q.format,Q.colorSpace),Nt=r.convert(Q.type),P=_(Q.internalFormat,mt,Nt,Q.normalized,Q.colorSpace,A.isXRRenderTarget===!0),$=tn(A);n.renderbufferStorageMultisample(n.RENDERBUFFER,$,P,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+j,n.RENDERBUFFER,O.__webglColorRenderbuffer[j])}n.bindRenderbuffer(n.RENDERBUFFER,null),A.depthBuffer&&(O.__webglDepthRenderbuffer=n.createRenderbuffer(),Ki(O.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(dt){e.bindTexture(n.TEXTURE_CUBE_MAP,rt.__webglTexture),De(n.TEXTURE_CUBE_MAP,b);for(let j=0;j<6;j++)if(b.mipmaps.length>0)for(let Q=0;Q<b.mipmaps.length;Q++)je(O.__webglFramebuffer[j][Q],A,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+j,Q);else je(O.__webglFramebuffer[j],A,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+j,0);S(b)?T(n.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),e.unbindTexture()}else if(vt){for(let j=0,Q=et.length;j<Q;j++){let mt=et[j],Nt=i.get(mt),P=n.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(P=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(P,Nt.__webglTexture),De(P,mt),je(O.__webglFramebuffer,A,mt,n.COLOR_ATTACHMENT0+j,P,0),S(mt)&&T(P)}e.unbindTexture()}else{let j=n.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(j=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(j,rt.__webglTexture),De(j,b),b.mipmaps.length>0)for(let Q=0;Q<b.mipmaps.length;Q++)je(O.__webglFramebuffer[Q],A,b,n.COLOR_ATTACHMENT0,j,Q);else je(O.__webglFramebuffer,A,b,n.COLOR_ATTACHMENT0,j,0);S(b)?T(j):b.mipmaps.length>0&&n.texParameteri(j,n.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),e.unbindTexture()}A.depthBuffer&&_i(A)}function U(A){let b=A.textures;for(let O=0,rt=b.length;O<rt;O++){let et=b[O];if(S(et)&&et.mipmapsAutoUpdate===!0){let dt=E(A),vt=i.get(et).__webglTexture;e.bindTexture(dt,vt),T(dt),e.unbindTexture()}}}let Ni=[];function Qe(A){if(A.samples>0){if(gt(A)===!1){let b=A.textures,O=A.width,rt=A.height,et=n.COLOR_BUFFER_BIT,dt=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,vt=i.get(A),j=b.length>1;if(j)for(let mt=0;mt<b.length;mt++)e.bindFramebuffer(n.FRAMEBUFFER,vt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+mt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,vt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+mt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,vt.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,vt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,vt.__webglFramebuffer);for(let mt=0;mt<b.length;mt++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(et|=n.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(et|=n.STENCIL_BUFFER_BIT)),j){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,vt.__webglColorRenderbuffer[mt]);let Nt=i.get(b[mt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Nt,0)}n.blitFramebuffer(0,0,O,rt,0,0,O,rt,et,n.NEAREST),l===!0&&(Ni.length=0,Ni.push(n.COLOR_ATTACHMENT0+mt),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&Ni.push(dt),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Ni))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),j)for(let mt=0;mt<b.length;mt++){e.bindFramebuffer(n.FRAMEBUFFER,vt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+mt,n.RENDERBUFFER,vt.__webglColorRenderbuffer[mt]);let Nt=i.get(b[mt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,vt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+mt,n.TEXTURE_2D,Nt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,vt.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&l){let b=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[b])}}}function tn(A){return Math.min(s.maxSamples,A.samples)}function gt(A){let b=i.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Rn(A){let b=a.render.frame;f.get(A)!==b&&(f.set(A,b),A.update())}function Qt(A,b){let O=A.colorSpace,rt=A.format,et=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||O!==ia&&O!==fi&&(be.getTransfer(O)===Be?(rt!==zi||et!==Ti)&&$t("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ee("WebGLTextures: Unsupported texture color space:",O)),b}function ce(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=ue,this.resetTextureUnits=st,this.getTextureUnits=At,this.setTextureUnits=Lt,this.setTexture2D=_t,this.setTexture2DArray=Dt,this.setTexture3D=Gt,this.setTextureCube=St,this.rebindTextures=Di,this.setupRenderTarget=Ui,this.updateRenderTargetMipmap=U,this.updateMultisampleRenderTarget=Qe,this.setupDepthRenderbuffer=_i,this.setupFrameBufferTexture=je,this.useMultisampledRTT=gt,this.dispose=q}function Wb(n,t){function e(i,s=fi){let r,a=be.getTransfer(s);if(i===Ti)return n.UNSIGNED_BYTE;if(i===Xh)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Yh)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Kd)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===$d)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Xd)return n.BYTE;if(i===Yd)return n.SHORT;if(i===co)return n.UNSIGNED_SHORT;if(i===qh)return n.INT;if(i===is)return n.UNSIGNED_INT;if(i===Ei)return n.FLOAT;if(i===ss)return n.HALF_FLOAT;if(i===Zd)return n.ALPHA;if(i===Jd)return n.RGB;if(i===zi)return n.RGBA;if(i===Ss)return n.DEPTH_COMPONENT;if(i===Cs)return n.DEPTH_STENCIL;if(i===jd)return n.RED;if(i===Kh)return n.RED_INTEGER;if(i===Pr)return n.RG;if(i===$h)return n.RG_INTEGER;if(i===Zh)return n.RGBA_INTEGER;if(i===Pl||i===Il||i===Ll||i===Dl)if(a===Be)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Pl)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Il)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ll)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Dl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Pl)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Il)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ll)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Dl)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Jh||i===jh||i===Qh||i===tu)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Jh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===jh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Qh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===tu)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===eu||i===nu||i===iu||i===su||i===ru||i===Ul||i===au)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===eu||i===nu)return a===Be?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===iu)return a===Be?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===su)return r.COMPRESSED_R11_EAC;if(i===ru)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Ul)return r.COMPRESSED_RG11_EAC;if(i===au)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===ou||i===lu||i===cu||i===hu||i===uu||i===fu||i===du||i===pu||i===mu||i===gu||i===vu||i===xu||i===yu||i===_u)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===ou)return a===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===lu)return a===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===cu)return a===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===hu)return a===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===uu)return a===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===fu)return a===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===du)return a===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===pu)return a===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===mu)return a===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===gu)return a===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===vu)return a===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===xu)return a===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===yu)return a===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===_u)return a===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Mu||i===bu||i===Su)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Mu)return a===Be?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===bu)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Su)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===wu||i===Tu||i===Nl||i===Eu)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===wu)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Tu)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Nl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Eu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===la?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}function Kb(n,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,up(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,y,S,T){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(m,p):p.isMeshLambertMaterial?(r(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),f(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(m,p),h(m,p),p.isMeshPhysicalMaterial&&d(m,p,T)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,y,S):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===en&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===en&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let y=t.get(p),S=y.envMap,T=y.envMapRotation;S&&(m.envMap.value=S,m.envMapRotation.value.setFromMatrix4(Yb.makeRotationFromEuler(T)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(ov),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,y,S){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*y,m.scale.value=S*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function f(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function h(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,y){m.ior.value=p.ior,p.diffuseRoughness>0&&(m.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=p.diffuseRoughnessMap,e(p.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===en&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.retroreflectivity>0&&(m.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let y=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function $b(n,t,e,i){let s={},r={};function a(y,S){let T=S.program;i.uniformBlockBinding(y,T,s[y.id])}function o(y,S){let T=s[y.id];T===void 0&&(g(y),T=l(y),s[y.id]=T,y.addEventListener("dispose",m));let E=S.program;i.updateUBOMapping(y,E);let _=t.render.frame;r[y.id]!==_&&(c(y),r[y.id]=_)}function l(y){let S=n.createBuffer(),T=y.__size,E=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,S),n.bufferData(n.UNIFORM_BUFFER,T,E),n.bindBuffer(n.UNIFORM_BUFFER,null),S}function c(y){let S=s[y.id],T=y.uniforms,E=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,S);for(let _=0,v=T.length;_<v;_++){let M=T[_];if(Array.isArray(M))for(let C=0,R=M.length;C<R;C++)f(M[C],_,C,E);else f(M,_,0,E)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(y,S,T,E){if(h(y,S,T,E)===!0){let _=y.__offset,v=y.value;if(Array.isArray(v)){let M=0;for(let C=0;C<v.length;C++){let R=v[C],I=x(R,!0);u(R,y.__data,M),M+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else u(v,y.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,_,y.__data)}}function u(y,S,T){typeof y=="number"||typeof y=="boolean"?S[T]=y:y.isMatrix3?(S[T]=y.elements[0],S[T+1]=y.elements[1],S[T+2]=y.elements[2],S[T+3]=0,S[T+4]=y.elements[3],S[T+5]=y.elements[4],S[T+6]=y.elements[5],S[T+7]=0,S[T+8]=y.elements[6],S[T+9]=y.elements[7],S[T+10]=y.elements[8],S[T+11]=0):ArrayBuffer.isView(y)?S.set(y.subarray(0,S.length-T),T):y.toArray(S,T)}function h(y,S,T,E){let _=y.value,v=S+"_"+T;if(Array.isArray(_)){E[v]===void 0&&(E[v]=[]);let M=E[v],C=!1;for(let R=0;R<_.length;R++)d(_[R],M,R)===!0&&(C=!0);return C}return d(_,E,v)}function d(y,S,T){if(S[T]===void 0)return typeof y=="number"||typeof y=="boolean"?S[T]=y:ArrayBuffer.isView(y)?S[T]=y.slice():S[T]=y.clone(),!0;{let E=S[T];if(typeof y=="number"||typeof y=="boolean"){if(E!==y)return S[T]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(E.equals(y)===!1)return E.copy(y),!0}}return!1}function g(y){let S=y.uniforms,T=0,E=16;for(let v=0,M=S.length;v<M;v++){let C=Array.isArray(S[v])?S[v]:[S[v]];for(let R=0,I=C.length;R<I;R++){let N=C[R],L=Array.isArray(N.value)?N.value:[N.value],F=Array.isArray(S[v])||Array.isArray(N.value),q=T;for(let V=0,nt=L.length;V<nt;V++){let Y=L[V],st=x(Y,F),At=T%E,Lt=At%st.boundary,ue=At+Lt;T+=Lt,ue!==0&&E-ue<st.storage&&(T+=E-ue),V===0&&(q=T),T+=st.storage}let K=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new K((T-q)/Float32Array.BYTES_PER_ELEMENT),N.__offset=q}}let _=T%E;return _>0&&(T+=E-_),y.__size=T,y.__cache={},this}function x(y,S){let T={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(T.boundary=4,T.storage=4):y.isVector2?(T.boundary=8,T.storage=8):y.isVector3||y.isColor?(T.boundary=16,T.storage=12):y.isVector4?(T.boundary=16,T.storage=16):y.isMatrix3?(T.boundary=16,T.storage=48):y.isMatrix4?(T.boundary=16,T.storage=64):y.isTexture?$t("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(T.boundary=16,T.storage=y.byteLength):$t("WebGLRenderer: Unsupported uniform value type.",y),S===!0&&(T.boundary=16,T.storage=Math.ceil(T.storage/16)*16),T}function m(y){let S=y.target;S.removeEventListener("dispose",m),n.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function p(){for(let y in s)n.deleteBuffer(s[y]);s={},r={}}return{bind:a,update:o,dispose:p}}function Jb(){return Ps===null&&(Ps=new ml(Zb,16,16,Pr,ss),Ps.name="DFG_LUT",Ps.minFilter=Zn,Ps.magFilter=Zn,Ps.wrapS=Ms,Ps.wrapT=Ms,Ps.generateMipmaps=!1,Ps.needsUpdate=!0),Ps}var uy,fy,dy,py,my,gy,vy,xy,yy,_y,My,by,Sy,wy,Ty,Ey,Ay,Ry,Cy,Py,Iy,Ly,Dy,Uy,Ny,Fy,Oy,By,zy,ky,Hy,Vy,Gy,Wy,qy,Xy,Yy,Ky,$y,Zy,Jy,jy,Qy,t_,e_,n_,i_,s_,r_,a_,o_,l_,c_,h_,u_,f_,d_,p_,m_,g_,v_,x_,y_,__,M_,b_,S_,w_,T_,E_,A_,R_,C_,P_,I_,L_,D_,U_,N_,F_,O_,B_,z_,k_,H_,V_,G_,W_,q_,X_,Y_,K_,$_,Z_,J_,j_,Q_,t2,e2,n2,i2,s2,r2,a2,o2,l2,c2,h2,u2,f2,d2,p2,m2,g2,v2,x2,y2,_2,M2,b2,S2,w2,T2,E2,A2,R2,C2,P2,I2,L2,D2,U2,N2,F2,O2,B2,z2,k2,H2,V2,G2,ye,Bl,Pu,W2,Lg,q2,Sp,Et,Is,Ru,Y2,jg,Dg,Q2,tM,Qg,tv,eM,nM,iM,Lu,pM,ev,nv,iv,sv,rv,av,Ug,Ng,Fg,Og,Bg,wp,Tp,Ep,Mp,uo,ib,sb,Hg,lb,Cu,pb,gb,xb,_b,bb,Tb,Rp,Cp,Db,Ob,Bb,zb,kb,Zg,Fl,bp,qb,Xb,Pp,Ip,Yb,ov,Zb,Ps,Du,zl=zn(()=>{_p();_p();uy=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,fy=`#ifdef USE_ALPHAHASH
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
#endif`,dy=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,py=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,my=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,gy=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,vy=`#ifdef USE_AOMAP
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
#endif`,xy=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,yy=`#ifdef USE_BATCHING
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
#endif`,_y=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,My=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,by=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Sy=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,wy=`#ifdef USE_IRIDESCENCE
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
#endif`,Ty=`#ifdef USE_BUMPMAP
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
#endif`,Ey=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ay=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ry=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Cy=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Py=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Iy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Ly=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Dy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Uy=`#define PI 3.141592653589793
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
} // validated`,Ny=`vec3 transformedNormal = objectNormal;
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
#endif`,Fy=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Oy=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,By=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,zy=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ky="gl_FragColor = linearToOutputTexel( gl_FragColor );",Hy=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Vy=`#ifdef USE_ENVMAP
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
#endif`,Gy=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Wy=`#ifdef USE_ENVMAP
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
#endif`,qy=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Xy=`#ifdef USE_ENVMAP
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
#endif`,Yy=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ky=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,$y=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Zy=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Jy=`#ifdef USE_GRADIENTMAP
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
}`,jy=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Qy=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,t_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,e_=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,n_=`#ifdef USE_ANISOTROPY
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
#endif`,i_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,s_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,r_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,a_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,o_=`PhysicalMaterial material;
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
#endif`,l_=`uniform sampler2D dfgLUT;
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
}`,c_=`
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
#endif`,h_=`#if defined( RE_IndirectDiffuse )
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
#endif`,u_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,f_=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,d_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,p_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,m_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,g_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,v_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,x_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,y_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,__=`#if defined( USE_POINTS_UV )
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
#endif`,M_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,b_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,S_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,w_=`#if defined( USE_MORPHCOLORS )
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
#endif`,T_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,E_=`#ifdef USE_MORPHTARGETS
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
#endif`,A_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,R_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,C_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,P_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,I_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,L_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,D_=`#ifdef USE_NORMALMAP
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
#endif`,U_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,N_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,F_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,O_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,B_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,z_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,k_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,H_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,V_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,G_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,W_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,q_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,X_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Y_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,K_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,$_=`float getShadowMask() {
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
}`,Z_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,J_=`#ifdef USE_SKINNING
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
#endif`,j_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Q_=`#ifdef USE_SKINNING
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
#endif`,t2=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,e2=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,n2=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,i2=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,s2=`#ifdef USE_TRANSMISSION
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
#endif`,r2=`#ifdef USE_TRANSMISSION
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
#endif`,a2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,o2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,l2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,c2=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,h2=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,u2=`uniform sampler2D t2D;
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
}`,f2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,d2=`uniform float backgroundBlurriness;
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
}`,p2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,m2=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,g2=`#include <common>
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
}`,v2=`#if DEPTH_PACKING == 3200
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
}`,x2=`#define DISTANCE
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
}`,y2=`#define DISTANCE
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
}`,_2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,M2=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,b2=`uniform float scale;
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
}`,S2=`uniform vec3 diffuse;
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
}`,w2=`#include <common>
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
}`,T2=`uniform vec3 diffuse;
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
}`,E2=`#define LAMBERT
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
}`,A2=`#define LAMBERT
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
}`,R2=`#define MATCAP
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
}`,C2=`#define MATCAP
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
}`,P2=`#define NORMAL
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
}`,I2=`#define NORMAL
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
}`,L2=`#define PHONG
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
}`,D2=`#define PHONG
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
}`,U2=`#define STANDARD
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
}`,N2=`#define STANDARD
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
}`,F2=`#define TOON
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
}`,O2=`#define TOON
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
}`,B2=`uniform float size;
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
}`,z2=`uniform vec3 diffuse;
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
}`,k2=`#include <common>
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
}`,H2=`uniform vec3 color;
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
}`,V2=`uniform float rotation;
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
}`,G2=`uniform vec3 diffuse;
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
}`,ye={alphahash_fragment:uy,alphahash_pars_fragment:fy,alphamap_fragment:dy,alphamap_pars_fragment:py,alphatest_fragment:my,alphatest_pars_fragment:gy,aomap_fragment:vy,aomap_pars_fragment:xy,batching_pars_vertex:yy,batching_vertex:_y,begin_vertex:My,beginnormal_vertex:by,bsdfs:Sy,iridescence_fragment:wy,bumpmap_pars_fragment:Ty,clipping_planes_fragment:Ey,clipping_planes_pars_fragment:Ay,clipping_planes_pars_vertex:Ry,clipping_planes_vertex:Cy,color_fragment:Py,color_pars_fragment:Iy,color_pars_vertex:Ly,color_vertex:Dy,common:Uy,defaultnormal_vertex:Ny,displacementmap_pars_vertex:Fy,displacementmap_vertex:Oy,emissivemap_fragment:By,emissivemap_pars_fragment:zy,colorspace_fragment:ky,colorspace_pars_fragment:Hy,envmap_fragment:Vy,envmap_common_pars_fragment:Gy,envmap_pars_fragment:Wy,envmap_pars_vertex:qy,envmap_physical_pars_fragment:n_,envmap_vertex:Xy,fog_vertex:Yy,fog_pars_vertex:Ky,fog_fragment:$y,fog_pars_fragment:Zy,gradientmap_pars_fragment:Jy,lightmap_pars_fragment:jy,lights_lambert_fragment:Qy,lights_lambert_pars_fragment:t_,lights_pars_begin:e_,lights_toon_fragment:i_,lights_toon_pars_fragment:s_,lights_phong_fragment:r_,lights_phong_pars_fragment:a_,lights_physical_fragment:o_,lights_physical_pars_fragment:l_,lights_fragment_begin:c_,lights_fragment_maps:h_,lights_fragment_end:u_,lightprobes_pars_fragment:f_,logdepthbuf_fragment:d_,logdepthbuf_pars_fragment:p_,logdepthbuf_pars_vertex:m_,logdepthbuf_vertex:g_,map_fragment:v_,map_pars_fragment:x_,map_particle_fragment:y_,map_particle_pars_fragment:__,metalnessmap_fragment:M_,metalnessmap_pars_fragment:b_,morphinstance_vertex:S_,morphcolor_vertex:w_,morphnormal_vertex:T_,morphtarget_pars_vertex:E_,morphtarget_vertex:A_,normal_fragment_begin:R_,normal_fragment_maps:C_,normal_pars_fragment:P_,normal_pars_vertex:I_,normal_vertex:L_,normalmap_pars_fragment:D_,clearcoat_normal_fragment_begin:U_,clearcoat_normal_fragment_maps:N_,clearcoat_pars_fragment:F_,iridescence_pars_fragment:O_,opaque_fragment:B_,packing:z_,premultiplied_alpha_fragment:k_,project_vertex:H_,dithering_fragment:V_,dithering_pars_fragment:G_,roughnessmap_fragment:W_,roughnessmap_pars_fragment:q_,shadowmap_pars_fragment:X_,shadowmap_pars_vertex:Y_,shadowmap_vertex:K_,shadowmask_pars_fragment:$_,skinbase_vertex:Z_,skinning_pars_vertex:J_,skinning_vertex:j_,skinnormal_vertex:Q_,specularmap_fragment:t2,specularmap_pars_fragment:e2,tonemapping_fragment:n2,tonemapping_pars_fragment:i2,transmission_fragment:s2,transmission_pars_fragment:r2,uv_pars_fragment:a2,uv_pars_vertex:o2,uv_vertex:l2,worldpos_vertex:c2,background_vert:h2,background_frag:u2,backgroundCube_vert:f2,backgroundCube_frag:d2,cube_vert:p2,cube_frag:m2,depth_vert:g2,depth_frag:v2,distance_vert:x2,distance_frag:y2,equirect_vert:_2,equirect_frag:M2,linedashed_vert:b2,linedashed_frag:S2,meshbasic_vert:w2,meshbasic_frag:T2,meshlambert_vert:E2,meshlambert_frag:A2,meshmatcap_vert:R2,meshmatcap_frag:C2,meshnormal_vert:P2,meshnormal_frag:I2,meshphong_vert:L2,meshphong_frag:D2,meshphysical_vert:U2,meshphysical_frag:N2,meshtoon_vert:F2,meshtoon_frag:O2,points_vert:B2,points_frag:z2,shadow_vert:k2,shadow_frag:H2,sprite_vert:V2,sprite_frag:G2},Bl=class extends Vn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new vl(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new so(5,5,5),r=new re({name:"CubemapFromEquirect",uniforms:ca(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:en,blending:oa});r.uniforms.tEquirect.value=e;let a=new Zt(s,r),o=e.minFilter;return e.minFilter===Bi&&(e.minFilter=Zn),new ao(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},Pu=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new ao(1,10,null),this._boxMesh=new Zt(new so(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===$s||t.mapping===Cr?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ig(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Pg(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ig(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Pg(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};W2=256,Lg=256,q2=512,Sp=class{constructor(t){this._cubeMapGenerator=new Pu(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Au(6/r),16),W2),o=Math.min(2*a,Lg),l=2/o,c=2/a,f=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=Iu(a,!1,!1),i.texture.minFilter=Zn);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=X2());let h=this._blurMaterial.uniforms;return h.envMap.value=u.texture,h.falloff.value=-.5/(f*f),h.level.value=Math.log2(u.width/o),h.sourceSize.value=o,h.radius.value=a>16?Math.ceil(4*f/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===$s||t.mapping===Cr?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Au(s),Lg),q2);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Iu(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};Et={common:{diffuse:{value:new Vt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new oe},alphaMap:{value:null},alphaMapTransform:{value:new oe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new oe}},envmap:{envMap:{value:null},envMapRotation:{value:new oe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new oe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new oe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new oe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new oe},normalScale:{value:new de(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new oe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new oe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new oe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new oe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Vt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Vt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new oe},alphaTest:{value:0},uvTransform:{value:new oe}},sprite:{diffuse:{value:new Vt(16777215)},opacity:{value:1},center:{value:new de(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new oe},alphaMap:{value:null},alphaMapTransform:{value:new oe},alphaTest:{value:0}}},Is={basic:{uniforms:ii([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.fog]),vertexShader:ye.meshbasic_vert,fragmentShader:ye.meshbasic_frag},lambert:{uniforms:ii([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,Et.lights,{emissive:{value:new Vt(0)},envMapIntensity:{value:1}}]),vertexShader:ye.meshlambert_vert,fragmentShader:ye.meshlambert_frag},phong:{uniforms:ii([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,Et.lights,{emissive:{value:new Vt(0)},specular:{value:new Vt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ye.meshphong_vert,fragmentShader:ye.meshphong_frag},standard:{uniforms:ii([Et.common,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.roughnessmap,Et.metalnessmap,Et.fog,Et.lights,{emissive:{value:new Vt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ye.meshphysical_vert,fragmentShader:ye.meshphysical_frag},toon:{uniforms:ii([Et.common,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.gradientmap,Et.fog,Et.lights,{emissive:{value:new Vt(0)}}]),vertexShader:ye.meshtoon_vert,fragmentShader:ye.meshtoon_frag},matcap:{uniforms:ii([Et.common,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,{matcap:{value:null}}]),vertexShader:ye.meshmatcap_vert,fragmentShader:ye.meshmatcap_frag},points:{uniforms:ii([Et.points,Et.fog]),vertexShader:ye.points_vert,fragmentShader:ye.points_frag},dashed:{uniforms:ii([Et.common,Et.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ye.linedashed_vert,fragmentShader:ye.linedashed_frag},depth:{uniforms:ii([Et.common,Et.displacementmap]),vertexShader:ye.depth_vert,fragmentShader:ye.depth_frag},normal:{uniforms:ii([Et.common,Et.bumpmap,Et.normalmap,Et.displacementmap,{opacity:{value:1}}]),vertexShader:ye.meshnormal_vert,fragmentShader:ye.meshnormal_frag},sprite:{uniforms:ii([Et.sprite,Et.fog]),vertexShader:ye.sprite_vert,fragmentShader:ye.sprite_frag},background:{uniforms:{uvTransform:{value:new oe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ye.background_vert,fragmentShader:ye.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new oe}},vertexShader:ye.backgroundCube_vert,fragmentShader:ye.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ye.cube_vert,fragmentShader:ye.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ye.equirect_vert,fragmentShader:ye.equirect_frag},distance:{uniforms:ii([Et.common,Et.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ye.distance_vert,fragmentShader:ye.distance_frag},shadow:{uniforms:ii([Et.lights,Et.fog,{color:{value:new Vt(0)},opacity:{value:1}}]),vertexShader:ye.shadow_vert,fragmentShader:ye.shadow_frag}};Is.physical={uniforms:ii([Is.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new oe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new oe},clearcoatNormalScale:{value:new de(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new oe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new oe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new oe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new oe},sheen:{value:0},sheenColor:{value:new Vt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new oe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new oe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new oe},transmissionSamplerSize:{value:new de},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new oe},attenuationDistance:{value:0},attenuationColor:{value:new Vt(0)},specularColor:{value:new Vt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new oe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new oe},anisotropyVector:{value:new de},anisotropyMap:{value:null},anisotropyMapTransform:{value:new oe}}]),vertexShader:ye.meshphysical_vert,fragmentShader:ye.meshphysical_frag};Ru={r:0,b:0,g:0},Y2=new xe,jg=new oe;jg.set(-1,0,0,0,1,0,0,0,1);Dg=256,Q2=3,tM=20,Qg=256,tv=16,eM=3,nM=new W,iM=new Vt,Lu=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Pu(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:a=256,position:o=nM}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),f=this._getSourceTarget(!0);e>0&&(f.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,h=l.autoClearColor,d=l.autoClearDepth,g=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(iM));let m=new ao(i,s,f);return m.position.copy(o),m.update(l,t),l.autoClear=u,l.autoClearColor=h,l.autoClearDepth=d,l.autoClearStencil=g,t.background=x,e>0&&(f.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Dg,Au(t))}_fromTexture(t,e){t.mapping===$s||t.mapping===Cr?this._setSize(t.image.length===0?Dg:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=Iu(t,!1,!1),i=Math.log2(t)-Q2;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Iu(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=sM(),this._integrationMaterial=rM());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/tv);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-eM)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Qg*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=aM());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,i),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,i)}};pM={[Od]:"LINEAR_TONE_MAPPING",[Bd]:"REINHARD_TONE_MAPPING",[zd]:"CINEON_TONE_MAPPING",[kd]:"ACES_FILMIC_TONE_MAPPING",[Vd]:"AGX_TONE_MAPPING",[Gd]:"NEUTRAL_TONE_MAPPING",[Hd]:"CUSTOM_TONE_MAPPING"};ev=new Hn,nv=new Ys(1,1),iv=new yl(1),sv=new ll,rv=new Eh,av=new vl,Ug=[],Ng=[],Fg=new Float32Array(16),Og=new Float32Array(9),Bg=new Float32Array(4);wp=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=NM(e.type)}},Tp=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=eb(e.type)}},Ep=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],i)}}},Mp=/(\w+)(\])?(\[|\.)?/g;uo=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);nb(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};ib=37297,sb=0;Hg=new oe;lb={[Od]:"Linear",[Bd]:"Reinhard",[zd]:"Cineon",[kd]:"ACESFilmic",[Vd]:"AgX",[Gd]:"Neutral",[Hd]:"Custom"};Cu=new W;pb=/^[ \t]*#include +<([\w\d./]+)>/gm;gb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;xb={[Tl]:"SHADOWMAP_TYPE_PCF",[oo]:"SHADOWMAP_TYPE_VSM"};_b={[Cr]:"ENVMAP_MODE_REFRACTION"};bb={[Fd]:"ENVMAP_BLENDING_MULTIPLY",[cg]:"ENVMAP_BLENDING_MIX",[hg]:"ENVMAP_BLENDING_ADD"};Tb=0,Rp=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Cp(t),e.set(t,i)),i}},Cp=class{constructor(t){this.id=Tb++,this.code=t,this.usedTimes=0}};Db=0;Ob=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Bb=`uniform sampler2D shadow_pass;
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
}`,zb=[new W(1,0,0),new W(-1,0,0),new W(0,1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1)],kb=[new W(0,-1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1),new W(0,-1,0),new W(0,-1,0)],Zg=new xe,Fl=new W,bp=new W;qb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Xb=`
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

}`,Pp=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new _l(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new re({vertexShader:qb,fragmentShader:Xb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Zt(new In(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ip=class extends ws{constructor(t,e){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,f=null,u=null,h=null,d=null,g=null,x=typeof XRWebGLBinding<"u",m=new Pp,p={},y=e.getContextAttributes(),S=null,T=null,E=[],_=[],v=new de,M=null,C=null,R=new ui;R.viewport=new Se;let I=new ui;I.viewport=new Se;let N=[R,I],L=new Hh,F=null,q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(tt){let _t=E[tt];return _t===void 0&&(_t=new eo,E[tt]=_t),_t.getTargetRaySpace()},this.getControllerGrip=function(tt){let _t=E[tt];return _t===void 0&&(_t=new eo,E[tt]=_t),_t.getGripSpace()},this.getHand=function(tt){let _t=E[tt];return _t===void 0&&(_t=new eo,E[tt]=_t),_t.getHandSpace()};function K(tt){let _t=_.indexOf(tt.inputSource);if(_t===-1)return;let Dt=E[_t];Dt!==void 0&&(Dt.update(tt.inputSource,tt.frame,c||a),Dt.dispatchEvent({type:tt.type,data:tt.inputSource}))}function V(){s.removeEventListener("select",K),s.removeEventListener("selectstart",K),s.removeEventListener("selectend",K),s.removeEventListener("squeeze",K),s.removeEventListener("squeezestart",K),s.removeEventListener("squeezeend",K),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",nt);for(let tt=0;tt<E.length;tt++){let _t=_[tt];_t!==null&&(_[tt]=null,E[tt].disconnect(_t))}F=null,q=null,m.reset();for(let tt in p)delete p[tt];if(t.setRenderTarget(S),d=null,h=null,u=null,s=null,T=null,ue.stop(),i.isPresenting=!1,t.setPixelRatio(M),t.setSize(v.width,v.height,!1),C!==null){let tt=C.camera;tt.fov=C.fov,tt.zoom=C.zoom,tt.updateProjectionMatrix(),C=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(tt){r=tt,i.isPresenting===!0&&$t("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(tt){o=tt,i.isPresenting===!0&&$t("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(tt){c=tt},this.getBaseLayer=function(){return h!==null?h:d},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(tt){if(s=tt,s!==null){if(S=t.getRenderTarget(),s.addEventListener("select",K),s.addEventListener("selectstart",K),s.addEventListener("selectend",K),s.addEventListener("squeeze",K),s.addEventListener("squeezestart",K),s.addEventListener("squeezeend",K),s.addEventListener("end",V),s.addEventListener("inputsourceschange",nt),y.xrCompatible!==!0&&await e.makeXRCompatible(),M=t.getPixelRatio(),t.getSize(v),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Dt=null,Gt=null,St=null;y.depth&&(St=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Dt=y.stencil?Cs:Ss,Gt=y.stencil?la:is);let ae={colorFormat:e.RGBA8,depthFormat:St,scaleFactor:r};u=this.getBinding(),h=u.createProjectionLayer(ae),s.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),T=new Vn(h.textureWidth,h.textureHeight,{format:zi,type:Ti,depthTexture:new Ys(h.textureWidth,h.textureHeight,Gt,void 0,void 0,void 0,void 0,void 0,void 0,Dt),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let Dt={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,Dt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),T=new Vn(d.framebufferWidth,d.framebufferHeight,{format:zi,type:Ti,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),ue.setContext(s),ue.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function nt(tt){for(let _t=0;_t<tt.removed.length;_t++){let Dt=tt.removed[_t],Gt=_.indexOf(Dt);Gt>=0&&(_[Gt]=null,E[Gt].disconnect(Dt))}for(let _t=0;_t<tt.added.length;_t++){let Dt=tt.added[_t],Gt=_.indexOf(Dt);if(Gt===-1){for(let ae=0;ae<E.length;ae++)if(ae>=_.length){_.push(Dt),Gt=ae;break}else if(_[ae]===null){_[ae]=Dt,Gt=ae;break}if(Gt===-1)break}let St=E[Gt];St&&St.connect(Dt)}}function Y(tt,_t){_t===null?tt.matrixWorld.copy(tt.matrix):tt.matrixWorld.multiplyMatrices(_t.matrixWorld,tt.matrix),tt.matrixWorldInverse.copy(tt.matrixWorld).invert()}this.updateCamera=function(tt){if(s===null)return;let _t=tt.near,Dt=tt.far;m.texture!==null&&(m.depthNear>0&&(_t=m.depthNear),m.depthFar>0&&(Dt=m.depthFar)),L.near=I.near=R.near=_t,L.far=I.far=R.far=Dt,(F!==L.near||q!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),F=L.near,q=L.far),L.layers.mask=tt.layers.mask|6,R.layers.mask=L.layers.mask&-5,I.layers.mask=L.layers.mask&-3;let Gt=tt.parent,St=L.cameras;Y(L,Gt);for(let ae=0;ae<St.length;ae++)Y(St[ae],Gt);L.projectionMatrix.copy(R.projectionMatrix),L.projectionMatrixInverse.copy(R.projectionMatrixInverse),C===null&&tt.isPerspectiveCamera&&(C={camera:tt,fov:tt.fov,zoom:tt.zoom}),st(tt,L,Gt)};function st(tt,_t,Dt){Dt===null?tt.matrix.copy(_t.matrixWorld):(tt.matrix.copy(Dt.matrixWorld),tt.matrix.invert(),tt.matrix.multiply(_t.matrixWorld)),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.updateMatrixWorld(!0),tt.projectionMatrix.copy(_t.projectionMatrix),tt.projectionMatrixInverse.copy(_t.projectionMatrixInverse),tt.isPerspectiveCamera&&(tt.fov=Sh*2*Math.atan(1/tt.projectionMatrix.elements[5]),tt.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(h===null&&d===null))return l},this.setFoveation=function(tt){l=tt,h!==null&&(h.fixedFoveation=tt),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=tt)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(L)},this.getCameraTexture=function(tt){return p[tt]};let At=null;function Lt(tt,_t){if(f=_t.getViewerPose(c||a),g=_t,f!==null){let Dt=f.views;d!==null&&(t.setRenderTargetFramebuffer(T,d.framebuffer),t.setRenderTarget(T));let Gt=!1;Dt.length!==L.cameras.length&&(L.cameras.length=0,Gt=!0);for(let Yt=0;Yt<Dt.length;Yt++){let De=Dt[Yt],Ge=null;if(d!==null)Ge=d.getViewport(De);else{let Kn=u.getViewSubImage(h,De);Ge=Kn.viewport,Yt===0&&(t.setRenderTargetTextures(T,Kn.colorTexture,Kn.depthStencilTexture),t.setRenderTarget(T))}let Ee=N[Yt];Ee===void 0&&(Ee=new ui,Ee.layers.enable(Yt),Ee.viewport=new Se,N[Yt]=Ee),Ee.matrix.fromArray(De.transform.matrix),Ee.matrix.decompose(Ee.position,Ee.quaternion,Ee.scale),Ee.projectionMatrix.fromArray(De.projectionMatrix),Ee.projectionMatrixInverse.copy(Ee.projectionMatrix).invert(),Ee.viewport.set(Ge.x,Ge.y,Ge.width,Ge.height),Yt===0&&(L.matrix.copy(Ee.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),Gt===!0&&L.cameras.push(Ee)}let St=s.enabledFeatures;if(St&&St.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=i.getBinding();let Yt=u.getDepthInformation(Dt[0]);Yt&&Yt.isValid&&Yt.texture&&m.init(Yt,s.renderState)}if(St&&St.includes("camera-access")&&x){t.state.unbindTexture(),u=i.getBinding();for(let Yt=0;Yt<Dt.length;Yt++){let De=Dt[Yt].camera;if(De){let Ge=p[De];Ge||(Ge=new _l,p[De]=Ge);let Ee=u.getCameraImage(De);Ge.sourceTexture=Ee}}}}for(let Dt=0;Dt<E.length;Dt++){let Gt=_[Dt],St=E[Dt];Gt!==null&&St!==void 0&&St.update(Gt,_t,c||a)}At&&At(tt,_t),_t.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:_t}),g=null}let ue=new Jg;ue.setAnimationLoop(Lt),this.setAnimationLoop=function(tt){At=tt},this.dispose=function(){}}},Yb=new xe,ov=new oe;ov.set(-1,0,0,0,1,0,0,0,1);Zb=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ps=null;Du=class{constructor(t={}){let{canvas:e=bg(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:h=!1,outputBufferType:d=Ti}=t;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=a;let x=d,m=new Set([Zh,$h,Kh]),p=new Set([Ti,is,co,la,Xh,Yh]),y=new Uint32Array(4),S=new Int32Array(4),T={textures:[],min:[],max:[],resolution:[],intensity:[]},E=null,_=null,v=[],M=[],C=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Rs,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,I=!1,N=null,L=null,F=null,q=null;this._outputColorSpace=Si;let K=0,V=0,nt=null,Y=-1,st=null,At=new Se,Lt=new Se,ue=null,tt=new Vt(0),_t=0,Dt=e.width,Gt=e.height,St=1,ae=null,dn=null,Yt=new Se(0,0,Dt,Gt),De=new Se(0,0,Dt,Gt),Ge=!1,Ee=new ra,Kn=new Ah,pn=!1,Li=!1,je=new xe,Ki=new W,$n=new Se,_i={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Di=!1;function Ui(){return nt===null?St:1}let U=i;function Ni(w,D){return e.getContext(w,D)}let Qe,tn,gt,Rn,Qt,ce,A,b,O,rt,et,dt,vt,j,Q,mt,Nt,P,$,at,ct,Mt,wt;try{let w={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:f,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",me,!1),e.addEventListener("webglcontextrestored",kt,!1),e.addEventListener("webglcontextcreationerror",Tt,!1),U===null){let D="webgl2";if(U=Ni(D,w),U===null)throw Ni(D)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}te()}catch(w){throw e.removeEventListener("webglcontextlost",me,!1),e.removeEventListener("webglcontextrestored",kt,!1),e.removeEventListener("webglcontextcreationerror",Tt,!1),ee("WebGLRenderer: "+w.message),w}function te(){Qe=new lM(U),Qe.init(),ct=new Wb(U,Qe),tn=new J2(U,Qe,t,ct),gt=new Vb(U,Qe),tn.reversedDepthBuffer&&h&&gt.buffers.depth.setReversed(!0),L=U.createFramebuffer(),F=U.createFramebuffer(),q=U.createFramebuffer(),Rn=new uM(U),Qt=new Rb,ce=new Gb(U,Qe,gt,Qt,tn,ct,Rn),A=new oM(R),b=new hy(U),Mt=new $2(U,b),O=new cM(U,b,Rn,Mt),rt=new dM(U,O,b,Mt,Rn),P=new fM(U,tn,ce),Q=new j2(Qt),et=new Ab(R,A,Qe,tn,Mt,Q),dt=new Kb(R,Qt),vt=new Pb,j=new Fb(Qe),Nt=new K2(R,A,gt,rt,g,l),mt=new Hb(R,rt,tn),wt=new $b(U,Rn,tn,gt),$=new Z2(U,Qe,Rn),at=new hM(U,Qe,Rn),Rn.programs=et.programs,R.capabilities=tn,R.extensions=Qe,R.properties=Qt,R.renderLists=vt,R.shadowMap=mt,R.state=gt,R.info=Rn}x!==Ti&&(C=new mM(x,e.width,e.height,o,s,r));let ot=new Ip(R,U);this.xr=ot,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let w=Qe.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=Qe.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return St},this.setPixelRatio=function(w){w===void 0||w===St||(St=w,this.setSize(Dt,Gt,!1))},this.getSize=function(w){return w.set(Dt,Gt)},this.setSize=function(w,D,X=!0){if(ot.isPresenting){$t("WebGLRenderer: Can't change size while VR device is presenting.");return}Dt=w,Gt=D,e.width=Math.floor(w*St),e.height=Math.floor(D*St),X===!0&&(e.style.width=w+"px",e.style.height=D+"px"),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,w,D)},this.getDrawingBufferSize=function(w){return w.set(Dt*St,Gt*St).floor()},this.setDrawingBufferSize=function(w,D,X){Dt=w,Gt=D,St=X,e.width=Math.floor(w*X),e.height=Math.floor(D*X),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,w,D)},this.setEffects=function(w){if(x===Ti){ee("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let D=0;D<w.length;D++)if(w[D].isOutputPass===!0){$t("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(At)},this.getViewport=function(w){return w.copy(Yt)},this.setViewport=function(w,D,X,B){w.isVector4?Yt.set(w.x,w.y,w.z,w.w):Yt.set(w,D,X,B),gt.viewport(At.copy(Yt).multiplyScalar(Ui()).round())},this.getScissor=function(w){return w.copy(De)},this.setScissor=function(w,D,X,B){w.isVector4?De.set(w.x,w.y,w.z,w.w):De.set(w,D,X,B),gt.scissor(Lt.copy(De).multiplyScalar(Ui()).round())},this.getScissorTest=function(){return Ge},this.setScissorTest=function(w){gt.setScissorTest(Ge=w)},this.setOpaqueSort=function(w){ae=w},this.setTransparentSort=function(w){dn=w},this.getClearColor=function(w){return w.copy(Nt.getClearColor())},this.setClearColor=function(){Nt.setClearColor(...arguments)},this.getClearAlpha=function(){return Nt.getClearAlpha()},this.setClearAlpha=function(){Nt.setClearAlpha(...arguments)},this.clear=function(w=!0,D=!0,X=!0){let B=0;if(w){let H=!1;if(nt!==null){let xt=nt.texture.format;H=m.has(xt)}if(H){let xt=nt.texture.type,Ft=p.has(xt),yt=Nt.getClearColor(),Ct=Nt.getClearAlpha(),Wt=yt.r,ie=yt.g,Ae=yt.b;Ft?(y[0]=Wt,y[1]=ie,y[2]=Ae,y[3]=Ct,U.clearBufferuiv(U.COLOR,0,y)):(S[0]=Wt,S[1]=ie,S[2]=Ae,S[3]=Ct,U.clearBufferiv(U.COLOR,0,S))}else B|=U.COLOR_BUFFER_BIT}D&&(B|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),X&&(B|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B!==0&&U.clear(B)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),N=w},this.dispose=function(){e.removeEventListener("webglcontextlost",me,!1),e.removeEventListener("webglcontextrestored",kt,!1),e.removeEventListener("webglcontextcreationerror",Tt,!1),C!==null&&C.dispose(),Nt.dispose(),vt.dispose(),j.dispose(),ce.dispose(),Qt.dispose(),A.dispose(),rt.dispose(),O.dispose(),Mt.dispose(),wt.dispose(),et.dispose(),ot.dispose(),ot.removeEventListener("sessionstart",i0),ot.removeEventListener("sessionend",s0),$r.stop()};function me(w){w.preventDefault(),cp("WebGLRenderer: Context Lost."),I=!0}function kt(){cp("WebGLRenderer: Context Restored."),I=!1;let w=Rn.autoReset,D=mt.enabled,X=mt.autoUpdate,B=mt.needsUpdate,H=mt.type;te(),Rn.autoReset=w,mt.enabled=D,mt.autoUpdate=X,mt.needsUpdate=B,mt.type=H}function Tt(w){ee("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function ve(w){let D=w.target;D.removeEventListener("dispose",ve),Mn(D)}function Mn(w){$i(w),Qt.remove(w)}function $i(w){let D=Qt.get(w).programs;D!==void 0&&(D.forEach(function(X){et.releaseProgram(X)}),(w.isShaderMaterial||w.isNodeMaterial)&&et.releaseShaderCache(w))}this.renderBufferDirect=function(w,D,X,B,H,xt){D===null&&(D=_i);let Ft=H.isMesh&&H.matrixWorld.determinantAffine()<0,yt=yx(w,D,X,B,H);gt.setMaterial(B,Ft);let Ct=X.index,Wt=1;if(B.wireframe===!0){if(Ct=O.getWireframeAttribute(X),Ct===void 0)return;Wt=2}let ie=X.drawRange,Ae=X.attributes.position,zt=ie.start*Wt,Me=(ie.start+ie.count)*Wt;xt!==null&&(zt=Math.max(zt,xt.start*Wt),Me=Math.min(Me,(xt.start+xt.count)*Wt)),Ct!==null?(zt=Math.max(zt,0),Me=Math.min(Me,Ct.count)):Ae!=null&&(zt=Math.max(zt,0),Me=Math.min(Me,Ae.count));let mn=Me-zt;if(mn<0||mn===1/0)return;Mt.setup(H,B,yt,X,Ct);let Ye,We=$;if(Ct!==null&&(Ye=b.get(Ct),We=at,We.setIndex(Ye)),H.isMesh)B.wireframe===!0?(gt.setLineWidth(B.wireframeLinewidth*Ui()),We.setMode(U.LINES)):We.setMode(U.TRIANGLES);else if(H.isLine){let Qn=B.linewidth;Qn===void 0&&(Qn=1),gt.setLineWidth(Qn*Ui()),H.isLineSegments?We.setMode(U.LINES):H.isLineLoop?We.setMode(U.LINE_LOOP):We.setMode(U.LINE_STRIP)}else H.isPoints?We.setMode(U.POINTS):H.isSprite&&We.setMode(U.TRIANGLES);if(H.isBatchedMesh)if(Qe.get("WEBGL_multi_draw"))We.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let Qn=H._multiDrawStarts,Ot=H._multiDrawCounts,hi=H._multiDrawCount,Ue=Ct?b.get(Ct).bytesPerElement:1,Zr=Qt.get(B).currentProgram.getUniforms();for(let ti=0;ti<hi;ti++)Zr.setValue(U,"_gl_DrawID",ti),We.render(Qn[ti]/Ue,Ot[ti])}else if(H.isInstancedMesh)We.renderInstances(zt,mn,H.count);else if(X.isInstancedBufferGeometry){let Qn=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Ot=Math.min(X.instanceCount,Qn);We.renderInstances(zt,mn,Ot)}else We.render(zt,mn)};function n0(w,D,X,B){N!==null&&w.isNodeMaterial&&N.setObject(B,w),pn===!0&&Q.setState(w,X,!1),w.transparent===!0&&w.side===Xe&&w.forceSinglePass===!1?(w.side=en,w.needsUpdate=!0,jo(w,D,B),w.side=As,w.needsUpdate=!0,jo(w,D,B),w.side=Xe):jo(w,D,B)}this.compile=function(w,D,X=null){X===null&&(X=w),N!==null&&N.renderStart(w,D,X),_=j.get(X),_.init(D),M.push(_),X.traverseVisible(function(H){H.isLight&&H.layers.test(D.layers)&&(_.pushLight(H),H.castShadow&&_.pushShadow(H))}),w!==X&&w.traverseVisible(function(H){H.isLight&&H.layers.test(D.layers)&&(_.pushLight(H),H.castShadow&&_.pushShadow(H))}),_.setupLights(),N!==null&&N.updateLights(_.state.lightsArray),Li=this.localClippingEnabled,pn=Q.init(this.clippingPlanes,Li),pn===!0&&Q.setGlobalState(this.clippingPlanes,D),N!==null&&mt.render(_.state.shadowsArray,X,D);let B=new Set;return w.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let xt=H.material;if(xt)if(Array.isArray(xt))for(let Ft=0;Ft<xt.length;Ft++){let yt=xt[Ft];n0(yt,X,D,H),B.add(yt)}else n0(xt,X,D,H),B.add(xt)}),_=M.pop(),N!==null&&N.renderEnd(),B},this.compileAsync=function(w,D,X=null){let B=this.compile(w,D,X);return new Promise(H=>{function xt(){if(B.forEach(function(Ft){let Ct=Qt.get(Ft).currentProgram;(Ct===void 0||Ct.isReady())&&B.delete(Ft)}),B.size===0){H(w);return}setTimeout(xt,10)}Qe.get("KHR_parallel_shader_compile")!==null?xt():setTimeout(xt,10)})};let jf=null;function vx(w){jf&&jf(w)}function i0(){$r.stop()}function s0(){$r.start()}let $r=new Jg;$r.setAnimationLoop(vx),typeof self<"u"&&$r.setContext(self),this.setAnimationLoop=function(w){jf=w,ot.setAnimationLoop(w),w===null?$r.stop():$r.start()},ot.addEventListener("sessionstart",i0),ot.addEventListener("sessionend",s0),this.render=function(w,D){if(D!==void 0&&D.isCamera!==!0){ee("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;N!==null&&N.renderStart(w,D);let X=ot.enabled===!0&&ot.isPresenting===!0,B=C!==null&&(nt===null||X)&&C.begin(R,nt);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),D.parent===null&&D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),ot.enabled===!0&&ot.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(ot.cameraAutoUpdate===!0&&ot.updateCamera(D),D=ot.getCamera()),w.isScene===!0&&w.onBeforeRender(R,w,D,nt),_=j.get(w,M.length),_.init(D),_.state.textureUnits=ce.getTextureUnits(),M.push(_),je.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),D.isArrayCamera?Kn.setFromArrayCamera(D):Ee.setFromProjectionMatrix(je,Oi,D.reversedDepth),Li=this.localClippingEnabled,pn=Q.init(this.clippingPlanes,Li),E=vt.get(w,v.length),E.init(),v.push(E),this.info.render.frame++,ot.enabled===!0&&ot.isPresenting===!0){let Ft=R.xr.getDepthSensingMesh();Ft!==null&&Qf(Ft,D,-1/0,R.sortObjects)}Qf(w,D,0,R.sortObjects),E.finish(),N!==null&&N.updateLights(_.state.lightsArray),R.sortObjects===!0&&E.sort(ae,dn),Di=ot.enabled===!1||ot.isPresenting===!1||ot.hasDepthSensing()===!1,Di&&Nt.addToRenderList(E,w),this.info.autoReset===!0&&this.info.reset(),pn===!0&&Q.beginShadows();let H=_.state.shadowsArray;if(mt.render(H,w,D),pn===!0&&Q.endShadows(),(B&&C.hasRenderPass())===!1){let Ft=E.opaque,yt=E.transmissive;if(_.setupLights(),D.isArrayCamera){let Ct=D.cameras;if(yt.length>0)for(let Wt=0,ie=Ct.length;Wt<ie;Wt++){let Ae=Ct[Wt];a0(Ft,yt,w,Ae)}Di&&Nt.render(w);for(let Wt=0,ie=Ct.length;Wt<ie;Wt++){let Ae=Ct[Wt];r0(E,w,Ae,Ae.viewport)}}else yt.length>0&&a0(Ft,yt,w,D),Di&&Nt.render(w),r0(E,w,D)}nt!==null&&V===0&&(ce.updateMultisampleRenderTarget(nt),ce.updateRenderTargetMipmap(nt)),B&&C.end(R),w.isScene===!0&&w.onAfterRender(R,w,D),Mt.resetDefaultState(),Y=-1,st=null,M.pop(),M.length>0?(_=M[M.length-1],ce.setTextureUnits(_.state.textureUnits),pn===!0&&Q.setGlobalState(R.clippingPlanes,_.state.camera)):_=null,v.pop(),v.length>0?E=v[v.length-1]:E=null,N!==null&&N.renderEnd()};function Qf(w,D,X,B){if(w.visible===!1)return;if(w.layers.test(D.layers)){if(w.isGroup)X=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(D);else if(w.isLight)_.pushLight(w),w.castShadow&&_.pushShadow(w);else if(w.isSprite){let Ft=D.isArrayCamera?Kn:Ee;if(!w.frustumCulled||w.intersectsFrustum(Ft)){B&&$n.setFromMatrixPosition(w.matrixWorld).applyMatrix4(je);let yt=rt.update(w),Ct=w.material;Ct.visible&&E.push(w,yt,Ct,X,$n.z,null,D)}}else if(w.isMesh||w.isLine||w.isPoints){let Ft=D.isArrayCamera?Kn:Ee;if(!w.frustumCulled||w.intersectsFrustum(Ft)){let yt=rt.update(w),Ct=w.material;if(B&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),$n.copy(w.boundingSphere.center)):(yt.boundingSphere===null&&yt.computeBoundingSphere(),$n.copy(yt.boundingSphere.center)),$n.applyMatrix4(w.matrixWorld).applyMatrix4(je)),Array.isArray(Ct)){let Wt=yt.groups;for(let ie=0,Ae=Wt.length;ie<Ae;ie++){let zt=Wt[ie],Me=Ct[zt.materialIndex];Me&&Me.visible&&E.push(w,yt,Me,X,$n.z,zt,D)}}else Ct.visible&&E.push(w,yt,Ct,X,$n.z,null,D)}}}let xt=w.children;for(let Ft=0,yt=xt.length;Ft<yt;Ft++)Qf(xt[Ft],D,X,B)}function r0(w,D,X,B){let{opaque:H,transmissive:xt,transparent:Ft}=w;_.setupLightsView(X),pn===!0&&Q.setGlobalState(R.clippingPlanes,X),B&&gt.viewport(At.copy(B)),H.length>0&&Oc(H,D,X),xt.length>0&&Oc(xt,D,X),Ft.length>0&&Oc(Ft,D,X),gt.buffers.depth.setTest(!0),gt.buffers.depth.setMask(!0),gt.buffers.color.setMask(!0),gt.setPolygonOffset(!1)}function a0(w,D,X,B){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;if(_.state.transmissionRenderTarget[B.id]===void 0){let zt=Qe.has("EXT_color_buffer_half_float")||Qe.has("EXT_color_buffer_float");_.state.transmissionRenderTarget[B.id]=new Vn(1,1,{generateMipmaps:!0,type:zt?ss:Ti,minFilter:Bi,samples:Math.max(4,tn.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:be.workingColorSpace})}let xt=_.state.transmissionRenderTarget[B.id],Ft=B.viewport||At;xt.setSize(Ft.z*R.transmissionResolutionScale,Ft.w*R.transmissionResolutionScale);let yt=R.getRenderTarget(),Ct=R.getActiveCubeFace(),Wt=R.getActiveMipmapLevel();R.setRenderTarget(xt),R.getClearColor(tt),_t=R.getClearAlpha(),_t<1&&R.setClearColor(16777215,.5),R.clear(),Di&&Nt.render(X);let ie=R.toneMapping;R.toneMapping=Rs;let Ae=B.viewport;if(B.viewport!==void 0&&(B.viewport=void 0),_.setupLightsView(B),pn===!0&&Q.setGlobalState(R.clippingPlanes,B),Oc(w,X,B),ce.updateMultisampleRenderTarget(xt),ce.updateRenderTargetMipmap(xt),Qe.has("WEBGL_multisampled_render_to_texture")===!1){let zt=!1;for(let Me=0,mn=D.length;Me<mn;Me++){let Ye=D[Me],{object:We,geometry:Qn,material:Ot,group:hi}=Ye;if(Ot.side===Xe&&We.layers.test(B.layers)){let Ue=Ot.side;Ot.side=en,Ot.needsUpdate=!0,o0(We,X,B,Qn,Ot,hi),Ot.side=Ue,Ot.needsUpdate=!0,zt=!0}}zt===!0&&(ce.updateMultisampleRenderTarget(xt),ce.updateRenderTargetMipmap(xt))}R.setRenderTarget(yt,Ct,Wt),R.setClearColor(tt,_t),Ae!==void 0&&(B.viewport=Ae),R.toneMapping=ie}function Oc(w,D,X){let B=D.isScene===!0?D.overrideMaterial:null;for(let H=0,xt=w.length;H<xt;H++){let Ft=w[H],{object:yt,geometry:Ct,group:Wt}=Ft,ie=Ft.material;ie.allowOverride===!0&&B!==null&&(ie=B),yt.layers.test(X.layers)&&o0(yt,D,X,Ct,ie,Wt)}}function o0(w,D,X,B,H,xt){N!==null&&H.isNodeMaterial&&N.setObject(w,H),w.onBeforeRender(R,D,X,B,H,xt),w.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),H.onBeforeRender(R,D,X,B,w,xt),H.transparent===!0&&H.side===Xe&&H.forceSinglePass===!1?(H.side=en,H.needsUpdate=!0,R.renderBufferDirect(X,D,B,H,w,xt),H.side=As,H.needsUpdate=!0,R.renderBufferDirect(X,D,B,H,w,xt),H.side=Xe):R.renderBufferDirect(X,D,B,H,w,xt),w.onAfterRender(R,D,X,B,H,xt)}function l0(w){let D=0;for(let X of w)X.texture!==null&&D++;return D}function jo(w,D,X){D.isScene!==!0&&(D=_i);let B=Qt.get(w),H=_.state.lights,xt=_.state.shadowsArray,Ft=H.state.version,yt=et.getParameters(w,H.state,xt,D,X,_.state.lightProbeGridArray),Ct=et.getProgramCacheKey(yt),Wt=B.programs;B.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?D.environment:null,B.fog=D.fog;let ie=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;B.envMap=A.get(w.envMap||B.environment,ie),B.envMapRotation=B.environment!==null&&w.envMap===null?D.environmentRotation:w.envMapRotation,Wt===void 0&&(w.addEventListener("dispose",ve),Wt=new Map,B.programs=Wt,B.programVariants=new Map);let Ae=Wt.get(Ct);if(Ae!==void 0){if(B.currentProgram===Ae&&B.lightsStateVersion===Ft)return h0(w,yt),Ae}else yt.uniforms=et.getUniforms(w),N!==null&&w.isNodeMaterial&&N.build(w,X,yt),w.onBeforeCompile(yt,R),Ae=et.acquireProgram(yt,Ct),Wt.set(Ct,Ae),B.uniforms=yt.uniforms;let zt=B.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(zt.clippingPlanes=Q.uniform),h0(w,yt),B.needsLights=Mx(w),B.lightsStateVersion=Ft,B.needsLights&&(zt.ambientLightColor.value=H.state.ambient,zt.sunLights.value=H.state.sun,zt.sunLightShadows.value=H.state.sunShadow,zt.directionalLights.value=H.state.directional,zt.directionalLightShadows.value=H.state.directionalShadow,zt.spotLights.value=H.state.spot,zt.spotLightShadows.value=H.state.spotShadow,zt.rectAreaLights.value=H.state.rectArea,zt.ltc_1.value=H.state.rectAreaLTC1,zt.ltc_2.value=H.state.rectAreaLTC2,zt.pointLights.value=H.state.point,zt.pointLightShadows.value=H.state.pointShadow,zt.hemisphereLights.value=H.state.hemi,zt.sunShadowMatrix.value=H.state.sunShadowMatrix,zt.sunShadowCascade.value=H.state.sunShadowCascade,zt.directionalShadowMatrix.value=H.state.directionalShadowMatrix,zt.spotLightMatrix.value=H.state.spotLightMatrix,zt.spotLightMap.value=H.state.spotLightMap,zt.pointShadowMatrix.value=H.state.pointShadowMatrix),B.numLightProbeGrids=l0(_.state.lightProbeGridArray),B.currentProgram=Ae,B.uniformsList=null,Ae}function xx(w,D,X,B,H){let xt=Qt.get(w),Ft=xt.currentProgram.id+","+B+","+H,yt=xt.programVariants.get(Ft);return yt===void 0?(yt=jo(w,D,X),xt.programVariants.set(Ft,yt)):(xt.currentProgram=yt,xt.uniformsList=null,xt.outputColorSpace=B,xt.toneMapping=H),yt}function c0(w){if(w.uniformsList===null){let D=w.currentProgram.getUniforms();w.uniformsList=uo.seqWithValue(D.seq,w.uniforms)}return w.uniformsList}function h0(w,D){let X=Qt.get(w);X.outputColorSpace=D.outputColorSpace,X.batching=D.batching,X.batchingColor=D.batchingColor,X.instancing=D.instancing,X.instancingColor=D.instancingColor,X.instancingMorph=D.instancingMorph,X.skinning=D.skinning,X.morphTargets=D.morphTargets,X.morphNormals=D.morphNormals,X.morphColors=D.morphColors,X.morphTargetsCount=D.morphTargetsCount,X.numClippingPlanes=D.numClippingPlanes,X.numIntersection=D.numClipIntersection,X.vertexAlphas=D.vertexAlphas,X.vertexTangents=D.vertexTangents,X.toneMapping=D.toneMapping}function yx(w,D,X,B,H){D.isScene!==!0&&(D=_i),ce.resetTextureUnits();let xt=D.fog,Ft=B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial?D.environment:null,yt=nt===null?R.outputColorSpace:nt.isXRRenderTarget===!0?nt.texture.colorSpace:be.workingColorSpace,Ct=B.isMeshStandardMaterial||B.isMeshLambertMaterial&&!B.envMap||B.isMeshPhongMaterial&&!B.envMap,Wt=A.get(B.envMap||Ft,Ct),ie=B.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,Ae=!!X.attributes.tangent&&(!!B.normalMap||B.anisotropy>0),zt=!!X.morphAttributes.position,Me=!!X.morphAttributes.normal,mn=!!X.morphAttributes.color,Ye=Rs;B.toneMapped&&(nt===null||nt.isXRRenderTarget===!0)&&(Ye=R.toneMapping);let We=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,Qn=We!==void 0?We.length:0,Ot=Qt.get(B),hi=_.state.lights;if(pn===!0&&(Li===!0||w!==st)){let $e=w===st&&B.id===Y;Q.setState(B,w,$e)}let Ue=!1,Zr=!1;B.version===Ot.__version?Ot.needsLights&&Ot.lightsStateVersion!==hi.state.version||H.isBatchedMesh&&Ot.batching===!1||!H.isBatchedMesh&&Ot.batching===!0||H.isBatchedMesh&&Ot.batchingColor===!0&&H._colorsTexture===null||H.isBatchedMesh&&Ot.batchingColor===!1&&H._colorsTexture!==null||H.isInstancedMesh&&Ot.instancing===!1||!H.isInstancedMesh&&Ot.instancing===!0||H.isSkinnedMesh&&Ot.skinning===!1||!H.isSkinnedMesh&&Ot.skinning===!0||H.isInstancedMesh&&Ot.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&Ot.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&Ot.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&Ot.instancingMorph===!1&&H.morphTexture!==null||Ot.envMap!==Wt||B.fog===!0&&Ot.fog!==xt||Ot.numClippingPlanes!==void 0&&(Ot.numClippingPlanes!==Q.numPlanes||Ot.numIntersection!==Q.numIntersection)||Ot.vertexAlphas!==ie||Ot.vertexTangents!==Ae||Ot.morphTargets!==zt||Ot.morphNormals!==Me||Ot.morphColors!==mn||Ot.morphTargetsCount!==Qn||Ot.numLightProbeGrids!==l0(_.state.lightProbeGridArray)?Ue=!0:(Ot.outputColorSpace!==yt||Ot.toneMapping!==Ye)&&(Zr=!0):(Ue=!0,Ot.__version=B.version);let ti=Ot.currentProgram;(Ue===!0||Zr===!0)&&(ti=Zr===!0?xx(B,D,H,yt,Ye):jo(B,D,H),N&&B.isNodeMaterial&&N.onUpdateProgram(B,ti,Ot));let Bc=!1,gr=!1,Jr=!1,Pe=ti.getUniforms(),Bn=Ot.uniforms;if(gt.useProgram(ti.program)&&(Bc=!0,gr=!0,Jr=!0),B.id!==Y&&(Y=B.id,gr=!0),Bc||st!==w){gt.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),Pe.setValue(U,"projectionMatrix",w.projectionMatrix),Pe.setValue(U,"viewMatrix",w.matrixWorldInverse);let Cn=Pe.map.cameraPosition;Cn!==void 0&&Cn.setValue(U,Ki.setFromMatrixPosition(w.matrixWorld)),tn.logarithmicDepthBuffer&&Pe.setValue(U,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(B.isMeshPhongMaterial||B.isMeshToonMaterial||B.isMeshLambertMaterial||B.isMeshBasicMaterial||B.isMeshStandardMaterial||B.isShaderMaterial)&&Pe.setValue(U,"isOrthographic",w.isOrthographicCamera===!0),st!==w&&(st=w,gr=!0,Jr=!0)}if(Ot.needsLights&&(hi.state.sunShadowMap.length>0&&Pe.setValue(U,"sunShadowMap",hi.state.sunShadowMap,ce),hi.state.directionalShadowMap.length>0&&Pe.setValue(U,"directionalShadowMap",hi.state.directionalShadowMap,ce),hi.state.spotShadowMap.length>0&&Pe.setValue(U,"spotShadowMap",hi.state.spotShadowMap,ce),hi.state.pointShadowMap.length>0&&Pe.setValue(U,"pointShadowMap",hi.state.pointShadowMap,ce)),H.isSkinnedMesh){Pe.setOptional(U,H,"bindMatrix"),Pe.setOptional(U,H,"bindMatrixInverse");let $e=H.skeleton;$e&&($e.boneTexture===null&&$e.computeBoneTexture(),Pe.setValue(U,"boneTexture",$e.boneTexture,ce))}H.isBatchedMesh&&(Pe.setOptional(U,H,"batchingTexture"),Pe.setValue(U,"batchingTexture",H._matricesTexture,ce),Pe.setOptional(U,H,"batchingIdTexture"),Pe.setValue(U,"batchingIdTexture",H._indirectTexture,ce),Pe.setOptional(U,H,"batchingColorTexture"),H._colorsTexture!==null&&Pe.setValue(U,"batchingColorTexture",H._colorsTexture,ce));let Zi=X.morphAttributes;if((Zi.position!==void 0||Zi.normal!==void 0||Zi.color!==void 0)&&P.update(H,X,ti),(gr||Ot.receiveShadow!==H.receiveShadow)&&(Ot.receiveShadow=H.receiveShadow,Pe.setValue(U,"receiveShadow",H.receiveShadow)),(B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial)&&B.envMap===null&&D.environment!==null&&(Bn.envMapIntensity.value=D.environmentIntensity),Bn.dfgLUT!==void 0&&(Bn.dfgLUT.value=Jb()),gr){if(Pe.setValue(U,"toneMappingExposure",R.toneMappingExposure),Ot.needsLights&&_x(Bn,Jr),xt&&B.fog===!0&&dt.refreshFogUniforms(Bn,xt),dt.refreshMaterialUniforms(Bn,B,St,Gt,_.state.transmissionRenderTarget[w.id]),Ot.needsLights&&Ot.numLightProbeGrids>0){let $e=T,Cn=0;for(let xs of _.state.lightProbeGridArray)xs.texture!==null&&($e.textures[Cn]=xs.texture,$e.min[Cn]=xs.boundingBox.min,$e.max[Cn]=xs.boundingBox.max,$e.resolution[Cn]=xs.resolution,$e.intensity[Cn]=xs.intensity,Cn++);for(let xs in $e)$e[xs].length=Cn;Bn.probesSH.value=$e.textures,Bn.probesMin.value=$e.min,Bn.probesMax.value=$e.max,Bn.probesResolution.value=$e.resolution,Bn.probesIntensity.value=$e.intensity}uo.upload(U,c0(Ot),Bn,ce)}if(B.isShaderMaterial&&B.uniformsNeedUpdate===!0&&(uo.upload(U,c0(Ot),Bn,ce),B.uniformsNeedUpdate=!1),B.isSpriteMaterial&&Pe.setValue(U,"center",H.center),Pe.setValue(U,"modelViewMatrix",H.modelViewMatrix),Pe.setValue(U,"normalMatrix",H.normalMatrix),Pe.setValue(U,"modelMatrix",H.matrixWorld),B.uniformsGroups!==void 0){let $e=B.uniformsGroups;for(let Cn=0,xs=$e.length;Cn<xs;Cn++){let f0=$e[Cn];wt.update(f0,ti),wt.bind(f0,ti)}}return ti}function _x(w,D){w.ambientLightColor.needsUpdate=D,w.sunLights.needsUpdate=D,w.sunLightShadows.needsUpdate=D,w.directionalLights.needsUpdate=D,w.directionalLightShadows.needsUpdate=D,w.pointLights.needsUpdate=D,w.pointLightShadows.needsUpdate=D,w.spotLights.needsUpdate=D,w.spotLightShadows.needsUpdate=D,w.rectAreaLights.needsUpdate=D,w.hemisphereLights.needsUpdate=D}function Mx(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return K},this.getActiveMipmapLevel=function(){return V},this.getRenderTarget=function(){return nt},this.setRenderTargetTextures=function(w,D,X){let B=Qt.get(w);B.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,B.__autoAllocateDepthBuffer===!1&&(B.__useRenderToTexture=!1),Qt.get(w.texture).__webglTexture=D,Qt.get(w.depthTexture).__webglTexture=B.__autoAllocateDepthBuffer?void 0:X,B.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,D){let X=Qt.get(w);X.__webglFramebuffer=D,X.__useDefaultFramebuffer=D===void 0},this.setRenderTarget=function(w,D=0,X=0){nt=w,K=D,V=X;let B=null,H=!1,xt=!1;if(w){let yt=Qt.get(w);if(yt.__useDefaultFramebuffer!==void 0){gt.bindFramebuffer(U.FRAMEBUFFER,yt.__webglFramebuffer),At.copy(w.viewport),Lt.copy(w.scissor),ue=w.scissorTest,gt.viewport(At),gt.scissor(Lt),gt.setScissorTest(ue),Y=-1;return}else if(yt.__webglFramebuffer===void 0)ce.setupRenderTarget(w);else if(yt.__hasExternalTextures)ce.rebindTextures(w,Qt.get(w.texture).__webglTexture,Qt.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let ie=w.depthTexture;if(yt.__boundDepthTexture!==ie){if(ie!==null&&Qt.has(ie)&&(w.width!==ie.image.width||w.height!==ie.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ce.setupDepthRenderbuffer(w)}}let Ct=w.texture;(Ct.isData3DTexture||Ct.isDataArrayTexture||Ct.isCompressedArrayTexture)&&(xt=!0);let Wt=Qt.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Wt[D])?B=Wt[D][X]:B=Wt[D],H=!0):w.samples>0&&ce.useMultisampledRTT(w)===!1?B=Qt.get(w).__webglMultisampledFramebuffer:Array.isArray(Wt)?B=Wt[X]:B=Wt,At.copy(w.viewport),Lt.copy(w.scissor),ue=w.scissorTest}else At.copy(Yt).multiplyScalar(St).round(),Lt.copy(De).multiplyScalar(St).round(),ue=Ge;if(X!==0&&(B=L),gt.bindFramebuffer(U.FRAMEBUFFER,B)&&gt.drawBuffers(w,B),gt.viewport(At),gt.scissor(Lt),gt.setScissorTest(ue),H){let yt=Qt.get(w.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+D,yt.__webglTexture,X)}else if(xt){let yt=D;for(let Ct=0;Ct<w.textures.length;Ct++){let Wt=Qt.get(w.textures[Ct]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+Ct,Wt.__webglTexture,X,yt)}}else if(w!==null&&X!==0){let yt=Qt.get(w.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,yt.__webglTexture,X)}Y=-1};function u0(w){let D=Qt.get(w);return(D.__readFormat!==w.format||D.__readType!==w.type)&&(D.__readFormat=w.format,D.__readType=w.type,D.__formatReadable=tn.textureFormatReadable(w.format),D.__typeReadable=tn.textureTypeReadable(w.type)),D}this.readRenderTargetPixels=function(w,D,X,B,H,xt,Ft,yt=0){if(!(w&&w.isWebGLRenderTarget)){ee("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ct=Qt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ft!==void 0&&(Ct=Ct[Ft]),Array.isArray(Ct)&&(Ct=Ct[0]),Ct){let Wt=gt.getBoundFramebuffer(U.READ_FRAMEBUFFER);gt.bindFramebuffer(U.READ_FRAMEBUFFER,Ct);try{let ie=w.textures[yt],Ae=ie.format,zt=ie.type;w.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+yt);let Me=u0(ie);if(Me.__formatReadable===!1){ee("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Me.__typeReadable===!1){ee("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}D>=0&&D<=w.width-B&&X>=0&&X<=w.height-H&&U.readPixels(D,X,B,H,ct.convert(Ae),ct.convert(zt),xt)}finally{gt.bindFramebuffer(U.READ_FRAMEBUFFER,Wt)}}},this.readRenderTargetPixelsAsync=async function(w,D,X,B,H,xt,Ft,yt=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ct=Qt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ft!==void 0&&(Ct=Ct[Ft]),Array.isArray(Ct)&&(Ct=Ct[0]),Ct)if(D>=0&&D<=w.width-B&&X>=0&&X<=w.height-H){let Wt=gt.getBoundFramebuffer(U.READ_FRAMEBUFFER);gt.bindFramebuffer(U.READ_FRAMEBUFFER,Ct);let ie=w.textures[yt],Ae=ie.format,zt=ie.type;w.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+yt);let Me=u0(ie);if(Me.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Me.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let mn=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,mn),U.bufferData(U.PIXEL_PACK_BUFFER,xt.byteLength,U.STREAM_READ),U.readPixels(D,X,B,H,ct.convert(Ae),ct.convert(zt),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),gt.bindFramebuffer(U.READ_FRAMEBUFFER,Wt);let Ye=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await wg(U,Ye,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,mn),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,xt),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(mn),U.deleteSync(Ye),xt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,D=null,X=0){let B=Math.pow(2,-X),H=Math.floor(w.image.width*B),xt=Math.floor(w.image.height*B),Ft=D!==null?D.x:0,yt=D!==null?D.y:0;ce.setTexture2D(w,0),gt.activeTexture(U.TEXTURE0),U.copyTexSubImage2D(U.TEXTURE_2D,X,0,0,Ft,yt,H,xt),gt.unbindTexture()},this.copyTextureToTexture=function(w,D,X=null,B=null,H=0,xt=0){let Ft,yt,Ct,Wt,ie,Ae,zt,Me,mn,Ye=w.isCompressedTexture?w.mipmaps[xt]:w.image;if(X!==null)Ft=X.max.x-X.min.x,yt=X.max.y-X.min.y,Ct=X.isBox3?X.max.z-X.min.z:1,Wt=X.min.x,ie=X.min.y,Ae=X.isBox3?X.min.z:0;else{let Pe=Math.pow(2,-H);Ft=Math.floor(w.width*Pe),yt=Math.floor(w.height*Pe),w.isDataArrayTexture?Ct=Ye.depth:w.isData3DTexture?Ct=Math.floor(Ye.depth*Pe):Ct=1,Wt=0,ie=0,Ae=0}B!==null?(zt=B.x,Me=B.y,mn=B.z):(zt=0,Me=0,mn=0);let We=ct.convert(D.format),Qn=ct.convert(D.type),Ot;D.isData3DTexture?(ce.setTexture3D(D,0),Ot=U.TEXTURE_3D):D.isDataArrayTexture||D.isCompressedArrayTexture?(ce.setTexture2DArray(D,0),Ot=U.TEXTURE_2D_ARRAY):(ce.setTexture2D(D,0),Ot=U.TEXTURE_2D),gt.activeTexture(U.TEXTURE0),gt.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,D.flipY),gt.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),gt.pixelStorei(U.UNPACK_ALIGNMENT,D.unpackAlignment);let hi=gt.getParameter(U.UNPACK_ROW_LENGTH),Ue=gt.getParameter(U.UNPACK_IMAGE_HEIGHT),Zr=gt.getParameter(U.UNPACK_SKIP_PIXELS),ti=gt.getParameter(U.UNPACK_SKIP_ROWS),Bc=gt.getParameter(U.UNPACK_SKIP_IMAGES);gt.pixelStorei(U.UNPACK_ROW_LENGTH,Ye.width),gt.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Ye.height),gt.pixelStorei(U.UNPACK_SKIP_PIXELS,Wt),gt.pixelStorei(U.UNPACK_SKIP_ROWS,ie),gt.pixelStorei(U.UNPACK_SKIP_IMAGES,Ae);let gr=w.isDataArrayTexture||w.isData3DTexture,Jr=D.isDataArrayTexture||D.isData3DTexture;if(w.isDepthTexture){let Pe=Qt.get(w),Bn=Qt.get(D),Zi=Qt.get(Pe.__renderTarget),$e=Qt.get(Bn.__renderTarget);gt.bindFramebuffer(U.READ_FRAMEBUFFER,Zi.__webglFramebuffer),gt.bindFramebuffer(U.DRAW_FRAMEBUFFER,$e.__webglFramebuffer);for(let Cn=0;Cn<Ct;Cn++)gr&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Qt.get(w).__webglTexture,H,Ae+Cn),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Qt.get(D).__webglTexture,xt,mn+Cn)),U.blitFramebuffer(Wt,ie,Wt+Ft,ie+yt,zt,Me,zt+Ft,Me+yt,U.DEPTH_BUFFER_BIT,U.NEAREST);gt.bindFramebuffer(U.READ_FRAMEBUFFER,null),gt.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(H!==0||w.isRenderTargetTexture||Qt.has(w)){let Pe=Qt.get(w),Bn=Qt.get(D);gt.bindFramebuffer(U.READ_FRAMEBUFFER,F),gt.bindFramebuffer(U.DRAW_FRAMEBUFFER,q);for(let Zi=0;Zi<Ct;Zi++)gr?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Pe.__webglTexture,H,Ae+Zi):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Pe.__webglTexture,H),Jr?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Bn.__webglTexture,xt,mn+Zi):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Bn.__webglTexture,xt),H!==0?U.blitFramebuffer(Wt,ie,Wt+Ft,ie+yt,zt,Me,zt+Ft,Me+yt,U.COLOR_BUFFER_BIT,U.NEAREST):Jr?U.copyTexSubImage3D(Ot,xt,zt,Me,mn+Zi,Wt,ie,Ft,yt):U.copyTexSubImage2D(Ot,xt,zt,Me,Wt,ie,Ft,yt);gt.bindFramebuffer(U.READ_FRAMEBUFFER,null),gt.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else Jr?w.isDataTexture||w.isData3DTexture?U.texSubImage3D(Ot,xt,zt,Me,mn,Ft,yt,Ct,We,Qn,Ye.data):D.isCompressedArrayTexture?U.compressedTexSubImage3D(Ot,xt,zt,Me,mn,Ye.width,Ye.height,Ct,We,Ye.data):U.texSubImage3D(Ot,xt,zt,Me,mn,Ft,yt,Ct,We,Qn,Ye):w.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,xt,zt,Me,Ft,yt,We,Qn,Ye.data):w.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,xt,zt,Me,Ye.width,Ye.height,We,Ye.data):U.texSubImage2D(U.TEXTURE_2D,xt,zt,Me,Ft,yt,We,Qn,Ye);gt.pixelStorei(U.UNPACK_ROW_LENGTH,hi),gt.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Ue),gt.pixelStorei(U.UNPACK_SKIP_PIXELS,Zr),gt.pixelStorei(U.UNPACK_SKIP_ROWS,ti),gt.pixelStorei(U.UNPACK_SKIP_IMAGES,Bc),xt===0&&D.generateMipmaps===!0&&D.mipmapsAutoUpdate===!0&&U.generateMipmap(Ot),gt.unbindTexture()},this.initRenderTarget=function(w){Qt.get(w).__webglFramebuffer===void 0&&ce.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?ce.setTextureCube(w,0):w.isData3DTexture?ce.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?ce.setTexture2DArray(w,0):ce.setTexture2D(w,0),gt.unbindTexture()},this.resetState=function(){K=0,V=0,nt=null,gt.reset(),Mt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Oi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=be._getDrawingBufferColorSpace(t),e.unpackColorSpace=be._getUnpackColorSpace()}}});function Ce(n,t,e,i,s=0,r=.5,a=.5){if(n===null){fa.visible=!1,ua.visible=!0;return}fa.visible=!0,ua.visible=!1,ha.uMode.value=n,ha.uA.value.set(t),ha.uB.value.set(e),ha.uC.value.set(i||e),ha.uDir.value=s,ha.uP.value.set(r,a)}function hv(n){an=new Du({canvas:n,antialias:!1,alpha:!1,stencil:!1,powerPreference:"high-performance",preserveDrawingBuffer:!1}),an.outputColorSpace=ia,an.autoClear=!1,ku=new Vn(4,4,{samples:4,stencilBuffer:!0,depthBuffer:!0}),Sn.tScene.value=ku.texture,Up(),addEventListener("resize",Up)}function Up(){Ou=innerWidth,Bu=innerHeight,wn=Ou/Bu;let n=Math.min(devicePixelRatio||1,2)*Dp;an.setPixelRatio(n),an.setSize(Ou,Bu,!1);let t=Math.round(Ou*n),e=Math.round(Bu*n);ku.setSize(t,e),Sn.uRes.value.set(t,e),gn.aspect=wn,gn.updateProjectionMatrix(),Hl.left=-wn,Hl.right=wn,Hl.updateProjectionMatrix()}function uv(n){Np.on||(n>1/42?kl+=n:kl=Math.max(0,kl-n*.6),kl>1.6&&Dp>.55&&(Dp-=.15,kl=0,Up()))}function fv(){an.setRenderTarget(ku),an.clear(),an.render(ln,gn),an.clearDepth(),an.render(Gl,Hl),an.setRenderTarget(null),an.render(lv,Hl)}function Ls(n){zu.copy(n).project(gn),zu.z<1&&Sn.uCenter.value.set(Pt(zu.x*.5+.5,.1,.9),Pt(zu.y*.5+.5,.1,.9))}function Ne(n,t=1){let e=new Vt(n);Sn.uFlash.value.set(e.r,e.g,e.b,t),bt.flash=t}function rs(...n){bt.ink=n.map(t=>({d:t[0],a:t[1],b:t[2],th:t[3]??.45}))}function dv(n){Lp+=n,Sn.uTime.value=(Sn.uTime.value+n)%600,bt.shake*=Math.exp(-7*n),bt.chroma*=Math.exp(-6*n),bt.zoom*=Math.exp(-7*n),bt.lines*=Math.exp(-4*n),bt.flash*=Math.exp(-9*n),bt.tear*=Math.exp(-8*n),bt.fov*=Math.exp(-6*n),bt.roll*=Math.exp(-6*n),bt.bars=vn(bt.bars,bt.barsTo,14,n),Sn.uChroma.value=bt.chroma,Sn.uZoom.value=Math.min(.5,bt.zoom),Sn.uLines.value=Math.max(bt.lines,bt.linesHold),Sn.uFlash.value.w=bt.flash<.02?0:bt.flash,Sn.uBars.value=bt.bars<.002?0:bt.bars,Sn.uTear.value=bt.tear;let t=bt.ink[0];t?(Sn.uInk.value=1,Sn.uInkA.value.set(t.a),Sn.uInkB.value.set(t.b),Sn.uInkTh.value=t.th,t.d-=n,t.d<=0&&bt.ink.shift()):Sn.uInk.value=0,gn.position.copy(Gn.pos),gn.up.set(0,1,0),gn.lookAt(Gn.look);let e=bt.shake*bt.shake,i=r=>Math.sin(Lp*61*r+r*9)*.6+Math.sin(Lp*97*r+r*3)*.4;gn.rotateZ(Gn.roll+bt.roll+i(1.1)*e*.06),gn.rotateX(i(1)*e*.05),gn.rotateY(i(.9)*e*.05);let s=Gn.fov+bt.fov;Math.abs(s-gn.fov)>.01&&(gn.fov=s,gn.updateProjectionMatrix()),gn.updateMatrixWorld()}function as(n,t,e,i={}){let s=document.createElement("canvas");s.width=n,s.height=t;let r=s.getContext("2d");e(r,n,t);let a=new xl(s);return a.colorSpace=fi,a.anisotropy=i.aniso||4,i.repeat&&(a.wrapS=a.wrapT=Mr),a}var Pt,ut,on,vn,se,ke,Vl,G,ln,ua,Gl,Hl,gn,an,ku,Sn,jb,lv,Hu,ha,fa,cv,Dp,Ou,Bu,kl,wn,Np,bt,zu,Wn,Lp,Gn,os=zn(()=>{zl();be.enabled=!1;Pt=(n,t=0,e=1)=>n<t?t:n>e?e:n,ut=(n,t,e)=>n+(t-n)*e,on=(n,t,e)=>(e=Pt((e-n)/(t-n)),e*e*(3-2*e)),vn=(n,t,e,i)=>ut(n,t,1-Math.exp(-e*i)),se=(n=1,t)=>t===void 0?Math.random()*n:n+Math.random()*(t-n),ke=n=>n[Math.random()*n.length|0],Vl=(n,t)=>{let e=(t-n)%(Math.PI*2);return e>Math.PI&&(e-=Math.PI*2),e<-Math.PI&&(e+=Math.PI*2),e},G=(n=0,t=0,e=0)=>new W(n,t,e),ln=new Es,ua=new xn;ln.add(ua);Gl=new Es,Hl=new Er(-1,1,1,-1,-10,10),gn=new ui(60,1,.08,400),Sn={tScene:{value:null},uRes:{value:new de(1,1)},uTime:{value:0},uChroma:{value:0},uZoom:{value:0},uLines:{value:0},uInk:{value:0},uInkTh:{value:.45},uBars:{value:0},uVig:{value:.25},uSat:{value:1.08},uCenter:{value:new de(.5,.5)},uLineCol:{value:new Vt("#fff")},uInkA:{value:new Vt("#0a0508")},uInkB:{value:new Vt("#fff")},uFlash:{value:new Se(1,1,1,0)},uTear:{value:0}},jb=new re({uniforms:Sn,depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }",fragmentShader:`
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
}`}),lv=new Es,Hu=new qe;Hu.setAttribute("position",new Ie(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3));Hu.setAttribute("uv",new Ie(new Float32Array([0,0,2,0,0,2]),2));{let n=new Zt(Hu,jb);n.frustumCulled=!1,lv.add(n)}ha={uMode:{value:0},uA:{value:new Vt},uB:{value:new Vt},uC:{value:new Vt},uTime:Sn.uTime,uRes:Sn.uRes,uDir:{value:0},uP:{value:new de(.5,.5)}},fa=new Zt(Hu,new re({uniforms:ha,depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.9999,1.); }",fragmentShader:`precision highp float; varying vec2 vUv; uniform float uMode,uTime,uDir; uniform vec2 uRes,uP; uniform vec3 uA,uB,uC;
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
}`}));fa.frustumCulled=!1;fa.renderOrder=-1e3;fa.visible=!1;ln.add(fa);cv=()=>fa.visible,Dp=1,Ou=1,Bu=1,kl=0;wn=1;Np={on:!1};bt={shake:0,chroma:0,zoom:0,lines:0,linesHold:0,bars:0,barsTo:0,flash:0,tear:0,ink:[],fov:0,roll:0},zu=G();Wn=(n="#e8281e")=>rs([.05,"#0a0508","#ffffff",.4],[.05,"#ffffff","#0a0508",.45],[.05,"#0a0508",n,.42],[.04,"#ffffff","#0a0508",.5]),Lp=0,Gn={pos:G(0,3,9),look:G(0,2,0),fov:60,roll:0}});var mo,pv=zn(()=>{mo={bpm:140,tracks:{menu:{at:.1,dur:27.428571,loop:0},match:{at:.1,dur:27.428571,loop:0},boss:{at:.1,dur:27.428571,loop:0},edit:{at:.1,dur:24.428571,loop:.428571}},sfx:{bounce:[[.1,.2631],[.41308,.2632],[.72628,.2527],[1.02898,.2397]],swish:[[1.31868,.7701],[2.13875,.7531],[2.94186,.7445],[3.73633,.7613]],rim:[[4.5476,.999],[5.59658,.9905],[6.63705,.9744]],board:[[7.66145,.3708],[8.08227,.3904]],slam:[[8.52265,1.9795],[10.5522,1.9008]],don:[[12.50304,2.1651],[14.71819,2.2195]],impact:[[16.98773,3.3647],[20.4024,3.3814]],drop:[[23.83381,1.7234]],block:[[25.60719,1.0517],[26.70887,1.0502]],whoosh:[[27.80912,.4617],[28.32084,.4076],[28.77848,.4431],[29.27154,.4143],[29.73583,.429]],whooshBig:[[30.21481,1.3597],[31.62454,1.465]],dash:[[33.13957,.4134],[33.60299,.4086],[34.06161,.4501]],steal:[[34.56168,.4756],[35.08726,.4912]],squeak:[[35.62844,.3593],[36.03769,.3208],[36.40846,.4178],[36.87626,.4191],[37.34537,.3763],[37.7717,.3585]],fall:[[38.18025,.5278]],perfect:[[38.758,2.0708],[40.8788,2.0294]],teleport:[[42.95819,.726],[43.73415,.717],[44.50111,.7162]],zap:[[45.26732,.5906],[45.90791,.6734],[46.63127,.562]],thunder:[[47.24329,3.8094]],ice:[[51.10268,1.9842]],shatter:[[53.13692,1.1023],[54.28923,1.1331]],fire:[[55.47231,2.1993]],roar:[[57.72159,3.4]],charge:[[61.17156,1.718]],riser:[[62.93959,1.7126]],reverse:[[64.7022,.8559]],heartbeat:[[65.6081,.5164]],click:[[66.17454,.1274]],select:[[66.3519,.7279]],tick:[[67.12977,.11]],whistle:[[67.28977,1.02]],buzzer:[[68.35977,1.65]],cheer:[[70.05977,2.8943],[73.0041,2.4943]],aww:[[75.54837,1.9452]]}}});function bv(n){return new Promise((t,e)=>{let i=Kt.decodeAudioData(n,t,e);i&&i.then&&i.then(t,e)})}function Sv(n){let t=n.getChannelData(0),e=Math.min(t.length,n.sampleRate*.14|0),i=0,s=0,r=0;for(;i<e&&Math.abs(t[i])<.3;)i++;if(i>=e)return .05;let a=i+40;for(;i<a;i++){let o=Math.abs(t[i]);o>s&&(s=o,r=i)}return r/n.sampleRate}function Hp(n){return ql[n]||(ql[n]=Xu(n).then(t=>bv(t)).then(t=>(delete ma[n],{b:t,off:Sv(t),at:0})).catch(t=>{throw delete ql[n],delete ma[n],t}))}function Xl(){go||Xl.p||(Xl.p=Xu("sfx").then(bv).then(n=>{kp=Sv(n),go=n,z.ready=!0,delete ma.sfx}).catch(()=>{Xl.p=null,delete ma.sfx}))}function iS(){let n=window.AudioContext||window.webkitAudioContext;if(!n)return!1;try{navigator.audioSession&&(navigator.audioSession.type="playback")}catch{}Kt=new n({latencyHint:"interactive"});let t=(s,r)=>{let a=Kt.createGain();return a.gain.value=s,r&&a.connect(r),a};qu=t(vo?0:1,Kt.destination);let e=t(.84,qu);Ds=Kt.createDynamicsCompressor(),Ds.threshold.value=-3.5,Ds.knee.value=3,Ds.ratio.value=20,Ds.attack.value=.002,Ds.release.value=.14,Ds.connect(e),z._tap=e,Bp=t(.92,Ds),gv=t(.72,Ds),zp=t(1,gv),da=Kt.createBiquadFilter(),da.type="lowpass",da.frequency.value=ne.lp,da.Q.value=.8,da.connect(zp);let i=Kt.createBufferSource();return i.buffer=Kt.createBuffer(1,1,22050),i.connect(Kt.destination),i.start(0),!0}function Vp(n){let t=ne.seg;if(!t)return 0;let e=n-t.t;return e<=0?t.p:e<t.sec?t.p+t.r0*e+(t.r1-t.r0)*e*e/(2*t.sec):t.p+t.sec*(t.r0+t.r1)/2+t.r1*(e-t.sec)}function Gp(n){let t=ne.seg;if(!t)return 1;let e=n-t.t;return e<=0?t.r0:e>=t.sec?t.r1:t.r0+(t.r1-t.r0)*e/t.sec}function sS(n){let{src:t,g:e}=ne;if(!t)return;let i=Kt.currentTime;e.gain.cancelScheduledValues(i),e.gain.setValueAtTime(e.gain.value,i),e.gain.linearRampToValueAtTime(0,i+n);try{t.stop(i+n+.02)}catch{}ne.src=ne.g=null}function rS(n,t){let e=mo.tracks[ne.name],i=pa(),s=Kt.currentTime,r=Math.max(0,ne.seg.t-i),a=n.off+e.at,o=Kt.createBufferSource(),l=Kt.createGain(),c=Vp(i+r),f=e.dur-e.loop;c>=e.dur&&(c=e.loop+(c-e.loop)%f),o.buffer=n.b,o.loop=!0,o.loopStart=a+e.loop,o.loopEnd=a+e.dur,o.playbackRate.setValueAtTime(Gp(i+r),s),ne.seg.r1!==ne.seg.r0&&i<ne.seg.t+ne.seg.sec&&o.playbackRate.linearRampToValueAtTime(ne.seg.r1,s+ne.seg.t+ne.seg.sec-i),l.gain.setValueAtTime(t>.02?0:ne.v,s),t>.02&&l.gain.linearRampToValueAtTime(ne.v,s+r+t),o.connect(l),l.connect(da),o.start(s+r,a+c),ne.src=o,ne.g=l}function xv(n){let t=ne.name,e=++ne.tok;!t||!Kt||Hp(t).then(i=>{e===ne.tok&&ne.name===t&&!ne.src&&rS(i,n)}).catch(()=>{})}function Mv(n,t,e){let i=zp.gain,s=Kt.currentTime;n<yv&&t>_v||(i.cancelScheduledValues(s),i.setValueAtTime(i.value,s),i.setTargetAtTime(t,n,.012),i.setTargetAtTime(1,n+e,.16),yv=n+e,_v=t)}var tS,mv,pa,eS,nS,Kt,Bp,da,zp,gv,qu,Ds,Vu,go,kp,vo,Gu,ma,ql,Fp,Wu,Op,vv,ne,Xu,Wl,z,yv,_v,ga=zn(()=>{pv();tS="assets/audio/",mv=60/mo.bpm,pa=()=>performance.now()/1e3,eS={slam:[.3,.22],impact:[.22,.4],don:[.4,.22],drop:[.3,.5],thunder:[.4,.4],block:[.45,.15],roar:[.45,.6],perfect:[.6,.25]},nS={bounce:.06,swish:.06,rim:.04,board:.05,whoosh:.1,dash:.07,squeak:.1,fall:.05,steal:.05,block:.03,zap:.08,teleport:.05,slam:.025,click:.02,cheer:.03},Kt=null,Vu=null,go=null,kp=0,vo=!1,Gu=0;try{vo=localStorage.getItem("dunk.mute")==="1"}catch{}ma={},ql={},Fp={},Wu={},Op=0,vv={edit:1.3,boss:1.05,match:.95,menu:1},ne={name:null,src:null,g:null,v:1,seg:null,tok:0,lp:2e4},Xu=n=>ma[n]||(ma[n]=fetch(tS+n+".mp3").then(t=>{if(!t.ok)throw new Error(n+" "+t.status);return t.arrayBuffer()}).catch(t=>{throw delete ma[n],t}));Wl=()=>{if(Kt&&Kt.state!=="running"&&Kt.state!=="closed"&&!document.hidden){let n=Kt.resume();n&&n.catch&&n.catch(()=>{})}};z={ready:!1,BEAT:mv,bpm:mo.bpm,get muted(){return vo},unlock(){try{if(!Kt){if(!iS())return;Xl(),ne.name&&xv(.4),setTimeout(()=>["match","edit","boss","menu"].reduce((n,t)=>n.then(()=>Hp(t)).catch(()=>{}),Promise.resolve()),2500)}Wl(),go||Xl()}catch(n){console.warn("audio",n)}},preload(){Xu("sfx").catch(()=>{}),Xu("menu").catch(()=>{})},sfx(n,{v:t=1,rate:e=1,pan:i=0,delay:s=0,vary:r=!0}={}){try{if(!Kt||!go||Kt.state!=="running")return null;let a=mo.sfx[n];if(!a||Op>26)return null;let o=Kt.currentTime+Math.max(0,s);if(Fp[n]!==void 0&&Math.abs(o-Fp[n])<.028)return null;Fp[n]=o;let l=Wu[n];if(!l||!l.length){let x=Wu[n+"#"];l=Wu[n]=a.map((m,p)=>p).sort(()=>Math.random()-.5),l.length>1&&l[l.length-1]===x&&l.unshift(l.pop())}let c=Wu[n+"#"]=l.pop(),[f,u]=a[c],h=Kt.createBufferSource(),d=Kt.createGain();if(h.buffer=go,h.playbackRate.value=e*(r?1+(Math.random()*2-1)*(nS[n]||0):1),d.gain.value=t,h.connect(d),i&&Kt.createStereoPanner){let x=Kt.createStereoPanner();x.pan.value=Math.max(-1,Math.min(1,i)),d.connect(x),x.connect(Bp)}else d.connect(Bp);h.start(o,kp+f,u+.02),Op++,h.onended=()=>{Op--,d.disconnect()};let g=eS[n];return g&&t>.5&&Mv(o,g[0],g[1]),{stop(x=.08){try{let m=Kt.currentTime;d.gain.setValueAtTime(d.gain.value,m),d.gain.linearRampToValueAtTime(0,m+x),h.stop(m+x+.02)}catch{}}}}catch{return null}},music(n,{fade:t=.35,v:e=1,restart:i=!1}={}){try{if(n&&!mo.tracks[n]&&(n=null),n===ne.name&&!i){ne.v=e*(vv[n]||1),ne.g&&ne.g.gain.setTargetAtTime(ne.v,Kt.currentTime,.1);return}if(Kt&&sS(n?Math.min(t,.5):t),ne.name=n,ne.v=e*(vv[n]||1),ne.tok++,!n){ne.seg=null;return}let s=Kt&&ql[n];ne.seg={t:pa()+(s?.06:.25),p:0,r0:1,r1:1,sec:0},Kt&&xv(n==="edit"?0:t)}catch(s){console.warn("audio",s)}},prepare(n){return Kt?Hp(n).then(()=>!0,()=>!1):Promise.resolve(!1)},musicTime(){if(!ne.seg)return 0;let n=Kt&&Kt.state==="running"?Math.min(.25,Kt.outputLatency||Kt.baseLatency||0):0;return Math.max(0,Vp(pa())-n*Gp(pa()))},musicBeat(){return z.musicTime()/mv},lowpass(n,t=.25){if(ne.lp=n=Math.max(60,Math.min(2e4,n||2e4)),!Kt)return;let e=da.frequency,i=Kt.currentTime,s=Math.max(60,e.value);e.cancelScheduledValues(i),e.setValueAtTime(s,i),e.exponentialRampToValueAtTime(n,i+Math.max(.01,t))},rate(n,t=.2){if(!ne.seg)return;n=Math.max(.2,Math.min(2,n)),t=Math.max(.01,t);let e=pa();if(e<ne.seg.t){ne.seg.r0=ne.seg.r1=n,ne.src&&(ne.src.playbackRate.value=n);return}let i=Gp(e);if(ne.seg={t:e,p:Vp(e),r0:i,r1:n,sec:t},ne.src){let s=ne.src.playbackRate,r=Kt.currentTime;s.cancelScheduledValues(r),s.setValueAtTime(i,r),s.linearRampToValueAtTime(n,r+t)}},slowmo(n=1,t=.15){z.lowpass(n>=.99?2e4:350+2600*n*n,t),z.rate(n>=.99?1:.55+.45*n,t)},duck(n=.3,t=.3){Kt&&Mv(Kt.currentTime,n,t)},setMuted(n){vo=!!n;try{localStorage.setItem("dunk.mute",vo?"1":"0")}catch{}Kt&&qu.gain.setTargetAtTime(vo?0:1,Kt.currentTime,.015)},stream(){try{return Kt?(Vu||(Vu=Kt.createMediaStreamDestination(),z._tap.connect(Vu)),Vu.stream):null}catch{return null}},_dbg:()=>({ctx:Kt,cur:ne,sfxOff:kp,sfxBuf:go,bufs:ql,mute:qu,limiter:Ds})},yv=0,_v=1;if(typeof window<"u"){for(let t of["touchend","pointerup","mousedown","keydown","click"])addEventListener(t,()=>{(!Kt||Kt.state!=="running")&&z.unlock()},{capture:!0,passive:!0});document.addEventListener("visibilitychange",()=>{document.hidden?(Gu=pa(),Kt&&Kt.state==="running"&&Kt.suspend().catch(()=>{})):(Gu&&ne.seg&&(ne.seg.t+=pa()-Gu),Gu=0,Wl(),setTimeout(Wl,400))}),addEventListener("pageshow",Wl),addEventListener("focus",Wl);let n=window.requestIdleCallback||(t=>setTimeout(t,1200));addEventListener("load",()=>setTimeout(()=>n(()=>z.preload()),800))}});function Zs(n,t,e=!0){it.slowS=n,it.slowT=t,it.ts=n,e&&t>.18&&(z.lowpass(420+n*2200,.06),z.rate(ut(.62,1,n),.08),it.slowSnd=!0)}function pi(n){it.stopT=Math.max(it.stopT,n)}function wv(n){return it.stopT>0?(it.stopT-=n,0):(it.slowT>0?(it.slowT-=n,it.ts=it.slowS,it.slowT<=0&&it.slowSnd&&(it.slowSnd=!1,z.lowpass(2e4,.18),z.rate(1,.15))):it.ts=vn(it.ts,1,16,n),n*it.ts)}function Yl(){it.slowT=0,it.stopT=0,it.ts=1,it.slowSnd&&(it.slowSnd=!1,z.lowpass(2e4,.1),z.rate(1,.1))}function yn(n,t=1e9){it.cam=n,it.camT=0,it.camD=t}function qt(n,t,e=50,i=0){Gn.pos.copy(n),Gn.look.copy(t),Gn.fov=e*(wn<1?1.12:1),Gn.roll=i}function Wp(n,t){return it.cam?(it.camT+=n,it.camT>it.camD?(it.cam=null,!1):(it.cam(it.camT,t),!0)):!1}var it,va,Jt,le,xa,qn,xo=zn(()=>{os();ga();it={mode:"boot",ts:1,slowS:1,slowT:0,stopT:0,t:0,hero:null,rival:null,cam:null,camT:0,auto:!1};va=()=>wn<1,Jt=()=>wn<1?1.42:1;le=(n,t=0,e=0,i=0)=>{bt.shake=Math.max(bt.shake,n),bt.chroma=Math.max(bt.chroma,t),bt.zoom=Math.max(bt.zoom,e),bt.lines=Math.max(bt.lines,i)},xa=(n,t,e=G())=>{e.set(t.x-n.x,0,t.z-n.z);let i=e.length()||1e-5;return e.multiplyScalar(1/i)},qn=(n,t)=>Math.hypot(n.x-t.x,n.z-t.z)});function Lv(n,t){var e=vS(n),i=n.length-e-8,s=xS(n);return(i<0||s>i*1032)&&cs(6,"invalid gzip data"),mS(n.subarray(e,-8),{i:2},t&&t.out||new Ai(s),t&&t.dictionary)}var Ai,yo,aS,Tv,Ev,oS,Av,Rv,Cv,lS,Pv,cS,JA,Yp,Js,Fe,Kl,$l,Fe,Fe,Fe,Fe,Iv,Fe,hS,uS,qp,ls,Xp,fS,dS,pS,cs,mS,gS,vS,xS,yS,_S,Dv=zn(()=>{Ai=Uint8Array,yo=Uint16Array,aS=Int32Array,Tv=new Ai([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),Ev=new Ai([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),oS=new Ai([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),Av=function(n,t){for(var e=new yo(31),i=0;i<31;++i)e[i]=t+=1<<n[i-1];for(var s=new aS(e[30]),i=1;i<30;++i)for(var r=e[i];r<e[i+1];++r)s[r]=r-e[i]<<5|i;return{b:e,r:s}},Rv=Av(Tv,2),Cv=Rv.b,lS=Rv.r;Cv[28]=258,lS[258]=28;Pv=Av(Ev,0),cS=Pv.b,JA=Pv.r,Yp=new yo(32768);for(Fe=0;Fe<32768;++Fe)Js=(Fe&43690)>>1|(Fe&21845)<<1,Js=(Js&52428)>>2|(Js&13107)<<2,Js=(Js&61680)>>4|(Js&3855)<<4,Yp[Fe]=((Js&65280)>>8|(Js&255)<<8)>>1;Kl=(function(n,t,e){for(var i=n.length,s=0,r=new yo(t);s<i;++s)n[s]&&++r[n[s]-1];var a=new yo(t);for(s=1;s<t;++s)a[s]=a[s-1]+r[s-1]<<1;var o;if(e){o=new yo(1<<t);var l=15-t;for(s=0;s<i;++s)if(n[s])for(var c=s<<4|n[s],f=t-n[s],u=a[n[s]-1]++<<f,h=u|(1<<f)-1;u<=h;++u)o[Yp[u]>>l]=c}else for(o=new yo(i),s=0;s<i;++s)n[s]&&(o[s]=Yp[a[n[s]-1]++]>>15-n[s]);return o}),$l=new Ai(288);for(Fe=0;Fe<144;++Fe)$l[Fe]=8;for(Fe=144;Fe<256;++Fe)$l[Fe]=9;for(Fe=256;Fe<280;++Fe)$l[Fe]=7;for(Fe=280;Fe<288;++Fe)$l[Fe]=8;Iv=new Ai(32);for(Fe=0;Fe<32;++Fe)Iv[Fe]=5;hS=Kl($l,9,1),uS=Kl(Iv,5,1),qp=function(n){for(var t=n[0],e=1;e<n.length;++e)n[e]>t&&(t=n[e]);return t},ls=function(n,t,e){var i=t/8|0;return(n[i]|n[i+1]<<8)>>(t&7)&e},Xp=function(n,t){var e=t/8|0;return(n[e]|n[e+1]<<8|n[e+2]<<16)>>(t&7)},fS=function(n){return(n+7)/8|0},dS=function(n,t,e){return(t==null||t<0)&&(t=0),(e==null||e>n.length)&&(e=n.length),new Ai(n.subarray(t,e))},pS=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","invalid extra field","date not in range 1980-2099","filename too long","stream finishing","invalid zip data","comment too long"],cs=function(n,t,e){var i=new Error(t||pS[n]);if(i.code=n,Error.captureStackTrace&&Error.captureStackTrace(i,cs),!e)throw i;return i},mS=function(n,t,e,i){var s=n.length,r=i?i.length:0,a=s*8,o=!e,l=t.i,c=o||l!=2,f=t.f||0,u=t.p||0,h=t.b||0,d=t.l,g=t.d,x=t.m,m=t.n;if(!s||f&&!d)return o?new Ai(0):e.subarray(0,t.b||0);o&&(e=new Ai(s*3));var p=function(Yt){var De=e.length;if(Yt>De){var Ge=new Ai(Math.max(De*2,Yt));Ge.set(e),e=Ge}};do{if(!d){f=ls(n,u,1);var y=ls(n,u+1,3);if(u+=3,y)if(y==1)d=hS,g=uS,x=9,m=5;else if(y==2){var _=ls(n,u,31)+257,v=ls(n,u+10,15)+4,M=_+ls(n,u+5,31)+1;u+=14;for(var C=new Ai(M),R=new Ai(19),I=0;I<v;++I)R[oS[I]]=ls(n,u+I*3,7);u+=v*3;for(var N=qp(R),L=(1<<N)-1,F=Kl(R,N,1),I=0;I<M;){var q=F[ls(n,u,L)];u+=q&15;var S=q>>4;if(S<16)C[I++]=S;else{var K=0,V=0;for(S==16?(V=3+ls(n,u,3),u+=2,K=C[I-1]):S==17?(V=3+ls(n,u,7),u+=3):S==18&&(V=11+ls(n,u,127),u+=7);V--;)C[I++]=K}}var nt=C.subarray(0,_),Y=C.subarray(_);x=qp(nt),m=qp(Y),d=Kl(nt,x,1),g=Kl(Y,m,1)}else cs(1);else{var S=fS(u)+4,T=n[S-4]|n[S-3]<<8,E=S+T;if(E>s){l&&cs(0);break}c&&p(h+T),e.set(n.subarray(S,Math.min(E,S+e.length-h)),h),t.b=h+=T,t.p=u=E*8,t.f=f;continue}if(u>a){l&&cs(0);break}}c&&p(h+131072);for(var st=(1<<x)-1,At=(1<<m)-1,Lt=u;;Lt=u){var K=d[Xp(n,u)&st],ue=K>>4;if(u+=K&15,u>a){l&&cs(0);break}if(K||cs(2),ue<256)e[h++]=ue;else if(ue==256){Lt=u,d=null;break}else{var tt=ue-254;if(ue>264){var I=ue-257,_t=Tv[I];tt=ls(n,u,(1<<_t)-1)+Cv[I],u+=_t}var Dt=g[Xp(n,u)&At],Gt=Dt>>4;Dt||cs(3),u+=Dt&15;var Y=cS[Gt];if(Gt>3){var _t=Ev[Gt];Y+=Xp(n,u)&(1<<_t)-1,u+=_t}if(u>a){l&&cs(0);break}c&&p(h+131072);var St=h+tt;if(h<Y){var ae=r-Y,dn=Math.min(Y,St);for(ae+h<0&&cs(3);h<dn;++h)e[h]=i[ae+h]}for(;h<St;++h)e[h]=e[h-Y]}}t.l=d,t.p=Lt,t.b=h,t.f=f,d&&(f=1,t.m=x,t.d=g,t.n=m)}while(!f&&(c||h<e.length));return h!=e.length&&o?dS(e,0,h):e.subarray(0,h)},gS=new Ai(0),vS=function(n){(n[0]!=31||n[1]!=139||n[2]!=8)&&cs(6,"invalid gzip data");var t=n[3],e=10;t&4&&(e+=(n[10]|n[11]<<8)+2);for(var i=(t>>3&1)+(t>>4&1);i>0;i-=!n[e++]);return e+(t&2)},xS=function(n){var t=n.length;return(n[t-4]|n[t-3]<<8|n[t-2]<<16|n[t-1]<<24)>>>0};yS=typeof TextDecoder<"u"&&new TextDecoder,_S=0;try{yS.decode(gS,{stream:!0}),_S=1}catch{}});function Ut(n={},t=null){let e=new Float32Array(us);if(t)e.set(t);else for(let i in Uv)Nv(e,i,Uv[i]);for(let i in n)Nv(e,i,n[i]);return e}function Nv(n,t,e){let[i,s]=LS[t];if(s===1)n[i]=e;else for(let r=0;r<3;r++)n[i+r]=e[r]}function jl(n){let t=new Float32Array(n),e=(i,s,r)=>{for(let a=0;a<r;a++)t[i+a]=n[s+a],t[s+a]=n[i+a]};t[1]=-n[1];for(let i of[3,6,9,12])t[i+1]=-n[i+1],t[i+2]=-n[i+2];return e(15,23,8),e(31,38,7),t}function Fv(n,t,e,i,s){let r=Math.hypot(t[s],t[s+1],t[s+2])||1e-4,a=Math.hypot(e[s],e[s+1],e[s+2])||1e-4,o=ut(t[s]/r,e[s]/a,i),l=ut(t[s+1]/r,e[s+1]/a,i),c=ut(t[s+2]/r,e[s+2]/a,i);Math.hypot(o,l,c)<.25&&(o+=.35,c+=.1);let u=ut(r,a,i)/Math.hypot(o,l,c);n[s]=o*u,n[s+1]=l*u,n[s+2]=c*u}function Qs(n,t,e,i){if(i<=0)return n!==t&&n.set(t),n;if(i>=1)return n!==e&&n.set(e),n;for(let s=0;s<us;s++)Ku[s]=t[s]+(e[s]-t[s])*i;return Fv(Ku,t,e,i,15),Fv(Ku,t,e,i,23),n.set(Ku),n}function em(){return Ov||(Ov=Promise.all([["cloth","assets/cloth.jpg"],["shoe","assets/shoe.jpg"],["eye","assets/eye.jpg"],["cards","assets/cards.png"]].map(async([n,t])=>{bo[n]=await jv(t)})).then(()=>bo))}async function DS(n,t){let e=await fetch(n);if(!e.ok)throw new Error(n+" "+e.status);let i=+e.headers.get("content-length")||0;if(!e.body||!t||!i)return new Uint8Array(await e.arrayBuffer());let s=e.body.getReader(),r=[],a=0;for(;;){let{done:c,value:f}=await s.read();if(c)break;r.push(f),a+=f.length,t(Math.min(1,a/i))}let o=new Uint8Array(a),l=0;for(let c of r)o.set(c,l),l+=c.length;return o}function wo(n,t){return Ju[n]?(t?.(1),Promise.resolve(Ju[n])):$p[n]||($p[n]=Promise.all([DS(`assets/${n}.bin`,t&&(e=>t(e*.9))),jv(`assets/${n}_skin.jpg`),em()]).then(([e,i])=>{e[0]===31&&e[1]===139&&(e=Lv(e));let s=e.buffer.byteLength===e.length&&e.byteOffset===0?e.buffer:e.slice().buffer,r=new DataView(s).getUint32(0,!0),a=JSON.parse(new TextDecoder().decode(new Uint8Array(s,4,r))),o=4+r,l=a.n,c=(y,S)=>{let T=new y(s,o,S);return o+=Math.ceil(T.byteLength/4)*4,T},f=new qe,u=(y,S,T,E)=>f.setAttribute(y,new Ie(c(S,l*T),T,E));u("position",Uint16Array,4,!0),u("normal",Int8Array,4,!0),u("uv",Uint16Array,2,!0),u("skinIndex",Uint8Array,4,!1),u("skinWeight",Uint8Array,4,!0),u("aMisc",Uint8Array,4,!0);for(let y=1;y<5;y++)u("aM"+y,Int8Array,4,!0);let h=c(a.wide?Uint32Array:Uint16Array,a.tri*3),d=(a.tri-a.cards)*3,g=new qe;for(let y in f.attributes)g.setAttribute(y,f.attributes[y]);f.setIndex(new Ie(h.slice(0,d),1)),g.setIndex(new Ie(h.slice(d),1));let x=a.joints.map(y=>G(...y)),m=a.eye.map(y=>G(...y)),p={m:a,geo:f,cards:g,skin:i,J:x,eye:m,head:G(...a.head),tail:a.tail&&G(...a.tail)};return p.dir=zS(p),Ju[n]=p,t?.(1),p}).catch(e=>{throw delete $p[n],e}))}function zS(n){let t=n.J,e=(i,s,r,a,o,l,c,f,u,h,d)=>{let g=t[i].distanceTo(t[s]),x=t[s].distanceTo(t[r]),m=t[s].clone().sub(t[i]).normalize(),p=t[r].clone().sub(t[s]).normalize(),y=G(0,0,-1),S=G(...l).normalize(),T=t[a].clone().sub(t[r]).normalize(),E=G().crossVectors(T,S).multiplyScalar(d).normalize(),_=G().crossVectors(p,y).normalize(),v=G().crossVectors(p,_),M=E.clone().addScaledVector(p,-E.dot(p)).normalize(),C=Math.atan2(G().crossVectors(v,M).dot(p),v.dot(M)),R=t[c].distanceTo(t[f]),I=t[f].distanceTo(t[u]),N=t[f].clone().sub(t[c]).normalize(),L=t[u].clone().sub(t[f]).normalize(),F=G(0,0,1);return{la:g,lb:x,iu:$u(m,y),il:$u(p,y),phi:C,kn:S,palm:E,pc:t[r].clone().lerp(t[a],.78),lt:R,ls:I,it:$u(N,F),is:$u(L,F),hip:t[c].clone().sub(t[Lr]),ank:t[u].y,toe:t[h].clone().sub(t[u])}};return{L:e(Gv,MS,Wv,Kv,RS,n.m.knuck[0],qv,SS,Xv,Zv,1),R:e(Zu,bS,jp,$v,CS,n.m.knuck[1],Yv,wS,TS,Jv,-1)}}function Hv(n,t,e,i){kv.crossVectors(t,e),zv.makeBasis(t,e,kv),n.setFromRotationMatrix(zv).multiply(i)}function Vv(){let n=new gl(Array.from({length:Qp},()=>new io),Array.from({length:Qp},()=>new xe));return n.update=()=>{},n.computeBoneTexture(),n}function Mo(n,t,e,i){let s=new pl(n,t);return s.bind(e,new xe),s.frustumCulled=!1,s.renderOrder=i,s}var Lr,Yu,mi,Ur,Gv,MS,Wv,Zu,bS,jp,qv,SS,Xv,Yv,wS,TS,Kp,ES,AS,Kv,RS,$v,CS,Zv,Jv,PS,IS,Qp,LS,us,Uv,Ku,jv,Ov,bo,Ju,$p,Un,Zp,US,Jl,Ir,Bv,hs,ya,js,Dr,Qv,NS,Jp,e5,FS,OS,BS,Zl,$u,zv,kv,cn,tm,_o,kS,HS,So,ju,To=zn(()=>{zl();Dv();os();Lr=0,Yu=1,mi=2,Ur=3,Gv=4,MS=5,Wv=6,Zu=7,bS=8,jp=9,qv=10,SS=11,Xv=12,Yv=13,wS=14,TS=15,Kp=16,ES=17,AS=18,Kv=19,RS=20,$v=21,CS=22,Zv=23,Jv=24,PS=25,IS=26,Qp=27,LS={hy:[0,1],hx:[1,1],hz:[2,1],hr:[3,3],sp:[6,3],ch:[9,3],hd:[12,3],lh:[15,3],le:[18,3],lb:[21,1],lt:[22,1],rh:[23,3],re:[26,3],rb:[29,1],rt:[30,1],lf:[31,3],lp:[34,1],lk:[35,3],rf:[38,3],rp:[41,1],rk:[42,3]},us=45,Uv={hy:-.05,hx:0,hz:0,hr:[0,0,0],sp:[.06,0,0],ch:[.04,0,0],hd:[-.06,0,0],lh:[.28,-.86,.2],le:[.5,-.2,-1],lb:.1,lt:1.5,rh:[.28,-.86,.2],re:[.5,-.2,-1],rb:.1,rt:1.5,lf:[.14,0,.03],lp:0,lk:[.25,0,1],rf:[.14,0,-.05],rp:0,rk:[.25,0,1]};Ku=new Float32Array(us);jv=(n,t={})=>new Promise((e,i)=>{let s=new Image;s.onload=()=>{let r=new Hn(s);r.colorSpace=fi,r.anisotropy=t.aniso||4,r.generateMipmaps=!0,r.minFilter=Bi,r.needsUpdate=!0,e(r)},s.onerror=()=>i(new Error("texture "+n)),s.src=n}),Ov=null,bo={};Ju={},$p={};Un=new Pn,Zp=new Pn,US=new Pn,Jl=new Ts(0,0,0,"YXZ"),Ir=new xe,Bv=new xe,hs=G(),ya=G(),js=G(),Dr=G(),Qv=G(),NS=G(),Jp=G(),e5=G(),FS=G(1,1,1),OS=G(0,1,0),BS=G(1,0,0),Zl=(n,t,e,i=1)=>n.setFromEuler(Jl.set(t[e]*i,t[e+1]*i,t[e+2]*i,"YXZ")),$u=(n,t)=>{let e=G().crossVectors(n,t).normalize(),i=G().crossVectors(n,e);return new Pn().setFromRotationMatrix(new xe().makeBasis(n,e,i)).invert()};zv=new xe,kv=G();cn={dir:{value:G(.45,.8,.5).normalize()},shade:{value:new Vt("#9a86c8")},rim:{value:new Vt("#fff4d8")},time:{value:0},amb:{value:new Vt("#ffffff")}},tm=`uniform vec4 uCutA,uCutB; // sx,sy,neckY,neckZ | hem,sock,-,-
float tank(vec3 p){ float ax=abs(p.x), t=(uCutA.y+.045-p.y)/uCutB.w, c=clamp(t,0.,1.); float xb=t<1.?uCutA.x*(.70-.10*sin(c*3.14159)+.62*c*c*c*c):9.; float fr=smoothstep(-.03,.03,p.z-uCutA.w), ry=.05+.075*fr; float d2=(length(vec2(p.x/.088,min(p.y-uCutA.z-.02,0.)/ry))-1.)*.088; return min(xb-ax,d2); }
bool gone(float k,vec3 p){ return (k==1.&&tank(p)<0.)||(k==2.&&p.y<uCutB.x); }`,_o=(n,t="")=>`attribute vec4 aMisc; attribute vec3 aM1,aM2,aM3,aM4; varying vec3 vN,vW,vB,vNb; varying vec2 vUv; varying vec4 vM; varying float vK; uniform vec3 uSway,uMin,uExt; uniform vec4 uEx; uniform float uW,uTime,uMs; uniform vec3 uLightDir;
#include <common>
#include <skinning_pars_vertex>
void main(){ vUv=uv; vM=aMisc; vK=floor(aMisc.x*12.75+.5);
 vec3 transformed=position*uExt+uMin; vB=transformed; vec3 mo=aM1*uEx.x+aM2*uEx.y+aM3*uEx.z+aM4*uEx.w; transformed+=mo*uMs; vec3 objectNormal=normal; vNb=normal;
 #include <skinbase_vertex>
 #include <skinnormal_vertex>
 #include <skinning_vertex>
 vec4 w=vec4(transformed,1.); vN=normalize(objectNormal); float aFlex=aMisc.z;
 w.xyz+=uSway*aFlex; float wv=sin(uTime*6.+vB.x*11.+vB.y*9.)*aFlex; w.xyz+=vK<3.5?vN*wv*.012:vec3(.012,.004,-.008)*wv;
 ${n}
 vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; ${t} }`,kS=`precision highp float; varying vec3 vN,vW,vB,vNb; varying vec2 vUv; varying vec4 vM; varying float vK;
uniform sampler2D uSkin,uCloth,uShoeT,uEyeT,uNum; uniform vec3 uLightDir,uShade,uRim,uSil,uAmb; uniform float uSilK,uHit,uGlow;
uniform vec3 c1,c2,cSh,cShoe,cShoeB,cHair,cHairB,cEye,cBand,cGlow,cSleeve,cLeg; uniform vec4 uSl; uniform vec3 uSlS,uSlD;
${tm}
float h1(float n){return fract(sin(n*12.9898)*43758.5453);}
void main(){
 float k=floor(vK+.5); if(gone(k,vB)) discard;
 vec3 N=normalize(vN), Vw=normalize(cameraPosition-vW), H=normalize(uLightDir+Vw), a=vec3(1.); float ao=vM.y, sp=0., gl=30., soft=.09, rimK=.5, sss=0., wrap=0.;
 vec4 tS=texture2D(uSkin,vUv), tC=texture2D(uCloth,vUv), tB=texture2D(uShoeT,vUv);
 if(k==1.||k==2.){
  vec3 p1=dFdx(vW),p2=dFdy(vW); vec2 u1=dFdx(vUv),u2=dFdy(vUv); vec3 q1=cross(p2,N),q2=cross(N,p1); vec3 T=q1*u1.x+q2*u2.x,B=q1*u1.y+q2*u2.y; float iv=inversesqrt(max(max(dot(T,T),dot(B,B)),1e-20));
  vec2 n2=(tC.rg*2.-1.)*(k==1.?mix(2.3,.7,smoothstep(.085,.115,abs(vB.x))):2.); N=normalize(N+(T*iv*n2.x+B*iv*n2.y)*1.); ao*=mix(.55,1.,smoothstep(.1,.9,k==1.?max(tC.b,.6):max(tC.b,.4))); soft=.13;
  float fw=fwidth(vUv.x)*520.; float ms=sin(vUv.x*1650.)*sin(vUv.y*1650.); ms=step(.55,ms)*clamp(1.-fw*1.4,0.,1.)*.10;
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
 } else if(k==5.){
  float u=abs(vUv.x*2.-1.)*0.+vUv.x, r=vM.w; float ln=h1(floor(u*5.+r*37.)+floor(r*91.)), l2=h1(floor(u*13.+r*53.)*1.7);
  a=mix(cHair*.74,cHair,smoothstep(.0,.35,vUv.y)); a=mix(a,cHairB,smoothstep(.45,1.,vUv.y+(ln-.5)*.35)*.75); a*=.92+.10*ln+.06*l2+.10*(r-.5);
  vec3 p1=dFdx(vW),p2=dFdy(vW); float y1=dFdx(vUv.y),y2=dFdy(vUv.y); vec3 T=normalize(p1*y2-p2*y1+1e-9); float th=dot(T,H)+(ln-.5)*.12; float an=pow(max(1.-th*th,0.),34.); float s=smoothstep(.45,.62,an)*smoothstep(-.1,.25,dot(N,uLightDir)); a+=(cHairB*.5+.22)*s*.42; soft=.10; rimK=.75; ao=.55+.45*smoothstep(0.,.4,vUv.y);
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
 vec3 ks=mix(uSil,uRim,smoothstep(.68,.74,fr)*step(-.15,d)*.85); o=mix(o,ks,uSilK); gl_FragColor=vec4(mix(o,vec3(1.),uHit),1.); }`;HS=n=>as(1024,512,(t,e,i)=>{t.textAlign="center",t.textBaseline="middle",t.lineJoin="round";let s=n.id==="yuki"||n.id==="ren"?"#ffffff":n.ink,r=(a,o,l,c,f,u)=>{t.font=`${c}px "Dela Gothic One", sans-serif`,t.lineWidth=u,t.strokeStyle=s,t.fillStyle=n.c2;let h=Math.min(f,t.measureText(a).width);t.strokeText(a,o,l,h),t.fillText(a,o,l,h)};r(""+n.num,256,330,300,400,26),r(n.jp,256,118,92,380,14),r(""+n.num,768,320,330,430,26),r(n.jp,768,88,84,400,14)},{aniso:8}),So=class{constructor(t,e=!1){this.spec=e?{...t,c1:t.c2,c2:t.c1,shorts:t.c2,band:t.band?t.c1:null}:t;let i=this.spec,s=Ju[i.id];if(!s)throw new Error("loadHuman first: "+i.id);this.h=s,this.pos=G(),this.yaw=0,this.pitch=0,this.roll=0,this.scale=i.scale,this.sq=1,this.pivot=1.05,this.grip=[.45,.45],this.pose=Ut(),this.ik={L:{w:0,p:G()},R:{w:0,p:G()}},this.bq=s.J.map(()=>new Pn),this.bp=s.J.map(()=>G()),this.M=new xe,this.sway=G(),this.swv=G(),this.last=G(),this.vel=G(),this.auraK=0,this.auraTo=0,this.eyeK=0,this.visible=!0,this.playback=!1,this.ex=[0,0,0,0],this.exT=[0,0,0,0],this.glowT=0,this.blinkT=1+Math.random()*3,this.skel=Vv();let r=T=>({value:new Vt(T)}),a=s.m.cut,o=s.J,l=o[jp].clone().sub(o[Zu]),c=l.length();l.normalize();let f={uSway:{value:this.sway},uMin:{value:G(...s.m.min)},uExt:{value:G(...s.m.ext)},uMs:{value:s.m.morphScale},uEx:{value:new Se},uCutA:{value:new Se(a.sx,a.sy,a.ny,s.m.neckZ)},uCutB:{value:new Se(a.hem,a.sock,s.J[Xv].y+.062,a.ah||.215)},uTime:cn.time,uLightDir:cn.dir},u=T=>({...f,uW:{value:0},...T});this.num=HS(i),this.u={uSil:r("#0a0508"),uSilK:{value:0},uHit:{value:0},uGlow:{value:0},uEx:f.uEx};let h=new Vt(i.hair),d={...this.u,uShade:cn.shade,uRim:cn.rim,uAmb:cn.amb},g=new re({side:Xe,vertexShader:_o(""),fragmentShader:kS,uniforms:u({...d,uSkin:{value:s.skin},uCloth:{value:bo.cloth},uShoeT:{value:bo.shoe},uEyeT:{value:bo.eye},uNum:{value:this.num},c1:r(i.c1),c2:r(i.c2),cSh:r(i.shorts),cShoe:r(i.shoe),cShoeB:r(i.shoeB),cHair:r(i.hair),cHairB:r(i.hairB),cEye:r(i.eye),cBand:r(i.band||i.c2),cGlow:r(i.aura),cSleeve:r(i.sleeve||"#fff"),cLeg:r(i.leg||"#fff"),uSl:{value:new Se(i.sleeve?1:0,c*.2,c*.93,i.leg?1:0)},uSlS:{value:o[Zu]},uSlD:{value:l}})});this.uOut=r(i.ink);let x=new re({side:en,uniforms:u({uC:this.uOut}),vertexShader:_o("float ds=length(cameraPosition-w.xyz); float kw=vK==5.?.45:(vK==0.&&vB.y>uNeck)?.55:1.; w.xyz+=vN*clamp(ds*.00125,.0012,.012)*kw;","if(vK==6.||vK==8.) gl_Position=vec4(3.,3.,3.,1.);").replace("void main",`uniform float uNeck;
void main`),fragmentShader:`varying float vK; varying vec3 vB; ${tm} uniform vec3 uC; void main(){ if(gone(floor(vK+.5),vB)) discard; gl_FragColor=vec4(uC,1.); }`});x.uniforms.uNeck={value:o[Ur].y-.02};let m=new re({transparent:!0,depthWrite:!1,side:Xe,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4,uniforms:u({...d,uMap:{value:bo.cards},uA:{value:h.clone().multiplyScalar(i.style==="pony"?.62:.42).lerp(new Vt("#2a1418"),i.style==="pony"?.1:.55)},uB:r("#1a0c12")}),vertexShader:_o("w.xyz+=vN*.0012+normalize(cameraPosition-w.xyz)*mix(.002,.006,step(.5,vM.w));"),fragmentShader:"varying vec2 vUv; varying vec4 vM; uniform sampler2D uMap; uniform vec3 uA,uB,uSil; uniform float uSilK,uHit; void main(){ float a=texture2D(uMap,vUv).r; a=smoothstep(.12,.6,a); if(a<.03) discard; vec3 c=mix(uB,uA,step(.5,vM.w)); c=mix(c,uSil,uSilK); gl_FragColor=vec4(mix(c,vec3(1.),uHit),a); }"});this.uAura={value:0};let p=`varying float vK; varying vec3 vB; ${tm}`,y=new re({side:en,transparent:!0,depthWrite:!1,stencilWrite:!0,stencilFunc:ip,stencilRef:7,stencilZPass:tp,uniforms:u({uW:this.uAura,uC:r(i.aura),uD:r(i.auraB)}),vertexShader:_o("float n1=sin(w.y*13.-uTime*17.+w.x*9.)*.5+sin(w.y*29.-uTime*26.+w.z*17.)*.3+.55; w.xyz+=vN*uW*(.04+.06*max(n1,0.)); w.y+=uW*max(vN.y+.35,0.)*(.04+.11*max(n1,0.));"),fragmentShader:`${p} uniform vec3 uC,uD; uniform float uW,uTime; varying vec3 vN,vW; void main(){ if(gone(floor(vK+.5),vB)) discard; float b=step(.35,fract(vW.y*3.-uTime*2.6+sin(vW.x*8.)*.3)); float r=1.-abs(dot(normalize(vN),normalize(cameraPosition-vW))); gl_FragColor=vec4(mix(uC,uD,b*.6),min(uW,1.)*.38*(.18+.82*smoothstep(.15,.75,r))); }`}),S=new re({side:Xe,transparent:!0,depthWrite:!1,stencilWrite:!0,stencilFunc:np,stencilRef:0,stencilZPass:ep,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4,uniforms:u({}),vertexShader:_o("float hh=max(w.y,0.); w.xz-=uLightDir.xz/uLightDir.y*hh; w.y=.012;"),fragmentShader:`${p} void main(){ if(gone(floor(vK+.5),vB)) discard; gl_FragColor=vec4(.09,.04,.2,.42); }`});this.meshes={out:Mo(s.geo,x,this.skel,1),body:Mo(s.geo,g,this.skel,2),face:Mo(s.cards,m,this.skel,3),aura:Mo(s.geo,y,this.skel,4),shadow:Mo(s.geo,S,this.skel,0)},this.group=new xn,Object.values(this.meshes).forEach(T=>this.group.add(T)),ln.add(this.group),this.ghosts=[];for(let T=0;T<6;T++){let E=new re({transparent:!0,depthWrite:!1,uniforms:u({uSway:{value:G()},uC:r(i.aura),uA:{value:0}}),vertexShader:_o(""),fragmentShader:`${p} uniform vec3 uC; uniform float uA; varying vec3 vN,vW; void main(){ if(gone(floor(vK+.5),vB)) discard; float r=1.-abs(dot(normalize(vN),normalize(cameraPosition-vW))); gl_FragColor=vec4(uC*(.7+r*.8),uA*(.35+.65*step(.35,r))); }`}),_=Mo(s.geo,E,Vv(),5);_.visible=!1,_.life=0,_.rate=3,this.ghosts.push(_),ln.add(_)}this.gi=0,this.tails=i.band&&s.tail?[new ju(this,.014,i.band),new ju(this,-.014,i.band)]:[],this.solve()}dispose(){ln.remove(this.group),this.ghosts.forEach(t=>{ln.remove(t),t.material.dispose(),t.skeleton.dispose()}),this.tails.forEach(t=>{ln.remove(t.mesh),t.mesh.geometry.dispose(),t.mesh.material.dispose()}),Object.values(this.meshes).forEach(t=>t.material.dispose()),this.num.dispose(),this.skel.dispose()}face(t){let e=this.exT;e[0]=t===1?1:0,e[1]=t===2?1:0,e[2]=t===3?1:0,this.glowT=t===1?1:0,this._seen||(this._seen=1,this.expr(1))}expr(t){for(let e=0;e<4;e++)this.ex[e]+=(this.exT[e]-this.ex[e])*t;this.u.uEx.value.fromArray(this.ex),this.u.uGlow.value+=(Math.max(this.glowT,this.eyeK)-this.u.uGlow.value)*t}sil(t,e){this.u.uSilK.value=t,e&&this.u.uSil.value.set(e)}ghost(t=.35,e=.8,i){let s=this.ghosts[this.gi++%this.ghosts.length];s.skeleton.boneMatrices.set(this.skel.boneMatrices),s.skeleton.boneTexture.needsUpdate=!0,s.visible=!0,s.life=1,s.rate=1/t,s.a=e,s.material.uniforms.uC.value.set(i||this.spec.aura),s.material.uniforms.uSway.value.copy(this.sway)}clearGhosts(){this.ghosts.forEach(t=>{t.visible=!1,t.life=0})}body(){let t=this.scale,e=t*this.sq,i=t/Math.sqrt(this.sq);Un.setFromEuler(Jl.set(this.pitch,this.yaw,this.roll,"YXZ")),hs.set(this.pos.x,this.pos.y+this.pivot*t,this.pos.z),this.M.compose(hs,Un,ya.set(i,e,i)),Ir.makeTranslation(0,-this.pivot,0),this.M.multiply(Ir)}child(t,e){let i=this.h.J;return this.bp[t].copy(i[t]).sub(i[e]).applyQuaternion(this.bq[e]).add(this.bp[e])}solve(){if(this.playback)return;let t=this.pose,e=this.bq,i=this.bp,s=this.h.J;this.body(),i[Lr].set(t[1],s[Lr].y+t[0],t[2]),Zl(e[Lr],t,3),this.child(Yu,Lr),e[Yu].copy(e[Lr]).multiply(Zl(Un,t,6)),this.child(mi,Yu),e[mi].copy(e[Yu]).multiply(Zl(Un,t,9)),this.child(Kp,mi),e[Kp].copy(e[mi]).multiply(Zl(Un,t,12,.45)),this.child(Ur,Kp),e[Ur].copy(e[mi]).multiply(Zl(Un,t,12));let r=this.h.dir;this.arm(1,Gv,15,this.ik.L,r.L,ES,Kv,PS,this.grip[0]),this.arm(-1,Zu,23,this.ik.R,r.R,AS,$v,IS,this.grip[1]),this.leg(1,qv,31,r.L,Zv),this.leg(-1,Yv,38,r.R,Jv);let a=this.skel.boneMatrices;for(let o=0;o<Qp;o++)Ir.compose(i[o],e[o],FS),Bv.makeTranslation(-s[o].x,-s[o].y,-s[o].z),Ir.multiply(Bv),Ir.premultiply(this.M),Ir.toArray(a,o*16);this.skel.boneTexture.needsUpdate=!0}limb(t,e,i,s,r,a,o,l,c){let f=this.bq,u=this.bp,h=js.copy(e).sub(t),d=h.length()||1e-4;h.multiplyScalar(1/d),d=Pt(d,.12,(s+r)*.9985);let g=Dr.copy(i).addScaledVector(h,-i.dot(h));g.lengthSq()<1e-5&&g.set(.01,0,1).addScaledVector(h,-h.z),g.normalize();let x=Qv.crossVectors(h,g),m=Pt((s*s+d*d-r*r)/(2*s*d),-1,1),p=Math.sqrt(1-m*m),y=NS.copy(h).multiplyScalar(m).addScaledVector(g,p);u[l].copy(t),u[c].copy(t).addScaledVector(y,s),Hv(f[l],y,x,a),hs.copy(t).addScaledVector(h,d);let S=y.copy(hs).sub(u[c]).normalize();Hv(f[c],S,x,o),u[c+1].copy(hs),this._d=S,this._n=x}arm(t,e,i,s,r,a,o,l,c){let f=this.pose,u=this.h.J,h=this.bq,d=this.bp,g=r.la+r.lb,x=this._t||(this._t=G()),m=this._s||(this._s=G());m.copy(u[e]).sub(u[mi]).applyQuaternion(h[mi]).add(d[mi]),hs.set(f[i]*t,f[i+1],f[i+2]).multiplyScalar(g).applyQuaternion(h[mi]),x.copy(m).add(hs),s.w>0&&x.lerp(s.p,s.w),Jp.copy(x).sub(m).applyQuaternion(Un.copy(h[mi]).invert()).normalize();let p=on(-.35,1,Jp.y),y=Jp.z;h[a].copy(h[mi]).multiply(Un.setFromEuler(Jl.set(0,-t*Pt(y,-.6,1)*.22,t*(p*.52-.06),"YXZ"))),this.child(a,mi),this.child(e,a),m.copy(d[e]);let S=this._pl||(this._pl=G());S.set(f[i+3]*t,f[i+4],f[i+5]).applyQuaternion(h[mi]),this.limb(m,x,S,r.la,r.lb,r.iu,r.il,e,e+1);let E=f[i+7]*t-r.phi;for(;E>Math.PI;)E-=Math.PI*2;for(;E<-Math.PI;)E+=Math.PI*2;let _=h[e+2];_.copy(h[e+1]).premultiply(Un.setFromAxisAngle(this._d,-r.phi)).premultiply(Un.setFromAxisAngle(this._n,-f[i+6])).premultiply(Un.setFromAxisAngle(this._d,f[i+7]*t)),h[l].copy(h[e+1]).premultiply(Un.setFromAxisAngle(this._d,E*.62)),d[l].copy(d[e+1]),h[e+1].premultiply(Un.setFromAxisAngle(this._d,E*.18)),this.child(o,e+2),h[o].copy(_).multiply(Un.setFromAxisAngle(r.kn,-t*c*.75)),this.child(o+1,o),h[o+1].copy(h[o]).multiply(Un.setFromAxisAngle(r.kn,-t*c*1.05))}leg(t,e,i,s,r){let a=this.pose,o=this.bq,l=this.bp,c=ya.copy(s.hip).applyQuaternion(o[Lr]).add(l[Lr]),f=this._t2||(this._t2=G()),u=this._p2||(this._p2=G());f.set(a[i]*t,a[i+1]+s.ank,a[i+2]),u.set(a[i+4]*t,a[i+5],a[i+6]).applyQuaternion(Un.setFromAxisAngle(OS,a[4]));let h=Math.max(0,a[i+3])*(1-on(.05,.3,a[i+1]));f.y+=Math.sin(Math.min(h,1.2))*s.toe.z*.55,this.limb(c,f,u,s.lt,s.ls,s.it,s.is,e,e+1),Un.setFromEuler(Jl.set(a[i+3],a[4]*.7+t*.1,0,"YXZ"));let d=on(.04,.24,a[i+1]);d>0&&(Zp.setFromEuler(Jl.set(.35+a[i+3]*.5,0,0)),Zp.premultiply(o[e+1]),Un.slerp(Zp,d)),o[e+2].copy(Un),this.child(r,e+2),o[r].copy(o[e+2]).multiply(US.setFromAxisAngle(BS,-Math.min(h,.85)*.8))}pt(t,e,i,s,r=G()){return r.set(e,i,s).applyMatrix4(Ir.fromArray(this.skel.boneMatrices,t*16))}palm(t,e=G(),i=.15){let s=t>0?this.h.dir.L:this.h.dir.R;return this.pt(t>0?Wv:jp,s.pc.x+s.palm.x*i,s.pc.y+s.palm.y*i,s.pc.z+s.palm.z*i,e)}headPos(t=G()){let e=this.h.head;return this.pt(Ur,e.x,e.y,e.z,t)}chestPos(t=G()){return this.pt(mi,0,1.3,0,t)}eyePos(t,e=G()){let i=this.h.eye[t>0?0:1];return this.pt(Ur,i.x,i.y,i.z+.02,e)}toBody(t,e){return this.body(),e.copy(t).applyMatrix4(Ir.copy(this.M).invert())}update(t,e){this.chestPos(hs),t>0&&(ya.copy(hs).sub(this.last).multiplyScalar(1/Math.max(t,.004)),(!this._l||ya.length()>30)&&(ya.set(0,0,0),this._l=1),this.vel.lerp(ya,1-Math.exp(-14*t)),this.last.copy(hs),js.copy(this.vel).multiplyScalar(-.06).clampLength(0,.42),this.swv.addScaledVector(js.sub(this.sway),t*200).multiplyScalar(Math.exp(-11*t)),this.sway.addScaledVector(this.swv,t).clampLength(0,.5)),this.auraK=ut(this.auraK,this.auraTo,1-Math.exp(-8*e)),this.uAura.value=this.auraK,this.meshes.aura.visible=this.visible&&this.auraK>.03;for(let s of this.ghosts)s.visible&&(s.life-=e*s.rate,s.life<=0?s.visible=!1:s.material.uniforms.uA.value=s.life*s.a);this.blinkT-=e;let i=this.exT[0]+this.exT[1]+this.exT[2]===0;this.exT[3]=i&&this.blinkT<.09?1:0,this.blinkT<0&&(this.blinkT=1.2+Math.random()*3.5),this.expr(1-Math.exp(-26*e)),this.group.visible=this.visible;for(let s of this.tails)s.update(t);this.u.uHit.value*=Math.exp(-14*e)}},ju=class{constructor(t,e,i){this.ch=t,this.x=e,this.n=9,this.p=[],this.o=[];for(let a=0;a<this.n;a++)this.p.push(G()),this.o.push(G());let s=new qe;this.a=new Float32Array(this.n*6),s.setAttribute("position",new Ie(this.a,3));let r=[];for(let a=0;a<this.n-1;a++)r.push(a*2,a*2+1,a*2+2,a*2+1,a*2+3,a*2+2);s.setIndex(r),this.mesh=new Zt(s,new no({color:i,side:Xe})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=2,ln.add(this.mesh),this.t=e*100,this.init=!1}update(t){let e=this.ch,i=e.visible,s=e.h.tail;if(this.mesh.visible=i,!i){this.init=!1;return}t=Math.min(t,.033),this.t+=t;let r=this.p,a=this.o,o=e.pt(Ur,this.x,s.y,s.z,hs),l=.042*e.scale;if(!this.init||o.distanceTo(r[0])>1.2){for(let u=0;u<this.n;u++)r[u].copy(o),r[u].y-=u*l,a[u].copy(r[u]);this.init=!0}r[0].copy(o);let c=e.pt(Ur,this.x*3,s.y-.02,s.z-.26,ya).sub(o),f=e.pt(Ur,this.x+1,s.y,s.z,Qv).sub(o).normalize();if(t>0)for(let u=1;u<this.n;u++){let h=r[u].x,d=r[u].y,g=r[u].z;r[u].x+=(h-a[u].x)*.93+(c.x*6+Math.sin(this.t*9+u)*2.2)*t*t*3,r[u].y+=(d-a[u].y)*.93+(-6+Math.sin(this.t*12+u*1.3)*5)*t*t,r[u].z+=(g-a[u].z)*.93+c.z*6*t*t*3,a[u].set(h,d,g)}for(let u=0;u<3;u++)for(let h=1;h<this.n;h++){js.copy(r[h]).sub(r[h-1]);let d=js.length()||1e-4;r[h].copy(r[h-1]).addScaledVector(js,l/d)}for(let u=0;u<this.n;u++){let h=.013*(1-u/this.n*.15);js.copy(r[Math.min(u+1,this.n-1)]).sub(r[Math.max(u-1,0)]).normalize(),Dr.crossVectors(js,f).addScaledVector(f,.3+2.5*Math.abs(js.y)).normalize().multiplyScalar(h),this.a.set([r[u].x+Dr.x,r[u].y+Dr.y,r[u].z+Dr.z,r[u].x-Dr.x,r[u].y-Dr.y,r[u].z-Dr.z],u*6)}this.mesh.geometry.attributes.position.needsUpdate=!0}}});var Ma={};d0(Ma,{C:()=>nn,DR:()=>er,E:()=>J,P:()=>Ut,SLAM:()=>zr,blockUp:()=>ec,cock2h:()=>rm,cockTom:()=>ki,cross:()=>tr,crouchPow:()=>Po,dash:()=>Br,drib:()=>Ns,flexUp:()=>Fr,hang:()=>sc,hold2:()=>VS,idle:()=>Us,land:()=>Vi,len:()=>nw,loco:()=>lm,menuA:()=>Ro,mirror:()=>jl,mixPose:()=>Qs,palmFwd:()=>tf,point:()=>Co,reach:()=>_a,ready:()=>gi,roar:()=>Or,runArms:()=>nf,sad:()=>Qu,sample:()=>fs,shRel:()=>ic,shSet:()=>nc,skyHold:()=>ef,slam:()=>Hi,slide:()=>rf,sprint:()=>sf,swat:()=>sm,tuck:()=>am,windLow:()=>om});function fs(n,t,e){let i=0;for(;i<n.length-1&&n[i+1][0]<=t;)i++;if(i>=n.length-1)return e.set(n[n.length-1][1]),e;let s=n[i],r=n[i+1],a=Pt((t-s[0])/(r[0]-s[0]));return Qs(e,s[1],r[1],(r[2]||J.io)(a))}function lm(n,t,e,i,s,r,a=6){n.set(t);let o=Pt(r/a),l=on(.02,.3,o);if(l<.01){let u=Math.sin(e*.8)*.012;return n[0]+=u,n[16]+=u*.5,n}let c=ut(.18,.5,o),f=s<-.2?.7:1;for(let[u,h,d]of[[31,0,1],[38,Gi,-1]]){let g=e+h,x=Math.cos(g),m=Math.sin(g),p=Math.max(0,m),y=-x*c*f;n[u]=ut(n[u],.1+i*y*d*.7,l),n[u+2]=ut(n[u+2],s*y*(m>0?1.05:1)+.02,l),n[u+1]=ut(n[u+1],p*ut(.1,.34,o)*(s>0?1:.55)+(s>.3&&m>0?Math.max(0,Math.cos(g))*.2*o:0),l),n[u+3]=ut(n[u+3],m<0&&x<0?0:x>.3?.6*s:-.25*s,l)}return n[0]+=(Math.abs(Math.sin(e))*.06-.03)*l,n[6]+=.2*o*s,n[12]-=.16*o*s,n[8]-=i*.16*o,n[4]+=Math.cos(e)*.16*l*s,n[10]-=Math.cos(e)*.2*l*s,n}function nf(n,t,e,i=3){let s=on(.1,.5,e),r=(a,o)=>{let l=Math.cos(t)*o;Nr.set(n),Nr[a]=.22,Nr[a+1]=-.52+Math.abs(l)*.12,Nr[a+2]=.12+l*.62,Nr[a+3]=.4,Nr[a+4]=-.3,Nr[a+5]=-1;for(let c=0;c<6;c++)n[a+c]=ut(n[a+c],Nr[a+c],s)};return i&1&&r(15,1),i&2&&r(23,-1),n}function sf(n,t,e=1,i=0){si.set(iw);let s=Math.cos(t),r=(a,o,l,c)=>{si[a]=o,si[a+1]=l,si[a+2]=c};for(let[a,o]of[[31,0],[38,Math.PI]]){let l=t+o,c=Math.cos(l),f=Math.sin(l),u=Math.max(0,f);r(a,.09,u*.36+u*Math.max(0,c)*.4+c*c*.03,-c*.58+u*.1),si[a+3]=f>0?c>0?1:ut(1,-.18,on(0,.8,-c)):c>0?c*.95:-.18*-c,si[a+4]=.12}si[0]+=s*s*.07,si[4]+=s*.2,si[7]-=s*.1,si[10]-=s*.32,si[13]+=s*.2;for(let[a,o]of[[15,1],[23,-1]]){let l=s*o,c=l*.5+.5;r(a,ut(.34,.02,c),ut(-.5,-.2,c)-(1-l*l)*.22,ut(-.62,.66,c)),r(a+3,.45,ut(.35,-.5,c),-1),si[a+6]=0,si[a+7]=.9}if(i){let a=i>0?15:23;r(a,.34,-.55,.5),r(a+3,.6,-.4,-.8),si[a+6]=-.25,si[a+7]=2.8}return g1.set(n),Qs(n,g1,si,Pt(e))}function rf(n,t,e=0,i=0){n.set(sw);let s=Pt(Math.hypot(e,i)),r=.15;for(let[o,l,c]of[[31,0,1],[38,Math.PI,-1]]){let f=t+l,u=Math.cos(f),h=Math.max(0,Math.sin(f));n[o]=.38-e*r*u*c,n[o+1]=h*.09*s,n[o+2]=.05*c-i*.24*u,n[o+3]=h*.35*s}let a=Math.sin(t*2)*.02;return n[0]+=a*(.4+.6*s),n[8]-=e*.12,n[11]-=e*.05,n[14]+=e*.12,n[6]+=i*.08,n[16]+=a*2,n[24]-=a*2,n}var Gi,J,Us,gi,Ns,VS,Ql,nc,ic,t1,e1,n1,i1,s1,r1,a1,o1,Vi,ec,GS,sm,l1,nm,WS,qS,c1,Eo,Ao,ki,rm,om,XS,v1,YS,_a,Hi,h1,KS,sc,Ro,Co,Fr,Or,tr,Qu,Po,Br,tf,ef,am,tc,$S,im,u1,ZS,JS,jS,f1,QS,d1,tw,p1,m1,ew,nn,er,zr,Nr,nw,iw,si,g1,sw,Io=zn(()=>{To();os();Gi=Math.PI,J={lin:n=>n,in:n=>n*n,in3:n=>n*n*n,out:n=>1-(1-n)**2,out3:n=>1-(1-n)**3,out5:n=>1-(1-n)**5,io:n=>n*n*(3-2*n),back:n=>1+(1.9+1)*(n-1)**3+1.9*(n-1)**2,hold:n=>n<.999?0:1,snap:n=>n<.25?.72*(n/.25):.72+.28*(1-(1-(n-.25)/.75)**2)},Us=Ut({hy:-.09,sp:[.12,0,0],ch:[.06,0,0],hd:[-.14,0,0],lh:[.24,-.84,.26],rh:[.24,-.84,.26],lt:.85,rt:.85,lf:[.18,0,.06],rf:[.18,0,-.08]}),gi=Ut({hy:-.2,sp:[.28,0,0],ch:[.12,.05,0],hd:[-.3,0,0],lh:[.46,-.36,.6],rh:[.52,-.46,.5],lt:1.7,rt:1.7,lb:-.4,rb:-.4,lf:[.27,0,.1],rf:[.27,0,-.08],lk:[.35,0,1],rk:[.35,0,1]}),Ns=Ut({hy:-.2,sp:[.26,.12,0],ch:[.1,.1,0],hd:[-.28,-.2,0],lh:[.36,-.42,.58],lt:1.4,lb:-.15,rh:[.3,-.62,.5],re:[.6,-.4,-.8],rt:2.9,rb:-.25,lf:[.2,0,.18],rf:[.22,0,-.16],lk:[.3,0,1],rk:[.3,0,1]}),VS=Ut({hy:-.2,sp:[.3,.1,0],hd:[-.25,0,0],lh:[-.12,-.5,.52],rh:[-.12,-.5,.52],le:[.9,-.4,-.4],re:[.9,-.4,-.4],lt:1.2,rt:1.6,lf:[.16,0,.12],rf:[.16,0,-.06]}),Ql=Ut({hy:-.3,sp:[.35,.08,0],ch:[.1,0,0],hd:[-.35,0,0],lh:[-.1,-.45,.55],rh:[-.12,-.45,.55],le:[.9,-.5,-.3],re:[.9,-.5,-.3],rt:2.2,lf:[.14,0,.08],rf:[.14,0,-.06]}),nc=Ut({hy:0,sp:[-.02,-.06,0],ch:[-.08,0,0],hd:[-.12,0,0],rh:[-.16,.52,.42],re:[.25,-.6,1],rt:Gi,rb:-1.15,lh:[-.3,.5,.45],le:[.9,-.6,.5],lt:1.2,lb:-.2,lf:[.1,.08,-.02],lp:.7,rf:[.1,.02,-.08],rp:.7}),ic=Ut({hy:.03,sp:[-.04,-.1,0],ch:[-.04,-.1,0],hd:[-.18,.1,0],rh:[-.16,.92,.34],re:[.2,-.5,1],rt:Gi,rb:1.15,lh:[0,.62,.42],le:[.9,-.4,.3],lt:1.3,lb:-.1,lf:[.09,.03,-.08],lp:.85,rf:[.1,.1,-.16],rp:.85}),t1=Ut({sp:[-.32,-.1,0],ch:[-.18,-.1,0],hd:[.18,.1,0],hr:[-.12,0,0],lf:[.12,.42,.46],lp:.3,rf:[.1,.06,.1],rp:.8,lh:[.35,.35,.5]},ic),e1=Ut({sp:[-.25,-.06,0],ch:[-.15,0,0],hd:[.1,0,0],lf:[.12,.4,.42],lp:.3,rf:[.1,.02,.05]},nc),n1=Ut({sp:[-.36,.1,.1],ch:[-.2,-.1,0],hd:[.2,.05,0],lf:[.05,.06,.1],rf:[.18,.62,.3],rp:.4,lh:[.6,.1,.3]},ic),i1=Ut({sp:[-.3,.1,.1],hd:[.12,0,0],rf:[.18,.6,.26],rp:.4,lf:[.05,0,.06]},nc),s1=Ut({hy:-.05,sp:[-.1,-.75,.35],ch:[-.1,-.45,.1],hd:[-.05,.8,0],rh:[.95,.1,-.4],re:[.3,-.8,-.4],rt:Gi,rb:-.6,lh:[.35,.3,.7],lf:[.18,.35,.2],rf:[.2,.1,-.3],rp:.9}),r1=Ut({hy:0,sp:[-.05,.4,.4],ch:[0,.3,.15],hd:[-.1,-.45,0],rh:[.35,.82,.5],re:[.6,-.6,-.2],rt:Gi,rb:.9,lh:[.8,-.2,-.3],lf:[.2,.5,.1],rf:[.16,.25,-.4],rp:.9}),a1=Ut({hy:-.34,sp:[-.15,0,0],ch:[-.2,0,0],hd:[-.35,0,0],rh:[-.12,.55,-.1],re:[.9,.3,.6],rt:Gi,rb:-1.2,lh:[-.12,.55,-.1],le:[.9,.3,.6],lt:Gi,lb:-1.2,lf:[.2,0,.1],rf:[.2,0,-.1]}),o1=Ut({hy:.05,sp:[-.12,0,0],ch:[-.12,0,0],hd:[-.4,0,0],rh:[.12,.97,.12],rb:1.1,rt:Gi,lh:[.12,.97,.12],lb:1.1,lt:Gi,lf:[.09,0,-.02],lp:1,rf:[.09,.02,-.08],rp:1}),Vi=Ut({hy:-.34,sp:[.45,0,0],ch:[.15,0,0],hd:[-.45,0,0],lh:[.62,-.55,.22],rh:[.62,-.55,.22],lt:1,rt:1,lf:[.24,0,.1],rf:[.24,0,-.1],lk:[.4,0,1],rk:[.4,0,1]}),ec=Ut({hy:.04,sp:[-.1,-.1,.08],ch:[-.1,-.15,.1],hd:[-.35,0,0],rh:[.12,.98,.2],rt:Gi,rb:-.4,lh:[.75,.15,.3],lf:[.12,.32,.1],lp:.5,rf:[.12,.05,-.25],rp:.9}),GS=Ut({hy:-.36,sp:[.4,0,0],ch:[.15,0,0],hd:[-.5,0,0],lh:[.5,-.6,-.55],rh:[.5,-.6,-.55],lf:[.2,0,.1],rf:[.2,0,-.1]}),sm=Ut({sp:[.3,.5,-.15],ch:[.25,.4,0],rh:[-.35,.25,.9],rb:1,hd:[-.2,-.4,0],lf:[.14,.4,-.1],rf:[.14,.2,-.4]},ec),l1=Ut({hy:-.36,hz:.1,sp:[.62,.5,0],ch:[.25,.35,0],hd:[-.65,-.5,0],rh:[.05,-.12,1],rt:2.6,lh:[.6,-.1,-.8],lf:[.2,0,-.42],lp:.7,rf:[.2,0,.5],lk:[.2,0,1]}),nm=Ut({hy:-.3,sp:[.35,-.5,0],ch:[.1,-.35,0],hd:[-.35,.6,0],rh:[.8,-.3,-.4],lh:[.4,-.2,.8],lf:[.25,0,.2],rf:[.25,0,-.25]}),WS=Ut({hy:-.18,sp:[-.45,.3,.3],ch:[-.2,0,.1],hd:[.5,-.2,0],lh:[.95,.3,.1],rh:[.95,.5,-.1],lf:[.1,.1,.5],rf:[.42,0,.1],rp:.4,lk:[-.4,0,1]}),qS=Ut({hy:-.72,hz:-.12,hr:[-.5,0,0],sp:[-.15,0,0],ch:[.1,0,0],hd:[.5,0,0],lh:[.6,-.7,-.75],rh:[.6,-.7,-.75],lf:[.25,.22,.72],rf:[.3,.05,.62],lk:[.5,.4,1],rk:[.5,.4,1]}),c1=Ut({hy:-.82,hz:-.12,hr:[-.42,0,0],sp:[.05,0,0],ch:[.12,0,0],hd:[.1,0,0],lh:[.55,-.62,-.62],rh:[.55,-.62,-.62],lf:[.25,0,.72],rf:[.3,0,.55],lk:[.4,.6,1],rk:[.4,.6,1]}),Eo=Ut({hy:-.36,sp:[.5,.1,0],ch:[.15,.1,0],hd:[-.55,0,0],lh:[-.05,-.55,.5],rh:[-.05,-.55,.5],rt:1.8,lt:1.4,lf:[.14,0,.34],rf:[.14,.12,-.5],rp:.9}),Ao=Ut({hy:0,sp:[-.05,-.1,0],ch:[-.05,-.1,0],hd:[-.3,0,0],lh:[-.1,.05,.7],rh:[-.12,0,.72],rt:2.2,lt:1.4,lf:[.1,.02,-.25],lp:.9,rf:[.12,.62,.36],rp:.3}),ki=Ut({hy:0,hr:[-.1,-.1,0],sp:[-.22,-.35,.05],ch:[-.3,-.45,.05],hd:[-.05,.6,0],rh:[.42,.78,-.5],re:[.9,.2,.1],rt:2.2,rb:-.4,lh:[.3,.55,.8],lt:2,lf:[.16,.58,.38],lp:.3,rf:[.16,.42,-.52],rp:.8}),rm=Ut({hy:0,hr:[-.15,0,0],sp:[-.32,0,0],ch:[-.4,0,0],hd:[.1,0,0],rh:[-.12,.62,-.58],re:[.9,.6,.2],rt:2.4,rb:-.6,lh:[-.12,.62,-.58],le:[.9,.6,.2],lt:2.4,lb:-.6,lf:[.2,.58,-.42],lp:1,rf:[.2,.5,-.5],rp:1,lk:[.6,0,1],rk:[.6,0,1]}),om=Ut({hr:[-.05,-.2,0],sp:[.1,-.5,0],ch:[0,-.4,0],hd:[-.3,.7,0],rh:[.65,-.75,-.55],re:[.6,.2,-1],rt:1,lh:[.7,.5,.5],lf:[.2,.55,.42],rf:[.2,.4,-.48],rp:.8},ki),XS=Ut({sp:[.2,.1,0],ch:[.1,.1,0],hd:[-.35,0,0],rh:[.05,-.2,.95],rt:2.2},om),v1=Ut({hr:[.05,.1,0],sp:[.55,.1,0],ch:[.35,.25,0],hd:[-.35,-.2,0],rh:[-.35,-.85,.42],re:[.8,0,-.6],rt:2,lh:[-.1,-.95,.1],lf:[.12,.98,.62],lp:-.2,rf:[.2,.3,-.4],rp:.9}),YS=Ut({sp:[.3,-.3,0],ch:[.1,-.35,0],rh:[.5,-.5,-.2],lh:[.6,.2,.4]},v1),_a=Ut({hy:.02,sp:[-.05,-.12,.08],ch:[-.02,-.2,.1],hd:[-.35,.15,0],rh:[.1,1,.22],re:[.8,.1,.3],rt:2.6,rb:.3,lh:[.75,.2,.3],lf:[.18,.5,.1],lp:.6,rf:[.16,.42,-.3],rp:.9}),Hi=Ut({hy:0,hr:[.12,.1,0],sp:[.35,.25,0],ch:[.35,.25,0],hd:[-.35,-.3,0],rh:[-.05,.55,.78],re:[.8,.3,0],rt:2.4,rb:1.1,lh:[.95,.05,-.3],lf:[.3,.55,.3],lp:.2,rf:[.3,.5,.15],rp:.4,lk:[.7,0,1],rk:[.7,0,1]}),h1=Ut({lh:[-.05,.55,.78],le:[.8,.3,0],lt:2.4,lb:1.1,sp:[.4,0,0],ch:[.4,0,0],hr:[.15,0,0],hd:[-.4,0,0]},Hi),KS=Ut({lh:[.05,1,.22],le:[.8,.1,.3],lt:2.6,lb:.3,sp:[-.1,0,0],ch:[-.1,0,0]},_a),sc=Ut({hy:0,hr:[-.25,0,.05],sp:[-.05,-.05,0],ch:[0,-.15,.12],hd:[-.1,.2,0],rh:[.1,1,.12],re:[.8,.1,.3],rt:2.8,rb:1.2,lh:[.7,-.5,.2],lf:[.16,.35,.42],lp:.6,rf:[.18,.22,.3],rp:.7,lk:[.5,0,1],rk:[.4,0,1]}),Ro=Ut({hy:-.03,hx:.03,hr:[0,-.25,.05],sp:[0,.1,-.05],ch:[-.06,.1,-.03],hd:[.02,.12,.06],lh:[.42,-.56,-.1],le:[1,.1,-.6],lt:.5,rh:[.55,-.05,.52],re:[.5,-1,0],rt:.1,rb:.2,lf:[.17,0,.1],rf:[.12,0,-.06]}),Co=Ut({hy:-.05,hr:[0,-.5,0],sp:[-.05,-.2,0],ch:[-.05,-.25,0],hd:[.02,.85,0],lh:[.3,.1,.98],lt:1.6,rh:[.4,-.5,.25],re:[1,0,-.8],lf:[.2,0,.16],rf:[.2,0,-.14]}),Fr=Ut({hy:-.04,sp:[-.12,0,0],ch:[-.2,0,0],hd:[-.35,0,0],lh:[.55,-.35,.5],le:[1,-.6,-.4],lt:2.6,lb:.9,rh:[.25,.98,.1],rt:1.5,rb:.2,lf:[.24,0,.04],rf:[.24,0,-.04]}),Or=Ut({hy:-.2,sp:[-.2,0,0],ch:[-.25,0,0],hd:[-.3,0,0],lh:[.85,-.35,.3],le:[.6,-.8,-.6],lt:2.4,lb:.9,rh:[.85,-.35,.3],re:[.6,-.8,-.6],rt:2.4,rb:.9,lf:[.3,0,.05],rf:[.3,0,-.05],lk:[.5,0,1],rk:[.5,0,1]}),tr=Ut({hy:-.02,hr:[0,.2,-.04],ch:[-.04,0,0],hd:[-.02,-.15,.05],lh:[-.38,-.28,.42],le:[1,-.7,.1],lt:1.2,rh:[-.42,-.2,.48],re:[1,-.7,.1],rt:1.2,lf:[.16,0,.03],rf:[.14,0,-.04]}),Qu=Ut({hy:-.3,sp:[.55,0,0],ch:[.2,0,0],hd:[.35,0,0],lh:[.1,-.75,.5],rh:[.1,-.75,.5],lf:[.2,0,.05],rf:[.2,0,-.05]}),Po=Ut({hy:-.46,hr:[.1,.4,0],sp:[.5,.1,0],ch:[.15,.15,0],hd:[-.5,-.5,0],rh:[.9,-.2,-.5],re:[.5,.5,-1],rt:2,lh:[.1,-.95,.5],lf:[.3,0,.3],rf:[.2,0,-.4],rp:.7,lk:[.6,0,1],rk:[.3,0,1]}),Br=Ut({hy:-.32,hz:.1,hr:[.35,0,0],sp:[.5,.1,0],ch:[.1,0,0],hd:[-.75,0,0],rh:[.25,-.5,-.9],re:[.6,.6,-1],lh:[.3,-.55,-.85],le:[.6,.6,-1],lf:[.13,.02,.5],rf:[.12,.28,-.7],rp:1}),tf=Ut({hy:-.12,hr:[0,-.3,0],sp:[.05,-.2,0],ch:[0,-.2,0],hd:[-.05,.6,0],lh:[.2,.15,.97],lt:Gi,lb:-1.2,rh:[.45,-.6,-.2],lf:[.22,0,.2],rf:[.24,0,-.2]}),ef=Ut({hy:-.02,sp:[-.08,0,0],ch:[-.12,0,.05],hd:[-.45,0,0],rh:[.1,.95,.1],rt:Gi,rb:-1.3,lh:[.35,-.7,.15],lf:[.13,.04,.02],lp:.8,rf:[.13,0,-.06],rp:.6}),am=Ut({hy:0,sp:[.55,0,0],ch:[.4,0,0],hd:[.2,0,0],lh:[-.05,-.3,.55],rh:[-.05,-.3,.55],lf:[.12,.78,.32],rf:[.12,.74,.28]}),tc=Ut({hy:-.3,hx:-.09,sp:[.42,-.28,.16],ch:[.1,-.2,.06],hd:[-.38,.4,-.1],rh:[.5,-.72,.3],rt:2.4,lh:[.5,-.3,.5],lt:1.4,lf:[.32,0,.12],rf:[.36,0,-.02],rp:-.05,lk:[.35,0,1],rk:[.6,0,1]}),$S=Ut({hy:-.42,hx:.1,sp:[.6,.38,-.3],ch:[.14,.3,-.12],hd:[-.6,-.45,.22],rh:[-.2,-.82,.45],rt:2.4,lh:[.3,-.78,.42],lt:2.4,lf:[.46,.03,.22],rf:[.46,0,-.16],rp:.3,lk:[.7,0,1],rk:[.2,0,1]}),im=Ut({hy:-.3,hx:.06,sp:[.52,.2,-.18],ch:[.1,.12,-.06],hd:[-.52,-.2,.12],rh:[.5,-.3,.5],rt:1.5,rb:-.2,lh:[.3,-.62,.5],lt:2.6,lf:[.26,0,.3],rf:[.16,.06,-.42],rp:.9}),u1=Ut({hy:-.36,sp:[.56,-.12,.05],ch:[.14,-.12,0],hd:[-.55,.2,0],rh:[.05,-.9,.12],rt:1.8,lh:[.55,-.4,.45],lt:1.6,lf:[.2,0,.46],rf:[.24,0,-.44],rp:.55,lk:[.55,0,1],rk:[.5,0,1]}),ZS=Ut({hy:-.32,hx:.05,sp:[.5,.28,-.12],ch:[.1,.2,-.05],hd:[-.5,-.35,.08],rh:[.55,-.35,.4],rt:1.5,lh:[.34,-.78,.15],lt:2.2,lf:[.24,0,.42],rf:[.2,.05,-.36],rp:.8,lk:[.5,0,1]}),JS=Ut({hy:-.24,hz:.05,hx:-.03,sp:[.22,-.34,.08],ch:[-.04,-.3,.04],hd:[-.18,.5,-.05],rh:[.05,-.78,-.52],re:[1,.2,-.5],rt:1.2,lh:[.55,-.25,.5],lt:1.4,lf:[.24,.06,.3],rf:[.24,0,-.14],rp:.2}),jS=Ut({hy:-.32,hx:.08,sp:[.42,.3,-.2],ch:[.06,.22,-.08],hd:[-.42,-.35,.14],rh:[.45,-.6,-.35],re:[.8,.2,-.7],rt:1,lh:[.42,-.78,.18],lt:2.3,lf:[.38,0,.28],rf:[.2,.05,-.4],rp:.85,lk:[.55,0,1]}),f1=Ut({hy:-.36,sp:[.4,-.4,.1],ch:[.18,-.3,0],hd:[-.4,.6,0],rh:[.12,-.66,.34],re:[.8,-.2,-.8],rt:2,lh:[.02,-.36,.46],le:[.9,-.3,-.4],lt:1.2,lf:[.1,0,.08],lp:.45,rf:[.18,.2,-.22],rp:.7,lk:[.3,0,1],rk:[.4,0,1]}),QS=Ut({hy:-.38,hx:.04,sp:[.44,.35,-.14],ch:[.14,.3,-.05],hd:[-.46,-.4,.08],rh:[.3,-.4,.5],re:[.9,-.2,-.5],rt:1.4,lh:[.34,-.74,.22],lt:2.3,lf:[.2,0,-.02],lp:.3,rf:[.34,.06,.3],lk:[.4,0,1],rk:[.5,0,1]}),d1=Ut({hy:-.38,hz:.08,sp:[.46,.14,0],ch:[.1,.1,0],hd:[-.5,-.15,0],rh:[.3,-.7,.4],rt:2.6,lh:[.42,-.42,.5],lt:1.4,lf:[.16,0,.5],lp:-.12,rf:[.2,0,-.12],rp:.5,lk:[.3,0,1],rk:[.35,0,1]}),tw=Ut({hy:0,hz:-.08,sp:[-.1,-.08,0],ch:[-.06,0,0],hd:[.02,0,0],rh:[.1,-.5,.52],re:[.9,-.3,-.5],rt:1.8,lh:[.05,-.45,.55],le:[.9,-.3,-.5],lt:1.4,lf:[.15,.16,.38],lp:.5,rf:[.17,.12,.1],rp:.8}),p1=Ut({hy:-.26,sp:[.2,.04,0],ch:[.04,0,0],hd:[-.22,0,0],rh:[-.05,-.48,.52],re:[.9,-.4,-.4],rt:1.7,lh:[-.02,-.46,.52],le:[.9,-.4,-.4],lt:1.5,lf:[.2,0,.1],rf:[.2,0,-.06],lk:[.3,0,1],rk:[.3,0,1]}),m1=Ut({hy:-.03,hz:-.03,sp:[.03,-.08,0],ch:[-.05,-.06,0],hd:[-.04,.1,0],rh:[.34,-.68,.36],rt:2.6,lh:[.42,-.36,.5],lt:1.2,lf:[.15,0,.2],rf:[.15,0,-.16],rp:.5}),ew=Ut({hy:-.36,hz:.08,hr:[.12,0,0],sp:[.62,.18,-.1],ch:[.12,.14,0],hd:[-.72,-.2,0],rh:[.35,-.5,-.6],re:[.5,.3,-1],rt:1,lh:[.3,-.62,.5],lt:2.6,lf:[.15,.03,.5],rf:[.15,.02,-.56],rp:1,rk:[.2,0,1]}),nn={shoot:[[0,Ns],[.13,Ql,J.out],[.3,nc,J.io],[.5,nc,J.lin],[.58,ic,J.back],[.95,ic,J.lin],[1.1,Vi,J.out],[1.35,Us,J.io]],fade:[[0,Ns],[.13,Ql,J.out],[.32,e1,J.io],[.5,e1,J.lin],[.58,t1,J.back],[.95,t1,J.lin],[1.12,Vi,J.out],[1.4,Us,J.io]],flamingo:[[0,Ns],[.13,Ql,J.out],[.32,i1,J.io],[.5,i1,J.lin],[.58,n1,J.back],[.95,n1,J.lin],[1.12,Vi,J.out],[1.4,Us,J.io]],formless:[[0,Ns],[.12,Ql,J.out],[.32,s1,J.io],[.5,s1,J.lin],[.57,r1,J.snap],[.95,r1,J.lin],[1.12,Vi,J.out],[1.4,Us,J.io]],cannon:[[0,Ns],[.14,Ql,J.out],[.34,a1,J.io],[.5,a1,J.lin],[.57,o1,J.snap],[1,o1,J.lin],[1.15,Vi,J.out],[1.4,Us,J.io]],block:[[0,gi],[.09,GS,J.out],[.24,ec,J.snap],[.55,ec,J.lin],[.75,Vi,J.io],[.95,gi,J.io]],swat:[[0,ec],[.08,sm,J.snap],[.4,sm,J.lin],[.6,Vi,J.io],[.85,gi,J.io]],steal:[[0,nm],[.1,l1,J.snap],[.3,l1,J.lin],[.5,gi,J.io]],wind:[[0,gi],[.12,nm,J.out],[1,nm,J.lin]],fall:[[0,gi],[.14,WS,J.out],[.42,qS,J.in],[.55,c1,J.out],[1.35,c1,J.lin],[1.75,gi,J.io]],tomahawk:[[0,Eo],[.14,Ao,J.out],[.36,ki,J.io],[.62,ki,J.lin],[.69,_a,J.in],[.76,Hi,J.snap],[1,Hi,J.lin]],hammer2:[[0,Eo],[.14,Ao,J.out],[.36,rm,J.io],[.62,rm,J.lin],[.69,KS,J.in],[.76,h1,J.snap],[1,h1,J.lin]],windmill:[[0,Eo],[.12,Ao,J.out],[.24,XS,J.io],[.36,om,J.io],[.5,ki,J.io],[.62,ki,J.lin],[.69,_a,J.in],[.76,Hi,J.snap],[1,Hi,J.lin]],spin360:[[0,Eo],[.14,Ao,J.out],[.3,ki,J.io],[.62,ki,J.lin],[.69,_a,J.in],[.76,Hi,J.snap],[1,Hi,J.lin]],legs:[[0,Eo],[.12,Ao,J.out],[.26,v1,J.io],[.38,YS,J.lin],[.52,ki,J.io],[.62,ki,J.lin],[.69,_a,J.in],[.76,Hi,J.snap],[1,Hi,J.lin]],flip:[[0,Eo],[.12,Ao,J.out],[.22,am,J.io],[.46,am,J.lin],[.56,ki,J.io],[.63,ki,J.lin],[.69,_a,J.in],[.76,Hi,J.snap],[1,Hi,J.lin]]},er={cross:[[0,tc],[.08,tc,J.lin],[.2,$S,J.out],[.34,im,J.io]],legs:[[0,tc],[.13,u1,J.out],[.22,u1,J.lin],[.36,ZS,J.io]],behind:[[0,tc],[.14,JS,J.out],[.27,jS,J.io],[.38,im,J.io]],spin:[[0,tc],[.12,f1,J.out],[.26,f1,J.lin],[.36,QS,J.io],[.46,im,J.io]],step:[[0,d1],[.12,d1,J.lin],[.24,tw,J.out],[.36,p1,J.in],[.46,p1,J.lin]],hesi:[[0,Ns],[.1,m1,J.out],[.26,m1,J.lin],[.4,ew,J.snap]]};nn.cross=er.cross;nn.thru=er.legs;nn.behind=er.behind;nn.spin=er.spin;nn.step=er.step;nn.hesi=er.hesi;zr=.74,Nr=new Float32Array(us);nw=n=>n[n.length-1][0];iw=Ut({hy:-.12,hr:[.16,0,0],sp:[.32,0,0],ch:[.1,0,0],hd:[-.5,0,0]}),si=new Float32Array(us),g1=new Float32Array(us);sw=Ut({hy:-.35,sp:[.34,0,0],ch:[.1,0,0],hd:[-.4,0,0],lh:[.84,-.16,.4],le:[.5,-.8,-.5],lt:2.8,lb:-1,rh:[.8,-.02,.46],re:[.5,-.8,-.5],rt:2.8,rb:-1,lk:[.5,0,1],rk:[.5,0,1]})});var Fs,ds,cm=zn(()=>{Fs=[{id:"ren",name:"\u0420\u0435\u043D",jp:"\u30EC\u30F3",kanji:"\u708E",role:"\u0414\u0430\u043D\u043A\u0435\u0440",ult:"\u0414\u0440\u0430\u043A\u043E\u043D\u0438\u0439 \u0434\u0430\u043D\u043A",ultJp:"\u9F8D\u708E",line:"\u041A\u043E\u043B\u044C\u0446\u043E \u0441\u043E\u0433\u043D\u0451\u0442\u0441\u044F \u043F\u0435\u0440\u0432\u044B\u043C.",c1:"#e3261b",c2:"#ffc31f",ink:"#2a0a0c",aura:"#ff6a1a",auraB:"#ffd84a",voidA:"#c9140f",voidB:"#ff4a1c",voidC:"#ffc31f",skin:"#ffd0a8",hair:"#c81f1c",hairB:"#ff5a34",eye:"#ff8a1a",shorts:"#e3261b",shoe:"#ffffff",shoeB:"#e3261b",band:"#ffffff",num:10,style:"flame",sleeve:null,scale:1.02,bulk:1.06,st:{shot:.55,dunk:1,spd:.7}},{id:"yuki",name:"\u042E\u043A\u0438",jp:"\u30E6\u30AD",kanji:"\u6C37",role:"\u0421\u043D\u0430\u0439\u043F\u0435\u0440",ult:"\u041B\u0443\u043D\u043D\u044B\u0439 \u0431\u0440\u043E\u0441\u043E\u043A",ultJp:"\u6708\u6C37",line:"\u0414\u0443\u0433\u0430 \u0432\u044B\u0448\u0435 \u043E\u0431\u043B\u0430\u043A\u043E\u0432. \u041F\u0440\u043E\u043C\u0430\u0445\u0430 \u043D\u0435\u0442.",c1:"#f4fbff",c2:"#1b8dff",ink:"#0d1f3f",aura:"#54c8ff",auraB:"#e8fbff",voidA:"#0b4fd1",voidB:"#38b6ff",voidC:"#ffffff",skin:"#ffe3d0",hair:"#a9dcff",hairB:"#e9f8ff",eye:"#1b8dff",shorts:"#f4fbff",shoe:"#1b8dff",shoeB:"#ffffff",band:null,num:7,style:"pony",sleeve:"#1b8dff",scale:.955,bulk:.87,st:{shot:1,dunk:.45,spd:.72}},{id:"kai",name:"\u041A\u0430\u0439",jp:"\u30AB\u30A4",kanji:"\u96F7",role:"\u0414\u0440\u0438\u0431\u043B\u0435\u0440",ult:"\u0413\u0440\u043E\u043C\u043E\u0432\u043E\u0439 \u0440\u044B\u0432\u043E\u043A",ultJp:"\u96F7\u9583",line:"\u041C\u043E\u0440\u0433\u043D\u0451\u0448\u044C \u2014 \u0438 \u0443\u0436\u0435 \u0434\u0432\u0430 \u043E\u0447\u043A\u0430.",c1:"#1d2440",c2:"#ffe014",ink:"#0b0e1e",aura:"#ffe935",auraB:"#ffffff",voidA:"#ffd500",voidB:"#fff27a",voidC:"#14182c",skin:"#eab583",hair:"#f2bd2a",hairB:"#ffe98f",eye:"#ffb400",shorts:"#1d2440",shoe:"#ffe014",shoeB:"#1d2440",band:"#f4f6ff",num:23,style:"swept",sleeve:null,scale:.985,bulk:.95,st:{shot:.65,dunk:.7,spd:1}},{id:"kage",name:"\u041A\u0430\u0433\u044D",jp:"\u30AB\u30B2",kanji:"\u5F71",role:"\u041F\u0440\u0438\u0437\u0440\u0430\u043A",ult:"\u0422\u0435\u0430\u0442\u0440 \u0442\u0435\u043D\u0435\u0439",ultJp:"\u5E7B\u5F71",line:"\u0422\u044B \u0434\u0435\u0440\u0436\u0430\u043B \u043D\u0435 \u043C\u0435\u043D\u044F.",c1:"#3a2466",c2:"#c05cff",ink:"#120a22",aura:"#9a3dff",auraB:"#f0b8ff",voidA:"#1c0b3d",voidB:"#6a1fd0",voidC:"#d58bff",skin:"#f3d9d0",hair:"#2c2145",hairB:"#7a3fe0",eye:"#b04dff",shorts:"#3a2466",shoe:"#17121f",shoeB:"#c05cff",band:null,num:0,style:"veil",sleeve:"#17121f",scale:.99,bulk:.93,st:{shot:.8,dunk:.75,spd:.88}},{id:"ryuga",name:"\u0420\u044E\u0433\u0430",jp:"\u30EA\u30E5\u30A6\u30AC",kanji:"\u738B",role:"\u041A\u043E\u0440\u043E\u043B\u044C \u0434\u0432\u043E\u0440\u0430",ult:"\u041A\u0440\u043E\u0432\u0430\u0432\u0430\u044F \u043B\u0443\u043D\u0430",ultJp:"\u7D05\u6708",line:"\u041D\u0430 \u043C\u043E\u0451\u043C \u0434\u0432\u043E\u0440\u0435 \u043D\u0435\u0431\u043E \u043F\u0430\u0434\u0430\u0435\u0442 \u043F\u043E \u043A\u043E\u043C\u0430\u043D\u0434\u0435.",c1:"#15101a",c2:"#ff1744",ink:"#0a0508",aura:"#ff1744",auraB:"#ffd0d8",voidA:"#12040a",voidB:"#c2002f",voidC:"#ff3d5f",skin:"#b98262",hair:"#f3eef2",hairB:"#ffffff",eye:"#ff1744",shorts:"#15101a",shoe:"#ff1744",shoeB:"#15101a",band:"#ff1744",num:1,style:"mane",sleeve:"#15101a",scale:1.09,bulk:1.14,st:{shot:.9,dunk:1,spd:.9}}],ds=n=>Fs.find(t=>t.id===n)});var ge,ze,Nn,Jn,rw,Wi,ba=zn(()=>{ge={x:0,y:3.05,z:0,r:.23},ze={z:-.38,w:1.8,y0:2.9,h:1.07},Nn={hw:7,z0:-1.2,z1:21.2,mid:10,L:20,arc:6.2,key:2.2,ft:4.6},Jn=.125,rw=140,Wi=60/rw});function kr(n,t,e,i,s,r,a="20,16,30",o=.05){for(let l=0;l<r;l++){let c=t+Z(i),f=e+Z(s),u=Z(6,60),h=n.createRadialGradient(c,f,0,c,f,u);h.addColorStop(0,`rgba(${a},${Z(o)})`),h.addColorStop(1,`rgba(${a},0)`),n.fillStyle=h,n.fillRect(c-u,f-u,u*2,u*2)}}function Uo(n,t,e,i,s,r,a=.12){for(let o=0;o<r;o++){let l=t+Z(i),c=Z(20,s*.7),f=e+Z(s-c),u=n.createLinearGradient(0,f,0,f+c);u.addColorStop(0,`rgba(30,22,34,${Z(a)})`),u.addColorStop(1,"rgba(30,22,34,0)"),n.fillStyle=u,n.fillRect(l,f,Z(1,6),c)}}function ow(n,t){wa(77);let e=(r,a,o,l,c)=>{n.fillStyle=c,n.fillRect(r,a,o,l)};e(0,0,512,512,"#d9cfc0"),kr(n,0,0,512,512,60);for(let r=0;r<4;r++)for(let a=0;a<4;a++){let o=a*128,l=r*128;e(o+10,l+14,108,88,"#8d8478"),nr(n,o+16,l+20,46,82),nr(n,o+66,l+20,46,82),e(o+62,l+20,4,82,"#e9e4da"),Z()<.6&&(n.fillStyle=Z()<.5?"rgba(240,232,214,.9)":"rgba(190,205,215,.9)",n.fillRect(o+18,l+22,Z(12,30),78)),e(o+4,l+96,120,26,"#f0ebe0"),e(o+4,l+96,120,4,"#ffffff"),e(o+4,l+120,120,6,"#8a8076");for(let c=0;c<14;c++)e(o+10+c*8,l+102,2,18,"#b8afa2");if(Z()<.5&&(e(o+78,l+78,32,20,"#e6e6e6"),n.strokeStyle="#777",n.lineWidth=2,n.beginPath(),n.arc(o+90,l+88,7,0,7),n.stroke()),Z()<.45)for(let c=0;c<4;c++)e(o+14+c*12,l+74,9,Z(14,22),["#e86a5a","#5a8ad8","#f3f3f3","#e8c24a","#7ac08a"][Z(5)|0])}Uo(n,0,0,512,512,50),e(512,0,512,512,"#b9c4d2");for(let r=0;r<4;r++)for(let a=0;a<4;a++){let o=512+a*128,l=r*128;for(let c=0;c<2;c++)nr(n,o+5+c*62,l+26,56,92,"#86b4dc","#2f5480");e(o,l,128,22,"#cdd6e0"),e(o,l+20,128,4,"#8b97a8")}e(1024,0,512,512,"#a7776a");for(let r=0;r<512;r+=8)for(let a=0;a<512;a+=16)e(1024+a+(r%16?8:0),r,15,7,`rgba(${Z()<.5?"255,220,200":"60,20,20"},${Z(.14)})`);for(let r=0;r<4;r++)for(let a=0;a<4;a++){let o=1024+a*128,l=r*128;e(o+26,l+22,76,82,"#efe6da"),nr(n,o+32,l+28,30,70),nr(n,o+66,l+28,30,70),e(o+20,l+102,88,8,"#dccfc0"),e(o+20,l+110,88,3,"rgba(20,0,20,.35)")}Uo(n,1024,0,512,512,40,.2),e(1536,0,512,512,"#c5c9c4"),kr(n,1536,0,512,512,90,"40,50,40",.08);for(let r=0;r<4;r++)for(let a=0;a<4;a++){let o=1536+a*128,l=r*128;if(e(o,l+122,128,6,"#9aa09a"),e(o+18,l+30,92,66,"#6d716c"),nr(n,o+22,l+34,41,58,"#6d8fa4","#26384a"),nr(n,o+66,l+34,41,58,"#6d8fa4","#26384a"),Z()<.35)for(let c=0;c<9;c++)e(o+20,l+32+c*7,88,5,"#aeb4ae");Z()<.4&&(e(o+34,l+98,40,22,"#dcdcd8"),e(o+38,l+102,20,14,"#8a8f8a"))}for(let r of[122,378])e(1536+r,0,7,512,"#8f948f"),e(1536+r+7,0,3,512,"rgba(0,0,0,.25)");Uo(n,1536,0,512,512,70,.25),e(0,512,512,512,"#b9b4b2"),kr(n,0,512,512,512,220,"40,34,48",.07),kr(n,0,512,512,512,120,"255,250,240",.07);for(let r of[512,768])e(0,r,512,3,"rgba(0,0,0,.28)"),e(0,r+3,512,2,"rgba(255,255,255,.2)");for(let r of[0,256]){e(r,512,3,512,"rgba(0,0,0,.25)");for(let a of[560,700,820,960])for(let o of[40,210])n.fillStyle="rgba(30,24,34,.5)",n.beginPath(),n.arc(r+o,a,5,0,7),n.fill()}Uo(n,0,512,512,512,60,.2),n.strokeStyle="rgba(30,20,34,.35)";for(let r=0;r<8;r++){let a=Z(512),o=512+Z(420);n.lineWidth=Z(.6,2),n.beginPath(),n.moveTo(a,o);for(let l=0;l<9;l++)n.lineTo(a+=Z(-14,14),o=Math.min(1020,o+Z(3,16)));n.stroke()}e(512,512,256,512,"#a5754c");for(let r=0;r<6;r++)e(512+r*43,512,41,512,`rgba(${Z()<.5?"255,210,160":"60,26,10"},${Z(.22)})`),e(512+r*43+41,512,2,512,"#4c2e1c");for(let r=0;r<160;r++)e(512+Z(250),512+Z(480),1,Z(20,100),"rgba(60,26,12,.16)");for(let r=0;r<256;r++)e(768+r,512,1,512,`rgb(${[168,178,188].map(a=>a+Math.sin(r/256*fe*32)*34|0)})`);kr(n,768,512,256,512,60,"90,50,20",.16),Uo(n,768,512,256,512,30,.3),n.clearRect(1024,512,512,512),n.save(),n.beginPath(),n.rect(1028,516,504,504),n.clip();for(let r=0;r<5;r++)for(let a=0;a<260;a++){let o=Z(fe*2),l=Math.sqrt(Z())*215*(1-r*.07),c=1280+Math.cos(o)*l-r*6,f=768+Math.sin(o)*l-r*9,u=Z(10,19),h=150+r*22+Z(-14,14);n.save(),n.translate(c,f),n.rotate(Z(fe*2)),n.fillStyle=`rgb(${h},${h},${h})`,n.beginPath(),n.moveTo(-u,0),n.quadraticCurveTo(0,-u*.62,u,0),n.quadraticCurveTo(0,u*.62,-u,0),n.fill(),n.restore()}n.restore(),n.clearRect(1024,1024,512,512),n.save(),n.beginPath(),n.rect(1028,1028,504,504),n.clip(),n.lineCap="round";let i=(r,a,o,l,c)=>{if(c<1.4)return;let f=r+Math.cos(o)*l,u=a+Math.sin(o)*l;n.strokeStyle="#6a5a66",n.lineWidth=c,n.beginPath(),n.moveTo(r,a),n.lineTo(f,u),n.stroke(),n.strokeStyle="#ffffff",n.lineWidth=c*.6,n.beginPath(),n.moveTo(r,a-c*.4),n.lineTo(f,u-c*.4),n.stroke();for(let h=0;h<2+(Z()<.6);h++)i(f,u,o+Z(-.75,.75),l*Z(.66,.86),c*.68)};for(let r=0;r<3;r++)i(1280+Z(-20,20),1534,-fe/2+(r-1)*.4,88,13);n.restore(),[["\u5C45\u9152\u5C4B","#ff3b5c","#fff"],["\u30AB\u30E9\u30AA\u30B1","#18c8ff","#fff"],["\u30B2\u30FC\u30E0","#ffd21e","#20104a"],["\u30E9\u30FC\u30E1\u30F3","#ff6a1a","#fff"],["\u30D0\u30B9\u30B1","#b14dff","#fff"],["\u85AC","#1fd48a","#fff"],["\u9152\u5834","#ff4ad0","#fff"],["24\u6642","#f4f4ff","#d01040"]].forEach(([r,a,o],l)=>{let c=1536+l*64;e(c,512,64,512,"#1a1426"),e(c+3,515,58,506,a),n.strokeStyle=o,n.lineWidth=3,n.strokeRect(c+8,520,48,496),n.fillStyle=o,n.textAlign="center",n.textBaseline="middle";let f=r.length,u=Math.min(52,460/f);n.font=`${u}px ${vi.dela}`,[...r].forEach((h,d)=>n.fillText(h==="\u30FC"?"\uFF5C":h,c+32,768+(d-(f-1)/2)*Math.min(104,470/f)))}),e(0,1024,256,512,"#d8202a"),e(8,1032,240,496,"#e8343c"),e(20,1046,216,250,"#f7fbff");for(let r=0;r<3;r++)for(let a=0;a<7;a++){let o=28+a*29,l=1054+r*80,c=["#2a7de0","#e8a020","#26a060","#d03040","#40302a","#f0f0f0","#8a3ad0"][Z(7)|0];e(o,l,20,52,c),e(o+2,l,4,52,"rgba(255,255,255,.5)"),e(o+2,l+18,16,14,"rgba(255,255,255,.75)"),e(o-2,l+56,24,12,"#1a2a4a"),e(o+4,l+59,12,5,Z()<.8?"#7affb0":"#ff5050")}e(20,1310,216,60,"#b81820"),n.fillStyle="#fff",n.font=`34px ${vi.dela}`,n.textAlign="center",n.fillText("\u30C9\u30EA\u30F3\u30AF",128,1341,200),e(30,1392,130,96,"#20202a"),e(38,1400,114,40,"#3a3a48"),e(180,1386,46,70,"#c8ccd4"),e(190,1396,26,6,"#111"),e(190,1412,26,22,"#2a4030"),e(256,1024,512,512,"#6a5a52"),e(256,1024,512,110,t.mural[1]),n.fillStyle="#fff",n.font=`70px ${vi.dela}`,n.fillText("\u30B9\u30C8\u30EA\u30FC\u30C8",512,1082,460),nr(n,270,1150,236,330,"#9ab8c8","#3a4a5a"),nr(n,518,1150,236,330,"#9ab8c8","#3a4a5a"),e(256,1480,512,56,"#4a3e3a");for(let r=0;r<9;r++)e(256+r*57,1130,57,34,r%2?"#ffffff":t.mural[0]);e(768,1024,256,512,"#a8a29c");for(let r=0;r<8;r++)for(let a=-1;a<3;a++){let o=768+a*104+(r%2?52:0),l=1024+r*64,c=Math.max(768,o+2),f=Math.min(1024,o+102);f>c&&(e(c,l+2,f-c,60,`rgba(${Z()<.5?"255,245,230":"40,30,40"},${Z(.2)})`),e(c,l+60,f-c,4,"rgba(20,10,20,.5)"),e(c,l+2,f-c,3,"rgba(255,255,255,.25)"))}kr(n,768,1024,256,512,70,"40,60,30",.1);{let r=n.createLinearGradient(1536,1024,2048,1536);r.addColorStop(0,t.mural[1]),r.addColorStop(1,t.mural[2]),n.fillStyle=r,n.fillRect(1536,1024,512,512),n.save(),n.beginPath(),n.rect(1536,1024,512,512),n.clip(),n.fillStyle=t.mural[0],n.beginPath(),n.arc(1880,1180,150,0,7),n.fill(),n.strokeStyle=t.mural[2],n.lineWidth=9,n.beginPath(),n.arc(1880,1180,150,0,7),n.moveTo(1730,1180),n.lineTo(2030,1180),n.moveTo(1880,1030),n.lineTo(1880,1330),n.stroke(),n.beginPath(),n.arc(1700,1180,130,-1,1),n.stroke(),n.beginPath(),n.arc(2060,1180,130,2.1,4.2),n.stroke(),n.fillStyle="#fff",n.font=`150px ${vi.dela}`,n.textAlign="left",n.lineJoin="round",n.strokeStyle=t.mural[2],n.lineWidth=22,n.strokeText("\u0414\u0410\u041D\u041A",1562,1420,460),n.fillText("\u0414\u0410\u041D\u041A",1562,1420,460),n.restore()}n.save(),n.translate(0,1536),n.scale(2048/5600,1),n.beginPath(),n.rect(0,0,5600,512),n.clip(),lw(n,0,0,5600,512,t),n.restore()}function lw(n,t,e,i,s,r){let[a,o,l,c]=r.mural;n.save(),n.beginPath(),n.rect(t,e,i,s),n.clip(),n.translate(t,e),n.fillStyle="#a9a3a3",n.fillRect(0,0,i,s),kr(n,0,0,i,s,200,"40,30,46",.08);let f=n.createLinearGradient(0,0,i,0);f.addColorStop(0,l),f.addColorStop(.5,o),f.addColorStop(1,l),n.fillStyle=f,n.beginPath(),n.moveTo(40,60);for(let h=40;h<=i-40;h+=60)n.lineTo(h,34+Z(40));for(let h=i-40;h>=40;h-=60)n.lineTo(h,s-26-Z(50));n.fill(),n.globalAlpha=.9;for(let h=0;h<90;h++){let d=Z(i),g=Z(s),x=Z(4,34);n.fillStyle=[a,o,c,l][Z(4)|0],n.beginPath(),n.arc(d,g,x,0,7),n.fill();for(let m=0;m<7;m++){let p=Z(fe*2),y=x+Z(6,34);n.beginPath(),n.arc(d+Math.cos(p)*y,g+Math.sin(p)*y,Z(1,6),0,7),n.fill()}}n.globalAlpha=1;for(let h=0;h<24;h++){n.strokeStyle=[a,c,o][h%3],n.lineWidth=Z(8,26),n.lineCap="round";let d=Z(60,s-60),g=Z(i);n.beginPath(),n.moveTo(g,d),n.bezierCurveTo(g+160,d-Z(200),g+260,d+Z(200),g+Z(300,560),d-Z(-120,120)),n.stroke()}let u=(h,d,g,x,m,p,y,S)=>{n.save(),n.translate(d,g),n.rotate(m),n.transform(1,0,-.16,1,0,0),n.font=`${x}px ${S}`,n.textAlign="center",n.textBaseline="middle",n.lineJoin="round";for(let E=22;E>0;E-=2)n.fillStyle=l,n.strokeStyle=l,n.lineWidth=26,n.strokeText(h,E*.8,E*.7);n.strokeStyle="#fff",n.lineWidth=34,n.strokeText(h,0,0),n.strokeStyle="#140a18",n.lineWidth=20,n.strokeText(h,0,0);let T=n.createLinearGradient(0,-x/2,0,x/2);T.addColorStop(0,"#fff"),T.addColorStop(.3,p),T.addColorStop(1,y),n.fillStyle=T,n.fillText(h,0,0),n.globalCompositeOperation="source-atop",n.restore()};u("\u30B9\u30C8\u30EA\u30FC\u30C8",i*.13,s*.52,235,-.03,c,o,vi.reg),u("\u30C0\u30F3\u30AF",i*.355,s*.5,330,-.05,a,o,vi.reg),u("\u0414\u0410\u041D\u041A",i*.655,s*.52,300,.03,c,o,vi.dela),u("\u30D0\u30B9\u30B1",i*.885,s*.52,290,-.03,a,o,vi.reg),n.save(),n.translate(i*.5,s*.52);for(let h=0;h<16;h++){let d=h/16*fe*2,g=Z(180,250);n.fillStyle=h%2?a:c,n.beginPath(),n.moveTo(Math.cos(d-.16)*130,Math.sin(d-.16)*130),n.lineTo(Math.cos(d+.1)*g,Math.sin(d+.1)*g),n.lineTo(Math.cos(d+.2)*130,Math.sin(d+.2)*130),n.fill()}n.fillStyle="#e8762a",n.strokeStyle="#140a18",n.lineWidth=12,n.beginPath(),n.arc(0,0,148,0,7),n.fill(),n.stroke(),n.beginPath(),n.moveTo(-148,0),n.lineTo(148,0),n.moveTo(0,-148),n.lineTo(0,148),n.moveTo(-105,-105),n.quadraticCurveTo(-30,0,-105,105),n.moveTo(105,-105),n.quadraticCurveTo(30,0,105,105),n.stroke(),n.fillStyle="rgba(255,255,255,.28)",n.beginPath(),n.ellipse(-50,-70,60,34,-.6,0,7),n.fill(),n.restore();for(let h=0;h<60;h++){let d=Z(i),g=Z(s*.5,s*.85),x=Z(20,110);n.fillStyle=[a,o,c,"#fff"][Z(4)|0],n.globalAlpha=.8,n.fillRect(d,g,Z(2,5),x)}n.globalAlpha=.85,n.font=`34px ${vi.reg}`,n.fillStyle="#fff";for(let[h,d,g,x]of[["\u738B\u8005",90,90,-.2],["1 \u043D\u0430 1",2560,60,.05],["\u52DD\u3064",4400,440,.2],["\u041D\u0415 \u0421\u0414\u0410\u0412\u0410\u0419\u0421\u042F",2480,480,-.02],["\u6700\u5F37",1420,90,.1]])n.save(),n.translate(d,g),n.rotate(x),n.fillText(h,0,0),n.restore();n.globalAlpha=1,kr(n,0,0,i,s,80,"20,14,26",.1),Uo(n,0,0,i,s,70,.25),n.restore()}function cw(n,t,e){wa(4242);let i=t/cc,s=["#e8e4e0","#d8433a","#2f5fc4","#f0b428","#3a9a6a","#8a4ac0","#40424e","#e87a9a","#5ab8d8","#c8c0b0","#d86a2a","#26283a"],r=["#2a1e22","#4a2e22","#1a1a24","#7a4a2a","#c89a50","#33222e"],a=["#f2c8a4","#ffdcc0","#d8a078","#a87050"];for(let o=0;o<cc;o++){n.save(),n.beginPath(),n.rect(o*i,0,i,e),n.clip(),n.translate(o*i+i/2,0);let l=s[o],c=a[Z(4)|0],f=r[Z(6)|0],u=o%3===1,h=o%5,d=Oe(l).multiplyScalar(.7).getStyle(),g=Oe(c).multiplyScalar(.8).getStyle(),x=(S,T,E)=>{n.fillStyle=S,n.beginPath(),E(),n.fill(),n.save(),n.clip(),n.fillStyle=T,n.fillRect(-i/2,0,i*.42,e),n.restore()},m=(S,T,E)=>{n.strokeStyle=S,n.lineWidth=T,n.lineCap=n.lineJoin="round",n.beginPath(),E.forEach((_,v)=>v?n.lineTo(..._):n.moveTo(..._)),n.stroke()},p=["#2a3050","#3a3a42","#5a6a8a","#22222a"][Z(4)|0];m(p,21,[[-12,330],[-14,420],[-14,492]]),m(p,21,[[12,330],[15,420],[16,492]]),n.fillStyle="#f0f0f0",n.beginPath(),n.ellipse(-16,500,16,8,0,0,7),n.ellipse(18,500,16,8,0,0,7),n.fill(),u&&(n.fillStyle=f,n.beginPath(),n.ellipse(0,158,34,62,0,0,7),n.fill()),x(l,d,()=>{n.moveTo(-36,206),n.quadraticCurveTo(0,180,36,206),n.lineTo(31,345),n.lineTo(-31,345)}),n.fillStyle="rgba(255,255,255,.5)",Z()<.6&&n.fillRect(-16,240,32,20),m(g,14,[[0,170],[0,192]]),x(c,g,()=>{n.ellipse(0,144,21,27,0,0,7)}),n.fillStyle="#3a1a1a",h!==2&&(n.beginPath(),n.ellipse(3,157,6,7,0,0,7),n.fill()),n.fillStyle="#201420",n.fillRect(-9,140,5,6),n.fillRect(7,140,5,6),n.fillStyle=f,n.beginPath(),n.moveTo(-24,148);for(let S=0;S<=8;S++){let T=fe+S/8*fe;n.lineTo(Math.cos(T)*(26+S%2*5),136+Math.sin(T)*(26+S%2*6))}n.lineTo(22,148),n.quadraticCurveTo(14,126,2,132),n.quadraticCurveTo(-12,126,-24,148),n.fill(),o%4===2&&(n.fillStyle=s[(o+5)%12],n.beginPath(),n.ellipse(0,122,26,15,0,fe,7),n.fill(),n.fillRect(-28,120,60,6));let y=(S,T=1)=>{m(T?l:c,17,S.slice(0,2)),m(c,12,S.slice(1)),n.fillStyle=c;let E=S[S.length-1];n.beginPath(),n.arc(E[0],E[1],9,0,7),n.fill()};h===0?(y([[-32,214],[-52,150],[-44,84]]),y([[32,214],[54,154],[50,78]])):h===1?(y([[-32,214],[-50,262],[-14,252]]),y([[32,214],[50,260],[10,246]])):h===2?(y([[32,214],[46,178],[22,150]]),y([[-32,214],[-46,180],[-22,150]]),n.fillStyle="#16161e",n.fillRect(-20,128,40,24),n.fillStyle="#cfeaff",n.fillRect(-15,131,30,17)):h===3?(y([[-32,214],[-52,262],[-46,312]]),y([[32,214],[52,148],[40,82]])):(y([[-32,214],[-56,172],[-70,118]]),y([[32,214],[56,170],[72,112]]),n.save(),n.translate(0,96),n.fillStyle="#fff",n.fillRect(-74,-34,148,40),n.fillStyle="#d81e2a",n.font=`30px ${vi.dela}`,n.textAlign="center",n.fillText(o%2?"\u30C0\u30F3\u30AF":"\u0414\u0410\u041D\u041A",0,-4,130),n.restore()),n.restore()}}function hw(n,t,e,i){let s=t/mf,r=e/gf,a=x=>(x-hc)*s,o=x=>(x-Os)*r;n.fillStyle="#000",n.fillRect(0,0,t,e),n.globalCompositeOperation="lighter";let{hw:l,z0:c,arc:f,key:u,ft:h}=Nn,d=(x,m,p,y,S,T)=>{n.save(),n.fillStyle="rgb(0,255,0)",n.translate(a(m),o(p)),n.scale(1,r/s),n.rotate(y),n.font=`${S*s}px ${T}`,n.textAlign="center",n.textBaseline="middle",n.fillText(x,0,0),n.restore()};d(i.kanji,0,Xi,-fe/2,5.4,vi.reg);let g=()=>{n.fillStyle="rgb(0,0,255)",n.fillRect(a(-u),o(c),u*2*s,(h-c)*r),n.beginPath(),n.ellipse(a(0),o(h),1.8*s,1.8*r,0,0,fe),n.fill(),n.strokeStyle="rgb(255,0,0)",n.lineWidth=.075*s;let x=(...p)=>{n.beginPath(),p.forEach(([y,S],T)=>T?n.lineTo(a(y),o(S)):n.moveTo(a(y),o(S))),n.stroke()},m=(p,y,S,T,E)=>{n.beginPath(),n.ellipse(a(p),o(y),S*s,S*r,0,T,E),n.stroke()};x([-l,Xi],[-l,c],[l,c],[l,Xi]),x([-u,c],[-u,h],[u,h],[u,c]),m(0,h,1.8,0,fe),n.setLineDash([.3*s,.3*s]),m(0,h,1.8,fe,fe*2),n.setLineDash([]),m(0,0,1.25,0,fe),x([-f,c],[-f,0]),x([f,c],[f,0]),m(0,0,f,0,fe),m(0,Xi,1.8,fe,fe*2),m(0,Xi,.6,fe,fe*2),x([-l,Xi],[0,Xi]);for(let p of[-1,1])for(let y of[.9,1.9,2.2,3.2])x([p*u,y],[p*(u+.18),y])};g(),n.save(),n.translate(t,e),n.rotate(fe),g(),n.restore();for(let x of[2.3,sr-2.3])d("\u30C0\u30F3\u30AF",0,x,-fe/2,1.15,vi.dela);d("\u30B9\u30C8\u30EA\u30FC\u30C8",-8.75,Xi,-fe/2,1.5,vi.dela),d("\u30B9\u30C8\u30EA\u30FC\u30C8",8.75,Xi,fe/2,1.5,vi.dela),n.globalCompositeOperation="source-over"}function Mm(n,t,e,i,s=!0){let r=new Vn(n,t,{depthBuffer:!1,generateMipmaps:s,minFilter:s?Bi:Zn});r.texture.anisotropy=8;let a=new re({uniforms:i,depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 vUv; void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 vUv;
`+e});_m.material=a;let o=an.getRenderTarget();return an.setRenderTarget(r),an.render(R1,C1),an.setRenderTarget(o),a.dispose(),r}function M1(n){let t=gm[n].sky;return _1[t]||(_1[t]=new Sl().loadAsync(`assets/world/sky-${t}.webp`).then(e=>(e.colorSpace=fi,e.wrapS=Mr,e.anisotropy=4,e.generateMipmaps=!0,e.minFilter=Bi,e)))}function Tm(){return um||(um=Mm(1024,1024,bm+"void main(){ vec2 p=(vUv-.5)*2.12; float r=length(p); float z=sqrt(max(0.,1.-r*r)); vec2 q=p/(.55+.45*z)*1.6; float mar=smoothstep(.42,.62,fbm(q*1.15+3.)); float c=.93-.34*mar+(fbm(q*7.)-.5)*.26; for(int k=0;k<4;k++){ float s=2.3*pow(1.85,float(k)); vec2 g=q*s+float(k)*7.7,i=floor(g),f=fract(g); for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){ vec2 o=vec2(x,y); float h=h2(i+o+5.); if(h>.5){ vec2 e=o+vec2(h2(i+o+1.),h2(i+o+2.))-f; float R=.10+.26*h2(i+o+8.)*h2(i+o+4.),d=length(e)/R; float w=1./(1.+float(k)*.35); c+=w*(.16*smoothstep(.22,0.,abs(d-1.))-.13*smoothstep(1.,.72,d)*(1.+.8*dot(normalize(e+1e-4),vec2(.6,.6)))); if(d<3.2&&d>1.) c+=w*.05*step(.6,h2(vec2(floor(atan(e.y,e.x)*7.),h)))*(1.-d/3.2); } } } c*=.62+.42*pow(z,.45); gl_FragColor=vec4(vec3(clamp(c,0.,1.2)),1.); }",{})),um.texture}function fw(n,t,e,i,s,r,a,o={}){let l=o.y0||0,c=hn[a],f=12,u=Oe(o.col||"#fff");n.box(t-i/2,l,e-s/2,t+i/2,l+r,e+s/2,{cell:c,tile:f,col:u,top:"#8a8a92",ux:Z(4)|0});let h=l+r;for(let[x,m,p,y]of[[t-i/2,e-s/2,t+i/2,e-s/2+.3],[t-i/2,e+s/2-.3,t+i/2,e+s/2],[t-i/2,e-s/2,t-i/2+.3,e+s/2],[t+i/2-.3,e-s/2,t+i/2,e+s/2]])n.box(x-.05,h-.2,m-.05,p+.05,h+.9,y+.05,{col:u.clone().multiplyScalar(.82)});if(o.far)return;let d=()=>t+Z(-.32,.32)*i,g=()=>e+Z(-.32,.32)*s;{let x=d(),m=g();n.box(x-1.6,h,m-1.4,x+1.6,h+2.6,m+1.4,{cell:hn.conc,tile:5,col:"#e2ddd8"})}for(let x=0;x<3;x++){let m=d(),p=g();n.box(m-.6,h,p-.5,m+.6,h+1.1,p+.5,{col:"#c9ced4"}),n.cyl([m,h+1.1,p],[m,h+1.25,p],.4,.4,{col:"#5a5f68"})}if(Z()<.6){let x=d(),m=g();for(let[p,y]of[[-.8,-.8],[.8,-.8],[.8,.8],[-.8,.8]])n.cyl([x+p,h,m+y],[x+p*.9,h+2.2,m+y*.9],.07,.07,{n:4,col:"#6a6a72"});n.cyl([x,h+2.2,m],[x,h+4.4,m],1.25,1.25,{n:14,cell:hn.metal,uw:3,uh:1,col:"#d8d0c8"}),n.cyl([x,h+4.4,m],[x,h+5,m],1.3,.1,{n:14,col:"#a09890"})}if(Z()<.5){let x=d(),m=g(),p=Z(4,8);n.cyl([x,h,m],[x,h+p,m],.06,.03,{n:4,col:"#9a9aa2"});for(let y=0;y<4;y++)n.cyl([x-.8+y*.12,h+p-.5-y*.5,m],[x+.8-y*.12,h+p-.5-y*.5,m],.025,.025,{n:3,col:"#9a9aa2"})}}function af(n,t,e,i,s,r,a={}){let o=a.y0||0,l=[t,o,e];for(let g=1;g<=4;g++){let x=[t+Z(-.12,.12)*g,o+i*.55*g/4,e+Z(-.12,.12)*g];n.cyl(l,x,.2*(1-g*.15),.2*(1-g*.19),{n:7,col:"#5e4638",cap:0}),l=x}for(let g=0;g<5;g++){let x=Z(fe*2);n.cyl(l,[l[0]+Math.cos(x)*s*.7,l[1]+i*Z(.1,.3),l[2]+Math.sin(x)*s*.7],.08,.03,{n:5,col:"#5e4638",cap:0})}let c=t,f=o+i*.74,u=e,h=a.n||130,d=Array.from({length:9},(g,x)=>{let m=x*2.4,p=x<6?.78:.3;return[Math.cos(m)*s*p,(x<6?Z(-.4,.15):Z(.3,.7))*s,Math.sin(m)*s*p,s*Z(.4,.6)]});for(let g=0;g<h;g++){let x=d[g%9],m=Z(fe*2),p=Math.acos(Z(-1,1)),y=[Math.sin(p)*Math.cos(m),Math.cos(p),Math.sin(p)*Math.sin(m)],S=[c+x[0]+y[0]*x[3],f+x[1]+y[1]*x[3]*.85,u+x[2]+y[2]*x[3]],T=Z(.6,1)*s*.36,E=G(...y).add(G(Z(-.6,.6),Z(-.6,.6),Z(-.6,.6))).normalize(),_=G().crossVectors(E,G(0,1,0)).normalize().applyAxisAngle(E,Z(fe)),v=G().crossVectors(E,_),M=(N,L)=>[S[0]+(_.x*N+v.x*L)*T,S[1]+(_.y*N+v.y*L)*T,S[2]+(_.z*N+v.z*L)*T],C=Pt((S[1]-f+s*.8)/(s*1.7)),R=Oe(r[0]).lerp(Oe(r[1]),Pt(C*1.15-.1+Z(-.14,.14))),I=G(S[0]-c,(S[1]-f)*1.3+s*.15,S[2]-u).normalize().toArray();n.quad(M(-1,-1),M(1,-1),M(1,1),M(-1,1),{cell:hn.leaf,col:R,n:I,sw:.05})}}function S1(n,t,e,i,s=0){for(let r=0;r<3;r++){let a=r/3*fe+Z(.3),o=Math.cos(a)*i*.5,l=Math.sin(a)*i*.5;n.quad([t-o,s,e-l],[t+o,s,e+l],[t+o,s+i,e+l],[t-o,s+i,e-l],{cell:hn.pine,sw:.015,n:[0,.7,.7]})}}function dw(n,t,e,i=0){n.cyl([t,i,e],[t,i+10,e],.16,.12,{n:9,col:"#a49d98"});for(let[s,r]of[[9.3,1.1],[8.5,.9]]){n.box(t-r,i+s,e-.06,t+r,i+s+.12,e+.06,{col:"#7a7472",bot:1});for(let a of[-.85,-.45,.45,.85])n.cyl([t+a*r,i+s+.12,e],[t+a*r,i+s+.34,e],.05,.035,{n:6,col:"#f0f0ea"})}n.cyl([t+.42,i+6.7,e],[t+.42,i+7.8,e],.27,.27,{n:10,col:"#8f9aa2"});for(let s=0;s<9;s++)n.cyl([t-.3,i+2+s*.5,e],[t+.3,i+2+s*.5,e],.018,.018,{n:3,col:"#6a6664",cap:0})}function pw(n,t,e,i,s,r){let a="#4a4e5a";n.cyl([t,0,e],[t,6.4,e],.1,.07,{n:8,col:a}),n.cyl([t,6.4,e],[t+i,6.8,e+s],.06,.05,{n:6,col:a}),n.box(t+i-.45,6.62,e+s-.2,t+i+.45,6.82,e+s+.2,{col:a}),n.quad([t+i-.4,6.61,e+s-.16],[t+i+.4,6.61,e+s-.16],[t+i+.4,6.61,e+s+.16],[t+i-.4,6.61,e+s+.16],{col:r.lampCol,em:r.night>.1?1.4:.5})}function mm(n,t,e,i,s,r=0){let a=i*.045,o="#d0281e",l="#1c1418";for(let u of[-1,1])n.cyl([t+u*s*.54,r,e],[t+u*s*.47,r+i*.92,e],a*1.15,a,{n:14,col:o}),n.cyl([t+u*s*.54,r,e],[t+u*s*.535,r+i*.07,e],a*1.5,a*1.45,{n:14,col:l});n.box(t-s*.62,r+i*.68,e-a*.5,t+s*.62,r+i*.75,e+a*.5,{col:o,bot:1}),n.box(t-a,r+i*.75,e-a*.4,t+a,r+i*.9,e+a*.4,{col:o}),n.box(t-s*.1,r+i*.755,e+a*.5,t+s*.1,r+i*.895,e+a*.8,{col:"#e8b040"});let c=12,f=u=>.055*i*(2*u-1)**2;for(let u=0;u<c;u++){let h=u/c,d=(u+1)/c,g=m=>t+(m-.5)*s*1.5,x=(m,p)=>r+i*(.9+p)+f(m);for(let[m,p,y,S]of[[0,.055,a,o],[.055,.1,a*1.35,l]])n.quad([g(h),x(h,m),e+y],[g(d),x(d,m),e+y],[g(d),x(d,p),e+y],[g(h),x(h,p),e+y],{col:S}),n.quad([g(d),x(d,m),e-y],[g(h),x(h,m),e-y],[g(h),x(h,p),e-y],[g(d),x(d,p),e-y],{col:S}),n.quad([g(h),x(h,m),e-y],[g(d),x(d,m),e-y],[g(d),x(d,m),e+y],[g(h),x(h,m),e+y],{col:Oe(S).multiplyScalar(.6)}),n.quad([g(h),x(h,p),e+y],[g(d),x(d,p),e+y],[g(d),x(d,p),e-y],[g(h),x(h,p),e-y],{col:S})}}function w1(n,t,e,i=0){n.box(t-.4,i,e-.4,t+.4,i+.25,e+.4,{cell:hn.stone,tile:2}),n.cyl([t,i+.25,e],[t,i+1.3,e],.16,.14,{col:"#a8a098"}),n.box(t-.32,i+1.3,e-.32,t+.32,i+1.42,e+.32,{col:"#b8b0a8",bot:1}),n.box(t-.24,i+1.42,e-.24,t+.24,i+1.9,e+.24,{col:"#ffb45a",em:1.35});for(let[s,r]of[[-1,-1],[1,-1],[1,1],[-1,1]])n.box(t+s*.24-.04,i+1.42,e+r*.24-.04,t+s*.24+.04,i+1.9,e+r*.24+.04,{col:"#8a827c"});n.cyl([t,i+1.9,e],[t,i+2.25,e],.52,.12,{n:6,col:"#a8a098"})}function T1(n,t,e,i){let s=i?(a,o,l,c)=>[t+l,e+a,t+c,e+o]:(a,o,l,c)=>[t+a,e+l,t+o,e+c],r=(a,o,l,c,f,u,h)=>{let d=s(a,o,f,u);n.box(d[0],l,d[1],d[2],c,d[3],h)};for(let a=0;a<3;a++)r(-.9,.9,.42,.47,-.2+a*.14,-.08+a*.14,{cell:hn.wood,tile:2,col:"#e8c8a0",bot:1});for(let a of[-.7,.62])r(a,a+.08,0,.42,-.18,.2,{col:"#3a3e48"})}function mw(n){wa(1234+n.kanji.charCodeAt(0));let t=new No,e=n.feat==="roof"?-26:0,i=n.ground,s=n.feat==="park"?"#2f7a5c":n.feat==="snow"?"#8fa2c0":"#5a5e6c",r=["apt","office","tile","old"],a=["#fff","#f0dcd0","#d8e4f0","#efe6d0","#dcd0e0"],o=(d,g,x,m,p,y,S={})=>fw(t,d,g,x,m,p,y||r[Z(4)|0],{col:a[Z(5)|0],y0:e,...S}),l=(d,g)=>{t.box(d-.55,0,g-.42,d+.55,1.95,g+.42,{col:"#d02832"}),t.quad([d-.55,0,g+.42+.01],[d+.55,0,g+.42+.01],[d+.55,1.95,g+.42+.01],[d-.55,1.95,g+.42+.01],{cell:hn.vend,em:.3+n.night*.8})},c=(d,g,x,m)=>{let p=Os+.2,y=-d,S=d;t.quad([y,0,p],[S,0,p],[S,Ri,p],[y,Ri,p],{cell:hn.mural,ux:g,uw:x,colB:"#b9b4c4"}),t.quad([S,0,p-.3],[y,0,p-.3],[y,Ri,p-.3],[S,Ri,p-.3],{cell:hn.conc,uw:d*.6,uh:.5}),t.box(y-.08,Ri,p-.36,S+.08,Ri+.1,p+.07,{col:"#cfc8c6",bot:1}),t.box(y,0,p,S,.09,p+.05,{col:"#8c868c"});let T=Math.round(d/1.13),E=p-.14,_=v=>t.cyl([v,Ri,E],[v,lc,E],.045,.045,{n:6,col:s});for(let v=0;v<=T;v++)_(y+v*(S-y)/T);for(let v of[Ri+.2,3,lc])t.cyl([y,v,E],[S,v,E],.032,.032,{n:6,col:s,cap:0});for(let v=0;v<2;v++)t.box(y+.4,0,-5.3-v,S-.4,.55+v*.5,-4.3-v,{cell:hn.wood,tile:3,col:"#c8a888"});for(let v of m)pw(t,v,-3.95,0,1.5,n);if(n.feat==="snow"){t.box(y-.1,Ri+.1,p-.38,S+.1,Ri+.22,p+.09,{col:"#ffffff"});for(let v=0;v<d*2.4;v++){let M=Z(.35,1),C=Z(y+.4,S-.4),R=Z(.05,.2);t.cyl([C,-.02,p+.12],[C,R,p+.1],M,M*.42,{n:9,col:"#ffffff"})}}};if(c(uc,.15,A1/17.6,[]),l(-9.7,-2.85),l(-8.5,-2.85),t.cyl([8.3,0,-2.85],[8.3,.75,-2.85],.26,.3,{n:12,cell:hn.metal,uw:2,uh:1,col:"#7a8a9a"}),t.cyl([8.3+.7,0,-2.85],[8.3+.7,.75,-2.85],.26,.3,{n:12,cell:hn.metal,uw:2,uh:1,col:"#c87a5a"}),n.feat==="park"){for(let d=0;d<5;d++)af(t,-10+d*5+Z(-1,1),-9.5-Z(2),Z(5.4,7.2),Z(2.1,2.8),d%2?["#1c5a3a","#7cc84a"]:["#1f6a44","#a8dc50"],{n:70});o(-7,-26,11,9,12,"tile"),o(7,-30,12,9,15,"office")}if(n.feat==="snow"){for(let d=0;d<5;d++)S1(t,-10+d*5+Z(-1,1),-10-Z(3),Z(7,9));o(-7,-26,11,8,9,"apt"),o(8,-30,11,8,12,"office")}if(n.feat==="roof"&&(o(-9,-26,12,9,30,"office"),o(5,-29,11,9,24,"apt"),o(18,-25,9,9,33,"tile")),n.feat==="neon"&&(o(-9,-15,9,8,12,"apt"),o(1,-16,8,8,17,"office"),o(10.5,-15,8,8,10,"old")),n.feat==="shrine"){for(let d of[-8,-2.7,2.7,8])w1(t,d,-8);for(let d=0;d<4;d++)af(t,-11+d*7,-13-Z(3),Z(6,8.5),Z(2.3,3),["#2a0610","#c01e2c"],{n:75})}t.M=P1,c(df/2,.02,df/17.6,[-11.5,0,11.5]),T1(t,-4.6,-2.95),T1(t,4.6,-2.95),t.box(6.2,0,-3.2,6.8,.5,-2.7,{col:"#2f74d0",top:"#f4f4f4"});for(let[d,g,x]of[[2.7,-3,"#e8762a"],[3,-2.7,"#d8602a"]])for(let m=0;m<6;m++){let p=m/6*fe,y=(m+1)/6*fe;t.cyl([d,.13-Math.cos(p)*.13,g],[d,.13-Math.cos(y)*.13,g],Math.sin(p)*.13+.001,Math.sin(y)*.13+.001,{n:12,col:x,cap:0})}if(n.feat==="park"){for(let d=0;d<8;d++)d===3||d===5||af(t,-19+d*5.6+Z(-1,1),-11-Z(3),Z(5.2,7.4),Z(2.1,2.9),d%3?["#1c5a3a","#7cc84a"]:["#1f6a44","#a8dc50"],{n:85});o(-15,-30,11,9,11.5,"apt"),o(-2,-44,12,9,8,"old"),o(9.5,-34,9,9,13.5,"tile"),o(23,-34,12,10,10,"apt"),o(-30,-36,12,10,18,"office")}if(n.feat==="snow"){for(let d=0;d<7;d++)S1(t,-20+d*6.6+Z(-1,1),-11-Z(4),Z(7,9.5));o(-17,-28,10,8,8.6,"old"),o(-5,-46,10,8,6.4,"tile"),o(20,-34,11,8,9.6,"apt");for(let d=0;d<3;d++){let g=[-70,26,96][d],x=[44,62,38][d],m=[70,92,66][d];wa(9+d);let p=26,y=S=>x*Math.pow(1-Math.abs(S*2-1),1.25)*(1+Math.sin(S*40)*.03);for(let S=0;S<p;S++){let T=S/p,E=(S+1)/p,_=N=>g+(N-.5)*m*1.6,v=-170+d*4,M=y(T),C=y(E),R=x*.56,I=(N,L)=>Math.min(L,R-5+Math.sin(N*90)*2.6+Math.sin(N*37)*2);t.quad([_(T),0,v],[_(E),0,v],[_(E),I(E,C),v],[_(T),I(T,M),v],{col:"#8fa6d8",em:.45,n:[.3,.4,.8]}),(M>R-8||C>R-8)&&t.quad([_(T),I(T,M),v],[_(E),I(E,C),v],[_(E),C,v],[_(T),M,v],{col:E>.5?"#ffffff":"#dbe4fa",em:.6,n:[.3,.4,.8]})}}}if(n.feat==="roof"){wa(88),o(-19,-26,12,10,25,"apt"),o(-5.5,-30,11,9,31,"office"),o(8,-25,9,8,23.5,"old"),o(21,-30,11,10,34,"tile");{for(let[x,m]of[[-1,-1],[1,-1],[1,1],[-1,1]])t.cyl([-11+x,0,-9+m],[-11+x*.85,4.2,-9+m*.85],.09,.08,{n:5,col:"#5a4a50"});t.cyl([-12,.3,-8],[-11+.85,4,-9+.85],.04,.04,{n:4,col:"#5a4a50"}),t.cyl([-10,.3,-8],[-11-.85,4,-9+.85],.04,.04,{n:4,col:"#5a4a50"}),t.cyl([-11,4.2,-9],[-11,7.2,-9],1.6,1.6,{n:18,cell:hn.wood,uw:4,uh:1,col:"#e0a888"}),t.cyl([-11,7.2,-9],[-11,8.4,-9],1.75,.1,{n:18,col:"#7a4a4a"})}{t.quad([7.5-3.4,3.4,-8.4],[7.5+2.4,3.4,-8.4],[7.5+2.4,7.2,-8.4],[7.5-3.4,7.2,-8.4],{cell:hn.bill,em:.35});for(let x of[-3,-.5,2])t.cyl([7.5+x,0,-8.4-.15],[7.5+x,7.2,-8.4-.15],.08,.08,{n:5,col:"#4a4048"})}for(let d=0;d<4;d++)t.wire([-15,6-d*.25,-9.4],[15,6.6-d*.3,-9.4],.9,.016,"#3a2030")}if(n.feat==="neon"){o(-13,-14,9,7,13,"old"),o(-4,-17,7.6,7,9.5,"office"),o(4.6,-14.5,7,7,8.4,"tile"),o(14,-15,9,8,14.5,"apt"),o(-15,-36,11,9,27,"office"),o(-2,-52,9,9,23,"office"),o(17,-38,11,9,30,"office");let d=(g,x,m,p,y,S=1.25)=>{t.box(g-p*.07,x,m-.1,g+p*.07,x+p,m,{col:"#141020"}),t.quad([g-p*.0625,x,m+.01],[g+p*.0625,x,m+.01],[g+p*.0625,x+p,m+.01],[g-p*.0625,x+p,m+.01],{cell:aw(hn.signs,y/8,0,1/8,1),em:S})};d(-15.6,5,-10.2,7,0),d(-9.9,4.6,-10.2,7.4,1),d(-6.4,4.6,-13.2,5.6,6),d(-2.2,4.8,-13.2,5.4,2),d(2.2,4.4,-10.8,5,3),d(6.6,4.4,-10.8,5.6,4),d(11.2,5,-10.8,7.6,5),d(16.6,5.6,-10.8,7.4,7),d(21.5,9,-12.2,9,0),d(-21,8,-12.2,9,3),t.quad([-13.4,8,-10.35],[-11.6,8,-10.35],[-11.6,9.8,-10.35],[-13.4,9.8,-10.35],{cell:hn.bill,em:1.1}),t.quad([12,10.2,-10.95],[15.6,10.2,-10.95],[15.6,13.8,-10.95],[12,13.8,-10.95],{cell:hn.bill,em:1.15});for(let g of[-14,-3.6,5,13])t.quad([g-3,0,-10.6],[g+3,0,-10.6],[g+3,4,-10.6],[g-3,4,-10.6],{cell:hn.shop,em:.55})}if(n.feat==="shrine"){mm(t,3,-21,10.6,11.5),mm(t,3,-44,13.5,13),mm(t,3,-72,17,16);for(let d of[-10.8,-5.2,0,6,10.8])w1(t,d,-8.2);for(let d of[-1,1]){for(let m=0;m<2;m++)af(t,3+d*(10+m*6),-14-Z(4),Z(6.5,9),Z(2.5,3.3),["#2a0610","#d02a30"],{n:85});if(d>0)continue;let g=d*24,x=-26;t.box(g-7,0,x-4,g+7,1.2,x+4,{cell:hn.stone,tile:4,col:"#a89a98"}),t.box(g-5.6,1.2,x-3,g+5.6,6,x+3,{cell:hn.wood,tile:5,col:"#d8604a"});for(let m=0;m<6;m++)t.cyl([g-6+m*2.4,1.2,x+3.6],[g-6+m*2.4,6,x+3.6],.2,.2,{col:"#c0281e"});for(let m=0;m<2;m++){let p=6+m*3.6,y=8.4-m*2.4,S=5.2-m*1.5;for(let T of[1,-1])t.quad([g-T*y,p,x+T*S],[g+T*y,p,x+T*S],[g+T*y*.62,p+2.6,x],[g-T*y*.62,p+2.6,x],{col:"#2a1c26",colB:"#40303a"});t.box(g-y*.6,p+2.5,x-.3,g+y*.6,p+3,x+.3,{col:"#1a1218"})}}}if(n.feat!=="roof"&&n.feat!=="shrine"){let d=[-21,-7.4,7.4,21],g=-9.2;d.forEach(x=>dw(t,x,g));for(let x=0;x<3;x++)for(let[m,p]of[[9.64,-.93],[9.64,-.5],[9.64,.5],[9.64,.93],[8.84,-.76],[8.84,.76],[7.4,0],[7.15,.05]])t.wire([d[x]+p,m,g],[d[x+1]+p,m,g],.5+Math.abs(p)*.2,.017,"#26222e")}t.M=null,wa(501);for(let d=0;d<22;d++){let g=(d+.5)/22*fe,x=Z(66,120),m=-Math.sin(g)*x,p=Xi-Math.cos(g)*x;n.feat==="shrine"&&Math.abs(p-7)<24||o(m,p,Z(9,18),Z(9,16),(n.feat==="neon"?Z(22,62):n.feat==="roof"?Z(20,48):Z(8,22))+(n.feat==="park"&&Z()<.15?18:0),null,{far:1})}t.twin();let f=18,u=-10.5,h=sr+10.5;if(t.box(-f,-.5,u,f,-.012,h,{col:i,top:i}),e){t.box(-f-.2,-30,u-.2,f+.2,-.5,h+.2,{cell:hn.conc,tile:6,col:"#b0a0a0"});for(let[d,g,x,m]of[[-f,u,f,u+.3],[-f,h-.3,f,h],[-f,u,-f+.3,h],[f-.3,u,f,h]])t.box(d,-.1,g,x,.9,m,{cell:hn.conc,tile:5,col:"#d8c8c4"})}return t.quad([-190,e-.03,200],[190,e-.03,200],[190,e-.03,-180],[-190,e-.03,-180],{col:Oe(i).multiplyScalar(.9)}),t.build()}function gw(){let n=new No,t=e=>n.quad([-e,Ri,Os+.06],[e,Ri,Os+.06],[e,lc,Os+.06],[-e,lc,Os+.06],{uw:e*2/.9,uh:(lc-Ri)/.9});return t(uc),n.M=P1,t(df/2),n.twin(),n.build()}function xw(){wa(900);let n=[],t=(a,o,l,c,f)=>n.push([a,o,l,c,f,Z(cc)|0,Z(7),Z(.75,1.05)]),e=(a,o,l,c,f)=>{t(a,o,l,c,f),t(-a,o,sr-l,c+fe,Z(1.62,1.86))};for(let a=0;a<2;a++){for(let o=0;o<19;o++)e(-9.6+o*1.05+Z(-.25,.25)+a*.5,.55+a*.5,-4.75-a,0,Z(1.62,1.86));for(let o=0;o<25;o++)e(-11.75-a,.55+a*.5,Xi-12.6+o*1.03+Z(-.25,.25)+a*.5,fe/2,Z(1.62,1.86))}let i=new Ar,s=new In(1,1);i.index=s.index,i.setAttribute("position",s.attributes.position),i.setAttribute("uv",s.attributes.uv),i.instanceCount=n.length,i.setAttribute("iA",new Xs(new Float32Array(n.flatMap(a=>a.slice(0,4))),4)),i.setAttribute("iB",new Xs(new Float32Array(n.flatMap(a=>a.slice(4,8))),4));let r=new Zt(i,new re({uniforms:pf,side:Xe,vertexShader:`attribute vec4 iA,iB; uniform float uTime,uHype; varying vec2 vUv; varying float vK,vD; void main(){ float t=uTime*(5.2+iB.z*.35)+iB.z*9.; float j=abs(sin(t)); float up=j*(.025+uHype*.34*step(.12,fract(iB.z*1.7))); float s=iB.x/.92; vec3 p=vec3(position.x*s*.3125*(1.+.06*uHype*j),(position.y+.5)*s*(1.+.03*sin(t*2.)*uHype),0.); p.x+=sin(t*.5)*p.y*(.02+.05*uHype); float c=cos(iA.w),q=sin(iA.w); vec3 w=iA.xyz+vec3(c*p.x,p.y+up,-q*p.x); vUv=vec2((uv.x+iB.y)/${cc}.,uv.y); vK=iB.w; vec4 v=modelViewMatrix*vec4(w,1.); vD=-v.z; gl_Position=projectionMatrix*v; }`,fragmentShader:"uniform sampler2D uMap; uniform vec3 uTint,uFog; varying vec2 vUv; varying float vK,vD; void main(){ vec4 t=texture2D(uMap,vUv); if(t.a<.5) discard; vec3 c=t.rgb*uTint*vK*(.68+.4*vUv.y); gl_FragColor=vec4(mix(c,uFog,.05+.007*min(vD,24.)),1.); }"}));return r.frustumCulled=!1,r}function yw(n){let[t,e]=n.amb3,i={snow:260,petal:90,ember:130,dust:90,mote:90}[t],s=new Ar,r=new In(1,1);s.index=r.index,s.setAttribute("position",r.attributes.position),s.setAttribute("uv",r.attributes.uv),s.instanceCount=i;let a=new Float32Array(i*4);for(let c=0;c<a.length;c++)a[c]=Math.random();s.setAttribute("iS",new Xs(a,4));let o={snow:[.05,-1,0],petal:[.09,-.55,1],ember:[.045,.9,2],dust:[.03,.08,2],mote:[.04,.12,2]}[t],l=new Zt(s,new re({transparent:!0,depthWrite:!1,side:Xe,blending:o[2]===2?El:Rr,uniforms:{uTime:_n.uTime,uC:{value:Oe(e)}},vertexShader:`attribute vec4 iS; uniform float uTime; varying vec2 vUv; varying float vA; void main(){ vUv=uv; vec3 b=vec3(23.,9.,28.); vec3 p=vec3(iS.x*b.x,iS.y*b.y,iS.z*b.z)+vec3(uTime*(.3+iS.w*.5),uTime*${o[1].toFixed(2)}*(.6+iS.w*.8),uTime*.12); p.x+=sin(uTime*1.3+iS.w*30.)*.5; p=mod(p,b)-vec3(b.x*.5,0.,4.); float a=uTime*(1.+iS.w*3.)+iS.x*20.; vec2 q=position.xy*${o[0].toFixed(3)}*(.5+iS.w); ${o[2]===1?"q.y*=.35+.65*abs(sin(a)); q=mat2(cos(a),-sin(a),sin(a),cos(a))*q;":""} vA=smoothstep(0.,1.,p.y)*smoothstep(9.,7.5,p.y)*${o[2]===2?"(.45+.55*sin(a*1.7))":"1."}; vec4 v=modelViewMatrix*vec4(p,1.); v.xy+=q; gl_Position=projectionMatrix*v; }`,fragmentShader:`uniform vec3 uC; varying vec2 vUv; varying float vA; void main(){ float d=length(vUv-.5)*2.; float a=${o[2]===1?"step(length((vUv-.5)*vec2(1.,1.9))*2.,1.)":"smoothstep(1.,.1,d)"}; gl_FragColor=vec4(uC${o[2]===1?"*(.75+.4*vUv.x)":""},a*max(vA,0.)*.95); }`}));return l.frustumCulled=!1,l.renderOrder=8,l}function _w(n){cf?.dispose(),cf=new Vn(1280,1600,{depthBuffer:!1});let t=(o,l)=>new re({side:Xe,depthTest:!1,depthWrite:!1,transparent:l,uniforms:{uL:cn.dir,uMap:{value:o}},vertexShader:`attribute vec4 aCell; attribute vec2 aFx; varying vec2 vUv; varying vec4 vC; varying float vH; uniform vec3 uL; void main(){ vUv=uv; vC=aCell; vec4 w=modelMatrix*vec4(position,1.); vH=w.y; w.xz-=uL.xz/uL.y*w.y; gl_Position=vec4((w.x-(${hc.toFixed(2)}))/${mf.toFixed(2)}*2.-1.,1.-(w.z-(${Os.toFixed(2)}))/${gf.toFixed(2)}*2.,0.,1.); }`,fragmentShader:`uniform sampler2D uMap; varying vec2 vUv; varying vec4 vC; varying float vH; void main(){ if(vH<.02||vH>7.5) discard; ${l?"float a=texture2D(uMap,vUv).a; gl_FragColor=vec4(vec3(1.),a*.75);":"if(vC.z>0.&&texture2D(uMap,vC.xy+fract(vUv)*vC.zw).a<.35) discard; gl_FragColor=vec4(1.);"} }`}),e=t(ac,!1),i=t(uf.uniforms.uMap.value,!0),s=new Es,r=an.getRenderTarget(),a=[new Zt(Sa.geometry,e),new Zt(he.solid.geometry,e),new Zt(he.solid.geometry,e),new Zt(hf.geometry,i)];a[2].position.z=sr,a[2].rotation.y=fe,a.forEach(o=>{o.frustumCulled=!1,s.add(o)}),an.setRenderTarget(cf),an.setClearColor(0,1),an.clear(),an.render(s,C1),an.setRenderTarget(r),e.dispose(),i.dispose()}function Mw(n){_w(n);let t=as(x1,y1,(r,a,o)=>hw(r,a,o,n));hm?.dispose();let e=n.floor,i=n.feat==="snow"?1:0,s={uM:{value:t},uS:{value:cf.texture},uO:{value:Oe(e.outer)},uC:{value:Oe(e.court)},uK:{value:Oe(e.key)},uLn:{value:Oe(e.line)},uAr:{value:Oe(e.art)},uSun:_n.uSun,uSh:_n.uShade,uSn:{value:i},uNeon:{value:n.feat==="neon"?1:0}};hm=Mm(x1,y1,bm+`uniform sampler2D uM,uS; uniform vec3 uO,uC,uK,uLn,uAr,uSun,uSh; uniform float uSn,uNeon;
void main(){ vec2 uv=vUv; vec2 w=vec2(${hc.toFixed(2)}+uv.x*${mf.toFixed(2)},${xm.toFixed(2)}-uv.y*${gf.toFixed(2)}); vec3 m=texture2D(uM,uv).rgb; vec2 q=w.y>10.?vec2(-w.x,20.-w.y):w; float wall=min(q.y-(${(Os+.2).toFixed(2)}),${(uc-.2).toFixed(2)}-abs(w.x));
 float inC=step(abs(w.x),${Nn.hw.toFixed(2)})*step(${Nn.z0.toFixed(2)},q.y); float arc=inC*step(length(vec2(q.x,max(q.y,0.))),${Nn.arc.toFixed(2)});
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
 gl_FragColor=vec4(c,clamp(gl,0.,1.)); }`,s),oc.uMap.value=hm.texture,t.dispose()}function I1(n){let t=gm[n]||gm.kai;if(t===dm)return M1(n);dm=t,bw=t;let e=ff;if(xi.flip(0),cn.dir.value.set(...t.dir).normalize(),cn.shade.value.set(t.charShade),cn.amb.value.set(t.amb),cn.rim.value.set(t.rim),_n.uSun.value.set(t.sun),_n.uShade.value.set(t.shade),_n.uFog.value.set(t.fog),_n.uFogK.value=t.fogK,_n.uNight.value=t.night,_n.uLamp.value.set(t.lampCol),oc.uWet.value=t.wet,pf.uTint.value.set(t.crowd),ac?.dispose(),ac=as(2048,2048,i=>ow(i,t),{aniso:8}),ac.premultiplyAlpha=!0,_n.uMap.value=ac,fm||(fm=as(cc*160,512,cw),pf.uMap.value=fm,uf.uniforms.uMap.value=vw(),hf=new Zt(gw(),uf),hf.renderOrder=-5,Yi.add(hf),b1=xw(),Yi.add(b1)),uf.uniforms.uC.value.set(t.sun).multiplyScalar(t.night>.9?.42:t.feat==="shrine"?.5:.85),Sa&&(Yi.remove(Sa),Sa.geometry.dispose()),Sa=new Zt(mw(t),rc),Sa.frustumCulled=!1,Yi.add(Sa),Lo&&(Yi.remove(Lo),Lo.geometry.dispose(),Lo.material.dispose()),Lo=yw(t),Yi.add(Lo),t.feat==="shrine"?(ir.uMoonK.value=1,ir.uMoonD.value.set(.14,.235,-1).normalize(),ir.uMoonR.value=.19,t._moon||(t._moon=Mm(1024,1024,"uniform sampler2D uM; void main(){ float l=texture2D(uM,vUv).r; gl_FragColor=vec4(mix(vec3(.28,.0,.03),mix(vec3(.93,.10,.09),vec3(1.,.62,.42),smoothstep(.6,1.,l)),smoothstep(.12,.72,l)),1.); }",{uM:{value:Tm()}}).texture),ir.uMoon.value=t._moon):ir.uMoonK.value=0,he.paint(t),Mw(t),xi.flip(e),!ir.uMap.value){let i=as(2,64,(s,r,a)=>{let o=s.createLinearGradient(0,0,0,a);o.addColorStop(0,t.shade),o.addColorStop(1,t.fog),s.fillStyle=o,s.fillRect(0,0,r,a)});ir.uMap.value=i,oc.uSky.value=i}return M1(n).then(i=>{dm===t&&(ir.uMap.value=i,oc.uSky.value=i)})}var Oe,fe,hc,uc,Os,xm,sr,Xi,A1,df,ym,Yi,vi,gm,_n,rc,No,lf,wa,Z,di,hn,aw,nr,cc,mf,gf,x1,y1,R1,C1,_m,bm,oc,uw,Sm,hm,cf,ir,wm,_1,um,Sa,hf,b1,Lo,ac,fm,dm,pm,Do,pf,Ri,lc,P1,vw,uf,bw,ff,xi,of,qi,E1,Sw,vm,he,Fo=zn(()=>{zl();os();To();ba();Oe=n=>new Vt(n),fe=Math.PI,hc=-10.6,uc=10.6,Os=-3.6,xm=23.6,sr=20,Xi=sr/2,A1=uc-hc,df=xm-Os,ym={value:1},Yi=new xn;ua.add(Yi);vi={dela:'"Dela Gothic One", sans-serif',reg:'"Reggae One", "Dela Gothic One", sans-serif'},gm={ren:{sky:"ren",dir:[.62,.6,-.42],sun:"#ffd9a0",shade:"#8a5a92",charShade:"#a878a8",amb:"#fff0dc",rim:"#ffd890",fog:"#f2946a",fogK:.0105,night:.42,lampCol:"#ffd27a",floor:{outer:"#7c3440",court:"#c8573a",key:"#2b2a55",line:"#fff3dc",art:"#a03f33"},kanji:"\u708E",mural:["#ffb52e","#ff4a24","#3a1650","#ff8a5a"],crowd:"#e8a8a4",amb3:["dust","#ffd9a0"],feat:"roof",wet:.5,ground:"#6d4050"},yuki:{sky:"yuki",dir:[.5,.74,-.5],sun:"#fff4ea",shade:"#8fa3d8",charShade:"#a9b4e2",amb:"#ffffff",rim:"#ffffff",fog:"#dfe2f2",fogK:.012,night:.05,lampCol:"#ffe9c0",floor:{outer:"#54688f",court:"#3f74b8",key:"#1d3f86",line:"#ffffff",art:"#5d92d2"},kanji:"\u6C37",mural:["#bfeaff","#2a86e8","#142a5c","#ffffff"],crowd:"#ccd4ee",amb3:["snow","#ffffff"],feat:"snow",wet:.55,ground:"#e4eaf6"},kai:{sky:"kai",dir:[.5,.82,-.42],sun:"#fffaf0",shade:"#6f86c4",charShade:"#9a98cc",amb:"#ffffff",rim:"#ffffff",fog:"#b9dcf6",fogK:.0085,night:0,lampCol:"#ffffff",floor:{outer:"#2f7d72",court:"#d08a45",key:"#234288",line:"#ffffff",art:"#c9731f"},kanji:"\u96F7",mural:["#ffe23a","#ff7a1a","#12306e","#22c0e8"],crowd:"#dcdcea",amb3:["petal","#d8f08a"],feat:"park",wet:.28,ground:"#8f9a90"},kage:{sky:"kage",dir:[.42,.8,.36],sun:"#b9b2ff",shade:"#3a3180",charShade:"#6a5cb4",amb:"#dcd4ff",rim:"#ff9af0",fog:"#3b2270",fogK:.016,night:1,lampCol:"#ffe6b0",floor:{outer:"#1a1c3e",court:"#3a2a70",key:"#c02a8a",line:"#f2e6ff",art:"#53399a"},kanji:"\u5F71",mural:["#ff4ad0","#7a2cff","#0d0b2a","#2ce0ff"],crowd:"#8a76d0",amb3:["mote","#c79aff"],feat:"neon",wet:1.5,ground:"#1b1a38"},ryuga:{sky:"ryuga",dir:[.3,.74,-.5],sun:"#ffb8a0",shade:"#5a2844",charShade:"#7c3a52",amb:"#ffd8d0",rim:"#ff4a4a",fog:"#5a0c1c",fogK:.012,night:.55,lampCol:"#ffb060",floor:{outer:"#231a28",court:"#3c2e3e",key:"#93172a",line:"#ffe6da",art:"#8a1f30"},kanji:"\u738B",mural:["#ff4a3a","#a01024","#170a1c","#ffd08a"],crowd:"#a84a52",amb3:["ember","#ff7a3a"],feat:"shrine",wet:.9,ground:"#2a1218"}},_n={uMap:{value:null},uSun:{value:Oe("#fff")},uShade:{value:Oe("#888")},uL:cn.dir,uFog:{value:Oe("#fff")},uFogK:{value:.01},uNight:{value:0},uLamp:{value:Oe("#fff")},uTime:{value:0}},rc=new re({uniforms:_n,side:Xe,vertexShader:`attribute vec3 color; attribute vec4 aCell; attribute vec2 aFx; varying vec3 vC,vN,vW; varying vec2 vUv,vFx; varying vec4 vCell; uniform float uTime;
void main(){ vC=color; vUv=uv; vCell=aCell; vFx=aFx; vec4 w=modelMatrix*vec4(position,1.); if(aFx.y>0.) {vec3 o=position;w.xyz+=vec3(sin(uTime*1.7+o.x*.9+o.y*1.3),sin(uTime*2.3+o.z*2.)*.5,cos(uTime*1.3+o.z))*aFx.y;}; vW=w.xyz; vN=mat3(modelMatrix)*normal; gl_Position=projectionMatrix*viewMatrix*w; }`,fragmentShader:`uniform sampler2D uMap; uniform vec3 uSun,uShade,uL,uFog,uLamp; uniform float uFogK,uNight; varying vec3 vC,vN,vW; varying vec2 vUv,vFx; varying vec4 vCell;
float h2(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
void main(){ vec3 c=vC; float em=vFx.x; vec3 N=normalize(vN); vec3 V=normalize(cameraPosition-vW); if(vFx.y>0.||dot(N,V)>=0.){} else N=-N;
 if(vCell.z>0.){ vec2 f=fract(vUv); vec2 dx=dFdx(vUv)*vCell.zw,dy=dFdy(vUv)*vCell.zw; vec4 t=textureGrad(uMap,vCell.xy+(f*.985+.0075)*vCell.zw,dx,dy); if(t.a<.35) discard; c*=t.rgb/t.a;
   if(t.a<.8&&(vCell.y>.7||(vCell.x<.2&&vCell.y<.3))){ vec2 id=floor(vUv*4.); float q=h2(id+floor(vCell.xy*8.+.5)*7.3); float on=step(1.-.62*uNight,q)*step(.05,uNight); vec3 R=reflect(-V,N); c=mix(c,uFog*1.05,.22+.35*clamp(R.y,0.,1.)); c=mix(c,mix(uLamp,vec3(.75,.9,1.),step(.8,h2(id*3.1)))*(.75+.5*h2(id+9.)),on*.92); if(on>.5) em=1.; } }
 float d=dot(N,uL); float l=smoothstep(-.05,.35,d); float sky=.5+.5*N.y; vec3 s=c*uShade*(.72+.42*sky); if(vFx.y>0.) l=smoothstep(-.35,.5,d); vec3 o=mix(s,c*uSun,l); o=mix(o,c,clamp(em,0.,1.)); o+=c*max(em-1.,0.);
 float dist=length(cameraPosition-vW); float fg=1.-exp(-max(dist-14.,0.)*uFogK); fg*=exp(-max(vW.y,0.)*.012); if(em>.44&&em<.7) fg*=.42; o=mix(o,uFog,clamp(fg,0.,.93)*(1.-.55*clamp(em,0.,1.)*uNight)); gl_FragColor=vec4(o,1.); }`}),No=class{constructor(){this.p=[],this.n=[],this.c=[],this.u=[],this.cell=[],this.f=[],this.ix=[]}v(t,e,i,s,r,a,o){let l=this.M;return l&&(t=[t[0]*l[0]+t[2]*l[1]+l[2],t[1],-t[0]*l[1]+t[2]*l[0]+l[3]],e=[e[0]*l[0]+e[2]*l[1],e[1],-e[0]*l[1]+e[2]*l[0]]),this.p.push(t[0],t[1],t[2]),this.n.push(e[0],e[1],e[2]),this.c.push(i.r,i.g,i.b),this.u.push(s[0],s[1]),this.cell.push(...r),this.f.push(a,o),this.p.length/3-1}quad(t,e,i,s,r={}){let a=r.col?.isColor?r.col:Oe(r.col||"#fff"),o=r.cell||[0,0,0,0],l=r.ux||0,c=r.uy||0,f=r.uw??1,u=r.uh??1,h=r.n;if(!h){let x=[e[0]-t[0],e[1]-t[1],e[2]-t[2]],m=[s[0]-t[0],s[1]-t[1],s[2]-t[2]];h=[x[1]*m[2]-x[2]*m[1],x[2]*m[0]-x[0]*m[2],x[0]*m[1]-x[1]*m[0]];let p=Math.hypot(...h)||1;h=h.map(y=>y/p)}let d=r.colB?Oe(r.colB):a,g=this.v(t,h,d,[l,c],o,r.em||0,r.sw||0);this.v(e,h,d,[l+f,c],o,r.em||0,r.sw||0),this.v(i,h,a,[l+f,c+u],o,r.em||0,r.sw||0),this.v(s,h,a,[l,c+u],o,r.em||0,r.sw||0),this.ix.push(g,g+1,g+2,g,g+2,g+3)}box(t,e,i,s,r,a,o={}){let l=o.s||1,c=o.cell&&o.tile,f=s-t,u=r-e,h=a-i,d=(p,y)=>c?{uw:p/o.tile,uh:y/o.tile}:{},g=(p,y={})=>({...o,...y}),x=o.ux||0;this.quad([t,e,a],[s,e,a],[s,r,a],[t,r,a],g(0,{...d(f,u),ux:x})),this.quad([s,e,i],[t,e,i],[t,r,i],[s,r,i],g(0,{...d(f,u),ux:x+3})),this.quad([s,e,a],[s,e,i],[s,r,i],[s,r,a],g(0,{...d(h,u),ux:x+5})),this.quad([t,e,i],[t,e,a],[t,r,a],[t,r,i],g(0,{...d(h,u),ux:x+7}));let m=o.top?{col:o.top,colB:null,cell:null}:d(f,h);this.quad([t,r,a],[s,r,a],[s,r,i],[t,r,i],g(0,{...m})),o.bot&&this.quad([t,e,i],[s,e,i],[s,e,a],[t,e,a],g(0,d(f,h)))}cyl(t,e,i,s=i,r={}){let a=r.n||8,o=G(...t),l=G(...e),c=l.clone().sub(o).normalize(),f=Math.abs(c.y)>.9?G(1,0,0):G(0,1,0),u=G().crossVectors(c,f).normalize(),h=G().crossVectors(c,u),d=Oe(r.col||"#888"),g=this.p.length/3,x=r.cell||[0,0,0,0],m=o.distanceTo(l);for(let p=0;p<=a;p++){let y=p/a*fe*2,S=Math.cos(y),T=Math.sin(y),E=[u.x*S+h.x*T,u.y*S+h.y*T,u.z*S+h.z*T];this.v([o.x+E[0]*i,o.y+E[1]*i,o.z+E[2]*i],E,d,[p/a*(r.uw||1),0],x,r.em||0,0),this.v([l.x+E[0]*s,l.y+E[1]*s,l.z+E[2]*s],E,d,[p/a*(r.uw||1),r.uh||m],x,r.em||0,0)}for(let p=0;p<a;p++){let y=g+p*2;this.ix.push(y,y+1,y+2,y+1,y+3,y+2)}if(r.cap!==0){let p=this.v(e,c.toArray(),d,[0,0],[0,0,0,0],r.em||0,0);for(let y=0;y<a;y++)this.ix.push(g+y*2+1,g+y*2+3,p)}}twin(){let t=this.p.length/3,e=this.ix.length;for(let i=0;i<t;i++){let s=i*3;this.p.push(-this.p[s],this.p[s+1],sr-this.p[s+2]),this.n.push(-this.n[s],this.n[s+1],-this.n[s+2]),this.c.push(this.c[s],this.c[s+1],this.c[s+2]),this.u.push(this.u[i*2],this.u[i*2+1]),this.f.push(this.f[i*2],this.f[i*2+1]);for(let r=0;r<4;r++)this.cell.push(this.cell[i*4+r])}for(let i=0;i<e;i++)this.ix.push(this.ix[i]+t)}wire(t,e,i,s,r){let o=t;for(let l=1;l<=10;l++){let c=l/10,f=[ut(t[0],e[0],c),ut(t[1],e[1],c)-i*4*c*(1-c),ut(t[2],e[2],c)];this.cyl(o,f,s,s,{n:3,col:r,cap:0}),o=f}}build(){let t=new qe,e=(i,s,r)=>t.setAttribute(i,new Ie(new Float32Array(s),r));return e("position",this.p,3),e("normal",this.n,3),e("color",this.c,3),e("uv",this.u,2),e("aCell",this.cell,4),e("aFx",this.f,2),t.setIndex(this.ix),t}},lf=7,wa=n=>{lf=n},Z=(n=1,t)=>{lf=lf*16807%2147483647;let e=lf/2147483647;return t===void 0?e*n:n+e*(t-n)},di=(n,t,e,i)=>[n/2048,1-(t+i)/2048,e/2048,i/2048],hn={apt:di(0,0,512,512),office:di(512,0,512,512),tile:di(1024,0,512,512),old:di(1536,0,512,512),conc:di(0,512,512,512),wood:di(512,512,256,512),metal:di(768,512,256,512),leaf:di(1024,512,512,512),signs:di(1536,512,512,512),vend:di(0,1024,256,512),shop:di(256,1024,512,512),stone:di(768,1024,256,512),pine:di(1024,1024,512,512),bill:di(1536,1024,512,512),mural:di(0,1536,2048,512)},aw=(n,t,e,i,s)=>[n[0]+n[2]*t,n[1]+n[3]*(1-e-s),n[2]*i,n[3]*s];nr=(n,t,e,i,s,r="#5a7fa8",a="#22354f")=>{let o=n.createLinearGradient(t,e,t+i*.4,e+s);o.addColorStop(0,r),o.addColorStop(1,a),n.fillStyle=o,n.fillRect(t,e,i,s),n.save(),n.beginPath(),n.rect(t,e,i,s),n.clip(),n.fillStyle="rgba(255,255,255,.16)",n.beginPath(),n.moveTo(t+i*.15,e+s),n.lineTo(t+i*.6,e),n.lineTo(t+i*.85,e),n.lineTo(t+i*.4,e+s),n.fill(),n.restore(),n.globalCompositeOperation="destination-out",n.fillStyle="rgba(0,0,0,.4)",n.fillRect(t,e,i,s),n.globalCompositeOperation="source-over"};cc=12;mf=A1,gf=df,x1=2048,y1=2560;R1=new Es,C1=new Er(-1,1,1,-1,-1,1),_m=new Zt(new In(2,2));R1.add(_m);_m.frustumCulled=!1;bm=`float h2(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);} float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);} float fbm(vec2 p){float s=0.,a=.5;for(int i=0;i<5;i++){s+=a*ns(p);p=p*2.07+11.3;a*=.5;}return s;}
float crack(vec2 p){vec2 q=p+vec2(fbm(p*1.7),fbm(p*1.7+9.))*1.1;vec2 i=floor(q),f=fract(q);float a=9.,b=9.;for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 g=vec2(x,y);vec2 o=vec2(h2(i+g),h2(i+g+31.7));float d=length(g+o-f);if(d<a){b=a;a=d;}else if(d<b)b=d;}return b-a;}`,oc={uF:ym,uMap:{value:null},uSky:{value:null},uWet:{value:.3},uFogC:_n.uFog,uTime:_n.uTime,uGlowC:{value:Oe("#000")}},uw=new re({uniforms:oc,vertexShader:"varying vec2 vUv; varying vec3 vW; void main(){vUv=uv;vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:`uniform sampler2D uMap,uSky; uniform float uWet,uF; varying vec2 vUv; varying vec3 vW; ${bm}
void main(){ vec4 t=texture2D(uMap,vUv); vec3 c=t.rgb; vec2 E=uF>0.?vW.xz:vec2(-vW.x,20.-vW.z); vec3 I=vW-cameraPosition; float D=length(I); I/=D; I.xz*=uF; float nr=smoothstep(9.,2.5,D); if(nr>0.){ float g=h2(floor(E.xy*210.)); float g2=ns(E.xy*62.); c*=1.+((g-.5)*.17+(g2-.5)*.16)*nr; }
 float n=ns(E.xy*7.)*.6+ns(E.xy*19.)*.4; vec3 N=normalize(vec3((n-.5)*.05,1.,(ns(E.yx*9.)-.5)*.05)); vec3 R=reflect(I,N); float el=degrees(asin(clamp(R.y,0.,1.))); vec2 su=vec2(atan(-R.z,-R.x)/6.2831853+.5,pow((el+4.)/84.,1./1.5)); vec3 s=textureLod(uSky,su,3.5).rgb;
 float fr=pow(1.-max(dot(-I,N),0.),3.5); c=mix(c,s*1.04,clamp(fr*uWet*(.25+1.1*t.a),0.,.85)); gl_FragColor=vec4(c,1.); }`}),Sm=new Zt(new In(mf,gf),uw);Sm.rotation.x=-fe/2;Sm.position.set((hc+uc)/2,0,(Os+xm)/2);Yi.add(Sm);hm=null,cf=null,ir={uF:ym,uMap:{value:null},uHor:{value:Oe("#fff")},uMoon:{value:null},uMoonK:{value:0},uMoonD:{value:G(0,.3,-1)},uMoonR:{value:.2},uTime:_n.uTime},wm=new Zt(new aa(190,48,24),new re({uniforms:ir,side:en,depthWrite:!1,vertexShader:"varying vec3 vD; void main(){vD=position;vec4 p=projectionMatrix*viewMatrix*vec4(position+cameraPosition,1.);gl_Position=p.xyww;}",fragmentShader:`uniform sampler2D uMap,uMoon; uniform vec3 uHor,uMoonD; uniform float uMoonK,uMoonR,uTime,uF; varying vec3 vD;
void main(){ vec3 d=normalize(vD); d=vec3(-uF*d.z,d.y,uF*d.x); float el=degrees(asin(d.y)); vec2 uv=vec2(atan(d.x,-d.z)/6.2831853+.5,pow(clamp((el+4.)/84.,0.,1.),1./1.5)); vec2 dx=dFdx(uv),dy=dFdy(uv); if(abs(dx.x)>.5)dx.x=0.; if(abs(dy.x)>.5)dy.x=0.; vec3 c=textureGrad(uMap,uv,dx,dy).rgb;
 if(uMoonK>0.){ vec3 r=normalize(cross(uMoonD,vec3(0,1,0))),u=cross(r,uMoonD); vec2 m=vec2(dot(d,r),dot(d,u))/uMoonR; float q=length(m); if(dot(d,uMoonD)>0.){ float cl=smoothstep(.25,.75,dot(c,vec3(.5,.4,.1))); vec4 t=texture2D(uMoon,m*.5*.94+.5); vec3 mc=t.rgb; c=mix(c,mc,(1.-smoothstep(.985,1.,q))*uMoonK*(1.-smoothstep(.34,.5,dot(c,vec3(.6,.3,.1)))*step(m.y,.35)*.93)); c+=vec3(1.,.16,.1)*exp(-max(q-1.,0.)*2.4)*.34*step(1.,q)*uMoonK; } }
 gl_FragColor=vec4(c,1.); }`}));wm.renderOrder=-900;wm.frustumCulled=!1;ua.add(wm);_1={};um=null;Sa=null,hf=null,b1=null,Lo=null,ac=null,fm=null,dm=null,pm=0,Do=0,pf={uMap:{value:null},uTime:_n.uTime,uTint:{value:Oe("#fff")},uFog:_n.uFog,uHype:{value:0}},Ri=1.55,lc=4.4;P1=[0,1,-7,Xi];vw=()=>as(256,256,(n,t)=>{n.clearRect(0,0,t,t),n.lineCap="round";let e=4,i=t/e;for(let[s,r,a]of[["rgba(20,18,34,.85)",7.5,1.2],["rgba(210,216,228,1)",4,0]]){n.strokeStyle=s,n.lineWidth=r;for(let o=-e;o<=e*2;o++)n.beginPath(),n.moveTo(o*i+a,0),n.lineTo(o*i+t+a,t),n.moveTo(o*i+a,0),n.lineTo(o*i-t+a,t),n.stroke()}},{repeat:1,aniso:8}),uf=new re({transparent:!0,depthWrite:!1,side:Xe,uniforms:{uMap:{value:null},uC:{value:Oe("#fff")}},vertexShader:"varying vec2 vUv; void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"uniform sampler2D uMap; uniform vec3 uC; varying vec2 vUv; void main(){vec4 t=texture2D(uMap,vUv); gl_FragColor=vec4(t.rgb*uC,t.a*.82);}"});bw=null;ff=!1,xi={get flipped(){return ff},env:Yi,flip(n){if(n=!!n,n===ff)return;ff=n,ym.value=n?-1:1,Yi.rotation.y=n?fe:0,Yi.position.z=n?sr:0,Yi.updateMatrixWorld(!0);let t=cn.dir.value;t.x=-t.x,t.z=-t.z},update(n){_n.uTime.value=(_n.uTime.value+n)%3600,pm=vn(pm,Do,7,n),Do=vn(Do,.06,.5,n),pf.uHype.value=pm},hype(n){Do=Math.max(Do,n),n===0&&(Do=0)}},of=7,qi=12,E1=3,Sw=G(),vm=class{constructor(){this.group=new xn,ln.add(this.group),this.tilt=new xn,this.tilt.position.set(0,ge.y,ze.z+.06),this.group.add(this.tilt),this.solid=new Zt(new qe,rc),this.solid.frustumCulled=!1,this.group.add(this.solid),this.far=new xn,this.far.position.z=sr,this.far.rotation.y=fe,ua.add(this.far),this.rimM=new Zt(new qe,rc),this.tilt.add(this.rimM);let t=as(1024,608,(s,r,a)=>{s.clearRect(0,0,r,a);let o=s.createLinearGradient(0,0,r,a);o.addColorStop(0,"rgba(225,240,255,.40)"),o.addColorStop(.5,"rgba(190,215,240,.20)"),o.addColorStop(1,"rgba(225,240,255,.34)"),s.fillStyle=o,s.fillRect(0,0,r,a),s.fillStyle="rgba(255,255,255,.22)";for(let[c,f]of[[150,110],[320,40],[720,150]])s.beginPath(),s.moveTo(c,a),s.lineTo(c+260,0),s.lineTo(c+260+f,0),s.lineTo(c+f,a),s.fill();s.strokeStyle="#fff",s.lineWidth=26,s.strokeRect(20,20,r-40,a-40);let l=r/ze.w;s.lineWidth=24,s.strokeRect(r/2-.295*l,a-.62*l,.59*l,.45*l)});this.glassU={uMap:{value:t},uA:{value:1},uHit:{value:0},uK:{value:Oe("#fff")}},this.glass=new Zt(new In(ze.w,ze.h),new re({transparent:!0,depthWrite:!1,side:Xe,uniforms:this.glassU,vertexShader:"varying vec2 vUv; varying vec3 vW; void main(){vUv=uv;vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:"uniform sampler2D uMap; uniform float uHit; uniform vec3 uK; varying vec2 vUv; varying vec3 vW; void main(){ vec4 t=texture2D(uMap,vUv); vec3 V=normalize(cameraPosition-vW); float f=pow(1.-abs(V.z),3.); float s=smoothstep(.07,.0,abs(fract(vUv.x*.9+vUv.y*.5+V.x*.8+V.y*.4)-.5)-.05); t.rgb=mix(t.rgb*uK,vec3(1.),uHit); t.a=clamp(t.a+f*.3+s*.14+uHit*.6,0.,1.); gl_FragColor=t; }"})),this.glass.position.set(0,ze.y0+ze.h/2,ze.z),this.glass.renderOrder=6,this.group.add(this.glass),this.p=[],this.o=[],this.rest=[];for(let s=0;s<of;s++)for(let r=0;r<qi;r++){let a=this.home(s,r);this.p.push(a.clone()),this.o.push(a.clone()),this.rest.push(a)}this.links=[];for(let s=0;s<of-1;s++)for(let r=0;r<qi;r++){let a=s*qi+r;for(let o of[0,1]){let l=(s+1)*qi+(r+(s%2?o:o-1)+qi)%qi;this.links.push([a,l,this.rest[a].distanceTo(this.rest[l])])}}this.nseg=this.links.length;let e=new qe;this.np=new Float32Array(this.nseg*4*3),this.nu=new Float32Array(this.nseg*4*2);let i=[];for(let s=0;s<this.nseg;s++){let r=s*4;i.push(r,r+1,r+2,r+1,r+3,r+2),this.nu.set([0,0,1,0,0,1,1,1],s*8)}e.setAttribute("position",new Ie(this.np,3)),e.setAttribute("uv",new Ie(this.nu,2)),e.setIndex(i),this.netU={uC:{value:Oe("#fff")},uS:{value:Oe("#99a")}},this.net=new Zt(e,new re({side:Xe,uniforms:this.netU,vertexShader:"varying vec2 vUv; void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"uniform vec3 uC,uS; varying vec2 vUv; void main(){ float tw=.5+.5*sin(vUv.y*34.+vUv.x*3.); gl_FragColor=vec4(mix(uS,uC,smoothstep(.1,.55,vUv.x))*(.86+.16*tw),1.); }"})),this.net.frustumCulled=!1,this.group.add(this.net);{let s=e.clone();this.np2=s.attributes.position.array;let r=this.net.clone();r.geometry=s;let a=new Zt(this.glass.geometry,this.glass.material.clone());a.material.uniforms.uMap.value=t,a.material.uniforms.uK=this.glassU.uK,a.position.copy(this.glass.position),a.renderOrder=5,this.solid2=new Zt(this.solid.geometry,rc),this.rim2=new Zt(this.rimM.geometry,rc),this.rim2.position.copy(this.tilt.position),this.solid2.frustumCulled=this.rim2.frustumCulled=!1,this.net2=r,this.far.add(r,a,this.solid2,this.rim2)}this.a=0,this.va=0,this.hang=0,this.vib=0,this.sw=null,this.broken=!1,this.awake=1,this.t=0,this.ball=G(9,9,9),this.draw()}home(t,e){let i=t/(of-1),s=ge.r*(1-.16*t)*(t>2?.92:1),r=[1,.9,.8,.7,.62,.57,.6][t]*ge.r,a=(e+(t%2?.5:0))/qi*fe*2;return G(Math.cos(a)*r,ge.y-.03-i*.43,Math.sin(a)*r)}paint(t){let e=new No,i=Oe(t.floor.key).lerp(Oe("#ffffff"),t.feat==="snow"?0:.08),s="#"+(t.feat==="snow"?Oe("#2f5fa8"):i).getHexString(),r="#6b7078",a=-2.35;e.cyl([0,0,a],[0,2.75,a],.11,.1,{n:14,col:r}),e.cyl([0,0,a],[0,.06,a],.28,.28,{n:16,col:"#3a3e48"});for(let E=0;E<6;E++){let _=E/6*fe*2;e.cyl([Math.cos(_)*.22,.06,a+Math.sin(_)*.22],[Math.cos(_)*.22,.1,a+Math.sin(_)*.22],.025,.025,{n:6,col:"#9aa"})}e.box(-.19,.12,a-.19,.19,1.95,a+.19,{col:s,colB:Oe(s).multiplyScalar(.7).getHexString().padStart(6,"0").replace(/^/,"#")});let o=[0,2.75,a],l=[[0,3.05,a+.12],[0,3.28,a+.42],[0,3.42,a+.9],[0,3.45,ze.z-.22]];for(let E of l)e.cyl(o,E,.1,.1,{n:12,col:r,cap:0}),o=E;for(let E of[-1,1])e.cyl([0,2.45,a+.05],[E*.5,3.12,ze.z-.1],.035,.035,{n:7,col:r}),e.cyl([0,3.45,a+1],[E*.62,3.75,ze.z-.1],.035,.035,{n:7,col:r});e.box(-.3,3.2,ze.z-.24,.3,3.62,ze.z-.1,{col:"#4a4e58",bot:1});let c=ze.w/2,f=ze.y0,u=ze.y0+ze.h,h=ze.z,d=.035;for(let[E,_,v,M]of[[-c-d,f-d,c+d,f+.02],[-c-d,u-.02,c+d,u+d],[-c-d,f,-c+.02,u],[c-.02,f,c+d,u]])e.box(E,_,h-.05,v,M,h+.025,{col:"#d6dae2",bot:1});e.box(-c-.05,f-.06,h-.06,c+.05,f+.03,h+.045,{col:s,bot:1});for(let E of[-1,1])e.box(E*c-.05,f-.06,h-.06,E*c+.05,f+.36,h+.045,{col:s,bot:1});this.solid.geometry.dispose(),this.solid.geometry=this.solid2.geometry=e.build();let g=new No,x="#ff5a1a",m=0,p=-(ze.z+.06),y=28,S=8,T=.0135;for(let E=0;E<y;E++){let _=E/y*fe*2,v=(E+1)/y*fe*2;g.cyl([Math.cos(_)*(ge.r+T),m,p+Math.sin(_)*(ge.r+T)],[Math.cos(v)*(ge.r+T),m,p+Math.sin(v)*(ge.r+T)],T,T,{n:S,col:x,cap:0,em:.12})}for(let E=0;E<12;E++){let _=E/12*fe*2;g.cyl([Math.cos(_)*ge.r,-.012,p+Math.sin(_)*ge.r],[Math.cos(_)*ge.r,-.034,p+Math.sin(_)*ge.r],.007,.007,{n:4,col:x})}g.box(-.16,-.045,-.05,.16,.012,.12,{col:x,bot:1}),g.box(-.12,-.16,-.05,.12,-.02,-.01,{col:"#d8480f",bot:1});for(let E of[-1,1])g.cyl([E*.1,-.01,.08],[E*.19,0,p-.13],.012,.012,{n:5,col:x}),g.cyl([E*.08,-.13,0],[E*.12,-.02,.14],.011,.011,{n:5,col:x});this.rimM.geometry.dispose(),this.rimM.geometry=this.rim2.geometry=g.build(),this.rimM.frustumCulled=!1,this.netU.uC.value.set("#ffffff").multiply(_n.uSun.value),this.netU.uS.value.set("#c8c8d8").multiply(_n.uShade.value).lerp(this.netU.uC.value,.2),this.glassU.uK.value.set("#ffffff").lerp(_n.uSun.value,.6).multiplyScalar(t.night>.9?.8:1)}get visible(){return this.group.visible}set visible(t){this.group.visible=t}swish(t=1){this.sw={t:0,k:t,y:ge.y+.1},this.awake=2.4}clang(t=1){this.va+=3.2*t,this.vib=Math.max(this.vib,t),this.glassU.uHit.value=.5*t,this.awake=2;for(let e of this.o)e.x+=(Math.random()-.5)*.02*t,e.z+=(Math.random()-.5)*.02*t}hangY(t){this.hang=t,this.awake=2}shatter(){this.broken=!0,this.glass.visible=!1,this.va+=9,this.awake=3}reset(){this.broken=!1,this.glass.visible=!0,this.hang=0,this.vib=0,this.a=this.va=0,this.sw=null,this.rest.forEach((t,e)=>{this.p[e].copy(t),this.o[e].copy(t)}),this.awake=1}update(t,e){t=Math.min(t,.034),this.t+=t,this.glassU.uHit.value*=Math.exp(-9*t),this.vib*=Math.exp(-5*t);let i=this.hang*.34;this.va+=((i-this.a)*420-this.va*9)*t,this.a=Pt(this.a+this.va*t,-.2,.62),this.tilt.rotation.x=this.a,this.group.position.y=0;let s=Math.sin(this.t*74)*this.vib*.012;if(this.glass.position.z=ze.z+s,this.solid.position.set(Math.sin(this.t*61)*this.vib*.006,s*.5,s*.6),e&&e.distanceToSquared(this.p[0])<1.2&&(this.awake=Math.max(this.awake,1.2)),this.awake-=t,this.awake>0&&t>0){let r=t/E1;for(let a=0;a<E1;a++)this.step(r,e)}this.draw()}step(t,e){let{p:i,o:s,rest:r}=this,a=ze.z+.06,o=Math.cos(this.a),l=Math.sin(this.a),c=null,f=.13;if(this.sw){let u=this.sw;if(u.t+=t,u.y-=t*3.4,u.y>ge.y-.62)c=this.ball.set(0,u.y,0),f=.15+.03*u.k;else{for(let h=qi*3;h<i.length;h++){let d=(h/qi|0)/of;s[h].y-=.034*u.k*d,s[h].x-=i[h].x*.05*u.k,s[h].z-=i[h].z*.05*u.k}this.sw=null}}else e&&Math.hypot(e.x,e.z)<.22&&e.y<ge.y+.1&&e.y>ge.y-.7&&(c=e,f=.135);for(let u=0;u<i.length;u++){let h=r[u],d=h.z-a,g=h.y-ge.y,x=ge.y+g*o-d*l*.9,m=a+d*o+g*l*.2;if(u<qi){i[u].set(h.x,ge.y-.03-d*l,m),s[u].copy(i[u]);continue}let p=i[u],y=s[u],S=p.x,T=p.y,E=p.z,_=.985;if(p.x+=(S-y.x)*_+(h.x-S)*26*t*t,p.y+=(T-y.y)*_-9.8*t*t*.55+(x-T)*34*t*t,p.z+=(E-y.z)*_+(m-E)*26*t*t,y.set(S,T,E),c){let v=p.x-c.x,M=p.y-c.y,C=p.z-c.z,R=Math.hypot(v,M,C);if(R<f&&R>1e-4){let I=f/R;p.set(c.x+v*I,c.y+M*I-t*.8,c.z+C*I)}}}for(let u=0;u<4;u++)for(let[h,d,g]of this.links){let x=i[h],m=i[d],p=m.x-x.x,y=m.y-x.y,S=m.z-x.z,T=Math.hypot(p,y,S)||1e-5;if(T<g*.8)continue;let E=(T-g)/T*(h<qi?1:.5);h>=qi&&(x.x+=p*E,x.y+=y*E,x.z+=S*E),m.x-=p*E,m.y-=y*E,m.z-=S*E}}draw(){let t=gn.position;this.ribbon(t,this.np,this.p,.0075),this.net.geometry.attributes.position.needsUpdate=!0,this.far.parent.visible&&(this.ribbon(Sw.set(-t.x,t.y,sr-t.z),this.np2,this.rest,.0095),this.net2.geometry.attributes.position.needsUpdate=!0)}ribbon(t,e,i,s){let r=0;for(let[a,o]of this.links){let l=i[a],c=i[o],f=c.x-l.x,u=c.y-l.y,h=c.z-l.z,d=t.x-l.x,g=t.y-l.y,x=t.z-l.z,m=u*x-h*g,p=h*d-f*x,y=f*g-u*d,S=s/(Math.hypot(m,p,y)||1);m*=S,p*=S,y*=S,e[r++]=l.x-m,e[r++]=l.y-p,e[r++]=l.z-y,e[r++]=l.x+m,e[r++]=l.y+p,e[r++]=l.z+y,e[r++]=c.x-m,e[r++]=c.y-p,e[r++]=c.z-y,e[r++]=c.x+m,e[r++]=c.y+p,e[r++]=c.z+y}}},he=new vm});function Te(n,t,e={}){let i=D1[n]||D1.spark,s=U1[n]||U1.spark,r=e.n??14,a=Fn(e.col||s[0]),o=Fn(e.col2||(e.col?i.sh===2||i.sh===6?a.clone().multiplyScalar(i.dark?2:.66):"#ffffff":s[1])),l=e.spd??i.spd,c=e.dir&&(e.dir.isVector3?e.dir:G(...e.dir)),f=e.spread??.8;for(let u=0;u<r;u++){let h=Le.i=(Le.i+1)%Ci,d=h*3;ri.set(He(-1,1),He(-1,1),He(-1,1)).normalize(),i.flat&&!c&&(ri.y=Math.abs(ri.y)*.25,ri.normalize()),c&&ri.multiplyScalar(f).add(jn.copy(c).normalize()).normalize();let g=l*He(.35,1.15),x=e.r||0;Le.x[d]=t.x+ri.x*He(x),Le.x[d+1]=Math.max(.02,t.y+ri.y*He(x)),Le.x[d+2]=t.z+ri.z*He(x),Le.v[d]=ri.x*g,Le.v[d+1]=ri.y*g,Le.v[d+2]=ri.z*g,Le.K[h]=i,Le.L[h]=(e.life??i.life)*He(.65,1.2),Le.l[h]=Le.L[h],Le.s[h]=(e.size??i.size)*He(.55,1.25),Le.r[h]=He(6.28),Le.w[h]=(i.spin||0)*He(-1,1),Le.g[h]=e.grav??i.grav;let m=He()<.35&&i.sh!==2&&i.sh!==6;Le.c.set(m?[o.r,o.g,o.b,a.r,a.g,a.b]:[a.r,a.g,a.b,o.r,o.g,o.b],h*6)}}function Tw(n){let t=0;for(let e=0;e<Ci;e++){if(Le.l[e]<=0||(Le.l[e]-=n,Le.l[e]<=0))continue;let i=Le.K[e],s=e*3,r=Le.x,a=Le.v,o=Math.exp(-i.drag*n);a[s]*=o,a[s+1]=a[s+1]*o-Le.g[e]*n,a[s+2]*=o,r[s]+=a[s]*n,r[s+1]+=a[s+1]*n,r[s+2]+=a[s+2]*n,i.bounce&&r[s+1]<.04&&(r[s+1]=.04,a[s+1]*=-.35,a[s]*=.6,a[s+2]*=.6,Le.w[e]*=.5),Le.r[e]+=Le.w[e]*n;let l=1-Le.l[e]/Le.L[e],c=Le.s[e]*(i.grow?.55+i.grow*(1-(1-l)**2.4):i.sh===1?1:1-l*.45)*(i.flick?.75+.25*Math.sin(or.value*30+e):1);Pi.iP.array.set([r[s],r[s+1],r[s+2],c],t*4),Pi.iV.array.set([a[s],a[s+1],a[s+2],i.st||0],t*4);let f=Le.c,u=e*6;Pi.iA.array.set([f[u],f[u+1],f[u+2]],t*3),Pi.iB.array.set([f[u+3],f[u+4],f[u+5]],t*3),Pi.iF.array.set([i.sh,l,e*.377%1,Le.r[e]],t*4),t++}if(Oo.instanceCount=t,pc.visible=t>0,t)for(let e in Pi)Pi[e].clearUpdateRanges(),Pi[e].addUpdateRange(0,t*Pi[e].itemSize),Pi[e].needsUpdate=!0}function Xn(n,{col:t="#ffffff",r:e=2,life:i=.5,axis:s="y",width:r=.13}={}){let a=Rm.get(i),o=a.m;o.position.copy(n),s==="y"?(o.rotation.set(-rr/2,0,0),o.position.y=Math.max(.03,n.y)):s==="cam"?o.quaternion.copy(gn.quaternion):o.quaternion.setFromUnitVectors(ri.set(0,0,1),(s.isVector3?jn.copy(s):jn.set(...s)).normalize()),o.scale.setScalar(e),o.material.uniforms.uC.value.copy(Fn(t)),o.material.uniforms.uW.value=r}function Vr(n,{r:t=1.8,col:e="#ffb04a",life:i=3.4}={}){let s=Cm.get(i);s.m.position.set(n.x,.016,n.z),s.m.rotation.set(-rr/2,0,He(6.28)),s.m.scale.setScalar(t),s.m.material.uniforms.uC.value.copy(Fn(e))}function Bo(n,{col:t="#ffd24a",r:e=.8,h:i=9,life:s=.8}={}){let r=Pm.get(s);r.r=e,r.h=i,r.m.position.copy(n),r.m.material.uniforms.uC.value.copy(Fn(t)),r.m.scale.set(.01,i,.01)}function cr(n,t,{col:e="#ffe935",w:i=.1,life:s=.28,jag:r=.16,branch:a=.5}={}){Aa.length>9&&Aa.shift(),Aa.push({a:n.clone(),b:t.clone(),c:Fn(e).clone(),w:i,L:s,t:0,jag:r,br:a,next:0,P:[]})}function N1(n,t,e,i){let s=[n.clone(),t.clone()],r=n.distanceTo(t)*e;for(let a=0;a<i;a++){let o=[s[0]];for(let l=1;l<s.length;l++){let c=s[l-1].clone().lerp(s[l],He(.38,.62));c.x+=He(-r,r),c.y+=He(-r,r)*.7,c.z+=He(-r,r),o.push(c,s[l])}s=o,r*=.54}return s}function Ew(n){let t=0,e=gn.position;for(let i of Aa){if(i.t+=n,i.t>=i.next){i.next=i.t+.045;let r=N1(i.a,i.b,i.jag,4);i.P=[[r,1]];for(let a=2;a<r.length-1;a++)if(He()<i.br*.3){let o=i.b.clone().sub(i.a).multiplyScalar(He(.12,.3));o.add(G(He(-1,1),He(-1,1),He(-1,1)).multiplyScalar(o.length()*.9)),i.P.push([N1(r[a],r[a].clone().add(o),.2,3),.45])}}let s=i.t<.05?1:Math.max(0,1-i.t/i.L)**.6;for(let[r,a]of i.P)for(let o=1;o<r.length&&t<mc;o++){let l=r[o-1],c=r[o],f=i.w*2.6*a*(a<1?1-o/r.length*.8:1);ri.copy(c).sub(l),jn.copy(e).sub(l).cross(ri).normalize().multiplyScalar(f),z1.set([l.x-jn.x,l.y-jn.y,l.z-jn.z,l.x+jn.x,l.y+jn.y,l.z+jn.z,c.x-jn.x,c.y-jn.y,c.z-jn.z,c.x+jn.x,c.y+jn.y,c.z+jn.z],t*12),k1.set([-1,0,s,1,0,s,-1,1,s,1,1,s],t*12);for(let u=0;u<4;u++)H1.set([i.c.r,i.c.g,i.c.b],t*12+u*3);t++}}if(Aa=Aa.filter(i=>i.t<i.L),Ea.setDrawRange(0,t*6),zo.visible=t>0,t)for(let i of["position","aU","aC"])Ea.attributes[i].needsUpdate=!0}function Aw(n,t,e,i,s){let r=[n,t,e,i,s].join("|"),a=Ta.get(r);if(a)return Ta.delete(r),Ta.set(r,a),a;let o=n.length>9?150:210,l=`${o}px ${t==="reggae"?'"Reggae One","Dela Gothic One"':'"Dela Gothic One"'}, sans-serif`,c=document.createElement("canvas").getContext("2d");c.font=l;let f=c.measureText(n).width,u=o*.3,h=Math.ceil(f+u*2+o*.2),d=Math.ceil(o*1.12+u*2),g=as(h,d,x=>{if(x.font=l,x.textBaseline="middle",x.lineJoin="round",x.translate(u+o*.1,d/2),x.transform(1,0,-.17,1,0,0),s){x.fillStyle=e,x.fillText(n,0,0);return}let m=o/210;x.fillStyle=x.strokeStyle=i,x.lineWidth=50*m,x.strokeText(n,0,0);for(let T=1;T<9;T++)x.lineWidth=34*m,x.strokeText(n,T*1.7*m,T*2.1*m);x.strokeStyle="#ffffff",x.lineWidth=25*m,x.strokeText(n,0,0),x.strokeStyle=i,x.lineWidth=7*m,x.strokeText(n,0,0);let p=Fn(e),y=T=>"#"+T.getHexString(),S=x.createLinearGradient(0,-o*.5,0,o*.5);S.addColorStop(0,y(p.clone().lerp(new Vt("#fff"),.55))),S.addColorStop(.42,y(p)),S.addColorStop(.43,y(p.clone().multiplyScalar(.93))),S.addColorStop(1,y(p.clone().multiplyScalar(.72))),x.fillStyle=S,x.fillText(n,0,0)});if(g.premultiplyAlpha=!0,a={t:g,w:h,h:d},Ta.set(r,a),Ta.size>30){let[x,m]=Ta.entries().next().value;ar.some(p=>p.e===m)||(m.t.dispose(),Ta.delete(x))}return a}function Je(n,{font:t="dela",size:e=.8,x:i=0,y:s=0,rot:r=-.08,col:a="#ffffff",stroke:o="#12060c",dur:l=.9,anim:c="slam",delay:f=0,plain:u=!1,maxH:h=.3,free:d=!1}={}){let g=Aw(n,t,a,o,u),x=new Zt(Rw,new re({...Hr,depthTest:!1,uniforms:{uM:{value:g.t},uA:{value:0},uSm:{value:new de},uW:{value:1},uH:{value:0}},vertexShader:"varying vec2 vUv; void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"uniform sampler2D uM; uniform float uA,uW,uH; uniform vec2 uSm; varying vec2 vUv; vec4 s(vec2 u){return (u.x<0.||u.x>1.||u.y<0.||u.y>1.)?vec4(0.):texture2D(uM,u);} void main(){ vec4 t; if(dot(uSm,uSm)>1e-6){ t=vec4(0.); for(int i=0;i<7;i++) t+=s(vUv+uSm*(float(i)/6.-.5)); t/=7.; t=clamp(t*1.5,0.,1.); } else t=s(vUv); if(uW<1.) t*=step(vUv.x+(vUv.y-.5)*.12,uW); t.rgb=mix(t.rgb,vec3(t.a),uH); gl_FragColor=t*uA; }"}));!d&&wn>1&&s<-.2&&(s=-.72,h=Math.min(h,.17)),!d&&wn>1&&s>.2&&s<.5&&(s=.44,h=Math.min(h,.17)),x.visible=!1,x.frustumCulled=!1,x.renderOrder=100+ar.length,Gl.add(x),ar.push({m:x,e:g,t:-f,dur:l,x:i,y:s,rot:r,anim:c,size:e,maxH:h,free:d,sx:He(-1,1),sd:i<0?-1:1})}function ai(n,{col:t="#ffffff",side:e=1,stroke:i="#12060c",size:s=.3,dur:r=.75,y:a=.22,delay:o=0}={}){let l=[...n],c=Math.min(wn,1),f=Math.min(s*2*c,1.3/l.length);l.forEach((u,h)=>Je(u,{font:"reggae",size:f*(h?1:1.2)/2/wn,x:e*(1-(f*.5+h%2*f*.22)/wn),y:a+((l.length-1)/2-h)*f*.82,rot:e*-.14+He(-.18,.18),col:t,stroke:i,dur:r+h*.03,delay:o+h*.035,anim:"zoom",maxH:1,free:!0}))}function Pw(n){for(let t of ar){t.t+=n;let e=t.t,i=t.m,s=i.material.uniforms;if(e<0)continue;i.visible=!0;let r=Math.min(t.size,1)*2*wn,a=r*t.e.h/t.e.w,o=t.maxH*2;a>o&&(r*=o/a,a=o);let l=t.x*wn;if(!t.free){let p=Math.abs(Math.cos(t.rot))*r+Math.abs(Math.sin(t.rot))*a,y=2*wn*.99;p>y&&(r*=y/p,a*=y/p);let S=Math.max(0,wn-Math.min(p,y)/2);l=Pt(l,-S,S)}let c=1,f=0,u=0,h=t.rot,d=1,g=0,x=0,m=t.dur-e;if(t.anim==="slam"){let p=Pt(e/.09);if(c=ut(3.1,1,p*p),d=Pt(e/.035),p>=1){let y=e-.09;c=1-.03*Math.min(1,y/t.dur)+Math.exp(-y*22)*.1*Math.cos(y*90),f=Math.exp(-y*14)*.03*Math.sin(y*130),u=Math.exp(-y*14)*.03*Math.cos(y*110),x=y<.04?1:0}if(m<.1){let y=1-Pt(m/.1);c*=1+y*1.1,d=1-y,g=y*.12}}else if(t.anim==="slide"){let p=Pt(e/.14),y=(1-p)**3;if(f=-t.sd*y*wn*2.4,g=y*.5,x=p<.5?1:0,m<.12){let S=1-Pt(m/.12);f+=t.sd*S*S*wn*2.6,g=S*.5}}else if(t.anim==="zoom"){let p=Pt(e/.13);if(c=.25+.75*Cw(p),h+=(1-p)*.5*t.sx,d=Pt(e/.03),f=Math.sin(e*71+t.sx*9)*.006,u=Math.cos(e*83+t.sx*5)*.006,x=e<.04?1:0,m<.1){let y=1-Pt(m/.1);c*=1+y*.5,d=1-y}}else s.uW.value=Pt(e/Math.min(.35,t.dur*.4))*1.12,d=Pt(m/.1);i.position.set(l+f,t.y+u,0),i.rotation.z=h,i.scale.set(r*c,a*c,1),s.uA.value=d,s.uSm.value.set(g,0),s.uH.value=x,e>=t.dur&&(Gl.remove(i),i.material.dispose(),t.dead=1)}ar.some(t=>t.dead)&&(ar=ar.filter(t=>!t.dead))}function Iw(){ar.forEach(n=>{Gl.remove(n.m),n.m.material.dispose()}),ar=[]}function V1(n,t=n){or.value=(or.value+t)%1200,Tw(n),Rm.step(t),Cm.step(n),Pm.step(t,(e,i)=>{let s=1-(1-Pt(i*6))**3,r=e.r*(.25+.75*s+.04*Math.sin(e.t*50))*(1-on(.6,1,i)*.8);e.m.scale.set(r,e.h*s+.01,r)}),Ew(t),Pw(t),oi.update()}function ko(){Le.l.fill(0),pc.visible=!1,Rm.clear(),Cm.clear(),Pm.clear(),Aa=[],zo.visible=!1,Iw()}var rr,or,He,Fn,dc,Hr,ri,jn,ww,F1,L1,Em,ht,lr,Ci,D1,U1,Le,Oo,Pi,pc,fc,O1,Rm,Cm,B1,Pm,mc,z1,k1,H1,Ea,zo,Aa,Ta,ar,Rw,Cw,vf,xf,Am,oi,Ho=zn(()=>{zl();os();To();ba();Fo();rr=Math.PI,or={value:0},He=(n=1,t)=>t===void 0?Math.random()*n:n+Math.random()*(t-n),Fn=n=>n?.isColor?n:new Vt(n),dc="float h1(float n){return fract(sin(n*12.9898)*43758.5453);} float h2(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);} float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);} float fbm(vec2 p){return ns(p)*.55+ns(p*2.1+7.)*.28+ns(p*4.3+3.)*.17;}",Hr={transparent:!0,depthWrite:!1,blending:Gh,blendEquation:Ks,blendSrc:Al,blendDst:lo,blendSrcAlpha:Al,blendDstAlpha:lo,side:Xe},ri=G(),jn=G(),ww=G(),F1=G(),L1=new Pn,Em=class{constructor(){this.pos=G(0,Jn,5),this.spin=G(),this.scale=1,this.squash=0,this.group=new xn,ln.add(this.group),this._vis=!0,this.u={uL:cn.dir,uSh:cn.shade,uAmb:cn.amb,uRim:cn.rim,uG:{value:new Vt("#fff")},uK:{value:0},uT:or};let t=new aa(Jn,40,28);this.mesh=new Zt(t,new re({uniforms:this.u,vertexShader:"varying vec3 vO,vN,vW; void main(){vO=normalize(position);vN=normalize(mat3(modelMatrix)*normal);vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:`uniform vec3 uL,uSh,uAmb,uRim,uG; uniform float uK,uT; varying vec3 vO,vN,vW; float h3(vec3 p){return fract(sin(dot(p,vec3(127.1,311.7,74.7)))*43758.5453);}
vec2 peb(vec3 p){vec3 i=floor(p),f=fract(p);float a=9.,b=9.;for(int x=-1;x<=1;x++)for(int y=-1;y<=1;y++)for(int z=-1;z<=1;z++){vec3 g=vec3(x,y,z);vec3 o=vec3(h3(i+g),h3(i+g+5.3),h3(i+g+9.1));float d=length(g+o*.8-f);if(d<a){b=a;a=d;}else if(d<b)b=d;}return vec2(a,b-a);}
void main(){ vec3 n=normalize(vO),N=normalize(vN),Vw=normalize(cameraPosition-vW); float D=length(cameraPosition-vW); float s=min(min(abs(n.x),abs(n.y)),abs(abs(n.x)-.70)*.9); float w=.026+D*.0012; float seam=1.-smoothstep(w,w+.012+D*.0012,s); float edge=1.-smoothstep(w+.01,w+.06,s);
 float bump=0.; if(D<5.){vec2 p=peb(n*24.);bump=smoothstep(.0,.35,p.y)*smoothstep(5.,2.5,D);} vec3 c=mix(vec3(.90,.42,.13),vec3(.80,.32,.08),.5+.25*sin(n.x*5.+n.y*7.)); c*=mix(1.,.72+.36*bump,smoothstep(5.,2.5,D)); c*=1.-.28*edge; c=mix(c,vec3(.10,.06,.07),seam);
 float d=dot(N,uL); float l=smoothstep(-.06,.16,d); vec3 o=mix(c*uSh*(.85+.2*N.y),c*uAmb,l); vec3 H=normalize(uL+Vw); float sp=pow(max(dot(N,H),0.),34.)*(.35+.65*bump)*(1.-seam); o+=uAmb*sp*.42*l; float f=1.-max(dot(N,Vw),0.); o=mix(o,uRim,smoothstep(.62,.86,f)*smoothstep(-.1,.4,d)*.6);
 float pl=.8+.2*sin(uT*40.); o=mix(o,uG,uK*(.30+.70*smoothstep(.15,.85,f))*pl); o+=vec3(1.)*uK*.35*pow(max(dot(N,Vw),0.),5.); gl_FragColor=vec4(o,1.); }`})),this.out=new Zt(t,new re({side:en,uniforms:{uG:this.u.uG,uK:this.u.uK},vertexShader:"void main(){vec4 w=modelMatrix*vec4(position,1.);float d=length(cameraPosition-w.xyz);w.xyz+=normalize(mat3(modelMatrix)*normal)*clamp(d*.0021,.0025,.02);gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:"uniform vec3 uG; uniform float uK; void main(){gl_FragColor=vec4(mix(vec3(.13,.05,.05),uG,uK),1.);}"})),this.group.add(this.mesh,this.out),this.halo=new Zt(new In(1,1),new re({...Hr,uniforms:{uG:this.u.uG,uK:this.u.uK,uT:or},vertexShader:"varying vec2 vUv; void main(){vUv=uv;vec4 v=viewMatrix*vec4(modelMatrix[3].xyz,1.);v.xy+=position.xy*1.25;gl_Position=projectionMatrix*v;}",fragmentShader:`uniform vec3 uG; uniform float uK,uT; varying vec2 vUv; ${dc} void main(){vec2 p=(vUv-.5)*2.;float r=length(p),a=atan(p.y,p.x);float n=fbm(vec2(a*2.2+uT*2.,r*3.-uT*5.));float g=pow(max(1.-r,0.),2.4)*1.1+smoothstep(.75,.2,r)*step(.5,n+(.55-r)*.7)*.35;float s=pow(max(1.-abs(p.x*1.2),0.),12.)*max(1.-abs(p.y)*18.,0.)+pow(max(1.-abs(p.y*1.2),0.),12.)*max(1.-abs(p.x)*18.,0.);g=(g+s*.6)*uK;gl_FragColor=vec4(mix(uG,vec3(1.),clamp(g*.45,0.,1.))*g,0.);}`})),this.halo.renderOrder=7,this.group.add(this.halo),this.shadow=new Zt(new In(1,1),new re({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4,uniforms:{uA:{value:.4}},vertexShader:"varying vec2 vUv; void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"uniform float uA; varying vec2 vUv; void main(){float r=length(vUv-.5)*2.;gl_FragColor=vec4(.07,.03,.16,uA*(1.-smoothstep(.72,1.,r)));}"})),this.shadow.rotation.x=-rr/2,this.shadow.renderOrder=0,ln.add(this.shadow),this.k=0,this.kTo=0,this.noShadow=!1}setGlow(t,e=1){t&&this.u.uG.value.copy(Fn(t)),this.kTo=t?e:0}set visible(t){this._vis=t,this.group.visible=t,t||(this.shadow.visible=!1)}get visible(){return this._vis}update(t){let e=this.spin,i=e.length();i>.001&&t>0&&(L1.setFromAxisAngle(ri.copy(e).multiplyScalar(1/i),i*t),this.mesh.quaternion.premultiply(L1)),this.k+=(this.kTo-this.k)*(1-Math.exp(-14*Math.max(t,.004))),this.u.uK.value=this.k<.01?0:this.k,this.halo.visible=this.k>.01,this.squash*=Math.exp(-16*t),this.group.position.copy(this.pos),this.group.scale.set(this.scale*(1+this.squash*.16),this.scale*(1-this.squash*.26),this.scale*(1+this.squash*.16));let s=cn.dir.value,r=Math.max(this.pos.y-Jn,0);this.shadow.visible=this._vis&&!this.noShadow&&r<9,this.shadow.position.set(this.pos.x-s.x/s.y*this.pos.y,.013,this.pos.z-s.z/s.y*this.pos.y);let a=Jn*2.1*this.scale*(1+r*.05);this.shadow.scale.set(a*1.12,a,1),this.shadow.material.uniforms.uA.value=.5/(1+r*.28)}},ht=new Em,lr=class{constructor({color:t="#ffffff",color2:e=null,width:i=.16,n:s=26,add:r=!0,spiral:a=0,life:o=0}={}){this.n=s,this.w=i,this.on=!1,this.pts=[],this.life=o,this.strands=a?3:1,this.sp=a,this.a=0,this.t=0;let l=s*this.strands,c=new qe;this.p=new Float32Array(l*6),this.uv=new Float32Array(l*6);let f=[];for(let u=0;u<this.strands;u++)for(let h=0;h<s;h++){let d=(u*s+h)*2;this.uv.set([h/(s-1),0,u,h/(s-1),1,u],d*3),h<s-1&&f.push(d,d+1,d+2,d+1,d+3,d+2)}c.setAttribute("position",new Ie(this.p,3)),c.setAttribute("aU",new Ie(this.uv,3)),c.setIndex(f),this.u={uA:{value:Fn(t).clone()},uB:{value:Fn(e||t).clone()},uK:{value:0},uAdd:{value:r?1:0},uT:or,uLen:{value:1}},this.mesh=new Zt(c,new re({...Hr,uniforms:this.u,vertexShader:"attribute vec3 aU; varying vec3 vU; void main(){vU=aU;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",fragmentShader:`uniform vec3 uA,uB; uniform float uK,uAdd,uT,uLen; varying vec3 vU; ${dc} void main(){ float t=vU.x,y=abs(vU.y-.5)*2.; if(vU.z>.5){ float a=(1.-y)*pow(max(1.-t,0.),1.2)*uK*1.6; a=clamp(a,0.,1.); gl_FragColor=vec4(mix(uB,vec3(1.),a*.6)*a,a*(1.-uAdd)); return; }
 float n=fbm(vec2(t*uLen*2.6-uT*5.,vU.y*3.+floor(uT*18.)*3.1)); float ed=smoothstep(1.,.55,y+t*.55*(.4+n)); float body=ed*step(t*1.05-.12,n*.75+.38*(1.-t)); float core=smoothstep(.55*(1.-t)+.001,.0,y)*(1.-t); vec3 c=mix(uB,uA,clamp((1.-t)*1.3-y*.4,0.,1.)); c=mix(c,vec3(1.),core*.85); float a=clamp(body*(.92-t*.5)+core,0.,1.)*uK; gl_FragColor=vec4(c*a,a*(1.-uAdd*.75)); }`})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=7,this.mesh.visible=!1,ln.add(this.mesh)}set({color:t,color2:e,width:i}={}){return t&&(this.u.uA.value.copy(Fn(t)),this.u.uB.value.copy(Fn(e||t))),i&&(this.w=i),this}push(t){let e=this.pts[0];if(e&&e.distanceToSquared(t)<9e-4){e.copy(t);return}let i=this.pts.length>=this.n?this.pts.pop():G();i.copy(t),i.t=0,this.pts.unshift(i)}clear(){this.pts.length=0,this.a=0,this.mesh.visible=!1}update(t){this.t+=t,this.a=Pt(this.a+(this.on?12:-4.5)*Math.max(t,.002));let e=this.pts;if(this.life)for(;e.length>2&&(e[e.length-1].t+=t)>this.life;)e.pop();!this.on&&this.a<=0&&(e.length=0);let i=e.length;if(i<2||this.a<=0){this.mesh.visible=!1;return}this.mesh.visible=!0,this.u.uK.value=this.a;let s=0;for(let c=1;c<i;c++)s+=e[c].distanceTo(e[c-1]);this.u.uLen.value=s;let r=gn.position,a=this.n,o=this.t*26,l=0;for(let c=0;c<a;c++){let f=c/(a-1)*(i-1),u=Math.min(Math.floor(f),i-2),h=u+1,d=ri.copy(e[u]).lerp(e[h],f-u),g=jn.copy(e[h]).sub(e[u]);g.lengthSq()<1e-8&&g.set(0,1,0),g.normalize();let x=ww.copy(r).sub(d).cross(g).normalize(),m=c/(a-1),p=this.w*(1-m*.8)*(c===0?.55:1);if(this._put(c,d,x,p),this.strands>1){let y=x.x,S=x.y,T=x.z,E=g.y*T-g.z*S,_=g.z*y-g.x*T,v=g.x*S-g.y*y;l+=c?s/(a-1):0;let M=this.w*this.sp*(.75+m*1.5);for(let C=0;C<2;C++){let R=o-l*5.5+C*rr,I=Math.cos(R)*M,N=Math.sin(R)*M;this._put(a*(C+1)+c,F1.set(d.x+y*I+E*N,d.y+S*I+_*N,d.z+T*I+v*N),x,this.w*.13*(1-m))}}}this.mesh.geometry.attributes.position.needsUpdate=!0}_put(t,e,i,s){this.p.set([e.x-i.x*s,e.y-i.y*s,e.z-i.z*s,e.x+i.x*s,e.y+i.y*s,e.z+i.z*s],t*6)}dispose(){ln.remove(this.mesh),this.mesh.geometry.dispose(),this.mesh.material.dispose()}},Ci=720,D1={spark:{sh:1,size:.05,life:.45,grav:7,drag:2.2,st:.055,spd:8},smoke:{sh:2,size:.42,life:.8,grav:-.5,drag:4.2,spd:3,grow:1.5,spin:1},dust:{sh:2,size:.26,life:.5,grav:-.3,drag:5,spd:2.2,grow:1.6,flat:1,spin:1},shard:{sh:3,size:.15,life:.6,grav:5,drag:1.4,spd:7,spin:9},ember:{sh:0,size:.07,life:1.1,grav:-2.2,drag:1.6,spd:2.6,flick:1},glint:{sh:4,size:.42,life:.32,grav:0,drag:5,spd:1.4,spin:1.4},snow:{sh:4,size:.12,life:1.1,grav:2,drag:2.4,spd:4,spin:3},petal:{sh:5,size:.11,life:1.6,grav:1.4,drag:2.2,spd:3.6,spin:6},shadow:{sh:2,size:.5,life:.7,grav:-1.6,drag:3.4,spd:2.4,grow:1.1,spin:2,dark:1},rock:{sh:6,size:.17,life:1.2,grav:12,drag:.4,spd:6,spin:7,bounce:1},glass:{sh:7,size:.17,life:1.5,grav:9,drag:.5,spd:5,spin:10,bounce:1}},U1={spark:["#ffd24a","#fff"],smoke:["#ffffff","#c9c2d8"],dust:["#f3e6d6","#b9a79c"],shard:["#ffffff","#ffe070"],ember:["#ff8a2a","#ffd060"],glint:["#ffffff","#ffffff"],snow:["#dff4ff","#8fd4ff"],petal:["#ffb7d0","#ff8fb4"],shadow:["#2a1050","#7a2cff"],rock:["#9a8f90","#4e4350"],glass:["#e8f8ff","#9fd8ff"]},Le={i:0,x:new Float32Array(Ci*3),v:new Float32Array(Ci*3),l:new Float32Array(Ci),L:new Float32Array(Ci),K:new Array(Ci),s:new Float32Array(Ci),r:new Float32Array(Ci),w:new Float32Array(Ci),g:new Float32Array(Ci),c:new Float32Array(Ci*6)},Oo=new Ar;{let n=new In(1,1);Oo.index=n.index,Oo.setAttribute("position",n.attributes.position),Oo.setAttribute("uv",n.attributes.uv)}Pi={};for(let[n,t]of[["iP",4],["iV",4],["iA",3],["iB",3],["iF",4]])Pi[n]=new Xs(new Float32Array(Ci*t),t),Pi[n].setUsage(op),Oo.setAttribute(n,Pi[n]);pc=new Zt(Oo,new re({...Hr,uniforms:{uT:or},vertexShader:"attribute vec4 iP,iV,iF; attribute vec3 iA,iB; varying vec2 vUv; varying vec3 vA,vB; varying vec4 vF; void main(){ vUv=uv; vA=iA; vB=iB; vF=iF; vec4 v=viewMatrix*vec4(iP.xyz,1.); vec2 q=position.xy; if(iV.w>0.){ vec3 vv=mat3(viewMatrix)*iV.xyz; float l=length(vv.xy); vec2 d=l>.001?vv.xy/l:vec2(0.,1.); q=d*q.y*(iP.w+l*iV.w)+vec2(-d.y,d.x)*q.x*iP.w; } else { float c=cos(iF.w),s=sin(iF.w); if(iF.x>2.5&&iF.x!=4.) q.x*=.25+.75*abs(cos(iF.w*1.7+iP.w*40.)); q=mat2(c,s,-s,c)*q*iP.w; } v.xy+=q; gl_Position=projectionMatrix*v; }",fragmentShader:`uniform float uT; varying vec2 vUv; varying vec3 vA,vB; varying vec4 vF; ${dc}
void main(){ vec2 p=(vUv-.5)*2.; float r=length(p),t=vF.y,sd=vF.z; int k=int(vF.x+.5); float a=0.; vec3 c=vA; float ad=0.;
 if(k==0){ a=pow(max(1.-r,0.),1.5); c=mix(vB,vec3(1.),smoothstep(.55,1.,a)); c=mix(vA,c,a); a*=(1.-t*t); ad=1.; }
 else if(k==1){ float w=max(1.-abs(p.x)*1.05,0.),h=smoothstep(-1.,.7,p.y)*smoothstep(1.,.85,p.y); a=w*h*(1.-t*t); c=mix(vA,vec3(1.),smoothstep(.45,1.,w*h)); a=clamp(a*1.6,0.,1.); ad=1.; }
 else if(k==2){ float n=fbm(p*1.35+sd*19.+vec2(0.,t*.8)),n2=fbm(p*2.8+sd*7.-t); float rr=r+(n-.5)*.75; a=smoothstep(.80,.66,rr)*smoothstep(t*1.15-.18,t*1.15+.03,n2*.75+.28*(1.-r)); float li=smoothstep(-.35,.45,p.y*.7+p.x*.35+(n2-.5)*1.5); c=mix(vB,vA,li); a*=.94; }
 else if(k==3){ float e=max(abs(p.x)*1.4+p.y*.55-.3,-p.y-.55); a=step(e,.15); c=mix(vA,vB,step(0.,p.x)); a*=1.-t*t*t; ad=.35; }
 else if(k==4){ float s=max(pow(max(1.-abs(p.x),0.),5.)*max(1.-abs(p.y)*13.,0.),pow(max(1.-abs(p.y),0.),5.)*max(1.-abs(p.x)*13.,0.)); a=s*1.6+pow(max(1.-r*1.7,0.),3.); a=clamp(a*(1.-t),0.,1.); c=mix(vA,vec3(1.),smoothstep(.3,.9,a)); ad=.9; }
 else if(k==5){ float e=length(p+vec2(0.,.15*p.x*p.x))+.35*abs(p.x)*step(0.,p.y); a=step(e,.8)*(1.-smoothstep(.8,1.,t)); c=mix(vA,vB,smoothstep(-.8,.8,p.y)); }
 else if(k==6){ float an=atan(p.y,p.x); float e=r*(1.+.22*sin(an*3.+sd*9.)+.12*sin(an*5.+sd*20.)); a=step(e,.74)*(1.-smoothstep(.85,1.,t)); c=mix(vB,vA,step(-.05,p.y*.8+p.x*.5+.25*sin(sd*30.))); c=mix(vec3(.08,.05,.09),c,step(e,.62)); }
 else { float e=max(abs(p.x)*1.5+p.y*.5-.35,-p.y-.6); a=step(e,.12)*(.42+.58*step(-.06,e)); c=mix(vA,vec3(1.),step(.4,fract(p.x*.7+p.y+vF.w*.4))); a*=1.-smoothstep(.75,1.,t); ad=.5; }
 if(a<.004) discard; gl_FragColor=vec4(c*a,a*(1.-ad)); }`}));pc.frustumCulled=!1;pc.renderOrder=9;ln.add(pc);fc=class{constructor(t,e,i,s=6,r={}){this.a=[];for(let a=0;a<t;a++){let o=new Zt(e,new re({...Hr,...r,uniforms:{uT:or,uC:{value:new Vt},uP:{value:0},uS:{value:0},uW:{value:.1}},vertexShader:"varying vec2 vUv; varying vec3 vN,vW; void main(){vUv=uv;vN=normalize(mat3(modelMatrix)*normal);vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:`uniform float uT,uP,uS,uW; uniform vec3 uC; varying vec2 vUv; varying vec3 vN,vW; ${dc}
${i}`}));o.visible=!1,o.renderOrder=s,o.frustumCulled=!1,ln.add(o),this.a.push({m:o,t:0,L:1,on:!1})}this.i=0}get(t){let e=this.a.find(i=>!i.on)||this.a[this.i++%this.a.length];return e.on=!0,e.t=0,e.L=t,e.m.visible=!0,e.m.material.uniforms.uS.value=He(100),e.m.material.uniforms.uP.value=0,e}step(t,e){for(let i of this.a)i.on&&(i.t+=t,i.t>=i.L?(i.on=!1,i.m.visible=!1):(i.m.material.uniforms.uP.value=i.t/i.L,e?.(i,i.t/i.L)))}clear(){this.a.forEach(t=>{t.on=!1,t.m.visible=!1})}},O1=new In(2,2),Rm=new fc(12,O1,"void main(){ vec2 p=(vUv-.5)*2.; float r=length(p),a=atan(p.y,p.x); float k=1.-pow(1.-uP,3.2); vec2 ca=vec2(cos(a),sin(a)); float n=fbm(ca*2.4+uS+uT*2.),n2=ns(ca*9.+uS+floor(uT*20.)); float R=k*.92; float w=uW*(1.-uP)*(.6+.9*n)+.001; float d=abs(r-R); float core=smoothstep(w*.55,w*.2,d); float halo=smoothstep(w*3.2,0.,R-r)*step(r,R)*.55; float rays=step(.62,n2)*smoothstep(w*7.,0.,abs(r-R*.9))*step(r,R)*.5; float x=clamp(core+halo*(1.-uP)+rays*.35*(1.-uP),0.,1.)*(1.-smoothstep(.55,1.,uP)); if(x<.004||r>1.) discard; vec3 c=mix(uC,vec3(1.),core*.8); gl_FragColor=vec4(c*x,x*.35); }");Cm=new fc(4,O1,`float crk(vec2 p){float a=atan(p.y,p.x)/6.2831853,r=length(p);float o=0.;for(int i=0;i<2;i++){float n=i==0?9.:17.;float x=a*n+(ns(vec2(r*7.+uS,float(i)*9.+3.))-.5)*.9+(ns(vec2(r*23.,uS+float(i)*5.))-.5)*.3;float id=mod(floor(x)+n,n);float f=abs(fract(x)-.5);float len=(i==0?.95:.55)*(.45+.55*h1(id*7.+uS+float(i)));float w=max(1.-r/len,0.)*.012*n/(6.2831853*max(r,.05))*2.2;o=max(o,step(r,len)*smoothstep(w,w*.45,f));}
 vec2 g=p*4.+uS;vec2 c=vec2(ns(g),ns(g+9.));float rr=length(p+(c-.5)*.16)*4.2;float rg=abs(fract(rr)-.5);o=max(o,smoothstep(.055*(1.-r)+.001,.02*(1.-r),rg)*step(.5,ns(vec2(cos(a*6.283)*5.+uS,sin(a*6.283)*5.+floor(rr)*3.)))*step(r,.72));return o;}
void main(){ vec2 p=(vUv-.5)*2.; float r=length(p); float gr=1.-pow(1.-clamp(uP*9.,0.,1.),2.); if(r>gr) discard; float c=crk(p),c2=crk(p+vec2(.012,.018)); float hot=pow(1.-clamp(uP*1.7,0.,1.),1.4); float fd=1.-smoothstep(.75,1.,uP); float crater=smoothstep(.34,.0,r+.1*ns(p*9.+uS)); vec3 dk=vec3(.05,.03,.06); vec3 col=mix(dk,mix(uC,vec3(1.),smoothstep(.35,0.,r)*.8),hot); float a=max(c,crater*.65)*fd; float hi=max(c2-c,0.)*.35*fd; float gl=smoothstep(.75,0.,r)*hot*.5; gl_FragColor=vec4(col*a+vec3(1.)*hi*.5+uC*gl,a*(1.-hot*.6)+hi*.3); }`,0,{polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-6});B1=new Ml(1,1,1,28,1,!0);B1.translate(0,.5,0);Pm=new fc(4,B1,"void main(){ vec3 Vw=normalize(cameraPosition-vW); float f=abs(dot(normalize(vN),Vw)); float an=vUv.x*6.2831853; vec2 ca=vec2(cos(an),sin(an)); float n=fbm(ca*3.4+vec2(uS,vUv.y*2.2-uT*7.)),s=ns(ca*9.+vec2(uS,vUv.y*1.3-uT*11.)); float in_=smoothstep(0.,.08,uP),out_=1.-smoothstep(.6,1.,uP); float x=smoothstep(.38,.8,n+f*.32)*.8+step(.72,s)*.5*f+pow(f,3.)*.55; x*=in_*out_*smoothstep(1.,.25,vUv.y+(1.-out_)*.5); x=clamp(x,0.,1.); vec3 c=mix(uC,vec3(1.),smoothstep(.75,1.,x)*.5); x*=.5; gl_FragColor=vec4(c*x,x*.2); }",7,{side:As});mc=420,z1=new Float32Array(mc*12),k1=new Float32Array(mc*12),H1=new Float32Array(mc*12),Ea=new qe;{let n=[];for(let t=0;t<mc;t++){let e=t*4;n.push(e,e+1,e+2,e+1,e+3,e+2)}Ea.setIndex(n),Ea.setAttribute("position",new Ie(z1,3)),Ea.setAttribute("aU",new Ie(k1,3)),Ea.setAttribute("aC",new Ie(H1,3))}zo=new Zt(Ea,new re({...Hr,vertexShader:"attribute vec3 aU,aC; varying vec3 vU,vC; void main(){vU=aU;vC=aC;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",fragmentShader:"varying vec3 vU,vC; void main(){float y=abs(vU.x);float c=smoothstep(.24,.13,y),h=pow(max(1.-y,0.),2.2)*.75;float a=clamp(c+h,0.,1.)*vU.z;gl_FragColor=vec4(mix(vC,vec3(1.),c)*a,c*vU.z*.5);}"}));zo.frustumCulled=!1;zo.renderOrder=10;zo.visible=!1;ln.add(zo);Aa=[];Ta=new Map,ar=[];Rw=new In(1,1);Cw=n=>1+(2.2+1)*(n-1)**3+2.2*(n-1)**2;vf=class{constructor(){this.p=[],this.c=[],this.f=[],this.ix=[]}tube(t,e,{n:i=9,caps:s=1,f:r=0,g:a=0}={}){let o=this.p.length/3,l=t.map(h=>G(...h[0])),c=Fn(e),f=(h,d,g)=>{this.p.push(h.x,h.y,h.z),this.c.push(d.r,d.g,d.b),this.f.push(r*g/(t.length-1),a)},u=G(0,1,0);for(let h=0;h<t.length;h++){let d=l[Math.min(h+1,t.length-1)].clone().sub(l[Math.max(h-1,0)]).normalize();Math.abs(d.y)>.95&&(u=G(0,0,1));let g=G().crossVectors(u,d).normalize(),x=G().crossVectors(d,g),m=t[h][3]?Fn(t[h][3]):c;for(let p=0;p<i;p++){let y=p/i*rr*2;f(l[h].clone().addScaledVector(g,Math.cos(y)*t[h][1]).addScaledVector(x,Math.sin(y)*t[h][2]),m,h)}}for(let h=0;h<t.length-1;h++)for(let d=0;d<i;d++){let g=o+h*i+d,x=o+h*i+(d+1)%i;this.ix.push(g,x,g+i,x,x+i,g+i)}if(s)for(let[h,d]of[[0,1],[t.length-1,0]]){let g=this.p.length/3;f(l[h],t[h][3]?Fn(t[h][3]):c,h);for(let x=0;x<i;x++){let m=o+h*i+x,p=o+h*i+(x+1)%i;d?this.ix.push(p,m,g):this.ix.push(m,p,g)}}}build(){let t=new qe,e=(i,s,r)=>t.setAttribute(i,new Ie(new Float32Array(s),r));return e("position",this.p,3),e("color",this.c,3),e("aF",this.f,2),t.setIndex(this.ix),t.computeVertexNormals(),t}},xf=class{constructor(t="#e02a12",e="#ffc22a",i=1){this.size=i,this.n=84,this.m=12,this.seg=.125*i,this.hist=[],this.t=0,this.fire=1,this.jaw=.32,this.group=new xn,this.group.visible=!1,ln.add(this.group);let s=Fn(t).clone(),r=Fn(e).clone(),a=s.clone().multiplyScalar(.42),o=s.clone().lerp(r,.45),l="#fff1cc";this.u={uT:or,uA:{value:s.clone()},uB:{value:r.clone()},uL:cn.dir,uSil:{value:0}};let c=_=>`attribute vec3 color; attribute vec2 aF; varying vec3 vC,vN,vW; varying vec2 vF; uniform float uT; void main(){vC=color;vF=aF;vec3 p=position;p.x+=sin(uT*9.+position.z*5.+position.y*6.)*aF.x*.16;p.y+=sin(uT*11.+position.z*6.+position.x*7.)*aF.x*.14;vec4 w=modelMatrix*vec4(p,1.);vN=normalize(mat3(modelMatrix)*normal);${_} vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`,f="uniform vec3 uA,uB,uL; uniform float uT,uSil; varying vec3 vC,vN,vW; varying vec2 vF; void main(){vec3 N=normalize(vN),V=normalize(cameraPosition-vW);float d=dot(N,uL),f=1.-abs(dot(N,V));vec3 c=vC*mix(.62,1.12,smoothstep(-.1,.12,d));c=mix(c,uB*1.15,smoothstep(.6,.9,f)*.7);c=mix(c,vC*1.25,vF.y);c+=uB*vF.x*.35;gl_FragColor=vec4(mix(c,uA*.2+uB*smoothstep(.5,.8,f),uSil),1.);}",u=new re({side:Xe,uniforms:this.u,vertexShader:c(""),fragmentShader:f}),h=new re({side:en,uniforms:this.u,vertexShader:c("w.xyz+=vN*clamp(length(cameraPosition-w.xyz)*.0024,.006,.03);"),fragmentShader:"void main(){gl_FragColor=vec4(.10,.01,.03,1.);}"}),d=new vf,g=new vf;d.tube([[[0,.04,-.42],.3,.27],[[0,.07,-.16],.36,.33],[[0,.08,.1],.34,.29],[[0,.04,.34],.25,.2],[[0,0,.6],.19,.135],[[0,-.01,.84],.185,.13],[[0,-.01,1],.16,.115],[[0,-.03,1.09],.08,.06]],s,{n:14}),d.tube([[[0,.33,-.3],.05,.05],[[0,.36,.02],.06,.05],[[0,.25,.34],.045,.04],[[0,.14,.66],.035,.03],[[0,.12,.92],.03,.03]],o,{n:6});for(let _ of[1,-1]){let v=(M,C,R)=>[_*M,C,R];d.tube([[v(.28,.16,-.12),.05,.05],[v(.3,.26,.1),.08,.06],[v(.23,.22,.33),.06,.045],[v(.13,.12,.47),.02,.02]],a,{n:7}),d.tube([[v(.26,.13,.06),.015,.02],[v(.285,.135,.17),.05,.055],[v(.245,.11,.28),.012,.015]],r.clone().lerp(Fn("#fff"),.5),{n:7,g:1}),d.tube([[v(.1,.1,.9),.05,.045],[v(.125,.11,1),.055,.05],[v(.11,.06,1.08),.02,.02]],a,{n:7}),d.tube([[v(.16,.3,-.2),.085,.085,a],[v(.24,.52,-.46),.07,.07,o],[v(.3,.66,-.82),.055,.055,l],[v(.4,.92,-1.12),.035,.035,l],[v(.42,1.16,-1.2),.006,.006,l]],l,{n:8}),d.tube([[v(.28,.62,-.72),.045,.045],[v(.46,.74,-.82),.03,.03],[v(.6,.96,-.86),.004,.004]],l,{n:6});for(let[M,C,R]of[[-.02,-.1,.5],[.12,-.22,.55],[-.2,-.05,.42]])d.tube([[v(.3,M,-.1+C),.08,.05],[v(.44,M+.02,-.32+C),.055,.035],[v(.5,M+.1,-.36+C-R*.5),.004,.004]],o,{n:6,f:.3});for(let M=0;M<8;M++){let C=1-M*.098,R=M<2?.1+M*.05:.165+(M-2)*.012,I=M===1?.21:M%2?.1:.075;d.tube([[v(R,-.09+(M>4?-.02:0),C),.028,.028],[v(R*.97,-.09-I,C+.02),.002,.002]],"#fffbe8",{n:5})}for(let M=0;M<6;M++){let C=.84-M*.1,R=.09+Math.min(M,2)*.025,I=M===0?.19:.085;g.tube([[v(R,.05,C),.026,.026],[v(R*1.04,.05+I,C+.015),.002,.002]],"#fffbe8",{n:5})}}g.tube([[[0,-.02,-.12],.24,.1],[[0,-.03,.15],.215,.1],[[0,-.03,.45],.155,.075],[[0,-.02,.72],.135,.065],[[0,0,.9],.09,.05],[[0,.02,.96],.03,.03]],s.clone().multiplyScalar(.82),{n:12}),g.tube([[[0,.055,0],.12,.03],[[0,.07,.35],.09,.03],[[0,.12,.62],.05,.02],[[0,.16,.74],.01,.01]],"#ff6a7a",{n:7});for(let _=0;_<5;_++)g.tube([[[(_-2)*.05,-.09,.62-Math.abs(_-2)*.12],.05,.04],[[(_-2)*.08,-.3,.42],.035,.03],[[(_-2)*.1,-.52,.1],.003,.003]],r,{n:6,f:.8});for(let _=0;_<3;_++)for(let v=0;v<13;v++){let M=-.5+(v+_%2*.5)/12.5*(rr+1),C=.3,R=He(.75,1.25)*(1-_*.12),I=Math.cos(M),N=Math.sin(M),L=-.08-_*.15;d.tube([[[I*C,.05+N*C*.95,L],.075,.055,a],[[I*(C+.2*R),.07+N*(C+.2*R),L-.28*R],.07,.045,s],[[I*(C+.27*R),.1+N*(C+.29*R),L-.62*R],.045,.03,o],[[I*(C+.24*R),.16+N*(C+.42*R),L-1*R],.003,.003,r]],s,{n:6,f:.85,caps:0})}this.head=new xn,this.jawG=new xn,this.jawG.position.set(0,-.13,.02);for(let[_,v]of[[d,this.head],[g,this.jawG]]){let M=_.build(),C=new Zt(M,u),R=new Zt(M,h);C.frustumCulled=R.frustumCulled=!1,C.renderOrder=R.renderOrder=2,v.add(C,R)}this.head.add(this.jawG),this.group.add(this.head),this.mouth=new Zt(new In(1.5,1.5),new re({...Hr,uniforms:{uB:this.u.uB},vertexShader:"varying vec2 vUv; void main(){vUv=uv;vec4 v=viewMatrix*modelMatrix*vec4(0.,0.,0.,1.);v.xy+=position.xy;gl_Position=projectionMatrix*v;}",fragmentShader:"uniform vec3 uB; varying vec2 vUv; void main(){float r=length(vUv-.5)*2.;float a=pow(max(1.-r,0.),2.2)*.8;gl_FragColor=vec4(mix(uB,vec3(1.),a)*a,0.);}"})),this.mouth.position.set(0,-.1,.75),this.mouth.frustumCulled=!1,this.mouth.renderOrder=7,this.head.add(this.mouth),this.wh=[0,1].map(()=>{let _=new lr({color:e,color2:t,width:.035,n:16});for(let v=0;v<16;v++)_.pts.push(G());return _});let x=this.n,m=this.m,p=new qe;this.bp=new Float32Array((x*(m+1)+x*2)*3),this.bn=new Float32Array(this.bp.length);let y=new Float32Array(this.bp.length),S=[];for(let _=0;_<x;_++)for(let v=0;v<=m;v++)if(y.set([_/(x-1),v/m,0],(_*(m+1)+v)*3),_<x-1&&v<m){let M=_*(m+1)+v;S.push(M,M+m+1,M+1,M+1,M+m+1,M+m+2)}let T=x*(m+1);for(let _=0;_<x;_++)if(y.set([_/(x-1),0,1,_/(x-1),1,1],(T+_*2)*3),_<x-1){let v=T+_*2;S.push(v,v+1,v+2,v+1,v+3,v+2)}p.setAttribute("position",new Ie(this.bp,3)),p.setAttribute("normal",new Ie(this.bn,3)),p.setAttribute("aU",new Ie(y,3)),p.setIndex(S),this.bodyGeo=p;let E=_=>`attribute vec3 aU; varying vec3 vU,vN,vW; void main(){vU=aU;vN=normal;vec3 w=position;${_} vW=w;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}`;this.body=new Zt(p,new re({side:Xe,uniforms:this.u,vertexShader:E(""),fragmentShader:`uniform vec3 uA,uB,uL; uniform float uT,uSil; varying vec3 vU,vN,vW; ${dc} void main(){ if(vU.z>.5){ float x=vU.x*46.,f=abs(fract(x)-.5)*2.;float h=.35+.65*ns(vec2(floor(x),uT*4.)); float e=vU.y+f*.55+.18*sin(vU.x*140.-uT*16.); if(e>h+.25) discard; gl_FragColor=vec4(mix(uB*1.25,uA*1.2,smoothstep(.0,.7,vU.y+f*.2)),1.); return; }
 vec3 N=normalize(vN),V=normalize(cameraPosition-vW);float d=dot(N,uL),f=1.-abs(dot(N,V)); float a=abs(vU.y-.5)*2.; float bel=smoothstep(.70,.74,a); vec2 q=vec2(vU.x*84.,vU.y*15.); q.x+=mod(floor(q.y),2.)*.5; vec2 s=fract(q)-.5; float sc=length(vec2(s.x*.9+.25,s.y)); vec3 c=mix(uA*1.05,uA*.38,smoothstep(.42,.60,sc)); c=mix(c,mix(uA,uB,.65),smoothstep(.16,.0,abs(sc-.38))*.75); vec3 b=mix(uB*1.05,uB*vec3(.62,.36,.3),step(.82,fract(vU.x*62.))); c=mix(c,b,bel); c*=mix(.55,1.1,smoothstep(-.12,.12,d)); c=mix(c,uB*1.2,smoothstep(.68,.92,f)*.75); float fl=fbm(vec2(vU.x*22.-uT*3.4,vU.y*7.)); c=mix(c,uB*1.3,smoothstep(.60,.70,fl)*(.25+vU.x*.75)); if(vU.x>.80&&fl<(vU.x-.80)*4.2) discard; gl_FragColor=vec4(mix(c,uA*.2+uB*smoothstep(.5,.8,f),uSil),1.); }`})),this.bodyO=new Zt(p,new re({side:en,uniforms:this.u,vertexShader:E("if(aU.z<.5) w+=normal*clamp(length(cameraPosition-w)*.0026,.007,.035);"),fragmentShader:"varying vec3 vU; void main(){ if(vU.z>.5||vU.x>.8) discard; gl_FragColor=vec4(.10,.01,.03,1.); }"}));for(let _ of[this.body,this.bodyO])_.frustumCulled=!1,_.renderOrder=2,this.group.add(_);this.qh=new Pn,this.mb=new xe}get visible(){return this.group.visible}set visible(t){t&&!this.group.visible&&(this.hist.length=0),this.group.visible=t,t||this.wh.forEach(e=>{e.mesh.visible=!1})}update(t,e,i){if(!this.group.visible)return;this.t+=t;let s=this.size,r=this.hist,a=i.clone().normalize();if(a.lengthSq()<.5&&a.set(0,0,-1),r.length&&r[0].distanceTo(e)>5*s&&(r.length=0),!r.length)for(let S=0;S<180;S++)r.push(e.clone().addScaledVector(a,-S*this.seg));let o=0;for(;r[0].distanceTo(e)>this.seg&&o++<60;){let S=r.length>=180?r.pop():G();S.copy(e).sub(r[0]).setLength(this.seg).add(r[0]),r.unshift(S)}let l=Math.abs(a.y)>.93?G(1,0,0):G(0,1,0),c=G().crossVectors(l,a).normalize(),f=G().crossVectors(a,c);this.qh.setFromRotationMatrix(this.mb.makeBasis(c,f,a)),this.head.position.copy(e),this.head.quaternion.copy(this.qh),this.head.scale.setScalar(s);let u=this.jaw+Math.sin(this.t*7)*.05;this.jawG.rotation.x=u,this.mouth.scale.setScalar(Pt(u*2)),this.mouth.visible=this.fire>0;let h=this.n,d=this.m,g=f.clone(),x=G(),m=G(),p=G(),y=G();for(let S=0;S<h;S++){let T=S*1.9+1.2,E=Math.min(T|0,r.length-2),_=S/(h-1);x.copy(r[E]).lerp(r[E+1],T%1),m.copy(r[Math.max(E-2,0)]).sub(r[Math.min(E+3,r.length-1)]).normalize(),p.crossVectors(g,m).normalize(),y.crossVectors(m,p),g.copy(y);let v=on(.02,.3,_)*.55*s,M=this.t*6-S*.27;x.addScaledVector(p,Math.sin(M)*v).addScaledVector(y,Math.cos(M*.83)*v*.75);let C=s*(_<.12?ut(.25,.33,_/.12):ut(.33,.03,((_-.12)/.88)**1.25));for(let N=0;N<=d;N++){let L=N/d*rr*2-rr/2,F=Math.cos(L),q=Math.sin(L),K=(S*(d+1)+N)*3,V=p.x*F+y.x*q,nt=p.y*F+y.y*q,Y=p.z*F+y.z*q;this.bp[K]=x.x+V*C,this.bp[K+1]=x.y+nt*C,this.bp[K+2]=x.z+Y*C,this.bn[K]=V,this.bn[K+1]=nt,this.bn[K+2]=Y}let R=(h*(d+1)+S*2)*3,I=C+s*(.36*Math.sin(Math.min(1,_*5)*rr/2)*(1-_*.7));this.bp.set([x.x+y.x*C*.8,x.y+y.y*C*.8,x.z+y.z*C*.8,x.x+y.x*I-m.x*.14*s,x.y+y.y*I-m.y*.14*s,x.z+y.z*I-m.z*.14*s],R),this.bn.set([p.x,p.y,p.z,p.x,p.y,p.z],R),this.fire&&t>0&&He()<t*1.1&&Te("ember",x,{n:1,col:this.u.uB.value,spd:2,size:.12*s,r:C*2})}this.bodyGeo.attributes.position.needsUpdate=this.bodyGeo.attributes.normal.needsUpdate=!0,this.wh.forEach((S,T)=>{let E=T?1:-1;for(let _=0;_<16;_++){let v=_/15;S.pts[_].set(E*(.14+v*.85+Math.sin(this.t*6-_*.45)*.16*v),-.02+Math.sin(this.t*7.4-_*.5)*.3*v+v*.15,.98-v*2.1).applyQuaternion(this.qh).multiplyScalar(s).add(e)}S.on=!0,S.a=1,S.w=.035*s,S.update(t)}),this.fire&&He()<t*40&&Te("ember",F1.copy(e).addScaledVector(a,s*.9),{n:2,col:this.u.uB.value,spd:4,dir:a,size:.12*s})}dispose(){ln.remove(this.group),this.wh.forEach(t=>t.dispose()),this.group.traverse(t=>{t.geometry?.dispose(),t.material?.dispose()})}},Am=class{constructor(){this.pos=G(0,12,-40),this.scale=10,this.u={uM:{value:null},uC:{value:new Vt("#ffffff")},uE:{value:0}},this.mesh=new Zt(new In(2,2),new re({...Hr,uniforms:this.u,vertexShader:"varying vec2 vUv; void main(){vUv=uv;vec4 v=viewMatrix*vec4(modelMatrix[3].xyz,1.);v.xy+=position.xy*length(modelMatrix[0].xyz)*2.;gl_Position=projectionMatrix*v;}",fragmentShader:"uniform sampler2D uM; uniform vec3 uC; uniform float uE; varying vec2 vUv; void main(){vec2 p=(vUv-.5)*4.;float r=length(p);float d=1.-smoothstep(.985,1.,r);float l=texture2D(uM,p*.47+.5).r;vec3 c=mix(uC*.34,mix(uC,vec3(1.),.45),smoothstep(.2,1.,l))*d;float h=exp(-max(r-1.,0.)*3.2)*smoothstep(2.,1.2,r)*(1.-d)*.7;c=mix(c,vec3(.02,.01,.03),uE*d);c+=uC*h*(1.+uE*.8);gl_FragColor=vec4(c,d);}"})),this.mesh.renderOrder=-800,this.mesh.frustumCulled=!1,this.mesh.visible=!1,ln.add(this.mesh)}get visible(){return this.mesh.visible}set visible(t){t&&!this.u.uM.value&&(this.u.uM.value=Tm()),this.mesh.visible=t}get col(){return this.u.uC.value}set col(t){this.u.uC.value.copy(Fn(t))}set eclipse(t){this.u.uE.value=t}update(){this.mesh.position.copy(this.pos),this.mesh.scale.setScalar(this.scale?.x??this.scale)}},oi=new Am});function fr(n){return n!=="ryuga"||Object.values(Om()).some(t=>t.includes("ryuga"))}function Z1(n){let t=Om()[n]||[],e=!0;return Fs.filter(i=>i.id!==n).map(i=>{let s=t.includes(i.id),r=s?"beaten":e?"next":"locked";return s||(e=!1),{id:i.id,state:r}})}function J1(n,t){let e=Om(),i=e[n]||(e[n]=[]);i.includes(t)||i.push(t),ur.set("wins",e)}function Sf(n=0){let t=ds(Yn),e=fr(Yn),i=Bt.menu,s=Z1(Yn);bc(i,t),i.classList.toggle("shut",!e),Ve(It(".kana",i),t.jp),It(".kana",i).dataset.n=t.jp.length,Ve(It(".who .kj",i),t.kanji),Ve(It(".who .nm",i),t.name),Ve(It(".role",i),t.role),Ve(It(".line",i),e?t.line:"\u041F\u043E\u0431\u0435\u0434\u0438 \u0420\u044E\u0433\u0443, \u0438 \u043E\u043D \u0431\u0443\u0434\u0435\u0442 \u0438\u0433\u0440\u0430\u0442\u044C \u0437\u0430 \u0442\u0435\u0431\u044F."),It(".ult b",i).textContent=t.ult,[...i.querySelectorAll(".stats i")].forEach((a,o)=>{a.style.transform=`scaleX(${[t.st.shot,t.st.dunk,t.st.spd][o]})`}),(!ps||!s.some(a=>a.id===ps&&a.state!=="locked"))&&(ps=(s.find(a=>a.state==="next")||s[s.length-1]).id),It(".lad",i).replaceChildren(...s.map(a=>{let o=ds(a.id),l=wf(`<button role="radio" class="rv ${a.state}" aria-checked="${a.id===ps}" ${a.state==="locked"||!e?"disabled":""} aria-label="${o.name}, ${a.state==="beaten"?"\u043F\u043E\u0431\u0435\u0436\u0434\u0451\u043D":a.state==="next"?"\u0441\u043B\u0435\u0434\u0443\u044E\u0449\u0438\u0439":"\u0437\u0430\u043A\u0440\u044B\u0442"}"><span class="k">${a.state==="locked"?Gr.lock:o.kanji}</span><span class="n">${o.name}</span></button>`);return bc(l,o),l.onclick=()=>{ps=a.id,On("sfx","click"),Sf()},l}));let r=It(".go",i);r.disabled=!e,Ve(It("b",r),e?"\u0418\u0433\u0440\u0430\u0442\u044C":"\u0417\u0430\u043A\u0440\u044B\u0442"),Ve(It("span",r),e?"\u043F\u0440\u043E\u0442\u0438\u0432 "+{ren:"\u0420\u0435\u043D\u0430",yuki:"\u042E\u043A\u0438",kai:"\u041A\u0430\u044F",kage:"\u041A\u0430\u0433\u044D",ryuga:"\u0420\u044E\u0433\u0438"}[ps]:""),n&&(i.style.setProperty("--dir",n),Dm(It(".who",i),"swap"),Dm(It(".kana",i),"swap"))}function xc(n){let t=Fs.findIndex(e=>e.id===Yn);Yn=Fs[(t+n+Fs.length)%Fs.length].id,ps=null,fr(Yn)&&ur.set("hero",Yn),Sf(n),On("hero",Yn,{locked:!fr(Yn),dir:n})}function Im(n,t=!0){yf=n,ur.set("mute",n);let e=It(".mute",jt);e.innerHTML=n?Gr.mute:Gr.sound,e.setAttribute("aria-pressed",!n),Ve(It(".snd",jt),n?"\u0412\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u0437\u0432\u0443\u043A":"\u0412\u044B\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u0437\u0432\u0443\u043A"),t&&On("mute",n)}function q1(){let n=navigator.userAgent,t=/iPhone|iPad|iPod/.test(n)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1,e=/Safari/.test(n)&&!/CriOS|FxiOS|EdgiOS|OPiOS|YaBrowser|GSA/.test(n),i=navigator.standalone||(()=>{try{return parent.navigator.standalone}catch{return!1}})()||matchMedia("(display-mode: standalone),(display-mode: fullscreen)").matches;It(".a2hs",jt).hidden=!(t&&e&&!i&&!ur.get("a2hs",!1))}function Y1(n){let t=n.clientX-yc,e=n.clientY-_c,i=Math.hypot(t,e);if(gs.run=i>Vo*1.3,Bt.stick.classList.toggle("run",gs.run),i>Vo*1.75){let o=1-Vo*1.75/i;yc+=t*o,_c+=e*o,t=n.clientX-yc,e=n.clientY-_c,j1()}let s=Math.hypot(t,e)||1,r=Ca(s/Vo,0,1.3),a=r<.14?0:Math.min(1,(r-.14)/.7);gs.x=t/s*a,gs.y=-e/s*a,Bt.knob.style.transform=`translate(${t/s*r*Vo}px,${e/s*r*Vo}px)`}function Q1(){vc=null,gs.x=gs.y=0,gs.run=!1,Bt.stick.classList.remove("run"),Bt.stick.classList.remove("live"),Bt.stick.style.transform="",Bt.knob.style.transform=""}function Mc(){Q1(),_f.clear();for(let n of[...Pa.keys()])Um(n)}function Nw(){let n=It(".stickz",jt),t=It(".btnz",jt);n.addEventListener("pointerdown",o=>{o.preventDefault(),vc===null&&(vc=o.pointerId,Nm(n,o),yc=o.clientX,_c=o.clientY,Bt.stick.classList.add("live"),j1(),Y1(o))}),n.addEventListener("pointermove",o=>{o.pointerId===vc&&Y1(o)});for(let o of["pointerup","pointercancel","lostpointercapture"])n.addEventListener(o,l=>{l.pointerId===vc&&Q1()});t.addEventListener("pointerdown",o=>{o.preventDefault(),Nm(t,o);let l=null,c=1e9;for(let f of["main","alt","ult"]){if(f==="ult"&&!bf)continue;let u=Bt.b[f].getBoundingClientRect(),h=Math.hypot(o.clientX-u.x-u.width/2,o.clientY-u.y-u.height/2)-u.width/2;h<c&&(c=h,l=f)}c<70&&(l==="alt"&&Ra==="off"?(yi={id:o.pointerId,x:o.clientX,y:o.clientY,n:0},Bt.b.alt.classList.add("on")):X1(o.pointerId,l))}),t.addEventListener("pointermove",o=>{if(!yi||o.pointerId!==yi.id)return;let l=o.clientX-yi.x,c=o.clientY-yi.y;if(Math.hypot(l,c)<24)return;yi.n++,yi.x=o.clientX,yi.y=o.clientY;let f=performance.now();if(f-yi.t<170)return;yi.t=f,On("flick",l,-c);let u=Math.round(Math.atan2(c,l)/(Math.PI/2));Bt.b.alt.dataset.d=(u+4)%4});let e=o=>{!yi||o.pointerId!==yi.id||(!yi.n&&o.type==="pointerup"&&On("flick",0,0),yi=null,Bt.b.alt.classList.remove("on"),delete Bt.b.alt.dataset.d)};for(let o of["pointerup","pointercancel","lostpointercapture"])t.addEventListener(o,e);for(let o of["pointerup","pointercancel","lostpointercapture"])t.addEventListener(o,l=>Um(l.pointerId));let i={KeyJ:"main",Space:"main",KeyK:"alt",KeyL:"ult"},s={KeyW:[0,1],ArrowUp:[0,1],KeyS:[0,-1],ArrowDown:[0,-1],KeyA:[-1,0],ArrowLeft:[-1,0],KeyD:[1,0],ArrowRight:[1,0]},r=()=>{let o=0,l=0;for(let f of _f)o+=s[f][0],l+=s[f][1];let c=Math.hypot(o,l)||1;gs.x=Ca(o,-1,1)/Math.max(1,c),gs.y=Ca(l,-1,1)/Math.max(1,c)},a=o=>{o.key==="Shift"&&(gs.run=o.type==="keydown")};addEventListener("keydown",a),addEventListener("keyup",a),addEventListener("keydown",o=>{if(!(o.metaKey||o.ctrlKey||o.altKey)){if(o.code==="Escape"||o.code==="KeyP"){ms==="match"?(Mc(),On("pause")):ms==="pause"&&On("resume");return}if(ms==="cine"){!o.repeat&&(o.code==="Space"||o.code==="KeyJ"||o.code==="Enter")&&(o.preventDefault(),tx());return}if(ms==="menu"){o.code==="ArrowLeft"||o.code==="KeyA"?xc(-1):o.code==="ArrowRight"||o.code==="KeyD"?xc(1):o.code==="Enter"&&!(o.target instanceof HTMLButtonElement)&&It(".go",jt).click();return}ms==="match"&&(s[o.code]?(o.preventDefault(),_f.add(o.code),r()):i[o.code]&&(o.preventDefault(),o.repeat||X1(o.code,i[o.code])))}}),addEventListener("keyup",o=>{_f.delete(o.code)&&r(),Um(o.code)}),addEventListener("blur",Mc)}function Fw(){if(!("serviceWorker"in navigator)||!/^https:|^http:\/\/(localhost|127\.)/.test(location.href))return;let n=!!navigator.serviceWorker.controller,t=!1;navigator.serviceWorker.addEventListener("controllerchange",()=>{if(!n||t)return;let e=()=>{ms==="menu"||ms==="load"?(t=!0,location.reload()):setTimeout(e,1500)};e()}),addEventListener("load",()=>navigator.serviceWorker.register("sw.js",{updateViaCache:"none"}).then(e=>document.addEventListener("visibilitychange",()=>{document.hidden||e.update().catch(()=>{})})).catch(()=>{}))}function Ow({win:n=!0,score:t=[0,0],hero:e=Yn,rival:i=ps,best:s,stats:r=[],next:a,edit:o=!0,title:l,unlocked:c}){let f=It(".result",jt),u=ds(n?e:i),h=ds(e),d=ds(i);bc(f,u),f.classList.toggle("lose",!n),Ve(It(".rs-k",f),n?"\u52DD":"\u6557"),Ve(It(".rs-t",f),l||(n?"\u041F\u043E\u0431\u0435\u0434\u0430":"\u041F\u043E\u0440\u0430\u0436\u0435\u043D\u0438\u0435"));let g=f.querySelectorAll(".rs-s b");Ve(g[0],""+t[0]),Ve(g[1],""+t[1]),Ve(It(".rs-n",f),`${h.name} \u043F\u0440\u043E\u0442\u0438\u0432 ${{ren:"\u0420\u0435\u043D\u0430",yuki:"\u042E\u043A\u0438",kai:"\u041A\u0430\u044F",kage:"\u041A\u0430\u0433\u044D",ryuga:"\u0420\u044E\u0433\u0438"}[i]}`),Ve(It("h3",f),c?"\u0420\u044E\u0433\u0430 \u0442\u0435\u043F\u0435\u0440\u044C \u0438\u0433\u0440\u0430\u0435\u0442 \u0437\u0430 \u0442\u0435\u0431\u044F":"\u041C\u0430\u0442\u0447 \u0432 \u0446\u0438\u0444\u0440\u0430\u0445");let x=s!==void 0?[...r,{label:"\u0420\u0435\u043A\u043E\u0440\u0434",value:s}]:r;It("tbody",f).replaceChildren(...x.slice(0,6).map(p=>{let y=wf('<table><tr><th scope="row"></th><td></td></tr></table>').querySelector("tr");return y.firstChild.textContent=p.label,y.lastChild.textContent=p.value,y})),It("[data-a=edit]",f).hidden=!o;let m=f.querySelector(".rs-b .a");m.dataset.a=n&&a!==null?"next":"rematch",Ve(m,n&&a!==null?"\u0414\u0430\u043B\u044C\u0448\u0435":"\u0420\u0435\u0432\u0430\u043D\u0448")}var It,wf,Ca,Lw,Dw,K1,ur,$1,Om,Bm,Gr,G1,Uw,Lm,jt,ms,Yn,ps,yf,Ra,Mf,bf,gc,W1,On,gs,Bt,Ve,bc,Dm,Pa,X1,Um,vc,yc,_c,yi,_f,Vo,j1,Nm,tx,Fm,hr,pt,Tf=zn(()=>{cm();It=(n,t=document)=>t.querySelector(n),wf=n=>{let t=document.createElement("template");return t.innerHTML=n.trim(),t.content.firstChild},Ca=(n,t,e)=>n<t?t:n>e?e:n,Lw={ren:"c1"},Dw=n=>n[Lw[n.id]||"c2"],K1=n=>{let t=parseInt(n.slice(1),16);return(t>>16)*.299+(t>>8&255)*.587+(t&255)*.114>150?"#0b0709":"#ffffff"},ur={get(n,t){try{return JSON.parse(localStorage.getItem("dunk."+n))??t}catch{return t}},set(n,t){try{localStorage.setItem("dunk."+n,JSON.stringify(t))}catch{}}},$1=ur,Om=()=>ur.get("wins",{});Bm=n=>Z1(n).find(t=>t.state==="next")?.id||null,Gr={sound:'<svg viewBox="0 0 24 24"><path d="M3 9v6h4l6 5V4L7 9z"/><path d="M16 8.2a5 5 0 0 1 0 7.6M18.6 5.4a9 9 0 0 1 0 13.2" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>',mute:'<svg viewBox="0 0 24 24"><path d="M3 9v6h4l6 5V4L7 9z"/><path d="m16 9 6 6m0-6-6 6" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/></svg>',pause:'<svg viewBox="0 0 24 24"><path d="M6 4h4.5v16H6zM13.500 4H18v16h-4.500z"/></svg>',lock:'<svg viewBox="0 0 24 24"><path d="M6 10V8a6 6 0 0 1 12 0v2h1.500v11h-15V10zm3 0h6V8a3 3 0 0 0-6 0z"/></svg>',share:'<svg viewBox="0 0 24 24"><path d="M12 15V3m0 0L7.500 7.500M12 3l4.500 4.500M8 10.500H5V21h14V10.500h-3" fill="none" stroke="currentColor" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round"/></svg>',x:'<svg viewBox="0 0 24 24"><path d="m5 5 14 14M19 5 5 19" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg>',prev:'<svg viewBox="0 0 24 24"><path d="M17 2 5 12l12 10z"/></svg>',next:'<svg viewBox="0 0 24 24"><path d="m7 2 12 10L7 22z"/></svg>'},G1=(n,t)=>"polygon("+Array.from({length:n*2},(e,i)=>{let s=i/(n*2)*Math.PI*2,r=i%2?t:i%4?50:46;return`${(50+Math.sin(s)*r).toFixed(1)}% ${(50-Math.cos(s)*r).toFixed(1)}%`}).join(",")+")",Uw=`
<section class="scr load"><div class="ld-in"><div class="ld-jp" aria-hidden="true">\u30C0\u30F3\u30AF</div><h1 class="ld-t">\u0414\u0430\u043D\u043A</h1><div class="ld-bar" role="progressbar" aria-label="\u0417\u0430\u0433\u0440\u0443\u0437\u043A\u0430" aria-valuemin="0" aria-valuemax="100"><i></i></div><p class="ld-s">\u041A\u0430\u0447\u0430\u0435\u043C \u0431\u043E\u0439\u0446\u043E\u0432</p></div></section>

<section class="scr menu">
  <div class="swipe"></div>
  <header class="logo"><span class="lg-t">\u0414\u0430\u043D\u043A</span><span class="lg-jp" aria-hidden="true">\u30C0\u30F3\u30AF</span></header>
  <button class="ico mute" aria-label="\u0417\u0432\u0443\u043A"></button>
  <div class="kana" aria-hidden="true"></div>
  <button class="arr prev" aria-label="\u041F\u0440\u0435\u0434\u044B\u0434\u0443\u0449\u0438\u0439 \u0431\u043E\u0435\u0446">${Gr.prev}</button><button class="arr next" aria-label="\u0421\u043B\u0435\u0434\u0443\u044E\u0449\u0438\u0439 \u0431\u043E\u0435\u0446">${Gr.next}</button>
  <div class="card">
    <div class="who"><span class="kj" aria-hidden="true"></span><div><h2 class="nm"></h2><p class="role"></p></div></div>
    <div class="sheet">
      <p class="line"></p>
      <dl class="stats"><div><dt>\u0411\u0440\u043E\u0441\u043E\u043A</dt><dd><i></i></dd></div><div><dt>\u0414\u0430\u043D\u043A</dt><dd><i></i></dd></div><div><dt>\u0421\u043A\u043E\u0440\u043E\u0441\u0442\u044C</dt><dd><i></i></dd></div></dl>
      <p class="ult"><span>\u0423\u043B\u044C\u0442\u0430</span><b></b></p>
      <div class="lad" role="radiogroup" aria-label="\u0421\u043E\u043F\u0435\u0440\u043D\u0438\u043A"></div>
      <button class="go"><b>\u0418\u0433\u0440\u0430\u0442\u044C</b><span></span></button>
    </div>
  </div>
  <aside class="a2hs" hidden><p>\u041F\u043E\u0441\u0442\u0430\u0432\u044C \xAB\u0414\u0430\u043D\u043A\xBB \u043D\u0430 \u044D\u043A\u0440\u0430\u043D: \u043D\u0430\u0436\u043C\u0438 ${Gr.share} \u0432 Safari, \u043F\u043E\u0442\u043E\u043C \xAB\u041D\u0430 \u044D\u043A\u0440\u0430\u043D "\u0414\u043E\u043C\u043E\u0439"\xBB. \u041E\u0442\u043A\u0440\u043E\u0435\u0442\u0441\u044F \u043D\u0430 \u0432\u0435\u0441\u044C \u044D\u043A\u0440\u0430\u043D \u0438 \u0431\u0435\u0437 \u0438\u043D\u0442\u0435\u0440\u043D\u0435\u0442\u0430.</p><button aria-label="\u0417\u0430\u043A\u0440\u044B\u0442\u044C \u043F\u043E\u0434\u0441\u043A\u0430\u0437\u043A\u0443">${Gr.x}</button></aside>
</section>

<section class="scr match">
  <div class="z stickz"></div><div class="z btnz"></div>
  <div class="hud">
    <div class="sp me"><span class="kj"></span><span class="nm"></span><b class="sc">0</b><div class="zn"><i></i></div></div>
    <div class="ck"><b>14</b><span></span></div>
    <div class="sp op"><span class="kj"></span><span class="nm"></span><b class="sc">0</b><div class="zn"><i></i></div></div>
  </div>
  <button class="ico pz" aria-label="\u041F\u0430\u0443\u0437\u0430">${Gr.pause}</button>
  <div class="stick"><i></i></div>
  <div class="btn ult" data-b="ult"><em></em><span></span><small>\u0423\u043B\u044C\u0442\u0430</small></div>
  <div class="btn alt" data-b="alt"><i></i><i></i><i></i><i></i><span>\u0414\u0440\u0438\u0431\u043B</span></div>
  <div class="btn main" data-b="main"><span>\u0411\u0440\u043E\u0441\u043E\u043A</span></div>
</section>

<section class="scr cine"><p class="sk">\u0422\u0430\u043F, \u0447\u0442\u043E\u0431\u044B \u043F\u0440\u043E\u043F\u0443\u0441\u0442\u0438\u0442\u044C</p></section>

<div class="over">
  <svg class="ring" width="200" height="200" viewBox="-100 -100 200 200"><circle class="r0" r="36"/><circle class="r1" r="36"/><circle class="r2" r="90"/><circle class="r3" r="90"/></svg>
  <div class="warn"><b>!</b></div><p class="hint" role="status"></p><div class="toasts" aria-live="polite"></div>
</div>

<section class="scr pause"><div class="pp"><h2>\u041F\u0430\u0443\u0437\u0430</h2><button class="bt a" data-a="resume">\u041F\u0440\u043E\u0434\u043E\u043B\u0436\u0438\u0442\u044C</button><button class="bt" data-a="rematch">\u041D\u0430\u0447\u0430\u0442\u044C \u0437\u0430\u043D\u043E\u0432\u043E</button><button class="bt snd" data-a="mute"></button><button class="bt" data-a="quit">\u0412 \u043C\u0435\u043D\u044E</button></div></section>

<section class="scr result"><div class="rs-k" aria-hidden="true"></div>
  <div class="rs"><h2 class="rs-t"></h2><p class="rs-s"><b></b><i>:</i><b></b></p><p class="rs-n"></p>
  <div class="rs-p"><h3></h3><table><tbody></tbody></table>
  <div class="rs-b"><button class="bt w" data-a="edit">\u0421\u043C\u043E\u0442\u0440\u0435\u0442\u044C \u044D\u0434\u0438\u0442</button><button class="bt a" data-a="next">\u0414\u0430\u043B\u044C\u0448\u0435</button><button class="bt" data-a="quit">\u041C\u0435\u043D\u044E</button></div></div></div></section>

<section class="scr edit"><p class="rec"><i></i><span></span></p><div class="ed"><button class="bt a" data-a="save">\u0421\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C \u0432\u0438\u0434\u0435\u043E</button><button class="bt" data-a="edit">\u0415\u0449\u0451 \u0440\u0430\u0437</button><button class="bt" data-a="next">\u0414\u0430\u043B\u044C\u0448\u0435</button></div></section>`,Lm={},ms="load",Yn="ren",ps=null,yf=!1,Ra="off",Mf=!1,bf=!1,gc=!1,W1="play",On=(n,...t)=>Lm[n]&&Lm[n](...t),gs={x:0,y:0,run:!1},Bt={},Ve=(n,t)=>{n&&n.textContent!==t&&(n.textContent=t)},bc=(n,t)=>{let e=Dw(t);n.style.setProperty("--ac",e),n.style.setProperty("--on",K1(e))},Dm=(n,t="pop")=>{n.classList.remove(t),n.offsetWidth,n.classList.add(t)};Pa=new Map,X1=(n,t)=>{if(Pa.has(n)||t==="ult"&&!bf)return;let e=[...Pa.values()].includes(t);Pa.set(n,t),e||(Bt.b[t].classList.add("on"),On("press",t))},Um=n=>{let t=Pa.get(n);t&&(Pa.delete(n),[...Pa.values()].includes(t)||(Bt.b[t].classList.remove("on"),On("release",t)))},vc=null,yc=0,_c=0,yi=null,_f=new Set,Vo=54;j1=()=>{Bt.stick.style.transform=`translate(${yc}px,${_c}px)`};Nm=(n,t)=>{try{n.setPointerCapture(t.pointerId)}catch{}},tx=()=>{gc?(On("press","main"),On("release","main")):On("skip")};Fm=()=>{Ve(It("span",Bt.b.main),Ra==="def"?"\u0411\u043B\u043E\u043A":Mf?"\u0414\u0430\u043D\u043A":"\u0411\u0440\u043E\u0441\u043E\u043A"),Ve(It("span",Bt.b.alt),Ra==="def"?"\u041E\u0442\u0431\u043E\u0440":"\u0414\u0440\u0438\u0431\u043B"),Bt.b.main.classList.toggle("dk",Mf&&Ra!=="def"),Bt.match.classList.toggle("def",Ra==="def")},hr={fighters(n,t,e=11){[[Bt.me,n],[Bt.op,t]].forEach(([i,s])=>{bc(i,s),Ve(It(".kj",i),s.kanji),Ve(It(".nm",i),s.name)}),bc(Bt.match,n),Ve(Bt.goal,"\u0434\u043E "+e),Ve(It("span",Bt.b.ult),n.kanji),hr.score(0,0),hr.zone(0,0),hr.mode("off"),hr.dunk(!1)},score(n,t,e){Ve(Bt.sa,""+n),Ve(Bt.sb,""+t);let i=e==="hero"||e===0||e==="a"?Bt.me:e==="rival"||e===1||e==="b"?Bt.op:null;i&&Dm(i)},clock(n){let t=Math.max(0,Math.ceil(n));t!==Bt.ckn&&(Bt.ckn=t,Ve(Bt.ckb,""+t),Bt.ck.classList.toggle("low",t<=5))},zone(n,t){Bt.za.style.transform=`scaleX(${Ca(n,0,1)})`,Bt.zb.style.transform=`scaleX(${Ca(t,0,1)})`,Bt.me.classList.toggle("full",n>=1),Bt.op.classList.toggle("full",t>=1);let e=n>=1;e!==bf&&(bf=e,Bt.b.ult.classList.toggle("rdy",e))},mode(n){n!==Ra&&(Ra=n,Fm())},dunk(n){!!n!==Mf&&(Mf=!!n,Fm())},ring(n){if(!n){gc&&(gc=!1,Bt.ring.classList.remove("on","ok"));return}gc||(gc=!0,Bt.ring.classList.add("on")),Bt.ring.style.transform=`translate(${n.x-100}px,${n.y-100}px)`;let t=n.target||.8,e=Ca(n.t<t?36+(1-n.t/t)*56:36-(n.t-t)/Math.max(.05,1-t)*26,4,96);Bt.r2.setAttribute("r",e),Bt.r3.setAttribute("r",e),Bt.ring.classList.toggle("ok",!!n.ok)},energy(n,t){let e=Math.round(n*50)/50;e!==Bt.en&&(Bt.en=e,Bt.stick.style.setProperty("--en",e)),Bt.stick.classList.toggle("tired",!!t)},hint(n){Bt.hint.classList.toggle("on",!!n),n&&Ve(Bt.hint,n)},toast(n,t={}){for(;Bt.toasts.children.length>1;)Bt.toasts.firstChild.remove();let e=wf("<p><span></span></p>");e.firstChild.textContent=n;let i=t.col||"#ffffff";e.style.setProperty("--tc",i),e.style.setProperty("--ti",K1(i.length===7?i:"#ffffff")),Bt.toasts.append(e),setTimeout(()=>e.remove(),t.dur||1300)},warn(n,t){let e=n!=null;e&&(Bt.warn.style.transform=`translate(${n}px,${t}px)`),e!==Bt.wOn&&(Bt.wOn=e,Bt.warn.classList.toggle("on",e))}},pt={input:gs,hud:hr,get hero(){return Yn},get rival(){return ps},get muted(){return yf},get screenName(){return ms},init(n={}){Lm=n,jt=It("#ui")||document.body.appendChild(wf('<div id="ui"></div>')),jt.innerHTML=Uw,Object.assign(Bt,{menu:It(".menu",jt),match:It(".match",jt),me:It(".me",jt),op:It(".op",jt),sa:It(".me .sc",jt),sb:It(".op .sc",jt),za:It(".me .zn i",jt),zb:It(".op .zn i",jt),ck:It(".ck",jt),ckb:It(".ck b",jt),goal:It(".ck span",jt),stick:It(".stick",jt),knob:It(".stick i",jt),ring:It(".ring",jt),r2:It(".r2",jt),r3:It(".r3",jt),hint:It(".hint",jt),toasts:It(".toasts",jt),warn:It(".warn",jt),b:{main:It(".btn.main",jt),alt:It(".btn.alt",jt),ult:It(".btn.ult",jt)}}),It(".btn.ult em",jt).style.clipPath=G1(14,37),It(".warn",jt).style.setProperty("--bs",G1(9,30)),Yn=ur.get("hero","ren"),(!ds(Yn)||!fr(Yn))&&(Yn="ren"),It(".menu .prev",jt).onclick=()=>xc(-1),It(".menu .next",jt).onclick=()=>xc(1),It(".mute",jt).onclick=()=>Im(!yf),It(".go",jt).onclick=()=>{fr(Yn)&&On("play",Yn,ps)},It(".a2hs button",jt).onclick=()=>{ur.set("a2hs",!0),It(".a2hs",jt).hidden=!0};let t=It(".swipe",jt),e=null;t.addEventListener("pointerdown",i=>{e=[i.clientX,i.clientY],Nm(t,i)}),t.addEventListener("pointermove",i=>{if(!e)return;let s=i.clientX-e[0];On("drag",s),Math.abs(s)>56&&Math.abs(s)>Math.abs(i.clientY-e[1])&&(e=null,On("drag",0),xc(s<0?1:-1))});for(let i of["pointerup","pointercancel"])t.addEventListener(i,()=>{e=null,On("drag",0)});It(".pz",jt).addEventListener("click",()=>{Mc(),On("pause")}),jt.addEventListener("click",i=>{let s=i.target.closest?.("[data-a]")?.dataset.a;s&&(s==="mute"?Im(!yf):On(s))}),It(".cine",jt).addEventListener("pointerdown",i=>{i.preventDefault(),tx()}),It(".edit",jt).addEventListener("pointerdown",i=>{i.target===i.currentTarget&&W1==="play"&&Bt.edit?.classList.toggle("peek")}),Bt.edit=It(".edit",jt);for(let i of["gesturestart","contextmenu","dblclick","selectstart"])document.addEventListener(i,s=>s.preventDefault());document.addEventListener("touchmove",i=>{i.cancelable&&i.preventDefault()},{passive:!1}),document.addEventListener("visibilitychange",()=>{document.hidden&&ms==="match"&&(Mc(),On("pause"))}),Nw(),Im(ur.get("mute",!1)),Fm(),q1(),Sf(),Fw(),pt.screen("load")},progress(n){let t=Ca(n,0,1);It(".ld-bar i",jt).style.transform=`scaleX(${t})`,It(".ld-bar",jt).setAttribute("aria-valuenow",Math.round(t*100))},loadText(n){Ve(It(".ld-s",jt),n)},screen(n,t={}){ms==="match"&&n!=="match"&&Mc(),ms=n,document.body.dataset.screen=n,jt.dataset.screen=n;for(let e of jt.querySelectorAll(".scr")){let i=e.classList.contains(n)||n==="pause"&&e===Bt.match;e.classList.toggle("show",i),e.inert=!e.classList.contains(n)}n==="menu"&&(t.hero&&(Yn=t.hero),ps=t.rival||null,Sf(),q1(),hr.hint(null)),n!=="match"&&n!=="cine"&&n!=="pause"&&(hr.ring(null),hr.warn(null),hr.hint(null)),n==="result"&&Ow(t),n==="edit"&&pt.editState("play",t)},editState(n,t={}){W1=n;let e=Bt.edit;e.dataset.s=n,e.classList.remove("peek");let i=It("[data-a=save]",e);t.canSave!==void 0&&(i.hidden=!t.canSave),Ve(i,n==="ready"?"\u041F\u043E\u0434\u0435\u043B\u0438\u0442\u044C\u0441\u044F \u0432\u0438\u0434\u0435\u043E":"\u0421\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C \u0432\u0438\u0434\u0435\u043E"),n==="rec"&&Ve(It(".rec span",e),`\u041F\u0438\u0448\u0443 \u0432\u0438\u0434\u0435\u043E ${Math.round((t.k||0)*100)}%`)}}});var Go,Bw,Ef,un,E5,Af,zm,Sc,zw,ex=zn(()=>{To();Io();xo();os();ba();ga();Ho();Go={cross:{d:.3,v:7.4,b:.35},legs:{d:.32,v:2.2,b:.3},behind:{d:.34,v:7,b:.4},spin:{d:.42,v:7.2,b:.4},step:{d:.4,v:7.8,b:0},hesi:{d:.36,v:8.6,b:.75}},Bw={cross:.34,legs:.36,behind:.38,spin:.46,step:.46,hesi:.4},Ef=new Float32Array(us),un=new Float32Array(us),E5=G(0,0,0),Af=G(),zm=G(),Sc=class{constructor(t,e){this.ch=new So(t,e),this.spec=this.ch.spec,this.v=G(),this.mx=0,this.mz=0,this.state="move",this.st=0,this.has=!1,this.hand=-1,this.dph=0,this.ph=0,this.from=new Float32Array(us),this.fadeT=1,this.fadeD=.12,this.cdF=0,this.cdS=0,this.cdJ=0,this.combo=0,this.comboT=0,this.zone=0,this.y=0,this.lag=0,this.exposed=0,this.spd=4.3+t.st.spd*1,this.en=1,this.sprint=!1,this.boost=0,this.sep=0,this.kind="cross",this.runK=0,this.ai=null,this.cine=null,this.stat={pts:0,dunk:0,three:0,ankle:0,block:0,steal:0,perfect:0,ult:0,best:0}}get pos(){return this.ch.pos}set(t,e=.1){this.from.set(this.ch.pose),this.fadeT=0,this.fadeD=e,this.state=t,this.st=0}busy(){return this.state!=="move"}airborne(){return this.state==="block"&&this.st>.13&&this.st<.62}place(t,e,i){this.pos.set(t,0,e),this.v.set(0,0,0),this.ch.yaw=i,this.ch.pitch=this.ch.roll=0,this.ch.sq=1,this.y=0,this.state="move",this.st=0,this.fadeT=1,this.lag=0,this.exposed=0,this.combo=0,this.boost=this.sep=0,this.en=1,this.runK=0,this.ch.last.copy(this.pos)}act(t,{rate:e=1,fade:i=.08,from:s=0,hold:r=!1}={}){this.from.set(this.ch.pose),this.fadeT=0,this.fadeD=i,this.cine={clip:t,t:s,rate:e,hold:r}}dribPos(t){let e=this.ch.scale,i=this.ch.yaw,s=this.hand*(.4-this.runK*.04)*e,r=(.4+this.runK*.42)*e;t.set(this.pos.x+Math.cos(i)*s+Math.sin(i)*r,0,this.pos.z-Math.sin(i)*s+Math.cos(i)*r);let a=.98*e,o=Math.abs(Math.cos(Math.PI*this.dph));return t.y=Jn+(a-Jn)*Math.pow(o,.8),t}update(t,e,i,s){let r=this.ch;this.st+=t,this.fadeT+=t/this.fadeD,this.cdF-=t,this.cdS-=t,this.cdJ-=t,this.lag-=t,this.exposed-=t,this.comboT-=t,this.boost-=t,this.sep-=t,this.comboT<0&&(this.combo=0);let a=1;if(r.ik.L.w=r.ik.R.w=0,this.cine)this.cine.t+=t*this.cine.rate,this.cine.clip instanceof Float32Array?un.set(this.cine.clip):fs(this.cine.clip,this.cine.t,un);else{let o=this.v.x,l=this.v.z,c=this.state==="move"&&Math.hypot(this.mx,this.mz)>.5,f=this.sprint&&c&&this.en>0&&!this.tired;this.run=f,this.en=Pt(this.en+t*(f?-.2:c?.16:.3)),this.en<=0?this.tired=!0:this.en>.3&&(this.tired=!1),this.runK=vn(this.runK,f?1:0,8,t);let u=this.spd*(this.has?.94:1)*(f?1.46:1)*(this.boost>0?1.28:1),h=0,d=0,g=this.state;if(g==="move"){let _=Math.hypot(this.mx,this.mz),v=_>1?1/_:1;this.lag>0&&(u*=.35),h=this.mx*v*u,d=this.mz*v*u;let M=f?7:12;this.v.x=vn(this.v.x,h,M,t),this.v.z=vn(this.v.z,d,M,t)}else if(g==="feint"){let _=Go[this.kind],v=this.kind==="hesi"?on(.2,.3,this.st):1-on(_.d*.55,_.d,this.st),M=this.kind==="hesi"?.15*(1-v):1-v;this.v.x=this.fx*_.v*v+this.mx*this.spd*M,this.v.z=this.fz*_.v*v+this.mz*this.spd*M,this.st>_.d&&(this.boost=_.b,this.set("move",.1))}else if(g==="steal"){let _=this.st<.16?1:0;this.v.x=vn(this.v.x,this.fx*9*_,30,t),this.v.z=vn(this.v.z,this.fz*9*_,30,t),this.st>.5&&this.set("move",.15)}else g==="dunk"||g==="hang"||g==="shoot"?g==="shoot"?this.v.multiplyScalar(Math.exp(-5*t)):this.v.set(0,0,0):g==="block"?(this.st<.3?(this.v.x=vn(this.v.x,this.fx||0,14,t),this.v.z=vn(this.v.z,this.fz||0,14,t)):this.v.multiplyScalar(Math.exp(-3*t)),this.st>.95&&this.set("move",.15)):this.v.multiplyScalar(Math.exp(-7*t));g!=="dunk"&&g!=="hang"&&(this.pos.x=Pt(this.pos.x+this.v.x*t,-Nn.hw+.3,Nn.hw-.3),this.pos.z=Pt(this.pos.z+this.v.z*t,Nn.z0+.5,Nn.z1-.4)),Math.hypot(this.v.x-o,this.v.z-l)>42*t&&g==="move"&&t>0&&Math.random()<6*t&&z.sfx("squeak",{v:.3,rate:se(.9,1.15)});let m=Math.hypot(this.v.x,this.v.z);this.ph+=t*(3+m*2.05);let p=Math.atan2(-this.pos.x,-this.pos.z);if(g==="move"){let _;if(this.has){if(_=p,m>1.2&&(this.run||Math.hypot(this.pos.x,this.pos.z)>9.5))_=Math.atan2(this.v.x,this.v.z);else if(m>1.2){let v=Math.atan2(this.v.x,this.v.z);_=p+Pt(Vl(p,v),-1.9,1.9)*.8}}else _=i?i.has||it.loose!==!0?Math.atan2(i.pos.x-this.pos.x,i.pos.z-this.pos.z):Math.atan2(s.pos.x-this.pos.x,s.pos.z-this.pos.z):p;r.yaw+=Vl(r.yaw,_)*(1-Math.exp(-11*t))}let y=Math.sin(r.yaw),S=Math.cos(r.yaw),T=m>.1?(this.v.x*y+this.v.z*S)/m:0,E=m>.1?(this.v.x*S-this.v.z*y)/m:0;if(g==="move"||g==="feint"){let _=this.has?this.hand<0?Ns:zw:i&&(i.has||i.state==="shoot")?gi:Us;if(lm(un,_,this.ph,E,T,m),rf&&!this.has&&i&&i.has&&!f&&m>.4&&rf(un,this.ph,E,T),sf&&this.runK>.3?sf(un,this.ph,this.runK,this.has?this.hand:0):!this.has&&T>.5?nf(un,this.ph,m/6):this.has&&nf(un,this.ph,m/7,this.hand<0?1:2),this.has){this.dph+=t*(g==="feint"?1/Go[this.kind].d:1.9+m*.1),this.dph>=1&&(this.dph-=1);let v=this._b;this._b=this.dph>.5,this._b&&!v&&(z.sfx("bounce",{v:.55,rate:se(.95,1.06)}),m>3&&Te("dust",Af.set(s.pos.x,.03,s.pos.z),{n:2,spd:.8,size:.16,life:.3})),this.dribPos(Af);let M=this.hand<0?r.ik.R:r.ik.L,C=r.scale;zm.copy(Af),zm.y=Math.max(Af.y+.15*C,.86*C),r.toBody(zm,M.p),M.w=g==="feint"?.5:.95}if(g==="feint"){let v=Go[this.kind],M=Pt(this.st/v.d),C=er[this.kind];C?(fs(C,M*Bw[this.kind],Ef),this.from0>0&&Ef.set(jl(Ef)),Qs(un,un,Ef,Math.min(1,Math.sin(M*Math.PI)*1.6))):un[0]-=Math.sin(M*Math.PI)*.16,un[8]-=E*.4*Math.sin(M*Math.PI),this.kind==="spin"&&(r.yaw=this.y0+J.io(M)*Math.PI*2*this.fs)}}else if(g==="shoot"){let _=Math.min(this.st,this.rel?9:.5)+0;!this.rel&&this.st>.5&&(this.st=Math.min(this.st,1.05)),this.ct=this.rel?this.relClip+(this.st-this.relSt):Math.min(this.st,.5),fs(this.clip,this.ct,un);let v=Pt((this.ct-.15)/.82);this.y=4*v*(1-v)*.62;let M=p;r.yaw+=Vl(r.yaw,M)*(1-Math.exp(-16*t)),this.rel&&this.ct>1.35&&this.set("move",.15)}else if(g==="pump")fs(nn.shoot,this.st<.26?this.st:Math.max(0,.52-this.st),un),this.st>.5&&this.set("move",.1);else if(g==="dunk")this.dunkPose(t,p);else if(g==="hang"){un.set(sc);let _=Math.sin(this.st*7)*Math.exp(-this.st*1.6);r.pitch=-.28*_,this.st>this.hangD&&(this.y=Math.max(0,this.y-(this.st-this.hangD)*9*t*3),r.pitch=vn(r.pitch,0,10,t),this.y<=0&&(this.set("land",.06),z.sfx("bounce",{v:.5,rate:.6}),Te("dust",this.pos,{n:8,spd:2,size:.35})))}else if(g==="land")un.set(Vi),r.pitch=0,this.st>.28&&this.set("move",.2);else if(g==="block"){fs(this.swat?nn.swat:nn.block,this.swat?this.st-this.swat:this.st,un);let _=Pt((this.st-.1)/.56);this.y=4*_*(1-_)*1.05}else g==="steal"?fs(nn.steal,this.st,un):g==="wind"?fs(nn.wind,this.st,un):g==="fall"?(fs(nn.fall,this.st,un),this.st>1.72&&this.set("move",.15)):g==="emote"&&(un.set(this.emote),this.st>this.emD&&this.set("move",.2));this.pos.y=this.y,(g==="move"||g==="fall"||g==="feint"||g==="steal")&&(this.y=Math.max(0,this.y-6*t))}Qs(r.pose,this.from,un,Pt(J.out(Pt(this.fadeT)))),this.fadeT>=1&&r.pose.set(un),r.solve()}dunkPose(t,e){let i=this.ch,s=this.dk;s.u+=t/s.dur;let r=s.u;fs(s.clip,Math.min(r,.999),un);let a=on(.08,zr-.03,r),o=i.scale,l=3.2-2.18*o;this.pos.x=ut(s.x0,s.x1,a),this.pos.z=ut(s.z0,s.z1,a);let c=Pt((r-.1)/(.5-.1));this.y=r<.5?s.peak*(1-(1-c)**2):ut(s.peak,l,on(.5,zr,r)),r<.1&&(this.y=0);let f=Math.atan2(s.x1-s.x0,s.z1-s.z0);s.d<.5&&(f=e),i.yaw+=Vl(i.yaw,f)*.3,i.spin=0,i.pitch=0,s.name==="spin360"&&(i.yaw=f-J.io(Pt((r-.14)/.46))*Math.PI*2),s.name==="flip"&&(i.pitch=J.io(Pt((r-.15)/.4))*Math.PI*2)}},zw=jl(Ns)});async function ix(n,t,e,i,s){let r=window.MediaRecorder;if(!r||!n.captureStream)throw new Error("unsupported");let a=["video/mp4;codecs=avc1.42E01E,mp4a.40.2","video/mp4","video/webm;codecs=vp9,opus","video/webm"].find(u=>r.isTypeSupported(u));if(!a)throw new Error("unsupported");let o=n.captureStream(60);z.stream?.()?.getAudioTracks().forEach(u=>o.addTrack(u));let c=new r(o,{mimeType:a,videoBitsPerSecond:12e6}),f=[];return c.ondataavailable=u=>u.data.size&&f.push(u.data),new Promise((u,h)=>{c.onerror=h,c.onstop=()=>{u(new File(f,"dunk-edit."+(a.includes("mp4")?"mp4":"webm"),{type:a.split(";")[0]}))},c.start(500),s?.("rec"),vs.start(t,e,i,()=>setTimeout(()=>c.state!=="inactive"&&c.stop(),150))})}var Rf,km,Wo,wc,Tc,Wr,Tn,nx,_e,dr,qr,Ia,Ht,Xr,vs,Cf,Pf=zn(()=>{xo();os();Ho();Fo();ba();ga();Io();Rf=330,km=[],Wo=0,wc=0,Tc=0,Wr=[],Tn={clips:[],reset(){this.clips=[],Wr=[],Wo=wc=0,Tc=0},cut(){for(let n of Wr)this.save(n);Wr=[],wc=0},push(n,t,e,i){if(i<=0)return;Tc+=i;let s=n.ch.skel.boneMatrices.length,r=km[Wo];(!r||r.a.length!==s)&&(r=km[Wo]={a:new Float32Array(s),b:new Float32Array(s),p:new Float32Array(3),t:0}),r.a.set(n.ch.skel.boneMatrices),r.b.set(t.ch.skel.boneMatrices),r.p[0]=e.pos.x,r.p[1]=e.pos.y,r.p[2]=e.pos.z,r.t=Tc,Wo=(Wo+1)%Rf,wc=Math.min(Rf,wc+1);for(let a=Wr.length-1;a>=0;a--)Tc>Wr[a].t+.8&&(this.save(Wr[a]),Wr.splice(a,1))},mark(n,t,e,i=0,s=0){Wr.push({kind:n,hero:t===it.hero,rank:e,t:Tc+i,pts:s})},save(n){let t=[];for(let s=wc-1;s>=0;s--){let r=km[(Wo-1-s+Rf*2)%Rf];r.t>=n.t-1.9&&r.t<=n.t+.8&&t.push({a:r.a.slice(),b:r.b.slice(),p:r.p.slice(),t:r.t-n.t})}if(t.length<20||t[0].t>-.3)return;this.clips.push({...n,fr:t});let e=this.clips.filter(s=>s.hero),i=this.clips.length>9?this.clips.reduce((s,r)=>r.rank+(r.hero?5:0)<s.rank+(s.hero?5:0)?r:s):null;i&&this.clips.splice(this.clips.indexOf(i),1)},count(){return this.cut(),this.clips.length}},nx={ult:["\u0417\u041E\u041D\u0410","\u6975"],poster:["\u041F\u041E\u0421\u0422\u0415\u0420","\u30C9\u30A9\u30F3"],dunk:["\u0414\u0410\u041D\u041A","\u30C9\u30AC\u30A1\u30F3"],three:["\u0418\u0417 \u041A\u041E\u0421\u041C\u041E\u0421\u0410","\u30B9\u30D1\u30C3"],perfect:["\u0418\u0414\u0415\u0410\u041B\u042C\u041D\u041E","\u30B9\u30C3"],ankle:["\u0423\u041F\u0410\u041B","\u30BA\u30B6\u30A1"],block:["\u041D\u0415\u0422","\u30C9\u30AC\u30C3"],steal:["\u041C\u041E\u0401","\u30D0\u30B7\u30C3"],shot:["\u0427\u0418\u0421\u0422\u041E","\u30B9\u30D1\u30C3"]},_e=G(),dr=G(),qr=G(),Ia=G(),Ht=null,Xr=null,vs={get on(){return!!Ht},length:11,start(n,t,e,i){this.stop();let s=Tn.clips.filter(a=>a.hero).sort((a,o)=>o.rank-a.rank).slice(0,5);if(s.length<3&&(s=s.concat(Tn.clips.filter(a=>!a.hero).sort((a,o)=>o.rank-a.rank).slice(0,3-s.length))),!s.length){i();return}let r=s[0];s=s.filter(a=>a!==r).sort((a,o)=>a.t-o.t),s.push(r),ko(),ht.visible=!0,n.cine=t.cine=null;for(let a of[n,t])a.ch.playback=!0,a.ch.visible=!0,a.ch.auraTo=0,a.ch.clearGhosts(),a.ch.sil(0);Xr||=new lr({color:"#fff",color2:"#fff",width:.16,n:26,add:!0}),Ht={h:n,r:t,cl:s,t:0,done:i,i:-1,seg:-1,win:e,ofs:2,last:-1},z.lowpass(2e4,.01),z.rate(1,.01),z.duck(1,.01),z.music(null,{fade:.15}),z.prepare?.("edit"),it.mode="edit",this.length=(Ht.ofs+s.length*4+5)*Wi,bt.barsTo=innerWidth<innerHeight?.035:.07},stop(){if(Ht){for(let n of[Ht.h,Ht.r])n.ch.playback=!1,n.ch.sil(0),n.ch.visible=!0,n.ch.face(0);Ce(null),he.visible=!0,Xr?.clear(),bt.barsTo=0,bt.linesHold=0,it.cam=null,Ht=null}},skip(){if(Ht){let n=Ht.done;this.stop(),n()}},update(n){if(!Ht)return;let{h:t,r:e}=Ht;if(Ht.t+=n,!Ht.mus&&Ht.t>=Wi-.02)Ht.mus=1,Ht.t=Wi,z.music("edit",{fade:0,v:1,restart:!0});else if(Ht.mus){let d=Wi+z.musicTime();Math.abs(d-Ht.t)<.6&&(Ht.t=Math.max(Ht.t-n*.5,ut(Ht.t,d,.25)))}let i=Ht.t/Wi;if(ht.update(n),i<Ht.ofs){if(Ht.seg!==0){Ht.seg=0;let d=t.spec;t.ch.playback=!1,t.pos.set(0,0,4),t.ch.yaw=0,t.ch.pitch=0,t.y=0,t.act(Br,{fade:.001,hold:!0}),t.ch.face(1),e.ch.visible=!1,ht.visible=!1,he.visible=!1,Ce(1,"#0a0508","#2a2026",d.c1),z.sfx("heartbeat",{v:.8}),rs([.4,"#0a0508","#ffffff",.42]),yn(g=>{t.ch.headPos(_e),qt(dr.set(_e.x+.1,_e.y,_e.z+(.75-g*.22)*Jt()),qr.set(_e.x,_e.y,_e.z),40,-.12+g*.1)})}i>1&&Ht.seg===0&&!Ht.nm&&(Ht.nm=1,Je(t.spec.name,{font:"dela",size:.8,y:-.35,rot:-.08,col:"#fff",stroke:t.spec.c1,dur:.5,anim:"slam"}),z.sfx("don",{v:.8}),le(.6,.04)),t.update(n,n,e,ht),t.ch.update(n,n);return}let s=i-Ht.ofs,r=Math.floor(s/4),a=s-r*4;if(xi.hype(.7),r>=Ht.cl.length)return this.outro(s-Ht.cl.length*4,n);let o=Ht.cl[r],l=o.hero?t:e,c=o.hero?e:t,f=l.spec,u=r*100+(a<1?0:a<2?1:a<2.5?2:a<3?3:a<3.5?4:5);r!==Ht.i&&(Ht.i=r,t.ch.playback=e.ch.playback=!0,ht.visible=!0,Xr.clear(),Xr.set?.({color:f.auraB,color2:f.aura,width:.2}),t.ch.visible=e.ch.visible=!0,t.ch.clearGhosts(),e.ch.clearGhosts(),l.ch.face(1),c.ch.face(3),Ht.pat=ke([0,1,2]),Ht.sd=Math.random()<.5?-1:1);let h=a<1?ut(-1.75,-.55,a):a<1.35?ut(-.55,-.3,(a-1)/.35):a<2?ut(-.3,0,((a-1.35)/.65)**1.4):a<3?ut(0,.12,a-2):ut(.12,.78,a-3);this.pose(o,h),Ht.now=h,u!==Ht.seg&&(Ht.seg=u,this.cut(u%100,o,l,c,f,r)),a<2&&Math.floor(Ht.t*14)!==Ht.last&&(Ht.last=Math.floor(Ht.t*14),a<1&&l.ch.ghost(.22,.55)),Xr.on=!0,Xr.push(ht.pos),Xr.update(n),t.ch.update(n,n),e.ch.update(n,n)},pose(n,t){let e=n.fr,i=1;for(;i<e.length-1&&e[i].t<t;)i++;let s=e[i-1],r=e[i],a=Pt((t-s.t)/Math.max(1e-4,r.t-s.t)),o=Math.hypot(s.p[0]-r.p[0],s.p[1]-r.p[1],s.p[2]-r.p[2])>1.5;for(let[l,c]of[[Ht.h.ch,"a"],[Ht.r.ch,"b"]]){let f=l.skel.boneMatrices,u=s[c],h=r[c];for(let d=0;d<f.length;d++)f[d]=u[d]+(h[d]-u[d])*a;l.skel.boneTexture.needsUpdate=!0}ht.pos.set(ut(s.p[0],r.p[0],o?1:a),ut(s.p[1],r.p[1],o?1:a),ut(s.p[2],r.p[2],o?1:a))},subject(n,t){return n.ch.chestPos(t)},cut(n,t,e,i,s,r){let a=Jt(),o=Ht.sd,l=["ult","poster","dunk"].includes(t.kind),c=["three","perfect","shot"].includes(t.kind),f=h=>(e.ch.chestPos(h),h),u=[h=>{f(_e),qt(dr.set(_e.x+o*(2.7-h)*a,.55,_e.z+2*a),qr.set(_e.x,_e.y+.1,_e.z),56,o*.14)},h=>{f(_e),e.ch.headPos(Ia),qt(dr.set(Ia.x-o*.85*a,Ia.y-.1,Ia.z+(1.1-h*.3)*a),qr.set(Ia.x,Ia.y-.12,Ia.z),48,-o*.15)},h=>{f(_e),qt(dr.set(_e.x-o*3.2*a,1.5,_e.z+.5),qr.set(_e.x,_e.y+.1,_e.z),50,o*.08)},h=>{f(_e),qt(dr.set(_e.x+o*1.2,_e.y+2.2,_e.z+1.7*a),qr.set(_e.x,_e.y,_e.z),58,o*.22)},h=>{qt(dr.set(o*1.6,3.5+h*.3,-1),qr.set(ut(0,f(_e).x,.8),ut(3,_e.y+.3,.8),_e.z*.8),64,-o*.1)},h=>{qt(dr.set(o*(2-h*.5)*a,.5,2.5*a),qr.set(0,2.7,.1),58,o*.12)},h=>{_e.copy(ht.pos),qt(dr.set(_e.x+o*.6,Math.max(.6,_e.y-.7*a),_e.z+1.9*a),qr.set(_e.x,_e.y+.1,_e.z),58,o*.1)}];if(n===0)Ce(null),he.visible=!0,Cf(Ht.h,0),Cf(Ht.r,0),yn(u[ke([0,2])]),Ne("#fff",.55),le(.5,.04,.22,.8),bt.linesHold=.35,z.sfx("whoosh",{v:.35});else if(n===1)Ht.sd=-o,Math.random()<.55&&(Ce(ke([0,1,0]),s.voidA,s.voidB,s.voidC,se(-.8,.8)),he.visible=!1,i.ch.visible=t.kind==="ankle"||t.kind==="block"||t.kind==="steal",Math.random()<.4&&e.ch.sil(1,s.ink)),yn(u[ke(c?[1,6]:[1,0,3])]),bt.linesHold=.15,le(.35,.03,.08,.4);else if(n===2){Ce(null),he.visible=!0,e.ch.sil(0),i.ch.visible=!0,yn(u[l?ke([4,5]):c?5:ke([0,2])]),Ls(l||c?_e.set(0,ge.y,0):ht.pos),Wn(s.c2),le(1.2,.06,.25,1),bt.linesHold=0;let h=nx[t.kind]||nx.shot;Je(h[0],{font:"dela",size:.92,y:.34,rot:ke([-.09,.08]),col:"#fff",stroke:s.c1,dur:Wi*1.4,anim:"slam"}),ai(h[1],{col:s.c2,side:o}),Te("spark",ht.pos,{n:26,col:s.auraB,spd:9,life:.5}),Xn(l||c?_e.set(0,ge.y,0):ht.pos,{col:s.aura,r:3,life:.5,axis:"y",width:.2}),z.sfx(l?"slam":"impact",{v:.55}),(l||c)&&he.swish(1)}else n===3?(Ce(2,s.voidA,s.voidB,s.voidC,se(-.4,.4)),he.visible=!1,e.ch.sil(1,s.ink),i.ch.sil(1,s.voidB),yn(u[ke([2,0,3])]),le(.5,.05,.1,.3)):n===4?(Ce(null),he.visible=!0,Cf(Ht.h,0),Cf(Ht.r,0),yn(u[ke([0,3,1])]),Ne(s.c2,.45),le(.4,.03,.1)):(yn(u[ke([2,5])]),bt.tear=.1,le(.35,.03,.15))},outro(n,t){let{h:e,r:i}=Ht,s=e.spec;if(Ht.seg!==9999&&(Ht.seg=9999,e.ch.playback=i.ch.playback=!1,i.ch.visible=!1,he.visible=!1,Xr.clear(),ht.visible=!0,e.ch.sil(0),e.pos.set(0,0,4),e.y=0,e.ch.pitch=e.ch.roll=0,e.ch.yaw=.15,e.act(ke([Co,Fr,Ro]),{fade:.001,hold:!0}),e.ch.face(0),e.ch.auraTo=1,Ce(2,"#ffffff",s.voidB,s.voidA,.25),Wn(s.c2),le(1.2,.06,.2,1),z.sfx("impact",{v:.6}),yn(r=>qt(_e.set(.5-r*.12,.75,4+(3.1-r*.22)*Jt()),dr.set(0,1.12,4),46,-.06))),n>1&&!Ht.o1&&(Ht.o1=1,Je(s.name,{font:"dela",size:.85,y:.5,rot:-.06,col:"#fff",stroke:s.c1,dur:1.8,anim:"slam"}),le(.5,.03)),n>2&&!Ht.o2&&(Ht.o2=1,Je("\u0414\u0410\u041D\u041A",{font:"dela",size:.3,y:-.72,rot:-.06,col:s.c2,stroke:s.ink,dur:1.4,anim:"slam"}),le(.4,.03),rs([.05,"#0a0508","#fff"],[.05,"#fff","#0a0508"])),e.update(t,t,i,ht),e.ch.palm(-1,ht.pos),e.ch.update(t,t),n>5){let r=Ht.done;this.stop(),r()}}},Cf=(n,t)=>n.ch.sil(t)});function sx(n,t,e){ht.visible=!0,e.B.st="cine",n.cine=t.cine=null,n.state=t.state="move",n.v.set(0,0,0),t.v.set(0,0,0),n.y=t.y=0,Xt.play(Vw(n,t,e))}function*Hw(n,t,e){let i=n.spec,s=n.ch;kw(n),he.visible=!1,t.ch.visible=!1,s.meshes.shadow.visible=!1,s.clearGhosts(),n.act(Br,{fade:.01,hold:!0}),s.face(1),s.auraTo=1.2,it.eye=n,ht.visible=!1,z.duck(.12,.05),z.sfx("heartbeat"),z.sfx("reverse",{v:.7}),Wn(i.c2),pi(.1),Ce(1,i.voidA,i.voidB,i.voidC),bt.barsTo=va()?.045:.09,bt.linesHold=.25,sn(a=>{s.headPos(lt);let o=s.yaw,l=(.62-a*.1)*Jt(),c=.16-a*.1;qt(we.set(lt.x+Math.sin(o)*l+Math.cos(o)*c,lt.y+0,lt.z+Math.cos(o)*l-Math.sin(o)*c),Ke.set(lt.x,lt.y+.01,lt.z),42,-.12+a*.06)}),yield Wi,z.sfx("charge"),ai(i.kanji,{col:i.c2,side:1}),le(.3,.03),yield Wi,rs([.05,"#0a0508",i.c2],[.05,i.c2,"#0a0508"],[.04,"#0a0508","#ffffff"]),z.sfx("drop"),z.sfx("whooshBig"),le(.8,.05,.2,1),bt.tear=.2;let r=n.spec.ult.split(" ");Je(r[0].toUpperCase(),{font:"dela",size:.9,y:.16,rot:-.07,col:"#fff",stroke:i.c1,dur:1.05,anim:"slam"}),Je(r.slice(1).join(" ").toUpperCase(),{font:"dela",size:.72,y:-.12,rot:-.07,col:i.c2,stroke:i.ink,dur:1.05,anim:"slam",delay:.1}),n.act(Po,{fade:.1,hold:!0}),Ce(2,i.voidA,i.voidB,i.voidC,.3),sn(a=>{s.chestPos(lt);let o=s.yaw+.5+a*.35,l=(3-a*.5)*Jt();qt(we.set(lt.x+Math.sin(o)*l,.45,lt.z+Math.cos(o)*l),Ke.set(lt.x,.95,lt.z),50,.12)}),yield Wi*2.4,bt.linesHold=0}function Ii(n,t){Ce(null),he.visible=!0,t.ch.visible=!0,ht.visible=!0,n.ch.meshes.shadow.visible=!0}function Lf(n,t,e){let{x0:i,z0:s,dur:r,peak:a=1.7,x1:o=0,z1:l=.47,spin:c=0,flip:f=0}=e,u=n.ch.scale,h=3.2-2.18*u;n.act(nn[t],{fade:.05,rate:0});let d=n.cine,g=Math.atan2(o-i,l-s);Xt.tween(r,x=>{d.t=x*zr;let m=on(.05,.97,x);n.pos.x=ut(i,o,m),n.pos.z=ut(s,l,m);let p=Pt(x/.62);n.y=n.pos.y=x<.62?a*(1-(1-p)**2):ut(a,h,on(.62,1,x)),n.ch.yaw=g+(c?-En.io(Pt((x-.1)/.6))*Math.PI*2*c:0),n.ch.pitch=f?En.io(Pt((x-.1)/.5))*Math.PI*2*f:0},En.lin)}function*Ac(n,t,e){if(n!==it.rival||it.auto)return!1;Xt.wantTap=!0,Xt.tapped=0;let i=Xt.ts;Xt.ts=.07,z.lowpass(500,.05),z.sfx("tick");let s=performance.now(),r=950,a=!1;for(bt.linesHold=.4,pt.hud.toast("\u0411\u0435\u0439 \u043F\u043E \u044D\u043A\u0440\u0430\u043D\u0443!",{col:"#ffd400"});performance.now()-s<r;){let o=(performance.now()-s)/r;if(pt.hud.ring({x:innerWidth/2,y:innerHeight*.46,t:o,target:.72,ok:.13,big:!0}),Xt.tapped){a=Math.abs((Xt.tapped-s)/r-.72)<.12;break}yield 1e-4}return pt.hud.ring(null),Xt.wantTap=!1,Xt.ts=i,bt.linesHold=0,z.lowpass(2e4,.05),a}function*Rc(n,t,e){z.duck(1,.2);let i=n.ch.palm(-1,G());Ce(null),he.visible=!0,t.ch.visible=!0,n.ch.sil(0),t.pos.set(i.x+.35,0,i.z+.5),t.y=t.pos.y=1.25,t.ch.yaw=Math.atan2(n.pos.x-t.pos.x,n.pos.z-t.pos.z),t.act(nn.swat,{fade:.02}),t.ch.auraTo=1,e.B.st="cine",ht.pos.copy(i),Wn(t.spec.c2),pi(.16),z.sfx("block"),z.sfx("impact"),z.sfx("shatter",{v:.6}),le(1.2,.06,.2,1),t.stat.block++,e.elem(t,i,40),Xn(i,{col:t.spec.aura,r:3,life:.5,axis:G(.3,.2,1),width:.25}),Xo("\u041D\u0415 \u0421\u0415\u0413\u041E\u0414\u041D\u042F",t),ai("\u30AC\u30AD\u30A3\u30F3",{col:t.spec.c2,side:-1}),Tn.mark("block",t,8,0),Xt.ts=.35;let s=G(-3,5,7);n.act(nn.fall),Xt.tween(1,(r,a)=>{ht.pos.addScaledVector(s,a),s.y-=9*a,n.pos.z+=2.4*a,n.y=n.pos.y=Math.max(0,n.pos.y-1.7*a),t.y=t.pos.y=Math.max(0,t.pos.y-1.2*a)},En.lin),Yr(G(i.x,1.9,i.z),3.4,1.1,.9,-.5,56,.1),yield .5,Xt.ts=1,yield .7}function Df(n,t,e,i={}){let s=n.spec;e.B.st="free",e.B.dead=!0,e.B.who=n,ht.pos.set(0,ge.y-.1,0),e.B.v.set(se(-1,1),-18,1),e.trail(s.auraB,s.aura,.22,!0),he.swish(1),he.clang(1.6),i.shatter&&(he.shatter(),z.sfx("shatter")),z.duck(1,.05),z.sfx("slam"),z.sfx("impact"),z.sfx("drop",{v:.8}),Ls(pr),rs([.06,"#0a0508","#ffffff",.4],[.05,"#ffffff","#0a0508",.45],[.06,"#0a0508",s.c2,.42],[.05,s.c2,"#0a0508",.5],[.05,"#ffffff",s.c1,.45]),pi(.16),le(1.5,.07,.25,1),Ne(s.auraB,0),Xn(pr,{col:s.auraB,r:4,life:.6,axis:"y",width:.3}),Xn(we.set(0,.05,.2),{col:s.aura,r:6,life:.8,axis:"y",width:.25}),Vr(we.set(0,.01,.3),{r:3.2,col:s.aura}),Bo(we.set(0,0,0),{col:s.aura,r:.9,h:12,life:.7}),e.elem(n,pr,60),Te("rock",we.set(0,.1,.3),{n:22,spd:7,size:.22,life:1}),Te("dust",we.set(0,.1,.3),{n:20,spd:5,size:.7,life:.8}),xi.hype(1),Tn.mark("ult",n,10,0,3),n.ch.face(2)}function Uf(n){n.ch.pitch=0,n.act(sc,{fade:.08,hold:!0}),n.y=n.pos.y=ge.y-2.2*n.ch.scale+.07,Xt.tween(1.2,t=>{n.ch.pitch=-Math.sin(t*9)*.26*(1-t)},En.lin)}function Cc(n,t,e){n.act(nn.fall,{fade:.05}),n.ch.face(3),Xt.tween(.7,(i,s)=>{n.pos.x+=t*s*(1-i),n.pos.z+=e*s*(1-i),n.y=n.pos.y=Math.sin(Pt(i)*Math.PI)*.5},En.lin)}function*Nf(n,t,e){it.eye=null,Yr(G(0,2.2,.4),3.1,.9,.8,.5,56,-.1,.15),Xt.ts=.4,yield .32,e.score(),Xt.ts=1,yield .4,Ne("#fff",.5),bt.tear=.1,z.sfx("whoosh"),le(.4,.03,.12),sn(i=>{n.ch.headPos(lt),qt(we.set(lt.x+.75,lt.y-.35,lt.z+(1.35-i*.15)*Jt()),Ke.set(lt.x+.02,lt.y+.02,lt.z),46,.16)}),yield .75,Xt.tween(.22,i=>{n.y=n.pos.y=ut(ge.y-2.2*n.ch.scale,0,i)},En.in),n.act(Vi,{fade:.1,hold:!0}),yield .24,le(.5),z.sfx("bounce",{rate:.6}),Te("dust",n.pos,{n:12,spd:3,size:.5}),n.act(Po,{fade:.2,hold:!0}),n.ch.yaw=.3,sn(i=>qt(we.set(n.pos.x+.8,.7,n.pos.z+(2.6-i*.3)*Jt()),Ke.set(n.pos.x,.95,n.pos.z),48,.07)),yield .75}function*Vw(n,t,e){let i=n.pos.x,s=Math.max(n.pos.z,3.4);n.pos.z=s,t.pos.set(i*.45,0,s*.45),If(t,n.pos),t.act(gi,{hold:!0}),t.ch.face(3),yield*Hw(n,t,e);let r=yield*{ren:Gw,yuki:Ww,kai:qw,kage:Xw,ryuga:Yw}[n.spec.id](n,t,e,i,s);bt.barsTo=0,bt.linesHold=0,z.duck(1,.2),e.done(r!==!1)}function*Gw(n,t,e,i,s){let r=n.spec,a=n.ch;Da||=new xf(r.aura,r.auraB),Da.visible=!0,Ce(4,r.voidA,r.voidB,r.voidC),n.act(Or,{fade:.1,hold:!0}),a.face(2),z.sfx("roar"),z.sfx("fire"),Ne(r.c2,.8),le(1,.04,.1),Xt.tween(1.3,f=>{let u=f*8.5+1;La.set(n.pos.x+Math.sin(u)*(1.5-f*.3),.3+f*2.6,n.pos.z+Math.cos(u)*(1.5-f*.3)),qo.set(Math.cos(u),.35,-Math.sin(u)).normalize(),Te("ember",lt.copy(La),{n:2,col:r.aura,col2:r.auraB,spd:2,size:.14})},En.lin),Yr(G(n.pos.x,1.35,n.pos.z),3.3,.5,a.yaw+.5,-.5,50,.1),yield 1.25,Ii(n,t),Ec(n,e),a.face(1),Ne("#fff",.9),z.sfx("dash"),z.sfx("whooshBig"),n.act(Br,{fade:.03,hold:!0}),bt.linesHold=.8;let o=2.9,l=i*(o/s);If(n,pr);let c=0;if(Xt.tween(.42,(f,u)=>{n.pos.x=ut(i,l,f),n.pos.z=ut(s,o,f),La.set(n.pos.x+.5,1.3,n.pos.z+.9),qo.set(-i,0,-s).normalize(),c+=u,c>.05&&(c=0,a.ghost(.35,.9),Te("ember",a.chestPos(lt),{n:5,col:r.aura,col2:r.auraB,spd:3}))},En.in),sn(f=>qt(we.set(n.pos.x+2.6*Jt(),.75,n.pos.z+1),Ke.set(n.pos.x-.2,1,n.pos.z-.5),58,-.13)),yield .28,Cc(t,5,2),z.sfx("impact",{v:.6}),Wn(r.c2),le(.6,.03),yield .14,bt.linesHold=.4,Lf(n,"tomahawk",{x0:n.pos.x,z0:n.pos.z,dur:1.35,peak:1.9}),z.sfx("whooshBig"),Vr(n.pos,{r:1.4,col:r.aura}),Te("dust",n.pos,{n:16,spd:4,size:.5}),sn(f=>{a.chestPos(lt),qt(we.set(-1.7*Jt(),.35,1.3+1.9*Jt()),Ke.set(lt.x,lt.y+.35,lt.z),60,-.14)}),Xt.tween(1.3,f=>{let u=f*5;La.set(n.pos.x+Math.sin(u)*.9,n.y+1.2+f*.9,n.pos.z+.8+Math.cos(u)*.5),qo.set(-.2,.6,-1).normalize()},En.lin),yield .55,Ce(4,"#14060a",r.voidA,r.voidB),he.visible=!1,t.ch.visible=!1,z.sfx("roar",{v:.8,rate:.85}),rs([.05,"#0a0508","#fff",.4],[.05,"#fff","#0a0508",.4]),Xt.ts=.3,le(.7,.05),Xt.tween(.3,f=>{La.set(n.pos.x+.1,n.y+2.6,n.pos.z-.55),qo.set(.12,-.05,1).normalize()},En.lin),sn(f=>{a.chestPos(lt),qt(we.set(lt.x+1.1,lt.y-.75,lt.z+(3.1-f*.5)*Jt()),Ke.set(lt.x,lt.y+.35,lt.z),58,.1)}),yield .24,Ii(n,t),yield*Ac(n,t,e))return Da.visible=!1,yield*Rc(n,t,e),!1;Xt.ts=1,Ne("#fff",.6),sn(f=>{a.chestPos(lt),qt(we.set(1.6,3.6,-1),Ke.set(lt.x,lt.y+.3,lt.z),64,.1)}),yield Math.max(.05,1.35-.79-.02),Df(n,t,e,{shatter:!0}),Uf(n),Xt.tween(1,f=>{La.set(Math.sin(f*5)*2.2,3+f*9,Math.cos(f*5)*2.2-1),qo.set(0,1,-.2).normalize()},En.in),Xo("\u0421\u0413\u041E\u0420\u0415\u041B",n),ai("\u30B4\u30A9\u30A9",{col:r.c2,side:1}),yield*Nf(n,t,e)}function*Ww(n,t,e,i,s){let r=n.spec,a=n.ch;Ce(3,r.voidA,"#1f6fe0",r.voidC),Ec(n,e),ht.visible=!0,n.act(ef,{fade:.15,hold:!0}),z.sfx("ice"),Ne("#fff",.8),Xn(we.set(i,.03,s),{col:r.auraB,r:3,life:1,axis:"y",width:.15}),Xt.tween(.9,()=>{Math.random()<.7&&Te("snow",lt.set(i+se(-1.6,1.6),se(0,1),s+se(-1.6,1.6)),{n:2,col:"#fff",col2:r.aura,spd:.6,dir:G(0,1.4,0),size:.12,life:1})},En.lin),Yr(G(i,1.45,s),3.4,.4,a.yaw-.5,.6,52,-.1,.25),yield .85,Ii(n,t),Ne("#fff",.5),n.act(nn.cannon,{fade:.06}),z.sfx("charge"),sn(c=>{qt(we.set(i+1.4,.35,s+2.3*Jt()),Ke.set(i,1.6+c*.5,s-.3),58,.1)}),Xt.tween(.55,c=>{n.y=n.pos.y=Math.max(0,c-.3)*.8},En.out),yield .55,e.B.st="cine";let o=a.palm(-1,G());e.trail("#ffffff",r.aura,.3,!0),e.btrail.clear(),ht.setGlow(r.aura,1),z.sfx("whooshBig"),z.sfx("impact",{v:.8}),Wn(r.c2),pi(.08),le(.9,.05,.1,1),Bo(we.set(o.x,0,o.z),{col:r.aura,r:.5,h:40,life:.6}),Xn(o,{col:"#fff",r:2.4,life:.5,axis:"y",width:.2}),e.elem(n,o,30),ai("\u30D2\u30E5\u30F3",{col:r.c2,side:1}),Xt.tween(.8,c=>{ht.pos.set(o.x,o.y+c*c*60,o.z-c*2)},En.lin),yield .3,sn(c=>qt(we.set(ht.pos.x+.5,ht.pos.y-2.4*Jt(),ht.pos.z+1.1*Jt()),Ke.copy(ht.pos),66,c*.5)),bt.linesHold=.8,yield .5,Ce(3,"#050a24","#12408f","#fff"),he.visible=!1,t.ch.visible=a.visible=!1,bt.linesHold=0,e.btrail.clear();let l=G(0,100,0);if(ht.pos.copy(l),oi.visible=!0,oi.pos.set(1.6,101.5,-14),oi.scale=5.2,oi.col="#e8f6ff",z.lowpass(260,.05),z.sfx("ice",{v:.6,rate:.7}),Ne("#fff",.7),sn(c=>qt(we.set(-.5+c*.3,99.6,2.5*Jt()),Ke.set(.12,100.3,0),48,.15-c*.12)),Xt.tween(1,c=>{ht.pos.set(0,100+Math.sin(c*3)*.12,0),ht.spin.set(0,1.5,0)},En.lin),Je("\u6708",{font:"reggae",size:.5,x:-.45,y:.5,col:"#fff",stroke:"#0b2a6e",dur:.95,anim:"zoom"}),Te("glint",l,{n:6,col:"#fff",size:.7,life:.8,spd:.3}),yield .72,Te("glass",l,{n:16,col:r.aura,spd:1.2,size:.16,life:.8}),z.sfx("perfect"),yield .28,z.lowpass(2e4,.05),Ii(n,t),oi.visible=!1,a.visible=t.ch.visible=!0,n.y=n.pos.y=0,n.act(tr,{fade:.01,hold:!0}),n.ch.yaw=0,a.face(0),t.act(ef,{fade:.01,hold:!0}),t.pos.set(i*.3+.9,0,2.4),t.ch.yaw=Math.PI,e.btrail.clear(),e.trail("#ffffff",r.aura,.45,!0),z.sfx("whooshBig",{rate:.8}),z.sfx("riser",{v:.5}),Xt.tween(.62,c=>{ht.pos.set(ut(2.5,0,c),ut(46,3.35,c),ut(-9,0,c))},En.in),t.ch.headPos(lt),sn(c=>{t.ch.headPos(lt),qt(we.set(lt.x-.5,lt.y-.5,lt.z+1.5*Jt()),Ke.set(lt.x*.4,lt.y+1.7,0),66,-.1)}),bt.linesHold=.5,yield .42,yield*Ac(n,t,e))return yield*Rc(n,t,e),!1;yield .19,e.B.st="net",e.B.who=n,e.B.dead=!1,e.B.v.set(0,-7,0),e.B.through=!0,he.swish(1),z.duck(1,.05),z.sfx("swish"),z.sfx("impact"),z.sfx("ice"),z.sfx("drop",{v:.8}),Ls(pr),rs([.06,"#0b2a6e","#ffffff",.45],[.05,"#ffffff","#0b2a6e",.45],[.06,"#0a0508",r.c2,.42],[.05,"#fff",r.c2,.5]),pi(.14),le(1.2,.06,.22,1),bt.linesHold=0;for(let c=0;c<3;c++)Xn(pr,{col:c%2?r.aura:"#fff",r:2+c*1.6,life:.5+c*.15,axis:"y",width:.2});Bo(we.set(0,0,0),{col:r.aura,r:.7,h:40,life:.7}),Te("glass",pr,{n:40,col:"#dff6ff",col2:r.aura,spd:7,size:.2,life:1}),Te("snow",pr,{n:40,col:"#fff",col2:r.aura,spd:4,size:.14,life:1.4}),Vr(we.set(0,.01,.2),{r:3,col:r.aura}),Cc(t,1.5,3),Tn.mark("ult",n,10,0,3),Xo("\u0422\u041E\u0427\u041D\u041E \u0412 \u041B\u0423\u041D\u0423",n,{dur:1.1}),xi.hype(1),Yr(G(0,2.6,0),3.6,1.2,.5,.4,56,.09),Xt.ts=.4,yield .3,e.score(),Xt.ts=1,yield .75,n.pos.set(0,0,5),sn(c=>qt(we.set(.75,1.15,5+(2-c*.25)*Jt()),Ke.set(-.05,1.35,5),48,-.07)),Ne("#fff",.5),yield .9}function*qw(n,t,e,i,s){let r=n.spec,a=n.ch;Ii(n,t),Ec(n,e),Ne("#fff",1),z.sfx("thunder");let o=G(i*.45,0,s*.45);t.pos.copy(o);let l=[[1.5,1.1],[-1.4,.5],[1.1,-.9],[-1.2,-1],[.1,1.3]],c=a.chestPos(G());for(let d=0;d<l.length;d++){a.ghost(.5,1,r.c2),n.pos.set(o.x+l[d][0],0,o.z+l[d][1]),a.last.copy(n.pos),If(n,o),n.ch.yaw+=d%2?.7:-.7,n.act(d===4?tf:ke([Br,Po]),{fade:.01,hold:!0}),a.solve();let g=a.chestPos(G());cr(c,g,{col:r.auraB,w:.09,life:.3}),cr(c,g,{col:r.c2,w:.05,life:.35}),c.copy(g),Te("spark",g,{n:14,col:r.auraB,spd:8,life:.3}),t.ch.yaw=Math.atan2(n.pos.x-o.x,n.pos.z-o.z)+2.4,z.sfx("zap",{rate:.9+d*.08}),z.sfx("teleport",{v:.6}),le(.5,.035,.04,.5),d%2?(Ce(0,r.voidA,r.voidB,r.voidC,d*1.3),he.visible=!1,a.sil(1,"#14182c"),t.ch.sil(1,"#5a4500")):(Ii(n,t),a.sil(0),t.ch.sil(0),Ne("#fff",.5));let x=d*2.1;sn(m=>qt(we.set(o.x+Math.sin(x)*3*Jt(),.5+d%3*.75,o.z+Math.cos(x)*3*Jt()),Ke.set(o.x+l[d][0]*.4,1.15,o.z+l[d][1]*.4),54,d%2?.16:-.16)),yield Wi*.5}Ii(n,t),a.sil(0),t.ch.sil(0),Cc(t,1,-1),Wn(r.c2),pi(.09),z.sfx("impact"),ai("\u30D0\u30C1\u30D0\u30C1",{col:r.c2,side:-1}),le(.7,.04,.1,1),Xt.ts=.4,Yr(G(o.x,1,o.z),3,.45,.6,.3,52,.1),yield .26,Xt.ts=1;let f=3;n.pos.set(i*.5,0,f),Lf(n,"spin360",{x0:i*.5,z0:f,dur:1.15,peak:2.3,spin:1}),z.sfx("dash"),z.sfx("whooshBig"),bt.linesHold=.6,sn(d=>{a.chestPos(lt),qt(we.set(1.9*Jt(),.4,2.6*Jt()),Ke.copy(lt),60,.14)});let u=0;Xt.tween(1,(d,g)=>{u+=g,u>.07&&(u=0,a.ghost(.3,.8),a.chestPos(lt),cr(lt,Ke.set(lt.x+se(-1.5,1.5),lt.y+se(-1,1.5),lt.z+se(-1,1)),{col:r.auraB,w:.04,life:.14}))},En.lin),yield .62,Ce(1,"#14182c",r.voidA,"#fff"),he.visible=t.ch.visible=!1,Xt.ts=.25;let h=a.palm(-1,G());if(cr(we.set(h.x+1,h.y+14,h.z-2),h,{col:"#fff",w:.3,life:.5}),cr(we.set(h.x-1,h.y+14,h.z-2),h,{col:r.c2,w:.2,life:.5}),z.sfx("thunder"),rs([.05,"#14182c","#fff",.4],[.05,"#ffe014","#14182c",.45],[.05,"#14182c","#ffe014",.45]),le(1,.06,.15),sn(d=>{a.chestPos(lt),qt(we.set(lt.x-1.2,lt.y-.7,lt.z+2.6*Jt()),Ke.set(lt.x,lt.y+.4,lt.z),56,-.12)}),yield .15,Ii(n,t),bt.linesHold=0,yield*Ac(n,t,e))return yield*Rc(n,t,e),!1;Xt.ts=1,Ne(r.c2,.7),sn(d=>qt(we.set(-1.3,4.9,2*Jt()),Ke.set(0,2.9,.2),58,-.15)),yield Math.max(.05,1.15-.77),Df(n,t,e);for(let d=0;d<5;d++)cr(we.set(se(-6,6),16,se(-5,3)),Ke.set(se(-1,1),d?0:3,se(-1,1)),{col:d%2?r.c2:"#fff",w:.16,life:.45});z.sfx("thunder"),Uf(n),Xo("\u0420\u0410\u0417\u0420\u042F\u0414",n),yield*Nf(n,t,e)}function*Xw(n,t,e,i,s){let r=n.spec,a=n.ch,o=G(0,0,3.4);Ii(n,t),he.visible=!1,Ce(1,"#0c0518","#1c0b3d","#2c1160"),t.pos.copy(o),t.ch.yaw=0,t.act(gi,{hold:!0,fade:.01}),t.ch.sil(0),z.sfx("heartbeat"),z.lowpass(700,.1),a.visible=!1,ht.visible=!1,it.eye=null;let l=1.9,c=6,f=0;Yr(G(o.x,1.2,o.z),4.6,1.5,.2,.55,52,.1),yield .3,a.visible=!0,a.sil(1,"#1a0833");for(let u=0;u<c;u++){let h=u/c*Math.PI*2+.3;n.pos.set(o.x+Math.sin(h)*l,0,o.z+Math.cos(h)*l),a.last.copy(n.pos),If(n,o),n.act(ke([tr,tf,Br,Po]),{fade:.001,hold:!0}),a.pose.set(n.cine.clip),a.solve(),a.ghost(2.2,1,u%2?r.aura:r.voidB),Te("shadow",lt.set(n.pos.x,.8,n.pos.z),{n:8,col:r.voidB,col2:r.aura,spd:1.5,size:.5,life:.5}),z.sfx("teleport",{v:.7,rate:.8+u*.07}),le(.25,.02),t.ch.yaw=h+.5,yield .12}a.visible=!1,Je("\u0413\u0414\u0415?",{font:"dela",size:.5,x:.3,y:.5,rot:.1,col:"#fff",stroke:r.voidB,dur:.6,anim:"zoom"}),t.act(nn.swat,{fade:.05}),z.sfx("whoosh"),yield .22;for(let u=0;u<3;u++)Te("shadow",lt.set(o.x+se(-1,1),se(.5,1.6),o.z+1),{n:14,col:"#2a0f5a",col2:r.aura,spd:4,size:.6,life:.6});if(z.sfx("zap",{v:.5,rate:.6}),Wn(r.c2),t.act(gi,{hold:!0}),t.ch.face(3),yield .4,z.lowpass(2e4,.05),Ii(n,t),a.clearGhosts(),a.visible=!0,a.sil(1,"#1a0833"),Ec(n,e),it.eye=n,Ne("#fff",.8),z.sfx("perfect"),z.sfx("whooshBig"),t.ch.yaw=0,Lf(n,"hammer2",{x0:-.9,z0:1.9,dur:1.15,peak:2}),sn(u=>{t.ch.headPos(lt),qt(we.set(lt.x+.55,lt.y+.02,lt.z+1.25*Jt()),Ke.set(lt.x-.45,lt.y+.55,lt.z-2),54,-.08)}),yield .48,t.ch.yaw=Math.PI*.85,a.sil(0),Ce(1,"#1c0b3d",r.voidB,r.voidC),he.visible=t.ch.visible=!1,Xt.ts=.3,rs([.05,"#1c0b3d","#fff",.4],[.05,r.c2,"#1c0b3d",.45]),z.sfx("reverse"),le(.7,.05),ai("\u30BE\u30AF\u30C3",{col:r.c2,side:1}),sn(u=>{a.chestPos(lt),qt(we.set(lt.x+1.3,lt.y-.7,lt.z+2.6*Jt()),Ke.set(lt.x,lt.y+.3,lt.z),56,.13)}),yield .2,Ii(n,t),yield*Ac(n,t,e))return yield*Rc(n,t,e),!1;Xt.ts=1,Ne("#fff",.5),sn(u=>qt(we.set(-1.6,3.6,-1),Ke.set(0,2.9,.4),64,-.1)),yield Math.max(.05,1.15-.7),Df(n,t,e),Te("shadow",pr,{n:40,col:"#2a0f5a",col2:r.aura,spd:6,size:.8,life:.9}),Uf(n),Cc(t,1.5,2.5),Xo("\u0422\u042B \u041E\u041F\u041E\u0417\u0414\u0410\u041B",n),yield*Nf(n,t,e)}function*Yw(n,t,e,i,s){let r=n.spec,a=n.ch;if(Ce(4,"#0a0205",r.voidA,r.voidB),n.act(Or,{fade:.1,hold:!0}),a.face(2),z.sfx("roar",{rate:.7}),z.sfx("thunder",{rate:.7}),le(1.3,.05,.1,1),Ne(r.c2,1),Vr(n.pos,{r:3,col:r.aura}),Xt.tween(1.2,()=>{Math.random()<.6&&Te("rock",lt.set(n.pos.x+se(-2.4,2.4),.05,n.pos.z+se(-2.4,2.4)),{n:1,spd:.5,dir:G(0,2.4,0),size:se(.12,.35),life:1.6,grav:-.6}),bt.shake=Math.max(bt.shake,.35)},En.lin),Yr(G(n.pos.x,1.4,n.pos.z),3.2,.3,a.yaw-.4,.45,58,-.12),yield 1.2,Ii(n,t),Ec(n,e),a.face(1),Lf(n,"windmill",{x0:i,z0:s,dur:1.75,peak:3.6}),z.sfx("whooshBig",{rate:.7}),z.sfx("slam",{v:.6,rate:.8}),Vr(we.set(i,.01,s),{r:2.5,col:r.aura}),Te("dust",n.pos,{n:24,spd:6,size:.7}),Te("rock",n.pos,{n:14,spd:6,size:.25}),le(.9,.04),sn(o=>{a.chestPos(lt),qt(we.set(i+1.4,.3,s+1.8*Jt()),Ke.set(lt.x,lt.y,lt.z),62,.12)}),yield .5,Ce(1,r.voidA,"#2a0710","#3d0a16"),he.visible=t.ch.visible=!1,a.sil(1,"#0a0205"),a.chestPos(lt),oi.visible=!0,oi.pos.set(lt.x+.2,lt.y+.7,lt.z-14),oi.scale=7.5,oi.col=r.c2,z.lowpass(300,.05),z.sfx("heartbeat"),Xt.ts=.28,Ne("#fff",.5),sn(o=>{a.chestPos(lt),qt(we.set(lt.x,lt.y-.5,lt.z+(4.2-o*.4)*Jt()),Ke.set(lt.x,lt.y+.15,lt.z),50,.06)}),Je("\u7D05\u6708",{font:"reggae",size:.55,x:-.35,y:-.6,col:"#fff",stroke:r.voidA,dur:.95,anim:"zoom"}),yield .27,oi.visible=!1,a.sil(0),Ii(n,t),z.lowpass(2e4,.05),yield*Ac(n,t,e))return yield*Rc(n,t,e),!1;Xt.ts=1,Ne(r.c2,.8),bt.linesHold=.9,z.sfx("riser",{v:.5,rate:1.4}),t.pos.set(.7,0,1.6),sn(o=>{a.chestPos(lt),qt(we.set(lt.x*.5-.8,lt.y+1.7,lt.z+1.6*Jt()),Ke.set(0,2.4,0),70,o*.4)}),yield Math.max(.05,1.75-.78),bt.linesHold=0,Df(n,t,e,{shatter:!0}),le(1.8,.08,.3,1),Cc(t,3,4);for(let o=0;o<4;o++)Xn(we.set(0,.05+o*.02,.2),{col:o%2?"#fff":r.aura,r:4+o*2,life:.6+o*.15,axis:"y",width:.2});Uf(n),Xo("\u041D\u0410 \u041A\u041E\u041B\u0415\u041D\u0418",n),ai("\u30C9\u30B4\u30A9\u30F3",{col:r.c2,side:-1}),yield*Nf(n,t,e)}var En,pr,we,Ke,lt,Xt,Da,La,qo,sn,Yr,If,kw,Xo,Ec,Hm=zn(()=>{xo();os();Io();Ho();Fo();ba();ga();Tf();Pf();En=J,pr=G(0,ge.y,0),we=G(),Ke=G(),lt=G(),Xt={g:null,w:0,tw:[],dt:0,ts:1,tapped:0,wantTap:!1,play(n){this.stop(),this.g=n,this.w=0,this.ts=1,this.age=0,this.step(0)},stop(){this.g=null,this.tw.length=0,this.dt=0,this.wantTap=!1,it.eye=null,Da&&(Da.visible=!1),oi.visible=!1},tap(){this.wantTap&&(this.tapped=performance.now())},tween(n,t,e=En.io){this.tw.push({d:n,t:0,fn:t,ease:e}),t(e(0),0)},step(){let n=this.g.next();if(n.done){this.g=null;return}this.w+=n.value??0},update(n){if(it.stopT>0){it.stopT-=n,this.dt=0;return}let t=this.dt=n*this.ts;if(!this.g)return;for(let i=0;i<this.tw.length;i++){let s=this.tw[i];s.t+=t;let r=Pt(s.t/s.d);s.fn(s.ease(r),t),r>=1&&this.tw.splice(i--,1)}this.w-=t;let e=0;for(;this.g&&this.w<=0&&e++<8;)this.step();Da?.visible&&Da.update(t,La,qo),oi.visible&&oi.update&&oi.update(t)}},Da=null,La=G(),qo=G(0,0,1),sn=(n,t)=>yn(n,t),Yr=(n,t,e,i,s,r,a=0,o=0)=>sn(l=>qt(we.set(n.x+Math.sin(i+s*l)*t*Jt(),e,n.z+Math.cos(i+s*l)*t*Jt()),Ke.set(n.x,n.y+o,n.z),r,a)),If=(n,t)=>{n.ch.yaw=Math.atan2(t.x-n.pos.x,t.z-n.pos.z)},kw=n=>{n.ch.yaw=Math.atan2(-n.pos.x,-n.pos.z)},Xo=(n,t,e={})=>Je(n,{font:"dela",size:.95,y:.38,rot:-.07,col:"#fff",stroke:t.spec.c1,dur:1,anim:"slam",...e});Ec=(n,t)=>{t.B.st="held",t.B.who=n}});var hx={};d0(hx,{B:()=>Rt,M:()=>k,TARGET:()=>Dc,block:()=>Vf,elem:()=>Fc,endMatch:()=>Of,feint:()=>Kr,flick:()=>Nc,gain:()=>Ua,give:()=>Uc,playCam:()=>qf,press:()=>Bf,release:()=>zf,scored:()=>Gf,shoot:()=>Hf,side:()=>Ym,startMatch:()=>Xm,startUlt:()=>Wf,steal:()=>$m,toWorld:()=>jm,updateMatch:()=>Jm});function Xm(n,t,e){Of();let i=n.id===t.id,s=new Sc(n),r=new Sc(t,i);s.foe=r,r.foe=s,it.hero=s,it.rival=r;let a=Pt(.16+e*.2,0,1);k={hero:s,rival:r,diff:a,score:[0,0],clock:20,att:null,flip:0,live:!1,wait:0,over:!1,t:0,seq:[],poss:0,rung:e,best:null,hints:new Set,lastDunk:"",combo:0,press:null,ai:{}},An||=new lr({color:"#ffffff",color2:"#ffffff",width:.16,n:26,add:!1}),Ko||=[new lr({color:"#fff",color2:"#fff",width:.035,n:22,add:!0}),new lr({color:"#fff",color2:"#fff",width:.035,n:22,add:!0})],pt.hud.fighters(n,r.spec,Dc),pt.hud.score(0,0),pt.hud.zone(0,0),Tn.reset(),ht.visible=!0,he.reset(),it.mode="play",Kw()}function Of(){k&&(k.hero.ch.dispose(),k.rival.ch.dispose(),k=null,it.hero=it.rival=null,it.cam=null,Xt.stop(),ko(),Ce(null),Yl(),An?.clear(),Ko?.forEach(n=>n.clear()),ht.setGlow(null,0))}function Kw(){let{hero:n,rival:t}=k;k.att=n,xi.flip?.(0),n.place(0,11.2,Math.PI),t.place(0,8.8,0),Uc(n),k.live=!1,n.act(Co),t.act(t.spec.id==="ryuga"?tr:Or),t.ch.face(1),z.sfx("whistle",{v:.5,delay:1.9}),yn(e=>{if(e<.95)t.ch.headPos(ft),qt(pe.set(ft.x+.55-e*.22,ft.y-.28,ft.z+1.55*Jt()),fn.set(ft.x,ft.y-.12,ft.z),40,-.07);else{n.ch.headPos(ft);let i=e-.95;qt(pe.set(ft.x-.75+i*.3,ft.y-.2,ft.z-1.6*Jt()),fn.set(ft.x,ft.y-.14,ft.z),40,.07)}},1.95),Je(t.spec.name,{font:"dela",size:.62,x:0,y:-.52,rot:-.09,col:"#fff",stroke:t.spec.c1,dur:.85,anim:"slam"}),z.sfx("impact",{v:.7}),le(.4,.02),li(.95,()=>{Ne("#fff",.8),le(.4,.02),z.sfx("don"),Je(n.spec.name,{font:"dela",size:.62,x:0,y:-.52,rot:.08,col:"#fff",stroke:n.spec.c1,dur:.85,anim:"slam"})}),li(1.95,()=>{n.cine=t.cine=null,t.ch.face(0),it.cam=null,Ne("#fff",.5),Je("\u0414\u041E "+Dc,{font:"dela",size:.5,y:.1,col:"#fff",stroke:"#14110f",dur:.7,anim:"slam"}),z.sfx("drop",{v:.7}),$o(n,!0)})}function Uc(n){Rt.st="held",Rt.who=n,n.has=!0,n.foe.has=!1,Rt.hit=Rt.through=Rt.make=Rt.dead=!1,it.loose=!1,n.hand=-1}function ax(){k.flip^=1;let n=Nn.L,t=i=>{i.x=-i.x,i.z=n-i.z},e=i=>{i.x=-i.x,i.z=-i.z};for(let i of[k.hero,k.rival])t(i.pos),e(i.v),i.ch.yaw+=Math.PI,i.y0+=Math.PI,i.fx=-(i.fx||0),i.fz=-(i.fz||0),i.ch.sway&&(e(i.ch.sway),e(i.ch.swv)),i.ch.last.copy(i.pos),i.ch.clearGhosts();t(ht.pos),e(Rt.v),t(Yo),t(Pc),t(Gn.pos),t(Gn.look),An.clear(),Ko.forEach(i=>i.clear()),it.cam=null,xi.flip?.(k.flip),k.ai.px=k.hero.pos.x,k.ai.pz=k.hero.pos.z}function $o(n,t){k.att!==n&&ax();let e=n.foe;Yl(),it.cam=null,Tn.cut(),k.att=n,n.ch.clearGhosts(),e.ch.clearGhosts(),n.place(se(-1.5,1.5),14.6,Math.PI),e.place(0,9.6,0),it.camJump=!0,n.ch.sil(0),e.ch.sil(0),n.ch.face(0),e.ch.face(0),he.reset(),Uc(n),An.clear(),ht.setGlow(null,0),k.clock=20,k.live=!1,k.wait=t?.75:.45,k.ai={plan:null,t:se(.4,.8),steal:se(1.4,2.6),px:0,pz:14},pt.hud.mode(n===k.hero?"off":"def"),k.press=null,pt.hud.ring(null),pt.hud.warn(null),it.mode="play",pt.screen("match"),n===k.hero?mr("move","\u0421\u0442\u0438\u043A \u0434\u043E \u0443\u043F\u043E\u0440\u0430: \u0441\u043F\u0440\u0438\u043D\u0442. \xAB\u0414\u0440\u0438\u0431\u043B\xBB \u0441\u043E \u0441\u0432\u0430\u0439\u043F\u043E\u043C: \u0444\u0438\u043D\u0442\u044B"):mr("def","\u0414\u0435\u0440\u0436\u0438\u0441\u044C \u043C\u0435\u0436\u0434\u0443 \u043D\u0438\u043C \u0438 \u043A\u043E\u043B\u044C\u0446\u043E\u043C")}function mr(n,t){k.hints.has(n)||k.rung>1||(k.hints.add(n),pt.hud.hint(t),li(3.4,()=>pt.hud.hint(null)))}function Lc(n){Ne("#ffffff",1),bt.tear=.12,z.sfx("whoosh",{v:.5}),n()}function Bf(n){let t=k?.hero;if(!(!t||k.over)){if(it.mode==="cine"){Xt.tap();return}if(!(it.mode!=="play"||!k.live)){if(n==="ult"){t.zone>=1&&!t.busy()&&t.has?Wf(t):t.zone>=1&&!t.has&&k.rival.has&&t.state!=="fall"&&o3(t);return}t.has?n==="main"&&(!t.busy()||t.state==="feint")?(t.state==="feint"&&(t.boost=0,t.set("move",.05)),Hf(t),k.press="main"):n==="alt"&&Nc(0,0):n==="main"?Vf(t):n==="alt"&&$m(t)}}}function Nc(n,t){let e=k?.hero;if(!e||!k.live||it.mode!=="play"||!e.has)return;let i=Math.hypot(n,t);if(i<.01&&(n=pt.input.x,t=pt.input.y,i=Math.hypot(n,t),i<.35))return Kr(e,"legs");jm(n/i,t/i,pe);let s=Math.hypot(e.pos.x,e.pos.z)||1,r=-e.pos.x/s,a=-e.pos.z/s,o=pe.x*r+pe.z*a,l=pe.z*r-pe.x*a,c=o<-.62?"step":o>.72?"hesi":l>0==e.hand<0?"spin":e.lastKind==="cross"&&e.comboT>0?"behind":"cross";Kr(e,c,pe.x,pe.z)}function zf(n){if(!k||n!=="main")return;let t=k.hero;k.press==="main"&&(k.press=null,qm(t))}function Hf(n,t){if(kf(n))return $w(n,t);let e=Math.hypot(n.pos.x,n.pos.z),i=-(n.v.x*n.pos.x+n.v.z*n.pos.z)/(e||1),s=Math.hypot(n.v.x,n.v.z),r="shoot";i<-1.4?r=Math.random()<.5?"fade":"flamingo":s>3?r="formless":e>Nn.arc?r=n.spec.id==="yuki"||Math.random()<.3?"cannon":"shoot":Math.random()<.25&&(r="flamingo"),n.sep>0&&e>3&&(r="fade"),n.clip=nn[r],n.kindS=r,n.rel=!1,n.want=null,n.q=t,n.set("shoot",.06),n.d0=e,n.pts=e>Nn.arc?3:2,z.sfx("squeak",{v:.4}),z.sfx("charge",{v:.35}),n===k.hero?mr("ring","\u041E\u0442\u043F\u0443\u0441\u0442\u0438, \u043A\u043E\u0433\u0434\u0430 \u043A\u043E\u043B\u044C\u0446\u043E \u0441\u043E\u0436\u043C\u0451\u0442\u0441\u044F"):(pt.hud.warn(0,0),Zs(.6,.22,!1),mr("block","\u041E\u043D \u0431\u0440\u043E\u0441\u0430\u0435\u0442! \u0416\u043C\u0438 \xAB\u0411\u043B\u043E\u043A\xBB"))}function qm(n){if(n.state==="shoot"&&!n.rel&&n.want===null)n.want=n.st;else if(n.state==="dunk"&&!n.dk.rel){n.dk.rel=!0;let t=Math.abs(n.dk.u-.57);n.dk.q=t<ut(.046,.028,k.diff)+n.spec.st.dunk*.014?2:t<.12?1:0,n.dk.q===2&&Km(n)}}function Km(n){z.sfx("perfect",{v:1}),n.ch.auraK=1.3,n.ch.headPos(ft),Te("glint",n.ch.palm(-1,pe),{n:5,col:"#fff",size:.9,life:.4,spd:.2}),le(.25,.02,0,.5)}function $w(n,t){let e=Math.hypot(n.pos.x,n.pos.z),i=Math.hypot(n.v.x,n.v.z),s=Math.atan2(n.pos.x,Math.max(.35,n.pos.z)),r=Pt(s,-1.25,1.25),a=.47,o=e>3.4?["spin360","flip","legs","windmill"]:e>2.2?["windmill","spin360","tomahawk","hammer2"]:["tomahawk","hammer2"];o=o.filter(c=>c!==k.lastDunk);let l=ke(o);k.lastDunk=l,n.dk={u:0,dur:1.02,name:l,clip:nn[l],x0:n.pos.x,z0:n.pos.z,x1:Math.sin(r)*a,z1:Math.cos(r)*a,d:e,peak:1.35+n.spec.st.dunk*.28,rel:!1,q:t??-1,slam:!1,cut:0},n.set("dunk",.05),n.pts=2,n.d0=e,z.sfx("whooshBig",{v:.7}),z.sfx("squeak",{v:.6}),Te("dust",n.pos,{n:10,spd:3,size:.4}),Xn(ft.set(n.pos.x,.03,n.pos.z),{col:"#fff",r:1.4,life:.35,axis:"y",width:.12}),le(.25,.01,.06,.7),n===k.hero?mr("dunk","\u041E\u0442\u043F\u0443\u0441\u0442\u0438 \u0432 \u043A\u043E\u043B\u044C\u0446\u0435 \u2014 \u0431\u0443\u0434\u0435\u0442 \u043F\u043E\u0441\u0442\u0435\u0440"):(pt.hud.warn(0,0),mr("blockd","\u041B\u0435\u0442\u0438\u0442 \u043D\u0430 \u0434\u0430\u043D\u043A! \xAB\u0411\u043B\u043E\u043A\xBB \u0432 \u0432\u0435\u0440\u0445\u043D\u0435\u0439 \u0442\u043E\u0447\u043A\u0435")),Zw(n)}function Zw(n){let t=ke([0,1,3,1]),e=n.dk.x0>0?-1:1;n.dk.cam=t,yn(i=>{let s=n.state==="dunk"?n.dk.u:1,r=n.ch.chestPos(ft),a=va()?1.5:1.05,o=on(.5,.8,s)*.55;if(s<.12)return qf(.016);fn.set(ut(r.x,0,o),ut(r.y+.15,2.95,o),ut(r.z,.1,o)),t===0?qt(pe.set(r.x+e*(1.5+i*.15)*a,.45,r.z+1.75*a),fn,56,e*.1):t===1?qt(pe.set(r.x+e*3*a,r.y+.1,r.z+.5),fn,50,-e*.06):t===2?qt(pe.set(e*1.55,3.5+i*.25,-1),fn,66,e*.12):qt(pe.set(r.x+e*1.3*a,r.y+1.9,r.z+1.7*a),fn,56,e*.14)},4)}function Kr(n,t,e,i){if(n.cdF>0||!n.has||n.state!=="move"&&!(n.state==="feint"&&n.st>Go[n.kind].d*.7))return;let s=n.foe,r=Math.hypot(n.pos.x,n.pos.z)||1,a=-n.pos.x/r,o=-n.pos.z/r;if(e===void 0&&(e=n.mx,i=n.mz,Math.hypot(e,i)<.3)){let h=n.hand<0?1:-1;e=-o*h+a*.3,i=a*h+o*.3}let l=Math.hypot(e,i)||1;e/=l,i/=l,t||=ke(["cross","behind","spin","cross","step"]),t==="step"&&e*a+i*o>-.3&&(e=-a,i=-o),n.fx=e,n.fz=i;let c=n.lastF!==void 0&&k.t-n.lastF>.3&&k.t-n.lastF<.72,f=n.lastKind===t&&n.comboT>0;if(n.lastF=k.t,n.combo=n.comboT>0?n.combo+(f?.4:c?1.25:1):1,n.comboT=1.25,n.cdF=Go[t].d*.75,n.lastKind=t,n.kind=t,n.from0=n.hand,n.fs=e*o-i*a>0?1:-1,n.y0=n.ch.yaw,n.set("feint",.05),t!=="hesi"&&t!=="step"&&(n.hand*=-1),t==="step"&&(n.sep=1.1),z.sfx("whoosh",{v:.7}),z.sfx("squeak",{v:.55}),z.sfx("dash",{v:.35}),t!=="legs")for(let h=0;h<4;h++)k.seq.push({d:h*.055,f:()=>n.ch.ghost(.32,.7)});if(le(.12,.012,0,.25),Te("dust",n.pos,{n:5,spd:2,size:.25}),n===k.hero){let h=Math.floor(n.combo);pt.hud.toast(Jw[t]+(h>1?" x"+h:""),{col:c?n.spec.c2:"#ffffff",dur:700}),c&&Ua(n,.025)}if(qn(n.pos,s.pos)<2.6&&s.state!=="fall"){s.state==="steal"&&(s.cdS=Math.max(s.cdS,1.1));let h=s.state==="wind"||s.state==="steal"&&s.st<.3||s.state==="block",d=[0,.07,.26,.46,.62][Math.min(4,Math.floor(n.combo))]*(t==="step"||t==="hesi"?1.2:1)*(s===k.rival?1.15-k.diff*.5:.28);h||Math.random()<d?ox(n,s,h):(s.lag=s===k.rival?ut(.42,.2,k.diff):0,Ua(n,.07))}}function ox(n,t,e){t.set("fall",.06),t.v.set(-n.fx*2.4,0,-n.fz*1.2-.4),n.stat.ankle++,Ua(n,.3),n.ch.auraK=1;let i=n===k.hero;pt.hud.warn(null),t.ch.face(3),li(1.4,()=>t.ch.face(0)),z.sfx("fall"),z.sfx("impact",{v:.85}),Wn(n.spec.c2),pi(.07),Zs(.22,i?.85:.45),le(.7,.035,.1,.9),ai("\u30BA\u30B6\u30A1",{col:n.spec.c2,side:n.fx>0?-1:1}),Je(i?"\u0429\u0418\u041A\u041E\u041B\u041E\u0422\u041A\u0418":"\u041F\u041E\u0419\u041C\u0410\u041B",{font:"dela",size:.9,y:.34,rot:-.06,col:"#fff",stroke:n.spec.c1,dur:.8,anim:"slam"}),Tn.mark("ankle",n,3,.1),i&&yn(s=>{let r=t.ch.chestPos(ft),a=n.pos.x>t.pos.x?-1:1;qt(pe.set(r.x+a*2.3*Jt(),.55,r.z+1.9*Jt()-s*.5),fn.set(ut(r.x,n.pos.x,.35),.95,ut(r.z,n.pos.z,.35)),52,a*.09)},.8)}function Vf(n){if(n.cdJ>0||n.busy())return;let t=n.foe,e=qn(n.pos,t.pos);if(n.swat=0,n.set("block",.05),n.cdJ=1.05,n.fx=n.fz=0,e<3&&t.has){let i=t.state==="dunk"?ft.set(t.dk.x1,0,t.dk.z1+.55):ft.copy(t.pos).add(pe.set(-t.pos.x,0,-t.pos.z).normalize().multiplyScalar(.75));n.fx=(i.x-n.pos.x)/.32,n.fz=(i.z-n.pos.z)/.32;let s=Math.hypot(n.fx,n.fz);s>7&&(n.fx*=7/s,n.fz*=7/s)}else n.fx=n.v.x,n.fz=n.v.z;z.sfx("whoosh",{v:.5})}function $m(n){if(n.cdS>0||n.busy())return;let t=n.foe;xa(n.pos,t.pos,ft),n.fx=ft.x,n.fz=ft.z,n.cdS=.95,n.set("steal",.04),z.sfx("whoosh",{v:.5,rate:1.2}),li(.12,()=>{if(!t.has||qn(n.pos,t.pos)>1.75||t.state!=="move"&&t.state!=="pump"){t.state==="feint"&&qn(n.pos,t.pos)<2.2&&n===k.hero&&Math.random()<.35+k.diff*.4&&ox(t,n,!0);return}let e=n===k.hero?t.exposed>0?1:.72-k.diff*.25:1;Math.random()<e?Zm(n,t):n.lag=.5})}function Zm(n,t){n.stat.steal++,Ua(n,.26),Uc(n),t.lag=.8,t.set("move",.1),z.sfx("steal"),z.sfx("impact",{v:.5}),lx(n),Wn(n.spec.c2),pi(.06),Zs(.4,.3),le(.5,.025,.06,.6),Je("\u041E\u0422\u0411\u041E\u0420",{font:"dela",size:.7,y:.32,rot:.06,col:"#fff",stroke:n.spec.c1,dur:.65,anim:"slam"}),ai("\u30D0\u30B7\u30C3",{col:n.spec.c2,side:1}),Te("spark",ht.pos,{n:18,col:n.spec.c2,spd:7,life:.35}),Tn.mark("steal",n,2,0)}function lx(n){k.att!==n&&ax(),k.att=n,k.clock=20,k.ai.plan=null,k.ai.t=se(.35,.7),k.ai.steal=se(1.1,2.2),pt.hud.mode(n===k.hero?"off":"def"),pt.hud.ring(null),pt.hud.warn(null),k.press=null}function cx(n,t,e){n.swat=n.st,n.stat.block++,Ua(n,.36),t.has=!1,Rt.st="free",Rt.who=null,it.loose=!0,Rt.hit=!0,Rt.t=0,Rt.block=.25;let i=Math.random()<.5?-1:1;Rt.v.set(i*se(2.5,4.5),3,se(3,5.5)),t.state==="dunk"?(t.set("fall",.08),t.y=Math.max(0,t.y),t.v.set(-i,0,2)):(t.set("move",.2),t.lag=.7),t.ch.face(3),li(.9,()=>t.ch.face(0)),z.sfx("block"),z.sfx("impact"),Wn(n.spec.c2),pi(.11),Zs(.2,.55),le(1,.05,.14,1),Ls(ht.pos),Je("\u0411\u041B\u041E\u041A",{font:"dela",size:.85,y:.28,rot:-.08,col:"#fff",stroke:n.spec.c1,dur:.8,anim:"slam"}),ai("\u30C9\u30AC\u30C3",{col:n.spec.c2,side:i}),Te("spark",ht.pos,{n:34,col:n.spec.c2,spd:11,life:.5}),Xn(ht.pos,{col:n.spec.c2,r:2,life:.35,axis:Rt.v,width:.2}),Tn.mark("block",n,4,0),pt.hud.ring(null),pt.hud.warn(null),k.press=null,xi.hype(1),yn(s=>{qt(pe.set(n.pos.x+i*2.6*Jt(),1.1,n.pos.z+2.6*Jt()),fn.set(n.pos.x,2.1,n.pos.z),56,i*.12)},.5)}function Ua(n,t){let e=n.zone;n.zone=Pt(n.zone+t*(n===k.hero?1:.5+k.diff*.5)),n===k.hero&&e<1&&n.zone>=1&&(z.sfx("charge",{v:1}),z.sfx("heartbeat",{v:1}),n.ch.auraK=1.4,Ne(n.spec.aura,.35),Je("\u0417\u041E\u041D\u0410",{font:"dela",size:.7,y:.3,col:n.spec.auraB,stroke:n.spec.ink,dur:.8,anim:"zoom"}),le(.4,.03),mr("ult","\u0417\u043E\u043D\u0430 \u043F\u043E\u043B\u043D\u0430. \u0416\u043C\u0438 \xAB"+n.spec.kanji+"\xBB"))}function jw(n){let t=n.foe,e=qn(n.pos,t.pos);return t.state==="fall"||t.state==="steal"?0:Pt(1.25-e*.5)*(t.airborne()?1:.45)}function Qw(n){let t=n.foe,e=n.d0,i=n.spec.st;if(n.ch.palm(-1,ht.pos),n.kindS==="cannon"&&(n.ch.palm(1,ft),ht.pos.lerp(ft,.5)),t.airborne()&&qn(n.pos,t.pos)<(t===k.hero?2:1.65)&&(t===k.hero||Math.random()<(n.q===2?.25:.85)))return cx(t,n);let s=n.q,r,a=jw(n);s===2?r=!0:s===1?r=Math.random()<Pt(.86+i.shot*.08-a*.4-Math.max(0,e-6.2)*.09):r=Math.random()<Pt(.32+i.shot*.1-a*.3-Math.max(0,e-5)*.06),n.has=!1,Rt.who=n,Rt.st="shot",Rt.make=r,Rt.hit=!1,Rt.through=!1,Rt.t=0,Rt.pts=n.pts,Rt.q=s,it.loose=!1;let o=Math.max(ht.pos.y+.5,ge.y+.9+e*.2+(n.kindS==="cannon"?2.4:0)+(s===2?.5:0));if(fn.copy(Bs),!r){let f=Math.atan2(ht.pos.x,ht.pos.z)+(Math.random()<.5?0:Math.PI)+se(-.5,.5),u=se(.21,.33);fn.x+=Math.sin(f)*u,fn.z+=Math.cos(f)*u}let l=Math.sqrt(2*Ic*(o-ht.pos.y)),c=l/Ic+Math.sqrt(2*(o-ge.y)/Ic);Rt.v.set((fn.x-ht.pos.x)/c,l,(fn.z-ht.pos.z)/c),Rt.T=c,ht.spin.set(-9,0,0),z.sfx("whoosh",{v:.6,rate:.9}),Xn(ht.pos,{col:s===2?n.spec.auraB:"#fff",r:s===2?1.1:.5,life:.3,axis:Rt.v,width:.1}),s===2?(Km(n),ht.setGlow(n.spec.aura,1),Ff(n.spec.auraB,n.spec.aura,.2,!0),(n===k.hero||e>Nn.arc)&&(Zs(.42,.28),t3(n,c))):(ht.setGlow(null,0),Ff("#ffffff",n.spec.c2,.1,!1)),An.clear(),n===k.hero&&s!==2&&pt.hud.toast(s===1?"\u0425\u043E\u0440\u043E\u0448\u043E":n.relT<.52?"\u0420\u0430\u043D\u043E":"\u041F\u043E\u0437\u0434\u043D\u043E",{col:s===1?"#ffd400":"#ffffff"})}function Ff(n,t,e,i){An.color=n,An.color2=t,An.width=e,An.on=!0,An.set&&An.set({color:n,color2:t,width:e})}function t3(n,t){let e=Math.random()<.55?0:1,i=ht.pos.x>0?-1:1,s=ht.pos.x,r=ht.pos.z;yn(a=>{let o=ht.pos;if(a<.26){let l=n.ch.headPos(ft);qt(pe.set(l.x+i*1.5*Jt(),l.y-.55,l.z-1.7*Jt()),fn.set(l.x,l.y+.2,l.z),50,i*.1);return}if(Rt.st!=="shot"&&Rt.st!=="net"){it.cam=null;return}e===0?(xa(o,Bs,ft),qn(o,Bs)<.4&&ft.set(-Math.sin(Math.atan2(s,r)),0,-Math.cos(Math.atan2(s,r))),qt(pe.set(o.x-ft.x*2*Jt()+i*.5,Math.max(1,o.y+.55),o.z-ft.z*2*Jt()),fn.set(ut(o.x,0,.5),ut(o.y,3.05,.5),ut(o.z,0,.5)),62,i*.05)):qt(pe.set(i*1.7*Jt(),2.1,2.1*Jt()),fn.set(ut(0,o.x,.25),ut(3.1,o.y,.35),ut(0,o.z,.2)),60,i*.07)},6)}function e3(n){let t=ht.pos,e=Rt.v;if(Rt.t+=n,Rt.block>0&&(Rt.block-=n),n<=0)return;if(Rt.st==="held"){let r=Rt.who;if(r.cine)r.ch.palm(-1,t);else if(r.state==="move"||r.state==="feint"){r.dribPos(ft);let a=1-Math.exp(-40*n);t.lerp(ft,r.state==="feint"?.55:Math.max(a,.5)),t.y=ft.y,r.state==="feint"&&(t.y=Math.min(t.y,.5)),ht.spin.set(-4,0,2)}else r.ch.palm(-1,ft),(r.state==="shoot"||r.state==="pump"||r.state==="dunk"&&(r.dk.name==="hammer2"||r.dk.u<.16))&&(r.ch.palm(1,pe),ft.lerp(pe,r.state==="dunk"||r.kindS==="cannon"||r.st<.2?.5:.12)),t.lerp(ft,Pt(r.st*9));return}if(Rt.st==="cine")return;if(Rt.st==="net"){e.y-=Ic*.8*n,e.x*=Math.exp(-9*n),e.z*=Math.exp(-9*n),t.addScaledVector(e,n),t.y<2.5&&(Rt.st="free",Rt.dead=!0,e.set(se(-.6,.6),e.y,se(.3,1))),An.on=t.y>2.7;return}let i=Math.max(1,Math.ceil(e.length()*n/.07)),s=n/i;for(let r=0;r<i;r++){let a=t.y;e.y-=Ic*s,t.addScaledVector(e,s);let o=Rt.st==="shot"&&Rt.make;if(a>=ge.y&&t.y<ge.y&&Math.hypot(t.x,t.z)<.19&&!Rt.through&&!Rt.dead)return n3();if(!o){let l=Math.hypot(t.x,t.z)||1e-5,c=t.x/l*ge.r,f=t.z/l*ge.r,u=t.x-c,h=t.y-ge.y,d=t.z-f,g=Math.hypot(u,h,d);if(g<Jn+.012){let x=u/g,m=h/g,p=d/g,y=e.x*x+e.y*m+e.z*p;y<0&&(e.x-=1.62*y*x,e.y-=1.62*y*m,e.z-=1.62*y*p,y<-1&&(z.sfx("rim",{v:Pt(-y/7),rate:se(.94,1.08)}),he.clang(Pt(-y/8)),Te("spark",ft.set(c,ge.y,f),{n:6,col:"#ffb347",spd:3,life:.25}),le(.2)),Vm()),t.set(c+x*(Jn+.013),ge.y+m*(Jn+.013),f+p*(Jn+.013))}Math.abs(t.x)<ze.w/2+.05&&t.y>ze.y0-.05&&t.y<ze.y0+ze.h&&t.z<ze.z+Jn&&t.z>ze.z-.2&&e.z<0&&(t.z=ze.z+Jn,e.z*=-.62,z.sfx("board",{v:.7}),he.clang(.4),Vm())}t.y<Jn&&(t.y=Jn,e.y<-1&&(z.sfx("bounce",{v:Pt(-e.y/9)}),e.y<-6&&Te("dust",ft.set(t.x,.03,t.z),{n:4,spd:1.5,size:.2,life:.35})),e.y*=-.7,e.x*=.86,e.z*=.86,Vm()),Math.abs(t.x)>Nn.hw+.6&&(t.x=Math.sign(t.x)*(Nn.hw+.6),e.x*=-.6),t.z<-2.4&&(t.z=-2.4,e.z=Math.abs(e.z)*.6+1),t.z>Nn.z1+.6&&(t.z=Nn.z1+.6,e.z*=-.6)}ht.spin.multiplyScalar(Math.exp(-.4*n))}function Vm(){Rt.st==="shot"&&!Rt.hit&&(Rt.hit=!0,Rt.t=0,Rt.st="free",it.loose=!0,An.on=!1,ht.setGlow(null,0),it.cam&&Rt.q===2&&(it.cam=null),Rt.who===k.hero&&mr("reb","\u041C\u0438\u043C\u043E. \u0411\u0435\u0433\u0438 \u043D\u0430 \u043F\u043E\u0434\u0431\u043E\u0440"))}function n3(){let n=Rt.who;if(Rt.through=!0,Rt.dead||!n)return;Rt.st="net",it.loose=!1;let t=Rt.q===2,e=Rt.pts===3;he.swish(t?1:.7),z.sfx("swish",{v:1}),Ls(Bs),Rt.v.y=Math.max(Rt.v.y,-7)*.55,t||e?(z.sfx("impact",{v:.9}),Wn(n.spec.c2),pi(.08),Zs(.3,.55),le(.8,.04,.12,1),Xn(Bs,{col:n.spec.auraB,r:2.6,life:.5,axis:"y",width:.25}),Xn(Bs,{col:n.spec.aura,r:1.6,life:.35,axis:"y",width:.3}),Fc(n,Bs,26),Je(e?ke(["\u0422\u0420\u0418","\u0418\u0417 \u041A\u041E\u0421\u041C\u041E\u0421\u0410","\u0427\u0418\u0421\u0422\u041E"]):ke(["\u0427\u0418\u0421\u0422\u041E","\u0418\u0414\u0415\u0410\u041B\u042C\u041D\u041E"]),{font:"dela",size:.85,y:.36,rot:-.05,col:"#fff",stroke:n.spec.c1,dur:.95,anim:"slam"}),ai("\u30B9\u30D1\u30C3",{col:n.spec.c2,side:ke([-1,1])})):(z.sfx("cheer",{v:.5}),le(.25,.01),Je("+2",{font:"dela",size:.3,y:.34,col:"#fff",stroke:n.spec.c1,dur:.7,anim:"slam"})),t&&n.stat.perfect++,e&&n.stat.three++,Gf(n,Rt.pts,t?e?"three":"perfect":e?"three":"shot")}function Fc(n,t,e=20){let i=n.spec,s={ren:"ember",yuki:"snow",kai:"spark",kage:"smoke",ryuga:"rock"}[i.id];if(Te(s,t,{n:e,col:i.aura,col2:i.auraB,spd:5,size:s==="smoke"?.5:.16,life:.8}),Te("spark",t,{n:e*.7|0,col:i.auraB,spd:9,life:.4}),i.id==="kai")for(let r=0;r<3;r++)cr(ft.copy(t),pe.set(t.x+se(-2,2),t.y+se(-2,2),t.z+se(-1,2)),{col:i.auraB,w:.06,life:.22})}function i3(n){let t=n.foe,e=n.dk;e.slam=!0;let i=e.q,s=qn(t.pos,n.pos)<2.2&&t.state!=="fall",r=i===2&&s,a=i>=1||n!==k.hero;n.has=!1,Rt.who=n,Rt.pts=2,Rt.q=i,Rt.st="free",Rt.dead=!0,Rt.through=!0,it.loose=!1,ht.pos.set(0,ge.y-.1,0),Rt.v.set(se(-1,1),-15,se(.5,1.5)),An.clear(),Ff("#fff",n.spec.aura,.16,!0),he.swish(1),he.clang(1.4),z.sfx("slam"),z.sfx("rim",{v:.6,rate:.7}),z.sfx("impact",{v:i===2?1:.7}),Ls(Bs),Wn(n.spec.c2),pi(i===2?.13:.08),i===2&&Zs(.25,.6),le(i===2?1.15:.8,.05,.16,1),Xn(Bs,{col:"#fff",r:2.4,life:.4,axis:"y",width:.25}),Xn(ft.set(0,.04,.2),{col:n.spec.aura,r:3.4,life:.6,axis:"y",width:.2}),Fc(n,Bs,i===2?40:18),Te("dust",ft.set(0,.05,.2),{n:14,spd:4,size:.45}),i===2&&(Vr(ft.set(0,.01,.3),{r:2.2,col:n.spec.aura}),Bo(ft.set(0,0,0),{col:n.spec.aura,r:.5,h:6,life:.4})),s&&(i===2||Math.random()<.5)&&(t.set("fall",.06),t.v.set((t.pos.x-n.pos.x)*3,0,3.4),t.ch.face(3),li(1.3,()=>t.ch.face(0))),Je(r?"\u041F\u041E\u0421\u0422\u0415\u0420":i===2?ke(["\u0412\u041A\u041E\u041B\u041E\u0422\u0418\u041B","\u0420\u0410\u0417\u041D\u0401\u0421"]):"\u0414\u0410\u041D\u041A",{font:"dela",size:r||i===2?.95:.7,y:.36,rot:-.07,col:"#fff",stroke:n.spec.c1,dur:1,anim:"slam"}),ai(ke(["\u30C9\u30A9\u30F3","\u30C9\u30AC\u30A1\u30F3","\u30D0\u30A1\u30F3"]),{col:n.spec.c2,side:ke([-1,1])}),n.ch.face(2),li(.9,()=>n.ch.face(0)),n.stat.dunk++,i===2&&n.stat.perfect++;let o=n.ch.scale;n.hangD=i===2?.62:.38,n.set("hang",.08),n.y=ge.y-2.2*o+.07,Gf(n,2,r?"poster":"dunk")}function Gf(n,t,e){if(k.over)return;k.live=!1;let i=n===k.hero?0:1;if(k.score[i]+=t,n.stat.pts+=t,pt.hud.score(k.score[0],k.score[1],i),pt.hud.ring(null),pt.hud.warn(null),pt.hud.hint(null),k.press=null,xi.hype(e==="shot"?.5:1),z.sfx("cheer",{v:e==="shot"?.4:.8,delay:.15}),e!=="ult"&&Ua(n,{poster:.4,dunk:.28,three:.28,perfect:.22,shot:.12}[e]),e!=="ult"&&Tn.mark(e,n,s3[e]+(n===k.hero?2:0),0,t),k.score[i]>=Dc){k.over=!0,li(1.15,()=>a3(n));return}li(e==="shot"?1:1.35,()=>{it.mode!=="cine"&&r3(n)})}function r3(n){let t=n.foe;n===k.hero&&Math.random()<.6&&!n.busy()?(n.emote=ke([Fr,Co,tr,Or]),n.emD=.9,n.set("emote",.12),n.ch.yaw=0,n.ch.face(n.emote===Or?2:0),yn(e=>{let i=n.ch.chestPos(ft);qt(pe.set(i.x+.9-e*.5,i.y-.25,i.z+2.5*Jt()),fn.set(i.x,i.y+.12,i.z),46,-.05)},.8),z.sfx("whoosh",{v:.5}),Ne("#fff",.5),li(.8,()=>{Lc(()=>$o(t))})):Lc(()=>$o(t))}function a3(n){let t=n.foe,e=n===k.hero;Xt.stop(),it.mode="play",Ce(null),he.visible=n.ch.visible=t.ch.visible=!0,n.ch.sil(0),t.ch.sil(0),bt.linesHold=0,bt.barsTo=0,k.live=!1,Yl();let i=0;ht.visible=!1,An.clear(),n.place(0,3.2,0),t.place(1.5,1.6,.3),n.act(e?Fr:tr),t.act(Qu),n.ch.face(e?2:1),n.ch.auraTo=1,Ne("#fff",1),Wn(n.spec.c2),le(.8,.04,.1,1),z.sfx("buzzer",{v:.6}),z.sfx("drop"),z.sfx("cheer",{v:e?1:.4}),Je(e?"\u041F\u041E\u0411\u0415\u0414\u0410":"\u041F\u041E\u0420\u0410\u0416\u0415\u041D\u0418\u0415",{font:"dela",size:.95,y:.42,rot:-.05,col:"#fff",stroke:n.spec.c1,dur:1.9,anim:"slam"}),yn(s=>{let r=n.ch.chestPos(ft),a=s*.12-.3;i=va()?0:vn(i,it.mode==="result"?1.35:0,5,.016);let o=Math.cos(a)*i,l=-Math.sin(a)*i;qt(pe.set(Math.sin(a)*3.1*Jt()+o,.75,3.2+Math.cos(a)*3.1*Jt()+l),fn.set(o,1.4,3.2+l),48,-.05)}),li(2.1,()=>{n.ch.auraTo=.5,it.mode="result",k.onEnd?.(e)})}function Wf(n){n.zone=0,pt.hud.zone(k.hero.zone,k.rival.zone),n.stat.ult++,k.live=!1,pt.hud.ring(null),pt.hud.warn(null),k.press=null,Yl(),it.mode="cine",pt.screen("cine"),An.clear(),Tn.cut(),sx(n,n.foe,{B:Rt,trail:Ff,btrail:An,elem:Fc,eyeT:Ko,done(t){it.cam=null,Ce(null),[n,n.foe].forEach(e=>{e.cine=null,e.ch.sil(0),e.ch.visible=!0,e.ch.pitch=e.ch.roll=0,e.y=0,e.pos.y=0,e.ch.auraTo=0,e.ch.face(0),e.ch.meshes.shadow.visible=!0}),he.visible=!0,ht.visible=!0,ht.setGlow(null,0),Ko.forEach(e=>e.clear()),t?(it.mode="play",pt.screen("match"),k.score[n===k.hero?0:1]<Dc&&Lc(()=>$o(n.foe))):Lc(()=>{$o(n.foe)})},score(){Gf(n,3,"ult")}})}function o3(n){let t=k.rival;n.zone=.4,n.ch.ghost(.5,1),z.sfx("teleport"),z.sfx("thunder",{v:.5}),Wn(n.spec.c2),pi(.1),xa(t.pos,G(0,0,0),ft),n.pos.set(t.pos.x+ft.x*.8,0,t.pos.z+ft.z*.8),n.ch.last.copy(n.pos),Fc(n,t.ch.chestPos(pe),30),Zm(n,t),t.set("fall",.06),n.ch.auraK=1.4}function l3(n){let t=k.rival,e=k.hero,i=k.ai,s=k.diff;if(t.mx=t.mz=0,!(t.busy()&&t.state!=="move"&&(t.state==="wind"&&t.st>ut(.52,.36,s)&&(e.has?(t.set("steal",.03),xa(t.pos,e.pos,ft),t.fx=ft.x,t.fz=ft.z,t.cdS=1.2,pt.hud.warn(null),li(.11,()=>{e.has&&e.state==="move"&&qn(t.pos,e.pos)<1.7&&Zm(t,e)})):t.set("move")),t.has||t.state!=="move"))){if(t.has){Math.hypot(t.pos.x,t.pos.z)<10&&(i.t-=n);let r=qn(t.pos,e.pos),a=Math.hypot(t.pos.x,t.pos.z);if(!i.plan){let u=t.spec.st,h=[["three",u.shot*1],["mid",.5],["drive",u.dunk*1.5]],d=Math.random()*h.reduce((x,m)=>x+m[1],0);i.plan=h.find(x=>(d-=x[1])<=0)?.[0]||"drive";let g=se(-1,1);i.x=Math.sin(g)*(i.plan==="three"?7:3.6),i.z=Math.cos(g)*(i.plan==="three"?7:3.6),i.w=se(6),i.tm=0,i.pump=Math.random()<s*.5}if(i.tm+=n,t.zone>=1&&i.tm>.6&&!t.busy()){Wf(t);return}i.plan==="drive"&&(i.x=0,i.z=.8),ft.set(i.x-t.pos.x,0,i.z-t.pos.z);let o=ft.length();if(ft.multiplyScalar(1/(o||1)),e.state!=="fall"&&r<2.3&&o>.8){pe.set(t.pos.x-e.pos.x,0,t.pos.z-e.pos.z).normalize();let u=Math.sign(ft.x*pe.z-ft.z*pe.x)||1;ft.x+=pe.z*u*.95,ft.z-=pe.x*u*.95,ft.normalize()}t.sprint=a>8||r>2.6||i.plan==="drive"&&s>.4;let l=i.t>0&&a<9?.3:ut(.85,1,s);if(t.mx=ft.x*l+Math.sin(k.t*3+i.w)*(a>9?.1:.25),t.mz=ft.z*l,r<1.7&&t.cdF<0&&i.t<0&&Math.random()<n*ut(1.8,4.2,s)*(.6+t.spec.st.spd*.6)){let u=Math.random()<.5?-1:1,h=-t.pos.x/(a||1),d=-t.pos.z/(a||1),g=ke(i.plan==="drive"?["cross","behind","spin","hesi","cross"]:["cross","step","behind","step"]);g==="hesi"?Kr(t,g,h,d):g==="step"?Kr(t,g,-h,-d):Kr(t,g,-d*u+h*.35,h*u+d*.35),t.exposed=.8-s*.3,t.cdF=ut(1.1,.6,s);return}if(e.state==="steal"&&r<2.4&&t.cdF<0&&Math.random()<n*ut(2,9,s)){Kr(t);return}let c=r>1.5||e.state==="fall"||e.state==="steal"||e.state==="block"&&e.st>.55,f=kf(t)&&a<4.4;if(i.t<0&&(f&&i.plan==="drive"||o<.9&&(c||i.tm>2.4)||k.clock<1.2||e.state==="fall"&&a<7)){if(i.pump&&!f){i.pump=!1,t.set("pump",.06),pt.hud.warn(0,0),t.cdF=.6;return}let u=Math.random(),h=u<(f?ut(.2,.68,s):ut(.14,.52,s)*(.6+t.spec.st.shot*.5))?2:u<ut(.8,.97,s)?1:0;Hf(t,h)}}else if(e.has||Rt.st==="shot"){let r=ut(4.5,9,s);i.px=vn(i.px,e.pos.x,r,n),i.pz=vn(i.pz,e.pos.z,r,n);let a=qn(t.pos,e.pos)-1.6,o=Math.hypot(i.px,i.pz)||1,l=Math.max(Math.min(o*.5,e.state==="dunk"?.6:ut(1.55,1.15,s)),o-8.6);t.sprint=Math.hypot(t.pos.x,t.pos.z)>o+.3||a>2.2,ft.set(i.px-i.px/o*l-t.pos.x,0,i.pz-i.pz/o*l-t.pos.z);let c=ft.length();if(c>.08){let u=Pt(c*2.2)/c*ut(.84,1,s);t.mx=ft.x*u,t.mz=ft.z*u}let f=qn(t.pos,e.pos);if((e.state==="shoot"||e.state==="dunk")&&i.seen!==e.state+k.poss){i.seen=e.state+k.poss;let u=e.state==="dunk"?ut(.4,.85,s):ut(.3,.75,s);Math.random()<u&&f<2.7&&(i.jump=e.state==="dunk"?se(.28,.46):se(.16,.34))}e.state==="move"&&(i.seen=null),i.jump>0&&(i.jump-=n,i.jump<=0&&Vf(t)),i.steal-=n,e.state==="move"&&i.steal<0&&f<1.75&&k.live&&(i.steal=ut(se(2.2,3.8),se(1.2,2.2),s),t.set("wind",.06),pt.hud.warn(0,0),z.sfx("tick",{v:.7}),t.ch.auraK=.7,mr("dodge","\u0412\u0441\u043F\u044B\u0448\u043A\u0430? \u0421\u0440\u0430\u0437\u0443 \xAB\u0424\u0438\u043D\u0442\xBB \u2014 \u0443\u0440\u043E\u043D\u0438\u0448\u044C \u0435\u0433\u043E"))}else if(it.loose){ft.set(ht.pos.x+Rt.v.x*.15-t.pos.x,0,ht.pos.z+Rt.v.z*.15-t.pos.z);let r=ft.length()||1,a=ut(.7,.98,s);t.mx=ft.x/r*a,t.mz=ft.z/r*a,t.sprint=r>2}}}function c3(){let n=k.hero,t=k.rival;if(n.sprint=Math.hypot(n.pos.x,n.pos.z)>8||!n.has,n.mx=Math.sin(k.t*1.7)*.7,n.mz=n.has?-1:0,it.loose)xa(n.pos,ht.pos,ft),n.mx=ft.x,n.mz=ft.z;else if(!n.has)xa(n.pos,pe.set(t.pos.x*.7,0,t.pos.z*.7),ft),n.mx=ft.x,n.mz=ft.z,(t.state==="shoot"&&t.st>.2||t.state==="dunk"&&t.dk.u>.35)&&Math.random()<.035?Vf(n):Math.random()<.01&&$m(n);else if(!n.busy()&&k.live){if(n.zone>=1)return Wf(n);(t.state==="wind"||Math.random()<.02)&&Kr(n),(kf(n)||Math.random()<.008&&Math.hypot(n.pos.x,n.pos.z)<8)&&Hf(n)}n.state==="shoot"&&!n.rel&&n.want===null&&n.st>.47&&Math.random()<.16&&qm(n),n.state==="dunk"&&!n.dk.rel&&n.dk.u>.5&&Math.random()<.12&&qm(n)}function Jm(n,t){let{hero:e,rival:i}=k;k.t+=n;for(let s=0;s<k.seq.length;s++){let r=k.seq[s];if(r.d-=t,r.d<=0&&(k.seq.splice(s--,1),r.f(),!k))return}if(it.mode==="cine"&&Xt.update(t),!!k){if(n=it.mode==="cine"?Xt.dt:n,it.mode==="play"){if(jm(pt.input.x,pt.input.y,ft),e.mx=ft.x,e.mz=ft.z,e.sprint=!!pt.input.run,i.mx=i.mz=0,it.auto&&c3(),!k.live)k.wait>0?(e.mx=e.mz=0,k.wait-=n,k.wait<=0&&(k.live=!0)):it.loose||(e.mx*=.3,e.mz*=.3);else{if(l3(n),it.mode!=="play")return;if((e.has||i.has)&&(k.clock-=n,k.clock<=0&&!(e.has?e:i).busy())){let s=e.has?e:i;z.sfx("buzzer",{v:.7}),pt.hud.toast("\u0412\u0440\u0435\u043C\u044F \u0432\u044B\u0448\u043B\u043E",{col:"#ffd400"}),k.live=!1,li(.6,()=>Lc(()=>$o(s.foe)))}}pt.hud.clock(Math.max(0,k.clock));for(let s of[e,i])if(s.state==="shoot"&&!s.rel){if(s.want===null&&s===i&&s.st>=.52&&(s.want=s.st),s.want===null&&s.st>.86&&(s.want=s.st),s.want!==null&&s.st>=.46){if(s.rel=!0,s.relSt=s.st,s.relClip=.5,s.relT=s.want,s.q===void 0||s===e){let r=Math.abs(s.want-.56),a=(.038+s.spec.st.shot*.026)*(s.sep>0?1.5:1)*(s.runK>.5?.7:1);s.q=r<a?2:r<.13?1:0}s.launch=.035}}else if(s.state==="shoot"&&s.launch>0)s.launch-=n,s.launch<=0&&s.has&&(Qw(s),s===i&&pt.hud.warn(null));else if(s.state==="dunk"){let r=s.dk;if(s===i&&!r.rel&&r.u>.57&&(r.rel=!0,r.q===2&&Km(s)),s===e&&!r.rel&&r.u>.72&&(r.rel=!0,r.q=0,k.press=null),r.cut===0&&r.u>.36){r.cut=1,Zs(s===e?.3:.42,s===e?.62:.34);for(let o=0;o<3;o++)li(o*.1,()=>s.ch.ghost(.3,.6));if(bt.linesHold=.5,s.ch.auraTo=.9,s===e&&Math.random()<.6){let o=s.spec;li(.14,()=>{s.state==="dunk"&&(Ce(ke([0,1]),o.voidA,o.voidB,o.voidC,se(-.6,.6)),he.visible=!1,s.foe.ch.visible=!1,z.sfx("reverse",{v:.5}))})}}if(r.cut===1&&r.u>.6&&(r.cut=2,cv()&&(Ce(null),Ne("#fff",.5)),he.visible=!0,s.foe.ch.visible=!0,bt.linesHold=0,s.ch.auraTo=0),!r.slam&&r.u>=zr-.015){let a=s.foe;a.airborne()&&qn(a.pos,s.pos)<1.9&&r.q!==2&&(a===e||Math.random()<.8)?cx(a,s):i3(s),pt.hud.warn(null)}}if(it.loose&&k.live){for(let s of Math.random()<.5?[e,i]:[i,e])if(!s.busy()&&!(Rt.block>0)&&Rt.t>.12&&qn(s.pos,ht.pos)<.85&&ht.pos.y<2.35){Uc(s),s.set("move",.12),z.sfx("board",{v:.4,rate:1.4}),k.att,lx(s),k.poss++,s===e&&pt.hud.toast("\u0422\u0432\u043E\u0439 \u043C\u044F\u0447",{col:e.spec.c2});break}}if(e.has||i.has){let s=qn(e.pos,i.pos);if(s<.72&&s>.001&&e.y<.3&&i.y<.3&&e.state!=="fall"&&i.state!=="fall"){let r=(e.has?e:i).state==="feint"?.3:.72,a=(.72-s)/s,o=(e.pos.x-i.pos.x)*a,l=(e.pos.z-i.pos.z)*a,c=e.has?r:1-r;e.pos.x+=o*c,e.pos.z+=l*c,i.pos.x-=o*(1-c),i.pos.z-=l*(1-c);let f=e.has?e:i;f.state==="move"&&f.v.multiplyScalar(.86)}}k.poss+=e.state==="move"&&e._was!=="move"?1:0,e._was=e.state}e.update(n,t,i,ht),i.update(n,t,e,ht),e3(n),e.ch.update(n,t),i.ch.update(n,t),ht.update(n),An.on&&Rt.st!=="held"&&An.push(ht.pos),An.update(n);for(let[s,r]of Ko.entries()){let a=it.eye||(e.zone>=1?e:i.zone>=1?i:null);a&&a.ch.visible?(r.on=!0,r.color=r.color2=a.spec.auraB,r.set?.({color:a.spec.auraB,color2:a.spec.aura}),r.push(a.ch.eyePos(s?1:-1,ft))):r.on&&(r.on=!1),r.update(n)}it.mode==="play"&&(pt.hud.zone(e.zone,i.zone),pt.hud.dunk(e.has&&kf(e)),pt.hud.energy?.(e.en,e.tired),e.zone>=1&&!it.eye?(e.ch.auraTo=Math.max(e.ch.auraTo,.35),e.state==="move"&&e.ch.face(1)):e.state==="move"&&(e.ch.auraTo=0),i.ch.auraTo=i.zone>=1?.35:i.state==="dunk"?i.ch.auraTo:0,h3(e,i)),it.mode!=="cine"?Tn.push(e,i,ht,n):Tn.push(e,i,ht,n)}}function h3(n,t){if(n.state==="shoot"&&!n.rel&&k.press){n.ch.headPos(ft);let[e,i]=Wm(ft);pt.hud.ring({x:e,y:i,t:Pt(n.st/.9),target:.56/.9,ok:.09})}else if(n.state==="dunk"&&!n.dk.rel){n.ch.chestPos(ft);let[e,i]=Wm(ft);pt.hud.ring({x:e,y:i,t:Pt((n.dk.u-.1)/.72),target:(.57-.1)/.72,ok:.1})}else pt.hud.ring(null);if(t.state==="wind"||t.state==="pump"||t.state==="shoot"&&!t.rel||t.state==="dunk"&&!t.dk.slam&&t.dk.u<.7){t.ch.headPos(ft),ft.y+=.45;let[e,i]=Wm(ft);pt.hud.warn(e,i)}else pt.hud.warn(null)}function jm(n,t,e){let i=Ym(),s=u3,r=Math.cos(s),a=Math.sin(s)*i,o=-r*i,l=-a*i,c=a,f=-r*i;return e.set(c*n+o*t,0,f*n+l*t)}function qf(n,t){let{hero:e,rival:i}=k,s=Ym(),r=e.has?e:i.has?i:null,a=ft;r?a.copy(r.pos).lerp(r.foe.pos,Pt(1.1-qn(e.pos,i.pos)*.13,.12,.4)):a.copy(ht.pos).lerp(e.pos,.45),a.y=0;let o=on(8,2.5,Math.hypot(a.x,a.z)),l=Pt(qn(e.pos,i.pos)-3,0,5),c=4.7+l*.62-o*.1,f=va()?1.5:1,u=ut(1.5,.9,o),h=a.x*.8,d=Math.max(a.z,1.1);pe.set(h+Math.cos(rx)*c*s*f,2.05+l*.16-o*.65,d+Math.sin(rx)*c*f),Math.abs(pe.x)>10&&(pe.x=Math.sign(pe.x)*10),pe.z=Pt(pe.z,-3,23),fn.set(h*.85,ut(1.3,2,o),d-u);let g=t?1:1-Math.exp(-7*n);it.camJump&&(it.camJump=!1,Yo.copy(pe),Pc.copy(fn)),Yo.distanceTo(pe)>9&&(Yo.copy(pe),Pc.copy(fn)),Yo.lerp(pe,g),Pc.lerp(fn,g),Gn.pos.copy(Yo),Gn.look.copy(Pc),Gn.fov=(va()?58:44)+Math.max(e.runK,i.runK)*4,Gn.roll=0}var Bs,Ic,ft,pe,fn,Dc,Rt,k,An,Ko,li,Ym,kf,Jw,s3,Gm,Wm,rx,u3,Yo,Pc,Qm=zn(()=>{xo();os();Io();ex();ba();Ho();Fo();ga();Tf();Pf();Hm();Bs=G(0,ge.y,0),Ic=12.5,ft=G(),pe=G(),fn=G(),Dc=11,Rt={st:"held",v:G(),who:null,make:!1,t:0,hit:!1,through:!1,pts:2,live:!0},k=null;li=(n,t)=>k.seq.push({d:n,f:t});Ym=()=>k&&k.att===k.rival?-1:1;kf=n=>{let t=Math.hypot(n.pos.x,n.pos.z),e=3.3+n.spec.st.dunk*1.5+(n.runK>.5?.9:0),i=-(n.v.x*n.pos.x+n.v.z*n.pos.z)/(t||1);return t<2||t<e&&i>1.2};Jw={cross:"\u041A\u0420\u041E\u0421\u0421\u041E\u0412\u0415\u0420",legs:"\u041C\u0415\u0416\u0414\u0423 \u041D\u041E\u0413",behind:"\u0417\u0410 \u0421\u041F\u0418\u041D\u041E\u0419",spin:"\u0420\u0410\u0417\u0412\u041E\u0420\u041E\u0422",step:"\u0421\u0422\u0415\u041F\u0411\u042D\u041A",hesi:"\u0425\u0415\u0417\u0418"};s3={ult:9,poster:7,dunk:5,three:5,perfect:4,shot:1};Gm=G(),Wm=n=>(Gm.copy(n).project(gn),[(Gm.x*.5+.5)*innerWidth,(.5-Gm.y*.5)*innerHeight]);rx=.5,u3=.18;Yo=G(9,3,13),Pc=G(0,2,3)});xo();os();To();Io();cm();Ho();Fo();ga();Tf();Qm();Hm();Pf();var e0=document.getElementById("c"),$f=new URLSearchParams(location.search),Zf=!1,ci=null,Jo=null,Xf=null,Na=null,ux=null;async function fx(n,t=1,e=!1){if(ci&&ci.id===n&&ci.ch)return;let i=ci={id:n,ch:ci?.ch,old:null,t:0,dir:t,locked:e,spin:0,tw:0};if(await wo(n),ci!==i)return;i.ch?.dispose(),i.ch=null;let s=ds(n),r=i.ch=new So(s);i.t=0,r.pose.set(Ro),i.from=r.pose.slice(),i.pose=Ro,i.next=3.2,r.yaw=0,r.face(0),e&&r.sil(1,s.ink),r.solve(),ko(),Ce(2,"#ffffff",s.voidB,s.voidA,.28),it.mode==="menu"&&(Ne("#fff",.5),bt.tear=.06)}function Jf(){vs.stop(),Of(),Zf=!1,it.mode="menu",it.cam=null,he.visible=!1,ht.visible=!0,ht.setGlow(null,0),bt.barsTo=0,bt.linesHold=0;let n=pt.hero||$1.get("hero","ren")||"ren";ci&&(ci.id=null),fx(n,1,!fr(n)),pt.screen("menu"),z.music("menu",{fade:.6})}var Zo=Us.slice();function f3(n){let t=ci,e=t?.ch;if(!e)return;t.t+=n,t.next-=n,t.tw+=n,t.next<0&&(t.from=e.pose.slice(),t.pose=Ma[{ren:["menuA","flexUp","point"],yuki:["menuA","cross","skyHold"],kai:["menuA","crouchPow","point"],kage:["menuA","cross","palmFwd"],ryuga:["menuA","cross","roar"]}[t.id][(t.k=(t.k||0)+1)%3]],t.tw=0,t.next=3.6);let i=Math.sin(t.t*2.2)*.012;Zo.set(t.pose),Zo[0]+=i,Zo[9]-=i*2,Zo[16]+=i,Zo[24]+=i;let s=Pt(t.tw/.35);Qs(e.pose,t.from,Zo,J.back(s)>1?1:J.back(s)),t.spin=vn(t.spin,0,5,n),e.yaw=vn(e.yaw,.12+t.spin,10,n);let r=J.out3(Pt(t.t/.4));e.pos.set((1-r)*t.dir*2.2,0,0),e.solve(),e.update(n,n),e.palm(-1,ht.pos),ht.spin.set(0,7,0),ht.visible=!t.locked,ht.update(n),innerWidth<innerHeight?qt(G(0,1.02,5.2),G(0,.72,0),40,-.035):qt(G(1.35,1,4.2),G(1.15,.98,0),36,-.035)}async function Yf(n,t){z.unlock(),Xf=[n,t];let e=Math.max(0,Fs.filter(s=>s.id!==n&&s.id!=="ryuga").findIndex(s=>s.id===t)),i=t==="ryuga";pt.screen("load"),pt.progress(.1),it.mode="load",z.music(null,{fade:.3}),await wo(n),pt.progress(.45),await wo(t),pt.progress(.75),ci?.ch?.dispose(),ci&&(ci.ch=null),ci=null,vs.stop(),Ce(null),await new Promise(s=>setTimeout(s,30)),ux!==t&&(await I1(t),ux=t),he.visible=!0,pt.progress(1),pt.screen("cine"),Xm(ds(n),ds(t),i?4:e),k.onEnd=s=>{if(Jo={win:s},s){let r=fr("ryuga");J1(n,t),Jo.unlocked=!r&&fr("ryuga")}d3()},it.camJump=!0,z.music(i?"boss":"match",{fade:.1})}function d3(){let n=k.hero.stat,t=Jo.win,e=Bm(k.hero.spec.id);pt.screen("result",{win:t,score:k.score.slice(),hero:k.hero.spec.id,rival:k.rival.spec.id,unlocked:Jo.unlocked,next:e,edit:Tn.count()>0,stats:[{label:"\u0414\u0430\u043D\u043A\u0438",value:n.dunk},{label:"\u0422\u0440\u0451\u0445\u043E\u0447\u043A\u043E\u0432\u044B\u0435",value:n.three},{label:"\u0418\u0434\u0435\u0430\u043B\u044C\u043D\u044B\u0435",value:n.perfect},{label:"\u0429\u0438\u043A\u043E\u043B\u043E\u0442\u043A\u0438",value:n.ankle},{label:"\u0411\u043B\u043E\u043A\u0438",value:n.block},{label:"\u041E\u0442\u0431\u043E\u0440\u044B",value:n.steal}]})}var Kf=!!(window.MediaRecorder&&e0.captureStream);function dx(){!k||!Tn.count()||(Na=null,pt.screen("edit",{canSave:Kf}),pt.editState("play",{canSave:Kf}),vs.start(k.hero,k.rival,Jo?.win,()=>{pt.editState("done",{canSave:Kf}),px()}))}function px(){it.mode="edit";let n=k.hero,t=n.spec;n.ch.visible=!0,k.rival.ch.visible=!1,n.act(Fr,{hold:!0}),he.visible=!1,Ce(2,"#ffffff",t.voidB,t.voidA,.25),yn(e=>qt(G(.38,.75,4+2.9*Jt()),G(0,1.12,4),46,-.06))}async function p3(){if(Na){try{if(navigator.canShare?.({files:[Na]}))await navigator.share({files:[Na],title:"\u0414\u0430\u043D\u043A"});else{let n=document.createElement("a");n.href=URL.createObjectURL(Na),n.download=Na.name,n.click(),setTimeout(()=>URL.revokeObjectURL(n.href),6e4)}}catch{}return}try{let t=performance.now(),e=setInterval(()=>pt.editState("rec",{k:Math.min(.98,(performance.now()-t)/1e3/vs.length)}),200);pt.editState("rec",{k:0});let i=await ix(e0,k.hero,k.rival,Jo?.win);if(clearInterval(e),!k)return;Na=i,px(),pt.editState("ready",{canSave:Kf})}catch(n){console.warn(n),pt.editState("done",{canSave:!1}),pt.hud.toast("\u042D\u0442\u043E\u0442 \u0431\u0440\u0430\u0443\u0437\u0435\u0440 \u043D\u0435 \u0443\u043C\u0435\u0435\u0442 \u043F\u0438\u0441\u0430\u0442\u044C \u0432\u0438\u0434\u0435\u043E",{col:"#ffd400"})}}var m3={hero(n,t={}){fx(n,t.dir||1,t.locked),z.sfx("select")},drag(n){ci&&(ci.spin=n*.012)},sfx(n){z.sfx(n)},play:Yf,press:Bf,release:zf,flick:Nc,mute(n){z.setMuted(n)},pause(){(it.mode==="play"||it.mode==="cine")&&(Zf=!0,pt.screen("pause"),z.lowpass(380,.1))},resume(){Zf=!1,pt.screen(it.mode==="cine"?"cine":"match"),z.lowpass(2e4,.1)},quit(){z.lowpass(2e4,.1),Jf()},rematch(){Yf(...Xf)},next(){let n=Bm(Xf[0]);vs.stop(),n?Yf(Xf[0],n):Jf()},edit:dx,save:p3,skip(){it.mode==="edit"?vs.skip():it.mode==="cine"&&Xt.tap()}},t0=performance.now();function mx(n,t=!0){let e=it.mode==="edit"?n:wv(n);if(cn.time.value=(cn.time.value+n)%1e3,!Zf){if(it.mode==="menu")f3(n);else if(it.mode==="edit"&&k){if(vs.on)vs.update(n);else{let i=k.hero;i.update(n,n,k.rival,ht),i.ch.palm(-1,ht.pos),i.ch.update(n,n),ht.update(n)}Wp(n,e)}else k&&it.mode!=="load"&&(Jm(e,n),k&&!Wp(n,e)&&qf(n));it.mode!=="menu"&&(xi.update(it.mode==="edit"?n:e),he.update(it.mode==="cine"?Xt.dt:e)),V1(it.mode==="cine"?Xt.dt:e,n),dv(n)}t&&fv()}function gx(n){let t=Math.min(.05,(n-t0)/1e3);t0=n,$f.has("manual")||(uv(t),mx(t),requestAnimationFrame(gx))}async function g3(){hv(e0),pt.init(m3),pt.progress(.05),addEventListener("pointerdown",()=>z.unlock(),{capture:!0}),addEventListener("touchend",()=>z.unlock(),{capture:!0}),await Promise.all(["Dela Gothic One","Reggae One"].map(e=>document.fonts.load(`40px "${e}"`,"\u0410\u30421").catch(()=>0))),pt.progress(.2),await em(),pt.progress(.45);let n=pt.hero||"ren";await wo(n),pt.progress(.95),Jf(),t0=performance.now(),$f.has("manual")&&(Np.on=!0),requestAnimationFrame(gx),(window.requestIdleCallback||(e=>setTimeout(e,800)))(async()=>{for(let e of Fs)try{await wo(e.id)}catch{}})}($f.has("manual")||$f.has("dev"))&&(window.DEV={S:it,get B(){return Rt},step:mx,get M(){return k},play:Yf,Edit:vs,Rec:Tn,Cine:Xt,ui:pt,A:z,press:Bf,release:zf,flick:Nc,watchEdit:dx,toMenu:Jf,get menu(){return ci},startUlt:n=>Promise.resolve().then(()=>(Qm(),hx)).then(t=>t.startUlt(n)),fx:bt,camBase:Gn,setVoid:Ce});g3().catch(n=>{console.error(n),pt.loadText?.("\u041D\u0435 \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u043B\u043E\u0441\u044C. \u041F\u0440\u043E\u0432\u0435\u0440\u044C \u0438\u043D\u0442\u0435\u0440\u043D\u0435\u0442 \u0438 \u043E\u0442\u043A\u0440\u043E\u0439 \u0441\u043D\u043E\u0432\u0430")});})();
