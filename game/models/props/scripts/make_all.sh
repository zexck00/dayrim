#!/bin/bash
# Rebuild everything for the Dayrim props: GLBs, previews, sprites (straight and turned), sheets.
# Usage: bash make_all.sh <out dir> <python with bpy> <lamp-posts/sprites/flames-small dir>
set -e
OUT=$1; PY=$2; FS=$3; HERE=$(cd "$(dirname "$0")" && pwd)
node "$HERE/build_props.mjs" "$OUT" 2>&1 | grep -v normalized
for st in furniture books wall beds; do
  ( z=2; [ $st = books ] && z=4; [ $st = wall ] && z=3
    "$PY" "$HERE/render_props.py" "$OUT/$st" "$OUT/$st/previews" > "$OUT/$st.render.log" 2>&1
    "$PY" "$HERE/props_sprites.py" "$OUT/$st" "$OUT/$st/sprites" 80 0 > "$OUT/$st.sprites.log" 2>&1
    "$PY" "$HERE/props_sprites.py" "$OUT/$st" "$OUT/$st/sprites-30" 80 30 >> "$OUT/$st.sprites.log" 2>&1
    python3 "$HERE/compose_props.py" "$FS" "$OUT/$st/sprites" "$OUT/$st/previews" $z
    python3 "$HERE/compose_props.py" "$FS" "$OUT/$st/sprites-30" "$OUT/$st/previews/t30" $z
    mv "$OUT/$st/previews/t30/${st}_sprites_sheet.png" "$OUT/$st/previews/${st}_sprites_turned30_sheet.png"
    if [ -d "$OUT/$st/previews/t30/gifs" ]; then for g in "$OUT/$st/previews/t30/gifs"/*.gif; do mv "$g" "$OUT/$st/previews/gifs/$(basename "$g" .gif)_turned30.gif"; done; fi
    rm -rf "$OUT/$st/previews/t30" ) &
done
( "$PY" "$HERE/props_sprites.py" "$OUT/books" "$OUT/books/sprites-large" 240 0 > "$OUT/bl.log" 2>&1
  "$PY" "$HERE/props_sprites.py" "$OUT/books" "$OUT/books/sprites-large-30" 240 30 >> "$OUT/bl.log" 2>&1 ) &
wait
"$PY" "$HERE/render_props.py" "$OUT/books" "$OUT/books/previews" night CandleStack > /dev/null 2>&1
"$PY" "$HERE/render_props.py" "$OUT/wall" "$OUT/wall/previews" night CandleSconce > /dev/null 2>&1
python3 "$HERE/compose_props.py" "$FS" "$OUT/books/sprites-large" "$OUT/books/previews/lg" 2; mv "$OUT/books/previews/lg/books_sprites_sheet.png" "$OUT/books/previews/books_sprites_large_sheet.png"
python3 "$HERE/compose_props.py" "$FS" "$OUT/books/sprites-large-30" "$OUT/books/previews/lg" 2; mv "$OUT/books/previews/lg/books_sprites_sheet.png" "$OUT/books/previews/books_sprites_large_turned30_sheet.png"
rm -rf "$OUT/books/previews/lg" "$OUT"/*.log
find "$OUT" -name _tmp -type d -exec rm -rf {} +
echo all done
