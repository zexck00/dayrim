# Dayrim co-op game design

Status: target design for Z, C and D to review. Every number is a starting value to tune in playtests. This document describes intended behavior, not an inventory of completed features; current prototype progress and open work are in [TASKS.md](TASKS.md) and [HANDOFF.md](../HANDOFF.md).

## 1. The goal

**Dayrim should be fun alone but only truly beatable, and most exciting, when players rely on each other.** Every system below has to pass one question: does this make me care what my teammate is doing right now?

### Design pillars

1. **Save each other.** Going down is a team emergency, not a 6-second wait.
2. **Different jobs.** Each character has a clear job that others can feel.
3. **Better together.** The biggest damage comes from combining attacks.
4. **Fair but hard.** Every big attack is telegraphed. A wipe should feel like a mistake the party can fix.
5. **Split and reunite.** Stages and bosses regularly force the party to divide jobs.

### What exists today, and what changes

| Today | Problem for co-op | New design |
|---|---|---|
| A downed player wakes alone after 6 seconds | No reason to help | Revive system (section 2) |
| Enemies attack the nearest player | No tanking or protecting | Threat system (section 3) |
| Heal only affects yourself | No support role | Ally heals and shields (section 4) |
| Combo and rage are personal | Players race each other | Party chain and linked ultimates (section 6) |
| Attacks don't interact | No teamwork in damage | Status reactions (section 5) |
| Party size adds only 70% enemy life per player and more enemies | Heroes, villains and bosses barely get harder | They double in difficulty per extra player, and mechanics scale too (section 9) |
| Ultimates deal a fixed 4% of boss life per hit, per player | 4 players deal about 48% per round of ultimates | Boss percent damage divided by party size |
| Stage goal is always "kill X, then open the gate" | Stages feel alike | A different objective per stage (section 8) |
| Kill quota doesn't grow with party size | Large parties clear it too quickly | Quota scales (section 9) |
| Killing one NPC makes citizens flee the whole party | One player can spoil it for everyone | Side rules for NPCs (section 7) |
| Minions only walk up and hit | No priorities in a fight | Minion squads (section 15) |
| Night only adds enemies and small bonuses | Time of day barely changes how you play | Day and night rules (section 16) |
| Potions and pills are personal | No shared decisions | Team power-ups (section 17) |
| Sounds are simple synth beeps, with no music | Little feedback or mood | Full sound and music (section 18) |

## 2. Downed and revive

| Rule | Value |
|---|---|
| At 0 life | Player is **Downed**: can crawl at 25% speed and can't attack |
| Bleed-out timer | 20 seconds. Taking a hit removes 3 seconds. |
| Revive | Ally holds **F** within 60 units for 3 seconds. Taking damage does not interrupt it, but moving away does. |
| Revived with | 35% life and 1.5 seconds of invulnerability |
| Medic | Revives in 1.5 seconds, from 120 units |
| Scout | Can drag a downed ally while reviving, at 50% speed |
| Bleed out | Party loses 1 **Hope**, and the player respawns at the safehouse after 8 seconds |
| Downed again quickly | Each repeat within 60 seconds cuts the bleed-out timer by 5 seconds, down to 8 |
| Gold penalty | The current 20% loss applies only on bleed-out, not when downed |

**Hope** is the party's shared life pool for each stage. It starts at party size + 2. At 0 Hope, the next bleed-out with nobody standing is a **wipe**: the party restarts the current boss phase, or the stage's last checkpoint. Nobody loses levels.

**Key conflict:** F currently also uses a potion. Potion stays on 1, and F becomes the revive and interact key.

**Solo:** one Second Wind per stage, which revives automatically after 3 seconds at 35% life. After that, the current death rule applies.

## 3. Threat

Each enemy keeps a threat score per player and attacks the highest, which replaces "nearest".

| Action | Threat |
|---|---|
| Damage dealt | 1 per point, adjusted by role below |
| Bruiser damage | ×2 |
| Marksman or Scout damage | ×0.8 |
| Healing an ally | 0.5 per point, shared across enemies within 300 units |
| Taunt | Set to highest + 20% for 4 seconds |
| Distance | Under 120 units adds 10% per second |
| Downed | Threat reset to 0 |

Enemies show who they are targeting with a colored marker. Bosses have some attacks that ignore threat on purpose (section 10).

## 4. Roles and co-op abilities

The five existing archetypes become five jobs. Each gains one team ability on a key of its own (**P** since 2027-01-01, was G: the owner wanted the perk on G), so no existing control changes.

| Archetype | Job | Team ability (P) | Passive for the team |
|---|---|---|---|
| Bruiser | Holds enemies | **Taunt:** pulls threat in 220 units for 4 s, and reduces damage taken by 30%. 14 s cooldown. | Allies within 90 units take 10% less damage |
| Striker | Burst damage | **Break:** the next hit strips armor and a boss's guard for 5 s. 12 s cooldown. | Hits on broken targets refill 50% more rage |
| Marksman | Focus fire | **Mark:** target takes 25% more damage from everyone for 6 s. 10 s cooldown. | Marked enemies show through walls to the party |
| Medic | Keeps people alive | **Mend Link:** heals the lowest ally in 400 units for 30% over 4 s. 8 s cooldown. | Fast revive |
| Scout | Rescue and objectives | **Rescue Dash:** dashes to an ally within 350 units, giving both a 1 s shield. 12 s cooldown. | Carries objectives at full speed, and can drag downed allies |

Stats keep their current meaning. The ability's strength scales with the matching stat: Taunt with shield, Break with melee, Mark with shooting, Mend Link with healing.

**Party balance rule:** any mix must be able to finish Normal. Parties with no Medic or no Bruiser should find it harder, not impossible.

**Later:** each of the 40 characters gets one signature passive (section 12).

## 5. Status reactions

Attacks apply a status for 4 seconds. When a **different player** hits that target with a status that reacts, the reaction fires and both players gain extra rage. Your own attacks cannot trigger reactions in a party. When alone, a second hit on an active status triggers Resonance at half strength: 5% extra damage and 6 rage, with half the usual boss guard gain. In the prototype, one target can react once every 2 seconds; other hits during that time only refresh the status.

| First status | Second status | Reaction | Effect |
|---|---|---|---|
| Burn | Toxin | **Inferno** | Explosion, 200% damage in 110 units |
| Burn | Chill | **Shatter** | Removes armor for 4 s, 150% damage |
| Shock | Soak | **Overload** | Lightning jumps to 5 nearby enemies |
| Chill | Soak | **Freeze** | Target frozen for 2 s (bosses: slowed 40%) |
| Toxin | Void | **Rot** | 40% of the target's missing life over 5 s (capped on bosses) |
| Void | Shock | **Collapse** | Pulls enemies in 160 units together, then a burst |
| Bleed | Holy | **Purge** | Allies nearby heal 10% |
| Holy | Void | **Eclipse** | Everyone in 200 units is stunned 1.5 s (bosses: guard break) |
| Bleed | Burn | **Cauterise** | 160% hit damage and a nearby burst |
| Bleed | Chill | **Frostbite** | 120% hit damage and 40% slow for 3 s |

Each character's element is in section 12. In the current prototype, pairs without a named reaction create Resonance: 10% extra damage on the triggering hit and rage for both players. Same-element pairs also resonate.

**Hit reactions (built 2026-12-10, camera Phase 7, prototype).** Separate from the element reactions above. Big hits move enemies by weight: minions are thrown up (40 to 90 units, 0.6 to 0.9 s, then a 0.35 s get-up), juggled at most twice, pulled, frozen solid (1.5 s), knocked into walls (+15% and a 0.3 s stun) or sent running from fire (0.6 s). Elites need two throws, are pulled at half speed and freeze for half as long. Control fades with use (+0.3 resistance each time, fading 0.2 a second, never below 30% of the time). **Differs from the plan on purpose:** bosses are never thrown, pulled or frozen, not even in their stagger break as the camera plan allowed, because the finished boss rules and block bodies of the villain phases come first (owner, 2026-12-10). Each of the 40 characters' abilities and ultimates adds its reaction from one table (`KIT_LOOK` in game.js).

## 6. Party chain and linked ultimates

**Party chain:** kills by anyone extend one shared counter with the same 6-second window and tier names. Personal best combo stays in the side panel. The announcer calls tiers for the whole party.

| Chain | Party bonus |
|---|---|
| 5+ | +5% move speed |
| 12+ | +10% damage |
| 20+ | Mana regeneration ×2 |
| 30+ | All cooldowns 20% faster |

**Rage:** each kill gives the killer full rage and everyone else within 500 units 35%.

**Linked ultimates:** when a player fires an ultimate, a 3-second window opens and allies see **"Link now!"**. The current prototype refreshes the window as each new player joins, and applies tier increases to earlier hits on surviving targets.

| Linked | Effect |
|---|---|
| 2 players | **Duo:** both ultimates +40% damage, and enemy shots are cleared across the area |
| 3 players | **Trio:** +70% damage, and party is invulnerable for the full length |
| 4 players | **Full Party:** +100% damage, full heal for standing players, boss staggered 5 s |

**Ultimates online:** the fullscreen effect plays fully for the caster, and allies see a shorter version so that they can still dodge. Boss damage becomes `4% of max life ÷ party size` per hit, before the link bonus.

## 7. Heroes and villains play differently

Both sides share a stage layout, but they differ in goals, which gives a reason to play both.

| | Hero party | Villain party |
|---|---|---|
| Enemies | Villain minions and villains (exists today) | Hero recruits and heroes. **Recruit minions don't exist yet.** |
| NPCs | **Protect them.** Saving NPCs earns a bonus, and killing one costs the whole party Hope after 3 kills. | **Terrorize them.** Fear fills a Dread meter that gives party damage, but NPCs may call in extra hero patrols. |
| Ultimates | Don't hurt NPCs | Damage NPCs |
| Every minute | 2 villains arrive | 2 heroes arrive |
| Ending | "Dayrim is safe" | "Dayrim is yours" |

Mixed-side rooms stay out of scope. Rooms remain one side only.

## 8. The 10 stages

Each stage keeps its current name, time of day and boss. Maps stay procedural, with one hand-made set piece placed on the path between the start and the boss clearing. Each stage has one rule and one team objective. Any "split" objective checks party size: see section 9 for how a solo player or a party of 2 is handled.

| # | Stage | Starts at | Stage rule | Team objective | Co-op lesson | New enemy |
|---|---|---|---|---|---|---|
| 1 | Sunrise Hollow | 06:00 | None | Defeat the quota, then revive a wounded scout (since 2026-12-22 a royal falconer at a signal camp) | Reviving and Mark | Basic minions only |
| 2 | Noonshade Thicket | 11:00 | Tall thicket hides enemies until 120 units away | Light 3 beacons while defending the lighter | Calling targets and watching flanks | **Stalker:** ambush from cover |
| 3 | Duskwater Fen | 17:00 | Rising water brings Lurkers. Standing on islands avoids them. It slowed movement until 2026-12-31, when the owner found that wrong. | Ring 3 drowned bells: 3 hits each, and the first hit draws enemies. A bell that rings stuns enemies near it and lowers the water | Fighting around one spot, and using the bell at the right moment | **Lurker:** drags a player away, and an ally must hit it to free them |
| 4 | Webbed Barrow | 21:00 | Webs root players until an ally cuts them free, or after 5 s alone | Cut 4 egg clusters before they hatch | Rescue under pressure | **Webber:** shoots webs from range |
| 5 | Sporefall Marsh | 05:00 | Spores fill a Toxin meter. At full, life drains. | Carry 3 purifier canisters to vents. Carriers can't attack. | Protecting a carrier | **Bloater:** explodes in a spore cloud |
| 6 | Ruined Vale | 10:00 | Parts of the floor collapse after a warning | Two pressure plates must be held at once to open each gate | Splitting and reuniting | **Shieldbearer:** blocks from the front, so flank it |
| 7 | Rustleaf Woods | 18:00 | Night-time rust makes armor weaker over time | Restart a generator: one carries fuel, one defends, one repairs | Clear jobs | **Scrap Golem:** rebuilt unless two players destroy its parts |
| 8 | Midnight Warrens | 23:00 | Darkness. Only light carriers see clearly, in 200 units. | Carry 2 lanterns through the tunnels and hold the exit | Staying together | **Lightbreaker:** targets lantern carriers |
| 9 | Blightmoor | 02:00 | Corruption spreads across the ground over time | Hold 3 shrines at once to burn it back | Taking and holding space | **Corruptor:** heals in corruption, spreads it when killed |
| 10 | The Last Night | 00:00 | Hour never changes. Enemies from all earlier stages appear. | Survive 3 trials that repeat earlier rules, then face the King | All of it together | **Elite mixes** of earlier enemies |

**Midnight Warrens implementation (2026-12-09 prototype):** each lantern lights 200 units and stays lit if its carrier falls or leaves it. Two lanterns must reach the exit, then the party holds there for 5 seconds. One holder finishes solo and with one human plus AI teammates; 2 to 4 human players need two holders. A Lightbreaker chooses the nearest light carrier, while Taunt can pull it away. The 2.4× life, 1.25× damage and 1.18× speed values live in `WARREN` and await playtest review.

**Blightmoor implementation (2026-12-09 prototype):** three corruption patches start at 55 units and grow 3.5 units a second, to 190. Players inside move at 78% speed. A Corruptor has 2.8× minion life, 1.2× damage and 82% speed, heals 1.8% of its life a second while in corruption, and leaves a 70-unit patch when it falls. Corruption is capped at 10 patches; extra deaths widen the nearest patch. Three or four humans must put one distinct holder on each shrine for 4 seconds. Fewer than 3 humans light the shrines one at a time for 8 seconds each. Completing the shrine step burns every patch. Values live in `BLIGHT` and await playtest review.

**Checkpoints:** when the objective finishes, and before the boss. A party that wipes returns to the latest one.

**Stage scoring:** S to D on time, Hope left, revives, reactions, and NPCs saved or Dread reached. It adds gold and bragging rights, and never blocks progress.

## 9. Party-size scaling

**Heroes, villains and bosses double in difficulty with each extra player.** This is the owner's rule, including ×8 at 4 players, and it applies to both their life and their damage.

| Players | Heroes, villains and bosses: life and damage | Minion life | Enemy count | Quota | Hope | Boss mechanics |
|---|---|---|---|---|---|---|
| 1 | ×1 | ×1 | ×1 | ×1 | Second Wind | Solo version |
| 2 | **×2** | ×1.6 | ×1.3 | ×1.4 | 4 | Basic pair version |
| 3 | **×4** | ×2.2 | ×1.6 | ×1.8 | 5 | Full version |
| 4 | **×8** | ×2.8 | ×1.9 | ×2.2 | 6 | Full version, plus one extra target |

The rule also scales past 4 players: difficulty is `2 ^ (players - 1)`, so a room limit above 4 would give ×16 and beyond. Minions aren't part of this rule, and they use the milder scale above. Today's solo game doesn't change.

**What ×8 means in practice.** A stage 1 boss slam deals about 43 today. At ×8 that's about 345, while a level 3 player has around 150 life. So at 4 players, any boss hit can down a player at once, which makes dodging, Taunt, revive and shields essential. C-06 checks that this is still fun, using bots and a real playtest.

- **Ultimates:** a boss's percent damage per hit is divided by party size (section 6), so that the ultimates don't skip this rule.
- **Difficulty tiers multiply on top:** Nightmare damage with 4 players would be ×16.
- **When someone joins or leaves mid-stage:** all living enemies rescale at once and keep their percentage of life. Otherwise a party could fight a boss with fewer players and invite friends afterward, or lower its difficulty by having someone leave.
- **Objective helpers:** a party too small for a split objective gets a timed version instead. For example, one plate stays down for 8 seconds.
- **Level gaps:** players below the stage's recommended level are raised to it while in the room, and those above are lowered to +3 levels, for fairness. Rewards still use their real level. C and Z decide this after the first playtest.

### Difficulty tiers

Unlocked per stage by clearing the one below.

| Tier | Enemy damage | Boss life | Hope | Extra rule |
|---|---|---|---|---|
| Normal | ×1 | ×1 | Base | None |
| Veteran | ×1.4 | ×1.3 | Base −1 | Bosses gain their extra phase attack sooner |
| Nightmare | ×2 | ×1.6 | 2 | Bleed-out is 12 s, and elites have 2 modifiers |

**Elite modifiers:** Shielded, Berserk, Linked (two elites share damage, so must be killed together), Vampiric, Explosive, Summoner.

### Built differently (2026-11-21)

Added on `dev` by Z (commit `c5ccf7a`) and not in the original design. Balance is still open.

- **Late-stage bosses** have more life on Normal: ×2, ×2.5, ×3, ×3.5 and ×4 on stages 5 to 9, and ×10 on stage 10. This multiplies with party scaling and will multiply with the tiers above, so the tier numbers need a fresh look before C-56.
- **Dodging enemies:** from stage 5, bosses dodge 15% to 45% of plain hits and minions 8% to 22%. Charged shots, beams, abilities and ultimates always land, which pushes players towards those moves late in the game.
- **The Shade:** from stage 5, each player fights a dark copy of their own character before the boss appears.
- **Final attack (rebuilt 2026-12-10, Z-144):** at 25% life, once per fight, every boss plays a set of warned blows (beats) from `FINAL.plan` in `game.js`, with two shadows of earlier bosses (echoes) on the Cyber Dread and the Nameless King. Every warning says what to do. A blow takes a share of the player's life after armour, so armour does not change it; guarding halves it, a dodge at the moment of the blow avoids it, and one player is hit at most once a beat. Each beat has a solo answer, and Stages 1 to 4 can be survived even standing still (worst case 70 to 95% of life). The boss is then worn out for 5 s: it stands still and takes 1.5 × damage. Built on purpose differently from section 10:
  - Breaking the boss's guard (stagger) ends any final attack, not just Final Toll, so the team reactions always matter.
  - On Stage 3 a bell rung during a scream's warning breaks that one scream, not the whole attack.
  - Hush (the Banshee's scream) blocks abilities and the ultimate, not spells and potions, so a hushed player can still heal.
  - Alone, Final Toll counts 18 s instead of 12, which makes the King's attack longer than the 20 s the other bosses keep to; he has no partner to stand on the crown with.
  - A linked ultimate does not protect from Final Toll by itself; it ends the attack only through the stagger it causes (`linkEffect`). The crown and a stagger are the answers. The other C-55 parts are unchanged.

## 10. Boss fights

All bosses share these rules.

- **Telegraph first.** Every big attack shows a marked area for at least 0.6 s (0.4 s on Nightmare).
- **Guard and stagger.** Bosses have a guard bar filled by Break, reactions and special moves. Full bar: boss staggered for 5 s and takes 50% more damage. This is the main reward for teamwork.
- **Enrage.** After a time limit (4 minutes plus 30 s per stage), attacks speed up by 50%.
- **Arena.** Doors close when the fight starts, and players who join later or respawn enter at the arena edge. This replaces today's "boss heals when players are far away".
- **Phase changes** clear enemy shots and give a 2-second breather.
- **Asset moves.** Each boss needs the animations in [TASKS.md](TASKS.md), section "Asset specification". Until then, today's code-drawn boss poses are placeholders.

Life thresholds below are the percent of life left when the phase begins. "Team mechanic" is what the fight tests. Solo versions keep the attacks but give the player a way to complete the mechanic alone.

### Stage 1: Crystal Scurrier (fast insect)

Since 2026-12-24 it is three times its first size (owner's request, Z-285). Its attacks start at the edge of the larger body; life, damage and timing are the same.

| Phase | Attacks |
|---|---|
| 100% | **Skitter Rush:** charge along a marked line. **Shard Spray:** cone of crystals. |
| 50% | **Burrow:** vanishes, then erupts under the highest-threat player. Adds 2 crystal pillars. |

**Team mechanic: Pillar Break.** While pillars stand, the boss regenerates. Two players must hit a pillar within 2 seconds of each other to break it. Teaches timing. Solo: a pillar breaks on one charged attack.

### Stage 2: Gloom Eye (floating eye with tentacles)

| Phase | Attacks |
|---|---|
| 100% | **Gaze Beam:** a slow sweeping beam. **Tentacle Slam:** 3 marked circles. |
| 60% | **Blinding Pulse:** party vision shrinks for 5 s. Adds small eyes. |
| 25% | Beam gets a second sweep in the opposite direction. |

**Team mechanic: Look Away.** The boss locks gaze on one player, who must face away or be stunned. Its back eye opens for 5 s, and only allies behind it can damage that eye for a large guard hit. Solo: the eye opens after a dodge through the beam.

### Stage 3: Banshee Phantasm (ghost)

| Phase | Attacks |
|---|---|
| 100% | **Wail:** expanding ring with two gaps to step through, one on each side. **Phase Drift:** she becomes untouchable for 0.9 s while drifting to a new spot. |
| 50% | **Possess:** a player is slowed for 3 s and drifts toward her. A dodge as it lands breaks it. |

**Team mechanic: Drowned Bells.** Two bells stand in the arena. Any attack rings one, or hold F beside it. A bell stops whatever she is doing, Death Wail included, frees possessed players, takes a piece of her guard and dazes her. It then stays silent for 14 s, and both are ready again when Death Wail starts. Ringing is a help, never a must: she can be hurt at any time. Solo is the same.

**Changed on 2026-12-04, owner request.** The first version of this stage had a lantern boat to escort and a boss who could only be hurt beside a lantern you carried to her (Lantern Anchor). The owner found the lantern awkward and the boss too hard: you spent the fight carrying a lantern, and a carrier could not attack. The bells use the attack you already have. The story chapter says the same now: Ysolde was a bell-ringer.

### Stage 4: Chitin Horror (armored insect)

| Phase | Attacks |
|---|---|
| 100% | **Plated Charge:** bounces off walls. **Web Spit:** roots a target. |
| 60% | **Egg Sacs:** hatch into adds in 10 s unless burst. |
| 30% | **Molt:** loses armor, moves 50% faster, and hits harder. |

**Team mechanic: Crack the Shell.** Armor blocks 90% of front damage. One player holds threat in front while others hit the soft back, and a rooted ally must be cut free. Solo: dodging through a charge makes it stumble, exposing its back.

### Stage 5: Spore Brute (huge fungus)

| Phase | Attacks |
|---|---|
| 100% | **Ground Slam:** large ring. **Spore Cloud:** poison zones that stay. |
| 60% | **Fungal Bloom:** grows healing mushrooms. |
| 30% | **Toxic Storm:** arena-wide damage unless standing in a clean zone. |

**Team mechanic: Share the Poison.** The boss marks one player with Toxic Load, which grows. Standing near allies shares it between them. If it reaches the limit on one person, it explodes. Carrying a purifier canister cleans it. Solo: Load grows more slowly and is cleaned at vents.

### Stage 6: Flesh Amalgam (many-bodied horror)

| Phase | Attacks |
|---|---|
| 100% | **Grasp:** pulls a player in. **Bile Lob:** marked pools. |
| 66% | **Split:** becomes 2 bodies with shared life. |
| 33% | Bodies rejoin and it gains all attacks. |

**Team mechanic: Keep Them Apart.** The two bodies must be held more than 300 units apart, or they heal each other fast. They must also die within 10 seconds of each other, or the first revives. Threat decides who pulls each body. Solo: bodies move slower, and the time limit is 20 seconds.

### Stage 7: Rusted Ghoul (undead knight in scrap)

| Phase | Attacks |
|---|---|
| 100% | **Chain Hook:** pulls in the farthest player. **Rust Cleave:** a wide frontal swing. |
| 50% | **Rust Field:** armor drops over time for everyone in the arena. |
| 20% | **Last Stand:** faster combo that can't be staggered until the bar refills. |

**Team mechanic: Generator Shock.** A generator charges a coil. Luring the boss onto the coil while one player powers it deals a big stagger and clears Rust Field. Solo: the coil charges itself over 15 seconds.

### Stage 8: Cyber Dread (machine)

| Phase | Attacks |
|---|---|
| 100% | **Laser Grid:** moving lines. **Missile Lock:** missiles follow one player. |
| 60% | **Shield Drone:** boss is invulnerable until drones are destroyed. |
| 30% | **Overheat:** arena lights fail, and attacks fire faster. |

**Team mechanic: Hack Terminals.** 2 terminals must be held at the same time to take its shield down, while a third player draws the missiles. Solo: one terminal, held for twice as long.

**Implementation (2026-12-09 prototype):** at 60% Cyber Dread gains an invulnerable shield and one linked Shield Drone per terminal. Two players hold both terminals at once for 4 seconds; a solo player holds one for 8 seconds. Completion destroys the linked drones and drops the shield. Laser Grid uses three moving line telegraphs, and Missile Lock sends three turning missiles at one threat target. At 30%, arena and terminal lights go out in 3D and attacks fire at 65% of their normal telegraph pace. Values live in `CYBER` and await human playtest.

### Stage 9: Void Weaver (spirit of the void)

| Phase | Attacks |
|---|---|
| 100% | **Thread Cut:** long lines appear, then snap. **Void Orb:** slow chasing orbs. |
| 60% | **Tether:** ties players in pairs. Moving too far apart hurts both, and so does getting too close. |
| 25% | **Unmake:** arena shrinks over time. |

**Team mechanic: Tethered Pairs.** Tethered players must keep the right distance while dodging. Tethers can be used to cut Void Threads, which is the only way to make its guard vulnerable. Solo: player is tethered to a fixed anchor.

**Implementation (2026-12-09 prototype):** at 60%, two players are paired; an odd extra player and solo use a fixed anchor 220 units from the arena center. The safe tether band is 120 to 280 units. Leaving it damages both ends for 4% of maximum life every 0.65 seconds. Thread Cut telegraphs two lines for 1.1 seconds; crossing one with a tether cuts it, opens guard for 3 seconds and adds 34 guard. Void Orb sends one slow homing projectile with a 7-second life. At 25%, the arena shrinks from 430 to 230 over 18 seconds while tethers remain active; players outside are pushed inward and lose 4% of maximum life at the same cadence. Values live in `WEAVER` and await human playtest.

### Stage 10: Nameless King (final boss, shown as ???)

| Phase | Attacks |
|---|---|
| 100%: The Court | Summons echoes of bosses 1 to 3 in turn. **Royal Decree:** a marked player's attacks are disabled for 5 s. |
| 70%: The Crown | Echoes of bosses 4 to 6. **Throne Slam:** a huge telegraphed ring. |
| 40%: The Night | Echoes of bosses 7 to 9. Arena goes dark, and light only follows linked players. |
| 15%: Nameless | No more adds. **Final Toll:** a 12-second charge that wipes the party. |

**Team mechanic: Final Toll.** It can only be survived by a linked ultimate, or by every living player standing together on one of the marked crowns. Bringing it to stagger with reactions cancels it. Hope doesn't refill, but players revive between phases. Solo: 1 crown, and the charge lasts 18 seconds.

## 11. Enemy roles

Every enemy has one job, so that a party has to prioritize.

| Role | Behaviour | Answer | Used by |
|---|---|---|---|
| Rusher | Runs at the highest threat | Taunt or kite | Weak minions |
| Brute | Slow, heavy, telegraphed hits | Dodge, focus | Strong minions |
| Shooter | Keeps distance | Scout or Marksman | Gun villains and heroes |
| Caster | Slow shots and zones | Interrupt with Break | Spell villains and heroes |
| Guard | Blocks from the front | Flank | Shield users, Shieldbearer |
| Healer | Heals nearby enemies | Kill first, or Mark | Heal users |
| Stage specials | See section 8 | Team action | One per stage |

**Behaviour prototype:** two melee enemies press one player at a time and the rest circle. Aim follows the player until late in a wind-up, so a late dodge works. Attacks can chain, brutes can delay a swing, and healing, pills or reviving draw a rush. Shooters lead and strafe. Enemies wait outside the safehouse. Bosses can chain attacks, always with their full telegraph.

**Director:** spawns follow a "pressure" score so that fights come in waves with short breaks. It tracks party life, Hope and time since the last hard fight. It replaces the current spawn timer, but the rule of minions first and 2 villains per minute stays.

## 12. Characters

Owner decisions of 2026-12-23: 18 of the 40 characters are women (9 heroes, 9 villains), every character has a first name ("Joe The Detective"), and menus are black and chrome instead of the brown medieval style. The auras burn only in action, and since 2026-12-24 only on the ground at the feet, so they never cover the character or the aim. The 18 women are drawn anew (built 2026-12-23), each with her own face, hair, body and way of moving, and her card, flat body and voxel body show the same person. The redraw never changes when a blow lands, how far it reaches, damage or speed.

Elements below are a first pass. Z may change any of them to match the final art.

**Heroes**

| Character | Job | Element | Character | Job | Element |
|---|---|---|---|---|---|
| Detective | Marksman | Shock | Phantom | Scout | Void |
| Vigilante | Scout | Bleed | Pyromancer | Marksman | Burn |
| Guardian | Bruiser | Holy | Chronomancer | Marksman | Chill |
| Ranger | Scout | Toxin | Beastmaster | Striker | Bleed |
| Inventor | Marksman | Shock | Voidwalker | Marksman | Void |
| Firefighter | Bruiser | Soak | Exorcist | Medic | Holy |
| Gunslinger | Marksman | Void | Gravity Mage | Marksman | Void |
| Prodigy | Striker | Shock | Druid | Medic | Toxin |
| Sage | Marksman | Holy | Cyborg | Bruiser | Shock |
| Patriot | Striker | Holy | Illusionist | Scout | Chill |

**Villains**

| Character | Job | Element | Character | Job | Element |
|---|---|---|---|---|---|
| Necromancer | Marksman | Void | Demon Knight | Bruiser | Burn |
| Blood Reaper | Bruiser | Bleed | Gravity Weaver | Marksman | Void |
| Toxin Alchemist | Medic | Toxin | Mecha Tyrant | Bruiser | Shock |
| Soul Stealer | Scout | Void | Chrono Thief | Scout | Chill |
| Shadow Monarch | Striker | Bleed | Swarm Queen | Scout | Toxin |
| Puppeteer | Marksman | Shock | Ice Archmage | Marksman | Chill |
| Void Empress | Marksman | Void | Deep Siren | Striker | Soak |
| Plague Doctor | Medic | Toxin | Ash Shaman | Medic | Burn |
| Mad Scientist | Marksman | Shock | Soul Forger | Bruiser | Burn |
| Mirror Jester | Scout | Bleed | Cyber Priest | Medic | Holy |

**Signature passives** come after the core works. Example: Firefighter revives allies standing in fire without harm. Necromancer raises one killed enemy as an ally for 10 s.

## 13. Progression

- **Levels, skills, gym, shop and travel** stay as they are.
- **XP** stays shared in full. **Gold** stays with the player who picks it up, and a new option can send 10% of it to the party.
- **New team skills:** a third skill group gives Faster Revive, Longer Link Window, Stronger Reactions and Share Potion.
- **Stage unlocks:** clearing with a party unlocks that stage for all its members.
- **Equipment and weapon drops stay off**, as the owner decided. Z decides whether they return.
- **Weapon upgrade prototype (ten levels since 2026-12-22, owner request):** every weapon, the fists and signature moves have ten levels, 160 to 29,700 gold (each its old price times its level plus one, owner 2026-12-25), each with its own name and look. From level 3 each adds a gain and keeps the earlier ones: 15% more to enemies at full life, 25% more push, 1 mana back, a short slow, a spark to a second enemy, 20% more to weak enemies, 1% life back, a burst every tenth hit. At the second level, pistols and bows pierce one additional enemy; shields interrupt ordinary enemy attack or healing wind-ups; healing weapons restore 2% of the lowest-health nearby standing ally’s maximum life on a successful enemy hit, at most once per second. Boss moves are not interrupted. These values need playtesting.

## 14. Communication

Voice chat is out of scope. **Party chat (built 2026-12-10, owner request):** free text to your own room only, under the quest list; the server cleans it, cuts it to 120 characters and allows 5 lines in 8 seconds. This differs from the plan, which waited for moderation, because the owner asked for it; there is still no moderation or report button, which a public release needs.

- **Ping (middle mouse or Z):** marks a spot, enemy or item for the party, with a sound.
- **Quick phrases (hold C):** Help, Revive me, Go, Wait, Thanks, On my way.
- **Arrows at the screen edge** point to allies who are off screen, and flash when they are downed.
- **Party panel:** life, status, downed timer, rage and whether their ultimate is ready.

## 15. Minions

Today, minions spawn alone, walk at the nearest player and hit. Weak and strong types exist for 3 villain families, and strong ones become more likely each stage. The rule of minions first, then 2 villains every minute, stays.

**Squads.** Minions spawn in groups led by one strong minion or a villain, with a shared alert.

| Squad | Members | How it plays | Team answer |
|---|---|---|---|
| Swarm | 6 to 8 weak | Surrounds one player | Area attacks, Taunt |
| Pack | 1 strong, 3 weak | Weak ones flank while the strong one blocks | Kill the leader for a panic |
| Siege | 2 strong | Slow, hits hard, breaks cover | Dodge and Mark |
| Escort | 1 villain, 4 weak | Protects the villain, who keeps casting | Rescue Dash in, or split up |

**Minion rules**

| Rule | Value |
|---|---|
| Leader dies | Weak members panic for 3 s: they're slower and take 20% more damage |
| Villain arrives | Nearby minions get +15% speed while it lives |
| Recruit | Each villain calls 2 weak minions every 20 s, up to 6 |
| Strong minion attacks | One clear wind-up, plus a heavy attack with a 0.8 s telegraph |
| Attacking NPCs | They attack NPCs only until they spot a player, as they do today |
| Rage | Unchanged: weak 7, strong 12, before bonuses |

**Family traits**

| Family | Weak | Strong | Trait |
|---|---|---|---|
| Necromancer | Skeleton | Bone Goliath | Skeletons stand back up once after 4 s, unless the bones are hit |
| Void Empress | Voidling | Void Goliath | Voidlings blink a short way toward their target |
| Toxin Alchemist | Toxin Grunt | Toxin Enforcer | They leave a small poison puddle when killed |
| Heroes (new) | Recruit | Veteran | Recruits form a shield line while their Veteran lives |

## 16. Day and night

Today, 24 game hours take 8 minutes. At night, enemies deal 15% more damage, gold drops are worth 25% more, up to 5 more rivals appear, and fewer NPCs are out. The lighting changes smoothly. Stage 10 stays at midnight.

| Period | Hours | Enemies | Players | World |
|---|---|---|---|---|
| Dawn | 05:00 to 08:00 | Night enemies slowly retreat | Safehouse healing +50% | NPCs come out, birds |
| Day | 08:00 to 17:00 | Fewer, more shooters | Full vision. Holy +15% damage. | Most NPCs, shops 10% cheaper |
| Dusk | 17:00 to 20:00 | Numbers grow, warning call at 19:00 | Burn +15% damage | Lamps light up |
| Night | 20:00 to 05:00 | More and stronger. Elites twice as likely. | Vision 70% away from light. Void +15% damage. | Few NPCs. Gold +25%. |

**Characters by time:** each of the 40 gets a day or night affinity with a 10% bonus to damage, so that a mixed party is strong at any hour.

**Night events** (one per night, random):

| Event | What happens | Reward |
|---|---|---|
| Blood Moon | Elites everywhere for 1 minute | Double rage |
| Rift | A portal spawns waves until closed by 2 players | Team power-up |
| Hunted | A villain hunts the player with the lowest life | Big gold if the party kills it |

**Lamps and torches** give safe light. Enemies can break them at night, and players can relight them with F. Being in light removes the night vision penalty.

**Built (C-73, 2026-11-21):** the period effects in the table above come from `DAYNIGHT` in `game.js`, including day's "fewer, more shooters" (`crowdNight`, `ranged`) and dawn's "night enemies slowly retreat" (`dawnRetreat`: ordinary night-born rivals walk away and vanish out of sight; elites, villains, stage enemies and anyone mid-attack stay). Enemies keep the strength of the period they arrived in. Night kills also give 25% more experience, as the game already did before this table.

**Stage timing:** the clock pauses during boss fights, so a boss's difficulty doesn't depend on luck. Each boss arena is set to its stage's starting hour.

## 17. Power-ups

**Today:** Potion heals 45%. Fast Pill gives 40% speed for 20 s. Magic Pill gives double damage for 20 s. Up to 9 of each. They come from drops and the shop.

**Keep those**, and add three new kinds.

**Pickups on the ground** work at once and don't stack. They're dropped by elites and hidden in chests.

| Pickup | Effect | Length |
|---|---|---|
| Rage Shard | +25 rage | Instant |
| Iron Skin | 40% less damage | 12 s |
| Quick Hands | Cooldowns 30% faster | 12 s |
| Echo | Attacks hit twice for half damage | 10 s |
| Mana Surge | No mana cost | 10 s |
| Ghost Step | Dodge has no cooldown | 8 s |

**Team power-ups** affect all allies within 300 units, so the party has to stay close to share them.

| Team power-up | Effect | Length |
|---|---|---|
| War Drum | +20% damage | 15 s |
| Life Bloom | Heals 5% per second | 10 s |
| Revive Flare | Revives every downed ally in range at 35% life | Instant |
| Hope Stone | +1 Hope | Instant |

**Items you can give away**

| Rule | Value |
|---|---|
| Throw a potion (T plus click on an ally) | Heals them for 45%, range 300 units. The menu moves from T to Tab-hold or Esc. C and D settle the key. |
| Gift a pill | Same action. Their pill, their timer. |
| Share rule | Pickups go to whoever touches them. Team power-ups have to be activated, so the party can wait for the right moment. |

**Rules:** power-ups never stack with themselves, and a repeat resets the timer. Pickups stay on the ground for 30 s. Bosses drop one team power-up at each phase change. Shops sell only potions and pills, so power-ups stay exciting.

**Treasure chests (built 2026-12-08, owner request):** every Quick Game stage hides 10 chests, plus 5 for each extra player (25 for four). About half are tucked into corners, dead ends and alleys; the rest stand in the open. Walking into one opens it. The owner chose the nine prizes and the secret stash's 1 in 100; the other chances were left to us. The rarer a prize, the stronger it is.

| Prize | Effect | Chance in 100 |
|---|---|---|
| Copper Pouch | +50 gold | 24 |
| Vitality Draught | 35% life back, minor ailments gone | 20 |
| Swift Boots Charm | 20% faster for 30 s | 15 |
| Merchant's Stash | +250 gold | 12 |
| Iron Skin Tonic | 25% less damage taken for 30 s | 10 |
| Vampiric Fang | Hits heal 10% of their damage for 25 s | 8 |
| Berserker's Ember | Critical hits deal 30% more for 20 s | 6 |
| Tome of Novice | +1 skill point | 3.5 |
| Royal Treasury | +1,000 gold | 1.5 |

A hidden chest holds the last five twice as often, so searching pays. **The secret stash** is 1 chest in 30 in plain sight and 1 in 20 when hidden (owner request 2026-12-10; 1 in 100 before), whatever the party size, and only one can exist at a time. It shines, and holds the Arma pesada incendiaria especial: a hand-cranked medieval volley gun lying in a dark red flaming aura. E (Use on a phone) takes it and drops it. Hold attack to fire 10 burning rounds a second, with slight spread and a slight shake. It has 10,000 rounds that never refill; every round burns its target for 3 s. At 0 it crumbles, and a new stash can roll.

## 18. Sound and music

**Today:** short synth effects, 18 voice lines made with a temporary macOS voice, no music, and no footsteps. Sounds don't get quieter with distance. (Written before the sounds came in. Since 2026-12-25 what others do fades between 260 and 1150 units.)

**Z provides all sound and music files.** C and D build the systems that play them, using placeholders until the files arrive.

### Sound rules

- **Everything has its own volume:** master, music, effects, voice and interface, saved per player.
- **Distance and direction:** sounds fade with distance and pan left or right. Sounds beyond 900 units are skipped.
- **Variation:** each effect has at least 3 versions, with slight pitch changes, so that repeats don't tire the ear.
- **Priority:** at most 24 sounds at once. Boss telegraphs, revive calls and your own hits always play.
- **Your team stands out:** allies' attacks are 30% quieter than yours. Downed alerts are always loud.
- **Loading:** sounds load with the character and stage that need them, so that the first page stays small.

### Footsteps

| Part | Detail |
|---|---|
| Timing | Plays on the walk animation's foot-down frame |
| Ground | Grass, dirt, stone, mud, water, rust, bone. Stage tiles report their ground type. |
| Body type | Light (Scout), normal, heavy (Bruiser), mechanical (Cyborg, Mecha Tyrant), floating or silent (ghost-like characters) |
| Others | Dodge roll, crawl while downed, and heavy boss steps with a little screen shake |

### Attacks, per weapon and per character

| Layer | Examples | Count |
|---|---|---|
| Weapon | Pistol shot, axe swing, staff hum, card flick, flask smash | One set per weapon |
| Impact | Flesh, armor, bone, crystal, metal, ghost | One set per enemy material |
| Element | Burn, Chill, Shock, Toxin, Void, Holy, Bleed, Soak | Layered over the weapon and impact |
| **Character signature** | Each hero and villain has a unique sound for their spell, special and ultimate, plus a short voice grunt | 40 sets |
| Reactions | Each of the 8 reactions has its own big sound | 8 |

### Other sound sets

| Group | Sounds |
|---|---|
| Co-op | Downed cry, revive start, progress, revive done, ping, link window, Duo, Trio, Full Party |
| Enemies | Each minion family, each stage enemy: spot, attack, hurt, die |
| Bosses | Each of the 10: roar, every attack's warning, stagger, phase change, death |
| Power-ups | Pickup, each power-up start and end, team power-up horn |
| World | Stage ambience by day and by night, NPC voices, lamp, doors, objectives |
| Interface | Menu, ready check, level up, stage clear, wipe |
| Announcer | Combo tiers, ultimate names, stage names, objective calls. Licensed voice only. |

### Music

Music changes with the situation by fading between layers, so it never restarts abruptly.

| Track | Variation |
|---|---|
| Title and menu | One theme for heroes and one for villains |
| Lobby | Calm loop |
| Each of 10 stages | A **day** and a **night** version, each with a calm and a combat layer. Combat fades in when enemies are near. |
| Safehouse | Quiet loop that plays when you're nearby |
| Each boss | Its own theme, with a change at each phase |
| Final boss | One theme per phase, 4 in total |
| Short stings | Stage clear, wipe, Blood Moon, villains arrive, all linked ultimates |

Hero parties and villain parties hear the same stage themes, with a different instrument lead if the budget allows.

**Online:** each player's music depends on what's near them. Sound events come from the existing server event system, and the browser picks the right file.

## 19. Fullscreen and cursor

| Action | What happens |
|---|---|
| **Fullscreen button, or L** | The game fills the screen. The stats side panel is hidden, and those details stay in the HUD and the menu. |
| **While playing with a mouse** (fullscreen or not, since 2026-11-30) | The system cursor is hidden, and the game draws the hero's own crosshair where you aim: one for aiming and attacking, one while holding a charge (it closes in and takes the tier colour), one for an armed or active ability, and one for each form. Its outline and glow change per stage and at night; it tightens and turns red over an enemy and kicks on each attack. The art is the owner's (`ASSETS/others/crosshair`). |
| **Menus, pause and overlays** | The cursor comes back, so that buttons can be clicked. |
| **Esc in fullscreen** | Leaves fullscreen and brings the cursor back. |
| **Esc when not in fullscreen** | Same as today: pause when alone, and the room menu online. |
| **After leaving fullscreen with Esc** | Alone, the game pauses so that the player isn't hit while the cursor is out. Online, the game keeps running, because the world can't pause. |
| **Button again** | Leaves fullscreen as well. |

**Browser limit:** browsers keep Esc for leaving fullscreen themselves, and usually don't tell the game about the key press. So the game has to react to the fullscreen change itself instead of the key.

**Phones:** the button only shows if the device supports it, as iPhones don't allow it in a normal browser page. Touch players saw no crosshair until 2026-12-24; now it shows where they last touched the picture.

### Full HD and clarity

**What's already true:** the game draws at the screen's real resolution, so at 1920×1080 the canvas has 1920×1080 pixels, and double that on a high-density screen. Text, the HUD and code-drawn effects are therefore sharp. **The remaining limit is the art.**

| What's on screen | Size at 1080p | Art today | Result |
|---|---|---|---|
| Video villains | About 204 px tall | About 180 to 300 px frames | Enlarged about 1.2×, so slightly soft |
| Heroes, other villains, NPCs | About 150 px tall | Code-drawn pixel frames, 48 px wide | Crisp but blocky, enlarged about 3× |
| Bosses | Up to 345 px tall | About 260 to 300 px cut-outs | Soft on the largest bosses |
| Map tiles and plants | One tile is about 78 px | Code-drawn 40 px pixel tiles | Crisp but blocky |

**Art targets for Z.** Characters are about 104 units tall, and the game draws 1.96× at 1080p. Art this size stays sharp up to 4K:

| Art | Minimum height per frame | Why |
|---|---|---|
| Heroes, villains, NPCs | **512 px** | About 408 px on a 4K screen, plus room for weapons and effects |
| Strong minions, stage enemies | 512 px | Same scale |
| Weak minions | 300 px | They're smaller on screen |
| Bosses | **768 px** | The largest are about 690 px on a 4K screen |
| Map tiles | 128 px per tile, as a set | About 156 px on 4K when enlarged a little |
| Menu cards | 600 × 800 px | Today's are 222 × 296 px |

**Keep source art clean:** video at 1080p or higher, on a flat background, with no heavy compression, as artifacts become visible when the cut-outs are made. A consistent look matters more than any number: mixing detailed art with blocky code-drawn pixels looks worse than either alone.

**Cost:** 40 characters at this size is far too large to put inside one page, so HD depends on loading art when it's needed (D-03).

**Rendering options:**
- **Smooth scaling for HD art,** kept separate from the sharp scaling used on pixel art.
- **A graphics setting:** Full, Medium or Low, to keep weaker laptops and phones smooth.
- **GPU drawing (WebGL)** if many HD sprites slow the canvas down. D-09 measures this first, since it's a larger change.

## Where the built game differs on purpose (2026-11-26)

The owner asked for these during playtesting on dev. They change the design above on purpose:

- **Controls and camera (2026-12-02):** V changes the camera (three views, the widest is the default), so the ultimate moved to B. F is also a flashlight at night. The owner found the old camera too close.
- **Third person (2026-12-11, owner request):** on a computer in voxel, V has a fourth view behind and above the hero, with mouse look after a click and WASD relative to the camera. It is left out in the flat picture (no 3D camera). Phones have third and first person too since 2026-12-23 (owner request): the stick walks, a drag on the right looks, and Attack held and dragged aims. Phones start on lower graphics, and their screen keeps the middle half free of buttons and signs. Every body is drawn at half size in this view so the hero doesn't fill the screen; that is drawing only, and hit areas, reach and rules are the same in every view. The sky (day, night, weather and the mysterious skies of the five eerie stages) is only seen in this view, because the others look down at the ground.
- **Playing in third person (2026-12-12 and 13, owner request "this fix apply to pov"):** that view has its own controls and stronger attacks, which the other three don't. Space jumps (41 units high, 0.65 s; a tap of Shift dodges), three clicks give three attacks (melee: 1, 1.1 and 1.75 times the damage), attacks do 15% (melee) or 25% (shots) more damage and reach farther, a held shot reaches up to 2,300 units and gains up to half again as much damage with distance, and E slows time in single player. The reason is the owner's wish that shooters hit far targets and that the view plays like a third-person game. It applies online too, so a party can mix views with different strength; the owner decides whether that stays ([GRAPHIC_UP_PLAN.md](GRAPHIC_UP_PLAN.md)). Only this view has the new display, the labels on near enemies only, and the extra melee weapons (the idle acts are in every view since 2026-12-25).
- **Shooting (2026-12-02):** guns and spells fire faster for less damage a shot, and shots fly further, because clicking felt too slow.
- **Villain arrivals (2026-12-02):** villains come without an announcement, at the owner's request.
- **Guardian (2026-12-02):** he attacks with a sword and holds his shield in the other hand.
- **Weather (2026-12-02, timing changed 2026-12-08):** a random weather is drawn and heard only, and changes no rule, so it can't make a fight unfair. It first lasted a whole day or night; since 2026-12-08 it also rolls again every 2 minutes, because whole stages went by in sun and the owner saw no weather on villain stages.
- **Water borders (2026-12-02):** open ground and bridges have a low border at the water. Walking stops at it; pushing on or running jumps over it. Dodges, abilities and enemies are not held by it, so it never traps anyone in a fight. Third person used to wait for Space; since 2026-12-25 it jumps by itself too (owner request).
- **Screen shake (2026-12-02):** attacks and abilities of players no longer shake the screen unless the Ability shake setting is on, because the owner found the vibration disturbing. Bosses, the final attacks and blows you take still do.
- **No spell on Q (2026-12-16):** the owner asked to "remove spell completely". Q zooms in third person for shooters and casters instead.
- **Four ways to fight (2026-12-16):** melee, marksman (bullets, pellets and arrows drawn as solid things), hand magic (orbs, time), and the magic staff, which casts a current from its head that can stun instead of being swung. Holding the attack turns gold after 8 s for shooters and casters and 6 s for melee and staffs, each with its own reward.
- **The Ranger's ability (2026-12-16):** trick arrows (fire, ice or poison for 20 s) replace Vanish, and after three of them (five until 2026-12-25, owner) the next use makes her Berserk until she falls or the stage ends. Berserk is one table for any character (`BERSERK.who`); since 2027-01-01 Falcon EX and Pixie have it too (next point). Its fire is small and beats round her body, by the owner's wish (2026-12-23). Since 2026-12-26 (owner) C shows the three arrows for 2 seconds and E goes on to the next; the one that is marked when the time is up is used. Since 2027-01-01 (owner) Berserk also gives another life, once each time: out of life she stands there at once with all of it, still berserk, and it is no knockout in Warzone. Her ultimate is then Echo hunt: reach, damage and charge of the normal one, but the first strike comes at 1.6 s instead of 0.7 s, and she is safe until the last.
- **An ability of their own for all 40 (owner 2026-12-26):** built in seven steps, [plan](ABILITIES_PLAN.md), which lists who is updated (15), who isn't yet (17) and who needs no update (8). The numbers of finished kits stand in `game/src/kits.js` and go before any older ones in this document. Step 1: Wolf Form and Vampire Form 8 s with +3 instead of 10 s with +5, Time Field 6 s instead of 10 s, the Chronomancer's held attack 1, 2 and 3 s instead of 2, 4 and 6 s. In Warzone an ability holds a player 2 s at most. Perks wait 58 s, 2 s less than an ability. Step 2: the spirit wolf stays 20 s instead of the whole stage and can be ridden for 6 s, Falcon Dive goes to three places the player chooses, Titan Form belongs to the Mecha Tyrant alone, and the Cyborg has Magnet Core. Step 3: the shield and the taunt belong to the Guardian alone, the Soul Forger has Reforge; the Exorcist's Holy Circle (60 s wait instead of 90), the Plague Doctor's Bad Blood, the Ash Shaman's Rise from the Ash and the Cyber Priest's Save Point replace their old abilities, and the Cyber Priest shoots from afar. The Exorcist's red held attack is a golden bell with a round reach of 185 units, not the golden cross of the owner's list, because the owner asked for a bell sign while it was built.
- **Annoyed enemies (2026-12-17):** an enemy that is hit looks for whoever hit it and only calms down after 10 s with nobody in sight, so hitting from cover no longer makes it forget you at once.
- **Quest keys (2026-12-02):** J follows the next side quest, and K opens the quests panel.
- **Buildings lit by their own flames (2027-01-02, owner request):** in Voxel only flames and candles light the castles, the watchtowers and the barracks, so there are dim corners between them, indoors by day too. Outdoors the sun still lights the walls by day. Before, an even light filled the rooms.
- **Auras of real fire (2027-01-02, owner request):** in Voxel the ring of flames at the feet is a glow of real fire that stands only behind the body: to the knee, and round the whole body during an ultimate. Since 2026-12-24 nothing of an aura stood higher than the ankles, because it hid what the player aimed at; behind the body it doesn't.
- **Relax mode (2026-12-20, owner request):** a mode with no fighting at all, outside the co-op design above: stage 1 at night with no castle, villagers, minions, monsters or boss. You ride a bike to find a friend, and the two of you fly the bike together. The owner wants a quiet place to "chill out, relax, and think about how far you've come". It is single player only and never saves. The boy, the girl and the bike are the owner's own models with their own clips (2026-12-20); the bike starts close by, and a map shows it (and the friend after 30 minutes of looking), so the mode stays calm rather than a search. Changed on the owner's request (2026-12-22): it uses Stage 1's fixed map with the watchtower, the bike and flying are 70% slower, every walk starts heavy and gets easy, and holding Space for 10 seconds gives a top speed with a wobble. The friend has no controls and reacts to what happens. Calling them is on Q, because F is the flashlight.
- **Character kits:** 16 characters have their own basic attack, three-colour quick attack (blue, green, red after 1.2, 2 and 4 seconds of holding; 3 and 6 seconds until 2026-12-07, when the owner asked for every hold to be 2 seconds shorter, and blue stays at a full charge because it cannot go 2 seconds lower) and ability, beyond the shared kit in section 7. "+1" on an attack, ability or speed means +50%; no ability takes anyone past +5 speed, running included (owner 2026-12-25); colour values are multipliers. Every hero whose own weapon shoots gets +1 shots that push back and Rapid fire (+2 attack speed after 2 seconds of steady fire). The Sage (2026-11-30, owner request) has white spells (+1) with Rapid fire that also doubles the push, a blue, green or red beam (×3, ×4, ×6; red slows nearby enemies), and Raise Dead instead of Arcane Bind: for 15 seconds (8 until 2026-12-01; the owner found it too short) fallen enemies rise as the Sage's minions and fight the rest. The marksman ability Arcane Bind is gone from the Sage; the Mad Scientist and Ice Archmage keep the same kind. The Gunslinger (2026-12-01, owner request) replaces the Shadow (a striker with a knife and Vanish): a marksman with a sawed-off shotgun whose held attack is a combo of three blasts (×2, ×2, ×3, colour values read as multipliers) instead of a charged quick attack, with the gun push back and Rapid fire, and Dual Guns for 8 seconds (+3 speed, both guns fire at once and turn round him through 360 degrees, a purple aura; finisher Bullet Storm). The Shadow's Vanish is no longer on any hero. The Beastmaster (2026-12-07, owner request) attacks with a straight spear thrust (35% longer, narrow), his held attack is Spear Flurry (3, 5 or 7 quick thrusts fanned wider by colour, each colour harder), and his ability is Spirit Wolf instead of Stalk and Pounce: one press calls a ghost blue wolf that rises with a howl and fights beside him for the rest of the stage. It has twice his life and +5 attack (its own base is 30% of his hit, so a hit lands about as hard as his), charges at enemies, and bites the strong ones (bosses, villains, strong minions, elites and rival characters). He is +2 faster while it is out. The cooldown starts only when the wolf or he falls; at the end of a stage the wolf leaves and the ability is ready again. Pressing again while it is out does nothing. The wolf's kills count for him.
- **Tanks:** the Guardian and the Soul Forger can soak damage for nearby allies with a shield worth half their life plus a quarter per extra party member, and taunt enemies for 6 seconds.
- **AI teammates:** single play can bring 1 to 3 AI teammates, one level below the player. Each counts as 0.15 of a player for party scaling (section 6; a full player until 2026-12-22, which made every companion a burden, because they fight less well than a person), and not at all for puzzles that need real teammates, which keep their solo rules. One that falls gets up by itself after 8 seconds.
- **Party:** a party panel shows everyone's level, life and status, with Teleport to a teammate (60 s cooldown). Gold drops grow with party size (×1.5, ×2, ×2.5; an AI teammate counts as 0.15 of a player).
- **Enemies:** every enemy is 25% stronger, there are 25% more, and they arrive 25% faster than the tables above, so the larger maps stay busy.
- **Boss fights:** the arena no longer fences players in, because its edge could trap them in walls. Respawns always land in the open, and an Unstuck button exists.
- **Stage 5 toxin:** gentler than first built (it builds at 0.5% a second and full toxin never takes you below 20% life), with clean springs on the map.
- **Music:** "For the King" greets every new stage softly for its first 10 seconds, with the bird ambience at half, then the usual stage sound returns (2026-11-29, it was too loud looping on even stages). The boss "not defeated yet" track plays in 10 second bursts, and the victory music plays for 8 seconds after a boss kill and fades away.
- **E to talk and lock on, Z to heal (2026-11-30):** E talks to quest givers and villagers (each hero has their own lines and three conversations with choices), thinks aloud when nobody is near, or locks onto the nearest enemy so every attack aims at it (E again unlocks). Heal moved to Z.
- **Stamina and running (2026-11-30):** a stamina bar sits beside life and mana. Shift runs instead of costing mana: a normal run (×1.4), then a medium run after 1.2 s (×1.65) and a fast run after 2.6 s (×1.9), each draining more stamina. A dodge is always allowed and takes 12 stamina. Stamina returns after 0.6 s of rest at 8 + 0.6 per level a second, and the haven shop sells a Stamina Tonic (key 4) that refills it. Everyone walks 10% faster than before. Speed boosts from abilities and the Fast Pill multiply on top.
- **Speed (2026-12-25, owner request):** every character walks at their own speed, tanks clearly slower (132 to 141) and scouts fastest (185 to 209), 169 on average. It is the fourth number in `VITALS` and does not grow with the level; Agility, Footwork and gear add to it. In Warzone tanks get 45% more life and 10% more speed, other close fighters 25% and 18%, so a tank is slower than any marksman there too.
- **Life, mana and stamina (2026-12-05, owner request):** every character has their own share of all three, and all three grow with every level. `VITAL` in `game.js` is the shared amount (life 94 + 20 a level, mana 62 + 6, stamina 95 + 5) and `VITALS` is each character's share of it in percent; the role and the passive come on top. Level 1 to level 20: the Soul Forger has 188 to 814 life, the Sage 103 to 445 life but 102 to 273 mana, the Chrono Thief 128 to 250 stamina. Before, the shared amounts were life 95 + 18 a level and mana 60 + 4, and everyone had 100 stamina at every level. The shares average about 100 on each side, so heroes and villains stay even, and enemy blows are measured against the same amount, so the number of hits it takes to go down on each stage stays as it was designed (`WEAK_HITS_TO_DOWN`). The character menu shows the numbers at level 1 and what a level adds.
- **Treasure chests and the secret gun (2026-12-08, owner request):** chests are a stage feature, not a boss or elite drop as the pickups above. Their prizes are the owner's own list, and their buffs differ from the planned pickups (Iron Skin Tonic is 25% for 30 s, where the pickup Iron Skin was 40% for 12 s), because the owner wrote those numbers. The owner wrote "+6 / flat +5.0 attacks per second" for the gun; it fires 10 rounds a second, a flat 5 more than a standard gun's 5, and other haste does not change it, so its burn and sound stay readable. It is never saved: it is a find for one run. The owner first wrote 1/30 or 1/100 for the stash and then settled on 1/100.
- **Voxel follow camera (2026-12-08, owner request):** in the voxel view the camera follows the hero in perspective and changes height and distance with the place (forest, open ground, haven, fights, bosses, talk), with fog, depth of field and a short fly-in at each stage start ([VOXEL_CAMERA_PLAN.md](VOXEL_CAMERA_PLAN.md)). The old fixed isometric view stays as a setting, and "Camera motion: Reduced" keeps one steady view with no shake roll, fly-in or body sway. The light voxel view for phones stays isometric for speed. It is drawing only and changes no rule.
- **Desktop Hybrid rays (2026-12-09, owner request):** the **Voxel: Enhanced** setting (Voxel: Standard / Enhanced in Settings) keeps the Voxel scene but uses depth-buffer ray marching for contact occlusion, directional shadows and short water reflections. It is a screen-space hybrid, not path tracing; it is unavailable on coarse-pointer devices. The owner asked for a toggle rather than a fourth Graphics choice, and for the game not to remove it by itself, so the speed check only shows a tip. Since 2026-12-10 (owner request) Enhanced has a Quality setting: Low (sharper shadows, sky shade, sun rim, water glint), Medium (+ contact shade, water reflections, wet streets), High (+ more lights, bounce light, detail shadows, light shadows) and Max (+ light beams, full resolution, the largest shadow map), with a switch per effect for fine tuning (Custom). Presets are ordered by cost on the GPU, cheapest first, so a laptop can drop a level instead of losing the look. It is drawing only and needs measuring on the owner's MacBook Air before a default is chosen.
- **Fixed stage maps (2026-12-22, owner request):** each of the ten stages has one map, laid out differently from the others, where it used to be random on every load. It is easier on the browser and lets players learn a place. Enemies, chests, villagers and the choice of side quests stay random, so a stage still plays differently each time.
- **Animals, swimming, fences and hills (2026-12-22, owner requests):** nine kinds of animals live on the stage maps and can be hunted for food, which gives a tenth of full life and 40 stamina. Deep water is swum at 80% of walking speed without sprinting. Straight fences stop players until they jump or knock a panel down, so a chase has something to use; enemies crash through them. Two or three hills on every stage hold people or a small band. Story maps, Swarm and Relax mode have no animals. The owner can change the animals' colours, sizes and looks in a 3D editor (2026-12-23); that never changes their health, speed or food. A dog that sits or a rabbit that looks out is drawing only: for the rules it stands.
- **Each stage's own land (2026-12-22, from the look sheet, Z-231):** the hills players can climb have a form for each stage (steep, round barrows, bumpy, terraces, gentle, long and low, two cliffs), about 45 to 160 high. They still count as flat ground in the rules: height changes neither speed nor damage. The shape of the walls and the roll of the ground are drawing only. The lava in The Last Night's cracks is only a picture and does no harm.
- **Two towers and a back door (2026-12-22, owner request):** each castle has a tower entered from its hall and a back door; a second tower stands alone in a far corner. This replaces the single tower near the map's middle in the points below.
- **First person (2026-12-22, owner request):** a fifth view on V, with the rules of third person. In the voxel castle and barracks, glowing names over the icons replace the line of text about shop, training and travel.
- **Climbing, falls and the barracks (2026-12-22, owner request):** the watchtower's ladder is climbed by hand and players may jump off, at the price of up to half their life. A bow is on top on half of the visits, with no message, so that finding it is a surprise. Anyone who takes it holds and draws it as June does hers: left hand on the wood, right hand on the string (owner, 2026-12-23). A small barracks near the map's middle is a second safe place, so rest and shopping don't need the walk to the castle. The quest path is only on the small map, which leaves the world clear.
- **Sleep, the barracks door, lamp posts and fires (2026-12-22, owner request):** sleeping moves the clock 4 hours, where it used to go on to the morning, so a rest at dusk can end at night. Online, time moves once everybody has slept. The barracks door can be shut, which keeps everyone out until somebody opens it. Lamp posts and open fires are different on every stage. They light and dress the place but stop nobody.
- **New castles and a tower of its own (2026-12-22, owner request):** one large hall (620 × 500) without posts under a steep roof, a stone and oak one for heroes and one inside a beast's ribs for villains. It replaces the looks and sizes in the three castle and watchtower points below. The watchtower left the castle and stands near the map's middle, in another place on each stage; its rules are the same.
- **Weather belongs to the world (2026-12-22, owner request):** in the 3D views rain, snow and fireflies stay where they are as the camera turns. None gets into the castle or the cave, which are safe, quiet places. It is still only seen and heard, and changes no rule.
- **Castle looks (2026-12-11, owner request):** both castles follow the owner's pictures: Haven Castle a warm sandstone castle of round towers with tall slate cones, roofed buildings and a high round keep; Dread Keep a grey gothic keep of needle spires, pinnacles and a stepped central tower. Only the look changed: the walls, gate, hall and stations are the same.
- **The haven is a castle (2026-12-10, owner request):** heroes rest in Haven Castle and villains in Dread Keep, twice the old house's size (420 × 340) so four players fit inside. The rooms and stations are the same; only the look differs by side.
- **Watchtower (2026-12-13, owner request):** a ladder in the hall of both castles leads to an open-air tower, the tallest part of the building and inside its border. It works in every view. It is a lookout, not a fortress: nothing can hurt you on top, but enemies you hit from there run about 1,000 units away for 6 seconds, close-range powers don't reach the ground, and in the Swarm it is shut during a wave. Every distance in the rules counts the height.
- **Solid bodies (2026-12-10, owner request):** players, enemies, bosses and villagers no longer pass through each other; they push apart, bosses don't move. Dodges, jumps, rides and grabs still pass through, so escaping a crowd stays possible.
- **The screen while you play (2026-12-23, owner requests):** nearly clear, with your round portrait at the top left, the map at the top right and round icons at the bottom right; names and the quest list are in the menu. The first version was very small and showed no keys. The owner asked for a portrait nearly as large as the map, larger icons, and the key to press above each one, so players needn't open the menu to learn them. Phones have no keys to show. This replaces the sizes in the next point.
- **HUD and minimap (2026-12-10, owner request):** the HUD is 30% smaller on computers (touch keeps its size). The minimap shows raised walls and nearby chests glowing; hidden chests show only when close, so they stay a find.
- **Large map and pins (2026-12-23, owner request):** the small map opens to the whole stage with a legend. Each player has one pin, which the party shares, so a group can agree on a place without typing. The large map shows only what the small one does: enemies and chests near you. The castle's own tower counts as inside the castle, so nobody is attacked there.
- **Quest list (2026-12-08, owner request):** the stage goal and open side quests are listed on the left under the party panel. Clicking one follows it (the lit path, arrow and light go there), and following can be turned off for everything.
- **The uphill jump (Z-354 step 4, 2027-01-01, owner request):** running up a hill and jumping goes up to a quarter higher and a third farther, by slope and by run. Running uphill itself is not slower. The extra height opens no new ways.
- **Low land can be crossed (Z-355, 2027-01-01, owner request):** solid land about as high as a character (one tile deep, 30 to 45 high) is passed with a jump, or by sliding above it when the jump is too short. Nobody can stand on it. Anything higher blocks as before. Views without a jump push into it for 0.3 s. Enemies go round, so it is also a way to escape.
- **Stages 5, 9 and 10 have the natural land in their own themes (Z-354 step 7, 2027-01-02):** olive moss and giant mushrooms (5), thorn trees, pale stones and purple heath (9), sharp black rock, spires and ash (10). Drawing only. They keep their own skies. Stage 5's fall is a softer yellow-green than in the look sheet, as the landscape prompt asks. No new plant shines at night.
- **Stages 3, 4 and 8 have the natural land in their own themes (Z-354 step 6, 2027-01-02):** wet mud, willows and belts of sedge (3), split slate, lichen and dead trees (4), giant roots and blue-green moss (8). Drawing only. They keep their own skies, because a violet or green sky doesn't come from clean air; Stage 3's evening is teal. Stage 8 stays as dark as it was, and only lanterns count as light.
- **Stages 1, 6 and 7 have the natural land in their own themes (Z-354 step 5, 2027-01-01):** soft mossy hills with bare rock on the one cliff only (1), pale stone with ivy and cypresses (6), fallen leaves and maples (7). Drawing only. Relax is on Stage 1's map and has its new land too since 2027-01-02, on the owner's word (until then it kept the old one).
- **A natural land, Stage 2 first (Z-354, 2027-01-01, owner request):** layered rock, scree, mixed woods and ground that changes with what grows on it. It is drawing only: paths, walls and where you can walk are unchanged, tall things stand only where nobody can walk, and Warzone arenas get only the ground colours. Flat cut faces are for rock only; ground and plants stay smooth. Its river, mist, far mountains and light from the sky (step 2) are drawing only too: water height, swimming and the brightness of day and night are unchanged. On every stage the sky glides for about five seconds after sleeping; the clock and the rules jump at once.
- **Hills, hollows and sunken water are drawing only (2026-12-08, owner request):** in the 3D views the open ground rises and dips gently (about a fifth of the land each way, never more than about a fifth of a cliff high) and ponds and rivers lie a fifth of a cliff below the ground, so bodies wade in them and hop in and out. The owner asked that this not change the layout, so the rules still treat the ground as flat: walls, water tiles, paths, speeds and the classic 2D view are as before, and online play is unaffected. Each stage also mixes 5 or 6 kinds of tree (20 kinds across the 10 stages) rather than one.
- **The map's water (2026-12-17, owner request, [GRAPHIC_UP_PLAN.md](GRAPHIC_UP_PLAN.md) Phases 3 and 4):** every stage map has one river, which starts in a pool under a waterfall at the top edge and runs out at the bottom edge. A cliff 23 tiles wide stands across its head; a ledge one tile wide runs behind the falling water to a cave (at least 78 tiles) that you can always reach without wading. At the bottom edge the river runs between rocks to the map's edge, and an invisible stop holds everyone a few tiles short of it. Stages 1, 4, 5, 7 and 9 have one bridge and Stages 2, 3, 6, 8 and 10 two, each three tiles wide from bank to bank, with a dry way from the castle to each bridge and on to the boss. The small ponds are gone: each map has 2 or 3 big lakes. These are rules, online too. Why: the owner asked for big water, a clear river from a waterfall to the end of the map, a cave behind the falls, fixed bridges and a locked end.
- **Music while exploring (2026-12-17 and 18, owner request):** at night the owner's "Reaching Mid-dream" plays once in full while you explore, then again after 50 s of quiet if it is still night; walking into the cave behind the waterfall plays "Bucket of Stardust" once, in full, and the music of that moment carries on after it. Boss music, the victory music and the new-stage song come first. This adds to the music plan in section 18; the day and night stage themes with layers are not made yet.
- **Modes:** Story mode is paused (greyed out) so work can focus on Quick Game.
- **Warzone (2026-12-23, owner request):** players fight each other in Capture the Flag, Team Deathmatch and Free for All, online only. The design above is co-op only; these modes have their own numbers (`VERSUS`): level 10 for everybody, limited damage in one blow, short stuns, and damage evened out between characters. Nothing carries over to a saved game.
- **Warzone, changed on 2026-12-24 (owner request):** arenas are about 15% wider, characters who fight close up have 25% more health and 18% more speed there, and a match starts in third person. In AI duels close fighters won only 37% of the knockouts against marksmen and casters; now it is 53%. The game does not say these numbers (owner 2026-12-24); the lobby writes each character's kind below them: Melee, Marksman, Spellcaster, Healer or Tank.
- **Warzone, changed on 2026-12-25 (owner requests):** arenas are 12% wider again (29% wider than at first), no hill stands in one and solid land in it is drawn low, because hills made the matches hard to play, and nights are a fifth as dark as in the story, so nobody needs the flashlight. All ten maps can still be chosen.
- **Warzone balance (2027-01-01, owner request):** in matches only, the Void Field holds 2 seconds (5 elsewhere), the Inventor's Cyborg stays 6 seconds (10 elsewhere), and some characters have up to a quarter more, or a sixth less, life. Hits are weighed for each character as before, with new numbers.
- **Announcer in Warzone (2026-12-25, owner request):** "enemy down" for an opponent, "friend down" for your own side, and your own knockouts are counted: first blood, two to four within 12 seconds of each other, and from five on without falling. The combo of the other modes (6 seconds, minions) does not count there. In a Free for All only your own knockouts are told, or it would never be quiet.
- **Weapons and voices (2026-12-25):** in Voxel heroes, villains, minions and villagers hold the owner's own weapon models; seven whose drawing says more (the Vigilante's grappling hook, for one) keep theirs. June and the watchtower have the new Longbow. Everybody has their weapon's own sounds and speaks in a made-up language, while the letters of the talk box appear; animals don't. Looks and sounds only: damage, reach, speed and timing are as before. Classic 2D and Pixel 3D keep their drawn weapons.
- **Title and modes (2026-12-24, owner request):** a moving landscape of a stage instead of wallpapers.
- **Chat (2026-12-24, owner request):** two channels, team and all, in white letters without a box.
- **The 3D pieces (2026-12-24, owner request)** give a little the first time they are used on a visit to a stage: 5 to 29 gold for whoever opens them, or fruit that works like food (10% life). A stage has 33 to 73 gold and 1 to 7 fruit in all, about one Copper Pouch, so prices and quests keep their weight. In a room each piece gives once for everybody. Everything else only plays its movement. Relax mode, the Swarm and Warzone have no such gifts. In Warzone they stand only outside the arena, so they change no fight.
- **Graphics on a phone (2026-12-31, owner request):** the game suggests a style and quality that suit the phone and asks first. A player who says no keeps their own.
- **Touch view (2026-12-24, owner requests):** the lower left is the walking stick, in every graphics style. Seen from above, the left hand also aims: the sight stands ahead of you the way you last walked, and an attack or ability goes to an enemy near that way. The right hand on the picture does nothing there since 2026-12-31 (owner request: the character stays in the middle); before, it slid the view. In third and first person a finger on the picture looks and aims, as the mouse does on a computer. An earlier version of the same day aimed with the finger from above, too; the owner found the target should follow the movement.
- **First person and the bicycle (2026-12-24, owner requests):** the keys move you and the cursor only looks, and forward is where you look, in Relax mode too. On the bicycle the view returns to the front softly after a moment. From above and in the cinematic view the cursor steers nothing: only the keys or the stick do.
- **The flashlight (2026-12-24, owner request)** works in Classic 2D, Pixel 3D and Voxel, in every view, and in Relax mode. It is light only: enemies don't notice it. It does not open the dark of a last boss's "lights out" in the flat views, because finding the light is that attack's point.
- **Berserk for Falcon EX and Pixie (2027-01-01, owner request):** after three uses of their Ability the next press starts it, until they fall or the stage ends; for Pixie only a successful copy counts in Warzone, and since 2027-01-02 every use in quick game (owner: there her ability is not about copying). Falcon EX gets +2 attack speed and +1 speed, Pixie +2 and +2, both one other life in each Berserk. Movement still stops at +5. Their ultimates are Storm at full power (first strike at 1.2 s) and Shattered dimension (1.8 s), with the reach, damage and charge of the normal ones. In Warzone it lasts 20 seconds for all three, June too, and then three uses count again (owner 2027-01-01): until they fall, June won 79% of matches between AI players, and with 20 seconds 67%. No hero's normal numbers were changed to make up for it.
- **Berserk for Ivy and Selene (2027-01-02, owner request):** after three uses of Laughing Gas or Void Field. Ivy gets +2 attack speed and +2 speed, Selene +2 and +1, both one other life. Toxic Tide hits only ahead of Ivy (140 degrees, 720 far), and its poison stays 4 seconds, as strong as a pool of her red attack. Sudden Death hits all round her, 720 far. Both last 3.6 s and do the damage of the normal ultimate. In Warzone it lasts 20 seconds, as for the other three, and both reach 320 there. Nothing else of their skills changes but the colours. In Berserk Laughing Gas lasts 9 seconds instead of 6 and Void Field 7.5 instead of 5, outside Warzone only, because the owner keeps their strength there as measured.
- **Berserk for Ember (2027-01-02, owner request):** after three uses of Meteor Storm, in quick game and in Warzone (there for 20 seconds, with the normal number of stones, and Blue Hour reaches 320 as every ultimate there). +2 attack speed, +1 speed, one other life, and half as many stones again (9 to 18). All her fire is blue, in looks only. Blue Hour hits everybody within 720, as Inferno does, but once, after 2.5 seconds, with the damage of Inferno's three strikes; the floor lights up a second before.
- **Clay mode and explore mode (2027-01-01, owner request):** C1, C2 and C3 are clay in Relax mode, and only they: the land stays as it is. From the bench a player can play Falcon EX or Pixie in clay, or let the two play their scenes. There is no health and no fighting there: a clay dummy stands in for an enemy, and nothing is saved. Ten quick taps of C start berserk for both. Since Z-350 both change only on the ground, they steer by the cursor, and Pixie's doors are placed in slow motion (owner 2027-01-01). Since 2027-01-02 C is a mode of its own: she sets an exit and an entrance with the cursor, cannot attack meanwhile, and no door opens by itself; on foot both move with C1's weight (owner). June isn't part of it, on the owner's word.
- **Pixel 3D's light (2026-12-24, owner request):** brighter and clearer than Voxel on purpose. Its small set of colours turned dim greens into purple and brown. The Midnight Warrens stay darker than other stages, but you can make out the ground.
- **Perks (2026-12-26, owner requests):** not in the first design. Everybody brings one of ten perks, chosen before the game (quick mode's champion screen, Warzone's lobby), never found in the stage. One of each in a party or on a side; in Warzone rivals learn of it at its first use. G uses it (P until 2027-01-01, owner), again and again; the wait is the Ability's less 2 seconds. How perks meet is one table, `PERK_RULES` in `game/src/perks.js`: ice, then shield, then turtle, and the beam goes through the shield. None in Relax mode, and AI teammates in the story have none; AI players in Warzone take what is left. All ten are built: a healing ground, a jump to the side, a key against stuns, a star that stuns, a shield, +5 speed, +5 attack speed, a beam, a guard that halves harm, and ice that stops everything and holds its own player.
- **Large bosses (2026-12-26, owner requests):** every stage boss is three times as large as designed in section 10, the Spore Brute 3.5 times and the Nameless King 5 times, in every graphics style. Their life, damage and attacks stay as they were; reaches are counted from the edge of the body, their grounds are larger, and nothing stands in them. The King hardly walks. The view steps back beside them.
- **Idle acts (2026-12-25, owner request)** start after two minutes in every style and view, not only in third person. On a bench in Relax mode the camera goes up to the sky after two quiet minutes, once each time you sit down.
- **The names of the ultimates (2026-12-25, owner's recordings)** are spoken by each hero and villain, for everybody in the room.
- **Buildings and hills in the flat styles (2026-12-25, owner requests):** Classic 2D and Pixel 3D show the same castle, barracks and watchtowers as Voxel, and they work the same way. Hills are shaded ground there; heroes on them are not drawn higher, so that aiming stays exact.
- **The start of a game (2026-12-24, owner request):** 5, 4, 3, 2, 1, "Game on!" before every game but Relax mode. Nobody moves or is hurt until it ends.
- **The weapon (2026-12-24, owner request):** R puts it away and draws it. It is a look only: an attack, the shield or an ability draws it without delay. The shop key moved to O for it.
- **Flashlights (2026-12-24, owner request):** everybody in a party sees everybody's light.
- **The round picture (2026-12-24, owner request)** opens Skills. Not in a Warzone match, where nobody trains, and not in Relax mode.
- **Heavy things block the way (2026-12-24, owner request):** on the ten stage maps nobody walks through tree trunks, big rocks, logs, lamp posts, open fires, ruins or heavy furniture. Enemies and AI teammates walk round them, a high jump goes over low ones, and bosses and very big enemies are not stopped. Shots still pass, so nobody can hide behind a tree from marksmen. Bushes, grass, seats and beds let everybody through.
- **The ultimate (2026-12-24, owner request)** strikes villains, minions and bosses only. People, animals and friends are spared.
- **Mirror Jester (2026-12-23, owner request):** everything Mirror Jester does hits +2, the held attack is a fan of mirror shards that come back, and the Ability copies another player's Ability for one use. Playing alone it copies enemy villains, so the Ability still has something to copy.

## 21. The Swarm

An endless mode on any stage map the character has reached, alone or in a room. The stage keeps its rule, such as the Fen's water or the Thicket's cover.

- **Waves:** wave n sends 8 + 4n enemies, scaled by party size. At most 50 are alive at once; from wave 6 enemies gain life and damage instead of only numbers. Stalkers, Lurkers and rival heroes or villains join from waves 3 and 4.
- **Bosses:** every fifth wave a boss joins with half the usual enemies, rotating the Crystal Scurrier, Gloom Eye and Banshee Phantasm.
- **Breaks:** 15 seconds between waves. Downed players are revived, everyone heals 30% and gets a potion, Hope refills, and the safehouse shop is open. During a wave the safehouse gives no shelter or healing.
- **The end:** a wipe, or a solo death after Second Wind, ends the run. The best wave is kept and a new run starts.
- **Rewards:** nothing earned in the Swarm carries back to the story character.

## 20. Questions for Z

1. Keep the "protect or terrorize NPCs" difference between sides?
2. Keep Hope and wipes, or use something softer?
3. Is level sync acceptable, or should high-level players keep their full power?
4. Which voice or actors replace the macOS voice lines?
5. Does gear return later, or is the game skill-and-training only?
