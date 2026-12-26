#!/bin/sh
# Records the line on relax mode's first screen with the macOS 'say' voice (Daniel, as the announcer lines in make_voice.py),
# slower and a little lower for a calm but firm tone, into sprites/sfx/an-relax.m4a. Needs macOS. Run from game/, then build.py.
# NOT USED since 2026-12-26: an-relax.m4a is the owner's own recording now, and running this writes over it.
set -e
cd "$(dirname "$0")/.."
T=$(mktemp -d)
say -v Daniel -o "$T/relax.aiff" "[[rate 138]][[pbas 38]]When things get too tough,[[slnc 380]] it's best to chill out,[[slnc 260]] relax,[[slnc 300]] and think about how far you've come."
afconvert -f m4af -d aac@44100 -b 64000 -c 1 "$T/relax.aiff" sprites/sfx/an-relax.m4a
rm -r "$T"
echo "sprites/sfx/an-relax.m4a: $(afinfo sprites/sfx/an-relax.m4a | grep -i 'estimated duration' | sed 's/.*: //')"
