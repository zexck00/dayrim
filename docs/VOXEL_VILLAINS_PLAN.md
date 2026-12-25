# Voxel villains plan

Goal: every villain, boss and Shade in **full voxel**, at the same quality as the 20 heroes, on all 10 stages. This is the
"later round" that [VOXEL_PLAN.md](VOXEL_PLAN.md) set aside. It covers villains as enemies, villains you play, and bosses.
It also covers two things the owner asked for with it: the missing pixels on the boss pictures, and new final attacks.

Status (2026-12-10): **Phases 0 to 8 are built, and Phase 5.1 (the 20 heroes in card bodies and the Wolf Form in blocks, Z-151).** The rest of Phase 4 was finished on 2026-12-07. The owner approved all 20
looks on 2026-12-04 and has not seen them move yet. Phases 7 and 8 (all ten bosses in blocks) were built on 2026-12-10 and wait
for the review stop of all 10 bosses. Phases 9 and 10 are not started.
The voxel view now works the same whether you play a hero or a villain, on all 10 stages. Still flat: the bosses of Stages 6
to 10 (Phase 8) and Story mode. Task rows: Z-135 to Z-145 in [TASKS.md](TASKS.md), one per phase.

**What the owner asked for (2026-12-03)**

- Fix the details of the villains and the bosses **on the stage**, the way the heroes look in voxel. The heroes' voxel look is
  accepted, so it is the benchmark.
- The character cards are fine, for heroes and villains. They do not change.
- Fix the missing pixels on the bosses as part of the boss work.
- Improve the 10 bosses, above all the final attack and how it does real damage to a player and a party.

## What Phases 0 and 1 built (2026-12-03)

**Approved pictures:** [docs/playtests/voxel-villains](playtests/voxel-villains). `looks-1` to `looks-5` show every villain's
card, front and back; `stage-day` and `stage-night` show all 20 beside their cards at the widest camera; `bosses-*` shows
the 10 bosses in each graphics mode; `fight-stage-8` is the speed test with the switches on.

- **Boss pictures:** all 10 repaired pictures are in the game. The King's cloak and the Weaver's upper hands were touched up.
  All 10 were looked at in classic, Pixel 3D and voxel, beside their still pictures, and in voxel on their own stages, rising
  and standing. `node game/tools/pack_cast.mjs --bosses` puts them in and needs nothing but a Chrome browser.
- **Character preview:** it turns in blocks again, for heroes and villains, and a test now builds it.
- **Villain bodies:** the 20 looks are in `three/villains.js`. `three/joined.js` builds them: boxes joined per body part, card
  weapons, cloth, wings, tails and flames that move. The hero bodies did not change (20 heroes in 400 poses, box for box).
- **Enemy mark:** villains get a dark crimson outline and a red edge light, and heroes keep their dark outline. Looked at
  from the widest camera by day and at midnight. It shows only while the villain is an enemy.
- **Switches, one per group:** in the browser console, `DAYRIM_GFX.vxCast.villains` (street villains, elites, healers, shield
  bearers) and `.kits` (the three kit villains) are on since Phases 2 and 3, `.shade` (the Shade, and heroes as enemies) and
  `.me` (playing as a villain) since Phases 5 and 6. Only `.bosses` is off: there is nothing to show before Phase 7.
- **Line-ups:** `DAYRIM_GFX.lineup='villains'` (add `DAYRIM_GFX.lineupOnly=['Necromancer']` for some of them) or `'bosses'`;
  `false` turns it off. `true` is still the heroes.
- **Blocks:** a villain's body has 166 boxes on average, plus the head, drawn as 9 to 46 pieces (19.5 on average). The test
  limit is 50 pieces.
- The Forger's hammer hid behind him in the wind-up. Fixed in Phase 3.

**Speed baseline.** M3 Mac, hidden Chrome, 1600×900, Stage 8 with the Cyber Dread and 20 enemies moving and fighting, frame
limit off. Milliseconds a frame, average and slowest 5%:

| Scene | Normal screen | Slowest 5% | Double-density screen | Slowest 5% |
|---|---|---|---|---|
| Boss only | 4.7 | 6.0 | 9.8 | 11.3 |
| 20 minions, as today | 8.3 | 13.8 | 13.5 | 22 |
| 20 villains as flat pictures, as today | 6.9 | 10.6 to 10.9 | 11.9 to 12.5 | 51 to 68 (uneven) |
| 20 villains in blocks | 7.6 to 7.7 | 9.4 to 9.8 | 12.9 to 13.0 | 17.1 |

At the normal limit of 60 frames a second, minions, flat villains and block villains all ran at 16.6 ms. **Phones are not
measured.** Phase 2 measures again in a real fight.

## What Phases 2 and 3 built (2026-12-05)

**Pictures:** [docs/playtests/voxel-villains](playtests/voxel-villains), the files that start with `2026-12-05`. `attack-1` to
`attack-4` show all 20 in wind-up, hit, follow-through and recovery. `walk-1` to `walk-4` show two moments of each walk, then
stunned and afraid. `shots` and `blows` show every shot and every blow in the air, `three-villains` the three with moves of
their own, and `fight-stage-1` and `fight-stage-8` live fights.

**Phase 2, villains as enemies**

- Every villain on the street is a block body: rushers, shooters, casters, healers, shield bearers and elites. They face the way
  they walk and turn to you to strike. Two of the same villain each keep their own body and pose.
- **The wind-up holds** until the blow lands, with the same timing as before, and the warning on the ground stays.
- **Life bar, level, role and marks** sit above the real top of the body, so tall hats and horns no longer cover them.
- **What is wrong with them shows in blocks:** stars when stunned, marks when afraid, ice, rope, fire, the void bubble, the elite
  ring, a healer's glow and a shield bearer's shield. A beaten villain falls and lies there for a moment.
- **The Necromancer, Void Empress and Toxin Alchemist are on too.** They were meant for Phase 4, but a pair of villains walks into
  every stage each minute, so the stage would still have had flat villains in it.

**Phase 3, motion, weapons and shots**

- **`three/moves.js`** holds the moves of all 20: wind-up, hit, follow-through and a cast, plus nine ways to walk (walk, stride,
  prowl, glide, stomp, skip, swim, fly, hover).
- **Weapons** sweep, chop, slam, thrust, spin and punch, and point where the blow goes. The floating things take part: skulls,
  black holes, planets, shards, bees, screens and the clock gather in the wind-up and burst out on the hit.
- **10 villains shoot** something of their own: skulls, black holes, flasks, souls, puppets' strings, sparks, planets, hourglasses,
  bees and ice. **The 10 who strike** draw a block arc over the ground the blow really covers.
- **The beam, the ring and the throw** of the three special villains are drawn where they hit. The Necromancer's beam used to be
  painted flat to the right of the screen, although it hits along the ground.

**Also found and fixed:** the voxel view fell back to flat 2D when you died, paused or won (Z-148).

**Speed.** Same computer, scene and method as the Phase 0 baseline above (M3 Mac, hidden Chrome, Stage 8 with the boss and 20
enemies moving and fighting, frame limit off), measured on 2026-12-05. Milliseconds a frame, average and slowest 5%:

| Scene | Normal screen | Slowest 5% | Double-density screen | Slowest 5% |
|---|---|---|---|---|
| Boss only | 4.7 | 5.7 | 9.7 | 11.1 |
| 20 minions | 8.7 | 12.2 | not measured | not measured |
| 20 villains in blocks | 5.9 to 6.0 | 8.3 to 8.5 | 10.9 | 16.8 to 17.0 |

With the frame limit on, 20 block villains held 16.65 ms a frame. **Phones are not measured.**

**Checked, and not checked.** 8 new checks in `test-three.mjs` (67 in all). An agent looked at all of it in a hidden Chrome,
by day, at night and from all three cameras. Not looked at: villains in an online game, the light version on a phone, and
fire on a villain in dry weather. Nobody has played it.

## What Phase 5.1 built (2026-12-07)

The owner asked for the heroes to get "card accurate" bodies "the same like for villians": face, head pieces, armour, weapons,
their own walk or float, and their own normal attack, held attack and ability. Later the same day: the Patriot is no longer
used, so his body follows the Falcon EX card. This turns the plan around for once: the heroes now follow the villains' look.

- **Bodies:** `three/heroes.js` has one look per hero, built like `villains.js` with the shared pieces `KIT3` (torso, mantle,
  belt, boots, disc, ball and the metal and leather colours) and three helpers of its own: a long open coat with swinging
  panels, trousers with shoes, and a knot with fluttering tails. The colours follow each hero's record in `rig.js`, so the
  bodies match the flat sprites. Card weapons are grips (the Detective's pistol, the Vigilante's hook, the Ranger's longbow,
  the Inventor's ray gun, the Firefighter's axe, the Prodigy's bat on his shoulder, the Sage's open book, the Chronomancer's
  watch, the Beastmaster's spear, the Exorcist's swinging censer, black holes, flames and a fan of cards). The Guardian and
  Falcon EX build their whole helm in blocks (`M.ownHead`). The Guardian's sword and the Gunslinger's second gun are their own
  second-hand items (`M.ownOff`, `M.offOwn`). The drawn hats that are now blocks are left off (`VX_HEAD`).
- **Falcon EX:** follows `falcon-ex.jpg`, the card the game shows (`CARD_ART` in `build.py`), not the old `patriot.png`.
- **Moves:** `HERO_MOVES` in `moves.js`, one row per hero: wind-up, hit and follow-through, a held pose for a charged attack
  (`hold`, with a small tremble), and a cast for the ability. Five walks: stride, prowl, stomp, walk and the new `drift`, in
  which the Phantom, the Voidwalker and the Gravity Mage float with their legs still. The Detective and the other heroes now go
  through the same model as the villains, so the moves apply in play, in the character preview and to heroes as enemies.
- **Checks:** 9 new Pixel 3D checks (all 20 bodies, moves and walks; every pose holds together; wind-up, hit, held pose and cast
  differ from standing; joined boxes; weapons stay above the ground; floaters float; the second gun shows only during Dual
  Guns; another weapon replaces the card weapon). The Guardian check now looks for his own shield and sword.
- **The Wolf Form (later the same day, owner: "fix the not covered part, except the checking part"):** the Detective's werewolf
  was still drawn from its 2D frames. It is now a look like the heroes' (`FORMS['Wolf Form']` in `heroes.js`): police cap with a
  gold badge, fur head with a pale snout, teeth and glowing eyes, navy coat over a grey vest and red tie, clawed hands, boots
  with toe claws and a swaying tail. Its moves are `FORM_MOVES` in `moves.js`: a prowl, a claw swipe, a low crouch for the
  held pounce, and a howl with both arms up. 11 pieces to draw, 85 boxes. 3 more checks (84 in all).
- **Pictures:** the moves sheets were taken again next to two still targets, after the last Falcon EX wing change, with the
  finisher added, so the lasso, the grab and throw, the dive, the phase dash and the pounce show.

## What the rest of Phase 4 built (2026-12-07)

The owner asked for "rest of phase 4 and start phase 5". Phase 5 was already built on 2026-12-05, so its last flat pieces, the
void grounds, were done with it.

**Pictures:** in [docs/playtests/voxel-villains](playtests/voxel-villains), named `2026-12-07-*`: `void-empress-embers` and
`void-empress-play`, `void-empress-special` (the waves at eight moments and live), `void-grounds-and-pools` and
`necromancer-beam` (blocks and the pixel figure at 30, 50 and 80 percent of the move).

- **The Void Empress's special** is waves of void in blocks (`vxVoidWaves` in `effects3d.js`). Each hit of the rules reaches
  `VOID_RING` in `game.js`: 70, then 48 further each time, from her feet. Before a hit its edge glows on the ground; the hit sends
  a wall of dark and purple columns from the last edge out to the new one and leaves a glowing scar. Dots mark the furthest reach.
  The rule effect carries `kit:1`, so the flat ring is not drawn under the blocks, online too.
- **Poison pools** (`vxPool`): sunk tiles in the pool's colour that grow in over 0.28 s and shrink as the pool ends, a dark rim at
  the edge that hurts, bubbles that pop and a few fumes. For the Toxin Alchemist's two flasks and its special (radius 215), and
  for purple pools (`120,90,200`). Fire stays as it was. Online, pools keep their object between updates, so they grow in once.
- **The void grounds** of the Voidwalker and the Void Empress you play (`vxSigFx` and `vxVoidFloor`): a black floor sunk into
  the ground over the circle the rules use, with an edge of light and motes pulled in. The quick-attack void area grows to its
  size and is edged in its tier colour; a void shot's push is a small floor and an expanding ring; the Void Field has three
  turning arcs; and its small void strikes are glowing orbs with a trail.
- **The Void Empress's four embers** (owner request 2026-12-07: "change the 4 circle purple arounds her turns into flaming purple
  ember"): each is a white-hot heart in a purple flame with sparks drifting off, in `three/villains.js`. They still gather and
  burst as the black holes did. Her card does not change, as the owner asked on 2026-12-03.
- **The timing check:** each move was compared with `KIT` and `fireMove` in `game.js`. The blocks show the ring of the moderate
  moves (an oval of 112 that misses the area behind the Necromancer), the beam from the first to the last hit, and the void waves
  where they hurt. Two things were off and are fixed: the edges of the Necromancer's beam sat 6 units from the band that hurts,
  and the pixel figure drew the beam from 18 to 60 percent of the move and 240 long, while it hurts from 42 to 90 percent and
  reaches 390.
- **Speed (2026-12-07, M3 Mac, Stage 8, limit off):** a held Void Field, a tier 3 void area, a pool of 215, two flask pools,
  four void strikes and an enemy Void Empress casting her special all at once add about 2,250 loose blocks and no measurable
  time: 4.9 to 5.0 ms a frame against 5.05 ms without.
- **Known:** in the voxel view with `vxCast.villains` off, the pixel figure is drawn on a card, so its beam is cut at the card's
  edge. That was the same before.

## What Phases 5 and 6 built (2026-12-05)

The owner asked for "full voxel mode when playing villains for all the 10 stages, same as is now on playing heroes". That is
Phases 5 and 6 together, so they were built before the rest of Phase 4.

**Pictures:** in [docs/playtests/voxel-villains](playtests/voxel-villains). `play-abilities-1` to `-4` show every ability: held,
cast, landing and after. `play-moves-1` to `-4` show run, dodge, the quick attack (Q), a charged attack, the ultimate and being
down. `play-ten-stages-1` and `-2` show all 20 in a fight, two on each stage, by day and by night. `shade` and
`heroes-as-enemies` show the two groups you fight.

**Phase 5, abilities and forms**

- **All 20 abilities** use blocks for the body, the aim, the cast, the landing and what stays behind, and so does every Use. The
  Soul Forger's anvil falls and cracks the ground, and the bat form has beating wings.
- **Ultimates and charged attacks** finish with a sign of their own in the world, and every villain has their own shot and beam.
- The line between a tank and the ally they protect, and the colour over the screen during an ultimate are drawn flat,
  **exactly as they are for heroes**. The void grounds were flat too until 2026-12-07 (see below).

**Phase 6, playing a villain**

- **`vxAllowed` is open to villains**, so the Graphics setting Voxel stays on whoever you choose. AI teammates and online
  players who are villains are block bodies too.
- **Heroes as enemies** are the heroes' own bodies with the crimson enemy outline. They hold the wind-up and strike or shoot with
  the weapon in their hand.
- **The Shade** is a darkened block double of you, with smoke and its three life gems above its head.
- **Citizens who are killed** fall and lie there in blocks before they fade. They used to turn into a flat picture.

**Also found and fixed:** the stage goal told villains to "Defeat the villains"; it now names the side you fight.

**Speed.** Same computer, scene and method as above (M3 Mac, hidden Chrome, 1600×900, Stage 8 with the boss and 20 enemies moving
and fighting, frame limit off), measured on 2026-12-05 with pauses so the computer stayed cool. Milliseconds a frame:

| Scene | Average | Slowest 5% |
|---|---|---|
| Playing a villain, boss only | 4.1 to 6.0 | 5.1 to 8.5 |
| Playing a villain, 20 minions | 8.8 | 14.7 |
| Playing a villain, 20 heroes in blocks | 7.2 to 8.0 | 11.8 to 13.8 |
| Playing a hero, 20 villains in blocks, the same minutes | 6.4 to 8.4 | 8.4 to 11.3 |

With the frame limit on, 20 block heroes held 16.65 ms a frame. When the computer was busy or hot the same scenes took up to
twice as long, for heroes and villains alike. **Phones are not measured.**

**Checked, and not checked.** 5 new checks in `test-three.mjs` (72 in all). An agent looked at all 20 villains in a hidden Chrome:
every move and ability, a scripted fight on all 10 stages, and three online rooms of two villains with a scripted second player
(`play-online`). Not looked at: a phone, a run from the start of a stage to the boss, and two people playing together. Nobody has
played it.

## What Phase 7 built (2026-12-10)

**Pictures:** in [docs/playtests/voxel-villains](playtests/voxel-villains), all dated 2026-12-10. `bosses-views-day` and
`bosses-views-night` show each boss beside its repaired picture in the three camera views (Normal view, Close up, Closest
view). `bosses-front-side-back` turns each one round. `bosses-poses` holds each in walk, rise, hit, guard break, the final
attack's wind-up and strike, and death. `bosses-fights` shows each one walking and during a warning in a fight on its own stage,
by day and by night. `bosses-lineup` is the boss line-up with bosses 6 to 10 still as pictures, and `fight-stages-1-to-5` is the
speed scene.

**The builder** is `three/bosses.js`. Each boss is one function. Bodies are made of slabs stacked into round shapes, legs step
in waves and reach the ground, and tentacles, hair, rags and eyelids are chains of blocks posed every frame as one instanced
mesh per boss. Arms reach with a two-bone pole (`reach`). Anything that glows or must move alone (crystals, plates, mushrooms,
eyes) is its own part. Blocks are hero-sized: the faces use 0.95 to 1.29 world units a block, against 1.16 on a hero's head.

(Replaced on 2026-12-26: the ten bosses are modelled anew, face and all, in Z-313. What follows is how the block faces were made.)

**Faces** come from the repaired pictures. `game/tools/boss_faces.py` reads `game/sprites/monster/` and writes
`three/boss-faces.js`: the face cells, a short palette, how big a block is, and the row where the jaw starts. The face is
shaped onto the head, and the jaw rows hang from a hinge so the mouth opens on a dark inside. The Crystal Scurrier's face is
built by hand, because its picture's face is a cluster of tiny spikes that turns to noise at block size: four pink eyes in a
dark mask under a crystal crest. The tool needs nothing outside Python, and running it again writes the same file.

**The five bosses**

- **Crystal Scurrier:** a crystal spider with eight legs, as in its picture (the checklist above said six). Eleven crystals on
  its back gather light before a spray, fly up in Shard Storm and grow back over 1.6 seconds. It rears up to slam.
- **Gloom Eye:** a floating ball with the great eye and toothed mouth from its picture, 14 tentacles that spread out and curl,
  and eight small eyes whose lids blink on their own. Its pupil narrows to aim the beam and circles when it is dazed. The back eye
  opens where the rules open it.
- **Banshee Phantasm:** she leans forward with her robe trailing and flaring into rags, long hair streaming back, locks over her
  shoulders, and long arms with claws. Her jaw drops to wail, she is see-through while she drifts, and she rises and spins
  away when she dies.
- **Chitin Horror:** a dark slate spider with red along its legs, red-tipped spikes on six shell plates, fangs and two scythes.
  In the molt (phase 2) the plates fly off and stay off, and a soft red body with glowing veins shows under them.
- **Spore Brute:** a mossy ape that walks on its knuckles, with seven mushrooms on its back and shoulders. They swell before its
  spores fly, burst, and grow back. It beats its chest, roars with its arms spread, and falls on its face when it dies.

**For every boss:** walk, rise from the ground (with earth thrown up), a flash and a lean when hit, a wobble and stars when its
guard breaks, and its death over the 1.5 s death effect, breaking up where it stood. Warnings are still painted on the ground by
`drawBoss`; a block boss only skips its picture, shadow and the back eye's flat glow. The switch is `DAYRIM_GFX.vxCast.bosses`
(on). The line-up (`DAYRIM_GFX.lineup='bosses'`) takes `lineupOnly`, `lineupPose` and `lineupFace` for close looks.

**Changed after looking:** the Gloom Eye's tentacles hung like legs and now spread out; the Banshee was a grey box and now
leans, flares and reaches; the Spore Brute's arms splayed like a spider's and now hang to its fists; the Chitin Horror's shell
was too light; the Scurrier's crystal tips were white. **Two bugs found and fixed:** a Chitin Horror that died before its molt
molted as it died, and the Spore Brute's fists went into the ground when it fell.

**Speed.** M3 Mac, hidden Chrome, 1600×900, measured on 2026-12-10: Stages 1 to 5, each with its boss and 20 enemies fighting,
the block boss and the picture boss in turn, twice each, 4 seconds a turn. Milliseconds a frame:

| Scene, frame limit off | Average | Slowest 5% |
|---|---|---|
| Stages 1 to 5, block bosses | 11.06 | 15.1 |
| Stages 1 to 5, picture bosses, the same minutes | 11.03 | 14.4 |
| Stage 1 only, Crystal Scurrier in blocks | 10.8 | 17.4 to 17.6 |
| Stage 1 only, Crystal Scurrier as a picture | 10.9 | 13.9 to 14.0 |

With the frame limit on, all five stages held 16.64 ms a frame with block bosses (16.66 with pictures). The Scurrier's slowest
frames came and went in a later run (14.6 against 14.9, then 17.4 against 14.6), and hiding its body brought them to 13.7, so
drawing it costs a little in the worst frames and nothing on average. Pieces to draw: Gloom Eye 6, Banshee 20, Spore Brute 20,
Chitin Horror 28, Crystal Scurrier 32 (villains are held to 50). **Phones are not measured.**

**Checked, and not checked.** 9 new checks in `test-three.mjs` (141 in all): the five are exactly the first five stage bosses,
the faces come from the pictures, every act holds together, the piece count and enemy outline, and each moving part (crystals,
blinks, jaws, plates, mushrooms, the fall). An agent looked at them in a hidden Chrome as listed under Pictures. Not looked at: a
phone, the light voxel view, online, and a whole fight to the kill. Nobody has played against them.

## What Phase 8 built (2026-12-10)

**Pictures:** in [docs/playtests/voxel-villains](playtests/voxel-villains), all dated 2026-12-10. `bosses-all-ten-day` and
`bosses-all-ten-night` stand all ten bosses in two rows, each beside its picture, with a hero for size. The rest are named `bosses-6-to-10-*`: `views-day` and
`views-night` show each new boss beside its repaired picture in the three camera views (Normal view, Close up, Closest view),
`front-side-back` turns each one round, and `poses-amalgam`, `poses-ghoul`, `poses-dread`, `poses-weaver` and `poses-king` hold
each in walk, rise, hit, guard break, every attack's warning and blow, its phases, the final attack's wind-up and strike, and
death. `bosses-6-to-10-fights` is a fight on each of Stages 6 to 10 through the rules: walking, during a warning, at night,
after each phase change (its life set just above each mark, then hit), and the final attack. `fight-stages-6-to-10` is the
speed scene. In the fight sheet three things were done by hand: the final attack's card is taken off for the wind-up picture
(in play it covers the whole wind-up), the Cyber Dread's shield is turned off to reach its phase 2, and the Void Weaver's guard
is opened without cutting a thread. Stage 8 is dark outside lantern light by its own rules (for the picture boss too), so a
lantern stands by the fight there.

**The builder** gained `cone`, smooth panels for a robe or cloak that widens to the ground (the Weaver and the King);
`orient`, `place` and `where`, to aim a part, put it at a point or find where a point of it is (the sword, the hook, the
claws, the eyes); `aboveGround` and `inner`, so the Ghoul's sword never goes into the ground except when it is driven in, and
its hands land on the ground when it falls; and `mute`, which dulls a face's colours (the Ghoul's helm). `relief` takes `sq`
for a square face.

**Faces:** `boss_faces.py` writes seven more: the Amalgam's three heads and the mouth in its chest, the Ghoul's helm, the
Dread's skull and the Weaver's face. Their blocks are 1.05 to 1.15 world units (1.16 on a hero's head). The Nameless King has
no face: its hood is dark with a star in it, as in its picture.

**The five bosses**

- **Flesh Amalgam:** a hunched heap of flesh on bent legs with three heads whose jaws open, a mouth in its chest, blood
  dripping under it and slime. One arm draws back and shoots out, the forearm stretching to the one the rules grab (225 long
  at a reach of 220), and both arms stretch out to every side in its final attack. When it splits, the left and middle heads go
  with one body and the right head with the other, each torn open on that side; a downed body slumps; rejoined, a seam shows.
- **Rusted Ghoul:** an armoured knight with the square helm of its picture and a burning slit, a crest of dark flames, a
  molten core cracked open in its chest, red cloth, a long chipped sword (94, two thirds of its height) and a hook on a chain.
  The sword rests low across the body as in its picture, drags on the ground when it walks, is raised and swung in a cleave
  (chained cleaves swing from alternate sides), goes over its head in its final attack and is driven into the ground. The hook
  whirls in its warning and flies out to the one it hooks. Its plates break off at half life (2) and in its last stand (4)
  and stay off; if it dies first they stay on.
- **Cyber Dread:** read from its picture as a hovering machine, not one on all fours as the checklist above says: a skull head
  with a red lens, a camera pod, red cables, ribs with red bars, two claw arms with pincers, missile pods that open, vents, and
  a tail of twelve segments that trails on the ground. It hovers with a jerky bob and twitches its head. Overheated (phase 2)
  its vents smoke. In its final attack it sinks, plugs its tail into the ground, and its cables turn red. When its tail is cut,
  a stump stays and the rest drops and is gone after 3 seconds; no rule cuts it yet (Phase 9A).
- **Void Weaver:** a tall alien in a starry robe that widens to the ground, a high collar, four arms with long fingers that
  pluck its threads and shape its orbs between the lower hands, and a floating star by its upper hand. The star is larger in
  its last phase, rises and grows in its final attack (2.6 times) and collapses (to 0.4) before the burst. When a cut thread
  opens its guard, it droops and the star sinks.
- **Nameless King:** the tallest, with a crown on a dark hood, long claws, and a cloak of night 150 wide at the hem with stars
  and 16 eyes. At rest about half the eyes are open and they blink; all open when it attacks, the cloak spreads in its final
  attack, and when it dies the eyes close one by one and the crown falls.

**For every boss:** as in Phase 7: walk, rise, a flash and a lean when hit, a wobble when its guard breaks, and its death
over the death effect. Warnings are still painted on the ground by `drawBoss`.

**The rules' fields they read** come through `vxBossOf`, which now also passes `side` (the Amalgam's two bodies; the second
gets its own body, `boss:Flesh Amalgam:2`), `down` (a downed body), `reach` (how far the one it grabs or hooks stands), `over`
(overheated), `open` (the guard a cut thread opened) and `tailCut`. The `unmake` field this plan listed was not needed: the
Weaver's last phase is read from `phase`. `tailCut` is drawn, but no rule sets it until Phase 9A.

**Changed after looking:** the Cyber Dread first walked on stilts and was rebuilt from its picture as a hovering machine; its
claws then read as feet and now hang to the sides, thicker, pointing forward. The King's and the Weaver's robes were stepped
pyramids that hid the King's eyes, and are now smooth panels. The King's cloak grew 74 times too wide in its final attack and
its death squashed it too far, because each ring sat inside the last; both now apply once per ring. The Amalgam was too pink
and too boxy, the Ghoul's helm too red, its sword read as a pole at rest, and each of the King's eyes read as two dots.
**Found and fixed in the fight check:** chained cleaves wound up on the wrong side of their swing; the King's eyes blinked shut
while it attacked; the Ghoul's sword sank up to 38 into the ground while it walked and 30 in its final chop, and its hands sank
into the ground when it fell; the Dread's tail only touched the ground in its final attack instead of plugging in.

**Speed.** M3 Mac, hidden Chrome, 1600×900, measured on 2026-12-10 (before the last sword and tail fixes, which add no
blocks): Stages 6 to 10, each with its boss and 20 enemies fighting, the block boss and the picture boss in turn, twice each,
4 seconds a turn. Milliseconds a frame:

| Scene | Average | Slowest 5% |
|---|---|---|
| Stages 6 to 10, frame limit on, block bosses | 16.65 | 18.6 |
| Stages 6 to 10, frame limit on, picture bosses | 16.65 | 18.6 |
| Stages 6 to 10, frame limit off, block bosses | 14.93 | 20.2 |
| Stages 6 to 10, frame limit off, picture bosses | 15.32 | 20.4 |
| Stage 7 only, frame limit off, block / picture boss | 16.7 to 17.1 / 17.2 to 18.0 | 21.8 to 22.2 / 21.7 to 22.6 |

With the frame limit on, all five stages held 60 frames a second. With it off, Stage 7 is the slowest stage with either boss,
so the stage costs that, not the boss. Pieces to draw: Cyber Dread 22, Nameless King 24, Flesh Amalgam 25, Rusted Ghoul 25,
Void Weaver 28 (bosses are held to 40). Blocks: Nameless King 568, Cyber Dread 798, Void Weaver 880, Rusted Ghoul 925, Flesh
Amalgam 2180. Posing one boss takes under 0.05 ms. **Phones are not measured.**

**Checked, and not checked.** 10 new checks in `test-three.mjs` (151 in all): all ten stage bosses have block bodies, the seven
faces come from the pictures, every act, phase and state holds together, the piece count and enemy outline, and each moving
part (the split heads and stretching arm, the plates, the sword staying out of the ground, the tail trailing, plugged and cut,
the four arms and the star, the King's eyes). An agent looked at them in a hidden Chrome as listed under Pictures, with no page
error. Not looked at: a phone, the light voxel view, online, and a whole fight to the kill. Nobody has played against them.
Not part of this phase: the Chitin egg sacs, spore vents, the Scrap Golem's parts, the boss auras and the gate lighting up,
listed under the checklist above.

## Where it stood before Phase 0

| Who | In the voxel view then | Why |
|---|---|---|
| Minions (Skeleton, Bone Goliath, Voidling, Void Goliath, Toxin Grunt, Toxin Enforcer) | Block bodies with poses | `vxMinion` and `vxMinionOf` in `effects3d.js` |
| Villain rivals, elites and healers on the street | Flat picture facing the camera | `drawRival0` still goes through `drawActor` |
| The three kit villains (Necromancer, Void Empress, Toxin Alchemist) as enemies | Flat picture, flat moves | `drawKitActor` |
| The Shade, and heroes you fight when you play a villain | Flat, darkened picture | same path, with `blitDark` |
| The 10 bosses | Flat monster picture that stretches and leans, with parts of the picture missing | `drawBossSprite`, `bossPose`; see "Boss pictures" below |
| Playing as a villain | **Voxel is off**: you get Pixel 3D | `vxAllowed` needs `isHero(G.p.char)` |
| Story chapters | Pixel 3D | `vxAllowed` refuses stories |
| The character preview in the menu | **Broken since 2026-12-02:** it falls back to the flat animation, for heroes too | `pvHall` in `three/voxel.js` calls `blocks`, which commit `da8565c` removed |

What already works for villains, so it is not built twice: `rigModel` builds a block body from any `SPECS` record, and all 20
villains have one. `vxHeadArt` makes the full chibi head. `poseAnim` plays every motion. All 30 weapons have block models.

**What the test builds showed (2026-12-03, agent, scratch copies only, nothing in the game)**

- The hero builder already makes all 20 villains with a hero-quality head and clean body. What is missing is each villain's
  own body details and the right weapon. So Phase 1 adds details; it does not start from nothing.
- The voxel view gives villains the plain weapon (`sp.w`), not the one on their card (`sp.wv`): the Necromancer's skull staff,
  the Soul Stealer's lantern and so on.
- Villain heads take 3,400 to 5,600 blocks (heroes 4,100 to 6,800). Test bodies with rough details took 50 to 61 separate
  boxes, against 13 to 16 for a hero, so the boxes of one body part must be joined into one.
- Four rough bosses were built: Crystal Scurrier 7,825 blocks and 119 boxes, Gloom Eye 15,384 and 195, Spore Brute 3,168 and
  75, Rusted Ghoul 2,295 and 65.
- Speed could not be measured in that test browser. Phase 0 measured it; see above.
- Rough spots to solve: boss faces looked stuck on and must be shaped into the head, the Reaper's blade hid behind him, the
  Ghoul was too pale with a short sword, and the Siren's tail could not be seen from the front.
- Dropped idea: turning every pixel of the flat picture into a block. The owner wants the hero style instead.

## Ground rules (every phase)

1. **Drawing only, except Phase 9A.** Life, damage, reach, timing, hit areas, networking and saves stay as they are. If a
   block body looks bigger than its hit circle, the body changes, not the rule. The one exception is the new final attacks
   (Phase 9A): those are rules, so they live in `game.js`, run on the server and work in every graphics mode.
2. **The heroes are the benchmark.** Same head, same body style, same joints, same block size. Cards do not change.
3. **Nothing disappears.** Anything not rebuilt yet keeps its picture. Classic and Pixel 3D change only where this plan says
   so: the repaired boss pictures (Phase 0) and the new final attacks (Phase 9A).
4. **Warnings come first.** Every wind-up, charge ring, beam line and slam circle must be at least as easy to read as today,
   from all three camera views (V) and at night.
5. **Villains must not look like heroes.** Dark outline, glowing eyes and an enemy-coloured rim, readable at the widest view.
6. **Same speed.** 16.7 ms a frame on the owner's computer with 20 enemies and a boss on screen, and the phone step-down
   still works. Measured in Phases 0, 2, 7 and 10.
7. Each phase ends with `npm test`, a browser check, a screenshot sheet and the docs (TASKS row, HANDOFF, CHANGELOG, this
   file). **Review stops** wait for the owner.

## Checklist: the 20 villains

The head comes from the hero builder. "Details to add" is taken from the cards and goes on the hero-style body.

| Villain | Details to add to the body | Weapon (as on the card) | Ability · Use (C, then C again) |
|---|---|---|---|
| Necromancer | wide ragged robe, skull clasps, floating skulls | Magic staff: skull staff with green flame | Soul Swarm · Release |
| Blood Reaper | plate armour, spiked shoulder, red cloth | Reaper scythe: big curved blade, never hidden behind him | Blood Roar · Ground Pound |
| Toxin Alchemist | cloak, gas mask, back tank, flask belt | Potion flask: glowing | Plague Rain · Pour |
| Soul Stealer | ragged robe, pouch, drifting ghosts | Soul lantern: swings, a soul inside, with its chain | Soul Chain · Drag Soul |
| Shadow Monarch | tall collar, red-lined cape that moves, smoke from the free hand | Dark blade: long | Vampire Form · Blood Burst (**bat form**) |
| Puppeteer | coat tails, two puppets on purple strings | Strings: control bar, strings from both hands | String Grab · Fling |
| Void Empress | wide gown, feathered shoulders, short brown hair, spiked crown | Four black holes that burn with violet fire around her (purple fire: owner request 2026-12-07; black holes as on her card: Z-250, 2026-12-23) | Void Field · Open Void |
| Plague Doctor | beak that sticks out, shoulder cape, satchel, syringe | Potion flask | Triage · Black Remedy |
| Mad Scientist | open lab coat, coil backpack with sparks | Blaster: large, wired to the backpack | Tesla Lock · Arc Shock |
| Demon Knight | heavy armour with lava cracks, burning shoulders | Dark blade: burning | Hellmark · Infernal Leap |
| Gravity Weaver | wide sleeves, floating stones, feet off the ground | Magic orb: ringed planets | Gravity Ring · Repel |
| Mecha Tyrant | huge shoulders, pistons, chest reactor, glowing vents | Fists: one fist and one claw, oversized | Overcharge · Iron Stomp |
| Chrono Thief | clock on his back with moving hands, gold gauntlets | Hourglass: floating | Haste · Time Dash |
| Swarm Queen | four beating wings, four arms, striped tail, bees | Magic orb | Swarm Mark · Release Swarm |
| Ice Archmage | layered robe, long beard, ice shards, frost breath | Magic staff: crystal | Frost Lock · Freeze |
| Deep Siren | fish tail instead of legs (glides; must show from the front), fins | Trident | Siren Lure · Undertow |
| Ash Shaman | bare chest, fur collar, horned skull mask, bone belt, embers | Fire staff: burning | Ash Circle · Eruption |
| Soul Forger | glowing runes, big shoulders, anvil plate | Forge hammer: huge, glowing head | Soul Anvil · Temper |
| Mirror Jester | two-colour suit, two swinging bells, mirror shards | Knife | Mirror Image · Swap |
| Cyber Priest | neon coat edges, light lines | Hologram: floating screens and cross | Diagnose · Full Restore |

Shared by all 20: the same poses as the heroes (idle, walk, run, attack per weapon, hold, cast, guard, dodge, hit, stun,
downed, revive, the jump over water borders), plus the enemy states: noticing you, winding up, elite ring, healer cast,
marked, broken, open, afraid, retreating at dawn, life bar and target mark.

**How they are built.** One function per villain in `VILLAINS` (`three/villains.js`), drawn by `joinRig` (`three/joined.js`), not
in the hero table as first planned: that one drops anything placed on a chibi head, and it makes a piece for every box. The
weapon is `sp.wv||sp.w`, and tall weapons are carried upright. Boxes are joined per body part.

## Boss pictures: the missing pixels

**Done on 2026-12-03 (Phase 0).** The flat boss pictures were cut from the original sheet (`ASSETS/MONSTERS.jpeg`) with parts
missing. All three graphics modes show them, so the repair helps every mode. The same pictures give the voxel bosses their faces.

| Boss | What was wrong |
|---|---|
| Crystal Scurrier | Broken, floating legs |
| Gloom Eye | Most tentacles missing |
| Banshee Phantasm | Gaps in the arm and sleeve |
| Chitin Horror | Back legs missing, a piece of the sheet's frame left in |
| Spore Brute | Eyes, forehead and one fist missing, frame left in |
| Flesh Amalgam | Two faces half missing |
| Rusted Ghoul | Waist, visor and black flames missing |
| Cyber Dread | Most cables missing |
| Void Weaver | Hands and cloak edges thin |
| Nameless King | Both raised arms missing, frame left in |

- **Method (tried on all 10 on 2026-12-03):** trace each boss's edge by hand on the original sheet and cut it again. The sheet
  itself is never edited. The 10 repaired pictures are saved at full size in
  [boss-pictures-repaired](boss-pictures-repaired) with the game's file names.
- **Touched up:** the King's cloak behind his name plate is mirrored cloak, and the sheet's edge cut it off on the right, so
  that edge is a torn hem. The Void Weaver's upper hands were cleaned.
- **Putting them in:** `node game/tools/pack_cast.mjs --bosses` scales them to 260 high into `game/sprites/monster/` and packs
  `dayrim-cast.webp`, `.png` and `cast.json` again. Then run `build.py`. The cards in the sheet are the same pictures; only the
  WebP compression noise differs (under 1.5 of 255 on average).
- **Drawn size:** looked at for all 10 afterwards, because the shapes changed. Width at 260 high, old to new: Banshee 216 to 219,
  Chitin 305 to 293, Scurrier 229 to 256, Cyber 241 to 240, Amalgam 257 to 261, Gloom Eye 253 to 248, King 303 to 257, Ghoul
  228 to 215, Brute 228 to 205, Weaver 187 to 212.

## Checklist: the 10 bosses

Bosses are not people, so each gets its own body with its own joints. All share one set of acts (`updateBoss`): rise, walk,
aim, charge, slam, nova, call, burrow, erupt, spray, the three phases, the guard break and the final attack.

**How to build them.** The face comes from the repaired picture as small blocks, shaped into the head so it does not look
stuck on. The rest is a clean block body in the hero style, with real joints. Heights stay as they are (`ah` in `STAGES`: 96,
100, 124, 112, 130, 136, 140, 136, 150 and 176).

| Stage | Boss | Body and moving parts | Moves by | Final attack |
|---|---|---|---|---|
| 1 | Crystal Scurrier | low purple body, a fan of tall crystals that can launch, horned face, six blade legs | quick skitter | Shard Storm |
| 2 | Gloom Eye | one great eye, wide toothed mouth, about 14 jointed tentacles, small eyes that blink on their own | floating | Abyssal Gaze |
| 3 | Banshee Phantasm | torn robe without legs, long hair, a jaw that opens, clawed hands | drifting, rippling cloth | Death Wail |
| 4 | Chitin Horror | grey shell plates that come off with a bare body underneath, red eyes, fangs, scythe front legs | legs in two waves | Carapace Cataclysm |
| 5 | Spore Brute | giant ape, huge arms and fists, glowing mushrooms that swell and burst | knuckle walk | Rot Bloom |
| 6 | Flesh Amalgam | three screaming heads, a mouth in the chest, arms that stretch, dripping slime, splits and rejoins | heavy, uneven lurch | Feast of Flesh |
| 7 | Rusted Ghoul | broken armour over a burning core, black flames, red cloth, huge chipped sword | stiff steps, dragging the sword | Iron Requiem |
| 8 | Cyber Dread | crouched machine, one red lens, hooked claws, hanging cables, a tail you can cut | jerky, on all fours | Overload Protocol |
| 9 | Void Weaver | tall alien, high collar, four separate arms, starry robe, a floating star | gliding | The Unmaking |
| 10 | Nameless King | faceless shadow, pale crown, two giant raised arms, horned shoulders, a cloak of opening eyes (no sword) | slow glide, the cloak fills the arena | The Last Night |

The bodies are read from each boss's own art. The first version of this list was guessed from the names and was wrong for
several bosses.

Also part of this round: Chitin egg sacs, spore vents and the Scrap Golem's parts when they belong to a boss fight, the boss
auras (`AURA` in `monsters.js`) as blocks, and the boss gate lighting up.

## The 10 final attacks

### Why they change

Today all ten are the same move (`FINAL` and `bossFinal` in `game.js`): one hit in a circle, line or ring. The ground shows it
for 0.9 seconds, so one well-timed dodge beats any of them. They either miss or kill, so more damage would not help:

| Final attack damage, as % of your life | Stage 1 | Stage 5 | Stage 10 |
|---|---|---|---|
| Alone | 98% | 130% | 745% |
| Party of 4 | 720% | 958% | 5481% |

*(Worked out from today's rules for the Detective at the recommended level, without gear or training.)*

### New rules for every final attack

1. **Several beats over 5 to 20 seconds**, so one dodge is not enough. Beats are at least 0.5 seconds apart, because a player
   who is hit cannot be hit again for 0.4 seconds (`hurtPlayer`).
2. **Damage is a share of your life, taken after armour**, the same in any party size (`PARTY_SCALE` does not touch it).
   Blocking still reduces it.
3. **Every player is threatened at once**, and teamwork makes it easier. Solo always has its own answer.
4. **Mistakes add up.** On Stages 1 to 4, full life survives every hit. From Stage 5, failing everything downs you.
5. **The body is the warning**, as well as the ground: you see the attack coming in the boss's pose.
6. **Surviving pays off.** The boss is worn out for 5 seconds and takes 50% more damage.

### The attacks

The percentage is the share of life you lose if every beat hits. All numbers are a starting point and need real playtesting.

**1. Crystal Scurrier, Shard Storm: 70%**

- **Crystals fall:** its back crystals launch and land where players stand (15%).
- **Storm:** shards sweep the whole arena (35%). Hide behind a fallen crystal.
- **Burst:** the fallen crystals explode (20%). Get away from them.

**2. Gloom Eye, Abyssal Gaze: 75%**

- **Small eyes:** each fires a thin line at a player (30%).
- **Great eye opens:** anyone facing it is stunned for 1.5 seconds. Look away.
- **Full-circle beam:** it sweeps the arena (45%). Dodge through it. In a party, hitting the eye on its back stops the beam
  early.

**3. Banshee Phantasm, Death Wail: 90%**

- **Three screams:** each is a ring with a gap in a new place (30% each), and she pulls you closer between them.
- **A bell** rung during a scream cancels that scream (it replaced the lantern light on 2026-12-04, Z-147). Today one bell breaks
  the whole attack, so this must be decided again in Phase 9A.
- **If hit:** no spells or abilities for 4 seconds.

**4. Chitin Horror, Carapace Cataclysm: 95%**

- **Plates return:** the shell it shed earlier flies back along marked lines (30%).
- **Armoured charge:** it bounces around the arena (25%).
- **Shell bursts:** blades fly out with gaps between them (40%). Afterwards its soft body is bare.

**5. Spore Brute, Rot Bloom: about 120%**

- **Double-fist slam:** a wide ring (30%).
- **Mushrooms burst:** poison fills the arena for 6 seconds (8% a second). Stand in a clean zone.
- **Seed:** one player carries a bomb worth 160%, split between everyone beside them, so four together take 40% each. Solo, it
  is 40%.

**6. Flesh Amalgam, Feast of Flesh: about 115%**

- **Arms shoot out** at every player (35%).
- **If caught:** you are dragged to the chest mouth, losing 10% a second for up to 3 seconds. Allies hit the arm to free you.
  Solo, you struggle free.
- **The bite:** 50% to anyone close, and the boss heals 3% for each player bitten.

**7. Rusted Ghoul, Iron Requiem: 120%**

- **Three sword blows, each on a bell toll:** a crack across the arena (30%), a half-circle swing (40%, get behind him), then
  the sword driven into the ground (50%, get far away).
- **Each hit rusts your armour**, shown as rust spreading on your character.
- **Luring him onto the charged coil** cancels the last blow.

**8. Cyber Dread, Overload Protocol: 125%**

- **Lights out:** it plugs its tail into the ground, and only its red lens and cables glow.
- **Laser grid:** two moving waves (25% each).
- **Overload:** a blast across the whole arena (75%). Cut the tail within 8 seconds and it drops to 25%. The tail is weaker
  when you are alone.

**9. Void Weaver, The Unmaking: 125% or more**

- **Threads:** its four arms string lines across the arena, which snap twice (25% each).
- **The floor comes apart** block by block from the edge. Standing outside costs 10% a second.
- **The star collapses** (75%). The only safe place is the calm centre, so you run *into* it.

**10. Nameless King, The Last Night: downs everyone who fails**

- **Every eye opens** and the stage goes black.
- **Two echoes:** shadows of earlier bosses repeat one beat each (25% each).
- **Final Toll:** a bell counts down 12 seconds (18 alone). Every living player must stand together on the glowing crown, or
  the party must stagger him. Otherwise it takes 100%.

**How this fits the game design.** Section 10 of [GAME_DESIGN.md](GAME_DESIGN.md) already plans several of these ideas as boss
mechanics (Look Away, the Banshee's bells, Generator Shock, boss echoes, Final Toll), and rows C-51, C-53 and C-55 in TASKS.md hold
the ones not built. Check them before building, so nothing is made twice. Section 10 also lets a linked ultimate survive Final
Toll. GAME_DESIGN.md is updated when Phase 9A is built, not before.

**A separate balance problem, not part of this plan:** in a party of four, even a boss's normal hit does 206% of your life on
Stage 1 (same calculation as above). It belongs to the balance pass (C-40), or parties may never live to see these attacks.

## Phases

| Phase | Row | What it delivers | Done when | Size |
|---|---|---|---|---|
| **0 Groundwork** (built 2026-12-03) | Z-135 | The 10 repaired boss pictures in every graphics mode; the menu's character preview working again (put `blocks` back in `three/voxel.js`, with a test that builds the preview); a villain line-up and a boss line-up beside the 2D art (like `DAYRIM_GFX.lineup`); one switch per group (villains, kit villains, Shade, bosses, playing as one) so each can be turned on alone; a speed baseline with 20 enemies and a boss | All 10 bosses are whole and the right size in classic, Pixel 3D and voxel, the preview turns in blocks, and the speed numbers are written here | M |
| **1 Villain bodies** (built 2026-12-03, looks approved 2026-12-04) | Z-136 | Hero-style bodies for all 20 with the details above (`VILLAINS`), the card weapons (`sp.wv`), moving capes, wings and cloth, dark outline and glowing eyes, boxes joined per body part | All 20 beside their cards. **Review stop: the owner checks every look** | L |
| **2 Villains as enemies** (built 2026-12-05) | Z-137 | Street villains, elites, healers and shield bearers in blocks: facing the way they walk, wind-up held before the hit, elite ring, stun, fear, retreat, life bar and marks at head height | A full Stage 1 and Stage 8 fight with no flat villain, at 16.7 ms | M |
| **3 Motion and weapons** (built 2026-12-05) | Z-138 | Every weapon motion for villains (scythe sweep, trident thrust, strings, hologram, hourglass), their own walk where it fits (gliding robes, the Siren's tail, stomping machines, skipping Jester), and their shots in 3D | Attack sheets for all 20: wind-up, hit, recover | M |
| **4 The three kit villains** (built 2026-12-05 and 2026-12-07: bodies, move timing, beam, ring and throw in 2026-12-05; the Void Empress's special waves, the poison pools and the timing check in 2026-12-07) | Z-139 | Necromancer, Void Empress and Toxin Alchemist with their small, moderate and special moves: skull throw, void blades, lobbed flasks and poison pools, all standing up in the world | Each move matches its 2D timing frame by frame. **Review stop** | M |
| **5 Abilities and forms** (built 2026-12-05) | Z-140 | All 20 abilities and their Use, aim shapes included. Biggest pieces: the **bat form** with beating wings, Titan size for the Mecha Tyrant, Soul Anvil, souls and swarms, the Void Empress's wide void, mirror copies | Ability sheets for all 20: aim, cast, use, end | L |
| **6 Playing a villain in voxel** (built 2026-12-05; the review stop is open: the owner has not played it) | Z-141 | `vxAllowed` opens for villains: your own villain, online players and AI teammates, ultimates, quick attack tiers, reactions, revive and downed, the character preview, plus **heroes as enemies** and the Shade as a dark block double with smoke and its three life gems | A villain run on Stage 1 with a friend, all voxel. **Review stop: the owner plays it** | L |
| **5.1 Heroes in card bodies** (built 2026-12-07, owner request; the review stop is open) | Z-151 | All 20 heroes rebuilt from their cards like the villains (`three/heroes.js`), Falcon EX from his own card, their own walk or float, and their own wind-up, hit, held charge and cast (`HERO_MOVES`); the Detective's Wolf Form in blocks too (`FORMS`, `FORM_MOVES`) | All 20 beside their cards, the werewolf, and moves sheets played next to two targets. **Review stop: the owner checks every look** | L |
| **7 Boss bodies, Stages 1 to 5** (built 2026-12-10; the review stop is open: the owner has not seen them) | Z-142 | A small boss skeleton builder (body, legs in waves, tentacles, cloth), faces shaped into the head, and the first five bosses with walk, rise, hit, guard break and death in blocks. Includes the parts their final attacks need: launching crystals, blinking eyes, an opening jaw, removable plates, bursting mushrooms | Each boss from all three views beside its repaired picture; speed measured. **Review stop: the first five** | L |
| **8 Boss bodies, Stages 6 to 10** (built 2026-12-10; the review stop of all 10 bosses is open: the owner has not seen them) | Z-143 | The other five, including the Amalgam's split and stretching arms, the Ghoul's broken plates and long sword, the Dread's tail you can cut, the Weaver's four arms and star, and the King's cloak of eyes | Same as Phase 7. **Review stop: all 10 bosses** | L |
| **9A Final attack rules** (built 2026-12-10; bot playtests only, see below) | Z-144 | The 10 new final attacks as rules in `game.js`, for solo, party and online, with warnings in every graphics mode. The server decides every hit. Plain shapes are enough here | Rule tests for every beat (who is hit, the share of life, blocking, solo and party answers, the worn-out time), a networking test, and a playtest of each boss with the results written here | L |
| **9B Boss moves in blocks** (built 2026-12-10; agent browser checks only) | Z-144 | Charge, slam, nova, burrow, erupt, spray, call and aim as whole-body moves with 3D dust, cracks and shards; the three phases change the body (armour falls off, the glow grows); the final attacks and their scenes as body motion; boss auras in blocks | Every warning reads as well as today, checked at night and in rain and snow. One full fight per boss | L |
| **10 Release** (built 2026-12-10 except the sign-off and the story decision) | Z-145 | Phone version (a lighter version of every body, step-down), story bosses if the owner wants stories in voxel, screenshot sheets of 20 villains and 10 bosses on their stages, tests for every model (`server/test-three.mjs`), docs. Voxel then covers the whole cast | No flat character left in Quick Game; all tests pass; the owner signs off | M |

### Phases 9A, 9B and 10 as built (2026-12-10)

**9A.** The beats, their numbers and the hints are in `FINAL` in `game.js` (one table: `plan`, `echo`, `shrink`, `hint`); the
beat engine is `bossFinal` with the `FIN` handlers, the warnings `drawFinal` and `drawFinalDark` in `monsters.js`. Rule checks
cover every beat, the share of life whatever the armour, guarding, dodging, solo and party answers, worn out, a phase change or a
stagger during the attack, AI teammates through all ten, and the online snapshot. Settled while building: a bell breaks one
scream (not the whole Death Wail) and stuns nobody; a stagger ends any final attack; hush blocks abilities and the ultimate but not
spells; the King's toll alone lasts 18 s.

**Playtest of each boss (bots, 2026-12-10).** `node game/tools/ai-trial.js --boss --stages 1,2,3,4,5,6,7,8,9,10 --players 1,2,4
--bot plain,skilled --seeds 4 --seconds 240`: each run starts beside the boss at 30% life in its last phase. Life lost during the
final attack is the share of each bot's life, counting every hit in that time (adds and poison too). Ends: s survived, b broken by a
stagger, k the boss killed during it.

| Stage, boss | Skilled, alone | Skilled, two | Plain, alone |
|---|---|---|---|
| 1 Crystal Scurrier | won 4/4, 0%, ssss | won 4/4, 3%, bsbb | won 4/4, 74%, ssss |
| 2 Gloom Eye | won 4/4, 11%, bbbb | won 4/4, 0%, bbbb | won 4/4, 78%, sbbb |
| 3 Banshee Phantasm | won 4/4, 60%, ssss | won 4/4, 17%, bbbb | won 4/4, 52%, sbss |
| 4 Chitin Horror | won 4/4, 34%, ssss | won 4/4, 33%, bssb | won 4/4, 106%, ssss |
| 5 Spore Brute | won 4/4, 110%, bbbb | won 1/4, 112%, 1 down, sss | won 0/4; finals 81%, bsbb, then lost |
| 6 Flesh Amalgam | won 4/4, 57%, ssss | won 1/4, 50%, 1 down, s | won 0/4 (one final, 0%) |
| 7 Rusted Ghoul | won 4/4, 28%, bsss | won 0/4 (no final reached) | won 0/4 |
| 8 Cyber Dread | won 4/4, 59%, ksks | won 0/4 | won 0/4 |
| 9 Void Weaver | won 4/4, 25%, ksss | won 0/4 | won 0/4 |
| 10 Nameless King | won 4/4, 8%, bbk | won 0/4 | won 0/4 |

Read with care: the two-bot and four-bot runs mostly lose the normal fight before the final (a wipe sends them back to the gate),
the old balance problem noted above, so parties are barely tested here. Plain bots stand in the warnings and still lived through
Stages 1 to 4, which is what the table aims for. The Spore Brute's Rot Bloom took more than all of a skilled bot's life, survived
with potions and heals: the hardest one. **Human playtests are still open.**

**9B.** `bodyMove` in `three/bosses.js` gives every act and beat one of eight whole-body moves (`ACT_MOVE`, `BEAT_MOVE`: slam,
nova, charge, spray, call, aim, curl, lunge, spin and the opening roar) under each boss's own pose; the joined material's `uGlow`
brightens glowing blocks by phase and in the final; `vxBossFx` in `effects3d.js` adds dust, cracks, shards, falling pieces, charge
dust and the aura of each boss in blocks (`BFX_AURA`). Warnings are unchanged and were looked at in rain (Gloom Eye), lights out
(Cyber Dread) and at night in snow (Spore Brute: readable, but the poison fill is faint).

**10.** In the light voxel view (phones and after the speed check) every body is built light (`LITE` in `three/joined.js`):
heads and boss faces at half resolution, fewer slabs in round bodies, boxes under 1.3 across left out unless they glow. 20 villains
with a head drop from 184392 to 79512 triangles, the 10 bosses from 77366 to 44892, the Detective from 38292 to 8916. Sheets:
`docs/playtests/voxel-villains/2026-12-10-phase10-01-crystal-scurrier.jpg` to `-10-nameless-king.jpg` (each boss beside its picture
on its own stage; Stage 8 is dark, as the stage is) and `-villains-stage1.jpg`, `-villains-stage3.jpg`. Model checks in
`server/test-three.mjs`. Story bosses stay in Pixel 3D until the owner decides.

**Order.** What the owner sees, in order: boss pictures, villain bodies, villains on the stage, boss bodies, boss moves.
Phases 0 to 3 go in order. Phase 4 can swap with 5. Phase 6 needs 5. Phase 7 needs only Phase 0. Phase 9A needs no voxel bodies
and can be done any time, but a playtest reads best with them. Phase 9B needs 7, 8 and 9A. Phase 10 is last.

**Rough effort** (sizes as in TASKS.md): 5 medium, 7 large.

## Risks

| Risk | What we do about it |
|---|---|
| Too many blocks with 20 villains and a boss | Phase 0 sets a budget. Boxes are joined per body part, bodies share one model per villain, and distant enemies use the light one |
| A boss in blocks is harder to read than its picture | Each boss has a side-by-side sheet and a review stop, and warnings on the ground stay |
| Boss faces look stuck on | The face is shaped into the head, and Phase 7 stops for the owner after five bosses |
| Villains and heroes look alike at the wide view | Outline, eye glow and rim colour are checked at the widest camera in Phase 1 |
| Moves look late or early | The same pose clock as the 2D frames (`enemyAttackFrame`, `KIT` hits), checked per villain |
| Bat form and Titan size break aiming or the water-border jump | Forms are drawing only, and the rules tests for both stay green |
| New final attacks are too hard or too easy | Every number sits in one table, each attack has a solo answer, and Phase 9A is not done without playtests |
| A teamwork attack fails with a lost connection or AI teammates | Only living, connected players count, and AI teammates must know each answer. Both get rule tests |

## Decisions

- **Settled (2026-12-04):** the owner approved all 20 villain looks, the Necromancer, Void Empress and Toxin Alchemist included.
- **Settled (2026-12-03):** villains and bosses follow the heroes' voxel style, with details taken from their cards and
  pictures. Cards stay as they are.
- **Assumed:** villains before bosses, because they are on screen all the time. The owner can swap them.
- **Still open, not needed before Phase 10:** should stories be voxel too? The plan leaves them in Pixel 3D until then.
