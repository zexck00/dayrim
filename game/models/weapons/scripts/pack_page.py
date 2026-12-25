"""Packs what the viewer page reads into few files. Usage: python3 pack_page.py <weapons folder> <page folder>"""
import json, sys, os, base64
D, P = sys.argv[1:3]; J = json.load(open(f'{D}/weapons.json')); H = json.load(open(f'{D}/who-holds-what.json')); S = {s['id']: s for s in json.load(open(f'{D}/sprites/sprites.json'))['weapons']}; os.makedirs(f'{P}/sprites', exist_ok=True); os.makedirs(f'{P}/models', exist_ok=True)
order = [(g, w, who) for g, k in (('heroes', 'heroes'), ('villains', 'villains'), ('minions', 'minions')) for who, l in H[k].items() for w in l] + [('pickups', w, None) for w in H['pickups_and_townsfolk']]; W = {w['id']: w for w in J['weapons']}
out = [dict(id=i, name=W[i]['name'], description=W[i]['description'], group=g, holder=who, element=W[i].get('element'), view=W[i].get('view') or [62, 14], size=W[i]['size'], triangles=W[i]['triangles'], animations=[{k: v for k, v in a.items() if k != 'sounds'} for a in W[i]['animations']]) for g, i, who in order]
json.dump({'weapons': out}, open(f'{P}/models/weapons.json', 'w'), separators=(',', ':'))
for g in ('heroes', 'villains', 'minions', 'pickups'): json.dump([dict(id=i, width=S[i]['width'], height=S[i]['height'], src='data:image/png;base64,' + base64.b64encode(open(f'{D}/sprites/{i}.png', 'rb').read()).decode()) for q, i, _ in order if q == g], open(f'{P}/sprites/{g}.json', 'w'), separators=(',', ':'))
print(len(out), 'weapons packed')
