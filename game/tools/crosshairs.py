#!/usr/bin/env python3
"""Pack the owner's crosshair art (ASSETS/others/crosshair) into one atlas for the game.

The art comes in three variants of 110 crosshairs, 32 x 32, all greyscale:
  black bg solid         a mask: grey level is how visible a pixel is
  trans bg solid         opaque grey lines with shading
  trans bg transluscent  the same lines, partly see-through
Numbers 56 to 110 repeat 1 to 55 except four (81, 85, 90, 103), so the atlas keeps 59 shapes.

Output: game/sprites/crosshair/crosshairs.png, 59 columns x 3 rows of 32 x 32 cells:
  row 0  mask, as white with the grey level as alpha (tinted and glowing in the game)
  row 1  solid, grey shading with full alpha (tinted, with an outline)
  row 2  translucent, as drawn (tinted, soft)
The column order is IDS below; the game keeps the same list (XH_IDS in render.js).
Run from the repository root: python3 game/tools/crosshairs.py
"""
import os, sys
from PIL import Image

SRC = 'ASSETS/others/crosshair'
OUT = 'game/sprites/crosshair/crosshairs.png'
IDS = list(range(1, 56)) + [81, 85, 90, 103]
C = 32

def load(folder, name, n):
    return Image.open(f'{SRC}/{folder}/{name} ({n}).png')

def main():
    if not os.path.isdir(SRC):
        sys.exit('run from the repository root (no ' + SRC + ')')
    atlas = Image.new('RGBA', (C * len(IDS), C * 3), (0, 0, 0, 0))
    for col, n in enumerate(IDS):
        mask = load('black bg solid', 'Crosshair Alpha Mask', n).convert('L')
        white = Image.new('RGBA', (C, C), (255, 255, 255, 0))
        white.putalpha(mask)
        atlas.paste(white, (col * C, 0))
        atlas.paste(load('trans bg solid', 'Crosshair Solid', n).convert('RGBA'), (col * C, C))
        atlas.paste(load('trans bg transluscent', 'Crosshair Transluscent', n).convert('RGBA'), (col * C, 2 * C))
    os.makedirs(os.path.dirname(OUT), exist_ok=True)
    atlas.save(OUT, optimize=True)
    print('wrote', OUT, atlas.size, os.path.getsize(OUT), 'bytes')

if __name__ == '__main__':
    main()
