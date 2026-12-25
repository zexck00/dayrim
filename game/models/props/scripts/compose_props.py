"""Contact sheets for a prop set's sprites, and lit candles (quarter-size Dayrim flames).
Usage: python3 compose_props.py <lamp posts flames-small dir> <sprites dir> <previews dir> [zoom]
 - <sprites dir>/flames-tiny/<flame>/<flame>_<move>.png : the Dayrim flames at quarter size (16 x 20 frames, base row 19),
   made from the lamp posts' half-size flames, for candles.
 - sprites sheet (unlit) and, for pieces with candles, lit pictures and an idle GIF.
"""
import sys, os, json, glob
import numpy as np
from PIL import Image, ImageDraw

SMALL, SP, PV = sys.argv[1], sys.argv[2], sys.argv[3]
Z = int(sys.argv[4]) if len(sys.argv) > 4 else 2
os.makedirs(PV, exist_ok=True)
sj = json.load(open(glob.glob(f'{SP}/*_sprites.json')[0]))
W, H = sj['width'], sj['height']
pieces = sj['pieces']

def half(fr):
    """2x pixel-art downscale: colours by majority of each 2x2 block, then a fresh 1 px black outline."""
    a = fr.astype(int); h, w = a.shape[:2]
    col = (a[..., 3] > 0) & (a[..., :3].sum(-1) > 40)
    out = np.zeros((h // 2, w // 2, 4), np.uint8)
    for y in range(h // 2):
        for x in range(w // 2):
            bl = a[2 * y:2 * y + 2, 2 * x:2 * x + 2].reshape(4, 4); cm = col[2 * y:2 * y + 2, 2 * x:2 * x + 2].reshape(4)
            if cm.sum() >= 1:
                cs = [tuple(c) for c in bl[cm]]
                out[y, x] = max(set(cs), key=cs.count)
    m = out[..., 3] > 0
    edge = np.zeros_like(m); p = np.pad(m, 1)
    for dy, dx in ((0, 1), (0, -1), (1, 0), (-1, 0)): edge |= ~m & p[1 + dy:1 + dy + m.shape[0], 1 + dx:1 + dx + m.shape[1]]
    out[edge] = (0, 0, 0, 255)
    return out

tiny = {}
moves = {'idle': (8, 8), 'sway': (12, 10), 'flare': (12, 14), 'dance': (10, 12), 'relight': (18, 12)}
if any(p.get('sockets') for p in pieces):
    for fd in sorted(glob.glob(f'{SMALL}/*/')):
        f = os.path.basename(fd.rstrip('/'))
        for mv, (n, fps) in moves.items():
            sh = np.array(Image.open(f'{fd}/{f}_{mv}.png').convert('RGBA'))
            fw = sh.shape[1] // n
            frs = [half(sh[:, i * fw:(i + 1) * fw]) for i in range(n)]
            d = f'{SP}/flames-tiny/{f}'; os.makedirs(d, exist_ok=True)
            Image.fromarray(np.concatenate(frs, 1)).save(f'{d}/{f}_{mv}.png')
            json.dump(dict(flame=f, movement=mv, image=f'{f}_{mv}.png', frame_width=frs[0].shape[1], frame_height=frs[0].shape[0],
                           frames=n, fps=fps, loop=True, base_row=19,
                           note='Quarter-size copy of the Dayrim flame for candles. Horizontal strip, left to right.'),
                      open(f'{d}/{f}_{mv}.json', 'w'), indent=1)
            tiny[(f, mv)] = frs

def lit(L, flame, move, i):
    back = Image.open(f"{SP}/{L['back']}").convert('RGBA'); front = Image.open(f"{SP}/{L['front']}").convert('RGBA')
    mask = np.array(Image.open(f"{SP}/{L['mask']}").convert('RGBA'))[..., 3] > 0
    layer = np.zeros((H, W, 4), np.uint8)
    frs = tiny[(flame, move)]; fr = frs[i % len(frs)]; fh, fw = fr.shape[:2]
    for s in L['sockets']:
        x0, y0 = s['x'] - fw // 2, s['y'] - 19
        for yy in range(fh):
            for xx in range(fw):
                X, Y = x0 + xx, y0 + yy
                if 0 <= X < W and 0 <= Y < H and fr[yy, xx, 3] and mask[Y, X]: layer[Y, X] = fr[yy, xx]
    return Image.alpha_composite(Image.alpha_composite(back, Image.fromarray(layer)), front)

cols = 5; rows = (len(pieces) + cols - 1) // cols; lab = 16
sheet = Image.new('RGBA', (W * Z * cols, (H * Z + lab) * rows), (196, 214, 226, 255))
dr = ImageDraw.Draw(sheet)
for i, L in enumerate(pieces):
    im = lit(L, 'inferno', 'idle', 0) if L.get('sockets') and tiny else Image.open(f"{SP}/{L['image']}").convert('RGBA')
    x, y = (i % cols) * W * Z, (i // cols) * (H * Z + lab)
    sheet.alpha_composite(im.resize((W * Z, H * Z), Image.NEAREST), (x, y))
    dr.text((x + 4, y + H * Z + 2), L['name'], fill=(30, 34, 44, 255))
sheet.save(f"{PV}/{sj['set']}_sprites_sheet.png")
if tiny:
    os.makedirs(f'{PV}/gifs', exist_ok=True)
    for L in pieces:
        if not L.get('sockets'): continue
        frames = []
        for k in range(8):
            bg = Image.new('RGBA', (W, H), (40, 46, 72, 255)); bg.alpha_composite(lit(L, 'inferno', 'idle', k))
            frames.append(bg.convert('RGB').resize((W * Z * 2, H * Z * 2), Image.NEAREST))
        frames[0].save(f"{PV}/gifs/{L['id']}_lit.gif", save_all=True, append_images=frames[1:], duration=125, loop=0)
print('done', sj['set'])
