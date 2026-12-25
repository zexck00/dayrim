#!/bin/sh
# Converts the owner's sound files in ../ASSETS/audio into small copies the game embeds (macOS afconvert).
# The originals are never changed. Run from the game folder: sh tools/make_sfx.sh
set -e
A=../ASSETS/audio; O=sprites/sfx; mkdir -p "$O"
afconvert -f m4af -d aac -b 96000 "$A/menu.ogg" "$O/menu.m4a"
afconvert -f m4af -d aac -b 128000 "$A/title song.ogg" "$O/title-song.m4a"
# Title and menu songs added 2026-12-01 ("Title & Menu", v2, v3): played in a shuffled order with the songs above
afconvert -f m4af -d aac -b 128000 "$A/Title & Menu.ogg" "$O/title-menu-1.m4a"
afconvert -f m4af -d aac -b 128000 "$A/Title & Menu v2.ogg" "$O/title-menu-2.m4a"
afconvert -f m4af -d aac -b 128000 "$A/Title & Menu v3.ogg" "$O/title-menu-3.m4a"
afconvert -f m4af -d aac -s 0 -b 128000 "$A/heroes browse.wav" "$O/hero-browse.m4a"
cp "$A/villians browse.mp3" "$O/villain-browse.mp3"
ls -l "$O"
# In-game background: two ambience tracks the game layers and loops together
afconvert -f m4af -d aac -b 64000 "$A/game ambience.mp3" "$O/ambience-a.m4a"
afconvert -f m4af -d aac -b 80000 "$A/game ambience half volume.ogg" "$O/ambience-b.m4a"
ls -l "$O"/ambience-*
# Footsteps: one mono copy per take, named step-<surface>-<n>.m4a
for f in "$A"/step*_*.wav; do b=$(basename "$f" .wav); s=${b%_*}; s=${s#step}; n=${b##*_}; afconvert -f m4af -d aac -c 1 -s 0 -b 96000 "$f" "$O/step-$s-$n.m4a"; done
ls "$O"/step-* | wc -l
# Announcer lines (mono), heal and melee effects (mono), and boss music (stereo)
an(){ afconvert -f m4af -d aac -c 1 -s 0 -b 64000 "$A/$1" "$O/an-$2.m4a"; }
an "start game.wav" start; an "boss fight 2.wav" boss-fight; an "boss defeated 1.wav" boss-defeated
an "villian:hero dead.wav" rival-down; an "dead 2.wav" you-down; an "friends down.wav" friend-down
an "all friends dead.wav" friends-all-down; an "all dead.wav" all-down
for i in 1 2 3 4 5 6 7 8 9; do an "kill $i.wav" kill-$i; done
for i in 1 2 3; do afconvert -f m4af -d aac -c 1 -s 0 -b 96000 "$A/heal $i.aif" "$O/sfx-heal-$i.m4a"; done
# Only the first seconds of these are ever heard (SONG.ms, VICTORY_MS and BOSS_LATE in src/ui.js), so only those are kept: a whole song takes 100 MB of a
# phone's memory once unpacked. front FROM TO SECONDS BITRATE
front(){ F=$(mktemp -d); afconvert -f WAVE -d LEI16@44100 "$1" "$F/a.wav"; python3 -c 'import sys,wave,struct;d=open(sys.argv[1],"rb").read();f=d.index(b"fmt ");i=d.index(b"data",f)+8;ch,hz=struct.unpack("<HI",d[f+10:f+16]);b=wave.open(sys.argv[2],"wb");b.setnchannels(ch);b.setsampwidth(2);b.setframerate(hz);b.writeframes(d[i:i+int(hz*float(sys.argv[3]))*ch*2]);b.close()' "$F/a.wav" "$F/b.wav" "$3"; afconvert -f m4af -d aac -b "$4" "$F/b.wav" "$2"; rm -r "$F"; }
T=$(mktemp -d)  # FLAC goes through a plain WAV first; afconvert cannot remix it straight to mono AAC
for i in 1 2; do afconvert -f WAVE -d LEI16@44100 -c 1 "$A/melee $i.flac" "$T/m$i.wav"; afconvert -f m4af -d aac -s 0 -b 96000 "$T/m$i.wav" "$O/sfx-melee-$i.m4a"; done
afconvert -f m4af -d aac -c 1 -s 0 -b 96000 "$A/melee 3.wav" "$O/sfx-melee-3.m4a"
afconvert -f m4af -d aac -b 80000 "$A/boss enter.mp3" "$O/mus-boss.m4a"
front "$A/boss victory loop.wav" "$O/mus-victory.m4a" 15 96000
# Stage song for stages 2, 4, 6, 8 and 10 (the owner's "For the King"; keep the original as ASSETS/audio/for the king.ogg. It is not there now: the copy in sprites/sfx was cut from the whole one)
[ -f "$A/for the king.ogg" ] && front "$A/for the king.ogg" "$O/mus-for-the-king.m4a" 16 96000
# Background music from ASSETS/audio/background music: "Exploring (night)", played at night while exploring (owner 2026-12-18:
# night-1-AJ1 Reaching Mid-dream, 3 min 37 s, in place of Bucket of Stardust)
afconvert -f m4af -d aac -b 128000 "$A/background music/night-1-AJ1 Reaching Mid-dream 3m37s.mp3" "$O/mus-night.m4a"
# "Waterfall" (owner 2026-12-17): played once, in full, when you walk into the cave behind the waterfall (GRAPHIC_UP_PLAN Phase 8)
afconvert -f m4af -d aac -b 128000 "$A/background music/waterfall-1-AJ4 Bucket of Stardust 0m18s.mp3" "$O/mus-cave.m4a"
# Relax mode's first flight together (owner 2026-12-26, "Space and time" by xkeril, 33 s): played twice (FLYSONG in src/ui.js)
afconvert -f m4af -d aac -b 128000 "$A/background music/flybike-1-Space and Time.wav" "$O/mus-flybike.m4a"
front "$A/when boss not defeatede yet 1 minute.flac" "$O/mus-boss-late.m4a" 14 72000; rm -r "$T"
du -ch "$O"/an-* "$O"/sfx-* "$O"/mus-* | tail -1
# Weather: wind, night, three strengths of rain, snow and thunder, cut into seamless loops at one loudness
python3 tools/make_weather_sfx.py
