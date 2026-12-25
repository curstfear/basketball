# Update 2: teams, progression, precise blocks, better motion, more music

Landscape only, frame at least 667x375 CSS px. Everything in Russian, short. Files have ONE owner; do not edit others' files.

| owner | files |
|---|---|
| MAIN | game.js player.js cine.js edit.js main.js core.js gfx.js fx.js court.js const.js, build, sw.js, git |
| HEROES | tools/humans.py tools/hair.py assets/*.bin assets/*_skin.jpg cards, char.js, roster.js, CREDITS.md (append only) |
| ANIM | poses.js, new anim.js, tools/mocap.py, assets/mocap.bin |
| UI | ui.js style.css new prog.js index.html game.html fonts |
| AUDIO | audio.js audio-map.json assets/audio tools/{synth,sfx,tracks,audio}.py CREDITS.md (append only) |

## Match config (UI -> MAIN): `cb.play(cfg)`
`{ size:1|2|3|5, me:[ids], opp:[ids], court:id of ren|yuki|kai|kage|ryuga theme, diff:0..1, target:11|15|21, career: nodeId|null, kits:null }`; me[0] is the one the player starts with. Rematch repeats cfg.

## HEROES
* 5 new fighters, ten in total, every one a different body, face, hair, skin tone, role and silhouette (at least 2 more women, one very tall centre, one short fast guard, one bulky). Same spec fields plus `st:{shot,dunk,spd,def}` for all ten, `ultKind` = one of ren|yuki|kai|kage|ryuga (which cinematic is reused with its own colours, name and kanji), `price` in coins (0 = open from the start: ren, yuki, kai), `rank` 'R'|'S'|'SS'.
* `new Char(spec, alt, { kit, lod })`, kit = {c1,c2,shorts,shoe,shoeB} overrides the uniform, so teams read at a glance. `char.setLod(0|1)`; LOD1 up to 5k triangles and one light material, no hair fans that pop. `loadHuman(id)` loads both. Ghosts, aura and extra meshes must be created lazily; ten characters on court must stay under about 200k triangles and 45 draw calls in total.

## ANIM: src/anim.js
Real motion capture basis (CMU set, basketball subjects 06, 102, 124 and running ones, github raw una-dinosauria/cmu-mocap), retargeted to the pose vector offline into assets/mocap.bin (up to 400 KB), hand clips only where mocap has none.
* `loadMotion()` promise. `class Anim { constructor(player) }`
* `an.move(buf, dt, {mx, mz, sp, run, has, hand, def, turn, acc})` body-frame speed direction, m/s, run 0..1. Writes the full pose: idle, jog, sprint, backpedal, slide, dribble variants, starts, stops, plant-and-turn. Stride follows speed: no foot sliding.
* `an.clip(name, t, buf)` and `an.dur(name)`: cross legs behind spin step hesi dashOff dashDef passChest passOver passNoLook catch layupR layupL alley rebound contest screen steal blockSwat shoot fade floater fall getup land celebrate1..6 sad1 sad2 bench. All ball-in-right-hand; mirror by MAIN with PO.mirror. Release/slam/contact times in `an.KEY[name]`.
* `an.switch()` on a state change + `an.blend(outPose, buf, dt)` every frame: inertialised transition (no linear crossfade pops). `an.post(pose, dt, look)`: spring overlap on chest, head and arms, breathing, look-at.
* Keep all existing poses.js exports working.

## UI
* prog.js, saved in localStorage with a version: `prog.coins, prog.owned(id), prog.buy(id), prog.level(id), prog.up(id, stat), prog.stats(id) -> {shot,dunk,spd,def,dash}` (base st plus upgrades), `prog.cos() -> {ball, trail}`, `prog.end({cfg, win, score, hero, st, style}) -> {coins, parts:[{label,value}], xp, tasks, stars, unlocked}`. st = {pts,dunk,three,perfect,ankle,block,pblock,steal,pass,alley,ult,dash,mvp}.
* Economy: in-game coins only, never real money. First new fighter reachable after about 3 matches; upgrades 5 steps per stat; 3 rotating tasks; ball and trail skins.
* Menus: main (big hero, Играть, Карьера, Бойцы, Магазин, Задания, Настройки), mode and team picker for 1х1 2х2 3х3 5х5 with court and difficulty, career map of 5 districts with 1v1..5v5 nodes, up to 3 stars each and a boss, fighter page with upgrades and a purchase reveal, result with counted-up rewards, settings with music choice and credits.
* `ui.screen('result', { cfg, win, score, stats:[{label,value}], reward, edit })`. `cb.show(id,{locked,dir})` puts a fighter on the 3D stage behind the menus (`cb.stage(name)` if a different framing is needed: 'menu'|'fighter'|'reveal'|'none').
* Match buttons -> cb.press/release names: main, alt, pass, dash, ult; dribble pad flicks stay on alt. Labels by `hud.mode('off'|'def'|'free')`: off = Бросок/Данк, Дрибл, Пас, Рывок; def = Прыжок, Отбор, Смена, Рывок. In size 1 the pass button is hidden: `hud.size(n)`.
* **Precise block**: `hud.target({x,y,t,r,kind}|null)` every frame: a point the finger must land ON (r px radius, ring shrinks with t 0..1, sweet spot when it meets the point). Has priority over the stick zone and buttons, works with the second or third finger while the stick is held. `cb.tap({hit, d, t})`: d = distance in radii. A tap elsewhere is an ordinary press of what lies there, never a hit. kinds: block, rebound, alley, steal with own colours.
* `hud.dash(n, max, k)` charges, `hud.style(points, mult, k)` combo meter, `hud.marks([{x,y,kind:'me'|'mate'|'open'|'off'|'mark',col,rot}])` cheap pooled markers, `hud.fighters(teamA, teamB, target)` arrays of specs.

## AUDIO
* At least 8 new tracks that fit (phonk, hard trap, dnb, jersey club, hip-hop, j-rock, chill menu beats) from sites reachable here, only CC0 / CC-BY / OGA-BY with the licence checked on the page and credited in CREDITS.md and `A.tracks[].credit`; level-matched. mp3 96..128 kbps, clean loops, up to 22 MB in total, fetched lazily.
* `A.tracks=[{id,name,author,credit,use:['menu'|'match'|'boss']}]`, `A.music('match')` picks from the playlist without repeats, `A.next()`, `A.pickTrack(id|null)`, `A.onTrack(fn)`. The edit stays on its own synced track.
* sfx: pass catch dash dodge targetOn targetHit targetPerfect targetMiss coin levelup buy reveal star tick2 whistle2 crowdBig crowdOoh rebound alley.
