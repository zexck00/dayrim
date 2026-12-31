# Fix later

Owner's list of 2026-12-31 (Z-344). **All 3 steps are built and on `dev` since 2027-01-01, on the owner's word.** It is about the three heroes with new smooth 3D bodies: Falcon EX, Pixie and June.

## 1. Their pictures on the hero selection

- **Now:** the large stage in the middle shows the new 3D figure. The small faces in the lists of heroes and villains, and the larger face in the box under them, are still the old pixel pictures.
- **Fix:** make a new face for each of the three from the new 3D body and use it in both places, in the same frames as the others. The faces are finished small pictures, so the screen opens as fast as now. The other 37 keep theirs.
- **With the switch off** (New bodies in Settings) the old pictures come back.

## 2. The round picture in the game: a live face

- **Now:** the round frame at the top left is there, but holds a still picture of the old block head. `pvFace` in `povhud.js` draws it once and keeps it.
- **Fix:** show the player's own character live in the same round frame: it breathes, blinks, flinches when hit and changes with Berserk and other forms. For the three it is the new body. The rings for life, mana and stamina stay.
- **Only for Falcon EX, Pixie and June** (owner, 2026-12-31). The other 37 keep the still picture they have.
- **Speed:** drawn small and about 12 times a second. On Low graphics and weak phones it stays a still picture, but of the new body. Measured before and after with six heroes.
- **Party members:** their small pictures get the new still face of the three, not a live one.

## 3. The T menu

- **Now:** a tall card with the old drawing at the top left, beside the name.
- **Fix:** the same round face as in the game, a little larger, live in the same way, for these three. The other 37 keep their card. The name, level and gold stay beside it.

## 4. The whitish blocks when Pixie attacks

![Pixie's attacks frame by frame: new body in the first two rows, old body in the last two](fix-later-pixie-blocks.jpg)

Seen frame by frame in Voxel, with the new and the old body. The blocks are not part of the new model: the old body has them too, but it is larger and hid them better.

| What is seen | Cause | Fix |
|---|---|---|
| Quick attack: a white block runs round her feet with a trail of white and pink cubes | **Found.** `vxAttackFx` in `effects3d.js` (the part for `p.swing`) draws every sword stroke as cubes, with a larger pure white one at its point. It lies at a fixed height, made for the old body | For the smooth bodies: a thin curved blade of light in her pink and silver, at the height of her knife, and no white block |
| Held attack (Broken Mirror): a pale blue and orange lump on her belly for a moment | **Not certain.** Most likely the `ice` effect that `game.js:1857` puts on her own position, with a glow of the charge on top. To be proved first by switching each off | Move it out in front of her hands, or leave it out for her |
| Held attack: the shards show above her head for a moment before they fly | **Not certain.** It happens to Falcon EX's feathers and June's arrows too, and to June with the old body. To be looked for in `vxFrom` and in how shots are first drawn | Shots start at the hand in the first frame as well |

In Pixel 3D and Classic 2D the stroke is a thin line without blocks. Only a small white plus sign shows in front of her when she strikes; it goes for the three as well.

## 5. The same check for Falcon EX and June

- **Falcon EX:** orange blocks on his leg when he punches and at a held attack (the flash of a gun, drawn at a fixed height instead of at his fist). The feathers show above his head for a moment.
- **June:** a bright yellow and white flash in front of her feet at each shot, also made for guns. A bow needs none. The arrows show above her head for a moment.
- **Fix:** flashes start at the fist or the bow, or are left out where they make no sense.
- Then every move of all three is looked at frame by frame in the three graphics styles, and in third person: blows, held attacks in three colours, ability, ultimate, dodge, hit and knock-out.

## 6. Falcon EX plays by his older rules again

Decided by the owner on 2026-12-31: the rules from before 2026-12-26 (the version of `90a818d~1`). He keeps his new smooth 3D body.

| | Now | Then |
|---|---|---|
| Auto attack | One wind shot (`wind`, power 9), one arm after the other only in third person | The same shot and numbers. His arms punch in turn from above too |
| Held attack | Two wind feathers, a wind blade or a small tornado | Gale Burst: three large wind crescents that go through 3 enemies and push hard. In third person Gale Lance, the same three close together and faster |
| Falcon Dive | He rises, and each of three dives waits up to 1.5 s for the attack button and goes where the player aims (without a press, at the nearest enemy); the last has a ring of wind | He locks onto the enemy nearest the aim (up to 520 away) and dives three times by himself, 0.38 s apart, each dive slamming the enemy nearest the aim. Without an enemy near, it doesn't start |

What goes with it:
- The new body's rise, dive and big last dive follow the automatic dives, and its three held moves are used for the three charge levels.
- Pixie copies his ability, so her copy changes too.
- The ability guide, the texts, the choosing screen's buttons for feathers, blade and tornado, the rule tests and `docs/ABILITIES_PLAN.md` are brought in line.
- The balance changes: 2,000 fights again for Warzone's number for him (`VERSUS.even`, 0.6 now and then).
- **Kept from the newer rules,** because they are the owner's rules for all 40: no diving from up on a tower, bosses are never thrown, and the wait between two uses.

## What step 1 found and did (2027-01-01)

![Step 1 in slow motion](fix-later-step1.jpg)

- **Orange blocks:** not only the gun flash. The gold see-through outline took every shot and spark in front of a body for a wall. Shots are drawn after it now, which helps all characters.
- **Lump on Pixie's belly:** it was the `ice` effect on her own position. It is left out for her.
- **Shots above the head:** they started at the height made for the old bodies. They start at the chest or hand now.
- **Stroke of Pixie's knife:** a thin blade of light, no cubes.
- **The choosing screen** shows three gusts for each charge level in place of feathers, blade and tornado, and three equal dives.
- **Falcon EX in Warzone:** .65 (.6 before), 47% of 1,014 AI fights won; the newer rules had won 46%.

## What step 2 did (2027-01-01)

![The new faces on a computer and a phone](fix-later-step2.jpg)

- A new face for each of the three from the full 3D body, before a ground in the colour the old picture had. Three finished pictures, 44 KB together.
- They also show in the Warzone lobby, its result table and the ability guide, which draw their small faces with the same function.
- The old pictures come back with New bodies off, or where the 3D figure cannot be drawn.

## What step 3 did (2027-01-01)

![The live round face in the game and the T menu](fix-later-step3.jpg)

- The round picture at top left is the head of the new body, painted 12 times a second. It has a body of its own that only stands, so blows, dodges and leaps never carry it out of the frame. It flinches, reels when stunned, turns grey when down, moves its mouth with June's voice lines, and shows Berserk's red eyes.
- The T menu has the same face, larger. It goes on breathing while the game waits. On phones that menu has no room for a picture, as before.
- Still picture of the new face: Phone graphics Low (how phones start), Graphics level Light or Lowest, or less motion asked for. Party members always have the still one.
- Old picture: the other 37, the wolf, the bats and the truck, New bodies off, or when painting fails.
- Speed with six heroes, Voxel, phone size, Full graphics, slowed 4 times: 51.5 and 53 frames a second without it, 51 and 52 with it.

## Order and rules

1. Sections 4, 5 and 6, the blocks and Falcon EX's moves, because they show in every fight.
2. Section 1, the pictures on the hero selection.
3. Sections 2 and 3 together, because they use the same live face.

Sections 1 to 5 are drawing only: damage, reach, hit times, speed and sounds stay as they are, and nothing new goes over the network. New checks in `test-three.mjs`, all tests, and a look in a real browser on a computer and at phone size after each step.

## Questions for the owner

None open. Answered on 2026-12-31: the live face is only for the three, and Falcon EX gets his older rules.
