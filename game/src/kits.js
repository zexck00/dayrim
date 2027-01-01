/* ---------- The numbers of the 40 kits (owner 2026-12-26, dayrim-40-abilities.md; docs/ABILITIES_PLAN.md) ----------
   One line for each character whose kit is finished: change a number here and the game, the texts and the server follow (then run tools/build.py).
   It was built in seven steps, and all seven are done. The characters who needed no update (docs/ABILITIES_PLAN.md) still have their numbers in game.js.
   Damage, speed and the like: +1 is 50% more, +1 life steal gives back 10% of the damage. t: seconds. wait: seconds until the ability is ready again.
   Sizes: 40 is one metre, and r is always from the middle to the edge. */
const KITNUM={
 /* for everybody. perk: how long a perk waits. On another player in Warzone an ability's hold (stun, sleep, ice and so on) lasts hold.k of its time and at most hold.max seconds */
 all:{wait:60,perk:58,hold:{k:.5,max:2}},

 /* ---- step 1 ---- */
 /* wolf. pounce: when attack is held, how hard, how long it stuns, how far it leaps, and the seconds between two. howl: the finisher, its size and how long it stuns */
 Detective:{wait:60,t:8,dmg:3,haste:3,steal:3,speed:3,pounce:{dmg:2,stun:1.5,far:520,every:1.2},howl:{r:180,stun:1}},
 /* vampire. burst: the finisher */
 'Shadow Monarch':{wait:60,t:8,dmg:3,haste:3,steal:3,speed:3,burst:{r:150,stun:.5}},
 /* held: how long blue, green and red stop time, and how much harder the stopped are hit. The field: how far it reaches, how long it stops time, and for how long the party has dmg and speed. A boss gets half of all of it */
 Chronomancer:{wait:60,held:[1,2,3],heldDmg:1,r:320,t:6,boost:6,dmg:1,speed:2},
 /* the dead that rise: from how far, for how long, how many at once, and how hard each hits (a share of an ordinary hit) */
 Sage:{wait:60,t:15,r:380,max:6,hit:.6},
 /* pick: the seconds to choose. t: how long the arrows last. After berserk uses the next one is Berserk */
 Ranger:{wait:60,pick:2,t:20,fire:{burn:2},ice:{slow:2,stun:.1,stunT:1},poison:{t:10},berserk:3},

 /* ---- step 2 ---- */
 /* flurry: how many thrusts for blue, green and red. The wolf: how long it stays and his speed while it is out. ride: how long he sits on it, his speed then, how hard each bite is, the seconds between two, and how near the enemy must be */
 Beastmaster:{wait:60,flurry:[3,5,7],t:20,speed:2,ride:{t:6,speed:3,bite:5,every:.75,reach:70}},
 /* Falcon EX. held: blue, green and red; push: how hard the red one throws back. dive: how far, how wide, how hard each of the dives is, the ring of wind after the last, the seconds until he dives by himself, and the stun */
 Patriot:{wait:60,hit:1,held:[1,2,4]},
 /* beam: how long it is for blue, green and red; heal: the share of life (%) the red one gives back. souls: how many skulls, how hard each is, how long they hunt and how far away the marked enemy may be */
 Necromancer:{wait:60,hit:1,held:[2,4,6],beam:[480,660,660],heal:5,souls:{n:5,dmg:4,t:8,far:560}},
 /* Titan Form: t, dmg; stomp: when attack is held, and the seconds between two; eye: the finisher, its length and half its width */
 'Mecha Tyrant':{wait:60,hit:2,held:[3,5,8],push:3,t:8,dmg:3,stomp:{dmg:5,r:220,stun:1,every:1.5},eye:{dmg:10,len:560,w:40}},
 /* shock: how long green stuns; slam: red's ring. magnet: how long, from how far it pulls, the shock each second (within near), and how hard the throw out is */
 Cyborg:{wait:60,hit:2,held:[3,5,8],shock:.5,slam:{r:150,stun:1},magnet:{t:5,r:280,tick:1,near:110,out:8}},

 /* ---- step 3 ---- */
 /* smoke: the share of life (%) each friend within r gets when his censer strikes, at most once in every seconds. held, heal: blue, green and red, near: how far a friend may be. ring: how wide the smoke rings are; bell: how far the golden bell rings (a cross until the owner's word of 2026-12-26: "replace golden cross with bell sign").
    circle: how long it stands (pvp: in Warzone), how wide it is, and what is left of a blow in there */
 Exorcist:{wait:60,hit:1,smoke:{heal:2,r:200,every:1},held:[1,2,5],heal:[5,10,15],near:240,ring:[130,165],bell:185,circle:{t:6,pvp:4,r:160,left:.5}},
 /* poison: its seconds, and the share of the hit it bites each second. flask: how far the red one flies, and how wide it breaks. blood: from how far, the share of life (%), the seconds to spray, how far the spray gets, half its angle, and how hard it is for each friend healed and at most */
 'Plague Doctor':{wait:90,hit:1,poison:{t:2,k:.15},held:[1,3,5],heal:[5,10,15],flask:{far:380,r:115},blood:{r:420,heal:40,t:8,len:320,arc:Math.PI/4,dmg:3,max:10}},
 /* cloud: how far ahead it stands, how wide it is and how long it slows. fire: the ring of red. rise: from how far, for how long, the life they stand up with (%; pvp: in Warzone), how hard the fire is and how wide */
 'Ash Shaman':{wait:90,hit:1,burn:2,held:[2,3,5],cloud:{at:130,r:115,slow:2},fire:170,heal:10,rise:{r:400,t:12,life:50,pvp:25,dmg:6,fire:140}},
 /* cross: how far away it may come down, and how wide it is. save: the seconds to load it */
 'Cyber Priest':{wait:90,hit:1,held:[1,3,5],heal:[5,10,10],near:400,cross:{far:340,r:115},save:{t:10}},
 /* forge: how long the anvil stands, how near is touching it, how much harder those who did hit, and how long their hits burn */
 'Soul Forger':{wait:60,hit:1,held:[2,3,5],forge:{t:10,r:60,dmg:2,burn:2}},

 /* ---- step 4 ---- */
 /* slow: how long a card slows. cards: how many blue and green throw; slows: how long blue, green and red slow; storm: how far the red pack flies and half its angle.
    rabbit: how long they are rabbits, how far ahead, half the angle, how much more harm they take, and what is left of a boss's blows while it wears the ears */
 Illusionist:{wait:60,hit:1,slow:.8,held:[2,4,6],cards:[3,5],slows:[.8,2,3],storm:{r:300,arc:.65},rabbit:{t:4,r:360,arc:Math.PI/4,take:2,boss:.7}},
 /* wave: how hard green pushes; pool: how wide the red whirlpool is. lull: how long she sings, how far it is heard, how long they sleep, how much harder the blow that wakes them is, and for a boss how slow it gets and how long */
 'Deep Siren':{wait:60,hit:2,held:[3,5,7],wave:2,pool:150,lull:{sing:2,r:320,t:5,wake:2,slow:.7,boss:4}},
 /* poison: its seconds, and the share of the hit it bites each second. flasks: how many blue, green and red throw; pool: how long red's poison lies there, how wide, and its harm over that time as a share of the blow.
    gas: how long, how wide, the harm each second, how hard those inside hit each other (a share of her ordinary hit), what is left of a blow on a friend inside, and how fast a boss or a player still attacks */
 'Toxin Alchemist':{wait:60,hit:1,poison:{t:2,k:.15},held:[2,3,5],flasks:[2,3,6],pool:{t:4,r:80,k:.3},gas:{t:6,r:220,dmg:1,slap:.6,left:.7,slow:.7}},
 /* lift: how far away red picks somebody up, and the stun. string: how long, how many, from how far, the share the others feel, and the crash of the second press */
 Puppeteer:{wait:60,hit:1,slow:.8,held:[2,4,6],lift:{far:360,stun:1},string:{t:6,n:5,r:360,k:.6,crash:6}},
 /* jumps: to how many more the lightning jumps: an ordinary shot, blue, green; hop: how far each jump goes, and the share of the harm it does. ball: how fast red's ball rolls, how long, how thick.
    battery: how long, from how far away, how near the lightning reaches, its harm each second, the blast and how wide it is */
 'Mad Scientist':{wait:60,hit:1,held:[2,4,6],jumps:[1,2,3],hop:{r:180,k:.6},ball:{sp:150,t:2.6,r:28},battery:{t:6,far:520,r:180,dmg:3,blast:8,blastR:160}},

 /* ---- step 5 ---- */
 /* tug: how far an ordinary hit pulls towards her, and kb: how hard it pushes (nearly not at all). fall: how far away red's stone comes down, and how wide it hits; stun: for how long.
    zero: how long (pvp: in Warzone), from how far, how wide, the crash at the end, how high they float, how many times as high friends jump, and how fast a boss still is */
 'Gravity Mage':{wait:60,hit:1,tug:40,kb:1,held:[2,4,6],stun:1,fall:{far:380,r:95},zero:{t:5,pvp:2,far:460,r:260,dmg:8,lift:74,jump:2,slow:.6}},
 /* kb: how hard an ordinary hit pushes. clash: the seconds for the second planet, from how far, half the width of the lane, the seconds they fly, the blow and the stun */
 'Gravity Weaver':{wait:60,hit:1,kb:520,held:[2,4,6],clash:{t:5,far:460,w:60,fly:.55,dmg:10,stun:3}},
 /* doors: how long, from how far, half the width of a door, how high a shot may come in, how far a door moves to find room, how far apart they stand at least, and the harm on the way */
 Voidwalker:{wait:60,hit:1,held:[1,2,3],doors:{t:10,far:460,r:24,h:110,slide:80,apart:90,dmg:3}},
 /* slow: how long a shard slows; slows: blue, green and red. spikes: how long green's row is and half its width; storm: how far ahead red's snow falls, and how wide.
    lake: how long, how wide, the speed of friends, the seconds between two falls, the harm of each and how long they lie, the blow of the second press, and how fast a boss still is */
 'Ice Archmage':{wait:60,hit:1,slow:1,held:[2,4,6],slows:[1,2,3],spikes:{len:300,w:34},storm:{at:170,r:145},lake:{t:8,r:280,speed:3,every:2,slip:2,lie:.8,dmg:8,slow:.6}},
 /* burn: how long an ordinary hit burns; burns: blue, green and red. cuts: how far blue and green reach, and half the angle. leap: how far red jumps, and how wide it hits.
    duel: how long (pvp: in Warzone), from how far he picks, how wide the ring is, how much harder he hits in it, and the share of life (%) for winning */
 'Demon Knight':{wait:60,hit:2,burn:2,held:[3,5,9],burns:[2,2,3],cuts:[{r:115,arc:1.2},{r:230,arc:.42}],leap:{far:320,r:115},duel:{t:8,pvp:4,far:360,r:200,dmg:3,heal:30}},

 /* ---- step 6 ---- */
 /* kb: how hard an ordinary swing pushes. spark: every which hit sparks, and how hard that one is. swing: how far blue reaches and half its angle, and kbs: how hard blue and red push; slide: the seconds green slides; spin: how wide red is.
    strikes: how many balls, how far and how wide each shoots, its harm when hit in time, and too late; fly: the seconds a ball is in the air, early and late: how long before and after it is there the swing is in time,
    miss: how long after it a late swing still hits it, rest: the pause between two, lock: how long a swing that came too early costs */
 Prodigy:{wait:60,hit:1,kb:300,spark:{every:3,dmg:2},held:[2,4,7],swing:{r:105,arc:1.2},kbs:[380,520],slide:.34,spin:145,strikes:{n:3,len:600,w:26,hits:[5,7,10],slow:3,fly:1,early:.26,late:.2,miss:.55,rest:.4,lock:.4}},
 /* arc: half the angle of an ordinary swing. bleed: the share of the held hit it bites each second; bleeds: how long blue, green and red bleed. cuts: how far blue and green reach, and half the angle; spin: how wide red is.
    price: how long, the share of life (%) each swing costs, the share it never takes, how hard a swing is and how far it reaches; far: from how far those who bleed burst, how hard, the life each gives back (%) and at most */
 'Blood Reaper':{wait:60,hit:2,arc:1.5,held:[3,5,8],bleed:.12,bleeds:[2,3,4],cuts:[{r:115,arc:1.3},{r:140,arc:1.5}],spin:155,price:{t:8,cost:4,keep:10,dmg:6,reach:168,far:360,burst:7,heal:5,max:40}},
 /* slow: how long an ordinary shot slows; slows: green and red. glass: how far away red's hourglass breaks, and how wide.
stolen (Stolen Time, the owner's change of 2026-12-31: a time stop like the Chronomancer's, with a longer wait and a longer cast): cast: the seconds until it goes off, how far, how long they stand still, and how long her side is stronger and faster (as much as with the Time Field) */
 'Chrono Thief':{wait:90,hit:1,slow:.8,held:[3,4,6],slows:[2,3],glass:{far:340,r:135},stolen:{cast:2,r:440,t:6,boost:6}},
 /* slow: how long an ordinary ghost slows. ghosts: how many blue and green send; bite: how wide red bites, and how long it holds.
    lantern: from how far, how many souls, how long the empty bodies stand and how much more they take, what each soul gives, for how long; raise: how near a fallen friend is, and how long attack is held */
 'Soul Stealer':{wait:60,hit:1,slow:.8,held:[2,4,6],ghosts:[1,2],bite:{r:165,hold:1},lantern:{far:360,n:3,stand:3,take:2,dmg:1,speed:1,t:10,raise:{r:80,hold:.3}}},

 /* ---- step 7 ---- */
 /* poison: as the Toxin Alchemist's. whip: how far blue reaches and half its angle; roots: how far away green holds somebody, and for how long; bloom: how wide red is, and the life (%) friends in it get back.
    tree: how long, how far the branches reach, how hard they hit, what is left of a blow on her, and the life (%) friends under the leaves get each second */
 Druid:{wait:90,hit:1,poison:{t:2,k:.15},held:[2,3,5],whip:{r:165,arc:.5},roots:{far:360,hold:1},bloom:{r:150,heal:10},tree:{t:8,r:180,dmg:3,left:.5,heal:5}},
 /* bees: how many blue and green send; long: green's poison; hive: how wide red bursts.
    body: how long (pvp: in Warzone), how near she stings, her speed, how hard, and the seconds until the same one is stung again; lift: how near a fallen friend is picked up */
 'Swarm Queen':{wait:60,hit:1,poison:{t:2,k:.15},held:[2,4,5],bees:[3,6],long:3,hive:150,body:{t:5,pvp:3,r:80,speed:3,dmg:3,again:1,lift:50}},
 /* slow: blue and green; touch: how far blue reaches and half its angle; scream: how wide red is, and how long they hit weaker. weak: what is left of a weak one's blows (30% weaker).
    possess: how long, from how far, how much harder she hits, the burst and how wide it is, how long a boss or a player is weak, how far she jumps out, and how long an enemy she leaves without a burst is dazed */
 Phantom:{wait:60,hit:1,held:[2,4,5],slow:[1,2],touch:{r:110,arc:1},scream:{r:170,t:3},weak:.7,possess:{t:8,far:420,dmg:3,burst:7,r:160,weak:5,hop:70,daze:1.5}}
};
