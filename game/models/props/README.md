# Dayrim room props

Four sets of props for Dayrim, made the same way as the lamp posts: 3D models (GLB for Three.js) plus pixel-art sprites drawn from them.

| set | file | pieces |
|---|---|---|
| Furniture | `furniture/furniture.glb` | Oak Table, Spindle Chair, Milking Stool, Long Bench, Tall Bookshelf, Wardrobe, Iron-Bound Chest, Chest of Drawers, Writing Desk, Velvet Armchair |
| Books | `books/books.glb` | Reading Lectern, Pedestal Tome, Candle Stack, Tumbled Pile, Books with Bookends, Spellbook, Open Book, Leather Journal, Strapped Bundle, Rolled Scroll |
| Wall decorations | `wall/wall.glb` | Gilt Painting, Round Mirror, Shield and Swords, Mounted Antlers, Hanging Banner, Pendulum Clock, Candle Sconce, Pine Wreath, Plant Shelf, Treasure Map |
| Beds | `beds/beds.glb` | Straw Pallet, Farmhouse Bed, Four-Poster Bed, Bunk Bed, Royal Bed, Rope Hammock, Camp Cot, Rocking Cradle, Sleigh Bed, Low Futon |

Each set also comes as its own zip (`dayrim-<set>.zip`) with everything below.

## 3D
- `<set>/<set>.glb`: the whole set in one file. Each piece is its own node, named by its id (for example `OakTable`), laid out in a row.
  When you use one piece, set its position back to 0, 0, 0 (`userData.rowOffset` holds the row offset).
- `<set>/3d/<id>.glb`: one piece per file, already at the origin.
- `<set>/3d/<set>3d.json`: names, descriptions, sizes, triangle counts, sockets.
- Metres, +Y up, front faces +Z, one mesh per material, plain colours (no textures), like the lamp posts.
- Floor props (furniture, books, beds) stand on y = 0, centred on their footprint. Beds have the head end on the left (-X) and the long side facing +Z.
- Wall decorations: the back sits flat on the wall at z = 0, origin at the bottom centre. `hangHeight` in the json is a suggested height of the bottom above the floor.
- Candles have empty nodes like the lamp posts: Candle Stack has `flame_socket`, Candle Sconce has `flame_socket_L` and `flame_socket_R`,
  each with `userData.flameHeight` (0.1 to 0.12 m). The lamp posts' README shows how to put the 3D flames on them.

## Pixel-art sprites
- `<set>/sprites/<id>.png`: 80 px per metre (the lamp posts' scale), see-through background, black outline, straight-on level view.
  All sprites in a set share one canvas size; `<set>_sprites.json` gives each piece's `anchor` pixel (where its origin lands).
- `<set>/sprites-30/` (and `books/sprites-large-30/`): the same sprites turned 30 degrees, so the sides and depth show. Same files and json layout; the turned canvases are a little wider.
  The lamp posts now have a matching turned set in `../lamp-posts/sprites-30/`.
- Candles: `<id>_back.png`, `<id>_front.png`, `<id>_mask.png` and socket pixels, same draw order as the lamps (back, flame, front).
  `sprites/flames-tiny/` has the 8 Dayrim flames x 5 movements at quarter size (16 x 20 frames, flame base at row 19) for candles.
- `books/sprites-large/`: the books again at 240 px per metre, for item icons, since at game scale a book is only a few pixels tall.

## Previews
- `<set>/previews/<set>_3d_day_sheet.png`, one picture per piece, and night pictures of the two candle pieces. The candles hold the Dayrim 3D flame (Inferno).
- `<set>/previews/<set>_sprites_sheet.png` and `<set>_sprites_turned30_sheet.png` (lit candles), and `gifs/` with the candles flickering.

## Animations (added 2026-12-23)
Every piece can be used: each GLB holds animation clips (glTF animations), played in Three.js with an `AnimationMixer`.
- One-shot clips (Open, Close, TakeBook ...) are meant to be played once with `LoopOnce` and `clampWhenFinished = true`, so the piece stays open.
  Pairs undo each other (Open / Close, LieDown / GetUp, PullOut / PushIn ...).
- Clips marked (loop) repeat: banner Wave, clock Tick, plant Sway, hammock Swing, cradle Rock.
- Moving parts are their own child nodes (named `<id>_<part>`, such as `Wardrobe_door_L`), with the pivot at the hinge, so you can also turn them yourself.
- Beds: the bedding has a morph target `Pressed` (a body-shaped dent, deepest in the pillow). LieDown blends it in, GetUp out, Pressed holds it.
  Use it with your sleep animation: play LieDown when the character lies down. The bunk bed has Top and Bottom versions.
- Candles (Candle Stack, Candle Sconce): Light / Snuff scale the flame socket nodes, so a flame added to a socket grows in or dies down.
- In the whole-set file (`<set>.glb`) the clips are named `<id>_<clip>`, such as `Wardrobe_Open`.
- `<set>/previews/<set>_animations_sheet.png` shows each piece mid or end of its clips.
- The json lists each piece's clips under `animations` (name, seconds, loop).

| set | piece | clips |
|---|---|---|
| Furniture | Oak Table | Bump, Reset |
| Furniture | Spindle Chair | PullOut, PushIn |
| Furniture | Milking Stool | SitDown, StandUp |
| Furniture | Long Bench | SitDown, StandUp |
| Furniture | Tall Bookshelf | TakeBook, ReturnBook, TakeTwoBooks, ReturnTwoBooks |
| Furniture | Wardrobe | Open, Close |
| Furniture | Iron-Bound Chest | Open, Close |
| Furniture | Chest of Drawers | OpenDrawer, OpenTopDrawer, CloseDrawer, CloseTopDrawer |
| Furniture | Writing Desk | OpenDrawer, CloseDrawer |
| Furniture | Velvet Armchair | SitDown, StandUp |
| Books | Reading Lectern | TurnPage, TurnBack |
| Books | Pedestal Tome | Open, Close |
| Books | Candle Stack | Wobble, Light, Snuff |
| Books | Tumbled Pile | TakeBook, PutBack |
| Books | Books with Bookends | TakeBook, ReturnBook, TakeTwoBooks, ReturnTwoBooks |
| Books | Spellbook | Awaken |
| Books | Open Book | TurnPage, TurnBack |
| Books | Leather Journal | PickUp, PutDown |
| Books | Strapped Bundle | PickUp, PutDown |
| Books | Rolled Scroll | RollUp, Unroll |
| Wall decorations | Gilt Painting | Knock |
| Wall decorations | Round Mirror | Knock |
| Wall decorations | Shield and Swords | TakeSword, ReturnSword |
| Wall decorations | Mounted Antlers | Wobble |
| Wall decorations | Hanging Banner | Wave (loop) |
| Wall decorations | Pendulum Clock | Tick (loop), SetTime |
| Wall decorations | Candle Sconce | Light, Snuff |
| Wall decorations | Pine Wreath | Swing |
| Wall decorations | Plant Shelf | Sway (loop) |
| Wall decorations | Treasure Map | Flutter |
| Beds | Straw Pallet | LieDown, GetUp, Pressed |
| Beds | Farmhouse Bed | LieDown, GetUp, Pressed |
| Beds | Four-Poster Bed | LieDown, GetUp, Pressed |
| Beds | Bunk Bed | LieDownBottom, GetUpBottom, PressedBottom, LieDownTop, GetUpTop, PressedTop |
| Beds | Royal Bed | LieDown, GetUp, Pressed |
| Beds | Rope Hammock | Swing (loop), LieDown, GetUp, Pressed |
| Beds | Camp Cot | LieDown, GetUp, Pressed |
| Beds | Rocking Cradle | LieDown, GetUp, Pressed, Rock (loop) |
| Beds | Sleigh Bed | LieDown, GetUp, Pressed |
| Beds | Low Futon | LieDown, GetUp, Pressed |

The lamp posts got TurnOn / TurnOff the same way (see `../lamp-posts/README.md`).

## Rebuild (`scripts/`)
- `bash make_all.sh <out> <python with bpy> <lamp-posts/sprites/flames-small>` rebuilds everything below in one go.
- `node build_props.mjs <out> [set,set]` builds the GLBs with their animation clips (npm package three 0.170). Designs are in `furniture.mjs`, `books.mjs`, `wall.mjs`, `beds.mjs`; shared helpers in `common.mjs`.
- `python3 render_props.py <out>/<set> <previews dir> [night] [id,id]` renders previews (pip package bpy). It takes the candle flame from `../../flames/3d/inferno.glb`, or from the path in `FLAME`.
- `python3 props_sprites.py <out>/<set> <sprites dir> [pixels per metre] [turn degrees]` draws the sprites (bpy, numpy, Pillow). Turn 0 = straight on, 30 = turned.
- `python3 compose_props.py <lamp-posts/sprites/flames-small> <sprites dir> <previews dir> [zoom]` makes the tiny flames, sheets and GIFs.
- `node pose_check.mjs <out>/<set> <dir>` poses every piece at its clips, for the animations sheet.
- `node lamp_anim.mjs <lamp 3d dir> <out>` adds TurnOn / TurnOff to the lamp post GLBs.
- `viewer3d/` is the viewer page (all four sets in 3D with play buttons, and the sprites).

## Fixed 2026-12-23: parts that faced inwards
- Curved and slanted parts had their surfaces facing inwards, which Three.js leaves out, so they looked hollow. Rebuilt: Milking Stool, Spindle Chair, Writing Desk, Open Book, Reading Lectern, Rolled Scroll, Strapped Bundle, Candle Sconce, Hanging Banner, Mounted Antlers, Pine Wreath, Plant Shelf, Camp Cot, Four-Poster Bed, Rocking Cradle and Rope Hammock, and the four set files.
- Shapes, sizes, sockets and clips are the same, so the new GLBs can simply replace the old ones. The sprites and previews were already right and did not change.

## Lit candles with the flame built in (added 2026-12-23)
- `books/3d-lit/CandleStack_lit.glb` and `wall/3d-lit/CandleSconce_lit.glb`: the same two pieces with the Dayrim 3D flame (Inferno) already inside. The files in `3d/` and the whole-set files are unchanged.
- `3d-lit/<flame>/` holds the same two with the other seven flames (`frost`, `venom`, `arcane`, `blossom`, `spirit`, `shadow`, `tide`), such as `books/3d-lit/frost/CandleStack_lit_frost.glb`. The zips here hold only the orange ones; every colour is in `../lamp-posts/dayrim-lit-lamps-and-candles.zip`.
- The flame shows as soon as the file is loaded. Play `idle` to make it move; Light and Snuff work as before. It casts no light on the room: add a `THREE.PointLight` to the `flame_socket` node for that.
- The lamp posts' README (section "Lit copies") has a code example, and its `scripts/build_lit.mjs` makes these files.
