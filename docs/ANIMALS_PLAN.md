# Animals: better bodies, a 3D editor and your own models

Owner's request, 2026-12-23: "import animals in dayrim, i need 3d render editing", then "create plan to fix it". **Status, 2026-12-23: the editor and all nine animals are built (steps 1 to 3), and the owner looks at them. Your own models (step 4) are not started.**

All nine, before and after, with their other looks and in the game:

![The nine animals, before and after](animals-nine.png)

More of the first two: [cow and cat](animals-cow-cat.png).

The nine kinds as they were before this work, three looks each, standing (the third bird and the butterflies are flying). They are drawn at one size here; in the game a cow is much larger than a bird.

![The animals before](animals-before.png)

## What is built

**The editor.** Start the server and open <http://localhost:8080/editor> on the same computer. It is not on a public server, and it does not open under any other address.

- Choose an animal and a look. Drag to turn it, scroll to zoom, or press Close-up.
- Play its movements, with a speed slider.
- Stand it beside June, as tall as she is from above or in third person, or beside its old body.
- Change its colours and the size of each part. Undo, reset, copy a look (up to 8 looks a kind) and name it. Only controls that change something on that look are shown.
- **Save file** downloads `animals.json`. Put it in `game/models/animals/` and build ([how](../game/models/animals/README.md)). The build refuses a broken file and says why. Added looks turn up in the game about as often as the built-in ones.
- The browser keeps your changes between visits, so you can close the page and go on later.

**The bodies.** Modelled, rounded shapes with clean edges between colours, three looks each. Legs bend at the knee and hock, and a foot stays where it is while the body passes over it. What each one does:

| Animal | How it looks and moves |
|---|---|
| Bird | Robin and bluebird hop with both feet, the crow walks. They peck, look round quickly, flick the tail and sing. The wings fold along the back and open to fly: beats, then a short glide, with the feet tucked away |
| Cat | Sits down when it has stood for a moment, sometimes after a stretch |
| Dog | Shiba with a curled tail, a hound with hanging ears and spots, and a black and tan dog. It wags, pants with its tongue out, sits and stretches |
| Rabbit | Round back and long hind feet. It hops, its nose twitches, and it stands up to look out. The grey one has hanging ears |
| Cow | Grazes, chews, flicks its ears and swishes its tail |
| Goat | Ringed horns that curve back, a beard and level pupils. The white one has long hair |
| Fox | Pointed face, dark socks, a thick tail with a white tip that lies round its feet when it sits. The arctic fox has short legs and small ears |
| Butterfly | Four shaped wings with veins and dots. The hind wings beat a little behind, and it rests with its wings held up |
| Fish | Fins with rays, a forked tail, lips and gills. The swing grows towards the tail, and a fleeing fish swings harder. It leaps nose up and lands nose down |

What an animal does while it stands is drawing only: for the rules it just stands.

**Where it is:** `game/three/beasts.js` (the tools, how four legs move, cow and cat), `beasts-land.js` (dog, fox, goat, rabbit) and `beasts-wing.js` (birds, butterflies, fish). The old box bodies stay in `animals.js`, only for the editor to compare with.

**Cost.** Every animal is drawn in one go instead of 4 to 9. With 24 animals in view: 46 drawing calls more than with none, where it was 398, from above; 37 where it was 299, in third person. The picture took the same time with old and new bodies on an M3 (16.6 ms). Moving 27 animals takes 0.1 ms a picture (0.04 before). Triangles, and what phones get:

| | Bird | Cat | Dog | Rabbit | Cow | Goat | Fox | Butterfly | Fish |
|---|---|---|---|---|---|---|---|---|---|
| Heaviest look | 4,160 | 7,130 | 6,290 | 5,888 | 11,128 | 7,439 | 6,330 | 1,842 | 2,760 |
| On phones | 2,348 | 3,443 | 2,996 | 2,879 | 6,656 | 3,970 | 3,048 | 1,414 | 1,412 |

The old bodies had 150 to 450. The long-haired Highland cow is the heaviest; the other cows have 6,700 at most. The file with the 3D world grew by 46 KB, to 1.4 MB.

**Different from the plan below:** the bodies are smooth shapes, not finer blocks, because blocks small enough to look round cost far more. Dropping a `.glb` file into the editor comes with step 4.

**Known and left:** a dead goat's horns dip into the ground where it lies, and a goldfish's back fin shows a little above the water. At the ends of the size sliders some shapes look odd, but nothing comes apart and the feet stay on the ground (540 poses of the four-legged animals measured, standing, eating, sitting, stretching and looking out).

**To decide:** in third person people are drawn at half size but animals at full size, so a sitting cat reaches June's waist. It was so before too.

## What was wrong

This is about the old bodies, before the work.

- **They are made of a few large boxes**, while the characters have fine, rounded bodies. They look like they come from another game.
- **Six kinds share one body plan.** Cat, dog and fox differ mostly in colour, ears and tail.
- **Birds:** the eye is a dark bar across the head, and folded wings hang like plates.
- **Butterflies:** square wings.
- **Fish:** a block with square fins, and the eye is a dark patch.
- **Goats:** the horns are a lump on the head. **Rabbits:** a square body with no round back.
- **Thin gaps and lines** show under the belly and at the legs in this picture. To be checked in the game itself.
- **No way to change them** except by editing numbers in `game/three/animals.js`.

## Part 1: the animal editor

A page for us, not for players: `game/tools/animal-editor.html`, opened from the local server.

- **See:** choose an animal and a look; turn it with the mouse, zoom, and see it beside a hero for size.
- **Play:** stand, eat, walk, run, fly or swim, and fall, with a speed slider.
- **Change:** colours, whole size, and the size of the body, legs, neck, head, ears, tail, horns and wings. Undo and reset.
- **Looks:** copy a look to make a new one.
- **Save:** downloads one file, `animals.json`. It goes in `game/models/animals/` and the next build uses it.
- **Import:** drop in a `.glb` file and see it at once (part 3).

Changing how an animal looks does not change its health, speed or food.

## Part 2: better bodies

Finer, rounded blocks like the characters, with a body plan for each kind:

| Animal | Fix |
|---|---|
| Bird | Round eyes, a real beak, wings that fold along the back, a fan tail. Looks: robin, bluebird, crow |
| Cat | Slim, arched back, long thin tail, cat face with whisker pads |
| Dog | Deep chest, longer muzzle. Looks: shiba, spotted hound, black and tan |
| Rabbit | Round back, large hind legs, soft ears |
| Cow | Heavy body, square muzzle, uneven patches. Looks: dairy, brown, Highland with long hair |
| Goat | Curved horns, beard, narrow face |
| Fox | Pointed face, black socks, thick tail with a white tip |
| Butterfly | Four shaped wings with a pattern |
| Fish | Long oval body, forked tail, small round eyes. Looks: goldfish, silver, pike |

**Movement:** legs that bend at the knee, a softer walk, a stretch, a cat that sits, a dog that wags, a bird that pecks.

## Part 3: your own animal models

- Files: `.glb`, in `game/models/animals/`, named by animal and look, such as `cow-1.glb`.
- **With its own movements:** they are used when the names match (idle, eat, walk, run, fly, dead).
- **Without movements:** a four-legged model needs its legs, head and tail as separate, named parts. A model in one piece can only slide and bob, so the editor says so.
- The editor sets size, direction and feet on the ground, and warns when a file is too heavy for phones.
- If a model is missing or broken, the game uses the built-in animal.
- Only use models you made or are allowed to use. The source and licence go in `docs/licenses/`.

## Order

1. **The editor**, showing the animals as they are. **Built 2026-12-23.**
2. **Cow and cat in the new style.** The owner compares before and after. This sets the style. **Built 2026-12-23; the owner said to start the other seven.**
3. **The other seven.** The owner looks at a sheet of all nine. **Built 2026-12-23; the owner looks at the [sheet](animals-nine.png).**
4. **Your own models:** import in the editor and in the game, tried with one real file.
5. **Finish:** speed on a phone-size screen, all test suites, docs.

## Rules to keep

- The game's rules for animals (`FAUNA` in `game.js`) do not change, so online play and hunting stay the same.
- An animal is one drawing call. New bodies must keep to that, because Stages 9 and 10 are already heavy.
- Only the 3D views change. The flat 2D pictures are a separate job.
- No new library: the game already reads `.glb` files for Relax mode and the lamp posts. That reader handles one body with plain colours, so files with pictures on them (textures) need more work.
