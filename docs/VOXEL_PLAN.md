# Voxel style plan

Goal: give Dayrim the look of a voxel isometric game (the owner's reference video): block-built characters, a
tilted and turned camera, block terrain, warm light pools, punchy hit reactions and a smoothly zooming camera.
**The game itself does not change**: the same stages, maps, collisions, characters, kits, numbers, text,
networking and saves. It is a drawing and camera change only, and Classic 2D and Pixel 3D stay as they are.

**Scope of this round: the 20 heroes, on all 10 stages.** Everything a hero is, does or shows in the 2D game
must exist in voxel. The 20 villains, the 10 bosses and the Shade follow in a later round, built the same way:
see [VOXEL_VILLAINS_PLAN.md](VOXEL_VILLAINS_PLAN.md).

Status (2026-11-27): proof of concept done (Z-96); Phases 0 and 1 done (Z-98, Z-99); Phase 2, the landscape (Z-106), built on 2026-11-29 and waiting for its review stop. The phase order changed on 2026-11-27 at the owner's request: the landscape moved up from Phase 8 to Phase 2. Task rows: Z-98
to Z-108 in [TASKS.md](TASKS.md), one per phase.

## Ground rules (every phase)

1. **Drawing only.** Rules stay in `game.js`/`rig.js` and are untouched; the server never draws. Voxel code lives
   in `game/three/` (bundled into `vendor/three-world.js`) and the voxel hooks in `effects3d.js`, `render.js`, `ui.js`.
2. **Aim and movement stay fair.** Aim is a world point; keys and the touch stick are turned to the camera
   before they reach the rules (`moveRot`, 0 on the server). The voxel view shows the same ground area as today.
3. **Nothing disappears.** Anything without a voxel version yet keeps its current art (a card facing the camera).
4. **Single-player keeps running from `dayrim.html`**, `npm test` stays green, and each phase ends with a browser
   check, a screenshot sheet and docs (TASKS row, HANDOFF, CHANGELOG, this file).
5. **Faces:** the isometric view mirrors face winding, so every solid shape uses flipped geometry (`flipBox`).

## The hero checklist ("replicate everything")

Each line below must have a voxel version before the round is done. The phase that delivers it is in brackets.

### The 20 heroes: body, weapon, kit and ability

| Hero | Look to rebuild (rig record in `rig.js`) | Starting weapon | Quick attack (blue, green, red) | Ability · Use (C, then C again) |
|---|---|---|---|---|
| Detective | fedora, tan trench coat, tie, stubble | Pistol | own kit: ×3/×4/×7 push shots, red also rolls aside | Wolf Form · Howl (werewolf in cap and coat, claws, pounce) |
| Vigilante | hood, bandana, dark hoodie | Crowbar (hook) | own kit: wide sweep, reach +1/+2/+4 | Lasso · Yank (rope, tied enemies, area snare) |
| Guardian | helm, armoured vest with gold, shield | Shield | own kit: tank tiers ×1.5/×2.5/×4, taunt | Aegis · Aegis Release (soak shield) |
| Ranger | green hood, shades, cape, belt | Longbow | own kit: ×3/×4/×7, red empowers shots | Vanish · Last Volley (invisible, arrow shower) |
| Inventor | goggles, brown coat | Blaster | own kit: slowing bolts, red ray beam | Cyborg Ally · Overload (summoned Cyborg) |
| Firefighter | fire helmet, hi-vis stripes, boots | Fire Axe | own kit: tiers up to ×10 | Fire Truck · Hose Blast (drivable truck, passenger seat) |
| Gunslinger (replaced the Shadow 2026-12-01) | long dark hair, purple bandana, studded duster, two crossed ammo belts | Sawed-off Shotgun | own kit: held combo ×2/×2/×3, no charge | Dual Guns · Bullet Storm (a second shotgun, 360° fire, purple aura) |
| Prodigy | headband, open jacket | Baseball Bat | shared tiers | Grab · Home Run (grab and throw an enemy) |
| Sage | glasses, grey hair, coat | Spell Book | shared tiers | Arcane Bind · Seal |
| Falcon EX (Patriot) | winged falcon helm, glowing V visor, red falcon chest, red cape and scarf | Gale Gauntlets | shared tiers (+gun basic) | Falcon Dive · Triple Dive |
| Phantom | green spirit hood, glowing face | Magic Orb | shared tiers | Phase Run · Phase Dash |
| Pyromancer | dark hood, ember robe, glowing face | Magic Orb | own kit: Flame Wave, Fire Wall, Flame Pillar; burning | Meteor Storm · Call Meteors |
| Chronomancer | goggles, dark coat | Magic Orb | own kit: time tiers | Time Field · Time Stop |
| Beastmaster | long hair, open vest, tanned skin | Spear | Spear Flurry (since 2026-12-07) | Spirit Wolf, a block ghost wolf (since 2026-12-07; was Stalk · Pounce) |
| Voidwalker | void hood, violet robe, glowing face | Magic Orb | own kit: pushing void shots, void area, scare | Void Field · Open Void |
| Exorcist | grey hair, white-trimmed robe | Censer (staff look) | shared tiers | Triage · Sacred Mend (heal) |
| Gravity Mage | purple cape, belt | Magic Orb | shared tiers | Singularity · Collapse |
| Druid | antlers, green tunic | Herb (staff look) | shared tiers | Thorn Field · Bloom |
| Cyborg | goggles, metal vest and limbs | Fists | shared tiers | Titan Form · Titan Stomp (grows big) |
| Illusionist | top hat, suit, red cape | Cards | shared tiers | Decoy · Swap (a copy of himself) |

### Shared by every hero

- **Weapons (all 30 can be picked up and swapped with Tab)** [1, 4]: fists, knife, cane, baton, rolling pin, wrench,
  crowbar, flashlight, money bag, gavel, baseball bat, shovel, cleaver, fire axe, pistol, gale gauntlets, flash
  camera, tommy gun, blaster, cursed candle, spell book, potion flask, magic orb, dark blade, reaper scythe, forge
  hammer, trident, magic staff, longbow, spear. The held weapon follows `p.weapon`.
- **Animations (the rig's poses)** [3]: idle, walk, sprint (run), attack (per weapon: shoot, swing, thrust, punch,
  throw, cast), hold-to-charge, beam, cast, guard, dodge roll, hit and stagger, pickup, downed (ko), revive,
  respawn, lunge ghost trail, flash when invulnerable, see-through when stealthy, bigger with size buffs, waist-deep
  when wading.
- **Basic attack** [4]: projectiles at chest height (bullets, arrows, orbs, bolts, flasks), muzzle flashes, melee
  swing arcs (colour per weapon), piercing shots, pushes, the gun heroes' "Rapid fire" streak glow, critical hits.
- **Quick attack tiers** [5]: hold to charge, blue, green and red rings and colours, the release burst, charged
  shots and lunges, beams that grow, the shared tier moves for the 11 heroes without their own kit.
- **Ability and Use** [6]: every aim type (self, target, spot, line, ally, grab), the armed marker, cast tracers,
  thrown orbs, closing rings, the finisher (C again), every form and summon in the table above.
- **Ultimate (Q, rage)** [7]: the full-screen banner (already screen space), plus in-world flashes and
  shockwaves; combo link between players; hit stop and screen shake.
- **Element reactions and passives** [7]: the hero's element (shock, bleed, holy, toxin, soak, void, burn, …)
  and the reaction bursts on enemies; passive auras (`AURA_RADIUS` rings); healing links.
- **Status on the hero** [8]: webbed, rust ring, toxic load and toxin %, burning, slowed, stunned, grabbed,
  carrying an item, on the fire truck as a passenger, potions (2× damage, fast), Second Wind.
- **Around the hero** [8]: name tag and level, life bar over others, your own tag, damage numbers and callouts,
  pickup glow rings, revive circle, downed body, respawn, the aim crosshair, danger arcs, the objective pointer.
- **Loot and pickups** [8]: gold, potions, fast and magic boosts, items by rarity, weapons on the ground.
- **Quest objects and NPCs** [1, 2]: villagers, scouts, story characters and side-quest givers as voxel chibi people
  (done); side-quest objects as blocks (done 2026-11-27): items to collect, cursed totems, the shrine to guard, the
  parcel and its drop flag, lost sheep and hounds, the Stage 3 bells (a lantern boat until 2026-12-04), fuel canisters, purifiers and
  generators; and, since 2026-11-29, egg sacs, crystal pillars, Banshee bells (lanterns until 2026-12-04), spore vents, the Rusted Ghoul's
  generator and coil, scrap parts, clean springs and hold plates (flat parts such as zones stay on the ground).

### The 10 stages (what a hero walks through)

| Stage | Look and special things to rebuild [2] |
|---|---|
| 1 Sunrise Hollow (6:00) | oak woods, flower meadow, haven plaza, butterflies; boss Crystal Scurrier |
| 2 Noonshade Thicket (11:00) | pines, thickets to hide in (cover), pollen; boss Gloom Eye |
| 3 Duskwater Fen (17:00) | marsh, islands, wading water, reeds, lily pads, fireflies; boss Banshee Phantasm |
| 4 Webbed Barrow (21:00) | webbed ground, dust, egg sacs near the arena; boss Chitin Horror |
| 5 Sporefall Marsh (5:00) | toxin clouds, the toxin meter, clean springs, spores; boss Spore Brute |
| 6 Ruined Vale (10:00) | ruins, the vale's tide, falling leaves; boss Flesh Amalgam |
| 7 Rustleaf Woods (18:00) | rust fields and the rust meter, generator and coil, autumn leaves; boss Rusted Ghoul |
| 8 Midnight Warrens (23:00) | night warrens, mist; boss Cyber Dread |
| 9 Blightmoor (2:00) | blighted moor, ash; boss Void Weaver |
| 10 The Last Night (0:00) | the final realm, embers; boss Nameless King |
Every stage also has: walls and trees from its theme, water, bridges, lamps, the haven, the boss gate, quest givers
and side-quest props, day and night with lamp light, and weather. Bosses stay cards until the villain round.

## Phases

| Phase | Row | What it delivers | Size |
|---|---|---|---|
| 0 Groundwork | Z-98 | The checklist above; an **upright effect layer** (effects drawn around a hero stand up facing the camera instead of lying on the ground); voxel open to every hero on every stage while we build (no time limit); a **lineup tool** (`DAYRIM_GFX.lineup=true`) that stands all 20 heroes in voxel beside their 2D art for screenshot review | S |
| 1 Hero bodies | Z-99 | Block bodies for all 20 heroes with full chibi heads, faces, accessories and weapons from the game's own chibi drawings; Wolf Form, Fire Truck, Aegis; NPCs and side-quest objects. **Done 2026-11-27 (owner reviewed).** | L |
| 2 Landscape, Stages 1 to 10 | Z-106 | Every stage's own vegetation and scenery in blocks (the Pixel 3D theme kits voxelised: 10 tree kinds, bushes, grass, ferns, reeds, lilies, rocks and the scattered extras); ground detail (grass tufts, pebbles, puddles, mud with puddles, plank bridges with rails, shore stones, fallen logs, flowers); braziers and ruins; then the stage objective props (egg sacs, crystal pillars, Banshee bells (lanterns until 2026-12-04), spore vents, the generator and coil, scrap, springs, plates and zones), stage hazards (toxin clouds, rust fields, burning ground), walls by theme, water edges, wall fade and auto zoom. **Review stop: play Stages 1, 5 and 10.** **Built 2026-11-29; waiting for the review stop.** | L |
| 3 Animations | Z-100 | Every rig pose and motion listed above, per weapon kind, with the same timing as the 2D frames. **Built 2026-11-29 (prototype); waiting for the owner's look.** | M |
| 4 Weapons and basic attacks | Z-101 | All 30 weapons swap with Tab (done in Phase 1); 3D projectiles, muzzle flashes, upright swing arcs, Rapid fire glow, pierce and push effects. **Built 2026-11-29 (prototype); waiting for the owner's look.** | M |
| 5 Quick attacks | Z-102 | Charge rings and tier colours in 3D; every kit's charged moves and the shared tiers. **Review stop: each hero's quick attacks on Stage 1.** **Built 2026-11-29 (prototype); waiting for the review stop.** | L |
| 6 Abilities and forms | Z-103 | All 20 abilities and their Use (Wolf, Fire Truck and Aegis done in Phase 1); aim shapes drawn right for the tilted camera. **Built 2026-11-30 (prototype).** | L |
| 7 Ultimates and combat feel | Z-104 | In-world ultimate effects, combo link, hit stop and shake, hit sparks, element reactions, passive auras, healing links. **Built 2026-11-30 (prototype).** | M |
| 8 Around the hero | Z-105 | Floating bars and tags, status markers, aim and danger marks, pickup and revive rings, block loot, downed bodies, respawn. **Built 2026-11-30 (prototype).** | M |
| 9 Other players, AI teammates, phones | Z-107 | Online players and AI teammates in voxel (drawing only); speed on phones with automatic step back to Pixel 3D; a lighter landscape on phones. **Built 2026-12-01 (prototype).** | M |
| 10 Release | Z-108 | Voxel becomes a saved graphics setting (the preview button goes); screenshot sheets for 20 heroes × 10 stages; tests and docs. **Done 2026-12-01.** | S |
| 11 Fixes from the owner's testing | Z-110 | A running list of fixes the owner reports while testing on dev ("phase 11"), kept here so none are lost; each is fixed and ticked off with a date | ongoing |

## Phase 11: fixes from the owner's testing on dev

Reports the owner gives as "phase 11" go in this list (newest last), each with the date reported and, once fixed, the
date fixed.

| Reported | Fix | Status |
|---|---|---|
| 2026-11-29: fix the heroes' animations and movement; redraw the circle under the player as an animated, pulsing aura in each character's colours; fix NPCs, weak and brute minions, vegetation, puddles, pavement, woods and terrain on all stages | Heroes face the way they walk (they walked backwards facing the aim) with smooth turning; `vxAuraRing` aura in the hero's colours with tier ring, flames, motes and attack ripple; minions and villagers use `poseAnim`; ground types 2 (pavement, now cobbles) and 4 (bridge, now planks with rails) were swapped; paths no longer look like plank floors (Z-113). Weather and benches not changed | Fixed 2026-11-29 |
| 2026-11-29: make the haven a larger proper house with in and out door animation, the roof clearing when you enter, floating icons for the shop, weapon upgrades, skills and a save diskette with a yes/no prompt | Larger house (150 × 124, walls 48), door swings in or out with the visitor, roof clears faster, four stations with floating icons that open the Shop, Weapons and Gym tabs or the save prompt, a bed to rest in; the voxel view no longer turns off when a menu opens (Z-111) | Fixed 2026-11-29 |
| 2026-11-29: animate the sheep with proper voxels, moving up, down, left and right | `sheepModel`/`poseSheep`: jointed legs that step, wool tufts, a dark face with ears, eyes and nose, a wagging tail, turning smoothly to the way it walks, bobbing, and grazing when still; lost sheep (and villagers) now wander near home until found (`loseWander`, `LOST_WANDER` in game.js) | Fixed 2026-11-29 |
| 2026-11-29: fix the shooting loop on the Detective; check every hero's normal, quick and ability attacks in voxel, find the errors and fix them (heroes only) | The loop was the agent's test script forcing the attack pose while the owner played in the shared pane (stopped; with no input the Detective stays idle). All 20 heroes checked with contact sheets (tap, hold, release, ability, attack in ability, C again). Fixed: invulnerable flashing hid the body (now half see-through, so Vanish no longer makes the Ranger and Hero Shadow disappear); the Illusionist's decoy and the blitz afterimages lay flat (now see-through voxel copies); the Aegis and Soul Anvil bar lay on the ground (now on an upright card). Left for Phase 5: charge rings are still the 2D drawing on the upright card | Fixed 2026-11-29 |
| 2026-11-29: the haven's green ring and wooden sign follow the player everywhere; make the haven a proper wooden house with an openable door, animated, seen from the top view | The ground layer's texture is rebuilt whenever its size changes (`world.js`), so no old picture sticks to the camera; the haven is a log house (`houseModel`, `vxSafe`) with a swinging door, a roof that lifts away and front walls that drop while you are inside (Z-111) | Fixed 2026-11-29 |

**Later round (not now):** the 20 villains (including the three video villains' kits and Vampire Form), the 10
bosses with their auras, the Shade, then villain abilities and boss attacks.

## Progress

**Proof of concept (2026-11-27, Z-96).** Isometric camera (45° turn, 40° tilt) with shared screen maths, aim,
turned keys and touch stick, same view area, 6 tests; block ground sampled from the stage's own ground art, low
block walls, block trees and flowers; block Detective, Wolf Form and all six minion types (`rigModel` builds a
block body from any rig record). Lessons: flipped geometry for this view; walls about 26 units high until wall fade
exists; block characters scaled to the height of the sprite cards (1.3×).

**Phase 0 (2026-11-27, Z-98).** Checklist above. Voxel is open to every hero on every stage with no time limit
(the button reads "Voxel view"). The upright effect layer is in for heroes: everything drawn around a hero (guard
arcs, swing arcs, charge effects, ability glows, status rings) stands up beside the block body. Lineup tool in.
Still flat: shots, hazards and ground-target markers, which move in Phases 4, 6 and 2.

**Phase 1 update (2026-11-27, owner request): chibi detail.** Heads, faces and face accessories now come from the
game's own chibi drawings, not hand-placed boxes: `vxHeadArt` draws `drawHead` front, side and back, and
`hullVoxels` (in `three/voxel.js`) keeps a block wherever the front and side views are both solid, colouring each
outside block from the view that faces it. The head keeps the sprite's size (0.75 model units a pixel) and tips back
0.3 rad so the face shows from the tilted camera. Weapons come from `drawWeaponSprite` (`vxWeaponArt`, given 3 blocks
of thickness). Code-drawn forms are voxelised whole from their own drawing functions (`vxFormArt`): Wolf Form (a
flipbook of standing plus four stride frames, every pixel) and the Fire Truck (every second pixel) with the driver
seated on it; the Guardian's Aegis is a golden dome with a lattice edge. Minions get chibi heads too. Close-ups in
`docs/playtests/2026-11-27-voxel-*.png|jpg`. `DAYRIM_GFX.vxZoom` (1 to 4) enlarges the voxel view for screenshots.

**Phase 2, landscape (2026-11-27, Z-106).** `kitGeometry` (in `three/vegetation.js`) hands the stage theme's own
Pixel 3D model of each tree, plant and scenery kind to `voxelizeGeometry` (in `three/voxel.js`), which samples its
triangles into blocks (`VOX_SIZE`: trees 6 units, bushes and rocks 4, small plants 2 to 2.5, scenery 3), keeps only
blocks that touch the outside, and places them on every spot the 2D map uses, turned in quarter steps; trees on wall
tiles stand on the wall. `scatterExtras` places each stage's extras as in Pixel 3D. Ground detail per tile: grass
tufts, fallen logs, pebbles and puddles on paths, plank bridges with posts and rails, mud slabs with puddles, stones
on the shore. Braziers are block posts with a flickering flame (`PROP_SHAPES.brazier`); ruins use the broken column.
Blocks are grouped in 640-unit areas so areas off screen are skipped. Block counts per stage (2026-11-27): 1: 471k,
2: 645k, 3: 477k, 4: 341k, 5: 512k, 6: 388k, 7: 500k, 8: 419k, 9: 335k, 10: 363k. Smooth on the agent's desktop;
phones need the lighter landscape planned in Phase 9. Screenshots: `docs/playtests/2026-11-27-voxel-stage-01.jpg`
to `-10.jpg`. Still to do in Phase 2: objective props, hazards, walls by theme, water edges, wall fade, auto zoom.

**Phase 2, the rest (2026-11-29, Z-106).**
- **Walls by theme.** `WALL_STYLE` in `three/voxel.js` builds each 20×20 wall column in the stage's own style, picked by the theme's tree kind: hedges, pine rows, willow banks, barrow stones, mushroom banks, broken masonry, rusted iron, crystal rock, thorned obsidian, lava-cracked basalt. Each column reports its height, so trees on walls stand on top.
- **Water edges.** A low bank of earth and stones runs along every land side that meets water (dark basalt on Stage 10).
- **Stage goals as blocks.** New `PROP_SHAPES`: pillar (whole, cracked, broken), egg, lantern (dark, lit), sporeVent, vent, coil (idle, ready), scrap, spring and plate. The Ghoul's generator reuses `generator` in its own colours. `vxProp` draws their rings and glows on the ground and their timers and labels on an upright card (`vxLabel`). Zones, drop areas and collapse marks stay flat.
- **Hazards.** `createDynBlocks` draws a list of moving blocks each frame (`W3.blocks`, lit or glowing): toxin and spore clouds, burning ground, vent and spring puffs, and rust sparks around the Rusted Ghoul's field (`vxHazard`, `vxPuffs`, `vxRustField`). The flat 2D hazard art stays underneath, so its edge still shows where it hurts.
- **Wall fade.** `VX_FADE`: the block shader thins any tall block standing between the camera and the local hero to a quarter of its pixels with a 4×4 ordered pattern (no sorting needed). `DAYRIM_GFX.wallFade=false` turns it off.
- **Auto zoom.** `VX_ZOOM` in `effects3d.js`: 1.16 when the hero is alone, 1.08 with an enemy within 380 units, 1.0 with four or more or a boss within 760, eased over about a second. It only zooms in, so nobody sees more than in the classic view. `DAYRIM_GFX.autoZoom=false` and reduced motion keep it still.
- **Checked.** Agent browser look on Stages 1, 2, 3, 5, 7 and 10: `docs/playtests/2026-11-29-voxel-*.jpg`. The goals and hazards were placed by hand for the look.

**Quest objects (2026-11-27, owner request).** `PROP_SHAPES` in `three/voxel.js` (block lists matching each 2D drawing,
with named colours for done and not done) and `vxProp` in `effects3d.js` (flat rings and arcs on the ground, the
standing part as a block model). Animals face the way they move and step their legs. Checked in the browser with
each kind placed for a look (`docs/playtests/2026-11-27-voxel-quest-objects.jpg`, `...-lost-sheep.jpg`).

**Phase 1 fix (2026-11-27, owner report): faces on the front only.** The profile drawing has an eye and a mouth, which
showed on both cheeks when a head turned. Now the front half of each side takes the front view's edge colour (skin,
hair, hat) and only the back half uses the side drawing. NPCs (villagers, scouts, story characters, side-quest
givers and lost villagers) are voxel chibi people too (`vxPerson`, `vxNpc`, `vxQuestPerson`). `DAYRIM_GFX.lineupFace`
turns the lineup for side checks.

**Phase 1 (2026-11-27, Z-99).** All 20 heroes have block bodies with their hats, masks, outfits, hair, capes and
per-hero extras, and hold their current weapon. Agent review of the lineup only; no human review yet.

**Phase 3, animations (2026-11-29, Z-100).**
- **Same choice as 2D.** `vxAnimOf` in `effects3d.js` picks the anim exactly as `drawPlayer` does (dodge, beam, charge, hit, guard, cast, attack, pickup, run, walk, idle) and passes the attack progress, the frame and the weapon's motion kind (`VX_MOTION`).
- **Same angles.** `poseAnim` in `three/voxel.js` turns the 2D rig's arm angles into block arm turns (aF−π/2). It plays the rig's five attack keyframes (wind-up, swing, impact, follow-through, recover), eased between keys and timed by the same attack progress, with the rig's lean and stride.
- **One swing per weapon kind** (`VX_ATTACK`): punch (fists), shoot (guns), swing (clubs, blades), heavy (hammer, axe, scythe, shovel: both hands overhead), thrust (spear, trident, knife: the arm reaches forward), throw (flask, cards), cast (spells and healing items: both hands forward), bow (front arm holds, back arm draws) and bash (the shield arm pushes).
- **The rest.** Walk and run follow the 2D stride timer (`p.walk`); idle breathes; charge leans back with a tremble that grows; beam has both arms forward; cast has both arms up; guard, hit, a pickup crouch and lift, downed lying. Getting up after a revive takes 0.45 s and rising out of the ground on respawn 0.6 s (`vxUpOf`). Lunges leave three fading ghosts (`vxPushHero`), stealth makes the body see-through (`setAlpha`), wading sinks the body waist-deep (12 units), and size buffs scale it as before.
- **Limits.** Block limbs have no elbows or knees, so the bow draw and the pickup crouch are approximate. Minions still use the simpler poses. Checked with a pose sheet in the browser only (`docs/playtests/2026-11-29-voxel-attack-poses.jpg`).

**Phase 4, weapons and basic attacks (2026-11-29, Z-101).**
- **Shots at chest height.** In 2D a shot's y is drawn 23 units above its ground track, so `vxShot` puts the ground point back under it and raises the blocks (`VX_CHEST`). The 3D shot glows use the same height in the voxel view. Thrown and lobbed shots keep their ground shadow and rise with `thrownLift`.
- **A shape per kind.** Bullet, tracer and pellet: a white head with a fading tracer. Arrow: steel head, wooden shaft, white fletching. Wind: a cyan crescent with gusts. Card: a red and white block that flickers as it spins. Flask: a bottle with a neck. Shard: a crystal line. Flash: a white burst. Orb, arcane, comet, plasma, ember and skull: a glowing core, three circling blocks and a trail.
- **Extras.** Tiers 1 to 5 add a ring of accent blocks (more and faster with the tier), piercing shots a cyan streak, and pushing shots a white ring.
- **At the hand** (`vxAttackFx`): a muzzle flash for guns, a ring of spell blocks for casters, melee swings as a fan of blocks in the weapon's colour (`VX_SWING`) sweeping at chest height with a white tip, and a Rapid fire glow (circling embers and sparks) while the streak is on. For voxel heroes the flat 2D arc and flash are skipped, so nothing is drawn twice.
- **Limits.** Enemy swings and minion attacks keep their 2D look until the villain round. Checked by the agent in the browser only.

**Phase 5, quick attacks (2026-11-29, Z-102).**
- **Same rules as 2D.** `vxChargeFx` reads `p.chg` and `p.chgTier`, so the thresholds and timing are the 2D ones (`CHARGE`: ready at 60%; `CHARGE_TIER`: green after 2 s, red after 4 s since 2026-12-07 (3 s and 6 s before); colours `TIER_COL`).
- **Tier ring.** A ring of blocks at the feet in the tier's colour. It pulses and turns, and at green and red, sparks rise from it.
- **Marksmen** (shot users): the fan of the coming charged shot is drawn as marching dots at chest height, dim until ready and bright after. A ring turns at the hand once the shot is ready.
- **Everyone else:** a white and coloured core grows at the hand, a ring turns around it once ready, and sparks are drawn in.
- **Release.** A burst of blocks in the tier's colour (white-gold without a tier).
- **Drawn once.** The 2D charge drawing is skipped for voxel heroes; beams use the 3D ray. Reduced motion keeps the ring and core but drops the sparks.
- **Checked** by the agent on the Detective and the Sage (`docs/playtests/2026-11-29-voxel-charge-*.png`).

**Phase 6, abilities and forms (2026-11-30, Z-103).**
- **The problem.** 2D ability markers and effects show height by moving up the screen. On the voxel ground that turns into a sideways shift, so markers landed beside their targets.
- **Ability markers.** `vxAbility` keeps flat rings on the ground and builds every part with height from blocks at its real height: the target reticle over the target and the dotted aim line from the hand, the heal cross over the ally, line aims at chest height, the orb gathering at the hand while casting, and ability shots at chest height (lobbed orbs arc).
- **Height effects.** `vxSigFx` covers the meteor, the anvil drop, the arrow shower, Judgement, the flame pillar, the pounce and lasso arcs, the ray beam and the hose.
- **Abilities.** Time Field gets a wall of time blocks, Void Field a vortex, and Titan rising motes. Tied enemies get rope loops round the body, and Falcon Dive lifts the hero.

**Phase 7, ultimates and combat feel (2026-11-30, Z-104).** `vxCombat` adds:
- the ultimate's pillar of light, embers and three shockwaves;
- hit sparks and nova rings in blocks;
- passive aura motes;
- tank shield links at chest height.

Hit stop and shake already move the voxel camera; the combo link stays in the HUD.

**Phase 8, around the hero (2026-11-30, Z-105).**
- **Ground marks lie flat.** Enemy danger cones, elite rings and boss telegraphs were painted on the owner's upright card and stood up; `vxGround` sends them to the ground layer.
- **Tags stand up.** Other players' and AI teammates' tags stand on an upright card.
- **Block loot.** Gold, potions, pills, the Stamina Tonic, gems with a light column in their rarity colour, and the real weapon turning in the air, over a pickup ring, with standing labels.
- **Status in blocks.** Stun stars, webs, rust flakes, Fast and Magic motes, and carried items held overhead.
- **Downed heroes.** A pulsing glow and a revive ring that fills.
- **Fix (2026-11-30).** The weapon-loot flag `M.wpn` clashed with the held weapon's name, so every armed body was posed as turning loot (frozen limbs, spinning, bobbing). The loot flag is `M.lootWpn`; `poseHero` runs the keyframed `poseAnim` again; heroes face the aim while attacking (0.4 s hold) and the walk direction otherwise; minions face their heading. Covered by the posing checks in `test-three.mjs`. The dodge is a full front flip in the dodge direction again (owner request).

**Phase 10, release (2026-12-01, Z-108).**
- **A saved setting.** The Graphics button steps Classic 2D, Pixel 3D, Voxel and remembers the choice; Voxel uses Pixel 3D where voxel does not draw yet (Story mode; villains too until 2026-12-05, see [VOXEL_VILLAINS_PLAN.md](VOXEL_VILLAINS_PLAN.md)). The separate voxel button is gone.
- **Screenshot sheets.** All 20 heroes beside their 2D sprites on each stage: `docs/playtests/voxel-sheets/stage-01.jpg` to `stage-10.jpg`.

**Phase 9, other players, AI teammates and phones (2026-12-01, Z-107).**
- **Everyone in voxel.** AI teammates and other players already used the same voxel path as your hero, with standing tags; every field the poses read reaches other players online. Checked with 3 AI teammates in the browser; online only in the code.
- **Light landscape for phones.** Plants voxelised with blocks 1.8 times larger, no grass tufts, pebbles, puddles or flowers, one slab per pavement tile, fewer bank stones; walls, bridges and stage shapes stay. Drawn at 66% of the screen resolution. Stage 1: 178,072 blocks instead of 486,703. On by default on touch screens.
- **Speed check.** After about 4 s of voxel frames averaging over 42 ms, the view switches to the light landscape (remembered on the device); if still too slow, it goes back to the earlier graphics setting with a banner.

**Character preview and haven house (2026-11-30, Z-118, Z-119).**
- **Select screen.** The chosen character stands as their voxel body on a dais in a block-built medieval hall, turning like a figure on a turntable through stand, walk, sprint, attack, ability and dodge (`createPreview`, own renderer, low camera).
- **Haven house.** 210 × 170 with a 56-wide door; the walls are solid in the rules (`HAVEN` in game.js), so the drawing and the walls are kept the same size; stations and the bed are spread along the walls.
