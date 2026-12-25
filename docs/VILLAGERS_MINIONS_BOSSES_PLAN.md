# Redrawing the villagers, minions and bosses

Owner's requests, 2026-12-24: "make a plan to re-draw all the villagers, npc and all minions, add 5 variations of minions and 5 more variations of npc", then "for bosses, make it 3 times larger for all boss except final, make 5 times larger with gruelsome styles, also make re-draw for all the 10 stage bosses".

**Status, 2026-12-26: steps 1, 2, 4, 5 and 6 are built and wait for the owner's look.** All ten bosses are done ([beside the card](redraw-bosses.jpg), [in the game](redraw-bosses-in-game.jpg)), and the six minions. Still a plan: the new minions (step 3), the other villagers (step 7), the quest people (step 8) and the last checks.

![The three samples beside the cards](redraw-samples.jpg)

![The same in the game: Voxel, third person, Pixel 3D and Classic 2D](redraw-samples-in-game.jpg)

**The pictures to follow are the owner's own:** `ASSETS/NPC.jpeg` and `NPC2.jpeg` (villagers), `minion necromancer.jpeg`, `minion toxic.jpeg` and `minion void.jpeg`, `ASSETS/MONSTERS.jpeg` (bosses), and `ASSETS/GOODHERO.jpeg`, `BADHERO1.jpeg` and `BADHERO2.jpeg` (quest people). They are only read, never changed.

## What is wrong today

![The 41 people and 6 minions today](people-and-minions-before.png)

- **Everybody is the same box.** The 41 people differ only in colours, a hat and the hair. They have no hips, knees or elbows, while the 40 heroes and villains have had them since 2026-12-24.
- **They are not the people on your cards.** The guitar, the broom, the mail bag, the map, the shopping bags and the toolboxes are missing.
- **A bright blue patch** sits on the chest of 8 of them (Busker, Mail, Shopper, Plumber, Chef, Guard, Singer, Nurse). It is a missing colour, not a badge.
- **The minions are not the ones on your cards.** The Bone Goliath has no green fire or scythe, the Voidling is a person in a hood, and the Toxin Enforcer has no tank or hoses. The flat views draw the same simple figures.
- **Eleven special enemies borrow a common minion's body:** healer, shieldbearer, bloater, stalker, lurker, web shooter, Lightbreaker, Corruptor, scrap golem, healing mushroom and shield drone. Only a word over the head tells them apart.
- **They are heavy to draw.** Ten villagers side by side added 408 drawing calls, about 41 each (measured 2026-12-24 in Voxel, from above). By day a map has up to 17.
- **The bosses are small.** From above the first one is hardly taller than a hero.

## The ten bosses

**Size:** 3 times as large as now, and the last one 5 times. This is a try with today's bodies, made larger in a test copy:

![Bosses at today's size and at 3 and 5 times](boss-sizes-try.png)

Three times works in both views. At five times the last boss fills half the picture from above, so the camera has to step back. Today's coarse blocks also show at that size, so size and redraw belong together.

| Stage | Boss | Kept from your card | Drawn anew |
|---|---|---|---|
| 1 | Crystal Scurrier | Violet crystals, eight sharp legs | Crystals break out of a cracked, raw shell, with light in the veins between them |
| 2 | Gloom Eye | One great eye, many small ones, teeth, tentacles | A wet eye with burst veins, bare gums and crooked teeth. The lids peel back before a blow |
| 3 | Banshee Phantasm | Pale torn gown, open mouth | The jaw hangs to the chest, ribs show through the gown, and hair and cloth drift as if under water |
| 4 | Chitin Horror | Blue-grey spiked armour, red eyes, the green back you attack | Dripping jaws in three parts, egg sacs under the belly, plates that lift when it is hurt |
| 5 | Spore Brute | The ape with orange and green mushrooms | Mushrooms split the skin, one eye is overgrown, and spores glow between open ribs |
| 6 | Flesh Amalgam | Four heads, long arms, green slime | Rough stitches, heads that scream in turn, and a body that tears in two when it splits |
| 7 | Rusted Ghoul | The burning knight and his broken sword | A helmet melted into the face, burnt flesh behind rusty plates, embers in the cracks |
| 8 | Cyber Dread | Metal skeleton, red cables, claws | Cables pull like tendons round an old spine, and black oil runs from the joints |
| 9 | Void Weaver | Violet skin, many arms, star-filled coat | Thin arms unfold from the back, and it pulls its threads out of its own open chest |
| 10 | The Nameless King, 5 times | Crown, red eyes all over, great claws, runes | The most gruesome: a tower of darkness with faces pushing out from inside, a crown grown into the skull, hands reaching from under the robe, and more eyes that open with each phase |

**Movement:** slow and heavy. A step shakes the ground a little, a blow starts from the whole body, and wounds show as life goes down.

**What a larger boss changes in a fight:**

- **The part you can hit grows with the body,** and its blows start at the edge of the body. The red warnings on the ground show the true area, as now.
- **It walks as wide as it does now,** or it would get stuck between walls.
- **A larger arena:** the radius goes from 430 to about 600, and about 900 for the King. All ten maps need a clearing that fits it, and the bells, generator, vents and pillars move outwards.
- **The camera steps back** from above while the boss is near, about twice as far for the King, and looks up in third person.
- **The King hardly walks.** He stands over the arena and fights with his hands and his eyes.
- **Life, damage and timing stay as they are.** A larger target is easier to hit and a larger blow is harder to escape, so the bot trial decides whether anything needs tuning.

## The six minions, after your cards

| Minion | Body, from the card | How it moves |
|---|---|---|
| Skeleton | Bare ribs, spine and thin bones, ragged loincloth, rusty blade, green light in the eyes | Loose and rattling, the jaw drops when it strikes |
| Bone Goliath | Horned skull, skull shoulder plates, green fire behind the ribs, long green scythe | Heavy steps, a wide sweep from the hip |
| Toxin Grunt | Messy brown hair, mask over mouth and nose, green cloak, knife and a bubbling flask | Hunched and nervous, looks round |
| Toxin Enforcer | Gas mask with green glasses, glass tank and hoses on the back, plates, great hammer | Slow and broad, the tank bubbles, steam puffs |
| Voidling | Thin dark body, large bright eyes, a curl of smoke for hair, a small black hole by the hand | Low and creeping, long fingers trail behind |
| Void Goliath | Crown of spikes and horns, black plate, violet cracks, a ring of void behind the head, great axe | Slow and upright, the ring turns |

## Five new minions

Four of them take over jobs the game already has, so those fights stay as they are and you can finally see who is who. Only the archer is new in a fight.

| New minion | Serves | Look | Job |
|---|---|---|---|
| **Grave Archer** | Necromancer, weak | A skeleton in a torn hood with a bow of ribs | Keeps its distance and shoots slow bone arrows. **New:** from Stage 2, about one weak minion in eight |
| **Bone Warden** | Necromancer, strong | A broad skeleton behind a coffin lid | The shieldbearer (Stage 6) |
| **Toxin Mender** | Toxin Alchemist, weak | Long apron, beaked mask, a rack of green bottles on the back with a spray hose | The healer (Stage 1) |
| **Toxin Bloater** | Toxin Alchemist, weak | A swollen glowing belly, mushrooms on the back, a waddle | The bloater that leaves spores (Stage 5) |
| **Void Stalker** | Void Empress, weak | Long arms, runs on all fours, one split glowing eye | The stalker in thickets and the lurker in water |

The other special enemies get their own marks on the redrawn bodies: spider legs on the web shooter, a snuffer on a pole for the Lightbreaker, violet growths on the Corruptor, rusted scrap for the golem. The healing mushroom becomes a mushroom and the shield drone a drone.

## The villagers

**The 20 there are now, after your cards,** with what they carry:

- **From the first sheet:** Clerk (glasses, tie, briefcase), Busker (grey beanie, guitar), Sweeper (green vest, broom), Mail (blue uniform, letter bag), Tourist (red flowered shirt, map, camera), Patron (scarf, coffee, newspaper), Gardener (straw hat, white beard, watering can), Builder (yellow helmet, orange vest, toolbox), Shopper (two full paper bags), Plumber (blue cap, red wrench).
- **From the second sheet:** Commuter (trench coat, looks at the watch), Barista (apron, cup), Elder (white bun, stick), Janitor (dungarees, broom), Chef (tall hat, spatula), Guard (police cap, torch), Carpenter (red checked shirt, saw), Singer (beanie, guitar), Fisher (wide hat, rod and tackle box), Oldman (flat cap, newspaper).
- **The Falconer** has no card. They stay teal and gold, drawn better.

**Three versions of each:** skin, hair and cloth colours vary, so two Clerks on one map are not twins.

**Five new ones, all from your second sheet:**

| New villager | Look, from the card | What they do while they stand |
|---|---|---|
| **Vendor** | Flat cap, white shirt, dark apron, pretzels | Holds up a pretzel |
| **Artist** | Red beret, long hair, scarf, sketchbook | Looks up and draws |
| **Librarian** | Grey bun, glasses, pink cardigan, a pile of books | Pushes the glasses up, reads |
| **Photographer** | Beanie, green jacket, camera | Kneels and takes a picture |
| **Dog Walker** | Grey top, long hair, a small dog on a lead | The dog sits, sniffs and wags |

Still on the sheet for another time: Office Walker, Courier, Shopkeeper, Trash Collector, Runner and Barber.

**The 20 quest people** follow their first cards: Baker, Apothecary, Athlete, Prelate, Medium, Undertaker, Priest, Chemist, Soldier, Scribe, Sister, Mechanic, Driver, Initiate, Judge, Nurse, Paramedic, Boxer, Reporter and Smuggler.

## How it is built

- **One body in every view.** Classic 2D, Pixel 3D and Voxel show the same person: same colours, clothes and tool. A test checks it, as for the 40 heroes and villains.
- **Shared parts for people,** from the heroes' redraw (`three/women.js`, `three/men.js`): bending hips, knees and elbows, heads that narrow to the jaw, hoods, skirts, coats and hats.
- **One piece to draw.** People and minions are drawn in one go, as the animals are. Goal: 4 drawing calls each at most, from 41, and a lighter model on phones. A boss may take 12.
- **Bosses are modelled anew,** with rounded shapes like the animals, not today's blocks made larger.
- **Files:** `three/people.js` and `three/minions.js` (new), `three/bosses.js`, `game/src/rig.js` for the flat bodies, and the sizes in `STAGES` in `game.js`.

## What does not change

- Reach, timing, damage, life, speed and names of the six minions.
- What villagers say and do, what quests ask for, saved games and the story.
- The 40 characters and the animals.

## Steps

Each step ends with pictures from the front, the side and behind, beside your card, and with all tests.

1. **Three samples:** the Skeleton, the Clerk, and the Crystal Scurrier at 3 times. You look at them before the rest is drawn. **Built 2026-12-24 (Z-285).** What it showed: the bots win as often as before, and from above in Voxel the large body can hide the hero and the warnings on the ground, so step 4 matters.
2. **The other five minions.** **Built 2026-12-24 (Z-286):** [beside the cards](redraw-minions.jpg), [in the game](redraw-minions-in-game.jpg). They wait for your look.
3. **The five new minions** and the marks for the other special enemies. The bot trial (`tools/ai-trial.js`) runs before and after, because of the archer.
4. **Room for large bosses:** arenas on all ten maps, camera, hit areas and warnings. **Built 2026-12-25 (Z-313).** Checked on one map of each stage in every test run, not on 200; the bot trial shows no clear change.
5. **Bosses of Stages 2 to 9.** **Built 2026-12-26 (Z-313).** The Spore Brute is 3.5 times as large, on the owner's word.
6. **The Nameless King** at 5 times, with his phases and his final attack. **Built 2026-12-26 (Z-313).**
7. **The other villagers,** their three versions, and the five new ones.
8. **The 20 quest people,** and the story people who borrow these bodies.
9. **Last checks:** a full stage by day and by night, each boss once, co-op with two browsers, drawing calls and speed at phone size, and a sheet of everybody for you.

## To decide

1. **The new ones:** are these five minions and five villagers the ones you want? Any of them can be swapped before step 3 or step 7.
2. **After the bot trial in step 4:** if larger bosses turn out much easier or harder, should life and damage follow? The trial of 2026-12-26 shows no clear difference, so they stay.
