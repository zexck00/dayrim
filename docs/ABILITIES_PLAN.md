# The 40 abilities: plan

Status: **steps 1 to 6 of 7 are built** (step 6 on 2026-12-31: Prodigy, Blood Reaper, Chrono Thief, Soul Stealer; step 5 on 2026-12-31: Gravity Mage, Gravity Weaver, Voidwalker, Ice Archmage, Demon Knight; step 4 on 2026-12-31: Illusionist, Deep Siren, Toxin Alchemist, Puppeteer, Mad Scientist; steps 1 to 3 on 2026-12-26: Detective, Shadow Monarch, Chronomancer, Sage, Ranger; then Beastmaster, Falcon EX, Necromancer, Mecha Tyrant, Cyborg; then Exorcist, Plague Doctor, Ash Shaman, Cyber Priest, Soul Forger). The owner changed one thing during step 3: the Exorcist's golden cross is a golden bell. After step 6 the owner changed another: the Chrono Thief stops time like the Chronomancer, with a longer wait and a longer cast. None of it is played yet. The owner accepted all 15 suggestions on 2026-12-26 ("OK to all, build it"). Each next step waits for the owner's OK. The numbers of finished kits are in `game/src/kits.js`. "How abilities work now" and the comparison below describe the game before step 1. Written 2026-12-26 from the owner's list `dayrim-40-abilities.md`. Task row: Z-329.

## Where all 40 stand (2026-12-26)

**29 updated, 3 not updated yet, 8 that need no update** (2026-12-31). Step 7 is next, after the owner's OK. Update this list with every step.

### Updated: 29

| Character | Side | Step | What they have now |
|---|---|---|---|
| Detective (Joe) | Hero | 1 | Wolf Form: 8 s and +3 (10 s and +5 before). Attack and held attack as they were |
| Ranger (June) | Hero | 1 | Trick Arrows: she chooses the arrow with E. Attack and held attack as they were |
| Sage (Agatha) | Hero | 1 | Raise Dead. Checked; everything was as in the list, so nothing changed |
| Chronomancer (Theo) | Hero | 1 | Time Field: 6 s (10 before). Held attack stops time for 1, 2, 3 s (2, 4, 6 before) |
| Beastmaster (Bjorn) | Hero | 2 | Spirit Wolf: stays 20 s, and he can ride it. Attack and held attack as they were |
| Falcon EX (Max) | Hero | 2 | Falcon Dive and Gale Burst by the rules from before 2026-12-26, on the owner's word (Z-344, built 2027-01-01) |
| Cyborg (Dax) | Hero | 2 | Magnet Core (new). New attack and held attack |
| Exorcist (Miriam) | Hero | 3 | Holy Circle (new). New attack and held attack, with the golden bell |
| Shadow Monarch (Damien) | Villain | 1 | Vampire Form: 8 s and +3 (10 s and +5 before). Attack and held attack as they were |
| Necromancer (Morgana) | Villain | 2 | Soul Swarm: a skull that kills flies on. New beam strengths; red gives life |
| Mecha Tyrant (Titus) | Villain | 2 | Titan Form: his alone, with the stomp and the red eye. New attack and held attack |
| Soul Forger (Ulric) | Villain | 3 | Reforge (new). Attack and held attack as they were |
| Plague Doctor (Mortimer) | Villain | 3 | Bad Blood (new). New attack and held attack |
| Ash Shaman (Kane) | Villain | 3 | Rise from the Ash (new). New attack and held attack |
| Cyber Priest (Enoch) | Villain | 3 | Save Point (new). New attack and held attack; he shoots now |
| Illusionist (Vivian) | Hero | 4 | Rabbit Trick (new). New attack and held attack |
| Deep Siren (Marina) | Villain | 4 | Lullaby (new). New attack and held attack |
| Toxin Alchemist (Ivy) | Villain | 4 | Laughing Gas (new). Flasks poison; held 2, 3 or 6 flasks |
| Puppeteer (Silas) | Villain | 4 | One String (new). New attack and held attack |
| Mad Scientist (Otto) | Villain | 4 | Living Battery (new). New attack and held attack |
| Voidwalker (Orion) | Hero | 5 | Two Doors (new). Attack and held attack as they were |
| Gravity Mage (Nova) | Hero | 5 | Zero Gravity (new). New attack and held attack |
| Demon Knight (Azrael) | Villain | 5 | Hell's Duel (new). The leap is his red held attack now |
| Gravity Weaver (Celeste) | Villain | 5 | Planet Clash (new). New attack and held attack |
| Ice Archmage (Boris) | Villain | 5 | Frozen Lake (new). New attack and held attack |
| Prodigy (Riley) | Hero | 6 | Three Strikes (new). New attack and held attack |
| Blood Reaper (Vlad) | Villain | 6 | Blood Price (new). New attack and held attack, which makes enemies bleed |
| Chrono Thief (Quinn) | Villain | 6 | Stolen Time (new; the owner's change of 2026-12-31, the list had Time Pickpocket): a time stop like Time Field, 11 m wide on each side, 6 s, cast 2 s, ready again after 90 s. New attack and held attack |
| Soul Stealer (Lilith) | Villain | 6 | Soul Lantern (new). New attack and held attack |

### Not updated yet: 3

They still have their old attack, held attack and ability.

| Character | Side | Step | Ability in the game now | Ability in the owner's list |
|---|---|---|---|---|
| Phantom (Wren) | Hero | 7 | Phase Run | Possession |
| Druid (Willow) | Hero | 7 | Thorn Field | Great Tree |
| Swarm Queen (Beatrix) | Villain | 7 | Swarm Mark | Body of Bees |

### No update needed: 8

They were in the game as the owner's list has them ("check only").

| Character | Side | Ability |
|---|---|---|
| Vigilante (Cole) | Hero | Lasso |
| Inventor (Felix) | Hero | Cyborg Ally (his Cyborg uses Magnet Core since step 2) |
| Guardian (Garrick) | Hero | Aegis (the shield and the taunt are his alone since step 3) |
| Firefighter (Hank) | Hero | Fire Truck |
| Gunslinger (Wyatt) | Hero | Dual Guns |
| Pyromancer (Ember) | Hero | Meteor Storm |
| Void Empress (Selene) | Villain | Void Field |
| Mirror Jester (Pixie) | Villain | Mirror Copy (she copies the new abilities) |

## How abilities work now

- **C** starts the ability (`doAbility`). Aimed ones wait for a click; the ones that change you start at once, and C again is the finisher (`doUse`, `ABILITY_FIRE`). On a phone the Ability button does both.
- **The wait** is 60 seconds (`SPECIAL_CD`), shorter with levels and a party chain. Three wait 90: Exorcist, Plague Doctor and Cyber Priest. The Beastmaster's starts when his wolf is gone.
- **Strength:** a one-time ability blow is 10 normal hits (`ABILITY_BASIC_X`).
- **Bosses** are never thrown, pulled or frozen. A stun on them lasts 30% as long, a time stop half.
- **Warzone:** a stun lasts 45% as long, 1 second at most, and then nothing can hold that player for 3 seconds (`VERSUS`).
- **Online** the server runs the same rules file. The abilities' states are on the player and go to everybody.
- **Mirror Jester:** copies a player's ability, or one of the three enemy villains' with their own moves (Necromancer, Void Empress, Toxin Alchemist). One use, kept 20 seconds.
- **The Inventor's Cyborg** is a computer teammate for 10 seconds that uses the Cyborg's own ability.
- **Computer players:** AI teammates, the Inventor's Cyborg and Warzone's computer players use abilities. Enemies in the stages do not; the three villains above have three moves of their own.

## Comparison

"Hits" are normal hits of the same character. Measured with `basicHit` on three standing enemies, level 10, view from above, 2026-12-26.

### Check only: all eight match

| Character | Small extras in the game, left as they are |
|---|---|
| Vigilante | none |
| Inventor | His Cyborg uses Titan Form today, and would use Magnet Core once the Cyborg has it |
| Guardian | Bulwark Wave also stuns for 0.4 s |
| Firefighter | The truck also gives +3 speed |
| Gunslinger | Holding gives slower, heavier blasts (his request of 2026-12-16) |
| Pyromancer | 6 meteors, one more for every two levels, 12 at most |
| Void Empress | Her normal attack also has +2 damage. One strike for each level, 3 to 12 |
| Mirror Jester | none |

### The other 32

| Character | Same already | Only new numbers | New |
|---|---|---|---|
| Sage | Everything | | |
| Detective | Normal, held, pounce | Wolf: 10 s to 8 s, +5 to +3 | |
| Shadow Monarch | Normal, held | Vampire: 10 s to 8 s, +5 to +3 | |
| Chronomancer | Normal | Held: 2, 4, 6 s to 1, 2, 3 s. Field: 10 s to 6 s | |
| Ranger | Normal, held, the arrows, Berserk after three | | Choosing with E within 2 s, fire if nothing is pressed |
| Beastmaster | Normal, held | Wolf: the whole stage to 20 s | Riding the wolf |
| Falcon EX | Everything, by the owner's word of 2026-12-31 (Z-344) | | |
| Necromancer | Normal, 3% life for a kill | Beam strengths | Red gives life; skulls that fly on |
| Mecha Tyrant | | Titan: +1 to +3 attack | Rocket fists, stomp while holding, the red eye |
| Voidwalker | Normal, held | | Two Doors |
| Soul Forger | Normal, held | | Reforge |
| Toxin Alchemist | | Held: 3, 3, 3 flasks to 2, 3, 6 | Poison on normal hits, Laughing Gas |
| Demon Knight | The leap, which moves to red | | Burning, blue, green, Hell's Duel |
| Prodigy, Phantom, Exorcist, Gravity Mage, Druid, Cyborg, Illusionist, Blood Reaper, Soul Stealer, Puppeteer, Plague Doctor, Mad Scientist, Gravity Weaver, Chrono Thief, Swarm Queen, Ice Archmage, Deep Siren, Ash Shaman, Cyber Priest | | | Extras on the normal attack, held attack and ability |

## How strong "+N" is

| | Now | "+1 is 50% more" of one hit |
|---|---|---|
| Red held attack, most characters | 14 to 20 hits | +5 to +9 would be 3.5 to 5.5 hits |
| Firefighter's red, +10 | 41 hits | 6 hits |
| Vigilante's red, +7 | 21 hits | 4.5 hits |
| One-time ability blow | 10 hits | +8 would be 5 hits, +10 would be 6 |

The finished kits read a held "+N" as N times the charged blow. Suggested: the same for the new held attacks; "+N" on one-time ability blows is N hits, so +10 is today's 10; everything else is 50% for each +1.

## Suggested sizes

One metre is 40 units. For comparison: a sword reaches 1.8 m, Time Field 8 m around the Chronomancer, Void Field 5.75 m around a spot up to 11.5 m away.

| Ability | Reach | Width |
|---|---|---|
| Falcon Dive | 13 m, locked onto an enemy | 2.6 m around each dive |
| Soul Swarm | 14 m | |
| Titan Form | | Stomp 5.5 m around, red line 14 m long and 2 m wide |
| Magnet Core | | Pulls from 7 m around |
| Holy Circle | | 4 m around |
| Bad Blood | Friends within 10.5 m | Spray 8 m long, a quarter circle |
| Rise from the Ash | Friends within 10 m | Fire 3.5 m around |
| Save Point | The whole party, anywhere | |
| Reforge | | Touch within 1.5 m |
| Rabbit Trick | 9 m | A quarter circle ahead |
| Lullaby | | 8 m around |
| Laughing Gas | | 5.5 m around where she opened it |
| One String | 9 m | |
| Living Battery | 13 m | Lightning 4.5 m around, blast 4 m |
| Zero Gravity | 11.5 m | 6.5 m around |
| Planet Clash | 11.5 m each | A lane 3 m wide between them |
| Two Doors | 11.5 m each | Door 1.2 m wide |
| Frozen Lake | | 7 m around |
| Hell's Duel | Picks within 9 m | Ring 5 m around |
| Three Strikes | | Line 15 m long |
| Blood Price | Swing 4.2 m | Bursts within 9 m |
| Stolen Time | 11 m around her (Time Field: 8 m) | |
| Soul Lantern | 9 m | Raises a friend within 2 m |
| Great Tree | | 4.5 m around |
| Body of Bees | | 2 m around |
| Possession | 10.5 m | Burst 4 m around |

Unchanged: Wolf Form, Vampire Form, Raise Dead, Time Field, Trick Arrows, Spirit Wolf.

## Stand-ins until the owner's models come

- **Rabbit:** the white rabbit from the game's own animals (`three/beasts-land.js`), with a top hat.
- **Great Tree:** a tree from the nature set with block antlers and two eyes.
- **Bees:** about 30 of the insect set's bumblebee, 12 on phones.
- **Wolf and vampire:** the bodies that are in the game stay.

## Building order

The owner's seven steps, one at a time, each shown and approved before the next. All numbers in one table, with one line for each character.
