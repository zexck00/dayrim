# Dayrim sounds and voices

- **Sounds:** 391 sounds in 1,083 MP3 files (11 MB in all, about 158 KB for one weapon): every weapon on your list with its base six and its own sounds, the six surface hits, and hit and downed sounds for 8 minions, 8 stage enemies, 10 bosses and 5 body types.
- **Voices:** 78 gibberish voices in 1,620 clips, and a way to make them talk along with any written line.

**Nobody has listened to these yet.** They were made by code and checked by measuring only, so trust your ears over this page.

They are made from scratch, with no recordings and nothing copied from a game, film or sound library, so you can use them freely, also in a game you sell.

## How the files are named
- `<weapon>/<weapon>_<sound>_<1, 2 or 3>.mp3`, such as `pistol/pistol_shot_2.mp3`. Weapons and creatures, not characters, name the files.
- Three versions of each sound, with a slightly different pitch and texture, so repeats don't tire the ear. Repeating sounds and charges have one file and no number.
- `who-holds-what.json` says which character holds which weapon. When your characters change, change that file only. The Patriot is now Falcon EX there, as in your redraw plan. I gave the Cyborg the mecha fists, because your list only says "fists". Change `mecha_fists` to `fists` there if you want the plain ones.
- `sounds.json` lists every sound: `files`, `seconds`, `loudestAt` (seconds until the loudest moment, so a swing can meet its hit) and `loop` (where the repeating part starts and ends). `base` tells which sound is the draw, holster, attack, charge, charged release and hit of a weapon.

## Playing them in the browser
```js
const ctx = new AudioContext(), out = ctx.createGain(); out.gain.value = 0.7; out.connect(ctx.destination);   // 0.7 = your 70% volume
const list = await (await fetch('sounds/sounds.json')).json(), ready = {}; let playing = 0;
async function loadWeapon(w) {                       // call it when a character or stage needs this weapon
  for (const [id, s] of Object.entries(list[w].sounds))
    ready[w + '/' + id] = await Promise.all(s.files.map(async f => ctx.decodeAudioData(await (await fetch('sounds/' + f)).arrayBuffer())));
}
function play(w, id, { ally = false, hold = false } = {}) {
  id = list[w].base?.[id] ?? id;                    // play('pistol', 'attack') plays its shot
  const v = ready[w + '/' + id]; if (!v || playing >= 24) return;
  const n = ctx.createBufferSource(), g = ctx.createGain(), loop = list[w].sounds[id].loop;
  n.buffer = v[Math.floor(Math.random() * v.length)]; n.playbackRate.value = 0.97 + Math.random() * 0.06;
  if (hold && loop) { n.loop = true; [n.loopStart, n.loopEnd] = loop; }
  g.gain.value = ally ? 0.7 : 1; n.connect(g).connect(out); playing++; n.onended = () => playing--; n.start();
  return { stop: () => { g.gain.setTargetAtTime(0, ctx.currentTime, 0.02); n.stop(ctx.currentTime + 0.12); } };
}
// Holding an attack: const c = play('orb', 'charge', { hold: true });  on release: c.stop(); play('orb', 'charged_release');
```
- **Charges** rise for a little over a second, then hold for as long as the button is down (`hold: true`). Played without `hold` they fade out by themselves.
- **Repeating sounds** (hums, the roar, the flicker, the wind) need `hold: true` too.
- **Loudness** is already set between the sounds: shots and slams are loudest, swings sit under them, and handling noises and hums are quiet. One volume for all is enough.
- **Creatures**: `play('skeleton', 'hit')` and `play('skeleton', 'down')`.

## The voices (`voices/`)
78 gibberish voices with 1,620 clips (16 MB): every hero and villain, your boy and girl, 10 townsfolk, and every minion, stage enemy and boss. Animals and the Beastmaster's ghost wolf have none. The announcer keeps its own lines.

- Files are named by role: `voices/detective/detective_talk_1.mp3`. `who-speaks.json` says who has which voice and holds the names, so a renamed or new character only changes that file. Give a villager any of the townsfolk voices.
- `voices.json` lists every clip of every voice.
- Heroes, villains, boy and girl: `talk` x3, `question` x2, `exclaim` x2, `laugh` x2, `help`, `revive_me`, `go`, `wait`, `thanks`, `on_my_way`, `attack` x3, `ability` x2, `hurt` x3, `downed` x2.
- Townsfolk: `talk` x3, `question` x2, `exclaim` x2, `greeting` x2, `goodbye`, `laugh` x2, `hurt` x3.
- Minions and stage enemies: `talk` x3, `laugh` x2, `spot` x2, `attack` x3, `hurt` x3, `die` x2. Bosses also have `roar` x2 and `phase_change`.
- The six party calls use the same gibberish words for everybody, so players learn to know "Help" or "Wait" by ear.

### Talking along with written lines
Conversations are text of any length, so each voice also has 20 loose syllables (`<voice>_syllables.mp3`). `dayrim-voices.js` strings them together in time with a line, in any language. The same word always gets the same gibberish, a question goes up at the end and an exclamation is louder.
```js
const v = (await (await fetch('sounds/voices.json')).json()).detective;
const bank = await ctx.decodeAudioData(await (await fetch('sounds/' + v.syllables.file)).arrayBuffer());
const text = 'Have you seen my hat?';
const line = DayrimVoices.say(ctx, out, bank, v, text, { onLetter: n => box.textContent = text.slice(0, n) });   // letters appear as it speaks
// line.seconds = how long it takes; line.stop() when the player skips; options: speed, volume, onEnd
```

### Is it really gibberish?
- No made-up word matches a real word in English or Malay, checked by sound against 55,000 word forms, and no run of syllables sounds like any of the 127 rude ones I listed for the two. For the loose syllables, every possible run of two or three was checked.
- A speech recogniser for English also listened to all 786 spoken clips. It heard something rude in 12, and those got new words.
- There is no Malay recogniser here, so a Malay speaker's ear is worth having. Flag anything on the page.
- Well-known made-up words from other games and films are kept out, and no voice copies a real person.

### Who sounds like what
- **Heroes:** Joe, Detective (`detective`), low, gravelly and dry; Cole, Vigilante (`vigilante`), a rough whisper through cloth; Garrick, Guardian (`guardian`), firm and steady inside a closed helmet; June, Ranger (`ranger`), light, clear and quick; Felix, Inventor (`inventor`), excited, high and fast; Hank, Firefighter (`firefighter`), big, warm and loud; Wyatt, Gunslinger (`gunslinger`), a slow drawl through the nose; Riley, Prodigy (`prodigy`), young, bright and bouncy; Agatha, Sage (`sage`), an older woman, kind and a little shaky; Max, Falcon EX (`falcon_ex`), a hero over a helmet radio; Wren, Phantom (`phantom`), a pale, airy ghost; Ember, Pyromancer (`pyromancer`), raspy, hot and quick; Theo, Chronomancer (`chronomancer`), calm, with each word coming round again; Bjorn, Beastmaster (`beastmaster`), very deep and shaggy; Orion, Voidwalker (`voidwalker`), a hollow voice from far off; Miriam, Exorcist (`exorcist`), calm, almost chanting, in a chapel; Nova, Gravity Mage (`gravity_mage`), floating and soft; Willow, Druid (`druid`), gentle and singing, with leaves in it; Dax, Cyborg (`cyborg`), half man, half machine; Vivian, Illusionist (`illusionist`), a showwoman, up and down like a stage act.
- **Villains:** Morgana, Necromancer (`necromancer`), slow and chilling, in a crypt; Vlad, Blood Reaper (`blood_reaper`), a growl behind a metal jaw; Ivy, Toxin Alchemist (`toxin_alchemist`), sweet, sly and close to laughing; Lilith, Soul Stealer (`soul_stealer`), creeping, nearly all breath; Damien, Shadow Monarch (`shadow_monarch`), smooth and dark, with a second voice below; Silas, Puppeteer (`puppeteer`), a sing-song grin; Selene, Void Empress (`void_empress`), stately and doubled; Mortimer, Plague Doctor (`plague_doctor`), muffled in a long beak; Otto, Mad Scientist (`mad_scientist`), cracking, breathless and wild; Azrael, Demon Knight (`demon_knight`), two voices at once in a horned helmet; Celeste, Gravity Weaver (`gravity_weaver`), cool and wide as the night; Titus, Mecha Tyrant (`mecha_tyrant`), a huge machine giving orders; Quinn, Chrono Thief (`chrono_thief`), quick and hushed behind a scarf; Beatrix, Swarm Queen (`swarm_queen`), a queen with bees in her voice; Boris, Ice Archmage (`ice_archmage`), old, slow and frosty; Marina, Deep Siren (`deep_siren`), half singing, under water; Kane, Ash Shaman (`ash_shaman`), a hoarse chant behind bone; Ulric, Soul Forger (`soul_forger`), heavy as an anvil; Pixie, Mirror Jester (`mirror_jester`), skipping, giggling, with an echo that mocks; Enoch, Cyber Priest (`cyber_priest`), a machine choir on one note.
- **Relax mode:** The boy (`boy`), cheerful and curious; The girl (`girl`), lively and a little higher.
- **Townsfolk:** Old man (`old_man`), creaky and slow; Old woman (`old_woman`), thin, shaky and friendly; Man, deep (`man_deep`), solid and unhurried; Man, light (`man_light`), easy and talkative; Woman, warm (`woman_warm`), calm and motherly; Woman, bright (`woman_bright`), chatty and high; Village boy (`village_boy`), small and eager; Village girl (`village_girl`), small and shy; Shopkeeper (`shopkeeper`), round, jolly and always selling; Royal falconer (`royal_falconer`), crisp and proper.
- **Minions:** Skeleton (`skeleton`), hollow, with a clacking jaw; Bone Goliath (`bone_goliath`), a huge hollow skull; Voidling (`voidling`), tiny, warbling and quick; Void Goliath (`void_goliath`), a deep pit talking; Toxin Grunt (`toxin_grunt`), bubbling and stupid; Toxin Enforcer (`toxin_enforcer`), thick and bubbling inside a mask; Recruit (`recruit`), a young, nervous soldier; Veteran (`veteran`), a hoarse old soldier.
- **Stage enemies:** Stalker (`stalker`), a hissing whisper from cover; Lurker (`lurker`), wet, low and slow; Webber (`webber`), dry chittering speech; Bloater (`bloater`), round, fat and bubbling; Shieldbearer (`shieldbearer`), gruff behind a visor; Scrap Golem (`scrap_golem`), grinding scrap that learned to talk; Lightbreaker (`lightbreaker`), a dark rasp; Corruptor (`corruptor`), several sick voices together.
- **Bosses:** Crystal Scurrier (`crystal_scurrier`), glassy, fast chatter; Gloom Eye (`gloom_eye`), a slow, wobbling moan of words; Banshee Phantasm (`banshee_phantasm`), a wailing ghost; Chitin Horror (`chitin_horror`), buzzing plates; Spore Brute (`spore_brute`), the lowest voice of all, soft and rotten; Flesh Amalgam (`flesh_amalgam`), many mouths, never quite together; Rusted Ghoul (`rusted_ghoul`), a dead knight in rusty armour; Cyber Dread (`cyber_dread`), a broken machine, skipping; Void Weaver (`void_weaver`), an unearthly choir; Nameless King (`nameless_king`), royal, enormous and old.

## Every weapon and creature file
Lengths in seconds. "hold" is a charge, "repeats" is a loop.

- **Pistol** (`pistol/`): `draw` 0.2 s, `holster` 0.3 s, `cock` 0.2 s, `shot` 0.6 s (the attack), `shell_drop` 0.6 to 0.7 s, `reload` 0.9 s, `ricochet` 0.6 s, `empty_click` 0.1 s, `charge` 2.6 s (hold), `charged_release` 1.3 s, `hit` 0.2 s
- **Sawed-off shotgun** (`shotgun/`): `draw` 0.4 s, `holster` 0.4 to 0.5 s, `pump` 0.4 s, `blast` 1.0 s (the attack), `double_blast` 1.1 to 1.2 s, `shell_drop` 0.6 to 0.7 s, `reload` 1.0 s, `charge` 2.6 s (hold), `charged_release` 1.3 to 1.8 s, `hit` 0.3 s
- **Blaster** (`blaster/`): `draw` 0.4 s, `holster` 0.4 s, `power_up` 1.2 to 1.3 s, `zap_shot` 0.5 to 0.6 s (the attack), `charge` 2.6 s (hold), `charge_hum` 1.2 s (repeats), `charged_release` 1.6 to 1.7 s, `overheat` 1.0 s, `vent` 1.0 s, `hit` 0.3 s
- **Tommy gun** (`tommy_gun/`): `draw` 0.4 s, `holster` 0.4 s, `cock` 0.3 s, `shot` 0.6 s (the attack), `burst_fire` 1.3 to 1.4 s, `shell_rain` 1.1 to 1.2 s, `reload` 1.2 s, `charge` 2.6 s (hold), `charged_release` 1.8 to 1.9 s, `hit` 0.2 s
- **Hellfire heavy gun** (`hellfire/`): `draw` 0.7 to 0.9 s, `holster` 0.7 s, `spin_up` 1.4 s, `shot` 0.6 s (the attack), `flame_burst` 1.0 to 1.1 s, `roar_loop` 2.2 s (repeats), `spin_down` 1.7 s, `charge` 2.6 s (hold), `charged_release` 1.2 s, `hit` 0.5 s
- **Flash camera** (`flash_camera/`): `draw` 0.3 s, `holster` 0.3 to 0.4 s, `shutter` 0.2 s, `flash_pop` 0.7 s (the attack), `film_wind` 0.7 s, `charge` 2.8 s (hold), `charged_release` 1.5 to 1.6 s, `hit` 0.3 to 0.4 s
- **Longbow** (`longbow/`): `draw` 0.3 to 0.4 s, `holster` 0.4 s, `quiver_draw` 0.3 s, `string_pull` 0.7 s, `string_creak` 0.5 to 0.6 s, `charge` 2.6 s (hold), `release` 0.4 s (the attack), `charged_release` 1.5 to 1.6 s, `arrow_whoosh` 0.5 s, `arrow_impact` 0.3 s, `hit` 0.2 s
- **Gale gauntlets** (`gale_gauntlets/`): `draw` 0.6 s, `holster` 0.4 s, `wind_gust` 0.5 to 0.6 s (the attack), `wind_charge` 2.7 s (the charge, hold), `wind_blast` 0.8 s (the charged release), `whoosh_loop` 2.2 s (repeats), `hit` 0.3 s
- **Orb** (`orb/`): `draw` 0.9 to 1.0 s, `holster` 0.9 s, `hum_loop` 2.2 s (repeats), `cast` 1.1 s, `magic_bolt` 0.7 s (the attack), `charge_swell` 2.7 s (the charge, hold), `burst` 1.6 to 1.8 s (the charged release), `hit` 0.6 s, `fizzle` 0.7 s
- **Staff** (`staff/`): `draw` 0.8 to 1.0 s, `holster` 0.4 s, `tap` 0.5 to 0.6 s, `cast` 0.7 s (the attack), `charge_swell` 2.7 s (the charge, hold), `burst` 1.6 to 1.8 s (the charged release), `frost_crack` 0.7 s, `bone_rattle` 0.6 s, `hit` 0.5 to 0.6 s
- **Spell book** (`spell_book/`): `draw` 0.4 s, `holster` 0.4 s, `page_flip` 0.2 to 0.3 s, `book_open` 0.5 to 0.6 s, `book_slam` 0.6 to 0.7 s, `cast` 1.1 s (the attack), `rune_glow` 2.2 s (repeats), `charge` 2.7 s (hold), `charged_release` 1.8 to 1.9 s, `hit` 0.5 to 0.6 s
- **Potion flask** (`potion_flask/`): `draw` 0.5 to 0.6 s, `holster` 0.4 s, `cork_pop` 0.3 s, `slosh` 0.6 s, `throw` 0.4 to 0.5 s (the attack), `glass_shatter` 0.7 to 0.8 s, `acid_sizzle` 1.5 s, `charge` 2.6 s (hold), `charged_release` 1.2 to 1.3 s, `hit` 0.5 s
- **Cursed candle** (`cursed_candle/`): `draw` 0.6 s, `holster` 0.4 s, `flame_flicker` 3.2 s (repeats), `flame_whoosh` 0.7 s (the attack), `curse_whisper` 2.2 s, `snuff` 0.7 to 0.8 s, `charge` 2.7 s (hold), `charged_release` 1.0 to 1.1 s, `hit` 0.4 s
- **Trick cards** (`trick_cards/`): `draw` 0.2 s, `holster` 0.4 s, `shuffle` 1.0 s, `flick` 0.2 s, `card_throw` 0.4 s (the attack), `card_fan` 0.3 s, `charge` 2.6 s (hold), `card_burst` 1.6 to 1.7 s (the charged release), `hit` 0.2 s
- **Knife** (`knife/`): `unsheathe` 0.7 s (the draw), `sheathe` 0.3 s (the holster), `slash` 0.1 to 0.2 s (the attack), `stab` 0.2 s, `flick` 0.3 s, `charge` 2.6 s (hold), `charged_release` 1.3 to 1.5 s, `hit` 0.2 s
- **Dark blade** (`dark_blade/`): `unsheathe` 1.8 s (the draw), `sheathe` 0.5 to 0.6 s (the holster), `swing` 0.4 s (the attack), `slash` 0.3 s, `dark_ring` 2.6 to 2.8 s, `charge` 2.7 s (hold), `charged_release` 1.1 to 1.2 s, `hit` 0.3 s
- **Sword and shield** (`sword_shield/`): `unsheathe` 1.7 s (the draw), `holster` 0.8 to 0.9 s, `swing` 0.2 to 0.3 s (the attack), `shield_raise` 0.6 to 0.7 s, `shield_block` 0.6 to 0.7 s, `shield_bash` 0.5 s, `glow_hum` 2.2 s (repeats), `charge` 2.6 s (hold), `charged_release` 1.6 to 1.7 s, `hit` 0.2 to 0.3 s
- **Fire axe** (`fire_axe/`): `draw` 0.6 s, `holster` 0.5 s, `heavy_swing` 0.3 to 0.4 s (the attack), `chop` 0.3 s, `wood_split` 0.6 s, `metal_clang` 1.5 to 1.8 s, `charge` 2.6 s (hold), `charged_release` 1.2 s, `hit` 0.3 s
- **Reaper scythe** (`reaper_scythe/`): `draw` 1.8 s, `holster` 0.4 s, `wide_swing` 1.0 to 1.1 s (the attack), `blade_ring` 2.4 s, `soul_rip` 1.6 to 1.7 s, `charge` 2.7 s (hold), `charged_release` 1.6 to 1.8 s, `hit` 0.3 s
- **Cleaver** (`cleaver/`): `draw` 0.8 s, `holster` 0.3 s, `chop` 0.3 s (the attack), `meat_thud` 0.2 to 0.3 s (the hit), `charge` 2.6 s (hold), `charged_release` 1.4 to 1.5 s
- **Forge hammer** (`forge_hammer/`): `draw` 0.5 s, `holster` 0.6 s, `heavy_swing` 0.4 to 0.5 s (the attack), `anvil_clang` 2.1 to 2.2 s, `ground_slam` 0.8 to 0.9 s, `ember_burst` 0.7 to 0.8 s, `charge` 2.8 s (hold), `charged_release` 1.9 to 2.0 s, `hit` 0.3 s
- **Spear** (`spear/`): `draw` 0.6 to 0.8 s, `holster` 0.4 s, `thrust` 0.2 s (the attack), `spin` 0.5 to 0.6 s, `pierce` 0.3 s, `charge` 2.6 s (hold), `charged_release` 1.6 to 1.7 s, `hit` 0.2 s
- **Trident** (`trident/`): `draw` 1.4 to 1.5 s, `holster` 1.2 s, `thrust` 0.7 s (the attack), `spin` 0.6 s, `water_splash` 0.7 to 0.8 s, `pierce` 0.7 s, `charge` 2.6 s (hold), `charged_release` 1.1 to 1.2 s, `hit` 0.6 to 0.7 s
- **Baseball bat** (`baseball_bat/`): `draw` 0.4 s, `holster` 0.4 s, `swing` 0.3 s (the attack), `crack` 0.6 s, `home_run` 1.2 to 1.4 s, `charge` 2.6 s (hold), `charged_release` 1.5 to 1.7 s, `hit` 0.2 to 0.3 s
- **Crowbar** (`crowbar/`): `draw` 0.6 to 0.8 s, `holster` 0.5 s, `swing` 0.2 s (the attack), `metal_clang` 1.4 s, `pry` 0.7 s, `charge` 2.6 s (hold), `charged_release` 1.5 to 1.6 s, `hit` 0.3 s
- **Holy censer** (`holy_censer/`): `draw` 1.1 s, `holster` 0.7 s, `chain_swing` 0.5 s (the attack), `chain_rattle` 0.7 to 0.8 s, `chime` 2.4 to 2.6 s, `holy_pulse` 2.1 to 2.4 s (the charged release), `heal` 2.4 to 2.6 s, `charge` 2.8 s (hold), `hit` 0.9 s
- **Living herb** (`living_herb/`): `draw` 0.4 s, `holster` 0.4 s, `leaf_rustle` 0.6 s, `vine_whip` 0.3 s (the attack), `bloom` 1.5 s, `heal` 1.4 to 1.5 s, `charge` 2.7 s (hold), `charged_release` 1.5 to 1.8 s, `hit` 0.2 s
- **Medkit** (`medkit/`): `draw` 0.3 to 0.4 s, `holster` 0.4 s, `latch_open` 0.5 s, `bandage` 0.7 s, `spray` 0.6 s (the attack), `heal` 1.2 to 1.4 s, `charge` 2.6 s (hold), `charged_release` 1.4 to 1.6 s, `hit` 0.2 to 0.3 s
- **Fists** (`fists/`): `draw` 0.3 s, `holster` 0.4 s, `cloth_swish` 0.2 s, `jab` 0.1 s (the attack), `punch` 0.3 s, `uppercut` 0.3 to 0.4 s, `knuckle_crack` 0.3 s, `ground_slam` 0.8 to 0.9 s, `charge` 2.6 s (hold), `charged_release` 1.2 s, `hit` 0.2 s
- **Mecha fists** (`mecha_fists/`): `draw` 0.5 s, `holster` 0.4 s, `servo_whir` 0.5 s, `steam_hiss` 0.8 s, `metal_punch` 0.5 s (the attack), `rocket_punch` 1.2 to 1.3 s (the charged release), `charge` 2.6 s (hold), `hit` 0.4 to 0.5 s
- **Baton** (`baton/`): `draw` 0.2 to 0.3 s, `holster` 0.4 s, `swing` 0.2 s (the attack), `thud` 0.2 s (the hit), `charge` 2.6 s (hold), `charged_release` 1.3 to 1.5 s
- **Cane** (`cane/`): `draw` 0.3 s, `holster` 0.3 to 0.4 s, `swing` 0.2 s (the attack), `thud` 0.2 s (the hit), `charge` 2.6 s (hold), `charged_release` 1.3 to 1.5 s
- **Rolling pin** (`rolling_pin/`): `draw` 0.3 to 0.4 s, `holster` 0.4 s, `swing` 0.2 s (the attack), `thud` 0.2 to 0.3 s (the hit), `charge` 2.6 s (hold), `charged_release` 1.3 to 1.6 s
- **Wrench** (`wrench/`): `draw` 0.3 to 0.4 s, `holster` 0.4 s, `swing` 0.2 s (the attack), `thud` 0.2 s (the hit), `charge` 2.6 s (hold), `charged_release` 1.4 to 1.6 s, `clang` 1.2 s
- **Gavel** (`gavel/`): `draw` 0.3 s, `holster` 0.4 s, `swing` 0.2 s (the attack), `thud` 0.2 s (the hit), `charge` 2.6 s (hold), `charged_release` 1.3 to 1.4 s, `gavel_knock` 1.4 s
- **Shovel** (`shovel/`): `draw` 0.4 to 0.5 s, `holster` 0.4 to 0.5 s, `swing` 0.2 to 0.3 s (the attack), `thud` 0.3 s (the hit), `charge` 2.6 s (hold), `charged_release` 1.4 to 1.5 s, `clang` 1.3 to 1.5 s
- **Money bag** (`money_bag/`): `draw` 0.5 s, `holster` 0.5 to 0.6 s, `swing` 0.4 to 0.5 s (the attack), `thud` 0.4 s (the hit), `charge` 2.6 s (hold), `charged_release` 1.3 to 1.5 s, `coin_jingle` 0.6 to 0.7 s
- **Flashlight** (`flashlight/`): `draw` 0.3 to 0.4 s, `holster` 0.4 s, `swing` 0.2 s (the attack), `thud` 0.2 s (the hit), `charge` 2.6 s (hold), `charged_release` 1.3 to 1.4 s, `flashlight_click` 0.1 s
- **Hits on surfaces** (`surfaces/`): `flesh` 0.2 s, `metal` 1.0 s, `wood` 0.2 s, `stone` 0.3 s, `bone` 0.2 s, `shield` 0.9 s
- **Skeleton** (`skeleton/`): `hit` 0.2 to 0.3 s, `down` 1.0 s
- **Bone Goliath** (`bone_goliath/`): `hit` 0.4 s, `down` 1.4 to 1.5 s
- **Voidling** (`voidling/`): `hit` 0.2 s, `down` 1.3 to 1.4 s
- **Void Goliath** (`void_goliath/`): `hit` 0.4 s, `down` 2.4 s
- **Toxin Grunt** (`toxin_grunt/`): `hit` 0.3 to 0.4 s, `down` 1.4 s
- **Toxin Enforcer** (`toxin_enforcer/`): `hit` 0.4 s, `down` 1.7 s
- **Recruit** (`recruit/`): `hit` 0.2 s, `down` 0.8 to 0.9 s
- **Veteran** (`veteran/`): `hit` 0.3 s, `down` 0.9 s
- **Stalker** (`stalker/`): `hit` 0.3 s, `down` 1.1 s
- **Lurker** (`lurker/`): `hit` 0.4 s, `down` 1.2 s
- **Webber** (`webber/`): `hit` 0.3 s, `down` 1.0 to 1.1 s
- **Bloater** (`bloater/`): `hit` 0.3 s, `down` 1.7 s
- **Shieldbearer** (`shieldbearer/`): `hit` 0.5 to 0.6 s, `down` 1.7 to 1.8 s
- **Scrap Golem** (`scrap_golem/`): `hit` 0.5 to 0.6 s, `down` 1.7 to 1.8 s
- **Lightbreaker** (`lightbreaker/`): `hit` 0.3 s, `down` 1.4 to 1.5 s
- **Corruptor** (`corruptor/`): `hit` 0.4 s, `down` 1.6 s
- **Crystal Scurrier** (`crystal_scurrier/`): `hit` 0.7 to 0.8 s, `down` 2.3 to 2.7 s
- **Gloom Eye** (`gloom_eye/`): `hit` 0.5 s, `down` 2.7 s
- **Banshee Phantasm** (`banshee_phantasm/`): `hit` 1.4 s, `down` 3.6 to 3.8 s
- **Chitin Horror** (`chitin_horror/`): `hit` 0.5 s, `down` 2.4 to 2.5 s
- **Spore Brute** (`spore_brute/`): `hit` 0.5 to 0.6 s, `down` 2.4 to 2.5 s
- **Flesh Amalgam** (`flesh_amalgam/`): `hit` 0.5 s, `down` 2.7 to 2.9 s
- **Rusted Ghoul** (`rusted_ghoul/`): `hit` 0.5 s, `down` 3.2 to 3.3 s
- **Cyber Dread** (`cyber_dread/`): `hit` 0.5 s, `down` 2.9 to 3.0 s
- **Void Weaver** (`void_weaver/`): `hit` 1.5 to 1.7 s, `down` 3.5 to 3.8 s
- **Nameless King** (`nameless_king/`): `hit` 1.4 to 1.5 s, `down` 4.7 to 4.8 s
- **Light body** (`rival_light/`): `hit` 0.2 s, `down` 0.8 s
- **Normal body** (`rival_normal/`): `hit` 0.2 s, `down` 0.8 s
- **Heavy body** (`rival_heavy/`): `hit` 0.3 s, `down` 1.1 s
- **Mechanical body** (`rival_mechanical/`): `hit` 0.3 to 0.4 s, `down` 1.3 s
- **Ghost-like body** (`rival_ghost/`): `hit` 1.0 to 1.1 s, `down` 2.1 s

## Check against your list
Every word of your list was looked up in the finished files: 450 entries, none missing. Where one sound serves two entries, the file is named after the =.

| Weapon | The base six | Its own sounds |
|---|---|---|
| Pistol | Draw, Holster, Attack = `shot`, Charge (hold), Charged release (burst), Hit | cock, shot, shell drop, reload, ricochet, empty click |
| Sawed-off shotgun | Draw, Holster, Attack = `blast`, Charge (hold), Charged release (burst), Hit | pump, blast, shell drop, reload, double blast |
| Blaster | Draw, Holster, Attack = `zap_shot`, Charge (hold), Charged release (burst), Hit | power up, zap shot, charge hum, overheat, vent |
| Tommy gun | Draw, Holster, Attack = `shot`, Charge (hold), Charged release (burst), Hit | cock, burst fire, shell rain, reload |
| Hellfire heavy gun | Draw, Holster, Attack = `shot`, Charge (hold), Charged release (burst), Hit | spin up, flame burst, roar loop, spin down |
| Flash camera | Draw, Holster, Attack = `flash_pop`, Charge (hold), Charged release (burst), Hit | shutter, flash pop, film wind |
| Longbow | Draw, Holster, Attack = `release`, Charge (hold) = `string_pull`, `charge`, Charged release (burst), Hit | string pull, string creak, release, arrow whoosh, arrow impact, quiver draw |
| Gale gauntlets | Draw, Holster, Attack = `wind_gust`, Charge (hold) = `wind_charge`, Charged release (burst) = `wind_blast`, Hit | wind gust, wind charge, wind blast, whoosh loop |
| Orb | Draw, Holster, Attack = `magic_bolt`, Charge (hold) = `charge_swell`, Charged release (burst) = `burst`, Hit | hum loop, cast, magic bolt, charge swell, burst, fizzle |
| Staff | Draw, Holster, Attack = `cast`, Charge (hold) = `charge_swell`, Charged release (burst) = `burst`, Hit | tap, cast, charge swell, burst, frost crack, bone rattle |
| Spell book | Draw, Holster, Attack = `cast`, Charge (hold), Charged release (burst), Hit | page flip, book open, book slam, cast, rune glow |
| Potion flask | Draw, Holster, Attack = `throw`, Charge (hold), Charged release (burst), Hit | cork pop, slosh, throw, glass shatter, acid sizzle |
| Cursed candle | Draw, Holster, Attack = `flame_whoosh`, Charge (hold), Charged release (burst), Hit | flame flicker, flame whoosh, curse whisper, snuff |
| Trick cards | Draw, Holster, Attack = `card_throw`, Charge (hold), Charged release (burst) = `card_burst`, Hit | shuffle, flick, card throw, card fan, card burst |
| Holy censer | Draw, Holster, Attack = `chain_swing`, Charge (hold), Charged release (burst) = `holy_pulse`, Hit | chain swing, chain rattle, chime, holy pulse, heal |
| Living herb | Draw, Holster, Attack = `vine_whip`, Charge (hold), Charged release (burst), Hit | leaf rustle, vine whip, bloom, heal |
| Medkit | Draw, Holster, Attack = `spray`, Charge (hold), Charged release (burst), Hit | latch open, bandage, spray, heal |
| Fists | Draw, Holster, Attack = `jab`, Charge (hold), Charged release (burst), Hit | cloth swish, jab, punch, uppercut, knuckle crack, ground slam |
| Mecha fists | Draw, Holster, Attack = `metal_punch`, Charge (hold), Charged release (burst) = `rocket_punch`, Hit | servo whir, steam hiss, metal punch, rocket punch |
| Knife | Draw = `unsheathe`, Holster = `sheathe`, Attack = `slash`, Charge (hold), Charged release (burst), Hit | unsheathe, slash, stab, flick, sheathe |
| Dark blade | Draw = `unsheathe`, Holster = `sheathe`, Attack = `swing`, Charge (hold), Charged release (burst), Hit | unsheathe, swing, slash, dark ring, sheathe |
| Sword and shield | Draw = `unsheathe`, Holster, Attack = `swing`, Charge (hold), Charged release (burst), Hit | unsheathe, swing, shield raise, shield block, shield bash, glow hum |
| Fire axe | Draw, Holster, Attack = `heavy_swing`, Charge (hold), Charged release (burst), Hit | heavy swing, chop, wood split, metal clang |
| Reaper scythe | Draw, Holster, Attack = `wide_swing`, Charge (hold), Charged release (burst), Hit | wide swing, blade ring, soul rip |
| Forge hammer | Draw, Holster, Attack = `heavy_swing`, Charge (hold), Charged release (burst), Hit | heavy swing, anvil clang, ground slam, ember burst |
| Spear | Draw, Holster, Attack = `thrust`, Charge (hold), Charged release (burst), Hit | thrust, spin, pierce |
| Trident | Draw, Holster, Attack = `thrust`, Charge (hold), Charged release (burst), Hit | thrust, spin, water splash (trident), pierce |
| Baseball bat | Draw, Holster, Attack = `swing`, Charge (hold), Charged release (burst), Hit | swing, crack, home run |
| Crowbar | Draw, Holster, Attack = `swing`, Charge (hold), Charged release (burst), Hit | swing, metal clang, pry |
| Baton | Draw, Holster, Attack = `swing`, Charge (hold), Charged release (burst), Hit = `thud` | swing, thud |
| Cane | Draw, Holster, Attack = `swing`, Charge (hold), Charged release (burst), Hit = `thud` | swing, thud |
| Rolling pin | Draw, Holster, Attack = `swing`, Charge (hold), Charged release (burst), Hit = `thud` | swing, thud |
| Wrench | Draw, Holster, Attack = `swing`, Charge (hold), Charged release (burst), Hit = `thud` | swing, thud, clang (wrench, shovel) |
| Gavel | Draw, Holster, Attack = `swing`, Charge (hold), Charged release (burst), Hit = `thud` | swing, thud, gavel knock |
| Shovel | Draw, Holster, Attack = `swing`, Charge (hold), Charged release (burst), Hit = `thud` | swing, thud, clang (wrench, shovel) |
| Money bag | Draw, Holster, Attack = `swing`, Charge (hold), Charged release (burst), Hit = `thud` | swing, thud, coin jingle (money bag) |
| Flashlight | Draw, Holster, Attack = `swing`, Charge (hold), Charged release (burst), Hit = `thud` | swing, thud, flashlight click |
| Cleaver | Draw, Holster, Attack = `chop`, Charge (hold), Charged release (burst), Hit = `meat_thud` | chop, meat thud |
| Hits on surfaces | not needed | flesh, metal, wood, stone, bone, shield |

Creatures, each with `hit` and `down`:
- **Minions:** Skeleton, Bone Goliath, Voidling, Void Goliath, Toxin Grunt, Toxin Enforcer, Recruit, Veteran
- **Stage enemies:** Stalker, Lurker, Webber, Bloater, Shieldbearer, Scrap Golem, Lightbreaker, Corruptor
- **Bosses:** Crystal Scurrier, Gloom Eye, Banshee Phantasm, Chitin Horror, Spore Brute, Flesh Amalgam, Rusted Ghoul, Cyber Dread, Void Weaver, Nameless King
- **Heroes and villains:** Light body, Normal body, Heavy body, Mechanical body, Ghost-like body

- You didn't name the creatures, so they come from your game design notes.
- The 20 heroes and 20 villains share five body types (light, normal, heavy, mechanical, ghost-like). These, the Recruit and the Veteran are body hits, a breath knocked out and a fall. Play the character's own `hurt` or `downed` voice clip at the same time.

## How they were checked
Each file was measured for: no clipping, a clean start (the sound begins within 8 thousandths of a second) and a clean end, the right loudness for its kind, enough middle tones to be heard on a laptop or phone speaker, loops that join without a jump, and three versions that really differ. The MP3s were decoded again and start at the same moment as the originals. The voices went through the same checks and the word checks above.

## Rebuild (`scripts/`)
- `python3 build.py out` makes every WAV in about half a minute (pip packages numpy, scipy, numba). Add weapon names to make only those.
- `python3 check.py out` measures them, `python3 pack.py out dist` makes the MP3s (needs ffmpeg), `sounds.json` and the list check. `make_readme.py` and `page_data.py` write this file and the page's data.
- Each sound is one line in `guns.py`, `magic.py`, `melee.py`, `healing.py`, `pickups.py` or `creatures.py`. `parts.py` holds the shared pieces (swings, shots, hits, fire, water) and `synth.py` the tools.
- Voices: `python3 build_voices.py out2` makes them (about 40 seconds), `check_voices.py` and `hear.py` check them (pip packages wordfreq, cmudict, pocketsphinx), `pack_voices.py out2 dist` packs them. Each voice is one line in `voices.py`, the gibberish is in `lang.py` (the rude words it keeps out are scrambled there), and `voice.py` is the mouth.
- `page/` is the page to hear them on.

## A prompt for your Dayrim Claude Code session
```
I have new sound effects and gibberish voices for the game in dayrim-sounds.zip, in my Downloads folder. Unzip it into game/sounds/ and read its README.md first. Then:
1. Load the sounds of a weapon or creature only when a character or stage needs them, so the first page stays small. sounds.json lists every file, and who-holds-what.json says which character holds which weapon. If our characters have changed, update that file and nothing else.
2. For every weapon play: draw, holster, attack, charge while the attack is held (it has a repeating part), charged_release when it is let go, and hit when it lands. Use the "base" names in sounds.json. Then add the weapon's own sounds where they fit, such as reload, shell_drop and empty_click for the pistol.
3. Play the matching surfaces sound (flesh, metal, wood, stone, bone, shield) when a weapon hits a wall, prop or shield.
4. Play hit and down for each minion, enemy and boss. Heroes and villains use rival_light, rival_normal, rival_heavy, rival_mechanical or rival_ghost by body type.
5. Pick one of the 3 versions at random with a small pitch change, at most 24 sounds at once, and allies' attacks 30% quieter than the player's. Start a swing so that its loudestAt moment meets the hit.
6. VOICES: voices.json and who-speaks.json say who has which voice. Load a voice only with its character. Play attack with some attacks (about one in three, so it doesn't tire the ear), ability with abilities and charged releases, hurt together with hit, and downed or die together with down. Party phrases use help, revive_me, go, wait, thanks and on_my_way. Enemies play spot when they notice a player. Bosses play roar when they appear and phase_change when their phase changes. One character says one thing at a time.
7. CONVERSATIONS: when a quest giver, villager or hero talks, use dayrim-voices.js so the voice babbles while the letters appear, and stop it when the player skips. Give each villager one of the townsfolk voices and always the same one.
8. These replace our short synth effects. Keep the music. The announcer's lines stay exactly as they are: the gibberish is only for the characters.
Start with the pistol, the sword, one minion and one conversation, and show me before you do the rest. Tell me before you change anything big. Don't commit or push until I say so.
```
