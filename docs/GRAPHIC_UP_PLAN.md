# Graphic Up Plan: third person in HD

This file was docs/POV_PLAN.md until 2026-12-17; the owner renamed it.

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

| Phase | Name | Item |
|---|---|---|
| 0 | Agree the look | All |
| 1 | HD picture | 1 |
| 2 | Near, middle and far | 1 |
| 3 | Big water, a river and bridges (rules) | 2, 4 |
| 4 | The waterfall, the cave and the locked end (rules) | 4 |
| 5 | Ground and hills | 1, 3 |
| 6 | Paths, pavements, planks and bridges | 2 |
| 7 | Clear water and fish | 2 |
| 8 | Waterfalls, the cave and its song | 4 |
| 9 | Grass and flowers | 3 |
| 10 | Bushes, ferns and rocks | 3 |
| 11 | Trees | 3 |
| 12 | The far view | 1 |
| 13 | Castles, props and the inside view | 1 |
| 14 | Stage looks, Stages 1 to 5 | 1, 3 |
| 15 | Stage looks, Stages 6 to 10 | 1, 3 |
| 16 | Moving, jumping and climbing (rules) | 5 |
| 17 | Animations | 5 |
| 18 | Smooth bodies, 5 heroes and 5 villains first | 1 |
| 19 | The other views, phones and online | All |
| 20 | Finish | All |

**Where the phases stand (2026-12-18):** Phases 0 to 10 are built (Phase 0 without its "before" pictures) and pushed to `dev`; nobody has
played them yet. The owner asked to skip the tests and docs between phases, so they were done together on 2026-12-18 (see docs/TASKS.md,
Z-207 to Z-210). Next: Phase 11.

## The phases

### Phase 0: Agree the look
- **Answers (owner, 2026-12-17):**
  1. **Bridges:** yes, every bridge reaches from bank to bank. One or two bridges on each map, different on all 10 stages (Phase 3).
  2. **Characters:** smooth bodies, with a trial of 5 heroes and 5 villains first so the owner can see the result (Phase 18).
  3. **Where the HD look goes:** the third-person view (Phase 1).
  4. **The song:** `ASSETS/audio/background music/waterfall-1-AJ4 Bucket of Stardust 0m18s.mp3`. It plays in full while the player
     is in the cave, then the music of that moment carries on (Phase 8).
  5. **The locked area:** the river starts at the waterfall, crosses the map, and runs out at the end of the map. You can still see
     it flowing on there, but you can't go there (Phase 4).
  6. **Look sheet:** [Look sheet for the 10 stages](#look-sheet-for-the-10-stages), below. The owner approved it as drafted ("All good").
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
  stage to stage (look sheet). Today every trail that crosses the river becomes a bridge, so a map can have many; that stops. The river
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
  stage's kinds are in the look sheet.
- **On:** `three/land.js` and the props in `three/voxel.js`, using the path and bridge data from the map.
- **Rules:** no.
- **Done when:** each kind is pictured on 3 stages.

### Phase 7: Clear water and fish
- **Do:** the river and the lakes are clear spring water (owner, 2026-12-17). You can see the bottom all the way across: sand, stones
  and pebbles, water plants, and light rippling over the bed. The colour deepens only a little in the middle. Sky and trees reflect on
  top, with ripples and a current that visibly flows downstream. Round stones and pebbles line the banks. Fish live in it: shoals of
  small fish that dart away when someone wades near, and a few large fish swimming slowly in the deeper parts. Each stage has its own
  fish and its own river bed (look sheet). Keep the rings round someone wading.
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
  to convert the song. The file is used as the owner gave it; files in `ASSETS/` are not edited. The `background music` folder is not
  in git yet; it goes in with this phase.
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
- **Do:** apply the look sheet from Phase 0 to Stages 1 to 5: each one's ground, grass, tree kinds, water colour, waterfall, far view and weather.
- **On:** `STAGE_THEMES` and `themeFor` in `three/stages.js`.
- **Rules:** no.
- **Done when:** the "after" pictures of Stages 1 to 5 are all different from each other, and the owner approves them.

### Phase 15: Stage looks, Stages 6 to 10
- **Do:** the same for Stages 6 to 10, including the dark stages, where the lanterns light the new ground and plants.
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

## Look sheet for the 10 stages

Written 2026-12-17 and approved by the owner as drafted the same day; Phases 14 and 15 apply it. Every stage has the same parts: the waterfall and its
cave at one end, a clear river across the map, one or two bridges, big lakes, and the river running out at the map's end. What changes
is how each one looks. Green stays the main colour where it fits. On the dark stages a band of green follows the river, where the
clean water keeps the banks alive. The names, colours and tree kinds start from the stages as they are now (`STAGE_THEMES` in
`game/three/stages.js`).

| Stage | Bridges |
|---|---|
| 1, 4, 5, 7, 9 | One |
| 2, 3, 6, 8, 10 | Two |

**1. Sunrise Hollow** (the closest to the two pictures)
- **Land:** soft rolling hills that blend into the meadow, one tall mossy cliff for the waterfall, warm dirt paths with rope fences.
- **Plants:** deep green grass with yellow and pink flowers; big round oaks, birches and blossom trees, alone and in groves; trees on the hilltops.
- **River:** clear blue-green over sand and pale pebbles; small silver fish and a few big golden carp. One wooden plank bridge with rope rails.
- **Waterfall and cave:** a tall, thin fall from the mossy cliff; ferns at the cave mouth and sunlight through the water.
- **Far view and mood:** green hills and blue mountains in morning haze, one giant tree; sunrise and butterflies.

**2. Noonshade Thicket**
- **Land:** steep forested ridges and narrow valleys, rock outcrops, paths of packed earth and pine needles.
- **Plants:** dense pines and firs in tall groups, oaks in the clearings, ferns and stumps, moss on every rock.
- **River:** fast, narrow and cold over grey stones, with small rapids; quick brown fish and darting minnows. Two bridges: a log bridge and a plank bridge.
- **Waterfall and cave:** a wide fall stepping down rock ledges; a grey rock cave with dripping water.
- **Far view and mood:** rows of forested ridges and snowy peaks; bright noon, light shafts through the pines, pollen.

**3. Duskwater Fen**
- **Land:** flat, wet and low, with grassy hummocks and mud; the river spreads into wide lakes.
- **Plants:** willows, mangroves on stilt roots and cypress; reeds and lilies at every edge.
- **River:** wide and slow, tea-green but clear in the shallows over mud and roots; lily pads, minnows and big slow whiskered fish. Two plank boardwalks on stilts.
- **Waterfall and cave:** a low, broad curtain over a mossy shelf; a cave lit by fireflies.
- **Far view and mood:** low misty hills and willow shapes against a teal sky; evening and fireflies.

**4. Webbed Barrow**
- **Land:** rounded burial mounds and standing stones, bare grey hills, deep hollows between them.
- **Plants:** pale grey-green grass, moss and lichen on the stones; dead, twisted and thorn trees, a few birches; webs between branches.
- **River:** cold and clear over dark slate and old bones; pale, slow fish. One old stone bridge hung with webs.
- **Waterfall and cave:** a thin fall down a cliff of grey stone; a cave hung with webs.
- **Far view and mood:** rows of barrows and standing stones in grey haze; cold light, drifting dust, quiet.

**5. Sporefall Marsh**
- **Land:** soft bumpy ground with many small rises and olive moss; pools joined into big lakes.
- **Plants:** giant mushrooms and stalks, willows and mangroves, clusters of glowing mushrooms, bright green moss.
- **River:** yellow-green and clear over moss and orange sand, spores floating on top; small glowing fish and slow spotted fish. One bridge: a giant fallen mushroom stalk with a plank deck.
- **Waterfall and cave:** the water falls through layered mushroom caps; a cave full of glowing mushrooms.
- **Far view and mood:** giant mushroom shapes in warm haze; drifting spores and a green glow.

**6. Ruined Vale**
- **Land:** green terraces and slopes over old paving, rubble and broken walls, ivy on everything.
- **Plants:** rows of tall dark cypress and poplars, oaks, a few blossom trees; grass growing up between the stones.
- **River:** clear blue over old paving stones and fallen columns; fish weaving between them. Two bridges: a stone arch, and a broken arch mended with planks.
- **Waterfall and cave:** the water pours from a broken aqueduct high on the cliff; old carvings in the cave.
- **Far view and mood:** ruined towers on far hills, mountains beyond; calm and bright, leaves falling.

**7. Rustleaf Woods**
- **Land:** gentle slopes and wide hollows under deep leaf litter; old gear workings half buried.
- **Plants:** red and orange maples, golden birches and poplars, with green grass and evergreen bushes underneath so the green still shows; moss on the stumps.
- **River:** clear over brown stones, red leaves floating; orange and white fish. One arched wooden bridge.
- **Waterfall and cave:** a fall with leaves tumbling in it; a cave hung with roots.
- **Far view and mood:** hills in red and gold under an amber sky; autumn leaves falling.

**8. Midnight Warrens**
- **Land:** hollows and burrows, roots arching out of the ground, low mossy hills.
- **Plants:** giant roots and crystal trees, blue-green moss, grass that glows faintly.
- **River:** dark but clear, the bed lit by crystals; small glowing fish. Two bridges: a giant root arching over, and a plank bridge with lanterns.
- **Waterfall and cave:** a fall that shimmers with crystal light; a crystal cave.
- **Far view and mood:** night hills under stars and a big moon; mist and lanterns.

**9. Blightmoor**
- **Land:** purple moorland with long low ridges and boggy hollows.
- **Plants:** thorn trees, ashen trees and thorn bushes; along the river a band of fresh green moss and grass, where the clean water pushes the blight back.
- **River:** clear with a violet sheen over pale stones; thin eels and a few fish. The void pools stay apart from it. One stone bridge wrapped in thorns.
- **Waterfall and cave:** a dark fall from a black cliff; violet light in the cave.
- **Far view and mood:** jagged hills under a violet sky, a dead giant tree; ash falling.

**10. The Last Night**
- **Land:** black rock, cliffs and cracked ground with lava in the cracks.
- **Plants:** stone spires and ash trees; the only green is a narrow band along the river, the last clean water.
- **River:** clear, reflecting the red sky, over black pebbles; a few large old fish. The lava streams stay apart from it. Two bridges: an iron bridge on chains, and a stone bridge.
- **Waterfall and cave:** a tall fall from a black cliff with red light through the water; the cave is the one cool, quiet place.
- **Far view and mood:** volcanoes under a red sky, a burning far tree; embers.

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
- **Idle acts** start after five minutes, only on your own screen. They wait while enemies are near.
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
