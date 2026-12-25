#!/bin/bash
# one zip per group and one with everything. Usage: zips.sh <weapons folder>
set -e; cd "$1"; for g in heroes villains minions pickups_and_townsfolk; do python3 - $g <<'P'
import sys, json, zipfile, os
g = sys.argv[1]; H = json.load(open('who-holds-what.json')); l = H[g]; ids = l if isinstance(l, list) else [i for v in l.values() for i in v]; n = 'pickups' if g.startswith('pick') else g
F = ['README.md', 'weapons.json', 'who-holds-what.json', f'sets/{g}.glb', f'previews/{n}.png', 'sprites/sprites.json'] + [x for i in ids for x in (f'3d/{i}.glb', f'sprites/{i}.png', f'previews/{i}.png')]
with zipfile.ZipFile(f'dayrim-weapons-{n}.zip', 'w', zipfile.ZIP_DEFLATED, compresslevel=9) as z:
    for f in F: z.write(f, 'weapons/' + f)
P
done
python3 - <<'P'
import zipfile, os
with zipfile.ZipFile('dayrim-weapons-all.zip', 'w', zipfile.ZIP_DEFLATED, compresslevel=9) as z:
    for d in ('3d', 'sets', 'sprites', 'previews', 'scripts'):
        for r, _, fs in os.walk(d):
            for f in sorted(fs): z.write(f'{r}/{f}', f'weapons/{r}/{f}')
    for f in ('README.md', 'weapons.json', 'who-holds-what.json'): z.write(f, 'weapons/' + f)
P
