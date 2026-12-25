"""Writes the nature sets' README from their json files. Usage: python3 make_readme.py <nature folder>"""
import json, sys, os, glob
D = sys.argv[1]; SETS = "trees hills waterfalls rivers plants pebbles rocks cutwood branches insects moons suns planets stars clouds".split()
J = {s: json.load(open(f'{D}/{s}/3d/{s}3d.json')) for s in SETS}; S = {s: json.load(open(f'{D}/{s}/sprites/{s}_sprites.json')) for s in SETS}
mb = lambda f: f'{os.path.getsize(f) / 1e6:.1f} MB'; n = lambda v: f'{v:.2f}'.rstrip('0').rstrip('.') if v < 10 else f'{v:.1f}'.rstrip('0').rstrip('.')
o = []; w = o.append; total = sum(len(j['pieces']) for j in J.values())
w(f"""# Dayrim nature and sky

{total} pieces in 15 sets, made the same way as the lamp posts and the room props: 3D models (GLB for Three.js) plus pixel-art sprites drawn from them. Plain colours, no textures.

| set | file | pieces | width | height | triangles per piece | whole set |
|---|---|---|---|---|---|---|""")
for s in SETS:
    P = J[s]['pieces']; r = lambda k: (min(p['size'][k] for p in P), max(p['size'][k] for p in P)); a, b = r('width'), r('height'); t = [p['triangles'] for p in P]
    w(f"| {J[s]['title']} | `{s}/{s}.glb` | {len(P)} | {n(a[0])} to {n(a[1])} m | {n(b[0])} to {n(b[1])} m | {min(t):,} to {max(t):,} | {mb(f'{D}/{s}/{s}.glb')} |")
w("""
Each set also comes as its own zip (`dayrim-<set>.zip`). `dayrim-nature-all.zip` holds everything.

## 3D files
- `<set>/<set>.glb`: the whole set in one file, each piece a node named by its id (`GreatOak`), laid out in a row.
  When you take one piece out, set its position back to 0, 0, 0 (`userData.rowOffset` holds the row offset). Its clips are named `<id>_<clip>`, such as `GreatOak_Sway`.
- `<set>/3d/<id>.glb`: one piece per file, already at the origin, with clips named `Sway`, `Flow` and so on. For a game this is the easier one: load only the pieces a stage uses.
- `<set>/3d/<set>3d.json`: name, description, size, triangle and mesh counts, clips and the extra facts described below.
- Metres, +Y up, front faces +Z, one mesh per material. Ground pieces stand on y = 0, centred on their footprint. Sky pieces have their origin in their centre (`mount: "sky"`).

## Trees
Three small, four medium and three large (`sizeClass` in the json). For many copies of one tree, load it once and `clone()` it, since clones share the shape data.
To let a wood sway without every tree moving together, start each clip at another time: `action.time = Math.random() * 4`.

## Hills
Closed solids, so there are no holes from any side, and the rim runs 0.35 m into the ground. Every hill can be climbed on foot: `flatSpots` in the json lists the level places to stand (centre, radius) and `steepestOnTheWayUp`, the steepest slope in degrees on the way there. The hill's own ground mesh works as the walking surface.

## Rivers
The nine pieces join end to end in any order, so a river can have any length. Every end has the same shape: 10 m of water, 18 m with its banks, and the water, waves and foam run on from one piece into the next.
Each piece has `connectors.in` and `connectors.out` (position and direction) in the json and in `userData`. This puts the next piece in place:

```js
const UP = new THREE.Vector3(0, 1, 0), turn = d => Math.atan2(d[0], d[2]);
function attach(prev, next) {   // both are the piece's own node, such as gltf.scene.getObjectByName('Winding')
  const a = prev.userData.connectors.out, b = next.userData.connectors.in;
  next.rotation.y = prev.rotation.y + turn(a.direction) - turn(b.direction);
  next.position.fromArray(a.position).applyAxisAngle(UP, prev.rotation.y).add(prev.position)
    .sub(new THREE.Vector3().fromArray(b.position).applyAxisAngle(UP, next.rotation.y));
}
```

- Start all `Flow` clips at the same moment, so the waves meet at the joints.
- Rapids drops the river by 2 m (`drop`), so the pieces after it lie 2 m lower. Lake ends the river: it has no `out`.
- The water lies 0.25 m above the ground, so the pieces can simply be laid on flat ground. The bed is 1.2 m below ground, so where you cut the ground away under a piece the river is deep enough to swim in.

## Waterfalls
- Rock on all sides: the back is solid, with no gap or cave behind the water. `fallHeight` is the height of the drop.
- The pool's outflow is a river end like the others, so `attach(waterfall, river)` works. The top has an inflow of the same shape, for a river up on high ground.
- When you lead a river into the top, remove the row of rocks that closes it: `piece.getObjectByName(piece.name + '_backstop').visible = false`.

## Insects
Drawn larger than life, so that they can be seen in the game. `lifeSizeScale` in the json is the scale that brings one back to its real size. They fly, walk or crawl on the spot: move the node yourself while the clip plays.

## Sky pieces
Moons, suns, planets, stars and clouds are a few metres across. Put them far away and scale them up (the valley on the viewer page uses 1.3 to 2.6 times, 80 to 130 m away), or keep them near the camera and move them along with it. Suns, moons, stars and lightning glow by themselves, and a bloom pass makes that show more. The Flaming Sun burns with the Dayrim 3D flames (`dayrim/flames/3d/`, their shape is in `scripts/flame_skin.json`).

## Animations
Play them with an `AnimationMixer`, as with the room props. Clips marked (loop) repeat without a jump. Play the others once, with `LoopOnce` and `clampWhenFinished = true`. Pairs undo each other (PickUp / PutDown).
`Gust` and `Rustle` move the same parts as `Sway` and `Breeze`: fade the loop out, play the gust, and fade the loop in again when the mixer sends `finished`.

| set | piece | size (w x h x d, m) | triangles | meshes | clips |
|---|---|---|---|---|---|""")
for s in SETS:
    for p in J[s]['pieces']:
        z = p['size']; w(f"| {J[s]['title']} | {p['name']} (`{p['id']}`) | {n(z['width'])} x {n(z['height'])} x {n(z['depth'])} | {p['triangles']:,} | {p['meshes']} | {', '.join(a['name'] + (' (loop)' if a['loop'] else '') for a in p['animations'])} |")
w("""
## Pixel-art sprites
`<set>/sprites/<id>.png` is straight on, `<set>/sprites-30/<id>.png` is turned 30 degrees (ground sets only, since the sky faces the player). See-through background and black outline, like the lamp posts. Each picture has its own size, and `<set>_sprites.json` gives its `anchor`, the pixel where the piece's origin lands.

| set | pixels per metre | camera | larger copies |
|---|---|---|---|""")
for s in SETS:
    v = S[s]['view'].split(', ')[1]; g = f'{D}/{s}/sprites-large/{s}_sprites.json'; w(f"| {J[s]['title']} | {S[s]['pixels_per_metre']:.0f} | {v} | {('`sprites-large/` and `sprites-large-30/`, %.0f pixels per metre' % json.load(open(g))['pixels_per_metre']) if os.path.exists(g) else ''} |")
w("""
80 is the lamp posts' scale. The big sets are at half that, because at 80 the widest hill would be almost 6,000 pixels wide. The sprites are still pictures: they are not animated.

## Previews
In `<set>/previews/`: one picture per piece, `<set>_3d_sheet.png`, `<set>_animations_sheet.png` (each clip part way through), `<set>_sprites_sheet.png` and `<set>_sprites_turned30_sheet.png`.

## Rebuild (`scripts/`)
- `bash make_all.sh <work folder> <python with bpy>` rebuilds the models, sprites and previews. It needs the npm packages three 0.170 and meshoptimizer (`light_copies.mjs` also @gltf-transform/core, functions and extensions), and the pip packages bpy, numpy and Pillow.
- `node build_nature.mjs <out> [set,set]` builds the GLBs. The designs are in `trees.mjs`, `hills.mjs`, `waterfalls.mjs`, `rivers.mjs`, `channel.mjs` (moving water), `plants.mjs`, `stones.mjs`, `wood.mjs`, `insects.mjs` and `sky.mjs`.
- `node final_check.mjs <nature folder> <set>` opens every file the way Three.js does, plays every clip and compares it with the json. `node stage.mjs <out> -` checks that all river and waterfall pieces fit together.
- `viewer3d/` is the viewer page's code, with the valley's layout in `app.js` (`CHAIN` and `LAND`). It reads smaller copies of the models (rounded coordinates, made by `light_copies.mjs`) and packed sprites (made by `pack_page.py`), so that it loads faster. For the game, use the files in the set folders.
""")
open(f'{D}/README.md', 'w').write('\n'.join(o)); print(len(o), 'lines')
