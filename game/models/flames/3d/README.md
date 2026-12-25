# Dayrim flames in 3D

One GLB per flame (inferno, frost, venom, arcane, blossom, spirit, shadow, tide), same names and colours as the sprites.

Rebuilt 2026-12-23: the first 3D flames were the flat pixel flame crossed with itself, so from the front or the side they looked 2D.
These are round and smooth, with tongues of fire all the way round. File names, clip names, size and origin are the same, so they
replace the old files as they are. The old ones are kept in `../3d-old-voxel/` (not in the zip).

## Shape
A round body, a tall middle flame and 9 tongues set all the way round it, joined into one closed skin. The colour runs from hot inside
and in the gaps to the deep colour at the tips, so every tongue stands out from the one behind it.

## Size and origin (for dropping into a lamp)
- Height 1.0 at rest, about 0.7 wide and deep. Origin = middle of the base, +Y up. In a movement it reaches at most 0.52 from the
  middle and 1.37 up (flare).
- Scale the root node to fit, e.g. `flame.scale.setScalar(0.25)` for a 0.25 tall flame, and set its position to the lamp's wick or socket.
- 7,480 triangles, about 450 KB each. Unlit vertex colours (KHR_materials_unlit), so it glows the same under any light.
  For light on nearby things, add a `THREE.PointLight` in the flame's colour at about 0.4 of its height.
- With a strong bloom pass, set the flame materials' `color` to 0.88 grey (`material.color.setScalar(0.88)`), or the bloom washes out the
  shape of the pale flames. A soft additive sprite behind the flame gives the glow instead (see `lamp-posts/viewer3d/app.js`).

## Clips (all loop)
| clip | seconds | what it does |
|---|---|---|
| idle | 2.0 | gentle flicker, every tongue licks in its own time |
| sway | 2.4 | leans in the wind, sparks blow sideways |
| flare | 0.857 | shoots up tall, throws sparks, settles |
| dance | 3.333 | waves and turns once all the way round |
| relight | 1.5 | dies down to a small glow, then flares back |

Idle and sway hold 2 loops of the sprite and dance holds 4, so they still keep time with the pixel flames.

Rig: 6 bones from base to tip (`<id>_bone0` to `5`; bone0 also scales and turns the whole flame), 3 bones in each of the 9 tongues
(`<id>_tongue0_0` ...), and 6 sparks (`<id>_ember0` to `5`).

```js
const g = await new GLTFLoader().loadAsync('frost.glb');
g.scene.traverse(o => { if (o.isMesh) o.frustumCulled = false; }); // flare grows past the rest bounds
const mixer = new THREE.AnimationMixer(g.scene);
mixer.clipAction(THREE.AnimationClip.findByName(g.animations, 'idle')).play();
// each frame: mixer.update(delta)
```

To use several copies of one flame, clone with `SkeletonUtils.clone(g.scene)` (it is a skinned mesh).

`flames3d.json` lists sizes and clip lengths. `preview_all.png` shows each flame from the front, and from above mid-dance.
Rebuild, in `../scripts/`: `python3 build3d.py ../flames.json ../3d`. To change the shape, edit `flameshape.py` and run
`python3 flameshape.py flame_shape.npz` first (needs numpy, node and the npm package meshoptimizer).
Check pictures: `preview.py`, `sheet.py` (need three from npm and Pillow). `build3d_voxel.py` is the old voxel builder.
