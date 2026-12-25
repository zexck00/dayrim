"""Animation sheets: six moments of every move, ten rows of two strips per picture. Usage: python3 move_sheets.py <weapons folder>"""
import json, sys, subprocess, os
from concurrent.futures import ThreadPoolExecutor
from PIL import Image, ImageDraw
D = sys.argv[1]; os.makedirs(f'{D}/previews/moves', exist_ok=True); L = [(w['id'], a['name']) for w in json.load(open(f'{D}/weapons.json'))['weapons'] for a in w['animations'] if a['name'] not in ('Draw', 'Holster', 'Hit')]
def one(k):
    q = L[k * 20:k * 20 + 20]; f = f'{D}/previews/moves/moves_{k + 1:02d}.png'; subprocess.run(['node', 'draw_moves.mjs', D, f, ','.join('.'.join(x) for x in q)], check=True); im = Image.open(f).convert('RGB'); d = ImageDraw.Draw(im)
    for i, (w, c) in enumerate(q): x, y = i % 2 * 780, i // 2 * 130; d.line([(x, y), (x + 780, y)], fill=(255, 255, 255)); d.line([(x, y), (x, y + 130)], fill=(255, 255, 255)); d.text((x + 4, y + 2), f'{w} {c}', fill=(255, 255, 0))
    im.save(f, optimize=True)
with ThreadPoolExecutor(4) as p: list(p.map(one, range(-(-len(L) // 20))))
print(len(L), 'moves drawn')
