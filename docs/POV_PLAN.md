# Third-person play: problems found and plan

**Updated 2026-12-17.** Section 0 is what the owner's lists of 2026-12-16 and 17 changed, section 1 the open problems, and section 1a
the order to fix them in, one phase at a time. Each phase ends with `npm test` and a look in the browser, and the owner plays it before
the next one starts.

## 0. The owner's lists of 2026-12-16 and 17

All built on `feature/aurora-horizon` (rows in [TASKS.md](TASKS.md)). Rule checks and agent looks only: **nobody has played them.**

| Item | What was asked | What is built | Row |
|---|---|---|---|
| 1 | Shots aimed up fly in an arc and fall | Past the straight reach a shot is thrown up and lands up to 1.7 times farther, more when held; a level shot flies straight | Z-197 |
| 2 | Holding the attack keeps breaking; gold after 8 s for shooters and casters | A mouse-move without the button no longer lets go of a hold (best guess: never reproduced). Gold after 8 s: +15%, and a hit enemy that lives has 1 chance in 10 to be stunned 2 s. The Gunslinger's held shotgun fires heavy short blasts, twice as hard in gold | Z-198 |
| 3 | Q zooms, E slows; remove the spell | Q toggles zoom for shooters and casters (holding no longer zooms); E stays slow motion. The spell on Q is gone in every view | Z-199 |
| 4 | Melee: stronger red, gold after 6 s with +10% and +5 reach | Red ×1.25 for melee; gold after 6 s: +10% and a 200-unit dash toward the aim | Z-198 |
| 5–7 | The staff casts; four fighting styles; bullets that look like bullets | Staff users (Necromancer, Ice Archmage, anyone holding a staff) shoot a crackling current from the staff's head that stuns 1 hit in 8. Gold after 6 s: a burning blast where you aim. Bullets, pellets and arrows are solid things with a pale streak, not glows | Z-200 |
| 8 | The Ranger's trick arrows and Berserk | C offers fire, ice or poison arrows for 20 s; after five, the next press is Berserk (+5 attack speed, +2 speed, dark arrows that burst) until she falls or the stage ends. Flames and a ring; the rising wall was removed on 2026-12-17 | Z-201 |
| 9 | The camera must not move when something is in the way | It holds its angle and distance; what is between it and the hero turns see-through | Z-202 |
| 10 | Hit enemies get annoyed and look for you | They go where the blow came from and look round, with a red anger mark; after 10 s with nobody in sight they calm down | Z-203 |
| 11 | Rain splashes on the ground only | In the 3D views the splashes sit on real ground round the hero, never in the sky | Z-204 |
| 12 | Dialogue looks boxy | Rounded balloons with a tail for villagers and thoughts; the story panel is a balloon from a round portrait | Z-205 |

The owner asked on 2026-12-12 for an overall check of the game: "tell what's the problems, all details all the plan to fix". This is that
list, written on 2026-12-13. It was made by an agent playing in the app's browser pane, by measuring, and by reading the code. **No person has
played any of it yet.** What was built is in [TASKS.md](TASKS.md), rows Z-188 to Z-195. The check itself is Z-196.

"POV" below means the third-person view (V, the fourth view). The owner's rule of 2026-12-12 holds: "this fix apply to pov". The Normal, Close
and Closest views keep their look and controls, except for the watchtower, which is part of the castle.

## 1. Still open, with a plan

Ordered by how much a player would notice.

| # | Problem | Where | Plan |
|---|---|---|---|
| 1 | The picture stops for 70 to 170 ms at the first few kills of a run. | All voxel views | Likely cause, not proven: `setAlpha` in `three/voxel.js` makes a falling body see-through, and each kind of body then needs a new shader. Compare `renderer.info.programs.length` before and after the first kills. If it grows, prepare those shaders while the stage loads. |
| 2 | One drawing error switches the whole game to Classic 2D, with only a line in the console. | All 3D views | Show a short note with a "Try again" button, and keep the first error for the report. |
| 3 | POV hits harder and reaches farther than the other views, also online. | Rules | Bots clear about one run in twelve more in POV (115 against 103 of 144, section 4). The owner decides after playing: keep it, or lower `POVK` and `COMBO3` in `game.js`. |
| 4 | In a storm the fog ends at about 1,200 units, so the longest shots can't be aimed. | POV | Decide whether storms should limit shooters. If not, let the fog start farther away while zoomed. |
| 5 | Leaves hide a target through the scope although shots pass through them. | POV | Thin out plants near the line of sight while zoomed. |
| 6 | Outside POV, the haven's floor burns out to white at noon. | Normal, Close, Closest | Use the darker stone of POV (`HOUSE_PV`) in every view. |
| 7 | Outside POV, shots pass over the castle walls. | Rules | Check `havenWall` for every shot, then repeat the bot trial. |
| 8 | Outside POV, the castle closes over you when you go down inside it. | Normal, Close, Closest | Keep the roof open while a downed player is inside, as POV does. |
| 9 | Outside POV, the life text can show more than the maximum, such as "170/169". | `hudBody` | Round both numbers the same way. |
| 10 | Outside POV, the stamina tonic (key 4) isn't shown on computers. | `hudBody` | Add the slot. |
| 11 | Stages 8 and 10 say "11:00 · Sunny" while it is dark. | Clock | Show the stage's own words there, such as "Lights out". |
| 12 | Two overlapping lantern circles turn dark where they overlap. | Stage 8, outside POV | Draw the dark once and cut all circles out of it together. |
| 13 | Quest givers always face the same way. | All views | Turn them to the nearest player within 200 units. |
| 14 | The shop's floating red bottle sign can stand large in front of the camera at the start of a stage. | POV | Fade signs that are closer than 80 units to the camera. |
| 15 | The goal pointer loses a villain who walks around. | Outside POV | Follow the nearest living target, as the POV compass does. |
| 16 | Pale triangles beside hills, where the ground is missing under them and past the edge of the map. | Outside POV | Draw the ground plane there too, as POV does. |
| 17 | Bone Goliath and Void Goliath showed no face in comparison pictures. | Enemy bodies | Look at both up close. Check the head texture. |
| 18 | In Pixel 3D the haven's name plate looks blank. | Pixel 3D | Look at it and fix the text. |
| 19 | AI teammates sometimes step from one of the Void Weaver's threads onto another and take 25%. So the check "stage 9: an AI teammate following its final attack answers takes 0%" (Z-144) fails now and then, on the old code too: 8 of 150 and 6 of 60 tries on 2026-12-13. It can turn CI red on any push. | `offLine` in `finGoalAt` (`game.js`) steps off the first thread with one sideways step and never looks at the others | Let `offLine` try a few spots around the teammate and take the nearest one that is clear of every thread and inside the arena. The other unsteady checks were test slips and are fixed (2026-12-13): the wolf and the boss check stood outside the map when the castle was at the bottom edge (5 of 150 and 3 of 150 tries, now 0 of 400 each), and the seed check failed when a hero picked up an Iron Skin Tonic (17 of 400 tries, now 0 of 400). The charge and storm checks share that setup and did not fail in 60 tries after the fix. |
| 20 | With Voxel: Enhanced and nearly every effect on, the view from the watchtower ran at 38.6 fps at 2560×1600. | Enhanced, on a computer | Lower the effects' picture size while on top. |

| 21 | The new numbers are guesses: gold +15% and +10%, the stun chances (1 in 10 gold, 1 in 8 staff, 1 in 10 ice), the staff blast (2.8× in 140 units), Berserk (+5 attack speed, dark arrows ×3.5 on the target and ×2.5 next to it, read from "+5 spread damage"). | `GOLD`, `STAFF`, `ARROWS`, `BERSERK` in `game.js` | The owner plays and says; then a bot trial with the Ranger and a staff user. |
| 22 | The still camera may look into a wall or a house when you back into it, since it no longer comes in. | POV | Try backing into the castle wall and a cliff. If it looks wrong, let it come in only for walls, not for scenery (`TP_K.hold`). |
| 23 | Annoyed enemies hunt for 10 s, so a crowd you hit can follow you farther than before. | Rules (`AI.mad`, `madHunt`) | Watch a stage with many enemies; shorten the time or the walk if it feels unfair. |
| 24 | The fix for holds breaking was a guess; the cause was never seen. | `mouseButtons` in `ui.js` | The owner holds for 8 s many times with a real mouse and says if it still breaks. |
| 25 | Vanish, the Ranger's old ability, is unused code now. | `shade` in `game.js` | Give it to someone else or take it out. |
| 26 | The arrow on the trick-arrow cards looks like a double-headed arrow. | `PICK` in `ui.js` | Draw a proper arrowhead and fletching. |

Seen once and never again, cause unknown: a gold "seen through walls" hero on the ladder (Close view), and a purple disc with something
yellow on it on the ground (POV, Stage 1).

## 1a. Phases: the order to fix them

Numbers are the rows of section 1. One phase at a time; each ends with the full suite, a browser look and the owner playing it.

| Phase | What | Rows | Done when |
|---|---|---|---|
| 1. Steady | The stutter at the first kills, the silent switch to 2D, and the check that fails at random | 1, 2, 19 | No pause over 50 ms at the first ten kills; an error shows a note with Try again; Z-144 passes 200 tries in a row |
| 2. Play the new lists | The owner plays section 0 and says what feels wrong: hold and gold, Q zoom, the staff, bullets, trick arrows and Berserk, the still camera, annoyed enemies | 21 to 26 | Each item kept, retuned or undone on the owner's word |
| 3. Aim and view in third person | Fog in storms, leaves in the scope, the shop sign at the camera, the see-through camera inside buildings | 4, 5, 14, 22 | The longest shot can be aimed in any weather, and nothing blocks the scope or the camera |
| 4. Fair numbers | Third person hits harder than the other views; the new gold, staff and Berserk numbers; shots over the walls outside third person | 3, 7, 21 | A bot trial on every view within a few clears of each other, and the owner happy with the feel |
| 5. The other three views | The white floor, the closing roof, life text, the tonic slot, lantern circles, the goal pointer, the missing ground | 6, 8, 9, 10, 12, 15, 16 | Each fixed with a picture before and after |
| 6. Details | Clock words, quest givers facing you, Goliath faces, the Pixel 3D plate, the watchtower's speed on Enhanced, the arrow card icon | 11, 13, 17, 18, 20, 26 | Each fixed or dropped by the owner |
| 7. Not checked yet | Section 5: a person with a real mouse, idle acts, the Swarm at the tower, online, phones, sounds | section 5 | Each tried once and written down |

## 2. Choices the owner should confirm

These follow my reading of the list. Each one is easy to change.

- **Space jumps in POV only.** Dodge is a quick tap of Shift there. Holding Shift still sprints.
- **E is slow motion** when nobody is there to talk to, for up to 3 seconds at 30% speed. It works in single player only, because online everybody shares one clock. The old lock on an enemy (E) is off in POV.
- **Holding left click zooms:** a little closer after 0.5 s, through the sights after 1.2 s. Casters and the Gunslinger's two guns get only the first step.
- **Second and third clicks** are stronger only for melee. Shooters and casters get other moves with the same damage.
- **10% smaller** means the bodies, and the camera's height and tilt. The camera's distance stays, or the hero would look as big as before.
- **Idle acts** start after five minutes, only on your own screen. They wait while enemies are near.
- **In POV the castle's walls stop shots.** In the other views shots still pass over them.
- **On the watchtower nothing can hurt you**, and enemies you hit from there run away for 6 seconds. Close-range powers don't reach the ground. In the Swarm the ladder is shut during a wave.

## 3. Fixed while building (2026-12-12 and 13)

- **Camera:** jumped when something was in the way; left POV by itself on slow frames; climbed over the castle; was blocked by stone when leaving it.
- **Aim:** the crosshair stood up to 383 pixels away from the hero; every voxel view aimed 22 units off (fixed in POV); the first click was lost to the mouse lock; quick clicks were lost; zooming drifted off the target; shots started on the wrong side of the body and landed 24 units past the crosshair.
- **Hits:** melee blows landed before the weapon arrived; shots passed through the castle's walls in POV; a shot high overhead broke an egg or rang a bell below it.
- **Labels and marks:** far enemies had labels; labels covered each other in a crowd; big callouts covered the fight; empty outlines stood in the fog; "Locked" hung over the gate from far away.
- **Bodies:** the werewolf and the bat form were drawn at full size; heads could spin; six melee characters had no weapon.
- **Land and sky:** a black band and later a hard line at the horizon; empty green past the edge of the map; "Light beams" washed out the land; Stage 8's light was a flat disc on the screen.
- **Speed:** 5.7 million triangles in POV came down to 1.7 million; each castle went from about 200 separate pieces to about 50.
- **Online:** a spoken thought never went away.

## 4. Measured (2026-12-13)

- **Bot trial**, Stages 1 to 3, 1, 2 and 4 players, plain and skilled bots, 8 maps each, 144 runs: 115 of 144 runs cleared in third person (35, 39 and 41 of 48 on Stages 1, 2 and 3) and 103 in the other views (29, 38 and 36), against 99 on `3b06ad6`. So third person is somewhat easier for the bots, mostly for the plain one (45 against 35 of 72); part of it can be chance.
- **Speed** on an M3 at 2560×1600: 60 frames a second on the watchtower and on the ground. With other programs busy it fell to about 40 and 51.
- **Range:** a held shot hit an enemy at 900 units in the open, and at 1,900 from the watchtower.
- **Online ladder**, three players in one room: the height on the screen matched the server's. When the computer was overloaded the server stood still for seconds at a time, and the screen then jumped to the server's height. One server step takes about 0.35 ms, so that was the computer, not the game.

## 5. Not checked yet

- A person playing it, with a real mouse and the real mouse lock.
- A real wait of five minutes for the idle acts, their sounds, and the acts with reduced motion.
- The Swarm and AI teammates at the watchtower in the browser (rule tests only).
- A long shot online in the open. Phones and touch, where POV isn't offered but the ladder has a button.
- The sounds of the ladder by ear. The hidden strip of ground behind the tall tower in the other three views.
