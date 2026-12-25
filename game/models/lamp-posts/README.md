# Dayrim lamp posts

10 lamp posts, each with its own post and its own lamp, as 3D models (GLB for Three.js) and as pixel-art sprites in the style of the Dayrim flames.

| id | name | post | lamp | flame spots |
|---|---|---|---|---|
| OldTown | Old Town | straight fluted iron post with a ladder rest | four-pane square lantern, pyramid roof | 1 |
| ShepherdsCrook | Shepherd's Crook | post that curls over into a hook | bell lantern on a chain | 1 |
| TwistedVine | Twisted Vine | twisted bronze post with a climbing vine | glass globe with a crown | 1 |
| GnarledStaff | Gnarled Staff | crooked wooden staff with roots | four claws holding an open flame | 1 |
| GrandBoulevard | Grand Boulevard | tall post with a scrolled double arm | two hanging hexagonal lanterns | 2 (L, R) |
| AncientBrazier | Ancient Brazier | column of stacked stone blocks | iron fire bowl with coals | 1 (big flame) |
| SwanNeck | Swan Neck | S-curved copper post ending in a swan head | hanging oil lamp with shade and glass chimney | 1 |
| BentKnee | Bent Knee | red iron post bent at a bolted hinge | cylinder lantern in an iron cage | 1 |
| Bamboo | Bamboo | curved bamboo pole with a side branch | red paper lantern with a tassel | 1 |
| Tulip | Tulip | curving flower stem with leaves | tulip cup of five petals | 1 |

## 3D (`3d/`)
- One GLB per lamp. Metres, +Y up, post stands on y = 0, front faces +Z. 3,000 to 21,000 triangles each, one mesh per material.
- Each lamp has empty nodes named `flame_socket` (Grand Boulevard: `flame_socket_L`, `flame_socket_R`) at the base of the flame,
  with `userData.flameHeight` = suggested flame height in metres.
- `lamps3d.json` lists sizes, sockets and flame heights.
- With the 3D flames (`../flames/3d/`, 1.0 tall, origin at the base):
```js
const lamp = (await loader.loadAsync('3d/OldTown.glb')).scene;
const f = await loader.loadAsync('../flames/3d/frost.glb');
lamp.traverse(o => {
  if (!o.name.startsWith('flame_socket')) return;
  const flame = SkeletonUtils.clone(f.scene);
  flame.scale.setScalar(o.userData.flameHeight);
  flame.traverse(m => { if (m.isMesh) m.frustumCulled = false; });
  o.add(flame);                                   // plus a THREE.PointLight at 0.4 x flameHeight for light
  const mixer = new THREE.AnimationMixer(flame);   // update each frame
  mixer.clipAction(THREE.AnimationClip.findByName(f.animations, 'idle')).play();
});
```

## Pixel-art sprites (`sprites/`)
- 160 x 300 px per lamp, ground at row 296, 80 px per metre, see-through background, black outline like the flames.
- Drawn straight from the 3D models (same view at 30 degrees), so both versions match.
- `<id>.png` whole lamp post, unlit
- `<id>_back.png` everything behind the flame, `<id>_front.png` glass and parts in front of the flame,
  `<id>_mask.png` where a flame may show (opaque white = allowed; all white for open lamps).
- Draw order: back, flame (clipped to the mask), front. Flame base centre goes on the socket pixel in `lamps_sprites.json`.
- `flames-small/` the 8 flames x 5 movements at half size (32 x 40 frames, flame base at row 38), for the lamps.
  The Ancient Brazier uses the full-size flames (64 x 80, base row 76) from `../flames/`.
- In Three.js use `NearestFilter` on the textures to keep the pixels sharp.

## Previews (`previews/`)
- `3d_day_sheet.png`, `3d_night_sheet.png` and one picture per lamp (day and night). Each lamp holds the Dayrim 3D flame (Inferno).
- `sprites_unlit_sheet.png`, `sprites_lit_sheet.png` at 2x, and `gifs/<id>_lit.gif` (idle flame).

## Rebuild (`scripts/`)
- `node build3d.mjs <out>` builds the GLBs (needs npm package three 0.170).
- `python3 render3d.py <glb dir> <out> [night]` renders previews (needs pip package bpy). It takes the flame from `../../flames/3d/inferno.glb`, or from the path in `FLAME`.
- `python3 sprites.py <glb dir> <out>` draws the sprites from the GLBs (bpy, numpy, Pillow).
- `python3 compose.py <flames dir> <sprites dir> <previews dir>` makes the small flames, lit sheets and GIFs.
- `viewer3d/` is the viewer page (3D and sprites).

## Turned sprites (`sprites-30/`, added 2026-12-23)
- The sprites in `sprites/` are straight-on: `sprites.py` set a 30 degree turn, but Blender's glTF import uses quaternion rotation, so the turn was ignored.
- `sprites-30/` holds the same files (and `lamps_sprites.json` with new socket pixels) really turned 30 degrees, made with `scripts/sprites_turned.py` (the same script with the fix).
  Its flames-small copy is the same as in `sprites/`. Previews are in `previews/turned30/`.

## Turn on and off (added 2026-12-23)
- Each GLB in `3d/` now has two animation clips: `TurnOn` (the flame socket grows from nothing, overshoots a little, settles; a second lantern follows 0.2 s later) and `TurnOff` (a small flare, then it shrinks away).
- A flame added as a child of a socket grows and shrinks with it. Play once with `LoopOnce` and `clampWhenFinished = true` so the lamp stays off, and scale the light's intensity by the socket's scale.
- Made with `scripts/lamp_anim.mjs`, which adds the clips to the built GLBs. The viewer page has Turn on and Turn off buttons.

## Fixed 2026-12-23: parts that faced inwards
- Curved and slanted parts of all ten posts, and some lantern roofs, had their surfaces facing inwards. Three.js leaves such surfaces out, so posts looked hollow. They now face outwards, and the lantern roofs and floors are closed.
- Shapes, sizes, sockets and clips are the same, so the new GLBs can simply replace the old ones. The sprites and previews were already right and did not change.

## Lit copies with the flame built in (`3d-lit/`, added 2026-12-23)
- `<id>_lit.glb`: the same ten lamp posts, each with the Dayrim 3D flame (Inferno, the orange one) already inside. The files in `3d/` are unchanged and still have empty sockets.
- `<flame>/<id>_lit_<flame>.glb`: the same ten in the other seven flames (`frost` blue, `venom` green, `arcane` purple, `blossom` pink, `spirit` white, `shadow` black, `tide` cyan), such as `3d-lit/frost/OldTown_lit_frost.glb`. Same sizes, sockets and clips, so any colour swaps for another.
  The Bamboo's paper lantern matches its flame: blue with Frost, green with Venom and so on (red with Inferno).
  The Shadow flame is dark grey and hard to see behind glass or paper at night.
- The flame shows as soon as the file is loaded. Play `idle` to make it move; `sway`, `flare` and `dance` loop too, `relight` plays once.
  `TurnOn` and `TurnOff` work as before and can run at the same time as `idle`. On the Grand Boulevard the second flame runs half a loop behind the first.
```js
const g = await loader.loadAsync('3d-lit/OldTown_lit.glb');
g.scene.traverse(m => { if (m.isSkinnedMesh) m.frustumCulled = false; });
scene.add(g.scene);                                   // for several of one lamp: SkeletonUtils.clone(g.scene)
const mixer = new THREE.AnimationMixer(g.scene);       // update each frame
mixer.clipAction(THREE.AnimationClip.findByName(g.animations, 'idle')).play();
```
- The flame glows by itself but casts no light on the ground. Add a `THREE.PointLight` to the `flame_socket` node for that, only on lamps near the player, because every point light slows the whole scene.
- Each flame adds about 7,500 triangles. For streets with many lamps, use the lit copy near the player and the plain one far away.
- `lit.json` lists files, triangles and clips. Pictures: `previews/3d_lit_sheet.png` (orange) and `previews/3d_lit_colours_sheet.png` (all eight).
- `dayrim-lit-lamps-and-candles.zip` holds every colour of the lamp posts and candles. The lamp posts zip holds only the orange lit ones, to keep it small.
- Made with `node scripts/build_lit.mjs 3d/lamps3d.json ../flames/3d/inferno.glb 3d-lit` (npm packages @gltf-transform/core, extensions, functions). Give it another flame file, such as `frost.glb`, for another colour, and `3d-lit/frost` as the last folder. `scripts/render_lit.py` draws the pictures.
