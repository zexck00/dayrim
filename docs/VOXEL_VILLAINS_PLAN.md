# Voxel villains plan

Goal: every villain, boss and Shade in **full voxel**, at the same quality as the 20 heroes, on all 10 stages. This is the
"later round" that [VOXEL_PLAN.md](VOXEL_PLAN.md) set aside. It covers villains as enemies, villains you play, and bosses.

Status (2026-12-02): **plan only, nothing built yet. On hold by the owner since 2026-12-02**, the three decisions at the end too.
Owner request of 2026-12-02. Task rows: Z-135 to Z-145 in
[TASKS.md](TASKS.md), one per phase.

## Where it stands today

| Who | In the voxel view now | Why |
|---|---|---|
| Minions (Skeleton, Bone Goliath, Voidling, Void Goliath, Toxin Grunt, Toxin Enforcer) | Block bodies with poses | `vxMinion` and `vxMinionOf` in `effects3d.js` |
| Villain rivals, elites and healers on the street | Flat picture facing the camera | `drawRival0` still goes through `drawActor` |
| The three kit villains (Necromancer, Void Empress, Toxin Alchemist) as enemies | Flat picture, flat moves | `drawKitActor` |
| The Shade, and heroes you fight when you play a villain | Flat, darkened picture | same path, with `blitDark` |
| The 10 bosses | Flat monster picture that stretches and leans | `drawBossSprite`, `bossPose` |
| Playing as a villain | **Voxel is off**: you get Pixel 3D | `vxAllowed` needs `isHero(G.p.char)` |
| Story chapters | Pixel 3D | `vxAllowed` refuses stories |

What already works for villains, so it is not built twice: `rigModel` builds a block body from any `SPECS` record, and all 20
villains have one. `vxHeadArt` makes the full chibi head. `poseAnim` plays every motion. All 30 weapons have block models.

## Ground rules (every phase)

1. **Drawing only.** Life, damage, reach, timing, hit areas, networking and saves stay as they are. If a block body looks
   bigger than its hit circle, the body changes, not the rule.
2. **Nothing disappears.** Anything not rebuilt yet keeps its picture. Classic and Pixel 3D stay exactly as they are.
3. **Warnings come first.** Every wind-up, charge ring, beam line and slam circle must be at least as easy to read as today,
   from all three camera views (V) and at night.
4. **Villains must not look like heroes.** Dark outline, glowing eyes and an enemy-coloured rim, readable at the widest view.
5. **Same speed.** 16.7 ms a frame on the owner's computer with 20 enemies and a boss on screen, and the phone step-down
   still works. Measured in Phases 0, 2, 7 and 10.
6. Each phase ends with `npm test`, a browser check, a screenshot sheet and the docs (TASKS row, HANDOFF, CHANGELOG, this
   file). **Review stops** wait for the owner.

## Checklist: the 20 villains

| Villain | Look to rebuild | Weapon | Ability · Use (C, then C again) | Extra blocks it needs |
|---|---|---|---|---|
| Necromancer | dark hood, green glowing face, robe | Magic staff | Soul Swarm · Release | skull on the staff, ragged hem, circling souls |
| Blood Reaper | wine hood, void face, vest | Reaper scythe | Blood Roar · Ground Pound | tattered cloak, big curved blade |
| Toxin Alchemist | quiff, green goggles, belt, cape | Potion flask | Plague Rain · Pour | flask bandolier, backpack tank |
| Soul Stealer | violet hood, void face, robe | Soul lantern | Soul Chain · Drag Soul | lantern with a soul inside, chain |
| Shadow Monarch | widow's peak, pale face, fangs, red cape | Dark blade | Vampire Form · Blood Burst | high collar, cape that moves, **bat form** |
| Puppeteer | top hat with violet band, coat, grin | Strings | String Grab · Fling | control bar and strings from both hands |
| Void Empress | spiked crown, long hair, dress | Black hole | Void Field · Open Void | wide gown, orbiting void shards |
| Plague Doctor | top hat, beak mask, long coat | Potion flask | Triage · Black Remedy | long beak, satchel |
| Mad Scientist | wild white hair, goggles, lab coat | Blaster | Tesla Lock · Arc Shock | coil backpack with sparks |
| Demon Knight | horned helm, black and orange armour | Dark blade | Hellmark · Infernal Leap | heavy shoulders, lava cracks, burning sword |
| Gravity Weaver | indigo hood, void face, robe | Magic orb | Gravity Ring · Repel | floating stones, feet off the ground |
| Mecha Tyrant | metal head, red visor, plates | Fists | Overcharge · Iron Stomp | pistons, chest reactor, oversized fists |
| Chrono Thief | messy hair, green goggles, bandana | Hourglass | Haste · Time Dash | hourglass on the belt, clock hands |
| Swarm Queen | bug face, golden crown, wings | Magic orb | Swarm Mark · Release Swarm | four beating wings, striped abdomen |
| Ice Archmage | ice-blue hood, white beard, robe | Magic staff | Frost Lock · Freeze | ice crystals on the shoulders, frost breath |
| Deep Siren | teal skin, pink fins, robe | Trident | Siren Lure · Undertow | fins, scaled skirt, water ring |
| Ash Shaman | horns, skull mask, long hair | Fire staff | Ash Circle · Eruption | bone necklace, embers |
| Soul Forger | heavy helm, black and orange plates | Forge hammer | Soul Anvil · Temper | anvil plate, glowing hammer head |
| Mirror Jester | jester hat, painted face, stripes | Knife | Mirror Image · Swap | two bell points that swing, mirror shards |
| Cyber Priest | dark hood, cyber face, robe | Hologram | Diagnose · Full Restore | floating hologram cross, light lines |

Shared by all 20: the same poses as the heroes (idle, walk, run, attack per weapon, hold, cast, guard, dodge, hit, stun,
downed, revive, the jump over water borders), plus the enemy states: noticing you, winding up, elite ring, healer cast,
marked, broken, open, afraid, retreating at dawn, life bar and target mark.

## Checklist: the 10 bosses

Bosses are not people, so each gets its own body with its own joints. All share one set of acts (`updateBoss`): rise, walk,
aim, charge, slam, nova, call, burrow, erupt, spray, the three phases, the guard break and the final attack.

| Stage | Boss | Body plan | Moves by | Final attack to rebuild |
|---|---|---|---|---|
| 1 | Crystal Scurrier | low shell, crystal spikes, 6 legs | skittering legs | Shard Storm |
| 2 | Gloom Eye | one great eye, lids, 8 tentacles | floating, writhing arms | Abyssal Gaze |
| 3 | Banshee Phantasm | veil, long arms, no legs | floating, rippling cloth | Death Wail |
| 4 | Chitin Horror | jointed spider, armour plates, fangs | 8 legs in two waves | Carapace Cataclysm |
| 5 | Spore Brute | mushroom back, huge arms | heavy steps, knuckle walk | Rot Bloom |
| 6 | Flesh Amalgam | many limbs, **splits into parts** | dragging, pulsing | Feast of Flesh |
| 7 | Rusted Ghoul | rusty knight, broken plates, hook | stiff armoured steps | Iron Requiem |
| 8 | Cyber Dread | machine, cables, one red lens | jerky machine steps | Overload Protocol |
| 9 | Void Weaver | robe of threads, ring of needles | floating, threads trail | The Unmaking |
| 10 | Nameless King | crown of shards, cape, great sword | slow glide, then steps | The Last Night |

The body plans are a first proposal from the names and pictures; each is checked against the boss's own art in its phase.

Also part of this round: Chitin egg sacs, spore vents and the Scrap Golem's parts when they belong to a boss fight, the boss
auras (`AURA` in `monsters.js`) as blocks, and the boss gate lighting up.

## Phases

| Phase | Row | What it delivers | Done when | Size |
|---|---|---|---|---|
| **0 Groundwork** | Z-135 | A villain line-up beside the 2D art (like `DAYRIM_GFX.lineup`), a boss line-up, one switch per group (villains, kit villains, Shade, bosses, playing as one) so each can be turned on alone, and a speed baseline with 20 enemies and a boss | The line-ups show today's art, and the numbers are written here | S |
| **1 Villain bodies** | Z-136 | Block bodies for all 20 from their rig records, plus the "extra blocks" column above (a `VILLAIN_EXTRA` table beside `HERO_EXTRA`), moving capes, wings and cloth, dark outline and glowing eyes | All 20 beside their cards. **Review stop: the owner checks every look** | L |
| **2 Villains as enemies** | Z-137 | Street villains, elites, healers and shield bearers in blocks: facing the way they walk, wind-up held before the hit, elite ring, stun, fear, retreat, life bar and marks at head height | A full Stage 1 and Stage 8 fight with no flat villain, at 16.7 ms | M |
| **3 Motion and weapons** | Z-138 | Every weapon motion for villains (scythe sweep, trident thrust, strings, hologram, hourglass), their own walk where it fits (gliding robes, stomping machines, skipping Jester), and their shots in 3D | Attack sheets for all 20: wind-up, hit, recover | M |
| **4 The three kit villains** | Z-139 | Necromancer, Void Empress and Toxin Alchemist with their small, moderate and special moves: skull throw, void blades, lobbed flasks and poison pools, all standing up in the world | Each move matches its 2D timing frame by frame. **Review stop** | M |
| **5 Abilities and forms** | Z-140 | All 20 abilities and their Use, aim shapes included. Biggest pieces: the **bat form** with beating wings, Titan size for the Mecha Tyrant, Soul Anvil, souls and swarms, the Void Empress's wide void, mirror copies | Ability sheets for all 20: aim, cast, use, end | L |
| **6 Playing a villain in voxel** | Z-141 | `vxAllowed` opens for villains: your own villain, online players and AI teammates, ultimates, quick attack tiers, reactions, revive and downed, the character preview, plus **heroes as enemies** and the Shade as a dark block double with smoke and its three life gems | A villain run on Stage 1 with a friend, all voxel. **Review stop: the owner plays it** | L |
| **7 Boss bodies, Stages 1 to 5** | Z-142 | A small boss skeleton builder (body, legs in waves, tentacles, cloth) and the first five bosses with walk, rise, hit, guard break and death in blocks | Each boss from all three views beside its picture; speed measured | L |
| **8 Boss bodies, Stages 6 to 10** | Z-143 | The other five, including the Amalgam's split and rejoin, the Ghoul's broken plates and the King's crown and cape | Same as Phase 7. **Review stop: all 10 bosses** | L |
| **9 Boss attacks and phases** | Z-144 | Charge, slam, nova, burrow, erupt, spray, call and aim as whole-body moves with 3D dust, cracks and shards; the three phases change the body (armour falls off, the glow grows); the 10 final attacks and their scenes; boss auras in blocks | Every warning reads as well as today, checked at night and in rain and snow. One full fight per boss | L |
| **10 Release** | Z-145 | Phone version (fewer blocks, step-down), story bosses if the owner wants stories in voxel, screenshot sheets of 20 villains and 10 bosses on their stages, tests for every model (`server/test-three.mjs`), docs. Voxel then covers the whole cast | No flat character left in Quick Game; all tests pass; the owner signs off | M |

**Order.** 0 to 3 in order. Phase 4 can swap with 5. Phase 7 needs only Phase 0, so bosses can start early if the owner would
rather see them first. Phase 6 needs 5. Phase 9 needs 7 and 8. Phase 10 is last.

**Rough effort** (sizes as in TASKS.md): 1 small, 4 medium, 6 large.

## Risks

| Risk | What we do about it |
|---|---|
| Too many blocks with 20 villains and a boss | Phase 0 sets a budget. Bodies share one model per villain, and distant enemies use the light one |
| A boss in blocks is harder to read than its picture | Warnings on the ground do not change. Each boss has a side-by-side sheet and a review stop |
| Villains and heroes look alike at the wide view | Outline, eye glow and rim colour are checked at the widest camera in Phase 1 |
| Moves look late or early | The same pose clock as the 2D frames (`enemyAttackFrame`, `KIT` hits), checked per villain |
| Bat form and Titan size break aiming or the water-border jump | Forms are drawing only, and the rules tests for both stay green |

## Decisions for the owner before Phase 1

1. **Villains first or bosses first?** The plan assumes villains first, because they are on screen all the time.
2. **Should stories be voxel too?** The plan leaves them in Pixel 3D until Phase 10.
3. **Any villain whose look should change first?** Redesigns are cheapest before Phase 1.
