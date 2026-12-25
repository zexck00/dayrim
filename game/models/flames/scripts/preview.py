"""python3 preview.py <glb dir> <flames.json> out.png  -> all 8 flames: from the front, and from above while they dance"""
import sys, os, json, math, subprocess, tempfile, numpy as np, ras
from concurrent.futures import ThreadPoolExecutor
from PIL import Image, ImageDraw, ImageFont
G, J, OUT = sys.argv[1:4]; H = os.path.dirname(os.path.abspath(__file__)); F = json.load(open(J))['flames']; W0, H0 = 240, 300
S = lambda c: np.where(c <= .0031308, c*12.92, 1.055*np.clip(c, 1e-9, None)**(1/2.4)-.055); I = Image.new('RGB', (W0*len(F), H0*2+40), (23, 19, 18)); d = ImageDraw.Draw(I)
def one(f):
    t = tempfile.mktemp(); subprocess.run(['node', H+'/posed.mjs', f'{G}/{f["id"]}.glb', t, 'idle:.33', 'dance:.55'], check=True); b = open(t, 'rb').read(); n = np.frombuffer(b, np.uint32, 2, 4); o = 12; r = []
    for l, (a, h) in zip(n, ((0, .8), (.6, 2.1))): x = np.frombuffer(b, np.float32, l, o).reshape(-1, 6); o += 4*l; r.append(ras.view(x[:, :3], np.arange(len(x)).reshape(-1, 3), S(x[:, 3:]), (2.6*math.sin(a), h, 2.6*math.cos(a)), tgt=(0, .55, 0), f=3.6, W=W0, H=H0))
    return r
for i, f in enumerate(F):
    if len(sys.argv) > 4 and str(i % 4) != sys.argv[4]: continue
    r = one(f); [I.paste(Image.fromarray((np.clip(x, 0, 1)*255).astype(np.uint8)), (W0*i, H0*k)) for k, x in enumerate(r)]
    d.text((W0*i+W0/2, H0*2+18), f['name'], fill=(246, 236, 228), anchor='mm', font=ImageFont.load_default(17))
I.save(OUT)
