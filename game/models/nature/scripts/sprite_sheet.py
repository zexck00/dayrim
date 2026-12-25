"""Contact sheet of a set's sprites. Usage: python3 sprite_sheet.py <sprites dir> <out.png> [cell px] [night]"""
import sys, json, glob
from PIL import Image, ImageDraw
d, out = sys.argv[1], sys.argv[2]; C = int(sys.argv[3]) if len(sys.argv) > 3 else 320; sj = json.load(open(glob.glob(f'{d}/*_sprites.json')[0])); P = sj['pieces']
bg = (24, 30, 62) if sj['set'] in ('moons', 'planets', 'stars') else (196, 214, 226); cols = min(5, len(P)) if max(p['width'] / p['height'] for p in P) < 2.2 else 3; cw = C if cols == 5 else int(C * 1.6); rows = (len(P) + cols - 1) // cols
big = max(max(p['width'] / cw, p['height'] / C) for p in P); S = 1 / -(-big // 1) if big > 1 else max(1, int(1 / big))   # one scale for the whole sheet, whole steps only
s = Image.new('RGB', (cols * cw, rows * (C + 18)), bg); dr = ImageDraw.Draw(s)
for i, p in enumerate(P):
    im = Image.open(f"{d}/{p['image']}").convert('RGBA'); im = im.resize((max(1, round(im.width * S)), max(1, round(im.height * S))), Image.NEAREST); x, y = i % cols * cw, i // cols * (C + 18)
    s.paste(im, (x + (cw - im.width) // 2, y + C - im.height), im); dr.text((x + 4, y + C + 3), p['name'], fill=(235, 235, 240) if bg[0] < 100 else (30, 34, 44))
s.save(out); print(out, s.size, 'scale', S)
