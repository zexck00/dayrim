"""Writes README.md from weapons.json, who-holds-what.json and list-check.json. Usage: python3 make_readme.py <weapons folder>"""
import json, os, re, sys
D = sys.argv[1]; J = json.load(open(f'{D}/weapons.json')); W = {w['id']: w for w in J['weapons']}; H = json.load(open(f'{D}/who-holds-what.json')); C = json.load(open(f'{D}/list-check.json'))
hold = {i: who for g in ('heroes', 'villains', 'minions') for who, l in H[g].items() for i in l}; BASE = ['Draw', 'Holster', 'Attack', 'Charge', 'ChargedRelease', 'Hit']; T = {'heroes': 'Heroes', 'villains': 'Villains', 'minions': 'Minions', 'pickups_and_townsfolk': 'Pickup and townsfolk weapons'}
order = {g: [r['id'] for r in C if r['group'] == g] for g in T}; tri = [w['triangles'] for w in J['weapons']]; nclips = sum(len(w['animations']) for w in J['weapons']); mb = lambda p: f'{os.path.getsize(p) / 1e6:.1f} MB'
def long(w): m = max(w['size'].values()); return f'{m * 100:.0f} cm' if m < 1 else f'{m:.2f} m'
def rows(g):
    o = ['| weapon (`id`) | held by | sounds folder | in the hand | longest side | triangles | moves of its own |', '|---|---|---|---|---|---|---|'] if g != 'pickups_and_townsfolk' else ['| weapon (`id`) | sounds folder | in the hand | longest side | triangles | moves of its own |', '|---|---|---|---|---|---|']
    for i in order[g]:
        w = W[i]; h = w.get('hold', 'fist') + (', pair' if w.get('pair') else ', two hands' if w.get('twoHands') else ''); x = ', '.join(a['name'] + (' (loop)' if a.get('loop') else '') for a in w['animations'] if a['name'] not in BASE); o.append('| ' + ' | '.join([f"{w['name']} (`{i}`)"] + ([hold[i]] if g != 'pickups_and_townsfolk' else []) + [f"`{w['soundFolder']}`", h, long(w), f"{w['triangles']:,}", x]) + ' |')
    return '\n'.join(o)
def check(g): return '\n'.join(f"- [x] {r['line']}: `{r['file']}`" for r in C if r['group'] == g)
sets = '\n'.join(f"| {T[g]} | `sets/{g}.glb` | {len(order[g])} | {mb(f'{D}/sets/{g}.glb')} |" for g in T)
s = f'''# Dayrim weapons

{len(W)} weapon models for every line of part 1 of taqi's list ("3D weapons, by character"), made the same way as the lamp posts, room props and nature sets: GLB for Three.js, metres, +Y up, plain colours, no textures, one mesh per material and moving part. Files are named by weapon, never by character, so a change of characters renames nothing.

| group | whole group in one file | weapons | size |
|---|---|---|---|
{sets}

- `3d/<id>.glb`: one weapon per file, {min(tri):,} to {max(tri):,} triangles. For the game this is the easier one: load a weapon only when a character that holds it is in the stage.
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
{nclips} clips in all. Every weapon has the same six, named after part 2 of the list: `Draw`, `Holster`, `Attack`, `Charge`, `ChargedRelease` and `Hit`. The others are its own, such as `Reload`, `PageFlip` or `CorkPop`.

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
{rows('heroes')}

### Villains
{rows('villains')}

### Minions
{rows('minions')}

### Pickup and townsfolk weapons
{rows('pickups_and_townsfolk')}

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
Every line of part 1, with the file made for it. `scripts/check_weapons.mjs` compares the list with the finished files and fails if one is missing: {len(C)} lines, {sum(r['ok'] for r in C)} found.

**Heroes**
{check('heroes')}

**Villains**
{check('villains')}

**Minions**
{check('minions')}

**Pickup and townsfolk weapons**
{check('pickups_and_townsfolk')}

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
'''
open(f'{D}/README.md', 'w').write(s); print(len(s), 'characters')
