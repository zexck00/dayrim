#!/bin/bash
# All sprites of one set. Usage: sprites_all.sh <python with bpy> <rest dir> <out dir> <set>
PY=$1; R=$2; O=$3; S=$4; H=$(cd "$(dirname "$0")" && pwd)
go() { "$PY" "$H/nature_sprites.py" "$R/$S" "$O/$S/$1" $2 $3 $4 $5 2>&1 | grep -E "Error|Traceback"; }   # folder, pixels per metre, turn, pitch, line depth
case $S in
  trees) P="80 0 0.6";; hills) P="40 25 1.2";; waterfalls) P="40 25 0.9";; rivers) P="40 40 0.5";; plants) P="80 0 0.12";; rocks) P="80 0 0.25";; cutwood) P="80 0 0.06";;
  pebbles) P="80 35 0.04"; LG=240;; branches) P="80 35 0.04"; LG=240;; insects) P="80 35 0.012"; LG=640;; stars) P="80 0 0.25"; FLAT=1;; moons) P="40 0 1"; FLAT=1;; *) P="40 0 0.8"; FLAT=1;;
esac
set -- $P
go sprites $1 0 $2 $3; [ -z "$FLAT" ] && go sprites-30 $1 30 $2 $3
if [ -n "$LG" ]; then go sprites-large $LG 0 $2 $3; go sprites-large-30 $LG 30 $2 $3; fi
exit 0
