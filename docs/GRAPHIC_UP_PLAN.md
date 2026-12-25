# Graphic Up Plan: third person in HD (Phase 21 left)

This file was docs/POV_PLAN.md until 2026-12-17; the owner renamed it. Phases 0 to 20 are built (2026-12-17 to 20). Phase 21, the
bug list from the single-player test, is left; Phases 11 to 21 come first and the finished Phases 0 to 10 are kept below them. The look sheet for the 10 stages is its own file since
2026-12-18: [LOOK_SHEET.md](LOOK_SHEET.md).

The owner's request of 2026-12-17, with two reference pictures: redraw the world in HD for the third-person view (V), with big water,
a clear river from a waterfall to the end of the map, a cave behind the waterfall, and better movement. **This plan replaces the POV Fix Phases 0 to 10,
which the owner discarded the same day.** The older list of problems is kept at the end for reference; it is not part of these phases.

## What the owner asked for

1. **Everything in HD.** Redraw everything smooth, at 1080p, with borders hardly visible and every object carefully shaped near, at
   middle distance and far away, vegetation included. Keep the stretched hills. The green must stand out. All 10 stages.
2. **Paths, planks, bridges and big water.** Redraw the pavements, wooden planks and bridges. Water is large: no small ponds. One or two bridges
   on each map, each reaching from bank to bank, different on every stage.
3. **Plants and land.** Redraw the grass, bushes, single trees, groups of trees, trees on hills, hills with no trees, and hollows.
4. **Waterfalls and a river.** At one end, high up, a waterfall feeds a river that crosses the map. You can walk into a cave behind that
   waterfall, where the owner's own song plays. At the other end the river runs on past the end of the map: you can see it flowing, but
   you can't go there. The river is clear spring water: you can see the bottom, stones, pebbles, and small and large fish.
5. **Movement.** Better running, walking, standing, idling, jumping, climbing up and down, and dying, and the physics behind them.

The focus is third person. Each of the 10 stages must look different from the others.

## What the pictures show

- **The path picture:** a dirt path worn soft at its edges, a fence of posts and rope beside it, a tall mossy cliff, a waterfall
  falling to the river, trees growing out of the cliff and out of the ground, grass that blends into the path and up the hills, and soft
  shade under the trees.
- **The river picture:** clear shallow water with pebbles showing under it, round stones along the bank, flowers in the grass, big round
  leafy trees in strong colours, layers of far mountains in haze, a giant tree far off, and a warm sky.

The pictures set the level of detail and the mood. Dayrim's stages keep their own shapes, colours and props.

## The owner's reference pictures (2026-12-17)

Twelve pictures of a misty forest, sent for the idea, not to copy. What to take from them:
- **Light and air (Phases 12, 14 and 15):** thick fog that fades the trees with distance, sun rays slanting through the trees, warm
  dawn and dusk (gold, orange, pink) and a deep blue night with fog.
- **Trees (Phase 11):** tall, straight pines and firs with bare lower trunks, mixed with leafy trees with crooked branches; dark
  silhouettes against the bright fog.
- **Far view (Phase 12):** layers of forested ridges fading into haze.
- **Ground (Phases 6, 9 and 10):** a path of packed earth with pebbles and grass at its edges, leaf litter on the slopes, tall thin
  grass that is gold and dry in places, ferns and a few rocks.
- **Wood (Phase 6):** a plank footbridge and a boardwalk, both with square timber posts, a top rail and a middle rail.
- **Weather and night (Phases 14 and 15):** rain in grey fog with puddles on the path; a lantern's small warm light at night.

## Rules for every phase

- **Third person first.** The Normal, Close and Closest views and Classic 2D must keep working after every phase. They get the new map
  features drawn properly in Phase 19.
- **Drawing or rules.** Drawing lives in `game/three/` and `game/src/effects3d.js`. Anything that changes where you can walk, swim,
  stand or go is a rule in `game/src/game.js`, which the server runs too, and needs rule checks (Phases 3, 4 and 16).
- **Speed.** 60 frames a second at 1920×1080 on the M3 with Voxel: Standard. Phones keep a light version.
- **Downloads.** Textures are made in code where possible, so the game stays small. Bought assets go in with their licences.
- **Every phase ends the same way:** `npm test`, the 3D checks, pictures from the same fixed spots before and after, the owner plays
  it, and the docs are updated. One phase at a time.
- **Order.** Phases 3 and 4 (the new map shape) must come before Phases 5 to 8. Phases 16 and 17 (movement) depend on none of the
  drawing phases and can be done at any time. Phase 18 needs only Phase 1, so its trial can come right after Phase 1.

## The phases at a glance

| Phase | Name | Item | Status |
|---|---|---|---|
| 0 | Agree the look | All | Built, no "before" pictures |
| 1 | HD picture | 1 | Built |
| 2 | Near, middle and far | 1 | Built |
| 3 | Big water, a river and bridges (rules) | 2, 4 | Built |
| 4 | The waterfall, the cave and the locked end (rules) | 4 | Built |
| 5 | Ground and hills | 1, 3 | Built |
| 6 | Paths, pavements, planks and bridges | 2 | Built |
| 7 | Clear water and fish | 2 | Built |
| 8 | Waterfalls, the cave and its song | 4 | Built |
| 9 | Grass and flowers | 3 | Built |
| 10 | Bushes, ferns and rocks | 3 | Built |
| 11 | Trees | 3 | Built |
| 12 | The far view | 1 | Built |
| 13 | Castles, props and the inside view | 1 | Built |
| 14 | Stage looks, Stages 1 to 5 | 1, 3 | Built; the waterfalls and caves (Z-229) and the land's shape (Z-231) came 2026-12-22 |
| 15 | Stage looks, Stages 6 to 10 | 1, 3 | Built; the waterfalls and caves (Z-229), the green riverbanks on Stages 9 and 10 (Z-230) and the land's shape (Z-231) came 2026-12-22 |
| 16 | Moving, jumping and climbing (rules) | 5 | Built |
| 17 | Animations | 5 | Built |
| 18 | Smooth bodies, 5 heroes and 5 villains first | 1 | Trial of 10 built; the other 30 bodies wait for the owner's approval |
| 19 | The other views, phones and online | All | Built |
| 20 | Finish | All | Built; the owner said go ahead on 2026-12-20 |
| 21 | Bugs from the single-player test of Stages 1 to 10 | All | **Started 2026-12-22**: 24 items listed, 7 open: 21.2, 21.3 and 21.21 (the bots and Stage 7's generator), 21.4 (big props outdoors), 21.11 and 21.12 (speed), 21.23 (the owner decides) |

**Where the phases stand (2026-12-20):** Phases 0 to 20 are built (Phase 0 without its "before" pictures; Phase 18 as its trial of 10
bodies) and pushed to `dev`. Phases 11 to 20 were built on 2026-12-20, one a request, with the docs held until the end at the owner's
word ("dont update tasks yet"); see docs/TASKS.md, Z-207 and Z-210 to Z-213. The owner said to go ahead after Phase 20 ("ok proceed",
2026-12-20); the movement (16), the animations (17) and the 10 trial bodies (18) still wait for the owner's own verdict. Left: Phase 21.

**What Phases 11 to 20 built (2026-12-20):**
- **11 Trees:** bark furrows on the trunks, crowns in layers (a dark mass inside, two leafy shells), tall forest trees with bare lower
  trunks, trees growing out of hills and cliffs with roots showing, and lone trees a quarter bigger (`three/vegetation.js`, `three/land.js`).
- **12 The far view:** four ranges of hills and mountains along the horizon in the stage's colours, lit by the hour and the weather
  (`three/sky.js`); the land past the map's edge is now made for it (`three/edge.js`, the owner's "Replace it"), a ring of wooded hills
  2800 units deep with the river running on in its valley, where it used to be the map mirrored.
- **13 Castles, props and the inside view (Z-210):** props with rounded blocks; in third person inside the castle hall or the cave the
  camera stays in the room, the roof stays on and the hall has a beamed ceiling (`TP_ROOM` in `effects3d.js`).
- **14 and 15 Stage looks:** each stage's far view from the look sheet (hills, peaks, snow, haze, woods, giant far shapes, burning tops),
  and the water, grass and shrub colours it asks for. **Corrected 2026-12-22:** this was listed as built, but the look sheet's waterfalls
  and caves, the green riverbanks of Stages 9 and 10 and the land's shape per stage were missing. The waterfalls and caves are in since
  2026-12-22 (Z-229, `three/falls.js`), and so are the riverbanks (Z-230, `three/banks.js`) and the land's shape (Z-231, `three/shapes.js`).
- **16 Moving (rules):** a short speed-up and slow-down (`PACE`, `paceStep`), a crouch before a jump and a slow step after landing
  (`JUMP.crouch`, `landSlow`); 8 rule checks, two players included.
- **17 Animations:** idle weight shifts, a step back when hit, the jump's crouch and landing, a staged fall when going down; checked on
  6 characters and forms.
- **18 Smooth bodies, the trial:** Ranger, Gunslinger, Guardian, Pyromancer, Cyborg, Necromancer, Demon Knight, Plague Doctor, Deep
  Siren and Mecha Tyrant with rounded boxes (`SMOOTH` in `three/joined.js`); viewer: `game/tools/body-view.html`.
- **19 The other views:** Classic 2D draws the waterfall, its foam and the wet cave floor (`drawFall2D` in `render.js`); only the wet
  stages lay every path in a hollow with planks. Checked in Normal, Close and Closest views, Classic 2D, a phone (740×360, touch), the
  Swarm, a story chapter and an online room of two. **Found on the phone and fixed:** the game froze with a blank world on every touch
  screen since `c920fff`, because the Spell button had left the page and the touch-button update threw each frame.
- **20 Finish:** see "Results of Phase 20" below.

**Results of Phase 20 (2026-12-20):**
- **Speed:** the land was drawn in 69 pieces and the land past the edge in 120, all on screen at once in third person; the pieces are
  now three times wider (`CHUNK` 1920 in `land.js`, `EDGE.chunk` 72). Draw calls at the castle door and the first bridge, all 10 stages,
  Voxel third person at 1920×1080: 284 to 572 before, 265 to 423 after (only Stage 8's door over the 420 budget); triangles 1.9M to 2.3M
  (limit 3.2M). Each body costs 20 to 49 calls, so a crowd still passes the budget (553 once on Stage 5's bridge). Frame rate in the pane
  41 to 50 fps, but the pane drew 3840×2160 with the game's light setting on: 60 fps at 1080p on the M3 is still not measured.
- **Fixed:** the footstep drawing error (21.19); Stage 8's waterfall now shimmers and lights its pool in the Warrens' dark (third person
  only, the rules' lights unchanged); Stage 5's falling water has a paler foam (`water.fall`).
- **Tests:** `npm test` passed: 1539 rule checks, 1014 story checks, 216 3D checks, 60 networking checks. In separate rule runs the
  known flaky "stage 9: an AI teammate following its final attack" check failed 1 time in 5 (also on `161e54d`), and "Berserk: a dark
  arrow bursts" failed once in 5 (this work changes no combat rules).
- **AI trial** (`--stages 1,2,3 --players 1,2,4 --bot plain,skilled --seeds 8`): 97 of 144 clears, 98 of 144 on `161e54d`; 80 of 96 on
  both with 1 and 2 players. The new movement does not change the bots' results.
- **"After" pictures:** there were no "before" pictures, so 30 were taken at three spots on every stage, the castle door, the first
  bridge and the waterfall pool, in Voxel third person at 1920×1080, 11:00, clear weather: [graphic-up-after/](graphic-up-after/).
- **Seen, not fixed:** Stage 5's waterfall still reads as glowing lime green (its look sheet asks for a green glow; the owner decides);
  the camera still passes into big trees and mushrooms beside a few bridges (21.4).

## Phases 11 to 21 (11 to 20 built 2026-12-20, 21 left)

### Phase 11: Trees
- **Do:** single trees and groups of trees; trees growing out of hills and cliffs, with roots showing; trunks with bark; big round crowns
  made of layers of leaves, like the river picture; a gentle sway. Far trees become flat cards (Phase 2).
- **On:** the trees in `three/stages.js` and `three/vegetation.js`.
- **Rules:** no.
- **Done when:** a grove, a lone tree and a tree on a hill are pictured near and far on 3 stages.

### Phase 12: The far view
- **Do:** layers of far hills and mountains fading into haze, a few giant trees far off, the river flowing on past the end of the map, and the edge of the land
  hidden by scenery made for it instead of the mirrored land. Match the sky.
- **On:** `three/far.js`, `beyond` in `three/land.js`, and `three/sky.js`.
- **Rules:** no.
- **Done when:** looking out from the watchtower and from the river shows no edge and no empty space.

### Phase 13: Castles, props and the inside view
- **Do:** redraw the castles, the watchtower, gates, chests, signs, bells, eggs and the other stage props with smooth, careful shapes,
  each with a near, middle and far version.
- **Do, the inside view (owner, 2026-12-18):** "when entering a building like castle, cave, or barracks (soon), the view from behind is
  limited to the house only, it does not go into transparency to show outside map". Inside a building (the castle, the cave behind the
  waterfall, and the barracks when they come) third person keeps the view inside that room:
  - the camera stays inside the room's walls: at a wall it comes in closer to the hero instead of standing outside the wall;
  - the room's own walls and roof stay solid, never see-through, so the map outside never shows;
  - the room has a ceiling to look up at, where it has none now;
  - one test says which room the hero is in, so the barracks can join it later;
  - outside, the see-through camera stays as it is now.
- **On:** `HOUSE` and `houseModel` in `three/voxel.js`, the stage props in `three/`. For the inside view: `tpCam` and `tpWall` in
  `src/effects3d.js` (today `TP_K.hold` keeps the camera's distance and lets walls thin out; inside, the camera comes in instead), the
  see-through cone (`VX_FADE` in `three/weather.js`), the castle's inside (`st.bld`) and `caveZone` in `three/waterfall.js`.
- **Rules:** no. The castle's walls must stay where the rules have them (`havenWall`).
- **Done when:** every prop is pictured near and far. Inside the castle and the cave, turning the camera all the way round shows only
  the room; backing the hero against a wall brings the camera in rather than showing outside; walking out brings back the outside view.

### Phase 14: Stage looks, Stages 1 to 5
- **Do:** apply the [look sheet](LOOK_SHEET.md) from Phase 0 to Stages 1 to 5: each one's ground, grass, tree kinds, water colour, waterfall, far view and weather.
- **On:** `STAGE_THEMES` and `themeFor` in `three/stages.js`.
- **Rules:** no.
- **Done when:** the "after" pictures of Stages 1 to 5 are all different from each other, and the owner approves them.

### Phase 15: Stage looks, Stages 6 to 10
- **Do:** the same for Stages 6 to 10 ([look sheet](LOOK_SHEET.md)), including the dark stages, where the lanterns light the new ground and plants.
- **On:** `three/stages.js`, and the lantern light.
- **Rules:** no.
- **Done when:** all 10 stages differ from each other, and the owner approves them.

### Phase 16: Moving, jumping and climbing (rules)
- **Do:** a short speed-up when you start running and a slow-down when you stop; turning that feels right; slower uphill; a jump with a
  crouch, a real arc and a landing; climbing the ladder up and down at the right speed; falling down when you die.
- **On:** `move`, `doJump` and `doClimb` in `game.js`, and the matching code in `three/`. The server sends the same.
- **Rules:** yes. Rule checks for the jump's height and landing, the climbing times and stopping distances, and a check with two players online.
- **Done when:** the checks pass and the owner says it feels right.

### Phase 17: Animations
- **Do:** for every character and form: standing; idling, with breathing and looking around; walking; running, with stride, arm swing,
  lean and bob; sprinting; jumping (crouch, rise, air, land); climbing up and down hand over hand; being hit; and dying (stagger, fall,
  lie still). Feet stay planted on the ground and on slopes.
- **On:** `three/moves.js`, `HERO_MOVES` and `FORMS` in `three/heroes.js`, `three/idle.js`, and `three/villains.js`.
- **Rules:** no.
- **Done when:** each movement is checked on 5 different characters and a form, and the owner approves it.

### Phase 18: Smooth bodies, 5 heroes and 5 villains first
- **Do:** rounder, smooth bodies with the same designs as the character cards. First a trial of 5 heroes and 5 villains for the owner
  to look at (owner, 2026-12-17). Suggested, for their different shapes: heroes Ranger, Gunslinger, Guardian, Pyromancer and Cyborg;
  villains Necromancer, Demon Knight, Plague Doctor, Deep Siren and Mecha Tyrant. The owner can swap any of them. Once the owner
  approves the trial, the other 30 characters, the forms and the 10 bosses follow.
- **On:** `three/heroes.js`, `three/villains.js`, `three/characters.js` and `three/bosses.js`.
- **Rules:** no.
- **When:** it needs only Phase 1, so the trial can come right after it.
- **Done when:** the owner approves the 10 trial bodies, then all 40 characters and the 10 bosses are pictured and approved.

### Phase 19: The other views, phones and online
- **Do:** the Normal, Close and Closest views and Classic 2D draw the new river, the waterfall, the cave, the locked end and the bridges properly. Phones
  get a lighter version. Check the story maps and the Swarm, and two players online in one room.
- **On:** `game/src/render.js`, `game/src/effects3d.js` and `three/`.
- **Rules:** no.
- **Done when:** each view, a phone and an online room are checked once.

### Phase 20: Finish
- **Do:** a speed pass, the full test suite, a bot trial on the new maps, "after" pictures of all 10 stages from the Phase 0 spots, the
  owner plays every stage, then the docs, the changelog, and a push to `dev`.
- **Done when:** the owner signs it off.

### Phase 21: Bugs found in a single-player test of Stages 1 to 10
The owner asked on 2026-12-18 for a single-player test of Stages 1 to 10, listing every problem found and how to fix it. Each problem
has an ID (21.1 to 21.24). Fix them one at a time; the fixes for 21.1, 21.2, 21.15, 21.16 and 21.18 change rules, so they need rule checks and `npm test`.

**How it was tested (2026-12-18, on `161e54d`):**
- `npm test` passed: 1531 rule checks, 1014 story checks, 203 Pixel 3D and voxel checks and 60 networking checks.
- The AI trial played solo on every stage, 4 runs each of up to 600 s: plain and skilled bots, then skilled bots in third person (`--pov`).
- Scripts over 200 maps (20 a stage) checked whether the boss gate can be reached and what stands in water.
- An agent looked at every stage in the app's browser pane: Ranger at level 1, Voxel graphics, third person, 11:00 and sunny, at the
  castle door, on the first bridge and at the waterfall pool, and inside the cave on Stage 1. The hero was kept alive by script, so nothing
  here is about difficulty. No human has played these stages since Phases 0 to 10.
- **With one AI companion (owner, the same day):** the same trial with one AI companion added as in the game (`addCompanions(1)`;
  a scratch copy of `ai-trial.js`, not yet in the repo), with the companion's distance, time down and time in water measured. In the pane,
  a Guardian companion was left at the near end of the first bridge on Stages 1, 3, 5, 7 and 9 with the hero past the far end.
- **With two and three AI companions, the boss fights and the other modes (owner, the same day):** the same trial with 2 and 3
  companions; boss fights from the start of the boss at 30% of its life (`--boss`, 6 runs a stage) alone and with 1, 2 and 3 companions;
  with 3 companions also with the boss at a third of its life (the same as 3 times the damage to it, as the owner allowed); the Swarm alone
  and with 3 companions (3 runs a stage, up to 900 s). In the pane, with 3 companions: a boss fight on each of the 10 stages (the boss at a
  third, 15 to 18 s each, the hero kept alive), the Swarm on Stage 1 (the only one offered to a new character), the 3 story chapters, and
  Stages 1, 3, 5, 8 and 10 in Classic 2D, Pixel 3D and the Voxel Normal view.
- **Not checked:** sound (the cave song, footsteps), the Normal, Close and Closest views, Classic 2D, phones, online, the story maps,
  the Swarm and fighting by hand.

**Rules (found by the scripts, with numbers):**

| ID | Problem | Cause | How to fix |
|---|---|---|---|
| 21.1 | **Villagers, enemies and quest pieces start in water.** Over 200 maps: 6 to 11% of villagers (13 to 25 of 220 to 260 a stage) and 2 to 6% of enemies. Side-quest givers in water on every stage (1 to 6 a stage, 48 in all); 11 of Stage 5's springs; 2 of Stage 8's lanterns. Seen in the pane on Stages 3, 5, 6, 7, 9 and 10 (Stage 7: two chefs and an old man in the river). | `randomOpen` in `game.js` picks any open tile, water included. It was written before the big water of Phase 3. `propSpot`, `spawnNpc`, `spawnScout`, `sideInit` and `springInit` all use it. `chestSpots` already skips water (`ground===3`). | Make `randomOpen` skip tiles where `G.w.ground[c]===3`, as `chestSpots` does, and keep walking villagers out of water. Add a rule check: over 200 maps, nobody and no prop starts in water. **Rules: yes.** |
| 21.2 | **The Stage 7 generator is never repaired by a solo bot.** 0 of 12 solo runs cleared Stage 7 (plain, skilled, and skilled in third person); every run ended at "generator 0/1". In a closer look one bot stood carrying the fuel and never moved; others stood at the generator with the repair at 0 to 0.2 of 8 s. | Unclear. The repair takes 8 s (`RUST.repair`), and every hit on the repairer takes 1 s off it (`beaconHit`). The alarm (`beaconAlarm`) sends enemies, so one player may never finish. The bot may also be at fault. | First play Stage 7 solo by hand. If a human can't finish either: alone, let a hit pause the repair instead of taking time off, or send fewer alarm enemies. If only the bot fails: fix its carry and hold in `ai-trial.js`. **Rules: yes, if the game changes.** |
| 21.3 | **The solo trial clears few later stages.** Skilled bots: Stages 1 to 4, 13 of 16 runs (16 of 16 in third person); Stages 5 and 6, 2 of 8 (2 of 8); Stages 7 to 10, 0 of 16 (0 of 16). Many runs end with the gate open but not entered. | The gate can be reached on all 200 maps, so the map is not at fault. The bot fights the nearest enemy before going to the gate, and plays at the recommended level with no upgrades. | Make the bot go for the open gate first, then run the trial again as the new solo baseline. Not a proven game bug. |

**Drawing (seen in the pane, third person):**

| ID | Problem | Where | How to fix |
|---|---|---|---|
| 21.4 | **The camera goes inside big props.** A mushroom cap fills the right of the screen on Stage 5's bridge; a bush covers the hero at Stage 2's waterfall; a tree trunk covers the left side at Stage 6's waterfall. Close to a boss, the boss's body covers the hero (Stage 1's Crystal Scurrier). | `tpWall` in `effects3d.js` pulls the camera in only for walls (`wall()`); the see-through cone (`VX_FADE`, `three/weather.js`) doesn't cover these. | Fade tall props, trees and mushrooms between the camera and the hero, or pull the camera in for them. Belongs with Phases 11 and 13. |
| 21.5 | **The castle has no ceiling:** the sky shows from inside (Stage 1). | Known: the inside view in Phase 13 (Z-210). | Phase 13. |
| 21.6 | **The cave shows the map outside through its top edge, and its walls look like rippling water.** | `caveZone` and the cave in `three/waterfall.js`. | A solid rock roof and walls with a rock texture, as part of Phase 13's inside view. |
| 21.7 | **Stray pieces in the water:** a long yellow pole across the water near the bridge or the pool on Stages 6, 9 and 10; loose planks over Stage 5's pool; a boardwalk on Stage 7 that ends in the water. | Not found yet: maybe the river bed's logs (`bed:['log']` in `three/river.js`) or a deck piece from `three/bridges.js`. | Find the mesh by picking it in the pane, then put it on the bank or take it out. |
| 21.8 | **Stage 8 is almost black at 11:00:** the bridge, the river and the waterfall can't be seen. | A dark stage with no light on the new water and bridges. | Lanterns on the bridges and at the waterfall, and a little more light in third person (Phase 15). |
| 21.9 | **The pools on Stages 9 and 10 look flat and solid** (pale purple, muddy brown); they are hard to tell from the ground. | The water colours of the look sheet. | Clearer water with ripples and reflections there (Phases 14 and 15). |
| 21.10 | **Stages 1 and 2 have the same waterfall** (same cliff and water). | Not given their own looks yet. | Phase 14. |
| 21.11 | **Draw calls go over the budget** (420, `BUDGET` in `three/world.js`) at the castle door or the first bridge on 8 of 10 stages (every stage but 7 and 9), up to 508 on Stage 6. | Every villager, prop and plant drawn on its own. | Merge or instance the props and villagers, or draw less detail at a distance. Do it before Phase 20's speed pass. |
| 21.12 | **Speed:** 42 to 47 fps in the pane, against the 60 fps rule. The game's speed check turned on lighter scenery and a lower resolution by itself during the test. The worst frame on entering a stage was 107 to 119 ms, once 2.5 s after the death card. | The pane was 1024×768 at 2× (2048×1536 pixels), more than 1080p, and timings in the pane can be off. | Measure on the M3 at 1920×1080 in a real browser first. Then build the next stage's scene in steps, not all in one frame. |
| 21.13 | **The stage title banner covers the fps meter** for a few seconds. | HUD layout. | Move the meter down while a banner shows. Small. |
| 21.14 | **A fish showed at the surface** at the edge of Stage 1's pool (seen once). | `three/fish.js`: depth at the edge of the pool. | Keep fish below the surface where the water is shallow. Small. |

**With one AI companion (2026-12-18):**

| ID | Problem | Cause | How to fix |
|---|---|---|---|
| 21.15 | **A companion makes the game harder, not easier.** Skilled bots with one companion cleared Stages 1 to 4 in 10 of 16 runs (13 of 16 alone) and Stages 5 to 10 in 0 of 24 (2 of 24 alone). In third person: 11 of 16 (16 of 16 alone) and 0 of 24 (2 of 24 alone). On Stage 1 skilled bots cleared 0 of 4 with a companion (4 of 4 alone), the boss left at 66 to 100% of its life. The hero goes down more: Stage 6 in third person 17.5 times a run (6 alone), Stage 5 14.5 (7 alone). | One AI companion makes the stage scale as for a party of two (`partySize`, `PARTY_SCALE` in `game.js`): villains hit twice as hard, minions have 1.6 times the life, 1.3 times as many enemies come and the kill quota is 1.4 times higher. The companion has only 85% of a hero's life and damage, is slower, attacks more slowly and plays one level lower (`AI_MATE`). | Scale for an AI companion by less than for a human, for example half a player each, or keep solo numbers and let the companion only help. Then run the companion trial again until a companion clears at least as often as solo. **Rules: yes**, with a rule check on the scale for one, two and three companions. |
| 21.16 | **The companion is down for much of the fight.** In third person it was down 16 to 44% of the time (Stage 1: 44%, Stages 5, 6 and 10: 38 to 39%), 2 to 13 times in a 400 s run. | The same as 21.15: weaker than a hero against party-sized enemies, and it waits for the player to revive it. | Fix 21.15 first and measure again. If it is still down often: let it get up on its own after some seconds, or give it more life. **Rules: yes.** |
| 21.17 | **Following is fine (no fix needed).** In the pane the companion crossed the bridge to the hero within about 2 s on all 5 stages and never stepped into water. In the trial it was more than 500 units from the hero for 6 to 15% of the time it was up, for 18 s at the longest, and in water 0 to 2% of the time. | | Nothing. Check again after Phase 16 changes movement. |

**With two and three AI companions, and the boss fights (2026-12-18):**

How often skilled bots cleared (whole stages: 4 runs a stage; from the boss: 6 runs a stage):

| Companions | Stages 1–4, normal view | Stages 5–10, normal view | Stages 1–4, third person | Stages 5–10, third person | From the boss, normal view | From the boss, third person |
|---|---|---|---|---|---|---|
| None | 13 of 16 | 2 of 24 | 16 of 16 | 2 of 24 | 56 of 60 | 57 of 60 |
| 1 | 10 of 16 | 0 of 24 | 11 of 16 | 0 of 24 | 26 of 60 | 26 of 60 |
| 2 | 8 of 16 | 0 of 24 | 10 of 16 | 0 of 24 | 18 of 60 | 20 of 60 |
| 3 | 4 of 16 | 0 of 24 | 3 of 16 | 0 of 24 | 11 of 60 | 14 of 60 |
| 3, boss at a third | | | 9 of 16 | 0 of 24 | | 25 of 60 (Stages 1 to 4: 24 of 24; 5 to 10: 1 of 36) |

| ID | Problem | Cause | How to fix |
|---|---|---|---|
| 21.18 | **Every companion makes it worse (21.15 and 21.16 grow with each one).** See the table: each companion lowers the clears, from the boss too. With 2 or 3 companions they are down 13 to 52% of the time, up to 55 times in a run. With 3, the hero goes down 16 to 18 times on some stages. Even with the boss at a third of its life, 3 companions cleared none of Stages 5 to 10 (in the pane on Stage 1, all three were down within 12 s, and the boss had lost 16%). A boss fight that goes wrong wipes the party, and the boss comes back at full life. | A boss's life and damage double with each player, AI or human: Stage 10's boss has 1.44 million life alone, 2.9 with 1 companion, 5.8 with 2 and 11.5 with 3; enemies hit 2, 4 and 8 times as hard (`PARTY_SCALE`). Each companion adds about 0.85 of a hero. | The same fix as 21.15: count a companion as much less than a player when scaling enemies and bosses. Then the table above should rise with each companion, not fall. **Rules: yes.** |
| 21.19 | **A drawing error on every footstep when the game runs light.** `TypeError: Cannot set properties of undefined (setting 'g')` in `vxFootMark` (`effects3d.js`), seen twice in the pane. Each time it throws, the rest of that frame is not drawn. | `vxMark` returns without adding a mark when the speed check has cut the marks (`vxCuts().marks`) or with reduced motion, but `vxFootMark` then writes to `VX_MARK[VX_MARK.length-1]`, which is missing or is an older mark. The speed check turned on in this test, so machines that run light hit it. | Let `vxMark` return the mark it added, and set `.g` only on that. Small. |
| 21.20 | **One error in the wrong place stops the game for good.** After a chapter failed to start, `storyNear` (`story.js`) read the props of an empty map on the next frame, and the game froze with a blank screen. That chapter was a 4th one asked for by the test script (story mode has 3), so players can't cause this, but any error there would do the same. | `tick` in `ui.js` guards only the rules and the drawing; `storyButton`, `questGlowStep`, `footsteps`, `soundWatch`, `povDom` and the panel run outside both guards, and one error skips `requestAnimationFrame(tick)`. | Wrap the rest of `tick` in a guard as well, and let `storyNear` return when there is no map. Small. |
| 21.21 | **The Swarm stops at wave 5 on Stages 5 to 10.** Alone, all 18 runs there stopped at wave 5, the first boss wave (Stages 1 to 4 reached waves 11 to 17). The boss went from 96% to 56% and back to 100% again and again. With 3 companions the Swarm reached waves 1.3 to 5.7 (Stage 9: 1.3) against 5 to 17 alone. | Crystal pillars heal the boss 1% a second each (`PILLAR_REGEN`); alone, only a charged hit breaks one. The bot taps and never charges, and on later stages the boss's life outweighs its damage. With companions, also 21.18. | Teach the bot to break pillars with a charged hit, then measure again. Play one Stage 5 Swarm by hand: if the pillars are not clear, keep their hint on screen while any stand. |
| 21.22 | **An empty "Stage goal" box** in the quest panel during the Swarm and during boss fights. | The tracker shows the goal heading with no text when there is no step. | Hide the box, or write the wave or "Defeat the boss" in it. Small. |
| 21.23 | **The story maps have none of the new water:** no river, bridges or waterfall in chapters 1 to 3. Story mode also offers no AI companions (the game only adds them in a new game, on Continue and in the Swarm). With 3 forced in, the chapters ran without errors. | The story maps are built apart (`storyMap`), and Phases 3 and 4 only changed the stage maps. | The owner decides whether the story maps get water (Phase 19 already checks them) and whether story mode should offer companions. |
| 21.24 | **A saved third-person camera stays in Classic 2D and Pixel 3D,** which have only 3 views (`camMode` stays 3). Nothing went wrong in the test. | `dayrim-cam` is kept between graphics settings. | Check that nothing third-person-only (the stronger attacks, the jump into water) applies there; if not, leave it. Small. |

Checked and fine: three companions crossed bridges and never started in water in the pane; no errors in Classic 2D, Pixel 3D or the
Voxel Normal view on Stages 1, 3, 5, 8 and 10 with 3 companions; the Swarm on Stage 1 with 3 companions; the 3 story chapters.
Not tested: online play (not single player).

The trial runs the rules in a server room. It adds the companion as the game does, then plays as a room, so a few solo-only details
(saving, the F key) may differ from the browser. The scaling in 21.15 is the same in both.

**Fixed or eased since (2026-12-20, Phases 13 to 20):** 21.5 (the hall has a ceiling, Phase 13); 21.10 (Stages 1 and 2 have
their own looks, Phase 14); 21.19 (Phase 20); 21.11 eased (draw calls 265 to 423 at the same spots, Phase 20); 21.8 eased (Stage 8's
waterfall lights its pool; the rest stays dark by design); 21.12 eased (fewer draw calls, not measured at 1080p). Still open: the rest.

**Fixed 2026-12-22 (Z-216): 21.15, 21.16 (eased) and 21.18, the AI companions.** Each companion now counts as 0.15 of a player when enemies,
quotas and gold scale (`AI_MATE.weight`, `partyWeight`; real players are unchanged), gets up by itself where it fell after 8 s (`AI_MATE.up`),
and the hero's ultimate against a boss is divided by the same weight. The trial of 2026-12-18 was also too harsh on companions: it plays as a
room, where each companion that bled out spent the party's Hope and could wipe it, which never happens in the real single-player game; and
its bot stopped to revive them. Skilled bots after the fix (from the boss: 6 runs a stage, up to 300 s; whole stages: 4 runs, up to 600 s):

| Companions | Stages 1–4, normal view | Stages 5–10, normal view | Stages 1–4, third person | Stages 5–10, third person | From the boss, normal view | From the boss, third person |
|---|---|---|---|---|---|---|
| None | 16 of 16 | 2 of 24 | 16 of 16 | 1 of 24 | 53 of 60 | 58 of 60 |
| 1 | 16 of 16 | 10 of 24 | 14 of 16 | 10 of 24 | 57 of 60 | 57 of 60 |
| 2 | 16 of 16 | 17 of 24 | 15 of 16 | 14 of 24 | 58 of 60 | 60 of 60 |
| 3 | 15 of 16 | 14 of 24 | 15 of 16 | 13 of 24 | 60 of 60 | 59 of 60 |

The same trial on the old rules the same day, from the boss, normal view (up to 150 s): 54 of 60 alone, 26 with one, 7 with three. A companion
is still down 31 to 42% of a boss fight on Stages 5 to 10 (0 to 1% on Stages 1 to 4). On Stages 1 to 4 a boss at 30% life falls in 6 s with three
companions (18 s alone): raise `AI_MATE.weight` if the owner finds it too easy. Not played by a person. The Swarm (21.21) was not run again.

**Fixed 2026-12-22 (Z-218), checked in Voxel graphics and third person as the owner asked:**

- **21.1** `randomOpen` skips water, `dryNear` finds dry ground for props, scouts and the hold quest, and calm villagers stop at the water's edge. On 200
  maps nothing starts in water any more (before: 13 to 23 of 240 villagers a stage, 3 to 14 enemies, 11 of 160 springs). 3 new rule checks.
- **21.4, part of it.** The castle's roof turrets were built up from the hall's floor and stood in the hall, hiding the hero: they are cut at the
  ceiling (`voxel.js`). A villager's speech bubble grew to fill the screen when they stood near the camera: in third person it is a label of one size
  (`npcMarks`). **Open:** outdoors, a big prop or a boss between the camera and the hero. None blocked the view in this check.
- **21.6** The cave's rock no longer ripples (only light by the mouth does), and the camera stops before the rock (`tpCaveBack`): at 24 spots and angles
  it stood in the rock 6 times before and never after. Rain and snow no longer fall indoors.
- **21.7** The loose planks were the boardwalk, laid tile by tile by noise: it now needs three tiles in a row and stops short of the water. The long
  yellow poles were **not seen again** on Stages 6, 9 and 10, so their cause is not known.
- **21.8** The bridges of Stage 8 are lit (`vxBridgeLight`, drawing only) and its ground is a little lighter in third person.
- **21.9** Stage 10's water is dark blue instead of the ground's brown, though it is still a dull pool; Stage 9's reflects since Phase 15.
- **21.13** the fps meter moves below a banner. **21.14** big fish keep their fins under the water (0 of 150 samples above it on every stage; up to
  104 before). **21.20** one error no longer stops the game (`guard` in `ui.js`). **21.22** the box says "The Swarm" or "Boss fight".
  **21.24** checked: nothing third-person-only applies in Classic 2D and Pixel 3D, no change.

Seen at the bridges, pools, hall and cave in the app's browser, not on every stage at every spot, by day only, and not played by a person. Draw calls there: 168
to 426, so Stage 5's bridge can still pass the budget of 420 (21.11).

**Done when:** each item is fixed or the owner drops it, rule checks are added for 21.1, 21.15, 21.16, 21.18 and, if it changes,
21.2, and the solo, companion, boss and Swarm trials and the pane check are run again with their results written here.

## Done: Phases 0 to 10

Built 2026-12-17 and 18 and pushed to `dev` (`bfc2b7a`). What each phase built, with file names, is in the Z-207 row of
docs/TASKS.md; what is not checked yet is in its progress snapshot of 2026-12-18. The text below is the plan as it was written.

### Phase 0: Agree the look
- **Answers (owner, 2026-12-17):**
  1. **Bridges:** yes, every bridge reaches from bank to bank. One or two bridges on each map, different on all 10 stages (Phase 3).
  2. **Characters:** smooth bodies, with a trial of 5 heroes and 5 villains first so the owner can see the result (Phase 18).
  3. **Where the HD look goes:** the third-person view (Phase 1).
  4. **The song:** `ASSETS/audio/background music/waterfall-1-AJ4 Bucket of Stardust 0m18s.mp3`. It plays in full while the player
     is in the cave, then the music of that moment carries on (Phase 8).
  5. **The locked area:** the river starts at the waterfall, crosses the map, and runs out at the end of the map. You can still see
     it flowing on there, but you can't go there (Phase 4).
  6. **Look sheet:** [LOOK_SHEET.md](LOOK_SHEET.md), its own file since 2026-12-18. The owner approved it as drafted ("All good").
- **Added by the owner the same day:** the river is clear spring water. You can see the bottom, stones, pebbles, small fish and large
  fish (Phase 7).
- **Still to do:** take "before" pictures of the 10 stages, 3 fixed spots each, in third person at 1920×1080.
- **Done when:** the look sheet is approved and the "before" pictures are taken.

### Phase 1: HD picture
- **Do:** in third person, draw at the screen's full resolution (1080p and up) with smoothed edges. Turn off the block outlines, the
  palette, the dither and the pixel snapping there. Soft shadows, smooth light on round shapes, and a colour grade for each stage.
- **Where:** the third-person view only (owner, 2026-12-17). The Normal, Close and Closest views keep the Voxel look. Slow machines
  and phones can turn HD down in Graphics.
- **On:** the renderer in `three/world.js` and `three/voxel.js`, `three/post.js`, `three/lighting.js`, and the presets (`VXFX_FEATS`) in `effects3d.js`.
- **Rules:** no.
- **Done when:** the fixed spots show no jagged edges or black borders, at 60 frames a second at 1080p.

### Phase 2: Near, middle and far
- **Do:** one system that picks the detail by distance: full models near the camera, simpler ones in the middle, flat cards far away,
  merged and drawn in batches. Set a budget for each frame (draw calls and triangles) and a test that fails when a stage breaks it.
- **On:** `three/far.js`, `createScatter` in `three/vegetation.js`, `buildLand` in `three/land.js`, and `test-three.mjs`.
- **Rules:** no.
- **Done when:** a stage packed with trees and grass holds 60 frames a second, and the budget test passes on all 10 stages.

### Phase 3: Big water, a river and bridges (rules)
- **Do:** change the map builder on every stage (today only the bigger maps get a river). No pond under a minimum size (about 8 by 8
  tiles). Large pools and lakes. One river crossing the map, from the waterfall at one end to the map's edge at the other (Phase 4).
  **One or two bridges** over it, each reaching from bank to bank with a path leading to it; how many, where and what kind change from
  stage to stage ([look sheet](LOOK_SHEET.md)). Today every trail that crosses the river becomes a bridge, so a map can have many; that stops. The river
  stays shallow enough to wade, slower than walking, as the water is today, so the bridges are the quick way across. The castles,
  spawn spots, quests and chests stay reachable.
- **On:** `genCitySeeded` and the bridge code in `game.js`, `blocked`, the water borders (`RIM`), and the water drawing in Classic 2D so it keeps working.
- **Rules:** yes, on the server too. New rule checks over 200 seeds: the river is unbroken, each map has one or two bridges, every bridge
  touches land at both ends, no pond is too small, and every spot that matters can be reached. Run the balance bot after.
- **Done when:** the checks pass on 200 seeds, and the bot clears about as many runs as before.

### Phase 4: The waterfall, the cave and the locked end (rules)
- **Do:** **the start:** at one end of the map, a high cliff with the waterfall that starts the river, and a ledge path behind the
  falling water into a cave you can walk around in. **The locked end:** at the other end the river runs out past the map's edge. You
  can still see it flowing on, out of reach; that is the end of the map and nobody can follow it. Mark the cave as a zone, for the song.
- **On:** the map builder, `blocked` and a cave check in `game.js`; `sync.js` only if the zone has to be sent to clients.
- **Rules:** yes. Rule checks: the cave can be reached on every map, nobody can leave the map by walking or wading down the river, and
  the waterfall cliff can't be climbed.
- **Done when:** the checks pass on 200 seeds.

### Phase 5: Ground and hills
- **Do:** a finer, smooth ground. Hills that blend into the flat ground with grass up their slopes, keeping the stretched hills. Tall
  cliffs with rock faces and moss. Bare hills, and hollows. The ground's colour blends grass, dirt, rock and mud.
- **On:** `groundField`, `RELIEF`, `landShape` and `buildLand` in `three/land.js`; `landMaterial` in `three/weather.js`.
- **Rules:** no. The jump and the camera read the height from `GROUND.stand`, so check that feet stay on slopes.
- **Done when:** no blocks or steps show on the ground in third person, and the hero's feet stay on every slope.

### Phase 6: Paths, pavements, planks and bridges
- **Do:** dirt paths worn soft at the edges, with ruts and small stones, and a fence of posts and rope along some of them. Stone pavement
  near the castles. Wooden plank walks. Bridges with planks, rails and posts going into the water, and a stone arch on some stages; each
  stage's kinds are in the [look sheet](LOOK_SHEET.md).
- **On:** `three/land.js` and the props in `three/voxel.js`, using the path and bridge data from the map.
- **Rules:** no.
- **Done when:** each kind is pictured on 3 stages.

### Phase 7: Clear water and fish
- **Do:** the river and the lakes are clear spring water (owner, 2026-12-17). You can see the bottom all the way across: sand, stones
  and pebbles, water plants, and light rippling over the bed. The colour deepens only a little in the middle. Sky and trees reflect on
  top, with ripples and a current that visibly flows downstream. Round stones and pebbles line the banks. Fish live in it: shoals of
  small fish that dart away when someone wades near, and a few large fish swimming slowly in the deeper parts. Each stage has its own
  fish and its own river bed ([look sheet](LOOK_SHEET.md)). Keep the rings round someone wading.
- **On:** `waterField` and `buildWater` in `three/water.js`, the fish in a new file beside it, and `waterBorders` in `three/vegetation.js`.
- **Rules:** no. The fish are only drawn: they don't block, hurt or count for anything.
- **Done when:** a river picture comes close to the river picture's water, with the bottom, the stones and both sizes of fish showing,
  at 60 frames a second.

### Phase 8: The waterfall, the cave and its song
- **Do:** a falling sheet of water, white foam where it lands, mist and spray. Behind it, a cave of wet rock, with light coming through
  the water curtain and dripping water. The sound of falling water grows as you come closer.
- **The song:** `ASSETS/audio/background music/waterfall-1-AJ4 Bucket of Stardust 0m18s.mp3`, 18 seconds. When you walk into the
  cave it plays once, in full, and the stage music and the ambience fade down under it. When it ends, whatever music fits that moment
  comes back. Leaving the cave early doesn't cut it off, and it plays again the next time you walk in. Boss music still takes over in a
  boss fight. Online, only the player in the cave hears it.
- **On:** `three/water.js`, `three/vfx.js`, the music code in `game/src/ui.js` (beside the stage song), and `game/tools/make_sfx.sh`
  to convert the song. The file is used as the owner gave it; files in `ASSETS/` are not edited. The `background music` folder went into
  git on 2026-12-18.
- **Rules:** no (the cave zone comes from Phase 4).
- **Done when:** in third person, walking in plays the whole song once and the music before it comes back after, and the owner has
  listened to it.

### Phase 9: Grass and flowers
- **Do:** dense blades of grass near the camera, swaying in the wind; patches of flowers; grass thinning onto paths and thick on hills;
  painted grass on the ground farther away.
- **On:** `three/vegetation.js`; the wind in `three/weather.js`.
- **Rules:** no.
- **Done when:** a hill and a path, near and far, look green and full at 60 frames a second.

### Phase 10: Bushes, ferns and rocks
- **Do:** several shapes of bush, ferns and big-leaf plants like the path picture, mossy rocks, and roots.
- **On:** `kitGeometry` and `scatterExtras` in `three/vegetation.js`.
- **Rules:** no.
- **Done when:** each kind is pictured on 3 stages.

## Older notes (kept for reference, not part of the phases)

The list below was written 2026-12-13 to 17 for the discarded POV Fix Phases.

### 0. The owner's lists of 2026-12-16 and 17

All built on `feature/aurora-horizon` (rows in [TASKS.md](TASKS.md)). Rule checks and agent looks only: **nobody has played them.**

| Item | What was asked | What is built | Row |
|---|---|---|---|
| 1 | Shots aimed up fly in an arc and fall | Past the straight reach a shot is thrown up and lands up to 1.7 times farther, more when held; a level shot flies straight | Z-197 |
| 2 | Holding the attack keeps breaking; gold after 8 s for shooters and casters | A mouse-move without the button no longer lets go of a hold (best guess: never reproduced). Gold after 8 s: +15%, and a hit enemy that lives has 1 chance in 10 to be stunned 2 s. The Gunslinger's held shotgun fires heavy short blasts, twice as hard in gold | Z-198 |
| 3 | Q zooms, E slows; remove the spell | Q toggles zoom for shooters and casters (holding no longer zooms); E stays slow motion. The spell on Q is gone in every view | Z-199 |
| 4 | Melee: stronger red, gold after 6 s with +10% and +5 reach | Red ×1.25 for melee; gold after 6 s: +10% and a 200-unit dash toward the aim | Z-198 |
| 5–7 | The staff casts; four fighting styles; bullets that look like bullets | Staff users (Necromancer, Ice Archmage, anyone holding a staff) shoot a crackling current from the staff's head that stuns 1 hit in 8. Gold after 6 s: a burning blast where you aim. Bullets, pellets and arrows are solid things with a pale streak, not glows | Z-200 |
| 8 | The Ranger's trick arrows and Berserk | C offers fire, ice or poison arrows for 20 s; after five, the next press is Berserk (+5 attack speed, +2 speed, dark arrows that burst) until she falls or the stage ends. Flames and a ring; the rising wall was removed on 2026-12-17 | Z-201 |
| 9 | The camera must not move when something is in the way | It holds its angle and distance; what is between it and the hero turns see-through | Z-202 |
| 10 | Hit enemies get annoyed and look for you | They go where the blow came from and look round, with a red anger mark; after 10 s with nobody in sight they calm down | Z-203 |
| 11 | Rain splashes on the ground only | In the 3D views the splashes sit on real ground round the hero, never in the sky | Z-204 |
| 12 | Dialogue looks boxy | Rounded balloons with a tail for villagers and thoughts; the story panel is a balloon from a round portrait | Z-205 |

The owner asked on 2026-12-12 for an overall check of the game: "tell what's the problems, all details all the plan to fix". This is that
list, written on 2026-12-13. It was made by an agent playing in the app's browser pane, by measuring, and by reading the code. **No person has
played any of it yet.** What was built is in [TASKS.md](TASKS.md), rows Z-188 to Z-195. The check itself is Z-196.

"POV" below means the third-person view (V, the fourth view). The owner's rule of 2026-12-12 holds: "this fix apply to pov". The Normal, Close
and Closest views keep their look and controls, except for the watchtower, which is part of the castle.

### 1. Still open, with a plan

Ordered by how much a player would notice.

| # | Problem | Where | Plan |
|---|---|---|---|
| 1 | The picture stops for 70 to 170 ms at the first few kills of a run. | All voxel views | Likely cause, not proven: `setAlpha` in `three/voxel.js` makes a falling body see-through, and each kind of body then needs a new shader. Compare `renderer.info.programs.length` before and after the first kills. If it grows, prepare those shaders while the stage loads. |
| 2 | One drawing error switches the whole game to Classic 2D, with only a line in the console. | All 3D views | Show a short note with a "Try again" button, and keep the first error for the report. |
| 3 | POV hits harder and reaches farther than the other views, also online. | Rules | Bots clear about one run in twelve more in POV (115 against 103 of 144, section 4). The owner decides after playing: keep it, or lower `POVK` and `COMBO3` in `game.js`. |
| 4 | In a storm the fog ends at about 1,200 units, so the longest shots can't be aimed. | POV | Decide whether storms should limit shooters. If not, let the fog start farther away while zoomed. |
| 5 | Leaves hide a target through the scope although shots pass through them. | POV | Thin out plants near the line of sight while zoomed. |
| 6 | Outside POV, the haven's floor burns out to white at noon. | Normal, Close, Closest | Use the darker stone of POV (`HOUSE_PV`) in every view. |
| 7 | Outside POV, shots pass over the castle walls. | Rules | Check `havenWall` for every shot, then repeat the bot trial. |
| 8 | Outside POV, the castle closes over you when you go down inside it. | Normal, Close, Closest | Keep the roof open while a downed player is inside, as POV does. |
| 9 | Outside POV, the life text can show more than the maximum, such as "170/169". | `hudBody` | Round both numbers the same way. |
| 10 | Outside POV, the stamina tonic (key 4) isn't shown on computers. | `hudBody` | Add the slot. |
| 11 | Stages 8 and 10 say "11:00 · Sunny" while it is dark. | Clock | Show the stage's own words there, such as "Lights out". |
| 12 | Two overlapping lantern circles turn dark where they overlap. | Stage 8, outside POV | Draw the dark once and cut all circles out of it together. |
| 13 | Quest givers always face the same way. | All views | Turn them to the nearest player within 200 units. |
| 14 | The shop's floating red bottle sign can stand large in front of the camera at the start of a stage. | POV | Fade signs that are closer than 80 units to the camera. |
| 15 | The goal pointer loses a villain who walks around. | Outside POV | Follow the nearest living target, as the POV compass does. |
| 16 | Pale triangles beside hills, where the ground is missing under them and past the edge of the map. | Outside POV | Draw the ground plane there too, as POV does. |
| 17 | Bone Goliath and Void Goliath showed no face in comparison pictures. | Enemy bodies | Look at both up close. Check the head texture. |
| 18 | In Pixel 3D the haven's name plate looks blank. | Pixel 3D | Look at it and fix the text. |
| 19 | AI teammates sometimes step from one of the Void Weaver's threads onto another and take 25%. So the check "stage 9: an AI teammate following its final attack answers takes 0%" (Z-144) fails now and then, on the old code too: 8 of 150 and 6 of 60 tries on 2026-12-13. It can turn CI red on any push. | `offLine` in `finGoalAt` (`game.js`) steps off the first thread with one sideways step and never looks at the others | Let `offLine` try a few spots around the teammate and take the nearest one that is clear of every thread and inside the arena. The other unsteady checks were test slips and are fixed (2026-12-13): the wolf and the boss check stood outside the map when the castle was at the bottom edge (5 of 150 and 3 of 150 tries, now 0 of 400 each), and the seed check failed when a hero picked up an Iron Skin Tonic (17 of 400 tries, now 0 of 400). The charge and storm checks share that setup and did not fail in 60 tries after the fix. |
| 20 | With Voxel: Enhanced and nearly every effect on, the view from the watchtower ran at 38.6 fps at 2560×1600. | Enhanced, on a computer | Lower the effects' picture size while on top. |

| 21 | The new numbers are guesses: gold +15% and +10%, the stun chances (1 in 10 gold, 1 in 8 staff, 1 in 10 ice), the staff blast (2.8× in 140 units), Berserk (+5 attack speed, dark arrows ×3.5 on the target and ×2.5 next to it, read from "+5 spread damage"). | `GOLD`, `STAFF`, `ARROWS`, `BERSERK` in `game.js` | The owner plays and says; then a bot trial with the Ranger and a staff user. |
| 22 | The still camera may look into a wall or a house when you back into it, since it no longer comes in. | POV | Try backing into the castle wall and a cliff. If it looks wrong, let it come in only for walls, not for scenery (`TP_K.hold`). |
| 23 | Annoyed enemies hunt for 10 s, so a crowd you hit can follow you farther than before. | Rules (`AI.mad`, `madHunt`) | Watch a stage with many enemies; shorten the time or the walk if it feels unfair. |
| 24 | The fix for holds breaking was a guess; the cause was never seen. | `mouseButtons` in `ui.js` | The owner holds for 8 s many times with a real mouse and says if it still breaks. |
| 25 | Vanish, the Ranger's old ability, is unused code now. | `shade` in `game.js` | Give it to someone else or take it out. |
| 26 | The arrow on the trick-arrow cards looks like a double-headed arrow. | `PICK` in `ui.js` | Draw a proper arrowhead and fletching. |

Seen once and never again, cause unknown: a gold "seen through walls" hero on the ladder (Close view), and a purple disc with something
yellow on it on the ground (POV, Stage 1).

### 2. Choices the owner should confirm

These follow my reading of the list. Each one is easy to change.

- **Space jumps in POV only.** Dodge is a quick tap of Shift there. Holding Shift still sprints.
- **E is slow motion** when nobody is there to talk to, for up to 3 seconds at 30% speed. It works in single player only, because online everybody shares one clock. The old lock on an enemy (E) is off in POV.
- **Holding left click zooms:** a little closer after 0.5 s, through the sights after 1.2 s. Casters and the Gunslinger's two guns get only the first step.
- **Second and third clicks** are stronger only for melee. Shooters and casters get other moves with the same damage.
- **10% smaller** means the bodies, and the camera's height and tilt. The camera's distance stays, or the hero would look as big as before.
- **Idle acts** start after two minutes (five until 2026-12-25), only on your own screen. They wait while enemies are near.
- **In POV the castle's walls stop shots.** In the other views shots still pass over them.
- **On the watchtower nothing can hurt you**, and enemies you hit from there run away for 6 seconds. Close-range powers don't reach the ground. In the Swarm the ladder is shut during a wave.

### 3. Fixed while building (2026-12-12 and 13)

- **Camera:** jumped when something was in the way; left POV by itself on slow frames; climbed over the castle; was blocked by stone when leaving it.
- **Aim:** the crosshair stood up to 383 pixels away from the hero; every voxel view aimed 22 units off (fixed in POV); the first click was lost to the mouse lock; quick clicks were lost; zooming drifted off the target; shots started on the wrong side of the body and landed 24 units past the crosshair.
- **Hits:** melee blows landed before the weapon arrived; shots passed through the castle's walls in POV; a shot high overhead broke an egg or rang a bell below it.
- **Labels and marks:** far enemies had labels; labels covered each other in a crowd; big callouts covered the fight; empty outlines stood in the fog; "Locked" hung over the gate from far away.
- **Bodies:** the werewolf and the bat form were drawn at full size; heads could spin; six melee characters had no weapon.
- **Land and sky:** a black band and later a hard line at the horizon; empty green past the edge of the map; "Light beams" washed out the land; Stage 8's light was a flat disc on the screen.
- **Speed:** 5.7 million triangles in POV came down to 1.7 million; each castle went from about 200 separate pieces to about 50.
- **Online:** a spoken thought never went away.

### 4. Measured (2026-12-13)

- **Bot trial**, Stages 1 to 3, 1, 2 and 4 players, plain and skilled bots, 8 maps each, 144 runs: 115 of 144 runs cleared in third person (35, 39 and 41 of 48 on Stages 1, 2 and 3) and 103 in the other views (29, 38 and 36), against 99 on `3b06ad6`. So third person is somewhat easier for the bots, mostly for the plain one (45 against 35 of 72); part of it can be chance.
- **Speed** on an M3 at 2560×1600: 60 frames a second on the watchtower and on the ground. With other programs busy it fell to about 40 and 51.
- **Range:** a held shot hit an enemy at 900 units in the open, and at 1,900 from the watchtower.
- **Online ladder**, three players in one room: the height on the screen matched the server's. When the computer was overloaded the server stood still for seconds at a time, and the screen then jumped to the server's height. One server step takes about 0.35 ms, so that was the computer, not the game.

### 5. Not checked yet

- A person playing it, with a real mouse and the real mouse lock.
- A real wait of five minutes for the idle acts, their sounds, and the acts with reduced motion.
- The Swarm and AI teammates at the watchtower in the browser (rule tests only).
- A long shot online in the open. Phones and touch, where POV isn't offered but the ladder has a button.
- The sounds of the ladder by ear. The hidden strip of ground behind the tall tower in the other three views.
