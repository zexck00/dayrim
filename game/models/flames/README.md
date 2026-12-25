# Dayrim flames

8 pixel-art flames cut from the reference picture, each with 5 looping movements.

| id | name |
|---|---|
| inferno | Inferno Flame (red, orange, yellow) |
| frost | Frost Flame (blue) |
| venom | Venom Flame (green) |
| arcane | Arcane Flame (purple) |
| blossom | Blossom Flame (pink) |
| spirit | Spirit Flame (white) |
| shadow | Shadow Flame (black) |
| tide | Tide Flame (cyan) |

| movement | frames | fps | what it does |
|---|---|---|---|
| idle | 8 | 8 | gentle flicker, a few embers |
| sway | 12 | 10 | leans in the wind, embers blow sideways |
| flare | 12 | 14 | shoots up tall and bright, throws embers, settles |
| dance | 10 | 12 | tongues of flame wave upward, livelier |
| relight | 18 | 12 | dies down to a small glow, then flares back |

Every frame is 64 x 80 px, flame base at row 76, centred. Sheets are horizontal strips, left to right.

Files per flame (`<flame>/`):
- `<flame>_<movement>.png` sprite sheet, transparent
- `<flame>_<movement>.json` frame size, count, fps
- `frames/<movement>/` single frames
- `<flame>_still.png` the cut-out flame, no movement

`gifs/` has 4x preview GIFs. `3d/` has a smooth 3D model (GLB) of each flame with the same 5 movements as clips (see 3d/README.md). `flames.json` lists all flames, palettes and movements.

Three.js: load the sheet with `texture.magFilter = THREE.NearestFilter`, `texture.minFilter = THREE.NearestFilter`,
`texture.repeat.set(1/frames, 1)` and step `texture.offset.x = frame/frames` at the given fps.

Rebuild: `python3 scripts/extract.py <picture> ext && python3 scripts/segment.py ext 7 && python3 scripts/animate.py ext <out>`
