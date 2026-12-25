"""Small flames for the lamps, lit pictures, contact sheets and GIFs.
Usage: python3 compose.py <flames dir> <sprites dir> <previews dir>
 - <sprites dir>/flames-small/<flame>/<flame>_<move>.png : the Dayrim flames at half size (32 x 40 frames, base row 38)
 - lit pictures: back + flame (clipped to the mask) + front
"""
import sys, os, json
import numpy as np
from PIL import Image

FL, SP, PV = sys.argv[1], sys.argv[2], sys.argv[3]
os.makedirs(PV, exist_ok=True)
fj = json.load(open(f'{FL}/flames.json'))
FW, FH = fj['frame_width'], fj['frame_height']
SW, SH = FW // 2, FH // 2

def half(fr):
    """2x pixel-art downscale: colours by majority of each 2x2 block, then a fresh 1 px black outline."""
    a = fr.astype(int); H, W = a.shape[:2]
    col = (a[..., 3] > 0) & (a[..., :3].sum(-1) > 40)       # coloured, not outline
    out = np.zeros((H // 2, W // 2, 4), np.uint8)
    for y in range(H // 2):
        for x in range(W // 2):
            bl = a[2 * y:2 * y + 2, 2 * x:2 * x + 2].reshape(4, 4); cm = col[2 * y:2 * y + 2, 2 * x:2 * x + 2].reshape(4)
            if cm.sum() >= 2:
                cs = [tuple(c) for c in bl[cm]]
                out[y, x] = max(set(cs), key=cs.count)
    m = out[..., 3] > 0
    edge = np.zeros_like(m)
    p = np.pad(m, 1)
    for dy, dx in ((0, 1), (0, -1), (1, 0), (-1, 0)): edge |= ~m & p[1 + dy:1 + dy + m.shape[0], 1 + dx:1 + dx + m.shape[1]]
    out[edge] = (0, 0, 0, 255)
    return out

small = {}
for f in fj['flames']:
    for mv in fj['movements']:
        sh = np.array(Image.open(f"{FL}/{f['id']}/{f['id']}_{mv['id']}.png").convert('RGBA'))
        frames = [sh[:, i * FW:(i + 1) * FW] for i in range(mv['frames'])]
        hs = [half(fr) for fr in frames]
        d = f"{SP}/flames-small/{f['id']}"; os.makedirs(d, exist_ok=True)
        Image.fromarray(np.concatenate(hs, 1)).save(f"{d}/{f['id']}_{mv['id']}.png")
        json.dump(dict(flame=f['id'], movement=mv['id'], image=f"{f['id']}_{mv['id']}.png", frame_width=SW, frame_height=SH,
                       frames=mv['frames'], fps=mv['fps'], loop=True, base_row=38,
                       note='Half-size copy of the Dayrim flame for the lamp post sprites. Horizontal strip, left to right.'),
                  open(f"{d}/{f['id']}_{mv['id']}.json", 'w'), indent=1)
        small[(f['id'], mv['id'])] = hs
        small[(f['id'], mv['id'], 'full')] = frames

sj = json.load(open(f'{SP}/lamps_sprites.json'))

def lit(L, flame, move, i):
    back = Image.open(f"{SP}/{L['back']}").convert('RGBA'); front = Image.open(f"{SP}/{L['front']}").convert('RGBA')
    mask = np.array(Image.open(f"{SP}/{L['mask']}").convert('RGBA'))[..., 3] > 0
    W, H = back.size
    layer = np.zeros((H, W, 4), np.uint8)
    full = L['flame_size'] == 'full'
    frs = small[(flame, move, 'full')] if full else small[(flame, move)]
    fr = frs[i % len(frs)]; fh, fw = fr.shape[:2]; base = 76 if full else 38
    for s in L['sockets']:
        x0, y0 = s['x'] - fw // 2, s['y'] - base
        for yy in range(fh):
            for xx in range(fw):
                X, Y = x0 + xx, y0 + yy
                if 0 <= X < W and 0 <= Y < H and fr[yy, xx, 3] and mask[Y, X]: layer[Y, X] = fr[yy, xx]
    img = Image.alpha_composite(back, Image.fromarray(layer))
    return Image.alpha_composite(img, front)

FLAME_FOR = ['inferno', 'frost', 'venom', 'arcane', 'blossom', 'inferno', 'shadow', 'tide', 'inferno', 'spirit']
Z = 2
lamps = sj['lamps']; W, H = lamps[0]['width'], lamps[0]['height']
for kind in ('unlit', 'lit'):
    sheet = Image.new('RGBA', (W * Z * 5, (H + 14) * Z * 2), (52, 62, 92, 255) if kind == 'lit' else (196, 214, 226, 255))
    for i, L in enumerate(lamps):
        im = Image.open(f"{SP}/{L['image']}").convert('RGBA') if kind == 'unlit' else lit(L, FLAME_FOR[i], 'idle', 0)
        sheet.alpha_composite(im.resize((W * Z, H * Z), Image.NEAREST), ((i % 5) * W * Z, (i // 5) * (H + 14) * Z))
    sheet.save(f'{PV}/sprites_{kind}_sheet.png')
# animated GIFs, lit, 2x, on a night background
os.makedirs(f'{PV}/gifs', exist_ok=True)
mv = {m['id']: m for m in fj['movements']}
for i, L in enumerate(lamps):
    frames = []
    for k in range(mv['idle']['frames']):
        bg = Image.new('RGBA', (W, H), (40, 46, 72, 255)); bg.alpha_composite(lit(L, FLAME_FOR[i], 'idle', k))
        frames.append(bg.convert('RGB').resize((W * Z, H * Z), Image.NEAREST))
    frames[0].save(f"{PV}/gifs/{L['id']}_lit.gif", save_all=True, append_images=frames[1:], duration=int(1000 / mv['idle']['fps']), loop=0)
print('done')
