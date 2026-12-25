# Dayrim weapons

61 weapon models for every line of part 1 of taqi's list ("3D weapons, by character"), made the same way as the lamp posts, room props and nature sets: GLB for Three.js, metres, +Y up, plain colours, no textures, one mesh per material and moving part. Files are named by weapon, never by character, so a change of characters renames nothing.

| group | whole group in one file | weapons | size |
|---|---|---|---|
| Heroes | `sets/heroes.glb` | 22 | 6.8 MB |
| Villains | `sets/villains.glb` | 20 | 6.7 MB |
| Minions | `sets/minions.glb` | 6 | 1.7 MB |
| Pickup and townsfolk weapons | `sets/pickups_and_townsfolk.glb` | 13 | 2.1 MB |

- `3d/<id>.glb`: one weapon per file, 660 to 26,816 triangles. For the game this is the easier one: load a weapon only when a character that holds it is in the stage.
- `sets/<group>.glb`: a whole group laid out in a row. Here every name carries the weapon's id: `HolySword_Attack`, `HolySword_muzzle`. When you take one weapon out, set its position back to 0, 0, 0.
- `weapons.json`: for each weapon its file, sound folder, element, size, nodes, moving parts and clips (length, loop, which sounds go with it).
- `who-holds-what.json`: the small file that says who holds which weapon. Change it there and nothing else has to move. It has the same shape as the one in the sound set.
- `sprites/<id>.png`: pixel-art pictures at 240 pixels per metre with a black outline, for menus and item icons. `sprites/sprites.json` gives each one's `anchor`, the pixel where the middle of the grip lands.
- `previews/`: a picture per weapon, a sheet per group, and `previews/moves/` with six moments of every move.
- The designs are drawn for Dayrim. No weapon copies one from another game or film, and none carries a gun maker's name or mark.

## How a weapon sits in the hand
The model's origin is the middle of the grip.

- The fist closes round the y axis, with the thumb towards +y. +z points forward, away from the holder. Guns shoot along +z. Blades stand along +y with their edge towards +z.
- `hold` in `weapons.json` says how it is held: `fist` (most), `palm` (orbs and the spell book float over an open hand), `handle` (medkits hang from a fist), `worn` (the hand goes inside a fist or gauntlet).
- The empty node `grip` takes care of that difference. Give your hand node y past the thumb and z forward, and this puts any single weapon in place:

```js
const gltf = await loader.loadAsync('weapons/3d/HolySword.glb');
const weapon = gltf.scene.getObjectByName('HolySword');
weapon.quaternion.copy(weapon.getObjectByName('grip').quaternion).invert();
hand.add(weapon);
```

- First person: add the weapon to the camera, turned half a turn round y so that +z points away from the player, for example `weapon.position.set(0.25, -0.25, -0.5); weapon.rotation.y = Math.PI;`.
- Pairs (`pair: true`: shotguns, servo, rocket and stone fists, gale gauntlets) hold both hands in one file. `<id>_R` and `<id>_L` are the two pieces, each with its own `grip_R` or `grip_L`. Take each one out, set its position to 0, 0, 0 and add it to its hand.
- Two-handed weapons (`twoHands: true`) have a `grip2` node where the other hand goes. The shotguns and tommy gun have it under the barrel.

The game's world is left-handed (x is flipped). If you flip the weapons with it, check on the first one that the holster side still faces in and the marked side out.

## Other nodes
- `muzzle`: where the shot, bolt or spell starts, with its +z along the direction. Every weapon has one; on a blade it is the tip.
- `trail_base` and `trail_tip`: the two ends of a swing trail, on blades and clubs.
- `eject`: where empty shells leave a gun. `nock_point`: where the arrow meets the string on `Longbow`; the arrow in the bow's own clips is part of the bow, and `Arrow` is the one that flies. `orb_centre`, `lens`, `flame_socket` and `crank_hand` say what they are.

## Moves
555 clips in all. Every weapon has the same six, named after part 2 of the list: `Draw`, `Holster`, `Attack`, `Charge`, `ChargedRelease` and `Hit`. The others are its own, such as `Reload`, `PageFlip` or `CorkPop`.

- `Charge` ends in a pose that is held (`holdsLastPose`), and `ChargedRelease` starts from that same pose. Play such clips with `action.clampWhenFinished = true` and `setLoop(THREE.LoopOnce)`. All others end where they began.
- Clips marked `idle` in `weapons.json` can run all the time while the weapon is held: the orbs turn, the flames lick, the flask bubbles. Stop the idle clip while another one plays that moves the same parts.
- `sounds` on each clip names the sounds in `dayrim/sounds/<soundFolder>/` that go with it.
- The swing itself is a move of the node `<id>_move` (`<id>_move_R` and `_L` for pairs). In first person, play the clip as it is. When a character's arm already swings the weapon, leave that node still and keep the rest (hammer, string, sparks):

```js
clip.tracks = clip.tracks.filter(t => !t.name.startsWith(id + '_move'));
```

- `AttackLeft` is the other hand of a pair. The flasks' `Attack` throws the bottle and lets it break in front of the holder. For a throw that lands on a target, use `Refill` for the hand and `GlassShatter` where it lands.
- Shells, flashes, sparks and healing rings are in the model but shrunk to nothing (scale 0.001) until a clip shows them, so they cost no drawing calls worth counting. To skip them when you measure a weapon, use `bboxMin` and `bboxMax` from `weapons.json`.
- For many minions with the same weapon, load it once and `clone()` it: clones share the shape data.

## Light
Metal is real metal, as in the other sets, so it needs something to reflect. If gold and steel look nearly black in a stage, give the scene an environment once:

```js
const pmrem = new THREE.PMREMGenerator(renderer);
scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;   // three/addons/environments/RoomEnvironment.js
scene.environmentIntensity = 0.5;
```

## The weapons
### Heroes
| weapon (`id`) | held by | sounds folder | in the hand | longest side | triangles | moves of its own |
|---|---|---|---|---|---|---|
| Snub Revolver (`SnubRevolver`) | Detective | `pistol` | fist | 23 cm | 6,430 | Cock, ShellDrop, Reload, EmptyClick |
| Crowbar (`Crowbar`) | Vigilante | `crowbar` | fist | 78 cm | 2,612 | Pry |
| Holy Sword (`HolySword`) | Guardian | `sword_shield` | fist | 1.14 m | 5,186 | GlowHum (loop) |
| Holy Shield (`HolyShield`) | Guardian | `sword_shield` | fist | 97 cm | 8,486 | ShieldRaise, ShieldLower, ShieldBlock, GlowHum (loop) |
| Longbow (`Longbow`) | Ranger | `longbow` | fist, two hands | 1.61 m | 8,184 | QuiverDraw, PutArrowBack, StringPluck |
| Arrow (`Arrow`) | Ranger | `longbow` | fist | 79 cm | 660 | Fly (loop), Impact |
| Coil Blaster (`CoilBlaster`) | Inventor | `blaster` | fist | 52 cm | 10,440 | PowerUp, ChargeHum (loop), Overheat, Vent |
| Fire Axe (`FireAxe`) | Firefighter | `fire_axe` | fist, two hands | 1.00 m | 4,294 | WoodSplit |
| Sawed-Off Shotguns (`SawedOffShotgun`) | Gunslinger | `shotgun` | fist, pair | 46 cm | 12,544 | AttackLeft, DoubleBlast, Pump, ShellDrop, Reload |
| Baseball Bat (`BaseballBat`) | Prodigy | `baseball_bat` | fist, two hands | 87 cm | 5,124 | HomeRun, Tap |
| Spell Book (`SpellBook`) | Sage | `spell_book` | palm | 36 cm | 4,960 | RuneGlow (loop), PageFlip, BookSlam, BookOpen |
| Gale Gauntlets (`GaleGauntlets`) | Falcon EX | `gale_gauntlets` | worn, pair | 54 cm | 26,816 | AttackLeft, WindBlast, WhooshLoop (loop) |
| Ghost Orb (`GhostOrb`) | Phantom | `orb` | palm | 30 cm | 8,310 | Hum (loop), Fizzle |
| Ember Orb (`EmberOrb`) | Pyromancer | `orb` | palm | 29 cm | 5,440 | Hum (loop), Fizzle |
| Clock Orb (`ClockOrb`) | Chronomancer | `orb` | palm | 29 cm | 11,132 | Hum (loop), Fizzle |
| Fang Spear (`FangSpear`) | Beastmaster | `spear` | fist, two hands | 2.19 m | 6,200 | Spin, Sway (loop) |
| Rift Orb (`RiftOrb`) | Voidwalker | `orb` | palm | 31 cm | 6,874 | Hum (loop), Fizzle |
| Holy Censer (`HolyCenser`) | Exorcist | `holy_censer` | fist | 56 cm | 11,962 | Swing (loop), Smoke (loop), ChainRattle, Chime, HolyPulse, Heal |
| Gravity Orb (`GravityOrb`) | Gravity Mage | `orb` | palm | 32 cm | 6,644 | Hum (loop), Fizzle |
| Living Herb (`LivingHerb`) | Druid | `living_herb` | fist | 51 cm | 12,786 | LeafRustle, VineWhip, Bloom, FoldUp, Heal, Sway (loop) |
| Servo Fists (`ServoFists`) | Cyborg | `mecha_fists` | worn, pair | 45 cm | 20,088 | AttackLeft, ServoWhir, SteamHiss, RocketPunch, Idle (loop) |
| Trick Cards (`TrickCards`) | Illusionist | `trick_cards` | fist | 21 cm | 6,962 | Shuffle, CardFan, Flick, CardThrow, Hover (loop) |

### Villains
| weapon (`id`) | held by | sounds folder | in the hand | longest side | triangles | moves of its own |
|---|---|---|---|---|---|---|
| Bone Staff (`BoneStaff`) | Necromancer | `staff` | fist, two hands | 2.15 m | 14,318 | Tap, BoneRattle, Glow (loop) |
| Blood Scythe (`BloodScythe`) | Blood Reaper | `reaper_scythe` | fist, two hands | 2.11 m | 7,890 | BladeRing, SoulRip, Sway (loop) |
| Venom Flask (`VenomFlask`) | Toxin Alchemist | `potion_flask` | fist | 27 cm | 9,632 | Refill, CorkPop, CorkIn, Slosh, GlassShatter, Bubble (loop) |
| Cursed Candle (`CursedCandle`) | Soul Stealer | `cursed_candle` | fist | 47 cm | 9,682 | FlameFlicker (loop), FlameWhoosh, CurseWhisper, Snuff, Relight |
| Shadow Blade (`ShadowBlade`) | Shadow Monarch | `dark_blade` | fist | 1.30 m | 5,252 | DarkRing, Shade (loop) |
| Puppet String Orb (`StringOrb`) | Puppeteer | `orb` | palm | 31 cm | 8,990 | Hum (loop), Fizzle, JawSnap |
| Crown Orb (`CrownOrb`) | Void Empress | `orb` | palm | 30 cm | 8,786 | Hum (loop), Fizzle |
| Plague Medkit (`PlagueMedkit`) | Plague Doctor | `medkit` | handle | 31 cm | 10,520 | LatchOpen, LatchClose, Bandage, Spray, Heal |
| Tesla Blaster (`TeslaBlaster`) | Mad Scientist | `blaster` | fist, two hands | 53 cm | 13,596 | PowerUp, ChargeHum (loop), Overheat, Vent |
| Hell Blade (`HellBlade`) | Demon Knight | `dark_blade` | fist, two hands | 1.56 m | 7,092 | DarkRing, Burn (loop) |
| Weave Orb (`WeaveOrb`) | Gravity Weaver | `orb` | palm | 28 cm | 6,116 | Hum (loop), Fizzle |
| Rocket Fists (`RocketFists`) | Mecha Tyrant | `mecha_fists` | worn, pair | 82 cm | 25,888 | AttackLeft, ServoWhir, SteamHiss, RocketPunch, Burn (loop) |
| Clockwork Pistol (`ClockworkPistol`) | Chrono Thief | `pistol` | fist | 41 cm | 8,104 | Tick (loop), Cock, ShellDrop, Reload, EmptyClick |
| Hive Orb (`HiveOrb`) | Swarm Queen | `orb` | palm | 33 cm | 10,560 | Hum (loop), Fizzle |
| Frost Staff (`FrostStaff`) | Ice Archmage | `staff` | fist, two hands | 2.12 m | 8,832 | Tap, FrostCrack, Glow (loop) |
| Tide Trident (`TideTrident`) | Deep Siren | `trident` | fist, two hands | 2.40 m | 10,754 | Spin, WaterSplash, Flow (loop) |
| Ash Censer (`AshCenser`) | Ash Shaman | `holy_censer` | fist | 57 cm | 9,860 | Swing (loop), Smoke (loop), ChainRattle, Chime, HolyPulse, Heal |
| Soul Hammer (`SoulHammer`) | Soul Forger | `forge_hammer` | fist, two hands | 1.40 m | 8,080 | GroundSlam, EmberBurst, Smoulder (loop) |
| Mirror Knife (`MirrorKnife`) | Mirror Jester | `knife` | fist | 50 cm | 2,898 | Stab, Flick, Jingle, MirrorImage |
| Cyber Medkit (`CyberMedkit`) | Cyber Priest | `medkit` | handle | 31 cm | 9,052 | LatchOpen, LatchClose, Bandage, Spray, Heal, Holo (loop) |

### Minions
| weapon (`id`) | held by | sounds folder | in the hand | longest side | triangles | moves of its own |
|---|---|---|---|---|---|---|
| Rusty Blade (`RustyBlade`) | Skeleton | `dark_blade` | fist | 1.02 m | 8,232 | DarkRing, Sway (loop) |
| Bone Hammer (`BoneHammer`) | Bone Goliath | `forge_hammer` | fist, two hands | 1.45 m | 9,956 | GroundSlam, Sway (loop) |
| Shard Knife (`ShardKnife`) | Voidling | `knife` | fist | 41 cm | 2,260 | Stab, Flick, Hover (loop) |
| Void Stone Fists (`StoneFists`) | Void Goliath | `fists` | worn, pair | 86 cm | 18,012 | AttackLeft, Punch, Uppercut, KnuckleCrack, GroundSlam, Drift (loop) |
| Sludge Flask (`SludgeFlask`) | Toxin Grunt | `potion_flask` | fist | 29 cm | 12,608 | Refill, CorkPop, CorkIn, Slosh, GlassShatter, Bubble (loop) |
| Toxic Cleaver (`ToxicCleaver`) | Toxin Enforcer | `cleaver` | fist | 67 cm | 5,248 | Drip (loop) |

### Pickup and townsfolk weapons
| weapon (`id`) | sounds folder | in the hand | longest side | triangles | moves of its own |
|---|---|---|---|---|---|
| Knife (`Knife`) | `knife` | fist | 33 cm | 1,184 | Stab, Flick |
| Cane (`Cane`) | `cane` | fist | 98 cm | 3,508 | Twirl |
| Baton (`Baton`) | `baton` | fist | 69 cm | 2,228 | Spin |
| Rolling Pin (`RollingPin`) | `rolling_pin` | fist | 67 cm | 2,898 | Roll (loop) |
| Wrench (`Wrench`) | `wrench` | fist | 38 cm | 4,316 | Adjust, Twist |
| Flashlight (`Flashlight`) | `flashlight` | fist | 28 cm | 2,980 | SwitchOn, SwitchOff, Shine |
| Money Bag (`MoneyBag`) | `money_bag` | fist | 36 cm | 5,232 | CoinJingle, Sway (loop) |
| Gavel (`Gavel`) | `gavel` | fist | 35 cm | 2,512 | GavelKnock |
| Shovel (`Shovel`) | `shovel` | fist, two hands | 1.28 m | 3,368 | Dig |
| Cleaver (`Cleaver`) | `cleaver` | fist | 32 cm | 1,432 |  |
| Tommy Gun (`TommyGun`) | `tommy_gun` | fist, two hands | 92 cm | 9,924 | Cock, BurstFire (loop), ShellRain, Reload |
| Flash Camera (`FlashCamera`) | `flash_camera` | fist | 34 cm | 6,456 | Shutter, FlashPop, FilmWind, Focus |
| Hellfire Gun (`HellfireGun`) | `hellfire` | fist, two hands | 84 cm | 12,778 | Burn (loop), SpinUp, RoarLoop (loop), FlameBurst, SpinDown |

## Where the game now shows something else
taqi: "the character may be changed with current updates". The weapons follow the list. The game's newer character plans show these differently:

| character | the list, and this set | newer plan |
|---|---|---|
| Patriot, now Falcon EX | wind gauntlets, in the Falcon's red, white and blue | bare fists |
| Vigilante | crowbar | grappling hook and rope |
| Inventor | blaster | a spark tool |
| Pyromancer and Druid | one orb, one living herb | fire in both hands |
| Voidwalker | orb | a black hole in the hand (the Rift Orb comes close) |
| Soul Stealer | cursed candle | a lantern with a soul in it |
| Puppeteer | one puppet orb | a puppet on each hand |
| Void Empress | one crowned orb | four burning black holes |
| Plague Doctor | medkit | a syringe and a green flask |
| Mecha Tyrant | rocket fists | a claw |
| Chrono Thief | pistol | a clockwork glove or hourglass |
| Ash Shaman | holy censer | a burning root staff |
| Cyber Priest | medkit | a cross of light |

## Check against the list
Every line of part 1, with the file made for it. `scripts/check_weapons.mjs` compares the list with the finished files and fails if one is missing: 61 lines, 61 found.

**Heroes**
- [x] Detective pistol: `3d/SnubRevolver.glb`
- [x] Vigilante crowbar: `3d/Crowbar.glb`
- [x] Guardian sword: `3d/HolySword.glb`
- [x] Guardian shield: `3d/HolyShield.glb`
- [x] Ranger longbow: `3d/Longbow.glb`
- [x] Ranger arrow: `3d/Arrow.glb`
- [x] Inventor blaster: `3d/CoilBlaster.glb`
- [x] Firefighter fire axe: `3d/FireAxe.glb`
- [x] Gunslinger sawed-off shotgun (×2, dual): `3d/SawedOffShotgun.glb`
- [x] Prodigy baseball bat: `3d/BaseballBat.glb`
- [x] Sage spell book: `3d/SpellBook.glb`
- [x] Patriot gale gauntlets (wind): `3d/GaleGauntlets.glb`
- [x] Phantom orb: `3d/GhostOrb.glb`
- [x] Pyromancer orb: `3d/EmberOrb.glb`
- [x] Chronomancer orb: `3d/ClockOrb.glb`
- [x] Beastmaster spear: `3d/FangSpear.glb`
- [x] Voidwalker orb: `3d/RiftOrb.glb`
- [x] Exorcist holy censer: `3d/HolyCenser.glb`
- [x] Gravity Mage orb: `3d/GravityOrb.glb`
- [x] Druid living herb: `3d/LivingHerb.glb`
- [x] Cyborg fists: `3d/ServoFists.glb`
- [x] Illusionist trick cards: `3d/TrickCards.glb`

**Villains**
- [x] Necromancer staff: `3d/BoneStaff.glb`
- [x] Blood Reaper scythe: `3d/BloodScythe.glb`
- [x] Toxin Alchemist potion flask: `3d/VenomFlask.glb`
- [x] Soul Stealer cursed candle: `3d/CursedCandle.glb`
- [x] Shadow Monarch dark blade: `3d/ShadowBlade.glb`
- [x] Puppeteer orb: `3d/StringOrb.glb`
- [x] Void Empress orb: `3d/CrownOrb.glb`
- [x] Plague Doctor medkit: `3d/PlagueMedkit.glb`
- [x] Mad Scientist blaster: `3d/TeslaBlaster.glb`
- [x] Demon Knight dark blade: `3d/HellBlade.glb`
- [x] Gravity Weaver orb: `3d/WeaveOrb.glb`
- [x] Mecha Tyrant fists: `3d/RocketFists.glb`
- [x] Chrono Thief pistol: `3d/ClockworkPistol.glb`
- [x] Swarm Queen orb: `3d/HiveOrb.glb`
- [x] Ice Archmage staff: `3d/FrostStaff.glb`
- [x] Deep Siren trident: `3d/TideTrident.glb`
- [x] Ash Shaman holy censer: `3d/AshCenser.glb`
- [x] Soul Forger forge hammer: `3d/SoulHammer.glb`
- [x] Mirror Jester knife: `3d/MirrorKnife.glb`
- [x] Cyber Priest medkit: `3d/CyberMedkit.glb`

**Minions**
- [x] Skeleton dark blade: `3d/RustyBlade.glb`
- [x] Bone Goliath forge hammer: `3d/BoneHammer.glb`
- [x] Voidling knife: `3d/ShardKnife.glb`
- [x] Void Goliath fists: `3d/StoneFists.glb`
- [x] Toxin Grunt potion flask: `3d/SludgeFlask.glb`
- [x] Toxin Enforcer cleaver: `3d/ToxicCleaver.glb`

**Pickup and townsfolk weapons**
- [x] Knife: `3d/Knife.glb`
- [x] Cane: `3d/Cane.glb`
- [x] Baton: `3d/Baton.glb`
- [x] Rolling pin: `3d/RollingPin.glb`
- [x] Wrench: `3d/Wrench.glb`
- [x] Flashlight: `3d/Flashlight.glb`
- [x] Money bag: `3d/MoneyBag.glb`
- [x] Gavel: `3d/Gavel.glb`
- [x] Shovel: `3d/Shovel.glb`
- [x] Cleaver: `3d/Cleaver.glb`
- [x] Tommy gun: `3d/TommyGun.glb`
- [x] Flash camera: `3d/FlashCamera.glb`
- [x] Hellfire heavy gun (secret): `3d/HellfireGun.glb`

## How they were checked
- Each file was opened with Three.js's own loader and with the glTF validator: no errors or warnings.
- Every clip was played: it moves something, loops join without a jump, `Charge` meets `ChargedRelease`, and the rest come back to the resting weapon.
- Each weapon was drawn from six sides with its back faces in red, to find holes and faces turned inwards. What is left is thinner than a pixel.
- The moves were looked at in still pictures, six moments of each. Nobody has seen them in the game yet, so timing and size in the hand are for your eyes.

## Rebuild (`scripts/`)
- `bash make_all.sh <new work folder> <python with bpy> <path to sounds/sounds.json>` rebuilds everything. It needs the npm packages three 0.170, meshoptimizer and gltf-validator, and the pip packages bpy, numpy and Pillow.
- Each weapon is one block in `guns.mjs`, `blades.mjs`, `heavy.mjs`, `orbs.mjs`, `casters.mjs`, `fists.mjs` or `pickups.mjs`. `weapon_common.mjs` holds the shared colours, shapes and the six basic moves.
- `viewer3d/` is the viewer page's code. It reads smaller copies of the models (`light_copies.mjs`) and packed lists (`pack_page.py`). For the game, use `3d/`.

## A prompt for your Dayrim Claude Code session
```
I have 61 new weapon models for the game in dayrim-weapons-all.zip, in my Downloads folder. Unzip it into a new folder next to the game and read its README.md first. Then:
1. Copy 3d/, weapons.json and who-holds-what.json to game/models/weapons/. Load a weapon only when a character in the stage holds it.
2. who-holds-what.json says who holds what. Compare it with our characters as they are now. Where the README lists a difference, ask me which one I want. Changes go in that file only.
3. Put each weapon in the hand with its grip node, as the README shows, for the player, the other heroes, villains and minions. Pairs go in both hands. Our world is left-handed, so check that on the first weapon.
4. Play Draw, Holster, Attack, Charge (held), ChargedRelease and Hit at the moments we already have, and the weapon's own moves where they fit, such as Reload. Each clip lists the sounds that belong to it in the sound set.
5. Start shots and spells at the muzzle node, and swing trails between trail_base and trail_tip.
6. Townsfolk and pickups use the 13 pickup weapons. The Hellfire gun stays secret.
7. Damage, range, speed and controls stay exactly as they are. This only changes how weapons look and move.
Start with the snub revolver, the holy sword, one orb and one pair of fists, and show me in first and third person before you do the rest. Tell me before you change anything big. Don't commit or push until I say so.
```
