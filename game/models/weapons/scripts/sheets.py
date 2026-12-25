"""One sheet per group from the per-weapon pictures, with names and holders. Usage: python3 sheets.py <weapons folder with previews/>"""
import json, sys
from PIL import Image, ImageDraw, ImageFont
D = sys.argv[1]; H = json.load(open(f'{D}/who-holds-what.json')); W = {w['id']: w for w in json.load(open(f'{D}/weapons.json'))['weapons']}; C = 280
G = [('heroes', [(i, who) for who, l in H['heroes'].items() for i in l]), ('villains', [(i, who) for who, l in H['villains'].items() for i in l]), ('minions', [(i, who) for who, l in H['minions'].items() for i in l]), ('pickups', [(i, '') for i in H['pickups_and_townsfolk']])]
f1, f2 = ImageFont.load_default(18), ImageFont.load_default(15)
for g, l in G:
    cols = 3 if len(l) < 9 else 6; rows = -(-len(l) // cols); S = Image.new('RGB', (cols * C, rows * (C + 48)), (92, 107, 133)); d = ImageDraw.Draw(S)
    for k, (i, who) in enumerate(l):
        x, y = k % cols * C, k // cols * (C + 48); S.paste(Image.open(f'{D}/previews/{i}.png').resize((C, C), Image.LANCZOS), (x, y)); d.text((x + C / 2, y + C + 2), W[i]['name'], fill=(255, 255, 255), font=f1, anchor='ma'); d.text((x + C / 2, y + C + 24), who, fill=(214, 222, 236), font=f2, anchor='ma')
    S.save(f'{D}/previews/{g}.png', optimize=True)
