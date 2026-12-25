"""Packs what the viewer page reads into few files. Usage: python3 pack_page.py <nature folder> <page folder>"""
import json, sys, os, base64
N, P = sys.argv[1:3]; SETS = "trees hills waterfalls rivers plants pebbles rocks cutwood branches insects moons suns planets stars clouds".split(); os.makedirs(f'{P}/sprites', exist_ok=True)
json.dump({s: json.load(open(f'{N}/{s}/3d/{s}3d.json')) for s in SETS}, open(f'{P}/models/sets.json', 'w'), separators=(',', ':'))
for s in SETS:
    big = '-large' if os.path.isdir(f'{N}/{s}/sprites-large') else ''
    for t in ('', '-30'):
        d = f'{N}/{s}/sprites{big}{t}'
        if not os.path.isdir(d): continue
        j = json.load(open(f'{d}/{s}_sprites.json')); json.dump({'pixels_per_metre': j['pixels_per_metre'], 'pieces': [{'name': p['name'], 'width': p['width'], 'height': p['height'], 'src': 'data:image/png;base64,' + base64.b64encode(open(f"{d}/{p['image']}", 'rb').read()).decode()} for p in j['pieces']]}, open(f'{P}/sprites/{s}{t}.json', 'w'), separators=(',', ':'))
