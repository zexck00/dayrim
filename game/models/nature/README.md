# Dayrim nature and sky

126 pieces in 15 sets, made the same way as the lamp posts and the room props: 3D models (GLB for Three.js) plus pixel-art sprites drawn from them. Plain colours, no textures.

| set | file | pieces | width | height | triangles per piece | whole set |
|---|---|---|---|---|---|---|
| Trees | `trees/trees.glb` | 10 | 2.58 to 16.4 m | 2.65 to 26.1 m | 2,246 to 11,729 | 4.4 MB |
| Hills | `hills/hills.glb` | 9 | 17.1 to 77.3 m | 2.95 to 20.2 m | 5,874 to 25,658 | 11.0 MB |
| Waterfalls | `waterfalls/waterfalls.glb` | 8 | 22.8 to 40.8 m | 8.85 to 28.7 m | 23,292 to 35,892 | 17.7 MB |
| Rivers | `rivers/rivers.glb` | 9 | 12 to 48 m | 1.48 to 3.31 m | 3,010 to 18,132 | 7.9 MB |
| Grass and bushes | `plants/plants.glb` | 10 | 1.04 to 2 m | 0.25 to 1.26 m | 676 to 2,616 | 2.3 MB |
| Pebbles | `pebbles/pebbles.glb` | 8 | 0.43 to 1.83 m | 0.06 to 0.53 m | 980 to 4,980 | 0.6 MB |
| Rocks | `rocks/rocks.glb` | 10 | 1.87 to 7.53 m | 0.5 to 3.89 m | 234 to 2,242 | 0.8 MB |
| Cut wood | `cutwood/cutwood.glb` | 9 | 0.87 to 2.22 m | 0.37 to 1.25 m | 96 to 6,240 | 0.7 MB |
| Branches | `branches/branches.glb` | 8 | 0.91 to 3.48 m | 0.1 to 0.85 m | 285 to 1,590 | 0.3 MB |
| Insects | `insects/insects.glb` | 10 | 0.04 to 0.3 m | 0.06 to 0.13 m | 1,096 to 2,736 | 0.7 MB |
| Moon | `moons/moons.glb` | 6 | 6.41 to 9.38 m | 7.92 to 8.33 m | 1,174 to 5,152 | 0.6 MB |
| Sun | `suns/suns.glb` | 5 | 11.9 to 13.4 m | 11.9 to 13.4 m | 2,760 to 16,774 | 1.0 MB |
| Planets | `planets/planets.glb` | 8 | 6.68 to 13.1 m | 6 to 10 m | 4,738 to 9,042 | 1.3 MB |
| Stars | `stars/stars.glb` | 8 | 1.9 to 8.39 m | 1.24 to 5.16 m | 20 to 488 | 0.2 MB |
| Clouds | `clouds/clouds.glb` | 8 | 7.07 to 17.3 m | 2.67 to 9.12 m | 1,494 to 3,271 | 1.0 MB |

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
|---|---|---|---|---|---|
| Trees | Apple Tree (`AppleTree`) | 2.58 x 3.22 x 2.56 | 3,277 | 12 | Sway (loop), Gust, DropApples, RegrowApples |
| Trees | Dwarf Pine (`DwarfPine`) | 3.32 x 2.65 x 1.61 | 3,090 | 5 | Sway (loop), Gust |
| Trees | Little Palm (`LittlePalm`) | 2.84 x 2.84 x 2.74 | 2,246 | 5 | Sway (loop), Gust |
| Trees | Cherry Blossom (`CherryBlossom`) | 6.15 x 5.71 x 5.35 | 4,144 | 4 | Sway (loop), Gust |
| Trees | Silver Birch (`SilverBirch`) | 3.63 x 8.23 x 3.38 | 4,792 | 5 | Sway (loop), Gust |
| Trees | Mountain Spruce (`MountainSpruce`) | 4.18 x 9 x 4.08 | 2,250 | 4 | Sway (loop), Gust |
| Trees | Autumn Maple (`AutumnMaple`) | 6.03 x 7.06 x 6.1 | 3,949 | 4 | Sway (loop), Gust |
| Trees | Great Oak (`GreatOak`) | 16.4 x 14 x 15.4 | 9,237 | 5 | Sway (loop), Gust |
| Trees | Weeping Willow (`WeepingWillow`) | 12.6 x 11.8 x 12.2 | 7,782 | 4 | Sway (loop), Gust |
| Trees | Giant Redwood (`GiantRedwood`) | 9.47 x 26.1 x 10.1 | 11,729 | 6 | Sway (loop), Gust |
| Hills | Meadow Knoll (`MeadowKnoll`) | 17.1 x 2.95 x 15 | 5,874 | 13 | Breeze (loop) |
| Hills | Rocky Knoll (`RockyKnoll`) | 18.2 x 4.99 x 16.4 | 7,728 | 13 | Breeze (loop) |
| Hills | Sunken Dell (`SunkenDell`) | 20.9 x 3.66 x 20.9 | 9,756 | 13 | Breeze (loop) |
| Hills | Terraced Hill (`TerracedHill`) | 39.2 x 7.89 x 35.2 | 18,078 | 14 | Breeze (loop) |
| Hills | Spiral Hill (`SpiralHill`) | 36.6 x 9.06 x 34.4 | 15,828 | 14 | Breeze (loop) |
| Hills | Saddle Hill (`SaddleHill`) | 42.6 x 7.76 x 27.2 | 13,816 | 14 | Breeze (loop) |
| Hills | Long Ridge (`LongRidge`) | 77.3 x 12.2 x 26.8 | 19,596 | 14 | Breeze (loop) |
| Hills | Broad Plateau (`BroadPlateau`) | 63.1 x 10.8 x 51.8 | 22,970 | 14 | Breeze (loop) |
| Hills | Lookout Peak (`LookoutPeak`) | 67 x 20.2 x 67.7 | 25,658 | 13 | Breeze (loop) |
| Waterfalls | Forest Fall (`ForestFall`) | 22.8 x 8.85 x 28 | 23,292 | 37 | Flow (loop) |
| Waterfalls | Ribbon Fall (`RibbonFall`) | 27 x 20.5 x 31.3 | 24,983 | 37 | Flow (loop) |
| Waterfalls | Curtain Fall (`CurtainFall`) | 33 x 12.9 x 31.6 | 31,103 | 37 | Flow (loop) |
| Waterfalls | Stepped Cascade (`SteppedCascade`) | 27.4 x 16.6 x 39.3 | 35,892 | 35 | Flow (loop) |
| Waterfalls | Twin Falls (`TwinFalls`) | 30.9 x 15.6 x 32.6 | 30,653 | 40 | Flow (loop) |
| Waterfalls | Horseshoe Fall (`HorseshoeFall`) | 38 x 15 x 35.5 | 35,270 | 37 | Flow (loop) |
| Waterfalls | Leaping Fall (`LeapingFall`) | 25.5 x 17.8 x 35 | 25,734 | 35 | Flow (loop) |
| Waterfalls | Thunder Fall (`ThunderFall`) | 40.8 x 28.7 x 41.5 | 35,579 | 37 | Flow (loop) |
| Rivers | Long Reach (`LongReach`) | 40 x 1.64 x 19.1 | 10,700 | 23 | Flow (loop) |
| Rivers | Short Reach (`ShortReach`) | 12 x 1.48 x 19 | 3,010 | 20 | Flow (loop) |
| Rivers | Left Bend (`LeftBend`) | 28.2 x 1.63 x 25 | 6,472 | 23 | Flow (loop) |
| Rivers | Right Bend (`RightBend`) | 28.2 x 1.59 x 24.8 | 6,658 | 22 | Flow (loop) |
| Rivers | Winding Reach (`Winding`) | 42.6 x 1.75 x 27.6 | 12,844 | 23 | Flow (loop) |
| Rivers | Rapids (`Rapids`) | 40 x 3.31 x 19.3 | 18,132 | 19 | Flow (loop) |
| Rivers | River Island (`RiverIsland`) | 48 x 2.46 x 27.9 | 17,012 | 23 | Flow (loop) |
| Rivers | Stepping Stones (`SteppingStones`) | 24 x 1.64 x 19.2 | 6,792 | 24 | Flow (loop) |
| Rivers | Lake (`LakeEnd`) | 43.9 x 1.71 x 43.8 | 12,651 | 22 | Flow (loop) |
| Grass and bushes | Meadow Grass (`MeadowGrass`) | 1.39 x 0.35 x 1.57 | 900 | 3 | Breeze (loop), Rustle |
| Grass and bushes | Tall Grass (`TallGrass`) | 1.53 x 1.15 x 1.69 | 980 | 3 | Breeze (loop), Rustle |
| Grass and bushes | Golden Grass (`GoldenGrass`) | 1.41 x 1.08 x 1.5 | 1,552 | 3 | Breeze (loop), Rustle |
| Grass and bushes | Blue Fescue (`BlueFescue`) | 1.04 x 0.41 x 1.06 | 1,100 | 2 | Breeze (loop), Rustle |
| Grass and bushes | Clover Patch (`CloverPatch`) | 1.21 x 0.25 x 1.17 | 1,670 | 4 | Breeze (loop), Rustle |
| Grass and bushes | Round Bush (`RoundBush`) | 1.87 x 1.15 x 1.74 | 1,772 | 3 | Breeze (loop), Rustle |
| Grass and bushes | Berry Bush (`BerryBush`) | 1.76 x 1.14 x 1.5 | 2,568 | 4 | Breeze (loop), Rustle, PickBerries, RegrowBerries |
| Grass and bushes | Rose Bush (`RoseBush`) | 1.66 x 1.26 x 1.32 | 2,616 | 5 | Breeze (loop), Rustle |
| Grass and bushes | Fern Clump (`FernClump`) | 1.66 x 0.42 x 1.73 | 676 | 2 | Breeze (loop), Rustle |
| Grass and bushes | Trimmed Hedge (`TrimmedHedge`) | 2 x 1.19 x 0.94 | 1,868 | 3 | Breeze (loop), Rustle |
| Pebbles | River Pebbles (`RiverPebbles`) | 1.38 x 0.11 x 1.13 | 2,560 | 7 | Scatter, Gather |
| Pebbles | Pebble Pile (`PebblePile`) | 0.79 x 0.41 x 0.84 | 4,980 | 8 | Scatter, Gather |
| Pebbles | Stone Stack (`StoneStack`) | 0.43 x 0.53 x 0.37 | 980 | 6 | Wobble, Topple, Rebuild |
| Pebbles | Beach Pebbles (`BeachPebbles`) | 1.31 x 0.09 x 1.02 | 2,276 | 9 | Scatter, Gather |
| Pebbles | Path Gravel (`PathGravel`) | 1.83 x 0.06 x 0.82 | 1,480 | 6 | Scatter, Gather |
| Pebbles | Mossy Pebbles (`MossyPebbles`) | 1.28 x 0.16 x 1.02 | 3,570 | 6 | Scatter, Gather |
| Pebbles | Coloured Pebbles (`ColourPebbles`) | 0.94 x 0.07 x 0.65 | 1,280 | 8 | Scatter, Gather |
| Pebbles | Speckled Stones (`SpeckledStones`) | 0.98 x 0.28 x 0.83 | 3,528 | 7 | Scatter, Gather |
| Rocks | Field Boulder (`FieldBoulder`) | 1.98 x 1.05 x 1.98 | 234 | 2 | Rumble |
| Rocks | Mossy Boulder (`MossyBoulder`) | 3.65 x 1.94 x 3.34 | 700 | 4 | Rumble |
| Rocks | Flat Rock (`FlatRock`) | 3.23 x 0.5 x 2.07 | 676 | 3 | Rumble |
| Rocks | Rock Spire (`RockSpire`) | 2.9 x 3.89 x 2.16 | 1,338 | 3 | Rumble |
| Rocks | Rock Cluster (`RockCluster`) | 3.66 x 1.21 x 2.99 | 928 | 4 | Rumble |
| Rocks | Balanced Rocks (`BalancedRocks`) | 2.05 x 2.75 x 2.12 | 802 | 6 | Teeter, Rumble |
| Rocks | Rock Arch (`RockArch`) | 7.53 x 3.82 x 2.41 | 2,080 | 3 | Rumble |
| Rocks | Cracked Boulder (`CrackedBoulder`) | 2.28 x 1.48 x 1.83 | 2,242 | 16 | Break, Rebuild |
| Rocks | Crystal Rock (`CrystalRock`) | 1.87 x 1.86 x 1.94 | 458 | 3 | Pulse (loop), Rumble |
| Rocks | Basalt Columns (`BasaltColumns`) | 2.9 x 2.3 x 2.72 | 288 | 3 | Rumble |
| Cut wood | Sawn Log (`SawnLog`) | 1.72 x 0.63 x 0.6 | 360 | 3 | Roll, RollBack |
| Cut wood | Log Pile (`LogPile`) | 2.04 x 1.09 x 1.2 | 1,440 | 6 | RollOff, PutBack |
| Cut wood | Split Firewood (`SplitFirewood`) | 0.87 x 0.37 x 0.93 | 96 | 12 | Collect, Drop |
| Cut wood | Firewood Rack (`FirewoodRack`) | 2.05 x 1.25 x 0.54 | 6,240 | 8 | TakeLog, ReturnLog |
| Cut wood | Chopping Block (`ChoppingBlock`) | 1.43 x 1.01 x 1.31 | 514 | 6 | TakeAxe, ReturnAxe |
| Cut wood | Tree Stump (`TreeStump`) | 2.05 x 0.47 x 2.09 | 1,319 | 7 | PickMushrooms, GrowMushrooms |
| Cut wood | Plank Stack (`PlankStack`) | 2.22 x 0.43 x 0.8 | 1,824 | 4 | TakePlank, ReturnPlank |
| Cut wood | Wood Slices (`WoodSlices`) | 1.2 x 0.45 x 0.88 | 560 | 6 | TipOver, StandUp |
| Cut wood | Half-Log Bench (`HalfLogBench`) | 1.7 x 0.46 x 0.44 | 204 | 4 | SitDown, StandUp |
| Branches | Forked Branch (`ForkedBranch`) | 1.06 x 0.1 x 0.41 | 285 | 2 | PickUp, PutDown |
| Branches | Twig Bundle (`TwigBundle`) | 1.15 x 0.25 x 0.28 | 1,590 | 3 | PickUp, PutDown |
| Branches | Stick Pile (`StickPile`) | 0.91 x 0.17 x 1.07 | 810 | 3 | PickUp, PutDown |
| Branches | Leafy Branch (`LeafyBranch`) | 1.36 x 0.23 x 0.79 | 621 | 4 | PickUp, PutDown |
| Branches | Mossy Branch (`MossyBranch`) | 1.86 x 0.22 x 0.73 | 766 | 4 | PickUp, PutDown |
| Branches | Driftwood (`Driftwood`) | 2.16 x 0.46 x 0.66 | 734 | 2 | PickUp, PutDown |
| Branches | Broken Bough (`BrokenBough`) | 3.48 x 0.85 x 1.51 | 1,188 | 4 | PickUp, PutDown |
| Branches | Pine Branch (`PineBranch`) | 1.3 x 0.24 x 0.74 | 917 | 5 | PickUp, PutDown |
| Insects | Orange Butterfly (`OrangeButterfly`) | 0.3 x 0.1 x 0.21 | 1,814 | 12 | Fly (loop), Rest (loop) |
| Insects | Blue Butterfly (`BlueButterfly`) | 0.28 x 0.1 x 0.25 | 1,862 | 12 | Fly (loop), Rest (loop) |
| Insects | Ladybird (`Ladybird`) | 0.12 x 0.06 x 0.13 | 1,834 | 11 | Walk (loop), Fly (loop), OpenShell, CloseShell |
| Insects | Bumblebee (`Bumblebee`) | 0.18 x 0.08 x 0.15 | 1,760 | 7 | Fly (loop), Walk (loop) |
| Insects | Dragonfly (`Dragonfly`) | 0.28 x 0.06 x 0.23 | 1,324 | 17 | Fly (loop), Rest (loop) |
| Insects | Red Ant (`RedAnt`) | 0.12 x 0.13 x 0.17 | 1,096 | 5 | Walk (loop), DropLeaf, PickLeaf |
| Insects | Stag Beetle (`StagBeetle`) | 0.15 x 0.06 x 0.23 | 1,504 | 7 | Walk (loop), Snap |
| Insects | Firefly (`Firefly`) | 0.14 x 0.06 x 0.12 | 1,102 | 11 | Fly (loop), Blink (loop) |
| Insects | Grasshopper (`Grasshopper`) | 0.07 x 0.09 x 0.23 | 1,424 | 10 | Walk (loop), Jump |
| Insects | Caterpillar (`Caterpillar`) | 0.04 x 0.06 x 0.22 | 2,736 | 25 | Crawl (loop), LookUp |
| Moon | Full Moon (`FullMoon`) | 7.99 x 7.98 x 7.87 | 4,164 | 3 | Turn (loop) |
| Moon | Half Moon (`HalfMoon`) | 8 x 7.98 x 7.97 | 4,224 | 5 | Rock (loop) |
| Moon | Crescent Moon (`CrescentMoon`) | 6.41 x 7.99 x 2 | 1,174 | 4 | Swing (loop) |
| Moon | Blood Moon (`BloodMoon`) | 8.02 x 7.92 x 7.97 | 4,236 | 3 | Turn (loop) |
| Moon | Harvest Moon (`HarvestMoon`) | 8 x 8 x 8.04 | 4,070 | 3 | Turn (loop) |
| Moon | Broken Moon (`BrokenMoon`) | 9.38 x 8.33 x 8 | 5,152 | 11 | Drift (loop) |
| Sun | Golden Sun (`GoldenSun`) | 13.4 x 13.4 x 7.98 | 2,774 | 5 | Shine (loop) |
| Sun | Sunset Sun (`SunsetSun`) | 12.8 x 12.8 x 7.98 | 2,760 | 5 | Shine (loop) |
| Sun | Flaming Sun (`FlareSun`) | 13.3 x 13.3 x 8.02 | 16,774 | 5 | Shine (loop) |
| Sun | Winter Sun (`WinterSun`) | 11.9 x 11.9 x 6.78 | 3,670 | 6 | Shine (loop) |
| Sun | Eclipse (`EclipseSun`) | 13.3 x 13 x 8.3 | 3,966 | 6 | Shine (loop), MoonLeaves, MoonCovers |
| Planets | Ringed Planet (`RingedPlanet`) | 13.1 x 7.35 x 13 | 5,060 | 6 | Spin (loop) |
| Planets | Striped Giant (`StripedGiant`) | 9.98 x 10 x 10 | 5,260 | 4 | Spin (loop) |
| Planets | Green World (`GreenWorld`) | 8.37 x 8.64 x 8.58 | 6,612 | 5 | Spin (loop) |
| Planets | Red Desert Planet (`RedDesert`) | 6.8 x 6.75 x 6.8 | 4,738 | 5 | Spin (loop) |
| Planets | Ice World (`IceWorld`) | 7.19 x 7.2 x 7.19 | 5,764 | 3 | Spin (loop) |
| Planets | Lava World (`LavaWorld`) | 6.79 x 6.77 x 6.8 | 9,042 | 4 | Spin (loop) |
| Planets | Violet Planet (`VioletPlanet`) | 10.5 x 6 x 8.1 | 5,102 | 6 | Spin (loop) |
| Planets | Candy Planet (`CandyPlanet`) | 6.68 x 6.72 x 6.79 | 5,600 | 5 | Spin (loop) |
| Stars | Gold Star (`GoldStar`) | 1.9 x 1.81 x 0.64 | 20 | 2 | Twinkle (loop), Spin |
| Stars | Sparkle Star (`SparkleStar`) | 2.4 x 2.4 x 0.4 | 32 | 4 | Twinkle (loop) |
| Stars | North Star (`NorthStar`) | 3.6 x 3.6 x 0.68 | 432 | 4 | Twinkle (loop) |
| Stars | Shooting Star (`ShootingStar`) | 5.69 x 1.24 x 0.48 | 278 | 3 | Glide (loop), Shoot |
| Stars | Star Cluster (`StarCluster`) | 8.39 x 5.07 x 2.17 | 272 | 12 | Twinkle (loop) |
| Stars | Constellation (`Constellation`) | 6.16 x 5.16 x 0.26 | 244 | 7 | Twinkle (loop) |
| Stars | Twin Stars (`TwinStars`) | 3.61 x 2.44 x 0.6 | 400 | 4 | Circle (loop) |
| Stars | Star Dust (`StarDust`) | 3.66 x 2.65 x 0.64 | 488 | 8 | Twinkle (loop), Burst |
| Clouds | Puffy Cloud (`PuffCloud`) | 7.07 x 2.67 x 3.87 | 1,494 | 3 | Drift (loop) |
| Clouds | Long Cloud (`LongCloud`) | 17.3 x 3.5 x 4.52 | 2,312 | 3 | Drift (loop) |
| Clouds | Tower Cloud (`TowerCloud`) | 9.92 x 9.12 x 4.86 | 3,271 | 3 | Drift (loop) |
| Clouds | Wispy Cloud (`WispyCloud`) | 12.9 x 2.97 x 2.44 | 1,680 | 2 | Drift (loop) |
| Clouds | Rain Cloud (`RainCloud`) | 10.8 x 5.07 x 3.99 | 2,530 | 6 | Drift (loop) |
| Clouds | Storm Cloud (`StormCloud`) | 13.2 x 7.9 x 5.21 | 2,228 | 5 | Lightning (loop), Drift (loop) |
| Clouds | Sunset Cloud (`SunsetCloud`) | 11.6 x 3.01 x 4.02 | 1,768 | 3 | Drift (loop) |
| Clouds | Snow Cloud (`SnowCloud`) | 8.04 x 4.66 x 3.9 | 2,281 | 6 | Drift (loop) |

## Pixel-art sprites
`<set>/sprites/<id>.png` is straight on, `<set>/sprites-30/<id>.png` is turned 30 degrees (ground sets only, since the sky faces the player). See-through background and black outline, like the lamp posts. Each picture has its own size, and `<set>_sprites.json` gives its `anchor`, the pixel where the piece's origin lands.

| set | pixels per metre | camera | larger copies |
|---|---|---|---|
| Trees | 80 | level camera |  |
| Hills | 40 | camera looking down 25 degrees |  |
| Waterfalls | 40 | camera looking down 25 degrees |  |
| Rivers | 40 | camera looking down 40 degrees |  |
| Grass and bushes | 80 | level camera |  |
| Pebbles | 80 | camera looking down 35 degrees | `sprites-large/` and `sprites-large-30/`, 240 pixels per metre |
| Rocks | 80 | level camera |  |
| Cut wood | 80 | level camera |  |
| Branches | 80 | camera looking down 35 degrees | `sprites-large/` and `sprites-large-30/`, 240 pixels per metre |
| Insects | 80 | camera looking down 35 degrees | `sprites-large/` and `sprites-large-30/`, 640 pixels per metre |
| Moon | 40 | level camera |  |
| Sun | 40 | level camera |  |
| Planets | 40 | level camera |  |
| Stars | 80 | level camera |  |
| Clouds | 40 | level camera |  |

80 is the lamp posts' scale. The big sets are at half that, because at 80 the widest hill would be almost 6,000 pixels wide. The sprites are still pictures: they are not animated.

## Previews
In `<set>/previews/`: one picture per piece, `<set>_3d_sheet.png`, `<set>_animations_sheet.png` (each clip part way through), `<set>_sprites_sheet.png` and `<set>_sprites_turned30_sheet.png`.

## Rebuild (`scripts/`)
- `bash make_all.sh <work folder> <python with bpy>` rebuilds the models, sprites and previews. It needs the npm packages three 0.170 and meshoptimizer (`light_copies.mjs` also @gltf-transform/core, functions and extensions), and the pip packages bpy, numpy and Pillow.
- `node build_nature.mjs <out> [set,set]` builds the GLBs. The designs are in `trees.mjs`, `hills.mjs`, `waterfalls.mjs`, `rivers.mjs`, `channel.mjs` (moving water), `plants.mjs`, `stones.mjs`, `wood.mjs`, `insects.mjs` and `sky.mjs`.
- `node final_check.mjs <nature folder> <set>` opens every file the way Three.js does, plays every clip and compares it with the json. `node stage.mjs <out> -` checks that all river and waterfall pieces fit together.
- `viewer3d/` is the viewer page's code, with the valley's layout in `app.js` (`CHAIN` and `LAND`). It reads smaller copies of the models (rounded coordinates, made by `light_copies.mjs`) and packed sprites (made by `pack_page.py`), so that it loads faster. For the game, use the files in the set folders.
