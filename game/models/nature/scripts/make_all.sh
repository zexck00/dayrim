#!/bin/bash
# Rebuilds all nature sets: models, sprites, previews. Usage: make_all.sh <work folder> <python with bpy>
# Needs node_modules with three@0.170 and meshoptimizer next to this scripts folder.
set -e; W=$1; PY=$2; H=$(cd "$(dirname "$0")" && pwd); SETS="trees hills waterfalls rivers plants pebbles rocks cutwood branches insects moons suns planets stars clouds"; mkdir -p "$W"
REST="$W/rest" node "$H/build_nature.mjs" "$W/out"
SPRITES=1 REST="$W/flat" node "$H/build_nature.mjs" "$W/flat_out" suns FlareSun; cp "$W/flat/suns/3d/FlareSun.glb" "$W/rest/suns/3d/"   # its flames in plain colours, for the sprite script
node "$H/pose_nature.mjs" "$W/out" "$W/pose"
for s in $SETS; do
  bash "$H/sprites_all.sh" "$PY" "$W/rest" "$W/sprites" $s
  R=rest; [ $s = suns ] && R=out
  "$PY" "$H/render_nature.py" "$W/$R/$s" "$W/previews/$s" all front 400 ${s}_3d_sheet.png
  "$PY" "$H/render_nature.py" "$W/pose/$s" "$W/poses/$s" all front 220 ${s}_animations_sheet.png
  for d in sprites sprites-30; do [ -d "$W/sprites/$s/$d" ] && "$PY" "$H/sprite_sheet.py" "$W/sprites/$s/$d" "$W/previews/$s/${s}_$d.png"; done
done
node "$H/stage.mjs" "$W/out" -
