#!/bin/bash
# Rebuilds all weapon models, sprites and pictures and checks them. Usage: make_all.sh <new work folder> <python with bpy, numpy, pillow> <sounds.json>
# Needs node_modules with three@0.170, meshoptimizer and gltf-validator next to this scripts folder.
set -e; W=$1; PY=$2; export SOUNDS=$3; cd "$(dirname "$0")"; mkdir -p "$W/out"; cp who-holds-what.json "$W/out/"
REST="$W/rest" node build_weapons.mjs "$W/out"; cp "$W/out/weapons.json" "$W/rest/"                    # rest: the same models without clips, for the pictures
SPRITES=1 REST="$W/flat" node build_weapons.mjs "$W/flat_out"; cp "$W/out/weapons.json" "$W/flat/"      # flat: flames in plain colours, for the sprites
node check_weapons.mjs "$W/out"; node check_sets.mjs "$W/out"; mkdir -p "$W/out/sprites"
for i in 0 1 2 3; do "$PY" check_faces.py "$W/rest" "$W/faces" $i 4 & done; wait
for i in 0 1 2 3; do "$PY" weapon_sprites.py "$W/flat" "$W/out/sprites" 240 0.008 $i 4 & done; wait
"$PY" merge_sprites.py "$W/out"
for i in 0 1 2 3 4 5 6 7; do PY="$PY" ./previews.sh "$W/rest" "$W/out/previews" $i 8; done; rm -rf "$W/out/previews/_t"; "$PY" sheets.py "$W/out"
"$PY" move_sheets.py "$W/out"
