# Landscape plan: a richer land, water and sky (Z-354)

Written 2027-01-01 from the owner's prompt, after reading the code and measuring. Rewritten the same day: the first version said too much was "already there" and too little about what changes on the screen. **The owner agreed to all nine suggestions on 2027-01-01. All seven steps are on `dev` since 2027-01-02. Step 1 is there ([pictures](landscape-step1-a.jpg)), step 2 too** ([pictures](landscape-step2-a.jpg)). **Step 3 too** ([pictures](landscape-step3.jpg)).

## The goal

Every stage as rich as a glacial valley, each in its own theme: rock in layers, scree at the foot of cliffs, plants in storeys from tall firs to ferns and flowers, a river from turquoise to deep blue with foam and mist, golden light when the sun is low. Stage 2 first, as the sample.

![Stage 2 today, at the waterfall](landscape-stage2-today.jpg)

## What you will see on Stage 2

| | Today | After |
|---|---|---|
| **Cliffs** | One flat brown-green wall with slanted streaks | Grey rock in lying layers, split into blocks with cracks and faces of their own, dark and shining where it is wet, moss on top of the ledges |
| **Foot of the cliffs** | Wall meets lawn in a sharp line | A skirt of scree, big boulders against the wall, small stones gathered round them |
| **Ground** | Smooth green and brown patches that melt into each other | Pine needles under the trees, moss low down, grass, earth and pebbles that stand out of each other, rain gullies and fine gravel where they end |
| **Open land** | One even bulge | A second, finer roll, drawing only, so that it is never flat like a table |
| **Trees** | Nearly the same fir again and again, evenly spread | Old and young firs side by side, uneven tiers with gaps and hanging tips, small colour differences, thick woods with clearings between |
| **Below the trees** | Grass, then nothing up to the crowns | A middle storey at the wood's edge: shrubs, ferns, young firs, stumps, fallen logs with moss on top |
| **River** | One blue from bank to bank, an even row of stones | Turquoise shallows, deep blue middle, torn foam at the edge and the rapids, fine ripples, sky and glitter at a flat angle; a damp dark bank with pebbles that get finer towards the water |
| **Air** | Clear up to a grey haze | Mist lying on the river in the morning and evening, light shafts in it, far land turning paler and bluer |
| **Far mountains** | Pale cut-out cones | Ridges with flat cut faces, gullies, snow with blue cracks, a wide valley between steep sides past the map's edge, and a pink and gold glow in the evening |
| **Light** | The same even light on every side | Warm from the sun, cool from the sky, a little green from the grass; sun, glitter and foam really bright without burning out |
| **Time** | Sleeping jumps four hours | Sun, sky and light glide through them in about five seconds |

The shape of the walkable land, the paths, the walls and the river's course stay, because they are rules.

## All the new things from section 4

| Thing | Where it shows | Step |
|---|---|---|
| Hydraulic erosion | Real gullies in the ring round the map and the far land, as colour where you walk | 1 |
| Texture splatting | Ground | 1 |
| Rock shader | Cliffs, boulders, scree | 1 |
| Geometry clipmaps | Nothing to see, only speed | waits, triangles are not the problem |
| Water shaders | River, pool, lakes | 2 |
| Rayleigh and atmospheric scattering | Sky by day and evening, blue far land | 2 |
| Light from the whole sky, and brighter than white | Everything | 2 |
| Slow change of day and night | All stages at once | 2 |
| Wingtip threads, shock diamonds | Falcon EX, clay Falcon EX, clay Pixie, C3, Zoom Wheel | 3 |
| Subdivision | Rounder body in water | 3, but see below |
| Uphill jump | Higher and farther, in every mode | 4 |

## The steps

One change to the order in the prompt: its step 1 shows nothing new. I suggest putting the making of room and step 2 together, so that the first thing you get to see is the new Stage 2.

| Step | What | I suggest |
|---|---|---|
| **1 New land and plants on Stage 2** | First the "before" pictures, room on Stage 2 (far objects joined, 527 calls to under 420), the switch for the old look, and a camera that no longer looks from inside bushes. Then cliffs, scree, ground, the finer roll, gullies, boulders, the three storeys of plants and the new firs | now |
| **2 New water, air and light on Stage 2** | River, foam, mist, natural sky, blue haze, far mountains, evening glow, sky light, bright lights, slow change of the day | now |
| **3 Heroes in the air and in the water** | Air threads and shock diamonds | after the sample |
| **4 The uphill jump** | A rule, own commit | after you have played today's jump |
| **5 Stages 1, 6, 7** | Each in its own theme, with its room made first | after the sample |
| **6 Stages 3, 4, 8** | the same | done 2027-01-02 |
| **7 Stages 5, 9, 10** | the same, with the fall of Stage 5 and the red sky in Stage 10's water | done 2027-01-02 |

After each step I stop, show before and after from the same spots, and wait for a yes. Nothing is committed before that. The sample is done when you have walked through it at noon, at sunset, at night and in rain.

Each graphics style gets what section 7 of the prompt says: Voxel Enhanced and Standard the full look; light Voxel and phones the new colours, tree outlines and sky light; Pixel 3D and Classic 2D the ground colours and the slow change.

## Measured, 2027-01-01

Voxel Standard, full quality, third person, 1920x1080, 11:00, sunny, no enemies, MacBook with M3, in a test browser. Budget: 420 drawing calls. Bold is over it.

| Stage | Door | Bridge | Falls | Phone settings, worst spot |
|---|---|---|---|---|
| 1 Sunrise Hollow | 420 | **468** | 311 | 268 |
| 2 Noonshade Thicket | **527** | **523** | 374 | 232 |
| 3 Duskwater Fen | 367 | **514** | 307 | 362 |
| 4 Webbed Barrow | 296 | **506** | 285 | 302 |
| 5 Sporefall Marsh | **521** | **488** | 328 | 253 |
| 6 Ruined Vale | **455** | **434** | 301 | 206 |
| 7 Rustleaf Woods | 362 | **490** | 356 | 293 |
| 8 Midnight Warrens | **451** | **510** | 330 | 397 |
| 9 Blightmoor | 370 | **571** | 293 | **479** |
| 10 The Last Night | **427** | **503** | 286 | 350 |

- **Triangles:** 1.9 to 2.8 million, under the 3.2 million allowed. One sample taken otherwise, just after Stage 2 opened, showed 5.9 million; the cause is not known yet.
- **Speed:** a steady 60 pictures a second at every spot. The processor's part is 4 to 6 ms a picture. With the graphics card forced to finish each picture it was 19 to 23 ms, but forcing adds time itself, so that number is only good for comparing before and after.
- **The same spot changes from run to run.** Stage 2's bridge gave 510, 523 and 665, and its door 405 and 527. Each comparison needs several runs.
- **Where the calls go (Stage 2, bridge):** about 125 visible pieces are land and plants. About 280 are buildings, objects and bodies, many of them far away and made of 20 small parts that could be joined. That is where room can be made without losing anything.
- Enhanced on Stage 2: 471, 572 and 339. Not measured: a fight, a real phone, other computers.

### After step 5 (Stages 1, 6 and 7), 2027-01-01

The owner said yes on 2027-01-01 ([pictures](landscape-step5.jpg)). Room did not have to be made first: joining the far objects in step 1 had already brought all three under 420.

| Stage | Calls at door, bridge, falls, before | After | Whole picture at the bridge, old and new land |
|---|---|---|---|
| 1 | 359, 349, 302 | 379, 357, 317 | 12.6 to 14.3 and 16.1 to 17.1 ms |
| 6 | 374, 381, 291 | 363, 319, 301 | 10.8 to 11.1 and 14.3 to 14.4 ms |
| 7 | 349, 342, 285 | 381, 378, 303 | 11.0 to 11.1 and 14.1 to 14.2 ms |

Six pictures in a row without waiting for the screen, on a rested M3. Phone settings: 60 pictures a second on all three, at most 269 calls.

### After step 6 (Stages 3, 4 and 8), 2027-01-02

The owner said yes on 2027-01-02 ([pictures](landscape-step6.jpg)). First the new land was made cheaper: the sky no longer works out mountains that stand behind nearer ones.

| Stage | Most calls in six views, before | After | Extra time at the bridge, cool M3 |
|---|---|---|---|
| 3 | 363 | 394 | 2.1 to 3.2 ms |
| 4 | 353 | 373 | 2.1 to 2.5 ms |
| 8 | 394 | 406 | 2.5 ms |

Without animals and people. Phone settings: 60 pictures a second on all three. The natural sky was agreed for Stages 1, 2, 6 and 7 only, so these three keep their own.

### After step 7 (Stages 5, 9 and 10), 2027-01-02

The owner said yes on 2027-01-02 ([pictures](landscape-step7.jpg)).

| Stage | Most calls in six views, before | After | Extra time at the bridge | Extra time at the fall |
|---|---|---|---|---|
| 5 | 406 | 396 | 1.1 to 2.7 ms | 2.9 ms |
| 9 | 355 | 406 | 2.6 to 2.8 ms | 3.1 to 3.6 ms |
| 10 | 379 | 398 | 1.7 to 3.4 ms | 2.9 to 3.2 ms, once 4.6 |

The bridge was measured before the rock was made cheaper, the fall after. Without animals and people. Phone settings: 60 pictures a second on all three. They keep their own skies.

## What the code has already

Simple versions of slope rock, damp banks, foam, nets of light, depth colour, sky in the water, fog in the sky's colour, and plants that fade before the hero. They are improved in place (`groundPicture`, `landMaterial`, `water.js`, `sky.js`, `post.js`, `vegetation.js`, `edge.js`), so there is no second system beside the first. Missing altogether: gullies, rock blocks, splatting, a middle storey, river mist, natural sky, light from the whole sky, brighter than white, slow change, threads, diamonds, the uphill jump.

## Clashes with older rules and decisions

| # | The prompt says | What is there already | What I suggest |
|---|---|---|---|
| 1 | A stage over the budget gets nothing new | All ten are over it at the bridge | Make room on each stage before its new look, Stage 2 first |
| 2 | 450 calls on computers, 420 on phones | The code has one number, 420, for both | Keep 420 for both, the stricter one |
| 3 | A natural sky on Stages 1, 2, 6, 7 | You chose the skies after your own pictures (Z-186). The prompt itself keeps your decision of 2026-12-24 (Z-271): improve the game's own sky, no second one | The day and the evening are worked out from air and sun. Clouds, stars, moon, Milky Way and the mysterious skies stay. Question 3 settles it |
| 4 | Golden light and evening glow from the sun | The sun in the sky moves, but the light on the land always comes from one fixed side | Keep the light's side fixed: moving it would turn every shadow. Colour the sky and the far peaks by the sky's sun. Question 8 |
| 5 | Light from the sky replaces the even light | You asked for brighter nights in Pixel 3D (Z-276) and lighter matches (Z-303) | Voxel only, set to the same brightness by day and night, measured. Pixel 3D's nights and match light are not touched |
| 6 | Bushes and trees in three storeys | You asked for grass in patches with open lawn and bare earth between (Z-209) | Keep the patches. New plants stand at wood edges, on slopes and banks |
| 7 | Boulders, logs and new tall trees | Heavy things block the way (Z-271), and trees stand at least 36 apart | New tall or heavy things only on land nobody can walk on. So nothing new blocks or lies |
| 8 | Rocks, scree and plants everywhere on a stage | Warzone arenas are kept low and free of pieces (Z-304) | Nothing new inside an arena, except ground colours |
| 9 | "Snow: not here" on most stages | Snow is also weather, and falls on any stage | Only lasting snow is meant. Snowy weather stays |
| 10 | Stage 2: grey rock | Look sheet: moss on every rock | Grey rock with moss on top |
| 11 | Stage 5: softer yellow-green fall | Look sheet: a green glow | Softer, but still a faint glow. Question 6 |
| 12 | Foam and depth from the water's height | Stage 3's water rises and falls | Foam follows the water as it is drawn at that moment |
| 13 | Running uphill is slower "on purpose" | **It is not in the code.** It was planned in Phase 16 and never built | Leave running as it is. The jump counts from normal running speed |
| 14 | A higher jump opens no new ways | A high enough jump already goes over low heavy things | The extra height doesn't count for getting over things. Rule checks for it |
| 15 | Rounder bodies in water for the 30 that still have hard corners | **All 40 are rounded since Z-264,** and three have smooth bodies | Drop this part |
| 16 | Clay Falcon EX: diamonds with Shift and in turbo flight | Since Z-350 Shift gives four boosts and berserk an ultra boost | Diamonds in the boosts, larger in the ultra boost. Ask at step 3 |
| 17 | Step 7 of the abilities waits | It is built and on `dev` | Nothing to do |

No clash found with: the map shapes, online play, the clay screen, the live faces, downloads, and the switch for the new bodies.

## Questions

1. **Smooth or facets?** I suggest facets on rock only; ground, plants and water stay smooth, as you asked on December 17.
2. **Which stage first?** I suggest Stage 2.
3. **Natural sky on Stages 1, 2, 6 and 7?** I suggest yes; clouds, stars and moon stay.
4. **Snow?** I suggest only on far peaks and the highest firs of Stage 2.
5. **Classic 2D and Pixel 3D?** I suggest ground colours and the slow day change only.
6. **Stage 5's fall, Stage 10's water, story maps?** I suggest a softer yellow-green with a faint glow, a red sky in Stage 10's water, both when those stages' turn comes, and the story maps later.
7. **A switch for the old look in Settings?** I suggest yes, until you are happy.
8. **The light on the land keeps its fixed side?** I suggest yes (clash 4).
9. **How much may it cost?** The prompt suggests at most 1 ms a picture. That holds the look back most. I suggest up to 3 ms on computers in Voxel, as long as it stays at 60 pictures a second on the M3; nothing more on phones.

The threads and diamonds went to those this plan suggested (step 3). Questions about the jump (how much higher and farther) come with its step.

## Notes for the uphill jump

**Built 2027-01-01, the owner said yes:** 25% higher, 33% farther at most (two numbers in `LEAP`). All of it from a slope of 0.45 and a run of 1.2 s on. Measured: 52 high and 183 far, against 42 and 138 on flat ground at the same speed.

Today's jump rises about 42 and lasts 0.65 s. A quarter higher already makes it 12% longer in the air, so for a third farther the speed in the air needs only about 19% more. A rise of 52 stays under the 90 from which a fall hurts.
