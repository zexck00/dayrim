# Redrawing the 22 men

Owner's request, 2026-12-24: "re-draw male characters: see female_redraw_plan, refine their jaw-line for both male and female (now it looks like bottle cap face for female) if there is one, create one for male, if they have head accessories, maintains it, re-draw the character card, and make the character card as a reference to re-draw in voxel, or third person, if they have skulls, robot head, helmet, no face (appear eyes only), hat, google, laser eye and everything, re-draw it and make animations according to what has been done on female redraw plan, maintains the uniques 5 minutes idle and their attacks/ability and etc".

**Status, 2026-12-24: all 22 are built, card, flat body and voxel body, and the 18 women have a softer jaw.** Not committed. Seen in pictures; nobody has played them. **Next: the owner looks at them.** Looks and movement only: when a blow lands, how far it reaches, damage, speed, abilities and the five-minute idles are as before.

The card on the left and the voxel body on the right:

![The 22 men, card and voxel body](male-cards-and-voxel.png)

All 40 cards on one sheet: [character-cards.png](character-cards.png). The women: [FEMALE_REDRAW_PLAN.md](FEMALE_REDRAW_PLAN.md).

## What was wrong (all of it is fixed)

- **Faces like a bottle cap.** The voxel heads, the women's too, were as wide at the chin as at the cheeks. Heads now narrow to the jaw and the chin. Men keep a broader jaw; women have a small chin.
- **The men still had their first bodies:** straight boxes without hips, knees or elbows, beside women who had them since 2026-12-23.
- **Cards and bodies were not the same person.** Coats, helmets and colours differed between the card, the flat body and the voxel body.
- **Helmets, skulls and masks were a head with a few boxes on it.** Each is now drawn as a head of its own, from which the voxel head is built.
- **Hoods were a barrel from behind.** They now close to a soft peak and gather at the nape.

## Shared parts

- **`game/three/men.js`:** `man` (hips, knees, ankles, elbows), `chest`, `armsM`, `legsM`, `hipsM`, coats and gowns, shoulder plates, horns, ears and the round hats. The joints and the way they move are the women's (`grace`, `graceLimbs`), with less sway, a wider stand and thicker limbs.
- **`game/tools/man-figure.js` and `man-cards.html`:** paint the cards, saved as `game/sprites/cards-m/<name>.webp`. The first cards are untouched.
- **`game/src/rig.js`:** the flat body and the head pictures. The voxel head is made from these pictures, so a helmet drawn there is right in both.
- **`game/three/heroes.js` and `villains.js`:** each man's clothes, one function a man.
- **`game/three/arms.js`:** the weapons (Z-265).

## Character by character

| Character | Head, kept and drawn anew | Clothes, and what he carries |
|---|---|---|
| Joe The Detective | Brown fedora with a band, stubble | Tan trench coat, shirt and dark tie, badge, pistol |
| Cole The Vigilante | Hood up, white eyes in a mask, cloth over the mouth | Grey padded suit, belt, grappling hook and rope |
| Garrick The Guardian | Closed helmet with a gold crest and a slit for the eyes | Dark plate edged with gold, kite shield, shining sword |
| Felix The Inventor | Swept brown hair, green goggles | Brown coat, green tie, metal arm on his back, spark tool |
| Hank The Firefighter | Black helmet with a red shield and a long back brim | Fire coat with yellow bands, air tank, red axe |
| Wyatt The Gunslinger | Dark hair, violet headband with loose ends | Long coat, crossed straps, short shotgun |
| Max The Falcon EX | Blue winged helmet with a white faceplate | Red, white and blue armour, red cape, fists |
| Theo The Chronomancer | Swept hair, green goggles | Dark coat, clock ring behind him, pocket watch |
| Bjorn The Beastmaster | Long brown hair and beard | Bare chest, fur, hide skirt, spear |
| Orion The Voidwalker | Hood with no face: two violet eyes and stars in the dark | Cloak and robe of night sky, black hole in his hand |
| Dax The Cyborg | Brown hair, blue visor | Grey armour with blue lines, metal fists |
| Vlad The Blood Reaper | Red hood, black face, red eyes, metal jaw | Bone and steel plates, red skirt, scythe |
| Damien The Shadow Monarch | Black swept hair, pointed ears, pale face, red eyes | Black cape lined with red, red waistcoat, cursed blade, violet fire |
| Silas The Puppeteer | Top hat with a violet band, wide grin | Dark green coat, violet neckcloth, a puppet on each hand |
| Mortimer The Plague Doctor | Black hat, beaked mask, green glasses | Leather coat, syringe and a green flask |
| Otto The Mad Scientist | Wild grey hair, blue goggles | White coat, blue tie, tesla gun |
| Azrael The Demon Knight | Black helmet with a glowing slit and two great horns | Black plate with glowing cracks, burning sword |
| Titus The Mecha Tyrant | Robot skull, one large red eye, teeth, a pipe | Rusted plates, glowing chest, claw |
| Boris The Ice Archmage | Ice hood, white beard | Ice-blue robe, floating crystals, ice staff |
| Kane The Ash Shaman | Horned skull mask with red eyes and marks | Bare chest, bone belt, red cloth, burning root staff |
| Ulric The Soul Forger | Forge helmet with glowing seams | Heavy plates, leather apron, hammer |
| Enoch The Cyber Priest | Hood edged with violet light, a face of blue lines | Black robe with lit seams, floating pages and digits, a cross of light |

## Movement

- Hips, knees, ankles and elbows bend in the step; the shoulders turn against the hips, less than a woman's.
- An attack straightens both arms by the moment it lands, so the reach of every weapon is what it was.
- The five-minute idles are the ones they had, on the new joints.
- **First person:** sleeves and shoulder plates no longer fill the picture. Garrick's shield and Theo's watch are held where you see them.

## How it was checked (2026-12-24)

- `game/server/test-three.mjs` passes with 399 checks. For all 40 characters they cover: the joints, straight arms when a blow lands, feet that stay out of the ground, knees that bend the right way, the same clothes, skin and hair colours in the flat and the voxel body, and a head that is out of the way in first person. The 22 new cards are shipped, and the first ones are left alone.
- Every man was looked at from the front, the side and behind, beside his card.
- Several of them fought in Warzone matches between test browsers without an error (Z-269).
- **Not done:** nobody has played them, and the frame time was not measured with several men side by side.

## Good to know

- **Change a man** in three places that must agree: his painter in `tools/man-figure.js` (card), his line in `rig.js` (flat body and head) and his function in `three/heroes.js` or `villains.js` (voxel body).
- **A body may take 50 pieces.** `J.fix(group)` marks a part that never moves on its own.
- **`hoodUp` in `three/women.js` is shared** by Cole, Orion, Vlad, Boris and Enoch, and by Wren, Morgana, Lilith and Celeste. A change there shows on all nine.
- **The see-through outline is one shared material** (`XRAY_MAT` in `three/voxel.js`). It must keep `nomark` in its `userData`, or one fading body turns every body on screen gold (fixed 2026-12-24).
- **Which hand is which:** the 3D world is mirrored, so `M.armR` is a body's left hand.
- **To go back to a first card,** take the name out of the `cards-m` list in `tools/build.py` and build again.
