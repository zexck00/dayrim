# Voxel camera and battle plan

**Status:** written 2026-12-08. Phases 0 to 5 were built the same day (prototypes: tests and agent browser checks only, nobody has played them). Phases 6 to 8, the battle part, are not started. What was built, and what differs from the plan, is in "What is built" below. Task rows: Z-160 to Z-166 in [TASKS.md](TASKS.md).

**Owner requests (2026-12-07):**

1. Camera, from the recording "Screen Recording 2026-12-07 at 9.50.29 PM.mov": keep the view stuck to the main character, study how it moves, and how the map blends in with the character, "almost like real rpg game". Voxel only.
2. Battle, from "Screen Recording 2026-12-07 at 9.51.08 PM.mov": AOE attacks, how minions and enemies react to them, and how to apply this to the current characters.
3. Fixes to include:
   - the quest and side quest list on the left of the screen, below the party panel, where you can click, track, and turn tracking on and off;
   - weather missing on villain stages;
   - the birds a bit quieter;
   - the order of sounds through a stage: beating the boss, going to the next stage, and so on.

**Rule for the whole plan:** take the feel of the recordings, not their look. Both recordings show another studio's game. We copy no art, characters or effects one to one. Everything is built from our own blocks, palette and characters.

## What is built (2026-12-08)

The owner asked for Phases 0 to 5 in one go ("do phase 0 until phase 5"), so the review stops between them were skipped. Pictures are in `docs/playtests/voxel-camera/`. Checked with `npm test` (1282 rule, 1014 story, 114 Pixel 3D, 55 networking checks) and in headless Chrome on an M3 Mac. Nobody has played any of it, and none of it was looked at online, on a phone or in the light voxel view.

- **Phase 0, the fixes (Z-161).**
  - C1: the quest list is a page element under the party panel (`qlist` in `ui.js`). Click a quest to follow it, click again to stop; the header button turns following off for everything (`dayrim-track`, read by `objTargets`). It folds on phones and in boss fights. On screens under 500 px tall its rows take at most 96 px.
  - C2: the weather now rolls again every 120 s (`WX.every`), not only at dawn and nightfall, so no stage goes by all in sun. Story chapters keep their own timer.
  - C3: birds 4.6 → 3.5 (`AMB_LEVEL.ambA`).
  - C4: the victory music plays only when the rules' boss kill count (`G.bossDown`) goes up. The boss music stops in 0.4 s, the victory music starts 0.3 s later, and a new stage or the menu fades it in 1 s. The stage song waits for it and plays once per new stage, not again after a fall. The ambience comes back at 35% under the victory music.
- **Phase 1, the follow camera (Z-162).** A real perspective camera (30° field of view) in `three/voxel.js` (`camFit`, `camMatrix`, `camProject`, `camUnproject`), with the same ground area on screen as the old view. It trails the hero on a critically damped spring (rate 7; 4 for pitch and distance), leads 0.22 s ahead (up to 70), leans 12% toward the mouse (up to 60), snaps after a jump of more than 400, and only moves on frames where the game steps. Aim goes through the same maths (round trip within 3.2e-13). Shake rolls the view by up to 1.5°. Settings: "Camera: Follow / Isometric" (`dayrim-vxcam`) and "Camera motion: Full / Reduced" (`dayrim-cammotion`, Reduced by default when the system asks for less motion). The light voxel view stays isometric.
- **Phase 2, zones and what stands between (Z-163).** Zones in `three/camera.js`: calm 40°, open 46° and ×1.10, forest 34° and ×0.85 (blended by how many walls and trees are near), haven 40° ×0.95, fight 44° widening to ×1.25 for the foes, boss 52° at ×1.1 to ×1.45, talk 28° ×0.65. Water jumps add 4°. A dodge or a charged attack holds the zone. Each stage starts with a 2.5 s fly-in from 70° and twice as far; any key, click or tap skips it. The scenery fade follows the camera's pitch, and haven roofs still lift. A body hidden behind scenery shows as a gold see-through copy (players only). Foreground clumps (branches where trees are thick, tall grass elsewhere, up to 6) stand just below the bottom edge, tinted per stage.
- **Phase 3, air and light (Z-164).** In the post pass (`three/post.js`): fog by distance, thicker in rain, snow, gloom and on Stage 8; a tilt-shift depth of field (8 taps); light shafts on tree stages by day; a grade per weather and hour; a small bloom. The land is darker in hollows and a little lighter on crests (`land.js`).
- **Phase 4, the ground (Z-165).** Ground marks pooled at 64 (16 on light voxel): scorch after fire, cracks after slams, frost after big icy rings, fading over 12 s, and footprints in snow, mud and sandy paths on every step (6 s). Contact shadows under every body. Dust when a run starts, stops after a sprint, turns hard, and on landing; the running and dodge dust drew nothing before (two functions shared a name). Plants bend away from up to 8 players and blasts. The step-down ladder now cuts shafts, depth of field, foreground, marks and fog, in that order, before it lowers the resolution.
- **Phase 5, bodies that feel alive (Z-166).** One layer for all 40 block bodies (`poseLife` in `voxel.js`), following the body's own ground speed: it leans into turns, tilts forward when speeding up and back when stopping, squashes on landing from a jump or a dodge, breathes harder after a run, and looks round after standing still for 1.6 s. Cloth lifts on a spring, so capes, robes, coats and tails swing a little past and settle; capes, robes, coat tails, tails and the scarf also swing out on turns. Turning speed was already limited (`vxFacing`, 14 rad/s). "Camera motion: Reduced", or the system asking for less motion, turns it all off.
- **Later the same day (Z-167, Z-168, owner requests):** the follow camera keeps verticals upright (a shifted lens instead of tilting the whole picture), so trees no longer lean outward at the edges. The ground got gentle hills and hollows and the water sank a fifth of a cliff, with bodies wading and hopping in and out (`GROUND`, `footZ`); plants bend one way with the wind. See the TASKS rows.

**Not built, on purpose or not yet:** ground fog by height; real slopes in the rules (the 2D ground and walls are flat; since 2026-12-08 the 3D ground rises and dips gently and the water lies lower, drawing only, Z-168); rock foreground props; water mist and foam; the touch-stick lean (touch has no lean yet); hair and ears swinging (they are part of the head's blocks); a longer wind-up on heavy swings. Light shafts are drawn as screen beams, because a camera looking down never sees the sun.

**Speed** (headless Chrome, M3, 1600×900, frame limit off, a hero on every stage, calm then 8 fighting rivals): 7.1 ms calm and 10.3 ms fighting with the old view; 11.0 ms and 16.0 ms with all of Phases 1 to 5. Phases 1 to 3 cost most of it (10.9 and 15.3 after Phase 3); 4 and 5 add little. The perspective ground layer is about 1.7 times the pixels. The step-down ladder and the Isometric setting are the fallbacks; older machines and phones were not measured.

---

## 1. What the recordings show

Frames were taken every 0.4 to 0.8 s with a headless browser. The recordings themselves stay on the owner's desktop.

### Recording 1: the camera (9.6 s, 768×840)

- **The camera never leaves the hero.** It follows smoothly and never snaps. The hero stays a little below the middle of the screen.
- **The angle and distance change with the place.**
  - Open fields: higher and further back, so more ground shows.
  - Forest paths: lower and closer, so the trees rise around the hero.
  - The change takes about a second and you hardly notice it.
- **Things pass between camera and hero.** Big rocks, branches and plants slide across the front of the view faster than the ground behind (parallax). They are blurred and never hide the hero for long.
- **The air has depth.**
  - Fog and haze grow with distance.
  - The far ground is softly blurred (depth of field).
  - Light shafts fall through the trees.
  - Waterfalls throw mist and foam.
- **The ground is one painted surface, not tiles.**
  - Grass fades into sand, sand into water.
  - The ground has slopes and small steps.
  - Paths are worn into it.
- **The character sits in the world.**
  - A soft shadow sits under the feet.
  - Clothes and hair swing a moment after the body moves.
  - The body leans into turns.

### Recording 2: the battle (14.9 s, 768×840)

1. A huge fire ring with a swirl of flame spreads around the caster.
2. A red rune circle draws itself on the ground first, as a warning. Then a pillar of fire falls from the sky, a dome of fire bursts, and a ring rolls outward.
3. Enemies hit by the blast fly up into the air or back, flash white, and land.
4. Ice crystals close around many enemies at once. Rows of damage numbers stack above them. Then the ice shatters into spikes.
5. A tornado moves along a line and lifts the enemies it passes.
6. A party member summons a large fire bird, with a casting circle at their feet.

**The timing is always the same three beats:**

| Beat | Length | What happens |
|---|---|---|
| Warning | 0.3 to 0.8 s | A circle or rune on the ground shows where it will land. |
| Impact | 0.05 to 0.1 s | A short freeze (hit stop), a white flash on every enemy hit, and a camera kick. |
| After | 1 to 3 s | Rings, debris, numbers, a burning or frozen patch, and enemies landing and getting up. |

---

## 2. Where the voxel view stands today

- **Camera:** orthographic and isometric. It looks down at 40° (`ISO_ELEV`), with the map turned 45° (`ISO_TURN`). The maths is in `isoMatrix`, `isoProject` and `isoUnproject` in `three/voxel.js`, and the size comes from `vxScale()`.
- **Follow:** a plain catch-up that keeps the hero 30 units below the middle: `c.x+=(p.x-c.x)*Math.min(1,dt*8)` in `game.js` (around line 2189). There is no look-ahead, no spring and no dead zone.
- **Views:** three choices on the V key (`CAM` in `ui.js`: Normal, Close up, Closest). Only Closest zooms by itself (`VX_ZOOM` in `effects3d.js`: calm 1.16, near 1.08, fight 1).
- **What stands between camera and hero** is thinned (`VX_FADE` in `three/weather.js`).
- **Shake** moves the whole 2D picture by a random offset (`G.shake`, `render.js` around line 899). The camera itself does not move.
- **Light and post:**
  - a sun with a small shadow map and a toon ramp, plus 8 point lights (`three/lighting.js`);
  - a palette post pass (`three/post.js`);
  - colour grade per stage (`three/stages.js`);
  - GPU particles for weather and bursts (`three/vfx.js`);
  - glows and beams (`three/combat.js`).
- **Ground:** rounded land with a painted ground picture and gentle rolls (`three/land.js`). Plants sway (`three/vegetation.js`). Water borders have foam (`three/water.js`).
- **Text and HUD** are drawn on the 2D canvas over the 3D view. `vxScreen` and `vxAnchor` place floating text above whoever it belongs to.
- **Aim** is a world point. The mouse goes through `isoUnproject`. Any new camera needs matching aim maths, or shots will go to the wrong place.
- **Earlier ideas:** [COMBAT_VISUAL_IDEAS.md](COMBAT_VISUAL_IDEAS.md) has older combat look and replay ideas. This plan supersedes its voxel parts.
- **How enemies react to hits today** (rules in `game.js`, shared with the server):
  - `stagger` pushes them back (`kx`, `ky`) and flashes them red (`redT`), with dust;
  - `stunFor` stops them;
  - `HIT_STOP` (0.06 s) pauses on heavy hits, up to 0.12 s on finishers;
  - the Chronomancer's `frozenT` holds them still;
  - element `REACTIONS` (Inferno, Shatter, Overload, Freeze, Rot, Collapse, Purge, Eclipse, Cauterise, Frostbite) add a burst;
  - damage numbers come from `text()`.
  - **Nothing can be thrown into the air today.**

---

## 3. Engine decision: stay on three.js

"May need dynamic game engine": we don't need a new engine. We need three new parts on top of the one we have.

**Why not another engine:**

- Babylon.js or PlayCanvas would mean rewriting the land, the block models, all 40 characters and the post pass, for little gain.
- Unity or Godot web builds are 10 to 30 MB. They would break the single-file `dayrim.html`, and the rules the server shares (Rules 1 and 2 in AGENTS.md).
- three.js already has what this plan needs: a perspective camera, depth textures for blur and fog, instanced meshes, and custom shaders.

**The three new parts:**

1. **A camera director** (`three/camera.js`, new). It owns the follow spring, the place-based camera zones, shake and the stage fly-in.
2. **A battle effects kit** (in `three/combat.js` and `three/vfx.js`). These are reusable ground runes, pillars, domes, rings, tornadoes, ice and summons, driven by the `G.fx` entries the rules already send.
3. **Reaction states in the rules** (`game.js`, shared with the server): thrown into the air, pulled, frozen solid, slammed into a wall. These are the only parts of this plan that change rules. Everything else only draws.

The camera work never touches the network. Each player's camera is their own.

---

## 4. Part A: the camera and the world (voxel only)

### A1. Follow camera

- **Add a perspective camera beside the isometric one.** This is a new setting:
  - "Camera: Follow" uses perspective and becomes the default in voxel.
  - "Camera: Isometric" keeps today's view.
  - Light voxel (phones) keeps the isometric camera.
- **Starting values:**
  - field of view 30°;
  - pitch 40°, the same as today, so the first switch doesn't jar;
  - yaw stays at 45°;
  - the distance is set so the ground area on screen matches today's view. `test-three.mjs` already checks this for the isometric camera, and the same check gets a perspective copy.
- **Spring instead of catch-up.** Use a critically damped spring: ω 7 for position, ω 4 for distance and pitch. Add a dead zone of 8 units so breathing and tiny steps don't move the view.
- **Look-ahead.** The view leads the hero by 0.22 s of their speed, up to 70 units, so you see where you are running.
  - With a mouse it also leans 12% toward the cursor, up to 60 units.
  - On touch it leans toward the move stick instead.
- **No free turning in the first version.** W, A, S, D and aim are screen-relative, and a fixed yaw keeps them right. Turning the camera in 90° steps (Q and E) is a later, optional step, and needs the movement to be turned with it.
- **Aim.** Cast a ray from the camera through the cursor and meet the ground at the hero's height (`vxUnproject`, new). Keep `isoUnproject` for the isometric camera.
  - Test: point → screen → point comes back within 1e-6, for both cameras.
- **Shake moves the camera, not the picture.** Use a trauma model: hits add trauma, it fades quickly, and shake = trauma². It adds a little roll (up to 1.5°) and position offset.
  - The existing shake setting turns it off.
  - So does "prefers reduced motion".
- **Floating text** uses the new camera's maths and keeps a fixed size whatever the depth.

### A2. Camera zones (the view changes with the place)

The zones work out from the map; nobody draws them by hand. Each zone is a set of {pitch, distance, field of view}, blended over 0.8 to 1.2 s with an ease curve.

| Zone | How it is found | Pitch | Distance | Notes |
|---|---|---|---|---|
| Open ground | few trees or walls within 6 tiles | 46° | ×1.10 | more ground to read fights |
| Forest or narrow path | many trees or walls within 6 tiles | 34° | ×0.85 | trees rise around the hero, foreground parallax shows |
| Haven and town | inside the safehouse ring | 40° | ×0.95 | house roofs lift away (A3) |
| Fight | 3 or more foes within 300 units | 44° | widens to fit them, up to ×1.25 | today's `VX_ZOOM` fight rule, for every view |
| Boss arena | `G.arena` is set | 52° | fits boss and party | slow 1.5 s blend on entry |
| Talk | a talk box is open (`DLG.on`) | 28° | ×0.65 | low and close over the shoulder, 0.6 s |
| Water jump | `p.jumpT` above 0 | +4° | ×1.08 | brief pull back, then return |
| Stage start | first 2.5 s of a stage | from 70° high | from ×2 | a fly-in from above to the play view. Any key skips it. |

- The three views on V stay. They multiply the zone's distance (×1.0, ×0.82, ×0.64).
- Zones never change during the first 0.3 s of a dodge or in the middle of a held attack.
- With "Camera motion: Reduced": no zones, no fly-in, no roll. It is a fixed follow.

### A3. Things between the camera and the hero

- **Fade with a dither, not see-through.** Trees, walls and roofs inside a cone from the camera to the hero fade with a screen-door dither, which survives the palette pass. This builds on `VX_FADE`.
- **Roofs lift away** when the hero goes inside the haven or a house.
- **Foreground parallax** (Follow camera only). A few large near-camera props ride along the front edge of the view: branches in forests, tall grass in fields, rocks on stony stages. They are blurred by the depth of field and capped at 6.
- **Outline when hidden.** If the hero is still covered, draw their outline in their team colour on top. The same goes for allies.

### A4. Light and air

All of these are added to the post pass (`three/post.js`) with settings per stage (`three/stages.js`):

- **Fog:** distance fog plus low ground fog. Colour and amount are set per stage and per weather: thicker in rain, mist on Stage 8.
- **Depth of field:** a cheap tilt-shift blur, sharp around the hero, soft at the far top and near bottom of the view. It uses the depth texture. Off on light voxel.
- **Light shafts:** a screen-space glow streaked from the sun's position. Only by day, only on forest and ruin stages, and only when the sun is in view.
- **Colour grade:** per stage (exists), plus per weather and hour. Rain is cooler, sunset warmer, night bluer.
- **Glow:** a small bloom on bright effects and lamps only, with a high threshold.
- **Corner shading:** baked into the block colours when the land is built (ambient occlusion per block corner). It costs nothing per frame.
- **Water:** mist and foam particles at waterfalls and borders, and ripples where someone walks in shallow water.

### A5. The map blends with the character

- **Blended ground.** Build a 4-channel blend map from the ground types (grass, dirt or sand, stone, water) when the stage loads. Mix the ground textures in the shader with a noisy edge, so grass fades into sand and sand into shore. This replaces hard tile edges (`three/land.js`).
- **Slopes and steps.** Add small terraces and slopes to the land shape. Characters already follow the rolling surface. Their shadow tilts with the slope.
- **Ground marks (decals).** These are pooled: at most 64, each fading over 12 s.
  - Footprints in sand, snow and mud.
  - Scorch marks after fire.
  - Cracks after slams and stomps.
  - Frost after ice.
  - Pools after deaths (gore and goo already exist in 2D as `gorePool`).
- **Plants push aside.** Grass and bushes bend away from the hero, allies and blasts: up to 8 pushers sent to the plant shader (`three/vegetation.js`).
- **Contact shadow and dust.** A soft blob under every character on top of the sun shadow. Dust puffs when a run starts, stops or turns hard, and on landing.

### A6. Characters that feel alive

- **Swing.** Capes, coat tails, hair, ears and tails swing a moment after the body moves. Each gets a 1 or 2 joint spring driven by speed. The block models are rigid, so this springs a few child groups (`three/voxel.js`, `three/heroes.js`, `three/villains.js`).
- **Lean and weight.**
  - Lean into turns and tilt forward when speeding up.
  - Squash a little on landing.
  - Wind up a little longer before heavy swings (the wind, hit and hold steps in `three/moves.js` exist already).
- **Smooth turning.** A turn rate limit stops the model snapping 180°.
- **Idle life.** A look around, and a breath.

### A7. Settings and speed

- **New settings** in the menu's Settings tab:
  - "Camera: Follow / Isometric";
  - "Camera motion: Full / Reduced". "Prefers reduced motion" picks Reduced by itself.
- **Budget:** 60 frames a second at 1080p on the owner's Mac.
  - Before any work, measure today's frame time on every stage and write the numbers down. This is the baseline.
  - Every phase reports its cost against it.
- **The automatic step-down** (`vxStepDown`) gets the new passes on its ladder, cheapest loss first: light shafts, then depth of field, then foreground props, then ground marks, then fog quality.
- **Light voxel (phones):** isometric camera, no depth of field, no light shafts, no foreground props, 16 ground marks.

---

## 5. Part B: battle (AOE and how enemies react)

### B1. The battle effects kit (drawing only)

These are reusable pieces in `three/combat.js` and `three/vfx.js`. Each takes {x, y, radius, time, length, colour}. They are started from the `G.fx` entries the rules already push, so online players see them with no new rules. The classic 2D view keeps its own simpler versions.

| Piece | What it looks like | Used for |
|---|---|---|
| Ground rune | A circle of runes that draws itself in, turns and glows. It warns where an attack lands. | every big AOE, and boss attacks (enemy runes stay red so they always read as danger) |
| Pillar | A beam from the sky or the ground, with a hot shimmer at the base. | meteors, holy light, eruptions |
| Dome | A half sphere that grows fast with a bright rim, then fades. | blasts, shield bursts, implosions |
| Ring | A flat ring that rolls outward, kicking up dust. | stomps, landings, howls, the end of every big hit |
| Tornado | A spiral funnel of particles that moves along a line. | wind, falcon storm, the gravity lift |
| Ice | A crystal block grows around each enemy, then shatters into shards. | freeze skills |
| Meteor | A falling rock with a trail, a crater and a scorch mark. | the Pyromancer |
| Summon | A large creature made of particles, with a casting circle at the caster's feet. | ultimates that call something |
| Chain | Lightning or a chain jumping from enemy to enemy. | Tesla, soul chain |
| Field | A lasting patch (fire, poison, frost, void) with edge particles. | pools, rains, time fields |

**Readability rules:**

- Enemy warnings are always drawn above player effects.
- Player effects are capped at 60% cover over enemy runes.
- Allies' effects in a party are drawn 30% fainter than your own.

### B2. How enemies react

Hits are sorted by weight, so a minion reacts much more than a boss.

| Reaction | Rules or drawing | Minion | Elite | Boss |
|---|---|---|---|---|
| **Flinch:** the head snaps back, with a white flash (0.15 s) | drawing | every hit | heavy hits | heavy hits |
| **Knock-back:** they skid back and leave a skid mark | rules (exists: `stagger`) | full | half | none, guard damage instead (`e.guard`) |
| **Wall slam:** knocked into a wall for +15% of the hit, a 0.3 s stun and a crack mark | rules (new) | yes | yes | no |
| **Thrown up:** up 40 to 90 units by power, 0.6 to 0.9 s in the air, then a 0.35 s get-up | rules (new) | yes | needs 2 throw hits | never; only a flinch, or a throw during its stagger break |
| **Juggle:** a hit in the air keeps them up 0.25 s longer | rules (new) | at most 2 per throw | at most 1 | — |
| **Pulled:** dragged toward a point, stopping 20 units from it | rules (new) | full | half speed | no |
| **Lifted in a tornado:** spun in the air while the tornado passes | rules (new) | yes | no | no |
| **Frozen solid:** held in ice (1.5 s). A heavy hit ends it early with a shatter burst and the existing Freeze or Shatter reaction damage. | rules (`frozenT` exists for the Chronomancer; becomes general) | yes | 0.75 s | no; slowed 30% instead |
| **Burning:** embers on the body; minions run in panic for 0.6 s | rules for the panic, drawing for the embers | yes | no panic | no panic |
| **Death:** the block body breaks into 6 to 20 blocks flung along the hit, gone in 1.5 s | drawing | yes | yes | its own death scene (exists), plus 0.4 s of slow motion drawn on your screen only |

- **Control fades with use.** Each throw, pull, freeze or stun adds 0.3 to an enemy's resistance, which fades by 0.2 a second. Control time is multiplied by (1 − resistance, never below 0.3). This stops a party from locking a crowd forever, and it keeps the balance bot's numbers honest.
- **In the air:** they can't move or attack, and they take normal damage. Damage is not raised, so balance only changes through the time they lose.
- **Hit stop** grows with the number of enemies hit, up to 0.09 s.
  - Check first whether today's `G.hitStop` also pauses the server room online. If it does, make it drawing only online, so one player's hit never pauses the others.
- **Damage numbers stack.**
  - Hits on the same enemy within 0.25 s stack upward, 14 px apart, at most 5 high, then roll into one total.
  - Numbers take the element's colour, and crits are bigger.
  - An AOE that hits 5 or more enemies also shows one total above the caster.
- **Online:** the new rules state is sent in each enemy's snapshot as two short fields: height in the air (rounded) and frozen time. Clients draw from those. New fields get checked entries where needed (Rule 5) and are covered by the networking checks.

### B3. Applied to every character

Each ability (C), its follow-up, and the ultimate (B) gets pieces from the kit and a reaction. The rules numbers (damage, radius, cooldowns) don't change unless a row says so. Where a row adds a throw, pull or freeze, it is a rule change and gets checks and a balance bot run.

**Heroes:**

| Hero | Ability → look and reaction | Ultimate → look and reaction |
|---|---|---|
| Detective | Wolf Form; **Howl**: a ring and a dust wave. Minions flinch and are pushed back. | Case closed: a crosshair rune on each target, then a pillar of light on each. Flinch. |
| Vigilante | Lasso; **Yank**: the rope pulls the enemy in and slams them down (small throw). | Midnight justice: dash slashes; each enemy hit is thrown up briefly. |
| Guardian | Aegis, a dome around him; **Release**: the dome bursts in a ring and knocks back. | Last bastion: a large gold dome. Enemies are pushed out to its edge. |
| Ranger | Vanish; **Last Volley**: a rune circle, then rain of arrows. Enemies are pinned (slowed). | Rain of arrows: a wide circle and a long arrow rain. |
| Inventor | Cyborg Ally; **Overload**: an electric dome and a stun with sparks. | Overclock: a field of sparks; chain lightning jumps between enemies. |
| Firefighter | Fire Truck; **Hose Blast**: a water cone. Knock-back, and enemies are soaked (feeds Freeze and Overload). | Flashover: a fire wave ring. Burning; minions panic. |
| Gunslinger | Dual Guns; **Bullet Storm**: a ring of shots with stacked numbers and a flinch per hit. | High noon: marks over every enemy, then one shot pillar each. |
| Prodigy | Grab; **Home Run**: the thrown enemy flies in an arc and knocks down whoever it lands on. | Power play: a slam that throws everyone near up. |
| Sage | Raise Dead; **Last Rites**: a rune circle and souls rising. | Arcane wisdom: a large rune, then a pillar. |
| Patriot | Falcon Dive; **Triple Dive**: three impact rings, each throwing up. | Falcon storm: a tornado lifts enemies along a line. |
| Phantom | Phase Run; **Phase Dash**: a line slash; enemies spin and flinch. | Spectral passage: ghost trails; enemies passed through are slowed. |
| Pyromancer | Meteor Storm; **Call Meteors**: red runes warn, meteors fall, craters scorch the ground, enemies are thrown up and burn. | **Inferno:** the recording's sequence. A rune circle, a sky pillar of fire, a dome burst and a rolling fire ring, with a swirl of flame. |
| Chronomancer | Time Field: enemies inside go grey-blue and their particles stop; **Time Stop**: on release they shatter free with a burst. | Time fracture: clock-face rings orbit; everyone inside freezes, then cracks free. |
| Beastmaster | Spirit Wolf (built, Z-152). The wolf's charge knocks back. | Wild hunt: a pack of ghost wolves charges along a line and knocks enemies aside. |
| Voidwalker | Void Field; **Open Void**: a vortex pulls enemies to its middle, then an inward dome. | Beyond the veil: a large vortex and lift, then a crash down. |
| Exorcist | Triage; **Sacred Mend**: a light pillar on the ally healed. | Sacred rite: a rune circle and holy pillars that burn undead foes harder (Purge). |
| Gravity Mage | Singularity: enemies are pulled and float; **Collapse**: they are slammed down with a ring and cracks. | Gravity well: everyone is lifted, held, then crashed into the ground. This is the recording's tornado lift, done with gravity. |
| Druid | Thorn Field: roots hold minions in place; **Bloom**: thorns burst up (small throw). | Wild bloom: a flower rune and a healing field; enemies are rooted. |
| Cyborg | Titan Form; **Titan Stomp**: a crack mark and a ring; enemies are thrown up. | System overload: an electric dome and chain sparks. |
| Illusionist | Decoy; **Swap**: mirror shards burst where she was. | Grand illusion: crystal shards close around enemies, then shatter (looks like ice, deals her own damage). |

**Villains** (on the villain side the enemies are heroes, and the same reaction weights apply):

| Villain | Ability → look and reaction | Ultimate → look and reaction |
|---|---|---|
| Necromancer | Soul Swarm, souls circling; **Release**: they burst out. | Army of the Dead: a rune circle; bone hands grab and root enemies. |
| Blood Reaper | Blood Roar; **Ground Pound**: cracks, a ring, enemies thrown up. | Crimson harvest: a scythe sweep that knocks enemies back in an arc. |
| Toxin Alchemist | Plague Rain, a poison field; **Pour**: the field grows. | Plague Bloom: a large bloom field; minions cough and slow. |
| Soul Stealer | Soul Chain; **Drag Soul**: the chain pulls the enemy in. | Soul siphon: a spiral pulls souls from every enemy near. |
| Shadow Monarch | Vampire Form; **Blood Burst**: a red dome. | Shadow dominion: shadow slashes from the ground throw enemies up. |
| Puppeteer | String Grab; **Fling**: lifted on strings and thrown. | Cut the strings: every marked enemy is lifted on strings, then dropped. |
| Void Empress | Void Field; **Open Void**: a vortex pull. | Event Horizon: a large implosion dome. |
| Plague Doctor | Triage; **Black Remedy**: a green pillar on the ally healed. | Black remedy: a healing field with crows. |
| Mad Scientist | Tesla Lock; **Arc Shock**: chain lightning with a stun jitter. | Voltaic experiment: tesla coils rise; lightning arcs between them. |
| Demon Knight | Hellmark; **Infernal Leap**: a landing ring of fire; enemies are thrown up. | Hellfire oath: a fire pillar and a burning field. |
| Gravity Weaver | Gravity Ring; **Repel**: a push ring that slams enemies into walls. | Crushing orbit: orbiting stones, then a crush down. |
| Mecha Tyrant | Overcharge; **Iron Stomp**: cracks and a ring; enemies are thrown up. | Iron supremacy: a rocket barrage marked with red runes. |
| Chrono Thief | Haste; **Time Dash**: after-images; enemies passed are slowed. | Stolen seconds: time freezes around him for a moment. |
| Swarm Queen | Swarm Mark; **Release Swarm**: an insect swirl that lifts minions. | Royal swarm: a large insect tornado. |
| Ice Archmage | Frost Lock; **Freeze**: ice closes around the enemy, and a heavy hit shatters it. | **Winter crown:** the recording's ice. A ring of ice spikes; every enemy inside is held in ice; then they all shatter. |
| Deep Siren | Siren Lure; **Undertow**: a whirlpool pulls enemies in. | Abyssal call: a wave rolls out and knocks back. |
| Ash Shaman | Ash Circle, a rune field; **Eruption**: a pillar bursts up and throws enemies up. | Ashen spirits: ash spirits swirl out and burn. |
| Soul Forger | Soul Anvil: an anvil drops with a ring; **Temper**. | Soulforge: hammer pillars fall in a ring. |
| Mirror Jester | Mirror Image; **Swap**: shards. | Shattered reflection: mirrors close around enemies, then shatter. |
| Cyber Priest | Diagnose; **Full Restore**: a data pillar on the ally healed. | Digital absolution: a grid rune; enemies are slowed. |

**Ordinary attacks also get the smaller pieces:** a flinch on every hit, a ring on held attacks at red, dust, stacked numbers, and the block break on kills. Bosses keep their own attacks, and their warnings move to the new ground runes in red.

---

## 6. Part C: fixes to do first

These are small, can ship alone, and come before Part A.

### C1. The quest list on the left, under the party panel

**Today:**

- The quests live in a pop-up panel (K, `#qpanel`, `renderQuests` in `ui.js`).
- J steps to the next side quest (`trackNext`).
- The followed quest is kept in `dayrim-track` and read by `objTargets` (`game.js`), `trackedQuest` (`render.js`) and the lit path (`guide.js`).
- There is no way to follow nothing.
- The goal lines also sit in the box under the minimap.

**Plan:**

- **New page element `#qlist`**, built like the party panel (`drawPartyPanel` in `render.js`). The HUD places it right under the party panel on the left: desktop y = 58 + `PARTY_H`, plus the phone layouts at `render.js` lines 1126 and 1151.
- **Header:** "Quests", a "Tracking on / off" button, and a fold button.
- **Rows:** the stage goal first, then each side quest that isn't done. Each row shows:
  - the title on one line;
  - what to do, with progress, for example "Ring the bells 2/3";
  - "Talk to Mira" when not taken yet.
  - A finished quest shows ✓ for 10 s, then leaves the list.
  - At most 5 rows show; the rest scroll.
- **Clicking:**
  - Click a row: follow it. It gets a gold edge, and the lit path, the arrow and the light all follow it.
  - Click the followed row again: stop following.
  - The header button turns following off and on for everything.
- **Following off** means no lit path, no arrow and no light. It is saved as `dayrim-track = 'off'`. `objTargets` and `guide.js` return nothing for it.
- **J** still steps to the next quest, and turns following back on when it is off.
- **K** still opens the full panel, with the story text and Accept.
- **Folding:**
  - folded, the list shows only the followed quest on one line;
  - on phones it starts folded;
  - in a boss fight it folds itself.
- **The box under the minimap** keeps the clock, the weather and the distance. Its goal lines move into the list.
- **Clicks on the list never fire an attack:** they are stopped like the party panel's teleport buttons.
- **Online:** what you follow is your own choice. No server change.
- **Checks:**
  - a rule check that `objTargets` gives nothing when following is off;
  - the existing quest checks still pass;
  - a look in a browser at desktop and both phone shapes.

### C2. Weather on villain stages

**Checked 2026-12-08** in headless Chrome (empty profile, 127.0.0.1), with the weather forced to heavy rain on Stage 2 in voxel. Rain, the grey light and the "Heavy rain" label showed the same for a villain (Necromancer) and a hero (Detective). The rules and drawing for weather don't look at the side.

**So the likely cause is how rarely the weather changes:**

- Every new game starts Stage 1 at 11:00 with sun forced (`newRun`, `game.js` line 687).
- The weather only rolls again at nightfall (19:00) and dawn (`wxStep`). That is 160 s of play after a Stage 1 start, and a whole day lasts about 4.7 minutes.
- Each later stage rolls once when you enter it. Sun (30%) and breeze (20%) together look like "no weather" half the time, so a run can go several stages without visible weather.
- Story chapters hold the hour still, so there the weather only changes every 240 s (`WX.story`).

**Plan:**

1. Reproduce the owner's own path before changing anything: Quick game, Story and Online, each as a villain, in voxel. Note the weather on each stage.
2. Keep Stage 1's sunny start, but roll new weather after 90 s.
3. Roll every 6 game hours (2 minutes), not only at dawn and dusk.
4. Never give the same calm weather (sun or breeze) to two stages in a row.
5. Story chapters: change every 150 s, not 240 s.
6. Rule checks: weather changes within the new times, and is the same on both sides.

### C3. Birds a bit quieter

- The bird track is ambience A: `AMB_LEVEL.ambA = 4.6` in `game/src/weather.js` (the file itself is quiet, so its level is high).
- Plan: 4.6 → 3.5, about 2.4 dB quieter (roughly a quarter less). Nothing else changes:
  - the half level under the stage song (`SONG.birds = .5`) stays;
  - the cuts for rain, snow, wind and night stay.
- Check: `window.__dayrim.sound.layers.ambA` reads 3.5 on a sunny day, and the owner listens.

### C4. The order of sounds through a stage

**The order we want:**

| Moment | What plays |
|---|---|
| A new run | The announcer says "start". The stage song ("For the King") fades in softly for 10 s. Birds at half under it. Then the stage ambience. |
| A new stage | Any victory music is cut with a 1 s fade first. Then the stage song for 10 s, then the ambience. Two songs never overlap. |
| The boss arrives | "Boss fight". The ambience and stage song fade out, and the boss music fades in. |
| The boss lives past 60 s | The "not defeated yet" burst plays over the boss music (exists, `BOSS_LATE`). |
| The boss falls (t = 0) | The boss death sound and the boom. The boss music stops in 0.4 s. The announcer says "Boss defeated", and no other announcer line plays for 3 s. The victory music starts at 0.3 s. |
| The clear card (t = 1.6 s) | The victory music carries on (8 s in all), then fades over 4 s. The ambience comes back softly under the card. |
| Next stage | As "a new stage" above. |
| Stay | The victory music finishes, then the ambience. |
| You fall in a boss fight | The boss music drops to 30% under the "You fell" card. No "Boss defeated" and no victory music. |
| Back to the menu | Everything in the game fades out in 1 s, then the menu music. |

**Faults found by reading the code** (`soundWatch`, `stageSong`, `setBossMusic` and `victoryOn` in `ui.js`; `gameAmbience` in `weather.js`). They need confirming in a browser:

1. **False victory.** `soundWatch` counts the boss as beaten whenever it leaves `G.boss` with less than a quarter of its life. A wipe, a stage restart or going back to the menu during a low-life boss plays "Boss defeated" and the victory music.
   - Fix: take the kill from the rules (a boss-down count that `stageCleared` already implies, sent to clients) instead of guessing from life.
2. **Two songs at once.** If Next is pressed within about 8 s of the kill, the victory music fades for 4 s (`VICTORY_FADE`) while "For the King" fades in.
   - Fix: a stage change cuts victory in 1 s, and the stage song waits for it.
3. **Clipped announcer line.** A boss with a villain kit (`e.vill`) also fires `sfx('rivalDown')`, which starts "rival down". "Boss defeated" cuts it one frame later, leaving a click.
   - Fix: no `rivalDown` for bosses.
4. **Boss music under the death card.** In single player it keeps playing at full level.
5. **To check:** whether waking after death (`enterStage(G.stage, true)`) makes a new map and so replays the stage song every time; and what plays when the boss gate opens.

**Check:** the page already exposes `summonBoss`, `killEnemy`, `enterStage`, `setMode` and `sound` on `window.__dayrim`. A headless run (with autoplay allowed) can summon a boss, kill it, press Next and read the sound state every 250 ms, giving a timeline to compare with the table above. Then the owner listens.

---

## 7. Order of work and review stops

Each phase ends with pictures in `docs/playtests/voxel-camera/` and an owner review before the next starts. Phases 0 to 5 were done together on 2026-12-08 without the reviews between them, as the owner asked.

| Phase | Size | Work | Done when |
|---|---|---|---|
| 0 | S | Fixes C1 to C4 | Quest list works on desktop and phones. Weather seen on villain stages. Birds at 3.5. Sound timeline matches the table. `npm test` passes. |
| 1 | M | Follow camera: perspective, spring, look-ahead, new aim maths, camera shake, the two settings | Aim round trip within 1e-6. Mouse aim hits where you point. Frame time measured against the baseline. |
| 2 | M | Camera zones, stage fly-in, dither fade, roofs, outline, foreground props | Zones blend with no jumps. Reduced motion turns them off. Pictures of forest, field, haven, arena and talk. |
| 3 | M | Fog, depth of field, light shafts, grade per weather and hour, small bloom, corner shading | Pictures of every stage by day, night and in rain. Within the frame budget. |
| 4 | L | Blended ground, slopes, ground marks, plants pushing aside, contact shadows and dust | Pictures of every stage. The step-down ladder works. |
| 5 | M | Swing, lean, squash, smooth turning, idle life for all 40 block bodies | Pose checks in `test-three.mjs`. Pictures of all 40. |
| 6 | L | The battle effects kit (B1) wired to the existing `G.fx` | Each piece pictured. Online clients see them. |
| 7 | L | Reaction rules (B2): throw, juggle, pull, lift, freeze, wall slam, panic, control resistance, snapshot fields | Rule checks and networking checks. Balance bot run with numbers recorded. |
| 8 | L | The character mapping (B3), stacked numbers, block-break deaths, slow motion on boss kills | All 40 characters pictured using their ability and ultimate. Balance bot. Owner playtest. |

Phases 1 to 5 only change drawing and can't change balance. Phase 7 changes rules, so it needs the balance bot, and an online check with two tabs.

## 7b. Plan for Phases 5.5 to 8 (2026-12-10)

The owner asked for the plan up to Phase 8, and said the Follow camera moves too much: "please reduce the motion intensity for
'follow', it is too dizzy, make it smooth". So a new small phase, **5.5, a calm Follow camera**, comes first. It only changes
drawing. Each phase keeps its review stop: pictures in `docs/playtests/voxel-camera/`, then the owner looks before the next starts.

### Phase 5.5: a calm Follow camera (S, row Z-178)

**Why it feels dizzy today.** Every one of these moves the whole picture, and they add up:

| What moves the view | Today (`VCAM_K` in `effects3d.js`, `CAM_ZONES` and `CAM_SHAKE` in `three/camera.js`) | Calm Follow |
|---|---|---|
| How fast it catches up with the hero | spring ω 7, so it snaps after every step | ω 3.5: it glides in about 1 s; a speed cap of 1.3 × the hero's sprint, so it never races |
| Dead zone (moves that don't move the view) | 8 units, hard edge | 24 units with a soft edge, so small steps and turns leave the view still |
| Looking ahead | 0.22 s of speed, up to 70, follows each change of direction at once | 0.12 s, up to 36, smoothed (ω 1.5) and only after 0.3 s of running the same way, so a quick left-right dodge doesn't swing the view |
| Leaning toward the mouse | 12% of the way, up to 60, follows the cursor every frame | 4%, up to 24, smoothed (ω 2); none while the cursor moves fast (flicking aim) |
| Tilt by zone | 34° (forest) to 52° (boss) | 38° to 46°; boss 46° |
| Distance by zone | 0.85 to 1.45 × | 0.92 to 1.2 ×; a fight widens to 1.15 at most |
| How fast zones blend | ω 4 (about 1 s); talk ω 8 | ω 1.5 (about 2.5 s); talk ω 3; a zone must hold for 1 s before the view starts changing (forest and open don't flicker at their edge) |
| Water jump | 4° tilt and 8% farther | none |
| Stage fly-in | 2.5 s from 70° and twice as far | 1.6 s from 55° and 1.4 × as far, eased at both ends; none with Reduced |
| Camera shake | 9 units and up to 1.5° of roll | 5 units, no roll, faded twice as fast; the Ability shake setting still turns player shake off |

- **Smooth, not just slower.** The spring stays critically damped (no overshoot). Each target (lead, lean, zone) is smoothed on
  its own before it reaches the spring, so a sudden change in one never jerks the view. Turning and moving keep the same screen
  directions, as now.
- **Settings.** "Camera motion" gets three choices: **Calm** (the new default, the right column), **Full** (today's numbers, for
  those who liked them) and **Reduced** (one fixed view, as now; picked by "prefers reduced motion"). A saved "full" from before
  becomes Calm once, since the owner found Full too strong.
- **Checks in `test-three.mjs`:** a scripted run (zigzag every 0.4 s, a dodge, a sprint, the cursor flicked across the screen,
  walking in and out of a forest and into a fight) through the camera maths alone. With Calm: the view never moves faster than
  1.3 × the hero, the tilt never changes faster than 6° a second, zone changes never reverse within 1 s, and the picture's
  acceleration stays under half of today's. Aim still comes back within 1e-6 (point → screen → point).
- **Done when** the owner plays two stages (one forest, one boss) and says it no longer makes them dizzy. Frame time does not change.

### Phase 6: the battle effects kit (L, row Z-179)

Drawing only, from the `G.fx` entries the rules already push, so online players see the same.

- One kit in `three/combat.js` with the ten pieces of B1 (rune, pillar, dome, ring, tornado, ice, meteor, summon, chain, field),
  each taking {x, y, radius, time, length, colour}. Today's pieces in `effects3d.js` (`vxAbility`, `vxFinish`, `vxSigFx`,
  `vxBossFx`, the ring and wave helpers) are moved onto it rather than built twice.
- The readability rules of B1: enemy warnings above player effects, player effects at most 60% over enemy runes, allies' effects
  30% fainter.
- Calm with the camera: no piece shakes or flashes the whole screen; big flashes are capped, and Reduced motion keeps them still.
- Light voxel (phones) gets fewer particles per piece.
- **Done when** each piece has a picture, the frame time with 8 rivals fighting is measured against Phase 5 (16.0 ms on the M3),
  and a second browser online sees the same effects.

### Phase 7: how enemies react (L, row Z-180)

Rules, so it runs on the server and needs checks and the balance bot (Rule 5).

- The reactions of B2: flinch (drawing), knock-back (exists), wall slam, thrown up, juggle, pull, lifted, frozen solid, burning
  panic, block-break deaths (drawing). Bosses only flinch, or are thrown during their stagger.
- Control fades with use (resistance +0.3 a control, −0.2 a second, control time × (1 − resistance), never under 0.3).
- First check whether `G.hitStop` pauses the whole room online; if it does, make it drawing only online.
- Online: two short snapshot fields per enemy (height in the air, frozen time), with `ACTIONS` entries only where a player sends
  something new.
- The camera stays calm: being thrown or hit doesn't move the view beyond the Calm shake.
- **Done when** rule checks and networking checks pass, the balance bot (`ai-trial.js`, 8 seeds, 1, 2 and 4 players) is recorded
  with numbers next to today's, and two tabs online were checked.

### Phase 8: every character uses the kit (L, row Z-181)

- The B3 table: all 20 heroes and 20 villains, their ability, follow-up and ultimate, each with kit pieces and a reaction. Rules
  numbers stay unless a row says so; any throw, pull or freeze a row adds is a rule change with checks.
- Damage numbers stack (B2), in the element's colour, crits bigger, one total over the caster for 5 or more hits.
- Slow motion on a boss kill is 0.4 s, drawn on your screen only; with Calm or Reduced the camera does not zoom for it.
- **Done when** all 40 characters are pictured using their ability and ultimate, the balance bot is recorded, and the owner plays.

**Order:** 5.5, then 6, 7 and 8. 5.5 is small and can ship on its own. 6 and 8 are drawing (8 also has a few rule rows), 7 is rules.

### Phases 5.5 to 8 as built (2026-12-10, prototype)

The owner asked to build all four at once ("please build 5.5 until 8"), so the review stops between them were skipped. The
owner also set the rule for conflicts: **the finished voxel villain phases (1 to 10) always come first and the camera work is
secondary.** Nobody has played any of it.

- **5.5, calm Follow (Z-178).** `CAM_SOFT`, `camCap` and the soft shake in `three/camera.js`; `VCAM_SOFT`, `vxCamSoftAim` and
  the 1 s zone hold in `effects3d.js`. Settings: Camera motion Calm (default) / Full / Reduced; a saved Full becomes Calm once.
  Measured in the page (Stage 2, a zigzag at sprint speed and a 200-unit dash): fastest camera move 408 against 2253 with Full
  (the cap is 407), mean acceleration 872 against 4647, fastest tilt change 2.4 to 5.8° a second against 15.8.
- **6, the kit (Z-179).** The ten pieces are block pieces in `effects3d.js` (`VKIT`), not in `three/combat.js` as planned: voxel
  effects are drawn with the block layer (`vxB`), and `combat.js` is the light and glow layer. Today's voxel effects were not
  moved onto it, to leave the villain phases' drawing as it is; the kit draws the hero-side effects that had no block drawing
  (`VKIT_MAP`: shield slam, flame wave, meteor hit, snare, shield, ram, hook sweep, time fan, rewind, heal link, soak) and the
  new `k:'kit'` entries. Villain and boss kinds (`VKIT_VILLAIN`) are never handed to it. Player pieces shrink to 60% while a
  boss warns; allies' pieces are 30% fainter. The 2D danger drawings stay above the blocks.
- **7, reactions (Z-180).** `CC`, `throwFoe`, `ccJuggle`, `pullFoe`, `freezeFoe`, `panicFoe`, `ccStep`, `ccSlam` in `game.js`.
  Bosses are never thrown, pulled or frozen (the plan allowed a throw in the stagger break; dropped, villain rules first), and
  nothing in a final attack (`e.fin`) is moved. Flinch was already drawn by the villain phases (`vxFoeHit`), so nothing new.
  `G.hitStop` only slows the browser's own loop and the server room never pauses (checked); it now grows 0.01 per enemy a heavy
  blow hits, up to 0.09. Online only `az` (height in the air) is new in the snapshot; the internals are in `ENEMY_SKIP`. An
  enemy in the air is drawn higher in both views (`render.js`). Minions break into 6 to 20 blocks on death (`brk`); villains'
  and bosses' death scenes are unchanged.
- **8, every character (Z-181).** `KIT_LOOK`, `kitFire` and `kitReact` in `game.js`: all 40 characters, called when an ability
  lands (`ABILITY_FIRE`) and when an ultimate starts (`ultHit`). Ability numbers are unchanged; the throws, pulls, freezes,
  pushes, slows, stuns and panics in the table are the rule changes. Meteors throw what they land on. Stacked damage numbers
  (`dmgNum`) and the area total live in the rules, because the server sends floating text. Slow motion on a boss kill (0.4 s
  at 30%) is single-player only: online the server keeps the room's time. The camera does not zoom for it.
- **Checks:** see the TASKS snapshot of 2026-12-10 for the counts and the balance bot. Pictures:
  `docs/playtests/voxel-camera/2026-12-10-phase6-kit-and-throw.jpg` and `2026-12-10-phase8-villain-final-under-calm-camera.jpg`.
  Not done: all 40 characters were not pictured one by one, and no online check with two tabs was made.

### Third person and skies (2026-12-11, prototype, Z-185 to Z-187)

Not in the plan above: the owner asked on 2026-12-11 for a fourth V view behind the hero, then for skies after five pictures,
then for half-size bodies in that view. Nobody has played it.

- **The view (Z-185).** `tpCam` in `effects3d.js`, after the owner's drawing: the camera is `TP_K.L` (165) behind the hero
  and `pz` (60) up, tilted `pitch` (0.14 rad, 8°) down through a 56° lens, so the lower edge of the view meets the ground just
  in front of the hero and the hero stands low in the frame. Mouse look after a click (pointer lock); the hero turns on the spot
  and only WASD moves. Walls behind raise the camera (up to `pCol`, 66°) before it pulls in. The camera object is the follow
  camera's with a heading: `camFit` takes `yaw` (ground forward `FU`, right `R0`), and with `ISO_YAW` it is exactly the iso
  camera, so the swap blends one camera into the other: position, scale, tilt, heading by the short way round, and the lens
  with a punch (`sin(πe)·0.22`), over 0.85 s, plus a zoom blur in `post.js`. Far things past `maxW` (2600) are not drawn.
- **Skies (Z-186).** `three/sky.js`: one dome and one shader, so the weather and the hour move it as they move the land (no
  pictures are loaded). The third-person view sees about 22° of sky, so the sun and moon ride at most 21° up, the planet and
  the broken moon sit low, and the Milky Way waves along the low sky. Five stages are mysterious (`SKY_MYST`).
- **Half size (Z-187).** `vxShrink`: bodies and the cards on them are halved in third person, easing with the swap.
- **Checks:** 13 Pixel 3D checks (`test-three.mjs`); browser checks listed in the TASKS snapshot of 2026-12-11. Pictures:
  `docs/playtests/voxel-camera/2026-12-11-third-person-*.jpg` (day, starry night, night with snow, storm, mysterious day and
  night, half-size enemies).

### Playing in third person (2026-12-12 and 13, prototype, Z-188 to Z-195)

The owner's list of 2026-12-12 turned the fourth view into a way to play, with its own controls, display and rules, and asked for a watchtower on
both castles. What is in the code is in HANDOFF.md ("Current prototypes"), what is wrong or undecided in [GRAPHIC_UP_PLAN.md](GRAPHIC_UP_PLAN.md). Three things
changed for the camera:

- **One aim.** The mouse steers one direction (`TP.yaw`, `TP.el`). The camera and the head follow it together, so the crosshair always stands on the
  hero's centre line. Up and down, the camera takes most of the turn and the crosshair the rest (`POV_AIM.lean`).
- **10% smaller.** `TP_BODY` 0.5 to 0.45, `TP_K.pz` 60 to 54, `TP_K.pitch` 0.14 to 0.126. The distance (`TP_K.L`, 165) stays.
- **Nothing jumps.** When a wall or a trunk is in the way the camera eases in and out (`wIn`, `wOut`), and the castle's own walls sink instead.

## 8. Checks

- **`test-three.mjs`:**
  - perspective point → screen → point;
  - same ground area as today;
  - zone blending never jumps;
  - shake fades to zero;
  - reduced motion turns off zones and roll;
  - every effects kit piece builds and cleans up.
- **`test-rules.js`:**
  - following off;
  - weather timing on both sides;
  - throw height and time by weight class;
  - bosses never thrown;
  - juggle limit;
  - control resistance;
  - wall slam;
  - frozen plus heavy hit gives a shatter;
  - snapshot fields.
- **Browser:**
  - the sound timeline;
  - pictures per phase;
  - frame times on the owner's Mac;
  - one look on a phone in light voxel.
- **Balance bot** after phases 7 and 8 (see HANDOFF.md).

## 9. Risks

- **Aim with a perspective camera** can feel off at the screen edges. Mitigations: the Isometric choice stays, the maths is tested, and the owner tries mouse aim in Phase 1.
- **Motion sickness:** the Reduced choice, capped camera speed, and no roll on Reduced.
- **Speed on older machines and phones:** the measured baseline, the step-down ladder, and light voxel kept isometric.
- **Too much on screen in party fights:** fainter ally effects, enemy warnings on top, and capped effect cover.
- **Online:** camera and effects are drawn locally. Only Phase 7 adds rules, as two short snapshot fields per enemy. Hit stop may need to become drawing only online.
- **Other sessions editing `three/` at the same time:** one phase at a time, each in its own branch, and `sh game/tools/build-three.sh` after every `three/` change.
