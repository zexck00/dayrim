# Dayrim task list

Design details are in [GAME_DESIGN.md](GAME_DESIGN.md). Current code is explained in [HANDOFF.md](../HANDOFF.md).

## Who does what

The split below assumes these strengths. I don't know each person's skills, so swap owners freely if it's wrong.

| Person | Name | Owns |
|---|---|---|
| **Z** | zexcko | Vision, all art and animation for heroes, villains and monsters, sound and music, final decisions, playtests |
| **C** | c4lyp50 | Gameplay: combat rules, co-op mechanics, enemies and minions, day and night, power-ups, stages, bosses, balance |
| **D** | Dvachini | Technology: server, networking, asset loading, sound and music engine, HUD and menus, accounts, deployment, testing tools |

**How we work**
- One owner per task. Others help, but the owner gets it finished.
- Each task is a branch and a pull request, reviewed by another person. C and D review each other. Z approves anything players see or feel.
- Placeholder art is fine. **No code task waits for final art**, and no art task waits for code.
- Follow the rules in [AGENTS.md](../AGENTS.md). Rules go in `game/src/game.js`, and anything a player does online must be checked on the server.
- Sizes are rough effort: **S** is up to a day, **M** is 2 to 4 days, **L** is a week or more. Dates depend on how many hours each person has.

## Progress snapshot — 2026-12-01

Work on `feature/voxel-phase9` (branched from `fix/voxel-walk-spin`), not pushed yet.

**Owner playtest (2026-12-01):** the owner played the local build of `fix/voxel-walk-spin` and reports all OK: the voxel walk, attack and dodge flip, the character preview, the bigger haven house and the Sage's kit (Z-120). The raised minions are fine but did not last long enough.

**Landed (2026-12-01):** Raise Dead lasts 15 s instead of 8 (Z-120, owner request). Voxel Phase 9, other players, AI teammates and phones (Z-107), as a prototype: the light phone landscape, the lower voxel resolution on phones, and the step-down speed check. AI teammates and other players already drew in voxel; this was checked for AI teammates in the browser and for online players in the code only.

**Verification (2026-12-01):** `npm test` passed: **1118 rule checks (1 new), 1014 story checks, 47 Pixel 3D checks (1 new: the phone landscape uses under half the blocks) and 54 networking checks**. Agent browser check at desktop size: 3 AI teammates in voxel on Stage 1, light view 178,072 blocks against 486,703. Balance bot not re-run.

**Warnings:** the light view and the speed check have not run on a real phone. Two online players in voxel have not been looked at together in a browser. The balance warning from 2026-11-26 still stands.

**Landed (2026-12-01, later, owner requests from two screen recordings):** in voxel, quick attack and beam effects sat at hip height (22 to 25 units); shots, muzzle flashes, spell rings, Rapid fire, the charge core, aim fan, release burst and beams now start at `VX_HAND` (38, a hand held out from the 43-unit shoulders); the 2D ground track of shots is unchanged (Z-121). The character preview (Z-118) lost its labels, got a hold-attack part (blue, green, red at the hand, then the release) and shows each ability in its real look (`pv3Ability`); the Detective's ability part used to show him in his coat, not the werewolf. Quick Game lost its subtitle and matches Story and Warzone. Agent browser check 2026-12-01: every hero (all 20) stepped through every part of the preview with no drawing errors; looked at the Detective, Firefighter, Guardian, Cyborg, Illusionist, Inventor, Phantom, Ranger, Falcon EX and Sage. The raised hand height was not looked at in play (the house walls hid the hero); the owner should look. Tests unchanged: 1118, 1014, 47, 54, all passing.

**Landed (2026-12-01, latest, owner request):** the Gunslinger replaces the Shadow (Z-122), as a prototype: card 07 from the owner's art, pixel sprite and chibi, voxel body with two guns and a purple aura in Dual Guns, and his kit (held shotgun combo ×2/×2/×3 with no charge, Dual Guns 8 s with +3 speed and 360° fire, Bullet Storm). Old Shadow saves load as the Gunslinger. Tests 2026-12-01: 1128 rule (10 new), 1014 story, 47 Pixel 3D, 54 networking, all passing. Found while testing: two rule checks were already flaky before this work (the Detective's red roll and the boosted ram, 2 of 10 runs on the previous commit). Balance bot not re-run.

**Next work:** the owner plays the Gunslinger (combo feel, Dual Guns, the card); then the owner tries the voxel view on a phone (it should pick the light view on its own) and plays online with a second person in voxel. Then voxel Phase 10, release (Z-108): voxel as a saved graphics setting, screenshot sheets, tests and docs. Still most urgent overall: a human playtest of Quick Game, then the balance pass (C-40).

## Progress snapshot — 2026-11-30

Earlier work on `feature/quests-shade-boss-anim`, pushed to `dev`; the latest work is committed on `fix/voxel-walk-spin` (not pushed yet).

**Landed (2026-11-30, newest, owner request, committed on `fix/voxel-walk-spin` and pushed to `dev`):** the Sage's new kit (Z-120), as a prototype: white spells +1 with Rapid fire (+2 attack speed and +2 push after 2 s), a blue/green/red beam (×3, ×4, ×6, red also slows enemies near the Sage), and Raise Dead (8 s: fallen enemies rise as allied minions). Tests 2026-11-30: 1117 rule (22 new for the Sage; the old Arcane Bind checks moved to the Mad Scientist's Tesla Lock), 1014 story, 46 Pixel 3D, 54 networking, all passing. **Not looked at in a browser:** the raised minions' drawing (2D and voxel) and the beam colours are untested on screen. Values the owner may want to change are in `SAGE` in `game.js` (see Z-120).

**Landed (2026-11-30, latest, committed on `fix/voxel-walk-spin`, not pushed):** the voxel character preview on the select screen (Z-118) and the haven house with solid walls (Z-119), both as prototypes. Tests 2026-11-30: 1095 rule (7 new: haven walls, door, inside counts as at the haven), 1014 story, 46 Pixel 3D (3 new: house matches the rule walls, stations inside, no station on the spawn spot), 54 networking, all passing. Agent browser play-through with the pane visible (2026-11-30): the preview on the select screen (Detective, Guardian, Shadow Monarch); in voxel, the walk stride, walking backwards while firing at the aim, the dodge front flip, minions walking and striking with flat danger cones, the bigger house (bed, weapons, hearth, save, shop, gym), the walls stopping the hero on all sides, the door letting it in and out, and respawn inside with no menu. Found and fixed there: the Gym tile sat on the spawn spot, so its menu opened at every start and respawn; it moved to the front-right corner. Balance bot not re-run. Warning: players now start and respawn inside the house; AI teammates may catch on its outside walls (not observed).

**Fixed (owner request 2026-11-30, two screen recordings: local build against dev):** in the voxel view every armed hero, minion and villager stood frozen, turned on the spot and bobbed. Cause: Phase 8's floating weapon loot marked its model with `M.wpn`, but `setWeapon` already keeps the held weapon's name in `M.wpn`, so from the second frame `poseHero` posed every armed body as loot (`rotation.z=t*1.6`, a bob, no limbs). The loot flag is now `M.lootWpn`. `poseHero` uses the keyframed `poseAnim` again (the dev build, the owner's reference), with the Phase 8 see-through, respawn rise; the dodge is one full front flip again (owner request 2026-11-30: `vxRoll`, eased with a small lift), and the body snaps to the dodge direction for it (`vxFacing` snap) so the flip rolls the way you dodge. Facing (`vxHeroOf`): movement is free; the body faces the aim while attacking or holding the attack button and for 0.4 s after (`vxAiming`, `VX_AIM_HOLD`), so walking up while aiming down walks backwards; otherwise the walk direction; standing, the aim with the 50-unit dead zone. Minions face their own heading `e.ang` (`vxMinionFace`), smoothed per minion. Tests: 1088 rule, 1014 story, 43 Pixel 3D (7 new posing checks through `VX_POSE_TEST`), 54 networking, all passing. Not yet looked at in a browser by an agent (the browser pane was hidden, so the 3D layer did not draw); the owner should play it.

**No spinning (owner request 2026-11-30, superseded by the fix above):** the recording showed the hero spinning while it stood still: the cursor sat next to its feet, and the body faced that aim point. Now, in the voxel view, the hero faces the way it walks while walking (attacks included, no turning back to the aim) and the aim only when standing; it keeps its facing while the aim point is within 50 units and turns at most 14 radians a second (`vxFacing`, `VX_DEAD`, `VX_TURN`). The dodge is a forward dive instead of a full roll. Minions face the player they are after (`vxMinionFace`). The attacking arm moves with each attack again: swings sweep, thrusts and punches jab, guns kick, spells push with both hands, shields shove. Agent browser check (`docs/playtests/2026-11-30-voxel-no-spin.png`).

**Reverted (owner request 2026-11-30, after a screen recording; superseded by the fix above):** the voxel walk looked stiff and barely animated, the hero kept turning on its own, and circles appeared round the hero by themselves. Back to the earlier time-based walk and attack animation for heroes, minions and villagers (the Phase 3 keyframed poses and the Z-113 walk-direction facing with smoothed turning are off; `poseAnim` stays in voxel.js, unused), heroes face the aim again, and the attack ripple, the inner colour ring while charging and the passive aura motes are gone. The charge tier ring (blue, green, red), the stealth and invulnerable see-through, the respawn rise, and everything else stay. Agent browser check of walking and charging (`docs/playtests/2026-11-30-voxel-walk-reverted.png`).

**Landed (2026-11-30, last):** voxel UI everywhere with live party portraits and a new name label, the slab that followed the player removed (Z-116), and E to talk or lock on (Z-117). Tests: 1088 rule, 1014 story, 36 Pixel 3D (1 new: the built page script parses, after a name clash slipped past the rule tests), 54 networking, all passing.

**Landed (2026-11-30, later):** voxel Phase 8, around the hero (Z-105), as a prototype; tests 1088 rule, 1014 story, 35 Pixel 3D (1 new: loot models), 54 networking, all passing.

**Landed after the first push:** crosshairs from the owner's art (Z-115), voxel Phase 6, abilities and forms (Z-103), and voxel Phase 7, ultimates and combat feel (Z-104), as prototypes; pushed to dev together.

**Landed:** stamina and three running speeds, a faster walk, the Stamina Tonic, fullscreen buttons on the title and character screens and in the menu, and the voxel view staying on until the player turns it off (Z-114). The 2026-11-29 work goes to dev in the same push: voxel Phases 2 to 5, the haven house with stations and saving, the attack-display fixes, the animated sheep and the lost wandering, softer stage music and the victory fade, and the character and landscape fixes (Z-106, Z-100 to Z-102, Z-110 to Z-113).

**Verification (2026-11-30):** `npm test` passed: **1088 rule checks (8 new for stamina), 1014 story checks, 34 Pixel 3D checks and 54 networking checks**, run twice to rule out a flaky check. Agent browser checks only; **no human has played any of it**.

**Warnings:** the 10% faster walk and the runs change the balance and have not been balance-tested. The balance warning from 2026-11-26 still stands.

**Next work:** the owner plays the local build of `fix/voxel-walk-spin` (walk, attack and dodge flip in voxel, the character preview, the bigger haven house with solid walls, and the Sage's new kit, Z-120: check the raised minions and beam colours on screen and the `SAGE` values); all of it is on dev now (2026-11-30). Then the owner plays dev: the voxel view (Phases 2 to 5 review stops), stamina and running, and the music. Then voxel Phase 9, other players, AI teammates and phones (Z-107). Still most urgent overall: a human playtest of Quick Game, then the balance pass (C-40).

## Progress snapshot — 2026-11-29

Local work on `feature/quests-shade-boss-anim` on top of `dcee3a3`; not committed or deployed yet.

**Landed (owner request, last on 2026-11-29):** voxel character and landscape fixes (Z-113): heroes face the way they walk, a new character-coloured aura when charging or attacking, minions and villagers animated with the hero poses, cobbled pavement and real bridges instead of plank floors, and speckled dirt paths.

**Landed (owner requests, later on 2026-11-29):** a bigger haven house with stations for the shop, weapons, training and saving, with a save prompt (Z-111); the voxel sheep rebuilt with jointed legs, a nodding head and grazing, and lost sheep or villagers now wander near where they were lost until found (Z-110 table); soft 10-second stage songs and an 8-second victory fade (Z-112). Tests: 1080 rule checks (1 new: the lost wander), 1014 story, 34 Pixel 3D (1 new: house stations), 54 networking, all passing (2026-11-29).

**Checked (owner request, 2026-11-29):** every hero's normal attack, charged attack and ability in the voxel view, by agent contact sheets in the browser (20 heroes, 11 moments each). Fixed four drawing errors: invulnerable flashing, the decoy, blitz afterimages and the Aegis bar (Z-110 table). The reported Detective shooting loop was the agent's test script.

**Landed:** voxel Phase 5, quick attacks (Z-102), as a prototype: tier rings, aim fans, hand cores and release bursts in blocks.

**Also landed:** voxel Phase 4, weapons and basic attacks (Z-101), as a prototype: block shots at chest height with a shape per kind, muzzle flashes, swing fans, tier rings, piercing streaks, push rings and a Rapid fire glow.

**Also landed:** voxel Phase 3, animations (Z-100), as a prototype: the block heroes now take the 2D rig's poses with its timing, with one attack swing per weapon kind, plus charge, beam, cast, guard, pickup, getting up, respawn, lunge ghosts, stealth and deeper wading.

**Landed (owner request):** the haven ring and sign no longer follow the player in the voxel view, and the haven is a log house with an opening door and a roof that lifts away when you go in (Z-111).

**Landed:** the rest of voxel Phase 2, the landscape (Z-106): walls in each stage's own style, banks along ponds and rivers, block models for every stage goal, hazards as rising blocks, wall fade and auto zoom. Phase 2 is now complete apart from its review stop.

**Verification (2026-11-29):** `npm test` passed: **1079 rule checks, 1014 story checks, 33 Pixel 3D checks (4 new: every stage's wall style, a block model for every stage goal, the haven house fitting its clearing, and the attack keyframes) and 54 networking checks**. The agent looked in a browser at Stages 1, 2, 3, 5, 7 and 10 (walls, banks, goals, hazards, wall fade and auto zoom), with no console errors. **No human has played it.**

**Warnings:** block counts went up with the new walls and banks; phones still need the lighter landscape (Phase 9). Stage goals and hazards were placed by hand for the screenshots, not reached in real play. The balance warning from 2026-11-26 still stands.

**Next work:** the owner reviews Phase 2 (Stages 1, 5 and 10 in the voxel view), the haven house, the Phase 3 poses, the Phase 4 attacks and the Phase 5 charges on Stage 1; then Phase 6, abilities and forms (Z-103). Fixes the owner reports go to Phase 11 (Z-110). Still most urgent overall: a human playtest of Quick Game, then the balance pass (C-40).

## Progress snapshot — 2026-11-27

Local work on `feature/quests-shade-boss-anim` on top of `bcbabde`; not committed or deployed yet.

**Verification (2026-11-27):** `npm test` passed: **1079 rule checks, 1014 story checks, 29 Pixel 3D checks (8 new: camera maths and the voxel builder) and 54 networking checks**. A short browser look by the agent only; **no human has played the voxel preview**.

**Pushed to dev (2026-11-27):** voxel Phases 0 and 1, the Phase 2 landscape so far, the phone landscape layout (Z-97), the faster lantern boat (Z-109). Fixes the owner finds on dev go to Phase 11 (Z-110).

**Voxel Phase 1 done, Phase 2 started (2026-11-27):** the owner reviewed the hero bodies; the phase order changed so the landscape is Phase 2 (Z-106), then animations (Z-100) and the rest (VOXEL_PLAN.md). All 10 stages have voxel vegetation, scenery and ground detail.

**Voxel round plan (2026-11-27):** [VOXEL_PLAN.md](VOXEL_PLAN.md) now has phases 0 to 10 for the 20 heroes (rows Z-98 to Z-108) and a full checklist of hero details; villains and bosses come in a later round. Phase 0 (Z-98) and Phase 1 (Z-99) are prototypes: voxel open to every hero on every stage, the upright effect layer, the lineup tool, and block bodies for all 20 heroes (lineup screenshot in `docs/playtests/2026-11-27-voxel-hero-lineup.jpg`).

**Landed:** the voxel preview proof of concept (Z-96), Phase A of the new [voxel style plan](VOXEL_PLAN.md), limited to Stage 1 and the Detective, two minutes at a time. Also the phone landscape layout (Z-97): phones play sideways only, with controls laid out like a mobile arena game.

**Warnings:** in the preview only the Detective is a block model; enemies, other heroes and props are the existing art stood up as cards, and effects, health bars and some labels are drawn flat on the ground. The balance warning from 2026-11-26 still stands.

**Next work:** the owner reviews the 20 hero bodies (lineup screenshot) and tries the voxel view and the new phone layout on a real phone; then the rest of Phase 2, the landscape (Z-106): objective props, hazards, walls, water edges, wall fade and zoom; then Phase 3, animations (Z-100) and decides whether to continue the plan (revise `docs/VOXEL_PLAN.md` from that). Still most urgent overall: a human playtest of Quick Game, then the balance pass (C-40).

## Progress snapshot — 2026-11-26

Checked against the code on `dev` at `d6b2e20` (2026-11-26). `main` is still at `64c0568` (PR #28, 2026-11-13); everything below is on `dev` only and live at dayrim-dev.

**Verification on `dev` (2026-11-26):** `npm test` passed: **1078 rule checks, 1014 story checks, 21 Pixel 3D checks and 54 networking checks**. The dev site was checked to serve the pushed build and all 144 linked asset files. These are automated checks plus short browser looks by the agent. **No human playtest of any of this work has been recorded.**

**Landed since 2026-11-21 (rows Z-78 to Z-95):**
- Combat kits: unique quick attack tiers for everyone (Z-78); signature kits for the Chronomancer (Z-78), Firefighter, Voidwalker, Shadow Monarch, Void Empress (Z-79), Pyromancer (Z-80), Guardian and Soul Forger tanks (Z-86), Detective and Ranger (Z-93), every gun hero's basic attack (Z-94), Vigilante and Inventor (Z-95). 14 of the 40 characters now have their own kit.
- Party and online: AI teammates for single play (Z-83), party panel with Teleport (Z-85, Z-87), party gold (Z-85), Fire Truck passenger seat (Z-82), Swarm online made easy to find (Z-84).
- Fixes: never stuck in boss fights, safe respawns and Unstuck (Z-81); blank character cards and an asset check (Z-91); gentler Stage 5 toxin with clean springs (Z-92).
- Sound: "For the King" on even stages and boss music bursts with a victory loop (Z-89, Z-90).
- Story mode and Warzone are greyed out for now so work can focus on Quick Game (Z-88).

**Balance warning:** on 2026-11-26 every enemy became 25% stronger, 25% more numerous and 25% faster to arrive (`ENEMY_BOOST`), on top of party scaling, `BOSS_MULT` and `DODGE`. AI teammates count for party scaling. Several new kits are very strong by design (for example the Firefighter's ×10 red charge, the ×4 Fire Truck speed and the 50% life steal forms). All balance numbers measured before 2026-11-24 are out of date.

**Next work:** a human playtest of Quick Game (solo, with AI teammates, and online with 2 to 4 people) on dev, then a balance pass (C-40) using those results. The remaining 26 characters still use the shared kit.

## Progress snapshot — 2026-11-21

Checked against the code on `dev` at `c5ccf7a`. `main` is at `64c0568` (PR #28, 2026-11-13); the two newer commits below are on `dev` only.

**Verification on `dev` (2026-11-21):** `npm test` passed: all 780 reaction pairs (259 named, 521 resonance), **892 rule checks, 1014 story checks, 21 Pixel 3D checks and 54 networking checks**. These are automated checks. No human playtest has been recorded since C's first impression on 2026-11-07.

**Landed since the last snapshot, with no task row before (rows added below):**
- 2026-11-10 to 11-13 (on `main`): Ability and Use for every character (Z-70), sprint and smoother animation (Z-71), Story mode "The Ten Hours" with three chapters (Z-72), full chibi characters with hold-to-charge beams, lunges and charged shots plus stagger (Z-73), all 40 signature passives in `PASSIVES` (see Z-30 and C-58).
- 2026-11-20 (`dev`): the Pixel 3D world in `game/three/` replaces the old optional Three.js effects layer, and stages are bigger (D-26 updated). Vehicles came in and were removed again on 11-21.
- 2026-11-21 (`dev`): side quests and the Quests panel (Z-74), a once-per-fight boss final attack at 25% life (Z-75), harder late stages (Z-76) and the Shade (Z-77).
- 2026-11-24: unique quick attack tiers and the Chronomancer rework (Z-78) on `dev`; signature kits for the Firefighter, Voidwalker, Shadow Monarch and Void Empress (Z-79) and the Pyromancer (Z-80); 2026-11-25: never stuck (Z-81), truck passenger (Z-82), AI teammates (Z-83), Swarm online button (Z-84), party panel and party gold (Z-85), tank kits (Z-86), teleport (Z-87), Story paused (Z-88), music (Z-89, Z-90), asset check (Z-91). `npm test`: 1039 rule checks, 1014 story checks, 21 Pixel 3D checks, 54 networking checks.

**Balance warning:** from stage 5, bosses now have more life (`BOSS_MULT`: ×2, ×2.5, ×3, ×3.5, ×4 on stages 5 to 9 and ×10 on stage 10), and bosses and minions dodge plain hits (`DODGE`). This stacks with party scaling (C-05) and the AI overhaul (C-86). Balance numbers measured before `c5ccf7a` (C-06, C-40, C-94) are out of date.

**Stages 8 to 10 (C-50 to C-55):** only the objective steps (carry two lanterns, hold three shrines, survive the trials), names, art and final-attack names exist. The stage rules (darkness, corruption, repeated trials), the Lightbreaker and Corruptor, and the bosses' own mechanics (Hack Terminals, Tethered Pairs, the Nameless King's phases) are not built; these bosses use the shared boss kit.

**Next work for C:** see "Next work" in the 2026-11-07 snapshot for the human playtest items, which are still open. The next code task is C-73 (day and night rules), because it unblocks C-74, C-75, C-83, C-84 and D-51.

## Progress snapshot — 2026-11-07

**Status meanings:** implemented means code and the stated automated checks exist; **prototype** means usable but incomplete or awaiting balance, UI and Z review; open means the task’s full acceptance criteria have not been met. A prototype does not imply a merged pull request or a completed human playtest. The combat fixes are merged to `dev` (PR #8) but not yet to `main`; human playtest status is not established. See [Combat depth review](COMBAT_DEPTH_REVIEW.md) for follow-ups.

| Work | Current status | Remaining work |
|---|---|---|
| C-01, C-02, C-03, C-05 | Prototype: party scaling table, quota, ultimate adjustment and live enemy rescaling are implemented. | C-06 party balance with D-06; Z review. ×1/×2/×4/×8 are candidates, not final values. |
| C-04 | Implemented: citizen fear is per player, with rule coverage. | Review; witnessed nearby deaths still frighten nearby citizens. |
| C-10 | Prototype: crawl, revive, Medic/Scout bonuses and Second Wind work in rules. | D’s 4-player and phone UI checks; Z review and human playtesting. |
| C-11 | Prototype: Hope, wipe and stage-start/boss-gate retries work online. | Z decides final Hope and wipe rules; C-17/C-18 are needed for boss-phase and objective checkpoints. |
| C-12, C-13 | Prototype: threat from damage and healing with decay and switch hysteresis, a live taunt override, and five G-key role abilities. | Target feedback (markers), threat-driven boss targeting, validation and balance are open. |
| C-14 | Prototype: all 40 characters carry the element from the design, all ten reaction rows are implemented (Inferno, Shatter, Overload, Freeze, Rot, Collapse, Purge, Eclipse, Cauterise, Frostbite), other pairs resonate, and the coverage check exercises all 780 character pairs. | Balance, boss variants and human playtesting remain open. A target can react once every 2 seconds; that value needs Z's review. |
| C-15, C-16 | Prototype: kills by anyone feed one party chain with a six second window and the design's four bonus tiers, each kill gives the killer full rage and allies within 500 units 35% of it, and a party ultimate opens a three second link window with the Duo, Trio and Full Party effects. | Z's final numbers and human playtests are open. |
| C-18 | Prototype: a stage runs ordered objective steps from one data table (kill, revive, hold single or simultaneous, carry and escort), the boss gate opens on the last step, a wipe restarts only the step in progress, and the HUD shows the current step and progress. | Each stage's own props and rules and human playtests remain open. Split steps fall back to the timed single-zone version when the party is too small, so solo stage 6 and stage 9 can be finished. |
| C-19, C-20 | Prototype: all six roles exist and are labelled, shooters keep distance, casters leave zones, guards block only from the front, every aware enemy shows who it targets, Stage 1 fields back-line rushers, telegraphed brutes and interruptible healers for both factions, and its objective (kill quota then revive the wounded scout) runs end to end. | Role balance, the teaching pass and human playtests are open. |
| C-26–C-28, D-26 | Prototype: role auras, weapon upgrades, checkpoint boons and optional Three.js effects are present. | Balance, readability, asset-character coverage and performance work listed below. |
| D-10–D-12, D-17–D-18 | Partial: recovery and prototype combat fields sync, revive/team touch buttons and placeholder party feedback exist. | Four-player, lag, bandwidth, accessibility and real-phone checks remain open. |

**Latest verification:** on the Swarm branch (2026-11-08), the full server suite passed **470 rule checks, 45 networking checks and all 780 reaction pairs**, and headless Chromium showed the Swarm picker and wave HUD. Earlier, on `enemy-ai-overhaul`, which stacked PRs #9, #10 and #11, it passed 415 rule checks, 42 networking checks and all 780 reaction pairs. C played that branch on 2026-11-07 and reported that it feels good; this is one person's first impression, with no recorded stages, party size or numbers. The balance bot predates objective steps and now clears no stages, so the older bot results below are historical; use `game/tools/ai-trial.js` for comparisons. Earlier, on `combat-depth-fixes`, the suite passed 333 rule checks, 42 networking checks and all 780 reaction pairs. Chromium checked a solo boon and G action and an online G action; these are automated checks, not a four-person playtest. One 25-minute solo bot sample cleared ten stages with Firefighter and Detective in about 16 game minutes each; Necromancer cleared three stages with one death. The bot does not use team abilities or checkpoint boons, and single random runs are not a balance verdict. The [party bot samples](playtests/2026-11-06-party-bot-smoke.md) include Stage 1 clears for one, two and four players, but no Stage 3 results; human balance results remain outstanding.

**Milestone 1 (2026-11-08):** Stages 1 to 3 and their three bosses now have prototype rules, objectives and team mechanics. The Swarm is also in (see below). The remaining M1 items are human: a recorded co-op playtest and the first outside playtest (Z-14).

**Next work:** (1) record a human Stage 1 solo/co-op session, including readability of brute warnings, healer interrupts, rescue, reactions and boon discovery; (2) improve and validate the D-06 runner with one to four players; (3) complete the remaining usability checks in [Combat depth review](COMBAT_DEPTH_REVIEW.md) and playtest reactions; (4) get Z’s decisions on Hope, wipes, combat feel and balance. Final music and SFX remain Z-owned, with D responsible for the audio engine.

## Milestones

| Milestone | Goal | Done when |
|---|---|---|
| **M0 Foundations** | The team can work and test together | Game is online on a real server, with automatic tests and an asset plan |
| **M1 Co-op core** | Stages 1 to 3 are fun with friends | Revive, threat, roles, reactions and chain work; 3 boss fights done; first outside playtest |
| **M2 Middle game** | Stages 4 to 7 | Four more stages and bosses; villain side works; first assets in |
| **M3 Final act** | Stages 8 to 10 | Full game can be finished by a party; difficulty tiers |
| **M4 Launch** | Ready for the public | All assets in, accounts, balance pass, licensed audio, launch checklist |

---

## M0 Foundations

C-01, C-02, C-03 and C-05 have a provisional implementation in the scaling slice. C-06 and Z review remain open; D-06 is needed for party measurements. Once opened, a boss gate stays open if party size grows. Quotas round up.

Before this slice, multiplayer used enemy life ×1/×1.7/×2.4/×3.1, unchanged damage, enemy count ×1/×1.35/×1.7/×2.05, and a fixed quota. Existing solo observations in HANDOFF.md are Firefighter clearing 10 stages with no deaths in about 18 game minutes, and Necromancer dying 45 times without clearing in 90 minutes; these are historical observations, not controlled comparisons. A later solo bot run after the Second Wind prototype cleared all 10 stages in 18 game minutes with Firefighter and 17 with Detective, both with zero deaths; Necromancer cleared 7 stages in 25 minutes with zero deaths. These are single random runs, and the bot counts final deaths rather than uses of Second Wind.

| ID | Owner | Size | Task | Done when | Needs |
|---|---|---|---|---|---|
| Z-01 | Z | S | Add C and D to the GitHub repository and protect `main` so changes go through pull requests | Both can open pull requests, and direct pushes to `main` are blocked | |
| Z-02 | Z | S | Answer the questions in GAME_DESIGN section 20 | Answers written in that section | |
| Z-03 | Z | M | Decide the art style and resolution, using the Necromancer as the reference | One approved reference sheet in `ASSETS/` | |
| Z-04 | Z | S | Decide whether the repository stays public, given it holds original art | Decision made and repository set | |
| D-07 | D | S | **Show the difficulty:** the party panel, open-room list and join/leave notice show the multiplier | Prototype implemented; verify four-player and real-phone readability | C-05 |
| D-08 | D | S | **Finish fullscreen** (section 19). Already built: button, L key, hidden cursor with a crosshair, cursor back in menus and after Esc, pause on exit when alone, HUD scaling. Automated browsers refuse real fullscreen, so test it by hand, and fix what breaks. | Tested by hand in Chrome, Firefox and Safari, alone and in a room | |
| D-09 | D | M | **HD drawing** (section 19): smooth scaling for HD art, a Full, Medium or Low graphics setting, and measure whether 4 players with HD art hold 60 FPS on canvas or need WebGL | Test results shared, with a recommendation | D-03 |
| Z-06 | Z | S | Approve the HD art sizes in GAME_DESIGN section 19, before producing art | Sizes confirmed in the Asset specification | |
| Z-50 | Z | S | Plan your sound delivery. Z provides all sound and music, so list what comes first and when, using the Sound specification. | Delivery order shared with D | |
| D-01 | D | M | Deploy to a real server with HTTPS using `game/docker-compose.yml`. This has never been run, so fix what breaks. | A public address where two people on different networks can play | Z-01 |
| D-02 | D | S | GitHub Actions: run `npm test` on every pull request and check `dayrim.html` matches its sources | A failing test blocks a merge | Z-01 |
| D-03 | D | M | **Asset loading.** Inlining everything won't scale: 3 villains already take 2.5 MB, so 40 characters and 10 monsters would make a huge page. Load each character's sheet when needed. Keep solo able to run from the server without logging in. | Page under 2 MB; characters load on demand with a loading state | |
| D-04 | D | S | Set up Git LFS for art and video, before the large assets arrive | New art files go through LFS, documented in AGENTS.md | Z-01 |
| D-05 | D | S | Remove the old plan text from `src/page.html` (currently hidden by the full-window layout), and delete unused sprite folders listed in HANDOFF.md | Public page shows only the game and a short intro | |
| D-06 | D | M | Make a headless party bot for the server, that joins real rooms and plays by itself | Prototype WebSocket runner reports time, downs, wipes, estimated damage and Hope; one four-bot sample cleared Stage 1 in 138.9 seconds. Repeat across seeds and compositions. | |
| C-01 | C | S | Fix the ultimate exploit: divide boss percent damage by party size | 4 ultimates deal the same percent as 1 solo | |
| C-05 | C | M | **Party difficulty** (section 9): heroes, villains and bosses get ×1, ×2, ×4 or ×8 life and damage by party size. Replaces `partyToughen`. All living enemies rescale when someone joins or leaves, and keep their percentage of life. | Unit tests for 1 to 4 players, and for joining and leaving during a boss fight. Solo is unchanged. | C-01 |
| C-06 | C | M | **Check the new difficulty is playable:** run ×2, ×4 and ×8 on stages 1 to 3 and report downs, wipes and clear time | Results shared with Z, with a recommendation on damage. Any change gets Z's approval. Later stages also need checking against `BOSS_MULT` and `DODGE` (Z-76). | C-05, D-06 |
| C-02 | C | S | Scale the kill quota with party size, using the section 9 table in one place | Unit tests for 1 to 4 players | |
| C-03 | C | M | Turn scaling into one data table (difficulty, minion life, count, quota, Hope) | All scaling reads from the table | C-02, C-05 |
| C-04 | C | S | Make citizen fear per player, so that one player's NPC kill doesn't affect everyone | Test added | |

## M1 Co-op core

A Stage 1 combat-depth prototype adds rusher, brute and interruptible healer behavior, all five G-key role actions, Overload and Break Strike reactions, and a personal boon choice at the boss gate. These are initial mechanics rather than completion of the full C-12–C-19 designs: full threat behavior, reaction balance, later enemy roles and complete checkpoint behavior remain open. Boons persist with the current character run. Balance, readability and multiplayer behavior need human playtests and Z review; final music and SFX remain Z-owned. One solo bot run after this prototype cleared 10 stages with Firefighter and Detective in 16 game minutes each; Necromancer cleared 3 in 25 minutes with one death. The bot does not use team abilities or checkpoint boons, and these single random runs do not establish balance.

C-10 and C-11 are provisional recovery implementations pending Z’s decision and D’s UI review. An online party starts with 3/4/5/6 Hope for 1/2/3/4 players; the one-player room uses 3 as a prototype alongside Second Wind. Membership changes adjust capacity while preserving Hope spent. A bleed-out at zero Hope wipes only if nobody is standing; retry refills Hope and returns to the safehouse or opened boss gate. A boss restarts from full life because boss-phase checkpoints do not exist yet; stage objective steps are implemented and the in-progress step resets. Solo offline keeps its existing death flow.

### Core mechanics

| ID | Owner | Size | Task | Done when | Needs |
|---|---|---|---|---|---|
| C-10 | C | L | **Downed and revive** (section 2): crawl, bleed-out, hold to revive, repeat penalty, Medic and Scout bonuses | Rule tests pass; solo Second Wind works | |
| C-11 | C | M | **Hope** and wipe, with restart at checkpoint | A party can wipe and retry with no stuck state | C-10 |
| C-12 | C | L | **Threat** (section 3): replaces nearest-player targeting in `updateEnemy` | Tests show Taunt pulling an enemy from a closer ally | |
| C-13 | C | L | **Team abilities** on G (section 4): Taunt, Break, Mark, Mend Link, Rescue Dash | Each works solo-safe, online and in tests | C-12 |
| C-14 | C | L | **Status and reactions** (section 5), with a script to check every pair of characters has a reaction available | Prototype: 10 named reactions and resonance cover all 780 distinct-character pairs; online reactions require different players. | Solo Resonance is implemented at half strength; balance and human playtests remain open. |
| C-15 | C | M | **Party chain** and shared rage (section 6) | Prototype: one counter for the party with the design's 5/12/20/30 bonuses, shared rage within 500 units, and the personal combo and best still saved per player. Rules and networking tests cover it; linked ultimates are implemented under C-16. | Z's numbers, human playtests |
| C-16 | C | M | **Linked ultimates**, plus the shorter effect for allies | Prototype: a 3 second window, Duo/Trio/Full Party as designed, damage applied once after the boss share, and allies see the ground nova rather than the fullscreen, so they can still dodge. | Z's numbers, human playtests |
| C-17 | C | M | **Boss framework:** guard bar, stagger, enrage, arena doors, phases, telegraph helper. Used by all 10 bosses. | Prototype: every boss gets a guard bar fed by Break and reactions, a 5s stagger that raises damage taken, a 0.6s minimum telegraph on every big attack, an enrage clock, phase breathers that clear enemy fire, and an arena that holds the party in until the boss dies. Stage 1 boss runs on it. | Per-boss guard tuning, phase tables for stages 2-10 and the stage-1 boss's own mechanics are open. |
| C-18 | C | M | **Objective framework:** progress, checkpoints, carry, hold, escort | Used by stages 1 to 3 | |
| C-19 | C | M | **Enemy targeting markers and roles** (section 11) | Rusher, Brute, Shooter, Caster, Guard and Healer behave as described | C-12 |

### Stages and bosses

| ID | Owner | Size | Task | Done when | Needs |
|---|---|---|---|---|---|
| C-20 | C | M | Stage 1 Sunrise Hollow, with its objective | Prototype: the objective line, marker and edge arrow point players at the wounded scout. Mouse players get a hold-to-revive button nearby; touch players use the revive control. | C-10, C-18 |
| C-21 | C | M | Boss: Crystal Scurrier (Pillar Break) | Prototype: Skitter Rush and Shard Spray at full life, Burrow and two crystal pillars at half life. Pillars heal the boss; solo breaks one with a charged move, a party breaks one with two hits inside 2s. Rules tests cover both, human tests open. | Human playtest, pillar art and the asset animations are open. |
| C-22 | C | M | Stage 2 Noonshade Thicket: thicket, beacons, Stalker | Prototype: seeded thicket hides enemies beyond 120 units for each player, Stalkers ambush from it with a warning and a dodge opening, and each beacon draws a wave and is set back when the lighter is hit. Rule tests pass. | Stalker art (Z-12), balance and human playtests are open. The balance bot does not play objectives, so it cannot clear this stage. |
| C-23 | C | M | Boss: Gloom Eye (Look Away) | Prototype: gaze beam, triple slam, blinding pulse at 60%, reverse sweep at 25%, Look Away with a back eye that only takes guard hits from behind, and the solo dodge-through-beam version. Rule tests pass; bot runs clear it solo and in parties. | Human playtests and boss art |
| C-24 | C | L | Stage 3 Duskwater Fen: rising water, escort boat, Lurker | Prototype: a rising and falling tide slows players off seeded islands, clearings and bridges, with the same rule used for online prediction. Lurkers grab and drag a player until an ally hits them; solo, the player's own hits free them. The escort step already existed. | Human playtests and Lurker art (Z-12) |
| C-25 | C | M | Boss: Banshee Phantasm (Lantern Anchor) | Prototype: wail ring with a gap, untouchable Phase Drift, Possess at 50%, and Lantern Anchor: she only takes damage within 170 units of a lit lantern. A lantern is lit while carried and for 8 s after being set down with F; solo it stays lit. Rule tests pass; bot runs clear it solo and with two players. | Human playtests. Four-player bot parties did not clear it under the ×8 rule. |

### Prototype follow-up

| ID | Owner | Size | Task | Done when | Needs |
|---|---|---|---|---|---|
| C-26 | C | M | Balance the five passive role auras in solo and parties; review stacking, range, recovery and clarity | All 40 characters covered; tests and human balance notes reviewed by Z | D-06 |
| C-27 | C | M | Playtest the two safehouse weapon upgrades, including melee arcs, ranged cones and spell blasts | Prototype: melee, ranged and spell upgrades show current and next effects; signature moves use the same two damage tiers. Tier-2 pistol/bow piercing, non-boss shield interrupts and nearby ally healing are implemented. Rule tests, delayed online purchase confirmation, reduced-motion checks and desktop/phone-viewport checks pass. | Z review and human playtesting of balance, progression and visual clarity | D-06 |
| C-28 | C | M | Review boss-gate boon choices and their run/save lifecycle | Choices are discoverable, meaningful and reset at the agreed end of a run; tested solo and online | C-18 |
| C-29 | C | S | **Haste:** levels and trained Agility shorten every cooldown through one `cdMul`, floored at 60% of base | Prototype: implemented with rule tests and shown on the character sheet. Needs Z review and a balance pass. | |
| C-30 | C | S | **Gore pass:** damage-scaled blood, chunks on heavy hits and kills, pools, wound trails, per-family blood colour | Prototype: implemented with a capped decal list (`GORE.cap`) and rule tests. Z review open. | |
| C-86 | C | L | **Enemy AI overhaul:** attack slots and circling, tracked wind-ups, combos, delayed swings, punishes, leading shots, role behaviour, boss chains and a hits-to-down damage curve | Prototype: tuned from the `AI` table and `WEAK_HITS_TO_DOWN` in `game.js`, with rule tests and `game/tools/ai-trial.js` samples. Changes how solo plays, so it needs Z's approval. | Recorded playtests with several players, kit villain behaviour and Z's review of the ×8 party stack with stronger enemies. C's first play on 2026-11-07 felt good. |
| D-26 | D | M | Measure and polish the Pixel 3D world (`game/three/`, bundled as `vendor/three-world.js`). It replaced the optional Three.js r187 effects layer on 2026-11-20. | Offline fallback, context loss, reduced motion and performance tested on target devices. `test-three.mjs` has 21 automated checks; no device measurements yet. | D-09 |

### Minions, day and night, power-ups

| ID | Owner | Size | Task | Done when | Needs |
|---|---|---|---|---|---|
| C-70 | C | L | **Minion squads** (section 15): Swarm, Pack, Siege, Escort, leaders and panic | Squads spawn as groups and behave as described | C-19 |
| C-71 | C | M | **Minion family traits:** Skeleton rises, Voidling blinks, Toxin puddles | Each tested, with a way to counter it | C-70 |
| C-72 | C | S | Villain recruit rule, and speed bonus for minions near a villain | Limit of 6 is enforced | C-70 |
| C-73 | C | M | **Day and night rules** (section 16): four periods, element bonuses, elite odds, shop prices, dusk warning | Prototype (2026-11-21), all section 16 period effects built: `DAYNIGHT` in `game.js` holds the four periods, and `period(h)`/`dn()` read them. Night enemy damage (+15%), gold and experience (+25%), doubled elite and strong-minion odds, 10% cheaper shops by day, +50% safehouse healing at dawn, holy/burn/void +15% by day/dusk/night, the 19:00 warning, the night crowd (`crowdNight`), more shooters and casters by day (`ranged`), and ordinary night-born rivals retreating at dawn (`dawnRetreat`) all come from the table; Stage 7 rust uses the night period. 27 rule checks, each shown to fail when its rule is removed. Open: Z's review of the numbers. | |
| C-74 | C | M | **Clock rules:** clock pauses during boss fights, boss arena uses the stage's starting hour, stage 10 stays at midnight | Tests pass | C-17 |
| C-75 | C | M | **Lamps:** breakable by enemies, relight with F, removes the night vision penalty | Works online | C-73, D-51 |
| C-76 | C | M | **Pickups** (section 17): Rage Shard, Iron Skin, Quick Hands, Echo, Mana Surge, Ghost Step | No stacking, timer resets on repeat, tests pass | |
| C-77 | C | M | **Team power-ups:** War Drum, Life Bloom, Revive Flare, Hope Stone | Range and activation work with 4 players | C-10, C-11, C-76 |
| C-78 | C | M | **Give items to allies:** throw a potion, gift a pill | Server checks range and that the item is owned | D-52 |
| D-50 | D | M | **Sync and show power-ups:** icons, timers on the party panel, pickup labels | Readable with several running at once | C-76 |
| D-51 | D | M | **Night vision rendering:** dark edge with light from lamps and players, cheap enough for phones | Passes performance check on a real phone | C-73 |
| D-52 | D | S | **Target an ally** for potion and pill gifts. Settle the key with C, as T opens the menu today. | Works on mouse and touch | |

### Sound engine

| ID | Owner | Size | Task | Done when | Needs |
|---|---|---|---|---|---|
| D-60 | D | L | **Audio engine** (section 18): volume groups, distance and direction, 24-sound limit with priority, random version and pitch | Settings saved, and heavy fights don't crackle | |
| D-61 | D | M | **Sound loading:** load per character and stage, with a fallback to today's synth while files are missing | Page stays under the D-03 limit | D-03 |
| D-62 | D | M | **Sound data table:** one file mapping each game event to its sounds, so that Z can add sounds without touching code | Adding a sound needs no code change | D-60 |
| D-63 | D | M | **Footsteps:** ground type from map tiles, body type per character, synced to walk frames | Each ground type and body type audible | D-62, C-80 |
| D-64 | D | M | **Attack sound layers:** weapon, impact, element, character signature | Each character can sound different, with placeholders | D-62 |
| D-65 | D | L | **Music system:** cross-fade between day, night, calm and combat layers, safehouse, boss phases, and side themes | Changes fade with no gaps or restarts | D-60 |
| D-66 | D | S | **Online sound rules:** other players' sounds are quieter, downed alerts are always heard | Tested with 4 players | D-60 |
| C-80 | C | S | Give each stage tile a ground type, and each character a body type and material | Data used by D-63 | |
| C-81 | C | M | **Fire sound events from rules:** telegraphs, reactions, revive, objectives, power-ups | Every event in section 18 has a name in the data table | D-62 |

### Networking, HUD and menus

| ID | Owner | Size | Task | Done when | Needs |
|---|---|---|---|---|---|
| D-10 | D | M | Sync new fields: downed, threat target, statuses, guard, objectives (`sync.js`) | Bandwidth stays under 25 KB/s per player before compression | C-10 |
| D-11 | D | M | **Party panel:** life, downed timer, status, rage, ultimate ready | Readable at phone size | C-10; simulated four-player mobile layout checked, real-phone playtest open |
| D-12 | D | M | **Revive and ally UI:** ring around downed ally, progress bar, screen-edge arrows | Tested with 4 players | C-10 |
| D-13 | D | M | **Pings and quick phrases** (section 14), with server rate limits | Spam can't flood others | |
| D-14 | D | M | **Lobby:** role of each player, ready check, host starts, difficulty and stage choice | Party can choose before starting | |
| D-15 | D | M | **Rejoin in place:** a reconnecting player returns to the same spot and state, not the safehouse | Disconnect test passes | |
| D-16 | D | S | Boss bar with guard meter and phase marks. Objective tracker. | Matches design | C-17, C-18 |
| D-17 | D | M | Keep own-character prediction in step with new states such as crawl, root and drag | No snapping at 200 ms lag | C-10 |
| D-18 | D | M | Touch controls have portrait and landscape layouts, a floating movement stick, held-state feedback, cooldown labels and cancellation handling. Solo Chromium layouts checked at 320×568, 390×844 and 844×390. Add ping; test combat, revive and party play on real phones. | One full stage played on a phone | C-13 |

### Art and playtest

| ID | Owner | Size | Task | Done when | Needs |
|---|---|---|---|---|---|
| Z-10 | Z | L | **First art batch:** one of each job, 5 heroes (Guardian, Detective, Prodigy, Exorcist, Vigilante) | Delivered to the Asset specification below | Z-03 |
| Z-11 | Z | L | Boss art: Crystal Scurrier, Gloom Eye, Banshee Phantasm | Delivered to spec | Z-03 |
| Z-12 | Z | M | New enemy art: Stalker, Lurker | Delivered to spec | Z-03 |
| Z-13 | Z | M | **Done 2026-11-10** (19 generated sounds from tools/make_audio.py, wired in; the ping sound waits for a ping feature). First sounds: revive, ping, reactions and links (section 18) | Delivered as licensed files | Z-50 |
| Z-14 | Z | M | **Run the first playtest** with 4 outside players, using a simple form: what was fun, confusing or unfair | Results shared in `docs/playtests/` | D-01, C-25 |
| D-19 | D | M | Import tool: turns delivered art into game sheets automatically and reports what's missing | One command imports a character | D-03 |

## The Swarm

An endless wave mode on the stage maps, added on 2026-11-08. It is tuned from the `SWARM` table in `game.js`, and `node game/tools/ai-trial.js --mode swarm` measures it.

| ID | Owner | Size | Task | Done when | Needs |
|---|---|---|---|---|---|
| C-90 | C | M | **Wave director:** wave n sends base + step × n enemies scaled by party size, at most 50 alive, with tougher and harder-hitting enemies from wave 6 and Stalkers, Lurkers and rivals mixed in | Prototype with rule tests | |
| C-91 | C | S | **Boss waves:** every fifth wave rotates the Crystal Scurrier, Gloom Eye and Banshee on any map | Prototype with rule tests | |
| C-92 | C | S | **Runs:** breaks revive, heal and hand out a potion; a wipe or solo death ends the run, keeps the best wave and starts a new run; nothing else reaches the story save | Prototype with rule tests | |
| C-93 | C | S | **Entry:** a Swarm picker in single-player and a Swarm option when creating a room, clamped to the furthest stage reached; the room list shows the wave | Prototype with networking tests | |
| C-94 | C | M | **Balance:** human runs solo and in parties; set the growth curve | Bot samples only. A perfect-dodging bot reached wave 28 alone without falling, so human results decide the curve. | C-90 |

## Landed outside the plan

Work that was built before it had a task row. Owners are who built it; Z approves anything players see or feel, as usual. Prototype means the same as in the progress snapshot.

| ID | Owner | Size | Task | Done when | Needs |
|---|---|---|---|---|---|
| Z-70 | Z | M | **Ability and Use** for every character: press C to ready, click to use, with game-style notifications (2026-11-11) | Prototype: in `main` with rule tests. Balance and human playtests open. | |
| Z-71 | Z | S | **Movement feel:** 8-step walk, 5-step attack, sprint on Shift for 8 mana a second (2026-11-11) | Prototype: in `main`. Human playtests open. | |
| Z-72 | Z | L | **Story mode "The Ten Hours":** a game modes screen and three chapters, one per boss of stages 1 to 3, with its own save per side (2026-11-11) | Prototype: in `main`; `test-story.js` has 1014 checks. Chapters for stages 4 to 10 and human playtests open. | |
| Z-73 | Z | L | **Chibi characters and charged attacks:** all 40 characters redrawn; hold to charge a beam, lunge or gun-specific charged shot; heavy hits stagger (2026-11-13) | Prototype: in `main`. Human playtests open. | |
| Z-74 | Z | M | **Side quests:** 30 handwritten quests (three per stage, two or three offered per run) in six kinds, and the Quests panel on J (2026-11-21) | Prototype: on `dev` with rule tests; online acceptance is a checked server action. Human playtests open. | |
| Z-75 | Z | S | **Boss final attack:** once per fight at 25% life, a ring and a full-screen scene; a dash or leaving the ring avoids it. Tuned from `FINAL` in `game.js` (2026-11-21) | Prototype: on `dev` with rule tests. Readability and balance need human playtests. | C-17 |
| Z-76 | Z | S | **Harder late stages:** from stage 5, more boss life (`BOSS_MULT`), and bosses and minions dodge plain hits (`DODGE`); charged shots, beams, abilities and ultimates can't be dodged (2026-11-21) | Prototype: on `dev` with rule tests. Needs a balance pass with C-06, C-40 and C-60. | |
| Z-77 | Z | M | **The Shade:** from stage 5, a dark copy of each player must fall before the boss appears. Tuned from `SHADE` (2026-11-21) | Prototype: on `dev` with rule tests. Balance and human playtests open. | |
| Z-78 | Z | M | **Unique quick attack and the Chronomancer:** holding the attack turns the charge blue (1.2 s), green (3 s, ×2) and red (6 s, ×4); the Chronomancer gets rewinding shots, a time-stop fan and Time Field (2026-11-24) | Prototype: on `dev` with rule tests. Balance and human playtests open. | |
| Z-79 | Z | M | **Signature kits for four characters:** Firefighter (axe +2, quick attack ×4/×6/×10, Fire Truck ride with ramming and boost), Voidwalker and Void Empress (void shots that push, void-area quick attack with a scare on red, Void Field that traps and strikes once per level), Shadow Monarch (life steal, ×1/×2/×5 quick attack, Vampire Form). "+1" means +50%; life steal +1 is 10% of damage. Tuned from `SIG` in `game.js` (2026-11-24) | Prototype: local, with rule tests (969 rule checks pass, 2026-11-24) and a browser look at the truck, wings and Void Field. Not played by a person; balance open, especially Fire Truck speed (×4) and the red ×10. | Z-78 |
| Z-80 | Z | M | **Pyromancer signature kit:** fire bolts +1 that set enemies ablaze (3 s burn), quick attack Flame Wave / Fire Wall / Flame Pillar (×2/×3/×5), and Meteor Storm (6 to 12 meteors by level). Tuned from `SIG.Pyromancer` in `game.js` (2026-11-24) | Prototype: local, with rule tests (978 rule checks pass, 2026-11-24) and a browser look at Meteor Storm and burning. Not played by a person; balance open. | Z-79 |
| Z-81 | Z | S | **Never stuck:** boss arenas no longer fence players in, boss-fight respawns use the nearest open spot (`homeSpot`, `freeSpot`), and an Unstuck button (U) frees a player from walls (2026-11-25) | Implemented with rule tests (994 rule checks pass, 2026-11-25): 60 maps checked for a clear respawn spot. Not yet played online. | |
| Z-82 | Z | S | **Fire Truck passenger:** one other player can hop in (H) and ride along behind the driver (`SEAT`, `seatStep`, `doRide`, server action `ride`) (2026-11-25) | Prototype: rule tests cover the seat, the third player and drop-off. Not played online by people yet. | Z-79 |
| Z-83 | Z | M | **AI teammates (single play):** +1 to +3 random companions one level below the player (`AI_MATE`, `addCompanions`, `aiThink`, `aiTurn`); they count for party difficulty, while puzzles that need real teammates use `soloPlay()` / `humanSize()` (2026-11-25) | Prototype: rule tests (1003 rule checks pass, 2026-11-25) and a browser look at two teammates fighting on stage 1. Not played through a full stage or boss yet; the AI is simple (no objectives, no reviving you). | |
| Z-84 | Z | S | **Swarm online, easier to find:** separate Create Swarm room button in the lobby and a Swarm online button in the Swarm panel. The online Swarm mode itself already existed (2026-11-25) | Implemented; lobby not yet checked by people. | |
| Z-85 | Z | S | **Party panel, one-press pickup, party gold:** `drawPartyPanel` under the stage box in all HUD layouts (replaces the online player list in `netHud`); the driver's H picks up the nearest player (`pickUpTarget`); gold drops ×`partyGold()` (2026-11-25) | Implemented with rule tests (1009 rule checks pass, 2026-11-25); panel checked in the browser with two AI teammates. Phone layouts not checked on a real phone. | Z-82, Z-83 |
| Z-86 | Z | M | **Tank kits for the Guardian and the Soul Forger:** taunting or splashing basic hits, three quick-attack shapes each, and Aegis / Soul Anvil, a 6 s taunt plus a party shield worth 50% of the tank's life plus 25% per extra party member (`TANK`, `tankSoak` in `hurtPlayer`, `tankStep`) (2026-11-25) | Prototype: rule tests (1033 rule checks pass, 2026-11-25). Not played with a real party against a boss yet; shield size is the main balance knob. | Z-79 |
| Z-87 | Z | S | **Teleport to a teammate and new party panel:** party panel is now a page element (`#party`, `drawPartyPanel` places it) with a Teleport button per teammate; `doTeleport` with a shared 60 s `TELEPORT_CD`, server action `tp` (2026-11-25) | Implemented with rule tests (1038 rule checks pass, 2026-11-25). Phone layouts not checked on a real phone. | Z-85 |
| Z-88 | Z | S | **Story mode and Warzone paused:** both buttons are greyed out and disabled on the modes screen (no Warzone trailer on hover); Quick Game is first. The story code and its tests stay (2026-11-25) | Done for now; switch back on in `story.js` (the `[data-m=story]` handler) and `page.html`. | |
| Z-89 | Z | S | **Stage song "For the King":** `SONG` in `ui.js` plays it on even stages and halves the bird ambience (ambience A) meanwhile; file `sprites/sfx/mus-for-the-king.m4a` (2026-11-25) | Implemented; checked in the browser (song on for stage 2, off for 1 and 3; birds at half). The original .ogg still needs to be placed at `ASSETS/audio/for the king.ogg` by the owner so `make_sfx.sh` can rebuild it. | |
| Z-90 | Z | S | **Boss music bursts and victory loop:** `BOSS_LATE` (10 s burst after 60 s, then every 30 s) layered over the entrance track by `lateBurst`; `mus-victory.m4a` from `ASSETS/audio/boss victory loop.wav` plays on defeat (`VICTORY_MS` 45 s) (2026-11-25) | Implemented; checked in the browser with a summoned boss and a skipped clock. | |
| Z-91 | Z | S | **Blank character cards fix and asset check:** `ATLAS` retries once and falls back to `sprites/dayrim-cast.png` (`ATLAS_PNG_URL`); the character screen redraws when the art loads; server `ASSET_TYPES` gains `.png`. All 144 linked assets checked on disk, in git and served (2026-11-25) | Implemented. The original report could not be reproduced here (dev served every file and the cards drew on a fresh visit), so the fix covers failed or slow downloads and browsers without WebP. | |
| Z-92 | Z | S | **Gentler Stage 5 toxin and clean springs:** `SPORE` retuned (fill 0.5/s, clouds +4/s, 1.5% life every 2 s, 20% floor); `SPRING` places 8 clean springs (`springInit`, `inSpring`) shown on the map and minimap (2026-11-26) | Implemented with rule tests (1043 rule checks pass, 2026-11-26); checked in the browser. | |
| Z-93 | Z | M | **Detective and Ranger kits:** pushing basic shots with a 2 s rapid-fire streak (`STREAK`), ×3/×4/×7 quick attack (`aimCharge`; Detective roll, Ranger empowered shots), Wolf Form (`wolf`, `wolfClaw`, `wolfPounce`) and Vanish with arrow shower (`shade`, `arrowShower`) (2026-11-26) | Prototype: rule tests (1057 rule checks pass, 2026-11-26) and a browser look at the werewolf, pounce and shower. The old Detective Lock On / Execute ability is no longer used by anyone; its tests now cover the Inventor's Stun Gun. Not played by a person yet. | Z-79 |
| Z-94 | Z | S | **Gun basic attack for all gun heroes:** `gunHero` and `GUN_BASIC` give every hero whose own weapon shoots (Detective, Ranger, Inventor, Falcon EX) +1 damage, push back and the Rapid fire streak (2026-11-26) | Implemented with rule tests (1065 rule checks pass, 2026-11-26). | Z-93 |
| Z-95 | Z | M | **Vigilante and Inventor kits, enemy boost:** Vigilante wide sweep, reach charge (`vigSweep`) and Lasso (`lasso`, `tie`, `ropeSnare`, `e.tiedT`); Inventor slowing ray (`slowS`), ray beam (`rayBeam`) and Cyborg Ally (`summonAlly`, `summonTick`, summons don't count for party size); `ENEMY_BOOST` makes enemies 25% stronger, 25% more and 25% faster to arrive (2026-11-26) | Prototype: rule tests (1078 rule checks pass, 2026-11-26). The old Inventor Stun Gun and Vigilante Grapple tests now use the Sage and the Soul Stealer. Not played by a person yet; the enemy boost needs a balance check. | Z-94 |
| Z-96 | Z | M | **Voxel preview (proof of concept, Phase A of [VOXEL_PLAN.md](VOXEL_PLAN.md)):** a "Voxel preview (2 min)" button on Stage 1 for the Detective. `three/voxel.js` adds an isometric camera (`isoMatrix`, `isoProject`, `isoUnproject`; same ground area as the classic view), block ground sampled from the stage's own ground art, block walls about 26 units high, block trees and flowers from the stage's props, and a block-built Detective with walk, shoot, guard, dodge roll, hurt tilt with white flash and downed poses. Other actors stand up as camera-facing cards. Aim uses `scrPt`/`vxUnproject`; movement keys and the touch stick turn with `moveRot` (0 on the server). Drawing only: rules, maps and networking are unchanged. | Prototype: 6 new Pixel 3D checks (camera matches its maths, aim round trip, W/D/S/A map to up/right/down/left on screen, same view area, depth order, ground layer covers the screen). Short agent browser look on 2026-11-27: the scene draws, W moves up the screen and the mouse aims where it points. Shooting, getting hit and phones were not checked in a browser; no human has played it. Remaining Phase A: on-world HUD markers beyond the objective pointer and danger arrows, wall cutaway, auto zoom. 2026-11-27 fix: the owner could not find the button (it hid for other characters, later stages and touch screens); it now always shows while playing, says what it needs, and sits bottom left on touch screens (checked by the agent at phone size). 2026-11-27 extension: Wolf Form (`wolfModel`) and all six minion types (`rigModel`, built from each minion's `SPECS` rig record, so new minion types need no extra work; strong ones ×1.4) are block models too; their bars and role tags stay on a card. Agent browser look only. | Z-73, D-26 |
| Z-97 | D | M | **Phone landscape layout:** phones play sideways only (`#rotate` notice by CSS media query, solo play waits via `rotateWait`, fullscreen asks for a landscape lock). New layout for `mobileLand()` (touch, wider than tall, at most 600 px high; class `mland` on `.screen`): joystick resting bottom left (`joyHome`, starts only in the lower-left area), attack cluster bottom right, item row along the bottom, More and Menu top right, compact status, minimap and clock top left (`hudLandscape`), thin party rows with a full-size teleport button. The voxel button sits top right there. | Prototype: agent browser checks at 844×390 and 375×812 on 2026-11-27 (layout, joystick moves the player, status area does not start the joystick, voxel preview runs, turn-sideways notice). No check on a real phone or with real fingers yet. | D-09 |
| Z-98 | D | S | **Voxel Phase 0, groundwork** ([VOXEL_PLAN.md](VOXEL_PLAN.md)): the hero checklist; an upright effect layer (effects drawn around a hero stand up beside the block body); voxel open to every hero on every stage with no time limit; lineup tool `DAYRIM_GFX.lineup=true` for screenshot review. | Prototype (2026-11-27): see the snapshot. Shots, hazards and ground-target markers are still flat (Phases 4, 6, 2). | Z-96 |
| Z-99 | Z | L | **Voxel Phase 1, hero bodies:** block bodies for all 20 heroes from their rig records, with every hat, mask, outfit, hair style and cape, per-hero extras, and the current weapon in hand. | Implemented (2026-11-27, owner reviewed in the browser and asked for fixes, all made): chibi heads, face accessories and weapons voxelised from the game's own chibi drawings (`hullVoxels`, `vxHeadArt`, `vxWeaponArt`); Wolf Form and Fire Truck voxelised from their drawings (`vxFormArt`); Aegis dome. Agent close-up review of all 20 and the three forms (screenshots in `docs/playtests/`); needs the owner's review. Owner report 2026-11-27: eyes showed on the sides of turned heads; fixed (faces on the front only) and checked by the agent from the side. NPCs and side-quest people are voxel chibi people too. Side-quest objects and animals (items, totems, guard shrine, parcel and flag, sheep and hounds, lantern boat, canisters, purifiers, generators) are block models (`PROP_SHAPES`, `vxProp`); the remaining stage objective props are listed for Phase 8. | Z-98 |
| Z-100 | Z | M | **Voxel Phase 3, animations:** every rig pose and motion per weapon kind (idle, walk, sprint, attack, charge, beam, cast, guard, dodge, hit, pickup, downed, revive, respawn, lunge trail, stealth, size buffs, wading). | Prototype (2026-11-29): `poseAnim` in `three/voxel.js` takes the anim, frame and attack progress worked out by `vxAnimOf` in `effects3d.js` (the same choice as `drawPlayer`) and copies the 2D rig's angles and five attack keyframes, eased between keys. There is one swing per weapon kind (`VX_ATTACK`: punch, shoot, swing, heavy, thrust, throw, cast, bow, shield bash; weapons mapped in `VX_MOTION`). Also: walk and run on the 2D stride timer, idle breathing, charge with a tremble, beam, cast, guard, hit, pickup (crouch, then lift), downed, getting up after a revive, rising out of the ground on respawn, three lunge ghosts, see-through stealth, waist-deep wading, size buffs. Agent browser look at a pose sheet only (`docs/playtests/2026-11-29-voxel-attack-poses.jpg`, `...-hammer-windup-impact.jpg`); no human has played it. Remaining: an owner review on Stage 1; minions still use the simpler poses; no elbows or knees, so the bow draw and pickup crouch are approximate. | Z-99 |
| Z-101 | D | M | **Voxel Phase 4, weapons and basic attacks:** all 30 weapons as block models that swap with Tab; projectiles at chest height, muzzle flashes, upright swing arcs, Rapid fire glow, pierce and push effects. | Prototype (2026-11-29, built by Z at the owner's request): the weapons swap with Tab since Phase 1. New: `vxShot` in `effects3d.js` draws every shot as blocks at chest height (ground point under it, 23 units up), with a shape per kind: bullet, tracer and pellet tracers, arrow, wind crescent, card, flask, shard, flash, and orb, arcane, comet, plasma, ember and skull cores with circling blocks and a trail. Tiers add a ring of accent blocks, piercing shots a cyan streak, pushing shots a white ring; thrown shots keep their ground shadow. The 3D shot glows moved to the same height. `vxAttackFx` adds the muzzle flash, the spell ring at the hand, melee swings as a fan of blocks in the weapon's colour with a white tip (the flat 2D arc and flash are skipped for voxel heroes), and a Rapid fire glow (circling embers at the gun hand while the streak is on; 2D only shows the callout). Hit sparks are the existing 3D sparks. Agent browser look only (`docs/playtests/2026-11-29-voxel-shots.jpg`, `...-swing-arc.png`); no human has played it. Remaining: an owner review; enemy melee swings and minion attacks keep their 2D look. | Z-99 |
| Z-102 | C | L | **Voxel Phase 5, quick attacks:** charge rings and tier colours in 3D; every kit's charged moves and the shared tiers. | Prototype (2026-11-29, built by Z at the owner's request): `vxChargeFx` in `effects3d.js` draws the hold-to-charge in blocks for voxel heroes, with the same thresholds as 2D (`CHARGE`, `CHARGE_TIER`, colours `TIER_COL`). It draws the tier ring at the feet (blue, green, red, pulsing, with rising sparks at green and red); for marksmen, the aim fan of the coming charged shot as marching dots at chest height plus a ready ring at the hand; for everyone else, a growing core at the hand with a ready ring and sparks drawn in; and a burst of blocks in the tier colour on release. The flat 2D charge drawing is skipped for voxel heroes, and beams keep the 3D ray. The kits' charged moves (shots, lunges, beams, void areas) already draw through Phases 3 and 4. Checked by the agent on the Detective and the Sage (`docs/playtests/2026-11-29-voxel-charge-*.png`); no human has played it. Remaining: an owner review; minions and rivals keep their 2D charge look. | Z-101 |
| Z-103 | C | L | **Voxel Phase 6, abilities and forms:** all 20 hero abilities and their Use, including Fire Truck with passenger seat, Vanish, Lasso, Cyborg Ally, Meteor Storm, Titan Form and Decoy; aim shapes for the tilted camera. | Prototype (2026-11-30, built by Z at the owner's request). Found: in 2D, ability markers and effects show height by moving up the screen, which lands them in the wrong place on the voxel ground. `vxAbility` (effects3d.js) now draws every hero's ability in the voxel view: flat rings stay on the ground, while the target reticle floats over the target with a dotted aim line from the hand, the heal cross floats over the ally, line aims run at chest height, the cast-up orb gathers at the hand, ability shots (bullet, bolt, spear, hook) fly at chest height and lobbed orbs arc through the air. `vxSigFx` rebuilds the height effects in blocks: the meteor falling from the sky, the anvil drop, the arrow shower, Judgement's light columns, the flame pillar, the pounce and lasso arcs, the Inventor's ray beam and the hose. Time Field gets a turning wall of time blocks, Void Field a rising vortex, and Titan rising motes; tied enemies get three rope loops round their bodies (`vxTied`), and Falcon Dive lifts the hero between dives. Wolf Form, the Fire Truck, Aegis, the decoy and the blitz copies were done earlier. Agent browser check (`docs/playtests/2026-11-30-voxel-phase6-7.png`, `...-height-effects.jpg`); no human has played it. Remaining: an owner review; villain abilities wait for the villain round. | Z-102 |
| Z-104 | D | M | **Voxel Phase 7, ultimates and combat feel:** in-world ultimate effects, combo link, hit stop and shake, hit sparks, element reactions, passive auras, healing links. | Prototype (2026-11-30, built by Z at the owner's request). `vxCombat` (effects3d.js): during an ultimate a pillar of light in its colour stands on the hero with embers spiralling up, and each of its three hits sends a shockwave of blocks out to its reach; hit sparks are starbursts of blocks at chest height (bigger on criticals); nova bursts are expanding block rings; passive auras show as motes of the aura's colour circling each hero; a tank's shield links run at chest height to each covered ally, with a ring of blocks round them. Hit stop and screen shake already move the voxel camera. The combo link stays in the HUD (screen space), and reaction bursts use the existing 3D sparks and rings. Agent browser check only; no human has played it. | Z-103 |
| Z-105 | D | M | **Voxel Phase 8, around the hero:** floating bars and tags, status markers, aim and danger marks, pickup and revive rings, block loot, downed bodies, respawn. | Prototype (2026-11-30, built by Z at the owner's request). Found: enemy wind-up danger cones, elite rings and boss telegraphs were painted on their upright cards, so in voxel they stood up; other players' name tags and life bars and all loot lay flat. Now `vxGround` (render.js) puts ground marks on the ground layer even inside a card; tags of other players and AI teammates stand on an upright card; loot is blocks (`vxLoot`, `PROP_SHAPES` loot models: gold stack, potion, Fast and Magic pills, Stamina Tonic, gems in their rarity colour with a light column, and the weapon itself turning in the air via `weaponModel`) over a glowing pickup ring with standing labels; status shows in blocks (`vxStatus`: stun stars over the head, webs round the legs, rust flakes, Fast and Magic motes, carried canisters and purifiers held overhead); downed heroes get a pulsing glow and a revive ring that fills with the revive (`vxDowned`). Respawn (rising from the ground) and the lying pose came in Phase 3. Agent browser check (`docs/playtests/2026-11-30-voxel-loot.jpg`, `...-danger-cone-web.png`); no human has played it. | Z-100 |
| Z-106 | Z | L | **Voxel Phase 2, landscape for Stages 1 to 10** (moved up from Phase 8 on 2026-11-27, owner request): each stage's own vegetation and scenery voxelised from its Pixel 3D theme kit (`kitGeometry`, `voxelizeGeometry`), ground detail (grass tufts, pebbles, puddles, mud, plank bridges, shore stones, fallen logs), braziers and ruins; then objective props, hazards, walls by theme, water edges, wall fade and auto zoom. | Prototype (2026-11-29): everything in the row is built. Vegetation, scenery and ground detail (2026-11-27); walls in each stage's own style (`WALL_STYLE`), banks along the water, block models for every stage goal (`PROP_SHAPES`: pillars, egg sacs, lanterns, vents, Ghoul generator and coil, scrap, springs, plates), hazards as moving blocks (`createDynBlocks`), wall fade (`VX_FADE`) and auto zoom (`VX_ZOOM`, zooms in only) (2026-11-29). Checked by the agent in a browser on Stages 1, 2, 3, 5, 7 and 10 (`docs/playtests/2026-11-29-voxel-*.jpg`); no human has played it. Remaining: the review stop (owner plays Stages 1, 5 and 10); phones need a lighter version (Phase 9). | Z-98 |
| Z-107 | D | M | **Voxel Phase 9, other players, AI teammates, phones:** voxel for everyone in the party; phone speed with automatic step back to Pixel 3D; a lighter landscape on phones (fewer, larger blocks). | Prototype (2026-12-01, built by Z at the owner's request). AI teammates and other players already went through the same voxel path as your own hero (`vxHero` in the draw loop, `TAG_KEY` tags); every field the voxel poses read is in the server's `OTHER_KEEP`, so online players need no new code. Phones: `buildVoxel(st,th,light)` builds a light landscape (plants voxelised `VOX_LIGHT`=1.8× larger, no grass tufts, pebbles, puddles or flowers, one slab per pavement tile, half the bank stones), drawn at `VX_LITE.res` (66%) of the screen resolution; it is the default on touch screens. The speed check (`vxSpeed`) steps down after 240 frames averaging over 42 ms: first to the light view (remembered as `dayrim-voxlite`), then back to the player's earlier graphics setting with a banner; the old slow-device check now steps voxel down instead of jumping to Classic 2D. Agent browser check 2026-12-01 (desktop size): 3 AI teammates in voxel with tags on Stage 1, none stuck on the house walls; light view 178,072 blocks against 486,703 (`docs/playtests/2026-12-01-voxel-*.jpg`). **Not checked:** two online players in voxel in the browser, a real phone's speed, the step-down firing on a slow device. | Z-105 |
| Z-108 | D | S | **Voxel Phase 10, release:** voxel as a saved graphics setting; screenshot sheets for 20 heroes × 10 stages; tests and docs. | Open | Z-100 to Z-107 |
| Z-109 | C | S | **Faster lantern boat:** the Stage 3 escort boat moves at `ESCORT_SPEED` 90 units a second (was 54), owner request 2026-11-27. | Implemented: rule test checks the speed (1079 rule checks, 2026-11-27). Not playtested. | C-18 |
| Z-110 | Z | ongoing | **Voxel Phase 11, fixes from the owner's testing on dev:** whatever the owner reports as "phase 11" while testing dev is listed in VOXEL_PLAN.md (Phase 11 table) and fixed later. | Open: no reports yet (2026-11-27). | Z-98 to Z-109 |
| Z-111 | Z | M | **Voxel haven house and stuck ground layer** (owner requests 2026-11-29): in the voxel view the haven's ring and sign followed the player; make the haven a proper wooden house with a door that opens and closes, animated, seen into from the top view; then make it larger, with the door animating in and out, the roof clearing as soon as you enter, and floating icons for the shop, weapon upgrades, skills and a save diskette with a yes/no prompt, room to rest. | Prototype (2026-11-29): the stuck picture is fixed (`world.js` rebuilds the ground texture whenever its size changes). `houseModel`/`poseHouse` in `three/voxel.js` and `vxSafe` in `effects3d.js` draw a 150 × 124 log house with 48-unit walls. The door swings in for someone arriving and out for someone leaving. The roof lifts away and the front walls drop while you are inside. Four stations sit within the haven's reach (`HOUSE.stations`): Shop (potion), Weapons (sword), Training (dumbbell, the gym tab) and Save (diskette, which asks "Save progress?" Yes or No and then calls `writeSave`; online it explains that the server saves). There is also a bed to rest in, a hearth, shelves and barrels. Stepping on a station's glowing tile opens it once until you step off. Menus no longer switch the voxel view off. Drawing only (no collision). Agent browser look only (`docs/playtests/2026-11-29-voxel-haven-*.jpg`); no human has played it. | Z-106 |
| Z-112 | Z | S | **Stage music and victory music** (owner request 2026-11-29): the stage song on stages 2, 4, 6, 8 and 10 was too loud; play "For the King" for 10 seconds when entering any new stage, then return to the Stage 1 sound; fade the victory music away after 8 seconds. | Implemented (2026-11-29): `SONG` in `ui.js` now plays softly (volume 0.16, was 0.3) for the first 10 s of every new stage and fades out over 2.5 s, with the ambience underneath throughout; `VICTORY_MS` is 8 s (was 45 s) and the victory music fades out over 4 s (`VICTORY_FADE`). Not listened to by a person yet. | — |
| Z-113 | Z | M | **Voxel characters and landscape fixes** (owner request 2026-11-29): fix the heroes' animations and movement; redraw the circle under the player when attacking or charging as an animated, pulsing aura in each character's colours; fix NPCs, weak and brute minions; fix the vegetation, puddles, pavement, woods and terrain on Stages 1 to 10. | Prototype (2026-11-29). Found by an agent survey of all 10 stages and every character kind. Heroes walked backwards (they faced the aim): voxel heroes now face the way they walk, turn back to the aim to attack, charge, cast, guard or fire a beam, and turn smoothly. New aura (`vxAuraRing`): an inner ring in the hero's own colour that turns and waves, the tier ring outside it (blue, green, red) turning the other way and pulsing, flames on red, rising motes, and a ripple at the feet on each attack. Minions and NPCs now use the hero pose system (walk or run, wind-up, strike, stun; villagers walk and idle). Landscape: ground types 2 and 4 were swapped in Phase 2, so plazas had wooden planks and bridges had mud; now type 2 is cobbled pavement in each stage's stone tone with kerbs, and type 4 is a bridge with rails and posts. The ground texture's cell edges made dirt paths look like plank floors; paths are now speckled earth and grass keeps a faint edge. Not changed: weather particles (not checked), benches (the game has none). Agent browser look only (`docs/playtests/2026-11-29-voxel-aura-rings.png`, `...-walk-facing.png`, `...-pavement-stages.jpg`, `...-minions-poses.png`); no human has played it. | Z-106 |
| Z-114 | Z | M | **Stamina, running speeds, fullscreen buttons, voxel stays on** (owner request 2026-11-30): fullscreen on the title and character screens and in the menu; the voxel view turned off when the menu opened (it should only turn off when the player switches it off); movement felt slow: walk a bit faster, and a stamina bar with normal, medium and fast runs the longer Shift is held, dodges always allowed but costing stamina, stamina regen growing with level, and stamina potions in the shop. | Implemented (2026-11-30). Rules in game.js: `STAMINA`, `runTier`, `staminaStep`, `stamRegen`, `useTonic` (run ×1.4, ×1.65 after 1.2 s, ×1.9 after 2.6 s, costing 8, 13 and 20 a second; dodge 12, never blocked; regen 8 + 0.6 × level after 0.6 s of rest; walk ×1.1 for everyone). Sprint no longer costs mana. The Stamina Tonic is in the shop and saves; it is used with key 4, a phone button and the server action `tonic`. HUD: a labelled stamina bar on desktop and a thin strip in the phone layouts. Fullscreen: a plaque on the title, modes and character screens (`#fsany`) and a button in the menu header. Voxel: the view remembers being turned on (`dayrim-vox`) and restarts itself in play; only its own button turns it off. Tests: 8 new rule checks. Agent browser check (title and character screens, menu, new run, stage change, running). Balance: the faster walk and runs are not balance-tested; nobody has played them. | — |
| Z-115 | Z | M | **Crosshairs from the owner's art** (owner request 2026-11-30): use the crosshair assets in `ASSETS/others/crosshair` (mask on black, solid on transparent, translucent on transparent), varied by stage, by hero, and by normal, holding and ability attacks, suited to each character, with several per character for actions and forms. | Implemented (2026-11-30). `game/tools/crosshairs.py` packs the 59 different shapes (56 to 110 repeat 1 to 55 except 81, 85, 90 and 103) into `game/sprites/crosshair/crosshairs.png` (mask, solid and translucent rows); `build.py` ships it as `CROSSHAIR_URL`. In render.js, `XHAIR` gives each hero a colour and three shapes (aim and attack, hold, ability), `XH_KIND` covers everyone else by weapon type and `XH_FORM` covers Wolf Form, the Fire Truck and bat form. Solid for aiming (with an outline), translucent while holding (it closes in, turns and takes the tier colour), mask with a glow for abilities and forms. `XH_STAGE` sets the outline and glow per stage (light outline and glow on Stages 4, 8, 9 and 10 and at night); it tightens and outlines red over an enemy and kicks on each attack. The system cursor is now hidden whenever you play with a mouse, not only in fullscreen. Touch players see no crosshair, as before. Agent browser check of 4 heroes, their charge tiers and abilities, an enemy and a dark stage; nobody has played with it. | — |
| Z-116 | Z | M | **Voxel UI, party portraits, name label, the slab next to the player** (owner request 2026-11-30): a dark panel followed the player everywhere; make every box, pop-up, menu, bar, indicator, notification, party and stage status voxel-styled (medieval, soft texture); party rows show a live icon of each player's character that changes with their form; redraw the name and level label voxel-style. | Implemented (2026-11-30). The slab was the background plate of your own name label: in the voxel view only the label's text was lifted up, and the plate stayed on the ground layer, stretched. The label is now a voxel plate (wood body, raised gold level block) that stands on its own card above the hero (`MY_TAG_KEY`). Drawn UI uses `vxuiBox` (pixel-cut corners, bevel, gold corner studs, soft four-tone block texture) for `plaque`, `mobilePanel` and the banner (stepped block ends); `bar` is segmented into blocks; `tagPill` is a blocky plate. Page UI uses a voxel theme block in page.html (party, quest panel, menus, notices, mode panel, save prompt, dialogue box, buttons and tabs). Party rows show `partyIcon`: a 32 px square portrait (24 px on phones) of the character, redrawn as the werewolf, the Fire Truck or bat-tinted when they transform, a glowing frame in Titan form, and greyed while down. Agent browser check only. | Z-105 |
| Z-117 | Z | M | **E to talk and to lock on** (owner request 2026-11-30): E talks to NPCs, quest givers and everything else, with a talking module where each character is different (three sets of self-talk and interactive dialogue with NPCs); E also starts other functions such as locking onto the nearest enemy, after which every attack (melee, shots, spells and everything) goes toward it; the old E function moves to another key. | Implemented (2026-11-30), client only (story.js `interact`, `HERO_TALK`). E, in order: a quest giver beside you opens its quest page; a villager or scout beside you starts a conversation in your hero's voice (your line, their answer, then you choose your reply or "Another time.", and they react), using the Story dialogue box, three per hero; a locked target is unlocked; the nearest enemy within 520 is locked (`aimLock`; `lockStep` moves the aim point to its chest every frame, so every attack aims at it; the lock drops when it dies, hides or gets 760 away; a red-gold reticle marks it); otherwise your hero thinks aloud in a speech plate (three lines each). Heal moved from E to Z. A Talk/Lock button is in the phone's More panel. The 3D and voxel world keep drawing during dialogue. Agent browser check (self-talk, lock, a conversation); nobody has played it. | — |
| Z-120 | Z | M | **The Sage's kit** (owner request 2026-11-30): normal attack white spells +1; after 2 s of steady attacking +2 attack speed and +2 push back. Holding attack: blue +3, green +4, red +6, and red slows everything near the Sage. Ability: keeps raising dead minions as the Sage's allies to fight the remaining ones, for 8 s. | Prototype (2026-11-30, pushed to dev). Rules in `game.js`: `SIG.Sage` (hit +1, tiers ×3/×4/×6, read like the Detective's "+3, +4, +7"); `SAGE` holds every other number; `streakUser` includes the Sage and `sageKb` doubles the spell push (210 → 420) during Rapid fire; `sageCharge` fires the beam in the tier colour, red slows enemies within 240 for 3 s (movement ×0.6, bosses too). Raise Dead (`raise`, `raiseArm`, `sageGrave` from `killEnemy`, `risenStep`, finisher Last Rites): enemies other than bosses, villains and Shades that fall within 380 of the Sage while it lasts, or fell there in the 4 s before, rise after 0.5 s (minions in their own body, other enemies as Skeletons), up to 6 at once; each walks to the nearest enemy (bosses last) and hits for 0.6 of the Sage's basic hit every 0.8 s (strong ones ×1.5); enemies ignore them; they crumble when it ends. Online: `p.risen` is synced with the player (`risen` in `OTHER_KEEP` in `sync.js`); no new action. Drawing: `risenViews`/`drawRisen` in `render.js` (pale glowing minions, voxel bodies see-through), aura ring in both views. 22 rule checks (1117 pass, 2026-11-30). Owner played it (2026-12-01): fine, but too short, so Raise Dead now lasts 15 s (`ABILITY.raise.dur`, was 8); 1 more rule check (still standing 10 s in), 1118 pass. Choices for the owner: the ×3/×4/×6 reading, 6 at once, 0.6 hit, untargetable risen, slow radius and time. | Z-95 |
| Z-121 | Z | S | **Voxel attack effects at hand height** (owner request 2026-12-01, screen recording): quick attack, charge, beam and shot effects sat at the hero's hips. | Implemented (2026-12-01): `VX_HAND`=38 in effects3d.js for shots, muzzle flashes, spell rings, Rapid fire, charge core, aim fan, release burst, the 3D beams and the Inventor's ray beam; the ground track (`VX_CHEST`) is unchanged. Not looked at in play by an agent; the owner should check it. | Z-101, Z-102 |
| Z-122 | Z | M | **The Gunslinger replaces the Shadow** (owner request 2026-12-01, from the title poster): a card, the pixel sprite and chibi, a voxel body, and his kit: held shotgun combo ×2/×2/×3 with no charged attack, Detective-like gun traits, Dual Guns (8 s, +3 speed, both guns firing round him through 360°, purple aura). | Prototype (2026-12-01). Rules in `game.js`: `SLINGER` holds every number (combo, pellets 3, spread, reset 0.9 s, speed +3, spin 0.7 rad a blast, Bullet Storm 18 shots ×0.3 of an ability hit), `slingerShot`/`slingerBlast` from `doAttack`, held attack auto-fires in `chargeStep` and never charges, `dual` in `ABILITY_FX` and `ABILITY_FIRE`, `dualOn` adds speed in `sigSpeed` and keeps attacks on (`keepsAttack`); new weapon `shotgun` (power 4, cd 0.38, so his damage over time stays near the Detective's); key renamed from `Hero Shadow`, with `RENAMED` mapping old local saves and the chosen card (game.js) and online profiles (profiles.js). Look: `SPECS.Gunslinger` (long hair, purple `band`, outfit `ammo`), `FACES`, `CARD_LOOK`, the shotgun in `drawWeaponSprite`, `SPECS['Gunslinger Dual']` with the off-hand gun for 2D; voxel `HERO_EXTRA.Gunslinger` (ammo belts), `setOff` for the left-hand gun, both arms aim while attacking; purple aura in `drawAbility` and `vxAbility`; preview shows the combo for the hold part and both guns turning for the ability. Card: `game/sprites/hero-cards/gunslinger.png` is the owner's card art (2026-12-01), cropped above its baked-in number strip (it said 08) so the select screen prints 07 like the other cards; listed in `CARD_ART`. A first card drawn from his rig chibi with the new `game/tools/rig-card.html` was replaced by it (the tool stays for future cards); the ultimate banner uses `CARD_IMG`. 10 new rule checks (1128 pass, 2026-12-01). Agent browser check 2026-12-01: card on the select screen, voxel preview, combo and Dual Guns in 2D and voxel. **Not checked:** Bullet Storm on screen (tested in rules only), online, AI teammate Gunslinger, balance. Owner choices: ×2/×2/×3 read as multipliers, pellets and spread, the Vanish ability now unused. The pixel sprite, chibi and voxel stay as designed from the rig (owner, 2026-12-01). | Z-120 |
| Z-118 | Z | M | **Voxel character preview on the select screen** (owner request 2026-11-30, with a reference video of a figure turning on a round stand): show the chosen character as their voxel self, in a medieval setting, turning, with normal, attack and ability poses. | Prototype (2026-11-30). `createPreview` in `three/voxel.js` (exported by `world.js`) has its own renderer on an offscreen canvas with a low camera (`pvMatrix`, 17°, same handedness as the iso view the block geometry is wound for) and a block hall (`pvHall`: flagstones, red runner, stone wall, pillars with torches and point lights, two banners in the role colour, a two-tier dais with a gold rim, embers, an ability ring). `ui.js` `pv3State` builds the hero record for each moment of a 17.6 s loop (stand and turn, walk and turn, sprint, three attacks, ability charge and release with its colour, dodge flip); `drawPreview` copies the frame into `#pv`, falling back to the sprite loop. Agent browser check of three characters in the real select screen; the pose name sits on a plate under the scene. Changed 2026-12-01 (owner request): no labels; a hold-attack part (tier colours at the hand, then the release); the ability part shows the real form or effect per hero (`pv3Ability`: werewolf, fire truck, Aegis dome, Titan size, see-through Vanish, leaps, afterimages, decoy, Cyborg ally; others cast with their glow). All 20 heroes stepped through in the browser with no errors. | Z-100 |
| Z-119 | Z | M | **Haven house: wider door, solid walls, bigger room** (owner request 2026-11-30): widen the door so a character goes in and out easily; nobody, the player included, passes through the walls; a bigger house with the gym, shop, save and other stations and the bed clearly apart. | Prototype (2026-11-30). Rules: `HAVEN` (210×170, walls 7 thick, door 56) and `havenWall` in `game.js` join `blocked`, so movement, unstuck, spawns, shots and vehicles all respect them, online too; `havenInside` makes anyone inside count as `nearSafe`. The escort starts outside the door. Drawing: `HOUSE` in `voxel.js` matches (test-three checks), with stations spread along the walls and the hearth moved; Classic 2D draws the walls as a log outline. 7 rule checks and 2 Pixel 3D checks. Agent browser play-through of the house, walls, door, stations and respawn (2026-11-30); the Gym tile moved off the spawn spot (`HOUSE.spawn`, checked by test-three). | Z-111 |

## M2 Middle game

| ID | Owner | Size | Task | Done when | Needs |
|---|---|---|---|---|---|
| C-30B | C | L | Stage 4 Webbed Barrow: webs, egg clusters, Webber | Prototype: four egg clusters hatch enemies until cut; ranged Webbers root players until rescued, with a five-second solo escape. Tests cover attacks, retries and sync. Placeholder art and human balance/playtests remain open. | C-18 |
| C-31 | C | M | Boss: Chitin Horror (Crack the Shell) | Prototype: shell, charge, web spit, egg sacs and molt have solo and party rule coverage. Human playtesting, balance and final art remain open. | C-17 |
| C-32 | C | L | Stage 5 Sporefall Marsh: Toxin meter, canisters, Bloater | Prototype: per-player toxin, three purifier vents and exploding Bloaters work in solo and online rules. Placeholder art, balance and human playtests remain open. | C-18 |
| C-33 | C | M | Boss: Spore Brute (Share the Poison) | Prototype: solo and party Toxic Load, purifier, clean vents, mushrooms and all phases have rule coverage. Balance, readability and final art need human review. | C-17 |
| C-34 | C | L | Stage 6 Ruined Vale: collapse, two-plate gates, Shieldbearer | Prototype: warned collapses, Shieldbearers and the two plates opening the boss gate work in solo and party rules. Balance, readability and final art need human review. | C-18 |
| C-35 | C | L | Boss: Flesh Amalgam (Keep Them Apart). Hardest so far, as it needs two bodies. | Prototype: independent threat, split health, separation healing, defeat windows and rejoining have solo and party rule coverage. Balance, readability and final art need human review. | C-17 |
| C-36 | C | L | Stage 7 Rustleaf Woods: rust, generator, Scrap Golem | Prototype: per-player night rust, a fuel-and-repair generator, and two-player Golem parts with a solo fallback have rule coverage. Balance, readability and final art need human review. | C-18 |
| C-37 | C | M | Boss: Rusted Ghoul (Generator Shock) | Prototype: hook, cleaves, Rust Field, Last Stand and solo/party Generator Shock have rule coverage. Balance, readability and final art need human review. | C-17 |
| C-38 | C | L | **Villain side** (section 7): Hero Recruit minions, NPC Dread, patrols, ending text | Villain party has the same quality of fight | C-19 |
| C-39 | C | M | **Director:** pressure-based spawning (section 11) | Fights come in waves, with breaks | C-19 |
| C-40 | C | M | Balance pass on stages 1 to 7 using D-06 bots and playtests | Solo and party clear rates recorded. Must include the stage 5 to 7 boss life, dodge and Shade changes from 2026-11-21 (Z-76, Z-77). | D-06 |
| D-20 | D | M | Replace JSON file saves with a database, with a migration | Old saves still load | |
| D-21 | D | M | **Optional accounts:** sign in so that progress isn't tied to a browser. Link existing token saves. | A player can move device | D-20 |
| D-22 | D | S | Quick Join: joins a public room of the right side and stage | Works with no code | D-14 |
| D-23 | D | M | Server dashboard: rooms, players, errors, slow frames | Team can see problems | D-01 |
| D-24 | D | S | Room moderation: host can remove a player; protection from griefing | Tested | D-14 |
| D-25 | D | M | Performance: draw test with 4 players, 50 enemies and all effects on a mid-range phone and laptop | Holds 30 FPS or better, or issues listed for fixing | D-18 |
| Z-20 | Z | L | **Second art batch:** remaining heroes (15) | Delivered to spec | Z-10 |
| Z-21 | Z | L | Boss art: Chitin Horror, Spore Brute, Flesh Amalgam, Rusted Ghoul | Delivered to spec | Z-11 |
| Z-22 | Z | M | Art for Hero Recruit minions, Webber, Bloater, Shieldbearer, Scrap Golem | Delivered to spec | Z-12 |
| Z-23 | Z | M | Stage set pieces and tiles for stages 4 to 7 | Delivered | Z-03 |
| Z-24 | Z | S | Second playtest and decision on level sync | Results and decision recorded | C-40 |

### Sound and music content (Z)

| ID | Owner | Size | Task | Done when | Needs |
|---|---|---|---|---|---|
| Z-51 | Z | M | **Footsteps:** 7 ground types × 5 body types, 3 versions each. Boss steps. | Delivered in the Sound specification format | Z-50 |
| Z-52 | Z | L | **Weapon, impact and element sets** for all weapons, 6 enemy materials and 8 elements | Delivered, with licenses saved | Z-50 |
| Z-53 | Z | L | **Character sets:** 20 heroes: spell, special, ultimate, grunt, hurt, downed | Each hero is recognizable by ear | Z-50 |
| Z-54 | Z | L | **Music for stages 1 to 7:** day and night, calm and combat layers | Loops cleanly, with licenses saved | Z-50 |
| Z-55 | Z | M | Boss themes for bosses 1 to 7 | Delivered, with phase changes marked | Z-50 |
| Z-56 | Z | M | Minion and stage enemy sounds: spot, attack, hurt, die | Delivered | Z-50 |
| C-82 | C | S | Tune sound timing so every boss telegraph can be heard before it hits | Checked in a playtest | C-81 |

## M3 Final act

| ID | Owner | Size | Task | Done when | Needs |
|---|---|---|---|---|---|
| C-50 | C | L | Stage 8 Midnight Warrens: darkness, lanterns, Lightbreaker | Done. Open: only the objective steps exist (kill quota, then carry two lanterns to the exit). Darkness, the 200-unit light rule and the Lightbreaker are not built. | C-18 |
| C-51 | C | L | Boss: Cyber Dread (Hack Terminals) | Solo and party versions tested. Open: uses the shared boss kit with the Overload Protocol final attack and ×3.5 life; Hack Terminals is not built. | C-17 |
| C-52 | C | L | Stage 9 Blightmoor: corruption, shrines, Corruptor | Done. Open: only the objective steps exist (kill quota, then hold three shrines at once). Spreading corruption and the Corruptor are not built. | C-18 |
| C-53 | C | L | Boss: Void Weaver (Tethered Pairs) | As above. Open: uses the shared boss kit with The Unmaking final attack and ×4 life; Tethered Pairs is not built. | C-17 |
| C-54 | C | L | Stage 10 The Last Night: 3 trials | Done. Open: the objective is a single 24-kill step; the three trials that repeat earlier stage rules are not built. | C-30 to C-52 |
| C-55 | C | L | Boss: Nameless King, 4 phases, boss echoes and Final Toll | Beaten by a real party, and by one solo tester. Open: uses the shared boss kit with The Last Night final attack, ×10 life and 45% dodge; the four phases, boss echoes and Final Toll are not built. | C-16, C-35 to C-53 |
| C-56 | C | M | **Difficulty tiers** and elite modifiers (section 9) | Veteran and Nightmare work on every stage | C-39 |
| C-57 | C | M | **Team skills** (section 13) and stage scoring (section 8) | Saved and shown at stage end | Existing independent skills are grouped and previewed in the Skills menu; team skills and stage scoring remain open. |
| C-58 | C | L | **Signature passives** for 40 characters. Design with Z. | Prototype: all 40 are in `PASSIVES` and on the character menu; rule tests check every character has one and that each stat passive changes its character. Effect-type passives (for example the three video villains) and balance need human review. | Z-30 |
| D-30 | D | M | Stage results screen, team scoreboard, and best records per room | Works online and solo | C-57 |
| D-31 | D | M | Darkness and light rendering that works on phones | Passes D-25 test | C-50 |
| D-32 | D | S | Version check: tells players to reload when the server updates | No mismatch errors | |
| D-33 | D | M | Load test with bot parties on the real server | Maximum rooms known and documented | D-06 |
| Z-30 | Z | M | **Done 2026-11-10** (all 40 passives are in `PASSIVES` in game.js and shown on the character menu). Signature passive ideas for all 40 characters, matching their art | List approved | |
| Z-31 | Z | L | **Third art batch:** remaining villains (17). The Necromancer, Void Empress and Toxin Alchemist need extra poses only. | Delivered to spec | Z-10 |
| Z-32 | Z | L | Boss art: Cyber Dread, Void Weaver, Nameless King | Delivered to spec | Z-11 |
| Z-33 | Z | M | Art for Lightbreaker, Corruptor, and set pieces for stages 8 to 10 | Delivered | Z-12 |

### More systems and audio

| ID | Owner | Size | Task | Done when | Needs |
|---|---|---|---|---|---|
| C-83 | C | M | **Night events:** Blood Moon, Rift, Hunted | One per night, each works solo and in a party | C-73 |
| C-84 | C | S | **Day or night affinity** for 40 characters | Bonus shows in the character sheet | C-73, Z-30 |
| C-85 | C | M | Bosses drop team power-ups at phase changes, and chests in stages | Part of the balance sheet | C-77 |
| Z-60 | Z | L | **Character sets:** 20 villains, same as Z-53 | Delivered | Z-53 |
| Z-61 | Z | L | **Music for stages 8 to 10**, the 3 remaining boss themes and 4 final boss phases | Delivered | Z-54 |
| Z-62 | Z | M | Ambience: each stage by day and night, NPC voices and objectives | Delivered | Z-50 |
| D-67 | D | S | Sound test page, for listening to every sound and setting levels | Z can hear and adjust every sound in one place | D-62 |

## M4 Launch

| ID | Owner | Size | Task | Done when | Needs |
|---|---|---|---|---|---|
| Z-40 | Z | M | **Done 2026-11-10** (18 lines remade with a free public-domain voice, tools/make_free_voice.py; see docs/licenses/generated-audio.md). **Replace voice lines** with licensed or hired ones. The current macOS voice isn't cleared for commercial use. | New files in `sprites/voice`, with licenses saved | |
| Z-41 | Z | M | Remaining music: title themes, lobby, safehouse and short stings, all licensed | Delivered, with licenses saved | Z-50 |
| Z-45 | Z | M | Final sound mix for all stages, using D-67 | Z approves | D-67 |
| Z-42 | Z | S | Check every asset's license, including anything AI-generated. Decide public or private repository. | Written record in `docs/` | |
| Z-43 | Z | M | Open beta and final balance sign-off | Z approves | C-60 |
| Z-44 | Z | S | Privacy notice and terms | Linked from the game | D-21 |
| C-60 | C | L | Full balance pass: 10 stages × 3 tiers × 1 to 4 players | Targets met: Normal is clearable, Nightmare is hard but fair | D-33 |
| C-61 | C | M | First-time player guide inside stage 1, for each job | New players learn by playing | |
| D-40 | D | M | Security review, backups with a restore test, and error alerts | Restore tested on a real backup | D-20 |
| D-41 | D | S | Accessibility: reduced motion, color-blind telegraph colors, remappable keys | Options saved | |
| D-42 | D | S | Launch checklist and rollback plan | Rollback rehearsed | D-01 |

---

## Asset specification (Z)

Z provides these. C and D use placeholders until they arrive. D-19 imports them.

The three villain videos show only standing, small attack, moderate attack, special attack and defeated. **Everything else below is missing for them as well.**

### Each hero and villain (40)

| Item | Detail |
|---|---|
| Menu card | Full body, same format as the current update sheets |
| Idle | Facing camera; a loop |
| Walk | Up, down, left, right; a loop in each direction |
| Attacks | Small, moderate, special |
| Dodge | At least left and right |
| Guard, heal, taking a pill | One each |
| **New for co-op** | Team ability, ultimate pose, downed and crawling, reviving an ally, being revived, carrying an object |
| Defeated | One sequence |

### Each monster and boss (10)

| Item | Detail |
|---|---|
| Moves | Spawn, idle, walk, each named attack from GAME_DESIGN section 10, stagger, phase change, defeated |
| Telegraph frames | A clear wind-up before every big attack, so that players can read it |
| Extras | Stage 1 pillars; stage 3 lanterns; stage 4 eggs; stage 5 mushrooms; stage 6 second body; stage 7 coil; stage 8 drones and terminals; stage 9 threads; stage 10 crowns |

### Each minion and stage enemy

Idle, walk, attack with wind-up, defeated. Needed for: the 3 existing villain minion families, Hero Recruit weak and strong, and Stalker, Lurker, Webber, Bloater, Shieldbearer, Scrap Golem, Lightbreaker and Corruptor.

### Format

- **Size:** heroes, villains, NPCs, strong minions and stage enemies at least 512 px tall per frame. Weak minions 300 px. Bosses 768 px. Menu cards 600 × 800 px. Map tiles 128 px. See GAME_DESIGN section 19.
- Video at 1080p or higher, on a plain, flat background, or PNG frames with transparency. A flat background makes cut-outs much cleaner than the room backgrounds used so far.
- One action per file, named `character_action_direction`, for example `guardian_walk_left`.
- Same camera angle, distance and character scale across all files.
- Keep originals in `ASSETS/`. Never overwrite one, and add a new version instead.

### Sound specification (Z)

- **Effects:** WAV at 44.1 kHz for originals, mono unless the sound needs width. Name them `group_name_version`, for example `step_grass_heavy_1`.
- **Music:** loop points marked, with layers the same length and tempo, so that they can fade into each other.
- **Levels:** leave some headroom, and don't apply heavy limiting. D-67 sets the final level.
- **Licenses:** keep proof for every file in `docs/licenses/`. Don't use a sound that can't be cleared for commercial release.

---

## Task counts

The former owner and milestone totals predate the current prototypes, follow-up tasks and the "Landed outside the plan" rows. Recount after the team agrees which acceptance criteria are complete; do not treat prototype rows as closed. C still owns most of the combat work, so D can take objective work once C-17 and C-18 are ready if the team agrees.
