#!/bin/bash
# preview pictures: one per weapon plus one sheet per group. previews.sh <rest dir> <out dir> <part i> <of n>
set -e; cd "$(dirname "$0")"; PY=${PY:-python3}; mkdir -p $2/_t
$PY - "$@" <<'P'
import sys, json, subprocess, os
from PIL import Image
R, O, I, N = sys.argv[1], sys.argv[2], int(sys.argv[3]), int(sys.argv[4]); ids = [w['id'] for w in json.load(open(R + '/weapons.json'))['weapons']][I::N]; PX = 420
for k in range(0, len(ids), 8):
    q = ids[k:k + 8]; f = f'{O}/_t/{I}_{k}.png'; subprocess.run([sys.executable, 'render_weapons.py', R, f, ','.join(q), '4', str(PX), 'q', '20', '0'], check=True, stdout=subprocess.DEVNULL); im = Image.open(f).convert('RGB')
    for i, w in enumerate(q): im.crop((i % 4 * PX, i // 4 * PX, i % 4 * PX + PX, i // 4 * PX + PX)).save(f'{O}/{w}.png', optimize=True)
P
