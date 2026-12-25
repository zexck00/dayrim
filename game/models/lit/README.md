# Dayrim lit lamp posts and candles

Ten lamp posts and two candle pieces with the Dayrim 3D flame built in, in all eight flame colours. Metres, +Y up.
## Lit copies with the flame built in
- `<id>_lit.glb`: the same lamp posts and candles, each with the Dayrim 3D flame (Inferno, the orange one) already inside. The plain files, with empty sockets, stay in the lamp posts and room props zips.
- `<flame>/<id>_lit_<flame>.glb`: the same pieces with the other seven flames (`frost` blue, `venom` green, `arcane` purple, `blossom` pink, `spirit` white, `shadow` black, `tide` cyan), such as `lamp-posts/frost/OldTown_lit_frost.glb`. Same sizes, sockets and clips, so any colour swaps for another.
  The Bamboo's paper lantern matches its flame: blue with Frost, green with Venom and so on (red with Inferno).
  The Shadow flame is dark grey and hard to see behind glass or paper at night.
- The flame shows as soon as the file is loaded. Play `idle` to make it move; `sway`, `flare` and `dance` loop too, `relight` plays once.
  `TurnOn` and `TurnOff` (`Light` and `Snuff` on the candles) work as before and can run at the same time as `idle`. On the Grand Boulevard and the Candle Sconce the second flame runs half a loop behind the first.
```js
const g = await loader.loadAsync('lamp-posts/OldTown_lit.glb');
g.scene.traverse(m => { if (m.isSkinnedMesh) m.frustumCulled = false; });
scene.add(g.scene);                                   // for several of one lamp: SkeletonUtils.clone(g.scene)
const mixer = new THREE.AnimationMixer(g.scene);       // update each frame
mixer.clipAction(THREE.AnimationClip.findByName(g.animations, 'idle')).play();
```
- The flame glows by itself but casts no light on the ground. Add a `THREE.PointLight` to the `flame_socket` node for that, only on lamps near the player, because every point light slows the whole scene.
- Each flame adds about 7,500 triangles. For streets with many lamps, use the lit copy near the player and the plain one far away.
- Pictures: `preview.png` (orange) and `preview-all-colours.png`.
