# Redrawing the 18 women

Owner's requests, 2026-12-23: improve and redraw the female character cards; June The Ranger needs a female face; redraw face, body and movement; new hair for some. And: "make sure the female character cards is edited aswell as their design in voxel". So every one of the 18 gets **both a new card and a new voxel body, and the two show the same person.**

**Status, 2026-12-23: all 18 are built, card and voxel body both.** The owner looked at June and said yes ("Yes, go on"); the other 17 followed the same day. **Next: the owner looks at the 17.** Looks and movement only: when a blow lands, how far it reaches, damage and speed are as before. Nobody has played them yet.

The card on the left and the voxel body on the right, as the character menu shows her:

![The 18 women, card and voxel body](female-cards-and-voxel.png)

Since 2026-12-24 (Z-264) their heads narrow to a smaller chin and jaw, on the owner's word that they looked like a bottle cap, and hoods close to a round peak. The men followed: [MALE_REDRAW_PLAN.md](MALE_REDRAW_PLAN.md).

All 40 cards on one sheet: [character-cards.png](character-cards.png). June before and after: [june-before-after.png](june-before-after.png); her bow there is the first one. Her new bow, held by the grip (Z-255): [june-bow.png](june-bow.png).

## What was wrong (all of it is fixed)

- **Willow, Selene, Beatrix and Marina still had their first card.** Willow's face was half hidden. June's first card had a face that read as a man's.
- **Hair out of a hood read as a beard.** Wren, Ember, Morgana, Lilith and Celeste had two locks hanging from a dark, empty hood.
- **New faces looked pasted on.** Riley, Agatha, Miriam, Nova and Vivian had a flat, smooth face on a body with fine pixel shading.
- **Ivy and Quinn** had hair laid over a mask, with little face to see.
- **Bodies on the cards were never changed.** Only faces and hair were painted; the shoulders, coats and stance were the first ones.
- **In 3D, women had a narrower body and hair, but moved exactly like the men.** Only the flat 2D drawing had a lighter step and a hip sway.
- **The voxel bodies were not the people on the cards.** The heads were boxes with four corners, and a step across the face read as glasses. Five had a black hole for a face. Clothes, hair and colours differed.

## What June got (step 1, 2026-12-23)

- **Card** (`game/sprites/cards-f/ranger.webp`): a new figure painted in the same pixel size, with a woman's face, green eyes, the hood pushed back, an auburn side braid, a laced leather bodice over a grey tunic, belt and bow. The first card is untouched.
- **Flat 2D body** (`rig.js`): the same face, braid and clothes from the front, the side and the back.
- **Voxel body** (`three/women.js`, her clothes in `three/heroes.js`): hips, knees, ankles and elbows that bend, slim arms and legs, a skirt and a braid that swing. In first person she has her own hands, and both draw the bow in the picture.
- **Card and voxel body compared, part by part:** seven things differed and now match: a round head instead of a box, a face in one plane without lines across it, the colour of her skin, brown gloves (her hands were bare), the darker grey of tunic and skirt, the strap of the quiver, and cream arrow feathers with a plain silver clasp.
- **Movement:** a lighter, narrower step, a small hip sway with the shoulders turning against it, weight on one leg while standing, a hand to the braid now and then, and the bowstring drawn to her cheek with an arrow in her fingers. Since Z-255 (2026-12-23) her left hand is on the wood of the bow, which has a new shape, and she carries it at her side.
- **Berserk** (Z-253, asked for while looking at June): a small fire that beats and burns round her, instead of a wall of green flames.

## What the other 17 got (steps 2 to 4, 2026-12-23)

- **Shared parts:** `three/women.js` holds the body (hips, knees, ankles, elbows), slim arms and legs, hoods up or pushed back, hair in locks that swing, skirts, gowns, coat tails and sleeves. In `rig.js` each woman has her own hair drawn from the front, the side and the back, and one face with her own brows, mouth, eyes and extras (glasses, mask, paint, stars, freckles).
- **The same person in every view.** Skin and main clothes have exactly the same colour in the flat body and the voxel body, and the hair is within a shade. A test checks it for all 18. Silver hair (Agatha, Miriam) is a little darker in voxel on purpose, because the game's light turns it white.
- **Who does not walk:** Wren, Nova and Celeste float with their legs hanging, Beatrix flies and Marina swims.
- **First person:** each has her own hands. What would stand in front of the picture is left out or moved there: Beatrix's ruff and her nearest bees, Selene's black holes, Quinn's hourglass.
- **Selene has four black holes that burn with violet fire.** Her card shows black holes; the owner asked for purple fire on 2026-12-07 (Z-150). Now she has both.
- **Beatrix's bees** pass below or above her face. They used to cross it a fifth of the time.
- **Speed:** a body is drawn in at most 47 pieces (the limit is 50). With four of the heaviest side by side in third person, the 3D view takes 3.0 ms a frame against 2.9 with the old bodies, and with a phone's settings 2.6 against 2.2 (measured on an M3, not on a phone).
- **A bug found on the way (Z-254):** a character on fire far away switched the whole 3D view off. It was new since 2026-12-22 and never reached players. Fixed, with a test for all 40.

## What every redraw gets

1. **Face:** a smaller chin, larger eyes with lashes, thin brows and lips, shaded with the same pixel size and number of tones as the rest of the card. Hoods are pushed back far enough to show the face.
2. **Body:** narrower shoulders, a waist, slimmer arms and legs, and clothes cut to fit. Covered as they are now, with the same colours, weapon and job.
3. **Hair:** drawn from the scalp, behind and beside the face, never across the chin.
4. **One look everywhere:** the card, the small face picture, the 2D body and the voxel body match.

**A woman is done only when both her card and her voxel body are redrawn and have been compared side by side,** from the front, the side and the back: face, eyes, skin, hair, clothes, colours, and what she holds and wears. Then she is looked at in the character menu, from above, in third person, in first person, and in the lighter body phones use. **All 18 were.**

## Character by character

What each looks like now, on the card and in blocks alike:

| Character | Face and hair | Clothes, and what she carries |
|---|---|---|
| June The Ranger | Green eyes, **new** auburn side braid, hood pushed back | Grey tunic under a laced leather bodice, short skirt, tall boots, green cloak, quiver and longbow |
| Willow The Druid | Green eyes, **new** long moss-green hair with leaves, antlers | Leaf collar, brown bodice, skirt of leaves edged with gold, green cloak, green fire in both hands |
| Riley The Prodigy | Violet eyes, **new** high ponytail through a purple headband | Short plum jacket open on a purple top, jeans, purple shoes with white soles, the bat |
| Agatha The Sage | An older woman, gold glasses, grey hair in a bun | Long black coat over a rust waistcoat, white collar, an open spellbook with violet light |
| Miriam The Exorcist | Blue eyes, **new** long straight silver hair | Black robe with a waist, white and gold stole, gold cross, brown book, a swinging censer |
| Nova The Gravity Mage | Violet eyes, **new** brown hair that floats upward | Dark suit with violet seams, cloak lined with stars, violet boots, floating stones, a black hole |
| Vivian The Illusionist | Blue eyes, **new** red waves under a top hat | Dark tailcoat, red waistcoat and bow tie, white gloves, trousers, red-lined cape, a fan of cards |
| Wren The Phantom | A pale green ghost with lit eyes, **new** drifting hair, hood up | Torn cloak and dress over legs that fade away, green spirit smoke |
| Ember The Pyromancer | Yellow eyes, **new** short red hair that burns at its tips | Brown coat edged with orange, red cloak, tall boots, fire in both hands |
| Morgana The Necromancer | Pale, green eyes, **new** black hair with a white streak, hood up | Black robe over a green dress, skulls at collar and belt, a skull staff with green fire |
| Lilith The Soul Stealer | Pale, violet eyes, **new** long black hair to one side, hood up | Torn robe with a silver chain at the waist, bare feet, a lantern with a soul in it, three ghosts |
| Celeste The Gravity Weaver | A face as blue as the night with stars for freckles, **new** floating violet braid | Long robe and wide sleeves edged with violet light, floating stones, two ringed planets |
| Ivy The Toxin Alchemist | Green eyes, freckles, a grin, **new** messy bun with green ends | Gas mask on her chest, olive coat and cape, a tank on her back, a glowing flask |
| Quinn The Chrono Thief | Golden eyes, cloth over the mouth only, **new** short bob, goggles pushed up | Fitted dark suit with crossed straps, a clockwork glove, a big clock on her back, an hourglass |
| Pixie The Mirror Jester | White paint, black diamonds, a red grin, **new** black and pink pigtails | A two-horned cap, a suit half black and half pink with a pointed hem, bells, a knife, mirror shards |
| Selene The Void Empress | Violet eyes, her card's dark bob, a crown of spikes | Bare shoulders between two fans of feathers, a dark laced gown, four burning black holes |
| Beatrix The Swarm Queen | Green eyes, a smooth dark shell instead of hair, crown and feelers | A golden ruff, a very slim waist, four thin arms, a striped body, four wings, her bees |
| Marina The Deep Siren | Soft green face with small fangs, **new** hair like seaweed with pink locks, fins at the ears | A top of two shells, pearls, a tail from green to violet, a silver trident |

## Movement (voxel and 2D)

- **Walk and run:** a narrower step, a light hip sway, shoulders turning the other way, arms closer to the body.
- **Standing:** weight on one leg, slow breathing, now and then a touch of the hair.
- **Attacks, dodge, jump:** quicker and lighter to look at. The hit times and damage did not change, so nobody got stronger.
- **Own manner:** Agatha walks with a straight back, a level head and quiet arms. Selene glides the same way, stately. Morgana glides, Wren, Nova and Celeste float, Pixie skips, Lilith and Quinn creep low, Riley and Vivian take long steps, Beatrix flies and Marina swims. Each holds her arms in her own way when she stands.
- **Hair** swings with the walk and the wind.

## Order

1. **June, complete.** Done 2026-12-23. The owner looked and said go on.
2. **Shared parts:** the female body and movement for all 18. Done 2026-12-23.
3. **Heroes, card and voxel body:** Willow, Riley, Agatha, Miriam, Nova, Vivian, Wren, Ember. Done 2026-12-23.
4. **Villains, card and voxel body:** Morgana, Lilith, Celeste, Ivy, Quinn, Pixie, Selene, Beatrix, Marina. Done 2026-12-23.
5. **Finish:** a new card sheet, the picture of all 18 pairs, all test suites, docs. Done 2026-12-23.

**Left:** the owner looks at the 17 and plays some of them.

## How it was checked (2026-12-23)

- `test-three.mjs`, 348 checks in all. For all 18: nobody else has the new body; the colours of both bodies match; the arms are straight when a blow lands, so it reaches as far as before; no foot goes into the ground and no knee bends backwards; her head does not cover her own eyes in first person; at most 48 pieces a body; and she can be seen from far away with her fires burning.
- Pictures of the running game: from above, third person, first person, the phone's lighter body and the character menu, for all 18, without errors. Also a Warzone match with eight fighters, and two browsers in one online room, one of them set up as a phone.
- The other 22 characters' flat bodies were compared with those from before, picture by picture: none changed.
- **Not done:** a real phone, two real players, and play by a person.

## Good to know

- The first art is never changed. New cards go in `game/sprites/cards-f/`, painted by `game/tools/lady-cards.html` with `lady-figure.js`. There are 18.
- Cards are painted by code, pixel by pixel. If one does not come out well enough, a picture from an artist or an image tool can be dropped into the same folder under the same name.
- Voxel work: `three/women.js`, `three/heroes.js` and `three/villains.js`; the head is built from the 2D face in `rig.js` (`hullVoxels` in `three/voxel.js`). Tests check that attack times are the same as before.
- To change one: her card is her painter in `game/tools/lady-figure.js`; her flat body is her line in `rig.js` (`fig:1`); her voxel body is the function with her name in `three/heroes.js` or `three/villains.js`. Keep the colours of the two bodies the same, or the test fails.
- The title art and the voices are not part of this plan, so the title picture still shows the first designs.
