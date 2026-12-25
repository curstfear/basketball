# Module contract (dev notes)
Every agent edits ONLY its own files. No git commands that change state. No edits to gfx.js/const.js/roster.js/poses.js unless listed as owner.
Colour: ColorManagement off, everything in sRGB directly. Scene renders into an MSAA RT with stencil, then manga post pass.

## char.js + tools/humans.py + assets/*.bin,*.jpg,*.png (owner: humans)
Keep public API of the current Char: new Char(spec, alt), pos,yaw,pitch,roll,scale,sq,pivot,pose(Float32Array PN),ik.L/R{w,p body-space},
solve(), update(dt,rdt), face(i) 0 calm/1 zone-angry-glowing eyes/2 shout/3 shock, sil(k,col), ghost(life,a,col), clearGhosts(), auraTo/auraK, eyeK,
pt(), palm(sg,out,r) (= ball centre when the ball sits on that palm), headPos, chestPos, eyePos, toBody, visible, playback, skel.boneMatrices, u.uHit, dispose(), spec, meshes.shadow.
Also exports P, mirror, mixPose, PN, LIGHT and new `await loadHuman(id, onProgress)` (must be awaited before new Char(spec)), `await loadShared()`.

## court.js (owner: world)
setTheme(id) builds the location for a rival id (ren sunset rooftop, yuki clear winter dawn, kai bright summer day, kage neon night, ryuga blood moon); court.update(dt), court.hype(k 0..1)
hoop = { group (added to scene, NOT world), update(dt), swish(k), clang(k), hangY(v), shatter(), reset(), visible }
## fx.js (owner: world)
ball = { mesh, pos, spin(vec3), update(dt), setGlow(col|null,k), visible } ; class Trail{ constructor({color,color2,width,n,add}); push(vec3); on; clear(); update(dt) }
burst(kind,pos,{n,col,col2,spd,dir,size,life,grav}) kinds: spark smoke shard ember glint snow petal dust shadow rock glass
ring(pos,{col,r,life,axis:'y'|vec3,width}) ; crack(pos,{r,col}) ground decal ; bolt(a,b,{col,w,life}) lightning ; pillar(pos,{col,r,h,life}) light/energy column
word(text,{font:'dela'|'reggae',size 0..1 of screen width,x,y (-1..1),rot,col,stroke,dur,anim:'slam'|'slide'|'zoom'|'type'}) ; sfxText('ドン',{col,side:-1|1}) manga onomatopoeia
class Dragon{ constructor(col,col2); visible; update(dt, headPos, dirVec) } ; moon{visible,pos,scale,col} ; updateFx3d(dt,rdt) ; clearFx()
## audio.js (owner: audio)
A.unlock() (first touch) A.ready A.sfx(name,{v,rate,pan,delay}) A.music(null|'menu'|'match'|'edit'|'boss',{fade,v}) A.lowpass(hz,sec) A.rate(r,sec) A.duck(v,sec) A.setMuted(b) A.musicTime() A.stream()
sfx: bounce swish rim board slam whoosh whooshBig don impact riser reverse squeak click select cheer aww thunder zap ice shatter fire roar heartbeat teleport charge perfect tick whistle buzzer block steal fall dash drop
## ui.js index.html style.css manifest icons sw.js src/sw.js (owner: ui)
ui.init(callbacks) ui.screen('load'|'menu'|'match'|'cine'|'edit'|'pause'|'result', data) ui.progress(0..1)
ui.input {x,y (-1..1, y up = toward hoop)} , callbacks.press(name)/release(name) name: main alt ult
ui.hud: fighters(heroSpec,rivalSpec,target) score(a,b,whoScored) clock(sec) zone(hero0..1,rival0..1) mode('off'|'def') dunk(bool) ring({x,y px,t 0..1,target,ok} | null) hint(text|null) toast(text,{col}) warn(x,y|null)
callbacks: hero(id) play(heroId,rivalId) pause resume quit rematch next edit save skip mute(b)
