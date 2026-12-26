/* ---------- The numbers of the 40 kits (owner 2026-12-26, dayrim-40-abilities.md; docs/ABILITIES_PLAN.md) ----------
   One line for each character whose kit is finished: change a number here and the game, the texts and the server follow (then run tools/build.py).
   It is built in seven steps, so the characters of the later steps are not here yet; their numbers still stand in game.js.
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
 Patriot:{wait:60,hit:1,held:[3,4,6],push:3,dive:{far:520,r:104,hits:[5,5,10],ring:180,wait:1.5,stun:.4}},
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
 'Soul Forger':{wait:60,hit:1,held:[2,3,5],forge:{t:10,r:60,dmg:2,burn:2}}
};
