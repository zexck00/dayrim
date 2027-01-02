/* Dayrim: city action RPG. Rules, world and rendering. Atlas data is injected by tools/build.py */
const TAU=Math.PI*2,T=40,PXB=15,PYB=13;
/* Map size in tiles. Stages are 156×110; story chapters keep their hand-made 78×55 (setMapSize switches). */
const STAGE_MW=156,STAGE_MH=110,STORY_MW=78,STORY_MH=55;let MW=STAGE_MW,MH=STAGE_MH;
const $=id=>document.getElementById(id);
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const rnd=(a=1,b)=>b===undefined?Math.random()*a:a+Math.random()*(b-a);
const irnd=(a,b)=>Math.floor(rnd(a,b+1));
const pick=a=>a[Math.floor(Math.random()*a.length)];
/* how far apart, through the air: whoever is up on the watchtower (fz) is that much further from everything on the ground */
const dist=(a,b)=>{const x=a.x-b.x,y=a.y-b.y,z=(a.fz||0)-(b.fz||0);return z?Math.hypot(x,y,z):Math.hypot(x,y)};
const idx=(x,y)=>y*MW+x;
const esc=s=>String(s).replace(/[&<>"]/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[m]));
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
/* ctx is swapped while Pixel 3D draws its layers; ctx0 is always the screen */
const canvas=$('c'),ctx0=canvas.getContext('2d');let ctx=ctx0;
/* The character art behind every card and sprite. WebP first; if it fails, try once more, then the PNG copy
   (for a browser without WebP or a broken download), so nobody is left with blank character cards. */
/* heroes with a card file of their own (CARD_ART, from build.py) also draw it in the ultimate banner */
const CARD_IMG={};if(typeof Image==='function'&&typeof CARD_ART==='object')for(const n in CARD_ART){const i=new Image();i.src=CARD_ART[n];CARD_IMG[n]=i}
const ATLAS=new Image();
{let tries=0;const set=u=>{ATLAS.src=u;document.documentElement.style.setProperty('--atlas','url("'+u+'")')};
 ATLAS.onerror=()=>{tries++;if(tries===1)setTimeout(()=>set(ATLAS_URL+'?retry=1'),800);else if(tries===2&&typeof ATLAS_PNG_URL==='string'&&ATLAS_PNG_URL)set(ATLAS_PNG_URL)};set(ATLAS_URL)}
/* every boss has a picture of its 3D body (BOSS_PICS, from build.py) for Classic 2D and Pixel 3D; until it has loaded, its old place in the atlas is shown */
const BOSS_IMG={};if(typeof Image==='function'&&typeof BOSS_PICS==='object')for(const n in BOSS_PICS){const i=new Image();i.src=BOSS_PICS[n];BOSS_IMG[n]=i}
const bossArt=n=>{const i=BOSS_IMG[n];return i&&i.complete&&i.naturalWidth?{img:i,x:0,y:0,w:i.naturalWidth,h:i.naturalHeight}:Object.assign({img:ATLAS},CAST[n])};
const artStyle=(n,bw,bh)=>{const sf=smFace(n);if(sf){const w=Math.min(bw,bh);return 'width:'+w+'px;height:'+w+'px;background:url('+sf+') center/100% 100% no-repeat;image-rendering:auto'}if(CARD_ART[n]){const w=Math.min(bw,bh*.75);return 'width:'+Math.round(w)+'px;height:'+Math.round(w/.75)+'px;background:url('+CARD_ART[n]+') center/100% 100% no-repeat'}const a=CAST[n],k=Math.min(bw/a.w,bh/a.h);return 'width:'+Math.round(a.w*k)+'px;height:'+Math.round(a.h*k)+'px;background-size:'+AW*k+'px '+AH*k+'px;background-position:'+(-a.x*k)+'px '+(-a.y*k)+'px'};

/* ---------- Data ---------- */
const ARCH={
  bruiser:{n:'Bruiser',d:'35% more life and extra armor, but slower.',f:s=>{s.maxHp*=1.35;s.armor+=6;s.speed*=.92},e:{hp:1.7,sp:60,dmg:1.3,r:15,range:22,atk:1.3}},
  striker:{n:'Striker',d:'20% more damage from every attack.',f:s=>{s.dmg*=1.2},e:{hp:1,sp:86,dmg:1,r:13,range:20,atk:.95}},
  shooter:{n:'Marksman',d:'Attacks 15% faster, and spells cost less mana.',f:s=>{s.cdMul*=.85;s.spellCost=11},e:{hp:.72,sp:64,dmg:.8,r:13,range:20,atk:1.7}},
  medic:{n:'Medic',d:'Heals 2 life per hit and starts with 3 extra potions.',f:s=>{s.leech+=2},potions:3,e:{hp:.9,sp:66,dmg:.7,r:13,range:20,atk:1.8}},
  scout:{n:'Scout',d:'15% faster, and the dodge recharges 30% quicker.',f:s=>{s.speed*=1.15;s.dashCd*=.7},e:{hp:.8,sp:112,dmg:.85,r:13,range:18,atk:.85}}
};
const ROSTER={hero:{Detective:'shooter',Vigilante:'scout',Guardian:'bruiser',Ranger:'scout',Inventor:'shooter',Firefighter:'bruiser',Gunslinger:'shooter',Prodigy:'striker',Sage:'shooter',Patriot:'shooter',Phantom:'scout',Pyromancer:'shooter',Chronomancer:'shooter',Beastmaster:'striker',Voidwalker:'shooter',Exorcist:'medic','Gravity Mage':'shooter',Druid:'medic',Cyborg:'bruiser',Illusionist:'scout'},
villain:{Necromancer:'shooter','Blood Reaper':'bruiser','Toxin Alchemist':'medic','Soul Stealer':'scout','Shadow Monarch':'striker',Puppeteer:'shooter','Void Empress':'shooter','Plague Doctor':'medic','Mad Scientist':'shooter','Demon Knight':'bruiser','Gravity Weaver':'shooter','Mecha Tyrant':'bruiser','Chrono Thief':'scout','Swarm Queen':'scout','Ice Archmage':'shooter','Deep Siren':'striker','Ash Shaman':'medic','Soul Forger':'bruiser','Mirror Jester':'scout','Cyber Priest':'medic'}};
/* Signature passives (Z-30): each character has one small bonus of its own, on top of its archetype.
   [name, description, effect on the stat block, 'effect' when it works in play instead of on stats]. Kept small so the archetypes and balance still lead. */
const PASSIVES={
 Detective:['Keen Eye','6% more critical chance.',s=>{s.crit+=.06}],
 Vigilante:['Night Prowler','8% faster movement.',s=>{s.speed*=1.08}],
 Guardian:['Stalwart','6 extra armor.',s=>{s.armor+=6}],
 Ranger:['Trailwise','Dodge recharges 15% faster.',s=>{s.dashCd*=.85}],
 Inventor:['Tinkerer','Cooldowns are 6% shorter.',s=>{s.cdMul*=.94}],
 Firefighter:['Heat Proof','15% more life.',s=>{s.maxHp*=1.15}],
 Gunslinger:['Dead Aim','8% more critical chance.',s=>{s.crit+=.08}],
 Prodigy:['Natural Talent','8% more damage.',s=>{s.dmg*=1.08}],
 Sage:['Deep Wisdom','25% more mana.',s=>{s.maxMana*=1.25}],
 Patriot:['Tailwind','10% faster movement and 5% more critical chance.',s=>{s.speed*=1.1;s.crit+=.05}],
 Phantom:['Ethereal','Dodge recharges 20% faster.',s=>{s.dashCd*=.8}],
 Pyromancer:['Kindling','Spell blasts are 20% wider.',s=>{s.blast*=1.2}],
 Chronomancer:['Borrowed Time','Cooldowns are 8% shorter.',s=>{s.cdMul*=.92}],
 Beastmaster:['Pack Leader','Heals 1.5 life per hit.',s=>{s.leech+=1.5}],
 Voidwalker:['Void Step','10% faster movement.',s=>{s.speed*=1.1}],
 Exorcist:['Blessed','Healing is 12% stronger.',s=>{s.mendMul+=.12}],
 'Gravity Mage':['Mass','Spells cost 3 less mana.',s=>{s.spellCost-=3}],
 Druid:['Regrowth','Regenerates 3 extra life per second.',s=>{s.lifeRegen+=3}],
 Cyborg:['Plating','8 extra armor.',s=>{s.armor+=8}],
 Illusionist:['Misdirection','4% more critical chance, and the dodge recharges 10% faster.',s=>{s.crit+=.04;s.dashCd*=.9}],
 Necromancer:['Grave Harvest','Every kill restores 3% of your life and 6 mana.',s=>{},'effect'],
 'Blood Reaper':['Bloodlust','5% more damage, and heals 1 life per hit.',s=>{s.dmg*=1.05;s.leech+=1}],
 'Toxin Alchemist':['Toxic Aura','Enemies within reach take poison damage every second.',s=>{},'effect'],
 'Soul Stealer':['Siphon','20% more mana.',s=>{s.maxMana*=1.2}],
 'Shadow Monarch':['Dominion','10% more damage.',s=>{s.dmg*=1.1}],
 Puppeteer:['Strings Attached','Cooldowns are 7% shorter.',s=>{s.cdMul*=.93}],
 'Void Empress':['Gravity Well','Your spell hits slow enemies by 40% for 1.5 seconds.',s=>{},'effect'],
 'Plague Doctor':['Black Remedy','Healing is 15% stronger.',s=>{s.mendMul+=.15}],
 'Mad Scientist':['Overclocked','Cooldowns are 8% shorter.',s=>{s.cdMul*=.92}],
 'Demon Knight':['Infernal Hide','10% more life and 3 extra armor.',s=>{s.maxHp*=1.1;s.armor+=3}],
 'Gravity Weaver':['Orbital Guard','Shield blocks 15% more.',s=>{s.guardMul+=.15}],
 'Mecha Tyrant':['Armored Core','10 extra armor.',s=>{s.armor+=10}],
 'Chrono Thief':['Quick Hands','Dodge recharges 20% faster.',s=>{s.dashCd*=.8}],
 'Swarm Queen':['Hive Mind','Regenerates 2 extra life per second.',s=>{s.lifeRegen+=2}],
 'Ice Archmage':['Frostbite','5% more critical chance.',s=>{s.crit+=.05}],
 'Deep Siren':['Undertow','8% faster movement.',s=>{s.speed*=1.08}],
 'Ash Shaman':['Ember Mend','Healing is 12% stronger, and regenerates 1 extra life per second.',s=>{s.mendMul+=.12;s.lifeRegen+=1}],
 'Soul Forger':['Tempered','12% more life.',s=>{s.maxHp*=1.12}],
 'Mirror Jester':['Reflection','7% more critical chance.',s=>{s.crit+=.07}],
 'Cyber Priest':['Firmware','15% more mana, and the shield blocks 10% more.',s=>{s.maxMana*=1.15;s.guardMul+=.1}]
};
const passiveOf=n=>PASSIVES[n]||null;
/* Life, mana and stamina (owner request 2026-12-05): no two characters have the same, and all three grow with every level.
   VITAL is the shared amount and what each level adds. VITALS is each character's share of it in percent, [life, mana, stamina], and as the
   fourth number their own walking speed (owner 2026-12-25: "Give own speeds"; it was 165 for everybody). Speed does not grow with the level.
   The role, the passive, training, skills and gear come on top. Enemy blows are measured against an even share (mobHit), so a
   change here does not make the game harder or easier on average. */
const VITAL={hp:[94,20],mana:[62,6],stam:[95,5]};
const VITALS={
 Detective:[100,90,108,168],Vigilante:[102,85,122,168],Guardian:[110,84,96,148],Ranger:[94,92,126,172],Inventor:[95,106,97,160],Firefighter:[104,80,104,151],Gunslinger:[99,82,112,174],Prodigy:[104,96,114,180],Sage:[90,120,84,158],Patriot:[101,94,118,167],
 Phantom:[92,112,110,168],Pyromancer:[93,114,88,163],Chronomancer:[91,116,92,165],Beastmaster:[112,86,120,177],Voidwalker:[92,118,94,165],Exorcist:[102,110,90,166],'Gravity Mage':[94,115,86,161],Druid:[107,108,98,170],Cyborg:[113,88,91,150],Illusionist:[91,107,115,163],
 Necromancer:[94,120,86,162],'Blood Reaper':[108,86,105,153],'Toxin Alchemist':[97,108,93,175],'Soul Stealer':[92,113,111,165],'Shadow Monarch':[104,98,116,178],Puppeteer:[93,117,90,172],'Void Empress':[95,121,85,169],'Plague Doctor':[102,104,99,176],'Mad Scientist':[92,105,95,173],'Demon Knight':[110,82,100,145],
 'Gravity Weaver':[96,116,89,164],'Mecha Tyrant':[114,80,87,144],'Chrono Thief':[95,91,128,175],'Swarm Queen':[97,111,107,161],'Ice Archmage':[91,119,88,167],'Deep Siren':[103,102,113,166],'Ash Shaman':[106,106,92,159],'Soul Forger':[109,89,98,147],'Mirror Jester':[93,97,124,170],'Cyber Priest':[99,109,96,171]};
const vitalsOf=(n,l)=>{const v=VITALS[n]||[100,100,100,165],at=(k,i)=>(VITAL[k][0]+VITAL[k][1]*l)*v[i]/100;return{maxHp:at('hp',0),maxMana:at('mana',1),maxStam:at('stam',2),speed:v[3]}};
/* The same with the role and the passive, for menus: what this character really has at a level, before training, skills and gear */
const vitalsShown=(n,l)=>{const s=Object.assign({dmg:0,armor:0,crit:0,speed:0,leech:0,regen:0,lifeRegen:0,blast:0,dashCd:0,spellCost:0,cdMul:1,guardMul:1,mendMul:1},vitalsOf(n,l));archOf(n).f(s);const ps=passiveOf(n);if(ps)ps[2](s);return s};
/* The action methods. Each character's stats (1 to 5) set how strong each method is for them. */
const METHODS={unarmed:{n:'Unarmed',st:'pow'},melee:{n:'Weapon melee',st:'pow'},shoot:{n:'Shoot',st:'aim'},spell:{n:'Spell',st:'mag'},shield:{n:'Shield',st:'grd'},heal:{n:'Heal',st:'hea'}};
const STAT_NAMES={pow:'Melee',aim:'Shooting',mag:'Magic',grd:'Shield',hea:'Healing'};
const STAT_MUL=[.6,.8,1,1.2,1.4];
const mkS=(pow,aim,mag,grd,hea)=>({pow,aim,mag,grd,hea});
/* Display names. The Patriot is now Falcon EX; the key stays 'Patriot' so saves and online play keep working. */
const label=n=>n==='Patriot'?'Falcon EX':n;
/* everyone's own name (e3, owner 2026-12-23), shown as "June The Ranger" */
const NAMES={Detective:'Joe',Vigilante:'Cole',Guardian:'Garrick',Ranger:'June',Inventor:'Felix',Firefighter:'Hank',Gunslinger:'Wyatt',Prodigy:'Riley',Sage:'Agatha',Patriot:'Max',Phantom:'Wren',Pyromancer:'Ember',Chronomancer:'Theo',Beastmaster:'Bjorn',Voidwalker:'Orion',Exorcist:'Miriam','Gravity Mage':'Nova',Druid:'Willow',Cyborg:'Dax',Illusionist:'Vivian',
 Necromancer:'Morgana','Blood Reaper':'Vlad','Toxin Alchemist':'Ivy','Soul Stealer':'Lilith','Shadow Monarch':'Damien',Puppeteer:'Silas','Void Empress':'Selene','Plague Doctor':'Mortimer','Mad Scientist':'Otto','Demon Knight':'Azrael','Gravity Weaver':'Celeste','Mecha Tyrant':'Titus','Chrono Thief':'Quinn','Swarm Queen':'Beatrix','Ice Archmage':'Boris','Deep Siren':'Marina','Ash Shaman':'Kane','Soul Forger':'Ulric','Mirror Jester':'Pixie','Cyber Priest':'Enoch'};
const fullName=n=>NAMES[n]?NAMES[n]+' The '+label(n):theName(n);
const theName=n=>n==='Patriot'?'Falcon EX':'The '+label(n);
const STATS={Necromancer:mkS(1,1,5,2,4),'Blood Reaper':mkS(5,1,2,3,2),'Toxin Alchemist':mkS(2,3,4,1,4),'Soul Stealer':mkS(2,1,5,1,3),'Shadow Monarch':mkS(5,2,3,2,2),Puppeteer:mkS(1,2,5,2,2),'Void Empress':mkS(1,1,5,3,2),'Plague Doctor':mkS(2,1,3,2,5),'Mad Scientist':mkS(1,5,3,1,2),'Demon Knight':mkS(5,1,2,5,1),'Gravity Weaver':mkS(1,1,5,3,2),'Mecha Tyrant':mkS(5,4,1,5,1),'Chrono Thief':mkS(3,5,2,1,2),'Swarm Queen':mkS(3,2,5,1,3),'Ice Archmage':mkS(1,1,5,3,3),'Deep Siren':mkS(4,1,4,2,3),'Ash Shaman':mkS(2,1,4,2,5),'Soul Forger':mkS(5,1,2,4,2),'Mirror Jester':mkS(4,3,3,1,2),'Cyber Priest':mkS(1,3,4,2,5),
Guardian:mkS(3,1,1,5,2),Ranger:mkS(3,5,1,1,3),Gunslinger:mkS(3,5,1,2,2),Sage:mkS(1,1,5,2,4),Phantom:mkS(2,1,5,1,3),Pyromancer:mkS(1,1,5,1,2),Chronomancer:mkS(2,2,5,2,3),Beastmaster:mkS(5,2,1,2,3),Voidwalker:mkS(1,1,5,2,2),Exorcist:mkS(2,1,4,2,5),'Gravity Mage':mkS(1,1,5,3,2),Druid:mkS(2,1,4,2,5),Cyborg:mkS(5,4,1,4,1),Illusionist:mkS(2,3,5,1,2),Detective:mkS(3,5,1,2,2),Nurse:mkS(1,1,2,2,5),'Beat Cop':mkS(4,3,1,4,1),Vigilante:mkS(4,2,1,2,2),Reporter:mkS(2,3,2,2,2),Firefighter:mkS(5,1,1,4,2),Doctor:mkS(1,2,3,1,5),Boxer:mkS(5,1,1,3,1),Priest:mkS(1,1,5,2,4),Mechanic:mkS(4,2,2,3,1),SWAT:mkS(3,3,1,5,1),Prodigy:mkS(4,2,2,2,2),Ranger:mkS(3,3,1,2,3),Judge:mkS(4,1,3,3,1),Inventor:mkS(2,5,3,2,1),Paramedic:mkS(2,1,2,2,5),Patriot:mkS(3,5,2,3,2),Athlete:mkS(5,1,1,2,3),Baker:mkS(4,1,1,3,3),
Boss:mkS(2,4,4,2,1),Brute:mkS(4,5,1,3,1),Sister:mkS(1,1,4,2,5),Shadow:mkS(2,5,3,1,1),Scribe:mkS(1,1,5,1,3),Chemist:mkS(1,2,4,1,5),Driver:mkS(4,3,1,2,1),Soldier:mkS(3,5,1,3,1),Spy:mkS(3,3,3,2,1),Prelate:mkS(5,1,3,2,1),Grandmaster:mkS(1,1,5,2,3),Executioner:mkS(5,1,1,4,1),Undertaker:mkS(4,1,3,3,2),Whisperer:mkS(1,2,5,2,2),Smuggler:mkS(3,5,1,2,1),Apothecary:mkS(1,2,3,1,5),Silencer:mkS(5,1,2,1,1),Medium:mkS(1,1,5,1,4),Usurer:mkS(3,2,2,2,4),Initiate:mkS(4,1,2,2,2)};
/* Shooting (owner request 2026-12-02): guns and spells fire about 60% faster than they did. tap is each tapped shot's share of a
   basic hit, so quick clicking gives roughly 15% more damage than before and not 60%. Spells cost less mana a shot to match. */
/* Weapons. Power never changes, whichever enemy or stage it came from. 25 power means +100% damage. */
const WEAPONS={
 fists:{n:'Fists',m:'unarmed',p:0,cd:.26,reach:50},knife:{n:'Knife',m:'melee',p:6,cd:.28,reach:54},cane:{n:'Cane',m:'melee',p:7,cd:.34,reach:64},baton:{n:'Baton',m:'melee',p:8,cd:.34,reach:64},pin:{n:'Rolling Pin',m:'melee',p:9,cd:.38,reach:62},wrench:{n:'Wrench',m:'melee',p:10,cd:.38,reach:62},hook:{n:'Crowbar',m:'melee',p:10,cd:.38,reach:64},torch:{n:'Flashlight',m:'melee',p:6,cd:.32,reach:60},money:{n:'Money Bag',m:'melee',p:11,cd:.44,reach:58},gavel:{n:'Gavel',m:'melee',p:12,cd:.44,reach:62},bat:{n:'Baseball Bat',m:'melee',p:13,cd:.44,reach:72},shovel:{n:'Shovel',m:'melee',p:15,cd:.5,reach:76},cleaver:{n:'Cleaver',m:'melee',p:17,cd:.5,reach:62},axe:{n:'Fire Axe',m:'melee',p:20,cd:.58,reach:76},
 pistol:{n:'Pistol',m:'shoot',p:6,cd:.2,tap:.7},wind:{n:'Gale Gauntlets',m:'shoot',p:9,cd:.21,tap:.72},camera:{n:'Flash Camera',m:'shoot',p:4,cd:.2,tap:.76},tommy:{n:'Tommy Gun',m:'shoot',p:3,cd:.13,tap:.7},shotgun:{n:'Sawed-off Shotgun',m:'shoot',p:4,cd:.38},blaster:{n:'Blaster',m:'shoot',p:16,cd:.34,tap:.66},
 candle:{n:'Cursed Candle',m:'spell',p:6,cd:.28,cost:3,tap:.76},book:{n:'Spell Book',m:'spell',p:10,cd:.32,cost:4,tap:.74},flask:{n:'Potion Flask',m:'spell',p:12,cd:.36,cost:5,tap:.74},orb:{n:'Magic Orb',m:'spell',p:15,cd:.38,cost:6,tap:.74},
 sword:{n:'Dark Blade',m:'melee',p:16,cd:.46,reach:72},scythe:{n:'Reaper Scythe',m:'melee',p:19,cd:.54,reach:84},hammer:{n:'Forge Hammer',m:'melee',p:22,cd:.62,reach:70},trident:{n:'Trident',m:'melee',p:15,cd:.48,reach:86},staff:{n:'Magic Staff',m:'spell',p:13,cd:.36,cost:5,tap:.74},
 bow:{n:'Longbow',m:'shoot',p:9,cd:.26,tap:.72},spear:{n:'Spear',m:'melee',p:14,cd:.46,reach:84},cards:{n:'Trick Cards',m:'spell',p:8,cd:.3,cost:3,tap:.74},
 shield:{n:'Sword and Shield',m:'shield',p:5,cd:.42,reach:64},hellfire:{n:'Arma pesada incendiaria especial',m:'shoot',p:0,cd:.1,tap:.75,secret:1},medkit:{n:'Medkit',m:'heal',p:3,cd:.4,reach:56},censer:{n:'Holy Censer',m:'heal',p:5,cd:.44,reach:60},herb:{n:'Living Herb',m:'heal',p:4,cd:.4,reach:56}
};
const weaponOf=name=>{const w=SPECS[name].w;return w&&w!=='fist'?w:'fists'};
/* Characters whose own weapon is a spell pay mana for every basic attack, so their mana comes back twice as fast. The three asset villains attack without mana. */
const CASTER_REGEN=2,isCaster=name=>WEAPONS[weaponOf(name)].m==='spell';
const archKey=n=>ROSTER.hero[n]||ROSTER.villain[n],archOf=n=>ARCH[archKey(n)],factionOf=n=>ROSTER.hero[n]?'hero':'villain';
/* Threat: an enemy walks at the player who has earned its attention, not only the nearest one.
   Scores are percent of the enemy's own life, so they mean the same thing at every level and stage. */
const THREAT={decay:4,prox:25,heal:.6,switch:1.15,backline:1.5,range:900,healRange:420,cap:400};
function threatAdd(e,pid,amt){if(!e||e.dead||!(amt>0))return;const th=e.th||(e.th={});th[pid]=Math.min(THREAT.cap,(th[pid]||0)+amt)}
function threatDecay(e,dt){if(!e.th)return;for(const k in e.th){const v=e.th[k]-THREAT.decay*dt;if(v<=0)delete e.th[k];else e.th[k]=v}}
function threatScore(e,q){const d=dist(e,q);if(d>THREAT.range)return -1;let s=((e.th&&e.th[q.id||0])||0)+THREAT.prox*(1-d/THREAT.range);if(e.role==='rusher'&&['shooter','medic'].includes(archKey(q.char)))s*=THREAT.backline;return s}
/* The player the boss resents most, taunt included: used by attacks that hunt a target rather than the nearest body. */
function topThreatPlayer(e){if(e.tauntT>0){const t=G.players.find(q=>(q.id||0)===e.tauntId&&!(q.deadT>0)&&!(q.respawnT>0));if(t)return t}
  let best=null,bs=-1;for(const q of alivePlayers()){const s=threatScore(e,q);if(s>bs){bs=s;best=q}}return best||nearestPlayer(e)}
/* Taunt overrides everything. A switch needs a clear win, so enemies do not flip-flop. Bosses keep to the nearest player until the boss framework defines their targeting. */
function threatTarget(e){
  if(e.tauntT>0){const t=G.players.find(q=>(q.id||0)===e.tauntId&&!(q.deadT>0)&&!(q.respawnT>0));if(t)return t}
  if(e.role==='lightbreaker'){const cs=alivePlayers().filter(lanternCarrier);if(cs.length)return cs.sort((a,b)=>dist(a,e)-dist(b,e))[0]}
  if(e.kind==='boss'&&(e.kit||G.stage)!==6)return nearestPlayer(e);
  let best=null,bs=-2;for(const q of alivePlayers()){const s=threatScore(e,q);if(s>bs){bs=s;best=q}}
  if(!best)return nearestPlayer(e);
  const cur=G.players.find(q=>(q.id||0)===(e.targetId||0)&&!(q.deadT>0)&&!(q.respawnT>0));
  if(cur&&cur!==best&&bs<threatScore(e,cur)*THREAT.switch)return cur;
  return best;
}
/* Healing counts as attention. Active heals only; passive regeneration is not tracked. */
function threatHeal(p,amount){if(!(amount>0))return;for(const e of G.enemies)if(!e.dead&&dist(e,p)<THREAT.healRange)threatAdd(e,p.id||0,THREAT.heal*100*amount/Math.max(1,p.s.maxHp))}
/* Auras are passive, shared with nearby allies, and do not stack with the same effect. */
const AURA_RADIUS=220,AURA_TYPES={bruiser:{n:'Bulwark',d:'8% less damage taken',col:'#70caff'},shooter:{n:'Focus',d:'8% more damage',col:'#ffd166'},striker:{n:'Precision',d:'4% critical chance',col:'#ff7b72'},scout:{n:'Haste',d:'8% movement speed',col:'#b9a4ff'},medic:{n:'Renewal',d:'0.6% life per second',col:'#80e5aa'}};
const auraOf=p=>AURA_TYPES[archKey(p.char)],auraHas=(p,k)=>!(p.deadT>0||p.respawnT>0)&&G.players.some(q=>!(q.deadT>0||q.respawnT>0)&&archKey(q.char)===k&&dist(p,q)<=AURA_RADIUS);
/* What each weapon level costs. Owner 2026-12-25: level 1 is twice what it was, level 2 three times, level 3 four times, up to eleven times for level 10 */
const UPGRADE_COSTS=[80,180,300,450,650,900,1200,1600,2100,2700].map((c,i)=>c*(i+2)),MAX_WEAPON_TIER=UPGRADE_COSTS.length;
const upgradeLevel=(p,id)=>Math.max(0,Math.min(MAX_WEAPON_TIER,Number.isInteger((p.weaponUpgrades||{})[id])?p.weaponUpgrades[id]:0)),upgradeCost=n=>UPGRADE_COSTS[n]||0;
function upgradeWeapon(id){const p=G.p,kit=kitOf(p);if(typeof id!=='string'||!p.nearSafe)return false;if(kit?id!=='signature':(!Object.prototype.hasOwnProperty.call(WEAPONS,id)||!p.weapons.includes(id)))return false;const n=upgradeLevel(p,id),cost=upgradeCost(n);if(!cost||p.gold<cost)return false;p.gold-=cost;p.weaponUpgrades=p.weaponUpgrades||{};p.weaponUpgrades[id]=n+1;if(!G.swarm)achievementCheck(p);sfxMe(p,'upgrade');dirty();writeSave();return true}
/* Unlocks are personal; the catalog is shared by the browser and server. */
const ACHIEVEMENTS=[
 {id:'story1',group:'Story',n:'First light',d:'Clear a story stage at or beyond stage 1.',key:'beaten',goal:1},
 {id:'story3',group:'Story',n:'Into the fen',d:'Clear a story stage at or beyond stage 3.',key:'beaten',goal:3},
 {id:'story5',group:'Story',n:'Through the marsh',d:'Clear a story stage at or beyond stage 5.',key:'beaten',goal:5},
 {id:'story7',group:'Story',n:'Rust survivor',d:'Clear a story stage at or beyond stage 7.',key:'beaten',goal:7},
 {id:'story10',group:'Story',n:'After the night',d:'Clear stage 10.',key:'beaten',goal:10},
 {id:'kills10',group:'Combat',n:'First patrol',d:'Defeat 10 enemies in a story run.',key:'kills',goal:10},
 {id:'kills50',group:'Combat',n:'Street fighter',d:'Defeat 50 enemies in a story run.',key:'kills',goal:50},
 {id:'kills250',group:'Combat',n:'City defender',d:'Defeat 250 enemies in a story run.',key:'kills',goal:250},
 {id:'kills1000',group:'Combat',n:'Legend of the streets',d:'Defeat 1,000 enemies in a story run.',key:'kills',goal:1000},
 {id:'combo20',group:'Combat',n:'On a roll',d:'Defeat 20 enemies in one combo in a story run.',key:'bestCombo',goal:20},
 {id:'ultimate',group:'Combat',n:'Unleashed',d:'Use an ultimate.',key:'event',goal:1},
 {id:'reaction',group:'Combat',n:'Chain reaction',d:'Trigger an elemental reaction or resonance.',key:'event',goal:1},
 {id:'interrupt',group:'Combat',n:'Not so fast',d:'Interrupt an enemy with an upgraded shield.',key:'event',goal:1},
 {id:'level10',group:'Progression',n:'Finding your feet',d:'Reach level 10 in a story run.',key:'lvl',goal:10},
 {id:'level25',group:'Progression',n:'Seasoned',d:'Reach level 25 in a story run.',key:'lvl',goal:25},
 {id:'weapon2',group:'Progression',n:'Getting sharper',d:'Upgrade a weapon or signature to tier 2 in a story run.',key:'weapon',goal:2},
 {id:'weapon5',group:'Progression',n:'Fully armed',d:'Upgrade a weapon or signature to level 5 in a story run.',key:'weapon',goal:5},
 {id:'weapon10',group:'Progression',n:'Light of dawn',d:'Upgrade a weapon or signature to level 10 in a story run.',key:'weapon',goal:10},
 {id:'boon',group:'Progression',n:'A little help',d:'Choose a checkpoint boon.',key:'event',goal:1},
 {id:'revive',group:'Teamwork',n:'Back on your feet',d:'Revive another player. Multiplayer.',key:'revive',goal:1},
 {id:'partyBoss',group:'Teamwork',n:'Together we stand',d:'Clear a story boss with a party. Multiplayer.',key:'partyBoss',goal:1},
 {id:'teamAbility',group:'Teamwork',n:'Know your role',d:'Use your team ability.',key:'event',goal:1},
 {id:'link',group:'Teamwork',n:'In sync',d:'Link ultimates with another player. Multiplayer.',key:'event',goal:1},
 {id:'teamReaction',group:'Teamwork',n:'Better together',d:'Trigger a reaction with another player. Multiplayer.',key:'event',goal:1},
 {id:'healAlly',group:'Teamwork',n:'Healing hands',d:'Heal an ally with an upgraded healing weapon. Multiplayer.',key:'event',goal:1},
 {id:'freeWeb',group:'Teamwork',n:'Cut loose',d:'Free another player from a web. Multiplayer.',key:'event',goal:1},
 {id:'egg',group:'Encounters',n:'Pest control',d:'Destroy an egg sac before it hatches.',key:'event',goal:1},
 {id:'pillar',group:'Encounters',n:'Pillar breaker',d:'Break a boss arena pillar.',key:'event',goal:1},
 {id:'scrap',group:'Encounters',n:'Scrap collector',d:'Help destroy a disabled Scrap Golem.',key:'event',goal:1},
 {id:'wave1',group:'The Swarm',n:'First wave',d:'Clear wave 1 in the Swarm.',key:'swarmBest',goal:1},
 {id:'wave5',group:'The Swarm',n:'Holding the line',d:'Clear wave 5 in the Swarm.',key:'swarmBest',goal:5},
 {id:'wave10',group:'The Swarm',n:'Against the tide',d:'Clear wave 10 in the Swarm.',key:'swarmBest',goal:10},
 {id:'wave20',group:'The Swarm',n:'Unbreakable',d:'Clear wave 20 in the Swarm.',key:'swarmBest',goal:20},
 {id:'wave30',group:'The Swarm',n:'Still standing',d:'Clear wave 30 in the Swarm.',key:'swarmBest',goal:30}
];
function achievementNotice(p,id){} // Browser and server supply their own presentation.
function achievementValue(p,a){if((p.achievements||{})[a.id])return a.goal;if(a.key==='weapon')return Math.max(0,...Object.keys(p.weaponUpgrades||{}).map(id=>upgradeLevel(p,id)));if(a.key==='event'||a.key==='revive'||a.key==='partyBoss')return 0;return Math.max(0,Number(p[a.key])||0)}
function achievementStore(p){if(G.mp||G.demo)return;try{let all=JSON.parse(localStorage.getItem('dayrim-achievements')||'{}');if(!all||typeof all!=='object'||Array.isArray(all))all={};all[p.char]=p.achievements;localStorage.setItem('dayrim-achievements',JSON.stringify(all))}catch(e){}}
function achievementUnlock(p,id,notify=true){if(p.ai||G.demo||G.pvp||!ACHIEVEMENTS.some(a=>a.id===id)||p.achievements[id])return false;p.achievements[id]=true;if(notify)achievementNotice(p,id);achievementStore(p);return true}
function achievementCheck(p,notify=true){for(const a of ACHIEVEMENTS)if((!notify||!G.swarm||a.key==='swarmBest')&&achievementValue(p,a)>=a.goal)achievementUnlock(p,a.id,notify)}
function achievementInit(p,solo=false){const saved=p.achievements&&typeof p.achievements==='object'&&!Array.isArray(p.achievements)?p.achievements:{};let local={};if(solo)try{local=JSON.parse(localStorage.getItem('dayrim-achievements')||'{}')[p.char]||{};p.swarmBest=Math.max(p.swarmBest||0,JSON.parse(localStorage.getItem('dayrim-swarm-best')||'{}')[p.char]||0)}catch(e){}if(!local||typeof local!=='object'||Array.isArray(local))local={};p.achievements={};for(const a of ACHIEVEMENTS)if(saved[a.id]===true||local[a.id]===true)p.achievements[a.id]=true;achievementCheck(p,false);if(solo)achievementStore(p)}
const STAGES=[
 {n:'Sunrise Hollow',h:6,boss:'Crystal Scurrier',ah:288,r:90,wr:30,big:3,room:600,biome:0},
 {n:'Noonshade Thicket',h:11,boss:'Gloom Eye',ah:300,r:90,wr:30,big:3,room:600,biome:1,thicket:9},
 {islands:8,n:'Duskwater Fen',h:17,boss:'Banshee Phantasm',ah:372,r:90,wr:30,big:3,room:600,biome:2},
 {n:'Webbed Barrow',h:21,boss:'Chitin Horror',ah:336,r:114,wr:38,big:3,room:600,biome:3},
 {n:'Sporefall Marsh',h:5,boss:'Spore Brute',ah:455,r:140,wr:40,big:3.5,room:600,biome:2},
 {n:'Ruined Vale',h:10,boss:'Flesh Amalgam',ah:408,r:114,wr:38,big:3,room:600,biome:1},
 {n:'Rustleaf Woods',h:18,boss:'Rusted Ghoul',ah:420,r:108,wr:36,big:3,room:600,biome:4},
 {n:'Midnight Warrens',h:23,boss:'Cyber Dread',ah:408,r:114,wr:38,big:3,room:600,biome:3},
 {n:'Blightmoor',h:2,boss:'Void Weaver',ah:450,r:108,wr:36,big:3,room:600,biome:5},
 {n:'The Last Night',h:0,boss:'Nameless King',label:'???',ah:880,r:230,wr:46,big:5,room:900,slow:.35,biome:5}
];
const BIOMES=[{g:['#4f8a3f','#5a9a48','#47803a'],d:'#8a7650',w:['#3a3a34','#4a4a42','#22251f'],leaf:['#2f7a3f','#3f9048','#2a6a3a'],wa:['#3d7486','#4a879a','#a8dce4'],flower:['#f0e070','#f08ab0','#e8f0f0']},
 {g:['#5d8f3c','#68a044','#537f36'],d:'#94805a',w:['#4a4438','#5c5546','#2a261f'],leaf:['#3f8a38','#56a040','#2f7030'],wa:['#3f7f8e','#4f93a2','#b4e4e8'],flower:['#f8d048','#ff8a50','#f0f0d0']},
 {g:['#3e6a48','#477850','#355c40'],d:'#5f5a40',w:['#2f3a36','#3e4a44','#1a2220'],leaf:['#2a5f48','#3a7a58','#20503c'],wa:['#2f5a52','#3a6a60','#88b8a8'],flower:['#a0e0d0','#d0a0e8','#e8e8a0']},
 {g:['#3c5238','#465e40','#334830'],d:'#58503c',w:['#2c2c34','#3a3a44','#18181e'],leaf:['#284c34','#346040','#1f3e2a'],wa:['#2c4450','#36525e','#7aa0a8'],flower:['#b0a0d8','#d8d8e8','#90c0c0']},
 {g:['#7a7038','#8a7f42','#6a6030'],d:'#7a5e3c',w:['#4a3c30','#5c4c3c','#2a211a'],leaf:['#a8682a','#c88a30','#8a4a24'],wa:['#3c5e66','#4a6e74','#a8c8c0'],flower:['#f0a040','#e05a30','#f0e090']},
 {g:['#3a3648','#443f54','#30293c'],d:'#4c4050',w:['#26222f','#352f40','#14111a'],leaf:['#3a2f5a','#4c3a70','#2c2448'],wa:['#3a3460','#463f72','#9a8ad8'],flower:['#c080ff','#70e0c0','#ff70a0']}];
const SLOTS=['armor','clothes','tool'];
const BASES={armor:['Kevlar Vest','Riot Plate','Leather Guard','Steel Plate','Ceramic Vest'],clothes:['Trench Coat','Hoodie','Tracksuit','Work Jacket','Black Suit','Running Shoes'],tool:['Flashlight','Wrench Set','Police Radio','Lockpicks','Tool Belt','Field Kit']};
const PRE=['Rusted','Blessed','Night-Worn','Scarred','Cursed','Polished','Back-Alley','Midnight','Reinforced','Custom'];
const SUF=['of the Alley','of Last Call','of the Precinct','of the Ninth Ward','of Black Rain','of the Underpass','of Neon Row','of Dawn Patrol'];
const AFF={dmg:{l:'damage',v:i=>1+i*.8,w:3,f:v=>'+'+v.toFixed(0)},hp:{l:'life',v:i=>6+i*4,w:.55,f:v=>'+'+v.toFixed(0)},armor:{l:'armor',v:i=>2+i*1.3,w:2,f:v=>'+'+v.toFixed(0)},crit:{l:'crit',v:i=>.012+Math.min(.04,i*.003),w:120,f:v=>'+'+(v*100).toFixed(1)+'%'},speed:{l:'speed',v:i=>3+Math.min(10,i*.6),w:1.1,f:v=>'+'+v.toFixed(0)},leech:{l:'life per hit',v:i=>.3+i*.1,w:9,f:v=>'+'+v.toFixed(1)},regen:{l:'mana/sec',v:i=>.5+i*.12,w:6,f:v=>'+'+v.toFixed(1)},mana:{l:'mana',v:i=>5+i*2.2,w:.5,f:v=>'+'+v.toFixed(0)}};
const RAR=[{n:'Common',c:'#d9d4c2'},{n:'Uncommon',c:'#7cc7f2'},{n:'Rare',c:'#e8c95c'},{n:'Legendary',c:'#ff8f6b'}];
/* Every skill trains to rank 100, one point per level and two per boss. */
const SKILL_MAX=100,CRIT_CAP=.6;
const SKILLS=[
 {id:'power',n:'Melee Training',d:'+8% melee, shield and healing-weapon damage per rank',max:SKILL_MAX},
 {id:'aim',n:'Marksmanship',d:'+8% ranged-weapon damage per rank',max:SKILL_MAX},
 {id:'spell',n:'Spellcraft',d:'+10% spell and signature-move damage per rank',max:SKILL_MAX},
 {id:'guard',n:'Shield Drill',d:'+12% armor while shielding',max:SKILL_MAX},
 {id:'mend',n:'First Aid',d:'+10% self-healing from E and healing weapons per rank',max:SKILL_MAX},
 {id:'tough',n:'Toughness',d:'+6% maximum life',max:SKILL_MAX},
 {id:'foot',n:'Footwork',d:'+2% move speed',max:SKILL_MAX},
 {id:'focus',n:'Focus',d:'+1 mana per second',max:SKILL_MAX},
 {id:'crit',n:'Precision',d:'+1.5% critical chance',max:SKILL_MAX},
 {id:'leech',n:'Second Wind',d:'+0.5 life per hit',max:SKILL_MAX}
];
const GYM=[{id:'str',n:'Strength drills',d:'+2 base damage'},{id:'end',n:'Endurance run',d:'+15 maximum life'},{id:'agi',n:'Agility course',d:'+2 move speed'}];
const SHOP=[{id:'potions',n:'Potion',d:'Heals 45% of your life',base:18},{id:'fast',n:'Fast Pill',d:'40% faster for 20 seconds',base:30},{id:'magic',n:'Magic Pill',d:'Double damage for 20 seconds',base:40},{id:'stamina',n:'Stamina Tonic',d:'Refills your stamina',base:20}];
const QUIPS=['Stay safe out there!','Is it always like this?','Did you see that?!','Thank goodness you are here.','Traffic is awful today.','Coffee? No time?','Nice boots.','I saw something by the plaza.'];
const stageScale=s=>Math.pow(1.38,s-1),recLevel=s=>s*3,quota=s=>Math.ceil((8+(s-1)*4)*partyScale().quota);
/* Enemy health is set in hits, not in a number that runs away from the player: a weak minion
   takes REC_HITS hits from a player at the stage's recommended level, at every stage. The unit
   keeps the old "55 per stage" slot so every archetype keeps the ratio it was tuned with. */
const REC_HITS=2.2;
/* Later tiers add measured power without growing swings into a full circle. */
const MELEE_UP=[1,1.2,1.5,1.7,1.9,2.1,2.25,2.4,2.55,2.7,3],MELEE_REACH_STEP=12,MELEE_ARC_STEP=.25;
const meleeReach=(w,n)=>w.reach+Math.min(n,3)*MELEE_REACH_STEP,meleeArc=n=>1.1+Math.min(n,2)*MELEE_ARC_STEP;
const PIERCING_WEAPONS=new Set(['pistol','bow']);
const GUN_UP=[{angles:[0],damage:1},{angles:[-.18,0,.18],damage:.4},{angles:[-.36,-.18,0,.18,.36],damage:.3},{angles:[-.36,-.18,0,.18,.36],damage:.34},{angles:[-.36,-.18,0,.18,.36],damage:.38},{angles:[-.36,-.18,0,.18,.36],damage:.42},...[.45,.48,.51,.54,.6].map(damage=>({angles:[-.36,-.18,0,.18,.36],damage}))];
const SPELL_UP=[{angles:[0],damage:1,blast:44},{angles:[-.18,0,.18],damage:.45,blast:56},{angles:[-.36,0,.36],damage:.45,blast:68},{angles:[-.36,0,.36],damage:.5,blast:72},{angles:[-.36,0,.36],damage:.55,blast:76},{angles:[-.36,0,.36],damage:.6,blast:80},...[[.64,84],[.68,88],[.72,92],[.76,96],[.85,104]].map(([damage,blast])=>({angles:[-.36,0,.36],damage,blast}))];
const recDamage=s=>11+2.6*recLevel(s);
/* L: the enemy's level, the stage's recommended level unless it follows the party */
const mobUnit=(s,L=recLevel(s))=>(11+2.6*L)*REC_HITS/.6;
/* Enemy damage is set in hits to down a player at the recommended level, like enemy life is set in hits to kill. The old curve left 20 or more weak hits on early stages. Later stages keep the old curve where it is already harsher. Life and armor follow recalc. */
const WEAK_HITS_TO_DOWN=[10,8,7];
/* Blows are measured against the life a character with an even share has (VITAL), so the hits it takes stay the same at every level */
const mobHit=(s,L=recLevel(s))=>{const hp=VITAL.hp[0]+L*VITAL.hp[1],ar=L*1.6,hits=WEAK_HITS_TO_DOWN[Math.min(s,WEAK_HITS_TO_DOWN.length)-1];return Math.max(11*Math.pow(1.36,s-1),hp/((1-ar/(ar+60))*.7*hits))};
const bossHp=s=>3600*Math.pow(1.47,s-1),bossDmg=s=>36*Math.pow(1.33,s-1);
/* Enemies carry the stage's recommended level; tougher kinds sit a few levels above it. Their life and damage above follow the same stage. */
const enemyLevel=e=>e.lvl||recLevel(G.stage)+(e.kind==='boss'?4:e.vill?3:e.elite||e.mob==='strong'?1:0);
const xpNeed=l=>Math.round(34*Math.pow(1.17,l-1));

/* How each monster moves. step: leg lift, legV: where legs begin (0 top, 1 bottom), rate: step speed, bob: body bounce,
   float: hover height, wave/waveK: cloth ripple, radial: outer-edge writhing, arms: arm raise, jerk: robotic stepped timing */
const BOSS_STYLE={
 skitter:{step:5,legV:.42,rate:2.4,bob:1.5,arms:5,jitter:1.1},
 tentacle:{float:7,radial:7,rate:1,arms:0},
 ghost:{float:6,wave:8,waveK:7,arms:10,rate:1},
 heavy:{step:9,legV:.62,rate:1,bob:3.5,arms:15,sway:.035},
 knight:{step:7,legV:.6,rate:1.15,bob:2.2,arms:17,sway:.02},
 mech:{step:6,legV:.55,rate:1.5,bob:2,arms:11,jerk:.09},
 king:{float:3,wave:6,waveK:5,radial:3,arms:13,rate:1}
};
const STYLE_OF={Skeleton:'knight','Bone Goliath':'heavy',Voidling:'skitter','Void Goliath':'heavy','Toxin Grunt':'knight','Toxin Enforcer':'heavy','Crystal Scurrier':'skitter','Gloom Eye':'tentacle','Banshee Phantasm':'ghost','Chitin Horror':'skitter','Spore Brute':'heavy','Flesh Amalgam':'heavy','Rusted Ghoul':'knight','Cyber Dread':'mech','Void Weaver':'ghost','Nameless King':'king'};
const BOSS_RATE=e=>BOSS_STYLE[STYLE_OF[e.art]].rate*.75;
/* ---------- State ---------- */
let G,W=800,H=500,dpr=1,zoom=1,touchMode=false,chosen='Detective',selTab='hero',menuTab='skills',confirmNew=false,swarmPick=false;
/* moveRot: the voxel preview turns the movement keys to match its camera (always 0 on the server) */
let moveRot=0;
const keys=new Set(),mouse={x:0,y:0,left:false,right:false},joy={on:false,id:null,ox:0,oy:0,dx:0,dy:0},touchHold={slash:false};
const mini=document.createElement('canvas');mini.width=MW;mini.height=MH;const mctx=mini.getContext('2d');
function setMapSize(w,h){MW=w;MH=h;[HAVEN.w,HAVEN.d]=HAVEN_SIZE[w===STORY_MW?'story':'stage'];HAVEN.cor=w===STORY_MW?24:34;[HAVEN.back,HAVEN.ty]=w===STORY_MW?[-126,-85]:[-177,-156];if(mini.width!==w||mini.height!==h){mini.width=w;mini.height=h}}
/* characters that were renamed: old saves and choices load as the new one */
const RENAMED={'Hero Shadow':'Gunslinger'};
try{let c=localStorage.getItem('dayrim-char');if(RENAMED[c])c=RENAMED[c];if(c&&archKey(c)){chosen=c;selTab=factionOf(c)}}catch(e){}
function readSave(){try{const r=JSON.parse(localStorage.getItem('dayrim-save')||'null');if(r&&RENAMED[r.char])r.char=RENAMED[r.char];return r&&archKey(r.char)?r:null}catch(e){return null}}
/* Starting a Swarm run builds a character and enters a stage, which would normally save. Hold saves until the run is marked. */
let saveHold=false;
/* the weapon to keep: never one that was only picked up */
const heldArm=p=>{const w=p.wb?p.wbPrev:p.weapon===HELLGUN.id?p.hgPrev:null;return w===null?p.weapon:(p.weapons||[]).includes(w)?w:'fists'};
function writeSave(){if(!G||G.demo||G.mp||G.swarm||G.story||G.relax||saveHold)return;const p=(G.players||[]).find(q=>!q.ai)||G.p;try{localStorage.setItem('dayrim-save',JSON.stringify({char:p.char,lvl:p.lvl,xp:p.xp,gold:p.gold,potions:p.potions,fast:p.fast,magic:p.magic,stamina:p.stamina||0,gear:p.gear,bag:p.bag,weapons:p.weapons,weapon:heldArm(p),skills:p.skills,train:p.train,sp:p.sp,kills:p.kills,rage:p.rage,bestCombo:p.bestCombo,stage:G.stage,runBoons:p.runBoons,weaponUpgrades:p.weaponUpgrades,achievements:p.achievements,secondWind:!!p.secondWind,maxStage:p.maxStage,beaten:p.beaten}))}catch(e){}}
function clearSave(){try{localStorage.removeItem('dayrim-save')}catch(e){}}

/* ---------- Audio ---------- */
let ac=null,muted=false;
const SFX={slash:[240,90,.07,'sawtooth'],hit:[150,70,.06,'square'],bolt:[540,170,.18,'sine'],loot:[660,1020,.16,'triangle',.13],hurt:[120,55,.16,'sawtooth'],level:[440,920,.35,'triangle',.17],dash:[280,720,.1,'triangle',.17],pull:[90,300,.3,'sine'],boom:[110,40,.3,'square'],shot:[900,300,.06,'square'],lock:[1200,1800,.12,'sine',.12],charge:[300,900,.5,'triangle',.07],jump:[240,520,.13,'triangle',.15],land:[130,58,.09,'sawtooth',.11],splash:[620,140,.24,'triangle',.12],snipe:[1400,320,.16,'sawtooth'],door_open:[95,190,.2,'sawtooth',.12],door_shut:[150,55,.13,'sawtooth',.13],draw:[1100,2600,.16,'triangle',.08],stow:[900,260,.15,'triangle',.1],menu:[620,760,.05,'triangle',.12],hover:[880,900,.03,'sine',.08]};
/* the fifth number is how loud (0.04 without one): next to the weapon packs the small sounds were some 25 dB too soft to be heard in a fight (measured 2026-12-25) */
/* A bell: a struck tone, its overtones and a long fall. No recorded file */
const BELL_TONES=[[1,.07,2.4],[2.01,.045,1.7],[2.4,.035,1.3],[3.02,.025,.9],[4.1,.018,.5]];
function bellSound(base,k){for(const [m,v,d] of BELL_TONES)tone(base*m,base*m*.995,d*k,'sine',v*k)}
/* The spirit wolf (owner request 2026-12-07): its howl when it is called ("auwwww") and a fierce dog's snarl and bark when it
   attacks. Made here from tones, noise and two vowel filters, so there is no recorded file. A voice glides up into the "ah",
   holds with a shake as the vowel closes to "oo", then falls away; a second voice an octave up gives it the wolf's thin edge. */
const WOLF_HOWL={d:1.9,f:[250,520,560,300],t:[.32,1.25],vib:[5.6,13],vol:.11},WOLF_BARK={d:.4,f:[430,150],rattle:34,vol:.17,gap:140};
let wolfBarkAt=0;
function vowelOut(src,from,to,d,now,g){for(const [a,b,q] of [[from[0],to[0],6],[from[1],to[1],8]]){const f=ac.createBiquadFilter();f.type='bandpass';f.Q.value=q;f.frequency.setValueAtTime(a,now);f.frequency.linearRampToValueAtTime(b,now+d*.75);src.connect(f).connect(g)}}
function wolfHowl(){const H=WOLF_HOWL,now=ac.currentTime,d=H.d,g=ac.createGain();g.gain.setValueAtTime(.0001,now);g.gain.exponentialRampToValueAtTime(H.vol,now+.28);g.gain.linearRampToValueAtTime(H.vol*.8,now+H.t[1]);g.gain.exponentialRampToValueAtTime(.0001,now+d);g.connect(mainOut());
  const lfo=ac.createOscillator();lfo.frequency.value=H.vib[0];
  for(const [m,type,v] of [[1,'sawtooth',1],[2,'triangle',.35]]){const o=ac.createOscillator(),og=ac.createGain(),lg=ac.createGain();o.type=type;og.gain.value=v;
    o.frequency.setValueAtTime(H.f[0]*m,now);o.frequency.linearRampToValueAtTime(H.f[1]*m,now+H.t[0]);o.frequency.linearRampToValueAtTime(H.f[2]*m,now+H.t[1]);o.frequency.exponentialRampToValueAtTime(H.f[3]*m,now+d);
    lg.gain.setValueAtTime(0,now);lg.gain.linearRampToValueAtTime(H.vib[1]*m,now+.7);lfo.connect(lg).connect(o.frequency);o.connect(og);vowelOut(og,[820,1250],[420,820],d,now,g);o.start(now);o.stop(now+d+.05)}
  lfo.start(now);lfo.stop(now+d+.05)}
function wolfBark(){const B=WOLF_BARK,t0=performance.now();if(t0-wolfBarkAt<B.gap)return;wolfBarkAt=t0;const now=ac.currentTime,d=B.d,g=ac.createGain();
  g.gain.setValueAtTime(.0001,now);g.gain.exponentialRampToValueAtTime(B.vol,now+.012);g.gain.linearRampToValueAtTime(B.vol*.7,now+d*.5);g.gain.exponentialRampToValueAtTime(.0001,now+d);g.connect(mainOut());
  // the snarl: a rough low voice shaken by a fast rattle; the bark: its pitch drops while a breath of noise opens it
  const o=ac.createOscillator(),r=ac.createOscillator(),rg=ac.createGain(),am=ac.createGain();o.type='sawtooth';o.frequency.setValueAtTime(B.f[0]*(.9+Math.random()*.2),now);o.frequency.exponentialRampToValueAtTime(B.f[1],now+d*.6);
  r.frequency.value=B.rattle;rg.gain.value=.45;am.gain.value=.6;r.connect(rg).connect(am.gain);o.connect(am);vowelOut(am,[900,1400],[600,1000],d,now,g);
  const len=Math.floor(ac.sampleRate*.12),b=ac.createBuffer(1,len,ac.sampleRate),c=b.getChannelData(0);for(let i=0;i<len;i++)c[i]=(Math.random()*2-1)*(1-i/len);
  const n=ac.createBufferSource(),f=ac.createBiquadFilter(),ng=ac.createGain();n.buffer=b;f.type='bandpass';f.frequency.value=1500;f.Q.value=1.2;ng.gain.value=.5;n.connect(f).connect(ng).connect(g);
  o.start(now);o.stop(now+d+.02);r.start(now);r.stop(now+d+.02);n.start(now)}
/* Treasure and the secret stash's gun (owner request 2026-12-07), all made here from tones and filtered noise, so there is no
   recorded file. chest: a latch click, a creak, the lid's thump and a sparkle of coins (chest_rare adds a shimmer and a soft
   chord); stash: a deep boom, a rush of fire, a dark chord and a bright bell with rising chimes; hgfire: one round, a sharp
   crack, a thump, the crank's clack and a fiery crackle; hghit and hgboss: a round burning into a foe (heavier on a boss);
   hgburn: a burning foe's crackle; hgpick, hgdrop, hgout: the gun taken (clanks, a ratchet, ignition), dropped, and spent. */
let SNB=null;const sndAt={};
const sndNoise=()=>SNB||(SNB=(()=>{const n=ac.sampleRate,b=ac.createBuffer(1,n,n),c=b.getChannelData(0);for(let i=0;i<n;i++)c[i]=Math.random()*2-1;return b})());
function sNz(at,d,type,f0,f1,q,v){const t=ac.currentTime+at,s=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain();s.buffer=sndNoise();s.loop=true;f.type=type;f.Q.value=q;f.frequency.setValueAtTime(f0,t);f.frequency.exponentialRampToValueAtTime(f1,t+d);
  g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v,t+Math.min(.01,d*.2));g.gain.exponentialRampToValueAtTime(.0001,t+d);s.connect(f).connect(g).connect(mainOut());s.start(t,Math.random()*.5);s.stop(t+d+.05)}
function sOsc(at,d,type,f0,f1,v,att=.005,lp=0){const t=ac.currentTime+at,o=ac.createOscillator(),g=ac.createGain();o.type=type;o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(f1,t+d);
  g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v,t+att);g.gain.exponentialRampToValueAtTime(.0001,t+d);if(lp){const f=ac.createBiquadFilter();f.type='lowpass';f.frequency.value=lp;o.connect(f).connect(g)}else o.connect(g);g.connect(mainOut());o.start(t);o.stop(t+d+.02)}
const LOOT_SND={
 /* the quiet moments that had no sound (owner 2026-12-25: "check again, all situations for the sound"): buying, a skill, training, a stronger weapon, an award, the shield
    going up, sitting or lying down; and Warzone's flags and result (vsHear in arena.js) */
 buy:()=>{sNz(0,.03,'highpass',4200,3600,.8,.1);sOsc(.01,.16,'triangle',1568,1560,.06);sOsc(.09,.24,'triangle',2093,2085,.06)},
 learn:()=>{[659,880,1175,1568].forEach((f,i)=>sOsc(i*.07,.34,'sine',f,f*1.003,.05))},
 train:()=>{for(const t of [0,.17]){sOsc(t,.14,'sine',150,58,.2);sNz(t,.06,'bandpass',1300,700,.9,.2)}sOsc(.32,.3,'triangle',440,880,.12)},
 upgrade:()=>{for(const t of [0,.2]){sNz(t,.03,'highpass',3600,3000,.8,.16);[1180,1770,2950].forEach((f,i)=>sOsc(t,.42-i*.1,'triangle',f,f*.995,.05/(i+1),.003))}[784,988,1319].forEach((f,i)=>sOsc(.42+i*.08,.4,'sine',f,f,.05))},
 award:()=>{[784,1047,1319].forEach((f,i)=>sOsc(i*.1,.5,'triangle',f,f,.05));sOsc(.32,.8,'sine',1568,1565,.05)},
 guard:()=>{sNz(0,.16,'bandpass',900,2600,1.2,.16);sOsc(0,.2,'triangle',330,660,.09)},
 rest:()=>{sNz(0,.34,'lowpass',760,300,.7,.09);sNz(.16,.3,'lowpass',520,240,.7,.06)},
 flag_got:()=>{sNz(0,.16,'bandpass',700,1600,1.1,.1);[523,784].forEach((f,i)=>sOsc(.05+i*.12,.3,'triangle',f,f,.08))},
 flag_lost:()=>{for(const t of [0,.26])[740,554].forEach((f,i)=>sOsc(t+i*.11,.13,'square',f,f*.99,.045))},
 flag_drop:()=>{sOsc(0,.2,'sine',150,55,.2);sNz(0,.22,'bandpass',1700,600,1,.2);sOsc(.02,.2,'triangle',620,410,.09)},
 flag_home:()=>{[784,1047].forEach((f,i)=>sOsc(i*.13,.42,'sine',f,f,.07))},
 flag_score:()=>{[523,659,784,1047].forEach((f,i)=>sOsc(i*.1,i>2?.7:.24,'triangle',f,f,.09));sNz(.3,.5,'highpass',5000,7000,.7,.03)},
 flag_against:()=>{[494,415,330].forEach((f,i)=>sOsc(i*.16,.36,'sawtooth',f,f*.99,.05,.01,1300))},
 vs_win:()=>{[523,659,784].forEach((f,i)=>sOsc(i*.13,.26,'triangle',f,f,.1));for(const f of [523,659,784,1047])sOsc(.42,1.5,'triangle',f,f,.06,.02);sNz(.42,.9,'highpass',5200,7600,.7,.035)},
 vs_lose:()=>{[392,349,311,233].forEach((f,i)=>sOsc(i*.22,i>2?1.2:.34,'sawtooth',f,f*.985,.06,.02,2000));sOsc(.66,1.2,'sine',116,87,.14)},
 chest:()=>{sNz(0,.03,'highpass',3200,3000,.7,.22);sNz(.03,.2,'bandpass',620,380,7,.12);sOsc(.2,.13,'sine',170,60,.14);[1047,1319,1568,2093].forEach((f,i)=>sOsc(.24+i*.06,.28,'triangle',f,f*.995,.05))},
 chest_rare:()=>{LOOT_SND.chest();[2637,3136,3951].forEach((f,i)=>sOsc(.5+i*.05,.5,'sine',f,f,.035));[440,554,659].forEach(f=>sOsc(.3,.9,'sine',f,f,.025,.12))},
 stash:()=>{sOsc(0,.9,'sine',72,34,.28,.01);sNz(0,.55,'lowpass',260,120,.7,.3);sNz(.05,1.3,'bandpass',300,2600,1.4,.14);
   [146.8,174.6,220,293.7].forEach((f,i)=>sOsc(.08,2.2,'sawtooth',f*(1+i*.002),f*.98,.035,.35,900));
   [1,2.76,5.4].forEach((m,i)=>sOsc(.5,1.5-i*.3,'sine',880*m,880*m*.998,.07/(i+1),.004));for(let i=0;i<8;i++){const f=1200*Math.pow(1.13,i);sOsc(.62+i*.04,.25,'sine',f,f,.03)}},
 hgfire:()=>{const k=.92+Math.random()*.16;sNz(0,.05,'bandpass',1900*k,1200*k,.9,.32);sOsc(0,.075,'sine',150*k,52,.24);sOsc(0,.016,'square',900*k,700*k,.04);sNz(.012,.13,'highpass',2600,4200,.6,.07);sNz(0,.1,'lowpass',420,200,.8,.12)},
 hghit:()=>{sNz(0,.12,'highpass',4200,6000,.7,.11);sOsc(0,.06,'sine',230,90,.11);sNz(.02,.06,'bandpass',1300,900,3,.06)},
 hgboss:()=>{sOsc(0,.15,'sine',120,44,.2);sNz(0,.22,'lowpass',620,240,.8,.2);sNz(.01,.2,'highpass',3800,5600,.7,.11)},
 hgburn:()=>{for(let i=0;i<3;i++)sNz(i*.02+Math.random()*.02,.012,'highpass',3200,3000,.7,.09);sNz(0,.26,'lowpass',320,180,.7,.05)},
 hgpick:()=>{sOsc(0,.05,'square',420,300,.06);sNz(0,.05,'bandpass',2500,2000,2,.16);sOsc(.1,.05,'square',380,280,.06);sNz(.1,.05,'bandpass',2300,1900,2,.14);for(let i=0;i<6;i++)sNz(.18+i*.05,.008,'highpass',3000,3000,.7,.12);sNz(.2,.55,'bandpass',200,1900,1.2,.16);sOsc(.2,.6,'sawtooth',60,95,.06,.08,500)},
 hgdrop:()=>{sOsc(0,.16,'sine',120,48,.2);sNz(0,.07,'bandpass',1800,1300,2,.14)},
 hgout:()=>{for(let i=0;i<4;i++)sNz(i*.08,.01,'highpass',2600,2600,.7,.08);sNz(.34,.6,'highpass',1500,900,.6,.08);sOsc(.34,.5,'sine',300,80,.06)}};
/* a burst of rounds or burns plays at most this often (ms), so many at once never pile up */
const LOOT_GAP={hgfire:45,hghit:40,hgboss:50,hgburn:140};
/* how much louder than they are written above, so they are heard beside the weapon packs */
const LOOT_VOL={chest:2,chest_rare:2,buy:3.5,learn:2,upgrade:2.5,award:2.5,guard:2.6,rest:4,flag_got:3,flag_lost:6,flag_drop:1.6,flag_home:2.5,flag_score:3.5,flag_against:5,vs_win:2,vs_lose:2.2};
function lootSnd(n){const g=LOOT_GAP[n];if(g){const t0=performance.now();if(t0-(sndAt[n]||0)<g)return;sndAt[n]=t0}const k=LOOT_VOL[n];if(!k){LOOT_SND[n]();return}
  const out=mainOut(),b=ac.createGain(),was=softBus;b.gain.value=k;b.connect(out);softBus=b;try{LOOT_SND[n]()}finally{softBus=was}}
/* Everything you hear goes through this one gain (owner request 2026-12-22: "turn all current music, sound and ambience down to 70%") */
const MASTER_VOL=.7,/* the player's own volumes on top (settings.js) */SND={all:1,mus:1};let mainBus=null,fxBus=null,softBus=null;/* softBus: where the sounds of somebody farther away go while they are made (sfxFrom in armory.js) */
function masterOut(){if(!mainBus||mainBus.context!==ac){mainBus=ac.createGain();mainBus.gain.value=MASTER_VOL*SND.all;mainBus.connect(ac.destination)}return mainBus}
/* Everything that is heard goes here, except the music, the announcer and the lines of the ultimates: those go straight to masterOut, so that a line can make all else softer (lineDuck) */
function mainOut(){if(softBus)return softBus;if(!fxBus||fxBus.context!==ac){fxBus=ac.createGain();fxBus.connect(masterOut())}return fxBus}
/* While the name of an ultimate is spoken the strikes are 9 dB softer, about half as loud, and the line 3 dB louder (owner 2026-12-26: "Use all suggestions"). They were 11 dB
   louder than it and covered it. sec: how long; k: how near its speaker is, 0 to 1 */
const LINE={vol:1.27,duck:9,down:.03,up:.06};let lineEnd=0;const LINE_LEN=new WeakMap();
function lineLen(b){let n=LINE_LEN.get(b);if(n===undefined){const c=b.getChannelData(0);let i=c.length-1;while(i>0&&Math.abs(c[i])<.01)i--;LINE_LEN.set(b,n=i/b.sampleRate)}return n}
function lineDuck(sec,k=1){mainOut();const g=fxBus.gain,now=ac.currentTime,own=now>=lineEnd;lineEnd=Math.max(own?0:lineEnd,now+sec);LINE.to=own?Math.pow(10,-LINE.duck*k/20):Math.min(LINE.to,Math.pow(10,-LINE.duck*k/20));g.cancelScheduledValues(now);g.setTargetAtTime(LINE.to,now,LINE.down);g.setTargetAtTime(1,lineEnd,LINE.up)}
function sfx(n){if(muted||!ac)return;if(typeof playAsset==='function'&&playAsset(n))return;if(LOOT_SND[n]){try{lootSnd(n)}catch(e){}return}if(n==='bell'||n==='bell_strike'){bellSound(n==='bell'?196:262,n==='bell'?1:.55);return}if(n==='wolf_howl'||n==='wolf_bite'){try{(n==='wolf_howl'?wolfHowl:wolfBark)()}catch(e){}return}try{const [a,b,d,t,v=.04]=SFX[n],o=ac.createOscillator(),g=ac.createGain(),now=ac.currentTime;o.type=t;o.frequency.setValueAtTime(a,now);o.frequency.exponentialRampToValueAtTime(b,now+d);g.gain.setValueAtTime(v,now);g.gain.exponentialRampToValueAtTime(.001,now+d);o.connect(g).connect(mainOut());o.start(now);o.stop(now+d)}catch(e){}}
/* What somebody's weapon or voice does at this moment (the owner's sounds, 2026-12-25): o who, w what ('attack', 'release', 'draw', 'holster', 'struck', 'guard', 'block',
   'hurt', 'downed', 'die', 'spot', 'swing', 'ability', 'ult', 'roar', 'phase', 'surf'), old the sound it had before, for whoever has none of their own, v who struck them, or what
   the weapon struck, at x,y. Here it is only the old sound: the browser's own is in armory.js, and a room's server sends it on (sim-glue.js) */
function cue(o,w,old,v,x,y){if(old)sfx(old)}
/* Whose sound it is. SNDP is the player who is acting just now: what somebody else does is softer the farther away they are (sfxFrom in armory.js). sfxBy: a sound of q's;
   sfxMe: only p hears it (a level, a full rage, something bought); sfxAll: everybody does, wherever they stand (the boss gate, a wave, nightfall). A room's server sends each to whom it is for */
let SNDP=null;
function sfxBy(q,n){const a=SNDP,g=G.p;SNDP=G.p=q;try{sfx(n)}finally{SNDP=a;G.p=g}}
function sfxMe(p,n){if(p===G.players[0])sfxBy(p,n)}
function sfxAll(n){const a=SNDP;SNDP=null;try{sfx(n)}finally{SNDP=a}}
function audioOn(){if(ac){if(ac.state!=='running'&&ac.state!=='closed')ac.resume().catch(()=>{});return}try{ac=new (window.AudioContext||window.webkitAudioContext)();loadVoices();if(typeof loadSounds==='function')loadSounds()}catch(e){}}

/* ---------- Items ---------- */
function makeItem(slot,ilvl,rar,owner){
  const base=pick(BASES[slot]),aff={},j=()=>rnd(.85,1.15);
  if(slot==='armor'){aff.hp=(8+ilvl*7)*j();aff.armor=(2+ilvl*2)*j()}
  if(slot==='clothes'){aff.hp=(4+ilvl*3.5)*j();aff.speed=(2+ilvl*.5)*j()}
  if(slot==='tool'){aff.mana=(6+ilvl*2.5)*j();aff.crit=(.01+ilvl*.002)*j()}
  Object.keys(AFF).sort(()=>Math.random()-.5).slice(0,rar).forEach(k=>{aff[k]=(aff[k]||0)+AFF[k].v(ilvl)*rnd(.75,1.25)});
  let name=base;if(rar===0)name='Worn '+base;if(rar===1)name=pick(PRE)+' '+base;if(rar>=2)name=pick(PRE)+' '+base+' '+pick(SUF);
  if(owner)name=owner+"'s "+(rar===0?base:rar===1?name:pick(PRE)+' '+base);
  return{slot,rar,name,aff,ilvl,score:Object.entries(aff).reduce((s,[k,v])=>s+v*AFF[k].w,0)};
}
const rollRarity=b=>{const r=Math.random()-b;return r<.006?3:r<.04?2:r<.22?1:0};
const itemInfo=it=>Object.entries(it.aff).map(([k,v])=>AFF[k].f(v)+' '+AFF[k].l).join(', ');
const salvage=it=>Math.max(2,Math.round(it.score*.25*(it.rar+1)));

/* ---------- City generation ---------- */
/* Procedural wilderness: cellular-automata cliffs, carved clearings joined by winding trails, then scattered vegetation. */
/* GRAPHIC_UP_PLAN Phase 3 (owner 2026-12-17). RIVER.bridges: how many bridges cross the river on Stages 1 to 10 (the look sheet); end: no bridge
   within this many rows of the waterfall's pool or the locked end; apart: bridges keep this share of the map's height between them. LAKE: n, how many lakes
   (times the map's scale); rx, ry: their half-widths in tiles (the low end keeps every lake at least 10 by 8 tiles); clear: tiles kept free
   round the start and the boss clearing, beyond the lake's own size; shore: tiles kept between a lake and the river; tries: spots tried each. */
const RIVER={bridges:[1,2,2,1,1,2,1,2,1,2],end:4,apart:.3},LAKE={n:[1,2],rx:[5,8],ry:[4,6],clear:8,shore:4,tries:50};
/* Phase 4 (owner 2026-12-17). FALL: the waterfall at the river's head, by the north edge. face: the row of the cliff's face; cliff: how far the
   cliff reaches each side of the fall, in tiles; cave: the cave's half-width and half-depth behind the face; pool: the plunge pool's
   half-width and half-depth. END: the locked end by the south edge. rows: the rows above the border where the river runs on out of reach;
   gorge: the rock each side of it there. */
const FALL={face:12,cliff:11,cave:[6,3],pool:[5,3]},END={rows:4,gorge:2};
/* The ten maps (owner request 2026-12-22): every stage is one fixed map, the same each time it loads, with its own layout. Until then each
   visit built a new random one. home: the castle's tile; boss: the boss ground's; river: where the river runs, as a share of the map's
   width (it winds up to about 12 tiles either way); tower: the watchtower's tile, near the middle, moved off the river if it must; seed:
   the stream the rest of the map grows from (trails, hills, lakes, woods), picked by looking at the ten. */
const STAGE_PLAN=[
  {home:[15,62],boss:[142,30],river:.5,mid:[93,50],tower:[134,92],seed:1101},{home:[20,92],boss:[139,18],river:.42,mid:[84,60],tower:[130,90],seed:2202},
  {home:[138,20],boss:[16,88],river:.57,mid:[70,50],tower:[24,20],seed:3303},{home:[16,18],boss:[141,92],river:.6,mid:[74,62],tower:[134,20],seed:4404},
  {home:[135,90],boss:[18,22],river:.46,mid:[88,47],tower:[24,90],seed:5505},{home:[33,54],boss:[132,56],river:.52,mid:[70,42],tower:[131,23],seed:6606},
  {home:[139,56],boss:[14,54],river:.42,mid:[82,66],tower:[27,22],seed:7707},{home:[28,95],boss:[128,16],river:.55,mid:[72,58],tower:[133,88],seed:8808},
  {home:[128,17],boss:[28,94],river:.45,mid:[86,44],tower:[22,24],seed:9909},{home:[17,38],boss:[137,76],river:.54,mid:[68,64],tower:[129,19],seed:10010}];
/* ---- Hills (owner request 2026-12-22, b4) ----
   Every stage has two or three hills about as big as the waterfall's, each of its own size, that everybody can walk up: a flat top, a shelf or two
   on the way where you can stop, and a dip to walk down into. n: how many, a, b: half their length and width in tiles, h: their height. What waits
   on a flat place (sites): a villager's camp, a band of enemies, or nothing. The ground under them is ordinary open ground, so walking, fights
   and shots work as on the flat; hillZ says how high it lies, and the drawing (land.js, the camera, effects) takes it from there.
   They come from the stage's seed on a stream of their own, so the rest of each map stays as it was. */
const HILLS={n:[2,3],a:[9,15],b:[8,12],h:[80,155],near:760,band:[3,4]};
/* Each stage's hills have a form of their own (look sheet, "Land"; Z-231), in the order of STAGE_PLAN; Stage 1 keeps HILLS' own soft ones. form: steep
   (climbs fast to a broad top), mound (a round barrow), bumpy, terrace (three steps), gentle, crag (two cliffs), or the plain one. dip: how
   much deeper the hollow in it is. */
const HILL_LOOK=[{},{a:[9,14],b:[7,10],h:[115,175],form:'steep'},{a:[10,15],b:[8,11],h:[44,64]},{a:[9,12],b:[9,12],h:[80,125],form:'mound'},{a:[9,14],b:[8,12],h:[55,90],form:'bumpy'},
  {h:[85,140],form:'terrace'},{a:[10,16],b:[9,12],h:[60,100],form:'gentle'},{a:[9,13],b:[8,11],h:[50,80],dip:1.6},{a:[13,18],b:[5,7],h:[60,92]},{a:[9,14],b:[8,11],h:[115,170],form:'crag'}];
const HILL_FORM={steep:t=>hillS(t/.5),mound:t=>Math.pow(hillS(t*1.1),.7),gentle:t=>hillS(t),bumpy:t=>hillS(t/.8),
  terrace:t=>{const q=Math.min(3,t/.85*3),k=Math.floor(q);return(k+hillS((q-k-.5)*2))/3},crag:t=>.5*hillS((t-.03)/.15)+.5*hillS((t-.42)/.15)};
const hillS=t=>{t=t<0?0:t>1?1:t;return t*t*(3-2*t)};
/* how high hill h is at a point; e runs from 0 in the middle to 1 at the rim, where it is always 0 */
function hillAt(h,x,y){const dx=(x-h.x)/h.a,dy=(y-h.y)/h.b,r=Math.hypot(dx,dy);if(r>=1)return 0;const an=Math.atan2(dy,dx),e=r*(1.1+.07*Math.sin(an*3+h.p)+.03*Math.sin(an*5+h.p*2.3));if(e>=1)return 0;
  const body=h.h*(HILL_FORM[h.form]?HILL_FORM[h.form](1-e):hillS((1-e)/.8)),bump=h.form==='bumpy'?7:2.4;let z=body+hillS((1-e)*4)*(Math.sin(x*.021+h.p)+Math.sin(y*.026+h.p*1.7))*bump;
  for(const s of h.sites){const d=Math.hypot(x-s.x,y-s.y);if(d<s.r*1.9)z+=(s.z-z)*hillS((s.r*1.9-d)/(s.r*.9))}
  const q=h.dip,d=Math.hypot(x-q.x,y-q.y);if(d<q.r)z-=q.d*hillS(1-d/q.r);return Math.max(0,z)}
const hillsAt=(H,x,y)=>{let z=0;for(const h of H)if(Math.abs(x-h.x)<h.a&&Math.abs(y-h.y)<h.b)z=Math.max(z,hillAt(h,x,y));return z};
const hillZ=(x,y)=>Math.max(G&&G.w&&G.w.hills&&G.w.hills.length?hillsAt(G.w.hills,x,y):0,pcTop(x,y)/* the owner's own hills (pieces.js) */);
/* one hill in tiles (x,y its middle, a,b), with what u() (0 to 1) deals it */
/* ---------- Fences (owner request 2026-12-22) ----------
   Short straight runs of fence beside the paths, never two in one place. A fence stops you: jump over it (in the views from above, dodge over it), or
   knock it down with a shot, a blow or a blast, and walk through. Enemies crash through, villagers and animals go round, companions hop over.
   Each run is a row of panels; panel: {i, x, y (its middle), v (1: it runs north to south), end (the run's last), dn (0 standing, 1 or -1: which
   way it fell), dt (when)}. The runs come from the stage's own seed, so everybody has the same ones; G.fd lists the fallen ones for the browsers. */
const FENCE={runs:9,len:[3,6],w:40,h:28,thick:4,clear:9,gap:11};
/* Lamp posts and open fires (owner's assets, 2026-12-22): each stage has its own post (lamp), the flame in it (fl), what holds its open fires (hold), their
   flame (op) and how they mostly move (mv). The drawings: three/fires.js, and drawProp in render.js. The posts only light and dress the place: nothing in the
   rules stops at one. */
const FIRE_LOOK=[
 {lamp:'ShepherdsCrook',fl:'inferno',hold:'basket',op:'inferno',mv:'idle'},{lamp:'TwistedVine',fl:'venom',hold:'root',op:'inferno',mv:'sway'},{lamp:'SwanNeck',fl:'tide',hold:'shell',op:'tide',mv:'sway'},
 {lamp:'OldTown',fl:'spirit',hold:'skull',op:'arcane',mv:'idle'},{lamp:'Tulip',fl:'blossom',hold:'cap',op:'venom',mv:'dance'},{lamp:'AncientBrazier',fl:'inferno',hold:'column',op:'spirit',mv:'flare'},
 {lamp:'Bamboo',fl:'inferno',hold:'logs',op:'blossom',mv:'sway'},{lamp:'GnarledStaff',fl:'frost',hold:'crystal',op:'frost',mv:'idle'},{lamp:'BentKnee',fl:'arcane',hold:'cage',op:'venom',mv:'relight'},
 {lamp:'GrandBoulevard',fl:'shadow',hold:'horns',op:'inferno',mv:'flare'}];
/* each flame's light */
const FLAME_LIGHT={inferno:'#ffb060',frost:'#6cc0ff',venom:'#9ce860',arcane:'#b880ff',blossom:'#ff94c8',spirit:'#e8eef8',shadow:'#a8a4c8',tide:'#60e8f0'};
/* Stage 1 (quick mode) and relax mode, which is on its map, have one lamp post: the Old Town one with the inferno flame (owner 2026-12-23) */
const OLD_FIRE={lamp:'OldTown',fl:'inferno',hold:'basket',op:'inferno',mv:'idle',/* the owner's smooth 3D flame (fires.js), this much of the lantern's own flame height */smooth:1,size:1.35};
/* the story's three maps look like stages 1, 3 and 6 as FIRE_LOOK has them */
const fireLook=()=>G.relax||!G.story&&(G.stage||1)===1?OLD_FIRE:FIRE_LOOK[G.story?[0,2,5][G.story.ci||0]||0:(G.stage||1)-1]||FIRE_LOOK[0];
/* Where the posts stand: every place one would fit is found first (beside a dirt path, by a fence's end, or in the open, LAMPP.near tiles apart), then a
   quarter of them get one (owner: "volume: 25% only"), paths and fences first, LAMPP.gap tiles apart. Its own random numbers, so the rest of the map
   stays as it was. a: the way its arm points, over the path. */
const LAMPP={near:7,gap:12,share:.25};
function lampMake(seed,{map,ground,thicket,props,lamps,s,e,tw,bunk,hills,fences,lock}){let sd=(seed*30011+91)%2147483647||1;const u=()=>(sd=sd*48271%2147483647)/2147483647,big=props.filter(o=>!['grass','flower','fern','mush'].includes(o.t)).concat(lamps),
    // the tiles too close to a big prop or a fence, marked once: asking every prop about every tile took 5 s a map on the server
    W_=MW,near=new Uint8Array(MW*MH),mark=(l,d)=>{for(const o of l){const tx=Math.floor(o.x/T),ty=Math.floor(o.y/T);for(let j=ty-1;j<=ty+1;j++)for(let i=tx-1;i<=tx+1;i++)if(i>=0&&j>=0&&i<W_&&j<MH&&Math.abs(o.x-(i+.5)*T)<d&&Math.abs(o.y-(j+.5)*T)<d)near[j*W_+i]=1}},
    free=(x,y)=>{if(x<4||y<4||x>=MW-4||y>=MH-4)return false;for(let j=-1;j<=1;j++)for(let i=-1;i<=1;i++){const c=idx(x+i,y+j);if(map[c]||lock[c]||thicket[c]||ground[c]>1)return false}return!ground[idx(x,y)]},
    clear=(x,y)=>!(Math.abs(x-s.x)<15&&Math.abs(y-s.y)<13||Math.hypot(x-e.x,y-e.y)<12||Math.hypot(x-tw.x,y-tw.y)<8||bunk&&Math.hypot(x-bunk.x,y-bunk.y)<9||hills.some(h=>((x*T-h.x)/(h.a+50))**2+((y*T-h.y)/(h.b+50))**2<1)||near[y*W_+x]);
  mark(big,34);mark(fences,26);const all=[],spots=[];for(let y=4;y<MH-4;y++)for(let x=4;x<MW-4;x++){if(!free(x,y)||!clear(x,y))continue;let a=null,by=0;for(const [i,j] of [[0,1],[1,0],[-1,0],[0,-1]])if(ground[idx(x+i,y+j)]===1){a=Math.atan2(j,i);by=2;break}
      if(!by){const f=fences.find(f=>f.end&&Math.hypot(f.x-(x+.5)*T,f.y-(y+.5)*T)<T*2.2);if(f){by=2;a=Math.atan2(f.y-(y+.5)*T,f.x-(x+.5)*T)}}all.push({x,y,by,a:a===null?u()*TAU:a,k:u()+by})}
  all.sort((p,q)=>q.k-p.k);for(const p of all)if(!spots.some(o=>Math.hypot(o.x-p.x,o.y-p.y)<LAMPP.near))spots.push(p);
  const want=Math.round(spots.length*LAMPP.share),out=[];for(const p of spots){if(out.length>=want)break;if(!out.some(o=>Math.hypot(o.tx-p.x,o.ty-p.y)<LAMPP.gap))out.push({t:'post',i:out.length,tx:p.x,ty:p.y,x:(p.x+.5)*T,y:(p.y+.5)*T,a:p.a,by:p.by})}
  out.spots=spots.length;return out}
function fenceMake(seed,{map,ground,thicket,props,lamps,s,e,tw,bunk,hills}){const out=[],runs=[];let sd=(seed*48611+17)%2147483647||1;const u=()=>(sd=sd*48271%2147483647)/2147483647,big=props.filter(o=>!['grass','flower','fern','mush'].includes(o.t)).concat(lamps);
  for(let t=0;t<6000&&runs.length<FENCE.runs;t++){const v=u()<.5?1:0,L=FENCE.len[0]+Math.floor(u()*(FENCE.len[1]-FENCE.len[0]+1)),i=4+Math.floor(u()*(MW-8-(v?0:L))),j=4+Math.floor(u()*(MH-8-(v?L:0))),cx=i+(v?0:L/2),cy=j+(v?L/2:0);
    if(Math.abs(cx-s.x)<16&&Math.abs(cy-s.y)<13||Math.hypot(cx-e.x,cy-e.y)<13||Math.hypot(cx-tw.x,cy-tw.y)<9||bunk&&Math.hypot(cx-bunk.x,cy-bunk.y)<10||runs.some(r=>Math.hypot(r.x-cx,r.y-cy)<FENCE.gap+(r.L+L)/2)||hills.some(h=>((cx*T-h.x)/(h.a+130))**2+((cy*T-h.y)/(h.b+130))**2<1))continue;
    let ok=true,path=0;for(let k=-1;k<=L&&ok;k++)for(let q=-2;q<2;q++){const c=v?idx(i+q,j+k):idx(i+k,j+q),near=q===-1||q===0;if(near&&(map[c]||thicket[c]||ground[c]>1)){ok=false;break}if(k>=0&&k<L&&ground[c]===1)path++}
    if(!ok||path<L)continue;const x0=i*T,y0=j*T,x1=x0+(v?0:L*T),y1=y0+(v?L*T:0);if(big.some(o=>o.x>x0-30&&o.x<x1+30&&o.y>y0-30&&o.y<y1+30))continue;
    runs.push({x:cx,y:cy,L});for(let k=0;k<L;k++)out.push({i:out.length,x:x0+(v?0:(k+.5)*T),y:y0+(v?(k+.5)*T:0),v,end:k===L-1?1:0,run:runs.length-1,dn:0,dt:-9})}
  return out}
const fencesOn=()=>!G.relax&&G.w&&G.w.fences&&G.w.fences.length>0;
/* the standing panel something of radius r touches there */
function fenceAt(x,y,r=0){for(const f of G.w.fences){if(f.dn)continue;const a=f.v?FENCE.thick:FENCE.w/2,b=f.v?FENCE.w/2:FENCE.thick;if(Math.abs(x-f.x)<a+r&&Math.abs(y-f.y)<b+r)return f}return null}
function fenceFall(f,dx,dy){if(f.dn)return;cue(G.p,'surf',0,'wood',f.x,f.y);f.dn=(f.v?dx:dy)<0?-1:1;f.dt=G.t;G.fd=(G.fd||'')+(G.fd?',':'')+f.i*f.dn+(f.i?'':f.dn>0?'p':'m');burst(f.x,f.y-8,'#b08a5a',9);sfx('land')}
/* what a browser hears about the fallen ones */
function fenceRead(s){for(const q of String(s||'').split(',')){if(!q)continue;const n=parseInt(q,10),f=G.w&&G.w.fences&&G.w.fences[Math.abs(n)];if(f&&!f.dn){f.dn=n<0||/m$/.test(q)?-1:1;f.dt=G.t}}}
/* does a fence stop this body's step to (x,y)? */
function fenceStop(e,x,y,dx,dy){if(!fencesOn()||e.lz>FENCE.clear||e.jumpT>0||e.az>0||e.z>30||e.buried||e.k==='butterfly')return false;const r=(e.wr||e.r||12)*.7,f=fenceAt(x,y,r);if(!f||fenceAt(e.x,e.y,r))return false;
  if(e.stats){if(batForm(e)||e.dive)return false;if(riding(e)||e.lungeT>0||e.goldDash>0){fenceFall(f,dx,dy);return false}if(e.dashT>0&&!e.pov)return false;
    if(e.ai||e.pet){const l=Math.hypot(dx,dy)||1;e.jumpT=RIM.t;e.jumpX=dx/l*RIM.v;e.jumpY=dy/l*RIM.v;return false}
    if(!(G.t-(f.bt||-9)<.6)){f.bt=G.t;if(!G.mp&&!(G.t-(e.fenceT===undefined?-99:e.fenceT)<8)){e.fenceT=G.t;text(e.x,e.y-60,e.pov?'Jump over it or knock it down':'Dodge over it or knock it down','#f0e2c4')}}return true}
  if(e.kind){fenceFall(f,dx,dy);return false}return true}
/* a player's blow, blast or shot */
function fenceArea(test,from){if(fencesOn())for(const f of G.w.fences){if(f.dn)continue;const q={x:f.v?f.x:clamp(from.x,f.x-FENCE.w/2,f.x+FENCE.w/2),y:f.v?clamp(from.y,f.y-FENCE.w/2,f.y+FENCE.w/2):f.y,r:6};if(test(q))fenceFall(f,f.x-from.x,f.y-from.y)}}
function fenceShot(s,dt){if(!fencesOn()||s.z!==undefined&&s.z>FENCE.h*(s.tl||1)+8||s.lob)return;for(let k=0;k<3;k++){const f=fenceAt(s.x-s.vx*dt*k/3,s.y+22-s.vy*dt*k/3,4);if(f){fenceFall(f,s.vx,s.vy);return}}}
function hillMake(u,x,y,a,b,k,L=HILLS){const h={x:x*T,y:y*T,a:a*T,b:b*T,form:L.form,h:L.h[0]+(L.h[1]-L.h[0])*Math.min(1,(.35+.65*u())*(b/L.b[1]+.12)),p:u()*TAU,sites:[],dip:{x:0,y:0,r:1,d:0}},a0=u()*TAU,kinds=['npc','foes','none'],n=a>11?3:2;
  const at=(an,r)=>({x:h.x+Math.cos(an)*r*h.a,y:h.y+Math.sin(an)*r*h.b});h.sites=[{x:h.x,y:h.y,r:58+u()*26,z:h.h,k:kinds[k%3]}];
  for(let i=1;i<n;i++){const o=at(a0+i*2.3+u()*.5,.5+u()*.06);h.sites.push(Object.assign(o,{r:46+u()*16,z:Math.round(h.h*(.38+.16*u())),k:kinds[(k+i)%3]}))}
  h.dip=Object.assign(at(a0+n*2.3+u()*.4,.5),{r:95+u()*45,d:h.h*Math.min(.85,(.3+.2*u())*(L.dip||1))});return h}
const stagePlan=n=>STAGE_PLAN[Math.max(0,Math.min(STAGE_PLAN.length,n||1)-1)]||STAGE_PLAN[0];
function genCity(stage){
  /* K scales routes, branches and counts with the map (1 at 78 tiles wide, 2 at 156) */
  const N=MW*MH,K=MW/78,map=new Uint8Array(N),ground=new Uint8Array(N),deco=new Uint8Array(N),bld=new Uint8Array(N),props=[],lamps=[];
  for(let i=0;i<N;i++){map[i]=Math.random()<.43?1:0;deco[i]=Math.random()*255}
  const border=(x,y)=>x<2||y<2||x>=MW-2||y>=MH-2;
  for(let y=0;y<MH;y++)for(let x=0;x<MW;x++)if(border(x,y))map[idx(x,y)]=1;
  for(let it=0;it<4;it++){const n=map.slice();for(let y=1;y<MH-1;y++)for(let x=1;x<MW-1;x++){let c=0;for(let b=-1;b<=1;b++)for(let a=-1;a<=1;a++)c+=map[idx(x+a,y+b)];n[idx(x,y)]=(c>=5||border(x,y))?1:0}map.set(n)}
  const open=(x,y,g)=>{if(x>1&&y>1&&x<MW-2&&y<MH-2){map[idx(x,y)]=0;if(g!==undefined)ground[idx(x,y)]=g}};
  const blob=(cx,cy,rx,ry,g)=>{for(let y=cy-ry-2;y<=cy+ry+2;y++)for(let x=cx-rx-2;x<=cx+rx+2;x++){const d=((x-cx)/rx)**2+((y-cy)/ry)**2+rnd(-.12,.12);if(d<1)open(x,y,g)}};
  const trail=(ax,ay,bx,by)=>{let x=ax,y=ay,s=0;while((Math.abs(x-bx)>1||Math.abs(y-by)>1)&&s++<500*K*K){if(Math.random()<.7){if(Math.abs(x-bx)>Math.abs(y-by))x+=Math.sign(bx-x);else y+=Math.sign(by-y)}else{x+=irnd(-1,1);y+=irnd(-1,1)}x=clamp(x,3,MW-4);y=clamp(y,3,MH-4);for(let b=-1;b<=1;b++)for(let a=-1;a<=1;a++)if(Math.abs(a)+Math.abs(b)<2||Math.random()<.5)open(x+a,y+b,1)}};
  const PLAN=stagePlan(stage),s={x:PLAN.home[0],y:PLAN.home[1]},e={x:PLAN.boss[0],y:PLAN.boss[1]},west=s.x<e.x?s:e,east=west===s?e:s,nodes=[s];const mids=Math.round(irnd(4,6)*K);
  for(let i=0;i<mids;i++)nodes.push({x:Math.round(s.x+(e.x-s.x)*(i+1)/(mids+1)+rnd(-4,4)*K),y:irnd(7,MH-8)});nodes.push(e);
  nodes.forEach((n,i)=>{const start=i===0,last=i===nodes.length-1;blob(n.x,n.y,start?11:last?8:irnd(4,7+Math.round(K)),start?8:last?6:irnd(3,5+Math.round(K)),start||last?2:undefined);if(i)trail(nodes[i-1].x,nodes[i-1].y,n.x,n.y)});
  for(let i=0;i<Math.round(4*K*K*.75);i++){const a=pick(nodes),bx=clamp(a.x+irnd(-14,14)*K,6,MW-7),by=clamp(a.y+irnd(-12,12)*K,6,MH-7);blob(bx,by,irnd(3,6),irnd(2,5));trail(a.x,a.y,bx,by)}
  // the haven castle stands at the corner of tile s (G.safe), so its whole floor and a ring round it are paved open ground, after the trails so no dirt path runs through it (the voxel ground stays flat on paving)
  {const hx=Math.ceil(HAVEN.w/2/T)+2,hy=Math.ceil(HAVEN.d/2/T)+2;for(let y=s.y-hy;y<s.y+hy;y++)for(let x=s.x-hx;x<s.x+hx+3/* the castle's watchtower */;x++)open(x,y,2);
    /* and before its back door */const bx=s.x+HAVEN.back/T;for(let y=s.y-hy-4;y<s.y-hy;y++)for(let x=Math.floor(bx)-3;x<=bx+3;x++)open(x,y,Math.abs(x+.5-bx)<1.6?2:0)}
  /* The river (GRAPHIC_UP_PLAN Phase 3, owner 2026-12-17): one winding river runs across every map from north to south; the waterfall at its
     head comes with Phase 4. It is shallow and can be waded anywhere, as before, but a trail no longer turns into a bridge where it meets
     the water: each stage has its own number of bridges (RIVER.bridges, from the look sheet), each a straight deck from bank to bank with
     a trail at both ends. rx: the river's middle on every row; rw: how far it reaches each side of it. */
  const rx=new Int16Array(MH),rw=K>1?irnd(2,3):irnd(1,2),span=y=>[rx[y]-rw,rx[y]+rw];
  {let x=Math.round(MW*PLAN.river);const ph=rnd(0,TAU);for(let y=0;y<MH;y++){x=clamp(Math.round(x+Math.sin(y*.18+ph)*.9+rnd(-.5,.5)),6,MW-7);rx[y]=x}}
  // Phase 4: the river starts in the waterfall's pool (centre wx, py) under the cliff's face (row fy) and is locked from row lockY down;
  // sd: the side the ledge behind the fall comes in from (-1 west, 1 east); top, bot: the rows bridges may use
  const fy=FALL.face,[pa,pb]=FALL.pool,[ca,cb]=FALL.cave,py=fy+2+pb,wx=rx[py],sd=rnd(0,1)<.5?-1:1,lockY=MH-2-END.rows,top=py+pb+RIVER.end,bot=lockY-RIVER.end;
  for(let y=0;y<py;y++)rx[y]=wx;
  const nb=RIVER.bridges[(((stage)||1)-1)%RIVER.bridges.length]||1,trailAt=y=>{let n=0;const [a,b]=span(y);for(let x=a;x<=b;x++){const i=idx(x,y);if(!map[i]&&ground[i]===1)n++}return n};
  // where the trails meet the river: runs of rows, the busiest first; bridges keep RIVER.apart of the map's height between them
  const runs=[];for(let y=top;y<bot;y++)if(trailAt(y)){let e=y,n=0;while(e+1<bot&&trailAt(e+1))e++;for(let j=y;j<=e;j++)n+=trailAt(j);runs.push({y:Math.round((y+e)/2),n});y=e}
  runs.sort((a,b)=>b.n-a.n);const rows=[],apart=y=>rows.every(v=>Math.abs(v-y)>=MH*RIVER.apart);
  for(const q of runs)if(rows.length<nb&&apart(q.y))rows.push(q.y);
  // too few crossings: a bridge where there is none, with a trail to it from the nearest clearing on each side
  for(let t=0;rows.length<nb&&t<60;t++){const y=irnd(top,bot-1);if(!apart(y))continue;rows.push(y);const [a,b]=span(y),near=L=>L.reduce((m,n)=>!m||Math.hypot(n.x-a,n.y-y)<Math.hypot(m.x-a,m.y-y)?n:m,null),A=near(nodes.filter(n=>n.x<a-3)),B=near(nodes.filter(n=>n.x>b+3));
    if(A)trail(A.x,A.y,a-3,y);if(B)trail(b+3,y,B.x,B.y)}
  // each bridge is three rows wide, from the river's west bank to its east bank over those rows, all deck (Phase 6: a whole bridge is drawn
  // over the rectangle), with two tiles of trail at each end
  const bridges=rows.sort((a,b)=>a-b).map(y0=>{let a=MW,b=0;for(let y=y0-1;y<=y0+1;y++){const q=span(y);a=Math.min(a,q[0]);b=Math.max(b,q[1])}return{x0:a,x1:b,y0:y0-1,y1:y0+1}});
  const lay=()=>{for(let y=py;y<lockY;y++){const [a,b]=span(y);for(let x=a;x<=b;x++){const i=idx(x,y);if(ground[i]===2)continue;map[i]=0;ground[i]=3}}
    for(const B of bridges)for(let y=B.y0;y<=B.y1;y++){for(let x=B.x0;x<=B.x1;x++){const i=idx(x,y);map[i]=0;ground[i]=ground[i]===2?2:4}for(const x of [B.x0-1,B.x0-2,B.x1+1,B.x1+2]){const i=idx(x,y);map[i]=0;if(ground[i]!==2)ground[i]=1}}};
  lay();
  /* The watchtower's place (2026-12-22): a paved round clearing in a corner of the map, on another side than the castle, dry and off the river, with
     a trail to the nearest clearing (until the stand-alone tower had a door and a second one stood on the castle, near the middle). Its middle is a tile's corner, so it closes four tiles evenly. */
  const tw=(()=>{let [x,y]=PLAN.tower;const away=X=>{let d=99;for(let k=-7;k<=7;k++)d=Math.min(d,Math.abs(X-rx[clamp(y+k,0,MH-1)]));return d};for(let k=0;k<30&&away(x)<rw+7;k++)x+=x>=rx[y]?1:-1;return{x,y}})();
  {for(let y=tw.y-5;y<=tw.y+5;y++)for(let x=tw.x-5;x<=tw.x+5;x++)if(Math.hypot(x+.5-tw.x,y+.5-tw.y)<5.2)open(x,y,2);
    const n=nodes.filter(n=>(n.x<rx[tw.y])===(tw.x<rx[tw.y])).sort((a,b)=>Math.hypot(a.x-tw.x,a.y-tw.y)-Math.hypot(b.x-tw.x,b.y-tw.y))[0];if(n){const g=ground.slice();trail(tw.x,tw.y+4,n.x,n.y);for(let i=0;i<N;i++)if(g[i]>1)ground[i]=g[i]}lay()}
  /* The waterfall (Phase 4): a cliff across the river's head, from row 2 down to the face and FALL.cliff tiles each side of the fall, that
     nobody can climb. The water falls from its top into the pool. A ledge one tile wide runs along the foot of the face, behind the falling
     water, from the bank on side sd to the cave's mouth, with the pool square against the face below it; the cave is a hollow behind the fall that you can walk round in. The locked end:
     the river runs on past the bottom of the map in a gorge, out of reach (lock: water nobody can enter, drawn as water). fixed: tiles the
     dug trails and the lakes keep off. */
  const fixed=new Uint8Array(N),lock=new Uint8Array(N),ledge={y:fy+1,x0:Math.min(wx-1,wx+sd*(pa+2)),x1:Math.max(wx+1,wx+sd*(pa+2))};
  for(let y=2;y<=fy+1;y++)for(let x=wx-FALL.cliff;x<=wx+FALL.cliff;x++){const i=idx(x,y);if(y===ledge.y&&x>=ledge.x0&&x<=ledge.x1){map[i]=0;ground[i]=2}else{map[i]=1;ground[i]=0;fixed[i]=1}}
  for(let y=fy-1-2*cb;y<=fy;y++)for(let x=wx-ca;x<=wx+ca;x++){const i=idx(x,y);if(y===fy?Math.abs(x-wx)<=1:((x-wx)/(ca+.5))**2+((y-(fy-1-cb))/(cb+.5))**2<1){map[i]=0;ground[i]=2}}
  for(let y=py-pb;y<=py+pb;y++)for(let x=wx-pa;x<=wx+pa;x++){const i=idx(x,y);if(y<=py?Math.abs(x-wx)<=pa:((x-wx)/(pa+.5))**2+((y-py)/(pb+.5))**2<1){map[i]=0;ground[i]=3;fixed[i]=1}}
  for(let y=lockY;y<MH;y++){const [a,b]=span(y);for(let x=a-END.gorge;x<=b+END.gorge;x++){const i=idx(x,y);map[i]=1;fixed[i]=1;if(x>=a&&x<=b){ground[i]=3;lock[i]=1}else ground[i]=0}}
  /* Dry ways (Phase 3): from the haven to every bridge's west end and from its east end to the boss clearing, and (Phase 4) from the ledge's
     outer end to its bank, never through water. Where there is none, a trail is dug from there along the shortest way through land and
     walls (never the cliff, the pool or the gorge) to ground that has one. keep: the tiles of these ways, which the lakes stay off. */
  const keep=new Uint8Array(N),wet=c=>ground[c]===3||ground[c]===4,wayFrom=n=>{const par=new Int32Array(N).fill(-1),st=idx(n.x,n.y),q=[st];par[st]=st;
    for(let h=0;h<q.length;h++){const c=q[h];for(const o of[c-1,c+1,c-MW,c+MW])if(par[o]<0&&!map[o]&&!wet(o)){par[o]=c;q.push(o)}}return par};
  const dig=(c,to)=>{const par=new Int32Array(N).fill(-1),q=[c];par[c]=c;
    for(let h=0;h<q.length;h++){const k=q[h];if(to[k]>=0){for(let j=k;;j=par[j]){const x=j%MW,y=j/MW|0;for(const [a,b] of [[0,0],[1,0],[-1,0],[0,1],[0,-1]]){const o=idx(x+a,y+b);if(!wet(o)&&!fixed[o])open(x+a,y+b,ground[o]===2?2:1)}if(j===c)break}return}
      for(const o of[k-1,k+1,k-MW,k+MW]){const x=o%MW,y=o/MW|0;if(par[o]<0&&x>1&&y>1&&x<MW-2&&y<MH-2&&!wet(o)&&!fixed[o]){par[o]=k;q.push(o)}}}};
  const way=(n,c)=>{let par=wayFrom(n);if(par[c]<0){dig(c,par);par=wayFrom(n)}if(par[c]>=0)for(let k=c;par[k]!==k;k=par[k])keep[k]=1};
  way(sd<0?west:east,idx(sd<0?ledge.x0:ledge.x1,ledge.y));way(tw.x<rx[tw.y]?west:east,idx(tw.x,tw.y+3));
  for(const B of bridges){const m=(B.y0+B.y1)>>1;way(west,idx(B.x0-1,m));way(east,idx(B.x1+1,m))}
  // keep only ground that can be walked to from the start
  const seen=new Uint8Array(N),q=[idx(s.x,s.y)];seen[q[0]]=1;for(let h=0;h<q.length;h++){const c=q[h];for(const n of[c-1,c+1,c-MW,c+MW])if(n>=0&&n<N&&!map[n]&&!seen[n]){seen[n]=1;q.push(n)}}
  for(let i=0;i<N;i++)if(!seen[i])map[i]=1;
  for(const n of [s,e])keep[idx(n.x,n.y)]=1;
  /* Lakes (Phase 3): big and shallow, never a puddle: at least LAKE.rx[0]*2 by LAKE.ry[0]*2 tiles. Each is placed where it covers the fewest
     trail tiles (none when it can) and never on paving, a bridge, a dry way, the cliff, the pool or the gorge, away from the start, the boss and the river; walls
     inside it are opened, so it is whole. A trail it does cover simply runs into the water: lakes have no bridges. */
  const lakes=[],inLake=(x,y,L,g)=>((x-L.x)/(L.a+g))**2+((y-L.y)/(L.b+g))**2<1;
  for(let k=Math.max(1,Math.round(irnd(LAKE.n[0],LAKE.n[1])*K*.75));k>0;k--){let best=null;
    for(let t=0;t<LAKE.tries;t++){const L={x:irnd(8,MW-9),y:irnd(8,MH-9),a:irnd(LAKE.rx[0],LAKE.rx[1]+Math.round(K)),b:irnd(LAKE.ry[0],LAKE.ry[1]+Math.round(K))};
      if(map[idx(L.x,L.y)]||Math.hypot(L.x-s.x,L.y-s.y)<LAKE.clear+L.a||Math.hypot(L.x-e.x,L.y-e.y)<LAKE.clear+L.a||rx.some((v,y)=>Math.abs(y-L.y)<=L.b+1&&Math.abs(L.x-v)<L.a+rw+LAKE.shore)||L.x-L.a<4||L.y-L.b<4||L.x+L.a>MW-5||L.y+L.b>MH-5||lakes.some(o=>Math.hypot(o.x-L.x,o.y-L.y)<o.a+L.a+3))continue;
      let n=0;for(let y=L.y-L.b-1;y<=L.y+L.b+1;y++)for(let x=L.x-L.a-1;x<=L.x+L.a+1;x++){const i=idx(x,y),g=ground[i];if((g===1||g===2||g===4||keep[i]||fixed[i])&&inLake(x,y,L,1))n+=g===1&&!keep[i]?1:50}
      L.n=n;if(!best||n<best.n)best=L;if(!n)break}
    if(!best||best.n>=50)continue;lakes.push(best);
    for(let y=best.y-best.b-1;y<=best.y+best.b+1;y++)for(let x=best.x-best.a-1;x<=best.x+best.a+1;x++){const i=idx(x,y);if(ground[i]!==2&&ground[i]!==4&&((x-best.x)/best.a)**2+((y-best.y)/best.b)**2+rnd(-.06,.06)<1){map[i]=0;ground[i]=3}}}
  const biome=BIOMES[STAGES[((stage)||1)-1].biome];
  const put=(t,x,y,v)=>props.push({t,x:(x+rnd(.1,.9))*T,y:(y+rnd(.1,.9))*T,v});
  for(let y=1;y<MH-1;y++)for(let x=1;x<MW-1;x++){const i=idx(x,y),d=deco[i],nearWall=map[idx(x-1,y)]||map[idx(x+1,y)]||map[idx(x,y-1)]||map[idx(x,y+1)];
    if(map[i]){if(map[idx(x,y+1)]===1&&d<(K>1?62:34))put('tree',x,y,d%3);continue}
    if(ground[i])continue;
    if(nearWall&&d<(K>1?72:54))put(d%3?'shrub':'tree',x,y,d%3);
    else if(d<26)put('shrub',x,y,d%3);else if(d<58)put('grass',x,y,d%3);else if(d<70)put('fern',x,y,d%3);else if(d<78)put('flower',x,y,d%3);else if(d<82)put('mush',x,y,d%3);else if(d<86)put('rock',x,y,d%3)}
  // ruins and braziers in the two main clearings, torches along the way
  [s,e].forEach(n=>{for(let a=0;a<6;a++){const an=a/6*TAU,px=n.x+Math.cos(an)*(n===s?9.5:6.5),py=n.y+Math.sin(an)*(n===s?6.8:4.5);if(!map[idx(Math.round(px),Math.round(py))]){const l={t:a%2?'ruin':'lamp',x:(px+.5)*T,y:(py+.5)*T,v:a%3};props.push(l);if(!(a%2))lamps.push(l)}}});
  nodes.slice(1,-1).forEach(n=>{if(!map[idx(n.x,n.y)]){const l={t:'lamp',x:(n.x+.5)*T,y:(n.y+.5)*T};props.push(l);lamps.push(l)}});
  /* Groves: stands of trees on open ground, so the bigger stages have real woods to cross */
  for(let k=K>1?Math.round(6*K):0;k>0;k--){for(let t=0;t<30;t++){const cx=irnd(5,MW-6),cy=irnd(4,MH-5);if(map[idx(cx,cy)]||ground[idx(cx,cy)]||Math.hypot(cx-s.x,cy-s.y)<12||Math.hypot(cx-e.x,cy-e.y)<10)continue;
    const r=irnd(3,5);for(let y=cy-r;y<=cy+r;y++)for(let x=cx-r;x<=cx+r;x++){if(x<2||y<2||x>=MW-2||y>=MH-2)continue;const i=idx(x,y);if(map[i]||ground[i]||Math.hypot(x-cx,y-cy)>r+rnd(-.6,.6)||deco[i]%5>2)continue;put('tree',x,y,deco[i]%3)}break}}
  /* Stage rule: patches of tall thicket on plain ground. Seeded like the rest of the map, so client and server agree. */
  const thicket=new Uint8Array(N),cover=[];
  for(let k=Math.round((STAGES[((stage)||1)-1].thicket||0)*K);k>0;k--){let c=null;for(let t=0;t<30&&!c;t++){const x=irnd(5,MW-6),y=irnd(4,MH-5);if(!map[idx(x,y)]&&!ground[idx(x,y)]&&Math.hypot(x-s.x,y-s.y)>10&&Math.hypot(x-e.x,y-e.y)>8)c={x,y}}if(!c)continue;
    const rx=irnd(3,5),ry=irnd(2,4);for(let y=Math.max(2,c.y-ry-1);y<=Math.min(MH-3,c.y+ry+1);y++)for(let x=Math.max(2,c.x-rx-1);x<=Math.min(MW-3,c.x+rx+1);x++){const i=idx(x,y);if(map[i]||ground[i]||thicket[i]||((x-c.x)/rx)**2+((y-c.y)/ry)**2+rnd(-.2,.2)>=1)continue;thicket[i]=1;cover.push(i);for(let b=0;b<3;b++)put('thicket',x,y,b)}}
  /* Stage rule (C-24): dry islands that stay above the rising water. */
  const isle=new Uint8Array(N);
  for(let k=Math.round((STAGES[((stage)||1)-1].islands||0)*K);k>0;k--){let c=null;for(let t=0;t<30&&!c;t++){const x=irnd(5,MW-6),y=irnd(4,MH-5);if(!map[idx(x,y)]&&!ground[idx(x,y)])c={x,y}}if(!c)continue;
    const rx=irnd(2,3),ry=irnd(1,2);for(let y=Math.max(2,c.y-ry);y<=Math.min(MH-3,c.y+ry);y++)for(let x=Math.max(2,c.x-rx);x<=Math.min(MW-3,c.x+rx);x++){const i=idx(x,y);if(!map[i]&&!ground[i]&&((x-c.x)/rx)**2+((y-c.y)/ry)**2<=1.1)isle[i]=1}}
  /* The barracks' place (2026-12-22): the driest spot nearest the map's middle, close to the tower and on its side of the river. The ground
     is cleared without a single random number, so the rest of the map stays as it was; the row before its door must join the open land. */
  const bunk=(()=>{const md={x:PLAN.mid[0],y:PLAN.mid[1]},seen=new Uint8Array(N),q=[idx(s.x,s.y)];seen[q[0]]=1;for(let h=0;h<q.length;h++)for(const d of [1,-1,MW,-MW]){const c=q[h]+d;if(!seen[c]&&!map[c]&&ground[c]!==3){seen[c]=1;q.push(c)}}
    let best=null,bd=1e9;for(let y=12;y<MH-12;y++)for(let x=12;x<MW-12;x++){const t=Math.hypot(x-md.x,y-md.y);if(t>34||Math.hypot(x-tw.x,y-tw.y)<12||Math.hypot(x-s.x,y-s.y)<20||Math.hypot(x-e.x,y-e.y)<18)continue;const d=Math.hypot(x-MW/2,y-MH/2)+t*.5;if(d>=bd||!seen[idx(x,y+4)]||!seen[idx(x-1,y+4)])continue;let ok=true;
      for(let j=-5;j<=5&&ok;j++)for(let i=-6;i<=5;i++){const c=idx(x+i,y+j);if(ground[c]>2||fixed[c]||lock[c]){ok=false;break}}if(ok){bd=d;best={x,y}}}
    if(best){const {x,y}=best;for(let j=-4;j<=4;j++)for(let i=-5;i<=4;i++){const c=idx(x+i,y+j);map[c]=0;thicket[c]=0;if(j>=-3&&j<=3&&i>=-4&&i<=3||Math.abs(i+.5)<1)ground[c]=2}
      const near=(o,a,b)=>Math.abs(o.x/T-x)<a&&Math.abs(o.y/T-y)<b;for(let k=props.length-1;k>=0;k--)if(near(props[k],4.6,4.6))props.splice(k,1);for(let k=lamps.length-1;k>=0;k--)if(near(lamps[k],4.2,4.2))lamps.splice(k,1);for(let k=cover.length-1;k>=0;k--)if(!thicket[cover[k]])cover.splice(k,1)}return best})();
  /* The hills' places (HILLS): dry ground clear of the river, the lakes, the castle, both towers, the barracks and the boss, a fifth of it open
     already so that it can be walked to. Everything in the way is cleared; a few trees stay. */
  const hills=[];if(K>1){let sd=PLAN.seed*7919%2147483647;const u=()=>(sd=sd*48271%2147483647)/2147483647,HL=Object.assign({},HILLS,HILL_LOOK[STAGE_PLAN.indexOf(PLAN)]),want=HILLS.n[0]+(u()<.55?1:0),seen=new Uint8Array(N),q=[idx(s.x,s.y)];seen[q[0]]=1;for(let h=0;h<q.length;h++)for(const d of [1,-1,MW,-MW]){const c=q[h]+d;if(!seen[c]&&!map[c]){seen[c]=1;q.push(c)}}
    const inH=(i,j,x,y,a,b,g)=>((i+.5-x)/(a+g))**2+((j+.5-y)/(b+g))**2<1;
    for(let t=0;t<900&&hills.length<want;t++){const f=1-t/900*.45,a=(HL.a[0]+(HL.a[1]-HL.a[0])*u())*f,b=Math.min(a,(HL.b[0]+(HL.b[1]-HL.b[0])*u())*f),x=a+3+u()*(MW-2*a-6),y=b+3+u()*(MH-2*b-6);
      if(Math.abs(x-s.x)<a+12&&Math.abs(y-s.y)<b+11||Math.hypot(x-e.x,y-e.y)<a+9||Math.hypot(x-tw.x,y-tw.y)<a+7||bunk&&Math.abs(x-bunk.x)<a+7&&Math.abs(y-bunk.y)<b+7||hills.some(o=>Math.hypot(o.x/T-x,o.y/T-y)<o.a/T+a+1))continue;
      let ok=true,n=0,m=0;for(let j=Math.floor(y-b-2);j<=y+b+2&&ok;j++)for(let i=Math.floor(x-a-2);i<=x+a+2;i++){if(i<2||j<2||i>=MW-2||j>=MH-2||!inH(i,j,x,y,a,b,1.6))continue;const c=idx(i,j);if(ground[c]>1||fixed[c]||lock[c]){ok=false;break}if(inH(i,j,x,y,a,b,0)){m++;if(seen[c])n++}}
      if(!ok||n<m*.2)continue;
      for(let j=Math.floor(y-b-1);j<=y+b+1;j++)for(let i=Math.floor(x-a-1);i<=x+a+1;i++)if(i>1&&j>1&&i<MW-2&&j<MH-2&&inH(i,j,x,y,a,b,.4))map[idx(i,j)]=0;
      const H=hillMake(u,x,y,a,b,hills.length+PLAN.seed,HL);hills.push(H);
      for(let k=props.length-1;k>=0;k--){const o=props[k];if(Math.abs(o.x-H.x)>H.a||Math.abs(o.y-H.y)>H.b)continue;if((o.t==='tree'||o.t==='shrub'||o.t==='rock')&&(k%3||H.sites.some(z=>Math.hypot(o.x-z.x,o.y-z.y)<z.r+16)))props.splice(k,1)}}}
  /* no open fire in the water (2026-12-22): the river, its pool and the lakes were laid after the fires, so one that ended up wet goes to the nearest dry ground */
  {const dry=(x,y)=>{for(let b=-1;b<2;b++)for(let a=-1;a<2;a++){const i=idx(x+a,y+b);if(x+a<2||y+b<2||x+a>MW-3||y+b>MH-3||map[i]||ground[i]===3)return false}return true};
    for(const l of lamps.slice()){const x=l.x/T|0,y=l.y/T|0;if(ground[idx(x,y)]!==3&&!map[idx(x,y)])continue;let b=null,bd=1e9;for(let v=-9;v<10;v++)for(let u=-9;u<10;u++){const d=u*u+v*v;if(d<bd&&dry(x+u,y+v)&&!lamps.some(o=>o!==l&&Math.hypot(o.x/T-x-u,o.y/T-y-v)<4)){bd=d;b=[x+u,y+v]}}
      if(b){l.x=(b[0]+.5)*T;l.y=(b[1]+.5)*T}else{lamps.splice(lamps.indexOf(l),1);props.splice(props.indexOf(l),1)}}}
  const fences=K>1?fenceMake(PLAN.seed,{map,ground,thicket,props,lamps,s,e,tw,bunk,hills}):[];
  const posts=K>1?lampMake(PLAN.seed,{map,ground,thicket,props,lamps,s,e,tw,bunk,hills,fences,lock}):[];
  /* Room for a large boss (Z-313): inside its arena (arenaAt) walls, thickets, trees, rocks, ruins, fences and lamp posts go; the trails, the river, the hills and small plants
     stay. Done last and without a random number, so everything outside is where it was. A few trees just inside the edge stay as cover. */
  if(K>1){const R=(STAGES[((stage)||1)-1].room||430)/T,m=R+2.25,ax=clamp(e.x+1,m,MW-m),ay=clamp(e.y,m,MH-m),far=(x,y)=>Math.hypot(x-ax,y-ay),gone=o=>far(o.x/T,o.y/T)<R-.4;
    for(let y=Math.max(2,Math.floor(ay-R-1));y<=Math.min(MH-3,ay+R+1);y++)for(let x=Math.max(2,Math.floor(ax-R-1));x<=Math.min(MW-3,ax+R+1);x++){const i=idx(x,y);if(far(x+.5,y+.5)>R+.5||fixed[i]||lock[i])continue;map[i]=0;thicket[i]=0}
    const cut=(L,t)=>{for(let k=L.length-1;k>=0;k--)if(t(L[k]))L.splice(k,1)},big=o=>o.t==='tree'||o.t==='rock'||o.t==='ruin'||o.t==='thicket';let n=0;
    cut(props,o=>big(o)&&gone(o)&&!(o.t==='tree'&&far(o.x/T,o.y/T)>R-2.6&&++n%3===0));{const runs=new Set(fences.filter(gone).map(f=>f.run));cut(fences,f=>runs.has(f.run));fences.forEach((f,i)=>f.i=i)}cut(posts,o=>!o.was&&gone(o));posts.forEach((o,i)=>o.i=i);for(let k=cover.length-1;k>=0;k--)if(!thicket[cover[k]])cover.splice(k,1)}
  const openList=[];for(let i=0;i<N;i++)if(!map[i]&&Math.hypot(i%MW+.5-tw.x,(i/MW|0)+.5-tw.y)>3.8&&!(bunk&&Math.abs(i%MW+.5-bunk.x)<4.2&&Math.abs((i/MW|0)+.5-bunk.y)<4))openList.push(i);
  const mini=()=>{mctx.fillStyle='#14181c';mctx.fillRect(0,0,MW,MH);
  for(let y=0;y<MH;y++)for(let x=0;x<MW;x++){const i=idx(x,y);if(map[i]&&!lock[i])continue;mctx.fillStyle=thicket[i]?biome.leaf[0]:ground[i]===1?biome.d:ground[i]===2?'#a89a7c':ground[i]===3?biome.wa[1]:ground[i]===4?'#7a5a38':biome.g[0];mctx.fillRect(x,y,1,1);if(hills.length){const z=hillsAt(hills,(x+.5)*T,(y+.5)*T);if(z>4){mctx.fillStyle='rgba(255,240,190,'+(.08+Math.floor(z/30)*.075).toFixed(3)+')';mctx.fillRect(x,y,1,1)}}}};mini();

  return{mini,tower:tw,bunk,hills,fences,posts,map,ground,deco,bld,props,lamps,thicket,cover,isle:STAGES[((stage)||1)-1].islands?isle:null,cars:[],open:openList,biome,start:{x:s.x-6,y:s.y-5},boss:{x:e.x-6,y:e.y-5},flow:new Int16Array(N),queue:new Int32Array(N),river:{x:rx,w:rw},bridges,lakes,
    fall:{x:wx,face:fy,cliff:FALL.cliff,pool:{x:wx,y:py,a:pa,b:pb},ledge,cave:{x:wx,y:fy-1-cb,a:ca,b:cb}},lock,lockY};
}
/* what a weapon strikes there, for the sound of it: the castle, a tower, the cliffs and the caves are stone, thickets and the barracks wood */
const surfAt=(x,y)=>castleWall(x,y,6)||towerWall(x,y,6)||G.stage===6||G.stage===8||!!G.w.fall&&y<(G.w.fall.face+2)*T&&Math.abs(x/T-G.w.fall.x)<FALL.cliff+3?'stone':'wood';
const wall=(tx,ty)=>tx<0||ty<0||tx>=MW||ty>=MH||G.w.map[idx(tx,ty)]===1;
/* The cave behind the waterfall (Phase 4), the zone for its song (Phase 8): any open tile inside the waterfall's cliff, which holds only the
   cave and its mouth. Maps are built from the seed on both sides, so nothing is sent. */
const inCave=o=>{const W=G&&G.w,f=W&&W.fall;if(!f||!o)return false;const tx=o.x/T|0,ty=o.y/T|0;return ty>=2&&ty<=f.face&&Math.abs(tx-f.x)<=FALL.cliff&&!W.map[idx(tx,ty)]};
/* The haven's house (owner request 2026-11-30): solid walls round G.safe with a wide door gap in the south wall, so
   nobody (players, teammates, enemies, shots) passes through them. Keep in step with HOUSE in three/castle.js (w, d,
   doorW); test-three checks it. Anyone inside the house counts as at the haven, so every station's menu works.
   Since 2026-12-10 (owner request) it is a castle twice the size (210 by 170 before), so four players fit inside without
   touching, with a door wide enough for two; heroes get a bright castle, villains a dark one (drawing only).
   safeR: the circle round the haven's centre where enemies keep off and rust and toxin wear off.
   Since 2026-12-22 (owner request) it is rebuilt as one great hall, 620 by 500, with round towers on its outside corners (cor: how far
   they reach from the corner; solid too) and nothing standing in the middle. Story maps are half the size and laid by hand, so the
   castle keeps its old 420 by 340 there (setMapSize). */
/* Since the owner's request of 2026-12-22 (b5, b6) there is a back door in the north wall too (back: how far it is from the middle, bdoor: how wide),
   and the castle's own watchtower stands against the east wall: ty is how far from the middle, and a doorway leads into it from the hall's corner */
const HAVEN={w:620,d:500,t:12,door:96,cor:34,safeR:170,back:-177,bdoor:64,ty:-156},HAVEN_SIZE={stage:[620,500],story:[420,340]};
const havenWall=(x,y,a)=>towerWall(x,y,a)||castleWall(x,y,a)||bunkWall(x,y,a);
function castleWall(x,y,a){const s=G&&!G.relax&&G.safe;if(!s)return false;const dx=x-s.x,dy=y-s.y,hx=HAVEN.w/2,hy=HAVEN.d/2,c=HAVEN.cor;if(Math.abs(dx)>hx+c+a||Math.abs(dy)>hy+c+a)return false;
  const w=G.tc;if(w&&Math.hypot(x-w.x,y-w.y)<WATCH.in)return false;
  const t=HAVEN.t,dw=HAVEN.door/2,bw=HAVEN.bdoor/2,k=WATCH.door,box=(x0,y0,x1,y1)=>dx+a>x0&&dx-a<x1&&dy+a>y0&&dy-a<y1;
  return box(-hx,-hy,HAVEN.back-bw,-hy+t)||box(HAVEN.back+bw,-hy,hx,-hy+t)||box(-hx,-hy,-hx+t,hy)||(w?box(hx-t,-hy,hx,HAVEN.ty-k)||box(hx-t,HAVEN.ty+k,hx,hy):box(hx-t,-hy,hx,hy))||box(-hx,hy-t,-dw,hy)||box(dw,hy-t,hx,hy)||Math.hypot(Math.abs(dx)-hx,Math.abs(dy)-hy)<c+a}
const havenInside=p=>!!(G&&G.safe)&&Math.abs(p.x-G.safe.x)<HAVEN.w/2&&Math.abs(p.y-G.safe.y)<HAVEN.d/2;
/* The barracks (owner request 2026-12-22): a small, plain timber house near the middle of every stage's map (G.bk, laid out in genCity; story
   and relax maps have none). Its walls are solid and its door is in the south wall. Inside you are as safe as in the castle: life comes back,
   enemies stay off, and the haven's menus work. E at each place in it: the beds (a sleep fills life, mana and stamina and, once
   everybody playing sleeps, moves the clock on by hours: 4), the shelf (potions filled up for nothing), the counter (the shop) and the board (your
   progress). The table and the hearth are for sitting together. Keep in step with BARRACKS in three/castle.js (test-three checks it).
   potions, other: what the shelf fills each kind up to; sleep: seconds it takes; reach: how close E works.
   The door (owner request 2026-12-22): E opens and closes it, from inside and outside (bunkDoorAt, doBunk; G.bk.shut). Shut, it is a wall for everybody
   and every shot; somebody standing in it is moved aside as it closes. Just inside it (bunkDoorway) E always means the door, not the furniture beside it. */
const BUNK={w:240,d:180,t:10,door:64,h:78,reach:34,potions:5,other:2,sleep:2.6,hours:4,spots:[{k:'bed',x:-88,y:-40,n:'Sleep'},{k:'bed',x:-88,y:40,n:'Sleep'},{k:'shelf',x:16,y:-54,n:'Refill potions'},{k:'shop',x:80,y:-30,n:'Shop'},{k:'board',x:82,y:46,n:'Your progress'}]};
const bunkHere=()=>!!G&&!G.relax&&G.bk||null;
function bunkWall(x,y,a){const s=bunkHere();if(!s)return false;const dx=x-s.x,dy=y-s.y,hx=BUNK.w/2,hy=BUNK.d/2,t=BUNK.t,dw=BUNK.door/2;if(Math.abs(dx)>hx+a||Math.abs(dy)>hy+a)return false;return Math.abs(dx)+a>hx-t||dy-a<t-hy||dy+a>hy-t&&(!!s.shut||Math.abs(dx)+a>dw)}
const bunkIn=p=>{const s=bunkHere();return !!s&&Math.abs(p.x-s.x)<BUNK.w/2&&Math.abs(p.y-s.y)<BUNK.d/2};
/* what E does where this player stands in it */
function bunkAt(p){const s=bunkHere();if(!s||!p||p.fz>0||p.slp>0||!bunkIn(p))return null;let b=null,bd=BUNK.reach;for(const o of BUNK.spots){const d=Math.hypot(p.x-s.x-o.x,p.y-s.y-o.y);if(d<bd){bd=d;b=o}}return b}
/* by the door, on either side of it: 1 it would open, -1 it would close, 0 not there */
function bunkDoorAt(p){const s=bunkHere();if(!s||!p||p.fz>0||p.slp>0||bunkAt(p)||Math.abs(p.x-s.x)>BUNK.door/2+12||Math.abs(p.y-s.y-BUNK.d/2+BUNK.t/2)>52)return 0;return s.shut?1:-1}
const bunkDoorway=p=>{const s=bunkHere();return !!s&&!!bunkDoorAt(p)&&Math.abs(p.x-s.x)<=BUNK.door/2-4&&p.y-s.y>=BUNK.d/2-38};
const bunkDoorWord=p=>{const d=bunkDoorAt(p);return d?d>0?'Open the door':'Close the door':''};
function doBunk(){const p=G.p;if(!p||p.deadT>0||p.respawnT>0)return false;const o=bunkAt(p),say=(t,c)=>text(p.x,p.y-76,t,c||'#ffe9a0',true);
  if(!o){const d=bunkDoorAt(p),b=G.bk;if(!d)return false;/* whoever stands in the doorway is moved aside to the side they are on (until 2026-12-25 the door stayed open then, which from inside was nearly always) */if(d<0)for(const q of G.players){const m=q.y-b.y-BUNK.d/2+BUNK.t/2,w=BUNK.t/2+(q.r||13)+1;if(!(q.fz>0)&&!(q.respawnT>0)&&Math.abs(q.x-b.x)<BUNK.door/2+8&&Math.abs(m)<w)q.y+=(m>0?w:-w)-m}b.shut=d<0?1:0;sfx(b.shut?'door_shut':'door_open');return true}
  if(o.k==='shelf'){let n=0;for(const [k,m] of [['potions',BUNK.potions],['fast',BUNK.other],['magic',BUNK.other],['stamina',BUNK.other]])if((p[k]||0)<m){n+=m-(p[k]||0);p[k]=m}say(n?'Potions refilled':'Your potions are full');if(n){p.pickT=.45;sfx('loot');dirty();writeSave()}return true}
  if(o.k==='bed'){if(G.boss||swarmOn()){say('Not now','#ffd080');return false}if(p.carry||riding(p)||p.rideWith){say('Your hands are full','#ffd080');return false}p.slp=BUNK.sleep;sfxMe(p,'rest');p.x=G.bk.x+o.x;p.y=G.bk.y+o.y;p.chg=p.holdT=0;p.moving=false;return true}
  return false}
/* asleep; walking gets you up. True while it lasts */
function sleepStep(p,dt){if(!(p.slp>0))return false;const v=moveVec();if((v.x||v.y)&&p.slp<BUNK.sleep-.4||!bunkIn(p)||p.deadT>0){p.slp=0;return false}p.moving=false;p.sprint=false;p.guard=false;p.gvx=p.gvy=0;p.slp-=dt;if(p.slp>0)return true;
  p.slp=0;p.slept=G.t;fillUp(p);const all=G.players.filter(q=>!q.ai&&!q.summon&&!q.pet&&!(q.respawnT>0));
  p.x+=36;/* up, beside the bed */
  if(all.every(q=>q===p||G.t-(q.slept===undefined?-99:q.slept)<4)){for(const q of all)q.slept=undefined;const h0=G.hour;G.hour=(h0+BUNK.hours)%24;G.banner={t:3,a:BUNK.hours+' hours later',b:'It is '+clock(G.hour)+(duskCrossed(h0,G.hour)?'. '+DAYNIGHT.warn.b:'')}}else text(p.x,p.y-76,'Rested. Time moves on when everyone sleeps','#86dccb',true);
  sfx('heal');dirty();return true}
/* how far somebody is from being safe: 0 anywhere inside the castle (its corners too) and on its watchtower */
const havenDist=p=>p.fz>0||havenInside(p)||bunkIn(p)||homeTower(p)?0:dist(p,G.safe);
/* on the floor or the ladder of the castle's own tower, which is part of the castle: nobody attacks there and nothing hurts (owner request 2026-12-23).
   Like the hall, it gives no shelter while a Swarm wave is on */
const homeTower=p=>{const w=G.relax?null:inTower(p);return !!w&&w.k==='castle'},homeTowerSafe=p=>homeTower(p)&&!(G.swarm&&G.swarm.breakT<=0);
/* A pin on the map, one for each player, seen by the whole party (owner request 2026-12-23). v: [x,y] in the world, or null to take it off */
function setPin(p,v){if(!p||G.relax)return false;if(v===null){p.pin=null;return true}if(!Array.isArray(v)||v.length!==2||!v.every(n=>typeof n==='number'&&Number.isFinite(n)))return false;
  p.pin={x:clamp(Math.round(v[0]),0,MW*T),y:clamp(Math.round(v[1]),0,MH*T)};return true}
/* The watchtower (owner request 2026-12-13; since 2026-12-22 it stands alone near the middle of the map, at a place of its own on every
   stage: STAGE_PLAN, G.tw; until then it was a corner of the castle). A ladder leads up its outside to a platform in the open air, the
   highest place there is, for a look at the ground, the sky and the enemies. r: the solid shaft; walk: how far from the middle you can
   go on top; h: how high the platform is; foot and top: where the climb starts and ends, straight south of the middle; near, gap: how
   close you stand to use it, below and on top; up, down, run: climbing speed, and how much Shift adds; step: the walk to the ladder;
   wall, hill: how high a shot from up there must be to pass the castle's walls and the hills; see: how far you can aim; away, keep: an
   enemy hit from up there keeps that far off for that long. Keep in step with TOWER in three/tower.js (test-three checks it).
   Two values per player: fz is how high the floor under them is (0, WATCH.h, or between on the ladder), cl is the climb (1 up, -1 down,
   0 none); lz is still the jump above that floor. Nothing can hurt you up there. The browser runs the same climbStep for its own player. */
const WATCH={r:64,in:52,door:26,walk:50,h:400,foot:34,near:30,gap:24,up:125,down:185,run:1.5,leap:300,leapT:.26,rest:.34,step:120,wall:210,hill:112,see:3600,away:6,keep:1000};
/* The towers of this map ({x,y,a: which way its door looks,k}): the castle's own (G.tc) and the one that stands alone in a far corner (G.tw);
   Relax mode has no castle, so only that one. twAt: the one nearest to o; everybody up a tower is by far nearest to their own */
const towers=()=>G.relax?G.tws1||[]:G.tws||[];
const twAt=o=>{let b=null,bd=1e12;for(const w of towers()){const d=(w.x-o.x)**2+(w.y-o.y)**2;if(d<bd){bd=d;b=w}}return b};
/* a spot d from the tower's middle, towards its door (below 0: the other way, where the ladder is) */
const twSpot=(w,d)=>({x:w.x+Math.cos(w.a)*d,y:w.y+Math.sin(w.a)*d});
/* how far apart on the map, whatever the heights (dist counts them) */
const flat2=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
const inTower=p=>{if(!G||!p)return null;const w=twAt(p);return w&&Math.hypot(p.x-w.x,p.y-w.y)<WATCH.in+4?w:null};
const watchFoot=(p,w)=>{w=w||twAt(p);if(w){const o=twSpot(w,-WATCH.foot);p.x=o.x;p.y=o.y}};
/* its round wall is solid from r down to in, but for the doorway (door: half its width) */
function towerWall(x,y,a){if(!G)return false;const R=WATCH.r+a;for(const w of towers()){const dx=x-w.x,dy=y-w.y;if(Math.abs(dx)>=R||Math.abs(dy)>=R)continue;const d=Math.hypot(dx,dy);if(d>=R||d+a<=WATCH.in)continue;const c=Math.cos(w.a),s=Math.sin(w.a);if(!(dx*c+dy*s>0&&Math.abs(dy*c-dx*s)+a<WATCH.door))return true}return false}
/* what somebody on the ground and somebody up there can't do with each other: touch, lift, revive */
/* Falls (owner request 2026-12-22, "jump freely from the tower and take damage, the same for any other high place"). pk is the highest point
   of a jump above the ground. Falling further than safe costs a share of full life, growing to max at full (the top of the tower and a
   jump). push: how fast somebody coming down along the shaft is moved off it; hop: the push away from the ladder */
const DROP={safe:90,full:440,max:.5,push:240,hop:190,drag:260,rail:8};
/* the platform or the ladder is left behind: from here on the height is a jump's (lz), over the ground */
function leaveTop(p){p.lg=0;p.lz=(p.lz||0)+(p.fz||0);p.fz=0;p.cl=0;p.pk=Math.max(p.pk||0,p.lz)}
function fallHurt(p,pk){const k=clamp((pk-DROP.safe)/(DROP.full-DROP.safe),0,1);if(!(k>0)||p.deadT>0||p.respawnT>0||G.relax)return;const v=p.s.maxHp*DROP.max*k;p.hp-=v;p.hitT=.18;quake(5);cue(p,'hurt','hurt');text(p.x,p.y-72,'-'+Math.max(1,Math.round(v)),'#ff6a5f');burst(p.x,p.y-6,'#d8ccb0',12,150);lifeOut(p)}
const sameFloor=(a,b)=>Math.abs((a.fz||0)-(b.fz||0))<60;
function blocked(x,y,r){const a=r*.8;return wall((x-a)/T|0,(y-a)/T|0)||wall((x+a)/T|0,(y-a)/T|0)||wall((x-a)/T|0,(y+a)/T|0)||wall((x+a)/T|0,(y+a)/T|0)||havenWall(x,y,a)||!!G.pvp&&pvpOut(x,y)}
/* The nearest place someone of radius r can stand, searching outward tile by tile (walkable tiles all connect to the haven) */
function freeSpot(x,y,r=14){if(!blocked(x,y,r)&&!hardIn(x,y,r*.7))return{x,y};const tx=x/T|0,ty=y/T|0;
  for(let d=1;d<=14;d++){let best=null,bd=Infinity;for(let j=-d;j<=d;j++)for(let i=-d;i<=d;i++){if(Math.max(Math.abs(i),Math.abs(j))!==d)continue;const cx=(tx+i+.5)*T,cy=(ty+j+.5)*T;if(blocked(cx,cy,r)||hardIn(cx,cy,r*.7))continue;const k=Math.hypot(cx-x,cy-y);if(k<bd){bd=k;best={x:cx,y:cy}}}if(best)return best}
  return{x:G.safe.x+60,y:G.safe.y+30}}
/* The nearest dry place to stand, searching outward (Phase 21.1): whoever and whatever is put on the map starts on land */
function dryNear(x,y,r=14){if(!blocked(x,y,r)&&!wetAt(x,y)&&!hardIn(x,y,r*.7))return{x,y};const tx=x/T|0,ty=y/T|0;
  for(let d=1;d<=14;d++){let best=null,bd=Infinity;for(let j=-d;j<=d;j++)for(let i=-d;i<=d;i++){if(Math.max(Math.abs(i),Math.abs(j))!==d)continue;const cx=(tx+i+.5)*T,cy=(ty+j+.5)*T;if(blocked(cx,cy,r)||wetAt(cx,cy)||hardIn(cx,cy,r*.7))continue;const k=Math.hypot(cx-x,cy-y);if(k<bd){bd=k;best={x:cx,y:cy}}}if(best)return best}
  return freeSpot(x,y,r)}
/* The way out of the water on foot, round rocks and banks: the farthest spot in plain reach on the shortest way to dry open ground; null when no
   land can be reached. dryNear alone is a straight line, and a few villagers walked against a wall for ever */
function wadeOut(c){const r=c.r,X=i=>(i%MW+.5)*T,Y=i=>((i/MW|0)+.5)*T,free=(x,y)=>!blocked(x,y,r)&&!hardIn(x,y,r*.7),s=(c.y/T|0)*MW+(c.x/T|0),from=new Map([[s,-1]]),Q=[s];let end=-1;
  for(let q=0;q<Q.length&&q<1600&&end<0;q++){const k=Q[q];for(const d of [1,-1,MW,-MW]){const n=k+d;if(from.has(n)||n<MW||n>=MW*(MH-1)||n%MW===0||n%MW===MW-1||!free(X(n),Y(n))||hardIn((X(n)+X(k))/2,(Y(n)+Y(k))/2,r*.7))continue;from.set(n,k);if(!wetAt(X(n),Y(n))){end=n;break}Q.push(n)}}
  if(end<0)return null;const L=[];for(let k=end;k>=0;k=from.get(k))L.push(k);
  for(const k of L){const x=X(k),y=Y(k),n=Math.ceil(Math.hypot(x-c.x,y-c.y)/8);let ok=true;for(let i=1;i<=n&&ok;i++)ok=free(c.x+(x-c.x)*i/n,c.y+(y-c.y)*i/n);if(ok)return{x,y}}
  return{x:X(s),y:Y(s)}}
/* Teleport: jump next to any teammate (online or AI) from the party list. One shared 60 second cooldown. */
const TELEPORT_CD=60;
const canTeleportTo=(p,q)=>!G.pvp&&!!p&&!!q&&q!==p&&!(q.deadT>0||q.respawnT>0)&&!(p.deadT>0||p.respawnT>0)&&!((p.tpT||0)>0)&&G.mode==='play';
function doTeleport(id){const p=G.p,q=G.players.find(o=>(o.id||1)===id);if(!canTeleportTo(p,q))return;if(p.rideWith)hopOut(p);if(p.carry){p.carry.by=0;p.carry=null}
  burst(p.x,p.y-20,'#8fe0ff',16,160);const o=bodySpot(q,p.r||13,46,q.face||0);p.x=o.x;p.y=o.y;p.fz=p.cl=p.lz=p.lv=p.pk=0;p.dashT=0;p.inv=Math.max(p.inv||0,1);p.tpT=TELEPORT_CD;
  G.fx.push({k:'ring',x:p.x,y:p.y,r:10,to:70,t:.4,m:.4,c:'#8fe0ff'});text(p.x,p.y-80,'Teleported','#8fe0ff',true);sfx('dash')}
/* A spot about d from o where someone of radius r stands clear of walls and of every body (solid bodies, 2026-12-10):
   first behind o (away from face), then round it; else the nearest open place */
function bodySpot(o,r,d,face){const busy=(x,y)=>G.players.some(q=>q!==o&&bodyFree(q)&&Math.hypot(q.x-x,q.y-y)<(q.r||14)+r+BODY.gap)||G.enemies.some(e=>bodySolid(e)&&Math.hypot(e.x-x,e.y-y)<(e.r||12)+r+BODY.gap);
  for(let k=0;k<12;k++){const a=face+Math.PI+(k%2?1:-1)*Math.ceil(k/2)*Math.PI/6,x=o.x+Math.cos(a)*d,y=o.y+Math.sin(a)*d;if(!blocked(x,y,r)&&!hardIn(x,y,r*.7)&&!busy(x,y))return{x,y}}
  return freeSpot(o.x-Math.cos(face)*d,o.y+20,r)}
/* Unstuck (U): out of a wall to the nearest open spot, otherwise back to the haven (or the edge of the boss arena) */
const UNSTUCK_CD=10;
function homeSpot(p){if(G.pvp)return pvpSpot(p);let x=G.safe.x+60,y=G.safe.y+30;if(G.boss&&G.arena){const a=Math.atan2(G.safe.y-G.arena.y,G.safe.x-G.arena.x);x=G.arena.x+Math.cos(a)*(G.arena.r-45);y=G.arena.y+Math.sin(a)*(G.arena.r-45)}return freeSpot(x,y,p.r||14)}
function doUnstuck(){const p=G.p;if(!p||p.deadT>0||p.respawnT>0||G.mode!=='play'||G.pvp&&G.pvp.st!=='play')return;if((p.unstuckT||0)>0){addLog('Unstuck ready in '+Math.ceil(p.unstuckT)+' seconds.');return}
  p.unstuckT=UNSTUCK_CD;if(p.flag)pvpDrop(p);if(p.carry){p.carry.by=0;p.carry=null}const to=blocked(p.x,p.y,p.r||14)?freeSpot(p.x,p.y,p.r||14):homeSpot(p);p.x=to.x;p.y=to.y;p.fz=p.cl=p.lz=p.lv=p.pk=0;p.dashT=0;p.inv=Math.max(p.inv||0,1.5);
  burst(p.x,p.y-20,'#8fe0ff',14,140);text(p.x,p.y-80,'Unstuck','#8fe0ff',true)}
/* Fast movers (a sprinting wolf covers 80 units in one slow frame) go in short steps, so nobody jumps over a wall */
const MOVE_STEP=12;
/* nobody steps through the ring of Hell's Duel (duelKeep) */
function move(e,dx,dy){const x=e.x,y=e.y,hit=moveFar(e,dx,dy);return duelKeep(e,x,y)||hit}
function moveFar(e,dx,dy){const n=Math.ceil(Math.max(Math.abs(dx),Math.abs(dy))/MOVE_STEP);if(!(n>1))return moveStep(e,dx,dy);let hit=false;for(let i=0;i<n&&i<60;i++)hit=moveStep(e,dx/n,dy/n)||hit;return hit}
function moveStep(e,dx,dy){if(e.fz>0)return watchMove(e,dx,dy);let hit=false;const ox=e.x,oy=e.y,r=e.wr||e.r;if(!blocked(e.x+dx,e.y,r)&&!(dx&&fenceStop(e,e.x+dx,e.y,dx,dy)))e.x+=dx;else hit=true;if(!blocked(e.x,e.y+dy,r)&&!(dy&&fenceStop(e,e.x,e.y+dy,dx,dy)))e.y+=dy;else hit=true;if(e.x!==ox||e.y!==oy)hardStop(e,ox,oy);/* trunks, rocks, lamp posts (pieces.js) */return hit}
/* on the platform you walk inside its parapet; on the ladder only the climb moves you */
function watchMove(p,dx,dy){const w=twAt(p);if(p.cl||p.fz<WATCH.h||!w)return true;const cx=w.x,cy=w.y,x=p.x+dx-cx,y=p.y+dy-cy,d=Math.hypot(x,y);if(p.lz>DROP.rail&&d>WATCH.walk&&!(w.k==='castle'&&x<-12/* the hall's roof is on that side */)){/* a jump goes over the parapet */p.x=cx+x;p.y=cy+y;if(d>WATCH.r)leaveTop(p);return false}const k=d>WATCH.walk?WATCH.walk/d:1;p.x=cx+x*k;p.y=cy+y*k;return k<1}
/* Water borders (owner request 2026-12-02): wherever open ground or a bridge meets water there is a low border (rails on
   bridges, stones on the shore). Walking into it stops you; keep pushing for RIM.push seconds, or run at it, and you jump
   over on your own. Dodges, abilities, enemies and the bat form are never stopped by it. The browser runs the same
   walkStep for its own player, so the jump is felt at once online. pad: how far from the border you stop. */
const RIM={pad:9,push:.13,t:.32,v:98,side:.7,h:17};
const rimAt=(x,y,w)=>{const W=G.w;if(x<0||y<0)return false;const tx=x/T|0,ty=y/T|0;if(tx>=MW||ty>=MH||!W.ground)return false;const i=idx(tx,ty);return !W.map[i]&&(W.ground[i]===3)!==w};
const wetAt=(x,y)=>rimAt(x,y,false);
/* Swimming (owner request 2026-12-22): a step from the bank the water is over your head. There you swim: slower than walking, with no sprint, and
   you can still fight. deep: how far from dry land that starts. Villagers go for a swim now and then (NPC_SWIM). The drawing (voxel.js poseAnim)
   measures the same water, so every body swims where its rules do. */
const SWIM={deep:14,mul:.8},deepAt=(x,y)=>wetAt(x,y)&&wetAt(x-SWIM.deep,y)&&wetAt(x+SWIM.deep,y)&&wetAt(x,y-SWIM.deep)&&wetAt(x,y+SWIM.deep);
const swims=p=>!(p.fz>0)&&!(p.lz>0)&&!(p.jumpT>0)&&!batForm(p)&&!p.dive&&deepAt(p.x,p.y);
/* Starting and stopping (Phase 16, 2026-12-20): the speed you walk at (gvx, gvy) closes on the speed you want (target) over PACE.up
   when speeding up or turning and PACE.down when slowing, so a run builds over a few steps and a stop slides a little (about speed ×
   PACE.down). Turning takes the shorter time when the new way is wide of the old one. Nothing else changes: the top speed is the same. */
const PACE={up:.09,down:.06,turn:.05};
function paceStep(p,tx,ty,dt){const vx=p.gvx||0,vy=p.gvy||0,want=Math.hypot(tx,ty),now=Math.hypot(vx,vy),turn=want>0&&now>0&&(tx*vx+ty*vy)/(want*now)<.5;
  const k=1-Math.exp(-dt/(turn?PACE.turn:want>=now?PACE.up:PACE.down));let x=vx+(tx-vx)*k,y=vy+(ty-vy)*k;if(!want&&Math.hypot(x,y)<4)x=y=0;p.gvx=x;p.gvy=y;return{x,y}}
/* Over low land (owner 2027-01-01: "for small terrain, almost same level with character, make it jumpable, or slide above it to pass it
   through; if it's too high, do nothing"). Solid land one tile deep is about as high as a body (30 to 45 on every stage, measured); two and
   more deep it is mostly 45 to 145, and the waterfall's cliff 160 and more. So: a jump into low land carries you over, and when the jump alone is too short you slide on above it at
   height h to the other side. Nobody stands on it. It starts only if there is open ground straight behind (or a little to the side, turn)
   within max; else the land stops you as ever. In the views without a jump you push into it for push seconds. One copy for both sides,
   so it is felt at once online. ovX, ovY: the speed across; ovT: how long it still takes */
const OVER={h:44,from:14,rise:300,max:170,v:[165,250],push:.3,near:10,turn:[0,.3,-.3,.6,-.6]};
const LOW_OF=new WeakMap();
/* is this solid tile low: open ground at one of its eight sides, and no edge of the map, waterfall, house or locked river */
function lowTile(tx,ty){const W=G.w;if(tx<2||ty<2||tx>=MW-2||ty>=MH-2)return false;let L=LOW_OF.get(W.map);if(!L||L.length!==MW*MH){L=new Int8Array(MW*MH);LOW_OF.set(W.map,L)}const i=idx(tx,ty);if(L[i])return L[i]>0;
  const F=W.fall,bad=!W.map[i]||W.lock&&W.lock[i]||W.bld&&W.bld[i]||F&&Math.abs(tx-F.x)<=F.cliff+3&&ty<=F.face+4;let low=false;if(!bad)for(let b=-1;b<2;b++)for(let a=-1;a<2;a++)if(!W.map[idx(tx+a,ty+b)])low=true;L[i]=low?1:-1;return low}
/* how far it is to open ground behind the low land that way, or 0 */
function lowWay(p,ux,uy){const r=p.r||13,a=r*.8;let solid=false;for(let d=4;d<=OVER.max;d+=6){const x=p.x+ux*d,y=p.y+uy*d;if(havenWall(x,y,a)||G.pvp&&pvpOut(x,y)||hardOver(x,y,r*.5,OVER.h))return 0;
    if(!blocked(x,y,r)){if(solid&&!hardIn(x,y,r*.7)&&!blocked(x+ux*5,y+uy*5,r))return d+5;if(!solid&&d>OVER.near+8)return 0;continue}solid=true;
    for(const s of[-a,a])for(const q of[-a,a]){const tx=(x+s)/T|0,ty=(y+q)/T|0;if(wall(tx,ty)&&!lowTile(tx,ty))return 0}}return 0}
function overGo(p,dx,dy){const l=Math.hypot(dx,dy);if(!l)return null;const a0=Math.atan2(dy,dx);if(!blocked(p.x+dx/l*OVER.near,p.y+dy/l*OVER.near,p.r||13))return null;for(const t of OVER.turn){const ux=Math.cos(a0+t),uy=Math.sin(a0+t),d=lowWay(p,ux,uy);if(d)return{ux,uy,d}}return null}
/* one step of the slide. Whoever is moved away in the middle of it (a teleport) is out of it */
function overStep(p,dt){const s=Math.min(dt,p.ovT),x=p.x,y=p.y;p.ovT-=s;if(Math.hypot(x-p.ovAx,y-p.ovAy)>60){p.ovT=0;return}p.x+=p.ovX*s;p.y+=p.ovY*s;if(duelKeep(p,x,y))p.ovT=0;p.ovAx=p.x;p.ovAy=p.y;if(p.ovT<1e-6)p.ovT=0;if(!p.ovT)overOut(p)}
/* never left inside the land, whatever ended it */
function overOut(p){p.ovT=0;if(blocked(p.x,p.y,p.r||13)){const o=freeSpot(p.x,p.y,p.r||13);p.x=o.x;p.y=o.y}}
function walkStep(p,dx,dy,dt){
  if(p.fz>0){p.jumpT=0;p.jumpP=0;if(dx||dy)move(p,dx,dy);return}
  if(p.ovT>0)return;// jumpStep carries it across
  if(p.lz>0||p.lv>0){p.jumpT=0;p.jumpP=0;if(!(dx||dy))return;const o=p.lz>=OVER.from&&!p.ovN?overGo(p,dx,dy):null;if(o){p.ovN=1;/* one slide for each jump */const v=clamp(Math.hypot(dx,dy)/Math.max(dt,1e-3),OVER.v[0],OVER.v[1]);p.ovX=o.ux*v;p.ovY=o.uy*v;p.ovT=o.d/v;p.ovAx=p.x;p.ovAy=p.y;return}{const k=JUMP.air*leapAir(p);move(p,dx*k,dy*k)}return}// a third-person jump: steered, over borders
  if(p.jumpT>0){const s=Math.min(dt,p.jumpT);p.jumpT=Math.max(0,p.jumpT-dt);p.jumpP=0;move(p,(p.jumpX||0)*s,(p.jumpY||0)*s);return}
  if(!(dx||dy)){p.jumpP=p.ovP=0;return}
  if(batForm(p)){move(p,dx,dy);return}
  if(!p.pov&&!G.relax&&p.stats&&!p.ai&&!p.pet&&!p.summon&&!(p.landT>0)){const l=Math.hypot(dx,dy);if(blocked(p.x+dx/l*4,p.y+dy/l*4,p.r||13)){p.ovP=(p.ovP||0)+dt;if(p.ovP>=OVER.push){p.ovP=0;if(!wolfForm(p)&&overGo(p,dx,dy)){jumpOff(p);if(airborne(p)){p.jumpP=0;return}}}}else p.ovP=0}
  const w=wetAt(p.x,p.y),sx=Math.sign(dx),sy=Math.sign(dy),bx=!!sx&&rimAt(p.x+dx+sx*RIM.pad,p.y,w);let by=!!sy&&rimAt(p.x,p.y+dy+sy*RIM.pad,w);
  if(!bx&&!by){const nx=p.x+dx;if(sy&&rimAt(nx,p.y+dy+sy*RIM.pad,wetAt(nx,p.y)))by=true;else{p.jumpP=0;move(p,dx,dy);return}}
  /* a light touch along the border only slides; pushing into it for a moment, or running at it, jumps */
  const l=Math.hypot(dx,dy),into=Math.max(bx?Math.abs(dx):0,by?Math.abs(dy):0)/l;p.jumpP=into>.35?(p.jumpP||0)+dt:0;
  // in third and first person too since 2026-12-25 (owner: "running thru pond/water does not auto jump"); until then you had to press Space there
  if(p.jumpP>(p.sprint?0:RIM.push)-1e-9){const useX=bx&&(!by||Math.abs(dx)>=Math.abs(dy)),k=l/Math.max(dt,1e-3)*RIM.side;p.jumpT=RIM.t;p.jumpP=0;p.jumpX=useX?sx*RIM.v:dx/l*k;p.jumpY=useX?dy/l*k:sy*RIM.v;return}
  move(p,bx?0:dx,by?0:dy)}
/* can this player see that enemy: over the hills and walls from the watchtower */
const inSight=(p,e)=>p.fz>0?!losHigh(p,e,p.fz+38,30):los(e,p);
function los(a,b){const d=dist(a,b),n=Math.ceil(d/18);for(let i=1;i<n;i++){const t=i/n;if(wall((a.x+(b.x-a.x)*t)/T|0,(a.y+(b.y-a.y)*t)/T|0))return false}return true}
/* a straight line that also stops at the haven's walls: what a third-person shot can reach (the other views' shots pass over them) */
function losWalls(a,b){if(!los(a,b))return false;const s=G.safe;if(!s)return true;const dx=b.x-a.x,dy=b.y-a.y,L=dx*dx+dy*dy||1,off=(s,r)=>{const u=clamp(((s.x-a.x)*dx+(s.y-a.y)*dy)/L,0,1);return Math.hypot(a.x+dx*u-s.x,a.y+dy*u-s.y)>r};if(off(s,HAVEN.w/2+HAVEN.d/2)&&towers().every(w=>off(w,WATCH.r+4))&&(!bunkHere()||off(G.bk,BUNK.w/2+BUNK.d/2)))return true;const n=Math.ceil(Math.sqrt(L)/7);for(let i=1;i<n;i++)if(havenWall(a.x+dx*i/n,a.y+dy*i/n,1))return false;return true}
/* from the watchtower: the line goes down from z0 to z1, so only its low end can meet a hill or a castle wall. 0 if clear, else how far off it stops */
function losHigh(a,b,z0,z1){const d=Math.hypot(a.x-b.x,a.y-b.y),n=Math.ceil(d/10);for(let i=1;i<n;i++){const t=i/n,z=z0+(z1-z0)*t;if(z>WATCH.wall)continue;const x=a.x+(b.x-a.x)*t,y=a.y+(b.y-a.y)*t;if(z<=WATCH.hill&&wall(x/T|0,y/T|0)||castleWall(x,y,1))return d*t}return 0}
function updateFlow(){
  const {flow,queue,map}=G.w;flow.fill(-1);for(const w of towers())for(let j=-2;j<2;j++)for(let i=-2;i<2;i++)if(Math.hypot(i+.5,j+.5)*T<WATCH.r+4)flow[idx(clamp(w.x/T+i|0,0,MW-1),clamp(w.y/T+j|0,0,MH-1))]=32000;/* nobody walks into a tower */const bk=bunkHere();if(bk)for(let y=-2;y<=1;y++)for(let x=-3;x<3;x++)flow[idx(bk.x/T+x,bk.y/T+y)]=32000;/* nor through the barracks */let h=0,t=0;for(const o of alivePlayers()){const tw=inTower(o),q=tw?twSpot(tw,WATCH.r+34):bk&&bunkIn(o)?{x:bk.x,y:bk.y+BUNK.d/2+30}:o,s=idx(clamp(q.x/T|0,0,MW-1),clamp(q.y/T|0,0,MH-1));if(flow[s]<0){flow[s]=0;queue[t++]=s}}
  while(h<t){const c=queue[h++],x=c%MW,y=c/MW|0,d=flow[c];
    if(x>0){const n=c-1;if(flow[n]<0&&!map[n]){flow[n]=d+1;queue[t++]=n}}
    if(x<MW-1){const n=c+1;if(flow[n]<0&&!map[n]){flow[n]=d+1;queue[t++]=n}}
    if(y>0){const n=c-MW;if(flow[n]<0&&!map[n]){flow[n]=d+1;queue[t++]=n}}
    if(y<MH-1){const n=c+MW;if(flow[n]<0&&!map[n]){flow[n]=d+1;queue[t++]=n}}}
}
function flowAngle(e){const tx=e.x/T|0,ty=e.y/T|0;let b=Infinity,ba=null;
  [[1,0],[-1,0],[0,1],[0,-1]].forEach(([dx,dy])=>{const nx=tx+dx,ny=ty+dy;if(wall(nx,ny))return;const f=G.w.flow[idx(nx,ny)];if(f>=0&&f<b){b=f;ba=Math.atan2((ny+.5)*T-e.y,(nx+.5)*T-e.x)}});return ba}

/* Day and night: 0 is full daylight, 1 is deep night */
function nightness(h){return nightness0(h)*(G&&G.relax?RELAX.night:G&&G.pvp?VERSUS.night:1)}// relax mode: always night, but not as dark; Warzone: light enough to fight in
function nightness0(h){h=(h%24+24)%24;if(h>=8&&h<17)return 0;if(h>=17&&h<20)return(h-17)/3;if(h>=20||h<5)return 1;return 1-(h-5)/3}
/* Day and night rules (C-73, design section 16). nightness() above is the smooth light level for drawing and crowds;
   the rules read the four periods from this one table. enemyDmg: enemies spawned in the period. gold and xp: kill rewards.
   elite: multiplies the elite chance of rivals and the strong chance of minions. shop: safehouse prices. safeHeal: safehouse
   healing. ranged: chance a hero or villain rival is re-picked from the ranged fighters (the day's "more shooters").
   el: player damage bonus by element. crowdNight: extra rivals on the streets at full night (scaled by nightness, so
   dusk ramps up and day is quietest). retreat: night-born rivals leave at dawn (see dawnRetreat). warnAt: the warning hour. */
const DAYNIGHT={
  periods:[
    {id:'dawn',n:'Dawn',from:5,to:8,enemyDmg:1,gold:1,xp:1,elite:1,shop:1,safeHeal:1.5,ranged:0,el:{}},
    {id:'day',n:'Day',from:8,to:17,enemyDmg:1,gold:1,xp:1,elite:1,shop:.9,safeHeal:1,ranged:.5,el:{holy:1.15}},
    {id:'dusk',n:'Dusk',from:17,to:20,enemyDmg:1,gold:1,xp:1,elite:1,shop:1,safeHeal:1,ranged:0,el:{burn:1.15}},
    {id:'night',n:'Night',from:20,to:5,enemyDmg:1.15,gold:1.25,xp:1.25,elite:2,shop:1,safeHeal:1,ranged:0,el:{void:1.15}}],
  crowdNight:5,retreat:{far:650,unseen:400,maxT:8},warnAt:19,warn:{a:'Night is coming',b:'Enemies grow stronger at 20:00. Elites are twice as likely.'}
};
function period(h){h=(h%24+24)%24;return DAYNIGHT.periods.find(q=>q.from<q.to?h>=q.from&&h<q.to:h>=q.from||h<q.to)}
const dn=()=>period(G.hour),elemTime=el=>(el&&dn().el[el])||1;
/* Dawn: ordinary rivals that arrived at night give up and walk away, then vanish out of sight (no kill, no reward).
   Bosses, elites, villains, Shades, Swarm waves, story foes, stage enemies (stalkers, lurkers and the like) and anyone
   mid-attack stay and fight. */
const RETREAT_ROLES=['rusher','brute','shooter','caster','guard','healer'];
const canRetreat=e=>e.bornNight&&e.kind==='rival'&&!e.elite&&!e.vill&&!e.shade&&!e.swarm&&!G.swarm&&!G.story&&RETREAT_ROLES.includes(e.role)&&!e.shieldbearer&&!e.scrapGolem&&!(e.wind>0)&&!(e.healWind>0);
function dawnRetreat(e,dt){if(!e.retreat){if(dn().id!=='dawn'||!canRetreat(e))return false;e.retreat=true;e.retreatT=0;e.aware=false;e.wind=0;text(e.x,e.y-70,'Retreats','#d8c8a8')}
  const q=nearestPlayer(e),R=DAYNIGHT.retreat;e.retreatT+=dt;const d=q?dist(e,q):1e9;
  if(!q||d>R.far||(d>R.unseen&&!los(e,q))||e.retreatT>R.maxT){e.dead=true;e.gone=true;return true}
  const b=Math.atan2(e.y-q.y,e.x-q.x);stepMove(e,b,e.sp*dt);e.ang=b;e.walk+=dt*6;e.moving=true;return true}
/* The clock crossed the warning hour this frame (handles the wrap past midnight). */
function duskCrossed(h0,h1){const w=DAYNIGHT.warnAt;return h1>=h0?h0<w&&h1>=w:h0<w||h1>=w}
/* Weather (owner request 2026-12-02): sunny, breeze, rain (light, steady, heavy), snow or a storm, picked at random when a
   stage starts, at dawn, at nightfall, and every WX.every seconds in between (since 2026-12-08; it used to last the whole day
   or night, so whole stages went by in sun). It is drawn and heard only; it changes no rule. Story chapters hold their hour
   still, so there it changes every WX.story seconds. G.wx is sent to every client. wx: {k, lv (rain 1 to 3)}. */
/* every: a new roll after this many seconds even without dawn or dusk (6 game hours; owner report 2026-12-07: no weather seen
   for whole stages). calm: sun and breeze, never the same one two stages running. */
const WX={w:[['sun',30],['breeze',20],['rain',27],['snow',13],['storm',10]],story:150,every:120,calm:['sun','breeze'],night:19,day:5};
const wxNight=h=>h>=WX.night||h<WX.day;
/* the weather a new stage starts with: never the same calm weather as the stage before */
const wxStageRoll=()=>rollWeather(G.wx&&WX.calm.includes(G.wx.k)?G.wx.k:null);
function rollWeather(not){const L=WX.w.filter(q=>q[0]!==not);let r=Math.random()*L.reduce((a,q)=>a+q[1],0),k=L[0][0];for(const q of L){r-=q[1];if(r<0){k=q[0];break}}return{k,lv:k==='rain'?1+Math.min(2,Math.floor(Math.random()*3)):k==='storm'?3:1}}
function wxStep(dt){if(!G.wx){G.wx=rollWeather();G.wxN=wxNight(G.hour);G.wxT=0;return}const n=wxNight(G.hour);G.wxT=(G.wxT||0)+dt;if(n===G.wxN&&G.wxT<(G.story?WX.story:WX.every))return;G.wxN=n;G.wxT=0;G.wx=rollWeather(G.wx.k==='rain'?null:G.wx.k)}
const wxWire=()=>G.wx?G.wx.k+':'+G.wx.lv:'',wxRead=s=>{const a=String(s||'').split(':'),k=a[0];if(!WX.w.some(q=>q[0]===k))return null;return{k,lv:clamp(a[1]|0,1,3)}};
function tintOf(h,n){h=(h%24+24)%24;const warm=(h>=5&&h<8)||(h>=16&&h<20);return warm&&n<.75?{c:[235,120,60],a:.16+.12*Math.sin(n*Math.PI)}:{c:[14,18,52],a:n*.62}}
const clock=h=>{h=(h%24+24)%24;const hh=h|0,m=(h-hh)*60|0;return String(hh).padStart(2,'0')+':'+String(m-(m%5)).padStart(2,'0')};

/* ---------- Stage flow ---------- */
/* Everything full: a new run, a new level, a return to the haven */
const fillUp=p=>{p.hp=p.s.maxHp;p.mana=p.s.maxMana;p.stam=p.s.maxStam};
function freshPlayer(name){return{char:name,id:1,x:0,y:0,r:13,hp:100,mana:50,lvl:1,xp:0,gold:20,potions:3+(archOf(name).potions||0),fast:1,magic:1,stamina:1,stam:100,gear:{armor:null,clothes:null,tool:null},bag:[],weapons:weaponOf(name)==='fists'?['fists']:['fists',weaponOf(name)],weapon:weaponOf(name),weaponUpgrades:{},achievements:{},weaponHealCd:0,runBoons:{wide:0,opening:0},boonPending:false,teamCd:0,breakReady:0,tauntGuard:0,mendT:0,mendRate:0,stats:STATS[name],skills:{},train:{str:0,end:0,agi:0},sp:0,maxStage:1,beaten:0,kills:0,rage:0,bestCombo:0,combo:0,comboT:0,comboPop:0,comboTier:null,ult:null,nearSafe:false,killerT:0,deadT:0,respawnT:0,downCount:0,lastDown:-100,secondWind:false,reviveHold:0,reviveTarget:0,reviveProgress:0,cd:{slash:0,bolt:0,pull:0,dash:0,potion:0},face:0,inv:0,dashT:0,dashX:0,dashY:0,swing:0,swingA:0,walk:0,moving:false,atkT:0,pickT:0,hitT:0,castT:0,guard:false,fastT:0,magicT:0,s:{}}}
function recalc(){
  const p=G.p,sk=id=>p.skills[id]||0,v=vitalsOf(p.char,p.lvl),s={dmg:11+p.lvl*2.6+p.train.str*2,maxHp:v.maxHp+p.train.end*15,maxMana:v.maxMana,maxStam:v.maxStam,armor:p.lvl*1.6,crit:.05,speed:v.speed+p.train.agi*2,leech:0,regen:3,lifeRegen:0,blast:64,dashCd:2.4,mana:0,hp:0,spellCost:16,cdMul:1-.012*(p.lvl-1)-.03*p.train.agi,guardMul:1,mendMul:1};
  Object.values(p.gear).forEach(it=>{if(!it)return;for(const k in it.aff)s[k]=(s[k]||0)+it.aff[k]});
  s.maxHp+=s.hp;s.maxMana+=s.mana;archOf(p.char).f(s);{const ps=passiveOf(p.char);if(ps)ps[2](s)}
  s.maxHp*=1+sk('tough')*.06;s.speed=Math.min(290,s.speed*(1+sk('foot')*.02));s.regen+=sk('focus');s.crit+=sk('crit')*.015;s.leech+=sk('leech')*.5;s.guardMul+=sk('guard')*.12;s.mendMul+=sk('mend')*.1;
  /* Haste: levels and Agility shorten every ability cooldown, but never past 60% of the base timer. Character quirks apply first, so the floor holds for them too. */
  s.cdMul=Math.max(.6,Math.min(1,s.cdMul));s.crit=Math.min(CRIT_CAP,s.crit);if(isCaster(p.char))s.regen*=CASTER_REGEN;
  if(p.pet){const o=p.boostOf,W=BEAST.wolf;if(o){s.dmg=o.dmg;s.maxHp=o.maxHp*W.hp;s.speed=o.speed*W.run;s.armor=o.armor}}
  else if(p.summon){const b=plus(SIG.Inventor.ally.boost),o=p.boostOf;if(o){s.dmg=Math.max(s.dmg,o.dmg)*b;s.maxHp=Math.max(s.maxHp,o.maxHp)*b;s.speed=Math.max(s.speed,o.speed)*b;s.armor=Math.max(s.armor,o.armor)*b}s.cdMul/=b}
  else if(p.ai){s.dmg*=AI_MATE.k;s.maxHp*=AI_MATE.k;s.speed*=AI_MATE.spd;s.cdMul*=AI_MATE.cd}
  if(G.pvp)pvpStats(p,s);
  p.s=s;p.hp=Math.min(p.hp,s.maxHp);p.mana=Math.min(p.mana,s.maxMana);if(p.stam!==undefined)p.stam=Math.min(p.stam,s.maxStam);dirty();
}
function baseState(demo){return{mode:'title',demo,mp:false,players:[],t:0,hour:6,p:null,enemies:[],npcs:[],shots:[],loot:[],fx:[],texts:[],log:[],shake:0,flowT:0,banner:null,count:0,boss:null,spawnT:0,killsStage:0,stage:1,w:null,quipT:3,props:[],chain:{n:0,t:0,tier:null},link:null}}
/* Same seed gives the same map, so the server only has to send a number to draw the whole stage */
const seededRun=(seed,fn)=>{const real=Math.random;let a=seed|0;Math.random=()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};try{return fn()}finally{Math.random=real}};
const genCitySeeded=(seed,n=G&&G.stage)=>seededRun(seed,()=>genCity(n));/* n: the stage whose plan it follows, else the one being played */
/* A stage's map, built once and kept: coming back to a stage (a new run, a retry, travel) costs a copy of its grids, and its key lets the 3D
   world keep the scenery it already built (w3Stage). Each caller gets its own grids, as rooms and tests change them. */
const STAGE_MAPS=new Map();
/* every open fire of a map becomes a lamp post too (was: it was an open fire). Two of them stood in the castle, where a tall post does not fit: the one in the
   front wall stands outside it, by the door, and the one in the hall goes (the hall has its own lights). fires: all of them where they were (relax mode has no castle) */
function firesToPosts(w){const P=w.posts||[],sx=(w.start.x+6)*T,sy=(w.start.y+5)*T,hx=HAVEN.w/2+HAVEN.cor,hy=HAVEN.d/2+24,all=(w.props.filter(o=>o.t==='lamp').map((o,i)=>({t:'post',i:P.length+i,x:o.x,y:o.y,tx:o.x/T|0,ty:o.y/T|0,a:0,was:1}))),out=P.slice();for(const o of all){if(Math.abs(o.x-sx)<hx&&Math.abs(o.y-sy)<hy){if(o.y<sy+hy-60)continue;const y=sy+hy+22;out.push(Object.assign({},o,{y,ty:y/T|0}))}else out.push(o)}
  out.spots=P.spots;return Object.assign(w,{props:w.props.filter(o=>o.t!=='lamp'),lamps:[],posts:out,fires:all})}
/* The benches (owner 2026-12-23: "some of the lamp post ... has bench ... maximum 2 player can sit down, press E to sit/get up"): beside some of Stage 1's
   Old Town posts, so in quick mode and relax mode both. Like the posts they stop nobody. E near one sits you on its nearest free end; E again, walking,
   a blow or anything you do gets you up. off: from the post to the bench's middle, side and tp: how much of that is left with the small bodies of
   third person (the bench is drawn as small as they are); seat: from its middle to a seat; reach: how near E works; out, rise: how far in front of it
   you stand up, and how long that takes; was, more: at most so many by the posts of the old fires (relax mode has only those) and by the others; gap: tiles
   between two of them. p.sit: 0, or 1 + 2 * bench + seat (from 1001: a seat of the owner's pieces, pieces.js), below 0 while getting up */
const BENCH={off:60,big:1.3,/* quick mode's heroes are broader than C1 and C2: their benches are this much bigger */seat:17,reach:50,out:22,rise:.32,was:8,more:11,gap:9,tp:.45,half:38};
function benchMake(w){const P=w.posts,big=w.props.filter(o=>!['grass','flower','fern','mush','shrub'].includes(o.t)),sx=(w.start.x+6)*T,sy=(w.start.y+5)*T,H=w.hills||[],all=[],
    g=(x,y)=>{const i=x/T|0,j=y/T|0;if(i<3||j<3||i>=MW-3||j>=MH-3)return 9;const c=idx(i,j);return w.map[c]||w.thicket[c]?9:w.ground[c]},far=(l,x,y,d)=>l.every(o=>Math.abs(o.x-x)>d||Math.abs(o.y-y)>d||Math.hypot(o.x-x,o.y-y)>d);
  for(const o of P){const near=big.filter(q=>Math.abs(q.x-o.x)<170&&Math.abs(q.y-o.y)<170);let best=null;for(let k=0;k<4;k++)for(const sd of [1,-1]){const a=k*Math.PI/2,c=Math.round(Math.cos(a)),n=Math.round(Math.sin(a)),x=o.x-n*sd*BENCH.off,y=o.y+c*sd*BENCH.off,at=(f,l)=>[x+c*f-n*l,y+n*f+c*l];
      if(![[-16,-56],[-16,0],[-16,56],[14,-56],[14,0],[14,56]].every(q=>{const v=g(...at(...q));/* the old fires stand on courts and paths */return v===0||v===2||v===1&&o.was})||![[34,-20],[34,20],[60,0]].every(q=>g(...at(...q))<3))continue;
      const zs=[[-16,-50],[-16,50],[12,-50],[12,50],[34,0]].map(q=>hillsAt(H,...at(...q)));if(Math.max(...zs)-Math.min(...zs)>1.5)continue;
      if(!far(near,x,y,60)||!far(w.fences||[],x,y,74)||!far(P.filter(q=>q!==o),x,y,90)||Math.abs(x-sx)<HAVEN.w/2+90&&Math.abs(y-sy)<HAVEN.d/2+90||w.tower&&Math.hypot(x-w.tower.x*T,y-w.tower.y*T)<WATCH.r+90||w.bunk&&Math.hypot(x-w.bunk.x*T,y-w.bunk.y*T)<220)continue;
      // the better the view, the better the place: far ahead, over water or a path; and a little for facing south, where the flat views see its front
      let v=k===1?1.5:0,wet=0,way=0;for(let i=1;i<=8;i++){const q=g(...at(20+i*T,0));if(q===9)break;v++;if(q===3&&i>1)wet=5;if(q===1&&i<4)way=3}v+=wet+way;if(!best||v>best.v)best={v,a,sd,x,y,px:o.x,py:o.y,was:o.was?1:0}}
    if(best)all.push(best)}
  all.sort((p,q)=>q.was-p.was||q.v-p.v);const out=[];let n=0,m=0;for(const o of all){if(o.was?n>=BENCH.was:m>=BENCH.more)continue;if(!far(out,o.x,o.y,BENCH.gap*T))continue;if(o.was)n++;else m++;out.push(o)}return out}
const benches=()=>G&&G.w&&G.w.benches||[];
/* how big the bodies are where this player looks: third person has them small (TP_BODY in effects3d.js), in relax mode and on the server alike */
const benchK=()=>G.relax?1:BENCH.big,sitK=p=>G.relax?relaxBodyK():(p&&p.pov?BENCH.tp:1)*BENCH.big;
/* the middle of a bench, and a seat on it (0 or 1), at body size k */
const benchMid=(o,k=1)=>{const d=o.sd*(22+(BENCH.off-22)*k),c=Math.cos(o.a),n=Math.sin(o.a);return{x:o.px-n*d,y:o.py+c*d}};
const benchSeat=(o,s,k=1)=>{const m=benchMid(o,k),d=(s?1:-1)*BENCH.seat*k,c=Math.cos(o.a),n=Math.sin(o.a);return{x:m.x-n*d+c*2*k,y:m.y+c*d+n*2*k,a:o.a}};
const sitAt=q=>{const n=Math.abs(q.sit)-1;if(n>=1000)return pcSeat(n-1000);const o=benches()[n>>1];return o?benchSeat(o,n&1,sitK(q)):null};
const seatTaken=(n,p)=>G.players.some(q=>q!==p&&q.sit&&Math.abs(q.sit)===n&&!(q.deadT>0||q.respawnT>0))||!!(G.relax&&Math.abs(G.relax.mate.sit||0)===n);
/* the seat E would take here: 1 + 2 * bench + seat, or 0 */
function benchAt(p){if(!p||p.sit||!benches().length||p.fz>0||p.cl||p.slp>0||p.bike)return 0;const k=sitK(p);let b=0,bd=BENCH.reach;benches().forEach((o,i)=>{if(Math.abs(o.px-p.x)>160||Math.abs(o.py-p.y)>160)return;for(const s of [0,1]){const q=benchSeat(o,s,k),d=Math.hypot(p.x-q.x,p.y-q.y);if(d<bd&&!seatTaken(1+i*2+s,p)){bd=d;b=1+i*2+s}}});return b}
/* what else you are doing: none of it is done sitting */
const sitBusy=p=>p.deadT>0||p.respawnT>0||perkOn(p,'LaneSpring')||p.dashT>0||p.jcT>0||airborne(p)||p.jumpT>0||p.atkT>0||p.chg>0||p.castT>0||p.hitT>0||p.lungeT>0||p.stunT>0||p.webT>0||p.grabT>0||p.slp>0||!!p.cl||p.fz>0||!!p.beam||!!p.abilCast||!!p.carry||!!p.rideWith||!!p.bike||!!p.pet||riding(p)||batForm(p)||wolfForm(p)||!!p.dive||p.rw>0||wetAt(p.x,p.y);
function sitUp(q){if(q.sit>0){q.sit=-q.sit;q.sitR=BENCH.rise}}
/* E: sit down, or get up again */
function doSit(){const p=G.p;if(!p||p.deadT>0||p.respawnT>0)return false;if(p.sit){sitUp(p);return true}const n=benchAt(p);return n?sitOn(p,n):false}
function sitOn(p,n){if(sitBusy(p)){text(p.x,p.y-76,p.carry||p.rideWith||riding(p)?'Your hands are full':'Not now','#ffd080',true);return false}
  p.sit=n;sfxMe(p,'rest');p.sitF=false;p.sitR=0;p.guard=p.moving=p.sprint=false;p.holdT=0;p.gvx=p.gvy=0;return true}
/* a body on its seat, or getting up in front of it; false once it stands */
function sitHold(q,dt){const s=sitAt(q);if(!s){q.sit=0;return false}const up=q.sit<0,k=sitK(q);if(up)q.sitR-=dt;const f=up?(s.o||BENCH.out*k)*clamp(1.15-q.sitR/BENCH.rise,0,1):0,e=1-Math.exp(-dt*(up?16:9));
  q.x+=(s.x+Math.cos(s.a)*f-q.x)*e;q.y+=(s.y+Math.sin(s.a)*f-q.y)*e;q.moving=false;if(up&&q.sitR<=0){q.sit=0;return false}return true}
/* once a turn while p sits: v is where they push, up a wish to get up, busy ends it at once. True while they are on the bench */
function sitStep(p,dt,v=moveVec(),up=false,busy=sitBusy(p)||!!(mouse.left||mouse.right||touchHold.slash||touchHold.guard)){if(!p.sit)return false;if(busy){p.sit=0;return false}
  // still walking as E was pressed: only a new push gets them up
  const push=Math.hypot(v.x,v.y)>.1;if(!push)p.sitF=true;if(up||push&&p.sitF)sitUp(p);const s=sitAt(p);if(s)p.face=p.moveA=s.a;p.sprint=p.guard=false;p.gvx=p.gvy=0;return sitHold(p,dt)}
function stageMap(n,seed){const key=n+':'+seed;let w=STAGE_MAPS.get(key);if(!w){w=genCitySeeded(seed,n);w.key=key;w.props=treesApart(w.props,w.map);STAGE_MAPS.set(key,w);if(STAGE_MAPS.size>12)STAGE_MAPS.delete(STAGE_MAPS.keys().next().value)}else w.mini();
  const c=Object.assign({},w,{map:w.map.slice(),ground:w.ground.slice(),thicket:w.thicket.slice(),props:w.props.slice(),open:w.open.slice(),cover:w.cover.slice(),flow:new Int16Array(w.flow.length),queue:new Int32Array(w.queue.length)});if(n!==1)return c;firesToPosts(c);if(w.key===key&&w.bn)c.benches=w.bn;else c.benches=w.bn=benchMake(c);/* no shrub grows through one */c.props=c.props.filter(o=>o.t!=='shrub'||!c.benches.some(b=>Math.hypot(o.x-b.x,o.y-b.y)<60));return c}
/* Things that belong to the map (quest givers, plates, bells, springs, the generator, the scout's camp) stand in the same place each time too:
   fixedSpots(k,fn) runs fn on a stream of the stage's own, k apart for each kind, and measures distances from the castle, not from the players */
let FIXED_AT=null;
const fixedSpots=(k,fn)=>{if(G.story||FIXED_AT)return fn();FIXED_AT=[G.safe];try{return seededRun(stagePlan(G.stage).seed*31+k*977,fn)}finally{FIXED_AT=null}};
function placeInStage(n){const w=G.w;G.fd=G.pc=G.lx='';for(const f of w.fences||[]){f.dn=0;f.dt=-9;f.bt=undefined}G.safe={x:(w.start.x+6)*T,y:(w.start.y+5)*T};G.gate={x:(w.boss.x+6)*T,y:(w.boss.y+5)*T,open:G.killsStage>=quota(n)};G.tc={x:G.safe.x+HAVEN.w/2+WATCH.in,y:G.safe.y+HAVEN.ty,a:Math.PI,k:'castle'};if(G.story)towerRoom(G.tc);
  G.tw=w.tower?{x:w.tower.x*T,y:w.tower.y*T}:G.story?towerSpot():null;if(G.tw){G.tw.a=Math.PI/2;G.tw.k='lone'}G.tws1=G.tw?[G.tw]:[];G.tws=[G.tc].concat(G.tws1);G.bk=!G.story&&w.bunk?{x:w.bunk.x*T,y:w.bunk.y*T}:null}
/* the hand-laid maps leave no room beside their castle: the tiles under its watchtower are opened and paved */
function towerRoom(o){const w=G.w;for(let y=(o.y-WATCH.r-T)/T|0;y<=(o.y+WATCH.r+T)/T;y++)for(let x=(o.x-WATCH.r)/T|0;x<=(o.x+WATCH.r+T)/T;x++)if(x>1&&y>1&&x<MW-2&&y<MH-2&&Math.hypot((x+.5)*T-o.x,(y+.5)*T-o.y)<WATCH.r+T){const c=idx(x,y);if(w.ground[c]===3||w.ground[c]===4)continue;w.map[c]=0;w.ground[c]=2}
  w.props=w.props.filter(q=>Math.hypot(q.x-o.x,q.y-o.y)>WATCH.r+24)}
/* the hand-laid story maps have no plan: the tower takes the open, dry, empty place nearest the middle, away from houses and props */
function towerSpot(){const w=G.w;let best=null,bd=1e9;for(let y=5;y<MH-5;y++)for(let x=5;x<MW-5;x++){const d=Math.hypot(x-MW/2,y-MH/2);if(d>=bd||Math.hypot(x*T-G.safe.x,y*T-G.safe.y)<560||Math.hypot(x*T-G.gate.x,y*T-G.gate.y)<480)continue;let ok=true;
    for(let j=-3;j<3&&ok;j++)for(let i=-3;i<3;i++){const c=idx(x+i,y+j);if(w.map[c]||w.ground[c]===3||w.ground[c]===4||w.ground[c]===5){ok=false;break}}if(ok&&w.props.some(o=>Math.hypot(o.x-x*T,o.y-y*T)<60&&!['grass','flower','fern','mush','shrub'].includes(o.t)))ok=false;if(ok){bd=d;best={x:x*T,y:y*T}}}
  if(best){w.props=w.props.filter(o=>Math.hypot(o.x-best.x,o.y-best.y)>WATCH.r+24);w.open=w.open.filter(c=>Math.hypot((c%MW+.5)*T-best.x,((c/MW|0)+.5)*T-best.y)>WATCH.r+30)}return best}
/* ---------- Stage objectives (C-18) ----------
   A stage is a short list of steps, run in order. Each step counts up to its `need`; when the last
   step is done the boss gate opens and that becomes the checkpoint. Stages that have no steps yet
   fall back to the kill quota, so every stage still finishes. */
const STAGE_STEPS={
  1:[{kind:'kill'},{kind:'revive',n:1,label:'Revive the wounded scout'}],
  2:[{kind:'kill'},{kind:'hold',n:3,t:5,guard:true,mark:'Beacon',label:'Light the three beacons'}],
  3:[{kind:'kill'},{kind:'bells',n:3,label:'Ring the three drowned bells'}],
  4:[{kind:'kill'},{kind:'eggs',n:4,label:'Cut the four egg clusters'}],
  5:[{kind:'kill'},{kind:'carry',n:3,label:'Carry the canisters to the vents'}],
  6:[{kind:'kill'},{kind:'hold',n:2,t:3,simul:true,plate:true,mark:'Plate',label:'Hold both pressure plates'}],
  7:[{kind:'kill'},{kind:'generator',n:1,label:'Carry fuel to the generator'}],
  8:[{kind:'kill'},{kind:'carry',n:2,label:'Carry the lanterns to the exit'},{kind:'exit',n:5,label:'Hold the exit together'}],
  9:[{kind:'kill'},{kind:'hold',n:3,t:4,simul:true,label:'Hold the three shrines'}],
  10:[{kind:'kill',n:24,label:'Survive the trials'}]
};
const WARREN={light:200,holdPlayers:2,breakerCap:1,breakerHp:2.4,breakerDmg:1.25,breakerSp:1.18};
const BLIGHT={patches:3,maxPatches:10,startR:55,grow:3.5,maxR:190,slow:.78,heal:.018,corruptorCap:1,deathR:70};
const lanternCarrier=p=>!!(p&&p.carry&&p.carry.kind==='lantern'&&!(p.deadT>0||p.respawnT>0));
function lanternLights(){const out=[],seen=new Set();for(const p of (G.players||[]))if(lanternCarrier(p)){out.push({x:p.x,y:p.y});seen.add(p.id)}
  for(const c of (G.props||[]))if((c.kind||c.k)==='lantern'&&!(c.by&&seen.has(c.by)))out.push({x:c.x,y:c.y});return out}
const inLanternLight=o=>lanternLights().some(c=>dist(o,c)<=WARREN.light);
function spawnCorruption(at,r=BLIGHT.startR){if(!G.hazards)G.hazards=[];const o=at||propSpot(420,1400);if(!o)return null;const patches=corruptionPatches();if(patches.length>=BLIGHT.maxPatches){const h=patches.slice().sort((a,b)=>dist(a,o)-dist(b,o))[0];h.r=Math.min(BLIGHT.maxR,h.r+r*.35);return h}const h={kind:'corruption',x:o.x,y:o.y,r,t:9999,from:'e',col:'90,45,115',dps:0,age:0};G.hazards.push(h);return h}
const corruptionPatches=()=> (G.hazards||[]).filter(h=>(h.kind||h.k)==='corruption');
const inCorruption=o=>corruptionPatches().some(h=>dist(o,h)<h.r+(o.r||0));
function blightInit(){if(G.stage!==9||G.story||G.swarm)return;G.hazards=(G.hazards||[]).filter(h=>(h.kind||h.k)!=='corruption');G.blightBurned=false;for(let i=0;i<BLIGHT.patches;i++){let o=null;for(let k=0;k<40;k++){const p=propSpot(360,1400);if(p&&!corruptionPatches().some(h=>dist(h,p)<220)){o=p;break}}spawnCorruption(o||propSpot(360,1400))}}
function burnBlight(){G.blightBurned=true;G.hazards=(G.hazards||[]).filter(h=>(h.kind||h.k)!=='corruption');G.banner={t:2.6,a:'Corruption burned back',b:'The boss gate opens'};G.fx.push({k:'ring',x:G.gate.x,y:G.gate.y,r:30,to:260,t:.6,m:.6,c:'#b8f49a'})}
function blightTick(dt){if(G.stage!==9||G.blightBurned)return;for(const h of corruptionPatches()){h.age=(h.age||0)+dt;h.r=Math.min(BLIGHT.maxR,h.r+BLIGHT.grow*dt)}}
/* The first step names the other side: heroes when you play a villain. Steps keep their own parameters. hold/carry/bells spawn their props when the step starts. */
function objectiveSteps(n){
  const s=STAGE_STEPS[n];
  if(s)return s.map(x=>Object.assign({have:0},x,{need:x.kind==='kill'?(x.n||quota(n)):(x.n||1),label:x.label||(x.kind==='kill'?'Defeat the '+foeWord():'')}));
  return[{kind:'kill',need:quota(n),have:0,label:'Defeat '+foeWord()}];
}
function startObjective(){const steps=objectiveSteps(G.stage);G.obj={i:0,done:false,steps};if(steps[0].kind==='kill')steps[0].have=G.killsStage;onStepStart(steps[0]);if(G.stage===8&&steps[1])fixedSpots(3,()=>spawnCarries(steps[1].need));if(G.stage===9)fixedSpots(3,blightInit)}
function onStepStart(st){if(!st)return;st.have=0;
  if(st.kind==='revive'&&!G.npcs.some(c=>c.wounded))spawnScout();
  else fixedSpots(4+G.obj.i,()=>{if(st.kind==='hold')spawnZones(st.need,st.plate);
  else if(st.kind==='carry'&&!(G.obj.items||[]).length)spawnCarries(st.need);
  else if(st.kind==='generator')spawnGenerator();
  else if(st.kind==='bells')spawnBells(st.need);
  else if(st.kind==='eggs')spawnEggs(st.need)});
  if(st.label)G.banner={t:3,a:st.label,b:st.kind==='eggs'?'Attack the eggs before they hatch':st.kind==='revive'?'Hold F or Revive beside the scout':st.kind==='carry'?'Carriers cannot attack':st.kind==='exit'?'Stay in the light at the exit':st.kind==='generator'?'Carry fuel, then hold F / Revive':st.kind==='bells'?'Attack a bell 3 times. Any order; you may split up':st.plate?'Hold both. Alone, hold each for 8s.':st.guard?'Hits on the lighter set a beacon back':'Boss gate opens when this is done'}}
function openGate(){if(!G.gate||G.gate.open)return;G.gate.open=true;G.banner={t:3,a:'Boss gate open',b:'Choose a checkpoint boon in Skills'};sfxAll('level');addLog('The boss gate is open.');offerBoons()}
/* Hold, carry and bell steps all spawn props: one synced list, one renderer, one set of rules. */
let propSeq=1;
function addProp(kind,x,y,r,extra){const p=Object.assign({id:propSeq++,kind,x,y,r,t:0,by:0,done:false},extra||{});G.props.push(p);return p}
function propSpot(minD,maxD){return randomOpen(minD,maxD)||randomOpen(minD*.5,maxD*2)||randomOpen(minD*.25,maxD*4)||dryNear(G.safe.x+rnd(-160,160),G.safe.y+rnd(-60,150))}
const playersNear=(o,r)=>G.players.some(q=>!(q.deadT>0)&&!(q.respawnT>0)&&dist(q,o)<=r);
/* Zones must be far enough apart that holding one never holds two. */
function spawnZones(n,plate){const zs=[],SEP=320;for(let i=0;i<n;i++){let o=null;for(let t=0;t<60;t++){const c=propSpot(360,1100);if(zs.every(z=>Math.hypot(z.x-c.x,z.y-c.y)>=SEP)){o=c;break}}if(!o)o=propSpot(360,1100);zs.push(addProp(plate?'plate':'zone',o.x,o.y,40))}G.obj.zones=zs}
/* Canisters never start inside the drop zone, or they would be delivered the moment they are picked up. */
function spawnCarries(n){const ds=[];for(let i=0;i<(G.stage===5?n:1);i++){let d=propSpot(600,1300);for(let t=0;t<60&&ds.some(q=>dist(q,d)<180);t++)d=propSpot(600,1300);ds.push(addProp(G.stage===5?'vent':'drop',d.x,d.y,46))}const items=[],kind=G.stage===8?'lantern':'canister';for(let i=0;i<n;i++){let o=propSpot(300,800);for(let t=0;t<60&&ds.some(d=>dist(o,d)<140);t++)o=propSpot(300,800);items.push(addProp(kind,o.x,o.y,11,{startX:o.x,startY:o.y}))}G.obj.drop=ds[0];G.obj.vents=G.stage===5?ds:null;G.obj.items=items}
function spawnGenerator(){const d=propSpot(600,1300);let f=propSpot(300,800);for(let t=0;t<60&&dist(f,d)<160;t++)f=propSpot(300,800);G.obj.drop=addProp('generator',d.x,d.y,46);G.obj.items=[addProp('canister',f.x,f.y,11,{startX:f.x,startY:f.y})]}
function generatorStep(st,dt){const o=G.obj,g=o.drop,c=o.items&&o.items[0];if(!g||!c)return;releaseCarries();if(!c.done){st.label='Carry fuel to the generator';return}g.by=1;st.label='Hold F / Revive to repair';if(!st.alarm){st.alarm=true;beaconAlarm(g);G.banner={t:3,a:'Repair the generator',b:'Hold F / Revive nearby; defend the repairer'}}const repair=G.players.some(p=>!(p.deadT>0||p.respawnT>0)&&dist(p,g)<70&&(G.mp?p.reviveHold>0:(keys.has('KeyF')||touchHold.revive))&&!G.players.some(q=>q!==p&&q.deadT>0&&dist(q,p)<120));if(repair)g.t=Math.min(RUST.repair,(g.t||0)+dt);if(g.t>=RUST.repair){g.done=true;st.have=1;st.met=true}}
const WEBBED={eggHatch:25,webTime:5,webberCap:2,webberCd:4};
function spawnEggs(n){const eggs=[];for(let i=0;i<n;i++){let o=propSpot(360,1100);for(let t=0;t<60&&eggs.some(e=>dist(e,o)<180);t++)o=propSpot(360,1100);eggs.push(addProp('egg',o.x,o.y,18,{t:WEBBED.eggHatch}))}G.obj.eggs=eggs}
function eggHit(e){if(e.kind!=='egg'||e.done)return false;e.done=true;achievementUnlock(G.p,'egg');text(e.x,e.y-55,'EGGS CUT','#e6e6c8',true);burst(e.x,e.y-15,'#e6e6c8',8);return true}
function eggTick(dt){for(const e of (G.obj.eggs||[])){if(e.done)continue;e.t-=dt;if(e.t<=0){e.t=WEBBED.eggHatch;const m=spawnMob(0,{x:e.x,y:e.y},false);if(m)m.aware=true;text(e.x,e.y-55,'HATCHED','#ffb080',true)}}}
function spawnWebber(){const e=spawnMob(500,null,false);if(!e)return null;e.role='webber';e.method='shoot';e.a=Object.assign({},e.a,{melee:false,atk:WEBBED.webberCd});e.aware=true;return e}
const webberDue=()=>G.stage===4&&G.enemies.filter(e=>!e.dead&&e.role==='webber').length<Math.round(WEBBED.webberCap*partyCrowd())&&spawnWebber();
function clearWeb(q,actor){if(!(q.webT>0))return;q.webT=0;if(actor&&actor!==q)achievementUnlock(actor,'freeWeb');text(q.x,q.y-70,'FREED','#e6e6c8',true)}
function webAlly(p,shape){for(const q of G.players)if(q!==p&&q.webT>0&&shape(q))clearWeb(q,p)}
/* ---------- Bells (Z-146) ----------
   Stage 3 asks the party to ring three drowned bells (it replaced the lantern boat on 2026-12-04), and two more stand in the
   Banshee's arena. Any attack that reaches a bell strikes it, and holding F / Revive beside it does too, so every character
   and phones can do it. An objective bell needs BELL.hits strikes; the first one draws a small wave. When it rings, enemies
   nearby are stunned and the tide falls. by: strikes so far, or below 0
   for a bell in the arena (-1 ready, else -1 minus the seconds it stays silent). t: how long it still swings. gapT: earliest next strike. */
const BELL={hits:3,gap:.35,swing:1.4,r:20,near:50,reach:64,hold:74,stunR:280,stun:2.2,apart:360};
function spawnBells(n){const bs=[];for(let i=0;i<n;i++){let o=null;for(let t=0;t<80;t++){const c=propSpot(420,1300);if(bs.some(b=>dist(b,c)<BELL.apart))continue;o=c;if(dryAt(c))break}bs.push(addProp('bell',(o=o||propSpot(420,1300)).x,o.y,BELL.r))}G.obj.bells=bs}
/* The sound of a bell that rings out: a ring on the ground and a stun for enemies close by */
function bellRing(b,r){sfx('bell');b.t=BELL.swing;quake(3);for(const [to,m] of [[r*.6,.4],[r,.7]])G.fx.push({k:'ring',x:b.x,y:b.y,r:14,to,t:m,m,c:'#ffe2a0'});burst(b.x,b.y-30,'#ffe2a0',16,170)}
/* Ringing a bell lets the water go back down from wherever it stands, with no jump */
function tideBack(){if(!G.w.isle)return;const u=(G.tideT||0)%(TIDE.rise+TIDE.hold+TIDE.fall+TIDE.low),h=tideAt(u);if(u<TIDE.rise+TIDE.hold)G.tideT=TIDE.rise+TIDE.hold+(1-h)*TIDE.fall;else if(h<=0)G.tideT=TIDE.rise+TIDE.hold+TIDE.fall}
function bellStrike(b,p){if(!b||b.kind!=='bell'||b.done||(b.gapT||0)>G.t)return false;b.gapT=G.t+BELL.gap;b.t=BELL.swing;if(b.arena)return arenaBell(b,p);
  b.by=(b.by||0)+1;if(b.by===1)beaconAlarm(b,'The bell wakes the fen','Enemies are coming. Keep striking it');
  if(b.by<BELL.hits){sfx('bell_strike');text(b.x,b.y-78,b.by+' of '+BELL.hits,'#ffe2a0',true);G.fx.push({k:'ring',x:b.x,y:b.y,r:10,to:60,t:.3,m:.3,c:'#ffe2a0'});return true}
  b.done=true;bellRing(b,BELL.stunR);for(const e of G.enemies)if(foeAlive(e)&&dist(e,b)<BELL.stunR+e.r)stunFor(e,BELL.stun);tideBack();text(b.x,b.y-78,'The bell rings','#ffe2a0',true);addLog('A drowned bell rings. The water falls back.');return true}
/* Every bell an area, a line or a shot touches */
function bellsHit(test,p){for(const b of G.props||[])if(b.kind==='bell'&&!b.done&&test(b))bellStrike(b,p||G.p)}
const bellBlast=(x,y,r,p)=>bellsHit(b=>Math.hypot(b.x-x,b.y-y)<r+b.r,p);
const swinging=p=>p.swing>0||p.atkT>0||p.castT>0||p.mv||p.lungeT>0||p.beam||p.burst||p.abilCast;
function bellTick(dt){const bs=(G.props||[]).filter(b=>b.kind==='bell');if(!bs.length)return;for(const b of bs){b.t=Math.max(0,(b.t||0)-dt);if(b.arena&&b.done){b.cool-=dt;b.by=-1-Math.ceil(Math.max(0,b.cool));if(b.cool<=0){b.done=false;text(b.x,b.y-78,'Bell ready','#ffe2a0',true)}}}
  for(const p of G.players){if(p.deadT>0||p.respawnT>0||p.stunT>0||p.webT>0||p.grabT>0||p.carry)continue;const hold=(G.mp?p.reviveHold>0:!p.ai&&(keys.has('KeyF')||touchHold.revive))&&!G.players.some(q=>q!==p&&q.deadT>0&&dist(q,p)<120);if(!hold&&!swinging(p))continue;
    for(const b of bs){if(b.done)continue;const d=dist(p,b);if(hold&&d<BELL.hold||swinging(p)&&(d<BELL.near||d<b.r+Math.max(BELL.reach,p.swing>0?p.swingR||0:0)&&angGap(Math.atan2(b.y-p.y,b.x-p.x),p.face)<1.1))bellStrike(b,p)}}}
/* A hold step either lights each zone in turn, or needs them all held at once. */
/* A hold step either lights each zone in turn, or needs them all held at once.
   A party too small to split falls back to the timed version from the design: one
   zone at a time, held longer, and it stays down once it is lit. */
/* Where the current objective actually is. One list for every step kind, so the HUD can point at it. */
/* track: what this player follows (dayrim-track); 'off' follows nothing, so the path on the map, the arrow and the light all go (2026-12-08) */
function objTargets(track){{const id=track!==undefined?track:typeof store!=='undefined'?store.get('dayrim-track'):null;if(id==='off')return[];const tq=id&&id!=='main'?(G.side||[]).find(q=>q.id===id&&q.st!==2):null;if(tq)return tq.tg?tq.tg.map(t=>({x:t[0],y:t[1],label:t[2]})):sideTargets(tq.id)}const o=G.obj,out=[];if(!o||o.done)return out;if(o.tg)return o.tg.map(t=>({x:t[0],y:t[1],label:t[2]}));const st=o.steps&&o.steps[o.i];if(!st)return out;
  if(st.kind==='revive'){for(const c of G.npcs)if(c.wounded&&!c.dead)out.push({x:c.x,y:c.y,label:'Scout'})}
  else if(st.kind==='hold'){for(const z of (o.zones||[]))if(!z.done)out.push({x:z.x,y:z.y,label:st.mark||'Zone'})}
  else if(st.kind==='exit'&&o.drop)out.push({x:o.drop.x,y:o.drop.y,label:'Exit'})
  else if(st.kind==='generator'){const c=(o.items||[])[0];if(c&&!c.done&&!c.by)out.push({x:c.x,y:c.y,label:'Fuel'});else if(o.drop)out.push({x:o.drop.x,y:o.drop.y,label:'Generator'})}
  else if(st.kind==='carry'){const held=G.players.some(q=>q.carry&&!q.carry.done);
    if(held&&o.vents){for(const v of o.vents)if(!v.done)out.push({x:v.x,y:v.y,label:'Vent'})}
    else if(held&&o.drop)out.push({x:o.drop.x,y:o.drop.y,label:G.stage===8?'Exit':'Drop'});
    else for(const c of (o.items||[]))if(!c.done&&!c.by)out.push({x:c.x,y:c.y,label:G.stage===8?'Lantern':'Canister'})}
  else if(st.kind==='eggs'){for(const e of o.eggs||[])if(!e.done)out.push({x:e.x,y:e.y,label:'Eggs'})}
  else if(st.kind==='bells'){for(const b of o.bells||[])if(!b.done)out.push({x:b.x,y:b.y,label:'Bell'})}
  return out}
const HOLD_ALONE_T=8;
/* How long the zone on screen needs to be held right now, for the ring on the ground. */
const zoneNeed=()=>{const o=G.obj;if(!o)return 2.5;if(o.holdNeed)return o.holdNeed;const st=o.steps[o.i];return (st&&(st.split?st.t:(st.aloneT||st.t)))||2.5};
/* Starting a beacon draws one wave at whoever is lighting it, once per beacon. */
const BEACON_WAVE=2,BEACON_KNOCK=1;
function beaconAlarm(z,a0,b0){for(let i=Math.round(BEACON_WAVE*partyCrowd());i>0;i--){const a=rnd(TAU),o={x:z.x+Math.cos(a)*220,y:z.y+Math.sin(a)*220},at=blocked(o.x,o.y,12)?{x:z.x,y:z.y}:o,e=spawnMob(0,at,false);if(e)e.aware=true}G.banner={t:2.4,a:a0||'Protect the lighter',b:b0||'Enemies are coming to the beacon'}}
/* A hit on someone lighting a beacon sets that beacon back. Rules only: an online client has no step list. */
function beaconHit(p){const o=G.obj,st=o&&!o.done&&o.steps[o.i];if(st&&st.kind==='generator'&&o.drop&&o.drop.by&&dist(p,o.drop)<70&&(G.mp?p.reviveHold>0:(keys.has('KeyF')||touchHold.revive)))o.drop.t=Math.max(0,(o.drop.t||0)-1);if(!st||!st.guard)return;for(const z of o.zones||[])if(!z.done&&z.t>0&&dist(p,z)<=60)z.t=Math.max(0,z.t-BEACON_KNOCK)}
function holdStep(st,dt){
  const zs=G.obj.zones||[];
  /* A zone lit alone stays lit, so someone joining mid-step cannot undo it: the step finishes one zone at a time. */
  if(zs.some(z=>z.done))st.alone=true;
  const split=st.simul&&!st.alone&&humanSize()>=st.need;
  st.split=!!split;
  if(split){const used=new Set(),held=zs.filter(z=>{const q=alivePlayers().filter(p=>!p.ai&&!used.has(p.id||1)&&dist(p,z)<=60).sort((a,b)=>dist(a,z)-dist(b,z))[0];if(!q)return false;used.add(q.id||1);return true}).length;st.holdT=held>=st.need?(st.holdT||0)+dt:0;st.met=st.holdT>=st.t;st.have=held;
    for(const z of zs){z.t=st.met?st.t:st.holdT;if(st.met)z.done=true}}
  else{const need=st.simul?HOLD_ALONE_T:st.t;
    st.aloneT=need;
    for(const z of zs){if(!z.done&&playersNear(z,60)){if(st.guard&&!z.alarm){z.alarm=true;beaconAlarm(z)}z.t=Math.min(need,(z.t||0)+dt)}if((z.t||0)>=need)z.done=true}
    st.have=zs.filter(z=>z.done).length;st.met=st.have>=st.need}
  if(st.met&&G.stage===9)burnBlight()}
function exitStep(st,dt){const o=G.obj,d=o&&o.drop;if(!d)return;const need=Math.min(WARREN.holdPlayers,humanSize()),held=alivePlayers().filter(q=>!q.ai&&dist(q,d)<=d.r).length;
  st.have=held>=need?Math.min(st.need,(st.have||0)+dt):0;d.t=st.have;d.by=held>=need?need:0;st.met=st.have>=st.need}
/* Anything dropped by a player who left, or a stale carrier id, is released. */
function releaseCarries(){for(const c of (G.obj&&G.obj.items)||[])if(c.by&&!G.players.some(q=>(q.id||0)===c.by&&q.carry===c&&!(q.deadT>0||q.respawnT>0)))c.by=0}
/* A wipe sends the party back to the last finished step: finished steps stay, the current one starts over. */
function resetStepState(){const o=G.obj;if(!o||o.done)return;const st=o.steps[o.i];if(!st)return;if(st.kind==='hold'){(o.zones||[]).forEach(z=>{z.t=0;z.done=false;z.alarm=false});st.holdT=0;st.have=0;st.met=false;st.alone=false}
  else if(st.kind==='exit'){if(o.drop){o.drop.by=0;o.drop.t=0}st.met=false;st.have=0}
  else if(st.kind==='carry'||st.kind==='generator'){if(st.kind==='generator'&&o.drop){o.drop.by=0;o.drop.t=0;o.drop.done=false;st.alarm=false;st.met=false;st.label='Carry fuel to the generator'}(o.items||[]).forEach(c=>{c.done=false;c.by=0;c.x=c.startX;c.y=c.startY});(o.vents||[]).forEach(v=>v.done=false);st.have=0;G.players.forEach(p=>p.carry=null)}
  else if(st.kind==='eggs'){for(const e of o.eggs||[]){e.done=false;e.t=WEBBED.eggHatch}st.have=0}
  else if(st.kind==='bells'){for(const b of o.bells||[]){b.done=false;b.by=0;b.t=0}st.have=0}}
function objStep(dt){const o=G.obj;if(!o||o.done||G.story)return;const st=o.steps[o.i];if(!st)return;
  if(st.kind==='kill')st.have=G.killsStage;
  else if(st.kind==='revive'&&st.have<st.need&&!G.npcs.some(c=>c.wounded&&!c.dead))spawnScout();
  else if(st.kind==='hold')holdStep(st,dt||0);
  else if(st.kind==='generator')generatorStep(st,dt||0);
  else if(st.kind==='exit')exitStep(st,dt||0);
  else if(st.kind==='carry'){releaseCarries();st.have=(o.items||[]).filter(c=>c.done).length}
  else if(st.kind==='bells')st.have=(o.bells||[]).filter(b=>b.done).length;
  else if(st.kind==='eggs'){eggTick(dt||0);st.have=(o.eggs||[]).filter(e=>e.done).length}
  /* A step is done when its own rule says so. Hold steps need the timer, not just bodies on the plates. */
  if(!(st.met!==undefined?st.met:st.have>=st.need))return;o.i++;const next=o.steps[o.i];if(!next){o.done=true;openGate()}else onStepStart(next)}
/* The wounded scout the Stage 1 objective asks for: a falconer sitting by a signal camp (campX, campY), always at the same place, with the
   falcon circling overhead until they are helped. Revived only by a player holding F beside them; then they stay at the camp and salute. */
function spawnScout(){const o=fixedSpots(9,()=>randomOpen(760,1500)||randomOpen(0,2200))||dryNear(G.safe.x+140,G.safe.y+40);const hp=40*stageScale(G.stage),c={name:'Scout',x:o.x,y:o.y,r:9,dx:0,dy:1,t:0,walk:0,quip:null,qt:0,sp:0,hp,maxHp:hp,scare:0,kx:0,ky:0,flash:0,wounded:true,reviveT:0,art:'Falconer',campX:o.x,campY:o.y};G.npcs.push(c);G.banner={t:3.2,a:'A scout is down',b:'Look for the circling falcon and the green smoke, then hold F or Revive'};return c}
function enterStage(n,keepKills){wolvesLeave();for(const q of G.players){q.pin=null;q.bzk=q.bzu=q.bzT=0;q.arrow=q.aq=null;q.abil=null;HOST.delete(q);STUNG.delete(q);q.weakT=0;q.abilCast=null;q.kl=null;q.ashT=0;q.dive=null;q.rw=q.rwT=q.mg=0;q.beam=null;q.burst=null;q.flurry=null;q.lungeT=0;q.chg=0;q.holdT=0;q.jumpT=0;q.jumpP=0;q.lz=q.lv=q.slam=q.landT=q.stepT=q.fz=q.cl=q.pk=q.slp=q.sit=0;q.csT=undefined;q.blow=null}
  const kept=keepKills?G.killsStage:0;
  G.stage=n;G.seed=stagePlan(n).seed;if(G.story)setMapSize(STORY_MW,STORY_MH);else setMapSize(STAGE_MW,STAGE_MH);G.w=G.story?storyMap(G.story.ci):stageMap(n,G.seed);G.enemies=[];G.shots=[];G.loot=[];G.fx=[];G.texts=[];G.npcs=[];G.fauna=[];G.props=[];G.shadeUp=false;G.shadeDone=false;G.boss=null;G.arena=null;G.flesh=null;G.tide=0;G.tideT=0;G.valeT=VALE.first;G.chain={n:0,t:0,tier:null};G.link=null;G.killsStage=kept;G.spawnT=0;G.clearPending=0;G.hopeMax=G.mp?Math.max(3,partyScale().hope):0;G.hopeSpent=0;G.hope=G.hopeMax;
  const st=STAGES[n-1];G.hour=st.h;G.wx=wxStageRoll();G.wxN=wxNight(G.hour);G.wxT=0;placeInStage(n);sideInit();fixedSpots(2,springInit);
  G.players.forEach((q,i)=>{q.x=G.safe.x+60-i*30;q.y=G.safe.y+30;q.combo=0;q.comboT=0;q.comboTier=null;q.ult=null;q.mv=null;q.killerT=0;q.boonPending=false;q.weaponHealCd=0;q.teamCd=0;q.breakReady=0;q.tauntGuard=0;q.mendT=0;q.deadT=0;q.respawnT=0;q.reviveHold=0;q.reviveTarget=0;q.reviveProgress=0;q.carry=null;clearEncounterStatus(q);if(!keepKills){q.secondWind=false;q.downCount=0;q.lastDown=-100}});
  G.cam={x:G.p.x,y:G.p.y};
  /* Story chapters bring their own people, enemies and objectives. */
  if(G.story){storyEnter();updateFlow();dirty();return}
  for(let i=0;i<12;i++)spawnNpc();faunaInit();
  G.villT=60;G.decals=[];G.hazards=[];
  const start=Math.round((8+n)*partyCrowd());for(let i=0;i<start;i++)useMobs()?spawnMob(380):spawnRival(380,null,null,n===1&&i===2?'Exorcist':null);
  bowPlace();startObjective();chestSpawn(CHEST.base+CHEST.per*(chestPlayers()-1));
  G.banner={t:3.4,a:'Stage '+n+': '+st.n,b:n===7?'Rust weakens armor at night. Find shelter.':n===6?'Watch for collapsing floor. Flank Shieldbearers.':n===5?'Spores raise toxin. Clean up at the safehouse or active vents.':(G.obj.steps[0]&&G.obj.steps[0].label)||('Defeat '+quota(n)+' '+foeWord())};
  updateFlow();dirty();writeSave();
}
/* Prototype party scaling; tune after party and human playtests. */
const PARTY_SCALE=[{difficulty:1,minion:1,count:1,quota:1,hope:0},{difficulty:2,minion:1.6,count:1.3,quota:1.4,hope:4},{difficulty:4,minion:2.2,count:1.6,quota:1.8,hope:5},{difficulty:8,minion:2.8,count:1.9,quota:2.2,hope:6}];
/* Bigger parties face tougher enemies, so every gold drop grows with the party: ×1, ×1.5, ×2, ×2.5 (an AI teammate counts as AI_MATE.weight of a player, here as in the scale) */
const partyGold=()=>1+.5*(partyWeight()-1);
const partySize=()=>Math.max(1,Math.min(4,G.players.filter(q=>!q.summon).length)),partyWeight=()=>Math.max(1,Math.min(4,G.players.reduce((n,q)=>n+(q.summon?0:q.ai?AI_MATE.weight:1),0))),partyScale=()=>{const w=partyWeight(),i=Math.floor(w),k=w-i,a=PARTY_SCALE[i-1],b=PARTY_SCALE[i];if(!(k>0))return a;const o={};for(const n in a)o[n]=n==='difficulty'?a[n]*Math.pow(b[n]/a[n],k):a[n]+(b[n]-a[n])*k;return o},partyCrowd=()=>partyScale().count;
function enemyScale(e){const s=partyScale();return e.mob?s.minion:s.difficulty}
/* Every enemy, minion, villain and boss is 25% stronger (life and damage), there are 25% more of them, and they arrive 25% faster */
const ENEMY_BOOST={hp:1.25,dmg:1.25,count:1.25,spawn:1.25};
function partyToughen(e){e.hp*=ENEMY_BOOST.hp;e.maxHp*=ENEMY_BOOST.hp;e.dmg*=ENEMY_BOOST.dmg;const k=enemyScale(e);e.hp*=k;e.maxHp*=k;if(!e.mob)e.dmg*=partyScale().difficulty;e.partyLife=k;e.partyDamage=e.mob?1:partyScale().difficulty;return e}
function offerBoons(){for(const p of G.players){const b=p.runBoons||{};if((b.wide||0)<3||(b.opening||0)<3)p.boonPending=true}addLog('Checkpoint choice ready: open Skills.')};
function rescaleParty(){if(G.mp){const max=Math.max(3,partyScale().hope);G.hopeMax=max;G.hope=Math.max(0,max-(G.hopeSpent||0))}for(const e of G.enemies){if(e.dead)continue;const life=enemyScale(e),damage=e.mob?1:partyScale().difficulty;e.hp*=life/(e.partyLife||1);e.maxHp*=life/(e.partyLife||1);e.dmg*=damage/(e.partyDamage||1);e.partyLife=life;e.partyDamage=damage}if(G.gate&&!G.gate.open&&G.obj&&G.obj.done)openGate();}
const alivePlayers=()=>{const a=G.players.filter(q=>!(q.deadT>0)&&!(q.respawnT>0));return a.length?a:G.players};
/* an annoyed enemy that has lost sight of whoever hit it: it goes to where the blow came from, then turns about looking (e.madLook) */
function madHunt(e,dt){const dx=e.madX-e.x,dy=e.madY-e.y,L=Math.hypot(dx,dy);e.wind=0;
  if(L>30&&!(e.madLook>0)){e.ang=Math.atan2(dy,dx);const v=e.sp*.85*(e.slowT>0?.5:1)*dt;if(move(e,dx/L*v,dy/L*v)){e.madLook=1}e.walk+=dt*7;e.moving=true}
  else{e.madLook=(e.madLook||0)+dt;e.ang+=Math.sin(e.madLook*1.7)*dt*2.4;if(e.madLook>2.4){e.madLook=0;const a=rnd(TAU),r=rnd(80,200),x=e.x+Math.cos(a)*r,y=e.y+Math.sin(a)*r;if(!blocked(x,y,e.r||14)){e.madX=x;e.madY=y}}}}
function rusherTarget(e){if(e.role!=='rusher'||!e.aware)return null;const a=G.players.filter(q=>!q.deadT&&!q.respawnT&&dist(q,e)<600&&['shooter','medic'].includes(archKey(q.char)));return a.sort((a,b)=>dist(a,e)-dist(b,e))[0]||null}
/* need: only players it holds for */
function nearestPlayer(o,human,low,need){let b=null,bd=Infinity;for(const q of alivePlayers()){if(human&&q.ai&&G.players.some(h=>!h.ai)||low&&q.fz>0||need&&!need(q))continue;const d=dist(q,o);if(d<bd){bd=d;b=q}}return b}
const ownerOf=s=>G.players.find(q=>q.id===s.pid)||G.players[0];
function shareXp(x){const me=G.p;for(const q of G.players){if(q.ai)continue;G.p=q;gainXp(x)}G.p=me}
/* whatever p was in the middle of ends: when they go down, and in versus.js when they are knocked out */
function downClear(p){kitForget(p);p.bldT=0;p.weakT=0;p.ashT=0;p.kl=null;p.bzk=p.bzu=p.bzT=0;p.hol=p.holT=p.holQ=0;p.cop=null;p.abil=null;p.abilCast=null;p.dive=null;p.mg=0;abilFoe.delete(p);shotHits.delete(p);if(p.rw>0)wolfOff(p);/* the ability ends with them, still in the hand or running (owner 2026-12-26: "if a character falls ... everything goes back to normal") */p.arrow=p.aq=null;if(hellOn(p))gunDrop(p,true);if(bowOn(p))bowDrop(p,true);p.beam=null;p.burst=null;p.flurry=null;p.lungeT=0;p.chg=0;p.holdT=0;if(p.carry&&(p.carry.kind==='canister'||p.carry.kind==='lantern')){p.carry.by=0;p.carry=null}p.ult=null;p.mv=null;p.guard=false;p.combo=0;p.comboT=0;p.comboTier=null;p.dashT=0;p.reviveHold=0;p.reviveTarget=0;p.reviveProgress=0;p.breakReady=0;p.tauntGuard=0;p.mendT=0;p.moving=false}
function playerDown(p,wind=false){downClear(p);sfx('downed');cue(p,'downed');p.windDown=wind;p.downCount=G.t-p.lastDown<=60?p.downCount+1:0;p.lastDown=G.t;p.deadT=wind?3:p.ai?AI_MATE.up:Math.max(8,20-p.downCount*5);p.respawnT=0;bleed(p.x,p.y-20,rnd(-1,1),rnd(-1,1),wind?8:16);burst(p.x,p.y-20,'#f0805c',wind?10:24,200);addLog(wind?'Second Wind: getting up in 3 seconds.':'You are down. An ally can revive you.')}
function revive(p){sfx('revive_done');p.deadT=0;p.respawnT=0;p.hp=p.s.maxHp*.35;p.inv=1.5;p.moving=false;burst(p.x,p.y-20,'#6fdca0',18,120)}
function respawn(p){p.deadT=0;p.respawnT=0;{const to=homeSpot(p);p.x=to.x;p.y=to.y;p.fz=p.cl=p.lz=p.lv=p.pk=p.slp=p.sit=0}fillUp(p);p.inv=2;p.fastT=p.magicT=0;if(G.pvp)pvpStock(p)}
function restartCheckpoint(){if(G.swarm){endSwarm();return}const gate=G.gate.open;G.shadeUp=false;G.enemies=[];G.shots=[];G.hazards=[];G.fx=[];G.boss=null;G.arena=null;G.flesh=null;clearBells();clearBossEggs();clearSporeBoss();clearGhoul();clearCyber();clearWeaver();clearVale();clearScrap();if(G.stage===9&&!G.blightBurned)blightInit();for(const q of G.players)clearEncounterStatus(q);G.clearPending=0;G.spawnT=3;G.villT=60;G.hopeSpent=0;G.hope=G.hopeMax;if(!gate)G.killsStage=0;for(const [i,p] of G.players.entries()){p.deadT=0;p.respawnT=0;p.windDown=false;fillUp(p);p.inv=3;p.dashT=0;p.ult=null;p.mv=null;p.guard=false;p.reviveHold=0;p.reviveTarget=0;p.reviveProgress=0;p.downCount=0;p.lastDown=-100;p.fastT=0;p.magicT=0;p.x=gate?G.gate.x+(i-1.5)*28:G.safe.x+60-i*30;p.y=gate?G.gate.y+100:G.safe.y+30}resetStepState();G.banner={t:4,a:'Party wiped',b:gate?'Retry from the boss gate':'Retry from the latest objective checkpoint'};writeSave()}
/* An AI teammate gets back up by itself where it fell (AI_MATE.up); it never spends Hope or wipes the party */
function bleedOut(p){if(p.ai&&!p.summon){revive(p);return}p.deadT=0;p.respawnT=8;p.gold=Math.floor(p.gold*.8);p.moving=false;const wipe=G.mp&&!G.clearPending&&G.hope<=0&&!G.players.some(q=>q!==p&&q.deadT<=0&&q.respawnT<=0);if(G.mp&&G.hope>0){G.hopeSpent++;G.hope--;}addLog('You bled out and lost 20% of your gold.');if(wipe)restartCheckpoint();writeSave()}
/* Hold to revive. A downed ally comes first; with none in reach, the same key picks a wounded NPC back up. */
/* a tick at each quarter of the way */
function reviveTick(a,b){if(b<1&&Math.floor(b*4)>Math.floor(a*4))sfx('revive_tick')}
function updateRevive(p,dt){
  const holding=G.mp?p.reviveHold>0:(keys.has('KeyF')||touchHold.revive);p.reviveHold=Math.max(0,p.reviveHold-dt);
  const range=archKey(p.char)==='medic'?120:60;
  if(!holding){p.reviveTarget=0;p.reviveProgress=0;return}
  let q=G.players.find(x=>x.id===p.reviveTarget&&x!==p&&x.deadT>0&&dist(p,x)<=range&&sameFloor(p,x));
  if(!q)q=G.players.filter(x=>x!==p&&x.deadT>0&&dist(p,x)<=range&&sameFloor(p,x)).sort((a,b)=>dist(p,a)-dist(p,b))[0];
  if(q){if(p.reviveTarget!==q.id)p.reviveProgress=0;if(!p.reviveProgress)sfx('revive_start');const r0=p.reviveProgress;p.reviveTarget=q.id;p.reviveProgress+=dt/(archKey(p.char)==='medic'?1.5:3);reviveTick(r0,p.reviveProgress);if(p.reviveProgress>=1){revive(q);achievementUnlock(p,'revive');threatHeal(p,q.s.maxHp*.35);p.reviveTarget=0;p.reviveProgress=0}return}
  p.reviveTarget=0;
  const c=p.fz>0?null:G.npcs.find(x=>x.wounded&&!x.dead&&dist(p,x)<=Math.max(range,80));
  if(!c){p.reviveProgress=0;return}
  if(!p.reviveProgress)sfx('revive_start');const r1=p.reviveProgress;p.reviveProgress=Math.min(1,p.reviveProgress+dt/2.4);reviveTick(r1,p.reviveProgress);c.reviveT=p.reviveProgress;
  if(p.reviveProgress>=1){sfx('revive_done');c.wounded=false;c.hp=c.maxHp;c.sp=rnd(34,56);if(c.campX!==undefined){c.quip='You came! The boss gate is open. Go!';c.qt=4}text(c.x,c.y-42,'Saved','#6fdca0',true);burst(c.x,c.y-20,'#6fdca0',14,120);const st=G.obj&&G.obj.steps[G.obj.i];if(st&&st.kind==='revive')st.have++}
}
function applyInput(p){}
const foeWord=()=>factionOf(G.p.char)==='hero'?'villains':'heroes';
function newRun(name){
  G=baseState(false);G.p=freshPlayer(name);G.players=[G.p];achievementInit(G.p,true);G.p.perk=perkOk(perkWanted());recalc();enterStage(1);fillUp(G.p);
}
function loadRun(sv){
  G=baseState(false);G.p=Object.assign(freshPlayer(sv.char),sv);G.players=[G.p];achievementInit(G.p,true);{const p=G.p;delete p.gear.weapon;p.bag=p.bag.filter(i=>i.slot!=='weapon');if(!p.weapons.includes('fists'))p.weapons.unshift('fists');if(!p.weapons.includes(p.weapon))p.weapon='fists'}recalc();enterStage(sv.stage);G.p.secondWind=!!sv.secondWind;G.p.perk=perkOk(perkWanted());fillUp(G.p);writeSave();
}
function demoScene(){
  G=baseState(true);G.p=freshPlayer(chosen);G.players=[G.p];recalc();enterStage(1);fillUp(G.p);G.hour=11;G.wx={k:'sun',lv:1};G.banner=null;
}
function addLog(html){if(G.p&&G.p.ai)return;G.log.unshift(html);G.log.length=Math.min(G.log.length,6);dirty()}
let isDirty=true;function dirty(){isDirty=true}

/* Tries scale with map area, so the bigger stages find spots as reliably as the small ones */
function randomOpen(minD,maxD){for(let i=0,n=Math.ceil(40*MW*MH/4290);i<n;i++){const c=pick(G.w.open);if(G.w.ground&&G.w.ground[c]===3)continue;/* never in water */const x=(c%MW+.5)*T,y=((c/MW|0)+.5)*T;let d=Infinity;for(const q of FIXED_AT||G.players)d=Math.min(d,Math.hypot(x-q.x,y-q.y));if(d>=minD&&d<=maxD&&dist({x,y},G.safe)>HAVEN.w/2+130)return{x,y}}return null}
const ENEMY_VILLAINS=['Necromancer','Void Empress','Toxin Alchemist'];
const MINIONS={Necromancer:[{n:'Skeleton',ah:70},{n:'Bone Goliath',ah:100}],'Void Empress':[{n:'Voidling',ah:70},{n:'Void Goliath',ah:100}],'Toxin Alchemist':[{n:'Toxin Grunt',ah:70},{n:'Toxin Enforcer',ah:100}]};
/* Strong minions have twice the old life, damage and speed of a brute. Life and damage are shares of mobUnit and mobHit. */
const MOB={weak:{hp:.6,dmg:.7,sp:92},strong:{hp:6.4,dmg:3.4,sp:120}};
/* Minions keep up with the party: their level is the stage's recommended level, or the party's average level when that is higher. */
const partyLevel=()=>G.players.length?G.players.reduce((n,q)=>n+(q.lvl||1),0)/G.players.length:1;
const minionLevel=s=>Math.max(recLevel(s),Math.round(partyLevel()));
const useMobs=()=>factionOf(G.p.char)==='hero';
/* Section 11: one job per enemy, picked from how the character fights. */
const METHOD_ROLE={heal:'healer',shield:'guard',spell:'caster',shoot:'shooter'};
/* Weak and strong minions of the three villains */
function spawnMob(minD=500,at=null,forceStrong=null){
  const o=at||randomOpen(minD,1500);if(!o)return null;
  const s=G.stage,P=dn(),strong=forceStrong===null?Math.random()<(.14+s*.018)*P.elite:forceStrong,own=pick(ENEMY_VILLAINS),m=MINIONS[own][strong?1:0],k=MOB[strong?'strong':'weak'],L=minionLevel(s),night=P.enemyDmg;
  const a={melee:true,range:strong?30:18,atk:strong?1.5:1.05,r:strong?20:12};
  const e={role:strong?'brute':'rusher',kind:'rival',mob:strong?'strong':'weak',owner:own,name:m.n,art:m.n,ah:m.ah,a,method:'melee',healT:9,castT:0,guarding:false,x:o.x,y:o.y,r:a.r,lvl:L+(strong?1:0),hp:mobUnit(s,L)*k.hp,maxHp:mobUnit(s,L)*k.hp,dmg:mobHit(s,L)*k.dmg*night,sp:k.sp*(1+s*.012)*Math.min(1.6,1+.15*Math.max(0,s-4)),xp:9*Math.pow(1.22,s-1)*(strong?2.4:.65),gold:rnd(2,6)*Math.pow(1.22,s-1)*(strong?2.5:.6),elite:false,cd:rnd(.4,1),wind:0,ang:rnd(TAU),aware:false,flash:0,kx:0,ky:0,ph:rnd(TAU),walk:rnd(9),atkShow:0,wander:0,wa:rnd(TAU),fs:1};
  if(!strong&&G.stage===1&&G.enemies.filter(x=>x.role==='healer').length===0&&G.enemies.length>=2){e.role='healer';e.method='heal';e.a.melee=false;e.a.atk=1.8;e.healT=2}
  e.bornNight=P.id==='night';partyToughen(e);G.enemies.push(e);return e;
}
/* Every minute two villains walk in, unannounced (owner request 2026-12-02). They come from the far side of the player, not on top of them. */
function spawnVillainPair(){for(let i=0;i<2;i++){const e=spawnRival(620,false,null,pick(ENEMY_VILLAINS));if(e){e.hp*=2.6;e.maxHp=e.hp;e.xp*=4;e.gold*=3;e.dmg*=1.25;e.vill=true}}G.npcs.forEach(c=>say(c,'villain',.25))}
const isRangedName=n=>['shoot','spell'].includes(WEAPONS[weaponOf(n)].m);
function dayPick(fac){const all=Object.keys(ROSTER[fac]),rng=all.filter(isRangedName);return rng.length&&Math.random()<dn().ranged?pick(rng):pick(all)}
function spawnRival(minD=500,elite=null,at=null,force=null){
  const o=at||randomOpen(minD,1500);if(!o)return null;
  const fac=factionOf(G.p.char)==='hero'?'villain':'hero',name=force||(useMobs()?pick(ENEMY_VILLAINS):dayPick(fac)),s=G.stage,sc=stageScale(s),w=weaponOf(name),method=WEAPONS[w].m,a=Object.assign({},ARCH[ROSTER[fac][name]].e);
  a.melee=method!=='shoot'&&method!=='spell';
  if(a.melee)a.atk=Math.min(a.atk,1.3);else a.atk=method==='spell'?2.1:1.7;
  if(method==='unarmed'){a.atk*=.75;a.dmg*=.85}
  const P=dn(),el=elite===null?Math.random()<(.06+s*.008)*P.elite:elite,m=el?2.5:1;
  const night=P.enemyDmg;
  const e={role:METHOD_ROLE[method]||(a.melee?'rusher':'shooter'),kind:'rival',name,a,w,method,healT:rnd(1,3),castT:0,guarding:false,x:o.x,y:o.y,r:a.r*(el?1.1:1),hp:mobUnit(s)*a.hp*m,maxHp:mobUnit(s)*a.hp*m,dmg:mobHit(s)*a.dmg*(el?1.3:1)*night,sp:a.sp*(1+s*.012),xp:9*Math.pow(1.22,s-1)*(el?3:1),gold:rnd(2,6)*Math.pow(1.22,s-1)*(el?3:1),elite:el,cd:rnd(.4,1),wind:0,ang:rnd(TAU),aware:false,flash:0,kx:0,ky:0,ph:rnd(TAU),walk:rnd(9),atkShow:0,wander:0,wa:rnd(TAU)};
  e.bornNight=P.id==='night';partyToughen(e);G.enemies.push(e);return e;
}
function spawnNpc(){const o=randomOpen(0,5000);if(!o)return;const hp=26*stageScale(G.stage);G.npcs.push({name:pick(NPC_NAMES),x:o.x,y:o.y,r:9,dx:0,dy:1,t:0,walk:rnd(9),quip:null,qt:0,sp:rnd(34,56),hp,maxHp:hp,scare:0,kx:0,ky:0,flash:0})}
/* ---------- Boss framework (C-17) ----------
   Every boss shares a guard bar, a stagger, an enrage clock, phase changes and a telegraph on every big
   attack. The numbers live here so one balance pass moves all ten bosses. */
const BOSS_GUARD_MAX=100,BOSS_STAGGER=5,BOSS_TELEGRAPH=.6,BOSS_ENRAGE_BASE=240,BOSS_ENRAGE_STEP=30,BOSS_ENRAGE_RATE=.66,BOSS_STAGGER_DMG=1.5;
const BOSS_PHASES={1:[.5],2:[.6,.25],3:[.5],4:[.6,.3],5:[.6,.3],6:[.66],7:[.5,.2],8:[.6,.3],9:[.6,.25]};
const BOSS_GUARD_GAIN={break:34,reaction:22,special:10,eye:30};
function bossGuard(e,amt){if(!e||e.kind!=='boss'||e.staggerT>0)return;if((e.kit||G.stage)===9&&!(e.guardOpen>0))return;e.guard=Math.min(e.guardMax||BOSS_GUARD_MAX,(e.guard||0)+amt);if(e.guard>=(e.guardMax||BOSS_GUARD_MAX)){e.guard=0;if(e.act==='final')finEnd(e,true);e.staggerT=BOSS_STAGGER;sfx('boss_stagger');e.tel=null;e.act='walk';e.actT=BOSS_STAGGER;text(e.x,e.y-e.ah*.8,'STAGGERED','#ffd860',true);quake(8);sfx('boom');addLog('The boss is staggered.')}}
/* Enemy voices (tools/make_audio.py): weak and strong voices for minions and role enemies (brutes, guards and elites
   sound strong), and creature voices for Stalkers, Lurkers and art monsters. Bosses and the three kit villains have their own. */
const mobVoice=e=>e.kind==='boss'||e.vill?null:(e.role==='stalker'||e.role==='lurker'||(e.art&&!e.mob))?'beast':(e.mob==='strong'||e.elite||e.role==='brute'||e.role==='guard'||e.scrapGolem||e.shieldbearer)?'strong':'weak';
function enemySfx(e,ev){const v=mobVoice(e);cue(e,ev,v?v+'_'+ev:0)}
/* After each enemy update: a voice when it first notices someone, and when it starts any attack (wind-up, strike, cast or shot) */
function enemyVoiceWatch(e){if(e.dead)return;if(e.aware&&!e.spoke){e.spoke=1;enemySfx(e,'spot')}
  const busy=(e.wind||0)>0||(e.atkShow||0)>0||(e.castT||0)>0||(e.aimT||0)>0||(e.pounceT||0)>0;if(busy&&!e.attacking)enemySfx(e,'attack');e.attacking=busy;/* its blow or its shot */const as=e.atkShow||0;if(as>(e.swung||0)+.01)cue(e,'swing');e.swung=as}
/* Large bosses (Z-313, owner 2026-12-25: three times as large, the Spore Brute 3.5, the Nameless King 5). STAGES: big, r (the part you can hit), wr (how wide it walks,
   which is its first size) and room (the radius of its arena, 430 until then). bossOut: how much farther its edge is from its middle than it was, which every
   reach measured from the middle gets on top, so a blow ends as far from its body as before. roomK: how much larger the arena is, for what stands in it */
/* how far up the view from above looks beside a tall boss, so its head stays in the picture (bossFarStep in ui.js) */
const BOSS_UP={x:0,y:0,px:0};
const bossOut=e=>e?Math.max(0,(e.r||0)-(e.wr||e.r||0)):0,bossRoom=e=>(STAGES[((e&&e.kit)||G.stage||1)-1]||{}).room||430,roomK=()=>(G.arena?G.arena.r0||G.arena.r:430)/430;
/* where the arena's middle is: at the gate, or as far from it as keeps the whole ring on the map */
function arenaAt(k){const R=bossRoom({kit:k}),m=R+T*2+10,g=G.gate;return{x:clamp(g.x,Math.min(m,MW*T/2),Math.max(MW*T-m,MW*T/2)),y:clamp(g.y-40,Math.min(m,MH*T/2),Math.max(MH*T-m,MH*T/2)),r:R,r0:R}}
function bossTelegraph(e,kind,r,dur){sfx('boss_warn');e.tel={k:kind,r,r2:r,dur:Math.max(BOSS_TELEGRAPH,dur)};e.actT=e.tel.dur;return e.tel}
function bossPhaseCheck(e){if(e.kind!=='boss')return;if(e.fleshSplit){fleshAfterDamage(e);return}const th=BOSS_PHASES[e.kit||G.stage]||[];const frac=e.hp/e.maxHp;while((e.phase||0)<th.length&&frac<=th[e.phase]){e.phase=(e.phase||0)+1;sfx('boss_phase');cue(e,'phase');G.shots=G.shots.filter(s=>s.from!=='e');const fx=BOSS_PHASE_FX[e.kit||G.stage];if(fx)fx(e);if(e.act!=='final'){e.breatherT=2;e.act='walk';e.actT=2;e.tel=null}G.banner=(e.kit||G.stage)===9?(e.phase===1?{t:3,a:'Tethered Pairs',b:'Keep the safe distance. Cut threads together'}:{t:3,a:'Unmake',b:'The arena is shrinking'}):(e.kit||G.stage)===8?(e.phase===1?{t:3,a:'Shield Drones',b:soloPlay()?'Hold one terminal for '+CYBER.soloHack+' seconds':'Two players hold both terminals'}:{t:3,a:'Overheat',b:'The grid and missiles fire faster'}):(e.kit||G.stage)===7?(e.phase===1?{t:3,a:'Rust Field',b:'Shock it with the charged coil'}:{t:3,a:'Last Stand',b:'Watch the faster combo'}):(e.kit||G.stage)===6&&e.phase===1?{t:3,a:'Keep them apart',b:'Separate the bodies or they heal'}:{t:2.4,a:'Phase '+(e.phase+1),b:'It changes its attack'};quake(6);sfx('boom');burst(e.x,e.y-30,'#ffd8a0',40,240)}}
function bossEnrage(e,dt){if(e.enrageT===undefined)e.enrageT=BOSS_ENRAGE_BASE+BOSS_ENRAGE_STEP*G.stage;e.enrageT-=dt;if(e.enrageT<=0&&!e.enraged){e.enraged=true;e.cd*=.7;G.banner={t:3,a:'Enraged',b:'Its attacks come faster'};sfx('level');addLog('The boss is enraged.')}}
const bossCd=e=>e.enraged?BOSS_ENRAGE_RATE:1;
/* ---------- Stage 1: Crystal Scurrier ----------
   Skitter Rush and Shard Spray at full life; at half life it burrows, erupts under whoever holds the most
   threat, and raises two crystal pillars. While a pillar stands the boss heals, so the pillars are the
   clock: party play breaks one by hitting it within two seconds of each other, solo play by landing one
   charged move on it. */
const PILLAR_REGEN=.01,PILLAR_WINDOW=2,PILLAR_HP_FRAC=.02;
function pillarsUp(){return (G.props||[]).filter(c=>c.kind==='pillar'&&!c.done).length}
function spawnPillars(n){let made=0;for(let i=0;i<220&&made<n;i++){const c=pick(G.w.open),x=(c%MW+.5)*T,y=((c/MW|0)+.5)*T;
    if(G.props.some(q=>q.kind==='pillar'&&Math.hypot(q.x-x,q.y-y)<140))continue;
    if(G.boss&&Math.hypot(G.boss.x-x,G.boss.y-y)>300)continue;
    addProp('pillar',x,y,26);made++}
  while(made<n){const a=rnd(TAU),o=G.boss||G.p;addProp('pillar',o.x+Math.cos(a)*170,o.y+Math.sin(a)*170,26);made++}
  G.banner={t:2.6,a:'Crystal pillars',b:soloPlay()?'A charged move breaks one':'Hit one together, within 2s'}}
function breakPillar(c){if(!c||c.done)return false;c.done=true;G.fx.push({k:'ring',x:c.x,y:c.y,r:10,to:90,t:.35,m:.35,c:'#bff0ff'});burst(c.x,c.y,'#bff0ff',26,210);quake(4);sfx('boom');text(c.x,c.y-44,'Pillar broken','#8fd6ff',true);return true}
/* A pillar only breaks on timing, never on raw damage. */
function pillarHit(c,p,charged){if(!c||c.done)return false;
  if(soloPlay()){if(!charged){text(c.x,c.y-44,'Charged move','#8fd6ff',true);return false}const done=breakPillar(c);if(done)achievementUnlock(p,'pillar');return done}
  c.hits=(c.hits||[]).filter(h=>G.t-h.t<=PILLAR_WINDOW&&h.id!==(p.id||0));
  c.hits.push({id:p.id||0,t:G.t});
  if(c.hits.length>=2){const done=breakPillar(c);if(done)for(const h of c.hits){const q=G.players.find(q=>(q.id||0)===h.id);if(q)achievementUnlock(q,'pillar')}return done}
  text(c.x,c.y-44,'Now together','#8fd6ff',true);return false}
function bossPillarRegen(e,dt){const up=pillarsUp();if(up){e.hp=Math.min(e.maxHp,e.hp+e.maxHp*PILLAR_REGEN*up*dt);if(Math.random()<dt*2)G.fx.push({k:'ring',x:e.x,y:e.y-20,r:6,to:30,t:.3,m:.3,c:'#8fd6ff'})}}
function startBurrow(e){e.act='burrow';e.actT=1.1;e.buried=true;e.tel=null;e.moving=false;sfx('dash');burst(e.x,e.y,'#8a8478',20,150)}
function startSpray(e){e.act='spray';bossTelegraph(e,'cone',e.r+170,.65);e.ang=Math.atan2((G.p.y-e.y),(G.p.x-e.x))}
/* Shared helpers for boss attacks that hit several players. */
function bossHurtWhere(test,dmg){const me=G.p;for(const q of G.players){if(q.deadT>0||q.respawnT>0||!test(q))continue;G.p=q;hurtPlayer(dmg)}G.p=me}
const angGap=(a,b)=>Math.abs(((a-b+Math.PI)%TAU+TAU)%TAU-Math.PI);
function inBeam(e,q,a,len,w){const dx=q.x-e.x,dy=q.y-e.y,al=dx*Math.cos(a)+dy*Math.sin(a),pe=Math.abs(-dx*Math.sin(a)+dy*Math.cos(a));return al>0&&al<len&&pe<w+q.r}
/* ---------- Stage 2: Gloom Eye (C-23) ----------
   Gaze Beam sweeps, Tentacle Slam marks three circles, Blinding Pulse shrinks vision at 60%, and at 25% the beam
   sweeps back. Look Away: the gaze locks on one player, who must face away or be stunned; then its back eye opens
   for 5 s and only hits from behind it land a big guard hit. Solo: dodging through the beam also opens the eye. */
const GLOOM={beamLen:400,beamW:24,beamSweep:1.8,beamT:1.6,slamR:62,gazeT:2.2,stun:1.6,eyeT:5,blindT:5,behind:1.9};
function pickGloom(e){const r=Math.random(),ph=e.phase||0;
  if(ph>=1&&r<.16){e.act='pulse';bossTelegraph(e,'circle',190+bossOut(e),.7);return}
  if(r<.42){const a=Math.atan2(G.p.y-e.y,G.p.x-e.x);e.beamDir=Math.random()<.5?1:-1;e.beamA=a-e.beamDir*GLOOM.beamSweep/2;e.beamTwice=false;e.act='beamAim';bossTelegraph(e,'beam',GLOOM.beamLen+bossOut(e),.8);return}
  if(r<.66){const live=G.players.filter(q=>!(q.deadT>0||q.respawnT>0)),spots=live.slice(0,3).map(q=>({x:q.x,y:q.y}));while(spots.length<3){const a=rnd(TAU),o=spots[0]||G.p;spots.push({x:o.x+Math.cos(a)*rnd(80,160),y:o.y+Math.sin(a)*rnd(80,160)})}e.act='slam3';bossTelegraph(e,'spots',GLOOM.slamR,.85).spots=spots;return}
  if(r<.86){const t=topThreatPlayer(e)||G.p;e.gazeId=t.id||1;e.act='gaze';bossTelegraph(e,'gaze',0,GLOOM.gazeT);G.banner={t:2,a:'Look away',b:'Face away from its gaze'};return}
  e.act='call';e.actT=.5}
const eyeBehind=(e,p)=>angGap(Math.atan2(p.y-e.y,p.x-e.x),e.eyeA||0)>GLOOM.behind;
function openEye(e,a){e.eyeT=GLOOM.eyeT;e.eyeA=a;text(e.x,e.y-e.ah,'BACK EYE OPEN','#ffd860',true);sfx('level')}
/* ---------- Stage 3: Banshee Phantasm (C-25, reworked as Z-147) ----------
   Wail sends a ring out with two gaps, one on each side, to step through. Phase Drift makes her untouchable for a moment while
   she moves. At half life Possess slows one player and draws them toward her; a dash breaks it. She can be hurt at any other
   time: the lantern light she used to need is gone. Two bells stand in her arena. Ringing one is never required, but it stops
   what she is doing, Death Wail included, frees a possessed player and dazes her. A rung bell is silent for a while, and both
   are ready again when Death Wail starts. */
const BANSHEE={wailSpeed:215,wailMax:430,wailGap:.6,wailBand:13,wailDmg:.6,wailTel:1.1,slamTel:.8,driftT:.9,driftSp:280,possTel:1.1,possT:3,pull:24,possSlow:.7,rush:1.1,bells:2,bellAt:170,bellT:14,bellGuard:20,daze:1.8,dazeFinal:3.5};
function pickBanshee(e){const r=Math.random(),ph=e.phase||0;
  if(ph>=1&&r<.15){const t=topThreatPlayer(e)||G.p;e.possId=t.id||1;e.act='tether';bossTelegraph(e,'tether',0,BANSHEE.possTel);return}
  if(r<.45){e.wailGap=rnd(TAU);e.act='wail';bossTelegraph(e,'wail',120+bossOut(e),BANSHEE.wailTel);return}
  if(r<.63){e.driftTo=driftSpot(e);e.act='drift';e.actT=BANSHEE.driftT;e.ghostT=BANSHEE.driftT;return}
  e.act='aim';bossTelegraph(e,'line',e.r+230,.8)}
/* Where she drifts to: open ground she can reach before the drift ends, so she never stops inside a wall */
function driftSpot(e){const o=G.arena,far=BANSHEE.driftT*BANSHEE.driftSp-10;for(let i=0;i<40;i++){const a=rnd(TAU),d=rnd(110,far),x=e.x+Math.cos(a)*d,y=e.y+Math.sin(a)*d;if(!blocked(x,y,e.wr||e.r)&&(!o||Math.hypot(x-o.x,y-o.y)<o.r-e.r-40))return{x,y}}return{x:e.x,y:e.y}}
/* Is this direction from her inside one of the two gaps? */
const wailSafe=(e,a)=>Math.min(angGap(a,e.wailGap),angGap(a,e.wailGap+Math.PI))<BANSHEE.wailGap;
const bossWarded=e=>e.cyberDrone||(e.kind==='boss'&&((e.ghostT||0)>0||(e.cyberShield||0)>0));
function clearBells(){G.props=G.props.filter(o=>!(o.kind==='bell'&&o.arena))}
function spawnArenaBells(){clearBells();const o=G.arena||G.boss||G.gate;for(const s of[-1,1]){const at=BANSHEE.bellAt*roomK();let x=o.x+s*at,y=o.y+50;for(let k=at;k>30&&blocked(x,y,BELL.r);k-=20)x=o.x+s*k;if(blocked(x,y,BELL.r)){const c=randomOpen(0,400);if(c){x=c.x;y=c.y}}addProp('bell',x,y,BELL.r,{arena:true,cool:0,by:-1})}}
function arenaBell(b,p){b.done=true;b.cool=BANSHEE.bellT;bellRing(b,BELL.stunR);for(const q of G.players)if(q.possT>0){q.possT=0;text(q.x,q.y-80,'FREED','#8fe6ff',true)}
  for(const m of G.enemies)if(m!==G.boss&&foeAlive(m)&&dist(m,b)<BELL.stunR+m.r)stunFor(m,BELL.stun);
  const e=G.boss;if(!e||e.dead||(e.kit||G.stage)!==3||e.act==='rise'||e.breatherT>0)return true;
  /* Death Wail (Z-144): a bell rung during a scream's warning breaks that scream only; the others still come */
  if(e.act==='final'){const f=e.fin;if(f&&f.k==='wail'&&f.ph===0&&f.z&&!f.z.off){f.z.off=1;f.ph=2;f.T=e.actT=FINAL.gap;text(e.x,e.y-e.ah*.8,'SCREAM BROKEN','#ffe2a0',true);G.banner={t:2.2,a:'Scream broken',b:f.b+1<f.n?'Another one is coming':'Death Wail is over'}}bossGuard(e,BANSHEE.bellGuard);return true}
  e.tel=null;e.ghostT=0;e.wailR=0;e.act='walk';e.actT=.6;
  bossGuard(e,BANSHEE.bellGuard);if(!(e.staggerT>0)){e.staggerT=BANSHEE.daze;text(e.x,e.y-e.ah*.8,'DAZED','#ffe2a0',true)}return true}
function clearEncounterStatus(p){p.hushT=p.finGrab=p.grabT=p.stunT=p.blindT=p.possT=p.webT=p.toxin=p.toxinTick=p.toxicLoad=p.loadMark=p.fallT=p.rust=p.fieldRust=p.voidMate=p.voidAx=p.voidAy=p.voidPain=0}
/* Stage 4: the shell protects the front until the molt. */
const CHITIN={sacT:10,chargeT:1.6,chargeSp:480,stumble:3};
function shellBlock(e,p){return e.kind==='boss'&&(e.kit||G.stage)===4&&(e.phase||0)<2&&angGap(Math.atan2(p.y-e.y,p.x-e.x),e.ang)<Math.PI/2?.1:1}
function clearBossEggs(){G.props=G.props.filter(o=>!o.bossEgg)}
function spawnBossEggs(e){clearBossEggs();for(const a of [0,TAU/3,2*TAU/3]){const d=120+bossOut(e);let x=e.x+Math.cos(a)*d,y=e.y+Math.sin(a)*d;for(let k=d;k>40&&blocked(x,y,18);k-=20){x=e.x+Math.cos(a)*k;y=e.y+Math.sin(a)*k}addProp('egg',x,y,18,{t:CHITIN.sacT,bossEgg:true})}G.banner={t:3,a:'Egg sacs',b:'Burst the eggs before they hatch'}}
function bossEggTick(dt){for(const o of G.props){if(!o.bossEgg||o.done)continue;o.t-=dt;if(o.t<=0){o.done=true;const m=spawnMob(0,{x:o.x,y:o.y},false);if(m){m.aware=true;m.minion=true}text(o.x,o.y-55,'HATCHED','#ffb080',true)}}}
function pickChitin(e){if(Math.random()<.6){e.act='chitinAim';bossTelegraph(e,'line',e.r+230,.8)}else{e.act='webSpit';bossTelegraph(e,'line',400+bossOut(e),.7)}}
/* Stage 5 boss: the load is separate from the marsh toxin meter. */
const SPORE_BOSS={loadRate:5,soloRate:2.5,shareRate:12,shareR:135,cleanRate:18,ventR:110,blastR:125,markEvery:18,regen:.008,cloudT:14,stormT:1.4};
function sporeSpot(a,r){r*=roomK();const o=G.arena||G.boss,tx=o.x+Math.cos(a)*r,ty=o.y+Math.sin(a)*r;let best=null,bd=Infinity;for(const c of G.w.open){const x=(c%MW+.5)*T,y=((c/MW|0)+.5)*T,d=Math.hypot(x-tx,y-ty);if(d<bd&&Math.hypot(x-o.x,y-o.y)<(o.r0||430)-80&&!blocked(x,y,18)){best={x,y};bd=d}}return best||{x:o.x,y:o.y}}
function clearSporeBoss(){G.props=G.props.filter(o=>!o.sporeBoss);for(const q of G.players){if(q.carry&&q.carry.kind==='purifier')q.carry=null;q.toxicLoad=0;q.loadMark=0}G.hazards=(G.hazards||[]).filter(h=>!h.bossSpore)}
function spawnSporeArena(){clearSporeBoss();for(const a of [0,Math.PI]){const o=sporeSpot(a,260);addProp('sporeVent',o.x,o.y,SPORE_BOSS.ventR,{sporeBoss:true})}if(partySize()>1){const o=sporeSpot(Math.PI/2,190);addProp('purifier',o.x,o.y,12,{sporeBoss:true})}G.boss.loadCd=2}
function spawnMushrooms(e){for(const a of [0,TAU/3,2*TAU/3]){const o=sporeSpot(a+.7,210),m=spawnMob(0,o,false);if(!m)continue;m.role='mushroom';m.minion=true;m.aware=true;m.sp=0;m.hp*=2;m.maxHp*=2;m.xp=0;m.gold=0}}
function pickSpore(e){const r=Math.random();if((e.phase||0)>=2&&r<.3){e.act='toxicStorm';const t=bossTelegraph(e,'storm',(G.arena&&G.arena.r)||bossRoom(e),SPORE_BOSS.stormT);t.x=G.arena?G.arena.x:e.x;t.y=G.arena?G.arena.y:e.y;G.banner={t:1.3,a:'Toxic storm',b:'Stand in a clean zone'};return}if(r<.65){e.act='sporeCast';bossTelegraph(e,'spots',SPORE.cloudR,.8).spots=[{x:G.p.x,y:G.p.y}];return}e.act='sporeSlam';bossTelegraph(e,'circle',e.r+100,.9)}
function cleanSporeAt(q){return G.props.some(v=>v.kind==='sporeVent'&&dist(q,v)<v.r)}
function purifierTick(dt){for(const c of G.props){if(c.kind!=='purifier')continue;c.cool=Math.max(0,(c.cool||0)-dt);if(c.dropBy){const q=G.players.find(p=>(p.id||1)===c.dropBy);if(!q||dist(q,c)>40)c.dropBy=0}if(c.by){const q=G.players.find(p=>(p.id||1)===c.by);if(!q||q.carry!==c||q.deadT>0||q.respawnT>0){c.by=0;if(q&&q.carry===c)q.carry=null}else{c.x=q.x;c.y=q.y;const f=G.mp?q.reviveHold>0:(keys.has('KeyF')||touchHold.revive);if(f&&!G.players.some(p=>p!==q&&p.deadT>0&&dist(p,q)<120)){q.carry=null;c.by=0;c.cool=1;c.dropBy=q.id||1}}}else if(!c.cool){const q=G.players.find(p=>!p.carry&&!p.mv&&!p.ult&&!(p.deadT>0||p.respawnT>0)&&(p.id||1)!==c.dropBy&&dist(p,c)<28);if(q){q.carry=c;c.by=q.id||1;text(q.x,q.y-70,'Purifier: hold F to drop','#b8ec72',true)}}}}
function sporeBossTick(dt){const e=G.boss;if(!e||(e.kit||G.stage)!==5)return;if(!soloPlay()&&!G.props.some(c=>c.kind==='purifier')){const o=sporeSpot(Math.PI/2,190);addProp('purifier',o.x,o.y,12,{sporeBoss:true})}purifierTick(dt);const live=G.players.filter(p=>!p.ai&&!(p.deadT>0||p.respawnT>0));if(!live.length)return;
  const shrooms=G.enemies.filter(m=>m.role==='mushroom'&&!m.dead).length;if(shrooms)e.hp=Math.min(e.maxHp,e.hp+e.maxHp*SPORE_BOSS.regen*shrooms*dt);
  e.loadCd=(e.loadCd||0)-dt;let mark=live.find(p=>(p.id||1)===e.loadId);if(!mark||e.loadCd<=0){mark=live.find(p=>!(p.toxicLoad>0))||live[0];e.loadId=mark.id||1;e.loadCd=SPORE_BOSS.markEvery;text(mark.x,mark.y-90,'TOXIC LOAD','#b8ec72',true)}
  for(const q of G.players)q.loadMark=q===mark?1:0;
  for(const q of live){for(const other of live){if(q===other||dist(q,other)>SPORE_BOSS.shareR)continue;const gap=(q.toxicLoad||0)-(other.toxicLoad||0);if(gap>0){const moved=Math.min(gap/2,SPORE_BOSS.shareRate*dt/(live.length-1||1));q.toxicLoad-=moved;other.toxicLoad=(other.toxicLoad||0)+moved}}}
  mark.toxicLoad=Math.min(100,(mark.toxicLoad||0)+(live.length===1?SPORE_BOSS.soloRate:SPORE_BOSS.loadRate)*dt);
  for(const q of live){if((q.carry&&q.carry.kind==='purifier')||(live.length===1&&cleanSporeAt(q)))q.toxicLoad=Math.max(0,(q.toxicLoad||0)-SPORE_BOSS.cleanRate*dt);if(q.toxicLoad>=100){q.toxicLoad=0;G.fx.push({k:'ring',x:q.x,y:q.y,r:10,to:SPORE_BOSS.blastR,t:.4,m:.4,c:'#b8ec72'});bossHurtWhere(p=>dist(p,q)<SPORE_BOSS.blastR,e.dmg*1.2);text(q.x,q.y-80,'LOAD BURST','#b8ec72',true)}}}
/* Stage 6: split health contributes to one encounter bar. A downed body starts a shared defeat window. */
const FLESH={split:.66,rejoin:.33,apart:300,heal:.012,partyWindow:10,soloWindow:20,soloSpeed:.65,graspRange:300,pull:140,bileR:75,bileT:7};
function splitFlesh(e){const life=e.maxHp*FLESH.split/2,one=sporeSpot(0,180),two=sporeSpot(Math.PI,180);e.x=one.x;e.y=one.y;e.hp=life;e.fleshSplit=true;e.fleshSide=1;e.fleshDown=false;e.fleshTotal=life*2;const b=Object.assign({},e,{x:two.x,y:two.y,hp:life,fleshSide:2,th:{},targetId:0,statusT:0,rotT:0,shatterT:0,slowT:0,brokenT:0,markT:0,exposedT:0,tauntT:0,staggerT:0,trail:[],tel:null,act:'walk',actT:2,breatherT:2,kx:0,ky:0});delete b.id;G.enemies.push(b);G.flesh={one:e,two:b,t:0};G.banner={t:3,a:'Keep them apart',b:'Separate the bodies or they heal'};}
function fleshRejoin(hp){const f=G.flesh;if(!f)return;const a=f.one,b=f.two;a.hp=Math.max(1,Math.min(a.maxHp*FLESH.rejoin,hp));a.phase=2;a.fleshSplit=false;a.fleshDown=false;a.fleshSide=0;a.fleshTotal=null;a.fleshTime=0;a.act='walk';a.actT=2;a.breatherT=2;a.tel=null;b.dead=true;G.flesh=null;G.shots=G.shots.filter(s=>s.from!=='e');G.banner={t:3,a:'Bodies rejoined',b:'Finish the Flesh Amalgam'};sfx('boom')}
function fleshAfterDamage(e){const f=G.flesh;if(!f)return;const a=f.one,b=f.two;a.fleshTotal=Math.max(0,a.hp)+Math.max(0,b.hp);if(!a.fleshDown&&!b.fleshDown&&a.hp>0&&b.hp>0&&a.fleshTotal<=a.maxHp*FLESH.rejoin)fleshRejoin(a.fleshTotal)}
function fleshDownBody(e){const f=G.flesh;if(!f||e.fleshDown)return;e.hp=0;e.fleshDown=true;e.act='walk';e.tel=null;e.moving=false;e.flash=0;e.rotT=0;if(f.one.fleshDown&&f.two.fleshDown){fleshRejoin(f.one.maxHp*FLESH.rejoin);return}f.t=soloPlay()?FLESH.soloWindow:FLESH.partyWindow;f.one.fleshTime=f.t;f.one.fleshTotal=Math.max(0,f.one.hp)+Math.max(0,f.two.hp);G.banner={t:3,a:'One body is down',b:'Defeat the other within '+f.t+' seconds'};sfx('boom')}
function fleshTick(dt){const f=G.flesh;if(!f)return;const a=f.one,b=f.two;if(a.fleshDown||b.fleshDown){f.t=Math.max(0,f.t-dt);a.fleshTime=f.t;if(f.t<=0){const q=a.fleshDown?a:b;q.fleshDown=false;q.hp=q.maxHp*FLESH.rejoin;q.act='walk';q.actT=1;q.breatherT=1;text(q.x,q.y-q.ah,'REVIVED','#ff8f80',true);G.banner={t:2.5,a:'A body revived',b:'Bring them down together'}}}else if(dist(a,b)<FLESH.apart+bossOut(a)){for(const q of [a,b])q.hp=Math.min(q.maxHp*FLESH.rejoin,q.hp+q.maxHp*FLESH.heal*dt)}if(G.flesh)fleshAfterDamage(a)}
function startFleshGrasp(e){e.graspId=(topThreatPlayer(e)||G.p).id||1;e.act='fleshGrasp';bossTelegraph(e,'line',FLESH.graspRange+bossOut(e),.85)}
function pickFlesh(e){if(Math.random()<.5)startFleshGrasp(e);else{e.act='fleshBile';bossTelegraph(e,'spots',FLESH.bileR,.9).spots=[{x:G.p.x,y:G.p.y}]}}
/* Stage 7: one player powers a coil while another lures the Ghoul. Solo the coil charges itself. */
const GHOUL={partyCharge:3,soloCharge:15,coilR:52,fieldRate:2,fieldMax:40,cleaveHalf:1.2,cleaveReach:115,hookPull:160,combo:3};
function clearGhoul(){G.props=G.props.filter(o=>o.kind!=='ghoulGen'&&o.kind!=='ghoulCoil');for(const q of G.players)q.fieldRust=0}
function spawnGhoulArena(){clearGhoul();const g=sporeSpot(Math.PI,230),c=sporeSpot(0,230);addProp('ghoulGen',g.x,g.y,36);addProp('ghoulCoil',c.x,c.y,GHOUL.coilR)}
function farthestLiving(e){let out=null,best=-1;for(const q of G.players){if(q.deadT>0||q.respawnT>0)continue;const d=dist(q,e);if(d>best){best=d;out=q}}return out}
function startGhoulHook(e){const q=farthestLiving(e);if(!q)return startGhoulCleave(e,false);e.hookId=q.id||1;e.ang=Math.atan2(q.y-e.y,q.x-e.x);e.act='ghoulHook';bossTelegraph(e,'ghoulHook',900,.9)}
function startGhoulCleave(e,chain){if(!chain)e.ghoulChain=0;e.act='ghoulCleave';bossTelegraph(e,'cone',e.r+GHOUL.cleaveReach,(e.phase||0)>=2?BOSS_TELEGRAPH:.9).half=GHOUL.cleaveHalf}
function pickGhoul(e){if(Math.random()<.5)startGhoulHook(e);else startGhoulCleave(e,false)}
function ghoulTick(dt){const e=G.boss;if(!e||(e.kit||G.stage)!==7)return;const live=G.players.filter(q=>!q.ai&&!(q.deadT>0||q.respawnT>0)),g=G.props.find(o=>o.kind==='ghoulGen'),c=G.props.find(o=>o.kind==='ghoulCoil');if(!live.length||!g||!c)return;if(e.rustField)for(const q of live)q.fieldRust=Math.min(GHOUL.fieldMax,(q.fieldRust||0)+GHOUL.fieldRate*dt);const solo=live.length===1,power=!solo&&live.some(q=>dist(q,g)<70&&(G.mp?q.reviveHold>0:(keys.has('KeyF')||touchHold.revive))&&!G.players.some(x=>x!==q&&x.deadT>0&&dist(x,q)<120));g.by=power?1:0;c.t=Math.min(1,(c.t||0)+(solo?dt/GHOUL.soloCharge:power?dt/GHOUL.partyCharge:0));g.t=c.t;c.by=c.t>=1?1:0;if(c.by&&(solo||power)&&!(e.staggerT>0)&&dist(e,c)<c.r+e.r){const me=G.p;G.p=nearestPlayer(e)||me;bossGuard(e,(e.guardMax||BOSS_GUARD_MAX)-(e.guard||0));G.p=me;e.rustField=false;for(const q of G.players)q.fieldRust=0;c.t=g.t=0;c.by=0;G.fx.push({k:'ring',x:c.x,y:c.y,r:10,to:160,t:.5,m:.5,c:'#8fd6ff'});G.banner={t:2.6,a:'Generator Shock',b:'The Rust Field is cleared'};sfx('bolt')}}
/* Stage 8: hacking two terminal-linked Shield Drones strips the Cyber Dread's invulnerable phase. Solo has one
   terminal and holds it twice as long. The same switch drives missile locks and the moving Laser Grid. */
const CYBER={partyTerminals:2,partyHack:4,soloHack:8,terminalR:48,terminalGap:220,gridTel:1.1,gridLen:760,gridW:18,gridGap:150,gridSweep:90,missileTel:.9,missileCount:3,missileSpeed:235,missileTurn:2.8,missileLife:4,heatRate:.65};
function clearCyber(){G.props=G.props.filter(o=>o.kind!=='terminal');for(const e of G.enemies)if(e.cyberDrone)e.dead=true;if(G.boss){G.boss.cyberShield=0;G.boss.hackT=0}}
function spawnCyberArena(e){clearCyber();e.cyberShield=1;e.hackT=0;const n=soloPlay()?1:CYBER.partyTerminals,terms=[];
  for(let i=0;i<n;i++){const a=n===1?Math.PI/2:i?0:Math.PI,o=sporeSpot(a,CYBER.terminalGap),t=addProp('terminal',o.x,o.y,CYBER.terminalR,{cyber:true,t:0,by:0});terms.push(t)}
  terms.forEach((t,i)=>{const a=i?Math.PI/2:-Math.PI/2,m=spawnMob(0,{x:t.x+Math.cos(a)*32,y:t.y-70},false);if(m){m.role='shieldDrone';m.cyberDrone=1;m.minion=true;m.aware=true;m.sp*=.7;m.dmg*=.45;m.title='Shield Drone'}});
  G.banner={t:3.2,a:'Shield Drones',b:n===1?'Hold one terminal for '+CYBER.soloHack+' seconds':'Two players hold both terminals'}}
function cyberLine(e,i,q=1){const a=e.gridA||0,o=e.tel||{},x=o.x||e.x,y=o.y||e.y,off=(i-1)*CYBER.gridGap+(q*2-1)*CYBER.gridSweep,px=-Math.sin(a)*off,py=Math.cos(a)*off,dx=Math.cos(a),dy=Math.sin(a),half=CYBER.gridLen*roomK()/2;return{x1:x+px-dx*half,y1:y+py-dy*half,x2:x+px+dx*half,y2:y+py+dy*half}}
function cyberLineHit(e,p,q=1){for(let i=0;i<3;i++){const l=cyberLine(e,i,q),dx=l.x2-l.x1,dy=l.y2-l.y1,k=clamp(((p.x-l.x1)*dx+(p.y-l.y1)*dy)/(dx*dx+dy*dy),0,1),x=l.x1+dx*k,y=l.y1+dy*k;if(Math.hypot(p.x-x,p.y-y)<CYBER.gridW+p.r)return true}return false}
function startCyberGrid(e){e.gridA=rnd(TAU);e.act='cyberGrid';const t=bossTelegraph(e,'cyberGrid',Math.round(CYBER.gridLen*roomK()),e.overheat?CYBER.gridTel*CYBER.heatRate:CYBER.gridTel),o=G.arena||e;t.x=o.x;t.y=o.y;t.a=e.gridA}
function missileTarget(e){const live=alivePlayers();if(!live.length)return G.p;const taunt=e.tauntT>0?live.find(p=>(p.id||1)===e.tauntId):null;return taunt||topThreatPlayer(e)||live[Math.floor(Math.random()*live.length)]}
function startMissileLock(e){const p=missileTarget(e)||G.p;e.lockId=p.id||1;e.act='missileLock';bossTelegraph(e,'missileLock',0,e.overheat?CYBER.missileTel*CYBER.heatRate:CYBER.missileTel)}
function pickCyber(e){if(Math.random()<.55)startCyberGrid(e);else startMissileLock(e)}
function cyberOverheat(e){e.overheat=1;e.cyberShield=0;G.banner={t:3,a:'Overheat',b:'The grid and missiles fire faster'};sfx('boss_phase')}
function cyberTick(dt){const e=G.boss;if(!e||(e.kit||G.stage)!==8||!e.cyberShield)return;
  const terms=G.props.filter(o=>o.kind==='terminal'&&!o.done),need=soloPlay()?CYBER.soloHack:CYBER.partyHack,holders=terms.map(o=>alivePlayers().filter(p=>dist(p,o)<=o.r).sort((a,b)=>dist(a,o)-dist(b,o))[0]),used=new Set(holders.filter(Boolean).map(p=>p.id||1));
  const all=terms.length&&holders.every(Boolean)&&used.size===holders.length;e.hackT=all?Math.min(need,(e.hackT||0)+dt):0;terms.forEach((o,i)=>{o.by=holders[i]?(holders[i].id||1):0;o.t=e.hackT/need});
  if(e.hackT<need)return;e.cyberShield=0;e.hackT=0;terms.forEach(o=>{o.done=true;o.t=1});for(const d of G.enemies)if(d.cyberDrone){d.dead=true;burst(d.x,d.y-20,'#8fe6ff',12,120)}G.fx.push({k:'ring',x:e.x,y:e.y-30,r:20,to:160,t:.5,m:.5,c:'#8fe6ff'});G.banner={t:3,a:'Shield down',b:'The Cyber Dread is vulnerable'};sfx('bolt')}
/* Stage 9: tether pairs stay inside a safe distance band. Crossing an active Void Thread with a tether cuts it,
   opens the boss's guard and adds a large guard hit; normal Break, reactions and specials cannot open it. */
const WEAVER={threadTel:1.1,threadW:18,threadCount:2,threadHit:.9,threadGuard:34,open:3,orbTel:.9,orbSpeed:85,orbTurn:1.8,orbLife:7,orbDmg:.55,min:120,max:280,pain:.04,painCd:.65,anchor:220,shrinkT:18,shrinkMin:230,outHurt:.04};
const segmentCross=(a,b,c,d)=>{const cr=(p,q,r)=>(q.x-p.x)*(r.y-p.y)-(q.y-p.y)*(r.x-p.x),ab1=cr(a,b,c),ab2=cr(a,b,d),cd1=cr(c,d,a),cd2=cr(c,d,b);return ((ab1>0&&ab2<0)||(ab1<0&&ab2>0))&&((cd1>0&&cd2<0)||(cd1<0&&cd2>0))};
const pointOnLine=(p,a,b,w)=>{const dx=b.x-a.x,dy=b.y-a.y,k=clamp(((p.x-a.x)*dx+(p.y-a.y)*dy)/(dx*dx+dy*dy),0,1);return Math.hypot(p.x-a.x-dx*k,p.y-a.y-dy*k)<=w};
function clearWeaver(){for(const p of G.players){p.voidMate=0;p.voidAx=0;p.voidAy=0;p.voidPain=0}if(G.boss){G.boss.threads=[];G.boss.guardOpen=0;G.boss.tethers=false}if(G.arena)G.arena.r=G.arena.r0||430}
function tetherTarget(p){if(!(p.voidMate||p.voidAx||p.voidAy))return null;const q=G.players.find(o=>(o.id||1)===p.voidMate);return q||((p.voidAx||p.voidAy)?{x:p.voidAx,y:p.voidAy}:null)}
function pairTethers(e){clearWeaver();const live=humans().filter(p=>!(p.deadT>0||p.respawnT>0)),solo=live.length<=1,ps=solo?live.slice(0,1):live;
  if(!ps.length)return;
  if(solo){const p=ps[0],a=G.arena||e,ang=Math.atan2(G.safe.y-a.y,G.safe.x-a.x);p.voidMate=0;p.voidAx=a.x+Math.cos(ang)*WEAVER.anchor;p.voidAy=a.y+Math.sin(ang)*WEAVER.anchor}
  else{for(let i=0;i<ps.length;i++){const q=ps[(i&1)?i-1:(i+1<ps.length?i+1:i)];if(q===ps[i]){const a=G.arena||e,ang=Math.atan2(ps[i].y-a.y,ps[i].x-a.x);ps[i].voidAx=a.x+Math.cos(ang)*WEAVER.anchor;ps[i].voidAy=a.y+Math.sin(ang)*WEAVER.anchor;ps[i].voidMate=0}else ps[i].voidMate=q.id||1}}
  e.tethers=true;G.banner={t:3,a:'Tethered Pairs',b:solo?'Stay the right distance from the anchor':'Keep inside the safe distance. Your tether cuts threads'}}
function weaveThreads(e){const ar=G.arena||e,threads=[];for(let i=0;i<WEAVER.threadCount;i++){const a=rnd(TAU),L=ar.r*1.9;threads.push({x1:ar.x-Math.cos(a)*L/2,y1:ar.y-Math.sin(a)*L/2,x2:ar.x+Math.cos(a)*L/2,y2:ar.y+Math.sin(a)*L/2,cut:false,hit:false})}e.threads=threads;e.act='threadCut';bossTelegraph(e,'threads',0,WEAVER.threadTel);e.tel.threads=threads}
function cutThread(e,t){if(t.cut)return;t.cut=true;e.guardOpen=WEAVER.open;bossGuard(e,WEAVER.threadGuard);G.fx.push({k:'threadCut',x:(t.x1+t.x2)/2,y:(t.y1+t.y2)/2,t:.5,m:.5});text(e.x,e.y-e.ah,'THREAD CUT','#caa8ff',true);sfx('pull')}
function startVoidOrb(e){const p=topThreatPlayer(e)||G.p;e.act='voidOrb';bossTelegraph(e,'voidOrb',0,WEAVER.orbTel);e.orbTarget=p.id||1}
function launchVoidOrb(e){const p=G.players.find(q=>(q.id||1)===e.orbTarget)||G.p,a=Math.atan2(p.y-e.y,p.x-e.x);G.shots.push({x:e.x+Math.cos(a)*bossOut(e),y:e.y-28+Math.sin(a)*bossOut(e),vx:Math.cos(a)*WEAVER.orbSpeed,vy:Math.sin(a)*WEAVER.orbSpeed,r:12,from:'e',life:WEAVER.orbLife,dmg:e.dmg*WEAVER.orbDmg,fx:'orb',col:'150,90,230',a,voidOrb:1,target:e.orbTarget})}
function pickWeaver(e){if(Math.random()<.57)weaveThreads(e);else startVoidOrb(e)}
function unmake(e){e.unmakeT=0;e.guardOpen=0;G.banner={t:3,a:'Unmake',b:'The arena is closing in'}}
function weaverTick(dt){const e=G.boss;if(!e||(e.kit||G.stage)!==9)return;
 e.guardOpen=Math.max(0,(e.guardOpen||0)-dt);
 if(e.tethers)for(const p of humans()){const t=tetherTarget(p);if(!t||p.deadT>0||p.respawnT>0)continue;const d=dist(p,t),bad=d<WEAVER.min||d>WEAVER.max;p.voidPain=Math.max(0,(p.voidPain||0)-dt);if(bad&&p.voidPain<=0){p.voidPain=WEAVER.painCd;const me=G.p;G.p=p;hurtPlayer(p.s.maxHp*WEAVER.pain);G.p=me}}
 if(e.act==='threadCut')for(const t of e.threads||[])if(!t.cut)for(const p of humans()){const q=tetherTarget(p);if(q&&segmentCross(p,q,{x:t.x1,y:t.y1},{x:t.x2,y:t.y2})){cutThread(e,t);break}}
  if((e.phase||0)>=2&&G.arena&&!e.fin){e.unmakeT=(e.unmakeT||0)+dt;{const R=G.arena.r0||430;G.arena.r=R-(R-WEAVER.shrinkMin-bossOut(e))*clamp(e.unmakeT/WEAVER.shrinkT,0,1)}for(const p of alivePlayers()){if(dist(p,G.arena)>G.arena.r-p.r){const a=Math.atan2(p.y-G.arena.y,p.x-G.arena.x),d=Math.max(0,dist(p,G.arena)-(G.arena.r-p.r));move(p,-Math.cos(a)*Math.min(d,220*dt),-Math.sin(a)*Math.min(d,220*dt));p.voidPain=Math.max(0,(p.voidPain||0)-dt);if(p.voidPain<=0){p.voidPain=WEAVER.painCd;const me=G.p;G.p=p;hurtPlayer(p.s.maxHp*WEAVER.outHurt);G.p=me}}}}}
/* Stage 2 and 3 boss acts. Returns true when it handled this frame. */
function bossActStage(e,dt,d,seen,p,n){const a=e.act;
 if(a==='threadCut'){e.moving=false;if(e.actT<=0){for(const t of e.threads||[])if(!t.cut){for(const q of alivePlayers())if(pointOnLine(q,{x:t.x1,y:t.y1},{x:t.x2,y:t.y2},WEAVER.threadW+q.r)){const me=G.p;G.p=q;hurtPlayer(e.dmg*WEAVER.threadHit);G.p=me}}e.tel=null;e.threads=[];e.act='walk';e.actT=1.1;quake(4);sfx('slash')}return true}
 if(a==='voidOrb'){e.moving=false;if(e.actT<=0){launchVoidOrb(e);e.tel=null;e.act='walk';e.actT=1.2;sfx('bolt')}return true}
 if(a==='cyberGrid'){e.moving=false;if(e.actT<=0){for(const q of alivePlayers())if(cyberLineHit(e,q)){G.p=q;hurtPlayer(e.dmg*(e.overheat?1.1:.9))}G.fx.push({k:'cyberGrid',x:e.tel.x,y:e.tel.y,a:e.gridA,t:.45,m:.45});G.p=p;e.tel=null;e.act='walk';e.actT=e.overheat?.6:1;quake(5);sfx('boom')}return true}
 if(a==='missileLock'){e.moving=false;if(e.actT<=0){const t=G.players.find(q=>(q.id||1)===(e.lockId||0))||p,a=Math.atan2(t.y-e.y,t.x-e.x);for(let i=0;i<CYBER.missileCount;i++){const b=a+(i-(CYBER.missileCount-1)/2)*.22;G.shots.push({x:e.x+Math.cos(b)*e.r,y:e.y-26+Math.sin(b)*e.r,vx:Math.cos(b)*CYBER.missileSpeed,vy:Math.sin(b)*CYBER.missileSpeed,r:7,from:'e',life:CYBER.missileLife,dmg:e.dmg*.62,fx:'orb',col:'255,100,110',a:b,missile:1,target:e.lockId})}e.tel=null;e.act='walk';e.actT=e.overheat?.7:1.15;sfx('bolt')}return true}
  if(a==='ghoulHook'){const q=G.players.find(q=>(q.id||1)===e.hookId);if(q&&e.actT>.2)e.ang=Math.atan2(q.y-e.y,q.x-e.x);if(e.actT<=0){e.tel=null;if(q&&!(q.deadT>0||q.respawnT>0||q.inv>0)&&los(e,q)){const L=dist(q,e)||1,step=Math.min(GHOUL.hookPull,Math.max(0,L-e.r-q.r)),dx=(e.x-q.x)/L,dy=(e.y-q.y)/L;for(let left=step;left>0;){const n=Math.min(12,left);if(move(q,dx*n,dy*n))break;left-=n}const me=G.p;G.p=q;hurtPlayer(e.dmg);G.p=me}e.act='walk';e.actT=1.3;e.cd=1.3}return true}
  if(a==='ghoulCleave'){if(e.actT>.2)e.ang=Math.atan2(p.y-e.y,p.x-e.x);if(e.actT<=0){e.tel=null;bossHurtWhere(q=>dist(q,e)<e.r+GHOUL.cleaveReach+q.r&&angGap(Math.atan2(q.y-e.y,q.x-e.x),e.ang)<GHOUL.cleaveHalf,e.dmg*1.2);G.fx.push({k:'ring',x:e.x,y:e.y,r:10,to:e.r+GHOUL.cleaveReach,t:.3,m:.3,c:'#e5aa70'});sfx('slash');e.ghoulChain=(e.ghoulChain||0)+1;if((e.phase||0)>=2&&e.ghoulChain<GHOUL.combo)startGhoulCleave(e,true);else{e.act='walk';e.actT=1.3;e.cd=1.3}}return true}
  if(a==='fleshGrasp'){const q=G.players.find(q=>(q.id||1)===e.graspId);if(q&&e.actT>.2)e.ang=Math.atan2(q.y-e.y,q.x-e.x);if(e.actT<=0){e.tel=null;if(q&&!(q.deadT>0||q.respawnT>0||q.inv>0)&&dist(q,e)<FLESH.graspRange+bossOut(e)+q.r&&los(e,q)){const L=dist(q,e)||1,step=Math.min(FLESH.pull,Math.max(0,L-e.r-q.r));move(q,(e.x-q.x)/L*step,(e.y-q.y)/L*step);const me=G.p;G.p=q;hurtPlayer(e.dmg*.9);G.p=me}e.act='walk';e.actT=1.4;e.cd=1.4}return true}
  if(a==='fleshBile'){if(e.actT<=0){const spots=(e.tel&&e.tel.spots)||[];e.tel=null;for(const o of spots)G.hazards.push({x:o.x,y:o.y,r:FLESH.bileR,t:FLESH.bileT,dps:e.dmg*.3,from:'e',col:'125,180,75'});e.act='walk';e.actT=1.4;sfx('bolt')}return true}
  if(a==='sporeSlam'){if(e.actT<=0){e.tel=null;bossHurtWhere(q=>dist(q,e)<e.r+100+q.r,e.dmg*1.2);G.fx.push({k:'ring',x:e.x,y:e.y,r:10,to:e.r+100,t:.3,m:.3,c:'#b8ec72'});e.act='walk';e.actT=1.5;e.cd=1.5;sfx('boom')}return true}
  if(a==='sporeCast'){if(e.actT<=0){const spots=(e.tel&&e.tel.spots)||[];e.tel=null;for(const o of spots)G.hazards.push({x:o.x,y:o.y,r:SPORE.cloudR,t:SPORE_BOSS.cloudT,dps:e.dmg*.25,from:'e',col:'130,200,65',bossSpore:true});e.act='walk';e.actT=1.5;sfx('bolt')}return true}
  if(a==='toxicStorm'){if(e.actT<=0){e.tel=null;bossHurtWhere(q=>!cleanSporeAt(q),e.dmg*1.4);G.fx.push({k:'ring',x:e.x,y:e.y,r:20,to:(G.arena&&G.arena.r)||bossRoom(e),t:.5,m:.5,c:'#b8ec72'});e.act='walk';e.actT=2;sfx('boom')}return true}
  if(a==='chitinAim'){if(e.actT>.2)e.ang=Math.atan2(p.y-e.y,p.x-e.x);if(e.actT<=0){e.tel=null;e.act='chitinCharge';e.actT=CHITIN.chargeT;e.chargeHits=[];sfx('dash')}return true}
  if(a==='chitinCharge'){const dx=Math.cos(e.ang)*CHITIN.chargeSp*((e.phase||0)>=2?1.5:1)*dt,dy=Math.sin(e.ang)*CHITIN.chargeSp*((e.phase||0)>=2?1.5:1)*dt,x=e.x,y=e.y;move(e,dx,dy);let bx=Math.abs(e.x-x)<Math.abs(dx)*.5,by=Math.abs(e.y-y)<Math.abs(dy)*.5;if(G.arena){const ar=G.arena,ad=Math.hypot(e.x-ar.x,e.y-ar.y);if(ad>ar.r-e.r){const normal=Math.atan2(e.y-ar.y,e.x-ar.x);e.x=ar.x+Math.cos(normal)*(ar.r-e.r);e.y=ar.y+Math.sin(normal)*(ar.r-e.r);e.ang=2*normal+Math.PI-e.ang;bx=by=false}}if(bx)e.ang=Math.PI-e.ang;if(by)e.ang=-e.ang;bossHurtWhere(q=>{if(e.chargeHits.includes(q.id||1)||dist(e,q)>=e.r+q.r+4)return false;if(G.players.filter(v=>!(v.deadT>0||v.respawnT>0)).length===1&&q.dashT>0){e.act='walk';e.actT=CHITIN.stumble;e.staggerT=CHITIN.stumble;text(e.x,e.y-e.ah,'STUMBLED','#ffd860',true);return false}e.chargeHits.push(q.id||1);return true},e.dmg*((e.phase||0)>=2?1.6:1.15));if(e.actT<=0&&e.act==='chitinCharge'){e.act='walk';e.actT=rnd(1.4,2.2)}return true}
  if(a==='webSpit'){if(e.actT>.2)e.ang=Math.atan2(p.y-e.y,p.x-e.x);if(e.actT<=0){e.tel=null;const a=e.ang;G.shots.push({x:e.x+Math.cos(a)*bossOut(e),y:e.y-22+Math.sin(a)*bossOut(e),vx:Math.cos(a)*260,vy:Math.sin(a)*260,r:8,from:'e',life:3,dmg:e.dmg*.7,web:true,fx:'orb',col:'230,230,200',a});e.act='walk';e.actT=rnd(1.2,2)}return true}
  if(a==='beamAim'){if(e.actT<=0){e.tel=null;e.act='beam';e.actT=GLOOM.beamT;sfx('bolt')}return true}
  if(a==='beam'){e.beamA+=e.beamDir*GLOOM.beamSweep/GLOOM.beamT*dt;e.ang=e.beamA;bossHurtWhere(q=>inBeam(e,q,e.beamA,GLOOM.beamLen+bossOut(e),GLOOM.beamW),e.dmg*.9);
    if(soloPlay()&&!(e.eyeT>0)&&p.dashT>0&&inBeam(e,p,e.beamA,GLOOM.beamLen+bossOut(e),GLOOM.beamW+30))openEye(e,Math.atan2(p.y-e.y,p.x-e.x));
    if(e.actT<=0){if((e.phase||0)>=2&&!e.beamTwice){e.beamTwice=true;e.beamDir*=-1;e.act='beamAim';bossTelegraph(e,'beam',GLOOM.beamLen+bossOut(e),BOSS_TELEGRAPH)}else{e.act='walk';e.actT=rnd(1.2,2.2)}}return true}
  if(a==='slam3'){if(e.actT<=0){const sp=(e.tel&&e.tel.spots)||[];bossHurtWhere(q=>sp.some(s=>Math.hypot(q.x-s.x,q.y-s.y)<GLOOM.slamR+q.r),e.dmg*1.2);for(const s of sp){G.fx.push({k:'ring',x:s.x,y:s.y,r:10,to:GLOOM.slamR+10,t:.3,m:.3,c:'#c88cff'});burst(s.x,s.y,'#8a6aa8',10,170)}e.tel=null;quake(5);sfx('boom');e.act='walk';e.actT=rnd(1.2,2)}return true}
  if(a==='pulse'){if(e.actT<=0){e.tel=null;for(const q of G.players)q.blindT=GLOOM.blindT;G.fx.push({k:'ring',x:e.x,y:e.y-30,r:20,to:520+bossOut(e),t:.5,m:.5,c:'#3a2050'});text(e.x,e.y-e.ah,'BLINDING PULSE','#c88cff',true);e.act='call';e.actT=.3}return true}
  if(a==='gaze'){const t=G.players.find(q=>(q.id||1)===e.gazeId);if(t)e.ang=Math.atan2(t.y-e.y,t.x-e.x);if(e.actT<=0){e.tel=null;e.act='walk';e.actT=rnd(1.4,2.4);if(t&&!(t.deadT>0)&&!perkStops(t,true)){if(angGap(t.face||0,Math.atan2(e.y-t.y,e.x-t.x))<Math.PI/2){t.stunT=GLOOM.stun;const me=G.p;G.p=t;hurtPlayer(e.dmg*.6);G.p=me;text(t.x,t.y-80,'STUNNED','#c88cff',true)}else openEye(e,Math.atan2(t.y-e.y,t.x-e.x))}}return true}
  if(a==='wail'){if(e.actT<=0){e.tel=null;e.act='wailGo';e.wailR=e.r;e.wailHit=[];sfx('bolt')}return true}
  if(a==='wailGo'){e.wailR+=BANSHEE.wailSpeed*dt;bossHurtWhere(q=>{const k=q.id||1;if(e.wailHit.includes(k))return false;const r=Math.hypot(q.x-e.x,q.y-e.y);if(Math.abs(r-e.wailR)>BANSHEE.wailBand+q.r||wailSafe(e,Math.atan2(q.y-e.y,q.x-e.x)))return false;e.wailHit.push(k);return true},e.dmg*BANSHEE.wailDmg);if(e.wailR>=BANSHEE.wailMax+bossOut(e)){e.act='walk';e.actT=rnd(1,1.8)}return true}
  if(a==='drift'){const o=e.driftTo||e,L=Math.hypot(o.x-e.x,o.y-e.y);if(L>6){e.x+=(o.x-e.x)/L*Math.min(L,BANSHEE.driftSp*dt);e.y+=(o.y-e.y)/L*Math.min(L,BANSHEE.driftSp*dt);e.moving=true}if(e.actT<=0){e.ghostT=0;e.act='walk';e.actT=rnd(.8,1.6)}return true}
  if(a==='tether'){if(e.actT<=0){e.tel=null;const t=G.players.find(q=>(q.id||1)===e.possId);if(t&&!(t.deadT>0)&&!(t.respawnT>0)){if(t.dashT>0||t.inv>0||perkStops(t,true))text(t.x,t.y-80,'BROKE FREE','#8fe6ff',true);else{t.possT=BANSHEE.possT;text(t.x,t.y-80,'POSSESSED','#c8b8ff',true)}}e.act='walk';e.actT=rnd(1.2,2)}return true}
  return false}
/* Attack choice per boss; stages 1 to 3 have their own kits, the rest keep the shared one. */
function bossPick(e,n,low){const r=Math.random();
  if(n===9)return pickWeaver(e);if(n===8)return pickCyber(e);if(n===7)return pickGhoul(e);if(n===6)return pickFlesh(e);if(n===5)return pickSpore(e);if(n===4)return pickChitin(e);if(n===2)return pickGloom(e);if(n===3)return pickBanshee(e);
  if(n===1){if((e.phase||0)>=1&&r<.22){startBurrow(e);return}
    if(r<.6){e.act='aim';bossTelegraph(e,'line',e.r+230,.62)}else startSpray(e);return}
  if(r<.42){e.act='aim';bossTelegraph(e,'line',e.r+230,Math.max(.45,.8-n*.03))}else if(r<.8){e.act='nova';bossTelegraph(e,'circle',150+bossOut(e),.6)}else{e.act='call';e.actT=.5}}
const BOSS_PHASE_FX={1:()=>spawnPillars(2),5:e=>{if(e.phase===1)spawnMushrooms(e)},7:e=>{if(e.phase===1)e.rustField=true},8:e=>e.phase===1?spawnCyberArena(e):cyberOverheat(e),9:e=>e.phase===1?pairTethers(e):unmake(e),6:e=>{if(e.phase===1)splitFlesh(e)},4:e=>{if(e.phase===1)spawnBossEggs(e);else {text(e.x,e.y-e.ah,'MOLTED','#ffd860',true)}}};
/* ---------- Late stages: bosses scale up from stage 5, and bosses, shades and minions dodge ----------
   Only plain hits can be dodged (no charged hits, beams, abilities or ultimates), so skill still pays. */
const BOSS_MULT={5:2,6:2.5,7:3,8:3.5,9:4,10:10},bossMult=n=>BOSS_MULT[n]||1;
const DODGE={boss:n=>n<5?0:n>=10?.45:.15+(n-5)*.05,mob:n=>n<5?0:.08+(n-5)*.028,bossCd:1.6,mobCd:2,safe:.35};
const ESCAPE={share:.12,window:3,cd:8,min:110,max:240};
function dodgeChance(e){const n=G.stage||1;if(e.kind==='boss')return DODGE.boss(n);if(e.shade)return e.lives===1?SHADE.lastDodge:Math.max(DODGE.boss(n),DODGE.boss(5));if(e.mob)return DODGE.mob(n);return 0}
function tryDodge(e,ang){const ch=dodgeChance(e);if(!(ch>0)||(e.dodgeCd||0)>G.t||Math.random()>=ch)return false;
  const big=e.kind==='boss'||e.shade;e.dodgeCd=G.t+(big?DODGE.bossCd:DODGE.mobCd);e.dodgeUntil=G.t+DODGE.safe;
  const side=Math.random()<.5?1:-1,d=big?70:46;for(const s of [side,-side]){const a=ang+s*Math.PI/2,nx=e.x+Math.cos(a)*d,ny=e.y+Math.sin(a)*d;if(!blocked(nx,ny,(e.r||14)*.6)){e.x=nx;e.y=ny;break}}
  text(e.x,e.y-(e.ah||60)*.9,'Dodged','#c8d8ff');for(let i=0;i<6;i++)G.fx.push({k:'p',x:e.x+rnd(-10,10),y:e.y+rnd(-4,4),vx:rnd(-60,60),vy:rnd(-40,0),t:.3,m:.3,c:'#c8c8c0',s:rnd(2,4)});return true}
/* Bosses and shades from stage 5 slip away after a burst of damage */
function escapeCheck(e){if((G.stage||1)<5)return;if(e.escT0===undefined||G.t-e.escT0>ESCAPE.window){e.escT0=G.t;e.escHp=e.hp}
  if(e.escHp-e.hp<e.maxHp*ESCAPE.share||(e.escCd||0)>G.t||e.act==='rise')return;
  const foe=G.players.filter(q=>!(q.deadT>0)).sort((a,b)=>dist(a,e)-dist(b,e))[0];if(!foe)return;
  for(let k=0;k<28;k++){const a=k<14?Math.atan2(e.y-foe.y,e.x-foe.x)+rnd(-1.2,1.2):rnd(0,TAU),d=rnd(ESCAPE.min,ESCAPE.max),nx=e.x+Math.cos(a)*d,ny=e.y+Math.sin(a)*d;
    if(blocked(nx,ny,(e.r||14)*.7)||(G.arena&&e.kind==='boss'&&Math.hypot(nx-G.arena.x,ny-G.arena.y)>G.arena.r-40))continue;
    G.fx.push({k:'ring',x:e.x,y:e.y-20,r:10,to:70,t:.35,m:.35,c:'rgba(200,180,255,.8)'});e.x=nx;e.y=ny;G.fx.push({k:'ring',x:e.x,y:e.y-20,r:70,to:10,t:.35,m:.35,c:'rgba(200,180,255,.8)'});
    text(e.x,e.y-(e.ah||60),'Escaped','#c8b8ff',true);e.escCd=G.t+ESCAPE.cd;e.dodgeUntil=G.t+.5;e.escT0=G.t;e.escHp=e.hp;return}}
/* ---------- Side quests and stage goals ----------
   Every stage has three handwritten side quests; each run offers two or three of them. Each giver is a different
   person standing in their own spot out on the map: find them (the Quests panel can point the way), read their story
   and accept. Quests never block the gate. */
const STAGE_GOAL={1:'Free Sunrise Hollow: drive out the foes and slay the Crystal Scurrier.',2:'Light the way through Noonshade Thicket and blind the Gloom Eye.',3:'Cross Duskwater Fen before the tide and silence the Banshee Phantasm.',4:'Break into the Webbed Barrow and crack the Chitin Horror.',5:'Cleanse Sporefall Marsh and fell the Spore Brute.',6:'Hold the crumbling Ruined Vale and tear apart the Flesh Amalgam.',7:'Brave the rusting woods and scrap the Rusted Ghoul.',8:'Delve the Midnight Warrens and shut down the Cyber Dread.',9:'Walk the Blightmoor and unravel the Void Weaver.',10:'Face The Last Night and end the Nameless King.'};
const SIDE_QUESTS={
 1:[{id:'s1a',giver:'Miller Hob',title:"The miller's lost sheep",kind:'rescue',item:'Sheep',story:["That storm broke my fence and my flock went every which way. I got eleven back. Bramble makes twelve.","She answers to her name, to bread, and to nobody else. She will follow anyone who stays close."],yes:"Bless you. If she bites, it means she likes you.",no:"Then I will keep the gate open and the bread out.",mid:"No Bramble yet? Listen for a bleat with an attitude.",won:"Bramble! Look at the state of you. And you, hero. Same to you, with thanks.",gold:40},
    {id:'s1b',giver:'Herbwife Ela',title:'Sunpetals for a fever',kind:'gather',item:'Sunpetal',n:8,story:["Six children with the same fever, and one old woman with a pot. I do not like those numbers.","Sunpetals bring it down by morning. They grow out in the open, gold as a coin."],yes:"Pick them whole, stem and all. The stem does the work.",no:"I understand. I will boil what I have and hope.",mid:"The pot is hot and the children are brave. I only need the flowers.",won:"Hear that? No coughing. First quiet night in a week, and it is yours.",gold:35},
    {id:'s1c',giver:'Watchman Dorr',title:'The bandit captain',kind:'bounty',item:'Captain Redcap',story:["Redcap used to stand this very watch with me. Now he robs the carts I wave through.","He knows our horns, our shifts and my coffee order. I need somebody he has never met."],yes:"He is tougher than his men. Do not let him choose the ground.",no:"Then the carts travel at noon, and I pray at dusk.",mid:"Redcap still walks. I can tell, because the carts still do not.",won:"It is done, then. He was a good watchman once. Take his purse. He owed us all.",gold:55,loot:true}],
 2:[{id:'s2a',giver:'Herbalist Wren',title:'Moonpetals for the herbalist',kind:'gather',item:'Moonpetal',n:8,story:["They call it the Gloom because it looks back at you. I can brew eyes that do not blink.","I need moonpetals. They glow only where no sun has ever reached."],yes:"Walk softly. They close when they hear boots, or so my teacher swore.",no:"The dark is patient. Sadly, so am I.",mid:"I have the water warm and the mirror covered. Bring them when you have them all.",won:"One drop in each eye and the dark goes polite. Thank you, truly.",gold:50},
    {id:'s2b',giver:'Ranger Tess',title:'The poisoned spring',kind:'cleanse',item:'Tainted spring',n:3,story:["My dog will not drink here any more, and that dog drinks from boots.","Something has fouled the springs, all of them. They clear again if someone stands by them without fear."],yes:"Whatever is in the water will try to outwait you. Do not let it.",no:"Then nobody drink, and somebody tell the dog.",mid:"Any spring you have cleared is running sweet already. I checked.",won:"He drank! Straight from the spring, the fool. Best sound in the thicket.",gold:55},
    {id:'s2c',giver:'Courier Jem',title:'A letter through the thorns',kind:'deliver',item:'Sealed letter',story:["Nine years a courier and I have never lost a letter. Today I lost the use of an ankle instead.","The woodcutters have waited all winter for this one. I left it just outside the haven."],yes:"Keep it dry, keep it sealed, and do not read it. It is mostly about soup.",no:"Then I will hop. Slowly.",mid:"A letter is only a letter once it arrives.",won:"Delivered! They will be reading it aloud by now. Doing the voices, too.",gold:50}],
 3:[{id:'s3a',giver:'Bellkeeper Oswin',title:'The drowned bell of Duskwater',kind:'hold',item:'Old bell tower',n:20,story:["When the tower sank, the fen forgot what time it was. So did the drowned.","I can ring her once more, but every dead thing in the marsh will come to complain."],yes:"Stand by the tower and stay there. I will pull until my arms come off.",no:"Silence, then. It has a sound, you know. I hate it.",mid:"She will not ring while nobody guards the tower. The rope is wet and so am I.",won:"Did you hear her? They did. They are lying down again, all the way to the sea.",gold:70},
    {id:'s3b',giver:'Fisher Maud',title:'Lost in the reeds',kind:'rescue',item:'Lost boy',story:["My boy is eight and afraid of nothing, which is what is wrong with him.","He saw a light in the reeds and went to say hello. The tide is coming."],yes:"He will follow you home if you stay near him. Hold his hand. He will pretend to mind.",no:"Then I am going in myself, and I cannot swim.",mid:"Call for him. He answers to Pip, or to the word pudding.",won:"Pip! Oh, you soaking little monster. Hero, there is pudding, and it is all yours.",gold:65},
    {id:'s3c',giver:'Witch Nell',title:'Bog-lantern wicks',kind:'gather',item:'Glow-wick',n:10,story:["See those lanterns? Each one is somebody's last good turn, lighting the path for strangers.","Their wicks are spent. New ones grow in the fen and glow like guilty thoughts."],yes:"If a lantern whispers your name, do not answer. It is only being friendly.",no:"The lost will have to stay lost a while, then.",mid:"A few more wicks and I can light the whole south path.",won:"Look at them burn. That is a hundred people who will get home. You did that.",gold:60}],
 4:[{id:'s4a',giver:'Gravekeeper Sol',title:'Silence the web-mother',kind:'bounty',item:'The Web-Mother',story:["I have buried kings and beggars, and none of them ever climbed back out. Her children do.","The Web-Mother has laid in the old barrows. I can hear the eggs ticking."],yes:"Burn what you cut. And check your boots.",no:"Then I will dig a second moat, and a third.",mid:"Still ticking. I have started counting along.",won:"It has gone quiet below. Properly quiet. I could weep. Take this, she was hoarding it.",gold:90,loot:true},
    {id:'s4b',giver:'Priest Avel',title:'Restless barrows',kind:'cleanse',item:'Restless barrow',n:3,story:["I have read them every prayer I know. They have begun to correct my pronunciation.","The barrows will not rest. They do not want words. They want company, for a moment."],yes:"Just stand with them. It is more than most people did.",no:"I shall try the long prayer again. They hate the long prayer.",mid:"One at a time. The dead are in no hurry, whatever they tell you.",won:"Peace at last. One of them thanked me. I have decided to find that comforting.",gold:85},
    {id:'s4c',giver:'Digger Bram',title:'Bones for the ossuary',kind:'gather',item:'Old bone',n:10,story:["Every skull on that wall has a name and a shelf. Some of the shelves are empty.","The spiders drag bones about like dogs do. I only want everyone home."],yes:"If one of them is holding something, leave it with them.",no:"They have waited two hundred years. What is one more night?",mid:"I have dusted the shelves. Bring them in when you have them all.",won:"Everybody accounted for. I will read them the list tonight. They like that.",gold:80}],
 5:[{id:'s5a',giver:'Alchemist Ivo',title:'Purify the spore wells',kind:'cleanse',item:'Spore well',n:3,story:["I can cure the spore cough, or I can stop people catching it. The second one needs clean wells.","Spores drown if someone holds their ground and lets them settle. I would do it, but I am mostly cough now."],yes:"Breathe through your sleeve. Think of something you would like to keep living for.",no:"Then I will go on treating the same forty people. Forever.",mid:"A clean well steams a little. I watch for it from here, between coughs.",won:"Clear water! I had forgotten it was see-through. The marsh owes you one.",gold:120},
    {id:'s5b',giver:'Mushroom-wife Gilda',title:'Glowcaps for the cure',kind:'gather',item:'Glowcap',n:10,story:["Everybody picks the red ones. The red ones pick back.","Glowcaps, dear. Blue-white, hum when you hold them. They cure the cough."],yes:"If it hums a tune you know, put it down.",no:"Suit yourself. The soup will be plain and so will the funeral.",mid:"Show me what you have when the basket is full. Do not taste them.",won:"Perfect caps, every one. You have an eye, dear. Keep it away from the red ones.",gold:110},
    {id:'s5c',giver:'Hunter Kael',title:'The rot-hound',kind:'bounty',item:'Rot-Hound Grisk',story:["Grisk was mine. Best tracker I ever raised. Then the spores got in.","He still follows my trail every night, and I cannot make myself draw on him."],yes:"He leads with the left. I taught him that. I am sorry.",no:"Then I keep walking. He always did like a long walk.",mid:"He was near my fire last night. He did not come in. He just sat.",won:"Thank you. He is a good boy again, wherever he is. Take his collar money.",gold:140,loot:true}],
 6:[{id:'s6a',giver:'Scholar Vey',title:"The vale's stolen relic",kind:'deliver',item:'Stone relic',story:["Raiders sold our relic to a collector. I sold the collector a convincing spoon.","The real one is wrapped up by the haven. It belongs at the shrine, and I am being watched."],yes:"Walk as if you are carrying bread. Nobody robs bread.",no:"Then I will sit on it until morning. I have sat on worse.",mid:"Straight to the shrine. Do not stop to admire it. It encourages it.",won:"It is home. You can feel the vale breathe out, can you not? That was you.",gold:160},
    {id:'s6b',giver:'Mason Gerd',title:'Shore up the ruins',kind:'hold',item:'Leaning ruin',n:22,story:["This wall was built by my grandmother's grandmother, and it picks today to sulk.","If it goes, it takes my crew with it. Every hammer blow brings beasts running."],yes:"Stay with us till the braces are in. Shout if you see teeth.",no:"Right. Everybody out from under it. Slowly.",mid:"It leans a little more each time I look. So I have stopped looking.",won:"Good for another hundred years. I will carve your name where the mortar is wet.",gold:170},
    {id:'s6c',giver:'Widow Ama',title:"A soldier's dog",kind:'rescue',item:'Loyal hound',story:["They sent me his boots and his letters. They did not send his dog.","She is still out there where he fell, waiting for him to say it is time to go home."],yes:"Stay by her and she will come. Tell her he would want her warm.",no:"Then she waits, and so do I. We are good at it.",mid:"She will not come when called. She will come when somebody stays.",won:"Oh, you brave girl. Come in, come in. And you too, hero. There is a fire for both.",gold:150}],
 7:[{id:'s7a',giver:'Lamplighter Fen',title:'Rust-eaten lanterns',kind:'cleanse',item:'Rusted lantern',n:3,story:["Forty years I have lit this path, and the rust ate it in a week.","Stand at a lantern till the flame takes. Rust hates company and I am only one man."],yes:"Shield the flame with your body. That is all a lamplighter is, really.",no:"Then nobody come home after dark, please.",mid:"I can count the lights from here. I am still counting.",won:"Look at that. A whole road of them. You can always tell who a light was for.",gold:210},
    {id:'s7b',giver:'Smith Oda',title:'Iron for the forge',kind:'gather',item:'Iron scrap',n:12,story:["My forge has been cold nine days. I have started naming the hammers.","These woods are full of good iron pretending to be leaves. Bring me scraps and I will wake her up."],yes:"If it moves, it is not scrap yet. Make it scrap.",no:"Then the hammers and I will have another meeting.",mid:"Every piece you find is a hinge somebody needs.",won:"Feel that heat? She is awake! I will name the first hammer after you.",gold:200},
    {id:'s7c',giver:'Tinker Pell',title:'The scrap warden',kind:'bounty',item:'Scrap Warden',story:["It was built to guard the machines. Nobody told it the owners died.","It is only doing its job. It is doing it to my friends."],yes:"Go for the joints. Everything that stands up has joints.",no:"Then we leave it to its shift. It never ends, poor thing.",mid:"I still hear it clanking. It whistles while it works. It is horrible.",won:"Off duty at last. The parts are yours. It would want them used.",gold:240,loot:true}],
 8:[{id:'s8a',giver:'Foreman Rusk',title:"The crystal miner's last shift",kind:'rescue',item:'Trapped miner',story:["Thirty went down, twenty-nine came up, and I signed the sheet for thirty.","He is called Odd. He is not odd. He is the best I have and he is down there in the dark."],yes:"He will follow your lamp if you stay close. Bring him up and I will never sign a sheet again.",no:"Then I will sit here at the shaft and keep talking. He can hear me. I think.",mid:"Any knocking? Three knocks is him. Two knocks is not him.",won:"Odd! Thirty. I can write thirty. Hero, whatever this mine has is yours.",gold:280},
    {id:'s8b',giver:'Seer Lio',title:'Singing crystals',kind:'gather',item:'Singing crystal',n:12,story:["The crystals sing a little before anything terrible. This week they will not shut up.","Bring me some and I can hear the whole tune. It might have our names in it."],yes:"If one goes silent in your hand, run first and wonder later.",no:"Then we will all be surprised together.",mid:"The tune has holes in it. Every crystal you bring fills one.",won:"There it is. It is not a warning at all. It is a song about someone who came. It is about you.",gold:270},
    {id:'s8c',giver:'Warden Hale',title:'Hold the lift',kind:'hold',item:'Mine lift',n:25,story:["One lift, sixty people, and a chain older than the king.","It climbs slowly and it screams all the way. Everything down here will know."],yes:"Stay on the platform. If you hear the chain snap, you will not need advice.",no:"Then we take the stairs. There are four thousand and nine.",mid:"She will not climb with nobody on the platform. Sixty people are waiting on you.",won:"That is everybody. Sixty up and not a scratch. Except on the lift. And on you.",gold:300}],
 9:[{id:'s9a',giver:'Pilgrim Ysolde',title:'Void-touched pilgrim',kind:'deliver',item:'Pilgrim relic',story:["Do not stand too near. It has my feet already, and it is curious about my hands.","I promised to lay my relic at the moor shrine. I can no longer walk, but a promise can."],yes:"Thank you. If you hear me calling from the fog, it is not me.",no:"Then sit a moment, and tell me what the shrine looks like.",mid:"I can still feel where it is. You have not reached the shrine yet.",won:"It is there. I felt it land. It has let go of my feet. I did not think it knew how.",gold:360},
    {id:'s9b',giver:'Exorcist Brann',title:'Seal the rifts',kind:'cleanse',item:'Void rift',n:3,story:["Think of a sky with holes in it. Now think of something looking through.","I close them by staring back. I am one man with two eyes and there are more than two holes."],yes:"Do not blink first. It really is that simple and that awful.",no:"Then I will take them in turns and sleep in none.",mid:"Each one you close is one less eye on us.",won:"All shut. Did you notice? The wind came back. It had been afraid to blow.",gold:380},
    {id:'s9c',giver:'Knight Aldric',title:'The fallen champion',kind:'bounty',item:'Champion Morvane',story:["Morvane taught me the sword. He taught me every way to win but one, how to beat him.","The void wears him now. He still salutes before he strikes. That is the part I cannot bear."],yes:"Salute him back. He would want it done properly.",no:"Then one day it will be me. He always said so.",mid:"He is still walking the moor. I can see the salute from here.",won:"You saluted. I saw. He is free, and so is my sleep. Take his prize. He won it fairly.",gold:420,loot:true}],
 10:[{id:'s10a',giver:'Herald Corin',title:"The king's broken crown",kind:'gather',item:'Crown shard',n:12,story:["When he lost his name, his crown broke. Every shard still thinks it is a king.","Gather them and I can read out the truth. A crown in pieces rules nobody."],yes:"They will flatter you. Do not put one near your head.",no:"Then I will write that the last hero was busy.",mid:"A shard alone shouts. A bag of them argues. Aim for the bag.",won:"Twelve little kings in a bag, and none of them in charge. Best headline I ever wrote.",gold:520},
    {id:'s10b',giver:'Last Priest',title:'The final vigil',kind:'hold',item:'Last altar',n:30,story:["There were nine priests and nine altars. Now count what you see.","If this flame lives till dawn, the night has to admit there is one."],yes:"Stand in the light. It is small. So were all of them, at first.",no:"Then I shall guard it with a spoon and great conviction.",mid:"The flame burns lower when nobody stands by it. Go to the altar, and stay.",won:"Do you see that line in the east? Nobody has seen it for a year. Go on. Look.",gold:560},
    {id:'s10c',giver:'Queen Mira',title:"The queen's champion",kind:'bounty',item:'The Black Knight',story:["He was my champion before he was my husband's hound. He kept every oath but the one that mattered.","I cannot order him home. I can only ask you to send him."],yes:"Tell him the queen releases him. Say it before, not after.",no:"Then I will wait a little longer. Queens are trained for it.",mid:"The Black Knight still rides. I know the sound of that horse.",won:"You released him. I felt it. There are few things left in my treasury. This one is yours.",gold:620,loot:true}]
};
/* Every giver is a different person: their own look, standing somewhere out on the map */
const GIVER_ART={s1a:'Baker',s1b:'Gardener',s1c:'Guard',s2a:'Apothecary',s2b:'Athlete',s2c:'Mail',s3a:'Prelate',s3b:'Fisher',s3c:'Medium',s4a:'Undertaker',s4b:'Priest',s4c:'Builder',s5a:'Chemist',s5b:'Shopper',s5c:'Soldier',s6a:'Scribe',s6b:'Carpenter',s6c:'Sister',s7a:'Janitor',s7b:'Mechanic',s7c:'Plumber',s8a:'Driver',s8b:'Initiate',s8c:'Judge',s9a:'Nurse',s9b:'Paramedic',s9c:'Boxer',s10a:'Reporter',s10b:'Elder',s10c:'Singer'};
for(const k in SIDE_QUESTS)for(const q of SIDE_QUESTS[k])q.art=GIVER_ART[q.id]||'Tourist';
/* While nobody has found them, the lost wander and graze near where they were lost: every few seconds they stroll
   toward a new spot within LOST_WANDER.r of home, then stand a while. Driven by the game clock, so it needs no random rolls. */
const LOST_WANDER={r:36,speed:26,step:3.5};
function loseWander(o,dt){if(o.hx===undefined){o.hx=o.x;o.hy=o.y}const k=Math.floor(G.t/LOST_WANDER.step);if(k%3===2)return;
  const a=(k*2.39996+o.hx*.013+o.hy*.007)%TAU,tx=o.hx+Math.cos(a)*LOST_WANDER.r,ty=o.hy+Math.sin(a)*LOST_WANDER.r,d=Math.hypot(tx-o.x,ty-o.y);if(d<2)return;
  const st=Math.min(d,LOST_WANDER.speed*dt),nx=o.x+(tx-o.x)/d*st,ny=o.y+(ty-o.y)/d*st;if(!blocked(nx,ny,8)&&!(wetAt(nx,ny)&&!wetAt(o.x,o.y))){o.x=nx;o.y=ny}}
const SIDE_KINDS=['gather','cleanse','bounty','rescue','deliver','hold'],SIDE_REACH=34,SIDE_CHANNEL=2.5,GIVER_GAP=520;
const sideDef=id=>{for(const k in SIDE_QUESTS){const q=SIDE_QUESTS[k].find(x=>x.id===id);if(q)return q}return null};
/* Pick two or three of the stage's quests and place their givers around the haven */
function sideInit(){G.side=[];if(G.story||G.swarm||!SIDE_QUESTS[G.stage])return;const pool=SIDE_QUESTS[G.stage].slice(),n=Math.random()<.5?2:3;
  for(let i=pool.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[pool[i],pool[j]]=[pool[j],pool[i]]}
  // where each giver stands is the stage's own (2026-12-22); which two or three of them are there today is still luck
  const spots=[],place={};fixedSpots(1,()=>SIDE_QUESTS[G.stage].forEach(d=>{let o=null,best=-1;for(let t=0;t<40;t++){const c=propSpot(600,3600),gap=Math.min(Infinity,...spots.map(s=>Math.hypot(s.x-c.x,s.y-c.y)),Math.hypot(c.x-G.safe.x,c.y-G.safe.y));if(gap>GIVER_GAP){o=c;break}if(gap>best){best=gap;o=c}}spots.push(o);place[d.id]=o}));
  pool.slice(0,n).forEach(d=>{const o=place[d.id];
    G.side.push({id:d.id,kind:d.kind,st:0,have:0,need:d.n||1,t:0});addProp('sq_giver',o.x,o.y,14,{q:d.id})})}
const sideOf=id=>(G.side||[]).find(q=>q.id===id),sideProps=id=>(G.props||[]).filter(o=>o.q===id&&o.kind!=='sq_giver');
/* Accepting sets the quest up on the map */
function sideAccept(id){const q=sideOf(id),d=sideDef(id);if(!q||!d||q.st!==0)return false;q.st=1;const far=()=>propSpot(900,6000);
  if(q.kind==='gather')for(let i=0;i<q.need;i++){const o=far();addProp('sq_item',o.x,o.y,12,{q:id})}
  else if(q.kind==='cleanse')for(let i=0;i<q.need;i++){const o=far();addProp('sq_totem',o.x,o.y,40,{q:id})}
  else if(q.kind==='rescue'){const o=far();addProp('sq_lost',o.x,o.y,12,{q:id})}
  else if(q.kind==='deliver'){addProp('sq_parcel',G.safe.x+rnd(-40,40),G.safe.y+50,12,{q:id});const o=far();addProp('sq_drop',o.x,o.y,46,{q:id})}
  else if(q.kind==='hold'){const o=far();addProp('sq_shrine',o.x,o.y,90,{q:id})}
  else if(q.kind==='bounty'){const o=far(),e=spawnRival(0,true,o);if(e){e.hp=e.maxHp=e.maxHp*2;e.title=d.item;e.sq=id;e.lvl=(e.lvl||recLevel(G.stage))+2;e.aware=false}}
  G.banner={t:2.6,a:d.title,b:'Quest accepted'};sfxAll('learn');return true}
function sideFinish(q){const d=sideDef(q.id);q.st=2;for(const o of G.props)if(o.q===q.id)o.done=true;G.props=G.props.filter(o=>o.q!==q.id||o.kind==='sq_giver');
  const gold=sidePay(d);for(const p of G.players){p.gold+=gold}shareXp(xpNeed(recLevel(G.stage))*.35);
  if(d.loot){const p=G.players[0];dropLoot({x:p.x+20,y:p.y,elite:true,kind:'rival',lvl:recLevel(G.stage)+2,gold:Math.round(gold*.5),xp:0},false)}
  text(G.players[0].x,G.players[0].y-70,'+'+gold+' gold','#e8c95c',true);G.banner={t:3,a:'Quest complete',b:d.title};sfxAll('award')}
function sideStep(dt){if(!G.side||!G.side.length)return;const live=alivePlayers();
  for(const q of G.side){if(q.st!==1)continue;const ps=sideProps(q.id);
    if(q.kind==='gather'){for(const o of ps)if(!o.done){const w=live.find(p=>dist(p,o)<SIDE_REACH);if(w){o.done=true;q.have++;sfxBy(w,'loot');text(o.x,o.y-30,sideDef(q.id).item,'#e0b878')}}G.props=G.props.filter(o=>!(o.q===q.id&&o.kind==='sq_item'&&o.done))}
    else if(q.kind==='cleanse'){for(const o of ps)if(!o.done){const w=live.find(p=>dist(p,o)<o.r);if(w){if(!(o.t>0))sfxBy(w,'charge');o.t+=dt;if(o.t>=SIDE_CHANNEL){o.done=true;q.have++;sfxBy(w,'heal');text(o.x,o.y-50,'Cleansed','#8fe6b8',true)}}else o.t=Math.max(0,o.t-dt*.5)}}
    else if(q.kind==='rescue'){const o=ps[0];if(o){const lead=live.filter(p=>dist(p,o)<220).sort((a,b)=>dist(a,o)-dist(b,o))[0];if(lead){if(!o.by)sfxBy(lead,'ping');o.by=lead.id||1;const d=dist(lead,o);if(d>40){const a=Math.atan2(lead.y-o.y,lead.x-o.x),sp=Math.min(190,d*2);const nx=o.x+Math.cos(a)*sp*dt,ny=o.y+Math.sin(a)*sp*dt;if(!blocked(nx,ny,8)){o.x=nx;o.y=ny}}}else{o.by=0;loseWander(o,dt)}if(havenInside(o)||dist(o,G.safe)<80)q.have=1}}
    else if(q.kind==='deliver'){const o=ps.find(x=>x.kind==='sq_parcel'),to=ps.find(x=>x.kind==='sq_drop');if(o&&to){let c=o.by?live.find(p=>(p.id||1)===o.by):null;if(!c){c=live.find(p=>dist(p,o)<SIDE_REACH);if(c){o.by=c.id||1;sfxBy(c,'loot')}}if(c){o.x=c.x;o.y=c.y-2}if(dist(o,to)<to.r)q.have=1}}
    else if(q.kind==='hold'){const o=ps[0];if(o){const w=live.find(p=>dist(p,o)<o.r);if(w){if(!o.by){o.by=1;sfxBy(w,'charge');for(let i=0;i<3+Math.floor(G.stage/3);i++)spawnMob(0,dryNear(o.x+rnd(-260,260),o.y+rnd(-200,200),20))}q.have=Math.min(q.need,q.have+dt);o.t=q.have}}}
    else if(q.kind==='bounty'){const e=G.enemies.find(x=>x.sq===q.id);if(!e||e.dead)q.have=1}
    if(q.have>=q.need)sideFinish(q)}}
/* Where the HUD arrow should point for a tracked quest */
function sideTargets(id){const q=sideOf(id);if(!q)return[];if(q.st===0){const g=(G.props||[]).find(o=>o.q===id&&o.kind==='sq_giver');return g?[{x:g.x,y:g.y,label:sideDef(id).giver||'Quest'}]:[]}if(q.st!==1)return[];
  if(q.kind==='bounty'){const e=G.enemies.find(x=>x.sq===id&&!x.dead);return e?[{x:e.x,y:e.y,label:sideDef(id).item}]:[]}
  if(q.kind==='rescue'){const o=sideProps(id)[0];return o?[{x:o.by?G.safe.x:o.x,y:o.by?G.safe.y:o.y,label:o.by?'Haven':sideDef(id).item}]:[]}
  if(q.kind==='deliver'){const o=sideProps(id).find(x=>x.kind===(sideProps(id).find(y=>y.kind==='sq_parcel'&&y.by)?'sq_drop':'sq_parcel'));return o?[{x:o.x,y:o.y,label:o.kind==='sq_drop'?'Deliver':sideDef(id).item}]:[]}
  return sideProps(id).filter(o=>!o.done).slice(0,6).map(o=>({x:o.x,y:o.y,label:sideDef(id).item}))}
/* What a quest really asks, in one line, worked out from the same numbers the rules use, so the words can never be wrong */
const SIDE_MANY=s=>s.replace(/wolf$/,'wolves').replace(/([^s])$/,'$1s');
function sideTask(id){const d=sideDef(id),q=sideOf(id);if(!d)return'';const n=q?q.need:d.n||1,it=d.item,low=it.toLowerCase();
  if(d.kind==='gather')return'Find '+n+' '+SIDE_MANY(low)+' around the map. Walk over each one to pick it up.';
  if(d.kind==='cleanse')return'Find '+n+' '+SIDE_MANY(low)+'. Stand beside each one for '+SIDE_CHANNEL+' seconds.';
  if(d.kind==='bounty')return'Find and defeat '+(it==='Scrap Warden'?'the '+it:it.replace(/^The /,'the '))+', a strong foe'+(d.loot?' carrying treasure.':'.');
  if(d.kind==='rescue')return'Find the '+low+' and stay close, so it follows you back to the haven.'.replace('it follows',/sheep|hound|dog/i.test(it)?'it follows':'he follows');
  if(d.kind==='deliver')return'Pick up the '+low+' beside the haven and carry it to the marked spot.';
  return'Reach the '+low+' and stay inside the ring for '+n+' seconds in all. Foes come when you arrive.'}
const sidePay=d=>Math.round(d.gold*Math.pow(1.12,G.stage-1));
const sideLine=q=>{const d=sideDef(q.id);if(!d)return'';return d.title+(q.st===2?' · done':q.st===0?' · talk to '+d.giver:q.kind==='hold'?' '+Math.floor(q.have)+'/'+q.need+'s':q.need>1?' '+Math.floor(q.have)+'/'+q.need:'')};
/* Sent to clients as compact JSON: [id,state,have,need,targets] */
const sideWire=()=>JSON.stringify((G.side||[]).map(q=>[q.id,q.st,Math.floor(q.have*10)/10,q.need,sideTargets(q.id).map(t=>[Math.round(t.x),Math.round(t.y),t.label])]));
/* ---------- The Shade (stage 5+) ----------
   Before the boss, each living player meets a darkened double of their own character: twice the life, damage and
   speed of an elite of that character at the player's level (four times on stage 10, speed capped). It has three
   lives: twice it falls and rises again at full life; on its last life it takes far less damage, dodges often and
   heals whenever it is left alone, so only a steady, skilful attack finishes it. The boss comes once it falls. */
const SHADE={from:5,mul:2,finalMul:4,maxSpeed:2.8,lives:3,lastTake:.4,lastDodge:.6,regen:.03,regenWait:2.5};
const shadeMul=()=>(G.stage||1)>=10?SHADE.finalMul:SHADE.mul,shadesAlive=()=>G.enemies.some(e=>e.shade&&!e.dead);
const needShades=()=>(G.stage||1)>=SHADE.from&&!G.story&&!G.swarm&&!G.shadeDone&&!G.shadeUp;
function spawnShade(p,at){const name=p.char,fac=factionOf(name),arch=ROSTER[fac]&&ROSTER[fac][name];if(!arch)return null;
  const s=G.stage,w=p.weapon||weaponOf(name),method=WEAPONS[w]?WEAPONS[w].m:'melee',a=Object.assign({},ARCH[arch].e),k=shadeMul();
  a.melee=method!=='shoot'&&method!=='spell';a.atk=a.melee?Math.min(a.atk,1.1):method==='spell'?1.6:1.3;
  const hp=mobUnit(s,p.lvl)*a.hp*2.5*k,sp=Math.min(SHADE.maxSpeed,k)*p.s.speed;
  const e={role:METHOD_ROLE[method]||(a.melee?'rusher':'shooter'),kind:'rival',shade:true,mirrorOf:p.id||1,title:'Shade of '+label(name),name,a,w,method,healT:rnd(1,3),castT:0,guarding:false,x:at.x,y:at.y,r:a.r*1.1,lvl:p.lvl+2,
    hp,maxHp:hp,lives:SHADE.lives,dmg:mobHit(s,p.lvl)*a.dmg*1.3*k,sp,xp:xpNeed(p.lvl)*.6,gold:60*Math.pow(1.25,s-1),elite:false,cd:rnd(.6,1.2),wind:0,ang:rnd(TAU),aware:true,flash:0,kx:0,ky:0,ph:rnd(TAU),walk:rnd(9),atkShow:0,wander:0,wa:rnd(TAU),target:p.id||1};
  G.enemies.push(e);return e}
/* A shade that falls with lives to spare rises again at full life, throwing back anyone close */
function shadeRise(e){e.lives--;e.hp=e.maxHp;e.dodgeUntil=G.t+1.2;e.flash=.4;e.escT0=G.t;e.escHp=e.hp;quake(6);sfx('boss_roar');
  for(const q of alivePlayers())if(dist(q,e)<120){const a=Math.atan2(q.y-e.y,q.x-e.x);q.kx=(q.kx||0)+Math.cos(a)*380;q.ky=(q.ky||0)+Math.sin(a)*380}
  G.fx.push({k:'ring',x:e.x,y:e.y-20,r:10,to:120,t:.5,m:.5,c:'rgba(150,80,230,.9)'});text(e.x,e.y-90,e.lives===1?'Last life':'It rises again','#c8a8ff',true)}
function summonShades(){const ps=alivePlayers().filter(q=>!q.ai);ps.forEach((q,i)=>{const a=i/Math.max(1,ps.length)*TAU,at={x:G.gate.x+Math.cos(a)*70,y:G.gate.y-60+Math.sin(a)*40};spawnShade(q,blocked(at.x,at.y,16)?{x:G.gate.x,y:G.gate.y-40}:at)});
  G.shadeUp=true;quake(8);sfx('boss_roar');G.banner={t:3.2,a:ps.length>1?'Your shades bar the way':'Your shade bars the way',b:'Defeat it to face the boss'}}
/* big: how many times larger than its first size a boss is drawn (Z-285, docs/VILLAGERS_MINIONS_BOSSES_PLAN.md); ah and r grow with it. wr: how wide it is where it walks,
   which stays small, so it still gets between the trees */
/* it comes out of the ground behind the gate, so far that whoever opened it stands in front of its body and not in it */
function bossDoor(A,st){const g=G.gate,out=Math.max(0,st.r-(st.wr||st.r)),a=Math.hypot(A.x-g.x,A.y-g.y+40)>30?Math.atan2(A.y-g.y+40,A.x-g.x):-Math.PI/2;for(const k of [1,.7,.4])for(const q of [0,.5,-.5,1,-1,1.6,-1.6]){const D=40+out*k,x=g.x+Math.cos(a+q)*D,y=g.y+Math.sin(a+q)*D;if(!blocked(x,y,(st.wr||st.r)+4)&&Math.hypot(x-A.x,y-A.y)<A.r-st.r*.6)return{x,y}}return{x:g.x,y:g.y-40}}
function summonBoss(kit,at){
  const n=G.stage,k=kit||n,st=STAGES[k-1],g=G.gate,A=at?null:arenaAt(k),o=at||bossDoor(A,st);
  const e={kind:'boss',kit:k,name:st.label||st.boss,art:st.boss,ah:st.ah,x:o.x,y:o.y,r:st.r,...(st.wr?{wr:st.wr}:{}),hp:bossHp(n),maxHp:bossHp(n),dmg:bossDmg(n),sp:(58+n*3)*(st.slow||1)/* the King hardly walks: he fights with his hands and his eyes */,xp:xpNeed(recLevel(n)),gold:40*Math.pow(1.25,n-1),cd:1,ang:0,aware:true,flash:0,kx:0,ky:0,ph:rnd(TAU),act:'rise',actT:.95,hitCd:0,atkShow:0,wind:0,walk:0,fs:1,recover:0,recoil:0,release:0,trail:[],guard:0,guardMax:BOSS_GUARD_MAX,staggerT:0,phase:0,breatherT:0,enrageT:BOSS_ENRAGE_BASE+BOSS_ENRAGE_STEP*n,tel:null};
  {const m=bossMult(n);if(m>1){e.hp=e.maxHp=e.maxHp*m;e.dmg*=1+(m-1)*.35;e.sp*=Math.min(1.6,1+.06*(m-1));e.enrageT=Math.max(60,e.enrageT/(1+.1*(m-1)));e.mult=m}}
  partyToughen(e);G.enemies.push(e);G.boss=e;G.arena=A;quake(10);sfx('boom');
  if(k===3)spawnArenaBells();if(k===5)spawnSporeArena();if(k===7)spawnGhoulArena();
  sfxAll('boss_roar');cue(e,'roar');const rec=recLevel(n),lv=G.p.lvl;
  G.banner={t:3.2,a:e.name,b:k===9?'Cut the Void Threads with your tether.':k===8?'Dodge the grid. Missile locks follow one player.':k===3?'Ring a bell to stop her attack and daze her.':k===7?(soloPlay()?'The coil charges itself. Lure the boss onto it.':'Hold F / Revive at the generator; lure it onto the coil.'):k===6?'Keep the two bodies apart.':k===5?(soloPlay()?'Clean Toxic Load at the vents.':'Share Toxic Load or carry the purifier to clean it.'):k===4?'Crack the shell: attack its green back':lv<rec?'Recommended level '+rec+'. You are level '+lv+'. Train more if you fall.':'Final boss of stage '+n};
}

/* ---------- Combat ---------- */
const dmgMul=()=>(isJester(G.p)?plus(JESTER.hit):1)*(forged(G.p)?plus(KITNUM['Soul Forger'].forge.dmg):1)*wolfK(G.p,'dmg')*batK(G.p,'dmg')*timeDmg(G.p)*abilDmgMul(G.p)*(G.p.magicT>0?2:1)*(auraHas(G.p,'shooter')?1.08:1)*chainBonus().dmg;
const statMul=(p,st)=>STAT_MUL[(p.stats[st]||3)-1];
/* Damage of one attack with a weapon: level and gym base, weapon power, the character's stat, trained skill */
function weaponDamage(id){const p=G.p,W=WEAPONS[id],M=METHODS[W.m],sk=W.m==='shoot'?1+(p.skills.aim||0)*.08:W.m==='spell'?1+(p.skills.spell||0)*.1:1+(p.skills.power||0)*.08;return p.s.dmg*(1+W.p/25)*statMul(p,M.st)*sk*(W.m==='shoot'?.72:1)}
function equipWeapon(id){const p=G.p;if(bowOn(p)){text(p.x,p.y-72,'Put the bow down first (E)','#ffe9a0');return}if(hellOn(p)){text(p.x,p.y-72,'Drop the gun first (E)','#ffb080');return}if(!p.weapons.includes(id)||p.weapon===id)return;p.weapon=id;if(p.hol)drawNow(p);else cue(p,'draw',id==='fists'?'stow':'draw');text(p.x,p.y-72,WEAPONS[id].n,'#f0c23c');dirty();writeSave()}
/* Putting the weapon away and drawing it again (R, owner 2026-12-24: "make draw and holster weapon animations, button r"). p.hol 1: it is on the back or at the hip;
   p.holT: what is left of the motion, p.holD: how long the whole motion is. The attack button, the shield, an ability, the team ability and another weapon draw it by
   themselves, faster; a click waits for it (p.holQ), so none is lost. An ultimate has it in hand at once. Nothing else changes while it is away. */
const HOLSTER={t:.62,quick:.26};
const holBusy=p=>p.carry||p.stunT>0||p.grabT>0||p.webT>0||p.atkT>0||p.castT>0||p.chg>0||p.holdT>0||p.guard||p.mv||p.ult||p.beam||p.burst||p.flurry||p.lungeT>0||p.dashT>0||p.abil||p.abilCast||p.slp>0||p.rideWith||p.bike;
function holTurn(p,away,t){p.hol=away?1:0;p.holD=p.holT=t;cue(p,away?'holster':'draw',away?'stow':'draw')}
function drawNow(p){if(p.hol)holTurn(p,false,HOLSTER.quick)}
function doHolster(){const p=G.p;if(!p||p.deadT>0||p.respawnT>0||p.cl||p.ai||p.summon||p.holT>0||holBusy(p))return false;
  if(p.weapon==='fists'){p.hol=0;text(p.x,p.y-72,'You fight with your bare hands','#ffe9a0');return false}holTurn(p,!p.hol,HOLSTER.t);return true}
/* before the attack button is looked at: true while the weapon is still on its way to the hand */
function holStep(p,held){if(!p.hol&&!(p.holT>0)&&!p.holQ)return false;if(p.weapon==='fists'){p.hol=p.holT=p.holQ=0;return false}
  const free=!(p.carry||p.stunT>0||p.ult||p.webT>0||p.dashT>0);if(held&&free){p.holQ=1;if(p.hol)drawNow(p);else p.holT=Math.min(p.holT,HOLSTER.quick)}
  if(p.hol||p.holT>0){p.holdT=0;p.chg=0;p.chgTier=0;return true}
  if(p.holQ){p.holQ=0;if(!held&&free&&!p.guard)doAttack()}return false}
function cycleWeapon(d){const p=G.p,i=p.weapons.indexOf(p.weapon);equipWeapon(p.weapons[(i+d+p.weapons.length)%p.weapons.length])}
function wearBest(){const p=G.p;let n=0;SLOTS.forEach(sl=>{p.bag.filter(i=>i.slot===sl).forEach(it=>{const cur=p.gear[sl];if(!cur||it.score>cur.score){p.gear[sl]=it;p.bag.splice(p.bag.indexOf(it),1);if(cur)p.bag.push(cur);n++}})});if(n){recalc();addLog('Wore '+n+' better item'+(n>1?'s':'')+'.');writeSave()}}
/* what stands over a player on the watchtower is up there with them */
const upZ=x=>G.p&&G.p.fz>0&&x===G.p.x?Math.round(G.p.fz):0;
function text(x,y,s,c,big,z=upZ(x)){G.texts.push({x:x+rnd(-8,8),y,s,c,t:.8,big,z})}
function burst(x,y,c,n,sp=120){for(let i=0;i<n;i++){const a=rnd(TAU),v=rnd(sp*.3,sp);G.fx.push({k:'p',x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,t:rnd(.25,.55),m:.55,c,s:rnd(1.5,3.5)})}}
/* Two kinds of screen shake. quake: a boss, its death, the ground itself, or a blow you take. shake: anyone's attacks and
   abilities, yours or a teammate's; off unless the Ability shake setting is on (owner request 2026-12-02). */
let abilShake=false;
function quake(v){if(!reduced)G.shake=Math.min(12,G.shake+v)}
function shake(v){if(abilShake)quake(v)}
/* Each character's element, from GAME_DESIGN section 12. Reactions need two different elements from two different players. */
const ELEMENT={Detective:'shock',Vigilante:'bleed',Guardian:'holy',Ranger:'toxin',Inventor:'shock',Firefighter:'soak',Gunslinger:'void',Prodigy:'shock',Sage:'holy',Patriot:'holy',Phantom:'void',Pyromancer:'burn',Chronomancer:'chill',Beastmaster:'bleed',Voidwalker:'void',Exorcist:'holy','Gravity Mage':'void',Druid:'toxin',Cyborg:'shock',Illusionist:'chill',Necromancer:'void','Blood Reaper':'bleed','Toxin Alchemist':'toxin','Soul Stealer':'void','Shadow Monarch':'bleed',Puppeteer:'shock','Void Empress':'void','Plague Doctor':'toxin','Mad Scientist':'shock','Mirror Jester':'bleed','Demon Knight':'burn','Gravity Weaver':'void','Mecha Tyrant':'shock','Chrono Thief':'chill','Swarm Queen':'toxin','Ice Archmage':'chill','Deep Siren':'soak','Ash Shaman':'burn','Soul Forger':'burn','Cyber Priest':'holy'};
/* Section 5's reaction table. Order does not matter: the lookup sorts the two elements. */
const REACTIONS=[{a:'burn',b:'toxin',id:'inferno',n:'INFERNO'},{a:'burn',b:'chill',id:'shatter',n:'SHATTER'},{a:'shock',b:'soak',id:'overload',n:'OVERLOAD'},{a:'chill',b:'soak',id:'freeze',n:'FREEZE'},{a:'toxin',b:'void',id:'rot',n:'ROT'},{a:'void',b:'shock',id:'collapse',n:'COLLAPSE'},{a:'bleed',b:'holy',id:'purge',n:'PURGE'},{a:'holy',b:'void',id:'eclipse',n:'ECLIPSE'},{a:'bleed',b:'burn',id:'cauterise',n:'CAUTERISE'},{a:'bleed',b:'chill',id:'frostbite',n:'FROSTBITE'}];
const REACT_NAME={},REACT_PAIR={};
REACTIONS.forEach(r=>{REACT_NAME[r.id]=r.n;REACT_PAIR[[r.a,r.b].sort().join('+')]=r.id});
const reactionOf=(a,b)=>(a&&b)?(REACT_PAIR[[a,b].sort().join('+')]||'resonance'):'';
REACT_NAME.resonance='RESONANCE';
/* One reaction per target every REACT_CD seconds, so fast weapons cannot turn every second hit into rage and boss guard. */
const REACTION_RAGE=12,REACT_SAME=1.1,REACT_CD=2;
/* Splash damage from a reaction. Kept apart from hitEnemy so a reaction can never trigger another reaction. */
function reactHit(o,dmg,col){if(!o||o.dead||o.fleshDown||o.scrapDown||!(dmg>0)||bossWarded(o))return;o.hp-=dmg*shellBlock(o,G.p);if([6,7,8,9].includes(o.kit||G.stage)&&o.kind==='boss')bossPhaseCheck(o);o.flash=Math.max(o.flash||0,.11);o.aware=true;burst(o.x,o.y-20,col||'#ffffff',3);if(o.hp<=0)killEnemy(o)}
function reactSplash(e,dmg,r,col){for(const o of G.enemies.slice()){if(o.dead||o===e)continue;if(dist(o,e)<=r+o.r)reactHit(o,dmg,col)}}
function reactChain(e,dmg,r,n){let c=0;for(const o of G.enemies.slice()){if(o.dead||o===e||c>=n)continue;if(dist(o,e)<=r+o.r){reactHit(o,dmg,'#8fe6ff');c++}}}
/* Implemented effects. An id missing here does not fire at all, so a half-built reaction never fakes one. Each returns its damage multiplier. */
const REACT_FX={
  resonance:(e,p,b)=>{e.statusT=0;return REACT_SAME},
  /* Section 5: Overload jumps to five nearby enemies. The original stun stays. */
  overload:(e,p,b)=>{e.statusT=0;e.stunT=e.kind==='boss'?0:1;reactChain(e,b*.6,160,5);return soloPlay()?1.15:1.3},
  /* Section 5: 200% damage, 110 units. */
  inferno:(e,p,b)=>{e.statusT=0;reactSplash(e,b,110,'#ff9a3c');G.fx.push({k:'ring',x:e.x,y:e.y,r:20,to:110,t:.35,m:.35,c:'#ff8a2c'});return 2},
  /* Section 5: 150% damage and armor removed for 4 s. Shattered targets take 25% more while it lasts. */
  shatter:(e,p,b)=>{e.statusT=0;e.shatterT=4;return 1.5},
  /* Section 5: frozen 2 s; bosses are only slowed instead. */
  freeze:(e,p,b)=>{e.statusT=0;if(e.kind==='boss')e.slowT=Math.max(e.slowT||0,2);else e.frozenT=2;return 1},
  /* Section 5: 40% of missing life over 5 s, capped hard on bosses. */
  rot:(e,p,b)=>{e.statusT=0;const missing=Math.max(0,e.maxHp-e.hp),total=Math.min(missing*.4,e.kind==='boss'?e.maxHp*.2:missing);e.rotT=5;e.rotRate=total/5;e.rotBy=p.id||0;return 1},
  /* Section 5: pulls enemies in 160 units together, then a burst. */
  collapse:(e,p,b)=>{e.statusT=0;for(const o of G.enemies){if(o.dead||o===e)continue;const d=dist(o,e);if(d>160)continue;const a=Math.atan2(e.y-o.y,e.x-o.x),step=Math.max(0,d-Math.max(24,e.r*.8));move(o,Math.cos(a)*step,Math.sin(a)*step);reactHit(o,b*.8,'#c8a4ff')}G.fx.push({k:'ring',x:e.x,y:e.y,r:20,to:160,t:.4,m:.4,c:'#b98cff'});return 1},
  /* Section 5: nearby allies heal 10%. Solo uses half strength. */
  purge:(e,p,b)=>{e.statusT=0;const share=soloPlay()?.05:.1;for(const q of alivePlayers()){if(dist(q,e)>200)continue;const h=q.s.maxHp*share;q.hp=Math.min(q.s.maxHp,q.hp+h);text(q.x,q.y-72,'+'+Math.round(h),'#6fdca0',true)}return 1},
  /* Section 5: everyone in 200 units is stunned 1.5 s. Bosses break instead of stunning, since their guard bar does not exist yet. */
  eclipse:(e,p,b)=>{e.statusT=0;for(const o of G.enemies){if(o.dead||dist(o,e)>200)continue;if(o.kind==='boss'){o.exposedT=Math.max(o.exposedT||0,2);o.brokenT=Math.max(o.brokenT||0,2)}else o.stunT=Math.max(o.stunT||0,1.5)}G.fx.push({k:'ring',x:e.x,y:e.y,r:30,to:200,t:.5,m:.5,c:'#b0b8ff'});return 1},
  /* Bleed plus Burn: the wound burns shut, so the damage lands now instead of bleeding. */
  cauterise:(e,p,b)=>{e.statusT=0;for(const q of G.enemies)if(!q.dead&&q!==e&&dist(q,e)<90)reactHit(q,b*.5,'#ff7a3c');return 1.6},
  /* Bleed plus Chill: frostbite slows the target 40% for 3 s. */
  frostbite:(e,p,b)=>{e.statusT=0;e.slowT=Math.max(e.slowT||0,3);return 1.2}
};
/* Both players who built the reaction earn rage for it. */
function reactRage(e,p,factor=1){const other=G.players.find(q=>(q.id||0)===(e.statusBy||0))||p,me=G.p;for(const q of new Set([other,p])){if(!q)continue;G.p=q;addRage(REACTION_RAGE*factor)}G.p=me}
/* Report named reactions and the fallback for every roster pairing. */
function reactionCoverage(){const names=Object.keys(ELEMENT),miss=[],same=[];let named=0,resonance=0;for(let i=0;i<names.length;i++)for(let j=i+1;j<names.length;j++){const a=names[i],b=names[j],ea=ELEMENT[a],eb=ELEMENT[b],id=reactionOf(ea,eb);if(ea===eb)same.push([a,b]);if(!REACT_FX[id])miss.push([a,b]);else if(id==='resonance')resonance++;else named++}const total=names.length*(names.length-1)/2;return{total,byElement:named,byResonance:resonance,covered:total-miss.length,missing:miss,same}}

function expose(e,duration=2){if(e.dead)return;e.exposedT=Math.max(e.exposedT||0,duration);text(e.x,e.y-100,'OPEN','#ffe27a',true)}
/* Hit-stop: heavy hits freeze the action for a moment so they land with weight. Solo only; the main loop slows time while it runs. */
const HIT_STOP=.06;
/* What the weapon levels add to a hit (WEAPON_LV in rig.js; each keeps what the ones before gave). A weapon's own shots carry their level
   (s.lv) and a swing sets LV_NOW, so abilities, charged shots and sparks never count. The numbers in the menu's texts are these. */
const LVP={ember:1.15,push:1.25,mana:.3,slow:1,storm:{every:5,k:.4,r:150},blood:{under:.3,k:1.2},heal:{k:.01,cd:1},dawn:{every:10,k:.6,r:90}};
let LV_NOW=0,LV_BUSY=false;
const lvOfHit=()=>LV_BUSY?0:LV_NOW||(SHOT_NOW&&SHOT_NOW.lv)||0;
function lvAfter(p,e,lv,base,ang){if(lv>=5&&!(p.lvM>G.t)){p.lvM=G.t+LVP.mana;p.mana=Math.min(p.s.maxMana,p.mana+1)}if(lv>=6&&!e.dead&&e.kind!=='boss')e.slowT=Math.max(e.slowT||0,LVP.slow);
  if(lv>=9&&!(p.lvH>G.t)&&!(p.deadT>0)){p.lvH=G.t+LVP.heal.cd;p.hp=Math.min(p.s.maxHp,p.hp+p.s.maxHp*LVP.heal.k)}if(lv<7)return;p.lvN=(p.lvN||0)+1;LV_BUSY=true;
  try{if(p.lvN%LVP.storm.every===0){let t=null,bd=LVP.storm.r;for(const o of G.enemies){if(o===e||!foeAlive(o))continue;const d=dist(o,e);if(d<bd){bd=d;t=o}}if(t){G.fx.push({k:'healLink',x:e.x,y:e.y,x2:t.x,y2:t.y,t:.2,m:.2,c:WEAPON_LV[7].a});hitEnemy(t,base*LVP.storm.k,Math.atan2(t.y-e.y,t.x-e.x),60)}}
    if(lv>=10&&p.lvN%LVP.dawn.every===0){G.fx.push({k:'ring',x:e.x,y:e.y-14,r:10,to:LVP.dawn.r,t:.35,m:.35,c:WEAPON_LV[10].a});for(const o of G.enemies.slice())if(o!==e&&foeAlive(o)&&dist(o,e)<LVP.dawn.r+o.r)hitEnemy(o,base*LVP.dawn.k,Math.atan2(o.y-e.y,o.x-e.x),120)}}finally{LV_BUSY=false}}
function hitEnemy(e,base,ang,kb,heavy=false){if(!BLAZE_TICK&&duelBars(G.p,e)){if(!(e.missT>G.t)){e.missT=G.t+.6;text(e.x,e.y-(e.ah||60)-10,'In a duel','#ff9a60')}return}const lv=lvOfHit(),lp=G.p,hit=lv>=3&&lp&&foeAlive(e);if(hit){const k=e.hp/Math.max(1,e.maxHp);if(k>=.999)base*=LVP.ember;if(lv>=4)kb*=LVP.push;if(lv>=8&&k<LVP.blood.under)base*=LVP.blood.k}
  const hp0=e.hp,r=hitEnemy0(e,base,ang,kb,heavy);if(e.str&&e.hp<hp0)strShare(e,hp0-Math.max(0,e.hp));if(hit&&e.hp<hp0){G.p=lp;lvAfter(lp,e,lv,base,ang);G.p=lp}goldLock(e);shotStun(e);shotArrow(e,base);shotHop(e,base);return r}
function hitEnemy0(e,base,ang,kb,heavy=false){if(e.pl){pvpHit(e,base,ang,kb,heavy);return}if(heavy&&kb>0){if(G.hsT!==G.t){G.hsT=G.t;G.hsN=0}G.hsN++;G.hitStop=Math.max(G.hitStop||0,Math.min(CC.stop.max,HIT_STOP+CC.stop.step*(G.hsN-1)))}
  if(e.dead||e.buried||e.fleshDown||e.scrapDown)return;const p=G.p,fz0=e.frozenT>0;if(p&&p.fz>0)e.hiT=G.t;if((e.dodgeUntil||0)>G.t)return;if(e.shade){e.lastHit=G.t;if(e.lives===1)base*=SHADE.lastTake}if(p&&p.char==='Chronomancer'&&e.frozenT>0&&e.tsBy===(p.id||1))base*=1+CHRONO.bonus;if(!heavy&&kb>0&&tryDodge(e,ang))return;if(!heavy&&kb>0&&p&&p.char==='Chronomancer')chronoRewind(e);if(bossWarded(e)){if(!(e.wardT>G.t)){e.wardT=G.t+1;text(e.x,e.y-110,'UNTOUCHABLE','#c8b8ff',true)}return}if(e.role==='lurker'&&e.grab&&(soloPlay()||(p.id||1)!==e.grab))lurkRelease(e,true);if(e.eyeT>0&&eyeBehind(e,p)&&!(e.eyeCd>G.t)){e.eyeCd=G.t+.4;bossGuard(e,BOSS_GUARD_GAIN.eye);base*=1.5;text(e.x,e.y-e.ah,'EYE HIT','#ffd860',true)}let justBroke=false;if(p.breakReady>0){p.breakReady=0;e.brokenT=5;e.brokenBy=p.id||0;justBroke=true;if(e.wind>0||e.healWind>0){e.wind=0;e.healWind=0;e.healT=3;e.castT=0;e.cd=1;expose(e)}text(e.x,e.y-80,'BROKEN','#ffd860',true)}else if(heavy&&e.healWind>0){e.healWind=0;e.healT=3;e.castT=0;e.cd=1;expose(e);text(e.x,e.y-80,'INTERRUPTED','#ffd860',true)}
  if(heavy&&!justBroke&&e.brokenT>0&&(soloPlay()||(e.brokenBy||0)!==(p.id||0))){e.brokenT=0;base*=1.5;text(e.x,e.y-98,'BREAK STRIKE','#ffe27a',true)}
  if(justBroke)bossGuard(e,BOSS_GUARD_GAIN.break);
  const el=KIT_TICK?'':ELEMENT[p.char],prev=e.statusType,solo=soloPlay(),rid=(el&&e.statusT>0&&prev&&G.t>=(e.reactAt||0)&&(solo||(e.statusBy||0)!==(p.id||0)))?(solo?'resonance':reactionOf(prev,el)):'';
  if(rid&&REACT_FX[rid]){sfx('react_'+rid);achievementUnlock(p,'reaction');if(!solo)achievementUnlock(p,'teamReaction');e.reactAt=G.t+REACT_CD;const mult=REACT_FX[rid](e,p,base);base*=solo?1+(mult-1)*.5:mult;text(e.x,e.y-110,REACT_NAME[rid],'#80eaff',true);G.fx.push({k:'ring',x:e.x,y:e.y,r:8,to:72,t:.4,m:.4,c:'#80eaff'});reactRage(e,p,solo?.5:1);bossGuard(e,BOSS_GUARD_GAIN.reaction*(solo?.5:1))}
  else if(el){e.statusType=el;e.statusT=4;e.statusBy=p.id||0}
  base*=elemTime(el)*foeTakes(e);if(e.shatterT>0)base*=1.25;if((e.staggerT||0)>0)base*=BOSS_STAGGER_DMG;if((e.wornT||0)>0)base*=FINAL.wornTake;if(e.fin)finOnHit(e,p);
  base*=shellBlock(e,p);base*=((e.exposedT||0)>0?1.25:1)*((e.markT||0)>0?1.25:1);const crit=Math.random()<p.s.crit+(auraHas(p,'striker')?.04:0),facing=Math.abs(Math.atan2(Math.sin(ang-e.ang-Math.PI),Math.cos(ang-e.ang-Math.PI))),block=(e.guarding&&facing<1.05&&PERK_BY!=='PrismLens')?.45:1,d=base*(crit?2*(p.emberT>0?1+LOOT_BUFF.ember:1):1)*rnd(.9,1.1)*block;
  e.hp-=d;e.lastD=d;e.lastA=ang;e.flash=.11;e.aware=true;if(G.p&&e.kind!=='boss'){if(!(e.mad>0)&&!e.dead&&e.hp>0)text(e.x,e.y-(e.ah||60)-14,'!','#ff6a4a',true);e.mad=AI.mad;e.madX=G.p.x;e.madY=G.p.y}
  if(e.airT>0)ccJuggle(e);if(heavy&&fz0&&e.frozenT>0&&!e.tsBy&&e.kind!=='boss'){e.frozenT=0;G.fx.push({k:'kit',p:'ice',x:e.x,y:e.y,r:30,t:.5,m:.5,u0:.75,c:'#bff0ff'})}if(heavy&&el==='burn')panicFoe(e,p);if(p&&p.char==='Void Empress'&&(WEAPONS[p.weapon]||{}).m==='spell')e.slowT=Math.max(e.slowT||0,1.5);if(e.hp>0)enemySfx(e,'hurt');threatAdd(e,p.id||0,100*d/Math.max(1,e.maxHp));bossPhaseCheck(e);if(e.kind==='boss')e.recoil=.16;const res=e.kind==='boss'?.15:1;e.kx+=Math.cos(ang)*kb*res;e.ky+=Math.sin(ang)*kb*res;
  G.fx.push({k:'spark',x:e.x,y:e.y-24,a:ang,t:crit?.26:.18,m:crit?.26:.18,crit:crit?1:0,c:heavy||crit?'255,220,120':'255,250,235'});
  dmgNum(e,d,crit,el);if(crit||(e.exposedT||0)>0)G.fx.push({k:'ring',x:e.x,y:e.y-20,r:6,to:e.r*1.6,t:.22,m:.22,c:crit?'#ffd86b':'#f2ecd8'});goreSpray(e,ang,d/Math.max(1,e.maxHp),crit);burst(e.x,e.y-20,'#f0805c',crit?4:1);if(crit||heavy)goreChunks(e,ang,crit?2:1);
  if(p.s.leech>0)p.hp=Math.min(p.s.maxHp,p.hp+p.s.leech);lifeSteal(p,d);if(p.char==='Pyromancer')ignite(e,p,d);sigOnHit(p,e,d,heavy);if(HELL_HIT)sfx(HELL_HIT==='burn'?'hgburn':e.kind==='boss'?'hgboss':'hghit');else cue(e,block<1?'guard':'struck','hit',p.id||1);if(crit)shake(2);
  if(e.hp<=0)killEnemy(e);
}
/* G.bossDown counts the bosses killed in this room and is sent to every client: the victory music plays only when it goes up
   (2026-12-08; it used to be guessed from a boss leaving with low life, so a wipe or a restart could play it) */
function killEnemy(e){if(e.pl){pvpDown(e.pl,G.p);return}const own=G.p&&G.p.pet?G.players.find(o=>!o.pet&&(o.id||1)===G.p.owner):null;if(own){const was=G.p;G.p=own;try{killEnemy(e)}finally{G.p=was}return}// the spirit wolf's kills count for its Beastmaster
  if(e.shade&&(e.lives||1)>1){shadeRise(e);return}
  // camera Phase 7: a minion's block body breaks into pieces flung along the last hit (drawing); villains and bosses keep their own death scenes
  if(e.kind!=='boss'&&!e.shade&&!e.vill&&!e.dead)G.fx.push({k:'brk',x:Math.round(e.x),y:Math.round(e.y),a:Math.round((e.lastA||0)*100)/100,n:Math.round(clamp(6+(e.r||14)*.5,6,20)),big:e.mob==='strong'?1:0,t:1.5,m:1.5});
  if(e.fleshSplit){fleshDownBody(e);return}
  if(e.scrapGolem&&!e.scrapFinished){scrapDisable(e);return}
  if(e.grab)lurkRelease(e,false);if(e.role==='bloater')sporeCloud(e);if(e.role==='corruptor'&&!G.blightBurned)spawnCorruption(e,BLIGHT.deathR);e.dead=true;const p=G.p,boss=e.kind==='boss';if(boss){sfx('boss_death');cue(e,'die')}else enemySfx(e,'die');p.kills++;G.fx.push({k:'ring',x:e.x,y:e.y-20,r:8,to:boss?170:58,t:.3,m:.3,c:'#fff2d0'});onKill(e);sageGrave(e);if(!G.swarm)achievementCheck(p);if((e.vill||e.elite)&&!boss)sfx('rivalDown');burst(e.x,e.y-20,e.elite?'#e8c95c':'#c8c8d0',boss?70:12,boss?300:150);
  const ga=(e.kx||e.ky)?Math.atan2(e.ky,e.kx):rnd(TAU);goreSpray(e,ga,.6,boss);goreChunks(e,ga,boss?26:(e.mob?6:10));gorePool(e,boss?3:1);if(e.vill)G.fx.push({k:'kitdie',key:KIT_OF[e.name],x:e.x,y:e.y,mir:G.p.x>e.x,t:6,m:6});else if(boss||e.art)G.fx.push({k:'bossdie',art:e.art,ah:e.ah,x:e.x,y:e.y,fs:e.fs||1,t:boss?1.5:.8,m:boss?1.5:.8});else G.fx.push({k:'ko',name:e.name,x:e.x,y:e.y,a:Math.round((e.ang||0)*100)/100,sh:e.shade?1:undefined,t:.7,m:.7});
  const P=dn();
  if(!boss&&e.kind==='rival'&&!e.minion)G.killsStage++;
  /* Necromancer passive, Grave Harvest */
  if(p&&p.char==='Necromancer'&&p.s){p.hp=Math.min(p.s.maxHp,p.hp+p.s.maxHp*.03);p.mana=Math.min(p.s.maxMana,p.mana+6)}
  dropLoot(e,P.gold);shareXp(e.xp*P.xp);
  if(boss){G.flesh=null;clearBossEggs();clearSporeBoss();clearGhoul();clearCyber();clearWeaver();quake(12);sfx('boom');G.bossDown=(G.bossDown||0)+1;G.boss=null;G.arena=null;clearBells();G.players.forEach(q=>{q.sp+=2;q.possT=0});G.enemies.forEach(o=>{if(o.minion)o.dead=true});if(!G.swarm)stageCleared()}
  dirty();
}
function dropLoot(e,night){
  const boss=e.kind==='boss',start=G.loot.length; // no equipment or weapons for now: gold, potions and pills only
  if(Math.random()<(boss?1:.7))G.loot.push({x:e.x+rnd(-16,16),y:e.y+rnd(-16,16),kind:'gold',amt:Math.round(e.gold*night*partyGold()),t:0});
  if(boss||Math.random()<(e.elite?.3:.1))G.loot.push({x:e.x+rnd(-16,16),y:e.y+rnd(-16,16),kind:'potions',t:0});
  if(Math.random()<(boss?.8:e.elite?.2:.05))G.loot.push({x:e.x+rnd(-16,16),y:e.y+rnd(-16,16),kind:'fast',t:0});
  if(Math.random()<(boss?.8:e.elite?.2:.05))G.loot.push({x:e.x+rnd(-16,16),y:e.y+rnd(-16,16),kind:'magic',t:0});
  for(let i=start;i<G.loot.length;i++){const l=G.loot[i];let k=0;while(blocked(l.x,l.y,6)&&k++<8){l.x+=(e.x-l.x)*.5;l.y+=(e.y-l.y)*.5}}
}
function gainXp(x){const p=G.p;p.xp+=x;let up=false;
  while(p.xp>=xpNeed(p.lvl)){p.xp-=xpNeed(p.lvl);p.lvl++;p.sp++;up=true}
  if(up){const was=p.s;if(!G.swarm)achievementCheck(p);recalc();fillUp(p);const more=k=>Math.max(0,Math.round(p.s[k])-Math.round(was[k]||0));sfxMe(p,'level');burst(p.x,p.y-20,'#e8c95c',28,220);text(p.x,p.y-74,'Level '+p.lvl,'#e8c95c',true);addLog('Level '+p.lvl+': life +'+more('maxHp')+', mana +'+more('maxMana')+', stamina +'+more('maxStam')+'. Skill point earned (press T).');writeSave();if(!p.ai)aiLevel()}}
function hurtPlayer(d){
  const p=G.p;if(G.mode!=='play'||p.respawnT>0||p.inv>0||p.fz>0||homeTowerSafe(p)||FOE_TURN&&duelBars(FOE_TURN,p))return;if(p.deadT>0){if(!p.ai)p.deadT=Math.max(.001,p.deadT-3);p.inv=.4;return;}if(perkStops(p))return;let ar=p.s.armor*(1-Math.min(90,(p.rust||0)+(p.fieldRust||0))/100)+(p.guard?guardArmor(p):0),red=ar/(ar+60),v=d*(1-red)*abilGuard(p)*EARS*(p.ironT>0?1-LOOT_BUFF.iron:1)*(auraHas(p,'bruiser')?.92:1)*(p.tauntGuard>0?.7:1)*perkCut(p);{const left=tankSoak(p,v);if(left<=0){p.inv=.4;return}if(left<v){v=left}}if(p.guard)burst(p.x+Math.cos(p.face)*18,p.y-24,'#8fd0ff',7,120);p.hp-=v;p.inv=.4;beaconHit(p);p.hitT=.18;quake(5);cue(p,p.guard?'block':'hurt','hurt');
  text(p.x,p.y-72,'-'+Math.round(v),'#ff6a5f');burst(p.x,p.y-20,'#f0805c',8);if(!p.guard)bleed(p.x,p.y-24,rnd(-1,1),rnd(-1,1),clamp(Math.round(v/Math.max(1,p.s.maxHp)*60),3,22));
  lifeOut(p)}
/* out of life: down, a second wind, or the end of the run */
function lifeOut(p){
  if(p.hp<=0&&(ashSave(p)||bzRise(p)))return;if(p.hp<=0){p.hp=0;if(p.summon){p.summonT=0;return}if(p.ai)playerDown(p);else if(soloPlay()&&!p.secondWind){p.secondWind=true;playerDown(p,true);writeSave()}else if(G.mp)playerDown(p);else{sfx('downed');cue(p,'downed');if(G.swarm){p.hp=0;endSwarm()}else{p.gold=Math.floor(p.gold*.8);writeSave();setMode('dead')}}}
}
/* An upgraded shield cancels ordinary enemies' current wind-up, never a boss move. */
function shieldInterrupt(e){if(!e||e.dead||e.kind==='boss'||!((e.wind||0)>0||(e.healWind||0)>0))return false;achievementUnlock(G.p,'interrupt');e.wind=0;e.healWind=0;e.healT=Math.max(e.healT||0,3);e.castT=0;e.cd=Math.max(e.cd||0,1);text(e.x,e.y-98,'INTERRUPTED','#8fd0ff',true);G.fx.push({k:'shieldFx',x:e.x,y:e.y-24,a:Math.atan2(e.y-G.p.y,e.x-G.p.x),t:.28,m:.28});burst(e.x,e.y-24,'#8fd0ff',6,100);return true}
const WEAPON_HEAL_RANGE=200,WEAPON_HEAL_SHARE=.02,WEAPON_HEAL_CD=1;
/* From tier two, a healing weapon restores one nearby ally once per second. */
function weaponHealAlly(p){if((p.weaponHealCd||0)>0)return false;const q=G.players.filter(q=>q!==p&&!(q.deadT>0||q.respawnT>0)&&q.hp<q.s.maxHp&&dist(q,p)<=WEAPON_HEAL_RANGE).sort((a,b)=>a.hp/a.s.maxHp-b.hp/b.s.maxHp)[0];if(!q)return false;const h=Math.min(q.s.maxHp-q.hp,q.s.maxHp*WEAPON_HEAL_SHARE);q.hp+=h;achievementUnlock(p,'healAlly');p.weaponHealCd=WEAPON_HEAL_CD;threatHeal(p,h);G.fx.push({k:'healLink',x:p.x,y:p.y-24,x2:q.x,y2:q.y-24,t:.32,m:.32});text(q.x,q.y-72,'+'+Math.round(h),'#6fdca0',true);burst(q.x,q.y-24,'#6fdca0',8,90);return true}
/* ---------- Charge, beam and lunge (hold the attack button) ----------
   A tap attacks at once, as before. Holding past CHARGE.delay gathers power (you move at CHARGE.slow speed).
   Let go at CHARGE.min or more: casters and shooters fire a beam that locks them in place while it burns along
   a line; melee fighters lunge through enemies. Damage is a share of the character's own basic hit, like abilities. */
const CHARGE={delay:.28,time:.9,min:.6,slow:.45};
const BEAM={dur:.5,tick:.1,len:560,w:20,mul:.9,knock:150,stop:.1,grow:.1};
const LUNGE={t:.2,speed:640,reach:46,mul:3.2,knock:420};
const STAGGER={red:.12,big:.18,dust:6};
const beamUser=p=>!!kitOf(p)||(WEAPONS[p.weapon]||{}).m==='spell';
const shotUser=p=>bowOn(p)||!kitOf(p)&&(WEAPONS[p.weapon]||{}).m==='shoot';
/* Charged shots for marksmen: each gun changes how it fires instead of firing a beam.
   n: shots · spread: fan width (radians) · mul: share of one basic hit per shot, at full charge.
   A full charge is worth about 3 to 4 basic hits on a crowd, well below an ability (10 basic hits). */
const CHARGED_SHOT={
 pistol:{name:'SHOTGUN',n:7,spread:.7,mul:.55,sp:720,life:.34,fx:'pellet',r:4,kb:220,recoil:14},
 bow:{name:'VOLLEY',n:5,spread:.5,mul:.7,sp:560,life:.9,fx:'arrow',r:5,kb:140,pierce:1},
 blaster:{name:'OVERCHARGE',n:1,spread:0,mul:3.2,sp:330,life:1.2,fx:'plasma',r:14,blast:95,big:1},
 wind:{name:'GALE BURST',n:3,spread:.36,mul:1.1,sp:600,life:.85,fx:'wind',r:12,kb:260,pierce:3,big:1},
 tommy:{name:'BULLET STORM',n:10,spread:.22,mul:.35,sp:700,life:.7,fx:'tracer',r:4,kb:90,burst:.05},
 camera:{name:'FLASH',n:1,spread:0,mul:2,sp:0,flash:{range:230,arc:.7,stun:1.6}}
};
/* Fires one charged shot pattern. A burst (tommy gun) is spread over time by burstStep. */
function chargedShot(p,k){const id=p.weapon,C=p.pov&&LONG[id]||CHARGED_SHOT[id]||CHARGED_SHOT.pistol,a=p.face,dmg=weaponDamage(id)*dmgMul()*C.mul*k;
  text(p.x,p.y-92,C.name,'#ffe9a0',true);shake(C.big?4:3);sfx(C.big?'boom':'shot');
  if(C.flash){const F=C.flash;for(const e of G.enemies.slice()){if(!foeAlive(e)||dist(e,p)>F.range+e.r)continue;if(angGap(Math.atan2(e.y-p.y,e.x-p.x),a)>F.arc)continue;hitEnemy(e,dmg,Math.atan2(e.y-p.y,e.x-p.x),120,true);if(!e.dead)stunFor(e,F.stun)}G.fx.push({k:'ring',x:p.x+Math.cos(a)*30,y:p.y-24+Math.sin(a)*30,r:10,to:F.range*.6,t:.25,m:.25,c:'#ffffff'});return}
  if(C.burst){p.burst={n:C.n,t:0,a,k,id};return}
  for(let i=0;i<C.n;i++){const off=C.n>1?-C.spread/2+C.spread*i/(C.n-1):0,ang=a+off+(C.fx==='pellet'?rnd(-.04,.04):0);chargedBullet(p,C,ang,dmg)}
  muzzle(p.x+Math.cos(a)*30,p.y-24+Math.sin(a)*30,a,C.fx==='pellet'?'bullet':C.fx);
  if(C.recoil)move(p,-Math.cos(a)*C.recoil,-Math.sin(a)*C.recoil)}
function chargedBullet(p,C,ang,dmg){const fx=Math.cos(ang),fy=Math.sin(ang),sp=C.sp*(C.fx==='pellet'?rnd(.9,1.1):1);
  const s={x:p.x+fx*24,y:p.y-24+fy*24,vx:fx*sp,vy:fy*sp,r:C.r,from:'p',life:C.life,dmg,fx:C.fx,col:C.col||(C.fx==='wind'?bzCol(p,'150,225,255'):C.fx==='plasma'?'111,220,255':'255,220,140'),a:ang,kb:C.kb,stag:1};
  if(p.pov&&LONG[p.weapon]===C)s.long=1;if(C.blast){s.blast=C.blast;s.heavy=true}else s.small=true;
  if(C.pierce){s.pierce=C.pierce;s.piercing=true}if(C.big)s.big=1;G.shots.push(s)}
function burstStep(p,dt){const b=p.burst;b.t-=dt;if(b.t>0)return;const C=CHARGED_SHOT[b.id]||CHARGED_SHOT.tommy;b.t=C.burst;b.n--;
  const ang=b.a+rnd(-C.spread/2,C.spread/2);chargedBullet(p,C,ang,weaponDamage(b.id)*dmgMul()*C.mul*b.k);muzzle(p.x+Math.cos(b.a)*30,p.y-24+Math.sin(b.a)*30,b.a,'tracer');cue(p,'swing','shot');if(b.n<=0)p.burst=null}
const chargePower=c=>.7+.3*clamp((c-CHARGE.min)/(1-CHARGE.min),0,1);
const LUNGE_HIT=new WeakMap();
const TOXIC_AURA={r:95,mul:.25};
/* How far a beam reaches from here before a wall stops it */
function beamReach(p,a,len=BEAM.len){for(let d=24;d<=len;d+=8)if(wall((p.x+Math.cos(a)*d)/T|0,(p.y+Math.sin(a)*d)/T|0))return d-8;return len}
/* A heavy hit: a red flash, a shove, and a puff of dust. The first hit of a beam also freezes the moment. */
/* ---- How enemies react (VOXEL_CAMERA_PLAN B2, camera Phase 7, 2026-12-10). Rules, so online they run on the server.
   Weight: minions (tier 0) react fully, elites (tier 1: rivals, shades, strong mobs) less. Bosses (tier 2) are never thrown,
   pulled or frozen: they only flinch (drawn) and are slowed 30% where a minion would freeze. The boss rules and block bodies
   of the finished villain phases come first, so a boss, its final attack and its stagger break are left exactly as they were.
   - Thrown up 40 to 90 by power for 0.6 to 0.9 s, then a 0.35 s get-up; an elite needs two throws. A hit in the air keeps
     them up 0.25 s longer, at most twice a throw (once for an elite). In the air they can't move or attack.
   - Pulled toward a point, stopping 20 short (elites at half speed). Burning minions panic and run for 0.6 s after a heavy
     fire hit. Knocked into a wall fast: +15% of the last hit (it never kills) and a 0.3 s stun.
   - Frozen solid: 1.5 s (elites 0.75 s); a heavy hit ends it early with a shatter burst. Time Stop keeps its own rules.
   - Control fades with use: each throw, pull, freeze, wall slam or panic adds 0.3 resistance, which fades 0.2 a second;
     control time × (1 − resistance), never below 0.3.
   - Online the snapshot carries az (height in the air, rounded) and the frozen time; the rest stays on the server.
   - G.hitStop only slows the browser's own loop: the server room never pauses (checked 2026-12-10). It grows by 0.01 for
     each enemy a heavy blow hits in one step, up to 0.09. ---- */
const CC={air:{h:[40,90],t:[.6,.9],getUp:.35,jug:.25,jugMax:[2,1]},slam:{speed:260,bonus:.15,stun:.3,cd:.5},pull:{stop:20,speed:520,t:.45},freeze:{t:1.5,elite:.5,bossSlow:1.5},panic:.6,res:{add:.3,fade:.2,floor:.3},stop:{max:.09,step:.01}};
const ccTier=e=>e.kind==='boss'||e.pl?2:(e.vill||e.elite||e.shade||e.mob==='strong')?1:0;
const ccFixed=e=>!foeAlive(e)||e.kind==='sq_giver'||e.sp===0||e.buried||e.fleshDown||e.scrapDown||e.fin||(e.role==='lurker'&&e.grab);
function ccTime(e,t){const r=e.ccR||0;e.ccR=r+CC.res.add;return t*Math.max(CC.res.floor,1-r)}
function throwFoe(e,pow){if(ccFixed(e))return false;const tr=ccTier(e);if(tr===2)return false;if(e.airT>0)return ccJuggle(e);
  if(tr===1){e.thrN=(e.thrN||0)+1;if(e.thrN<2)return false;e.thrN=0}pow=clamp(pow,0,1);const A=CC.air,t=ccTime(e,A.t[0]+(A.t[1]-A.t[0])*pow);
  e.airT=e.airM=t;e.airH=A.h[0]+(A.h[1]-A.h[0])*pow;e.jug=0;e.wind=0;e.castT=0;e.moving=false;return true}
function ccJuggle(e){if(!(e.airT>0)||(e.jug||0)>=CC.air.jugMax[Math.min(1,ccTier(e))])return false;e.jug=(e.jug||0)+1;e.airT+=CC.air.jug;e.airM+=CC.air.jug;return true}
function pullFoe(e,x,y,k=1){if(e.pl){pvpPull(e,x,y,k);return true}if(ccFixed(e)||ccTier(e)===2)return false;e.pullT=ccTime(e,CC.pull.t);e.pullX=x;e.pullY=y;e.pullS=CC.pull.speed*(ccTier(e)?.5:1)*k;e.wind=0;return true}
function freezeFoe(e,t=CC.freeze.t){if(ccFixed(e))return false;if(e.pl){e.frozenT=Math.max(e.frozenT||0,t);return true}const tr=ccTier(e);if(tr===2){e.slowT=Math.max(e.slowT||0,CC.freeze.bossSlow);return false}
  e.frozenT=Math.max(e.frozenT||0,ccTime(e,t*(tr?CC.freeze.elite:1)));e.wind=0;e.castT=0;return true}
function panicFoe(e,from){if(ccFixed(e)||ccTier(e)||e.panicT>0)return false;e.panicT=ccTime(e,CC.panic);e.panicX=from.x;e.panicY=from.y;return true}
/* the per-step reactions: called from updateEnemy before the stun checks; true means the enemy does nothing else this step */
function ccStep(e,dt){if(e.ccR>0)e.ccR=Math.max(0,e.ccR-CC.res.fade*dt);
  if(e.fltT>0){e.fltT-=dt;e.az=Math.round(e.flH||0);heldDrift(e,dt);return true}/* Zero Gravity */if(e.slipT>0){e.slipT=Math.max(0,e.slipT-dt);if(e.az)e.az=0;heldDrift(e,dt);return true}/* on the ice */if(e.emptyT>0){e.emptyT=Math.max(0,e.emptyT-dt);if(!(e.emptyT>0))e.emBy=0;heldDrift(e,dt);return true}/* its soul is in the lantern */
  if(e.airT>0){e.airT=Math.max(0,e.airT-dt);e.az=Math.round(e.airH*Math.sin(Math.PI*(1-e.airT/e.airM)));e.moving=false;if(e.kx||e.ky){move(e,e.kx*dt,e.ky*dt);const dec=Math.pow(.005,dt);e.kx*=dec;e.ky*=dec}
    if(e.airT<=0){e.az=0;e.stunT=Math.max(e.stunT||0,CC.air.getUp);G.fx.push({k:'kit',p:'ring',x:e.x,y:e.y,r:34,t:.3,m:.3,c:'#b8a888'})}return true}
  if(e.az)e.az=0;
  if(e.pullT>0){e.pullT=Math.max(0,e.pullT-dt);const dx=e.pullX-e.x,dy=e.pullY-e.y,d=Math.hypot(dx,dy);if(d>CC.pull.stop){const m=Math.min(d-CC.pull.stop,e.pullS*dt);move(e,dx/d*m,dy/d*m)}e.moving=false;return true}
  if(e.panicT>0&&!(e.frozenT>0)&&!(e.stunT>0)){e.panicT=Math.max(0,e.panicT-dt);const dx=e.x-e.panicX,dy=e.y-e.panicY,d=Math.hypot(dx,dy)||1,v=(e.sp||90)*1.2*dt;move(e,dx/d*v,dy/d*v);e.ang=Math.atan2(dy,dx);e.moving=true;e.wind=0;return true}
  return false}
function ccSlam(e,sp){if(sp<CC.slam.speed||ccTier(e)===2||ccFixed(e)||(e.slamCd||0)>G.t)return;e.slamCd=G.t+CC.slam.cd;e.stunT=Math.max(e.stunT||0,ccTime(e,CC.slam.stun));
  const d=Math.round((e.lastD||0)*CC.slam.bonus);if(d>0){e.hp=Math.max(1,e.hp-d);text(e.x,e.y-80,d+'','#e8d8b0')}e.kx=e.ky=0;e.flash=.11;G.fx.push({k:'kit',p:'ring',x:e.x,y:e.y,r:44,t:.35,m:.35,c:'#9a8a74'});text(e.x,e.y-96,'Wall slam','#e8d8b0',true)}
/* ---- Every character on the battle effects kit (VOXEL_CAMERA_PLAN B3, camera Phase 8, 2026-12-10). f: when the ability
   lands (or its follow-up fires), u: when the ultimate starts. Each look is [piece, radius, where]: where is s (the caster),
   a (the aimed spot or the grabbed foe), e (each enemy inside the radius, at most 6), c (a chain through them), l (a line
   ahead), 6 (six around the caster). A reaction is [kind, power, radius, where] and uses the Phase 7 rules (bosses are never
   thrown, pulled or frozen). Damage, radius and cooldown numbers of the abilities don't change. The pieces are G.fx entries
   (k:'kit'), so online players see them; a villain's own drawing (block bosses, final attacks, KO scenes) comes first. ---- */
const KIT_LOOK={
 Detective:{f:[['ring',180,'s']],u:[['rune',60,'e'],['pillar',50,'e']]},
 Vigilante:{f:[['ring',60,'a']],fr:['throw',.3,40,'a'],u:[['ring',260,'s']],ur:['throw',.35,260,'s']},
 Guardian:{f:[['ring',160,'s'],['dome',70,'s']],u:[['dome',300,'s']],ur:['push',420,300,'s']},
 Ranger:{f:[['rune',140,'a'],['field',120,'a']],fr:['slow',2,140,'a'],u:[['rune',280,'s'],['field',260,'s']],ur:['slow',3,300,'s']},
 Inventor:{f:[['dome',170,'a']],u:[['field',260,'s'],['chain',300,'c']]},
 Firefighter:{f:[['field',90,'a'],['ring',140,'a']],fr:['push',300,140,'a'],u:[['ring',300,'s']],ur:['panic',1,300,'s']},
 Gunslinger:{f:[['ring',120,'s']],u:[['rune',40,'e'],['pillar',40,'e']]},
 Prodigy:{u:[['ring',220,'s'],['dome',110,'s']],ur:['throw',.7,220,'s']},
 Sage:{f:[['rune',160,'s'],['summon',90,'s']],u:[['rune',300,'s'],['pillar',90,'s']]},
 Patriot:{f:[['ring',90,'a']],fr:['throw',.5,90,'a'],u:[['tornado',120,'l']],ur:['throw',.6,90,'l']},
 Phantom:{u:[['field',260,'s']],ur:['slow',2.5,300,'s']},
 Pyromancer:{f:[['rune',120,'a']],u:[['rune',300,'s'],['pillar',120,'s'],['dome',260,'s'],['ring',340,'s']],ur:['panic',1,300,'s']},
 Chronomancer:{f:[['rune',200,'s']],u:[['rune',300,'s']],ur:['freeze',1,300,'s']},
 Beastmaster:{u:[['summon',120,'s'],['ring',260,'s']],ur:['push',360,260,'s']},
 Voidwalker:{u:[['tornado',200,'s']],ur:['throw',.7,300,'s']},
 Exorcist:{f:[['ring',160,'s']],u:[['rune',300,'s'],['pillar',50,'e']]},
 'Gravity Mage':{u:[['tornado',200,'s']],ur:['throw',.9,300,'s']},
 Druid:{u:[['rune',260,'s'],['field',260,'s']],ur:['stun',.8,300,'s']},
 Cyborg:{f:[['ring',280,'s'],['ring',170,'s']],fr:['throw',.6,280,'s'],u:[['dome',260,'s'],['chain',300,'c']]},
 Illusionist:{f:[['ring',110,'s']],u:[['ice',34,'e']]},
 Necromancer:{f:[['ring',150,'s']],u:[['rune',300,'s']],ur:['stun',.8,300,'s']},
 'Blood Reaper':{u:[['ring',260,'s']],ur:['push',380,260,'s']},
 'Toxin Alchemist':{f:[['field',220,'s']],u:[['field',300,'s']],ur:['slow',3,300,'s']},
 'Soul Stealer':{u:[['tornado',220,'s']],ur:['pull',.8,300,'s']},
 'Shadow Monarch':{f:[['dome',150,'s']],u:[['ring',260,'s']],ur:['throw',.6,260,'s']},
 Puppeteer:{f:[['ring',120,'s']],u:[['rune',260,'s']],ur:['throw',.5,300,'s']},
 'Void Empress':{f:[['tornado',100,'a']],fr:['pull',1,270,'a'],u:[['dome',320,'s']],ur:['pull',.8,320,'s']},
 'Plague Doctor':{f:[['ring',70,'s']],u:[['field',260,'s']]},
 'Mad Scientist':{f:[['pillar',40,'a']],u:[['pillar',40,'6'],['chain',300,'c']]},
 'Demon Knight':{u:[['pillar',100,'s'],['field',240,'s']],ur:['panic',1,260,'s']},
 'Gravity Weaver':{u:[['ring',260,'s'],['dome',200,'s']],ur:['stun',.5,260,'s']},
 'Mecha Tyrant':{f:[['ring',90,'s']],u:[['rune',40,'e'],['meteor',50,'e']]},
 'Chrono Thief':{u:[['rune',260,'s']],ur:['freeze',.8,260,'s']},
 'Swarm Queen':{u:[['tornado',220,'s']],ur:['throw',.5,300,'s']},
 'Ice Archmage':{u:[['ring',300,'s'],['ice',34,'e']],ur:['freeze',1.5,300,'s']},
 'Deep Siren':{f:[['ring',150,'s']],u:[['ring',320,'s']],ur:['push',400,320,'s']},
 'Ash Shaman':{f:[['ring',150,'s']],u:[['tornado',200,'s'],['field',240,'s']],ur:['panic',1,260,'s']},
 'Soul Forger':{f:[['ring',90,'s']],u:[['pillar',40,'6']]},
 'Mirror Jester':{f:[['ice',40,'s']],u:[['ice',34,'e']]},
 'Cyber Priest':{f:[['ring',90,'s']],u:[['rune',300,'s']],ur:['slow',2.5,300,'s']}
};
function kitNear(x,y,r,n){return G.enemies.filter(e=>foeAlive(e)&&Math.hypot(e.x-x,e.y-y)<=r+(e.r||14)).sort((a,b)=>Math.hypot(a.x-x,a.y-y)-Math.hypot(b.x-x,b.y-y)).slice(0,n)}
function kitFire(p,slot,c,foe){const L=KIT_LOOK[slot==='f'&&p.cop||p.char];if(!L||!L[slot])return;const ab=abilityOf(p),col=slot==='u'?ultOf(p)[1]:bzCol(p,(ab&&ab.col)||'255,220,150'),by=p.id||1,m=slot==='u'?.9:.6,
    at=foe&&foeAlive(foe)?{x:foe.x,y:foe.y}:c&&c.x!==undefined&&c.aim!=='self'?{x:c.x,y:c.y}:{x:p.x,y:p.y},R=v=>Math.round(v),push=o=>G.fx.push(Object.assign({k:'kit',t:m,m,c:col,by},o));
  for(const [pc,r,w] of L[slot]){if(slot==='u'&&pc!=='ring'&&p.ult&&(bzUltOf(p.ult.bz)||{}).floor)continue;/* Blue Hour has flames of its own, and the pillar stood on her */const o=w==='a'?at:p;
    if(w==='e'){for(const e of p.fz>0&&slot!=='u'?[]:kitNear(p.x,p.y,slot==='u'?ULT_RADIUS*.5:220,6))push({p:pc,x:R(e.x),y:R(e.y),r})}
    else if(w==='c'){const E=p.fz>0&&slot!=='u'?[]:kitNear(p.x,p.y,r,5);if(E.length)push({p:'chain',pts:[[R(p.x),R(p.y)],...E.map(e=>[R(e.x),R(e.y)])]})}
    else if(w==='6'){for(let i=0;i<6;i++){const a=i*TAU/6;push({p:pc,x:R(p.x+Math.cos(a)*140),y:R(p.y+Math.sin(a)*140),r})}}
    else if(w==='l')push({p:pc,x:R(p.x),y:R(p.y),r,a:+(p.face||0).toFixed(2),len:400});
    else if(pc==='chain')push({p:'chain',pts:[[R(p.x),R(p.y)],[R(at.x),R(at.y)]]});
    else push({p:pc,x:R(o.x),y:R(o.y),r})}
  const re=L[slot+'r'],ro=re&&re[3]==='a'?at:p;if(re&&!(p.fz>0&&slot!=='u'&&ro.x===p.x&&ro.y===p.y))kitReact(p,re,at)}
function kitReact(p,[k,pw,r,w],at){const o=w==='a'?at:p,line=w==='l',fx=Math.cos(p.face||0),fy=Math.sin(p.face||0);
  for(const e of G.enemies.slice()){if(!foeAlive(e))continue;
    if(line){const t=clamp((e.x-p.x)*fx+(e.y-p.y)*fy,0,400);if(Math.hypot(e.x-p.x-fx*t,e.y-p.y-fy*t)>r+(e.r||14))continue}else if(Math.hypot(e.x-o.x,e.y-o.y)>r+(e.r||14))continue;
    const a=Math.atan2(e.y-o.y,e.x-o.x);
    if(k==='throw')throwFoe(e,pw);else if(k==='pull')pullFoe(e,o.x,o.y,pw);else if(k==='freeze')freezeFoe(e,CC.freeze.t*pw);else if(k==='panic')panicFoe(e,o);
    else if(k==='slow'){if(!ccFixed(e))e.slowT=Math.max(e.slowT||0,pw)}else if(k==='stun'){if(!ccFixed(e)&&e.kind!=='boss')e.stunT=Math.max(e.stunT||0,ccTime(e,pw))}
    else if(k==='push'&&!ccFixed(e)){const res=e.kind==='boss'?.15:1;e.kx=(e.kx||0)+Math.cos(a)*pw*res;e.ky=(e.ky||0)+Math.sin(a)*pw*res}}}
/* Damage numbers stack (B2): hits on one enemy within 0.25 s rise 14 px apart, at most 5 high, then roll into one total.
   They take the element's colour; crits stay gold and big. */
const EL_COL={burn:'#ffa070',shock:'#a8dcff',chill:'#c8f2ff',toxin:'#b4ec78',void:'#dcb8ff',holy:'#ffeaa8',bleed:'#ff8a8a',soak:'#88ccff'};
function dmgNum(e,d,crit,el){const y0=e.y-(e.kind==='boss'?e.ah*.7:66);if(G.t-(e.dnT??-9)>.25){e.dnN=0;e.dnS=0}e.dnT=G.t;e.dnS=(e.dnS||0)+d;
  if(e.dnN>=5){text(e.x,y0-70,Math.round(e.dnS)+'','#fff2c0',true);e.dnN=0;e.dnS=0;return}text(e.x,y0-14*(e.dnN||0),Math.round(d)+(crit?'!':''),crit?'#ffd86b':(EL_COL[el]||'#fff'),crit);e.dnN=(e.dnN||0)+1}
function stagger(e,a,power,first){if(!e||e.dead)return;e.redT=first?STAGGER.big:STAGGER.red;e.kx=(e.kx||0)+Math.cos(a)*power*(e.kind==='boss'?.15:1);e.ky=(e.ky||0)+Math.sin(a)*power*(e.kind==='boss'?.15:1);burst(e.x,e.y-4,'#d8c8a0',STAGGER.dust,90)}
const CLICK_KEEP=.25;
/* A click made while the last attack is still going is kept, so quick clicking never loses a shot. In third person up to two are kept, for as
   long as that attack takes: a fast double or triple click always gives the second and the third move. */
function keepClick(p){if(!p.pov){p.atkBuf=CLICK_KEEP;return}p.atkQ=Math.min(p.cs===2?1:2,(p.atkQ||0)+1);p.atkBuf=1.2}
function keptClicks(p,dt){if(!(p.atkBuf>0)){p.atkQ=0;return}p.atkBuf-=dt;if(p.cd.slash>0)return;p.atkQ=Math.max(0,(p.atkQ||0)-1);p.atkBuf=p.pov&&p.atkQ?1.2:0;doAttack()}
function chargeStep(p,held,dt){if(!held&&!p.chg)p.gAura=0;
  if(riding(p)){p.boost=held?1:0;p.holdT=0;p.chg=0;p.chgTier=0;return}p.boost=0;
  if(beesOn(p)||treeOn(p)){if(treeOn(p)&&held&&!(p.cd.slash>0||p.stunT>0||p.guard||p.ult||p.webT>0||p.carry))treeSwing(p);p.holdT=0;p.chg=0;p.chgTier=0;p.gAura=0;return}/* the branches swing for as long as the button is down; bees have no hands */
  if(!held)p.rwH=0;else if(p.rwH){p.chg=0;p.chgTier=0;return}/* he has just jumped on the wolf, or she has raised a friend: nothing more until the button is let go */
  if(held&&p.holdT>=.3&&!(p.stunT>0||p.guard||p.ult||p.webT>0||hellOn(p)||bowOn(p))){const w=rideReady(p);if(w){p.rwH=1;p.holdT=p.chg=p.chgTier=p.gAura=0;mountWolf(p,w);return}}
  if(held&&abilBuff(p,'lantern')&&p.holdT>=KITNUM['Soul Stealer'].lantern.raise.hold&&!(p.stunT>0||p.guard||p.ult||p.webT>0)){const q=fallenBy(p);if(q){p.rwH=1;p.holdT=p.chg=p.chgTier=p.gAura=0;soulRaise(p,q);return}}
  if(titanOn(p))keptClicks(p,dt);
  if(wolfForm(p)||shadeForm(p)||lassoOn(p)||titanOn(p)){if(held){if(!p.holdT){if(titanOn(p)&&p.cd.slash>0)keepClick(p);else doAttack()}p.holdT=(p.holdT||0)+dt;if(p.holdT>=.3){if(wolfForm(p))wolfPounce(p);else if(shadeForm(p))arrowShower(p);else if(titanOn(p))titanStomp(p);else ropeSnare(p)}}else p.holdT=0;p.chg=0;p.chgTier=0;return}
  if(holStep(p,held))return;
  if(bowOn(p)&&!(held&&perkOn(p,'BlitzMetronome'))){if(p.carry||p.stunT>0||p.guard||p.dashT>0||p.ult||p.webT>0)p.holdT=p.chg=0;else bowHold(p,held,dt);return}
  if(hellOn(p)){hellHold(p,held&&!(p.carry||p.stunT>0||p.guard||p.dashT>0||p.ult||p.webT>0),dt*perkHaste(p));return}
  if(slinger(p)&&!(p.carry||p.stunT>0||p.guard||p.dashT>0||p.ult)){if(p.pov)keptClicks(p,dt);if(held){if(!(p.cd.slash>0))doAttack();else if(p.pov&&!p.holdT)keepClick(p);p.holdT=(p.holdT||0)+dt;p.gAura=p.holdT>=GOLD.shoot?1:0}else{p.holdT=0;p.gAura=0}p.chg=0;p.chgTier=0;return}
  if(p.beam||p.lungeT>0||p.burst||p.flurry){if(!held){p.holdT=0;p.chg=0}return}
  /* the Blitz Metronome: held down, the button strikes again and again instead of charging */if(held&&perkOn(p,'BlitzMetronome')&&!(p.carry||p.stunT>0||p.guard||p.dashT>0||p.ult||p.webT>0)){p.holdT=.001;p.chg=0;p.chgTier=0;p.gAura=0;if(!(p.cd.slash>0)&&!p.mv)doAttack();return}
  if(p.carry||p.stunT>0||p.guard||p.dashT>0||p.ult){p.holdT=held?.001:0;p.chg=0;p.gAura=0;if(p.pov)p.atkBuf=0;return}
  keptClicks(p,dt);
  if(held){if(!p.holdT){if(p.cd.slash>0)keepClick(p);else doAttack()}p.holdT=(p.holdT||0)+dt;p.chg=p.holdT>CHARGE.delay?Math.min(1,(p.holdT-CHARGE.delay)/CHARGE.time):0;p.chgTier=chargeTier(p);p.gAura=p.chgTier===3&&p.holdT>=goldAt(p)?1:0;return}
  const c=p.chg||0,tier=chargeTier(p),gold=p.gAura;p.holdT=0;p.chg=0;p.chgTier=0;p.gAura=0;if(c>=CHARGE.min)releaseCharge(p,c,tier,gold)}
/* ---------- Unique quick attack: how long you hold the attack sets the charge colour ----------
   Blue (a full charge, about 1.2 s): the usual charged attack. Green (2 s): twice as strong. Red (4 s): four times.
   Green and red came 1 and 2 s sooner on the owner's request (2026-12-07: "reduce all the holding in 2 seconds less";
   blue was already near the shortest a hold can be, so it stays).
   The Chronomancer's charged attack is a time-stop fan instead, and the colour sets how long time stops. */
const CHARGE_TIER={green:2,red:4,mul:[1,1,2,4],name:['','Blue','Green','Red']};
/* Gold (owner request 2026-12-16): keep holding past red and the aura turns gold. Shooters and casters at 8 s: 15% more damage, and an
   enemy the gold attack leaves alive is stunned for 2 s one time in ten (lock). Melee at 6 s: 10% more, and you dash 5 m (200 units)
   towards the aim as you let go. The same request made red 25% stronger for melee. The Gunslinger has no charge: after 8 s of steady
   held fire his blasts turn gold and do double damage. p.gAura is only a flag, so the four-step tables of each character stay as they are. */
const GOLD={shoot:8,melee:6,mulShoot:1.15,mulMelee:1.1,redMelee:1.25,lock:.1,lockT:2,dash:200,dashV:900,slinger:2,keep:.8};
/* the Cyber Priest throws pages of light (owner 2026-12-26): with his own medkit in hand he fights from afar, as a caster does. armOf: how somebody fights with what they hold */
const pageUser=p=>!!p&&p.char==='Cyber Priest'&&p.weapon==='medkit',armOf=p=>pageUser(p)?'spell':(WEAPONS[p.weapon]||{}).m;
const rangedArm=p=>!!kitOf(p)||['shoot','spell'].includes(armOf(p));
/* The magic staff (owner request 2026-12-16): its own kind of attack, not a blow and not a bolt from the hand. A tap sends a magic current
   from the staff's head (fx 'current', fast, a chance in stun to stun for stunT); holding gives the beam as before; gold comes at 6 s
   and calls a burning blast (nova) on the spot under the crosshair, within range, 10% stronger than red, that sets enemies ablaze and
   leaves the ground burning. tip: how much higher than the hand the current leaves (the staff's head). */
const STAFF={stun:.12,stunT:.6,sp:720,gold:6,mul:1.1,r:140,range:480,povRange:1250,nova:2.8,burn:.3,burnT:3,tip:24};
const staffUser=p=>!!p&&p.weapon==='staff'&&!kitOf(p);
const goldAt=p=>staffUser(p)?STAFF.gold:rangedArm(p)?GOLD.shoot:GOLD.melee;
const chargeTier=p=>!(p.chg>=1)?0:(p.holdT||0)>=CHARGE_TIER.red?3:(p.holdT||0)>=CHARGE_TIER.green?2:1;
/* ---------- Chronomancer ----------
   Basic shots rewind the enemy two steps (back where it was a moment ago). The charged attack is a fan of stopped
   time near you: enemies hit freeze for 1, 2 or 3 seconds (blue, green, red) and take +50% from you while frozen.
   Time Field (ability) freezes everything in a wide area around you for 6 seconds, and for that time you and your
   party deal 50% more damage and move and attack twice as fast. Against bosses, freezes and the buff are halved. */
const CHRONO=(K=>({step:.1,keep:8,back:5,bossBack:2,fanR:190,fanArc:1.05,stop:[0,...K.held],bonus:.5*K.heldDmg,field:{r:K.r,stop:K.t,buff:K.boost,dmg:.5*K.dmg,haste:.5*K.speed}}))(KITNUM.Chronomancer);
function timeStop(e,sec,by){const s=e.kind==='boss'?sec/2:sec;e.frozenT=Math.max(e.frozenT||0,s);e.tsBy=by;e.wind=0;e.castT=0}
function chronoTrack(e,dt){e.histT=(e.histT||0)+dt;if(e.histT<CHRONO.step)return;e.histT=0;(e.hist||(e.hist=[])).push({x:e.x,y:e.y});if(e.hist.length>CHRONO.keep)e.hist.shift()}
function chronoRewind(e){const h=e.hist;if(!h||!h.length)return;const back=e.kind==='boss'?CHRONO.bossBack:CHRONO.back,t=h[Math.max(0,h.length-1-back)];if(!t||blocked(t.x,t.y,(e.r||14)*.6))return;
  G.fx.push({k:'rewind',x0:e.x,y0:e.y,x1:t.x,y1:t.y,t:.45,m:.45});e.x=t.x;e.y=t.y;h.length=Math.max(0,h.length-1-back)}
function timeFan(p,tier,k){const a=p.face,dmg=basicHit(p)*k*.6;let hit=0;
  for(const e of G.enemies.slice()){if(!foeAlive(e))continue;const d=dist(e,p),da=Math.abs(((Math.atan2(e.y-p.y,e.x-p.x)-a+Math.PI*3)%TAU)-Math.PI);if(d>CHRONO.fanR+(e.r||14)||da>CHRONO.fanArc)continue;
    hitEnemy(e,dmg,a,0,true);if(!e.dead){timeStop(e,CHRONO.stop[tier],p.id||1);hit++}}
  G.fx.push({k:'timefan',x:p.x,y:p.y,a,r:CHRONO.fanR,arc:CHRONO.fanArc,tier,t:.5,m:.5});sfx('boom');if(hit)text(p.x,p.y-80,'Time stop '+CHRONO.stop[tier]+'s','#9ff0ff',true)}
const timeDmg=p=>p&&p.timeBuffT>0?1+CHRONO.field.dmg*(p.timeBuffK||1):1,timeHaste=p=>p&&p.timeBuffT>0?1+CHRONO.field.haste*(p.timeBuffK||1):1;
/* ---------- Signature kits: Firefighter, Voidwalker, Shadow Monarch, Void Empress ----------
   "+1" on a basic attack, an ability or a speed is +50%. The quick attack colours (blue, green, red) multiply the charged attack.
   Life steal: each +1 returns 10% of the damage dealt as life.
   Firefighter: the axe hits +2. Fire Truck (ability): ride a fire truck for 8 s, +3 speed; ramming hits +4, holding attack boosts (+6).
   Voidwalker and Void Empress: basic shots open a small void that pushes enemies back. The charged attack opens a void
   area at your aim; red also scares (stuns) for 1 s (Empress 2 s). Void Field (the Empress's ability) traps every enemy in a wide
   area for 5 s while small voids strike them from all sides, one strike per player level (3 to 12). The Voidwalker has Two Doors (step 5).
   Shadow Monarch: sword hits steal life. Vampire Form (ability): 8 s of flight with +3 attack, attack speed, life steal and speed (KITNUM). No ability takes anyone past +5 speed, running included (ABIL_TOP). */
const SIG={
 Firefighter:{hit:2,tier:[1,4,6,10],truck:{speed:3,ram:4,boost:6,boostSpeed:1.3,r:44,gap:.45}},
 Voidwalker:{hit:1,push:55,tier:[1,1,2,3],scare:[0,0,0,1],area:105},
 'Shadow Monarch':{steal:1,tier:[1,1,2,5],stealT:[1,1,2,4],bat:KITNUM['Shadow Monarch']},
 'Void Empress':{hit:2,push:80,tier:[1,2,4,5],scare:[0,0,0,2],area:125,field:{hold:5,hit:3}},
 Pyromancer:{hit:1,tier:[1,2,3,5],blaze:{t:3,tick:.5,k:.1},wave:{r:210,arc:.6,mul:2.2},wall:{n:3,r:58,t:3,dps:.3},pillar:{range:360,r:105,mul:2.6,stun:.8},
   meteor:{base:6,max:12,gap:.3,fall:.55,blast:85,k:.15,ground:{r:60,t:2.5,dps:.04}}},
 Guardian:{hit:1,tier:[1,1.5,2.5,4],taunt:1.5},
 Vigilante:{hit:1,kb:260,arc:1.9,tier:[1,2,4,7],range:[0,1,2,4],lasso:{dur:6,boss:2,haste:3,range:420,snare:2,snareR:200}},
 Inventor:{hit:1,slow:1.5,tier:[1,2,4,5],tierKb:[0,240,300,0],tierSlow:[0,2,3.5,4],ally:{dur:10,boost:1,char:'Cyborg'}},
 Detective:{hit:1,kb:200,tier:[1,3,4,7],chargeKb:300,roll:150,wolf:(K=>({dmg:K.dmg,haste:K.haste,steal:K.steal,speed:K.speed,pounce:K.pounce.dmg,stun:K.pounce.stun,range:K.pounce.far,cd:K.pounce.every,reach:80}))(KITNUM.Detective)},
 Ranger:{hit:1,kb:200,tier:[1,3,4,7],chargeKb:300,emp:{t:4,k:4},shade:{haste:5,speed:3,shower:10,r:150,cd:1}},
 'Soul Forger':(K=>({hit:K.hit,tier:[1,...K.held],splash:{r:70,k:.35}}))(KITNUM['Soul Forger']),
 Sage:{hit:1,tier:[1,3,4,6]},
 Patriot:(K=>({hit:K.hit,kb:200,tier:[1,...K.held]}))(KITNUM.Patriot),Necromancer:(K=>({hit:K.hit,tier:[1,...K.held]}))(KITNUM.Necromancer),
 'Mecha Tyrant':(K=>({hit:K.hit,tier:[1,...K.held]}))(KITNUM['Mecha Tyrant']),Cyborg:(K=>({hit:K.hit,tier:[1,...K.held]}))(KITNUM.Cyborg),
 Exorcist:(K=>({hit:K.hit,tier:[1,...K.held]}))(KITNUM.Exorcist),'Plague Doctor':(K=>({hit:K.hit,tier:[1,...K.held]}))(KITNUM['Plague Doctor']),
 'Ash Shaman':(K=>({hit:K.hit,tier:[1,...K.held]}))(KITNUM['Ash Shaman']),'Cyber Priest':(K=>({hit:K.hit,tier:[1,...K.held]}))(KITNUM['Cyber Priest']),
 Illusionist:(K=>({hit:K.hit,tier:[1,...K.held]}))(KITNUM.Illusionist),'Deep Siren':(K=>({hit:K.hit,tier:[1,...K.held]}))(KITNUM['Deep Siren']),'Toxin Alchemist':(K=>({hit:K.hit,tier:[1,...K.held]}))(KITNUM['Toxin Alchemist']),
 Puppeteer:(K=>({hit:K.hit,tier:[1,...K.held]}))(KITNUM.Puppeteer),'Mad Scientist':(K=>({hit:K.hit,tier:[1,...K.held]}))(KITNUM['Mad Scientist']),
 'Gravity Mage':(K=>({hit:K.hit,tier:[1,...K.held]}))(KITNUM['Gravity Mage']),'Gravity Weaver':(K=>({hit:K.hit,tier:[1,...K.held]}))(KITNUM['Gravity Weaver']),
 'Ice Archmage':(K=>({hit:K.hit,tier:[1,...K.held]}))(KITNUM['Ice Archmage']),'Demon Knight':(K=>({hit:K.hit,tier:[1,...K.held]}))(KITNUM['Demon Knight']),
 Prodigy:(K=>({hit:K.hit,tier:[1,...K.held]}))(KITNUM.Prodigy),'Blood Reaper':(K=>({hit:K.hit,tier:[1,...K.held]}))(KITNUM['Blood Reaper']),
 'Chrono Thief':(K=>({hit:K.hit,tier:[1,...K.held]}))(KITNUM['Chrono Thief']),'Soul Stealer':(K=>({hit:K.hit,tier:[1,...K.held]}))(KITNUM['Soul Stealer']),
 Druid:(K=>({hit:K.hit,tier:[1,...K.held]}))(KITNUM.Druid),'Swarm Queen':(K=>({hit:K.hit,tier:[1,...K.held]}))(KITNUM['Swarm Queen']),Phantom:(K=>({hit:K.hit,tier:[1,...K.held]}))(KITNUM.Phantom)
};
/* ---------- Detective and Ranger ----------
   Both: basic shots hit +1 and push back. Keep firing for 2 seconds and attack speed goes +2 until you stop (a pause of
   0.6 s). Quick attack ×3, ×4, ×7 (blue, green, red) with a heavy push; on red the Detective rolls aside, and the
   Ranger's basic shots are empowered (+4) for the next 4 seconds.
   Detective, Wolf Form (8 s): an upright werewolf with +3 attack, attack speed, life steal and speed (KITNUM); it claws instead of
   shooting, and holding attack pounces on the nearest enemy (+2, stuns). Ranger, Vanish (3 s): invisible, +5 attack
   speed, +3 speed; holding attack calls an arrow shower (+10) on the aimed area. */
const STREAK={t:2,gap:.6,haste:2};
/* ---------- Mirror Jester (owner request 2026-12-23) ----------
   Everything she does hits +2 (JESTER.hit, in dmgMul). Holding attack: Broken Mirror, a fan of mirror shards (n for blue, green and red) that
   fly out, turn at the end of their way or at a wall, and come back to her, cutting on both ways.
   Mirror Copy (her Ability): the first press copies the Ability of the player nearest her aim (friend or opponent, or an enemy villain) within
   range. It is hers for one use (p.cop) and works as its owner's does, with its cooldown; unused, it is gone after keep seconds without a
   cooldown. With nobody to copy she leaves her own mirror image, as before. */
const JESTER={hit:2,range:700,keep:20,shard:{n:[0,3,5,7],spread:[0,.42,.7,1],sp:560,life:.5,back:1.3,mul:.8,r:7,kb:110,col:'255,118,193'}};
const isJester=p=>!!p&&p.char==='Mirror Jester';
function brokenMirror(p,t,k){const S=JESTER.shard,n=S.n[t],a=p.face,dmg=basicHit(p)*S.mul*k,ar=p.arrow&&p.arrow.t>0?p.arrow.k:undefined;for(let i=0;i<n;i++){const b=a-S.spread[t]/2+S.spread[t]*i/(n-1);
    G.shots.push({x:p.x+Math.cos(b)*20,y:p.y-24+Math.sin(b)*20,vx:Math.cos(b)*S.sp,vy:Math.sin(b)*S.sp,r:S.r,from:'p',life:S.life,dmg,small:true,kb:S.kb,stag:1,pierce:99,mir:1,fx:'shard',hs:p.char,col:bzCol(p,S.col),a:b,tier:t,ar,pid:p.id||1})}
  p.atkT=p.atkDur=.25;text(p.x,p.y-92,'BROKEN MIRROR',bzHex(p,'#ff9ad4'),true);G.fx.push({k:'kit',p:'ice',x:Math.round(p.x),y:Math.round(p.y),r:34,t:.35,m:.35,c:bzCol(p,S.col)});shake(1+t);sfx('slash');sfx('bolt')}
/* a shard at the end of its way turns back as a new one, toward where she stands now. So does the Mecha Tyrant's fist (bk: how fast, bd: how hard on the way back) */
function mirrorBack(s){const S=JESTER.shard,o=G.players.find(q=>(q.id||1)===s.pid);if(!o||o.deadT>0||o.respawnT>0)return;const x=s.x,y=s.y,L=Math.hypot(o.x-x,o.y-24-y),a=Math.atan2(o.y-24-y,o.x-x),sp=s.bk||S.sp*S.back;if(L<20)return;
  G.shots.push(Object.assign({},s,{id:undefined,dmg:s.bd||s.dmg,x,y,vx:Math.cos(a)*sp,vy:Math.sin(a)*sp,a,life:L/sp,mir:2,pierce:99,hitTargets:null,kb:s.bkb===undefined?s.kb:s.bkb}))}
/* whom she can copy: [name of the character, who it is], nearest to where she aims. Another jester lends what she has copied, never her own trick */
function copyFrom(p){const m=abilAim(p),L=[],see=(o,n)=>{if(n&&ABILITIES[n]&&n!=='Mirror Jester'&&dist(o,p)<=JESTER.range)L.push([n,o,Math.hypot(o.x-m.x,o.y-m.y)])};
  for(const q of G.players)if(q!==p&&!q.summon&&!(q.deadT>0||q.respawnT>0))see(q,q.cop||q.char);
  for(const e of G.enemies)if(foeAlive(e)&&!concealed(e,p)&&!(e.pl&&e.pl.summon)){if(e.pl)see(e,e.pl.cop||e.pl.char);else if(e.vill)see(e,e.name)}
  return L.sort((a,b)=>a[2]-b[2])[0]||null}
function takeCopy(p){const got=copyFrom(p);if(!got)return false;const [n,o]=got,ab=ABILITIES[n];p.cop=n;p.copT=JESTER.keep;bzCount(p);text(p.x,p.y-92,'COPIED: '+ab.n.toUpperCase(),bzHex(p,'#ff9ad4'),true);text(o.x,o.y-88,'Copied',bzHex(p,'#ffd0ea'));
  G.fx.push({k:'kit',p:'chain',pts:[[Math.round(o.x),Math.round(o.y)],[Math.round(p.x),Math.round(p.y)]],t:.6,m:.6,c:ab.col},{k:'kit',p:'ice',x:Math.round(p.x),y:Math.round(p.y),r:40,t:.6,m:.6,c:bzCol(p,JESTER.shard.col)});
  if(!p.ai)addLog('You copied '+ab.n+'. Press the Ability key again to use it.');sfx('lock');return true}
/* the copy goes once it has been used (its cooldown runs and nothing of it is still held), or when it was kept too long */
function copyStep(p,dt){if(!p.cop||p.abil||p.abilCast||p.aq)return;if((p.abilT||0)>0){p.cop=null;return}p.copT-=dt;if(!(p.copT>0)){p.cop=null;text(p.x,p.y-80,'The copy faded','#d8b0c8')}}
/* Every hero whose own weapon shoots (Detective, Ranger, Inventor, Falcon EX) gets the same basic attack:
   +1 damage, a push back, and Rapid fire (+2 attack speed after 2 seconds of steady fire). */
const GUN_BASIC={hit:1,kb:200};
/* ---------- Gunslinger (replaces the Shadow, owner request 2026-12-01) ----------
   Basic attack: hold attack to keep firing the sawed-off shotgun in a combo of three blasts, ×2, ×2 and ×3 of a basic hit,
   then the combo starts again (it also starts again after a pause of SLINGER.reset). Each blast is SLINGER.pellets pellets
   in a short fan; the gun hero push back and Rapid fire apply as for the Detective. He has no charged attack: holding is the
   combo. Dual Guns (ability, 8 s): a second shotgun, +3 speed, and both guns fire at once, turning round him by SLINGER.spin
   each blast so the shots circle all the way round; a purple aura. The finisher, Bullet Storm, rings him with shots. */
const SLINGER={combo:[2,2,3],reset:.9,pellets:3,spread:.22,sp:640,life:.38,r:4,kb:200,speed:3,spin:.7,storm:{n:18,mul:.3},
 /* held (owner request 2026-12-16: "not like machine gun... continuous stack of bullets, short range but highly damage"): slower, heavier
    blasts of a tight stack of pellets that stop what they hit, every cd seconds, mul times a combo blast; gold after 8 s doubles them */
 held:{cd:.6,pellets:7,spread:.3,life:.28,mul:1.6,kb:300}};
const slinger=p=>!!p&&p.char==='Gunslinger'&&ownWeapon(p,p.weapon),dualOn=p=>abilBuff(p,'dual');
function slingerBlast(p,a,dmg,i){const up=upgradeLevel(p,p.weapon),C=SLINGER,H=slingerHeld(p)?C.held:null,n=H?H.pellets:C.pellets,sw=H?H.spread:C.spread,fx=Math.cos(a),fy=Math.sin(a);for(let k=0;k<n;k++){const b=a+(n>1?-sw/2+sw*k/(n-1):0),sp=C.sp*rnd(.92,1.08);
  G.shots.push({x:p.x+fx*24,y:p.y-24+fy*24,vx:Math.cos(b)*sp,vy:Math.sin(b)*sp,r:C.r,from:'p',life:H?H.life*rnd(.9,1.1):C.life,dmg:dmg/n,fx:'pellet',col:p.gAura?'255,208,64':dualOn(p)?'200,150,255':'255,214,140',a:b,kb:H?H.kb:C.kb,small:true,stag:H?1:0,tier:up||(i===2?3:0),lv:up})}
  muzzle(p.x+fx*30,p.y-24+fy*30,a,'pellet')}
/* one combo step: the blast (two at once in Dual Guns, circling) and the next step */
const slingerHeld=p=>(p.holdT||0)>CHARGE.delay;
function slingerShot(p,base){const C=SLINGER,H=slingerHeld(p);if(G.t-(p.gsT||-9)>C.reset)p.gsI=0;const i=p.gsI||0;if(p.pov)p.cs=i;const dmg=base*C.combo[i]*(H?C.held.mul*(p.gAura?GOLD.slinger:1):1);if(H)p.cd.slash=Math.max(p.cd.slash,C.held.cd);p.gsI=(i+1)%C.combo.length;p.gsT=G.t;
  if(dualOn(p)){p.spin=((p.spin||0)+C.spin)%TAU;const a=p.face+p.spin;slingerBlast(p,a,dmg,i);slingerBlast(p,a+Math.PI,dmg,i)}else slingerBlast(p,p.face,dmg,i);
  if(i===2){text(p.x,p.y-80,'×'+C.combo[2],'#e0c8ff');shake(2)}cue(p,i===2?'release':'attack',i===2?'boom':'shot')}
const gunHero=p=>!!p&&!!ROSTER.hero[p.char]&&WEAPONS[weaponOf(p.char)].m==='shoot';
const streakUser=p=>gunHero(p)||(!!p&&(p.char==='Vigilante'||p.char==='Sage'||p.char==='Mad Scientist'||p.char==='Chrono Thief'));
/* ---------- Vigilante and Inventor ----------
   Vigilante: a wide hook sweep, +1 with push back, and Rapid fire after 2 s of steady attacks. Quick attack ×2, ×4, ×7 with
   +1, +2, +4 reach. Lasso (6 s): ties up the nearest enemy and gives +3 attack speed while it is tied; holding attack ropes
   every enemy in an area for 2 s. Inventor: ray gun shots hit +1 and slow (no push), with Rapid fire. Quick attack: blue ×2
   and green ×4 bolts that push back and slow harder; red is a green-blue ray beam (×5) through every enemy in a line,
   slowing them. Ability: a Cyborg ally fights beside him for 10 s with +1 on all his stats and uses its own ability. */
const lassoOn=p=>abilBuff(p,'lasso'),LASSO=new WeakMap();
const lassoHaste=p=>{if(!lassoOn(p))return 1;const e=LASSO.get(p);return e&&foeAlive(e)&&e.tiedT>0?plus(SIG.Vigilante.lasso.haste):1};
function tie(e,sec){e.tiedT=Math.max(e.tiedT||0,e.kind==='boss'?Math.min(sec,SIG.Vigilante.lasso.boss):sec);e.wind=0;e.castT=0}
function vigSweep(p,tier,k){const S=SIG.Vigilante,t=Math.max(1,tier||1),W=WEAPONS[weaponOf(p.char)],R=(W.reach||64)*plus(S.range[t]),dmg=basicHit(p)*2.2*k,kb=[0,220,260,340][t];
  for(const e of G.enemies.slice())if(foeAlive(e)&&dist(e,p)<=R+(e.r||14)&&angGap(Math.atan2(e.y-p.y,e.x-p.x),p.face)<=1.3)hitEnemy(e,dmg,Math.atan2(e.y-p.y,e.x-p.x),kb,true);
  G.fx.push({k:'hooksweep',x:p.x,y:p.y,a:p.face,r:R,t:.45,m:.45,tier:t});p.atkT=.25;p.atkDur=.25;text(p.x,p.y-90,['','HOOK SWEEP','WIDE SWEEP','GRAPPLE STORM'][t],'#cfd8ff',true);sfx('slash');shake(1+t)}
function lassoArm(p){const S=SIG.Vigilante.lasso;let best=null,bd=S.range;for(const e of G.enemies){if(!foeAlive(e))continue;const d=dist(e,p);if(d<bd){bd=d;best=e}}p.snared=0;
  if(!best){text(p.x,p.y-80,'Nothing to lasso','#ffb080');return}LASSO.set(p,best);tie(best,S.dur);if(best.kind!=='boss'&&!best.vill)stepMove(best,Math.atan2(p.y-best.y,p.x-best.x),Math.max(0,dist(best,p)-50));
  G.fx.push({k:'rope',x0:p.x,y0:p.y,x1:best.x,y1:best.y,t:.4,m:.4});text(best.x,best.y-90,'TIED UP','#cfd8ff',true);sfx('lock')}
function ropeSnare(p){const S=SIG.Vigilante.lasso;if(p.snared)return;p.snared=1;const to=clampRange(p,abilAim(p),360);let n=0;
  for(const e of G.enemies)if(foeAlive(e)&&Math.hypot(e.x-to.x,e.y-to.y)<S.snareR+(e.r||14)){tie(e,S.snare);n++}G.fx.push({k:'snare',x:to.x,y:to.y,r:S.snareR,t:.8,m:.8});text(to.x,to.y-80,n?'ROPED':'Missed','#cfd8ff',true);sfx('slash')}
function rayBeam(p,k){const a=p.face,S=SIG.Inventor;for(const e of onLine(p.x,p.y,a,700,32)){hitEnemy(e,basicHit(p)*2.4*k,a,80,true);if(!e.dead)e.slowT=Math.max(e.slowT||0,S.tierSlow[3])}
  G.fx.push({k:'raybeam',x:p.x,y:p.y,a,len:700,t:.6,m:.6});text(p.x,p.y-92,'RAY BEAM','#7fffe0',true);shake(4);sfx('boom')}
function invCharge(p,tier,k){const S=SIG.Inventor,t=Math.max(1,tier||1);if(t>=3){rayBeam(p,k);return}const n0=G.shots.length;chargedShot(p,k);
  for(let i=n0;i<G.shots.length;i++){const s=G.shots[i];if(s.from==='p'){s.kb=Math.max(s.kb||0,S.tierKb[t]);s.slowS=S.tierSlow[t];s.stag=1}}}
/* the Cyborg ally: a summoned teammate run by the AI, following its Inventor, with +1 on all his stats */
let summonSeq=1e6;// far above the numbers the server gives its players
function summonAlly(p){const S=SIG.Inventor.ally;G.players=G.players.filter(q=>!(q.summon&&q.owner===(p.id||1)));const q=freshPlayer(S.char);q.id=summonSeq++;q.ai=1;q.summon=1;q.owner=p.id||1;q.summonT=G.pvp?VERSUS.ally:S.dur;q.pname=label(S.char)+' (ally)';
  q.stats=STATS[S.char];q.lvl=p.lvl||1;q.input={s:0,x:0,y:0,ax:0,ay:0,l:false,r:false,sp:false};q.actions=[];achievementInit(q,false);q.boostOf=p.s;const was=G.p;G.p=q;recalc();fillUp(q);G.p=was;
  const at=below(p),o=freeSpot(at.x+40,at.y+10,q.r||13);q.x=o.x;q.y=o.y;G.players.push(q);G.fx.push({k:'ring',x:q.x,y:q.y,r:10,to:90,t:.5,m:.5,c:'#7fffe0'});text(q.x,q.y-90,'CYBORG ONLINE','#7fffe0',true);sfx('boom')}
function summonTick(dt){if(!G.players.some(q=>q.summon))return;G.players=G.players.filter(q=>{if(!q.summon)return true;q.summonT-=dt;const own=G.players.find(o=>(o.id||1)===q.owner);
  if(q.summonT>0&&q.hp>0&&!(q.deadT>0)&&own&&!(own.respawnT>0)&&!(q.pet&&own.deadT>0))return true;if(q.pet)wolfGone(q,own);else G.fx.push({k:'ring',x:q.x,y:q.y,r:10,to:70,t:.4,m:.4,c:'#7fffe0'});return false})}
/* ---------- Beastmaster (owner request 2026-12-07) ----------
   Spear: his quick attack is a straight thrust, narrower than a swing and reaching further (thrust). Holding it: a flurry of
   quick spear thrusts fanned out in front, more of them and wider for each colour (flurry.n, flurry.spread).
   Spirit Wolf (his Ability): a ghostly blue wolf, an AI summon with pet 'wolf', fights beside him for KITNUM.Beastmaster.t seconds. It
   has twice his life and +5 attack, charges straight at enemies and bites the strong ones (bosses, villains, strong minions,
   elites). While it is out he is +2 faster. The first time he holds attack he jumps on its back (ride, 2026-12-26): faster still, and
   it bites whoever is near. The cooldown starts with the call. There is no second press. */
const BEAST={thrust:{reach:1.35,arc:.42,kb:190},
  flurry:{n:[0,...KITNUM.Beastmaster.flurry],spread:[0,.42,.7,1],gap:.06,reach:118,w:16,mul:1.1,tierK:[0,1,1.25,1.5],kb:150,col:['','120,190,255','120,240,140','255,90,80']},
  wolf:{hp:2,dmg:5,speed:KITNUM.Beastmaster.speed,run:1.3,base:.3,bite:1.6,charge:2.8,chargeT:.34,chargeCd:1.4,chargeFar:340,biteCd:.75,stun:.3,reach:28,seek:560,leash:640,rise:1.2,col:'130,210,255'}};
const beastSpear=p=>p.char==='Beastmaster'&&p.weapon==='spear'&&ownWeapon(p,'spear');
const petOf=p=>{const id=p&&(p.id||1);return G.players.find(q=>q.pet&&q.owner===id&&q.hp>0)||null};
const wolfBites=e=>e.kind==='boss'||!!e.vill||e.mob==='strong'||!!e.elite||(e.kind==='rival'&&!e.mob);
/* one straight spear thrust from p along a: every enemy near the line within reach is hit once */
function spearLine(p,a,reach,w,dmg,kb,col){const x1=p.x+Math.cos(a)*reach,y1=p.y+Math.sin(a)*reach;let n=0;
  for(const e of G.enemies.slice()){if(p.fz>0||!foeAlive(e)||e.buried)continue;if(segDist(e,p.x,p.y,x1,y1)>w+(e.r||14))continue;if(Math.cos(Math.atan2(e.y-p.y,e.x-p.x)-a)<0&&dist(e,p)>e.r+p.r)continue;hitEnemy(e,dmg,a,kb);n++}
  G.fx.push({k:'thrust',x:p.x,y:p.y,a:+a.toFixed(3),len:Math.round(reach),t:.2,m:.2,c:col});return n}
function spearFlurry(p,t,pw){const F=BEAST.flurry,n=F.n[t],mid=(n-1)/2,order=[];for(let i=0;i<n;i++)order.push(Math.round(mid+(i%2?1:-1)*Math.ceil(i/2)));
  p.flurry={n,i:0,t:0,a:+p.face.toFixed(3),s:F.spread[t],k:+(pw*F.tierK[t]).toFixed(2),tier:t,order};text(p.x,p.y-92,'SPEAR FLURRY','#'+['','8fd0ff','9ff0a8','ff9a8a'][t],true);sfx('dash');shake(1+t)}
function flurryStep(p,dt){const F=BEAST.flurry,b=p.flurry;b.t-=dt;
  while(b.t<=0&&b.i<b.n){const j=b.order[b.i],off=b.n>1?-b.s+2*b.s*j/(b.n-1):0,a=b.a+off;p.face=b.a;p.atkT=.12;p.atkDur=.12;p.swing=.12;p.swingA=a;p.swingR=F.reach;p.swingArc=.18;
    spearLine(p,a,F.reach,F.w,basicHit(p)*F.mul*b.k,F.kb,F.col[b.tier]);sfx('slash');b.t+=F.gap;b.i++}
  if(b.i>=b.n)p.flurry=null}
/* Spirit Wolf: called with the Ability key; it rises from blue fire over BEAST.wolf.rise seconds, howling */
function callWolf(p){const W=BEAST.wolf,id=p.id||1;G.players=G.players.filter(q=>!(q.pet&&q.owner===id));const q=freshPlayer('Beastmaster');
  Object.assign(q,{id:summonSeq++,ai:1,summon:1,pet:'wolf',owner:id,summonT:KITNUM.Beastmaster.t,pname:'Spirit wolf',lvl:p.lvl||1,weapon:'fists',weapons:['fists'],input:{s:0,x:0,y:0,ax:0,ay:0,l:false,r:false,sp:false},actions:[],rise:W.rise,face:p.face,moveA:p.face,petCd:0,biteT:0,bite:0});
  q.stats=STATS.Beastmaster;achievementInit(q,false);q.boostOf=p.s;const was=G.p;G.p=q;recalc();fillUp(q);G.p=was;
  const at=below(p),o=freeSpot(at.x+Math.cos(p.face)*46,at.y+Math.sin(p.face)*46,q.r||13);q.x=+o.x.toFixed(1);q.y=+o.y.toFixed(1);G.players.push(q);
  G.fx.push({k:'wolfcall',x:q.x,y:q.y,t:W.rise,m:W.rise});text(q.x,q.y-96,'SPIRIT WOLF','#9fe0ff',true);sfx('wolf_howl');cue(p,'ability');shake(2)}
function wolfGone(q,own){G.fx.push({k:'ring',x:q.x,y:q.y,r:10,to:80,t:.5,m:.5,c:'#8fd8ff'});glowP(q.x,q.y-16,BEAST.wolf.col,14,120,.7,3);if(own&&!own.ai&&own===G.p)addLog('Your spirit wolf is gone.')}
/* at the end of a stage every wolf goes */
function wolvesLeave(){G.players=G.players.filter(q=>!q.pet)}
/* ---- Riding it (owner 2026-12-26, step 2): p.rw 1 while he sits on it, p.rwT the seconds left, rd on a wolf that has carried him once ---- */
const rideReady=p=>{if(p.rw>0||p.fz>0||p.cl||p.carry||p.rideWith||p.dashT>0||p.jumpT>0||airborne(p)||p.abil||p.abilCast)return null;const w=petOf(p);return w&&w.pet==='wolf'&&!(w.rise>0)&&!w.rd?w:null};
/* the wolf under him: where he is and as he goes */
function rideSeat(p,w){w.x=p.x;w.y=+(p.y-.6).toFixed(1);w.moving=p.moving;w.sprint=p.sprint;w.lungeT=0;const a=p.moving&&p.moveA!==undefined?p.moveA:p.face;w.moveA=+a.toFixed(3);if(!(w.atkT>0))w.face=w.moveA}
function mountWolf(p,w){const K=KITNUM.Beastmaster.ride;w.rd=1;p.rw=1;p.rwT=K.t;p.rwB=.2;p.lungeT=0;G.fx.push({k:'pounce',x0:w.x,y0:w.y,x1:p.x,y1:p.y,t:.3,m:.3},{k:'ring',x:p.x,y:p.y,r:10,to:70,t:.4,m:.4,c:'#8fd8ff'});rideSeat(p,w);text(p.x,p.y-112,'WOLF RIDE','#9fe0ff',true);sfx('wolf_howl')}
function wolfOff(p){const w=petOf(p);p.rw=0;p.rwT=0;if(!w)return;const f=freeSpot(p.x+Math.cos((p.face||0)+1.6)*36,p.y+Math.sin((p.face||0)+1.6)*36,w.r||13);w.x=+f.x.toFixed(1);w.y=+f.y.toFixed(1);w.bite=0;w.biteT=w.petCd=.3}
function rideStep(p,dt){const K=KITNUM.Beastmaster.ride,w=petOf(p);if(!w||p.deadT>0||p.respawnT>0||p.fz>0||p.cl||p.rideWith||p.carry||(p.rwT-=dt)<=0){wolfOff(p);return}
  w.inv=.3;w.stunT=0;rideSeat(p,w);w.walk=+((w.walk||0)+(p.moving?dt*p.s.speed/9:0)).toFixed(2);if((p.rwB-=dt)>0)return;
  let foe=null,bd=K.reach;for(const e of G.enemies){if(!foeAlive(e)||e.buried)continue;const d=dist(e,p)-(e.r||14);if(d<bd){bd=d;foe=e}}if(!foe)return;
  const a=Math.atan2(foe.y-p.y,foe.x-p.x);p.rwB=K.every;w.face=+a.toFixed(3);w.atkT=w.atkDur=.3;w.bite=1;hitEnemy(foe,basicHit(p)*plus(K.bite),a,60,true);G.fx.push({k:'wolfbite',x:foe.x,y:foe.y,a:+a.toFixed(2),t:.3,m:.3});sfx('wolf_bite')}
function wolfHit(q,e,bite){const W=BEAST.wolf,a=Math.atan2(e.y-q.y,e.x-q.x),d=basicHit(q)*plus(W.dmg)*W.base*(bite?W.bite:1);q.face=a;q.atkT=.3;q.atkDur=.3;q.bite=bite?1:0;
  hitEnemy(e,d,a,bite?60:240,!bite);if(bite&&!e.dead&&e.kind!=='boss')e.stunT=Math.max(e.stunT||0,W.stun);
  G.fx.push(bite?{k:'wolfbite',x:e.x,y:e.y,a:+a.toFixed(2),t:.3,m:.3}:{k:'ram',x:e.x,y:e.y,a,t:.3,m:.3});sfx('wolf_bite')}
/* the wolf's own mind (instead of aiTurn): charge the nearest enemy near its master, bite it if it is strong, else follow */
function petTurn(q,dt){const W=BEAST.wolf,own=below(G.players.find(o=>(o.id||1)===q.owner));G.p=q;
  for(const k of ['inv','hitT','atkT','stunT','webT','lungeT','biteT','petCd'])if(q[k]>0)q[k]=Math.max(0,q[k]-dt);if(!(q.atkT>0))q.bite=0;if(q.rd&&own&&own.rw>0){rideSeat(own,q);return}
  q.moving=false;q.sprint=false;if(q.rise>0){q.rise=Math.max(0,+(q.rise-dt).toFixed(3));q.inv=Math.max(q.inv||0,.15);return}if(!own||q.stunT>0)return;
  const ahead=a=>blocked(q.x+Math.cos(a)*22,q.y+Math.sin(a)*22,q.r||13),side=q.id%2?1:-1;// it steps round trees and walls like the AI allies do
  const go=(a,sp)=>{if(ahead(a)){const b=[a+side*Math.PI/2,a-side*Math.PI/2].find(b=>!ahead(b));if(b!==undefined)a=b}move(q,Math.cos(a)*sp*dt,Math.sin(a)*sp*dt);q.moving=true;q.moveA=+a.toFixed(3);q.walk=+((q.walk||0)+dt*sp/18).toFixed(2)};
  if(q.lungeT>0&&ahead(q.lungeA))q.lungeT=0;// a charge stops at a wall
  if(q.lungeT>0){const e=q.petFoe;go(q.lungeA,q.s.speed*W.charge);q.sprint=true;q.face=q.lungeA;if(foeAlive(e)&&dist(e,q)<W.reach+(e.r||14)+6){q.lungeT=0;wolfHit(q,e,false)}}
  else{if(dist(q,own)>W.leash){const f=freeSpot(own.x-30,own.y+20,q.r||13);q.x=f.x;q.y=f.y;G.fx.push({k:'ring',x:q.x,y:q.y,r:8,to:50,t:.4,m:.4,c:'#8fd8ff'})}
    let foe=null,bd=Infinity;for(const e of G.enemies){if(!foeAlive(e)||e.buried)continue;const d=dist(e,q);if(d>W.seek||dist(e,own)>W.seek+120)continue;const w=d+(e.kind==='boss'?200:0);if(w<bd){bd=w;foe=e}}
    q.petFoe=foe;
    if(foe){const d=dist(foe,q),a=Math.atan2(foe.y-q.y,foe.x-q.x),touch=W.reach+(foe.r||14);q.face=+a.toFixed(3);
      if(d>touch){if(q.petCd<=0&&d<W.chargeFar){q.lungeT=W.chargeT;q.lungeA=+a.toFixed(3);q.petCd=W.chargeCd}else{go(a,q.s.speed);q.sprint=d>140}}
      else if(wolfBites(foe)){if(q.biteT<=0){wolfHit(q,foe,true);q.biteT=W.biteCd}}
      else if(q.petCd<=0){wolfHit(q,foe,false);q.petCd=W.chargeCd*.6}else if(d<touch*.6){go(a+Math.PI,q.s.speed*.5);q.moveA=q.face}}// already touching: ram where it stands, and keep a little room
    else{const side=own.face+2.4,tx=own.x+Math.cos(side)*48,ty=own.y+Math.sin(side)*48,d=Math.hypot(tx-q.x,ty-q.y);if(d>18){const a=Math.atan2(ty-q.y,tx-q.x);go(a,Math.min(q.s.speed*(d>160?1.4:1),d/dt));q.sprint=d>160;q.face=q.moveA}else q.face=+own.face.toFixed(3)}}
  q.x=+q.x.toFixed(1);q.y=+q.y.toFixed(1)}
/* ---------- The Sage (owner spec 2026-11-30) ----------
   White spells hit +1 and push back. Keep casting for 2 s and Rapid fire starts: attack speed +2 and push +2.
   Quick attack: a beam, blue ×3, green ×4, red ×6 (the Detective's way of reading "+3, +4, +6"); red also slows every
   enemy near the Sage. Raise Dead (ability, 15 s): enemies that die near the Sage while it lasts, and the ones that fell
   near it in the last few seconds, rise as allied minions (up to 6 at once) that hunt the rest. Enemies ignore them; they
   crumble when it ends. Minions rise in their own body, other enemies as skeletons. Every number is here. */
const SAGE={white:'255,255,255',kb:210,rapidKb:2,col:['','110,170,255','120,240,140','255,90,80'],slow:{r:240,t:3},
  raise:{r:KITNUM.Sage.r,max:KITNUM.Sage.max,grave:4,keep:12,rise:.5,speed:170,reach:30,cd:.8,hit:KITNUM.Sage.hit,strong:1.5,seek:520,boss:200,leash:900,col:'190,255,220'}};
const sageKb=p=>SAGE.kb*(streakHaste(p)>1?plus(SAGE.rapidKb):1);
function sageCharge(p,c,tier,k){const t=Math.max(1,tier||1),a=p.face;p.beam={t:BEAM.dur,a:+a.toFixed(3),len:beamReach(p,a),k,tick:0,ext:0,hit:0,full:c>=.98?1:0,col:SAGE.col[t]};sfx('boom');shake(2+t);
  if(t>=3){const S=SAGE.slow;let n=0;for(const e of G.enemies)if(foeAlive(e)&&dist(e,p)<S.r+(e.r||14)){e.slowT=Math.max(e.slowT||0,S.t);n++}G.fx.push({k:'ring',x:p.x,y:p.y,r:20,to:S.r,t:.6,m:.6,c:'#ff7a6a'});if(n)text(p.x,p.y-92,'SLOWED','#ff9a8a',true)}}
let riseSeq=1;
function raiseOne(p,g){const R=SAGE.raise,L=p.risen||(p.risen=[]);if(L.length>=R.max)return false;const o=freeSpot(g.x,g.y,13);
  L.push({id:riseSeq++,x:+o.x.toFixed(1),y:+o.y.toFixed(1),r:13,n:g.n,s:g.s,up:R.rise,cd:R.rise,a:p.face||0,m:0,w:0,k:0});G.fx.push({k:'ring',x:o.x,y:o.y,r:6,to:46,t:.5,m:.5,c:'#bfffdc'});glowP(o.x,o.y-20,R.col,10,120,.6,3);return true}
/* every fallen enemy (not bosses or villains) leaves a grave for a few seconds; a Sage raising the dead nearby takes it at once */
function sageGrave(e){if(e.vill||e.kind==='boss'||e.shade)return;const g={x:+e.x.toFixed(1),y:+e.y.toFixed(1),n:e.mob?e.name:'Skeleton',s:e.mob==='strong'||e.role==='brute'?1:0,t:G.t,st:G.stage};
  for(const q of G.players)if(abilBuff(q,'raise')&&!(q.deadT>0||q.respawnT>0)&&dist(q,g)<SAGE.raise.r&&raiseOne(q,g))return;
  const L=G.graves||(G.graves=[]);L.push(g);if(L.length>SAGE.raise.keep)L.shift()}
function raiseArm(p){const R=SAGE.raise;p.risen=[];if(G.pvp)for(const a of [2,-2])raiseOne(p,{x:p.x+Math.cos((p.face||0)+a)*44,y:p.y+Math.sin((p.face||0)+a)*44,n:'Skeleton',s:0});G.graves=(G.graves||[]).filter(g=>{const fresh=g.st===G.stage&&g.t<=G.t&&G.t-g.t<R.grave;return fresh&&!(dist(p,g)<R.r&&raiseOne(p,g))});
  text(p.x,p.y-92,'RAISE DEAD','#bfffdc',true);G.fx.push({k:'ring',x:p.x,y:p.y,r:20,to:R.r,t:.7,m:.7,c:'#bfffdc'});sfx('boom')}
function risenEnd(p){for(const o of p.risen||[])G.fx.push({k:'ring',x:o.x,y:o.y,r:10,to:40,t:.4,m:.4,c:'#bfffdc'});p.risen=null}
/* the raised minions: walk to the nearest enemy (bosses last) and strike it; with nothing to fight they follow the Sage */
function risenStep(p,dt){const R=SAGE.raise,L=p.risen,own=below(p);if(!abilBuff(p,'raise')||p.deadT>0||p.respawnT>0){risenEnd(p);return}
  for(const o of L){o.k=Math.max(0,o.k-dt);if(o.up>0){o.up=Math.max(0,o.up-dt);o.m=0;continue}o.cd-=dt;
    if(dist(o,own)>R.leash){const f=freeSpot(own.x-30,own.y+20,13);o.x=f.x;o.y=f.y}
    let foe=null,bd=Infinity;for(const e of G.enemies){if(!foeAlive(e)||e.buried)continue;const d=dist(e,o);if(d>R.seek)continue;const w=d+(e.kind==='boss'?R.boss:0);if(w<bd){bd=w;foe=e}}
    const to=foe||own,d=dist(to,o),a=Math.atan2(to.y-o.y,to.x-o.x),stop=foe?R.reach+(foe.r||14):70;o.a=+a.toFixed(2);
    if(d>stop){move(o,Math.cos(a)*R.speed*dt,Math.sin(a)*R.speed*dt);o.m=1;o.w=+(o.w+dt*R.speed/18).toFixed(2)}
    else{o.m=0;if(foe&&o.cd<=0){o.cd=R.cd;o.k=.25;hitEnemy(foe,basicHit(p)*R.hit*(o.s?R.strong:1),a,60)}}
    o.x=+o.x.toFixed(1);o.y=+o.y.toFixed(1)}}
/* ---------- Step 2 of the 40 kits (owner 2026-12-26): Falcon EX, Necromancer, Mecha Tyrant and Cyborg. Their numbers are in KITNUM (kits.js) ----------
   What is held: HELD_X[character](p, 1 to 3 for blue, green and red, k: the colour's multiple). A blow or a shot is worth HELD_K ordinary hits times k, shared out
   over its fists, or its way there and back. From the watchtower they shoot one strong ordinary shot, as everybody does. */
const HELD_K=2.4,TITAN={reach:1.6};
/* one shot of theirs. pid keeps tagOwned from bending it for third person: it flies level and straight in every view */
function heldShot(p,a,o){const v=p.pov?1.35:1,s=Object.assign({x:p.x+Math.cos(a)*20-Math.sin(a)*(o.off||0),y:p.y-24+Math.sin(a)*20+Math.cos(a)*(o.off||0),from:'p',a,pid:p.id||1,hs:p.char,small:true,stag:1,vx:Math.cos(a)*o.sp,vy:Math.sin(a)*o.sp},o);s.life*=v;delete s.off;G.shots.push(s);return s}
const HELD_X={
 /* Necromancer: the soul beam. Blue and green stop at the first enemy; red goes through everybody and gives life back once */
 Necromancer(p,t,k,c){const K=KITNUM.Necromancer,a=+p.face.toFixed(3),far=K.beam[t-1];p.beam={t:BEAM.dur,a,len:beamReach(p,a,far),far,k,tick:0,ext:0,hit:0,full:c>=.98?1:0,col:'110,255,170',one:t<3?1:0,heal:t<3?0:K.heal,w:t};text(p.x,p.y-92,'SOUL BEAM','#8fffc0',true);sfx('boom');shake(2+t)},
 /* Mecha Tyrant: his fists. One out and back, which hits both ways; both, nearly all of it on the way out, for they throw back what they hit; both, and they burst */
 'Mecha Tyrant'(p,t,k){const a=p.face,d=basicHit(p)*HELD_K*k,K=KITNUM['Mecha Tyrant'];for(const s of t===1?[1]:[-1,1]){const n=t===1?1:2;
   if(t<3)heldShot(p,a,{fx:'fist',r:11,sp:640,life:.55,dmg:d*(t===2?.9:.58)/n,bd:d*(t===2?.1:.42)/n,bk:760,mir:1,kb:140,bkb:t===2?1:60,pierce:99,off:s*13,tier:t,col:'255,150,90'});
   else heldShot(p,a,{fx:'fist',r:12,sp:700,life:.62,dmg:d/n,small:false,blast:90,breaks:1,one:1,heavy:true,kb:200*plus(K.push),off:s*13,tier:t,col:'255,90,60'})}
  text(p.x,p.y-92,['','ROCKET FIST','ROCKET FISTS','EXPLODING FISTS'][t],'#ffb090',true);muzzle(p.x+Math.cos(a)*24,p.y-24+Math.sin(a)*24,a,'bullet');shake(2+t);sfx('boom');p.atkT=p.atkDur=.28},
 /* Cyborg: a charged punch, a punch that shocks, and both fists into the ground */
 Cyborg(p,t,k){const K=KITNUM.Cyborg,a=p.face,d=basicHit(p)*HELD_K*k,ring=t===3,R=ring?K.slam.r:t===2?126:108,hit=[];if(!ring)stepMove(p,a,34);p.swing=.17;p.swingA=a;p.swingR=R*.8;p.swingArc=ring?3.1:.7;p.atkT=p.atkDur=.28;
  for(const e of G.enemies.slice()){if(!foeAlive(e)||e.buried||dist(e,p)>R+(e.r||14))continue;const b=Math.atan2(e.y-p.y,e.x-p.x);if(!ring&&angGap(b,a)>.75&&dist(e,p)>(e.r||14)+(p.r||13)+6)continue;hitEnemy(e,d,b,ring?300:260,true);hit.push(e);if(!e.dead&&t>1)stunFor(e,ring?K.slam.stun:K.shock)}
  beastArea(q=>dist(q,p)<=R*.7);fenceArea(q=>dist(q,p)<=R*.7,p);const c='105,224,255',at={x:p.x+Math.cos(a)*(ring?0:R*.6),y:p.y+Math.sin(a)*(ring?0:R*.6)};
  G.fx.push({k:'kit',p:'ring',x:Math.round(at.x),y:Math.round(at.y),r:ring?R:46+t*10,t:.45,m:.45,c:ring?c:t===2?c:'255,200,150'});if(t>1&&hit.length)G.fx.push({k:'kit',p:'chain',pts:[[Math.round(p.x),Math.round(p.y)],...hit.slice(0,5).map(e=>[Math.round(e.x),Math.round(e.y)])],t:.4,m:.4,c});
  text(p.x,p.y-92,['','CHARGED PUNCH','SHOCK PUNCH','GROUND SLAM'][t],'#9fe8ff',true);shake(2+t);sfx(ring?'boom':'slash');if(t===2)sfx('bolt')}
};
/* how far the soul beam gets this moment: to a wall, and for blue and green to the first enemy on it */
function soulReach(p,b){const full=beamReach(p,b.a,b.far);if(!b.one){b.len=full;return}const x=p.x+Math.cos(b.a)*18,y=p.y+Math.sin(b.a)*18,e=onLine(x,y,b.a,full*b.ext,BEAM.w)[0];b.len=e?Math.min(full,Math.max(24,Math.round((Math.hypot(e.x-x,e.y-y)+4)/Math.max(.2,b.ext)))):full}
function soulHeal(p,share){const h=Math.min(p.s.maxHp-p.hp,p.s.maxHp*share/100);if(!(h>0))return;p.hp+=h;text(p.x,p.y-76,'+'+Math.round(h),'#80ffaa')}
/* ---- Soul Swarm: each skull hunts an enemy of its own (s.foe), flies on when it kills, and is spent when it only hurts. With nobody near it circles its owner.
   Nothing stands in its way: it is a ghost. home 2: online its place is told all the time (server/sync.js), for only the server knows whom it hunts ---- */
const SOUL={sp:430,turn:7,seek:620};
function soulFoe(p,s){let best=null,bd=1e9;for(const e of G.enemies){if(!foeAlive(e)||e.buried||concealed(e,p))continue;const d=Math.hypot(e.x-s.x,e.y-22-s.y);if(d>SOUL.seek)continue;const w=d+1000*G.shots.filter(o=>o!==s&&o.home===2&&o.pid===s.pid&&o.life>0&&o.foe===e).length;if(w<bd){bd=w;best=e}}return best}
function soulStep(s,dt){const p=G.p=ownerOf(s);s.age=(s.age||0)+dt;if(s.z0>0){s.upT=(s.upT||0)+dt;s.z=s.z0*Math.max(0,1-s.upT/.9)}if(p.deadT>0||p.respawnT>0){s.life=0;return}
  if(!foeAlive(s.foe)||!G.enemies.includes(s.foe))s.foe=soulFoe(p,s);const e=s.foe,b=G.t*2.4+(s.nr||0)*TAU/5,tx=e?e.x:p.x+Math.cos(b)*52,ty=e?e.y-22:p.y-34+Math.sin(b)*30,d=Math.hypot(tx-s.x,ty-s.y),cur=Math.atan2(s.vy,s.vx),da=((Math.atan2(ty-s.y,tx-s.x)-cur+Math.PI)%TAU+TAU)%TAU-Math.PI,tr=(e&&d<90?30:SOUL.turn)*dt,a=cur+clamp(da,-tr,tr),v=e?SOUL.sp:Math.min(SOUL.sp,60+d*4);
  s.vx=Math.cos(a)*v;s.vy=Math.sin(a)*v;s.a=+a.toFixed(2);s.x+=s.vx*dt;s.y+=s.vy*dt;trail(s,dt);if(!e||Math.hypot(e.x-s.x,e.y-22-s.y)>=(e.r||14)+s.r+4)return;
  impact(s);hitEnemy(e,s.dmg,a,120);if(e.dead||!foeAlive(e)){s.foe=null;if(s.life>.2)text(s.x,s.y-20,'Next','#8fffc0')}else s.life=0}
/* ---- Titan Form: held, a stomp; C again, the red eye ---- */
function titanStomp(p){const K=KITNUM['Mecha Tyrant'].stomp;if((p.stompCd||0)>0||p.fz>0||p.stunT>0)return;p.stompCd=K.every;p.atkT=p.atkDur=.35;abilHolds(()=>blast(p.x,p.y,K.r,basicHit(p)*plus(K.dmg),260,K.stun));
  G.fx.push({k:'stomp',x:Math.round(p.x),y:Math.round(p.y),r:K.r,t:.6,m:.6});text(p.x,p.y-150,'STOMP','#ffb070',true);shake(6);sfx('boom')}
/* ---- Magnet Core: draws in everybody near (no boss; elites and villains at half the speed), catches their shots, and shocks those who are close once a second ---- */
const MAGNET={pull:230,pvp:115,stop:44,keep:10};
function magnetStep(p,dt){const K=KITNUM.Cyborg.magnet,a=p.abil;if(p.fz>0)return;const near=[];
  for(const e of G.enemies){if(!foeAlive(e)||e.buried)continue;const dx=p.x-e.x,dy=p.y-e.y,d=Math.hypot(dx,dy)||1;if(d>K.r+(e.r||14))continue;if(d<K.near+(e.r||14))near.push(e);if(d<MAGNET.stop+(e.r||14))continue;
    if(e.pl){const q=e.pl;if(q.inv>0||q.dashT>0||titanOn(q)||q.fz>0||perkGuard(q,true))continue;if(Math.hypot(e.kx||0,e.ky||0)<MAGNET.pvp*1.5){e.kx=dx/d*MAGNET.pvp;e.ky=dy/d*MAGNET.pvp}}
    else if(e.kind!=='boss'&&!ccFixed(e)){const v=Math.min(d-MAGNET.stop,MAGNET.pull*(ccTier(e)?.5:1)*dt);move(e,dx/d*v,dy/d*v)}}
  for(const s of G.shots){if(!(s.life>0)||Math.hypot(s.x-p.x,s.y+22-p.y)>K.r)continue;if(s.from==='e'||G.pvp&&s.from==='p'&&!G.players.some(q=>(q.id||1)===(s.pid||1))){s.life=0;s.breaks=0;s.mir=0;s.pooled=true;p.mg=Math.min(MAGNET.keep,(p.mg||0)+1);G.fx.push({k:'nova',x:Math.round(s.x),y:Math.round(s.y),r:14,t:.25,m:.25,c:'105,224,255',a:0});if(p.mg<=MAGNET.keep&&!(p.mgS>G.t)){p.mgS=G.t+.12;sfx('ping')}}}
  a.mt=(a.mt===undefined?.5:a.mt)-dt;if(a.mt>0)return;a.mt+=1;if(!near.length)return;for(const e of near)hitEnemy(e,basicHit(p)*plus(K.tick),Math.atan2(p.y-e.y,p.x-e.x),0,false);
  G.fx.push({k:'kit',p:'chain',pts:near.slice(0,5).reduce((L,e)=>L.concat([[Math.round(p.x),Math.round(p.y)],[Math.round(e.x),Math.round(e.y)]]),[]),t:.35,m:.35,c:'105,224,255'});sfx('bolt')}
/* where somebody gets to in the air from p towards (x,y): over whatever is low, not through walls, the castle or the arena's edge, and down on free ground */
function overWay(p,x,y){const r=p.r||13,L=Math.hypot(x-p.x,y-p.y),cx=L?(x-p.x)/L:0,cy=L?(y-p.y)/L:0;let d=0;while(d<L){const n=Math.min(L,d+6);if(blocked(p.x+cx*n,p.y+cy*n,r))break;d=n}while(d>0&&hardIn(p.x+cx*d,p.y+cy*d,r*.7))d=Math.max(0,d-5);
  const o={x:p.x+cx*d,y:p.y+cy*d};return d<=0&&hardIn(o.x,o.y,r*.7)?freeSpot(o.x,o.y,r):o}
/* ---- Falcon Dive (the older rules, on the owner's word 2026-12-31: Z-344): it locks onto the enemy nearest the aim. Using it dives three times by itself, gap seconds apart, and each dive
   goes to the enemy nearest the aim at that moment. p.dive={n: dives left, t: seconds to the next, d: the ability's damage}, which every browser is told; diveLift (render.js) is how high he is drawn ---- */
const DIVE_FOE=new WeakMap();
function diveStep(p,dt){const dv=p.dive,ab=ABILITY_FX.dive;if(p.deadT>0||p.respawnT>0||p.fz>0){p.dive=null;return}dv.t-=dt;if(dv.t>0)return;
  const m=abilAim(p),free=e=>foeAlive(e)&&!e.buried&&!concealed(e,p);let e=DIVE_FOE.get(p);DIVE_FOE.delete(p);
  if(!foeAlive(e)){e=null;let bd=ab.range;for(const o of G.enemies){if(!free(o))continue;const d=dist(o,p),r=Math.min(Math.hypot(o.x-m.x,o.y-m.y),d);if(r<bd&&d<ab.range){bd=r;e=o}}}
  if(!e){p.dive=null;return}
  const a=Math.atan2(e.y-p.y,e.x-p.x);p.face=a;stepMove(p,a,Math.max(0,dist(e,p)-22));p.inv=Math.max(p.inv||0,ab.gap+.1);
  abilHolds(()=>{for(const o of G.enemies.slice())if(foeAlive(o)&&dist(o,p)<ab.r+(o.r||14))stagger(o,Math.atan2(o.y-p.y,o.x-p.x),260,o===e);blast(p.x,p.y,ab.r,dv.d*.7,260,.4)});
  G.hitStop=Math.max(G.hitStop||0,.08);fxAt(p.x,p.y,bzCol(p,ab.col),24);shake(7);sfx('boom');const n=dv.n-1;text(p.x,p.y-96,'DIVE '+(ab.hits-n)+'/'+ab.hits,bzHex(p,'#9fe8ff'),true);p.dive=n>0?{n,t:ab.gap,d:dv.d}:null}
/* ---------- Step 3 of the 40 kits (owner 2026-12-26): Exorcist, Plague Doctor, Ash Shaman, Cyber Priest and Soul Forger. Their numbers are in KITNUM (kits.js) ----------
   A friend is everybody on p's side, p too, but nobody who was called up (kitPals). What runs for a while is p.abil, as with all abilities, so it ends with a fall, a
   new stage or whoever leaves; holy and forge stay where they were put (abil.x, abil.y). p.kl holds the list that goes with it, by player number: m, who is marked with
   ash or has touched the anvil, or s, who was saved: [number, x, y, life, height]. It counts only while the ability runs, so nothing is left behind on anybody. */
const KIT_STAY=new Set(['holy','blood','rise','save','forge','rabbit','lull','gas','string','clash','doors','lake','duel','price','lantern','possess']),kitStays=p=>!!(p&&p.abil&&(p.abil.done||KIT_STAY.has(p.abil.fx)));
const kitPals=(p,r)=>G.players.filter(q=>!q.summon&&!(q.deadT>0||q.respawnT>0)&&(!r||q===p||dist(q,p)<=r));
/* run fn as s sees it: in a match with s's own side and opponents */
function kitAs(s,fn){if(G.pvp)return pvpAs(s,fn);const me=G.p;G.p=s;try{return fn()}finally{G.p=me}}
/* everybody in the game, also while a match shows one side only (pvpAs) */
const kitAll=()=>typeof PVP_ALL!=='undefined'&&PVP_ALL||G.players;
function palHeal(p,q,share){const h=Math.min(q.s.maxHp-q.hp,q.s.maxHp*share/100);if(!(h>.05))return 0;q.hp+=h;q.healFx=Math.max(q.healFx||0,.5);text(q.x,q.y-76,'+'+Math.round(h),'#80ffaa');if(q!==p)achievementUnlock(p,'healAlly');threatHeal(p,h);return h}
/* all poison, burns and stuns off q. In a match those sit on q's stand-in (pvpFoe). The ice of the Frost Globe is q's own, and so is the ash */
const KIT_ILLS=['stunT','webT','grabT','possT','blindT','hushT','slowT','toxin','toxinTick','toxicLoad','loadMark','weakT'];
function cleanse(q){let n=0;for(const k of KIT_ILLS)if(q[k]>0&&!(k==='stunT'&&(q.ashT>0||perkOn(q,'FrostGlobe')))){q[k]=0;n++}if(q.dz)q.dz=0;if(q.zz)q.zz=0;if(q.gasT>0)q.gasT=0;if(q.bldT>0)q.bldT=0;if(G.pvp){const e=pvpFoe(q);for(const k of ['stunT','frozenT','airT','voidT','slowT','blazeT','blazeD','psnT','psnD','bldT','bldD'])if(e[k]>0){e[k]=0;n++}}return n}
/* a fire of so many seconds (as the Pyromancer's, ignite) and a poison that bites once a second. Neither adds up, and a stronger poison of somebody else stays */
function burnFor(e,p,d,t){if(!foeAlive(e))return;const B=SIG.Pyromancer.blaze;if(!(e.blazeT>0))e.blazeD=0;e.blazeT=Math.max(e.blazeT||0,t);e.blazeBy=p.id||1;e.blazeB=fireBlue(p);e.blazeD=+Math.max(e.blazeD||0,d*B.k).toFixed(2)}
function poisonFor(e,p,d,K){if(!foeAlive(e))return;const id=p.id||1;if(e.psnT>0&&e.psnBy!==id&&e.psnD*e.psnT>d*K.k*K.t)return;if(!(e.psnT>0)||e.psnBy!==id)e.psnD=0;e.psnT=Math.max(e.psnBy===id&&e.psnT||0,K.t);e.psnBy=id;e.psnD=+Math.max(e.psnD||0,d*K.k).toFixed(2)}
/* everybody within r of a place, once */
function ringHit(p,x,y,r,d,kb,each){for(const e of G.enemies.slice())if(foeAlive(e)&&!e.buried&&Math.hypot(e.x-x,e.y-y)<=r+(e.r||14)){hitEnemy(e,d,Math.atan2(e.y-y,e.x-x),kb,true);if(each&&!e.dead)each(e)}beastArea(q=>Math.hypot(q.x-x,q.y-y)<=r*.8);fenceArea(q=>Math.hypot(q.x-x,q.y-y)<=r*.8,{x,y})}
/* Exorcist: the smoke of the censer, when it strikes somebody */
function censerSmoke(p){const K=KITNUM.Exorcist.smoke;if(p.smokeAt>G.t&&p.smokeAt<=G.t+K.every)return;p.smokeAt=+(G.t+K.every).toFixed(2);for(const q of kitPals(p,K.r))palHeal(p,q,K.heal);G.fx.push({k:'smokering',x:Math.round(p.x),y:Math.round(p.y),r:70,s:0,t:.7,m:.7})}
/* Cyber Priest: a page of light, his ordinary attack */
const PAGE={sp:520,life:.95};
function pageOut(p,dmg,up){const a=p.face;cue(p,'attack','bolt');G.shots.push({x:p.x+Math.cos(a)*20,y:p.y-24+Math.sin(a)*20,vx:Math.cos(a)*PAGE.sp,vy:Math.sin(a)*PAGE.sp,r:7,from:'p',life:PAGE.life,hs:p.char,dmg:dmg*MELEE_UP[up],small:true,kb:90,tier:up,lv:up,fx:'page',col:ABILITY_FX.save.col,a})}
Object.assign(HELD_X,{
 /* two rings of smoke, and a golden bell on the ground that rings all round */
 Exorcist(p,t,k){const K=KITNUM.Exorcist,d=basicHit(p)*HELD_K*k,a=+p.face.toFixed(3),x=Math.round(p.x),y=Math.round(p.y);
  if(t<3){ringHit(p,p.x,p.y,K.ring[t-1],d,170);G.fx.push({k:'smokering',x,y,r:K.ring[t-1],s:t,t:.9,m:.9})}
  else{ringHit(p,p.x,p.y,K.bell,d,200);G.fx.push({k:'goldbell',x,y,a,r:K.bell,t:1.1,m:1.1})}
  for(const q of kitPals(p,K.near))palHeal(p,q,K.heal[t-1]);p.castT=.3;p.swing=.17;p.swingA=a;p.swingR=60;p.swingArc=3.1;text(p.x,p.y-92,['','SMOKE RING','HOLY SMOKE','GOLDEN BELL'][t],'#fff0b8',true);shake(1+t);sfx(t===3?'bell':'pull');if(t===3)sfx('heal')},
 /* a thrown syringe, for the first one in its way, enemy or hurt friend; and the green flask, which breaks where he aims or on whom it meets */
 'Plague Doctor'(p,t,k){const K=KITNUM['Plague Doctor'],d=basicHit(p)*HELD_K*k,a=p.face;
  if(t<3)heldShot(p,a,{fx:'syringe',r:7+t*2,sp:620,life:.95,dmg:d,kb:120,tier:t,mend:K.heal[t-1],col:'120,240,130'});
  else{const to=clampRange(p,abilAim(p),K.flask.far),L=Math.max(40,Math.hypot(to.x-p.x,to.y-p.y)-20);heldShot(p,a,{fx:'gflask',r:10,sp:520,life:L/520/(p.pov?1.35:1),dmg:d,small:false,blast:K.flask.r,breaks:1,one:1,heavy:true,kb:200,tier:t,mend:K.heal[2],col:'110,235,90'})}
  text(p.x,p.y-92,['','SYRINGE','BIG SYRINGE','GREEN FLASK'][t],'#c8f0a0',true);p.atkT=p.atkDur=.25;shake(t);sfx('bolt')},
 /* a hot ember, a cloud of ash ahead, a circle of fire round him */
 'Ash Shaman'(p,t,k){const K=KITNUM['Ash Shaman'],d=basicHit(p)*HELD_K*k,a=p.face;
  if(t===1)heldShot(p,a,{fx:'hotember',r:10,sp:560,life:1,dmg:d,kb:130,tier:t,col:'255,130,50'});
  else if(t===2){const C=K.cloud,x=p.x+Math.cos(a)*C.at,y=p.y+Math.sin(a)*C.at;ringHit(p,x,y,C.r,d,60,e=>{e.slowT=Math.max(e.slowT||0,C.slow)});G.fx.push({k:'ashcloud',x:Math.round(x),y:Math.round(y),r:C.r,t:1.4,m:1.4})}
  else{ringHit(p,p.x,p.y,K.fire,d,200);for(const q of kitPals(p,K.fire))palHeal(p,q,K.heal);G.fx.push({k:'firering',x:Math.round(p.x),y:Math.round(p.y),r:K.fire,t:1.1,m:1.1})}
  p.castT=.3;text(p.x,p.y-92,['','HOT EMBER','ASH CLOUD','CIRCLE OF FIRE'][t],'#ffb080',true);shake(1+t);sfx(t===1?'bolt':'boom')},
 /* a big page and a bigger one, each with some life for the friend nearest to him (himself when he is alone); and a cross of light that comes down where he aims */
 'Cyber Priest'(p,t,k){const K=KITNUM['Cyber Priest'],d=basicHit(p)*HELD_K*k,a=p.face;
  if(t<3){heldShot(p,a,{fx:'page',r:7+t*3,sp:560,life:1,dmg:d,kb:110,tier:t,big:1,col:ABILITY_FX.save.col});const L=kitPals(p,K.near).filter(q=>q!==p&&q.hp<q.s.maxHp-.5).sort((u,v)=>dist(u,p)-dist(v,p)),q=L[0]||p;if(palHeal(p,q,K.heal[t-1])&&q!==p)G.fx.push({k:'healLink',x:p.x,y:p.y-24,x2:q.x,y2:q.y-24,t:.32,m:.32})}
  else{const to=clampRange(p,abilAim(p),K.cross.far);ringHit(p,to.x,to.y,K.cross.r,d,160);for(const q of kitPals(p,K.near))palHeal(p,q,K.heal[2]);G.fx.push({k:'lightcross',x:Math.round(to.x),y:Math.round(to.y),r:K.cross.r,t:1,m:1})}
  p.castT=.3;text(p.x,p.y-92,['','PAGE OF LIGHT','BRIGHT PAGE','CROSS OF LIGHT'][t],'#9ffcf0',true);shake(t);sfx(t===3?'boom':'bolt')}
});
/* the syringe meets a friend who is hurt (those with full life let it pass), and the flask gives life to all friends near where it breaks */
function mendShot(s){const p=G.p;for(const q of G.players){if(q===p||q.summon||q.deadT>0||q.respawnT>0||!(q.hp<q.s.maxHp-.5)||Math.hypot(q.x-s.x,q.y-22-s.y)>=(q.r||13)+s.r+6)continue;s.life=0;if(s.small){palHeal(p,q,s.mend);impact(s);sfx('heal')}else explode(s);return true}return false}
function flaskMend(s,R){const p=G.p;for(const q of G.players)if(!q.summon&&!(q.deadT>0||q.respawnT>0)&&Math.hypot(q.x-s.x,q.y-22-s.y)<=R+30)palHeal(p,q,s.mend);G.fx.push({k:'flaskburst',x:Math.round(s.x),y:Math.round(s.y+22),r:R,t:.8,m:.8});s.mend=0}
/* ---- Holy Circle: whose circle o stands in (of those of whom pass is true) ---- */
const holyOf=(o,pass)=>kitAll().find(q=>abilBuff(q,'holy')&&!((o.fz||0)>60)&&Math.hypot(o.x-q.abil.x,o.y-q.abil.y)<=KITNUM.Exorcist.circle.r&&(!pass||pass(q)));
const inHoly=p=>!!holyOf(p,q=>G.players.includes(q));
/* no shot of the other side comes in: it is gone at the edge, without a burst */
function holyStops(s,dt){const mine=s.from==='p',p=mine?ownerOf(s):null;if(mine&&!G.pvp||!(s.life>0))return false;const r=KITNUM.Exorcist.circle.r;for(const q of kitAll()){if(!abilBuff(q,'holy')||mine&&(!p||G.players.includes(q)))continue;if(segDist(q.abil,s.x,s.y+22,s.x+s.vx*dt,s.y+22+s.vy*dt)>r)continue;s.life=0;s.breaks=0;s.mir=0;s.pooled=true;G.fx.push({k:'nova',x:Math.round(s.x),y:Math.round(s.y),r:14,t:.25,m:.25,c:ABILITY_FX.holy.col,a:0});return true}return false}
const HOLY_OUT=900;
function holyStep(p,dt){const a=p.abil,r=KITNUM.Exorcist.circle.r;for(const q of kitPals(p))if(!((q.fz||0)>60)&&Math.hypot(q.x-a.x,q.y-a.y)<=r)cleanse(q);
  for(const e of G.enemies){if(!foeAlive(e)||e.kind==='boss')continue;let dx=e.x-a.x,dy=e.y-a.y,d=Math.hypot(dx,dy);const out=r+(e.r||14)-d;if(out<=0)continue;if(d<1){dx=Math.cos(p.face);dy=Math.sin(p.face);d=1}const v=Math.min(out,HOLY_OUT*dt);
    if(e.pl){const q=e.pl;if(!(q.dashT>0||q.dive||q.fz>0||titanOn(q)||perkGuard(q,true)))move(q,dx/d*v,dy/d*v)}else if(!ccFixed(e))move(e,dx/d*v,dy/d*v)}}
/* ---- Rise from the Ash: somebody marked who would fall turns to ash (p.ashT, the seconds until they stand up again; nothing touches them and they do nothing) ---- */
const ASH_FOR=1.2,ashMark=p=>p&&!p.summon?kitAll().find(o=>abilBuff(o,'rise')&&o.kl&&o.kl.m&&o.kl.m.includes(p.id||1)&&(!G.pvp||o.tm===p.tm)):null;
function ashSave(p){if(p.ashT>0){p.hp=Math.max(1,p.hp);return true}const s=ashMark(p);if(!s)return false;s.kl={m:s.kl.m.filter(i=>i!==(p.id||1))};
  p.hp=1;p.ashT=ASH_FOR;p.ashBy=s.id||1;p.inv=Math.max(p.inv||0,ASH_FOR);cleanse(p);p.stunT=ASH_FOR;p.beam=p.burst=p.flurry=p.blow=p.mv=p.abilCast=null;p.lungeT=p.dashT=p.chg=p.holdT=p.jumpT=0;p.gvx=p.gvy=0;p.guard=false;if(p.rideWith)hopOut(p);if(p.carry){p.carry.by=0;p.carry=null}
  G.fx.push({k:'ashfall',x:Math.round(p.x),y:Math.round(p.y),t:.6,m:.6});text(p.x,p.y-80,'TO ASH','#d8c8bc',true);sfxBy(p,'react_collapse');return true}
function ashStep(p,dt){p.ashT-=dt;p.inv=Math.max(p.inv||0,.3);p.stunT=Math.max(p.stunT||0,.1);p.hp=Math.max(1,p.hp);if(p.ashT>0)return;const K=KITNUM['Ash Shaman'].rise,s=kitAll().find(q=>(q.id||1)===p.ashBy)||p;p.ashT=0;p.stunT=0;p.hp=Math.max(p.hp,p.s.maxHp*(G.pvp?K.pvp:K.life)/100);p.healFx=1;p.inv=1;
  kitAs(s,()=>blast(p.x,p.y,K.fire,basicHit(s)*K.dmg,260,0));G.fx.push({k:'ashrise',x:Math.round(p.x),y:Math.round(p.y),r:K.fire,t:1,m:1});text(p.x,p.y-96,'RISEN','#ffb060',true);shake(5);sfxBy(p,'boom');sfxBy(p,'revive_done')}
/* ---- Save Point: back to a place that was saved, or the nearest free one. Not into or out of a fight with a boss ---- */
function loadPlace(q,x,y,z){const A=G.arena,inA=(x,y)=>Math.hypot(x-A.x,y-A.y)<A.r;if(!G.pvp&&A&&G.boss&&!G.boss.dead&&inA(q.x,q.y)!==inA(x,y))return false;if(q.dive||perkOn(q,'LaneSpring')||Math.hypot(q.x-x,q.y-y)<4&&Math.abs((q.fz||0)-z)<4)return false;
  if(q.rideWith)hopOut(q);if(q.carry){q.carry.by=0;q.carry=null}if(q.flag&&G.pvp)pvpDrop(q);const o=z>0?{x,y}:freeSpot(x,y,q.r||13);q.x=o.x;q.y=o.y;q.fz=z;q.cl=q.lz=q.lv=q.pk=q.slp=q.sit=0;q.dashT=q.lungeT=q.jumpT=0;q.gvx=q.gvy=0;q.beam=null;q.inv=Math.max(q.inv||0,.6);if(G.pvp){const e=pvpFoe(q);e.kx=e.ky=0}return true}
/* ---- Reforge ---- */
const forged=p=>!!p&&!p.summon&&kitAll().some(o=>o.abil&&o.abil.fx==='forge'&&o.kl&&o.kl.m&&o.kl.m.includes(p.id||1)&&(!G.pvp||o.tm===p.tm));
function forgeStep(p){const a=p.abil,K=KITNUM['Soul Forger'].forge,m=p.kl&&p.kl.m||[];for(const q of kitPals(p)){if(m.includes(q.id||1)||q.fz>60||Math.hypot(q.x-a.x,q.y-a.y)>K.r)continue;p.kl={m:[...(p.kl&&p.kl.m||[]),q.id||1]};text(q.x,q.y-86,'FORGED','#ffb060',true);G.fx.push({k:'forgehit',x:Math.round(a.x),y:Math.round(a.y),x1:Math.round(q.x),y1:Math.round(q.y),t:.5,m:.5});sfxBy(q,'draw')}}
/* somebody fell: no saved place, no mark and no glowing weapon is theirs any more */
function kitForget(p){const id=p.id||1;foesForget(p);formEnd(p);for(const o of kitAll()){const L=o.kl;if(!L)continue;if(L.m&&L.m.includes(id))o.kl={m:L.m.filter(i=>i!==id)};else if(L.k&&L.k.includes(id))o.kl={k:L.k.filter(i=>i!==id)};else if(L.s&&L.s.some(a=>a[0]===id))o.kl={s:L.s.filter(a=>a[0]!==id)}}}
/* what the first press does */
const KIT_ARM={
 holy(p,ab){const K=KITNUM.Exorcist.circle;p.abil.x=Math.round(p.x);p.abil.y=Math.round(p.y);p.abil.a=+(p.face||0).toFixed(2);/* which way its bell stands, in third person */if(G.pvp)p.abil.t=K.pvp;holyStep(p,.05);kitFire(p,'f',null,null);text(p.x,p.y-96,'HOLY CIRCLE','#fff0b8',true);fxAt(p.x,p.y,ab.col,22);shake(3);sfx('heal');sfx('charge')},
 blood(p,ab){const K=KITNUM['Plague Doctor'].blood;let n=0;for(const q of kitPals(p,K.r)){if(!palHeal(p,q,K.heal))continue;n++;q.healFx=1;G.fx.push({k:'blooddraw',x0:Math.round(q.x),y0:Math.round(q.y),x:Math.round(p.x),y:Math.round(p.y),me:q===p?1:0,t:.7,m:.7})}p.abil.n=n;text(p.x,p.y-96,'BAD BLOOD','#c8f0a0',true);fxAt(p.x,p.y,ab.col,16);shake(2);sfx('pull')},
 rise(p,ab){const K=KITNUM['Ash Shaman'].rise,L=kitPals(p,K.r);p.kl={m:L.map(q=>q.id||1)};for(const q of L)G.fx.push({k:'ashmark',x:Math.round(q.x),y:Math.round(q.y),t:.7,m:.7});kitFire(p,'f',null,null);text(p.x,p.y-96,'RISE FROM THE ASH','#ffb080',true);fxAt(p.x,p.y,ab.col,18);shake(3);sfx('boom')},
 save(p,ab){p.kl={s:kitPals(p).map(q=>[q.id||1,Math.round(q.x),Math.round(q.y),+q.hp.toFixed(1),q.fz>0&&!q.cl?Math.round(q.fz):0])};for(const a of p.kl.s)G.fx.push({k:'savemark',x:a[1],y:a[2],t:.6,m:.6});text(p.x,p.y-96,'SAVED','#9ffcf0',true);fxAt(p.x,p.y,ab.col,14);sfx('lock')},
 forge(p,ab){const o=freeSpot(p.x+Math.cos(p.face)*42,p.y+Math.sin(p.face)*42,16);p.abil.x=Math.round(o.x);p.abil.y=Math.round(o.y);p.kl={m:[]};G.fx.push({k:'anvilslam',x:p.abil.x,y:p.abil.y,r:70,t:.45,m:.45});kitFire(p,'f',null,null);text(p.x,p.y-96,'REFORGE','#ffb060',true);shake(4);sfx('boom')}};
const KIT_STEP={holy:holyStep,forge:forgeStep};
/* ---------- Step 4 of the 40 kits (owner 2026-12-31): Illusionist, Deep Siren, Toxin Alchemist, Puppeteer and Mad Scientist. Their numbers are in KITNUM (kits.js) ----------
   What lies on an enemy: bunT (a rabbit) and earT (a boss with the ears), napT (asleep), sleepyT and sleepyX (a sleepy boss, and the double blow that waits for it), gasT (in the
   gas), str (whose string, a player's number) and bat (whose battery). bunBy and napBy say whose it is, so all of it goes when that player falls, leaves or the stage ends
   (foesForget, called from kitForget). An opponent in Warzone is held with stunT like by any other ability; zz says how that looks (1 a rabbit, 2 asleep) and ends with it. */
/* the shocks and bites that come every second start no element reactions: with five enemies in the gas the word stood all over the picture */
let KIT_TICK=false;
const STRUNG=new WeakMap(),BATTERY=new WeakMap(),LULLED=new WeakMap();
const kitFoes=()=>G.pvp?kitAll().map(pvpFoe):G.enemies;
function foesForget(p){const id=p.id||1;for(const e of kitFoes()){if(e.bunBy===id)e.bunT=e.earT=e.bunBy=0;if(e.napBy===id)e.napT=e.sleepyT=e.sleepyX=e.napBy=0;if(e.str===id)e.str=0;if(e.bat===id)batOff(e);if(e.slBy===id)e.slBy=e.slipT=0;if(e.emBy===id)e.emptyT=e.emBy=0;if(e.bldBy===id)bldOff(e)}if(abilBuff(p,'zero'))for(const e of G.enemies)if(!e.pl&&e.fltT>0&&near5(e,p.abil,400))e.fltT=e.az=0;DUEL_FOE.delete(p);STRUNG.delete(p);BATTERY.delete(p);LULLED.delete(p);p.btN=0;if(G.pvp)pvpFoe(p).str=0}
const batOff=e=>{e.bat=0;if(e.pl)e.pl.bat=0};
/* an enemy stops what it was about to do */
function foeDrops(e){e.wind=0;e.castT=0;e.healWind=0;if(e.mv)e.mv=null;if(e.role==='lurker'&&e.grab)lurkRelease(e,true)}
const holdable=e=>foeAlive(e)&&!e.buried&&e.kind!=='sq_giver';
/* Rabbit Trick */
function bunny(e,p,K){if(!holdable(e))return false;const id=p.id||1;if(e.pl){stunFor(e,K.t);e.zz=1;return true}if(e.kind==='boss'){if(bossWarded(e))return false;e.earT=K.t;e.bunBy=id;return true}foeDrops(e);e.bunT=K.t;e.bunBy=id;e.napT=0;return true}
/* a rabbit hops about and does nothing else */
function bunStep(e,dt){e.bunT=Math.max(0,e.bunT-dt);e.moving=false;e.wind=0;e.flash=Math.max(0,(e.flash||0)-dt);if(e.kx||e.ky){move(e,e.kx*dt,e.ky*dt);const k=Math.pow(.005,dt);e.kx*=k;e.ky*=k}e.bunW=(e.bunW||0)-dt;if(e.bunW<=0){e.bunW=rnd(.5,1.1);e.wa=rnd(TAU)}if(e.sp>0&&vxFrac(G.t*2.2)<.55){e.ang=e.wa;move(e,Math.cos(e.wa)*70*dt,Math.sin(e.wa)*70*dt);e.moving=true}if(!(e.bunT>0)){e.bunBy=0;G.fx.push({k:'hatpuff',x:Math.round(e.x),y:Math.round(e.y),r:26,t:.45,m:.45})}}
const vxFrac=v=>v-Math.floor(v);
/* Lullaby: the sound runs out from her in the first half of the song, and whoever it reaches falls asleep, once a song */
function lullStep(p){const K=KITNUM['Deep Siren'].lull,R=K.r*Math.min(1,(p.abil.armed||0)/(K.sing*.5)),seen=LULLED.get(p)||new Set();LULLED.set(p,seen);abilHolds(()=>{for(const e of G.enemies)if(!seen.has(e)&&holdable(e)&&dist(e,p)<=R+(e.r||14)){seen.add(e);nap(e,p,K)}})}
function nap(e,p,K){const id=p.id||1;if(e.pl){stunFor(e,K.t);e.zz=2;return}if(e.kind==='boss'){if(bossWarded(e))return;e.sleepyT=K.boss;e.sleepyX=1;e.napBy=id;text(e.x,e.y-(e.ah||80)-10,'SLEEPY','#bfe8ff',true);return}foeDrops(e);e.napT=K.t;e.napBy=id;e.bunT=0}
/* what a blow is worth on a rabbit, and on somebody asleep, whom it wakes. The bite of a poison or a fire wakes nobody */
function foeTakes(e){let k=1;const q=e.pl,tick=BLAZE_TICK||ARROW_TICK;if(e.bunT>0||q&&q.zz===1&&q.stunT>0)k=plus(KITNUM.Illusionist.rabbit.take);if(e.emptyT>0||q&&q.zz===5&&q.stunT>0)k=Math.max(k,plus(KITNUM['Soul Stealer'].lantern.take));
  if(!tick&&(e.napT>0||e.sleepyX||q&&q.zz===2&&q.stunT>0)){k*=KITNUM['Deep Siren'].lull.wake;e.napT=0;e.sleepyX=0;if(q)q.stunT=q.zz=0;text(e.x,e.y-(e.ah||60)-20,'WOKEN','#bfe8ff',true)}return k}
/* Laughing Gas */
const gasOf=(o,pass)=>kitAll().find(q=>abilBuff(q,'gas')&&!((o.fz||0)>60)&&Math.hypot(o.x-q.abil.x,o.y-q.abil.y)<=KITNUM['Toxin Alchemist'].gas.r&&(!pass||pass(q)));
const inGas=p=>!!gasOf(p,q=>G.players.includes(q));
function gasStep(p,dt){const a=p.abil,K=KITNUM['Toxin Alchemist'].gas,L=G.enemies.filter(e=>foeAlive(e)&&!e.buried&&!(e.fz>60)&&Math.hypot(e.x-a.x,e.y-a.y)<=K.r+(e.r||14));for(const e of L){if(e.pl){if(!perkGuard(e.pl,true))e.pl.gasT=.25}else{e.gasT=.25;e.gasBy=p.id||1}}
  a.gk=(a.gk||0)-dt;if(a.gk>0)return;a.gk=1;BLAZE_TICK=KIT_TICK=true;try{for(const e of L)if(foeAlive(e))hitEnemy(e,basicHit(p)*plus(K.dmg),0,0,true)}finally{BLAZE_TICK=KIT_TICK=false}}
/* laughing, it goes for whoever stands next to it. False when nobody does: then it fights as before */
function gasBrawl(e,dt){if(e.kind==='boss'||ccFixed(e))return false;let o=null,bd=130;for(const q of G.enemies){if(q===e||!foeAlive(q)||q.buried||q.kind==='sq_giver')continue;const d=dist(q,e);if(d<bd){bd=d;o=q}}if(!o)return false;
  e.wind=0;e.castT=0;if(e.mv)e.mv=null;e.ang=Math.atan2(o.y-e.y,o.x-e.x);e.slapT=(e.slapT===undefined?rnd(.2,.8):e.slapT)-dt;if(bd>e.r+o.r+8){move(e,Math.cos(e.ang)*e.sp*.8*dt,Math.sin(e.ang)*e.sp*.8*dt);e.walk=(e.walk||0)+dt*7;e.moving=true}
  else if(e.slapT<=0){e.slapT=1;e.atkShow=.25;const by=G.players.find(q=>(q.id||1)===e.gasBy),me=G.p;if(by){G.p=by;BLAZE_TICK=KIT_TICK=true;try{hitEnemy(o,basicHit(by)*KITNUM['Toxin Alchemist'].gas.slap,e.ang,60,true)}finally{BLAZE_TICK=KIT_TICK=false;G.p=me}}}return true}
/* One String: what one of them loses, the others lose a part of */
let STR_BUSY=false;
const strungBy=e=>e.str?kitAll().find(o=>(o.id||1)===e.str&&abilBuff(o,'string')):null;
function strShare(e,lost){if(STR_BUSY||!(lost>.05)||!e.str)return;const o=strungBy(e);if(!o){e.str=0;return}const d=lost*KITNUM.Puppeteer.string.k,me=G.p;STR_BUSY=true;try{for(const f of STRUNG.get(o)||[])if(f!==e&&f.str===e.str&&foeAlive(f)&&!bossWarded(f)){if(f.pl)f.hp=f.hp-d/VERSUS.k;else{f.hp-=d;f.flash=.11;f.lastD=d;if(f.shade)f.lastHit=G.t;dmgNum(f,d,false,'');bossPhaseCheck(f);if(f.hp<=0){G.p=o;killEnemy(f);G.p=me}}}}finally{STR_BUSY=false;G.p=me}}
/* Living Battery. It goes on by itself; if the one who carries it falls first, it blows up there and then */
function batteryStep(p,dt){const B=BATTERY.get(p);if(!B)return;if(B.w!==G.w||!B.e.dead&&!G.enemies.includes(B.e)){BATTERY.delete(p);batOff(B.e);return}/* another stage, or its carrier left */const K=KITNUM['Mad Scientist'].battery,e=B.e,up=foeAlive(e);if(up){B.x=e.x;B.y=e.y}B.t-=dt;B.tk-=dt;
  if(up&&B.tk<=0&&B.t>.05){B.tk=1;const d=basicHit(p)*plus(K.dmg),L=G.enemies.filter(o=>o!==e&&foeAlive(o)&&!o.buried&&dist(o,e)<=K.r+(o.r||14)).sort((a,b)=>dist(a,e)-dist(b,e));for(const o of L.slice(0,6))G.fx.push({k:'zap',x0:Math.round(e.x),y0:Math.round(e.y),x:Math.round(o.x),y:Math.round(o.y),t:.35,m:.35});BLAZE_TICK=KIT_TICK=true;try{for(const o of [e,...L])if(foeAlive(o))hitEnemy(o,d,Math.atan2(o.y-e.y,o.x-e.x),o===e?0:40,true)}finally{BLAZE_TICK=KIT_TICK=false}sfx('bolt')}
  if(up&&foeAlive(e)&&B.t>0)return;BATTERY.delete(p);batOff(e);const x=B.x,y=B.y;blast(x,y,K.blastR,basicHit(p)*K.blast,260,0);G.fx.push({k:'batblast',x:Math.round(x),y:Math.round(y),r:K.blastR,t:.8,m:.8});text(x,y-90,'OVERCHARGE','#a8fff4',true);shake(6);sfx('boom')}
/* the Tesla gun: from whoever is struck the lightning jumps on to the next one near, and on */
let HOPPING=false;
function shotHop(e,base){const s=SHOT_NOW,K=KITNUM['Mad Scientist'].hop;if(!s||!s.arc||HOPPING||BLAZE_TICK||ARROW_TICK||LV_BUSY)return;HOPPING=true;const seen=new Set([e]);let at=e;try{for(let i=0;i<s.arc;i++){let o=null,bd=K.r;for(const q of G.enemies){if(seen.has(q)||!foeAlive(q)||q.buried)continue;const d=dist(q,at);if(d<bd){bd=d;o=q}}if(!o)break;seen.add(o);G.fx.push({k:'zap',x0:Math.round(at.x),y0:Math.round(at.y),x:Math.round(o.x),y:Math.round(o.y),t:.3,m:.3});hitEnemy(o,base*K.k,Math.atan2(o.y-at.y,o.x-at.x),40,true);at=o}}finally{HOPPING=false}}
/* one enemy's turn: a sleepy or laughing boss takes it 30% slower, and with the rabbit ears on what it does hurts 30% less */
/* what is left of the blows of the one whose turn it is: a boss with the ears, and anybody a ghost has made weak (weakT). An opponent in Warzone has weakT on the player */
let EARS=1;
const weakK=o=>o&&o.weakT>0?KITNUM.Phantom.weak:1;
function weakFor(e,t){if(!holdable(e)||bossWarded(e))return false;const o=e.pl||e;if(e.pl&&(o.inv>0||perkGuard(o,true)))return false;o.weakT=Math.max(o.weakT||0,t);return true}
function foeTurn(e,dt){FOE_TURN=e;try{foeTurn0(e,dt)}finally{FOE_TURN=null}}
function foeTurn0(e,dt){for(const k of ['earT','sleepyT','gasT','dragT','weakT'])if(e[k]>0)e[k]=Math.max(0,e[k]-dt);if(!(e.sleepyT>0))e.sleepyX=0;if(e.str&&!strungBy(e))e.str=0;const k=(e.earT>0?KITNUM.Illusionist.rabbit.boss:1)*weakK(e);if(e.kind!=='boss'&&k===1){updateEnemy(e,dt);return}
  const slow=e.kind!=='boss'?1:(e.sleepyT>0?KITNUM['Deep Siren'].lull.slow:1)*(e.gasT>0?KITNUM['Toxin Alchemist'].gas.slow:1)*(e.dragT>0?e.dragK||1:1),n=G.shots.length,hz=G.hazards,h=hz.length;EARS=k;try{updateEnemy(e,dt*slow)}finally{if(k<1){for(const s of G.shots.slice(n))if(s.from==='e')s.dmg*=k;if(G.hazards===hz)for(const o of hz.slice(h))if(o.from==='e'&&o.dps)o.dps*=k}EARS=1}}
Object.assign(HELD_X,{
 /* a fan of three cards, one of five, and the whole pack in a storm ahead */
 Illusionist(p,t,k){const K=KITNUM.Illusionist,a=+p.face.toFixed(3),d=basicHit(p)*HELD_K*k;
  if(t<3){const n=K.cards[t-1];for(let i=0;i<n;i++){const o=i-(n-1)/2;heldShot(p,a+o*.035,{fx:'tcard',r:8,sp:600,life:.8,dmg:d/n,kb:70,off:o*4,tier:t,slowS:K.slows[t-1],nr:i,col:'255,140,210'})}}
  else{for(const e of G.enemies.slice())if(foeAlive(e)&&!e.buried&&inCone(p,e,K.storm.r,K.storm.arc)){hitEnemy(e,d,Math.atan2(e.y-p.y,e.x-p.x),180,true);if(!e.dead)e.slowT=Math.max(e.slowT||0,K.slows[2])}beastArea(q=>inCone(p,q,K.storm.r*.9,K.storm.arc));fenceArea(q=>dist(q,p)<=K.storm.r*.9&&angGap(Math.atan2(q.y-p.y,q.x-p.x),a)<K.storm.arc,p);G.fx.push({k:'cardstorm',x:Math.round(p.x),y:Math.round(p.y),a,len:K.storm.r,arc:K.storm.arc,t:.9,m:.9})}
  p.castT=.3;text(p.x,p.y-92,['','THREE CARDS','FIVE CARDS','CARD STORM'][t],'#ffb0dc',true);shake(1+t);sfx(t===3?'boom':'bolt')},
 /* a bolt of water, a wave that rolls ahead and pushes, a whirlpool round her */
 'Deep Siren'(p,t,k){const K=KITNUM['Deep Siren'],a=p.face,d=basicHit(p)*HELD_K*k;
  if(t===1)heldShot(p,a,{fx:'waterbolt',r:10,sp:600,life:.85,dmg:d,kb:120,tier:t,col:'110,230,255'});
  else if(t===2)heldShot(p,a,{fx:'seawave',r:30,sp:340,life:1,dmg:d,kb:200*plus(K.wave),pierce:99,tier:t,col:'90,200,255'});
  else{ringHit(p,p.x,p.y,K.pool,d,160);p.swing=.17;p.swingA=a;p.swingR=K.pool*.7;p.swingArc=3.1;G.fx.push({k:'whirlpool',x:Math.round(p.x),y:Math.round(p.y),r:K.pool,t:1,m:1})}
  p.atkT=p.atkDur=.28;text(p.x,p.y-92,['','WATER BOLT','WAVE','WHIRLPOOL'][t],'#9fe8ff',true);shake(1+t);sfx(t===1?'bolt':'splash');if(t===3)sfx('boom')},
 /* two flasks, three, and six that leave poison where they break */
 'Toxin Alchemist'(p,t,k){const K=KITNUM['Toxin Alchemist'],n=K.flasks[t-1],m=abilAim(p),a=Math.atan2(m.y-p.y,m.x-p.x),L=clamp(Math.hypot(m.x-p.x,m.y-p.y),120,340),d=basicHit(p)*HELD_K*k/n,x=p.x+Math.cos(a)*L,y=p.y+Math.sin(a)*L;
  for(let i=0;i<n;i++){const o=t<3?(i-(n-1)/2)*34:0,w=i*TAU/n,R=t<3?0:i?46:0;lobFlask(p,{x:x-Math.sin(a)*o+Math.cos(w)*R,y:y+Math.cos(a)*o+Math.sin(w)*R},d,{blast:85,sp:400,pool:t<3?0:K.pool.r,t:K.pool.t,dps:K.pool.k/(K.pool.t/.45)/10},'140,240,70')}
  p.castT=.3;text(p.x,p.y-92,['','TWO FLASKS','THREE FLASKS','PLAGUE RAIN'][t],'#c8ff9a',true);sfx('bolt');shake(1+t)},
 /* one puppet that punches from afar, both, and strings that lift somebody up and drop them */
 Puppeteer(p,t,k){const K=KITNUM.Puppeteer,a=p.face,d=basicHit(p)*HELD_K*k;
  if(t<3)for(const s of t===1?[0]:[-1,1])heldShot(p,a,{fx:'puppet',r:12,sp:560,life:.85,dmg:d/t,kb:170,off:s*13,tier:t,nr:s>0?1:0,slowS:K.slow,col:'237,147,255'});
  else{const m=abilAim(p),at=G.enemies.filter(e=>holdable(e)&&dist(e,p)<=K.lift.far).sort((u,v)=>Math.hypot(u.x-m.x,u.y-m.y)-Math.hypot(v.x-m.x,v.y-m.y))[0];if(at){hitEnemy(at,d,Math.atan2(at.y-p.y,at.x-p.x),0,true);if(!at.dead){stunFor(at,K.lift.stun);if(!at.pl&&ccTier(at)<2){at.thrN=1;throwFoe(at,.9)}}G.fx.push({k:'strlift',x:Math.round(at.x),y:Math.round(at.y),x0:Math.round(p.x),y0:Math.round(p.y),t:.95,m:.95})}else text(p.x,p.y-70,'Nobody near','#eab0ff')}
  p.castT=.3;text(p.x,p.y-92,['','PUPPET PUNCH','BOTH PUPPETS','LIFT AND DROP'][t],'#eab0ff',true);shake(1+t);sfx(t===3?'pull':'bolt')},
 /* lightning that jumps to more of them, and a ball of it that rolls slowly ahead */
 'Mad Scientist'(p,t,k){const K=KITNUM['Mad Scientist'],a=p.face,d=basicHit(p)*HELD_K*k;
  if(t<3)heldShot(p,a,{fx:'tesla',r:8+t*2,sp:640,life:.95,dmg:d,kb:110,tier:t,big:1,arc:K.jumps[t],col:'101,245,236'});else heldShot(p,a,{fx:'zapball',r:K.ball.r,sp:K.ball.sp,life:K.ball.t,dmg:d,kb:60,pierce:99,tier:t,col:'101,245,236'});
  p.atkT=p.atkDur=.25;text(p.x,p.y-92,['','TESLA BOLT','CHAIN LIGHTNING','BALL LIGHTNING'][t],'#a8fff4',true);muzzle(p.x+Math.cos(a)*30,p.y-24+Math.sin(a)*30,a,'plasma');shake(1+t);sfx(t===3?'boom':'bolt')}
});
Object.assign(KIT_ARM,{
 rabbit(p,ab){const K=KITNUM.Illusionist.rabbit;let n=0;p.abil.a=+(p.face||0).toFixed(3);abilHolds(()=>{for(const e of G.enemies)if(inCone(p,e,K.r,K.arc)&&bunny(e,p,K)){n++;G.fx.push({k:'hatpuff',x:Math.round(e.x),y:Math.round(e.y),r:34,t:.5,m:.5})}});p.castT=.35;G.fx.push({k:'hattrick',x:Math.round(p.x),y:Math.round(p.y),a:p.abil.a,len:K.r,arc:+K.arc.toFixed(3),t:.7,m:.7});kitFire(p,'f',null,null);text(p.x,p.y-96,n?'RABBIT TRICK':'Nobody ahead','#ffb0dc',true);fxAt(p.x,p.y-20,ab.col,16);shake(2);sfx('charge');sfx('heal')},
 lull(p,ab){LULLED.delete(p);p.castT=.5;G.fx.push({k:'lullopen',x:Math.round(p.x),y:Math.round(p.y),t:.8,m:.8});kitFire(p,'f',null,null);text(p.x,p.y-96,'LULLABY','#bfe8ff',true);fxAt(p.x,p.y,ab.col,12);sfx('charge');sfx('heal')},
 gas(p,ab){if(p.char==='Toxin Alchemist')bzCount(p);p.abil.x=Math.round(p.x);p.abil.y=Math.round(p.y);p.abil.gk=.4;p.castT=.35;G.fx.push({k:'gasopen',x:p.abil.x,y:p.abil.y,r:KITNUM['Toxin Alchemist'].gas.r,t:.7,m:.7,c:bzOwn(p,'Toxin Alchemist')});kitFire(p,'f',null,null);text(p.x,p.y-96,'LAUGHING GAS','#d8ff8a',true);fxAt(p.x,p.y,ab.col,20);shake(2);sfx('splash');sfx('pull')},
 string(p,ab){const K=KITNUM.Puppeteer.string,L=G.enemies.filter(e=>holdable(e)&&!(e.pl&&perkGuard(e.pl,true))&&dist(e,p)<=K.r+(e.r||14)).sort((a,b)=>dist(a,p)-dist(b,p)).slice(0,K.n),id=p.id||1;for(const e of L)e.str=id;STRUNG.set(p,L);p.kl={k:L.filter(e=>e.pl).map(e=>e.pl.id||1)};p.castT=.35;for(const e of L)G.fx.push({k:'strtie',x:Math.round(e.x),y:Math.round(e.y),x0:Math.round(p.x),y0:Math.round(p.y),t:.45,m:.45});kitFire(p,'f',null,null);text(p.x,p.y-96,L.length?'ONE STRING':'Nobody near','#eab0ff',true);shake(2);sfx('lock');sfx('pull')}
});
Object.assign(KIT_STEP,{lull:lullStep,gas:gasStep});
/* ---------- Step 5 of the 40 kits (owner 2026-12-31): Gravity Mage, Gravity Weaver, Voidwalker, Ice Archmage and Demon Knight. Their numbers are in KITNUM (kits.js) ----------
   All five run as p.abil, at the place where they were opened (x, y; x2, y2 for the second planet and the second door). done: the second press is spent, or there is none, and it
   runs its time by itself. What lies on an enemy only lasts while the ability renews it: fltT (floating, az says how high), dragT and dragK (a boss that is slowed); and slipT
   (it lies on the ice). An opponent in Warzone is held with stunT; zz 3 is floating, 4 is lying on the ice. */
const doneAbil=(q,fx)=>abilBuff(q,fx)&&!!q.abil.done;
/* is o on the side of q? G.players is only one's own side while a match is worked out (pvpAs), but everybody in the browser */
const sameSide=(q,o)=>!G.pvp||q.tm===o.tm;
const flat5=o=>!((o.fz||0)>60),near5=(o,a,r)=>flat5(o)&&Math.hypot(o.x-a.x,o.y-a.y)<=r;
/* the area where a friend jumps twice as high, and the ice on which a friend is fast */
const inZero=p=>kitAll().some(q=>doneAbil(q,'zero')&&sameSide(q,p)&&near5(p,q.abil,KITNUM['Gravity Mage'].zero.r));
const skates=p=>kitAll().some(q=>abilBuff(q,'lake')&&sameSide(q,p)&&near5(p,q.abil,KITNUM['Ice Archmage'].lake.r));
const dragFoe=(e,k)=>{if(bossWarded(e))return;e.dragT=.25;e.dragK=k};
/* a push still moves whoever is held */
function heldDrift(e,dt){e.moving=false;e.wind=0;e.flash=Math.max(0,(e.flash||0)-dt);if(e.kx||e.ky){move(e,e.kx*dt,e.ky*dt);const k=Math.pow(.005,dt);e.kx*=k;e.ky*=k}}
/* ---- Zero Gravity: all inside float, and fall when it is over ---- */
const FLOATED=new WeakMap();
function zeroStep(p,dt){const a=p.abil;if(!a.done)return;const K=KITNUM['Gravity Mage'].zero,L=G.enemies.filter(e=>holdable(e)&&near5(e,a,K.r+(e.r||14)));let seen=FLOATED.get(p);if(!seen||seen.a!==a.k){seen={a:a.k,s:new Set()};FLOATED.set(p,seen)}
  if(a.t<=dt){for(const e of L){const boss=e.kind==='boss';e.fltT=0;if(!e.pl)e.az=0;G.fx.push({k:'gravdrop',x:Math.round(e.x),y:Math.round(e.y),r:(e.r||14)+22,t:.5,m:.5});hitEnemy(e,basicHit(p)*K.dmg,G.t*7,0,true);if(!e.dead&&!boss&&!e.pl)stunFor(e,.4)}
    G.fx.push({k:'zerocrash',x:a.x,y:a.y,r:K.r,t:.8,m:.8});text(a.x,a.y-90,L.length?'GRAVITY IS BACK':'Nobody there','#e0b8ff',true);shake(8);sfx('boom');return}
  for(const e of L){if(e.kind==='boss'){dragFoe(e,K.slow);continue}
    if(e.pl){if(!seen.s.has(e)&&!perkGuard(e.pl,true)){seen.s.add(e);abilHolds(()=>stunFor(e,a.t/KITNUM.all.hold.k));e.zz=3}continue}if(ccFixed(e))continue;
    if(!(e.fltT>0)){foeDrops(e);e.flU=0}e.fltT=.25;e.airT=0;e.flU=(e.flU||0)+dt;const u=Math.min(1,e.flU/.45);e.flH=(K.lift*u*(2-u)+Math.sin(G.t*2.6+e.x*.05)*6*u)*Math.min(1,a.t/.16)}}
/* ---- Planet Clash: both fly to the middle and crush the lane between them ---- */
function clashStep(p,dt){const a=p.abil;if(!a.done||a.t>dt)return;const K=KITNUM['Gravity Weaver'].clash,x=Math.round((a.x+a.x2)/2),y=Math.round((a.y+a.y2)/2),in_=(o,r)=>flat5(o)&&segDist(o,a.x,a.y,a.x2,a.y2)<=K.w+r;let n=0;
  abilHolds(()=>{for(const e of G.enemies.slice())if(foeAlive(e)&&!e.buried&&in_(e,e.r||14)){n++;const b=Math.atan2(y-e.y,x-e.x);hitEnemy(e,basicHit(p)*K.dmg,b,0,true);if(e.dead)continue;if(e.kind!=='boss')stunFor(e,K.stun);if(!e.pl)pullFoe(e,x,y,.8)}});
  beastArea(q=>in_(q,0));fenceArea(q=>in_(q,0),{x,y});G.fx.push({k:'planetclash',x,y,x0:Math.round(a.x),y0:Math.round(a.y),x1:Math.round(a.x2),y1:Math.round(a.y2),r:K.w*1.6,t:.9,m:.9});text(x,y-100,n?'PLANET CLASH':'Missed','#e8c0ff',true);G.hitStop=Math.max(G.hitStop||0,.07);shake(9);sfx('boom')}
/* ---- Two Doors ---- */
const DOOR_NEAR=new WeakMap(),gatesOf=a=>[{x:a.x,y:a.y},{x:a.x2,y:a.y2}];
const roofAt=o=>!G.relax&&(!!G.safe&&havenInside(o)||bunkIn(o)||!!inTower(o));
/* the free place for a door nearest to where p aims, at most two metres from it. Not in a building, and not across the edge of a fight with a boss */
function gateSpot(p,at){const K=KITNUM.Voidwalker.doors,A=!G.pvp&&G.arena&&G.boss&&!G.boss.dead?G.arena:null,side=o=>!A||(Math.hypot(o.x-A.x,o.y-A.y)<A.r)===(Math.hypot(p.x-A.x,p.y-A.y)<A.r),a0=p.abil&&p.abil.fx==='doors'?p.abil:null;let to=at||clampRange(p,abilAim(p),K.far);/* the second one on the same spot (on a phone both go to the nearest enemy) stands beside him instead */if(a0&&!at&&Math.hypot(to.x-a0.x,to.y-a0.y)<K.apart){const w=Math.atan2(p.y-a0.y,p.x-a0.x);to={x:p.x+Math.cos(w)*70,y:p.y+Math.sin(w)*70}}
  for(let d=0;d<=K.slide;d+=16)for(let i=0;i<(d?12:1);i++){const o={x:Math.round(to.x+Math.cos(i*TAU/12)*d),y:Math.round(to.y+Math.sin(i*TAU/12)*d)};if(!blocked(o.x,o.y,16)&&!hardIn(o.x,o.y,12)&&!roofAt(o)&&side(o)&&!(a0&&Math.hypot(o.x-a0.x,o.y-a0.y)<K.apart))return o}return null}
const noDoor=p=>text(p.x,p.y-70,'No room here','#ffb080');
/* whoever steps into one comes out of the other, and has to step away before going back */
function gateStep(p){const a=p.abil,K=KITNUM.Voidwalker.doors;if(!a.done)return;const D=gatesOf(a);
  for(const o of [...G.enemies,...G.players]){const q=o.pl||(o.stats?o:null),key=q||o;if(q?q.deadT>0||q.respawnT>0||q.pet||q.dive||q.fz>0||leapH(q)>40||q.ashT>0||perkOn(q,'FrostGlobe')||perkOn(q,'LaneSpring'):!holdable(o)||o.kind==='boss'||ccFixed(o)||o.az>40)continue;
    const r=K.r+(o.r||14)*.4,i=D.findIndex(d=>Math.hypot(o.x-d.x,o.y-d.y)<=r+(DOOR_NEAR.has(key)?14:0));if(i<0){DOOR_NEAR.delete(key);continue}if(DOOR_NEAR.has(key))continue;
    const foe=!!o.pl||!q,b=D[1-i],w=q?(q.moving&&q.moveA!==undefined?q.moveA:q.face||0):Math.hypot(o.kx||0,o.ky||0)>60?Math.atan2(o.ky,o.kx):o.ang||0,x=b.x+Math.cos(w)*24,y=b.y+Math.sin(w)*24,at=blocked(x,y,o.r||13)?b:{x,y};DOOR_NEAR.set(key,1);
    if(foe){hitEnemy(o,basicHit(p)*plus(K.dmg),w,0,true);if(o.dead||!foeAlive(o))continue}
    if(q){const inv=q.inv||0;if(!loadPlace(q,at.x,at.y,0))continue;q.inv=Math.max(inv,.1)}else{const f=freeSpot(at.x,at.y,o.r||14);o.x=f.x;o.y=f.y;o.wind=0;o.pullT=0}
    for(const d of D)G.fx.push({k:'doorpass',x:d.x,y:d.y,t:.45,m:.45});sfxBy(q||p,'dash')}}
/* a shot that flies into one flies on out of the other, the same way, once */
function gateCarry(s,dt){if(s.dr||s.lob||!(s.life>0)||s.zd&&s.z>KITNUM.Voidwalker.doors.h)return false;const K=KITNUM.Voidwalker.doors;for(const q of kitAll()){if(!doneAbil(q,'doors'))continue;const D=gatesOf(q.abil),i=D.findIndex(d=>segDist(d,s.x,s.y+22,s.x+s.vx*dt,s.y+22+s.vy*dt)<=K.r+(s.r||4)*.5);if(i<0)continue;
    const b=D[1-i],v=Math.hypot(s.vx,s.vy)||1;G.shots.push(Object.assign({},s,{id:undefined,dr:1,x:b.x+s.vx/v*20,y:b.y-22+s.vy/v*20}));s.life=0;s.breaks=0;s.mir=0;s.pooled=true;G.fx.push({k:'doorpass',x:b.x,y:b.y,s:1,t:.3,m:.3});return true}return false}
/* ---- Frozen Lake ---- */
function lakeStep(p,dt){const a=p.abil,K=KITNUM['Ice Archmage'].lake,id=p.id||1;for(const e of G.enemies){if(!holdable(e))continue;const in_=near5(e,a,K.r+(e.r||14)*.5);if(e.kind==='boss'){if(in_)dragFoe(e,K.slow);continue}if(!in_){if(e.slBy===id)e.slBy=0;continue}
    if(e.slBy!==id){e.slBy=id;e.slN=rnd(.15,.5)}e.slN-=dt;if(e.slN>0)continue;e.slN+=K.every;if(e.pl&&(e.pl.fz>0||perkGuard(e.pl,true)))continue;
    BLAZE_TICK=KIT_TICK=true;try{hitEnemy(e,basicHit(p)*plus(K.slip),e.ang||0,0,true)}finally{BLAZE_TICK=KIT_TICK=false}if(e.dead||!foeAlive(e))continue;G.fx.push({k:'iceslip',x:Math.round(e.x),y:Math.round(e.y),t:.4,m:.4});
    if(e.pl){abilHolds(()=>stunFor(e,K.lie));e.zz=4}else if(!ccFixed(e)){foeDrops(e);e.slipT=K.lie;const w=e.ang||0;e.kx=(e.kx||0)+Math.cos(w)*150;e.ky=(e.ky||0)+Math.sin(w)*150}}}
/* ---- Hell's Duel: a ring that nobody and no shot gets through, round him and one other ---- */
const DUEL_FOE=new WeakMap();let FOE_TURN=null;
const duels=()=>{const P=kitAll();for(const q of P)if(q.abil&&q.abil.fx==='duel')return P.filter(q=>abilBuff(q,'duel'));return null};
const inDuel=(q,o)=>{const a=q.abil,pl=o.pl||(o.stats?o:null);if(pl===q||DUEL_FOE.get(q)===o)return true;return a.foe!==undefined&&(pl?!!a.pf&&(pl.id||1)===a.foe:!a.pf&&o.id===a.foe)};
/* one stands in a ring and the other does not */
const duelBars=(a,b)=>{const L=a&&b&&duels();return !!L&&L.some(q=>inDuel(q,a)!==inDuel(q,b))};
/* the strongest near p: a boss, then a villain or elite, then whoever has the most life */
function duelPick(p){const K=KITNUM['Demon Knight'].duel,L=duels()||[];return G.enemies.filter(e=>holdable(e)&&flat5(e)&&!concealed(e,p)&&dist(e,p)<=K.far+(e.kind==='boss'?e.r||0:0)&&!L.some(q=>inDuel(q,e))).sort((a,b)=>(b.kind==='boss')-(a.kind==='boss')||(a.pl?0:ccTier(b)-ccTier(a))||b.maxHp-a.maxHp||dist(a,p)-dist(b,p))[0]||null}
/* after every step of anybody: those two stay in, and everybody else stays out. Whoever already is on the wrong side can only get nearer to the right one */
function duelKeep(o,x0,y0){const L=duels();if(!L||!flat5(o)||o.dive)return false;const R0=KITNUM['Demon Knight'].duel.r,r=Math.min(o.r||13,40);let hit=false;for(const q of L){const a=q.abil,dx=o.x-a.x,dy=o.y-a.y,d=Math.hypot(dx,dy),d0=Math.hypot(x0-a.x,y0-a.y),m=inDuel(q,o),lim=m?Math.max(R0-r-4,d0):Math.min(R0+r+4,d0);
    if(d<1||(m?d<=lim:d>=lim))continue;const x=a.x+dx/d*lim,y=a.y+dy/d*lim;if(blocked(x,y,r)){o.x=x0;o.y=y0}else{o.x=x;o.y=y}hit=true}return hit}
const ringsAt=(x,y,L)=>L.map(q=>Math.hypot(x-q.abil.x,y-q.abil.y)<KITNUM['Demon Knight'].duel.r?1:0).join('');
function duelStops(s,dt){const L=duels();if(!L||!(s.life>0)||s.z>150)return false;if(ringsAt(s.x,s.y+22,L)===ringsAt(s.x+s.vx*dt,s.y+22+s.vy*dt,L))return false;s.life=0;s.breaks=0;s.mir=0;s.pooled=true;G.fx.push({k:'nova',x:Math.round(s.x),y:Math.round(s.y),r:14,t:.25,m:.25,c:ABILITY_FX.duel.col,a:0});return true}
function duelStep(p,dt){const a=p.abil,K=KITNUM['Demon Knight'].duel,e=DUEL_FOE.get(p),over=t=>{DUEL_FOE.delete(p);G.fx.push({k:'duelend',x:a.x,y:a.y,r:K.r,t:.6,m:.6});abilityEnd(p);if(t)text(p.x,p.y-96,t,'#ffb070',true)};
  if(e&&e.dead){over('DUEL WON');palHeal(p,p,K.heal);p.healFx=1;sfx('revive_done');return}if(!e||!foeAlive(e)||!e.pl&&!G.enemies.includes(e)||Math.hypot(e.x-a.x,e.y-a.y)>K.r+120){over('');return}
  e.tauntT=Math.max(e.tauntT||0,.5);e.tauntId=p.id||0;e.aware=true;
  for(const o of [...G.enemies,...kitAll()]){const q=o.pl||(o.stats?o:null);if(q&&o.pl||!flat5(o)||!q&&(!holdable(o)||ccFixed(o))||q&&(q.deadT>0||q.respawnT>0||q.dive))continue;const m=inDuel(p,o);if(o.kind==='boss')continue;const r=o.r||13,dx=o.x-a.x,dy=o.y-a.y,d=Math.hypot(dx,dy)||1,gap=m?d-(K.r-r-4):K.r+r+4-d;if(gap<=0)continue;const v=Math.min(gap,HOLY_OUT*dt)*(m?-1:1);move(o,(d>1?dx/d:1)*v,(d>1?dy/d:0)*v)}}
Object.assign(HELD_X,{
 /* a floating stone, three, and a heavy one from above where she aims */
 'Gravity Mage'(p,t,k){const K=KITNUM['Gravity Mage'],a=p.face,d=basicHit(p)*HELD_K*k;
  if(t<3){const n=t===1?1:3;for(let i=0;i<n;i++)heldShot(p,a,{fx:'gstone',r:t===1?12:10,sp:540,life:.95,dmg:d/n,kb:130,off:(i-(n-1)/2)*15,tier:t,nr:i,col:'214,150,255'})}
  else{const to=clampRange(p,abilAim(p),K.fall.far);ringHit(p,to.x,to.y,K.fall.r,d,60,e=>stunFor(e,K.stun));G.fx.push({k:'stonefall',x:Math.round(to.x),y:Math.round(to.y),r:K.fall.r,t:.95,m:.95})}
  p.castT=.3;text(p.x,p.y-92,['','FLOATING STONE','THREE STONES','HEAVY STONE'][t],'#e0b8ff',true);shake(t===3?6:1+t);sfx(t===3?'boom':'bolt')},
 /* a planet with a ring, two of them, and the ring alone, which saws through everybody */
 'Gravity Weaver'(p,t,k){const a=p.face,d=basicHit(p)*HELD_K*k;
  if(t<3)for(const s of t===1?[0]:[-1,1])heldShot(p,a,{fx:'rplanet',r:t===1?15:13,sp:400,life:1.25,dmg:d/t,kb:240,off:s*15,tier:t,nr:s>0?1:0,col:'200,150,255'});
  else heldShot(p,a,{fx:'ringsaw',r:24,sp:470,life:1.15,dmg:d,kb:90,pierce:99,tier:t,col:'255,214,130'});
  p.castT=.3;text(p.x,p.y-92,['','RINGED PLANET','TWO PLANETS','RING SAW'][t],'#e8c0ff',true);shake(1+t);sfx(t===3?'slash':'bolt')},
 /* three icicles, a row of spikes out of the ground, a snowstorm ahead */
 'Ice Archmage'(p,t,k){const K=KITNUM['Ice Archmage'],a=+p.face.toFixed(3),d=basicHit(p)*HELD_K*k,slow=e=>{e.slowT=Math.max(e.slowT||0,K.slows[t-1])};
  if(t===1)for(let i=-1;i<=1;i++)heldShot(p,a+i*.03,{fx:'icicle',r:8,sp:660,life:.8,dmg:d/3,kb:70,off:i*6,tier:t,nr:i+1,slowS:K.slows[0],col:'168,232,255'});
  else if(t===2){const S=K.spikes,x1=p.x+Math.cos(a)*S.len,y1=p.y+Math.sin(a)*S.len;for(const e of onLine(p.x,p.y,a,S.len,S.w))if(!e.buried&&(Math.cos(Math.atan2(e.y-p.y,e.x-p.x)-a)>0||dist(e,p)<(e.r||14)+(p.r||13))){hitEnemy(e,d,a,110,true);if(!e.dead)slow(e)}beastArea(q=>segDist(q,p.x,p.y,x1,y1)<S.w);fenceArea(q=>segDist(q,p.x,p.y,x1,y1)<S.w,p);G.fx.push({k:'icerow',x:Math.round(p.x),y:Math.round(p.y),a,len:S.len,w:S.w,t:1,m:1})}
  else{const S=K.storm,x=p.x+Math.cos(a)*S.at,y=p.y+Math.sin(a)*S.at;ringHit(p,x,y,S.r,d,70,slow);G.fx.push({k:'snowstorm',x:Math.round(x),y:Math.round(y),r:S.r,t:1.3,m:1.3})}
  p.castT=.3;text(p.x,p.y-92,['','ICICLES','ICE SPIKES','SNOWSTORM'][t],'#c8f0ff',true);shake(1+t);sfx(t===1?'bolt':'boom')},
 /* a wide burning cut, a longer one ahead, and the leap that was his ability */
 'Demon Knight'(p,t,k){const K=KITNUM['Demon Knight'],a=+p.face.toFixed(3),d=basicHit(p)*HELD_K*k,burn=e=>burnFor(e,p,d,K.burns[t-1]);
  if(t<3){const C=K.cuts[t-1];for(const e of G.enemies.slice())if(foeAlive(e)&&!e.buried&&inCone(p,e,C.r,C.arc)){hitEnemy(e,d,a,t===1?200:150,true);if(!e.dead)burn(e)}beastArea(q=>inCone(p,q,C.r*.9,C.arc));fenceArea(q=>dist(q,p)<=C.r*.9&&angGap(Math.atan2(q.y-p.y,q.x-p.x),a)<C.arc,p);G.fx.push({k:'hellcut',x:Math.round(p.x),y:Math.round(p.y),a,r:C.r,arc:C.arc,w:t,t:.6,m:.6})}
  else{const L=K.leap,to=clampRange(p,abilAim(p),L.far),o=overWay(p,to.x,to.y),x0=Math.round(p.x),y0=Math.round(p.y);p.x=o.x;p.y=o.y;p.inv=Math.max(p.inv||0,.35);ringHit(p,p.x,p.y,L.r,d,240,burn);G.fx.push({k:'hellslam',x:Math.round(p.x),y:Math.round(p.y),x0,y0,r:L.r,t:.9,m:.9});G.hitStop=Math.max(G.hitStop||0,.06)}
  p.swing=.17;p.swingA=a;p.swingR=t<3?K.cuts[t-1].r*.7:70;p.swingArc=t===2?.5:1.6;p.atkT=p.atkDur=.28;text(p.x,p.y-92,['','BURNING CUT','FIRE CUT','INFERNAL LEAP'][t],'#ffa060',true);shake(t===3?7:1+t);sfx(t===3?'boom':'slash')}
});
Object.assign(KIT_ARM,{
 clash(p,ab){const K=KITNUM['Gravity Weaver'].clash,to=clampRange(p,abilAim(p),K.far);p.abil.x=Math.round(to.x);p.abil.y=Math.round(to.y);p.castT=.35;G.fx.push({k:'planetset',x:p.abil.x,y:p.abil.y,t:.5,m:.5});text(p.x,p.y-96,'FIRST PLANET','#e8c0ff',true);fxAt(to.x,to.y,ab.col,10);sfx('charge')},
 doors(p,ab){const o=gateSpot(p)||{x:Math.round(p.x),y:Math.round(p.y)};p.abil.x=o.x;p.abil.y=o.y;p.abil.a=+(p.face||0).toFixed(2);p.castT=.35;G.fx.push({k:'dooropen',x:o.x,y:o.y,t:.6,m:.6});text(p.x,p.y-96,'FIRST DOOR','#c8a8ff',true);sfx('pull')},
 lake(p,ab){p.abil.x=Math.round(p.x);p.abil.y=Math.round(p.y);p.castT=.35;G.fx.push({k:'lakeopen',x:p.abil.x,y:p.abil.y,r:KITNUM['Ice Archmage'].lake.r,t:.8,m:.8});text(p.x,p.y-96,'FROZEN LAKE','#c8f0ff',true);fxAt(p.x,p.y,ab.col,18);shake(3);sfx('charge');sfx('splash')},
 duel(p,ab){const K=KITNUM['Demon Knight'].duel,e=duelPick(p),a=p.abil;if(!e){p.abil=null;p.abilT=0;return}const boss=e.kind==='boss',mid={x:(e.x+p.x)/2,y:(e.y+p.y)/2};let c=boss?{x:e.x,y:e.y}:mid;
   if(dist(p,c)>K.r-20){const w=Math.atan2(p.y-c.y,p.x-c.x),o=overWay(p,c.x+Math.cos(w)*(K.r-45),c.y+Math.sin(w)*(K.r-45));if(Math.hypot(o.x-c.x,o.y-c.y)<K.r-10){G.fx.push({k:'pounce',x0:p.x,y0:p.y,x1:o.x,y1:o.y,t:.3,m:.3});p.x=o.x;p.y=o.y}else c=mid}
   a.x=Math.round(c.x);a.y=Math.round(c.y);a.done=1;if(G.pvp)a.t=K.pvp;if(e.pl){a.pf=1;a.foe=e.pl.id||1}else a.foe=e.id;DUEL_FOE.set(p,e);p.atkT=p.atkDur=.35;G.fx.push({k:'duelopen',x:a.x,y:a.y,r:K.r,t:.7,m:.7});text(p.x,p.y-96,"HELL'S DUEL",'#ff8a50',true);text(e.x,e.y-(e.ah||70)-14,'CHALLENGED','#ffb070',true);shake(6);sfx('boom');sfx('charge')}
});
/* what stops the press before anything is spent */
const kitCant=(p,ab)=>ab.fx==='duel'?roofAt(p)?'Not in a building':duelPick(p)?'':'Nobody to challenge':ab.fx==='doors'&&!gateSpot(p)?'No room here':ab.fx==='lantern'&&!soulsNear(p).length?'No soul near':['tree','bees','possess'].includes(ab.fx)&&(p.rideWith||p.rw>0)?'Not while riding':ab.fx==='tree'&&roofAt(p)?'Not in a building':ab.fx==='possess'&&!hostPick(p)?'Nobody near':'';
Object.assign(KIT_STEP,{zero:zeroStep,clash:clashStep,doors:gateStep,lake:lakeStep,duel:duelStep});
/* ---------- Step 6 of the 40 kits (owner 2026-12-31): Prodigy, Blood Reaper, Chrono Thief and Soul Stealer. Their numbers are in KITNUM (kits.js) ----------
   What lies on an enemy: bldT, bldD and bldBy (it bleeds; on a player in Warzone bldT is copied to the player, to be seen) and emptyT, emBy (its soul is in the lantern: it stands
   still). An opponent in Warzone is held with stunT, zz 5. p.btN counts the Prodigy's hits up to the one that sparks. */
/* ---- Bleeding: like a poison, once a second ---- */
const bldOff=e=>{e.bldT=0;e.bldD=0;e.bldBy=0;if(e.pl)e.pl.bldT=0};
function bldFor(e,p,d,t){if(!foeAlive(e))return;const id=p.id||1,B=d*KITNUM['Blood Reaper'].bleed;if(e.bldT>0&&e.bldBy!==id&&e.bldD*e.bldT>B*t)return;if(!(e.bldT>0)||e.bldBy!==id){e.bldD=0;e.bldTk=1}e.bldT=Math.max(e.bldBy===id&&e.bldT||0,t);e.bldBy=id;e.bldD=+Math.max(e.bldD||0,B).toFixed(2);if(e.pl)e.pl.bldT=e.bldT}
function bldStep(p,dt){const id=p.id||1;for(const e of G.enemies.slice()){if(!(e.bldT>0)||e.bldBy!==id)continue;if(!foeAlive(e)){bldOff(e);continue}e.bldT=Math.max(0,e.bldT-dt);e.bldTk=(e.bldTk||0)-dt;if(e.bldTk<=.01){e.bldTk=1;ARROW_TICK=KIT_TICK=true;try{hitEnemy(e,e.bldD,0,0,false)}finally{ARROW_TICK=KIT_TICK=false}}if(!(e.bldT>0)||e.dead)bldOff(e);else if(e.pl)e.pl.bldT=e.bldT}}
/* ---- Three Strikes: abil.n is the ball that is coming (1 to 3) and abil.u the seconds until it is there; below 0 it is flying past ---- */
const BATTER=new WeakMap();
function nextBall(p,n){const K=KITNUM.Prodigy.strikes;if(n>K.n){abilityEnd(p);BATTER.delete(p);return}p.abil.n=n;p.abil.u=K.rest+K.fly;const r=Math.random();/* an AI player hits six of ten in time, two late, and lets two go by */BATTER.set(p,{lock:0,at:r<.6?rnd(-.12,.18):r<.8?-.34:-9})}
function strikeStep(p,dt){const a=p.abil,K=KITNUM.Prodigy.strikes;let B=BATTER.get(p);if(!B)BATTER.set(p,B={lock:0,at:0});B.lock-=dt;a.u=+(a.u-dt).toFixed(3);if(p.ai&&a.u<=B.at)strikeSwing(p);else if(a.u<-K.miss){text(p.x,p.y-84,'Missed','#c8c8d0');nextBall(p,a.n+1)}}
/* the attack button, or Ability once more */
const strikeAsk=p=>{if(!p.ai)strikeSwing(p)};
function strikeSwing(p){const a=p.abil,K=KITNUM.Prodigy.strikes,B=BATTER.get(p);if(!B||B.lock>0||p.stunT>0||p.webT>0||p.grabT>0||p.guard||p.fz>0&&p.cl)return;p.swing=.17;p.swingA=p.face;p.swingR=72;p.swingArc=1.3;p.atkT=p.atkDur=.28;sfx('slash');
  if(a.u>K.early){B.lock=K.lock;if(a.u<K.fly)text(p.x,p.y-84,'Too early','#ffd0a0');return}
  const ok=a.u>=-K.late,n=a.n,ang=p.face,len=beamReach(p,ang,K.len),N=ok?K.hits[n-1]:K.slow,hx=Math.cos(ang),hy=Math.sin(ang);let c=0;if(!(p.fz>0)){for(const e of onLine(p.x,p.y,ang,len,K.w)){if(e.buried||(e.x-p.x)*hx+(e.y-p.y)*hy<0&&dist(e,p)>(e.r||14)+(p.r||13))continue;c++;hitEnemy(e,basicHit(p)*N,ang,ok?220:100,true)}const x1=p.x+hx*len,y1=p.y+hy*len;beastArea(q=>segDist(q,p.x,p.y,x1,y1)<K.w);fenceArea(q=>segDist(q,p.x,p.y,x1,y1)<K.w,p)}
  G.fx.push({k:'homerun',x:Math.round(p.x),y:Math.round(p.y),a:+ang.toFixed(3),len:Math.round(len),n:ok?n:0,t:.6,m:.6});text(p.x,p.y-96,ok?['','STRIKE ONE','STRIKE TWO','HOME RUN'][n]:'LATE',ok?'#ffe98a':'#c8c8d0',true);if(ok&&c)G.hitStop=Math.max(G.hitStop||0,.05);shake(ok?2+n*2:1);sfx('bolt');if(ok)sfx('boom');nextBall(p,n+1)}
/* ---- Blood Price ---- */
const bleeders=p=>G.enemies.filter(e=>foeAlive(e)&&!e.buried&&e.bldT>0&&dist(e,p)<=KITNUM['Blood Reaper'].price.far+(e.r||14));
function payBlood(p){const K=KITNUM['Blood Reaper'].price,low=p.s.maxHp*K.keep/100,h=Math.min(p.s.maxHp*K.cost/100,p.hp-low);if(!(h>0))return;p.hp-=h;text(p.x,p.y-72,'-'+Math.round(h),'#ff5a68')}
/* ---- Soul Lantern: abil.n is how many souls are left in it ---- */
const soulsOf=p=>abilBuff(p,'lantern')?p.abil.n||0:0;
const soulsNear=p=>{const K=KITNUM['Soul Stealer'].lantern;return G.enemies.filter(e=>holdable(e)&&!bossWarded(e)&&!(e.pl&&(e.pl.inv>0||perkGuard(e.pl,true)))&&dist(e,p)<=K.far+(e.r||14)).sort((a,b)=>dist(a,p)-dist(b,p)).slice(0,K.n)};
/* a friend who lies on the ground near her; in Warzone one who waits to come back */
const fallenBy=(p,r=KITNUM['Soul Stealer'].lantern.raise.r)=>soulsOf(p)>0?G.players.filter(q=>q!==p&&!q.summon&&!q.pet&&(q.deadT>0||G.pvp&&q.respawnT>0)&&dist(q,p)<=r&&sameFloor(p,q)).sort((a,b)=>dist(a,p)-dist(b,p))[0]||null:null;
function soulRaise(p,q){p.abil.n--;q.windDown=false;revive(q);if(G.pvp)q.inv=VERSUS.safe;q.healFx=1;achievementUnlock(p,'revive');threatHeal(p,q.s.maxHp*.35);G.fx.push({k:'soulraise',x:Math.round(q.x),y:Math.round(q.y),x0:Math.round(p.x),y0:Math.round(p.y),t:1,m:1});text(q.x,q.y-90,'BACK TO LIFE','#e0c0ff',true);shake(3)}
function lanternStep(p,dt){const q=p.ai&&fallenBy(p);if(!q)return;p.abil.w=(p.abil.w||0)+dt;if(p.abil.w<.5)return;p.abil.w=0;soulRaise(p,q)}
Object.assign(HELD_X,{
 /* a quick swing, a slide like into a base (the lunge, a longer one), and a full spin with the bat */
 Prodigy(p,t,k){const K=KITNUM.Prodigy,a=+p.face.toFixed(3),d=basicHit(p)*HELD_K*k,x=Math.round(p.x),y=Math.round(p.y);
  if(t===2){p.lungeT=K.slide;p.lungeA=a;p.lungeK=HELD_K*k/LUNGE.mul;LUNGE_HIT.set(p,new Set());p.atkT=p.atkDur=K.slide;G.fx.push({k:'baseslide',x,y,a,len:Math.round(K.slide*LUNGE.speed),t:.7,m:.7})}
  else{if(t===1){const C=K.swing;for(const e of G.enemies.slice())if(foeAlive(e)&&!e.buried&&inCone(p,e,C.r,C.arc))hitEnemy(e,d,a,K.kbs[0],true);beastArea(q=>inCone(p,q,C.r*.9,C.arc));fenceArea(q=>dist(q,p)<=C.r*.9&&angGap(Math.atan2(q.y-p.y,q.x-p.x),a)<C.arc,p)}else ringHit(p,p.x,p.y,K.spin,d,K.kbs[1]);G.fx.push({k:'batswing',x,y,a,r:t===1?K.swing.r:K.spin,w:t,t:.5,m:.5});p.swing=.17;p.swingA=a;p.swingR=70;p.swingArc=t===3?3.1:1.4;p.atkT=p.atkDur=.28}
  text(p.x,p.y-92,['','QUICK SWING','SLIDE','FULL SPIN'][t],'#ffe98a',true);shake(1+t);sfx(t===2?'dash':'slash');if(t===3)sfx('boom')},
 /* two wide cuts and a full circle; all of them bleed */
 'Blood Reaper'(p,t,k){const K=KITNUM['Blood Reaper'],a=+p.face.toFixed(3),d=basicHit(p)*HELD_K*k,cut=e=>bldFor(e,p,d,K.bleeds[t-1]),C=K.cuts[t-1];
  if(t<3){for(const e of G.enemies.slice())if(foeAlive(e)&&!e.buried&&inCone(p,e,C.r,C.arc)){hitEnemy(e,d,a,150,true);if(!e.dead)cut(e)}beastArea(q=>inCone(p,q,C.r*.9,C.arc));fenceArea(q=>dist(q,p)<=C.r*.9&&angGap(Math.atan2(q.y-p.y,q.x-p.x),a)<C.arc,p)}else ringHit(p,p.x,p.y,K.spin,d,160,cut);
  G.fx.push({k:'reapcut',x:Math.round(p.x),y:Math.round(p.y),a,r:t<3?C.r:K.spin,arc:t<3?C.arc:3.1,w:t,t:.6,m:.6});p.swing=.17;p.swingA=a;p.swingR=84;p.swingArc=t<3?1.5:3.1;p.atkT=p.atkDur=.3;text(p.x,p.y-92,['','DEEP CUT','DEEPER CUT','RED CIRCLE'][t],'#ff8a90',true);shake(1+t);sfx('slash');if(t===3)sfx('boom')},
 /* a cog, a clock hand that slows, and an hourglass that breaks where he aims */
 'Chrono Thief'(p,t,k){const K=KITNUM['Chrono Thief'],a=p.face,d=basicHit(p)*HELD_K*k;
  if(t<3)heldShot(p,a,{fx:t===1?'cog':'clockhand',r:9+t,sp:t===1?640:560,life:1,dmg:d,kb:130,tier:t,slowS:t===2?K.slows[0]:K.slow,col:'255,208,96'});
  else{const to=clampRange(p,abilAim(p),K.glass.far);ringHit(p,to.x,to.y,K.glass.r,d,60,e=>{if(e.kind!=='boss')e.slowT=Math.max(e.slowT||0,K.slows[1])});G.fx.push({k:'hourglass',x:Math.round(to.x),y:Math.round(to.y),r:K.glass.r,t:1.1,m:1.1})}
  p.castT=.3;text(p.x,p.y-92,['','COG SHOT','CLOCK HAND','BROKEN HOURGLASS'][t],'#ffe08a',true);shake(1+t);sfx(t===3?'boom':'shot')},
 /* one ghost, two, and three that bite all round her */
 'Soul Stealer'(p,t,k){const K=KITNUM['Soul Stealer'],a=p.face,d=basicHit(p)*HELD_K*k,x=Math.round(p.x),y=Math.round(p.y);
  if(t<3){const n=K.ghosts[t-1];for(let i=0;i<n;i++)heldShot(p,a,{fx:'bigghost',r:12,sp:470,life:1.1,dmg:d/n,kb:90,off:(i-(n-1)/2)*26,tier:t,nr:i,slowS:K.slow,col:'200,150,255'})}
  else{ringHit(p,p.x,p.y,K.bite.r,d,30,e=>stunFor(e,K.bite.hold));G.fx.push({k:'ghostbite',x,y,r:K.bite.r,t:1,m:1})}
  p.castT=.3;text(p.x,p.y-92,['','ONE GHOST','TWO GHOSTS','THREE GHOSTS'][t],'#e0c0ff',true);shake(1+t);sfx(t===3?'boom':'bolt')}
});
Object.assign(KIT_ARM,{
 strikes(p,ab){nextBall(p,1);p.castT=.2;text(p.x,p.y-96,'THREE STRIKES','#ffe98a',true);fxAt(p.x,p.y,ab.col,14);sfx('charge')},
 price(p,ab){p.castT=.35;G.fx.push({k:'priceopen',x:Math.round(p.x),y:Math.round(p.y),t:.7,m:.7});text(p.x,p.y-96,'BLOOD PRICE','#ff7a84',true);fxAt(p.x,p.y,ab.col,18);shake(3);sfx('charge');sfx('splash')},
 lantern(p,ab){const K=KITNUM['Soul Stealer'].lantern,L=soulsNear(p),id=p.id||1;p.abil.n=L.length;p.castT=.45;abilHolds(()=>{for(const e of L){G.fx.push({k:'soulpull',x:Math.round(e.x),y:Math.round(e.y),x1:Math.round(p.x),y1:Math.round(p.y),t:.8,m:.8});if(e.pl){stunFor(e,K.stand);e.zz=5}else if(e.kind!=='boss'){foeDrops(e);e.emptyT=K.stand;e.emBy=id;e.napT=e.bunT=0}}});text(p.x,p.y-96,L.length+(L.length===1?' SOUL':' SOULS'),'#e0c0ff',true);fxAt(p.x,p.y-20,ab.col,16);shake(3);sfx('pull');sfx('charge')}
});
Object.assign(KIT_STEP,{strikes:strikeStep,lantern:lanternStep});
/* ---------- Step 7 of the 40 kits (owner 2027-01-01): Druid, Swarm Queen and Phantom. Their numbers are in KITNUM (kits.js) ----------
   All three turn into something else, which is p.abil: a tree that stands where it is, a cloud of bees, and a ghost inside an enemy. What goes with it ends in formEnd. */
const treeOn=p=>abilBuff(p,'tree'),beesOn=p=>abilBuff(p,'bees'),hostOn=p=>abilBuff(p,'possess');
/* ---- Great Tree: every press of attack swings all the branches, and held down they swing on ---- */
function treeSwing(p){const K=KITNUM.Druid.tree,cd=Math.max(.42,WEAPONS.herb.cd)*cdMulOf(p)/hasteOf(p);p.cd.slash=cd;p.atkT=p.atkDur=Math.min(.34,cd);ringHit(p,p.x,p.y,K.r,basicHit(p)*plus(K.dmg),150);G.fx.push({k:'branches',x:Math.round(p.x),y:Math.round(p.y),a:+(p.face||0).toFixed(2),r:K.r,t:.42,m:.42});shake(2);sfx('slash')}
function treeStep(p,dt){const a=p.abil,K=KITNUM.Druid.tree;a.hk=(a.hk===undefined?1:a.hk)-dt;if(a.hk>.01)return;a.hk=1;for(const q of kitPals(p,K.r))if(sameFloor(p,q))palHeal(p,q,K.heal)}
/* ---- Body of Bees: nothing touches her, and whoever she flies through is stung. abil.c: the fallen friend the bees carry ---- */
const STUNG=new WeakMap();
const beesLift=p=>G.pvp?null:G.players.find(q=>q!==p&&!q.summon&&!q.pet&&q.deadT>0&&sameFloor(p,q)&&dist(q,p)<=KITNUM['Swarm Queen'].body.lift&&!G.players.some(o=>o!==p&&beesOn(o)&&o.abil.c===(q.id||1)))||null;
function beesStep(p,dt){const K=KITNUM['Swarm Queen'].body,a=p.abil;let seen=STUNG.get(p);if(!seen)STUNG.set(p,seen=new Map());p.inv=Math.max(p.inv||0,.12);
  for(const e of G.enemies.slice()){if(!foeAlive(e)||e.buried||dist(e,p)>K.r+(e.r||14)||(seen.get(e)||0)>G.t||p.fz>0)continue;seen.set(e,G.t+K.again);const d=basicHit(p)*plus(K.dmg);hitEnemy(e,d,Math.atan2(e.y-p.y,e.x-p.x),0,true);if(!e.dead)poisonFor(e,p,d,KITNUM['Swarm Queen'].poison);G.fx.push({k:'beesting',x:Math.round(e.x),y:Math.round(e.y),t:.35,m:.35})}
  let q=a.c&&G.players.find(q=>(q.id||1)===a.c);if(q&&!(q.deadT>0)){q=null;a.c=0}if(!q&&(q=beesLift(p))){a.c=q.id||1;text(q.x,q.y-60,'LIFTED','#ffe98a',true);sfx('pull')}
  if(q){q.x=p.x;q.y=p.y;q.deadT+=dt;q.inv=Math.max(q.inv||0,.2)/* up there they bleed no further and nobody hits them */}}
function beesDrop(p){const id=p.abil.c,q=id&&G.players.find(q=>(q.id||1)===id);p.abil.c=0;if(!q||!(q.deadT>0))return;const o=dryNear(p.x,p.y,q.r||13),s=freeSpot(o.x,o.y,q.r||13);q.x=s.x;q.y=s.y;G.fx.push({k:'beesdown',x:Math.round(s.x),y:Math.round(s.y),t:.6,m:.6})}
/* ---- Possession: the enemy she is in waits outside the list of enemies (HOST), and abil.as tells every browser how it looks. Without a burst it comes back as it was, dazed for a moment ---- */
const HOST=new WeakMap(),HOST_LOOK=['name','art','ah','r','mob','role','vill','elite','shade','lvl','fs','kind','owner'];
const hostPick=p=>{const A=!G.pvp&&G.boss&&!G.boss.dead&&G.arena,inA=o=>!!A&&Math.hypot(o.x-A.x,o.y-A.y)<A.r;/* nobody flies in or out of a boss's ring */let b=null,bd=KITNUM.Phantom.possess.far;for(const e of G.enemies){if(!holdable(e)||bossWarded(e)||concealed(e,p)||e.sq||e.fleshSplit||e.role==='mushroom'||e.pl&&(e.pl.inv>0||e.pl.respawnT>0||perkGuard(e.pl,true)))continue;const d=dist(e,p)-(e.kind==='boss'?e.r||0:0);if(d>bd||inA(p)!==inA(e))continue;bd=d;b=e}return b};
const hostFixed=e=>!!e.pl||e.kind==='boss';
function hostOut(p){const e=HOST.get(p);HOST.delete(p);if(!e||G.pvp)return null;const o=freeSpot(p.x,p.y,e.r||14);e.x=o.x;e.y=o.y;e.kx=e.ky=0;e.ang=p.face||0;e.aware=true;if(!G.enemies.includes(e))G.enemies.push(e);return e}
/* what goes with one of the three forms, when it ends in any way */
function formEnd(p){if(!p.abil)return;if(beesOn(p)){beesDrop(p);STUNG.delete(p);G.fx.push({k:'beesin',x:Math.round(p.x),y:Math.round(p.y),t:.5,m:.5})}else if(treeOn(p))G.fx.push({k:'treedown',x:Math.round(p.x),y:Math.round(p.y),t:.7,m:.7});else if(hostOn(p)){const e=hostOut(p);if(e){foeDrops(e);stunFor(e,KITNUM.Phantom.possess.daze);G.fx.push({k:'possout',x:Math.round(p.x),y:Math.round(p.y),t:.5,m:.5})}}}
Object.assign(HELD_X,{
 /* a thorn whip ahead, roots that hold one of them, and flowers all round that heal her friends */
 Druid(p,t,k){const K=KITNUM.Druid,a=+p.face.toFixed(3),d=basicHit(p)*HELD_K*k,x=Math.round(p.x),y=Math.round(p.y);
  if(t===1){const C=K.whip;for(const e of G.enemies.slice())if(foeAlive(e)&&!e.buried&&inCone(p,e,C.r,C.arc))hitEnemy(e,d,a,140,true);beastArea(q=>inCone(p,q,C.r*.9,C.arc));fenceArea(q=>dist(q,p)<=C.r*.9&&angGap(Math.atan2(q.y-p.y,q.x-p.x),a)<C.arc,p);G.fx.push({k:'thornwhip',x,y,a,r:C.r,arc:C.arc,t:.5,m:.5})}
  else if(t===2){const m=abilAim(p),at=G.enemies.filter(e=>holdable(e)&&dist(e,p)<=K.roots.far).sort((u,v)=>Math.hypot(u.x-m.x,u.y-m.y)-Math.hypot(v.x-m.x,v.y-m.y))[0];if(at){hitEnemy(at,d,Math.atan2(at.y-p.y,at.x-p.x),0,true);if(!at.dead)stunFor(at,K.roots.hold);G.fx.push({k:'rootup',x:Math.round(at.x),y:Math.round(at.y),r:(at.r||14)+12,t:K.roots.hold+.3,m:K.roots.hold+.3})}else text(p.x,p.y-70,'Nobody near','#a8f0a0')}
  else{ringHit(p,p.x,p.y,K.bloom.r,d,120);for(const q of kitPals(p,K.bloom.r))if(q!==p&&sameFloor(p,q))palHeal(p,q,K.bloom.heal);G.fx.push({k:'flowers',x,y,r:K.bloom.r,t:1.3,m:1.3})}
  p.castT=.3;text(p.x,p.y-92,['','THORN WHIP','ROOTS','FULL BLOOM'][t],'#b8f6a0',true);shake(1+t);sfx(t===1?'slash':t===2?'pull':'boom');if(t===3)sfx('heal')},
 /* three bees, six that poison, and the whole hive */
 'Swarm Queen'(p,t,k){const K=KITNUM['Swarm Queen'],a=p.face,d=basicHit(p)*HELD_K*k;
  if(t<3){const n=K.bees[t-1];for(let i=0;i<n;i++){const o=i-(n-1)/2;heldShot(p,a+o*.012,{fx:'bee',r:8,sp:520+(i%2)*40,life:1,dmg:d/n,kb:50,off:o*5,tier:t,nr:i,psn:t===2?K.long:undefined,col:'255,214,60'})}}
  else{ringHit(p,p.x,p.y,K.hive,d,90);G.fx.push({k:'hiveburst',x:Math.round(p.x),y:Math.round(p.y),r:K.hive,t:1.1,m:1.1})}
  p.castT=.3;text(p.x,p.y-92,['','THREE BEES','SIX BEES','THE HIVE BURSTS'][t],'#ffe98a',true);shake(1+t);sfx(t===3?'boom':'bolt')},
 /* a cold hand, a big ghost orb through a whole line, and a scream all round that makes them weak */
 Phantom(p,t,k){const K=KITNUM.Phantom,a=+p.face.toFixed(3),d=basicHit(p)*HELD_K*k,x=Math.round(p.x),y=Math.round(p.y);
  if(t===1){const C=K.touch;for(const e of G.enemies.slice())if(foeAlive(e)&&!e.buried&&inCone(p,e,C.r,C.arc)){hitEnemy(e,d,a,80,true);if(!e.dead)e.slowT=Math.max(e.slowT||0,K.slow[0])}beastArea(q=>inCone(p,q,C.r*.9,C.arc));fenceArea(q=>dist(q,p)<=C.r*.9&&angGap(Math.atan2(q.y-p.y,q.x-p.x),a)<C.arc,p);G.fx.push({k:'coldtouch',x,y,a,r:C.r,t:.6,m:.6})}
  else if(t===2)heldShot(p,a,{fx:'bigorb',r:17,sp:430,life:1.35,dmg:d,kb:60,pierce:99,slowS:K.slow[1],tier:t,col:'140,255,196'});
  else{ringHit(p,p.x,p.y,K.scream.r,d,160,e=>weakFor(e,K.scream.t));G.fx.push({k:'scream',x,y,r:K.scream.r,t:1,m:1})}
  p.castT=.3;text(p.x,p.y-92,['','COLD TOUCH','GREAT ORB','GHOST SCREAM'][t],'#a8ffd0',true);shake(1+t);sfx(t===3?'boom':t===1?'pull':'bolt')}
});
Object.assign(KIT_ARM,{
 tree(p,ab){p.abil.done=1;p.abil.a=+(p.face||0).toFixed(2);p.holdT=p.chg=p.chgTier=0;p.dashT=p.lungeT=0;p.lz=p.lv=0;G.fx.push({k:'treeup',x:Math.round(p.x),y:Math.round(p.y),r:ab.r,t:.8,m:.8});text(p.x,p.y-96,'GREAT TREE','#b8f6a0',true);fxAt(p.x,p.y,ab.col,24);shake(5);sfx('boom');sfx('heal')},
 bees(p,ab){p.abil.done=1;if(G.pvp)p.abil.t=KITNUM['Swarm Queen'].body.pvp;p.abil.c=0;p.holdT=p.chg=p.chgTier=0;STUNG.delete(p);G.fx.push({k:'beesout',x:Math.round(p.x),y:Math.round(p.y),t:.5,m:.5});text(p.x,p.y-96,'BODY OF BEES','#ffe98a',true);fxAt(p.x,p.y,ab.col,24);shake(3);sfx('pull');sfx('charge')},
 possess(p,ab){const K=KITNUM.Phantom.possess,e=hostPick(p);if(!e){p.abil=null;p.abilT=0;return}const x0=Math.round(p.x),y0=Math.round(p.y);p.castT=.3;G.fx.push({k:'possfly',x:Math.round(e.x),y:Math.round(e.y),x0,y0,t:.5,m:.5});shake(3);sfx('pull');sfx('charge');
  if(hostFixed(e)){p.abil=null;weakFor(e,K.weak);text(e.x,e.y-(e.ah||70)-14,'WEAKER','#a8ffd0',true);return}
  foeDrops(e);e.bunT=e.napT=e.emptyT=0;HOST.set(p,e);G.enemies=G.enemies.filter(o=>o!==e);p.x=e.x;p.y=e.y;p.inv=Math.max(p.inv||0,.4);const as={};for(const k of HOST_LOOK)if(e[k]!==undefined&&e[k]!==false)as[k]=e[k];p.abil.as=as;text(p.x,p.y-96,'POSSESSED','#a8ffd0',true);fxAt(p.x,p.y-20,ab.col,20)}
});
Object.assign(KIT_STEP,{tree:treeStep,bees:beesStep});
/* an AI player in her bees flies to a fallen friend first, and then through the enemies */
const beesGoal=p=>{const K=KITNUM['Swarm Queen'].body;if(p.abil.c){let far=null;for(const e of G.enemies)if(foeAlive(e)&&dist(e,p)<260&&(!far||dist(e,p)<dist(far,p)))far=e;return far?{x:p.x*2-far.x,y:p.y*2-far.y}:null}const q=!G.pvp&&G.players.find(q=>q!==p&&!q.summon&&q.deadT>0&&dist(q,p)<360);if(q)return q;const seen=STUNG.get(p);let b=null,bd=420;for(const e of G.enemies){if(!foeAlive(e)||e.buried)continue;const d=dist(e,p)+(seen&&(seen.get(e)||0)>G.t+.3?200:0);if(d<bd){bd=d;b=e}}return b};
const wolfForm=p=>abilBuff(p,'wolf'),shadeForm=p=>abilBuff(p,'shade'),titanOn=p=>abilBuff(p,'titan'),magnetOn=p=>abilBuff(p,'magnet');
const wolfK=(p,k)=>wolfForm(p)?plus(SIG.Detective.wolf[k]):1;
const shadeK=(p,k)=>shadeForm(p)?plus(SIG.Ranger.shade[k]):1;
const streakHaste=p=>streakUser(p)&&p.streak0!==undefined&&G.t-(p.lastShot||-9)<STREAK.gap&&G.t-p.streak0>=STREAK.t?plus(STREAK.haste):1;
function streakTick(p){if(G.t-(p.lastShot||-9)>STREAK.gap)p.streak0=G.t;p.lastShot=G.t;if(G.t-p.streak0>=STREAK.t&&!p.streakOn){p.streakOn=1;text(p.x,p.y-84,'Rapid fire','#ffe08a')}if(G.t-p.streak0<STREAK.t)p.streakOn=0}
function aimCharge(p,k,tier){const S=SIG[p.char],n0=G.shots.length;chargedShot(p,k);for(let i=n0;i<G.shots.length;i++){const s=G.shots[i];if(s.from==='p'){s.kb=Math.max(s.kb||0,S.chargeKb);s.stag=1}}
  const t=Math.max(1,tier||1);if(t>=3&&p.char==='Detective'){const a=p.face+(Math.random()<.5?1:-1)*Math.PI/2;stepMove(p,a,S.roll);p.inv=Math.max(p.inv||0,.4);p.dashT=DASH.t;p.dashX=Math.cos(a);p.dashY=Math.sin(a);text(p.x,p.y-84,'Roll','#ffe08a')}
  if(t>=3&&p.char==='Ranger'){p.empT=S.emp.t;text(p.x,p.y-84,'Empowered shots','#b8f08a',true)}}
/* Wolf Form: claw in front instead of shooting; holding attack pounces on the nearest enemy */
function wolfClaw(p){const W=SIG.Detective.wolf,cs=comboStep(p,.42),pv=!!p.pov,R=W.reach*(pv?COMBO3.reach[cs]*1.1:1);p.cd.slash=.42*cdMulOf(p)/wolfK(p,'haste')*(pv?COMBO3.rest[cs]:1);p.atkT=pv?COMBO3.atk[cs]:Math.min(.25,p.cd.slash);p.atkDur=p.atkT;sfx('slash');if(pv&&airborne(p))p.slam=Math.max(p.slam||0,cs===2?2:1);if(pv){povStep(p,R,1.1);blowAt(p,{claw:1,reach:R,cs},cs)}else clawHit(p,R,0)}
function clawHit(p,R,cs){const pv=!!p.pov;p.swing=.17;p.swingA=p.face;p.swingR=R;p.swingArc=1.1;if(p.fz>0)return;
  for(const e of G.enemies.slice())if(foeAlive(e)&&dist(e,p)<=R+(e.r||14)&&angGap(Math.atan2(e.y-p.y,e.x-p.x),p.face)<1.1){hitEnemy(e,basicHit(p)*(pv?COMBO3.dmg[cs]:1),Math.atan2(e.y-p.y,e.x-p.x),140*(pv?COMBO3.kb[cs]:1),pv&&cs===2);if(pv&&cs===2&&!e.dead)throwFoe(e,COMBO3.toss)}}
function wolfPounce(p){const W=SIG.Detective.wolf;if((p.pounceCd||0)>0||p.fz>0)return;let best=null,bd=W.range;for(const e of G.enemies){if(!foeAlive(e))continue;const d=dist(e,p);if(d<bd){bd=d;best=e}}if(!best)return;
  p.pounceCd=W.cd;const a=Math.atan2(best.y-p.y,best.x-p.x),o=freeSpot(best.x-Math.cos(a)*30,best.y-Math.sin(a)*30,p.r||13);G.fx.push({k:'pounce',x0:p.x,y0:p.y,x1:o.x,y1:o.y,t:.3,m:.3});p.x=o.x;p.y=o.y;p.face=a;p.inv=Math.max(p.inv||0,.3);
  abilHolds(()=>{hitEnemy(best,basicHit(p)*plus(W.pounce),a,200,true);if(!best.dead)stunFor(best,W.stun)});text(best.x,best.y-90,'POUNCE','#ffd070',true);shake(4);sfx('slash')}
/* Vanish: holding attack calls an arrow shower on the aimed area */
function arrowShower(p){const S=SIG.Ranger.shade;if((p.showerCd||0)>0)return;p.showerCd=S.cd;const to=clampRange(p,abilAim(p),420),dmg=basicHit(p)*plus(S.shower);
  for(const e of G.enemies.slice())if(foeAlive(e)&&Math.hypot(e.x-to.x,e.y-to.y)<S.r+(e.r||14))hitEnemy(e,dmg,Math.atan2(e.y-to.y,e.x-to.x),120,true);
  G.fx.push({k:'shower',x:to.x,y:to.y,r:S.r,t:.9,m:.9});text(p.x,p.y-92,'ARROW SHOWER','#b8f08a',true);shake(4);sfx('shot')}
/* ---------- The tank: the Guardian ----------
   Shield bashes hit +1 and taunt what they hit (1.5 s). Quick attack: blue Shield Slam (a close cone that
   stuns), green Bulwark Wave (a long cone that throws enemies back), red Judgement (a holy ring that stuns and taunts).
   Ability: for 6 s every enemy near the tank turns on it, and damage to allies near the tank (and to the tank)
   is soaked by a shield of 50% of the tank's life, plus 25% per extra party member, so it scales with level and party
   size. It breaks when used up. The finisher releases the soaked damage as a holy blast. The Soul Forger had the same shield
   until 2026-12-26 and has the anvil of Reforge now (step 3, below).
   Soul Forger: hammer hits +1 and splash molten sparks on enemies next to the target. Quick attack: blue Anvil Slam
   (a ring around you), green Molten Fissure (a burning line ahead), red Anvil Fall (an anvil crushes your aim). */
const TANK={r:230,taunt:320,base:.5,per:.25,refresh:.5};
const tankUp=q=>abilBuff(q,'aegis')&&q.tankPool>0&&!(q.deadT>0||q.respawnT>0);
function tankSoak(p,v){const t=G.players.find(q=>tankUp(q)&&(q===p||dist(q,p)<TANK.r));if(!t||!(v>0))return v;const take=Math.min(v,t.tankPool);
  t.tankPool=+(t.tankPool-take).toFixed(1);t.tankAbs=(t.tankAbs||0)+take;t.tankBurst=(t.tankBurst||0)+take;G.fx.push({k:'soak',x0:p.x,y0:p.y,x1:t.x,y1:t.y,f:1,t:.35,m:.35});
  text(p.x,p.y-72,'Shielded '+Math.round(take),'#ffe08a');if(t.tankPool<=0){text(t.x,t.y-100,'Shield broken','#ff8f80',true);abilityEnd(t)}return v-take}
function tankTaunt(p,r,sec){for(const e of G.enemies)if(foeAlive(e)&&dist(e,p)<r){e.tauntT=Math.max(e.tauntT||0,sec);e.tauntId=p.id||0;e.aware=true}}
function tankArm(p,ab){const pool=p.s.maxHp*(TANK.base+TANK.per*(partySize()-1));p.tankPool=p.tankMax=+pool.toFixed(1);p.tankAbs=0;p.tankBurst=0;p.tankTk=0;tankTaunt(p,TANK.taunt,ab.dur);
  text(p.x,p.y-96,'AEGIS','#ffe08a',true);G.fx.push({k:'tankup',x:p.x,y:p.y,r:TANK.r,f:1,t:.6,m:.6});shake(4);sfx('boom')}
function tankStep(p,dt){if(!abilBuff(p,'aegis')){if(p.tankPool)p.tankPool=0;return}p.tankTk=(p.tankTk||0)-dt;if(p.tankTk>0)return;p.tankTk=TANK.refresh;tankTaunt(p,TANK.taunt,1)}
let FORGE_SPLASH=false;
function sigOnHit(p,e,d,heavy){if(p.char==='Guardian'&&foeAlive(e)){e.tauntT=Math.max(e.tauntT||0,SIG.Guardian.taunt);e.tauntId=p.id||0}
  if(p.char==='Soul Forger'&&!heavy&&!FORGE_SPLASH){const S=SIG['Soul Forger'].splash;FORGE_SPLASH=true;try{for(const o of G.enemies.slice())if(o!==e&&foeAlive(o)&&dist(o,e)<S.r+(o.r||14))hitEnemy(o,d*S.k,Math.atan2(o.y-e.y,o.x-e.x),60,true)}finally{FORGE_SPLASH=false}G.fx.push({k:'sparks',x:e.x,y:e.y,t:.35,m:.35})}
  /* step 3: the poisoned needle, the burning staff, and the glowing weapons of Reforge (a poison's or a fire's own bite leaves nothing) */
  if(BLAZE_TICK||ARROW_TICK)return;const held=SHOT_NOW&&(SHOT_NOW.fx==='syringe'||SHOT_NOW.fx==='hotember'||SHOT_NOW.fx==='bee');/* only the ordinary attack poisons and burns */if(SHOT_NOW&&SHOT_NOW.psn)poisonFor(e,p,d,{t:SHOT_NOW.psn,k:KITNUM['Swarm Queen'].poison.k});if((p.char==='Plague Doctor'||p.char==='Druid'&&!SHOT_NOW||(p.char==='Toxin Alchemist'||p.char==='Swarm Queen')&&SHOT_NOW)&&!heavy&&!held)poisonFor(e,p,d,KITNUM[p.char].poison);if(p.char==='Ash Shaman'&&!heavy&&!held)burnFor(e,p,d,KITNUM['Ash Shaman'].burn);if(p.char==='Demon Knight'&&!SHOT_NOW)burnFor(e,p,d,KITNUM['Demon Knight'].burn);if(forged(p))burnFor(e,p,d,KITNUM['Soul Forger'].forge.burn);
  if(p.char==='Cyber Priest'&&SHOT_NOW&&SHOT_NOW.fx==='page'&&SHOT_NOW.lv>=2)weaponHealAlly(p)}
const inCone=(p,e,r,arc)=>dist(e,p)<=r+(e.r||14)&&angGap(Math.atan2(e.y-p.y,e.x-p.x),p.face)<=arc;
function guardCharge(p,tier,k){const t=Math.max(1,tier||1),b=basicHit(p);
  if(t===1){for(const e of G.enemies.slice())if(foeAlive(e)&&inCone(p,e,130,1)){hitEnemy(e,b*2.4*k,p.face,260,true);if(!e.dead)stunFor(e,.6)}tankTaunt(p,160,3);G.fx.push({k:'shieldslam',x:p.x,y:p.y,a:p.face,r:130,arc:1,t:.4,m:.4});text(p.x,p.y-92,'SHIELD SLAM','#ffe08a',true)}
  else if(t===2){for(const e of G.enemies.slice())if(foeAlive(e)&&inCone(p,e,230,.75)){hitEnemy(e,b*2.4*k,p.face,320,true);if(!e.dead)stunFor(e,.4)}tankTaunt(p,260,4);G.fx.push({k:'shieldslam',x:p.x,y:p.y,a:p.face,r:230,arc:.75,wave:1,t:.55,m:.55});text(p.x,p.y-92,'BULWARK WAVE','#ffe08a',true)}
  else{for(const e of G.enemies.slice())if(foeAlive(e)&&dist(e,p)<190+(e.r||14)){hitEnemy(e,b*2.6*k,Math.atan2(e.y-p.y,e.x-p.x),200,true);if(!e.dead)stunFor(e,1.2)}tankTaunt(p,300,5);p.inv=Math.max(p.inv||0,.5);G.fx.push({k:'judgement',x:p.x,y:p.y,r:190,t:.9,m:.9});text(p.x,p.y-92,'JUDGEMENT','#fff2b0',true)}
  p.castT=.3;sfx('boom');shake(2+t*1.5)}
function forgeCharge(p,tier,k){const t=Math.max(1,tier||1),b=basicHit(p);
  if(t===1){for(const e of G.enemies.slice())if(foeAlive(e)&&dist(e,p)<120+(e.r||14)){hitEnemy(e,b*2.4*k,Math.atan2(e.y-p.y,e.x-p.x),180,true);if(!e.dead)stunFor(e,.4)}G.fx.push({k:'anvilslam',x:p.x,y:p.y,r:120,t:.45,m:.45});text(p.x,p.y-92,'ANVIL SLAM','#ffb070',true)}
  else if(t===2){const a=p.face;for(const e of onLine(p.x,p.y,a,260,40))hitEnemy(e,b*2.4*k,a,120,true);for(let i=1;i<=3;i++)fireGround(p,p.x+Math.cos(a)*i*80,p.y+Math.sin(a)*i*80,50,3,b*.3*k);G.fx.push({k:'fissure',x:p.x,y:p.y,a,len:260,t:.6,m:.6});text(p.x,p.y-92,'MOLTEN FISSURE','#ff9a4a',true)}
  else{const to=clampRange(p,abilAim(p),340);for(const e of G.enemies.slice())if(foeAlive(e)&&Math.hypot(e.x-to.x,e.y-to.y)<130+(e.r||14)){hitEnemy(e,b*2.8*k,Math.atan2(e.y-to.y,e.x-to.x),160,true);if(!e.dead)stunFor(e,1.5)}fireGround(p,to.x,to.y,100,3,b*.3*k);G.fx.push({k:'anvilfall',x:to.x,y:to.y,r:130,t:.8,m:.8});text(p.x,p.y-92,'ANVIL FALL','#ff7a3a',true)}
  p.castT=.3;sfx('boom');shake(2+t*1.5)}

/* Pyromancer: every hit sets the enemy ablaze for 3 s (a tenth of the hit every half second, refreshed by new hits).
   Quick attack: blue Flame Wave (a cone of fire), green Fire Wall (the wave leaves three patches of burning ground),
   red Flame Pillar (erupts at your aim, stuns and leaves burning ground). Meteor Storm (ability) rains 6 meteors, plus
   one per two player levels (up to 12), on the aimed area (the first on the spot itself); each falls after a warning shadow, blasts and burns the ground. */
/* Her fire is blue while she is berserk (bl:1 on shots, burning ground and effects, blazeB on an enemy) and stays so until it is out. Only hers: a fire somebody else made is orange (owner 2027-01-02).
   FIRE_NOW: the burning ground or the storm that is biting just now, which decides instead of how she is by then. To look at only, no number hangs on it */
let BLAZE_TICK=false,FIRE_NOW=null;
const fireBlue=p=>{const s=FIRE_NOW||SHOT_NOW;return(s?s.bl:p&&p.char==='Pyromancer'&&p.bzk)?1:undefined},byFire=(h,fn)=>{const was=FIRE_NOW;FIRE_NOW=h;try{fn()}finally{FIRE_NOW=was}};
function ignite(e,p,d){if(BLAZE_TICK||!foeAlive(e))return;const B=SIG.Pyromancer.blaze;if(!(e.blazeT>0))e.blazeD=0;e.blazeT=B.t;e.blazeBy=p.id||1;e.blazeB=fireBlue(p);e.blazeD=+Math.max(e.blazeD||0,d*B.k).toFixed(2)}
function blazeStep(p,dt){const B=SIG.Pyromancer.blaze,id=p.id||1;
  for(const e of G.enemies.slice()){if(!(e.blazeT>0)||e.blazeBy!==id)continue;if(!foeAlive(e)){e.blazeT=0;continue}e.blazeT-=dt;e.blazeTk=(e.blazeTk||0)-dt;
    if(e.blazeTk<=0){e.blazeTk=B.tick;BLAZE_TICK=true;try{hitEnemy(e,e.blazeD,0,0,true)}finally{BLAZE_TICK=false}}}}
const fireGround=(p,x,y,r,t,dps)=>G.hazards.push({x:+x.toFixed(1),y:+y.toFixed(1),r,t,dps:+dps.toFixed(2),from:'p',pid:p.id,col:fireBlue(p)?BERSERK.who.Pyromancer.hue.own:'255,120,40',fire:1,bl:fireBlue(p)});
function flameWave(p,k,wall){const W=SIG.Pyromancer.wave,a=p.face,dmg=basicHit(p)*W.mul*k;
  for(const e of G.enemies.slice()){if(!foeAlive(e))continue;const d=dist(e,p);if(d>W.r+(e.r||14)||angGap(Math.atan2(e.y-p.y,e.x-p.x),a)>W.arc)continue;hitEnemy(e,dmg,a,140,true)}
  if(wall){const L=SIG.Pyromancer.wall;for(let i=1;i<=L.n;i++){const r=W.r*i/(L.n+.4);fireGround(p,p.x+Math.cos(a)*r,p.y+Math.sin(a)*r,L.r,L.t,basicHit(p)*L.dps*k)}}
  G.fx.push({k:'flamewave',x:p.x,y:p.y,a,r:W.r,arc:W.arc,wall:wall?1:0,bl:fireBlue(p),t:.5,m:.5});p.castT=.3;text(p.x,p.y-92,wall?'FIRE WALL':'FLAME WAVE',bzHex(p,'#ffb070'),true);sfx('boom');shake(wall?4:3)}
function flamePillar(p,k){const P=SIG.Pyromancer.pillar,to=clampRange(p,abilAim(p),P.range),dmg=basicHit(p)*P.mul*k;
  for(const e of G.enemies.slice()){if(!foeAlive(e)||Math.hypot(e.x-to.x,e.y-to.y)>P.r+(e.r||14))continue;hitEnemy(e,dmg,Math.atan2(e.y-to.y,e.x-to.x),60,true);if(!e.dead)stunFor(e,P.stun)}
  fireGround(p,to.x,to.y,P.r*.8,3,basicHit(p)*.3*k);G.fx.push({k:'flamepillar',x:to.x,y:to.y,r:P.r,bl:fireBlue(p),t:1.2,m:1.2});p.castT=.45;text(p.x,p.y-92,'FLAME PILLAR',bzHex(p,'#ff7a4a'),true);sfx('boom');shake(6)}
function pyroCharge(p,tier,k){const t=Math.max(1,tier||1);if(t>=3)flamePillar(p,k);else flameWave(p,k,t===2)}
function meteorStep(p,dt){const M=p.meteor,C=SIG.Pyromancer.meteor;M.tick-=dt;
  if(M.left>0&&M.tick<=0){M.tick=M.gap||C.gap;const first=!M.falls.length&&M.left===M.n;M.left--;const a=Math.random()*TAU,r=first?0:Math.sqrt(Math.random())*M.r,x=M.x+Math.cos(a)*r,y=M.y+Math.sin(a)*r*.8;M.falls.push({x:+x.toFixed(1),y:+y.toFixed(1),t:C.fall});G.fx.push({k:'meteor',x,y,r:C.blast,bl:M.bl,t:C.fall,m:C.fall})}
  byFire(M,()=>{for(const f of M.falls){f.t-=dt;if(f.t>0)continue;blast(f.x,f.y,C.blast,M.d,140,0);for(const e of kitNear(f.x,f.y,C.blast,8))throwFoe(e,.5);fireGround(p,f.x,f.y,C.ground.r,C.ground.t,M.d*C.ground.dps*10);G.fx.push({k:'meteorhit',x:f.x,y:f.y,r:C.blast,bl:M.bl,t:.45,m:.45});shake(3);sfx('boom')}});
  M.falls=M.falls.filter(f=>f.t>0);if(M.left<=0&&!M.falls.length)p.meteor=null}

const plus=n=>1+.5*(n||0),STEAL_STEP=.1,VOID_HITS=[3,12];
const sigOf=p=>p&&SIG[p.char]||null,ownWeapon=(p,id)=>id===weaponOf(p.char);
const tierMul=(p,t)=>((sigOf(p)||{}).tier||CHARGE_TIER.mul)[t||0];
/* the basic attack bonus applies to the character's own weapon */
const sigHit=(p,id)=>{const S=sigOf(p);if(S&&S.hit&&ownWeapon(p,id))return plus(S.hit);return gunHero(p)&&ownWeapon(p,id)?plus(GUN_BASIC.hit):1};
const riding=p=>abilBuff(p,'truck'),batForm=p=>abilBuff(p,'bat'),keepsAttack=p=>riding(p)||batForm(p)||abilBuff(p,'raise')||abilBuff(p,'aegis')||abilBuff(p,'wolf')||abilBuff(p,'shade')||abilBuff(p,'lasso')||abilBuff(p,'cyborg')||abilBuff(p,'dual')||titanOn(p)||magnetOn(p)||kitStays(p);
const batK=(p,k)=>batForm(p)?plus(SIG['Shadow Monarch'].bat[k]):1;
const sigSpeed=p=>(p.rw>0?plus(KITNUM.Beastmaster.ride.speed):petOf(p)?plus(BEAST.wolf.speed):1)*(riding(p)?plus(SIG.Firefighter.truck.speed)*(p.boost?SIG.Firefighter.truck.boostSpeed:1):1)*batK(p,'speed')*bzK(p,'speed')*wolfK(p,'speed')*shadeK(p,'speed')*(dualOn(p)?plus(SLINGER.speed):1)*(skates(p)?plus(KITNUM['Ice Archmage'].lake.speed):1)*(abilBuff(p,'lantern')?plus(soulsOf(p)*KITNUM['Soul Stealer'].lantern.speed):1)*(beesOn(p)?plus(KITNUM['Swarm Queen'].body.speed):1);
function stealOf(p){if(wolfForm(p))return STEAL_STEP*SIG.Detective.wolf.steal;const S=sigOf(p);if(!S||!S.steal)return 0;if(batForm(p))return STEAL_STEP*S.bat.steal;return STEAL_STEP*(p.lungeT>0?S.stealT[p.lungeTier||1]:S.steal)}
function lifeSteal(p,d){const f=stealOf(p)+(p.fangT>0?LOOT_BUFF.fang:0);if(!(f>0)||!(d>0)||p.deadT>0)return;const h=Math.min(p.s.maxHp-p.hp,d*f);if(h<=0)return;p.hp+=h;p.stealN=(p.stealN||0)+h;
  if(!(p.stealAt>G.t)){p.stealAt=G.t+.5;text(p.x,p.y-84,'+'+Math.round(p.stealN),'#ff6b7a');p.stealN=0}}
function scare(e,sec){stunFor(e,sec);e.scaredT=Math.max(e.scaredT||0,e.kind==='boss'?sec*.3:sec);text(e.x,e.y-(e.ah||70)-14,'Scared','#d8b8ff',true)}
/* the void quick attack: an area at your aim */
function voidArea(p,tier,k){const S=sigOf(p),t=Math.max(1,tier||1),to=clampRange(p,abilAim(p),340),R=S.area*(1+.15*(t-1)),dmg=basicHit(p)*2.4*k;let n=0;
  for(const e of G.enemies.slice()){if(!foeAlive(e)||Math.hypot(e.x-to.x,e.y-to.y)>R+(e.r||14))continue;hitEnemy(e,dmg,Math.atan2(e.y-to.y,e.x-to.x),120,true);n++;if(!e.dead&&S.scare[t])scare(e,S.scare[t])}
  G.fx.push({k:'voidarea',x:to.x,y:to.y,r:R,tier:t,t:.7,m:.7,c:bzOwn(p,'Void Empress')});text(p.x,p.y-92,'VOID AREA','#d8b8ff',true);sfx('boom');shake(2+t)}
/* basic void shots push what they burst on */
function voidPush(s,R){for(const e of G.enemies){if(!foeAlive(e)||Math.hypot(e.x-s.x,e.y-22-s.y)>R+e.r)continue;shove(e,Math.atan2(e.y-s.y+22,e.x-s.x),s.vpush)}G.fx.push({k:'voidpop',x:s.x,y:s.y+22,r:R,t:.35,m:.35,c:s.from==='p'?bzOwn(ownerOf(s),'Void Empress'):undefined})}
/* Fire Truck: ram everything the truck touches (each enemy at most every 0.45 s) */
const RAMMED=new WeakMap();
function truckStep(p,dt){const S=SIG.Firefighter.truck,seen=RAMMED.get(p)||new Map();RAMMED.set(p,seen);if(!p.moving)return;
  const a=p.moveA!==undefined?p.moveA:p.face,fx=p.x+Math.cos(a)*16,fy=p.y+Math.sin(a)*10;
  for(const e of G.enemies.slice()){if(!foeAlive(e)||Math.hypot(e.x-fx,e.y-fy)>S.r+(e.r||14))continue;if((seen.get(e)||0)>G.t)continue;seen.set(e,G.t+S.gap);
    hitEnemy(e,basicHit(p)*plus(p.boost?S.boost:S.ram),a,0,true);if(!e.dead&&e.kind!=='boss'){shove(e,a+(Math.random()<.5?-.6:.6),70);stunFor(e,.3)}
    G.fx.push({k:'ram',x:e.x,y:e.y,a,boost:p.boost?1:0,t:.3,m:.3});shake(p.boost?3:2)}}
/* ---------- AI teammates (single player) ----------
   After choosing single play you can bring 1 to 3 AI teammates, picked at random from your side. They play one level
   below you with 15% less damage and life, 10% less speed and slower attacks, and each counts as only AI_MATE.weight
   of a player when enemies scale up, because they fight less well than a person (Phase 21, 2026-12-22: as full players they made every stage harder). Puzzles that need real teammates (split plates, coils, toxic load)
   keep their solo rules, and loot and saves stay yours. They follow you, fight what threatens you, use their charged
   attack and ability now and then, drink a potion when low, and catch up if they fall far behind. */
const AI_MATE={max:3,weight:.15,up:8,lvlGap:1,k:.85,spd:.9,cd:1.15,follow:110,engage:430,leash:950,keep:{shoot:230,spell:220},think:.15};
const humans=()=>G.players.filter(q=>!q.ai),soloPlay=()=>humans().length<=1,humanSize=()=>Math.max(1,Math.min(4,humans().length));
const leadOf=()=>G.players.find(q=>!q.ai)||G.players[0];
function addCompanions(n){n=clamp(n|0,0,AI_MATE.max);G.players=G.players.filter(q=>!q.ai);if(n&&!G.mp){const lead=leadOf(),pool=Object.keys(ROSTER[factionOf(lead.char)]).filter(c=>c!==lead.char);
  for(let i=0;i<n&&pool.length;i++){const ch=pool.splice(Math.floor(Math.random()*pool.length),1)[0],q=freshPlayer(ch);q.id=101+i;q.ai=1;q.input={s:0,x:0,y:0,ax:0,ay:0,l:false,r:false,sp:false};q.actions=[];q.pname=(NAMES[ch]||label(ch))+' (AI)';q.stats=STATS[ch];achievementInit(q,false);G.players.push(q)}
  aiSync()}rescaleParty()}
function aiSync(){const lead=leadOf(),was=G.p;G.players.forEach((q,i)=>{if(!q.ai)return;q.lvl=Math.max(1,(lead.lvl||1)-AI_MATE.lvlGap);G.p=q;recalc();fillUp(q);q.deadT=q.respawnT=0;
  const o=freeSpot(lead.x-36*i,lead.y+34,q.r||13);q.x=o.x;q.y=o.y;q.aiIn=null});G.p=was}
/* AI teammates stay one level below you as you level up, keeping their share of life */
function aiLevel(){const lead=leadOf(),was=G.p;for(const q of G.players){if(!q.ai)continue;const k=q.s?q.hp/q.s.maxHp:1;q.lvl=Math.max(1,(lead.lvl||1)-AI_MATE.lvlGap);G.p=q;recalc();q.hp=q.s.maxHp*k}G.p=was}
/* somebody up the watchtower, as those who follow them see it: they wait on the ground by its door */
const below=q=>{const w=q&&(q.fz>0||q.cl)&&twAt(q),o=w&&twSpot(w,WATCH.r+50);return w?{x:o.x+(w.k==='lone'?40:0),y:o.y+(w.k==='lone'?0:40),face:q.face,id:q.id,deadT:q.deadT,respawnT:q.respawnT}:q};
/* the second press of an AI player: the red eye and the throw out, just before the form or the magnet ends */
const aiFinish=(p,d)=>!!p.abil&&!p.abilCast&&(d<240&&(titanOn(p)||magnetOn(p))&&p.abil.t<1.3||!!AI_NEXT[p.abil.fx]&&AI_NEXT[p.abil.fx](p,d));
/* when an AI player begins or ends an ability of step 3: the healing ones when somebody needs them, the saved place when somebody has lost much since */
const AI_WANT={tree:(p,d)=>d<170||kitPals(p,KITNUM.Druid.tree.r).some(q=>q!==p&&q.hp<q.s.maxHp*.5),bees:(p,d)=>d<240,possess:(p,d)=>d<400,holy:(p,d)=>d<230,blood:p=>kitPals(p,KITNUM['Plague Doctor'].blood.r).some(q=>q.hp<q.s.maxHp*.6),rise:p=>kitPals(p,KITNUM['Ash Shaman'].rise.r).some(q=>q.hp<q.s.maxHp*.5),save:p=>p.hp>p.s.maxHp*.6,rabbit:(p,d)=>d<300,lull:(p,d)=>d<260,gas:(p,d)=>d<225,zero:(p,d)=>d<460,clash:(p,d)=>d<440,doors:(p,d)=>d<300,lake:(p,d)=>d<250,duel:(p,d)=>d<330&&p.hp>p.s.maxHp*.35,strikes:(p,d)=>d<300,price:(p,d)=>d<130&&p.hp>p.s.maxHp*.5,stolen:(p,d)=>d<230,lantern:(p,d)=>d<340,string:(p,d)=>d<330&&(!!G.pvp||G.enemies.filter(e=>foeAlive(e)&&dist(e,p)<340).length>1)};
const AI_NEXT={possess:(p,d)=>p.abil.t<1.2||d<130&&p.abil.armed>3,price:p=>{const n=bleeders(p).length;return n>1||n>0&&(!!G.pvp||p.abil.t<3||p.hp<p.s.maxHp*.5)},clash:p=>!p.abil.done&&p.abil.armed>.35,doors:p=>!p.abil.done&&p.abil.armed>.35,lake:p=>p.abil.t<1.3,string:p=>p.abil.t<1.2,blood:(p,d)=>d<KITNUM['Plague Doctor'].blood.len*.8,save:p=>((p.kl||{}).s||[]).some(a=>{const q=G.players.find(q=>(q.id||1)===a[0]);return !!q&&!(q.deadT>0||q.respawnT>0)&&q.hp<a[3]*(p.abil.t<1.6?.8:.45)})};
const aiWants=(p,d)=>{const ab=abilityOf(p),f=ab&&AI_WANT[ab.fx];return !f||f(p,d)};
/* a fallen friend for whom there is a soul, or a friend's anvil near an AI player who has not touched it yet: that comes first */
const aiAnvil=p=>{if(beesOn(p))return beesGoal(p);if(abilBuff(p,'lantern')&&soulsOf(p)>0){const q=fallenBy(p,320);if(q)return q}if(forged(p))return null;const o=G.players.find(o=>abilBuff(o,'forge')&&Math.hypot(o.abil.x-p.x,o.abil.y-p.y)<320);return o?o.abil:null};
function aiThink(p,dt){if(G.pvp){pvpBot(p,dt);return}const i=p.aiIn||(p.aiIn={x:0,y:0,ax:p.x,ay:p.y-22,l:false,t:0}),lead=below((p.owner&&G.players.find(q=>(q.id||1)===p.owner))||leadOf());i.t-=dt;
  if(p.deadT>0||p.respawnT>0||!lead){i.x=i.y=0;i.l=false;return}
  if(!(lead.deadT>0)&&dist(p,lead)>AI_MATE.leash){const o=freeSpot(lead.x-30,lead.y+30,p.r||13);p.x=o.x;p.y=o.y}
  /* stuck behind something while far away: after 2 s without progress, rejoin */
  {const far=dist(p,lead)>250&&!(lead.deadT>0);if(!far){p.aiStuck=0;p.aiMark=null}else{if(!p.aiMark){p.aiMark={x:p.x,y:p.y};p.aiStuck=0}p.aiStuck+=dt;if(p.aiStuck>2){if(Math.hypot(p.x-p.aiMark.x,p.y-p.aiMark.y)<40){const o=freeSpot(lead.x-30,lead.y+30,p.r||13);p.x=o.x;p.y=o.y}p.aiMark=null}}}
  if(i.t>0)return;i.t=AI_MATE.think;
  let foe=null,bd=AI_MATE.engage;for(const e of G.enemies){if(!foeAlive(e)||e.buried||concealed(e,p))continue;const o=bossOut(e),d=dist(e,p)-o;if(d<bd&&dist(e,lead)-o<AI_MATE.engage+250){bd=d;foe=e}}
  const W=WEAPONS[p.weapon]||{},ranged=rangedArm(p),want=(ranged?AI_MATE.keep[armOf(p)]||AI_MATE.keep.spell:(W.reach||50)*.7)+bossOut(foe);let tx,ty;
  if(foe){const d=dist(foe,p),a=Math.atan2(foe.y-p.y,foe.x-p.x),side=p.id%2?1:-1;i.ax=foe.x;i.ay=foe.y-22;
    if(d>want+30){tx=foe.x;ty=foe.y}else if(ranged&&d<want-60){tx=p.x-Math.cos(a)*80;ty=p.y-Math.sin(a)*80}else{tx=p.x+Math.cos(a+side*Math.PI/2)*40;ty=p.y+Math.sin(a+side*Math.PI/2)*40}
    const reach=treeOn(p)?d<KITNUM.Druid.tree.r:d<=(ranged?want+120:(W.reach||50)+(foe.r||14)+6);
    if(p.abil&&!keepsAttack(p))i.l=!i.l;
    else if(reach){if(p.aiHold>0){p.aiHold-=AI_MATE.think;i.l=true}else if(Math.random()<(titanOn(p)||rideReady(p)||abilBuff(p,'price')?.35:.08)){p.aiHold=1.3;i.l=true}else i.l=!i.l}else{i.l=false;p.aiHold=0}
    if(aiFinish(p,d)||!(p.abilT>0)&&!p.abil&&!p.abilCast&&d<300&&Math.random()<.2&&aiWants(p,d))p.aiDo='ability';
    else if(p.hp<p.s.maxHp*.35&&p.potions>0&&Math.random()<.3)p.aiDo='potion'}
  else{i.l=false;p.aiHold=0;const a=G.players.indexOf(p)*2.1+.8;tx=lead.x+Math.cos(a)*AI_MATE.follow;ty=lead.y+Math.sin(a)*AI_MATE.follow*.6;i.ax=tx+Math.cos(a)*50;i.ay=ty-22}
  {const b=G.boss;if(b&&!b.dead&&b.fin){const g=finGoal(b,p);if(g){if(g.x!==undefined){tx=g.x;ty=g.y}if(g.look){i.ax=g.look.x;i.ay=g.look.y;i.l=false}if(g.dash&&!(p.cd.dash>0))p.aiDo='dash'}}}
  {const a=aiAnvil(p);if(a){tx=a.x;ty=a.y}}
  const dx=tx-p.x,dy=ty-p.y,L=Math.hypot(dx,dy);if(L>14){i.x=dx/L;i.y=dy/L;if(blocked(p.x+i.x*22,p.y+i.y*22,p.r||13)){const a=Math.atan2(i.y,i.x)+(p.id%2?1:-1)*Math.PI/2;i.x=Math.cos(a);i.y=Math.sin(a)}}else i.x=i.y=0}
/* An AI's turn runs the normal player rules with its own stick and mouse, then puts yours back */
function aiTurn(p,dt){G.p=p;aiThink(p,dt);const i=p.aiIn,s={jo:joy.on,jx:joy.dx,jy:joy.dy,mx:mouse.x,my:mouse.y,ml:mouse.left,mr:mouse.right,sp:sprintKey,ts:touchHold.slash,tg:touchHold.guard,tm:touchMode,ta:touchAim};
  if(p.input)Object.assign(p.input,{x:i.x,y:i.y,ax:i.ax,ay:i.ay,l:!!i.l,r:false,sp:false});
  joy.on=true;joy.dx=i.x;joy.dy=i.y;mouse.x=i.ax;mouse.y=i.ay;mouse.left=!!i.l;mouse.right=false;sprintKey=false;touchHold.slash=false;touchHold.guard=false;touchMode=false;touchAim=null;
  try{const a=p.aiDo;p.aiDo=null;if(a==='ability')doAbility();else if(a==='potion')usePotion();else if(a==='dash')doDash();else if(a==='perk')doPerk();else if(a==='ult')doUlt();updatePlayer(p,dt)}
  finally{joy.on=s.jo;joy.dx=s.jx;joy.dy=s.jy;mouse.x=s.mx;mouse.y=s.my;mouse.left=s.ml;mouse.right=s.mr;sprintKey=s.sp;touchHold.slash=s.ts;touchHold.guard=s.tg;touchMode=s.tm;touchAim=s.ta}}
{const base=enterStage;enterStage=function(...a){const r=base.apply(this,a);if(G.players&&G.players.some(q=>q.ai))aiSync();return r}}
/* Fire Truck passenger: one other player near a riding Firefighter can hop in (H). They sit behind the driver, move with
   the truck and can still attack. The seat frees when they hop out, the ride ends, or either of them goes down. */
const SEAT={reach:95,pick:170,back:22};
const truckA=f=>f.moving&&f.moveA!==undefined?f.moveA:f.face;
/* Where the passenger sits for each view of the truck: behind the driver from the side, beside the driver head-on or from
   behind (the driver shifts over to make room). One place, used by the rules and by an online passenger's own screen. */
const SEAT_SIDE=11;
function seatPos(f){const a=truckA(f),dv=dirOf(a);if(dv===2){const fl=Math.cos(a)<0?-1:1;return{x:f.x-fl*SEAT.back,y:f.y-1}}return{x:f.x+SEAT_SIDE,y:f.y-1}}
const seatFree=f=>riding(f)&&!(f.deadT>0||f.respawnT>0)&&!G.players.some(q=>q.rideWith===(f.id||1));
function truckNear(p){let best=null,bd=SEAT.reach;for(const f of G.players){if(f===p||!seatFree(f)||!sameFloor(f,p))continue;const d=dist(f,p);if(d<bd){bd=d;best=f}}return best}
const canHopIn=p=>!!p&&!p.rideWith&&!riding(p)&&!(p.deadT>0||p.respawnT>0)&&!!truckNear(p);
function hopOut(p){if(!p.rideWith)return;p.rideWith=0;const to=freeSpot(p.x,p.y+26,p.r||14);p.x=to.x;p.y=to.y;p.inv=Math.max(p.inv||0,.6)}
/* The driver presses H once: the nearest player in reach (a teammate or an AI teammate) hops in; H again drops them off */
const seatedWith=f=>G.players.find(q=>q.rideWith===(f.id||1));
function pickUpTarget(f){if(!riding(f)||f.deadT>0)return null;let best=null,bd=SEAT.pick;for(const q of G.players){if(q===f||q.rideWith||riding(q)||q.cl||q.deadT>0||q.respawnT>0||!sameFloor(f,q))continue;const d=dist(q,f);if(d<bd){bd=d;best=q}}return best}
function doRide(){const p=G.p;if(!p)return;
  if(riding(p)){const s=seatedWith(p);if(s){hopOut(s);return}const q=pickUpTarget(p);if(!q)return;if(q.carry){q.carry.by=0;q.carry=null}q.rideWith=p.id||1;text(q.x,q.y-80,'Hop in','#ffb070',true);sfx('lock');return}
  if(p.rideWith){hopOut(p);return}if(!canHopIn(p))return;const f=truckNear(p);if(p.carry){p.carry.by=0;p.carry=null}p.rideWith=f.id||1;text(p.x,p.y-80,'Hop in','#ffb070',true);sfx('lock')}
function seatStep(){for(const p of G.players){if(!p.rideWith)continue;const f=G.players.find(q=>(q.id||1)===p.rideWith);
  if(!f||f===p||!riding(f)||f.deadT>0||f.respawnT>0||p.deadT>0||p.respawnT>0||riding(p)){hopOut(p);continue}
  const o=seatPos(f);p.x=o.x;p.y=o.y;p.moving=false;p.dashT=0}}
/* Void Field: holds what it caught; small voids strike each one from all sides */
const VOID_CAUGHT=new WeakMap();
function voidStep(p,dt){const F=p.voidF;F.t-=dt;F.tick-=dt;
  if(F.tick<=0&&F.left>0){F.tick=F.gap;F.left--;const list=VOID_CAUGHT.get(p)||[];
    for(const e of list){if(!foeAlive(e))continue;const a=Math.random()*TAU;hitEnemy(e,F.d,a+Math.PI,0,true);G.fx.push({k:'voidbolt',x0:e.x+Math.cos(a)*70,y0:e.y-30+Math.sin(a)*40,x1:e.x,y1:e.y-26,t:.25,m:.25,c:bzOwn(p,'Void Empress')})}}
  if(F.t<=0){p.voidF=null;VOID_CAUGHT.delete(p)}}
function releaseCharge(p,c,tier=0,gold=0){cue(p,'release');const R=rangedArm(p),n0=G.shots.length;goldRelease(p,c,tier,gold,R);if(gold&&R)for(let i=n0;i<G.shots.length;i++){const s=G.shots[i];if(s.from==='p')s.gold=p.goldRel}}
/* gold: a dash for melee before the blow, and for the ranged a short window in which what the release hits can be locked (goldLock) */
function goldRelease(p,c,tier,gold,R){if(gold&&staffUser(p)){text(p.x,p.y-108,'GOLD','#ffd040',true);p.cd.slash=Math.max(p.cd.slash,.35);staffNova(p,+(chargePower(c)*tierMul(p,tier)*STAFF.mul).toFixed(2));return}
  if(gold){text(p.x,p.y-108,'GOLD','#ffd040',true);if(R)p.goldRel={t:GOLD.keep,seen:new WeakSet()};else{p.goldDash=GOLD.dash/GOLD.dashV;p.goldA=p.face}}
  releaseCharge0(p,c,tier,(gold?R?GOLD.mulShoot:GOLD.mulMelee:1)*(tier===3&&!R?GOLD.redMelee:1))}
/* the gold staff: a burning blast where the crosshair is (within range), enemies set ablaze and the ground left burning */
function staffNova(p,k){const to=clampRange(p,abilAim(p),p.pov?STAFF.povRange:STAFF.range),dmg=basicHit(p)*STAFF.nova*k;
  for(const e of G.enemies.slice()){if(!foeAlive(e)||Math.hypot(e.x-to.x,e.y-to.y)>STAFF.r+(e.r||14))continue;hitEnemy(e,dmg,Math.atan2(e.y-to.y,e.x-to.x),120,true);if(!e.dead)ignite(e,p,dmg)}
  fireGround(p,to.x,to.y,STAFF.r*.85,STAFF.burnT,basicHit(p)*STAFF.burn*k);G.fx.push({k:'flamepillar',x:Math.round(to.x),y:Math.round(to.y),r:STAFF.r,bl:fireBlue(p),t:1.2,m:1.2,gold:1});
  p.castT=.45;text(p.x,p.y-92,'STAFF NOVA','#ffd040',true);sfx('boom');shake(6)}
function goldDashStep(p,dt){const t=Math.min(dt,p.goldDash);p.goldDash-=dt;move(p,Math.cos(p.goldA)*GOLD.dashV*t,Math.sin(p.goldA)*GOLD.dashV*t);p.inv=Math.max(p.inv||0,.05)}
/* the lock: once per enemy per gold release, one time in ten, for an enemy still standing */
let GOLD_NOW=null,SHOT_NOW=null;
/* a staff's current: a chance to stun what it hits */
function shotStun(e){const s=SHOT_NOW;if(s&&s.stunP&&e&&!e.dead&&foeAlive(e)&&Math.random()<s.stunP){stunFor(e,s.stunT);text(e.x,e.y-90,'STUNNED','#c8f0ff',true)}}
function goldLock(e){const p=G.p,R=GOLD_NOW||(p&&p.goldRel&&p.goldRel.t>0?p.goldRel:null);if(!R||!e||e.dead||!foeAlive(e)||R.seen.has(e))return;R.seen.add(e);if(Math.random()>=GOLD.lock)return;stunFor(e,GOLD.lockT);text(e.x,e.y-90,'LOCKED','#ffd040',true);G.fx.push({k:'ring',x:e.x,y:e.y-24,r:12,to:44,t:.4,m:.4,c:'#ffd040'})}
function releaseCharge0(p,c,tier,gk){const k=+(chargePower(c)*tierMul(p,tier)*gk).toFixed(2),a=p.face;p.mv=null;p.lungeTier=tier||1;
  /* from the watchtower a beam, a fan or a lunge would hit nobody: a shooter in third person keeps the long shot, the others send one strong ordinary shot */
  if(p.fz>0&&!(p.pov&&shotUser(p)&&LONG[p.weapon])){const id=p.weapon,m=povArm(p);p.cd.slash=Math.max(p.cd.slash,.35);if(m==='shoot'||m==='spell')shotOut(p,{id,dmg:weaponDamage(id)*dmgMul()*2.4*k,up:upgradeLevel(p,id),vp:0});return}
  if(sigOf(p)&&sigOf(p).area){p.cd.slash=Math.max(p.cd.slash,.35);voidArea(p,tier,k);return}
  if(p.char==='Pyromancer'){p.cd.slash=Math.max(p.cd.slash,.35);pyroCharge(p,tier,k);return}
  if(p.char==='Vigilante'){p.cd.slash=Math.max(p.cd.slash,.35);vigSweep(p,tier,k);return}
  if(p.char==='Inventor'){p.cd.slash=Math.max(p.cd.slash,.35);invCharge(p,tier,k);return}
  if(p.char==='Detective'||p.char==='Ranger'){p.cd.slash=Math.max(p.cd.slash,.35);aimCharge(p,k,tier);return}
  if(p.char==='Guardian'){p.cd.slash=Math.max(p.cd.slash,.35);guardCharge(p,tier,k);return}
  if(p.char==='Soul Forger'){p.cd.slash=Math.max(p.cd.slash,.35);forgeCharge(p,tier,k);return}
  if(p.char==='Sage'){sageCharge(p,c,tier,k);return}
  if(isJester(p)){p.cd.slash=Math.max(p.cd.slash,.35);brokenMirror(p,Math.max(1,tier||1),chargePower(c)*gk);return}
  if(p.char==='Chronomancer'){p.cd.slash=Math.max(p.cd.slash,.35);timeFan(p,Math.max(1,tier||1),chargePower(c)*gk);return}
  if(beastSpear(p)){p.cd.slash=Math.max(p.cd.slash,.35);spearFlurry(p,Math.max(1,tier||1),chargePower(c)*gk);return}
  if(HELD_X[p.char]&&ownWeapon(p,p.weapon)&&!(p.fz>0)){p.cd.slash=Math.max(p.cd.slash,.35);HELD_X[p.char](p,Math.max(1,tier||1),k,c);return}
  if(shotUser(p)){p.cd.slash=Math.max(p.cd.slash,.35);chargedShot(p,k);return}
  if(beamUser(p)){p.beam={t:BEAM.dur,a:+a.toFixed(3),len:beamReach(p,a),k,tick:0,ext:0,hit:0,full:c>=.98?1:0,col:spellCol(p.char,'orb')};sfx('boom');shake(3)}
  else{p.lungeT=LUNGE.t;p.lungeA=a;p.lungeK=k;LUNGE_HIT.set(p,new Set());p.atkT=.25;p.atkDur=.25;p.swing=.17;p.swingA=a;p.swingR=70;p.swingArc=1.2;sfx('dash');sfx('slash')}}
function beamStep(p,dt){const b=p.beam;b.t-=dt;b.tick-=dt;b.ext=Math.min(1,b.ext+dt/BEAM.grow);if(b.far)soulReach(p,b);
  if(b.tick<=0){b.tick=BEAM.tick;const hx=p.x+Math.cos(b.a)*18,hy=p.y+Math.sin(b.a)*18,dmg=basicHit(p)*BEAM.mul*b.k;bellsHit(c=>segDist(c,hx,hy,hx+Math.cos(b.a)*b.len*b.ext,hy+Math.sin(b.a)*b.len*b.ext)<BEAM.w+c.r,p);
    const L=onLine(hx,hy,b.a,b.len*b.ext,BEAM.w);if(b.one)L.length=Math.min(L.length,1);else if(b.heal&&L.length){soulHeal(p,b.heal);b.heal=0}
    for(const e of L){const first=!b.hit;stagger(e,b.a,BEAM.knock,first);hitEnemy(e,dmg,b.a,BEAM.knock,true);if(first){b.hit=1;G.hitStop=Math.max(G.hitStop||0,BEAM.stop);if(b.full)G.flashT=.07}}}
  if(b.t<=0)p.beam=null}
function lungeStep(p,dt){p.lungeT-=dt;p.inv=Math.max(p.inv,.05);const a=p.lungeA,seen=LUNGE_HIT.get(p)||new Set();move(p,Math.cos(a)*LUNGE.speed*dt,Math.sin(a)*LUNGE.speed*dt);
  for(const e of G.enemies.slice()){if(!foeAlive(e)||seen.has(e)||dist(e,p)>LUNGE.reach+e.r)continue;seen.add(e);stagger(e,a,LUNGE.knock,seen.size===1);hitEnemy(e,basicHit(p)*LUNGE.mul*(p.lungeK||1),a,LUNGE.knock,true)}
  if(p.lungeT<=0){p.lungeT=0;LUNGE_HIT.delete(p)}}
/* How long a tapped shot flies, in seconds: about 40% further than before (owner request 2026-12-02) */
const SHOT_LIFE={gun:1.12,spell:1.1};
function doAttack(){
  if(G.p.carry||G.p.stunT>0||riding(G.p))return;
  if(hellOn(G.p)){if(!(G.p.hgCd>0)){hellShot(G.p);G.p.hgCd=HELLGUN.cd}return}
  if(bowOn(G.p)){bowLoose(G.p,0);return}
  if(kitOf(G.p)){doMove('small');return}
  const p=G.p,id=p.weapon,W=WEAPONS[id];if(p.cd.slash>0||p.guard)return;
  if(wolfForm(p)){wolfClaw(p);return}
  if(W.m==='spell'&&p.mana<W.cost)return;
  const cs=comboStep(p,W.cd),ranged=W.m==='shoot'||W.m==='spell'||pageUser(p);
  if((W.m==='shoot'&&gunHero(p)||p.char==='Sage'||p.char==='Mad Scientist'||p.char==='Chrono Thief')&&ownWeapon(p,id))streakTick(p);p.cd.slash=W.cd*cdMulOf(p)/timeHaste(p)/batK(p,'haste')/bzK(p,'haste')/streakHaste(p)/shadeK(p,'haste')/lassoHaste(p)*(p.pov&&!ranged?COMBO3.rest[cs]:1);if(W.m!=='shoot'&&p.char==='Vigilante'&&ownWeapon(p,id))streakTick(p);if(!ranged&&abilBuff(p,'price'))payBlood(p);p.atkT=p.pov?COMBO3.atk[cs]:Math.min(.3,p.cd.slash);p.atkDur=p.atkT;const dmg=weaponDamage(id)*dmgMul()*sigHit(p,id)*(p.empT>0&&p.char==='Ranger'?plus(SIG.Ranger.emp.k):1),vp=sigOf(p)&&sigOf(p).push&&ownWeapon(p,id)?sigOf(p).push:0,up=upgradeLevel(p,id),fx=Math.cos(p.face),fy=Math.sin(p.face);
  if(up)G.fx.push({k:'ring',x:p.x+fx*12,y:p.y-24+fy*12,r:6,to:26+Math.min(up,5)*7+up,t:.24,m:.24,shape:up>=2?'diamond':'circle',c:WEAPON_LV[up].a});
  if(W.m==='shoot'&&slinger(p)){slingerShot(p,weaponDamage(id)*dmgMul()*MELEE_UP[up]);p.atkL=.08;return}
  if(W.m==='spell')p.mana-=W.cost;
  if(ranged){const B={id,dmg,up,vp,ranged:1};if(p.pov&&cs)blowAt(p,B,cs);else{p.atkL=.08;shotOut(p,B)}return}
  const pv=!!p.pov,vig=p.char==='Vigilante'&&ownWeapon(p,id),bm=beastSpear(p),pro=p.char==='Prodigy'&&ownWeapon(p,id),reap=p.char==='Blood Reaper'&&ownWeapon(p,id),spark=pro&&(p.btN||0)>=KITNUM.Prodigy.spark.every-1?1:0,price=abilBuff(p,'price')?KITNUM['Blood Reaper'].price:null,mdmg=dmg*MELEE_UP[up]*(spark?plus(KITNUM.Prodigy.spark.dmg)/plus(KITNUM.Prodigy.hit):price?plus(price.dmg)/sigHit(p,id):1)*(pv?POVK.dmg*COMBO3.dmg[cs]*(airborne(p)?POVK.air:1):1),reach=(price?Math.max(price.reach,meleeReach(W,up)):meleeReach(W,up))*(vig?1.15:bm?BEAST.thrust.reach:titanOn(p)?TITAN.reach:1)*(pv?POVK.reach*COMBO3.reach[cs]:1),arc=(vig?Math.max(meleeArc(up),SIG.Vigilante.arc):bm?BEAST.thrust.arc:reap||price?Math.max(meleeArc(up),KITNUM['Blood Reaper'].arc):meleeArc(up))*(pv?COMBO3.arc[cs]:1),fin=pv&&cs===2,kb=(vig?SIG.Vigilante.kb:bm?BEAST.thrust.kb:pro?KITNUM.Prodigy.kb:W.m==='shield'?300:W.m==='unarmed'?90:170)*(pv?COMBO3.kb[cs]:1),B={id,mdmg,reach,arc,up,kb,fin,bm,pro,spark,cut:price&&!reap?1:0/* the Jester's knife has no held attack that bleeds, so with a copied Blood Price her swings do */};if(price)G.fx.push({k:'bloodswing',x:Math.round(p.x),y:Math.round(p.y),a:+p.face.toFixed(3),r:Math.round(reach),t:.35,m:.35});
  if(pv&&airborne(p))p.slam=Math.max(p.slam||0,fin?2:1);cue(p,'attack',W.m==='unarmed'&&!pv?'hit':'slash');if(pv){povStep(p,reach,arc);blowAt(p,B,cs)}else meleeBlow(p,B)
}
/* what leaves the hand: a gun's or a bow's shots, or a spell's */
function shotOut(p,{id,dmg,up,vp}){const W=WEAPONS[id],fx=Math.cos(p.face),fy=Math.sin(p.face);if(pageUser(p)){pageOut(p,dmg,up);return}
  if(W.m==='shoot'){cue(p,'attack','shot');const sty={bow:'arrow',blaster:'plasma',tommy:'tracer',camera:'flash',wind:'wind'}[id]||'bullet',sp=sty==='arrow'?470:sty==='plasma'?430:sty==='wind'?560:640;for(const off of GUN_UP[up].angles){const a=p.face+off;G.shots.push({x:p.x+fx*24,y:p.y-24+fy*24,vx:Math.cos(a)*sp,vy:Math.sin(a)*sp,r:sty==='plasma'?7:sty==='wind'?8:4,from:'p',life:SHOT_LIFE.gun,hs:p.char,dmg:dmg*GUN_UP[up].damage*(W.tap||1),small:true,kb:ownWeapon(p,id)&&p.char!=='Inventor'&&(sigOf(p)&&sigOf(p).kb||(gunHero(p)?GUN_BASIC.kb:0))||undefined,slowS:ownWeapon(p,id)?p.char==='Inventor'?SIG.Inventor.slow:p.char==='Chrono Thief'?KITNUM['Chrono Thief'].slow:undefined:undefined,arc:ownWeapon(p,id)&&p.char==='Mad Scientist'?KITNUM['Mad Scientist'].jumps[0]:undefined,emp:p.empT>0&&p.char==='Ranger'?1:undefined,tier:up,lv:up,pierce:up>=2&&PIERCING_WEAPONS.has(id)?1:0,piercing:up>=2&&PIERCING_WEAPONS.has(id),fx:sty,col:sty==='wind'?bzCol(p,'150,225,255'):HERO_COL[p.char]&&ownWeapon(p,id)?HERO_COL[p.char]:sty==='plasma'?'111,220,255':'255,220,120',a})}muzzle(p.x+fx*30,p.y-24+fy*30,p.face,sty);return}
  if(W.m==='spell'){cue(p,'attack','bolt');const sage=p.char==='Sage'&&ownWeapon(p,id),sty={book:'arcane',flask:'flask',candle:'ember',staff:'current',cards:'card'}[id]||'orb',cur=sty==='current',v=cur?STAFF.sp:450;for(const off of SPELL_UP[up].angles){const a=p.face+off;const ice=p.char==='Ice Archmage'&&ownWeapon(p,id);G.shots.push({...(p.char==='Phantom'&&ownWeapon(p,id)?{small:true,pierce:99}:{}),stunP:cur&&!ice?STAFF.stun:undefined,stunT:cur&&!ice?STAFF.stunT:undefined,x:p.x+fx*20,y:p.y-24+fy*20,vx:Math.cos(a)*v,vy:Math.sin(a)*v,r:6,from:'p',life:SHOT_LIFE.spell,hs:p.char,dmg:dmg*SPELL_UP[up].damage*(W.tap||1),blast:SPELL_UP[up].blast,tier:up,lv:up,slowS:ownWeapon(p,id)&&(p.char==='Illusionist'||p.char==='Puppeteer'||p.char==='Soul Stealer'||ice)?KITNUM[p.char].slow:undefined,fx:sty,col:sage?SAGE.white:bzCol(p,spellCol(p.char,sty)),a,hopT:THROWN_HOP[sty]?SHOT_LIFE.spell:0,vpush:vp||undefined,kb:sage?sageKb(p):ownWeapon(p,id)&&(p.char==='Gravity Mage'||p.char==='Gravity Weaver')?KITNUM[p.char].kb:undefined,tug:ownWeapon(p,id)&&p.char==='Gravity Mage'?KITNUM[p.char].tug:undefined})}return}
}
/* what a melee attack hits, all at once: enemies, people, a webbed ally, and things that break */
function meleeBlow(p,B){LV_NOW=B.up||0;if(isJester(p)&&p.arrow&&p.arrow.t>0)SHOT_NOW={ar:p.arrow.k};/* copied trick arrows go on her knife */try{meleeBlow0(p,B)}finally{LV_NOW=0;SHOT_NOW=null}}
function meleeBlow0(p,{id,mdmg,reach,arc,up,kb,fin,bm,pro,spark,cut}){const W=WEAPONS[id],fx=Math.cos(p.face),fy=Math.sin(p.face);p.swingArc=arc;p.swing=.17;p.swingA=p.face;p.swingR=reach;if(p.fz>0)return;let n=0,landed=false;
  if(bm)G.fx.push({k:'thrust',x:p.x,y:p.y,a:+p.face.toFixed(3),len:Math.round(reach),t:.18,m:.18,c:'255,240,200'});
  for(const e of G.enemies.slice()){if(e.dead||e.fleshDown||e.scrapDown)continue;const d=dist(e,p);if(d>reach+e.r)continue;const a=Math.atan2(e.y-p.y,e.x-p.x);let da=Math.abs(a-p.face)%TAU;if(da>Math.PI)da=TAU-da;if(da<arc||d<e.r+p.r+4){if(!e.buried)landed=true;hitEnemy(e,mdmg,a,kb,fin);if(fin&&!e.dead)throwFoe(e,COMBO3.toss);if(cut&&!e.dead)bldFor(e,p,mdmg,KITNUM['Blood Reaper'].bleeds[0]);if(W.m==='shield'&&up>=2)shieldInterrupt(e);n++}}
  for(const c of G.npcs){if(c.dead)continue;const d=dist(c,p);if(d>reach+10)continue;const a=Math.atan2(c.y-p.y,c.x-p.x);let da=Math.abs(a-p.face)%TAU;if(da>Math.PI)da=TAU-da;if(da<arc)hitNpc(c,mdmg,a,true)}
  beastArea(q=>dist(q,p)<=reach+q.r&&angGap(Math.atan2(q.y-p.y,q.x-p.x),p.face)<arc);
  fenceArea(q=>dist(q,p)<=reach+q.r&&angGap(Math.atan2(q.y-p.y,q.x-p.x),p.face)<arc,p);
  webAlly(p,q=>dist(q,p)<=reach+q.r&&angGap(Math.atan2(q.y-p.y,q.x-p.x),p.face)<arc);
  for(const c of (G.props||[])){if(!['pillar','egg','scrapPart'].includes(c.kind)||c.done)continue;const d=dist(c,p);if(d>reach+c.r)continue;const a=Math.atan2(c.y-p.y,c.x-p.x);let da=Math.abs(a-p.face)%TAU;if(da>Math.PI)da=TAU-da;if(da<arc||d<c.r+p.r+4){if(c.kind==='egg')eggHit(c);else if(c.kind==='scrapPart')scrapPartHit(c,p);else pillarHit(c,p,false);n++}}
  if(landed&&W.m==='heal'&&up>=2)weaponHealAlly(p);if(landed&&p.char==='Exorcist'&&id==='censer')censerSmoke(p);if(landed&&pro){p.btN=spark?0:(p.btN||0)+1;if(spark){G.fx.push({k:'batspark',x:Math.round(p.x+fx*reach*.75),y:Math.round(p.y+fy*reach*.75),a:+p.face.toFixed(3),t:.4,m:.4});sfx('bolt')}}
  if(n&&W.m==='heal'){const h=p.s.maxHp*.01*p.stats.hea*p.s.mendMul;p.hp=Math.min(p.s.maxHp,p.hp+h);burst(p.x,p.y-24,'#6fdca0',3)}
  if(n>2)shake(1.5);if(p.pov&&n&&W.m!=='heal')G.hitStop=Math.max(G.hitStop||0,COMBO3.stop);if(fin){if(n)shake(3);if(!airborne(p))G.fx.push({k:'kit',p:'ring',x:p.x+fx*reach*.55,y:p.y+fy*reach*.55,r:reach*.6,t:.3,m:.3,c:'#d8c49a'})}
  // nobody there, but a wall or a tree: that is heard
  if(!n&&!landed)for(const k of [.4,.7,1]){const x=p.x+fx*reach*k,y=p.y+fy*reach*k;if(wall(x/T|0,y/T|0)||castleWall(x,y,0)||bunkWall(x,y,0)||towerWall(x,y,0)){cue(p,'surf',0,surfAt(x,y),x,y);break}}
}
/* third person: a blow (or a second or third shot) waits until the move gets there; being stunned, downed or webbed first stops it */
function blowAt(p,B,cs){const k=COMBO3.land[B.ranged?'r':'m'][cs];B.t=Math.min(k*p.atkT,p.cd.slash*.8);p.atkL=Math.round(B.t/p.atkT*100)/100;p.blow=B}
function blowStep(p,dt){const B=p.blow;if(!B)return;if(p.deadT>0||p.respawnT>0||p.stunT>0||p.grabT>0||p.guard||p.dashT>0){p.blow=null;return}if((B.t-=dt)>0)return;p.blow=null;if(B.claw)clawHit(p,B.reach,B.cs);else if(B.ranged)shotOut(p,B);else meleeBlow(p,B)}
/* The spell (Q) was removed on the owner's request (2026-12-16: "remove spell completely"); Q zooms in third person. */
function explode(s){const p=G.p,R=s.blast||p.s.blast;if(s.one)s.breaks=0;/* a rocket fist bursts once: on whom it hits, or where it ends */impact(s,R);if(s.mend)flaskMend(s,R);bellBlast(s.x,s.y+22,R,p);sfx('boom');shake(s.blast?.8:2);beastArea(a=>Math.hypot(a.x-s.x,a.y-22-s.y)<R,s.zd?s.z+R:999);if(!(s.zd&&s.z>FENCE.h+R))fenceArea(q=>Math.hypot(q.x-s.x,q.y-22-s.y)<R,{x:s.x-s.vx*.05,y:s.y+22-s.vy*.05});for(const c of G.npcs){if(!c.dead&&Math.hypot(c.x-s.x,c.y-22-s.y)<R)hitNpc(c,s.dmg,Math.atan2(c.y-s.y,c.x-s.x),true)}for(const e of G.enemies.slice()){if(!e.dead&&Math.hypot(e.x-s.x,e.y-22-s.y)<R+e.r){if(s.one)stagger(e,Math.atan2(e.y-s.y,e.x-s.x),s.kb,false);hitEnemy(e,s.dmg,Math.atan2(e.y-s.y,e.x-s.x),s.kb||210,!!s.heavy);if(s.slowS&&!e.dead)e.slowT=Math.max(e.slowT||0,s.slowS);if(s.tug&&!e.dead&&!ccFixed(e)&&!(e.pl&&(titanOn(e.pl)||perkGuard(e.pl,true))))shove(e,Math.atan2(p.y-e.y,p.x-e.x),Math.min(s.tug,Math.max(0,dist(e,p)-44)))/* one step closer */}}
  /* a void shot hurts first and pushes after: until 2026-12-25 it pushed first, and then nobody was left in the blast to be hurt */if(s.vpush)voidPush(s,Math.max(R,46))}
const TEAM_ABILITY={bruiser:{n:'Taunt',cd:14,d:'Draw nearby enemies and reduce damage taken.'},striker:{n:'Break',cd:12,d:'Your next hit breaks a target and can interrupt a cast.'},shooter:{n:'Mark',cd:10,d:'Mark an aimed enemy so the party deals more damage.'},medic:{n:'Mend Link',cd:8,d:'Heal the lowest-life nearby ally over time.'},scout:{n:'Rescue Dash',cd:12,d:'Dash to an ally and shield you both.'}};
function chooseBoon(id){const p=G.p;if(!p.boonPending||(id!=='wide'&&id!=='opening'))return false;const b=p.runBoons||(p.runBoons={wide:0,opening:0});if((b[id]||0)>=3)return false;b[id]=(b[id]||0)+1;p.boonPending=false;sfxMe(p,'learn');achievementUnlock(p,'boon');addLog(id==='wide'?'Dodge protection increased.':'Dodge openings last longer.');writeSave();return true}
/* One target rule for both the action and the player's target preview. */
function teamTarget(p,k,aim=mouse){if(k==='shooter')return G.enemies.filter(e=>!e.dead&&!e.fleshDown&&!e.scrapDown&&dist(e,p)<450&&inSight(p,e)&&!concealed(e,p)).sort((a,b)=>Math.hypot(a.x-aim.x,a.y-aim.y)-Math.hypot(b.x-aim.x,b.y-aim.y))[0]||null;
  if(k==='medic')return G.players.filter(q=>!q.deadT&&!q.respawnT&&dist(q,p)<400).sort((a,b)=>a.hp/a.s.maxHp-b.hp/b.s.maxHp)[0]||null;
  if(k==='scout')return G.players.filter(q=>q!==p&&!q.respawnT&&dist(q,p)<350).sort((a,b)=>a.hp/a.s.maxHp-b.hp/b.s.maxHp)[0]||null;return null}
/* what a team ability sounds like, with a word of theirs: the taunt, the break, the mark and the mend. The dash has its own */
const TEAM_SND={bruiser:'boom',striker:'lock',shooter:'ping',medic:'pull'};
function doTeam(){const p=G.p;if(p.carry)return false;const k=archKey(p.char),ability=TEAM_ABILITY[k];if(!ability||p.teamCd>0||p.deadT>0||p.respawnT>0||G.mode!=='play')return false;drawNow(p);
  if(k==='bruiser'){for(const e of G.enemies)if(!e.dead&&dist(e,p)<220){e.tauntId=p.id||0;e.tauntT=4;e.aware=true}p.tauntGuard=4;G.fx.push({k:'ring',x:p.x,y:p.y,r:20,to:220,t:.5,m:.5,c:'#80caff'})}
  else if(k==='striker'){p.breakReady=6;text(p.x,p.y-80,'BREAK READY','#ffe27a',true)}
  else if(k==='shooter'){const target=teamTarget(p,k);if(!target){addLog('No enemy in range or sight to mark.');return false}target.markT=6;target.aware=true;text(target.x,target.y-100,'MARKED','#ffd860',true)}
  else if(k==='medic'){const q=teamTarget(p,k);if(!q)return false;q.mendT=4;q.mendBy=p.id;q.mendRate=q.s.maxHp*.3/4;addLog('Mend Link: '+esc(q.pname||label(q.char))+'.');text(q.x,q.y-80,'MEND LINK','#80e5aa',true)}
  else{const q=teamTarget(p,k);if(q){addLog('Rescue Dash: '+esc(q.pname||label(q.char))+'.');const dx=q.x-p.x,dy=q.y-p.y,d=Math.hypot(dx,dy)||1,steps=Math.max(1,Math.ceil(Math.max(0,d-35)/12));for(let i=0;i<steps;i++)if(move(p,dx/d*Math.min(12,Math.max(0,d-35)),dy/d*Math.min(12,Math.max(0,d-35))))break;p.inv=Math.max(p.inv,1);if(dist(p,q)<70)q.inv=Math.max(q.inv,1)}else{doDash();p.inv=Math.max(p.inv,1)}if(q)sfx('dash');text(p.x,p.y-80,'RESCUE DASH','#b9a4ff',true)}
  cue(p,'ability');if(TEAM_SND[k])sfx(TEAM_SND[k]);p.teamCd=ability.cd*cdMulOf(p);achievementUnlock(p,'teamAbility');return true}
function doHeal(){const p=G.p;if(p.guard||p.cd.pull>0||p.mana<22||p.hp>=p.s.maxHp)return;p.mana-=22;p.cd.pull=5*cdMulOf(p);p.castT=.45;p.healFx=.8;const h=Math.min(p.s.maxHp-p.hp,p.s.maxHp*(.05+.045*p.stats.hea)*p.s.mendMul);p.hp+=h;threatHeal(p,h);text(p.x,p.y-72,'+'+Math.round(h),'#6fdca0',true);burst(p.x,p.y-24,'#6fdca0',18,120);G.fx.push({k:'ring',x:p.x,y:p.y-20,r:40,to:10,t:.4,m:.4,c:'#6fdca0'});sfx('pull')}
/* ---------- Style helpers ---------- */
/* Each hero's own shot colour (owner request 2026-12-02). The shapes are in VX_SHOT (effects3d.js). Sage, Falcon EX and the
   Gunslinger keep the colours they were designed with. */
const HERO_COL={Detective:'255,206,92',Ranger:'150,232,104',Inventor:'90,240,220',Phantom:'140,255,196',Pyromancer:'255,128,44',Chronomancer:'112,221,255',Voidwalker:'166,92,255','Gravity Mage':'214,120,255',
  Illusionist:'255,96,176',Vigilante:'255,92,72',Guardian:'255,216,104',Firefighter:'96,196,255',Prodigy:'255,158,206',Beastmaster:'255,176,84',Exorcist:'255,236,160',Druid:'128,226,110',Cyborg:'255,76,76'};
function spellCol(ch,sty){if(HERO_COL[ch])return HERO_COL[ch];const w=SPECS[ch]&&SPECS[ch].wc;if(sty==='flask')return'90,240,110';if(sty==='ember')return'255,150,60';if(sty==='card')return'255,90,200';if(w&&w[0]==='#'&&w.length===7)return parseInt(w.slice(1,3),16)+','+parseInt(w.slice(3,5),16)+','+parseInt(w.slice(5,7),16);return'190,120,255'}
function glowP(x,y,c,n=1,sp=60,t=.4,s=3){for(let i=0;i<n;i++){const a=rnd(TAU),v=rnd(sp*.2,sp);G.fx.push({k:'g',x:x+rnd(-3,3),y:y+rnd(-3,3),vx:Math.cos(a)*v,vy:Math.sin(a)*v,t:rnd(t*.5,t),m:t,c,s:rnd(s*.5,s)})}}
function muzzle(x,y,a,sty){const hf=sty==='hellfire';G.fx.push({k:'muz',x,y,a,t:hf?.07:.09,m:hf?.07:.09,big:sty==='plasma'||sty==='tracer'||hf,hf:hf?1:undefined});glowP(x,y,hf?'255,80,20':sty==='wind'?bzCol(G.p,'159,232,255'):sty==='arrow'?'232,226,206':'255,210,110',4,150,.18,2.5);if(sty!=='arrow')G.fx.push({k:'p',x,y,vx:-Math.cos(a)*40+rnd(-30,30),vy:-60,t:.4,m:.5,c:hf?'#ff6a2a':'#e8c070',s:2.5})}
function impact(s,R){const c=s.col||'190,120,255';if(s.fx==='flask')burst(s.x,s.y+6,'rgb('+c+')',16,210);else if(s.fx==='skull')burst(s.x,s.y,'#e4dcc4',10,170);if(s.pool&&!s.pooled){s.pooled=1;G.hazards.push({x:s.x,y:s.y+22,r:s.pool.r,t:s.pool.t,dps:s.pool.dps,from:s.from,pid:s.pid,col:c})}G.fx.push({k:'nova',x:s.x,y:s.y,r:R||20,t:.32,m:.32,c,a:rnd(TAU)});glowP(s.x,s.y,c,R?22:8,R?260:150,.5,4);if(R)shake(.5)}
/* ---------- NPCs, gore and talk ---------- */
const TALK={
 idleDay:['Lovely day, if nothing eats you.','The berries here are safe. Mostly.','Mind the shrubs, things live in them.','Have you seen my goat?','I buried my savings. I forgot where.','My knees say rain. My knees are liars.','I used to have a quiet job.','Do you take requests?','That hat suits you. Is it a hat?'],
 idleNight:['Keep to the torchlight.','I hear bones clicking out there.','You should not be out this late.','Something moved in the ferns.','Count the lamps. If one is missing, run.','I leave a candle for the ones who are late.','The owls have stopped. I do not like that.','Night shift again. Story of my life.'],
 hero:['Thank the stars, a hero!','You will save us, right?','Strike them down for us!','My children play at being you.','You look taller in the stories.','Finally, somebody with a plan. You do have a plan?'],
 villain:['Please, I have a family!','Do not look at me. Do not look at me.','Take what you want, just go!','I pay my taxes to whoever is standing here.','Nice cape. Please do not kill me.'],
 danger:['Monsters! Run!','They are right behind me!','Help! Over here!','Get away from me!','I told everyone it was not a bear!','Not the face!'],
 hurt:['Aagh! My arm!','Why are you doing this?!','Stop! Please!','I am bleeding!'],
 hurtEnemy:['It bit me!','Get it off! Get it off!','Somebody help!'],
 witness:['Murderer!','Oh gods, there is so much blood!','You killed them! Stay back!','Run! Run for your life!'],
 witnessEnemy:['They got poor Tam!','Do not let them take me too!','It tore them apart!'],
 boss:['The ground is shaking!','What IS that thing?!','Do not go near the gate!','Nobody told me it had THAT many teeth!'],
 lowHp:['You look half dead, friend.','Drink something, you are bleeding.','Rest at the haven!','You are leaking. Is that yours?'],
 killer:['That is the killer!','Keep your distance, butcher.','Do not hurt me, I saw nothing!'],
 gate:['The gate is open. Gods help us.','Something waits past those ruins.'],
 villainArrive:['Their masters are here!','The villains have come!']
};
function say(c,kind,chance=1){if(c.dead||Math.random()>chance)return;const k=kind==='villain'?'villainArrive':kind;if(c.qt>.6&&!['hurt','hurtEnemy','witness'].includes(k))return;c.quip=pick(TALK[k]);c.qt=2.6}
/* The wounded scout can't be hurt or knocked away until revived, so the objective can't vanish or slide out of reach */
function hitNpc(c,d,a,byPlayer){if(c.dead||c.wounded||c.fixed||byPlayer&&ultSpares(G.p))return;c.hp-=d;c.kx=(c.kx||0)+Math.cos(a)*180;c.ky=(c.ky||0)+Math.sin(a)*180;c.scare=4;c.flash=.1;cue(c,'struck','hit',byPlayer?G.p.id||1:0);bleed(c.x,c.y-26,Math.cos(a),Math.sin(a),10);if(c.hp<=0)killNpc(c,a,byPlayer);else say(c,byPlayer?'hurt':'hurtEnemy')}
/* ---------- Gore. Blood scales with the damage relative to the target's life, so a pistol pop bleeds little and an ultimate bleeds a lot. ---------- */
const GORE={hit:26,kill:64,cap:420,trailT:.4,poolMin:16,poolMax:30,mark:.34};
const GORE_KIT={necro:['#8c1820','#5e0f16','#e8dcc0'],toxic:['#3f6a2a','#26401a','#a8c070'],void:['#6a2a7a','#3e1a4a','#c090d8']};
const goreCols=e=>e.mob?GORE_KIT[e.owner==='Necromancer'?'necro':e.owner==='Toxin Alchemist'?'toxic':'void']:['#a8202c','#8c1820','#6c1018'];
/* Spray along the hit direction: more damage, more blood. Crits roughly double it. */
function goreSpray(o,ang,frac,crit){const n=clamp(Math.round(4+frac*GORE.hit*(crit?1.8:1)),4,34);bleed(o.x,o.y-Math.min(40,o.r+14),Math.cos(ang),Math.sin(ang),n)}
/* Chunks that bounce, land and leave their own marks. Once you are down they stop moving. */
function goreChunks(e,ang,n){const cols=goreCols(e);for(let i=0;i<n;i++){const an=ang+rnd(-1.8,1.8),v=rnd(70,240);G.fx.push({k:'gib',x:e.x,y:e.y-rnd(10,Math.min(60,e.r+30)),z:0,vx:Math.cos(an)*v,vy:Math.sin(an)*v*.6,vz:rnd(-280,-90),spin:rnd(-14,14),rot:0,t:rnd(.6,1),m:1,s:rnd(2,5),col:pick(cols),kind:'bit'})}}
function gorePool(e,scale=1){addDecal(e.x,e.y,e.r*scale+rnd(GORE.poolMin,GORE.poolMax),true,goreCols(e)[1]);for(let i=0;i<3;i++){const a=rnd(TAU),d=rnd(e.r*.6,e.r*2.4);addDecal(e.x+Math.cos(a)*d,e.y+Math.sin(a)*d*.6,rnd(3,9),false,goreCols(e)[0])}}
/* A badly wounded enemy drips as it moves. Throttled, so a crowd cannot flood the decal list. */
function goreTrail(e,dt){if(e.dead||!e.moving||e.hp>=e.maxHp*.35)return;e.goreT=(e.goreT||0)-dt;if(e.goreT>0)return;e.goreT=GORE.trailT;addDecal(e.x+rnd(-3,3),e.y+rnd(-3,3),rnd(2.5,5),false,goreCols(e)[0])}
function bleed(x,y,dx,dy,n){for(let i=0;i<n;i++){const a=Math.atan2(dy,dx)+rnd(-.9,.9),v=rnd(40,260);G.fx.push({k:'blood',x,y,z:0,vx:Math.cos(a)*v,vy:Math.sin(a)*v*.5,vz:rnd(-180,-30),t:rnd(.35,.8),m:.8,s:rnd(1.5,4)})}}
function killNpc(c,a,byPlayer){
  c.dead=true;sfx('hurt');shake(2.5);bleed(c.x,c.y-26,Math.cos(a),Math.sin(a),46);bleed(c.x,c.y-34,0,-1,18);
  const sp=SPECS[c.art]||SPECS[c.name]||SPECS.Tourist;[[sp.s,7,'head'],[sp.t,8,'torso'],[sp.t,4,'arm'],[sp.t,4,'arm'],[sp.b,4,'leg'],[sp.b,4,'leg'],['#8c1820',3,'bit'],['#a8202c',3,'bit'],['#6c1018',3,'bit'],['#e8dcc0',2,'bone']].forEach(([col,s,kind])=>{const an=a+rnd(-1.7,1.7),v=rnd(70,250);G.fx.push({k:'gib',x:c.x,y:c.y-rnd(14,40),z:0,vx:Math.cos(an)*v,vy:Math.sin(an)*v*.6,vz:rnd(-300,-100),spin:rnd(-14,14),rot:0,t:rnd(.7,1.1),m:1.1,s,col,kind,hair:sp.h})});
  addDecal(c.x,c.y,rnd(20,30),true);G.fx.push({k:'corpse',name:c.name,x:c.x,y:c.y,t:9,m:9});
  G.npcs.forEach(o=>{if(o!==c&&!o.dead&&dist(o,c)<300){o.scare=7;say(o,byPlayer?'witness':'witnessEnemy',.8)}});
  if(byPlayer){G.p.killerT=45;addLog('You killed a '+esc(c.name.toLowerCase())+'. Witnesses scatter.')}
}
function addDecal(x,y,r,pool,col){const d=G.decals||(G.decals=[]);d.push({x,y,r,pool,col,seed:Math.random()*99|0});if(d.length>GORE.cap)d.shift()}
/* whether somebody stands in it: a round one, or a fan (fan: so far to each side of a) */
const inPool=(h,o)=>{const d=dist(o,h);return d<h.r+(o.r||0)&&(!h.fan||d<40+(o.r||0)||angGap(Math.atan2(o.y-h.y,o.x-h.x),h.a)<=h.fan+Math.atan2(o.r||0,d))};
function tickHazards(dt){(G.hazards||[]).forEach(h=>{if((h.kind||h.k)==='corruption')return;h.t-=dt;if(h.spore)return;h.tk=(h.tk||0)-dt;if(h.tk<=0){h.tk=.45;if(h.from==='e'){for(const q of G.players){G.p=q;if(dist(q,h)<h.r+q.r&&!(q.lz>6))hurtPlayer(h.dps)}}else{G.p=ownerOf(h);byFire(h.fire?h:null,()=>{for(const e of G.enemies.slice())if(!e.dead&&inPool(h,e))hitEnemy(e,h.dps,0,0)})}if(!h.fan/* an ultimate spares people */)for(const c of G.npcs)if(!c.dead&&dist(c,h)<h.r)hitNpc(c,h.dps,rnd(TAU),h.from!=='e')}});if(G.hazards)G.hazards=G.hazards.filter(h=>(h.kind||h.k)==='corruption'||h.t>0)}
/* ---------- Asset-driven villains: Necromancer, Void Empress, Toxin Alchemist ---------- */
const KIT_OF={Necromancer:'necro','Void Empress':'void','Toxin Alchemist':'toxic'};
const WS=.62; // world units per sprite pixel: makes them about 104 tall
/* face: which way the artwork attacks (-1 left, 1 right, 0 both). hits: when damage lands, as a share of the move. */
/* The Void Empress's special: each hit reaches r0, then step further (the voxel view draws the same rings) */
const VOID_RING={r0:70,step:48};
const KIT={
 necro:{col:'110,255,170',small:{dur:.85,hits:[.42],face:-1},moderate:{dur:1.15,hits:[.42,.62],face:-1},special:{dur:2.3,hits:[.42,.5,.58,.66,.74,.82,.9],face:1,sp:1}},
 void:{col:'190,110,255',small:{dur:.85,hits:[.3],face:-1},moderate:{dur:1.2,hits:[.45,.8],face:0},special:{dur:2.3,hits:[.4,.5,.6,.7,.8,.9],face:0,sp:1}},
 toxic:{col:'140,240,70',small:{dur:.85,hits:[.55],face:-1},moderate:{dur:1.15,hits:[.5],face:-1},special:{dur:2.3,hits:[.45,.6,.75,.9],face:0,sp:1}}
};
const SPECIAL_CD=KITNUM.all.wait;
/* ---------- The Ranger's trick arrows and Berserk (owner request 2026-12-16; replaces Vanish) ----------
   C shows three arrows for KITNUM.Ranger.pick seconds (p.aq: which one, and the time left). Each E, or C again (on a phone the Ability button), goes on to the next; the one it
   stands at when the time is over is the one, fire if nothing was pressed (owner 2026-12-26). It lasts t seconds, and the cooldown starts with it. Going down or a new stage ends the choice and costs nothing. Every bow arrow while it lasts, tap, held, gold or thrown up, carries it (s.ar, tagOwned):
   fire burns for burn seconds (a share bk of the hit every half second); ice slows for slow seconds and stuns one time in ten;
   poison adds pk of the hit spread over pt seconds, stacking. Berserk: after every three picks the next press makes you berserk until you
   fall or the stage changes: +haste attack speed, +speed movement, dark arrows that burst where they strike, hitting it and everything
   within r again (spread: the burst is the arrow at +spread, less the arrow itself, so the target takes +5 in all). Who else has it, and with which numbers: BERSERK.who. */
const ARROWS=(K=>({t:K.t,fire:{n:'Fire arrow',col:'255,120,40',burn:K.fire.burn,bk:.15},ice:{n:'Ice arrow',col:'150,225,255',slow:K.ice.slow,stun:K.ice.stun,stunT:K.ice.stunT},poison:{n:'Poison arrow',col:'120,230,80',pk:.5,pt:K.poison.t}}))(KITNUM.Ranger);
const ARROW_KINDS=['fire','ice','poison'];
/* One table for everybody (owner 2027-01-01): a further hero is one line in who, and every number of it is here. haste, speed: +n in the game's notes (plus). life: another life for so many times (1 at most).
   every: after how many uses of their own Ability the next press starts it (Pixie's counts only when it copied somebody). pvp: also in Warzone. longer: their own Ability lasts so many times as long, but not in Warzone (owner 2027-01-02, bzLong). arrows: bow arrows that burst.
   hue: feet (the ring and light on the ground) and its dark sparks, light, the word and its ring, and own: what their own effects turn to, edge and core ('' : they stay).
   ult: the ultimate while it lasts: when it strikes, how long it is, and its name, colour, pattern and sign */
const BERSERK={every:KITNUM.Ranger.berserk,/* the other life: up at once with all of it, and safe for so many seconds */rise:1.5,/* how long it lasts in Warzone (owner 2027-01-01, after AI matches); elsewhere until they fall or the stage ends */len:20,r:90,spread:5,col:'40,110,50',
 who:{
  Ranger:{haste:5,speed:2,life:1,pvp:1,arrows:1,hue:{feet:'52,194,97',dark:'10,90,41',light:'#58e070',say:'#3fdc6a',ring:'#1e5a2a'},ult:{hits:[1.6,1.95,2.3],len:2.8,style:['Echo hunt','52,214,97','rays','arrow']}},
  Patriot:{haste:2,speed:1,life:1,pvp:1,hue:{feet:'255,165,31',dark:'255,243,176',light:'#ffb040',say:'#ffd35a',ring:'#b86a10',own:'255,223,107',core:'255,248,220'},ult:{hits:[1.2,1.55,1.9],len:2.4,style:['Storm at full power','255,214,96','spiral','star']}},
  'Mirror Jester':{haste:2,speed:2,life:1,pvp:1,hue:{feet:'246,242,255',dark:'12,9,17',light:'#e8e2ff',say:'#f6f2ff',ring:'#f6f2ff',own:'246,242,255',core:'12,9,17'},ult:{hits:[1.8,2.15,2.5],len:3,style:['Shattered dimension','232,226,255','shard','mirror']}},
  /* Ivy and Selene (owner 2027-01-02). fan: it goes ahead of her only, so far to each side; lies: and its poison stays on the ground so long, as strong as a pool of her red attack */
  'Toxin Alchemist':{haste:2,speed:2,life:1,pvp:1,longer:1.5,hue:{feet:'107,255,46',dark:'138,74,24',light:'#7dff46',say:'#a8ff6a',ring:'#8a4a18',own:'107,255,46',core:'138,74,24'},ult:{hits:[1.5,2.4,3.3],len:3.6,fan:70*Math.PI/180,lies:4,style:['Toxic Tide','107,255,46','bloom','flask']}},
  'Void Empress':{haste:2,speed:1,life:1,pvp:1,longer:1.5,hue:{feet:'160,75,255',dark:'43,15,102',light:'#a860ff',say:'#c79bff',ring:'#2b0f66',own:'160,75,255',core:'43,15,102'},ult:{hits:[3.1,3.3,3.5],len:3.6,opens:1.12,style:['Sudden Death','160,75,255','orbit','crown']}},
  /* Ember (owner 2027-01-02). stones: her Meteor Storm drops so many times as many, in the same time, but not in Warzone. Her ultimate strikes once, with all three strikes in it (whole), and lights the ground first (floor) */
  Pyromancer:{haste:2,speed:1,life:1,pvp:1,stones:1.5,hue:{feet:'63,159,255',dark:'223,244,255',light:'#3f9dff',say:'#7fd2ff',ring:'#1746d8',own:'63,159,255',core:'223,244,255'},ult:{hits:[2.5],whole:3,len:2.8,floor:'bluehour',lasts:4.9,style:['Blue Hour','63,159,255','flame','flame']}}}};
/* the sentence about it in an Ability's description */
const bzSay=(c,name,uses,look,ult)=>' '+name+' herself goes Berserk with the press after every '+BERSERK.every+' '+uses+': +'+BERSERK.who[c].haste+' attack speed, +'+BERSERK.who[c].speed+' speed, '+look+', another life instead of falling once, '+(BERSERK.who[c].longer?'this Ability lasts '+BERSERK.who[c].longer+' times as long'+(BERSERK.who[c].pvp?' (not in Warzone)':'')+', ':'')+'and her ultimate is '+ult+', until she falls or the stage ends'+(BERSERK.who[c].pvp?' ('+BERSERK.len+' seconds in Warzone)':'')+'.'+(BERSERK.who[c].pvp?'':' Not in Warzone.');
const bzOf=p=>p&&BERSERK.who[p.char]||null,bzLong=p=>p&&p.bzk&&!G.pvp&&bzOf(p)&&bzOf(p).longer||1,bzUltOf=c=>c&&BERSERK.who[c]?BERSERK.who[c].ult:null,bzCol=(p,c)=>p&&p.bzk&&bzOf(p)&&bzOf(p).hue.own||c,bzHex=(p,c)=>{const o=bzCol(p,'');return o?'rgb('+o+')':c};
/* p.bzk: 1 berserk, 2 berserk with the other life used up, 0 not. p.bzu: the big ultimate is running (the others see it by this) */
function bzRise(p){const B=bzOf(p);if(p.bzk!==1||p.summon||!B||!B.life)return false;p.bzk=2;p.hp=p.s.maxHp;p.inv=Math.max(p.inv||0,BERSERK.rise);p.stunT=p.webT=p.tiedT=0;p.bldT=p.weakT=0;p.healFx=1;
  G.fx.push({k:'ring',x:p.x,y:p.y-24,r:16,to:130,t:.6,m:.6,c:B.hue.say});burst(p.x,p.y-24,B.hue.say,18,180);text(p.x,p.y-92,'ANOTHER LIFE',B.hue.say,true);sfxBy(p,'revive_done');const me=G.p;G.p=p;if(!p.ai)addLog('Berserk gives you another life.');G.p=me;return true}
/* the C slot's words for the trick arrows: Berserk, the arrow and its seconds left, or Berserk ready */
const quiverLabel=p=>p.aq?ARROWS[ARROW_KINDS[p.aq.k]].n.split(' ')[0]+'?':p.bzk?'Berserk':p.arrow?ARROWS[p.arrow.k].n.split(' ')[0]+' '+Math.ceil(p.arrow.t)+'s':berserkDue(p)&&!((p.abilT||0)>0)?'Berserk ready':'';
/* the colour of berserk for what only this hero makes, or undefined */
const bzOwn=(p,ch)=>p&&p.bzk&&p.char===ch?bzOf(p).hue.own:undefined;
const bzK=(p,k)=>p&&p.bzk&&bzOf(p)?plus(bzOf(p)[k]):1;
const berserkDue=p=>{const B=bzOf(p);return!!B&&!p.bzk&&(p.abilN||0)>=BERSERK.every&&(!G.pvp||!!B.pvp)};
/* one use of their own Ability more. Nothing is counted while it lasts */
function bzCount(p){if(bzOf(p)&&!p.bzk)p.abilN=(p.abilN||0)+1}
function bzStart(p){const H=bzOf(p).hue;p.bzk=1;p.bzT=G.pvp?BERSERK.len:0;if(G.pvp&&!p.ai)addLog('Berserk for '+BERSERK.len+' seconds.');p.abilN=0;p.arrow=null;p.abilT=SPECIAL_CD*cdMulOf(p);text(p.x,p.y-92,'BERSERK',H.say,true);G.fx.push({k:'ring',x:p.x,y:p.y-24,r:20,to:150,t:.6,m:.6,c:H.ring});sfx('boom');cue(p,'ability');shake(5)}
/* Warzone: the time runs out, but never in the middle of the big ultimate; then three uses count again */
function bzStep(p,dt){if(!p.bzk||!(p.bzT>0))return;p.bzT=Math.max(p.bzu?.01:0,p.bzT-dt);if(p.bzT>0)return;p.bzk=p.abilN=0;text(p.x,p.y-80,'Berserk is over','#cdd6df')}
function quiverAbility(p){const ab=abilityOf(p);if(p.bzk&&!p.cop){text(p.x,p.y-70,'Already berserk','#9fe0a0');return}if((p.abilT||0)>0){addLog(ab.n+' ready in '+Math.ceil(p.abilT)+' seconds.');return}
  if(!p.ai){p.aq={k:0,t:KITNUM.Ranger.pick};sfxMe(p,'lock');return}arrowSet(p,pick(ARROW_KINDS))}
/* E, or the Ability button again, while the choice is open */
function arrowNext(p){if(!p||!p.aq)return false;p.aq={k:(p.aq.k+1)%ARROW_KINDS.length,t:p.aq.t};sfxMe(p,'hover');return true}
function arrowStep(p,dt){const q=p.aq;if(!q)return;if((q.t-=dt)>0)return;p.aq=null;arrowSet(p,ARROW_KINDS[q.k])}
function arrowSet(p,k){
  p.arrow={k,t:ARROWS.t};if(!p.cop)bzCount(p);p.abilT=SPECIAL_CD*cdMulOf(p);text(p.x,p.y-92,ARROWS[k].n.toUpperCase(),'rgb('+ARROWS[k].col+')',true);sfx('lock');cue(p,'ability')}
/* an arrow's effect on what it hit (base: the hit before armour). ARROW_TICK: the burn and the poison themselves carry nothing */
let ARROW_TICK=false;
function shotArrow(e,base){const s=SHOT_NOW;if(!s||ARROW_TICK||!e||!(s.ar||s.bz))return;const p=G.p,id=p&&p.id||1;
  if(s.bz){ARROW_TICK=true;try{for(const o of G.enemies.slice())if(foeAlive(o)&&Math.hypot(o.x-e.x,o.y-e.y)<BERSERK.r+(o.r||14))hitEnemy0(o,base*(plus(BERSERK.spread)-1),Math.atan2(o.y-e.y,o.x-e.x),60,false)}finally{ARROW_TICK=false}
    G.fx.push({k:'ring',x:Math.round(e.x),y:Math.round(e.y-20),r:10,to:BERSERK.r,t:.3,m:.3,c:'#2a6a34'})}
  if(e.dead||!foeAlive(e))return;const A=ARROWS[s.ar];if(!A)return;
  if(s.ar==='fire'){if(!(e.blazeT>0))e.blazeD=0;e.blazeT=Math.max(e.blazeT||0,A.burn);e.blazeBy=id;e.blazeB=fireBlue(p);e.blazeD=+Math.max(e.blazeD||0,base*A.bk).toFixed(2)}
  else if(s.ar==='ice'){e.slowT=Math.max(e.slowT||0,A.slow);if(Math.random()<A.stun){stunFor(e,A.stunT);text(e.x,e.y-90,'FROZEN','#bfefff',true)}}
  else if(s.ar==='poison'){if(!(e.psnT>0)||e.psnBy!==id)e.psnD=0;e.psnT=A.pt;e.psnBy=id;e.psnD=+((e.psnD||0)+base*A.pk/A.pt).toFixed(2)}}
/* once a second the poison of this player's arrows bites */
function poisonStep(p,dt){const id=p.id||1;for(const e of G.enemies.slice()){if(!(e.psnT>0)||e.psnBy!==id)continue;if(!foeAlive(e)){e.psnT=0;continue}e.psnT-=dt;e.psnTk=(e.psnTk||0)-dt;
  if(e.psnTk<=0){e.psnTk=1;ARROW_TICK=true;try{hitEnemy(e,e.psnD,0,0,false)}finally{ARROW_TICK=false}}if(!(e.psnT>0))e.psnD=0}}
/* The old small/moderate/special move kit is only for the enemy villains now. Players play the Necromancer, Void Empress and
   Toxin Alchemist like everyone else: basic attack, hold to charge, ability and passive. */
const kitOf=a=>a.char?null:(KIT_OF[a.vill?a.name:null]||null);
function startMove(a,id,aimX){const key=kitOf(a);if(!key||a.mv)return false;const M=KIT[key][id];const side=(aimX>=a.x)?1:-1;a.mv={id,key,t:0,dur:M.dur,hit:0,side,mirror:M.face!==0&&side!==M.face};sfx(id==='special'?'level':id==='moderate'?'boom':'bolt');return true}
function moveDamage(a,key,id){const base=a.char?a.s.dmg*statMul(a,'mag')*(1+(a.skills.spell||0)*.1)*dmgMul():a.dmg;return base*(a.char?{small:2.3,moderate:3.2,special:1.7}:{small:1,moderate:1.65,special:.7})[id]*(a.char?MELEE_UP[upgradeLevel(a,'signature')]:1)}
function strike(a,shape,dmg,kb){
  const inShape=t=>shape(t.x-a.x,t.y-a.y,t);
  if(a.char){for(const e of G.enemies.slice())if(!e.dead&&inShape(e))hitEnemy(e,dmg,Math.atan2(e.y-a.y,e.x-a.x),kb,!!(a.mv&&a.mv.id!=='small'));
    for(const c of (G.props||[]))if(!c.done&&inShape(c)){if(c.kind==='bell')bellStrike(c,a);else if(c.kind==='pillar')pillarHit(c,a,!!(a.mv&&a.mv.id!=='small'));else if(c.kind==='egg')eggHit(c);else if(c.kind==='scrapPart')scrapPartHit(c,a)}webAlly(a,inShape);beastArea(inShape);fenceArea(inShape,a);for(const c of G.npcs)if(!c.dead&&inShape(c))hitNpc(c,dmg,Math.atan2(c.y-a.y,c.x-a.x),true)}
  else{if(inShape(G.p))hurtPlayer(dmg);for(const c of G.npcs)if(!c.dead&&inShape(c))hitNpc(c,dmg,Math.atan2(c.y-a.y,c.x-a.x),false)}
}
function fireMove(a,mv,hitN){
  const {key,id,side}=mv,d=moveDamage(a,key,id),col=KIT[key].col,from=a.char?'p':'e',band=(y,h)=>Math.abs(y)<h;
  if(a.char&&hitN===0){const up=upgradeLevel(a,'signature');if(up)G.fx.push({k:'ring',x:a.x,y:a.y-22,r:8,to:30+up*14,t:.3,m:.3,shape:up>=2?'diamond':'circle',c:'#'+col.split(',').map(v=>(+v).toString(16).padStart(2,'0')).join('')})}
  if(key==='necro'){
    if(id==='small')throwKit(a,side,d,from,col,KIT_THROW.necro.small);
    if(id==='moderate'){strike(a,(x,y)=>Math.hypot(x,y*1.2)<112&&x*side>-22,d,240);shake(2)}
    if(id==='special'){strike(a,(x,y)=>x*side>16&&x*side<390&&band(y+6,44),d,70);shake(2.2);glowP(a.x+side*rnd(60,380),a.y-40,col,5,120,.35,4)}
  }else if(key==='void'){
    if(id==='small'){const ang=a.char?a.face:Math.atan2(G.p.y-a.y,G.p.x-a.x),an=Math.cos(ang)*side>=0?ang:(side>0?0:Math.PI);G.shots.push({x:a.x+side*52,y:a.y-48,vx:Math.cos(an)*360,vy:Math.sin(an)*360,r:9,from,life:1.3,dmg:d,blast:a.char?46:undefined,small:a!==G.p,tier:a.char?upgradeLevel(a,'signature'):0,fx:'orb',hs:a.char?undefined:a.name,col,a:an})}
    if(id==='moderate'){strike(a,(x,y)=>Math.hypot(x,y*1.2)<112,d*(hitN?1:.7),160);shake(3);glowP(a.x,a.y-16,col,14,190,.45,3.5)}
    if(id==='special'){const R=VOID_RING.r0+hitN*VOID_RING.step;strike(a,(x,y)=>Math.hypot(x,y)<R,d,80);shake(3);G.fx.push({k:'nova',x:a.x,y:a.y-44,r:R,t:.3,m:.3,c:col,a:rnd(TAU),kit:1/* the voxel view draws the waves itself */})}
  }else{
    if(id==='small')throwKit(a,side,d,from,col,KIT_THROW.toxic.small);
    if(id==='moderate')throwKit(a,side,d,from,col,KIT_THROW.toxic.moderate);
    if(id==='special'){if(!hitN)G.hazards.push({x:a.x,y:a.y,r:215,t:4.2,dps:d*.75,from,col});strike(a,(x,y)=>Math.hypot(x,y)<215,d*.8,90);shake(2.5)}
  }
}
/* The asset villains throw things: the Toxin Alchemist its flasks, the Necromancer a skull.
   Toxin Alchemist throws its flasks. small: a fast flask thrown straight, it breaks on the first enemy
   or wall, or at its range. moderate: a heavier flask lobbed in an arc over enemies to the aimed spot.
   Both burst and leave a poison pool. Enemy alchemists throw them at their target the same way. */
const KIT_THROW={
 toxic:{small:{fx:'flask',sp:430,range:250,blast:46,pool:46,t:2.2,dps:.3},moderate:{fx:'flask',sp:340,range:300,min:110,blast:80,pool:80,t:3.4,dps:.55,lob:1}},
 necro:{small:{fx:'skull',sp:460,range:240,blast:40}}};
function throwKit(a,side,d,from,col,F){const to=a.char?abilAim(a):{x:G.p.x,y:G.p.y},x=a.x+side*20,y=a.y-24,ang=Math.atan2(to.y-a.y,to.x-a.x),dist0=clamp(Math.hypot(to.x-a.x,to.y-a.y),F.min||0,F.range),
    life=dist0/F.sp,gy=a.y-22;
  G.shots.push({x,y:F.lob?gy:y,vx:Math.cos(ang)*F.sp,vy:Math.sin(ang)*F.sp,r:F.lob?10:8,from,life,dmg:d,blast:F.blast,fx:F.fx,hs:a.char?undefined:a.name,col,a:ang,heavy:!!F.lob,lob:F.lob?life:0,hopT:F.lob?0:life,breaks:1,pid:a.id||0,
    pool:F.pool?{r:F.pool,t:F.t,dps:d*F.dps}:undefined});sfx('bolt')}
function updateMove(a,dt){const mv=a.mv;if(!mv)return;mv.t+=dt;const M=KIT[mv.key][mv.id];while(mv.hit<M.hits.length&&mv.t>=M.hits[mv.hit]*mv.dur){fireMove(a,mv,mv.hit);mv.hit++}if(mv.t>=mv.dur)a.mv=null}
function doMove(id){const p=G.p;if(p.carry||!kitOf(p)||p.guard||p.mv||p.stunT>0)return;if(id==='special'){if((p.specT||0)>0)return;p.specT=SPECIAL_CD*cdMulOf(p);G.banner=null}startMove(p,id,mouseAimX());if(id==='special')addLog('Special attack used. Ready again in '+Math.round(SPECIAL_CD*p.s.cdMul)+' seconds.')}
/* Touch screens seen from above (owner 2026-12-24, after playing it: the target "should be controlled by direction of the movement, the left hand, so right hand is
   for adjusting the view/camera only"): the aim is the way the stick last went (a: ui.js curStep), in every kind of graphics. In third and first person it is
   the crosshair's, and in relax mode nobody aims */
const touchCur={on:false,a:0,G:null};
const touchAuto=()=>touchMode&&!(G.p&&G.p.pov)&&!touchCur.on;
const mouseAimX=()=>{const p=G.p;return touchAuto()?p.x+Math.cos(p.face):mouse.x};
/* ---------- Abilities ----------
   C readies the ability: it locks a target, picks an ally, aims a spot or line, grabs an enemy, or starts a
   buff. A left click uses it (online, the attack input; on touch, tapping Ability again). C again cancels an
   aimed ability, and fires the finisher of a buff or a grab.
   Every character has one Ability (C) and its Use (Z). Ability arms the move: it locks a target, picks
   an ally, aims a spot or a line, grabs an enemy, or starts a short buff. Use fires it after the special
   attack's cast delay. It hits for ten of the character's basic attacks.
   aim  foe: enemy nearest the aim · ally: most hurt ally in range · spot: a point in range
        line: a direction, len long · grab: the nearest enemy in reach
        self: a buff around you; its cooldown starts when it is armed, and Use is its finisher
   fx   what Use does; see ABILITY_FIRE. */
const ABILITY_CAST=KIT.toxic.special.hits[0]*KIT.toxic.special.dur,ABILITY_ARMED=10,EXECUTE_BELOW=.25;
/* what a form gives, in words, from its line in KITNUM */
const formText=K=>(K.dmg===K.haste&&K.dmg===K.steal?'+'+K.dmg+' attack, attack speed and life steal':'+'+K.dmg+' attack, +'+K.haste+' attack speed and +'+K.steal+' life steal')+', and +'+K.speed+' speed (at most +5 at a run).';
const ABILITY_FX={
 mark:{aim:'foe',range:560,shot:{kind:'bullet',sp:1100},col:'255,207,112',d:'Locks onto the enemy nearest your aim and shoots it. Enemies other than bosses and villains below a quarter of their life die outright.'},
 pool:{aim:'spot',range:440,r:110,shot:{kind:'lob',t:.6},col:'140,240,70',d:'Throws to a spot in range. It bursts and leaves a damaging pool.'},
 leap:{aim:'foe',range:420,r:95,col:'255,170,90',d:'Leaps onto the enemy nearest your aim and slams the ground around it.'},
 /* Beastmaster: calls the spirit wolf (BEAST.wolf). No second press */
 spiritwolf:{aim:'self',col:'130,210,255',d:(K=>'Calls a ghostly blue wolf that fights beside you for '+K.t+' seconds, with twice your life and +5 attack. It charges at enemies and bites the strong ones. While it is out you are +'+K.speed+' faster. Hold attack to jump on its back for '+K.ride.t+' seconds: +'+K.ride.speed+' speed, and it bites whoever is near (+'+K.ride.bite+').')(KITNUM.Beastmaster)},
 /* Necromancer: five homing skulls. Toxin Alchemist: a rain of flasks that leave poison pools. Void Empress: a black hole that pulls, then collapses. */
 souls:(K=>({aim:'foe',range:K.far,count:K.n,col:'110,255,170',d:'Marks the enemy nearest your aim. Using it sends out five green skulls for '+K.t+' seconds. Each hunts an enemy of its own (+'+K.dmg+'), and a skull that kills flies on to the next. All five can hunt one boss.'}))(KITNUM.Necromancer.souls),
 singularity:{aim:'spot',range:480,r:210,dur:2.6,col:'170,110,255',d:'Aim a spot in range. Using it opens a black hole that drags enemies in and hurts them, then collapses in a blast.'},
 /* Falcon EX: up in the air, and three dives where he aims (diveStep). dur is only the longest it can take */
 dive:{aim:'foe',range:520,r:105,hits:3,gap:.38,col:'111,214,255',d:'Locks onto the enemy nearest your aim. Using it flies up and dives three times, each dive slamming the enemy nearest your aim. Falcon EX himself goes Berserk with the press after every '+BERSERK.every+' dives: +'+BERSERK.who.Patriot.haste+' attack speed, +'+BERSERK.who.Patriot.speed+' speed, gold wind, another life instead of falling once, and his ultimate is Storm at full power, until he falls or the stage ends ('+BERSERK.len+' seconds in Warzone).'},
 pierce:{aim:'line',len:650,w:34,charge:2,shot:{kind:'spear',sp:950},col:'255,230,140',d:'Fires along your aim through every enemy on the line. It charges for 2 seconds while ready.'},
 stun:{aim:'foe',range:520,stun:2.5,shot:{kind:'bolt',sp:720},col:'120,220,255',d:'Fires at the enemy nearest your aim and stuns it (shorter on bosses).'},
 brace:{aim:'self',dur:8,r:160,col:'120,200,255',d:'Raises a dome: you and allies inside take half damage. The finisher releases it as a shockwave that pushes and stuns.'},
 heal:{aim:'ally',range:420,cd:90,col:'130,255,170',d:'Fully heals the most hurt ally in range (or you) and clears poison, webs and stuns. 90 second cooldown.'},
 vanish:{aim:'self',dur:5,r:160,col:'180,160,220',d:'You turn invisible for 5 seconds: enemies lose track of you and cannot hurt you. The finisher ambushes the nearest enemy for double damage.'},
 roar:{aim:'self',dur:6,r:320,col:'255,110,90',d:'You roar: nearby enemies turn on you and you take 30% less damage. The finisher slams the ground.'},
 collapse:{aim:'spot',range:460,r:220,shot:{kind:'lob',t:.7},col:'190,130,255',d:'Pulls every enemy near the aimed point into it and crushes them.'},
 decoy:{aim:'self',dur:10,r:110,col:'255,140,210',d:'Leaves a copy of you where you stand. The finisher swaps you back to it and the copy bursts.'},
 hook:{aim:'line',len:450,w:30,shot:{kind:'hook',sp:900},col:'200,210,230',d:'Fires a hook along your aim. The first enemy hit is dragged to you and dazed. Bosses only take the damage.'},
 hurl:{aim:'grab',range:90,throw:420,r:90,col:'255,190,110',d:'Grabs the nearest enemy in reach; the finisher hurls it where you aim. It knocks down enemies where it lands. Not bosses or villains.'},
 blitz:{aim:'self',dur:6,len:320,col:'130,255,220',d:'Overdrive: twice as fast for 6 seconds. The finisher dashes where you aim, untouchable, hitting everything you pass.'},
 titan:(K=>({aim:'self',dur:K.t,r:K.stomp.r,col:'255,140,80',d:'You grow to twice your size for '+K.t+' seconds: +'+K.dmg+' attack, a third less damage taken, and nothing pushes you. Hold attack to stomp: +'+K.stomp.dmg+' to everybody round you, and they are stunned. The finisher ends it: your red eye burns a line across the area (+'+K.eye.dmg+').'}))(KITNUM['Mecha Tyrant']),
 magnet:(K=>({aim:'self',dur:K.t,r:K.r,col:'105,224,255',d:'The magnet in your chest pulls in every enemy near you for '+K.t+' seconds, shocks those who are close, and catches their shots in the air. Bosses are not pulled, but their shots are caught. The finisher turns the magnet round and throws everybody out (+'+K.out+').'}))(KITNUM.Cyborg.magnet),
 timefield:{aim:'self',dur:8,r:CHRONO.field.r,col:'112,221,255',d:'Ready it, then use it: a wide field of stopped time bursts from you. Enemies inside freeze for '+CHRONO.field.stop+' seconds ('+CHRONO.field.stop/2+' for bosses). For '+CHRONO.field.buff+' seconds you and your party deal '+CHRONO.field.dmg*100+'% more damage and move and attack '+(CHRONO.field.haste===1?'twice':1+CHRONO.field.haste+' times')+' as fast (half as much while a boss is up).'},
 lasso:{aim:'self',dur:6,r:150,col:'207,216,255',d:'Ready it to lasso the nearest enemy and tie it up for 6 seconds (2 for bosses). While it is tied you attack +3 faster. Hold attack to rope every enemy in the aimed area for 2 seconds. The finisher yanks the tied enemy for a heavy hit.'},
 raise:{aim:'self',dur:KITNUM.Sage.t,r:SAGE.raise.r,col:'190,255,220',d:'You raise the dead for '+KITNUM.Sage.t+' seconds: enemies that fall near you, and those that fell in the last few seconds, rise as your minions (up to '+SAGE.raise.max+' at once) and fight the rest. Enemies ignore them. The finisher ends it with a burst of light around you and from every raised minion.'},
 cyborg:{aim:'self',dur:10,r:150,col:'127,255,224',d:'Ready it to call in the Cyborg: an ally that fights beside you for 10 seconds with +1 on all your stats, and uses its own ability. The finisher overloads it in a blast.'},
 wolf:{aim:'self',dur:KITNUM.Detective.t,r:KITNUM.Detective.howl.r,col:'255,200,90',d:'You turn into a werewolf for '+KITNUM.Detective.t+' seconds: '+formText(KITNUM.Detective)+' You claw instead of shooting. Hold attack to pounce on the nearest enemy (+'+KITNUM.Detective.pounce.dmg+') and stun it. The finisher ends it with a howl that hurts and stuns enemies nearby.'},
 dual:{aim:'self',dur:8,r:150,col:'176,124,255',d:'Ready it to draw a second shotgun for 8 seconds: you move +3 faster, and while you hold attack both guns fire at once, turning round you so the shots circle the whole way (360 degrees). The finisher ends it with Bullet Storm, a ring of shots all around you.'},
 quiver:{aim:'self',col:'150,230,120',d:'Trick arrows for '+ARROWS.t+' seconds. You have '+KITNUM.Ranger.pick+' seconds to choose: each press of E (or of Ability on a touch screen) goes on to the next arrow, and with no press it is fire. Fire burns for '+ARROWS.fire.burn+' seconds, ice slows and sometimes stuns, and poison hurts for '+ARROWS.poison.pt+' seconds. After every '+BERSERK.every+' uses the next one makes you Berserk instead: +5 attack speed, +2 speed and dark arrows that also hit the enemies round what they strike, until you fall or the stage ends ('+BERSERK.len+' seconds in Warzone). Once in each Berserk she gets another life instead of falling, and her ultimate is Echo hunt.'},
 shade:{aim:'self',dur:3,r:150,col:'150,230,120',d:'Ready it to vanish for 3 seconds: enemies lose you, you shoot +5 faster and move +3 faster. Hold attack to call an arrow shower (+10) on the aimed area. The finisher ends it early with a last volley.'},
 aegis:{aim:'self',dur:6,r:230,col:'255,205,94',d:'Ready it to raise the Aegis for 6 seconds: every enemy nearby turns on you, and damage to you and allies near you is soaked by a shield worth half your life, plus a quarter for each extra party member. It breaks when used up. The finisher releases what it soaked as a holy blast.'},
 /* step 3 of the 40 kits: what they do stands with KIT_ARM, KIT_STEP and ABILITY_FIRE below */
 holy:(K=>({aim:'self',dur:K.t,r:K.r,col:'255,229,159',d:'You draw a golden circle on the ground for '+K.t+' seconds. No enemy and no shot can come in, and enemies inside are pushed out. Friends inside lose all poison, burns and stuns. A boss can walk in, but blows do only half the harm in there.'}))(KITNUM.Exorcist.circle),
 blood:(K=>({aim:'self',dur:K.t,r:K.r,cd:KITNUM['Plague Doctor'].wait,col:'169,227,117',d:'You draw the wounds out of all friends near you, and each gets back '+K.heal+'% life. The bad blood turns your syringe black: press again within '+K.t+' seconds to spray it on all enemies ahead (+'+K.dmg+' for each friend healed, +'+K.max+' at most). '+KITNUM['Plague Doctor'].wait+' second cooldown.'}))(KITNUM['Plague Doctor'].blood),
 rise:(K=>({aim:'self',dur:K.t,r:K.r,cd:KITNUM['Ash Shaman'].wait,col:'255,120,60',d:'You mark all friends near you, and yourself, with ash for '+K.t+' seconds. Whoever falls with the mark turns to ash, then stands up again with '+K.life+'% life and a burst of fire (+'+K.dmg+'). Once for each. '+KITNUM['Ash Shaman'].wait+' second cooldown.'}))(KITNUM['Ash Shaman'].rise),
 save:(K=>({aim:'self',dur:K.t,r:60,cd:KITNUM['Cyber Priest'].wait,col:'111,224,216',d:'You save the life and the place of every friend. Press again within '+K.t+' seconds to load it: everybody is back where they stood with the life they had, free of poison, burns and stuns. Nobody loses life by it. It does not bring back a fallen friend. '+KITNUM['Cyber Priest'].wait+' second cooldown.'}))(KITNUM['Cyber Priest'].save),
 forge:(K=>({aim:'self',dur:K.t,r:K.r,col:'255,150,60',d:'You put the anvil down for '+K.t+' seconds. Every friend who touches it gets a glowing weapon until the time is over: +'+K.dmg+' damage, and their hits burn.'}))(KITNUM['Soul Forger'].forge),
 /* step 4 */
 rabbit:(K=>({aim:'self',dur:K.t,r:K.r,col:'255,140,210',d:'One tap on your top hat, and all enemies ahead turn into rabbits for '+K.t+' seconds. Rabbits only hop, cannot attack, and take +'+K.take+' damage. A boss grows rabbit ears instead and hits '+Math.round(100-K.boss*100)+'% weaker.'}))(KITNUM.Illusionist.rabbit),
 lull:(K=>({aim:'self',dur:K.sing,r:K.r,col:'110,230,255',d:'You sing for '+K.sing+' seconds, and every enemy who hears it sleeps for '+K.t+' seconds. The first hit wakes an enemy, but does double damage. A boss only gets sleepy: it is '+Math.round(100-K.slow*100)+'% slower for '+K.boss+' seconds, and the next hit on it does double damage.'}))(KITNUM['Deep Siren'].lull),
 gas:(K=>({aim:'self',dur:K.t,r:K.r,col:'200,240,80',d:'Gas fills a wide area for '+K.t+' seconds. Enemies inside cannot stop laughing: they hit whoever stands next to them, even each other, and lose life each second (+'+K.dmg+'). Friends inside take '+Math.round(100-K.left*100)+'% less damage. A boss, or another player, attacks '+Math.round(100-K.slow*100)+'% slower instead.'+bzSay('Toxin Alchemist','Ivy','uses of it','green flames','Toxic Tide, a flood ahead of her that stays as poison for '+BERSERK.who['Toxin Alchemist'].ult.lies+' seconds')}))(KITNUM['Toxin Alchemist'].gas),
 string:(K=>({aim:'self',dur:K.t,r:K.r,col:'237,147,255',d:'You tie up to '+K.n+' enemies to one string for '+K.t+' seconds: hurt one, and the others feel '+Math.round(K.k*100)+'% of it. Press again to pull it tight: they crash together (+'+K.crash+'). A boss can be tied, but it is not pulled.'}))(KITNUM.Puppeteer.string),
 /* step 5 */
 zero:(K=>({aim:'spot',range:K.far,r:K.r,col:'205,140,255',d:'Aim a spot in range. Everything in a wide area there loses its weight for '+K.t+' seconds: enemies float up and cannot attack, and friends jump twice as high. Then the weight comes back and the enemies crash down (+'+K.dmg+'). A boss stays on the ground and slows down, but takes the crash.'}))(KITNUM['Gravity Mage'].zero),
 clash:(K=>({aim:'self',wind:.2,dur:K.t,range:K.far,r:K.w,col:'222,170,255',d:'Leaves one planet on the spot you aim at. Press again within '+K.t+' seconds to leave the other: both grow, fly together and crush everyone between them (+'+K.dmg+'), who are stunned for '+K.stun+' seconds. A boss takes the damage without the stun.'}))(KITNUM['Gravity Weaver'].clash),
 doors:(K=>({aim:'self',wind:.2,dur:K.t,range:K.far,r:K.r,col:'150,96,255',d:'Opens a black door on the spot you aim at. Press again for the second one: for '+K.t+' seconds, friends, enemies and shots that go in one come out of the other, and enemies are hurt on the way (+'+K.dmg+'). A boss does not fit through, but shots do.'}))(KITNUM.Voidwalker.doors),
 lake:(K=>({aim:'self',dur:K.t,r:K.r,col:'168,232,255',d:'The floor of a wide area turns to ice for '+K.t+' seconds. Friends skate (+'+K.speed+' speed). Enemies slip and fall every '+K.every+' seconds (+'+K.slip+'). Press again to break the ice (+'+K.dmg+'). A boss does not fall, but walks slowly and is hurt when the ice breaks.'}))(KITNUM['Ice Archmage'].lake),
 duel:(K=>({aim:'self',dur:K.t,r:K.r,range:K.far,col:'255,96,40',d:'A ring of fire closes round you and the strongest enemy near for '+K.t+' seconds. Nobody and no shot gets in or out, and that enemy can hurt nobody but you. You hit +'+K.dmg+' harder in the ring, and winning gives you '+K.heal+'% life back.'}))(KITNUM['Demon Knight'].duel),
 /* step 6 */
 strikes:(K=>({aim:'self',dur:K.n*(K.fly+K.rest+K.miss)+1,r:60,range:K.len,col:'255,226,110',d:'Three lightning balls fly in, one after the other. Press attack just as a ball reaches you, and it shoots through every enemy ahead (+'+K.hits.join(', then +')+'). A late swing gives only +'+K.slow+', and a swing that comes too early hits nothing.'}))(KITNUM.Prodigy.strikes),
 price:(K=>({aim:'self',wind:.25,dur:K.t,r:K.far,col:'255,58,72',d:'For '+K.t+' seconds each swing costs '+K.cost+'% of your own life and hits with +'+K.dmg+' damage, twice as wide. It never takes the last '+K.keep+'%. Your held attacks make enemies bleed: press again, and all who bleed near you burst (+'+K.burst+'). Each one gives back '+K.heal+'% life, '+K.max+'% at most.'}))(KITNUM['Blood Reaper'].price),
 stolen:(K=>({aim:'self',wind:K.cast,cd:KITNUM['Chrono Thief'].wait,dur:8,r:K.r,col:'255,214,111',d:'Ready it, then use it: she winds her clock back for '+K.cast+' seconds, then steals the time of everybody near. Enemies stand still for '+K.t+' seconds ('+K.t/2+' for bosses). For '+K.boost+' seconds you and your party deal '+CHRONO.field.dmg*100+'% more damage and move and attack '+(CHRONO.field.haste===1?'twice':1+CHRONO.field.haste+' times')+' as fast (half as much while a boss is up).'}))(KITNUM['Chrono Thief'].stolen),
 lantern:(K=>({aim:'self',dur:K.t,r:K.far,col:'190,140,255',d:'Pulls the souls out of the '+K.n+' nearest enemies. The empty bodies stand still for '+K.stand+' seconds and take +'+K.take+' damage. Each soul gives you +'+K.dmg+' attack and +'+K.speed+' speed for '+K.t+' seconds. Or hold attack beside a fallen friend: one soul is used up, and the friend stands up at once. A boss gives one soul and is not held.'}))(KITNUM['Soul Stealer'].lantern),
 /* step 7 */
 tree:(K=>({aim:'self',dur:K.t,r:K.r,cd:KITNUM.Druid.wait,col:'139,238,139',d:'You turn into a big tree for '+K.t+' seconds. You cannot walk and take half the damage. Attack swings all your branches round you (+'+K.dmg+'), and friends under your leaves, and you, get '+K.heal+'% life each second. '+KITNUM.Druid.wait+' second cooldown.'}))(KITNUM.Druid.tree),
 bees:(K=>({aim:'self',dur:K.t,r:K.r,col:'255,214,60',d:'You break into hundreds of bees for '+K.t+' seconds ('+K.pvp+' in Warzone): +'+K.speed+' speed, and blows and shots go right through you. Everyone you pass is stung (+'+K.dmg+') and poisoned. Fly over a fallen friend, and the bees carry them along to safety.'}))(KITNUM['Swarm Queen'].body),
 possess:(K=>({aim:'self',wind:.2,dur:K.t,r:K.r,range:K.far,col:'140,255,196',d:'Flies into the nearest enemy, and you play as that enemy for '+K.t+' seconds with +'+K.dmg+' attack. Press again to jump out: its body bursts (+'+K.burst+'). A boss or another player cannot be taken over: they hit '+Math.round(100-KITNUM.Phantom.weak*100)+'% weaker for '+K.weak+' seconds.'}))(KITNUM.Phantom.possess),
 battery:(K=>({aim:'foe',range:K.far,r:K.r,col:'101,245,236',d:'Fills one enemy with lightning for '+K.t+' seconds. Every second it strikes that enemy and all enemies near it (+'+K.dmg+'), then it blows up (+'+K.blast+'). It works on a boss in full.'}))(KITNUM['Mad Scientist'].battery),
 truck:{aim:'self',dur:8,r:150,col:'255,120,60',d:'Ready it to ride a fire truck for 8 seconds: faster (+3 speed, or +5 at a run), and ramming enemies hits them hard (+4). Hold attack while riding to boost: faster, and rams hit even harder (+6). The finisher ends the ride with a hose blast.'},
 bat:{aim:'self',dur:KITNUM['Shadow Monarch'].t,r:KITNUM['Shadow Monarch'].burst.r,col:'220,40,70',d:'You turn into a winged vampire and fly for '+KITNUM['Shadow Monarch'].t+' seconds: '+formText(KITNUM['Shadow Monarch'])+' The finisher ends it with a blood burst.'},
 meteor:{aim:'spot',range:480,r:240,col:'255,130,60',d:'Aim a spot in range. Using it calls a meteor storm on the area: 6 meteors plus one for every two player levels (up to 12). Each falls after a warning shadow, blasts, sets enemies ablaze and burns the ground.'+bzSay('Pyromancer','Ember','Meteor Storms','blue fire, half as many meteors again (not in Warzone)','Blue Hour, one strike all around her as strong as the three of Inferno')},
 voidfield:{aim:'spot',range:460,r:230,col:'170,110,255',d:'Aim a spot in range. Using it opens a wide void: every enemy inside is trapped for 5 seconds while small voids strike it from all sides, one strike per player level (3 to 12), each +3.'+bzSay('Void Empress','Selene','uses of it','purple flames','Sudden Death, which reaches everybody around her')},
 push:{aim:'self',dur:10,r:110,grow:110,charge:1.5,col:'170,140,255',d:'Charges a force ring while ready (1.5 s). Using it blasts every enemy in the ring away and breaks their attacks; at full charge it also hurts.'}
};
const defAbility=(fx,n,use,o={})=>Object.assign({fx},ABILITY_FX[fx],{n,use},o);
const ABILITIES={
 Detective:defAbility('wolf','Wolf Form','Howl'),Vigilante:defAbility('lasso','Lasso','Yank'),Guardian:defAbility('aegis','Aegis','Aegis Release'),Ranger:defAbility('quiver','Trick Arrows',null),
 Inventor:defAbility('cyborg','Cyborg Ally','Overload'),Firefighter:defAbility('truck','Fire Truck','Hose Blast'),Gunslinger:defAbility('dual','Dual Guns','Bullet Storm'),Prodigy:defAbility('strikes','Three Strikes','Swing'),
 Sage:defAbility('raise','Raise Dead','Last Rites'),Patriot:defAbility('dive','Falcon Dive','Triple Dive'),Phantom:defAbility('possess','Possession','Jump Out'),Pyromancer:defAbility('meteor','Meteor Storm','Call Meteors'),
 Chronomancer:defAbility('timefield','Time Field','Time Stop',{col:'112,221,255'}),Beastmaster:defAbility('spiritwolf','Spirit Wolf',null),Voidwalker:defAbility('doors','Two Doors','Second Door'),Exorcist:defAbility('holy','Holy Circle',null),
 'Gravity Mage':defAbility('zero','Zero Gravity','Let Go'),Druid:defAbility('tree','Great Tree',null),Cyborg:defAbility('magnet','Magnet Core','Throw Out'),Illusionist:defAbility('rabbit','Rabbit Trick',null),
 Necromancer:defAbility('souls','Soul Swarm','Release'),'Blood Reaper':defAbility('price','Blood Price','Collect'),'Toxin Alchemist':defAbility('gas','Laughing Gas',null),'Soul Stealer':defAbility('lantern','Soul Lantern',null),
 'Shadow Monarch':defAbility('bat','Vampire Form','Blood Burst'),Puppeteer:defAbility('string','One String','Pull Tight'),'Void Empress':defAbility('voidfield','Void Field','Open Void',{r:270}),'Plague Doctor':defAbility('blood','Bad Blood','Plague Spray'),
 'Mad Scientist':defAbility('battery','Living Battery','Overcharge'),'Demon Knight':defAbility('duel',"Hell's Duel",null),'Gravity Weaver':defAbility('clash','Planet Clash','Second Planet'),'Mecha Tyrant':defAbility('titan','Titan Form','Red Eye'),
 'Chrono Thief':defAbility('stolen','Stolen Time','Stop Time'),'Swarm Queen':defAbility('bees','Body of Bees',null),'Ice Archmage':defAbility('lake','Frozen Lake','Break the Ice'),'Deep Siren':defAbility('lull','Lullaby',null),
 'Ash Shaman':defAbility('rise','Rise from the Ash',null),'Soul Forger':defAbility('forge','Reforge',null),'Mirror Jester':defAbility('decoy','Mirror Copy','Swap',{col:'255,118,193',d:'Copies the Ability of the player nearest your aim, friend or opponent, or of an enemy villain. It is yours for one use: press again to ready it. With nobody near, you leave a mirror image of yourself instead; the finisher swaps you back to it and it bursts. After every '+BERSERK.every+' uses (in Warzone only copies count) the next press makes you Berserk instead: +'+BERSERK.who['Mirror Jester'].haste+' attack speed, +'+BERSERK.who['Mirror Jester'].speed+' speed, another life instead of falling once, and your ultimate is Shattered dimension, until you fall or the stage ends ('+BERSERK.len+' seconds in Warzone).'}),'Cyber Priest':defAbility('save','Save Point','Load')
};
const abilityOf=p=>p.cop&&ABILITIES[p.cop]||ABILITIES[p.char]||null;
/* Buffs and grabs are already running once readied, so pressing C again fires their finisher instead of cancelling. */
const hasFinisher=ab=>(ab.aim==='self'||ab.aim==='grab')&&!!ab.use;
const abilFoe=new WeakMap();
let touchAim=null;
/* Sprint: hold Shift (or drag the touch stick far out). Faster with a longer stride; costs mana; stops while attacking, shielding or dodging. */
const SPRINT={mul:1.5,stride:1.35,mana:8,drag:80};
/* Stamina (owner request 2026-11-30): a third bar beside life and mana. Holding Shift runs, and the longer it is held the
   faster the run: normal run, then medium after 1.2 s, then fast after 2.6 s (mul). Running drains stamina faster at each
   speed (run, per second); a dodge is always allowed but takes a bite (dodge). Stamina comes back after a short rest
   (delay), faster at higher levels (regen + lvl × regenLvl). The Stamina Tonic from the haven shop refills it.
   walk lifts everyone's ordinary walking pace a little; speed boosts (abilities, Fast Pill) multiply on top as before. */
const STAMINA={max:100/* until the server has told the browser the real one */,walk:1.1,tiers:[1.2,2.6],mul:[1,1.4,1.65,1.9],run:[0,8,13,20],dodge:12,delay:.6,regen:8,regenLvl:.6,tonic:1};
const stamMax=p=>p.s&&p.s.maxStam||STAMINA.max;
const runTier=p=>!p.sprint?0:(p.sprintT||0)<STAMINA.tiers[0]?1:(p.sprintT||0)<STAMINA.tiers[1]?2:3;
const stamRegen=p=>STAMINA.regen+STAMINA.regenLvl*(p.lvl||1);
function staminaStep(p,dt){if(p.stam===undefined)p.stam=stamMax(p);if(p.stamina===undefined)p.stamina=0;
  if(p.sprint){p.sprintT=(p.sprintT||0)+dt;p.stam=Math.max(0,p.stam-STAMINA.run[runTier(p)]*dt);p.stamRest=0}
  else{p.sprintT=0;p.stamRest=(p.stamRest||0)+dt;if(p.stamRest>=STAMINA.delay)p.stam=Math.min(stamMax(p),p.stam+stamRegen(p)*dt)}}
function useTonic(){const p=G.p;if(!(p.stamina>0)||p.stam>=stamMax(p))return;p.stamina--;p.stam=stamMax(p);p.pickT=.4;p.pillT=.8;p.pillC='155,227,106';text(p.x,p.y-72,'Stamina Tonic','#9be36a',true);sfx('loot');dirty()}
/* How fast this player runs right now. The server moves players with it and the browser predicts with it, so the two agree. */
/* An ability never takes anyone past +5, running included (owner 2026-12-25: "the movement speed is +10, reduce it, make it +5 only"). Running multiplied it before: a vampire's +5 came to +11, a fire truck's +6 to +13 */
const ABIL_TOP=5,abilRun=p=>{const run=STAMINA.mul[runTier(p)],a=abilSpeed(p)*timeHaste(p)*sigSpeed(p)*perkSpeed(p);return a>1?Math.min(run*a,plus(ABIL_TOP)):run*a};
const paceOf=(p,guard,drag)=>envSpeed(p)*p.s.speed*STAMINA.walk*abilRun(p)*(auraHas(p,'scout')?1.08:1)*(drag?.5:1)*(p.fastT>0?1.4:1)*(p.bootsT>0?1+LOOT_BUFF.boots:1)*(guard?.55:1)*(p.mv?.3:1)*(p.beam?0:p.chg>0?CHARGE.slow:1)*chainBonus().spd*(swims(p)?SWIM.mul:1);
let sprintKey=false;
const canSprint=(p,v)=>sprintKey&&!!(v.x||v.y)&&!swims(p)&&!p.guard&&!mouse.left&&!touchHold.slash&&!(p.dashT>0)&&!p.mv&&!p.carry&&!(p.stunT>0)&&(p.stam===undefined||p.stam>0);
/* An ability hits for ten basic attacks: a basic hit is a tenth of an ability. The basic hit is the character's own
   weapon (or the small move of an asset villain), so both grow together with level, stats, skills and upgrades. */
const ABILITY_BASIC_X=10;
/* Pills, auras, links and Titan Form apply on top (the asset villains' small move already includes them). */
const basicHit=p=>{const k=kitOf(p);return k?moveDamage(p,k,'small'):weaponDamage(weaponOf(p.char))*dmgMul()};
const abilityDamage=p=>basicHit(p)*ABILITY_BASIC_X;
/* Where the player is aiming: the mouse, or on touch a dragged point, else the nearest enemy */
function abilAim(p){if(!touchAuto())return{x:mouse.x,y:mouse.y};if(touchAim)return touchAim;const n=nearestEnemy();return n?{x:n.x,y:n.y}:{x:p.x+Math.cos(p.face)*200,y:p.y+Math.sin(p.face)*200}}
function clampRange(p,pt,range){const a=Math.atan2(pt.y-p.y,pt.x-p.x),d=Math.min(range,Math.hypot(pt.x-p.x,pt.y-p.y));return{x:p.x+Math.cos(a)*d,y:p.y+Math.sin(a)*d}}
const foeAlive=e=>!!e&&!e.dead&&!e.fleshDown&&!e.scrapDown;
function markTarget(p,ab){const aim=abilAim(p);let best=null,bd=Infinity;for(const e of G.enemies){if(!foeAlive(e)||concealed(e,p)||dist(e,p)>ab.range||!inSight(p,e))continue;const d=Math.hypot(e.x-aim.x,e.y-aim.y);if(d<bd){bd=d;best=e}}return best}
function grabTarget(p,ab){let best=null,bd=ab.range;for(const e of G.enemies){if(!foeAlive(e)||e.kind==='boss'||e.vill)continue;const d=dist(e,p);if(d<bd){bd=d;best=e}}return best}
function hurtAlly(p,ab){let best=null,bv=2;for(const q of G.players){if(q.deadT>0||q.respawnT>0||dist(q,p)>ab.range)continue;const v=q.hp/q.s.maxHp;if(v<bv){bv=v;best=q}}return best||p}
/* Buffs that change other rules while they are armed */
const abilBuff=(p,fx)=>!!(p&&p.abil&&p.abil.fx===fx);
const abilSpeed=p=>abilBuff(p,'blitz')?2:1;
const abilSize=p=>abilBuff(p,'titan')?2:1;
const abilDmgMul=p=>abilBuff(p,'titan')?plus(KITNUM['Mecha Tyrant'].dmg):abilBuff(p,'duel')?plus(KITNUM['Demon Knight'].duel.dmg):abilBuff(p,'lantern')?plus(soulsOf(p)*KITNUM['Soul Stealer'].lantern.dmg):abilBuff(p,'possess')?plus(KITNUM.Phantom.possess.dmg):1;
const abilGuard=p=>(abilBuff(p,'titan')?.67:1)*(treeOn(p)?KITNUM.Druid.tree.left:1)*(abilBuff(p,'roar')?.7:1)*(G.players.some(q=>abilBuff(q,'brace')&&dist(q,p)<ABILITY_FX.brace.r)?.5:1)*(inHoly(p)?KITNUM.Exorcist.circle.left:1)*(inGas(p)?KITNUM['Toxin Alchemist'].gas.left:1);
const abilStealth=p=>abilBuff(p,'vanish')||abilBuff(p,'shade');
const abilCharge=(a,ab)=>ab.charge?clamp((a.armed||0)/ab.charge,0,1):1;
const abilityBlocked=p=>p.carry||p.stunT>0||p.hushT>0||p.guard||p.mv||p.ult||G.mode!=='play';
function abilityEnd(p){const e=abilFoe.get(p);if(abilBuff(p,'string')){const id=p.id||1;for(const f of STRUNG.get(p)||[])if(f.str===id)f.str=0;STRUNG.delete(p)}formEnd(p);if(e&&p.abil&&p.abil.aim==='grab')e.stunT=Math.max(e.stunT||0,.4);p.abil=null;if(!p.abilCast)p.kl=null;abilFoe.delete(p)}
/* what can't be done on top of the watchtower: driving, grabbing, and leaping off */
const upNo=(p,ab)=>!(p.fz>0)?p.cl&&(ab.fx==='dive'||ab.fx==='tree')?'Not from up here':'':ab.fx==='truck'?'No room up here':ab.fx==='magnet'&&!p.abil?'Not from up here':ab.aim==='grab'?'Nobody to grab up here':ab.fx==='leap'||ab.fx==='dive'||['holy','forge','gas','lake','duel','doors','tree','bees','possess'].includes(ab.fx)&&!p.abil?'Not from up here':'';
function doAbility(){const p=G.p;if(arrowNext(p))return;const ab=abilityOf(p);if(!ab||abilityBlocked(p)||p.abilCast)return;drawNow(p);if(!p.cop&&!p.abil&&!((p.abilT||0)>0)&&berserkDue(p)){bzStart(p);return}if(isJester(p)&&!p.cop&&!p.abil&&!((p.abilT||0)>0)&&takeCopy(p))return;if(ab.fx==='quiver'){quiverAbility(p);return}
  if(upNo(p,ab)){if(p.abil&&ab.aim!=='self')abilityEnd(p);text(p.x,p.y-70,upNo(p,ab),'#ffb080');return}
  if(ab.fx==='spiritwolf'){if(petOf(p)){text(p.x,p.y-70,'Your wolf is already out','#9fd8ff');return}if((p.abilT||0)>0){addLog(ab.n+' ready in '+Math.ceil(p.abilT)+' seconds.');return}callWolf(p);p.abilT=(ab.cd||SPECIAL_CD)*cdMulOf(p);return}
  if(p.abil&&(p.abil.done||ab.aim==='self'&&!ab.use)){text(p.x,p.y-70,Math.ceil(p.abil.t)+' seconds left','#ffe9a0');return}/* it runs its time: there is no second press */
  if(p.abil){if(hasFinisher(ab))doUse();else abilityEnd(p);return}
  if((p.abilT||0)>0){addLog(ab.n+' ready in '+Math.ceil(p.abilT)+' seconds.');return}
  /* in quick game Pixie's own mirror image counts toward Berserk too; in Warzone only a copy does (owner 2027-01-02) */if(isJester(p)&&ab.fx==='decoy'&&!G.pvp)bzCount(p);
  {const no=kitCant(p,ab);if(no){text(p.x,p.y-70,no,'#ffb080');return}}
  if(ab.fx==='blood'&&!kitPals(p,KITNUM['Plague Doctor'].blood.r).some(q=>q.hp<q.s.maxHp-.5)){text(p.x,p.y-70,'Nobody is hurt','#c8f0a0');return}
  const a={fx:ab.fx,aim:ab.aim,t:ab.fx==='gas'?ab.dur*bzLong(p):ab.dur||ABILITY_ARMED,armed:0,x:p.x,y:p.y};if(p.fz>0)a.z=p.fz;
  if(ab.aim==='foe'||ab.aim==='grab'){const e=ab.aim==='foe'?markTarget(p,ab):grabTarget(p,ab);if(!e){text(p.x,p.y-70,ab.aim==='grab'?'Nothing to grab':'No target in range','#ffb080');return}abilFoe.set(p,e);a.x=e.x;a.y=e.y}
  else if(ab.aim==='ally'){const q=hurtAlly(p,ab);a.pid=q.id||0;a.x=q.x;a.y=q.y}
  else if(ab.aim==='spot')Object.assign(a,clampRange(p,abilAim(p),ab.range));
  else if(ab.aim==='line'){const m=abilAim(p);a.a=Math.atan2(m.y-p.y,m.x-p.x);a.x=p.x+Math.cos(a.a)*ab.len;a.y=p.y+Math.sin(a.a)*ab.len}
  p.abil=a;if(ab.aim==='self'){p.abilT=(ab.cd||SPECIAL_CD)*cdMulOf(p);abilityArm(p,ab);cue(p,'ability')}sfx('lock')}
function abilityArm(p,ab){
  if(ab.fx==='roar'){for(const e of G.enemies)if(foeAlive(e)&&dist(e,p)<ab.r){e.tauntT=Math.max(e.tauntT||0,ab.dur);e.tauntId=p.id||0}text(p.x,p.y-80,ab.n.toUpperCase(),'#ff8a70',true);shake(3)}
  else if(ab.fx==='aegis')tankArm(p,ab);
  else if(KIT_ARM[ab.fx])KIT_ARM[ab.fx](p,ab);
  else if(ab.fx==='lasso')lassoArm(p);
  else if(ab.fx==='titan'||ab.fx==='magnet'){p.mg=0;p.stompCd=0;text(p.x,p.y-96,ab.n.toUpperCase(),ab.fx==='titan'?'#ffb070':'#9fe8ff',true);fxAt(p.x,p.y,ab.col,20);shake(3);sfx(ab.fx==='titan'?'boom':'pull')}
  else if(ab.fx==='cyborg')summonAlly(p);
  else if(ab.fx==='raise')raiseArm(p);
  else if(ab.fx==='dual'){p.spin=0;text(p.x,p.y-90,'DUAL GUNS','#d8b8ff',true);fxAt(p.x,p.y,ab.col,20);sfx('boom')}
  else if(ab.fx==='wolf'||ab.fx==='shade'){text(p.x,p.y-90,ab.fx==='wolf'?'WOLF FORM':'VANISH',ab.fx==='wolf'?'#ffd070':'#b8f08a',true);fxAt(p.x,p.y,ab.col,18);sfx('boom')}
  else if(ab.fx==='truck'||ab.fx==='bat'){text(p.x,p.y-90,ab.fx==='truck'?'FIRE TRUCK':'VAMPIRE FORM',ab.fx==='truck'?'#ffb070':'#ff6b7a',true);fxAt(p.x,p.y,ab.col,20);shake(3);sfx('boom')}
  else glowP(p.x,p.y-24,ab.col,12,160,.5,3)}
function doUse(){const p=G.p,ab=abilityOf(p),a=p.abil;if(abilBuff(p,'strikes')){strikeAsk(p);return}if(!ab||!a||a.done||abilityBlocked(p)||p.abilCast||ab.aim==='self'&&!ab.use)return;if(ab.fx==='doors'&&!gateSpot(p)){noDoor(p);return}if(ab.fx==='price'&&!bleeders(p).length){text(p.x,p.y-70,'Nobody is bleeding','#ff9a9a');return}if(upNo(p,ab)){if(ab.aim!=='self')abilityEnd(p);text(p.x,p.y-70,upNo(p,ab),'#ffb080');return}
  if((ab.aim==='foe'||ab.aim==='grab')&&!foeValid(p,ab))return;
  const wind=ab.wind||(ab.shot?ABILITY_CAST*SHOT_WINDUP:ABILITY_CAST);
  p.abilCast={fx:a.fx,aim:a.aim,t:wind,m:wind,x:a.x,y:a.y,z:a.z,a:a.a,pid:a.pid,k:abilCharge(a,ab)};if(a.n)p.abilCast.n=a.n;
  /* Aimed abilities are spent on Use; buffs and a held enemy stay until the cast fires */
  if(ab.aim!=='self'&&ab.aim!=='grab'){p.abil=null;p.abilT=(ab.cd||SPECIAL_CD)*cdMulOf(p)}
  if(ab.aim==='grab')p.abilT=SPECIAL_CD*cdMulOf(p);
  p.castT=wind;sfx('charge');if(ab.aim!=='self')cue(p,'ability')}
function foeValid(p,ab){const e=abilFoe.get(p);if(foeAlive(e)&&dist(e,p)<=ab.range*1.25+(ab.aim==='grab'?60:0))return e;abilFoe.delete(p);if(p.abil&&(p.abil.aim==='foe'||p.abil.aim==='grab')){p.abil=null;text(p.x,p.y-70,'Target lost','#ffb080')}return null}
/* Warzone: an opponent whom fn stuns, freezes or lifts is marked as held by an ability, and stays so for longer than after an ordinary blow (KITNUM.all.hold; pvpSettle) */
const heldNow=e=>e.stunT>0||e.frozenT>0||e.airT>0||e.voidT>0;
function abilHolds(fn){const L=G.pvp?G.enemies.filter(e=>e.pl&&!heldNow(e)):null;try{return fn()}finally{if(L)for(const e of L)if(heldNow(e))e.abH=1}}
/* Shared pieces for the effects */
function stepMove(o,ang,d){const n=Math.max(1,Math.ceil(d/12));for(let i=0;i<n;i++)if(move(o,Math.cos(ang)*d/n,Math.sin(ang)*d/n))break}
const shove=(e,ang,d)=>{if(e.kind!=='boss')stepMove(e,ang,d)};
function stunFor(e,t){e.stunT=Math.max(e.stunT||0,e.kind==='boss'?t*.3:t);e.wind=0}
function blast(x,y,r,dmg,kb,stun){{const q=G.p,up=q&&q.fz>0&&x===q.x&&y===q.y?q.fz:0;if(up){if(r<=up)return;r=Math.sqrt(r*r-up*up)}}/* round somebody on the watchtower it spreads up there */bellBlast(x,y,r);let n=0,sum=0;for(const e of G.enemies.slice()){if(!foeAlive(e)||Math.hypot(e.x-x,e.y-y)>r+e.r)continue;const h0=e.lastD,hp0=e.hp;hitEnemy(e,dmg,Math.atan2(e.y-y,e.x-x),kb,true);if(e.hp!==hp0||e.lastD!==h0){n++;sum+=e.lastD||0}if(stun&&!e.dead)stunFor(e,stun)}
  if(n>=5&&G.p)text(G.p.x,G.p.y-118,'Total '+Math.round(sum),'#fff2c0',true);
  for(const n of G.npcs)if(!n.dead&&Math.hypot(n.x-x,n.y-y)<r)hitNpc(n,dmg,rnd(TAU),true)}
const segDist=(o,x0,y0,x1,y1)=>{const dx=x1-x0,dy=y1-y0,L=dx*dx+dy*dy||1,t=clamp(((o.x-x0)*dx+(o.y-y0)*dy)/L,0,1);return Math.hypot(o.x-(x0+dx*t),o.y-(y0+dy*t))};
function onLine(x0,y0,ang,len,w){const x1=x0+Math.cos(ang)*len,y1=y0+Math.sin(ang)*len;return G.enemies.filter(e=>foeAlive(e)&&segDist(e,x0,y0,x1,y1)<w+e.r).sort((a,b)=>Math.hypot(a.x-x0,a.y-y0)-Math.hypot(b.x-x0,b.y-y0))}
const fxAt=(x,y,col,n=16)=>{burst(x,y-10,'rgb('+col+')',n,220);glowP(x,y-20,col,n,200,.6,4)};
/* ---------- Ability projectiles ----------
   Ranged abilities wind up for part of the cast, then launch a projectile that travels and lands the
   effect on arrival. bullet and bolt home in on the locked enemy; spear flies a line and hits every
   enemy it passes; hook stops at the first enemy; lob arcs to the aimed spot over walls. Walls stop
   the others. The projectile's position lives on the cast (px, py), so allies see it too. */
const SHOT_WINDUP=.45,SHOT_Y=24;
const shotHits=new WeakMap();
const castZ=(p,c)=>c.dn?(p.fz||0)*Math.max(0,1-c.gone/c.dn):0;/* how high a spear or a hook from the watchtower is now: it comes down where it was aimed */
function launchShot(p,ab,c){c.fly=1;c.px=p.x;c.py=p.y;c.gone=0;c.lt=0;if(p.fz>0&&(ab.shot.kind==='spear'||ab.shot.kind==='hook')){const m=abilAim(p);c.dn=Math.round(clamp(Math.hypot(m.x-p.x,m.y-p.y),40,ab.len))}if(ab.shot.kind==='lob'){c.ox=p.x;c.oy=p.y}shotHits.set(p,new Set());sfx(ab.shot.kind==='lob'?'bolt':'shot')}
/* Moves the projectile one step; returns true when it has landed. */
function flyShot(p,ab,c,dt,d){const S=ab.shot;
  if(S.kind==='lob'){c.lt=Math.min(1,c.lt+dt/S.t);c.px=c.ox+(c.x-c.ox)*c.lt;c.py=c.oy+(c.y-c.oy)*c.lt;return c.lt>=1}
  const step=S.sp*dt;
  if(S.kind==='bullet'||S.kind==='bolt'){const e=abilFoe.get(p);if(foeAlive(e)){c.x=e.x;c.y=e.y}const L=Math.hypot(c.x-c.px,c.y-c.py);c.a=Math.atan2(c.y-c.py,c.x-c.px);if(L<=step+(foeAlive(e)?e.r:4)){c.px=c.x;c.py=c.y;return true}c.px+=Math.cos(c.a)*step;c.py+=Math.sin(c.a)*step;return false}
  /* spear and hook fly straight along the aimed line */
  const x0=c.px,y0=c.py,x1=x0+Math.cos(c.a)*step,y1=y0+Math.sin(c.a)*step,seen=shotHits.get(p)||new Set(),high=castZ(p,c);c.gone+=step;
  for(const e of G.enemies.slice()){if(high>90||!foeAlive(e)||seen.has(e)||segDist(e,x0,y0,x1,y1)>ab.w+e.r)continue;seen.add(e);
    if(S.kind==='hook'){abilFoe.set(p,e);c.px=e.x;c.py=e.y;return true}
    const k=(.5+.5*c.k)*(c.k>=1?1.3:1);hitEnemy(e,d*k,c.a,160,true);fxAt(e.x,e.y,ab.col,8)}
  c.px=x1;c.py=y1;return c.gone>=ab.len||high<=WATCH.hill&&wall(x1/T|0,y1/T|0)}
/* What Use does, for each kind. c: the cast, d: special-attack damage. */
/* the time stops of the Chronomancer and the Chrono Thief: everybody near stands still, and the caster's side is stronger and faster; half of both while a boss is up. Gives back who was stopped */
function stopTime(p,ab,d,stop,buff){abilityEnd(p);const boss=!!G.boss,L=[];
  for(const e of G.enemies.slice()){if(!foeAlive(e)||dist(e,p)>ab.r+(e.r||14))continue;hitEnemy(e,d*.3,Math.atan2(e.y-p.y,e.x-p.x),0,true);if(!e.dead){timeStop(e,stop,p.id||1);L.push(e)}}
  for(const q of G.players)if(!(q.deadT>0||q.respawnT>0)){q.timeBuffT=boss?buff/2:buff;q.timeBuffK=boss?.5:1}return L}
const ABILITY_FIRE={
 spiritwolf(p){abilityEnd(p)},
 quiver(p){abilityEnd(p)},
 lasso(p,ab,c,d){const e=LASSO.get(p);abilityEnd(p);if(foeAlive(e)){hitEnemy(e,d*.6,Math.atan2(e.y-p.y,e.x-p.x),200,true);if(!e.dead)stunFor(e,1);text(e.x,e.y-90,'YANK','#cfd8ff',true)}shake(4)},
 raise(p,ab,c,d){const L=p.risen||[];abilityEnd(p);blast(p.x,p.y,160,d*.3,200,.5);G.fx.push({k:'ring',x:p.x,y:p.y,r:20,to:160,t:.5,m:.5,c:'#bfffdc'});for(const o of L){blast(o.x,o.y,80,d*.12,160,.4);fxAt(o.x,o.y,ab.col,8)}risenEnd(p);text(p.x,p.y-90,'LAST RITES','#bfffdc',true);shake(4)},
 cyborg(p,ab,c,d){abilityEnd(p);const q=G.players.find(o=>o.summon&&o.owner===(p.id||1));const at=q||p;blast(at.x,at.y,170,d*.6,240,.6);fxAt(at.x,at.y,'127,255,224',22);if(q)q.summonT=0;text(at.x,at.y-90,'OVERLOAD','#7fffe0',true);shake(5)},
 wolf(p,ab,c,d){abilityEnd(p);blast(p.x,p.y,ab.r,d*.3,120,KITNUM.Detective.howl.stun);G.fx.push({k:'ring',x:p.x,y:p.y,r:20,to:ab.r,t:.5,m:.5,c:'#ffd070'});text(p.x,p.y-90,'HOWL','#ffd070',true);shake(4)},
 shade(p,ab,c,d){abilityEnd(p);p.showerCd=0;arrowShower(p)},
 dual(p,ab,c,d){abilityEnd(p);const S=SLINGER.storm;for(let i=0;i<S.n;i++){const a=i*TAU/S.n;G.shots.push({x:p.x+Math.cos(a)*20,y:p.y-24+Math.sin(a)*20,vx:Math.cos(a)*SLINGER.sp,vy:Math.sin(a)*SLINGER.sp,r:5,from:'p',life:.5,dmg:d*S.mul,fx:'pellet',col:'200,150,255',a,kb:260,stag:1,small:true})}
  text(p.x,p.y-90,'BULLET STORM','#d8b8ff',true);fxAt(p.x,p.y,ab.col,24);shake(4);sfx('boom')},
 aegis(p,ab,c,d){const s=p.tankAbs||0;abilityEnd(p);p.tankPool=0;blast(p.x,p.y,200,d*.4+s*.5,260,1);G.fx.push({k:'judgement',x:p.x,y:p.y,r:200,t:.9,m:.9});text(p.x,p.y-96,'AEGIS RELEASE','#fff2b0',true);shake(6)},
 /* step 5: what the second press, or the click, starts */
 zero(p,ab,c,d){const K=KITNUM['Gravity Mage'].zero;p.abil={fx:'zero',aim:'self',done:1,t:G.pvp?K.pvp:K.t,armed:0,x:Math.round(c.x),y:Math.round(c.y),k:Math.round(G.t*30)};G.fx.push({k:'zeroopen',x:p.abil.x,y:p.abil.y,r:K.r,t:.8,m:.8});text(p.x,p.y-96,'ZERO GRAVITY','#e0b8ff',true);shake(3);sfx('pull');sfx('charge')},
 clash(p,ab,c,d){const K=KITNUM['Gravity Weaver'].clash;let to=clampRange(p,abilAim(p),K.far);/* the second one on the same spot (on a phone both go to the nearest enemy): to the enemy farthest from the first, so that the lane is as long as it can be */if(Math.hypot(to.x-c.x,to.y-c.y)<K.w){const o={x:c.x,y:c.y},L=G.enemies.filter(e=>holdable(e)&&dist(e,p)<=K.far).sort((a,b)=>dist(b,o)-dist(a,o));if(L[0]&&dist(L[0],o)>K.w)to={x:L[0].x,y:L[0].y}}p.abil={fx:'clash',aim:'self',done:1,t:K.fly,armed:0,x:c.x,y:c.y,x2:Math.round(to.x),y2:Math.round(to.y)};G.fx.push({k:'planetset',x:p.abil.x2,y:p.abil.y2,t:.4,m:.4});shake(3);sfx('pull')},
 doors(p,ab,c,d){const K=KITNUM.Voidwalker.doors,o=gateSpot(p,p.ai?{x:p.x-Math.cos(p.face)*70,y:p.y-Math.sin(p.face)*70}:null);if(!o){noDoor(p);return}DOOR_NEAR.delete(p);p.abil={fx:'doors',aim:'self',done:1,t:K.t,armed:0,x:c.x,y:c.y,x2:o.x,y2:o.y,a:+(p.face||0).toFixed(2)};for(const q of gatesOf(p.abil))G.fx.push({k:'dooropen',x:q.x,y:q.y,t:.6,m:.6});text(p.x,p.y-96,'TWO DOORS','#c8a8ff',true);shake(3);sfx('pull');sfx('link_open')},
 lake(p,ab,c,d){const K=KITNUM['Ice Archmage'].lake;abilityEnd(p);for(const e of G.enemies.slice())if(foeAlive(e)&&!e.buried&&near5(e,c,K.r+(e.r||14)*.5)){e.slBy=0;hitEnemy(e,d*K.dmg/ABILITY_BASIC_X,Math.atan2(e.y-c.y,e.x-c.x),180,true)}G.fx.push({k:'lakebreak',x:c.x,y:c.y,r:K.r,t:1,m:1});text(p.x,p.y-96,'THE ICE BREAKS','#c8f0ff',true);shake(8);sfx('boom');sfx('splash')},
 duel(p){abilityEnd(p)},
 /* step 6 */
 strikes(p){strikeAsk(p)},lantern(p){abilityEnd(p)},
 possess(p,ab,c,d){const K=KITNUM.Phantom.possess,k=abilDmgMul(p),e=hostOut(p),x=Math.round(p.x),y=Math.round(p.y),dmg=d*K.burst/ABILITY_BASIC_X/k;p.abil=null;const o=overWay(p,p.x+Math.cos(p.face)*K.hop,p.y+Math.sin(p.face)*K.hop);p.x=o.x;p.y=o.y;p.inv=Math.max(p.inv||0,.5);
  if(e){if(!e.vill&&!e.elite&&!e.shade)e.hp=Math.min(e.hp,.01);else stunFor(e,K.daze);/* an ordinary one is gone; a villain takes the burst */}ringHit(p,x,y,K.r,dmg,260);G.fx.push({k:'possburst',x,y,x1:Math.round(p.x),y1:Math.round(p.y),r:K.r,t:.8,m:.8});text(x,y-96,'OUT OF THE BODY','#a8ffd0',true);shake(7);sfx('boom');sfx('splash')},
 price(p,ab,c,d){const K=KITNUM['Blood Reaper'].price,L=bleeders(p);abilityEnd(p);if(!L.length){text(p.x,p.y-80,'Nobody is bleeding','#ff9a9a');return}for(const e of L){bldOff(e);G.fx.push({k:'bloodburst',x:Math.round(e.x),y:Math.round(e.y),x0:Math.round(p.x),y0:Math.round(p.y),r:(e.r||14)+30,t:.7,m:.7});hitEnemy(e,d*K.burst/ABILITY_BASIC_X,Math.atan2(e.y-p.y,e.x-p.x),120,true)}palHeal(p,p,Math.min(K.max,K.heal*L.length));p.healFx=1;text(p.x,p.y-96,'PAID BACK','#ff8a90',true);shake(6);sfx('boom');sfx('splash')},
 rabbit(p){abilityEnd(p)},lull(p){abilityEnd(p)},gas(p){abilityEnd(p)},
 /* One String, the second press: pulled tight they fly together and crash */
 string(p,ab,c,d){const K=KITNUM.Puppeteer.string,L=(STRUNG.get(p)||[]).filter(e=>e.str===(p.id||1)&&foeAlive(e));abilityEnd(p);if(!L.length){text(p.x,p.y-80,'Nobody on the string','#eab0ff');return}const x=L.reduce((s,e)=>s+e.x,0)/L.length,y=L.reduce((s,e)=>s+e.y,0)/L.length;for(const e of L){G.fx.push({k:'strtie',x:Math.round(x),y:Math.round(y),x0:Math.round(e.x),y0:Math.round(e.y),t:.45,m:.45});hitEnemy(e,d*K.crash/ABILITY_BASIC_X,Math.atan2(y-e.y,x-e.x),0,true);if(!e.dead&&L.length>1)pullFoe(e,x,y,1.4)}G.fx.push({k:'strcrash',x:Math.round(x),y:Math.round(y),r:70,t:.6,m:.6});text(x,y-96,'PULLED TIGHT','#eab0ff',true);shake(6);sfx('boom')},
 battery(p,ab,c,d){const e=abilFoe.get(p);if(!foeAlive(e))return;const old=BATTERY.get(p),K=KITNUM['Mad Scientist'].battery;if(old)batOff(old.e);e.bat=p.id||1;if(e.pl)e.pl.bat=p.id||1;BATTERY.set(p,{e,t:K.t,tk:.15,x:e.x,y:e.y,w:G.w});G.fx.push({k:'zap',x0:Math.round(p.x),y0:Math.round(p.y),x:Math.round(e.x),y:Math.round(e.y),t:.45,m:.45});text(e.x,e.y-96,'LIVING BATTERY','#a8fff4',true);shake(3);sfx('bolt')},
 tree(p){abilityEnd(p)},bees(p){abilityEnd(p)},holy(p){abilityEnd(p)},rise(p){abilityEnd(p)},forge(p){abilityEnd(p)},
 /* Bad Blood, the second press: what was drawn out goes on everybody ahead */
 blood(p,ab,c,d){const K=KITNUM['Plague Doctor'].blood,n=c.n||0,dmg=d*Math.min(K.max,K.dmg*n)/ABILITY_BASIC_X;abilityEnd(p);for(const e of G.enemies.slice())if(foeAlive(e)&&!e.buried&&inCone(p,e,K.len,K.arc)){hitEnemy(e,dmg,Math.atan2(e.y-p.y,e.x-p.x),220,true);fxAt(e.x,e.y,'70,110,40',5)}
   G.fx.push({k:'plague',x:Math.round(p.x),y:Math.round(p.y),a:+p.face.toFixed(3),len:K.len,arc:+K.arc.toFixed(3),n,t:.9,m:.9});text(p.x,p.y-96,'PLAGUE','#b8f07a',true);shake(4+n);sfx('boom');sfx('splash')},
 /* Save Point, the second press */
 save(p,ab,c,d){const L=p.kl&&p.kl.s||[];abilityEnd(p);for(const [id,x,y,hp,z] of L){const q=G.players.find(o=>(o.id||1)===id);if(!q||q.deadT>0||q.respawnT>0||q.ashT>0)continue;cleanse(q);const h=Math.min(q.s.maxHp,hp)-q.hp;if(h>.5){q.hp+=h;q.healFx=.8;text(q.x,q.y-76,'+'+Math.round(h),'#80ffe8');threatHeal(p,h)}
     const from={x:Math.round(q.x),y:Math.round(q.y)};if(loadPlace(q,x,y,z))G.fx.push({k:'savejump',x0:from.x,y0:from.y,x:Math.round(q.x),y:Math.round(q.y),t:.6,m:.6})}
   text(p.x,p.y-96,'LOADED','#9ffcf0',true);shake(3);sfx('link_open')},
 truck(p,ab,c,d){abilityEnd(p);blast(p.x+Math.cos(p.face)*60,p.y+Math.sin(p.face)*40,ab.r*.8,d*.4,300,.6);G.fx.push({k:'hose',x:p.x,y:p.y,a:p.face,t:.5,m:.5});fxAt(p.x,p.y,'110,200,255',18);shake(4)},
 bat(p,ab,c,d){abilityEnd(p);blast(p.x,p.y,ab.r,d*.5,200,KITNUM['Shadow Monarch'].burst.stun);fxAt(p.x,p.y,ab.col,26);shake(5)},
 meteor(p,ab,c,d){const own=p.char==='Pyromancer',more=own&&p.bzk&&!G.pvp?bzOf(p).stones:1;if(own)bzCount(p);const C=SIG.Pyromancer.meteor,n=Math.round(clamp(C.base+Math.floor((p.lvl||1)/2),C.base,C.max)*more);p.meteor={bl:fireBlue(p),gap:+(C.gap/more).toFixed(3),x:+c.x.toFixed(1),y:+c.y.toFixed(1),r:ab.r,left:n,n,tick:0,falls:[],d:+(d*C.k).toFixed(1)};text(c.x,c.y-90,'METEOR STORM',own?bzHex(p,'#ffb070'):'#ffb070',true);sfx('boom')},
 voidfield(p,ab,c,d){if(p.char==='Void Empress')bzCount(p);const S0=SIG['Void Empress'].field,hold=G.pvp?KITNUM.all.hold.max/* Warzone: no longer than any other hold, and as many blows as fit in */:S0.hold*bzLong(p),S={...S0,hold},n=Math.round(clamp(p.lvl||1,VOID_HITS[0],VOID_HITS[1])*hold/S0.hold),caught=[];
   for(const e of G.enemies){if(!foeAlive(e)||Math.hypot(e.x-c.x,e.y-c.y)>ab.r+(e.r||14))continue;e.voidT=Math.max(e.voidT||0,e.kind==='boss'?S.hold/2:S.hold);e.wind=0;e.castT=0;caught.push(e)}
   VOID_CAUGHT.set(p,caught);p.voidF={x:+c.x.toFixed(1),y:+c.y.toFixed(1),r:ab.r,t:S.hold,m:S.hold,gap:+(S.hold/n).toFixed(3),tick:0,left:n,d:+(basicHit(p)*plus(S.hit)).toFixed(1)};
   G.fx.push({k:'voidfield',x:c.x,y:c.y,r:ab.r,t:S.hold,m:S.hold,c:bzOwn(p,'Void Empress')});text(c.x,c.y-90,caught.length?'VOID FIELD':'Nothing caught','#d8b8ff',true);shake(5);sfx('boom')},
 timefield(p,ab,c,d){stopTime(p,ab,d,CHRONO.field.stop,CHRONO.field.buff);G.fx.push({k:'timefield',x:p.x,y:p.y,r:ab.r,t:1,m:1});text(p.x,p.y-90,'TIME STOP','#9ff0ff',true);shake(6);sfx('boom')},
 stolen(p,ab,c,d){const K=KITNUM['Chrono Thief'].stolen,L=stopTime(p,ab,d,K.t,K.boost);for(const e of L.slice(0,8))G.fx.push({k:'timesteal',x:Math.round(e.x),y:Math.round(e.y),x1:Math.round(p.x),y1:Math.round(p.y),t:.8,m:.8});G.fx.push({k:'stolenopen',x:Math.round(p.x),y:Math.round(p.y),r:ab.r,t:1.1,m:1.1});text(p.x,p.y-90,'TIME STOLEN','#ffe08a',true);shake(6);sfx('lock');sfx('boom')},
 mark(p,ab,c,d){const e=abilFoe.get(p);if(!foeAlive(e))return;const kill=e.kind!=='boss'&&!e.vill&&!e.pl&&e.hp<e.maxHp*EXECUTE_BELOW;hitEnemy(e,kill?e.hp+1:d,Math.atan2(e.y-p.y,e.x-p.x),220,true);if(kill&&!e.dead){e.hp=0;killEnemy(e)}text(e.x,e.y-90,kill?'EXECUTED':'CASE CLOSED','#ffcf70',true);fxAt(e.x,e.y,ab.col,14);shake(5)},
 pool(p,ab,c,d){G.hazards.push({x:c.x,y:c.y,r:ab.r,t:4.2,dps:d*.5/9,from:'p',pid:p.id,col:ab.col});blast(c.x,c.y,ab.r,d*.5,140,0);fxAt(c.x,c.y,ab.col,26);shake(4)},
 souls(p,ab,c,d){const e=abilFoe.get(p),K=KITNUM.Necromancer.souls;for(let i=0;i<K.n;i++){const a=p.face+(i-(K.n-1)/2)*.45,s={x:p.x+Math.cos(a)*18,y:p.y-30+Math.sin(a)*10,vx:Math.cos(a)*SOUL.sp,vy:Math.sin(a)*SOUL.sp,r:7,from:'p',life:K.t,dmg:d*K.dmg/ABILITY_BASIC_X,small:true,fx:'skull',col:ab.col,a,home:2,nr:i,pid:p.id||1};s.foe=i===0&&foeAlive(e)?e:soulFoe(p,s);G.shots.push(s)}fxAt(p.x,p.y-24,ab.col,18);sfx('bolt');shake(3)},
 singularity(p,ab,c,d){p.sing={x:c.x,y:c.y,t:ab.dur,tick:0,d:+d.toFixed(1)};fxAt(c.x,c.y,ab.col,26);sfx('boom');shake(4)},
 dive(p,ab,c,d){if(p.char==='Patriot')bzCount(p);const e=abilFoe.get(p);DIVE_FOE.set(p,foeAlive(e)?e:null);p.dive={n:ab.hits,t:0,d:+d.toFixed(1)};diveStep(p,0)},
 leap(p,ab,c,d){stepMove(p,Math.atan2(c.y-p.y,c.x-p.x),Math.max(0,Math.hypot(c.x-p.x,c.y-p.y)-24));p.inv=Math.max(p.inv,.3);blast(p.x,p.y,ab.r,d,240,.6);fxAt(p.x,p.y,ab.col,22);shake(6)},
 pierce(p,ab,c,d){fxAt(c.px,c.py,ab.col,14);shake(3)},
 stun(p,ab,c,d){const e=abilFoe.get(p);if(!foeAlive(e))return;hitEnemy(e,d*.5,Math.atan2(e.y-p.y,e.x-p.x),60,true);if(!e.dead){if(ab.freeze&&e.kind!=='boss')e.frozenT=Math.max(e.frozenT||0,ab.stun);else stunFor(e,ab.stun)}fxAt(e.x,e.y,ab.col,16);
   if(ab.chain)for(const o of G.enemies.filter(o=>o!==e&&foeAlive(o)&&dist(o,e)<170).sort((a,b)=>dist(a,e)-dist(b,e)).slice(0,ab.chain)){hitEnemy(o,d*.25,0,30,true);if(!o.dead)stunFor(o,ab.stun*.5);fxAt(o.x,o.y,ab.col,6)}},
 brace(p,ab,c,d){abilityEnd(p);blast(p.x,p.y,ab.r,d*.5,300,1);fxAt(p.x,p.y,ab.col,24);shake(5)},
 heal(p,ab,c,d){const q=G.players.find(o=>(o.id||0)===c.pid)||p;if(q.deadT>0||q.respawnT>0)return;q.hp=q.s.maxHp;for(const k of ['toxicLoad','loadMark','webT','stunT','grabT','possT'])if(q[k])q[k]=0;q.healFx=1;threatHeal(p,q.s.maxHp*.5);text(q.x,q.y-90,'FULL HEAL','#80ffaa',true);fxAt(q.x,q.y,ab.col,20)},
 vanish(p,ab,c,d){abilityEnd(p);let best=null,bd=ab.r;for(const e of G.enemies){if(!foeAlive(e))continue;const r=dist(e,p);if(r<bd){bd=r;best=e}}if(best){hitEnemy(best,d*2,Math.atan2(best.y-p.y,best.x-p.x),200,true);text(best.x,best.y-90,'AMBUSH','#d8c0ff',true);fxAt(best.x,best.y,ab.col,18)}shake(4)},
 roar(p,ab,c,d){abilityEnd(p);blast(p.x,p.y,170,d,220,.5);fxAt(p.x,p.y,ab.col,24);shake(7)},
 collapse(p,ab,c,d){for(const e of G.enemies)if(foeAlive(e)){const r=Math.hypot(e.x-c.x,e.y-c.y);if(r<ab.r)shove(e,Math.atan2(c.y-e.y,c.x-e.x),Math.max(0,r-20))}blast(c.x,c.y,90,d,0,.8);fxAt(c.x,c.y,ab.col,28);shake(6)},
 decoy(p,ab,c,d){abilityEnd(p);fxAt(p.x,p.y,ab.col,10);p.x=c.x;p.y=c.y;p.fz=c.z||0;p.inv=Math.max(p.inv,.5);blast(c.x,c.y,ab.r,d*.8,200,.6);fxAt(c.x,c.y,ab.col,22);shake(4)},
 hook(p,ab,c,d){const e=abilFoe.get(p);abilFoe.delete(p);if(!foeAlive(e)){fxAt(c.px,c.py,ab.col,6);return}hitEnemy(e,d*.6,c.a+Math.PI,0,true);if(!e.dead&&e.kind!=='boss'){shove(e,Math.atan2(p.y-e.y,p.x-e.x),Math.max(0,Math.hypot(e.x-p.x,e.y-p.y)-34));stunFor(e,1)}fxAt(e.x,e.y,ab.col,12)},
 hurl(p,ab,c,d){const e=abilFoe.get(p);abilityEnd(p);if(!foeAlive(e))return;const to=clampRange(p,abilAim(p),ab.throw),ang=Math.atan2(to.y-e.y,to.x-e.x);shove(e,ang,Math.hypot(to.x-e.x,to.y-e.y));hitEnemy(e,d*.6,ang,0,true);blast(e.x,e.y,ab.r,d*.4,180,1);fxAt(e.x,e.y,ab.col,20);shake(5)},
 blitz(p,ab,c,d){abilityEnd(p);const m=abilAim(p),ang=Math.atan2(m.y-p.y,m.x-p.x),x0=p.x,y0=p.y;stepMove(p,ang,ab.len);p.inv=Math.max(p.inv,.4);for(const e of G.enemies.slice())if(!(p.fz>0)&&foeAlive(e)&&segDist(e,x0,y0,p.x,p.y)<30+e.r)hitEnemy(e,d*.7,ang,160,true);fxAt(p.x,p.y,ab.col,14)},
 titan(p,ab,c,d){const K=KITNUM['Mecha Tyrant'].eye,a=p.face,dmg=d*K.dmg/ABILITY_BASIC_X/abilDmgMul(p),len=beamReach(p,a,K.len);abilityEnd(p);for(const e of onLine(p.x,p.y,a,len,K.w)){hitEnemy(e,dmg,a,120,true);fxAt(e.x,e.y,'255,80,50',8)}bellsHit(c=>segDist(c,p.x,p.y,p.x+Math.cos(a)*len,p.y+Math.sin(a)*len)<K.w+c.r,p);
   G.fx.push({k:'redeye',x:Math.round(p.x),y:Math.round(p.y),a:+a.toFixed(3),len:Math.round(len),t:1,m:1,w:K.w});text(p.x,p.y-96,'RED EYE','#ff7a5a',true);shake(8);sfx('boom')},
 magnet(p,ab,c,d){abilityEnd(p);blast(p.x,p.y,ab.r,d*KITNUM.Cyborg.magnet.out/ABILITY_BASIC_X,460,0);fxAt(p.x,p.y,ab.col,30);for(const k of [1,.6])G.fx.push({k:'kit',p:'ring',x:Math.round(p.x),y:Math.round(p.y),r:ab.r*k,t:.5,m:.5,c:'105,224,255'});text(p.x,p.y-96,'THROWN OUT','#9fe8ff',true);shake(7);sfx('boom');p.mg=0},
 push(p,ab,c,d){const r=ab.r+ab.grow*c.k;abilityEnd(p);for(const e of G.enemies.slice()){if(!foeAlive(e)||dist(e,p)>r+e.r)continue;const ang=Math.atan2(e.y-p.y,e.x-p.x);e.wind=0;e.castT=0;shove(e,ang,220);if(c.k>=1)hitEnemy(e,d*.6,ang,0,true);else e.flash=.15}fxAt(p.x,p.y,ab.col,26);shake(4)}
};
/* A lobbed flask that lands at a point and bursts into a poison pool (the Toxin Alchemist's held throws) */
function lobFlask(p,to,d,F,col){const ang=Math.atan2(to.y-p.y,to.x-p.x),dd=Math.max(40,Math.hypot(to.x-p.x,to.y-p.y)),life=dd/F.sp;
  G.shots.push({x:p.x,y:p.y-22,vx:Math.cos(ang)*F.sp,vy:Math.sin(ang)*F.sp,r:10,from:'p',life,dmg:d,blast:F.blast,fx:'flask',col:bzOwn(p,'Toxin Alchemist')||col||'140,240,70',a:ang,heavy:true,lob:life,breaks:1,pid:p.id||0,pool:F.pool?{r:F.pool,t:F.t,dps:d*F.dps*10}:undefined})}
/* Singularity: pulls enemies toward its centre and hurts them, then collapses in a blast */
function singStep(p,dt){const S=p.sing,ab=ABILITY_FX.singularity;S.t-=dt;S.tick-=dt;
  for(const e of G.enemies){if(!foeAlive(e))continue;const r=Math.hypot(e.x-S.x,e.y-S.y);if(r<ab.r&&r>12){const k=e.kind==='boss'?.25:1;move(e,(S.x-e.x)/r*190*k*dt,(S.y-e.y)/r*190*k*dt)}}
  if(S.tick<=0){S.tick=.5;for(const e of G.enemies.slice())if(foeAlive(e)&&Math.hypot(e.x-S.x,e.y-S.y)<ab.r*.6)hitEnemy(e,S.d*.08,Math.atan2(S.y-e.y,S.x-e.x),0,false)}
  if(S.t<=0){blast(S.x,S.y,120,S.d*.6,260,.6);fxAt(S.x,S.y,ab.col,30);shake(7);sfx('boom');p.sing=null}}
function tickAbility(p,dt){p.abilT=Math.max(0,(p.abilT||0)-dt);if(p.weakT>0)p.weakT=Math.max(0,p.weakT-dt);if(p.ashT>0)ashStep(p,dt);if(p.abil&&KIT_STEP[p.abil.fx])KIT_STEP[p.abil.fx](p,dt);arrowStep(p,dt);bzStep(p,dt);copyStep(p,dt);if(p.dive)diveStep(p,dt);if(p.sing)singStep(p,dt);if(p.voidF)voidStep(p,dt);if(p.meteor)meteorStep(p,dt);if(p.risen)risenStep(p,dt);tankStep(p,dt);blazeStep(p,dt);poisonStep(p,dt);bldStep(p,dt);batteryStep(p,dt);if(p.arrow&&(p.arrow.t-=dt)<=0){p.arrow=null;text(p.x,p.y-80,'Arrows back to normal','#e8dcc0')}if(riding(p))truckStep(p,dt);if(p.rw>0)rideStep(p,dt);if(magnetOn(p))magnetStep(p,dt);else if(p.mg)p.mg=0;p.stompCd=Math.max(0,(p.stompCd||0)-dt);const ab=abilityOf(p);if(!ab)return;
  const c=p.abilCast;if(c){const e=abilFoe.get(p);if(c.aim==='foe'&&foeAlive(e)&&!c.fly){c.x=e.x;c.y=e.y}
    let land=false;if(c.fly&&G.pvp&&holyOf({x:c.px,y:c.py},q=>!G.players.includes(q))){fxAt(c.px,c.py,ABILITY_FX.holy.col,8);p.abilCast=null;abilFoe.delete(p);shotHits.delete(p);return}if(c.fly){const L=duels(),r=L?ringsAt(c.px,c.py,L):'';if(c.ri!==undefined&&c.ri!==r&&L){fxAt(c.px,c.py,ABILITY_FX.duel.col,8);p.abilCast=null;abilFoe.delete(p);shotHits.delete(p);return}c.ri=r}if(c.fly)land=flyShot(p,ab,c,dt,abilityDamage(p));else{c.t-=dt;if(c.t<=0){if(ab.shot)launchShot(p,ab,c);else land=true}}
    if(land){p.abilCast=null;const kf=abilFoe.get(p)||(typeof LASSO!=='undefined'&&LASSO.get(p))||null;abilHolds(()=>{ABILITY_FIRE[c.fx](p,ab,c,abilityDamage(p));kitFire(p,'f',c,kf)});if(c.aim==='foe')abilFoe.delete(p);shotHits.delete(p)}}
  const a=p.abil;if(!a)return;a.t=c&&ab.wind&&!a.done&&p.abilCast?Math.max(.01,a.t-dt):a.t-dt;/* the first planet, or door, waits for the second one that is on its way */a.armed+=dt;if(a.t<=0||p.carry&&!kitStays(p)){abilityEnd(p);return}
  if(a.aim==='foe'){if(!c){const e=foeValid(p,ab);if(e){a.x=e.x;a.y=e.y}}}
  else if(a.aim==='grab'){const e=foeValid(p,ab);if(e){if(e.pl&&!pvpHold(p,e)){abilityEnd(p);return}e.x=p.x+Math.cos(p.face)*26;e.y=p.y-2;if(!e.pl)e.stunT=Math.max(e.stunT||0,.2);a.x=e.x;a.y=e.y}}
  else if(a.aim==='ally'){const q=G.players.find(o=>(o.id||0)===a.pid);if(q){a.x=q.x;a.y=q.y}}
  else if(a.aim==='spot'&&!a.done)Object.assign(a,clampRange(p,abilAim(p),ab.range));
  else if(a.aim==='line'){const m=abilAim(p);a.a=Math.atan2(m.y-p.y,m.x-p.x);a.x=p.x+Math.cos(a.a)*ab.len;a.y=p.y+Math.sin(a.a)*ab.len}
  else if(!['decoy','holy','forge','gas','zero','clash','doors','lake','duel'].includes(a.fx)){a.x=p.x;a.y=p.y}
  if((ab.fx==='vanish'||ab.fx==='shade')&&!G.pvp)p.inv=Math.max(p.inv,.15)}
/* ---------- Voice-over: the browser's built-in speech, plus a synth stinger that always plays ---------- */
let VOICE=null;
function pickVoice(){if(!('speechSynthesis'in window))return null;const vs=speechSynthesis.getVoices().filter(v=>/^en/i.test(v.lang));return vs.find(v=>/daniel|alex|fred|ralph|male|david|george/i.test(v.name))||vs[0]||null}
const VOICE_BUF={};let voiceSrc=null;
/* Sound files are separate downloads (assets/), fetched only when sound is switched on.
   A small queue fetches a few at a time, so the first ones needed are not stuck behind the rest. */
/* hz: unpack at a lower rate, to save memory, where the browser can (OfflineAudioContext); it plays the same */
function fetchAudio(url,hz){return fetch(url).then(r=>{if(!r.ok)throw new Error(r.status);return r.arrayBuffer()}).then(b=>new Promise((ok,no)=>{let c=ac;if(hz)try{c=new (window.OfflineAudioContext||window.webkitOfflineAudioContext)(2,1,hz)}catch(e){c=ac}c.decodeAudioData(b,ok,no)}))}
const AUDIO_Q=[];let audioBusy=0;
function queueAudio(url,done,fail,hz){AUDIO_Q.push({url,done,fail,hz});pumpAudio()}
function pumpAudio(){while(audioBusy<3&&AUDIO_Q.length){const j=AUDIO_Q.shift();audioBusy++;fetchAudio(j.url,j.hz).then(j.done,j.fail||(()=>{})).finally(()=>{audioBusy--;pumpAudio()})}}
function loadVoices(){for(const k in VOICE_CLIPS)if(!ultLine(k))voiceNeed(k)}
/* The names of the ultimates, each in the voice of its hero or villain (the owner's 40 recordings, 2026-12-25, in sprites/voice): a line is fetched when somebody who has
   that ultimate is in the game (armStep in armory.js), or at the latest when it is said */
const lineKey=t=>t.toLowerCase().replace(/\W+/g,'-').replace(/^-|-$/g,''),VOICE_ST={};
let ultKeys=null;const ultLine=k=>(ultKeys=ultKeys||new Set([...Object.values(ULT_STYLE),...Object.values(ULT_BY_STAT),...Object.values(ULT_BY_KIT)].map(u=>lineKey(u[0])))).has(k);
/* true when it is there or on its way. then(ok) is called when that is known. A file that failed is tried again after half a minute */
function voiceNeed(k,then){const url=VOICE_CLIPS[k];if(!url||!ac)return false;let v=VOICE_ST[k];if(v&&v.st===-1&&performance.now()-v.at>30000)v=null;if(!v){v=VOICE_ST[k]={st:0,at:0,L:[]};const end=ok=>{v.st=ok?1:-1;v.at=performance.now();v.L.splice(0).forEach(f=>f(ok))};queueAudio(url,b=>{VOICE_BUF[k]=b;end(true)},()=>end(false))}
  if(then){if(v.st)then(v.st>0);else v.L.push(then)}return v.st>=0}
/* p shouts the name of their ultimate as its banner opens. Everybody hears it, softer from farther off (a room's server sends it to all, sim-glue.js). The computer voice
   speaks only for you, and only when there is no recording. A line that comes more than ULT_LATE seconds late is left out */
const ULT_LATE=.7;
function ultSay(p,name,rec){const me=netOn()?G.p:G.players[0],own=p===me,k=lineKey(name);if(muted||!p)return;if(own&&rec===undefined)(window.__voiceLog=window.__voiceLog||[]).push(name);
  const buf=VOICE_BUF[k];if(!buf){if(rec===undefined&&VOICE_CLIPS[k]&&ac){const t=performance.now();voiceNeed(k,ok=>{if(!ok||performance.now()-t<ULT_LATE*1000)ultSay(p,name,ok)});return}if(own)voice(name+'!');return}
  const near=own||typeof armGain!=='function'?1:armGain(p.x,p.y)*(armAlly(p)?ARMK.ally:1),v=LINE.vol*near;if(!(v>.01))return;
  try{if(own&&voiceSrc)voiceSrc.stop();const s=ac.createBufferSource(),g=ac.createGain();s.buffer=buf;g.gain.value=v;s.connect(g).connect(masterOut());s.start();lineDuck(lineLen(buf),near);if(own)voiceSrc=s;window.__voicePlayed=(window.__voicePlayed||0)+1}catch(e){}}
/* Recorded lines play through the game's audio. The browser's own speech is only the backup. */
function voice(text){if(muted)return;if(typeof announceTier==='function'&&announceTier(text))return;(window.__voiceLog=window.__voiceLog||[]).push(text);const buf=VOICE_BUF[lineKey(text)];
  if(buf&&ac){try{if(voiceSrc)voiceSrc.stop();const s=ac.createBufferSource(),g=ac.createGain();s.buffer=buf;s.playbackRate.value=.94;g.gain.value=.9;s.connect(g).connect(masterOut());s.start();voiceSrc=s;window.__voicePlayed=(window.__voicePlayed||0)+1;return}catch(e){}}
  if(!('speechSynthesis'in window))return;try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(text);VOICE=VOICE||pickVoice();if(VOICE)u.voice=VOICE;u.pitch=.55;u.rate=.95;/* this one doesn't go through mainOut */u.volume=clamp(MASTER_VOL*SND.all,0,1);speechSynthesis.speak(u)}catch(e){}}
function tone(a,b,d,t,v,at=0){if(muted||!ac)return;try{const o=ac.createOscillator(),g=ac.createGain(),n=ac.currentTime+at;o.type=t;o.frequency.setValueAtTime(a,n);o.frequency.exponentialRampToValueAtTime(b,n+d);g.gain.setValueAtTime(v,n);g.gain.exponentialRampToValueAtTime(.001,n+d);o.connect(g).connect(mainOut());o.start(n);o.stop(n+d)}catch(e){}}
function noiseHit(d,v){if(muted||!ac)return;try{const len=Math.floor(ac.sampleRate*d),b=ac.createBuffer(1,len,ac.sampleRate),c=b.getChannelData(0);for(let i=0;i<len;i++)c[i]=(Math.random()*2-1)*(1-i/len);const s=ac.createBufferSource(),g=ac.createGain();s.buffer=b;g.gain.value=v;s.connect(g).connect(mainOut());s.start()}catch(e){}}
function stinger(level){const base=220*Math.pow(1.12,level);[0,.09,.18].forEach((at,i)=>tone(base*(1+i*.5),base*(1+i*.5)*1.02,.16,'square',.035,at))}
/* ---------- Kill combo ---------- */
const COMBO_WINDOW=6;
const COMBO_TIERS=[[2,'Double Kill','#ffffff'],[3,'Triple Kill','#fff0a0'],[4,'Quad Kill','#ffd860'],[5,'Killing Spree','#ffb040'],[8,'Rampage','#ff8040'],[12,'Massacre','#ff4a4a'],[16,'Unstoppable','#ff40a0'],[20,'Godlike','#c070ff'],[30,'Legendary','#70e0ff']];
const comboTier=n=>{let t=null;for(const c of COMBO_TIERS)if(n>=c[0])t=c;return t};
/* Party chain: one counter for the whole party, the same six second window and the same tier names.
   The bonuses below are the design's table; they stack with the tiers and apply to every player. */
const CHAIN_WINDOW=COMBO_WINDOW;
const CHAIN_BONUS=[[30,{cd:.8},'cooldowns 20% faster'],[20,{mana:2},'mana regen x2'],[12,{dmg:1.1},'damage +10%'],[5,{spd:1.05},'move speed +5%']];
const chainReset=()=>{G.chain={n:0,t:0,tier:null}};
function chainBonus(){const n=(G.chain&&G.chain.n)||0,b={spd:1,dmg:1,mana:1,cd:1,label:''};
  for(const c of CHAIN_BONUS)if(n>=c[0]){Object.assign(b,c[1]);if(!b.label)b.label=c[2]}
  return b}
function chainAdd(){if(!G.chain)chainReset();const c=G.chain;c.n++;c.t=CHAIN_WINDOW;
  const hit=COMBO_TIERS.findIndex(t=>t[0]===c.n);if(hit>=0){c.tier=COMBO_TIERS[hit];stinger(hit);if(!G.p.ult)voice(c.tier[1])}
  return c}
function chainTick(dt){if(!G.chain||!G.chain.n)return;G.chain.t-=dt;if(G.chain.t<=0)chainReset()}
const cdMulOf=p=>p.s.cdMul*chainBonus().cd;
const RAGE_SHARE_RANGE=500;
function rageShare(x,y,n){for(const q of G.players){if(q===G.p||q.deadT>0)continue;if(Math.hypot(q.x-x,q.y-y)<=RAGE_SHARE_RANGE)addRage(n*.35,q)}}
function onKill(e){
  const p=G.p;G.p.combo++;G.p.comboT=COMBO_WINDOW;G.p.comboPop=1;if(G.p.combo>p.bestCombo)p.bestCombo=G.p.combo;
  const hit=COMBO_TIERS.findIndex(c=>c[0]===G.p.combo);if(hit>=0){const t=COMBO_TIERS[hit];G.p.comboTier=t;stinger(hit);if(!G.p.ult)voice(t[1])}
  chainAdd();
  const base=e.kind==='boss'?60:e.vill?30:e.mob==='strong'?12:e.mob==='weak'?7:e.elite?16:8;
  const amt=base*(1+Math.min(G.p.combo,10)*.04)*(G.p.ult?.4:1);
  addRage(amt);rageShare(e.x,e.y,amt);
}
/* ---------- Rage and ultimates ---------- */
function addRage(n,p){p=p||G.p;const was=p.rage;p.rage=Math.min(100,p.rage+n);if(was<100&&p.rage>=100&&!p.ult){text(p.x,p.y-90,'ULTIMATE READY','#ffd860',true);/* told to whoever it is, not to the one whose turn it is */if(G.mp||p===G.players[0]){const me=G.p;G.p=p;sfxMe(p,'level');voice('Ultimate ready');addLog('Rage is full. Press B for your ultimate.');G.p=me}}}
const ULT_HITS=[.7,1.05,1.4],ULT_LEN=1.9,ULT_RADIUS=720;
/* the ultimate of berserk strikes later, because there is more to see (BERSERK.who): as often, as far and as hard as the normal one */
const ultHits=u=>u&&bzUltOf(u.bz)?bzUltOf(u.bz).hits:ULT_HITS,ultLen=u=>u&&bzUltOf(u.bz)?bzUltOf(u.bz).len:ULT_LEN;
const ULT_BY_STAT={pow:['Earthshatter','255,140,50'],aim:['Bullet Storm','255,220,110'],mag:['Cataclysm','190,120,255'],grd:['Aegis Nova','120,200,255'],hea:['Judgment Light','130,255,170']};
const ULT_BY_KIT={necro:['Army of the Dead','110,255,170'],void:['Event Horizon','190,110,255'],toxic:['Plague Bloom','140,240,70']};
/* Name, color, animation family and emblem are authored for each playable character. */
const ULT_STYLE={
 Detective:['Case closed','255,207,112','rays','crosshair'],Vigilante:['Midnight justice','187,201,224','slash','hook'],Guardian:['Last bastion','255,205,94','shield','shield'],Ranger:['Rain of arrows','148,214,117','rays','arrow'],Inventor:['Overclock','100,242,209','tech','gear'],Firefighter:['Flashover','255,156,71','wave','axe'],
 Gunslinger:['High noon','176,124,255','rays','crosshair'],Prodigy:['Power play','215,153,255','slash','bat'],Sage:['Arcane wisdom','211,168,255','rune','book'],Patriot:['Falcon storm','111,214,255','spiral','star'],Phantom:['Spectral passage','125,255,198','spiral','ghost'],Pyromancer:['Inferno','255,130,60','flame','flame'],Chronomancer:['Time fracture','112,221,255','orbit','clock'],Beastmaster:['Wild hunt','239,190,112','slash','claw'],Voidwalker:['Beyond the veil','170,137,255','spiral','portal'],Exorcist:['Sacred rite','255,229,159','rune','cross'],'Gravity Mage':['Gravity well','184,145,255','orbit','orbit'],Druid:['Wild bloom','139,238,139','bloom','leaf'],Cyborg:['System overload','105,224,255','tech','circuit'],Illusionist:['Grand illusion','255,118,193','shard','card'],
 Necromancer:['Army of the Dead','110,255,170','rune','skull'],'Blood Reaper':['Crimson harvest','255,91,109','slash','scythe'],'Toxin Alchemist':['Plague Bloom','140,240,70','bloom','flask'],'Soul Stealer':['Soul siphon','204,146,255','spiral','soul'],'Shadow Monarch':['Shadow dominion','192,108,255','slash','crown'],Puppeteer:['Cut the strings','237,147,255','rune','strings'],'Void Empress':['Event Horizon','190,110,255','orbit','crown'],'Plague Doctor':['Black remedy','169,227,117','bloom','mask'],'Mad Scientist':['Voltaic experiment','101,245,236','tech','bolt'],'Demon Knight':['Hellfire oath','255,126,66','flame','sword'],'Gravity Weaver':['Crushing orbit','199,132,255','spiral','orbit'],'Mecha Tyrant':['Iron supremacy','255,103,83','tech','target'],'Chrono Thief':['Stolen seconds','255,214,111','tech','clock'],'Swarm Queen':['Royal swarm','229,221,98','bloom','stinger'],'Ice Archmage':['Winter crown','153,225,255','shard','snow'],'Deep Siren':['Abyssal call','115,239,225','wave','trident'],'Ash Shaman':['Ashen spirits','247,143,101','flame','skull'],'Soul Forger':['Soulforge','255,163,74','rays','hammer'],'Mirror Jester':['Shattered reflection','255,125,196','shard','mirror'],'Cyber Priest':['Digital absolution','111,242,226','tech','cross']
};
function ultOf(p){const u=p.bzk&&bzUltOf(p.char)?bzUltOf(p.char).style:ULT_STYLE[p.char];if(u)return u;const k=kitOf(p);if(k)return ULT_BY_KIT[k];let b='pow';for(const s in p.stats)if(p.stats[s]>p.stats[b])b=s;return ULT_BY_STAT[b]}
function doUlt(){
  const p=G.p;if(p.carry||G.p.ult||p.hushT>0||p.stunT>0||p.rage<100||G.mode!=='play'||G.clearPending)return false;
  if(partySize()>1)openLink(p);// summons (the Cyborg ally, the spirit wolf) are not a party
  const [name,col]=ultOf(p);achievementUnlock(p,'ultimate');p.rage=0;p.guard=false;p.mv=null;p.hol=p.holT=p.holQ=0;G.p.ult={t:0,hit:0,name,col,seed:Math.random()*99};const big=p.bzk&&bzUltOf(p.char);if(big){p.ult.bz=p.char;p.bzu=1;if(big.fan)p.ult.a=+(p.face||0).toFixed(3);/* the pool under everybody: seen by all from one signal */if(big.opens)G.fx.push({k:'deathpool',x:p.x,y:p.y,by:p.id||1,r:ultFar(),t:big.len+.3,m:big.len+.3});/* Ember's lit floor, then her flames, which go on a while after the strike */if(big.floor)G.fx.push({k:big.floor,x:p.x,y:p.y,by:p.id||1,r:ultFar(),t:big.lasts,m:big.lasts})}p.inv=ultLen(p.ult);
  G.fx.push({k:'ultStyle',x:p.x,y:p.y-28,t:.7,m:.7,char:p.char,phase:'charge',c:col});
  const k=kitOf(p);if(k)p.mv={id:'special',key:k,t:0,dur:KIT[k].special.dur,hit:99,side:Math.cos(p.face)>=0?1:-1,mirror:KIT[k].special.face!==0&&(Math.cos(p.face)>=0?1:-1)!==KIT[k].special.face};
  audioOn();/* playing alone, a helper's is their own: online these go only to whoever does it */if(G.mp||p===G.players[0]){tone(60,420,.68,'sawtooth',.06);tone(90,630,.68,'square',.025)}if(!big)/* nobody has spoken a line for these yet */ultSay(p,name);cue(p,'ult');return true;
}
/* she keeps facing where the flood went */const ultFace=p=>{if(p.ult&&p.ult.a!==undefined)p.face=p.ult.a};
function tickUlt(dt){const u=G.p.ult,p=G.p;u.t+=dt;ultFace(p);p.inv=Math.max(p.inv,.3);if(p.mv)p.mv.t=Math.min(p.mv.dur*.98,u.t/ultLen(u)*p.mv.dur);else p.castT=.3;const H=ultHits(u);
  while(u.hit<H.length&&u.t>=H[u.hit]){ultHit(u,u.hit);u.hit++}
  if(u.t>=ultLen(u)){G.p.ult=null;p.mv=null;p.bzu=0}}
const bossUltDamage=(e,d)=>e.maxHp*.04/partyWeight();
/* One ultimate hit, with the link bonus applied once, after the boss share is worked out. It strikes villains, minions and bosses only: people, animals and
   friends are spared, by it and by whatever lands while it runs (ultSpares; owner 2026-12-24) */
const ultSpares=p=>!!(p&&p.ult);
function ultDmgFor(e,p,lb){const sk=Math.max(...Object.values(p.stats)),d=p.s.dmg*STAT_MUL[sk-1]*dmgMul()*6;
  return e&&e.kind==='boss'?bossUltDamage(e,d)*(1+lb):d*(1+lb)}
const ultFar=()=>G.pvp?VERSUS.ultR:ULT_RADIUS;
/* the strength of one pool of the Toxin Alchemist's fully held red attack, each time it bites */
const redPool=p=>{const K=KITNUM['Toxin Alchemist'];return basicHit(p)*HELD_K*K.held[2]/K.flasks[2]*K.pool.k/(K.pool.t/.45)};
/* The one that goes ahead of her only: o is where she stood as it began. With the last hit it lies there as poison */
function ultFan(u,n){const p=G.p,B=bzUltOf(u.bz);if(!B||!B.fan)return null;if(!u.o){u.o={x:+p.x.toFixed(1),y:+p.y.toFixed(1),r:0,h:{x:p.x,y:p.y,r:ultFar(),a:u.a||0,fan:B.fan}};G.fx.push({k:'tideflow',x:u.o.x,y:u.o.y,a:u.a||0,by:p.id||1,r:ultFar(),t:B.hits[2]-B.hits[0]+.1,m:B.hits[2]-B.hits[0]+.1})}
  if(n===B.hits.length-1)G.hazards.push({...u.o.h,t:B.lies,dps:+redPool(p).toFixed(2),from:'p',pid:p.id,col:bzCol(p,KIT.toxic.col)});return u.o.h}
function ultHit(u,n){
  const p=G.p,lb=linkBonus(p),all=(bzUltOf(u.bz)||{}).whole||1/* one strike with all of them in it */,fan=ultFan(u,n),out=e=>fan?!inPool(fan,e):dist(e,p)>ultFar();
  shake(12);tone(70,28,.5,'sawtooth',.09);noiseHit(.45,.13);
  if(n===0){kitFire(p,'u');G.shots=G.shots.filter(s=>s.from!=='e');G.hazards=(G.hazards||[]).filter(h=>h.from!=='e')}
  G.fx.push({k:'ultStyle',x:p.x,y:p.y-30,t:.55,m:.55,char:p.char,phase:'burst',beat:n,c:u.col});
  for(const e of G.enemies.slice()){if(e.dead||e.fleshDown||e.scrapDown||out(e))continue;const a=Math.atan2(e.y-p.y,e.x-p.x);G.fx.push({k:'ultStyle',x:e.x,y:e.y-25,t:.4,m:.4,char:p.char,phase:'impact',c:u.col});glowP(e.x,e.y-30,u.col,8,190,.5,4);const hp=e.fleshSplit&&G.flesh?G.flesh.one.fleshTotal:e.hp;hitEnemy(e,ultDmgFor(e,p,lb)*all,a,260,true);const after=e.fleshSplit&&G.flesh?G.flesh.one.fleshTotal:e.hp;if(G.link&&G.link.ids.includes(p.id)&&!e.dead&&!e.fleshDown)G.link.hits.push({e,p,base:Math.max(0,hp-after)/(1+lb),bonus:lb})}
  for(let i=0;i<all;i++)for(const c of (G.props||[]).slice())if(c.kind==='scrapPart'&&!c.done&&dist(c,p)<ULT_RADIUS&&!(fan&&out(c)))scrapPartHit(c,p);bellBlast(p.x,p.y,Math.sqrt(ULT_RADIUS**2-(p.fz||0)**2),p);
}
/* ---------- Linked ultimates ---------- */
const LINK_WINDOW=3;
const LINK_TIERS=[[4,1,'Full Party'],[3,.7,'Trio'],[2,.4,'Duo']];
function linkTier(n){let t=null;for(const c of LINK_TIERS)if(n>=c[0]&&(!t||c[0]>t[0]))t=c;return t}
const linkBonus=p=>{const L=G.link;return L&&L.t>0&&L.ids.indexOf(p.id)>=0?L.dmg:0};
function linkClearFire(){G.shots=G.shots.filter(s=>s.from!=='e');G.hazards=(G.hazards||[]).filter(h=>h.from!=='e')}
function linkEffect(L,t){
  /* Credit earlier hits when another player joins after they landed. */
  const me=G.p,shown=new Set();for(const h of L.hits){if(h.e.dead||h.e.fleshDown||h.e.scrapDown||h.bonus>=t[1]||bossWarded(h.e))continue;G.p=h.p;const dmg=h.base*(t[1]-h.bonus);h.bonus=t[1];h.e.hp-=dmg;if(!shown.has(h.e)){text(h.e.x,h.e.y-125,'LINK BONUS','#8fe6ff',true);shown.add(h.e)}threatAdd(h.e,h.p.id||0,100*dmg/Math.max(1,h.e.maxHp));bossPhaseCheck(h.e);if(h.e.hp<=0)killEnemy(h.e)}G.p=me;
  if(L.ids.length>=2){for(const q of G.players)if(L.ids.includes(q.id))achievementUnlock(q,'link');linkClearFire()}
  if(L.ids.length>=3)for(const q of G.players)q.inv=Math.max(q.inv,ULT_LEN);
  if(L.ids.length>=4){for(const q of G.players)if(!(q.deadT>0||q.respawnT>0))q.hp=q.s.maxHp;
    if(G.boss&&!G.boss.dead&&(G.boss.staggerT||0)<=0){if((G.boss.kit||G.stage)===7&&(G.boss.phase||0)>=2)bossGuard(G.boss,BOSS_GUARD_GAIN.special);else{if(G.boss.act==='final')finEnd(G.boss,true);G.boss.staggerT=BOSS_STAGGER;G.boss.guard=0}}}
  for(const q of G.players)if(L.ids.indexOf(q.id)>=0)text(q.x,q.y-118,t[2].toUpperCase()+' LINK · +'+Math.round(t[1]*100)+'%','#8fe6ff',true);
  sfx('link_'+t[2].toLowerCase().replace(' ','_'));
}
function openLink(p){if(G.pvp)return;
  const L=G.link;
  if(L&&L.t>0){
    if(L.ids.indexOf(p.id)>=0)return;
    L.ids.push(p.id);L.t=LINK_WINDOW;
    const t=linkTier(L.ids.length);
    if(t&&t[1]>L.dmg){L.dmg=t[1];L.name=t[2];linkEffect(L,t)}
    return
  }
  G.link={t:LINK_WINDOW,ids:[p.id],dmg:0,name:'',hits:[]};sfx('link_open');
  for(const q of G.players)if(q.id!==p.id)text(q.x,q.y-118,'LINK NOW!','#8fe6ff',true);
}
function tickLink(dt){const L=G.link;if(!L)return;L.t-=dt;if(L.t<=0)G.link=null}
const gymCost=r=>Math.round(40*Math.pow(1.3,r));
const shopCost=s=>Math.round(s.base*(1+(G.stage-1)*.35)*dn().shop);
const guardArmor=p=>(8+p.stats.grd*10+p.lvl*1.4)*(p.weapon==='shield'?1.6:1)*p.s.guardMul;
/* On the ladder forward is up and back is down, whatever way the camera looks. A back key held since before the climb doesn't count
   until it is let go (climbHold), or somebody who backed up to the ladder would climb straight down again. */
let climbHold=false;
function moveVec(){if(G&&G.p&&G.p.cl){if(joy.on)return{x:0,y:clamp(joy.dy*Math.cos(moveRot)-joy.dx*Math.sin(moveRot),-1,1)};const dn=keys.has('KeyS')||keys.has('ArrowDown');if(!dn)climbHold=false;return{x:0,y:(dn&&!climbHold?1:0)-(keys.has('KeyW')||keys.has('ArrowUp')?1:0)}}
  {const q=typeof cineVec==='function'&&cineVec();if(q)return q}/* the cinematic view: the way the hero faces (views.js) */
  let x=0,y=0;if(keys.has('KeyA')||keys.has('ArrowLeft'))x--;if(keys.has('KeyD')||keys.has('ArrowRight'))x++;if(keys.has('KeyW')||keys.has('ArrowUp'))y--;if(keys.has('KeyS')||keys.has('ArrowDown'))y++;if(moveRot&&(x||y)){const c=Math.cos(moveRot),s=Math.sin(moveRot),nx=x*c-y*s;y=x*s+y*c;x=nx}if(joy.on){x=joy.dx;y=joy.dy}const m=Math.hypot(x,y);if(m>1){x/=m;y/=m}return{x,y}}
/* The dodge (owner request 2026-12-02): a burst that starts fast and eases out, instead of a slow even slide.
   t: seconds, v: starting speed, fall: how much of that speed is gone at the end. net.js predicts with the same numbers. */
const DASH={t:.24,v:1060,fall:.82};
const dashSpeed=left=>DASH.v*(1-DASH.fall*clamp(1-left/DASH.t,0,1));
function doDash(){const p=G.p;if(p.rideWith){hopOut(p);return}if(p.cl||p.dive||treeOn(p)||p.cd.dash>0||p.stunT>0||p.grabT>0||p.webT>0||perkOn(p,'LaneSpring'))return;const v=moveVec(),a=(v.x||v.y)?Math.atan2(v.y,v.x):p.face;p.cd.dash=p.s.dashCd*cdMulOf(p);p.stam=Math.max(0,(p.stam===undefined?stamMax(p):p.stam)-STAMINA.dodge);p.stamRest=0;p.dashT=DASH.t;p.dashX=Math.cos(a);p.dashY=Math.sin(a);p.inv=Math.max(p.inv,.32+Math.min(3,(p.runBoons||{}).wide||0)*.12);sfx('dash')}
function usePotion(){const p=G.p;if(p.cd.potion>0||p.potions<=0||p.hp>=p.s.maxHp)return;p.potions--;p.cd.potion=1;p.pickT=.4;p.healFx=.8;const h=Math.min(p.s.maxHp-p.hp,p.s.maxHp*.45);p.hp+=h;threatHeal(p,h);text(p.x,p.y-72,'+'+Math.round(h),'#86dccb',true);burst(p.x,p.y-20,'#86dccb',16);sfx('pull');dirty()}
function useFast(){const p=G.p;if(p.fast<=0||p.fastT>0)return;p.fast--;p.fastT=20;p.pickT=.4;p.pillT=.8;p.pillC='111,180,255';text(p.x,p.y-72,'Fast Pill','#6fb4ff',true);sfx('loot');dirty()}
function useMagic(){const p=G.p;if(p.magic<=0||p.magicT>0)return;p.magic--;p.magicT=20;p.pickT=.4;p.pillT=.8;p.pillC='200,140,255';text(p.x,p.y-72,'Magic Pill','#c88cff',true);sfx('loot');dirty()}
/* ---------- Treasure chests (owner request 2026-12-07) ----------
   Ten chests wait on every stage map, five more for each other player in the party. Half are tucked into corners, dead
   ends and alleys behind buildings, where the four rarer loots are twice as likely; the rest stand in plain sight on open
   ground and roads. A chest's look shows what is inside: wood and iron (common), silver (uncommon), gold (rare), gold with
   a purple gem (treasure). Walk into a chest to open it; whoever opens it gets what is inside.
   Chances in plain sight: Copper Pouch 24%, Vitality Draught 20%, Swift Boots Charm 15%, Merchant's Stash 12%, Iron Skin
   Tonic 10%, Vampiric Fang 8%, Berserker's Ember 6%, Tome of Novice 3.5%, Royal Treasury 1.5%. The owner's table gave the
   loots and effects and asked for our own chances, so these keep the table's order: the rarer the loot, the more it does.
   Secret stash: a chest in plain sight has a 1 in 30 chance to be a shining secret stash, a hidden one (the lucky find) 1 in
   20, at any party size (owner request 2026-12-10; 1 in 100 before), holding the Arma pesada
   incendiaria especial. Only one such gun exists at a time: no secret stash rolls while the gun, or an unopened secret
   stash, is in the world. */
const CHEST={base:10,per:5,gap:240,safe:300,gate:220,reach:22,secret:1/30,secretHid:1/20,stay:8,hideK:2,hideShare:.5};
const LOOTBOX=[
 {id:'copper',n:'Copper Pouch',w:24,tier:0,gold:50,d:'+50 gold'},
 {id:'vital',n:'Vitality Draught',w:20,tier:0,heal:.35,d:'35% life back, minor ailments gone'},
 {id:'boots',n:'Swift Boots Charm',w:15,tier:1,buff:'bootsT',t:30,d:'20% faster for 30 s'},
 {id:'stash',n:"Merchant's Stash",w:12,tier:1,gold:250,d:'+250 gold'},
 {id:'iron',n:'Iron Skin Tonic',w:10,tier:2,buff:'ironT',t:30,d:'25% less damage taken for 30 s'},
 {id:'fang',n:'Vampiric Fang',w:8,tier:2,buff:'fangT',t:25,d:'hits heal 10% of their damage for 25 s'},
 {id:'ember',n:"Berserker's Ember",w:6,tier:2,buff:'emberT',t:20,d:'critical hits deal 30% more for 20 s'},
 {id:'tome',n:'Tome of Novice',w:3.5,tier:3,sp:1,d:'+1 skill point'},
 {id:'royal',n:'Royal Treasury',w:1.5,tier:3,gold:1000,d:'+1,000 gold'}];
const LOOT_BUFF={boots:.2,iron:.25,fang:.1,ember:.3},LOOT_BUFFS=['bootsT','ironT','fangT','emberT'],MINOR_ILLS=['blindT','webT','toxin','toxicLoad','rust'],LOOT_COL=['#d8b070','#9fd0ff','#ffd860','#e8a0ff','#ff6a3a'];
const lootOf=id=>LOOTBOX.find(x=>x.id===id);
function lootRoll(hidden){const k=x=>x.w*(hidden&&x.tier>=2?CHEST.hideK:1);let r=Math.random()*LOOTBOX.reduce((s,x)=>s+k(x),0);for(const x of LOOTBOX){r-=k(x);if(r<0)return x}return LOOTBOX[0]}
const gunInWorld=()=>G.loot.some(l=>l.kind==='hgun'||(l.kind==='chest'&&l.secret&&!l.o))||G.players.some(q=>q.hg>0);
const stashRoll=hid=>!gunInWorld()&&Math.random()<(hid?CHEST.secretHid:CHEST.secret);
const chestPlayers=()=>Math.max(1,Math.min(4,G.players.filter(q=>!q.ai&&!q.summon).length));
/* walls around a cell: none is open ground; four or more is a corner, a dead end or an alley */
function wallsNear(tx,ty){let n=0;for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++)if((dx||dy)&&wall(tx+dx,ty+dy))n++;return n}
function chestSpots(n){const W=G.w,hide=[],open=[],out=[];
  for(let i=0;i<3000;i++){const c=pick(W.open),tx=c%MW,ty=c/MW|0,x=(tx+.5)*T,y=(ty+.5)*T,o={x,y};if((W.ground&&W.ground[c]===3)||blocked(x,y,16)||hardIn(x,y,16)||dist(o,G.safe)<CHEST.safe||(G.gate&&dist(o,G.gate)<CHEST.gate))continue;const wn=wallsNear(tx,ty);if(wn>=4){o.hidden=1;hide.push(o)}else if(!wn)open.push(o)}
  const taken=o=>out.some(q=>dist(q,o)<CHEST.gap)||G.loot.some(l=>l.kind==='chest'&&dist(l,o)<CHEST.gap),take=(list,max)=>{for(const o of list){if(out.length>=max)break;if(!taken(o))out.push(o)}};
  take(hide,Math.round(n*CHEST.hideShare));take(open,n);take(hide,n);return out}
function chestSpawn(n){if(G.story||G.swarm||G.demo||!G.w||!G.w.open)return 0;let k=0;
  for(const s of chestSpots(n)){const secret=stashRoll(s.hidden),L=lootRoll(s.hidden);
    G.loot.push({kind:'chest',x:+s.x.toFixed(1),y:+s.y.toFixed(1),t:0,tier:secret?4:L.tier,secret:secret?1:0,hid:s.hidden?1:0,f:+(Math.PI/2+rnd(-.35,.35)).toFixed(2),in:secret?'gun':L.id});k++}
  return k}
/* a chest opens when a player (not a summon or a helper bot) walks into it, and stays open for a few seconds */
function chestStep(l){if(l.o)return;for(const q of G.players){if(q.ai||q.summon||q.deadT>0||q.respawnT>0)continue;if(dist(l,q)<CHEST.reach+(q.r||13)){chestOpen(l,q);return}}}
function chestOpen(l,p){G.p=SNDP=p;const got=l.in||'copper';delete l.in;l.o=1;l.ot=+G.t.toFixed(2);l.got=got;p.pickT=.45;
  G.fx.push({k:'chestPop',x:l.x,y:l.y,t:1.4,m:1.4,tier:l.tier,got});
  if(l.secret){const s=freeSpot(l.x,l.y+30,10)||{x:l.x,y:l.y+30};G.loot.push({kind:'hgun',x:+s.x.toFixed(1),y:+s.y.toFixed(1),t:0,ammo:HELLGUN.ammo});sfx('stash');
    G.banner={t:3.6,a:'Secret stash',b:HELLGUN.n+' lies on the ground. Press E or Use to take it.'};text(l.x,l.y-70,'Secret stash','#ff6a3a',true);addLog((p.pname||p.char)+' opened a secret stash: '+HELLGUN.n+'.');dirty();return}
  const L=lootOf(got)||LOOTBOX[0];sfx(L.tier>=2?'chest_rare':'chest');lootGive(p,L);dirty()}
function lootGive(p,L){if(L.gold)p.gold+=L.gold;
  if(L.heal){const h=Math.min(p.s.maxHp-p.hp,p.s.maxHp*L.heal);p.hp+=h;threatHeal(p,h);p.healFx=.8;for(const k of MINOR_ILLS)if(p[k]>0)p[k]=0;p.toxinTick=0}
  if(L.buff)p[L.buff]=L.t;if(L.sp)p.sp=(p.sp||0)+L.sp;
  text(p.x,p.y-88,L.n,LOOT_COL[L.tier],true);text(p.x,p.y-68,L.d,'#f2ecd8');addLog(L.n+': '+L.d+'.');if(L.gold||L.sp)writeSave()}
function lootTick(p,dt){for(const k of LOOT_BUFFS)if(p[k]>0)p[k]=Math.max(0,p[k]-dt);if(p.hgFireT>0)p.hgFireT=Math.max(0,p.hgFireT-dt)}
/* ---------- Arma pesada incendiaria especial (the secret stash's gun, owner request 2026-12-07) ----------
   A medieval hand-cranked volley gun of dark iron, oak and brass in a dark red flaming aura. It lies on the ground turning
   and pulsing until a player takes it with the use key (E, or Use on touch); the same key drops it. It is held and fired
   like any gun. Hold attack to fire continuously: 10 rounds a second, a flat 5 more a second than a standard gun's 5 (the
   owner's "+5 attacks per second"; other haste does not change it), with slight spread and a slight shake of the shooter's
   screen. 10,000 rounds that never refill; every round sets its target burning for 3 s and throws embers. At 0 rounds the
   gun crumbles to ash for good and a new secret stash can roll again. A player who drops it, falls or leaves leaves it on
   the ground with the rounds it has left. It is never saved: a run that ends with it in hand keeps the weapon held before. */
const HELLGUN={id:'hellfire',n:'Arma pesada incendiaria especial',ammo:10000,cd:.1,spread:.06,sp:760,life:.85,reach:30,kb:20,shake:.9,burn:{t:3,tick:.4,k:.3}};
const hellOn=p=>!!p&&p.hg>0&&p.weapon===HELLGUN.id,gunNear=p=>p.fz>0?undefined:G.loot.find(l=>l.kind==='hgun'&&dist(l,p)<HELLGUN.reach+(p.r||13));
const commas=n=>String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g,',');
/* ---- The watcher's bow (owner request 2026-12-22) ----
   On about half the visits to a stage a bow and its arrows lie on top of the watchtower, and nothing says whether they do. The gun's key (E)
   takes it and puts it down again, up there or anywhere. An arrow does your own ordinary hit plus `plus`, and each full second the string
   is held adds `per`. It is drawn by holding the attack and let fly by letting go; zoom and slow motion work as with any bow.
   p.wb: holding it; the weapon in the hand is the ordinary 'bow', and wbPrev is what was there before. The arrows never run out. */
const WBOW={n:"Watcher's bow",chance:.5,plus:2,per:1,reach:18,cd:.35,sp:640,far:1180,life:1.3};
const bowOn=p=>!!p&&!!p.wb&&p.weapon==='bow',bowNear=p=>!p||p.cl||airborne(p)?undefined:G.loot.find(l=>l.kind==='tbow'&&!(l.fz>0)===!(p.fz>0)&&dist(l,p)<WBOW.reach+(p.r||13));
/* the two things on the ground that E takes, and the two it puts down */
const armOn=p=>hellOn(p)||bowOn(p),armNear=p=>gunNear(p)||bowNear(p);
function bowPlace(){const L=towers();if(!L.length||G.relax||G.story||G.players.some(q=>q.wb)||!(Math.random()<WBOW.chance))return;/* on top of either tower */const w=L[Math.random()*L.length|0];G.loot.push({kind:'tbow',x:w.x,y:w.y-16,fz:WATCH.h,t:0})}
function bowTake(p,l){G.loot.splice(G.loot.indexOf(l),1);p.wb=1;p.hol=p.holT=p.holQ=0;p.wbPrev=p.weapon;p.weapon='bow';p.chg=p.chgTier=p.holdT=p.atkBuf=0;text(p.x,p.y-80,WBOW.n,'#ffe9a0');sfx('loot');dirty()}
function bowDrop(p,quiet){p.wb=0;p.chg=p.chgTier=p.holdT=0;p.weapon=p.weapons.includes(p.wbPrev)?p.wbPrev:'fists';p.wbPrev=undefined;const up=p.fz>=WATCH.h,s=up?{x:p.x,y:p.y}:freeSpot(p.x,p.y+6,10);
  G.loot.push(Object.assign({kind:'tbow',x:+s.x.toFixed(1),y:+s.y.toFixed(1),t:0},up?{fz:WATCH.h}:{}));if(!quiet)sfx('stow');dirty()}
const bowDmg=(p,t)=>basicHit(p)+WBOW.plus+WBOW.per*Math.floor(t);
function bowHold(p,held,dt){if(held){if(!p.holdT&&p.cd.slash>0)return;const a=Math.floor(p.holdT||0);p.holdT=(p.holdT||0)+dt;p.chg=clamp(p.holdT,.02,1);const b=Math.floor(p.holdT);if(b>a)text(p.x,p.y-78,'+'+(WBOW.plus+WBOW.per*b),'#ffe9a0');return}
  const t=p.holdT||0;p.holdT=p.chg=p.chgTier=0;if(t>0)bowLoose(p,t)}
function bowLoose(p,t){if(p.cd.slash>0)return;p.cd.slash=WBOW.cd*cdMulOf(p);p.atkT=p.atkDur=.28;p.atkL=.08;const a=p.face,fx=Math.cos(a),fy=Math.sin(a),long=t>=1,sp=long?WBOW.far:WBOW.sp;
  G.shots.push({x:p.x+fx*24,y:p.y-24+fy*24,vx:fx*sp,vy:fy*sp,r:5,from:'p',life:long?1.95:WBOW.life,hs:p.char,dmg:bowDmg(p,t),flat:1,small:true,kb:140,fx:'arrow',col:'255,226,150',a,long:long?1:undefined,big:long?1:undefined});
  cue(p,long?'release':'attack','shot');muzzle(p.x+fx*30,p.y-24+fy*30,a,'arrow')}
function gunUse(){const p=G.p;if(!p||p.deadT>0||p.respawnT>0||p.summon||p.ai||p.cl)return false;if(bowOn(p)){bowDrop(p);return true}{const b=hellOn(p)||airborne(p)?null:bowNear(p);if(b){bowTake(p,b);return true}}if(hellOn(p)){gunDrop(p,true);return true}
  const l=gunNear(p);if(!l||riding(p)||wolfForm(p))return false;G.loot.splice(G.loot.indexOf(l),1);
  p.hg=Math.max(1,Math.min(HELLGUN.ammo,l.ammo|0));p.hgPrev=p.weapon;p.weapon=HELLGUN.id;p.hgCd=0;p.chg=0;p.chgTier=0;p.holdT=0;p.atkBuf=0;
  text(p.x,p.y-88,HELLGUN.n,'#ff6a3a',true);text(p.x,p.y-68,commas(p.hg)+' rounds','#ffb080');addLog((p.pname||p.char)+' took the '+HELLGUN.n+' ('+commas(p.hg)+' rounds).');sfx('hgpick');dirty();return true}
function gunDrop(p,keep){const left=p.hg|0;p.hg=0;p.hgCd=0;p.hgFireT=0;if(p.weapon===HELLGUN.id)p.weapon=p.weapons.includes(p.hgPrev)&&p.hgPrev!==HELLGUN.id?p.hgPrev:'fists';p.hgPrev=undefined;
  if(keep&&left>0){const a=p.face||0,s=freeSpot(p.x+Math.cos(a)*18,p.y+Math.sin(a)*18,10)||{x:p.x,y:p.y};G.loot.push({kind:'hgun',x:+s.x.toFixed(1),y:+s.y.toFixed(1),t:0,ammo:left});text(p.x,p.y-72,'Gun dropped','#ffb080');sfx('hgdrop')}dirty()}
function gunSpent(p){gunDrop(p,false);text(p.x,p.y-88,'The gun is spent','#ff6a3a',true);addLog(HELLGUN.n+' is out of rounds and crumbles to ash.');G.fx.push({k:'hgAsh',x:+p.x.toFixed(1),y:+p.y.toFixed(1),t:1.2,m:1.2});sfx('hgout')}
/* the shooter's own screen gives a slight kick per round (the server sends it to the shooter only) */
function gunKick(v){if(!reduced&&G.p&&!G.p.ai)G.shake=Math.max(G.shake||0,v)}
function hellShot(p){const H=HELLGUN;if(!hellOn(p))return;p.hg--;const W=WEAPONS[H.id],a=p.face+rnd(-H.spread,H.spread),fx=Math.cos(p.face),fy=Math.sin(p.face),sp=H.sp*rnd(.95,1.05);
  G.shots.push({x:p.x+fx*30,y:p.y-24+fy*30,vx:Math.cos(a)*sp,vy:Math.sin(a)*sp,r:5,from:'p',life:H.life,hs:p.char,dmg:weaponDamage(H.id)*dmgMul()*(W.tap||1),small:true,hell:1,kb:H.kb,fx:'hellfire',col:'255,96,24',a});
  p.atkT=Math.min(.3,H.cd*1.6);p.atkDur=p.atkT;p.hgFireT=.14;muzzle(p.x+fx*34,p.y-24+fy*34,p.face,'hellfire');cue(p,'attack','hgfire');gunKick(H.shake);if(p.hg<=0)gunSpent(p)}
/* hold to fire: a round every HELLGUN.cd seconds while the attack is held, no charge */
function hellHold(p,held,dt){p.chg=0;p.chgTier=0;p.hgCd=(p.hgCd||0)-dt;if(!held){p.holdT=0;if(p.hgCd<0)p.hgCd=0;return}p.holdT=(p.holdT||0)+dt;
  for(let n=0;n<4&&p.hgCd<=0&&hellOn(p);n++){hellShot(p);p.hgCd+=HELLGUN.cd}if(p.hgCd<-HELLGUN.cd)p.hgCd=0}
/* each round sets its target burning (a fresh round restarts the 3 s and keeps the stronger burn) and throws embers */
let HELL_HIT='';
function hellIgnite(e,s,p){if(!foeAlive(e))return;const B=HELLGUN.burn;if(!(e.hbT>0))e.hbD=0;e.hbT=B.t;e.hbBy=p.id||1;e.hbD=+Math.max(e.hbD||0,s.dmg*B.k).toFixed(2);
  G.fx.push({k:'hgHit',x:+s.x.toFixed(1),y:+s.y.toFixed(1),a:+Math.atan2(s.vy,s.vx).toFixed(2),t:.45,m:.45,b:e.kind==='boss'?1:0})}
function hellBurn(e,dt){if(!(e.hbT>0))return;if(!foeAlive(e)){e.hbT=0;return}e.hbT=Math.max(0,e.hbT-dt);e.hbTk=(e.hbTk||0)-dt;if(e.hbTk>0)return;e.hbTk=HELLGUN.burn.tick;
  const q=G.players.find(q=>(q.id||1)===e.hbBy);if(!q)return;const keep=G.p;G.p=q;HELL_HIT='burn';BLAZE_TICK=true;try{hitEnemy(e,e.hbD,0,0,false)}finally{BLAZE_TICK=false;HELL_HIT='';G.p=keep}}
function pickup(l){
  const p=G.p;p.pickT=.45;
  if(l.kind==='food'){eatFood(p,l);return}
  if(l.kind==='gold'){p.gold+=l.amt;text(l.x,l.y-10,'+'+l.amt+' gold','#e8c95c');sfx('loot');dirty();return}
  if(l.kind==='weapon'){const W=WEAPONS[l.w];if(p.weapons.includes(l.w)){const g=1+G.stage;p.gold+=g;text(l.x,l.y-10,'+'+g+' gold','#e8c95c');sfx('loot');dirty();return}p.weapons.push(l.w);text(l.x,l.y-14,'New weapon: '+W.n,'#f0c23c',true);addLog('New weapon: <b>'+esc(W.n)+'</b>. Press Tab to change.');sfx('level');dirty();writeSave();return}
  if(l.kind!=='item'){const nm=(SHOP.find(s=>s.id===l.kind)||{n:'Potion'}).n;p[l.kind]=Math.min(9,p[l.kind]+1);text(l.x,l.y-10,nm,'#86dccb');sfx('loot');dirty();return}
  const it=l.item,cur=p.gear[it.slot];sfx('loot');
  if(!cur){p.gear[it.slot]=it;recalc();addLog('<span class="r'+it.rar+'">'+esc(it.name)+'</span> worn.')}else{stash(it);addLog('<span class="r'+it.rar+'">'+esc(it.name)+'</span> added to bag.')}
  text(l.x,l.y-14,it.name,RAR[it.rar].c);dirty();
}
function stash(it){const p=G.p;p.bag.unshift(it);if(p.bag.length>12){const w=p.bag.reduce((a,b)=>b.score<a.score?b:a);p.bag.splice(p.bag.indexOf(w),1);const g=salvage(w);p.gold+=g;addLog('Bag full. Sold '+esc(w.name)+' for '+g+' gold.')}}
function stageCleared(){const n=G.stage;for(const p of G.players){if(n>=p.maxStage)p.maxStage=Math.min(10,n+1);p.beaten=Math.max(p.beaten,n);if(G.mp&&partySize()>1)achievementUnlock(p,'partyBoss');achievementCheck(p)}G.clearPending=1.6;writeSave()}

/* ---------- Update ---------- */
function nearestEnemy(){let b=null,bd=380;for(const e of G.enemies){if(e.dead||e.fleshDown||e.scrapDown||concealed(e,G.p))continue;const d=dist(e,G.p);if(d<bd&&los(e,G.p)){bd=d;b=e}}for(const c of G.props||[]){if((c.kind||c.k)!=='scrapPart'||c.done||c.d)continue;const d=dist(c,G.p);if(d<bd&&los(c,G.p)){bd=d;b=c}}if(!b)for(const c of G.props||[]){if((c.kind||c.k)!=='bell'||c.done||c.d)continue;const d=dist(c,G.p);if(d<bd&&los(c,G.p)){bd=d;b=c}}return b}
/* ---------- Third-person play (owner request 2026-12-12: "this fix apply to pov") ----------
   p.pov is on while a player looks through the third-person camera. The browser sets it each frame (aimStep in ui.js); online it is a
   flag of the input (pv). Everything here works only for such a player: every other view, AI teammates and the balance bot play
   by the rules they had.
   Jump (Space): a real arc, v up and g down (about 42 units high, 0.65 s). You steer it, it crosses water borders (into a pool, off a
   bridge) and bodies, and what lies on the ground or flies at your ankles passes under you above clear. Walls still stop you.
   You can attack on the way; a melee blow in the air ends in a small slam where you land (a bigger one for the third click).
   Three clicks (melee): the attack as it was, then another limb, then the strong one: more damage, reach and push, and it throws small
   enemies up. A pause of win seconds starts over. Shooters and casters get the three moves too, at the same damage.
   A blow lands when the limb or weapon gets there, not at the click: land is the part of the move (atk, seconds) before that, and
   p.blow waits for it (blowStep). The drawing reads the same number (p.atkL), so what you see is what hits.
   Reach: melee reaches a quarter further, hits a little harder and steps in (step) to an enemy just out of reach.
   Shots: each flies a real curve from the hand to what the crosshair is on (povZ), so an arrow drops and a flask is lobbed; it can pass
   over someone's head and it stops where it meets the ground. Tapped shots fly further and hit harder; held ones are single long shots
   (LONG). From far.from on, distance adds up to half again. */
/* crouch (Phase 16, 2026-12-20): the knees bend for this long before you leave the ground; landSlow: how fast you walk while the landing
   (land) settles */
const JUMP={v:255,g:780,air:1.05,land:.16,crouch:.07,landSlow:.6,stam:4,wet:.86,clear:20,slam:{r:[62,92],mul:[.35,.85],kb:[150,280]}};
const COMBO3={win:.7,toss:.45,dmg:[1,1.1,1.75],reach:[1,1.04,1.16],arc:[1,1.1,1.4],kb:[1,1.3,2.4],rest:[1,1,1.5],atk:[.34,.4,.64],land:{m:[.34,.36,.42],r:[0,.26,.3]},stop:.03};
const POVK={reach:1.25,dmg:1.15,air:1.1,step:34,stepV:330,hand:17,body:36,strong:50,
  shot:{dmg:1.25,gun:{v:1.35,life:1.26,aim:1180,hold:2300},spell:{v:1.2,life:1.4,aim:820,hold:1250},melee:560},far:{from:380,full:1200,max:.5,note:560}};
/* how high a shot's curve rises, as a share of the distance it is aimed at; at most 80 units */
const SHOT_ARC={arrow:.075,bullet:.012,pellet:.01,tracer:.012,plasma:.022,wind:.016,flask:.2,card:.045,skull:.09,orb:.05,arcane:.05,ember:.065,comet:.085};
/* held shots in third person: one long shot instead of a fan near you */
const LONG={
 pistol:{name:'LONG SHOT',n:1,spread:0,mul:3.6,sp:1500,life:1.6,fx:'bullet',r:6,kb:320,pierce:2,big:1},
 bow:{name:'POWER SHOT',n:1,spread:0,mul:3.4,sp:1180,life:1.95,fx:'arrow',r:6,kb:280,pierce:3,big:1},
 blaster:{name:'OVERCHARGE',n:1,spread:0,mul:3.2,sp:760,life:2.2,fx:'plasma',r:14,blast:95,big:1},
 wind:{name:'GALE LANCE',n:3,spread:.05,mul:1.25,sp:1050,life:1.9,fx:'wind',r:12,kb:260,pierce:3,big:1}};
/* Shots aimed up (owner request 2026-12-16): in third person, with the crosshair past the weapon's straight reach (over the horizon or
   above it), a shot or spell is thrown up and comes down by gravity, further the higher you aim and the longer you hold. Level or lower it
   flies a straight line. la: the launch angle above level, worked out by the browser from the crosshair (povLob in pov.js) and sent with the
   input; a0 the lowest, max the highest. far: how much further than the straight reach it gets at 45°. */
const LOB={a0:.12,k:1.5,max:.8,far:1.7};
/* where a shot thrown up at angle la from height z0 comes down, for a straight reach: the distance, and the height its curve rises (povZ) */
const lobPath=(reach,la,z0)=>{const a=clamp(la,LOB.a0,LOB.max),d=Math.round(reach*(1+(LOB.far-1)*Math.sin(Math.min(2*a,Math.PI))));return{d,arc:Math.round((d*Math.tan(a)+z0)/4*10)/10}};
const airborne=p=>!!p&&(p.lz>0||p.lv>0),povArm=p=>armOf(p);
/* how far the crosshair of this player's weapon reaches: further while a held shot is ready */
const povReach=p=>{const m=povArm(p),S=POVK.shot,K=wolfForm(p)||batForm(p)?null:m==='shoot'?S.gun:m==='spell'?S.spell:null;return!K?S.melee:p.chg>=CHARGE.min?K.hold:K.aim};
const foeTall=e=>(e.kind==='boss'?Math.max(48,(e.ah||110)*.42):e.mob==='strong'?POVK.strong:POVK.body)+(e.az>0?e.az:0);
function doJump(){const p=G.p;if(p&&p.cl&&p.fz>0&&!(p.deadT>0)){
    /* climbing up: a leap up the rungs (owner request 2026-12-22, b7), with a short rest before the next */if(moveVec().y<-.3){if(p.cj>-WATCH.rest||p.fz>=WATCH.h)return false;const st=p.stam===undefined?stamMax(p):p.stam;if(st<JUMP.stam)return false;p.stam=st-JUMP.stam;p.stamRest=0;p.cj=WATCH.leapT;sfx('jump');return true}
    /* else off the ladder, backwards */const w=twAt(p);leaveTop(p);p.lv=JUMP.v*.45;p.hop=DROP.hop;p.hopA=w?w.a:Math.PI/2;p.slam=0;sfx('jump');return true}
  if(!p||!(p.pov||p.fz>0)||p.cl||p.deadT>0||p.respawnT>0||p.rideWith||riding(p)||p.grabT>0||p.webT>0||p.stunT>0||p.beam||perkOn(p,'LaneSpring')||batForm(p)||p.dive||p.rw>0||airborne(p)||p.jcT>0||p.jumpT>0||p.landT>.06)return false;
  p.jcT=JUMP.crouch;p.slam=0;p.jumpP=0;p.stam=Math.max(0,(p.stam===undefined?stamMax(p):p.stam)-JUMP.stam);p.stamRest=0;return true}
/* Running up a hill and jumping carries you higher and farther (Z-354 step 4; owner: "higher and farther, both"). At most this much more than on flat ground, and
   more with the slope (all of it from steep on) and with the run: nothing at a walk, standing, across the slope or downhill. run: how many times one's own walking pace
   gives nothing and gives all. after: a run still counts this long once Shift is let go, because Shift and Space together dodge. Worked out once, as the feet leave the ground, from what the server and the browser both know; other things that make one faster add nothing.
   It opens no new ways: what stands in the way is measured against the height of today's jump (leapH) */
const LEAP={higher:.25,farther:.33,steep:.45,look:20,run:[1.1,1.65],after:.4};
function leapGain(p){if(p.fz>0||inZero(p)||wetAt(p.x,p.y)||!p.moving||p.moveA===undefined)return 0;const run=G.relax?p===G.p?Math.hypot(p.rvx||0,p.rvy||0)/RELAX.walk*1.1:0:Math.max(STAMINA.mul[runTier(p)],p.rnT>0?p.rnK:0),k=clamp((run-LEAP.run[0])/(LEAP.run[1]-LEAP.run[0]),0,1);if(!k)return 0;
  const c=Math.cos(p.moveA)*LEAP.look,s=Math.sin(p.moveA)*LEAP.look;return k*clamp((hillZ(p.x+c,p.y+s)-hillZ(p.x,p.y))/LEAP.look/LEAP.steep,0,1)}
/* how much faster one moves in the air: a higher jump lasts longer and goes farther by itself */
const leapAir=p=>p.lg>0?(1+p.lg*LEAP.farther)/Math.sqrt(1+p.lg*LEAP.higher):1,leapH=e=>(e.lz||0)/(1+(e.lg||0)*LEAP.higher);
/* the crouch is over: up you go */
function jumpOff(p){p.jcT=0;if(p.deadT>0||p.cl||p.grabT>0||p.rideWith||riding(p)||p.stunT>0||p.webT>0||batForm(p)||treeOn(p)||beesOn(p)||p.dive||p.rw>0)return;p.ovN=0;p.lg=leapGain(p);p.lz=.01;p.lv=JUMP.v*Math.sqrt(1+p.lg*LEAP.higher)*(inZero(p)?Math.sqrt(KITNUM['Gravity Mage'].zero.jump):1)*(!(p.fz>0)&&wetAt(p.x,p.y)?JUMP.wet:1);sfx('jump')}
/* one step of a jump; sim is false in the browser's own prediction, which must not deal damage */
function jumpStep(p,dt,sim=true){p.landT=Math.max(0,(p.landT||0)-dt);if(p.sprint&&p.moving){p.rnT=LEAP.after;p.rnK=STAMINA.mul[runTier(p)]}else if(p.rnT>0)p.rnT-=dt;if(p.jcT>0){p.jcT-=dt;if(p.jcT<=0)jumpOff(p);return}if(!airborne(p)){p.lg=0;return}if(p.grabT>0||p.rideWith||riding(p)||batForm(p)||p.dive){if(p.ovT>0)overOut(p);p.lz=p.lv=p.slam=p.pk=0;return}
  if(p.ovT>0){/* over low land: up to its height, and along it */overStep(p,dt);p.lz+=p.lv*dt-JUMP.g*dt*dt/2;p.lv-=JUMP.g*dt;if(p.lz<OVER.h){p.lz=Math.min(OVER.h,p.lz+Math.max(0,-p.lv)*dt+OVER.rise*dt);if(p.lv<0)p.lv=0}p.pk=Math.max(p.pk||0,p.lz);return}
  const w0=!G.relax&&!(p.fz>0)&&twAt(p);if(w0){/* coming down beside the tower: off its shaft (inside it you fall to its floor) */const x=p.x-w0.x,y=p.y-w0.y,d=Math.hypot(x,y),R=WATCH.r+(p.r||13);if(d<R&&d>(WATCH.r+WATCH.in)/2){const m=Math.min(R-d,DROP.push*dt),a=d>.5?Math.atan2(y,x):Math.PI/2;p.x+=Math.cos(a)*m;p.y+=Math.sin(a)*m}}
  if(p.hop>0){const ha=p.hopA===undefined?Math.PI/2:p.hopA;move(p,Math.cos(ha)*p.hop*dt,Math.sin(ha)*p.hop*dt);p.hop=Math.max(0,p.hop-DROP.drag*dt)}p.lz+=p.lv*dt-JUMP.g*dt*dt/2;p.lv-=JUMP.g*dt;p.pk=Math.max(p.pk||0,p.lz);if(p.lz>0||p.lv>0)return;const pk=p.pk;p.lz=p.lv=p.pk=p.hop=p.lg=0;p.landT=JUMP.land;const n=p.slam||0,wet=!(p.fz>0)&&wetAt(p.x,p.y);p.slam=0;if(!sim)return;sfx(wet?'splash':'land');if(!(p.fz>0))fallHurt(p,pk);if(!n||p.deadT>0||p.fz>0)return;
  const S=JUMP.slam,R=S.r[n-1];for(const e of G.enemies.slice()){if(!foeAlive(e)||dist(e,p)>R+(e.r||14))continue;hitEnemy(e,basicHit(p)*S.mul[n-1],Math.atan2(e.y-p.y,e.x-p.x),S.kb[n-1],n>1);if(n>1&&!e.dead)throwFoe(e,COMBO3.toss)}
  G.fx.push({k:'kit',p:'ring',x:p.x,y:p.y,r:R,t:.34,m:.34,c:wet?'#cfeaf6':'#c8b48a'});shake(n>1?4:2)}
/* which of the three clicks this attack is; also counts them, so the body can change hands */
function comboStep(p,cd){if(!p.pov){p.cs=0;return 0}p.cs=G.t-(p.csT===undefined?-9:p.csT)<COMBO3.win+cd?((p.cs||0)+1)%3:0;p.csT=G.t;p.cn=((p.cn||0)+1)%1000;return p.cs}
/* melee: an enemy just out of reach ahead is worth a step, taken before the blow lands */
function povStep(p,reach,arc){if(p.fz>0)return;let bd=reach+POVK.step+60,d1=0;for(const e of G.enemies){if(!foeAlive(e))continue;const d=dist(e,p)-(e.r||14);if(d<=reach*.8)return;if(d<bd&&d<=reach+POVK.step&&angGap(Math.atan2(e.y-p.y,e.x-p.x),p.face)<Math.min(arc,.9)){bd=d;d1=d-reach*.8+4}}
  if(d1>0){p.stepT=d1/POVK.stepV;p.stepA=p.face}}
/* a new shot of a third-person player: its speed, reach and damage, and the curve it flies (z0 from the hand, zt at the distance zd, arc) */
function povShot(p,s){const up=p.fz>0;if(up&&(s.lob||s.home)&&!s.z0)s.z0=Math.round(p.fz);if(s.lob||s.home||!(s.vx||s.vy))return;const m=povArm(p),lift=aimLift(p),tl=p.pov?1:2,K=m==='spell'||s.fx==='comet'?POVK.shot.spell:POVK.shot.gun,v0=Math.hypot(s.vx,s.vy);if(p.pov&&!s.long){s.vx*=K.v;s.vy*=K.v;s.life*=K.life;if(!s.flat)s.dmg*=POVK.shot.dmg}
  const dx=mouse.x-p.x,dy=mouse.y+lift-p.y,side=angGap(Math.atan2(s.vy,s.vx),p.face)>.7,d=side?POVK.shot.gun.aim:Math.max(40,Math.hypot(dx,dy));let t=null,bd=1e9;// side: a ring or a spread goes out level
  if(!side)for(const e of G.enemies){if(!foeAlive(e))continue;const q=Math.hypot(e.x-mouse.x,e.y-mouse.y-lift);if(q<(e.r||14)+24&&q<bd){bd=q;t=e}}
  const z0=(p.pov?POVK.hand:38)+(s.fx==='current'?STAFF.tip:0)+(p.lz||0)+(p.fz||0),sky=!t&&d>=(up?WATCH.see:povReach(p))-30;/* tl: the other views draw bodies twice as tall */if(tl>1)s.tl=tl;s.z=s.z0=Math.round(z0);/* measured from the muzzle: until 2026-12-13 from the feet, and a shot landed as far past the crosshair as the muzzle stands in front of you */const v1=Math.hypot(s.vx,s.vy)||1,o=((s.x-p.x)*s.vx+(s.y+22-p.y)*s.vy)/v1;s.zd=Math.round(Math.max(20,d-clamp(o,0,40)));const w=t||side?null:(G.fauna||[]).find(a=>a.st!==5&&Math.hypot(a.x-mouse.x,a.y-mouse.y-lift)<a.r+10);s.zt=Math.round(t?foeTall(t)*.55*tl:w?w.z+FAUNA.kinds[w.k].h*.5*tl:sky?z0:0);s.arc=p.pov?0:Math.round(Math.min(80,(SHOT_ARC[s.fx]||.02)*d)*10)/10;s.trav=0;s.hopT=0;
  if(p.pov&&sky&&!up&&p.la>0){const L=lobPath(Math.max(povReach(p),s.long?K.hold:0),p.la,z0);s.zd=L.d;s.zt=0;s.arc=L.arc;s.lb=1;s.life=Math.max(s.life,L.d*1.25/v1+.3)}}
/* how high such a shot is now: a parabola through its start and its aim, which goes on falling past it */
const povZ=s=>{const u=(s.trav||0)/s.zd;return s.z0+(s.zt-s.z0)*u+4*s.arc*u*(1-u)};
/* how much further a hit from here counts (0 to max), and what everyone sees of a long one */
const povFar=s=>POVK.far.max*clamp(((s.trav||0)-POVK.far.from)/(POVK.far.full-POVK.far.from),0,1);
function farHit(s,e){const p=G.p,a=Math.atan2(s.vy,s.vx);if((s.trav||0)<POVK.far.from)return;if(!e.dead){if(s.long)throwFoe(e,.3+povFar(s));stagger(e,a,140,!!s.long)}
  G.fx.push({k:'snipe',x:Math.round(e.x),y:Math.round(e.y),z:Math.round(povZ(s)),a:Math.round(a*100)/100,by:p.id||1,ko:e.dead?1:0,d:Math.round(s.trav),t:.5,m:.5});if(s.trav>=POVK.far.note)text(e.x,e.y-96,(e.dead?'Down at ':'')+Math.round(s.trav/40)+' m','#ffe9a0',true)}
/* ---- The watchtower's ladder (E) ----
   Standing by its foot or by the gap in the parapet, the key takes hold of the ladder. You climb by hand (owner request 2026-12-22; until
   then it went by itself): forward (v.y, whatever way the camera looks) goes up, back goes down, and with neither you hang on where you
   are. Shift hurries. Space while you climb up leaps some rungs; without going up it jumps off backwards, and the key again lets go: both mean
   a fall (DROP). The ladder is inside, on the wall across from the door, and comes up through a hatch. Only a Swarm wave brings you down
   by itself (clT below 0). */
const swarmOn=()=>!!(G.swarm&&!G.swarm.over&&!(G.swarm.breakT>0));
/* what the key does where this player stands: 1 up, -1 down, 0 nothing here */
function climbDir(p){const w=p&&!G.relax&&twAt(p);if(!w)return 0;if(p.cl)return -p.cl;const o=twSpot(w,-WATCH.foot),d=flat2(p,o);return p.fz>0?d<WATCH.gap?-1:0:d<WATCH.near?1:0}
/* why they can't start now ('' if they can) */
const climbWhy=p=>p.carry?'Your hands are full':riding(p)||p.rideWith?'Get off first':!(p.fz>0)&&swarmOn()?'Shut while a wave is on':p.stunT>0||perkOn(p,'LaneSpring')||p.grabT>0||p.webT>0||p.beam||p.ult||p.mv||p.abilCast||p.dashT>0||p.lungeT>0||p.burst||p.flurry||p.dive||airborne(p)||p.jumpT>0?'Not now':'';
/* what you can still do with your hands on the rungs */
const CLIMB_OK=new Set(['pin','climb','jump','unstuck','tp','potion','fast','magic','tonic','boon','shop','gym','upgrade','skill','quest','revive','next','stay','travel','retry']);
/* quiet: the browser's own guess online, which leaves the words to the server */
function doClimb(quiet){const p=G.p,d=climbDir(p);if(!d||p.deadT>0||p.respawnT>0||p.summon)return false;if(p.cl){/* let go, but not while stepping over the parapet */if(p.fz>=WATCH.h&&flat2(p,twSpot(twAt(p),-WATCH.foot))>1||p.clT<.2)return false;if(p.fz>0){leaveTop(p);p.lv=0}else p.cl=0;return true}if(!p.cl){const why=climbWhy(p);if(why){if(!quiet)text(p.x,p.y-80,why,'#ffd080',true);return false}}
  if(!quiet)sfx('land');p.cl=d;p.clT=0;p.cj=-9;p.stepT=p.holdT=p.chg=p.chgTier=p.atkBuf=p.atkQ=p.jumpP=0;p.blow=null;p.guard=false;return true}
/* One step of it: first the few steps to the ladder's foot (or out through the gap), then up or down, then in to the platform's middle.
   The browser runs it for its own player too, so it changes nothing but them. */
function climbStep(p,dt,v){const W=WATCH,w=twAt(p);if(!w){p.cl=p.fz=0;return}const foot=twSpot(w,-W.foot),k=sprintKey?W.run:1;p.clT=(p.clT||0)+dt;
  p.cj=Math.max(-9,(p.cj===undefined?-9:p.cj)-dt);const leap=p.cj>0,dir=p.clT<0?-1:leap||v.y<-.3?1:v.y>.3?-1:0;if(dir)p.cl=dir;
  const go=to=>{const dx=to.x-p.x,dy=to.y-p.y,d=Math.hypot(dx,dy),s=W.step*k*dt;p.moving=true;p.walk=(p.walk||0)+dt*9;if(d>1)p.moveA=Math.atan2(dy,dx);if(d<=s){p.x=to.x;p.y=to.y;return true}p.x+=dx/d*s;p.y+=dy/d*s;return false};
  p.moving=false;p.sprint=false;
  if(!(p.fz>0)){if(dir<0){if(p.clT>.3||p.clT<0)p.cl=0;return}if(!go(foot)||!dir)return}
  else if(p.fz>=W.h&&(p.cl>0||flat2(p,foot)>.5)){if(go(p.cl>0?w:foot)&&p.cl>0)p.cl=0;return}
  if(!dir){p.moving=false;return}p.fz=clamp((p.fz||0)+(leap?W.leap:(dir>0?W.up:-W.down)*k)*dt,0,W.h);if(!(p.fz>0))p.cl=0}
/* Whoever was taken elsewhere (a teleport, a blink, a fall) stands on the ground there, and a Swarm wave calls everybody down */
function watchFix(p,quiet){if(!(p.fz>0)&&!p.cl)return;const w=twAt(p);if(!w){p.fz=p.cl=0;return}const d=flat2(p,w),up=p.fz>0;
  if(p.deadT>0||p.respawnT>0||p.rideWith||riding(p)||p.grabT>0){p.fz=p.cl=0;if(up&&d<WATCH.r+24)watchFoot(p,w);return}
  if(d>(up?WATCH.r+5:110)){p.fz=p.cl=0;return}
  if(up&&swarmOn()&&!(p.clT<0)){p.cl=-1;p.clT=-9;if(!quiet)text(p.x,p.y-80,'A wave is coming','#ffd080',true)}}
/* Where the aim is measured from. The flat views aim at the picture, whose chest stands 22 above the feet; in third person (p.pov)
   the aim is a point on the ground, so it is measured from the feet. Until 2026-12-12 third person used 22 too, and every shot and blow
   went 22 units to the south of the crosshair. */
const aimLift=p=>p&&p.pov?0:22;
function updatePlayer(p,dt){
  G.p=p;applyInput(p);if(p.sit&&(p.deadT>0||p.respawnT>0))p.sit=0;watchFix(p);jumpStep(p,dt);if(p.respawnT>0){p.respawnT-=dt;p.moving=false;if(p.respawnT<=0)respawn(p);return}if(p.deadT>0){p.blow=null;p.inv=Math.max(0,p.inv-dt);p.deadT-=dt;if(p.deadT<=0){if(p.windDown){p.windDown=false;revive(p)}else bleedOut(p);return}const v=moveVec();move(p,v.x*p.s.speed*.25*dt,v.y*p.s.speed*.25*dt);p.moving=!!(v.x||v.y);if(p.moving){p.walk+=dt*5;p.moveA=Math.atan2(v.y,v.x)}return}
  updateRevive(p,dt);
  if(sleepStep(p,dt))return;
  const sat=sitStep(p,dt);
  p.weaponHealCd=Math.max(0,(p.weaponHealCd||0)-dt);p.teamCd=Math.max(0,(p.teamCd||0)-dt);p.breakReady=Math.max(0,(p.breakReady||0)-dt);p.tauntGuard=Math.max(0,(p.tauntGuard||0)-dt);if(p.mendT>0){const t=Math.min(dt,p.mendT);p.mendT-=t;const h=Math.min(p.s.maxHp-p.hp,p.mendRate*t),healer=G.players.find(q=>q.id===p.mendBy);p.hp+=h;if(healer)threatHeal(healer,h)}
  for(const k in p.cd)p.cd[k]=Math.max(0,p.cd[k]-dt*(k==='slash'&&p.gasT>0?KITNUM['Toxin Alchemist'].gas.slow:1));const fast=perkHaste(p);/* the Blitz Metronome: the blow, its swing and the wait after it go faster (perks.js) */if(fast>1){const x=dt*(fast-1);p.cd.slash=Math.max(0,p.cd.slash-x);p.atkT=Math.max(0,p.atkT-x);p.swing=Math.max(0,p.swing-x)}
  p.inv=Math.max(0,p.inv-dt);p.swing=Math.max(0,p.swing-dt);p.atkT=Math.max(0,p.atkT-dt);p.pickT=Math.max(0,p.pickT-dt);p.hitT=Math.max(0,p.hitT-dt);p.castT=Math.max(0,p.castT-dt);if(p.holT>0)p.holT=Math.max(0,p.holT-dt);p.guard=(mouse.right||touchHold.guard)&&p.dashT<=0&&!p.cl;if(p.guard)drawNow(p);
  if(p.fastT>0)p.fastT-=dt;if(p.magicT>0)p.magicT-=dt;lootTick(p,dt);
  p.mana=Math.min(p.s.maxMana,p.mana+p.s.regen*dt*chainBonus().mana);if(p.s.lifeRegen>0&&p.hp>0)p.hp=Math.min(p.s.maxHp,p.hp+p.s.lifeRegen*dt);if(auraHas(p,'medic'))p.hp=Math.min(p.s.maxHp,p.hp+p.s.maxHp*.006*dt);
  p.unstuckT=Math.max(0,(p.unstuckT||0)-dt);p.empT=Math.max(0,(p.empT||0)-dt);p.pounceCd=Math.max(0,(p.pounceCd||0)-dt);p.showerCd=Math.max(0,(p.showerCd||0)-dt);p.tpT=Math.max(0,(p.tpT||0)-dt);p.specT=Math.max(0,(p.specT||0)-dt);tickAbility(p,dt);p.healFx=Math.max(0,(p.healFx||0)-dt);p.pillT=Math.max(0,(p.pillT||0)-dt);updateMove(p,p.mv&&p.mv.id==='small'?dt*fast:dt);const v=sat?{x:0,y:0}:moveVec();p.sprint=!p.cl&&canSprint(p,v);staminaStep(p,dt);const drag=archKey(p.char)==='scout'&&p.reviveTarget?G.players.find(q=>q.id===p.reviveTarget&&q.deadT>0):null,ox=p.x,oy=p.y,sp=paceOf(p,p.guard,drag);p.timeBuffT=Math.max(0,(p.timeBuffT||0)-dt);p.moving=!!(v.x||v.y)&&!p.beam&&!perkOn(p,'LaneSpring')&&!perkOn(p,'FrostGlobe');
  if(p.stepT>0&&!p.cl&&!(p.dashT>0)&&!(p.lungeT>0)){const s=Math.min(dt,p.stepT);p.stepT-=dt;move(p,Math.cos(p.stepA)*POVK.stepV*s,Math.sin(p.stepA)*POVK.stepV*s)}
  if(p.cl||p.lungeT>0||p.dashT>0&&!(p.webT>0))p.gvx=p.gvy=0;// a climb, a lunge or a dodge starts and ends from standing
  if(p.cl)climbStep(p,dt,v);
  else if(p.lungeT>0)lungeStep(p,dt);
  else if(p.dashT>0&&!(p.webT>0)){const ds=dashSpeed(p.dashT)*Math.min(dt,p.dashT);p.dashT-=dt;move(p,p.dashX*ds,p.dashY*ds)}
  else{const g=paceStep(p,v.x*sp*(p.landT>0?JUMP.landSlow:1),v.y*sp*(p.landT>0?JUMP.landSlow:1),dt);walkStep(p,g.x*dt,g.y*dt,dt);if(p.moving){p.walk+=dt*11*STAMINA.walk*(p.sprint?SPRINT.stride*(1+.12*(runTier(p)-1)):1);p.moveA=Math.atan2(v.y,v.x)}}
  if(drag)move(drag,p.x-ox,p.y-oy);
  if(touchAuto()){const gz=G.boss&&G.boss.fin&&G.boss.fin.k==='gaze',n=gz?null:nearestEnemy();if(n)p.face=Math.atan2(n.y-p.y,n.x-p.x);else if(p.moving)p.face=Math.atan2(v.y,v.x);else if(gz)p.face=Math.atan2(p.y-G.boss.y,p.x-G.boss.x)}else p.face=Math.atan2(mouse.y-(p.y-aimLift(p)),mouse.x-p.x);ultFace(p);
  /* A click uses a readied ability; that click is spent and does not attack until the button is let go. */
  if(!mouse.left&&!(abilBuff(p,'strikes')&&touchHold.slash))p.clickLatch=0;else if(p.abil&&!keepsAttack(p)&&!p.clickLatch&&!p.cl){p.clickLatch=1;doUse()}
  /* Tap to attack; hold to charge, let go to fire. A beam keeps facing where it was fired. */
  const cd0=p.cd.slash,mv0=p.mv;chargeStep(p,!p.cl&&((mouse.left&&!p.clickLatch&&(!p.abil||keepsAttack(p)))||(touchHold.slash&&(!p.abil||keepsAttack(p)))),dt);if(p.burst)burstStep(p,dt);if(p.flurry)flurryStep(p,dt);if(p.goldDash>0)goldDashStep(p,dt);if(p.goldRel&&(p.goldRel.t-=dt)<=0)p.goldRel=null;
  if(fast>1&&(p.cd.slash>cd0+.01||p.mv&&p.mv!==mv0))cue(p,'perkswing',0,'BlitzMetronome');
  if(p.blow)blowStep(p,dt*fast);
  if(p.beam){p.face=p.beam.a;beamStep(p,dt)}if(perkOn(p,'PrismLens'))prismStep(p,dt);
  /* Toxin Alchemist passive, Toxic Aura: poison every enemy within reach once a second */
  if(p.char==='Toxin Alchemist'&&!(p.deadT>0)){p.auraT=(p.auraT||1)-dt;if(p.auraT<=0){p.auraT=1;for(const e of G.enemies.slice())if(foeAlive(e)&&dist(e,p)<TOXIC_AURA.r+e.r){hitEnemy(e,basicHit(p)*TOXIC_AURA.mul,Math.atan2(e.y-p.y,e.x-p.x),0,false);burst(e.x,e.y-20,'#8cf046',4,60)}}}
  tagOwned(p);
  /* Carry steps: walk over an item to lift it, walk into the drop zone to deliver it. */
  if(G.obj){const st=G.obj.steps[G.obj.i];
    if(st&&(st.kind==='carry'||st.kind==='generator')){const items=G.obj.items||[];
      if(!p.carry&&!p.mv&&!p.ult&&!p.dive){const c=items.find(c=>!c.done&&!c.by&&dist(p,c)<28);if(c){c.by=p.id||0;p.carry=c;text(p.x,p.y-70,'Carrying','#8fd6ff',true)}}
      if(p.carry){p.carry.x=p.x;p.carry.y=p.y;const d=G.obj.vents?G.obj.vents.find(v=>!v.done&&dist(p,v)<v.r):G.obj.drop&&dist(p,G.obj.drop)<G.obj.drop.r?G.obj.drop:null;if(d){if(G.obj.vents)d.done=true;p.carry.done=true;p.carry.by=0;p.carry=null;text(p.x,p.y-70,'Delivered','#8fd6ff',true);sfx('loot')}}
      if(p.carry&&p.carry.done)p.carry=null}}
  p.wl=p.wb?0:upgradeLevel(p,kitOf(p)?'signature':p.weapon);/* the level of what is in hand, which everybody sees */
  p.nearSafe=dist(p,G.safe)<70||havenInside(p)||bunkIn(p)||homeTower(p)&&!(p.fz>0);
  // (and on top of the watchtower, as when it stood in the castle)
  if((p.nearSafe||p.fz>=WATCH.h)&&!(G.swarm&&G.swarm.breakT<=0))p.hp=Math.min(p.s.maxHp,p.hp+p.s.maxHp*.08*dn().safeHeal*dt);
}
/* Shots and hazards remember who made them, so kills and leech go to the right player */
function tagOwned(p){if(p.fz>=WATCH.h)for(const s of G.shots)if(s.from==='p'&&(s.lob||s.home)&&!s.z0&&(s.pid||0)===(p.id||0))s.z0=p.fz;for(const s of G.shots)if(s.from==='p'&&s.pid===undefined){s.pid=p.id;if(p.char==='Pyromancer'&&p.bzk)s.bl=1;if(s.fx==='arrow'){if(p.bzk&&bzOf(p)&&bzOf(p).arrows){s.bz=1;s.col=BERSERK.col}else if(p.arrow&&p.arrow.t>0){s.ar=p.arrow.k;s.col=ARROWS[s.ar].col}}if((p.pov||p.fz>0)&&!s.zd)povShot(p,s)}for(const h of (G.hazards||[]))if(h.from!=='e'&&h.pid===undefined)h.pid=p.id}
/* one step of one shot: its flight, then walls, people, props, enemies or players in its way */
function shotStep(s,dt){GOLD_NOW=s.gold||null;SHOT_NOW=s.from==='p'?s:null;try{shotStep0(s,dt)}finally{GOLD_NOW=null;SHOT_NOW=null}}
function shotStep0(s,dt){s.life-=dt;if(holyStops(s,dt)||duelStops(s,dt)||gateCarry(s,dt))return;if(s.mir===1&&s.life<=0){mirrorBack(s);return}if(s.home===2&&s.from==='p'){soulStep(s,dt);return}
    if(s.from==='e'&&s.voidOrb){const t=G.players.find(q=>(q.id||1)===s.target&&!(q.deadT>0||q.respawnT>0));if(t){const cur=Math.atan2(s.vy,s.vx),want=Math.atan2(t.y-22-s.y,t.x-s.x),da=((want-cur+Math.PI)%TAU+TAU)%TAU-Math.PI,a=cur+clamp(da,-WEAVER.orbTurn*dt,WEAVER.orbTurn*dt);s.vx=Math.cos(a)*WEAVER.orbSpeed;s.vy=Math.sin(a)*WEAVER.orbSpeed;s.a=a}}
    if(s.from==='e'&&s.missile){const t=G.players.find(q=>(q.id||1)===s.target&&!(q.deadT>0||q.respawnT>0));if(t){const cur=Math.atan2(s.vy,s.vx),want=Math.atan2(t.y-22-s.y,t.x-s.x),da=((want-cur+Math.PI)%TAU+TAU)%TAU-Math.PI,a=cur+clamp(da,-CYBER.missileTurn*dt,CYBER.missileTurn*dt);s.vx=Math.cos(a)*CYBER.missileSpeed;s.vy=Math.sin(a)*CYBER.missileSpeed;s.a=a}}
    const nx=s.x+s.vx*dt,ny=s.y+s.vy*dt;if(s.from==='p')G.p=ownerOf(s);
    if(s.lob){s.x=nx;s.y=ny;trail(s,dt);return}
    // from the watchtower it passes over the castle and the hills while it is high enough (one that homes in comes down in under a second)
    if(s.z0>200&&!s.zd){s.upT=(s.upT||0)+dt;s.z=s.z0*Math.max(0,1-s.upT/.9)}const hi=s.z0>200||s.lb?s.z:0;// a shot thrown up goes over what it is higher than
    if(wall(nx/T|0,(ny+22)/T|0)&&!(hi>WATCH.hill)||s.zd&&!(hi>WATCH.wall)&&(castleWall(nx,ny+22,1)||!(hi>BUNK.h)&&bunkWall(nx,ny+22,1)||!s.lb&&hi<WATCH.hill&&towerWall(nx,ny+22,1))){s.life=0;if(s.from==='p')cue(G.p,'surf',0,surfAt(nx,ny+22),nx,ny);if(s.mir===1)mirrorBack(s);if(s.from==='p'&&!s.small)explode(s);else impact(s);return}
    s.x=nx;s.y=ny;trail(s,dt);let far=1;
    // third person: its height along the curve. Under the ground it has landed: a blast goes off there, a bullet kicks up dust or water
    if(s.zd){s.trav=(s.trav||0)+Math.hypot(s.vx,s.vy)*dt;s.z=povZ(s);far=s.flat?1:1+povFar(s);if(s.z<=0){s.life=0;G.fx.push({k:'shotland',x:Math.round(s.x),y:Math.round(s.y+23),c:s.col||'255,220,140',w:wetAt(s.x,s.y+23)?1:0,t:.4,m:.4});if(!s.small){s.dmg*=far;explode(s)}return}}
    if(s.from==='e'||s.from==='p'){for(const c of G.npcs){if(!c.dead&&!c.wounded&&Math.hypot(c.x-s.x,c.y-22-s.y)<c.r+s.r+3&&!(s.zd&&s.z>POVK.body+6)){s.life=0;if(s.from==='p'&&!s.small)explode(s);else{impact(s);hitNpc(c,s.dmg,Math.atan2(s.vy,s.vx),s.from==='p')}break}}if(s.life<=0)return}
    if(s.from==='p')fenceShot(s,dt);
    if(s.from==='p')for(const a of G.fauna||[])if(beastShot(a,s)){s.life=0;if(s.small){impact(s);beastHit(a,G.p)}else explode(s);return}
    if(s.from==='p'){let propHit=false;const low=h=>!(s.zd&&s.z>h*(s.tl||1)+s.r);/* what it flies high over, it does not hit */for(const c of G.props||[])if((c.kind==='egg'||c.kind==='scrapPart'||c.kind==='bell')&&!c.done&&low(c.kind==='bell'?80:POVK.body)&&Math.hypot(c.x-s.x,c.y-22-s.y)<c.r+s.r+4){if(c.kind==='egg')eggHit(c);else if(c.kind==='bell'){bellStrike(c,G.p);if(!s.small)explode(s);else impact(s)}else scrapPartHit(c,G.p);s.life=0;propHit=true;break}if(propHit)return;for(const q of G.players)if(q!==G.p&&q.webT>0&&low(POVK.body)&&Math.hypot(q.x-s.x,q.y-22-s.y)<q.r+s.r+4){clearWeb(q,G.p);s.life=0;propHit=true;break}if(propHit||s.mend&&mendShot(s))return;for(const e of G.enemies){if(!e.dead&&!e.fleshDown&&!e.scrapDown&&!(s.hitTargets&&s.hitTargets.includes(e))&&!(e.pl&&beesOn(e.pl))&&Math.hypot(e.x-s.x,e.y-22-s.y)<e.r+s.r+4&&!(s.zd&&s.z>foeTall(e)*(s.tl||1)+s.r)){if(s.small){impact(s);if(s.stag)stagger(e,Math.atan2(s.vy,s.vx),s.kb||90,false);if(s.hell){HELL_HIT='hit';try{hitEnemy(e,s.dmg,Math.atan2(s.vy,s.vx),s.kb||90)}finally{HELL_HIT=''}hellIgnite(e,s,G.p)}else{const h0=e.hp;hitEnemy(e,s.dmg*far,Math.atan2(s.vy,s.vx),s.kb||90);if(far>1&&(e.dead||e.hp<h0))farHit(s,e)}if(s.slowS&&!e.dead)e.slowT=Math.max(e.slowT||0,s.slowS);if(s.pierce>0){G.fx.push({k:'pierceFx',x:s.x,y:s.y,a:Math.atan2(s.vy,s.vx),t:.22,m:.22});(s.hitTargets||(s.hitTargets=[])).push(e);s.pierce--}else s.life=0}else{s.life=0;s.dmg*=far;explode(s);if(far>1)farHit(s,e)}break}}}
    else for(const q of G.players){if(!(q.respawnT>0)&&!(q.fz>0)&&!beesOn(q)&&!homeTowerSafe(q)&&!(q.lz>JUMP.clear&&!s.missile&&!s.voidOrb)&&Math.hypot(q.x-s.x,q.y-22-s.y)<q.r+s.r+2){s.life=0;G.p=q;if(s.web&&!(q.inv>0||q.deadT>0)&&!perkStops(q,true)){q.webT=WEBBED.webTime;q.dashT=0;G.banner={t:2.5,a:'Webbed',b:partySize()>1?'An ally can attack the web to free you':'The web breaks after 5 seconds'};text(q.x,q.y-70,'WEBBED','#e6e6c8',true)}hurtPlayer(s.dmg);impact(s);break}}}
/* ---------- Five seconds before you start (Z-294, owner 2026-12-24: "create a buffer, 5,4,3,2,1 game on!") ----------
   A new game, a saved one, the Swarm, a story chapter and an online room open with a count (startCount); Warzone counts by itself (VERSUS.count) and Relax
   mode has none. While it runs the whole world stands still and nobody acts: what a player asked for in a menu waits on the server until it ends.
   The browser shows the numbers (countDraw in ui.js) */
const START={n:5,go:1.3,wait:8};
function startCount(){G.count=START.n}
/* Online the count waits until everybody's own picture is up (their second word to the server), for wait seconds at most, or the first numbers would be gone
   before anybody saw them. G.hold is only set by a real server */
const startWait=dt=>{if(!(G.hold>0))return false;G.hold-=dt;if(G.players.some(p=>p.input&&!p.ai&&!(p.input.s>1)))return true;G.hold=0;return false};
const counting=()=>!!G&&(G.count>0||!!G.pvp&&G.pvp.st==='count');
function countStep(dt){if(!(G.count>0))return false;if(!startWait(dt))G.count=Math.max(0,G.count-dt);G.t+=dt;for(const p of G.players){p.moving=false;if(p.input)p.input.l=p.input.r=false}tickFx(dt);if(G.banner&&(G.banner.t-=dt)<=0)G.banner=null;return true}
function update(dt){if(G.relax){relaxUpdate(dt);return}if(G.pvp){pvpUpdate(dt);return}if(countStep(dt))return;
  const real=dt;let slow=1;
  chainTick(real);tickLink(real);
  for(const p of G.players){G.p=p;if(p.ult){tickUlt(real);tagOwned(p);if(!G.mp&&p.ult)slow=p.ult.t<ultHits(p.ult)[0]?.06:.45}else if(p.combo){p.comboT-=real;if(p.comboT<=0){p.combo=0;p.comboTier=null}}p.comboPop=Math.max(0,p.comboPop-real*4)}
  dt*=slow;bossEggTick(dt);G.t+=dt;{const h0=G.hour;G.hour=(G.hour+dt/20)%24;if(duskCrossed(h0,G.hour)&&!G.swarm&&!G.story){G.banner={t:3,a:DAYNIGHT.warn.a,b:DAYNIGHT.warn.b};sfxAll('boss_warn')}}wxStep(dt);pcStep();objStep(dt);sideStep(dt);
  for(const p of G.players){SNDP=p;if(p.pet)petTurn(p,dt);else if(p.ai)aiTurn(p,dt);else updatePlayer(p,dt)}SNDP=null;seatStep();summonTick(dt);
  valeTick(dt);G.p=G.players[0];
  G.flowT-=dt;if(G.flowT<=0){G.flowT=.25;updateFlow()}
  // keep the streets populated: more rivals at night, more citizens by day
  const n=nightness(G.hour);G.spawnT-=dt;
  if(G.swarm)swarmTick(dt);else if(G.story)storyTick(dt);else if(G.spawnT<=0){G.spawnT=1.4/ENEMY_BOOST.spawn;const target=Math.round((9+G.stage+Math.round(n*DAYNIGHT.crowdNight))*partyCrowd()*(MW>100?1.4:1)*ENEMY_BOOST.count),count=G.enemies.filter(e=>e.kind==='rival').length;if(count<target&&!G.clearPending&&!stalkerDue()&&!lurkerDue()&&!webberDue()&&!bloaterDue()&&!shieldbearerDue()&&!scrapGolemDue()&&!lightbreakerDue()&&!corruptorDue())useMobs()?spawnMob(520):spawnRival(520);
    const wantN=Math.round(14*(1-n)+3);if(G.npcs.length<wantN)spawnNpc();else if(G.npcs.length>wantN)G.npcs.splice(G.npcs.findIndex(c=>!c.wounded&&dist(c,nearestPlayer(c))>500)>>>0,1)}
  if(useMobs()&&!G.clearPending&&!G.swarm&&!G.story){G.villT-=dt;if(G.villT<=0){G.villT=60;spawnVillainPair()}}
  G.hillT=(G.hillT||0)-dt;if(!(G.hillT>0)){G.hillT=.5;hillStep();G.p=G.players[0]}faunaStep(dt);G.p=G.players[0];
  updateNpcs(dt);tickHazards(dt);G.p=G.players[0];
  for(const c of G.w.cars){if(c.v){c.y+=c.s*dt;if(c.y<-60)c.y=MH*T+60;if(c.y>MH*T+60)c.y=-60}else{c.x+=c.s*dt;if(c.x<-60)c.x=MW*T+60;if(c.x>MW*T+60)c.x=-60}}
  tideTick(dt);bellTick(dt);sporeBossTick(dt);scrapTick(dt);blightTick(dt);for(const q of G.players){playerStatus(q,dt);toxinStep(q,dt);rustStep(q,dt)}ghoulTick(dt);cyberTick(dt);weaverTick(dt)
  for(const q of G.players){if(q.lx!==undefined&&dt>0){q.vx=(q.x-q.lx)/dt;q.vy=(q.y-q.ly)/dt}q.lx=q.x;q.ly=q.y}
  for(const e of G.enemies){{const D=duels(),q=D&&D.find(q=>inDuel(q,e));G.p=q||threatTarget(e)}e.targetId=G.p?(G.p.id||0):0;const a0=e.ang;foeTurn(e,dt);enemyVoiceWatch(e);if(e.method==='shield'&&!e.dead)e.ang=turnTo(a0||0,e.ang||0,AI.guardTurn*dt);goreTrail(e,dt)}
  for(let i=0;i<G.enemies.length;i++){const a=G.enemies[i];if(a.dead||a.fleshDown||a.scrapDown||!a.aware)continue;for(let j=i+1;j<G.enemies.length;j++){const b=G.enemies[j];if(b.dead||b.fleshDown||b.scrapDown)continue;const dx=b.x-a.x,dy=b.y-a.y,m=a.r+b.r,d2=dx*dx+dy*dy;if(d2<m*m&&d2>.01){const d=Math.sqrt(d2),o=(m-d)*.5,ox=dx/d*o,oy=dy/d*o;if(a.kind!=='boss')move(a,-ox,-oy);if(b.kind!=='boss')move(b,ox,oy)}}}
  bodyStep();
  for(const e of G.enemies)if(e.redT>0)e.redT=Math.max(0,e.redT-dt);if(G.flashT>0)G.flashT=Math.max(0,G.flashT-dt);
  G.enemies=G.enemies.filter(e=>!e.dead);
  // a fast third-person shot goes in short steps, so it can't pass through anybody between two frames
  for(const s of G.shots){const n=s.zd?Math.min(12,Math.ceil(Math.hypot(s.vx,s.vy)*dt*(s.z0>200?Math.hypot(1,s.z0/s.zd):1)/14)):1;for(let i=0;i<n&&(!i||s.life>0);i++)shotStep(s,dt/n)}
  for(const s of G.shots)if(s.life<=0&&s.breaks&&!s.pooled){s.pooled=s.pooled||!s.pool;if(s.from==='p'){G.p=SNDP=ownerOf(s);explode(s);SNDP=null}else{impact(s,s.blast);for(const q of G.players){G.p=q;if(Math.hypot(q.x-s.x,q.y-22-s.y)<s.blast+q.r)hurtPlayer(s.dmg)}}}
  G.shots=G.shots.filter(s=>s.life>0);G.enemies=G.enemies.filter(e=>!e.dead);
  for(const e of G.enemies.slice())hellBurn(e,dt);
  for(const l of G.loot.slice())if(l.kind==='chest'&&!l.o)chestStep(l);SNDP=null;
  G.loot=G.loot.filter(l=>{l.t+=dt;if(l.kind==='chest')return !l.o||G.t-l.ot<CHEST.stay;if(l.kind==='hgun'||l.kind==='tbow')return true;const fd=l.kind==='food';if(fd&&l.t>FAUNA.food.t)return false;const p=nearestPlayer(l,true,true,fd?hungry:0)/* food waits for the nearest one who needs it: a healthy friend beside it kept it from everybody */;if(!p)return true;G.p=p;const d=dist(l,p),mag=(l.kind==='item'||(l.kind==='weapon'&&!p.weapons.includes(l.w)))?0:96;if(mag&&d<mag){const a=Math.atan2(p.y-l.y,p.x-l.x);l.x+=Math.cos(a)*300*dt;l.y+=Math.sin(a)*300*dt}if(d<(l.kind==='item'||l.kind==='weapon'?30:18)){SNDP=p;pickup(l);SNDP=null;return false}return true});
  if(G.shadeUp&&!shadesAlive()){G.shadeUp=false;G.shadeDone=true;G.banner={t:2.6,a:'The way is open',b:'The boss awaits at the gate'}}
  for(const q of alivePlayers()){if(G.gate.open&&!G.boss&&!G.clearPending&&!G.shadeUp&&!q.summon&&!(q.deadT>0||q.respawnT>0)&&dist(q,G.gate)<46){G.p=q;if(needShades())summonShades();else summonBoss()}}
  if(G.clearPending){G.clearPending-=dt;if(G.clearPending<=0){G.clearPending=0;if(G.mode==='play')setMode('clear')}}
  fleshTick(dt);G.p=G.players[0];tickFx(dt);
  if(G.banner){G.banner.t-=dt;if(G.banner.t<=0)G.banner=null}
}
function fearedPlayer(c){let found=null,bd=170;for(const p of alivePlayers()){const d=dist(p,c);if((p.killerT||0)>0&&d<bd){found=p;bd=d}}return found}
const NPC_SHORE=16,NPC_SWIM={go:.3,t:[6,14],mul:.75};
/* who waits on the hills' flat places: they come when somebody first walks up near them, so nothing runs far away */
/* ---------- Animals (owner request 2026-12-22) ----------
   Birds, cats, dogs, rabbits, cows, goats, foxes, butterflies and fish, three looks each (three/animals.js draws them). They graze, wander, fly and
   swim round their own patch, run from whoever comes too near, and bolt when one of them is hurt. A shot, a blow or a blast counts as one hit;
   what falls leaves food. Walking over food eats it: some life and stamina back, and it stays on the ground while you are full.
   n: how many a stage has; hp: hits; w, run: speeds; shy: how near you may come; food: pieces; h: how tall; herd: how many keep together.
   st (what it is doing): 0 standing, 1 eating, 2 walking, 3 running, 4 in the air, 5 dead. */
const FAUNA={active:1500,from:520,every:20,lie:1.4,scare:4,herd:120,home:240,food:{hp:.1,stam:40,t:120},kinds:{
  bird:{n:9,r:6,h:10,hp:1,w:22,run:170,shy:120,food:1,herd:3,up:[70,115]},cat:{n:2,r:8,h:20,hp:1,w:30,run:190,shy:50,food:1,herd:1},dog:{n:2,r:9,h:26,hp:2,w:46,run:200,shy:0,food:1,herd:1},
  rabbit:{n:6,r:7,h:16,hp:1,w:36,run:215,shy:115,food:1,herd:3},cow:{n:5,r:13,h:46,hp:3,w:18,run:105,shy:0,food:3,herd:5},goat:{n:4,r:11,h:34,hp:2,w:26,run:150,shy:55,food:2,herd:4},
  fox:{n:2,r:9,h:22,hp:2,w:42,run:205,shy:150,food:1,herd:1},butterfly:{n:7,r:7,h:8,hp:1,w:26,run:70,shy:45,food:1,herd:3},fish:{n:7,r:8,h:8,hp:1,w:24,run:110,shy:75,food:1,herd:3}}};
const faunaOk=(k,x,y,r=8)=>k==='fish'?deepAt(x,y):!wetAt(x,y)&&!blocked(x,y,r)&&dist({x,y},G.safe)>HAVEN.w/2+70;
function faunaSpot(k){if(k!=='fish')for(let i=0;i<12;i++){const o=randomOpen(FAUNA.from,9000);if(o&&faunaOk(k,o.x,o.y,14))return o}
  else for(let i=0;i<260;i++){const x=rnd(3,MW-3)*T,y=rnd(3,MH-3)*T;if(deepAt(x,y)&&nearestPlayer({x,y})&&dist(nearestPlayer({x,y}),{x,y})>200)return{x,y}}return null}
function faunaHerd(k,max){const K=FAUNA.kinds[k],o=faunaSpot(k);if(!o)return;const v=irnd(0,2);for(let i=0;i<Math.min(max,K.herd);i++){let x=o.x,y=o.y;for(let j=0;j<8&&i;j++){const a=rnd(TAU),d=rnd(30,FAUNA.herd),X=o.x+Math.cos(a)*d,Y=o.y+Math.sin(a)*d;if(faunaOk(k,X,Y,K.r)){x=X;y=Y;break}}
    G.fauna.push({beast:1,k,v:Math.random()<.7?v:irnd(0,2),x,y,hx:o.x,hy:o.y,r:K.r,hp:K.hp,a:rnd(TAU),want:rnd(TAU),st:0,t:rnd(0,3),z:0,seed:irnd(0,99)})}}
function faunaInit(){G.fauna=[];G.faunaT=FAUNA.every;if(G.story||G.swarm||G.relax||G.demo)return;for(const k in FAUNA.kinds){const n=FAUNA.kinds[k].n;for(let g=0;g<n&&G.fauna.filter(a=>a.k===k).length<n;g++)faunaHerd(k,n-G.fauna.filter(a=>a.k===k).length)}}
const beastTurn=(a,w,m)=>{const d=((w-a+Math.PI)%TAU+TAU)%TAU-Math.PI;return a+clamp(d,-m,m)};
/* one step in the way it faces; at a wall, the water's edge or the end of its patch it turns instead */
function beastGo(a,K,sp,dt,free){const fish=a.k==='fish',ah=a.r+12,x=a.x+Math.cos(a.want)*ah,y=a.y+Math.sin(a.want)*ah;if(!free&&!faunaOk(a.k,x,y,Math.min(a.r,12))){a.side=a.side||(Math.random()<.5?-1:1);a.want+=a.side*2.6*dt+a.side*.35;a.a=beastTurn(a.a,a.want,7*dt);if(!(a.scare>0))return}else a.side=0;
  a.a=beastTurn(a.a,a.want,(a.scare>0?9:3.4)*dt);const dx=Math.cos(a.a)*sp*dt,dy=Math.sin(a.a)*sp*dt;
  if(free||fish&&deepAt(a.x+dx,a.y+dy)){a.x=clamp(a.x+dx,2*T,(MW-2)*T);a.y=clamp(a.y+dy,2*T,(MH-2)*T)}else if(!fish&&!wetAt(a.x+dx*3,a.y+dy*3))move(a,dx,dy)}
function faunaStep(dt){const L=G.fauna;if(!L||G.relax)return;G.faunaT-=dt;if(G.faunaT<=0){G.faunaT=FAUNA.every;if(!G.story&&!G.swarm)for(const k in FAUNA.kinds){const K=FAUNA.kinds[k],n=L.filter(a=>a.k===k).length;if(n<=K.n-Math.min(K.herd,2)){faunaHerd(k,K.n-n);break}}}
  let gone=false;for(const a of L){const K=FAUNA.kinds[a.k];a.flash=Math.max(0,(a.flash||0)-dt);if(a.st===5){a.z=Math.max(0,a.z-190*dt);a.t-=dt;if(a.t<=0)gone=a.gone=true;continue}
    const p=nearestPlayer(a);if(!p)continue;const d=dist(p,a);if(d>FAUNA.active)continue;a.t-=dt;a.scare=Math.max(0,(a.scare||0)-dt);
    if(K.shy&&d<K.shy&&!(p.fz>0)&&!(a.z>40)){a.scare=Math.max(a.scare,1.2);a.fx=p.x;a.fy=p.y}
    const home=Math.hypot(a.hx-a.x,a.hy-a.y)>FAUNA.home?Math.atan2(a.hy-a.y,a.hx-a.x):null;
    if(a.scare>0&&a.fx!==undefined&&!a.side&&a.k!=='bird')a.want=Math.atan2(a.y-a.fy,a.x-a.fx)+Math.sin(G.t*4+a.seed)*.45;
    if(a.k==='bird'){// on the ground until someone comes, or for the fun of it; it comes down again somewhere open
      if(a.st!==4&&(a.scare>0||a.t<=0&&Math.random()<.22)){a.st=4;a.fl=rnd(3,7);a.top=rnd(...K.up);a.want=a.fx!==undefined&&a.scare>0?Math.atan2(a.y-a.fy,a.x-a.fx)+rnd(-.6,.6):rnd(TAU)}
      if(a.st===4){a.fl-=dt;if(home!==null)a.want=home;else a.want+=Math.sin(G.t*.6+a.seed)*.8*dt;const down=a.fl<=0&&faunaOk('bird',a.x,a.y,10);if(a.fl<=0&&!down&&!(a.z<a.top-20))a.want+=.6*dt;
        a.z=down?Math.max(0,a.z-75*dt):Math.min(a.top,a.z+95*dt);beastGo(a,K,down?Math.max(20,a.z*1.3):K.run*(a.scare>0?1:.7),dt,true);if(down&&a.z<=0){a.st=1;a.t=rnd(2,5);a.hx=a.x;a.hy=a.y;a.scare=0;a.fx=undefined}continue}}
    if(a.k==='butterfly'){if(a.t<=0){a.t=rnd(1.5,5);a.rest=!a.rest&&Math.random()<.35;a.want=home!==null?home:rnd(TAU)}if(a.scare>0)a.rest=false;const z=a.rest?4:18+Math.sin(G.t*1.9+a.seed)*8;a.z+=(z-a.z)*Math.min(1,dt*2);a.st=a.rest&&a.z<7?1:4;if(a.st===4){a.want+=Math.sin(G.t*2.7+a.seed*3)*3*dt;beastGo(a,K,a.scare>0?K.run:K.w,dt)}continue}
    if(a.k==='fish'&&a.st===4){a.zv-=260*dt;a.z+=a.zv*dt;beastGo(a,K,60,dt);if(a.z<=0){a.z=0;a.st=2;a.t=2}continue}
    if(a.scare>0){a.st=3;beastGo(a,K,K.run,dt);continue}if(a.st===3){a.st=0;a.t=rnd(.5,1.5);a.fx=undefined;a.hx=a.x;a.hy=a.y}
    if(a.t<=0){const r=Math.random();a.t=rnd(2,6);if(a.k==='fish'&&r<.12&&a.z<=0&&deepAt(a.x+Math.cos(a.a)*50,a.y+Math.sin(a.a)*50)){a.st=4;a.zv=rnd(85,115);continue}a.st=home!==null?2:r<.45?1:r<.62?0:2;if(a.st===2)a.want=home!==null?home:a.a+rnd(-1.4,1.4)}
    if(a.st===2)beastGo(a,K,K.w,dt)}
  if(gone)G.fauna=L.filter(a=>!a.gone)}
/* a hit on an animal: what is near it bolts too */
function beastHit(a,from){if(a.st===5||ultSpares(G.p))return;const p=G.p,K=FAUNA.kinds[a.k];a.hp--;a.flash=.16;for(const o of G.fauna)if(o.st!==5&&dist(o,a)<(o===a?1:170)){o.scare=FAUNA.scare;o.fx=from.x;o.fy=from.y;o.side=0}bleed(a.x,a.y-10-a.z*.3,0,-1,a.k==='butterfly'?0:4);sfx('hit');
  if(a.hp>0)return;a.st=5;a.t=FAUNA.lie;for(let i=0;i<K.food;i++){const o=K.food>1?{x:a.x+rnd(-18,18),y:a.y+rnd(-18,18)}:a,l=a.k==='fish'||wetAt(o.x,o.y)||blocked(o.x,o.y,6)?a:o;G.loot.push({x:l.x,y:l.y,kind:'food',t:0})}}
const beastShot=(a,s)=>a.st!==5&&Math.hypot(a.x-s.x,a.y-22-s.y)<a.r+s.r+6&&!(s.zd&&(s.z>a.z+FAUNA.kinds[a.k].h*(s.tl||1)+s.r+4||s.z<a.z-12-s.r));
function beastArea(test,top=60){for(const a of G.fauna||[])if(a.st!==5&&a.z<top&&test(a))beastHit(a,G.p)}
const FOOD_N={apple:'Apple',berry:'Berries',mush:'Mushroom'};
const hungry=p=>p.hp<p.s.maxHp-.5||p.stam!==undefined&&p.stam<stamMax(p)-1;
function eatFood(p,l){const F=FAUNA.food;p.hp=Math.min(p.s.maxHp,p.hp+p.s.maxHp*F.hp);p.stam=Math.min(stamMax(p),(p.stam===undefined?stamMax(p):p.stam)+F.stam);text(l.x,l.y-10,FOOD_N[l.fr]||'Food','#e8b070');sfx('loot');dirty()}
function hillStep(){const H=G.w.hills;if(!H||!H.length||G.swarm||G.story||G.relax||G.demo)return;const D=G.hillDone&&G.hillDone.w===G.w?G.hillDone:(G.hillDone={w:G.w,s:new Set()});
  H.forEach((h,i)=>h.sites.forEach((s,j)=>{const k=i*8+j;if(D.s.has(k)||s.k==='none')return;const p=G.players.find(q=>!(q.deadT>0)&&!(q.respawnT>0)&&dist(q,s)<HILLS.near);if(!p)return;D.s.add(k);
    if(s.k==='npc'){for(let n=0;n<2;n++){const hp=26*stageScale(G.stage),x=s.x+(n?26:-24),y=s.y+(n?10:-6);G.npcs.push({name:pick(NPC_NAMES),x,y,r:9,dx:0,dy:1,t:0,walk:rnd(9),quip:null,qt:0,sp:rnd(34,56),hp,maxHp:hp,scare:0,kx:0,ky:0,flash:0,campX:x,campY:y})}return}
    G.p=p;for(let n=irnd(...HILLS.band);n>0;n--){const a=n*2.1,o={x:s.x+Math.cos(a)*s.r*.6,y:s.y+Math.sin(a)*s.r*.6};useMobs()?spawnMob(0,o,n===1):spawnRival(0,false,o)}}))}
function updateNpcs(dt){const boss=!!G.boss;G.quipT-=dt;for(const p of G.players)p.killerT=Math.max(0,(p.killerT||0)-dt);
  for(const c of G.npcs){if(c.dead)continue;const p=nearestPlayer(c);G.p=p;if(c.wounded){c.moving=false;continue}if(c.fixed){c.qt=Math.max(0,c.qt-dt);continue}c.t-=dt;c.qt=Math.max(0,c.qt-dt);c.scare=Math.max(0,c.scare-dt);c.flash=Math.max(0,c.flash-dt);
    if(c.kx||c.ky){move(c,c.kx*dt,c.ky*dt);const de=Math.pow(.01,dt);c.kx*=de;c.ky*=de}
    let threat=null,td=230;for(const e of G.enemies){if(e.dead)continue;const d=dist(e,c);if(d<td){td=d;threat=e}}
    if(!threat)threat=fearedPlayer(c);
    if(threat||c.scare>0){const from=threat||p,a=Math.atan2(c.y-from.y,c.x-from.x)+Math.sin(G.t*3+c.walk)*.5,sp=c.sp*2.4;const hit=move(c,Math.cos(a)*sp*dt,Math.sin(a)*sp*dt);c.dx=Math.cos(a);c.dy=Math.sin(a);c.walk+=dt*14;if(hit){c.kx+=rnd(-90,90);c.ky+=rnd(-90,90)}if(threat&&threat!==p&&Math.random()<.008)say(c,'danger');continue}
    // the falconer stays at the camp, and walks back to it after a fright
    if(c.campX!==undefined){const d=Math.hypot(c.campX-c.x,c.campY-c.y);c.t=1;if(d>10||d>1&&wetAt(c.x,c.y)){c.dx=(c.campX-c.x)/d;c.dy=(c.campY-c.y)/d}else c.dx=c.dy=0}
    if(c.t<=0){c.t=rnd(2,6);const a=pick([[1,0],[-1,0],[0,1],[0,-1],[0,0]]);c.dx=a[0];c.dy=a[1]}
    /* a villager who fled into the water, or whose swim is over, wades out by the shortest way; one with a camp goes straight for the camp unless something stands in between */
    if(c.sw>0||!wetAt(c.x,c.y))c.wt=c.wb=0;else if(c.campX===undefined||c.wb){c.wt=(c.wt||0)-dt;if(c.wt<=0){const o=wadeOut(c),d=o?Math.hypot(o.x-c.x,o.y-c.y):0;c.wa=d>1?Math.atan2(o.y-c.y,o.x-c.x):rnd(0,Math.PI*2);c.wt=d>1?clamp(d/c.sp,.1,1):.6}c.dx=Math.cos(c.wa);c.dy=Math.sin(c.wa);c.t=Math.max(c.t,.1)}
    /* calm villagers stop at the water's edge, or go in for a swim and come out again */
    if(c.sw>0&&(c.sw-=dt)<=0)c.t=0;
    if((c.dx||c.dy)&&!(c.sw>0)&&!wetAt(c.x,c.y)&&wetAt(c.x+c.dx*NPC_SHORE,c.y+c.dy*NPC_SHORE)){if(c.campX===undefined&&deepAt(c.x+c.dx*60,c.y+c.dy*60)&&Math.random()<NPC_SWIM.go){c.sw=rnd(...NPC_SWIM.t);c.t=2.5}else{c.dx=c.dy=0;c.t=Math.min(c.t,.6)}}
    if(c.dx||c.dy){const before=[c.x,c.y];const k=deepAt(c.x,c.y)?NPC_SWIM.mul:1,hit=move(c,c.dx*c.sp*k*dt,c.dy*c.sp*k*dt);c.walk+=dt*8;if(hit&&c.campX!==undefined&&wetAt(c.x,c.y))c.wb=1;if(hit&&before[0]===c.x&&before[1]===c.y){c.t=0;c.wb=1;c.wa=rnd(0,Math.PI*2);c.wt=.4}}
    if(G.quipT<=0&&dist(c,p)<120&&c.qt<=0){const hero=factionOf(p.char)==='hero',n=nightness(G.hour);const kind=(p.killerT||0)>0?'killer':boss?'boss':p.hp<p.s.maxHp*.35?'lowHp':G.gate.open&&Math.random()<.3?'gate':Math.random()<.4?(hero?'hero':'villain'):(n>.5?'idleNight':'idleDay');say(c,kind);G.quipT=rnd(4,8)}
  }
  G.npcs=G.npcs.filter(c=>!c.dead);
}
/* How high a thrown or lobbed shot is above its ground track right now. */
const thrownLift=s=>{const k=v=>Math.sin(clamp(v,0,1)*Math.PI);return s.lob?k((s.age||0)/s.lob)*90:s.hopT?k((s.age||0)/s.hopT)*(THROWN_HOP[s.fx]||12):0};
/* Thrown objects hop as they fly (height in units) and spin; the rest fly flat. */
const THROWN_HOP={flask:22,skull:14,card:10},THROWN_SPIN={flask:15,skull:11,card:22};
function trail(s,dt){const c=s.col||'255,200,120',f=s.fx;s.age=(s.age||0)+dt;s.tr=(s.tr||0)-dt;s.spin=(s.spin||0)+dt*(THROWN_SPIN[f]||6);if(s.tr>0)return;s.tr=f==='comet'?.012:.03;
  if(f==='comet'){glowP(s.x,s.y,c,2,50,.5,5);glowP(s.x,s.y,'255,255,255',1,20,.2,2)}else if(f==='orb'||f==='arcane'||f==='skull'||f==='current')glowP(s.x,s.y,c,1,40,.45,4);else if(f==='ember'){glowP(s.x,s.y,'255,140,50',2,60,.5,4)}else if(f==='flask'){glowP(s.x,s.y-thrownLift(s),c,1,30,.5,3.5);if(Math.random()<.5)G.fx.push({k:'p',x:s.x+rnd(-3,3),y:s.y-thrownLift(s)+4,vx:rnd(-10,10),vy:rnd(30,70),t:.35,m:.35,c:'rgb('+c+')',s:rnd(1.5,3)})}else if(f==='plasma')glowP(s.x,s.y,c,1,30,.25,3);else if(f==='card')glowP(s.x,s.y,c,1,50,.35,2.5);else if(f==='feather'||f==='wblade')glowP(s.x,s.y,c,1,30,.3,3);else if(f==='twister')G.fx.push({k:'p',x:s.x+rnd(-14,14),y:s.y+20,vx:rnd(-40,40),vy:rnd(-60,-20),t:.4,m:.4,c:Math.random()<.4?'#b8a47c':'#d8f6ff',s:rnd(2,4)});else if(f==='fist')glowP(s.x-s.vx*.02,s.y-s.vy*.02,'255,140,60',1,30,.3,4)}
function tickFx(dt){for(const f of G.fx){f.t-=dt;if(f.k==='p'){f.x+=f.vx*dt;f.y+=f.vy*dt;f.vx*=.92;f.vy*=.92}}G.fx=G.fx.filter(f=>f.t>0);
  for(const f of G.fx){if(f.k==='g'){f.x+=f.vx*dt;f.y+=f.vy*dt;f.vx*=.93;f.vy*=.93}else if(f.k==='blood'||f.k==='gib'){f.x+=f.vx*dt;f.y+=f.vy*dt;f.vz+=760*dt;f.z+=f.vz*dt;if(f.spin)f.rot+=f.spin*dt;if(f.z>=0&&f.vz>0){if(f.k==='blood'){if(Math.random()<GORE.mark)addDecal(f.x,f.y,f.s*rnd(.9,2.2),false);f.t=0}else{addDecal(f.x,f.y,f.s*.8,false);f.vz*=-.32;f.vx*=.5;f.vy*=.5;f.spin*=.5;f.z=0}}}}
  for(const x of G.texts){x.t-=dt;x.y-=34*dt}G.texts=G.texts.filter(x=>x.t>0);G.shake*=Math.pow(.002,dt);
  const c=G.cam,p=G.p,up=30+(G.relax?(p.fz||0)*.8:0),gx=p.x+BOSS_UP.x,gy=p.y-up+BOSS_UP.y;{const k=Math.min(1,dt*8*(typeof exPace==='function'?exPace():1));c.x+=(gx-c.x)*k;c.y+=(gy-c.y)*k}
  /* the view never trails further than this behind you, however fast you run (a sprinting wolf used to leave the screen) */
  const lx=gx-c.x,ly=gy-c.y,ld=Math.hypot(lx,ly);if(ld>CAM_LEASH){c.x=gx-lx/ld*CAM_LEASH;c.y=gy-ly/ld*CAM_LEASH}}
const CAM_LEASH=70;
function steer(e,dt,sp,seen){const a=seen?Math.atan2(G.p.y-e.y,G.p.x-e.x):flowAngle(e);if(a===null||a===undefined)return;const sp2=sp*(e.slowT>0?.6:1);e.ang=a;move(e,Math.cos(a)*sp2*dt,Math.sin(a)*sp2*dt);e.walk=(e.walk||0)+dt*(sp2/18);e.moving=true}
/* Enemy behaviour, all tuned here. Every attack still shows a wind-up: tracking stops before the hit, so a late dodge always works. */
/* mad: a struck enemy stays annoyed this long once it sees nobody (owner request 2026-12-17), heading for where the blow came from */
const AI={mad:10,tokens:2,engage:210,ring:125,tokenHold:3,leash:1400,forget:8,alert:260,commit:.35,turn:4.5,lunge:1.5,rusherWind:[.32,.5],bruteWind:[.7,1],comboWind:.3,combo:{rusher:.35,brute:.5,stalker:.35},delay:.24,delayChance:.6,punishR:280,punishCd:5,rush:1.5,rushT:.9,lead:.75,leadMax:140,keep:170,healerKeep:300,strafe:.55,guardTurn:2.2,camp:170,hideAfter:6,bossChain:.3,bossChainLow:.6,bossPunishCd:5};
const turnTo=(a,b,m)=>{const d=((b-a+Math.PI)%TAU+TAU)%TAU-Math.PI;return a+clamp(d,-m,m)};
/* Only a few enemies press one player at once. The rest circle and take over when a slot frees up. */
function aiToken(e,p){const id=p.id||1;if(e.tok===id&&e.tokT>G.t)return true;if(e.cd>.3)return false;if(G.enemies.filter(o=>o!==e&&!o.dead&&o.tok===id&&o.tokT>G.t).length>=AI.tokens)return false;e.tok=id;e.tokT=G.t+AI.tokenHold;return true}
function aiOrbit(e,p,dt){if(e.slotA===undefined)e.slotA=rnd(TAU);e.slotA+=dt*.35*(e.ph>Math.PI?1:-1);const R=AI.ring+(e.role==='brute'?30:0),dx=p.x+Math.cos(e.slotA)*R-e.x,dy=p.y+Math.sin(e.slotA)*R-e.y,L=Math.hypot(dx,dy);e.ang=Math.atan2(p.y-e.y,p.x-e.x);if(L<8)return;if(move(e,dx/L*e.sp*.85*dt,dy/L*e.sp*.85*dt))e.slotA+=1;e.walk+=dt*6;e.moving=true}
function aiStartAttack(e,p){const w=e.role==='brute'?AI.bruteWind:AI.rusherWind,c=AI.combo[e.role]||0;e.wind=e.windMax=rnd(w[0],w[1]);e.delayed=false;e.comboLeft=Math.random()<c?1:0;e.ang=Math.atan2(p.y-e.y,p.x-e.x)}
/* Aim follows the player, then commits. The last part of the wind-up steps forward along the committed line. */
function aiWindUp(e,p,dt){const m=e.windMax||e.wind;if(e.wind>m*AI.commit)e.ang=turnTo(e.ang,Math.atan2(p.y-e.y,p.x-e.x),AI.turn*dt);else{move(e,Math.cos(e.ang)*e.sp*AI.lunge*dt,Math.sin(e.ang)*e.sp*AI.lunge*dt);e.moving=true}}
function aiAfterSwing(e,p){if(e.comboLeft>0&&dist(e,p)<e.a.range+e.r+p.r+60){e.comboLeft--;e.wind=e.windMax=AI.comboWind;e.delayed=true;e.ang=Math.atan2(p.y-e.y,p.x-e.x)}else e.tok=0}
/* Healing, taking a pill or reviving someone leaves a player open, so nearby enemies rush them. */
const aiOpen=p=>p.healFx>.4||p.pillT>.4||p.reviveProgress>0;
function aiPunish(e,p,d,seen){if((e.punishCd||0)>0||d>=AI.punishR||!seen||!aiOpen(p))return;e.punishCd=AI.punishCd;e.rushT=AI.rushT;e.cd=Math.min(e.cd,.05);e.tok=p.id||1;e.tokT=G.t+2;text(e.x,e.y-88,'!','#ff8f80',true)}
const aiLead=(e,p,sp,k=AI.lead)=>{const t=dist(e,p)/sp,x=clamp((p.vx||0)*t*k,-AI.leadMax,AI.leadMax),y=clamp((p.vy||0)*t*k,-AI.leadMax,AI.leadMax);return Math.atan2(p.y+y-e.y,p.x+x-e.x)};
/* A player in the safehouse is safe, but enemies wait outside instead of forgetting them. */
/* Hit from the watchtower they run out of its reach for a while. */
function aiCamp(e,p,dt){const d=Math.hypot(p.x-e.x,p.y-e.y),far=e.hiT!==undefined&&G.t-e.hiT<WATCH.away?WATCH.keep:AI.camp;e.wind=0;e.ang=Math.atan2(p.y-e.y,p.x-e.x);if(d<far){const b=e.ang+Math.PI;move(e,Math.cos(b)*e.sp*dt,Math.sin(b)*e.sp*dt);e.walk+=dt*6;e.moving=true}else if(d>far+50)steer(e,dt,e.sp,dist(e,p)<560&&los(e,p))}
/* Solid bodies (owner request 2026-12-10: no walking through anybody). Every step each player is parted from the
   enemies, bosses, citizens and quest givers they overlap, and from each other. A soft border, not a wall: the two
   part along the line between them, by how big each is, so a small minion gives more than a hero and a hero more than a
   brute; a boss, an enemy that is rooted in place and a quest giver do not give at all. Walls still win: nobody is
   pushed into one (move). A dodge, a jump, a ride, a grab or being down passes through, so a crowd can never trap you;
   the push settles once it ends. Enemies already part from each other (update). Runs the same on the server and
   in single-player; online, the browser parts your own player from what it sees the same way (net.js) and the server
   corrects it. */
const BODY={gap:1,max:12};
const bodyFree=q=>!beesOn(q)&&!q.cl&&!q.sit&&!(q.deadT>0)&&!(q.respawnT>0)&&!q.rideWith&&!(q.dashT>0)&&!(q.jumpT>0)&&!(q.lz>JUMP.clear*.6)&&!(q.grabT>0)&&!q.pet&&!q.summon;
const bodySolid=e=>!e.pl&&!e.dead&&!e.buried&&!e.fleshDown&&!e.scrapDown&&!e.line&&!(e.kind==='boss'&&(e.act==='burrow'||e.act==='erupt'))&&!(e.grab>0);
const bodyFixed=e=>e.kind==='boss'||e.kind==='sq_giver'||e.stunT>0||e.frozenT>0||e.tiedT>0||e.sp===0;
/* Part one player p from body o. give: how much of the overlap o takes (0 to 1). Returns true if they touched. */
function bodyPart(p,o,give){if(!sameFloor(p,o))return false;const r=(p.r||14)+(o.r||12)+BODY.gap,dx=p.x-o.x,dy=p.y-o.y,d2=dx*dx+dy*dy;if(d2>=r*r)return false;
  let d=Math.sqrt(d2),nx,ny;if(d<.01){const a=((p.id||1)*2.39996)%TAU;nx=Math.cos(a);ny=Math.sin(a);d=0}else{nx=dx/d;ny=dy/d}
  const o2=Math.min(BODY.max,r-d),mine=o2*(1-give),theirs=o2*give;move(p,nx*mine,ny*mine);if(theirs>0)move(o,-nx*theirs,-ny*theirs);return true}
function bodyStep(){const ps=G.players.filter(bodyFree);if(!ps.length)return;
  const share=(p,o)=>{const a=(p.r||14)**2,b=(o.r||12)**2;return b?a/(a+b):0};
  for(const p of ps){
    for(const e of G.enemies){if(!bodySolid(e)||Math.abs(e.x-p.x)>e.r+40||Math.abs(e.y-p.y)>e.r+40)continue;bodyPart(p,e,bodyFixed(e)?0:share(p,e))}
    for(const c of G.npcs){if(c.dead||Math.abs(c.x-p.x)>40||Math.abs(c.y-p.y)>40)continue;bodyPart(p,c,share(p,c))}
    for(const o of G.props||[]){if(o.kind==='sq_giver'&&!o.done&&Math.abs(o.x-p.x)<50&&Math.abs(o.y-p.y)<50)bodyPart(p,o,0)}}
  for(let i=0;i<ps.length;i++)for(let j=i+1;j<ps.length;j++)bodyPart(ps[i],ps[j],.5)}
/* ---------- The Swarm ----------
   Endless waves on a stage map. Wave n sends base + step * n enemies, scaled by party size, with at most `cap`
   alive at once; past that, waves get tougher instead of bigger. Every bossEvery waves a boss joins, rotating the
   three stage bosses. A wipe or a solo death ends the run and a new one starts. Nothing earned carries back to
   the story character: saves pause in single-player, and the server saves the snapshot from the run's start. */
const SWARM={base:8,step:4,cap:50,spawnEvery:.45,first:5,breakT:15,overT:8,bossEvery:5,toughFrom:6,tough:.06,hurt:.04,strongMax:.45,rivalFrom:3,specialFrom:4,bossLife:.15};
const SWARM_KEEP=['lvl','xp','gold','potions','fast','magic','gear','bag','weapons','weapon','weaponUpgrades','runBoons','skills','train','sp','kills','rage','bestCombo','maxStage','beaten'];
const swarmSnap=q=>{const o={};for(const k of SWARM_KEEP)o[k]=q[k];return JSON.parse(JSON.stringify(o))};
function startSwarm(){G.flesh=null;G.valeT=VALE.first;G.swarm={wave:0,left:0,total:0,spawned:0,spawnT:0,breakT:SWARM.first,over:false,overT:0};G.obj=null;G.gate.open=false;G.enemies=[];G.boss=null;G.arena=null;G.clearPending=0;G.props=[];G.shots=[];G.hazards=[];G.loot=[];G.fx=[];G.link=null;G.chain={n:0,t:0,tier:null};
  for(const q of G.players)q.swarmSave=swarmSnap(q);G.banner={t:3.2,a:'The Swarm',b:'Hold out for as many waves as you can'}}
function nextWave(){const S=G.swarm;S.wave++;S.spawned=0;S.spawnT=0;const boss=S.wave%SWARM.bossEvery===0;S.total=Math.round((SWARM.base+SWARM.step*S.wave)*partyCrowd()*(boss?.5:1));
  if(boss){const kit=((S.wave/SWARM.bossEvery-1)%3)+1,at=randomOpen(450,800)||randomOpen(250,1400)||{x:G.p.x+400,y:G.p.y};summonBoss(kit,at);const b=G.boss,k=1+SWARM.bossLife*(S.wave/SWARM.bossEvery-1);b.hp*=k;b.maxHp*=k}
  G.banner={t:2.6,a:'Wave '+S.wave,b:boss?(G.boss?G.boss.name:'A boss')+' joins the swarm':S.total+' enemies'};sfxAll('bell')}
function swarmSpawn(){const w=G.swarm.wave,r=Math.random();let e=null;
  if(w>=SWARM.specialFrom&&r<.08)e=G.stage===7?spawnScrapGolem():G.stage===6?spawnShieldbearer():G.stage===5?spawnBloater():G.w.cover.length?spawnStalker():G.w.isle?spawnLurker():null;
  if(!e&&w>=SWARM.rivalFrom&&r<Math.min(.25,.03*w)&&!useMobs())e=spawnRival(520);
  if(!e)e=spawnMob(520,null,Math.random()<Math.min(SWARM.strongMax,.05+.025*w));
  if(!e)return false;if(e.role!=='stalker'&&e.role!=='lurker')e.aware=true;const late=Math.max(0,w-SWARM.toughFrom);e.hp*=1+SWARM.tough*late;e.maxHp*=1+SWARM.tough*late;e.dmg*=1+SWARM.hurt*late;e.swarm=true;return true}
function swarmTick(dt){const S=G.swarm;
  if(S.over){S.overT-=dt;if(S.overT<=0)restartSwarm();return}
  if(S.breakT>0){S.breakT-=dt;if(S.breakT<=0)nextWave();return}
  const alive=G.enemies.filter(e=>!e.dead&&e.kind!=='boss').length+G.players.filter(q=>hostOn(q)&&HOST.has(q)).length/* one with the Phantom in it is still there */;S.spawnT-=dt;
  if(S.spawned<S.total&&alive<SWARM.cap&&S.spawnT<=0){S.spawnT=SWARM.spawnEvery;if(swarmSpawn())S.spawned++}
  S.left=S.total-S.spawned+alive+(G.boss?1:0);if(S.spawned>=S.total&&!alive&&!G.boss)waveCleared()}
function waveCleared(){const S=G.swarm;S.breakT=SWARM.breakT;if(G.mp){G.hopeSpent=0;G.hope=G.hopeMax}
  for(const q of G.players){q.swarmBest=Math.max(q.swarmBest||0,S.wave);achievementCheck(q);if(q.deadT>0){const me=G.p;G.p=q;revive(q);G.p=me}if(q.respawnT>0){q.respawnT=0;respawn(q)}if(q.s)q.hp=Math.min(q.s.maxHp,q.hp+q.s.maxHp*.3);q.potions=Math.max(q.potions||0,Math.min(5,(q.potions||0)+1))}
  if(!G.mp)try{const b=JSON.parse(localStorage.getItem('dayrim-swarm-best')||'{}');b[G.p.char]=Math.max(b[G.p.char]||0,S.wave);localStorage.setItem('dayrim-swarm-best',JSON.stringify(b))}catch(e){}
  G.banner={t:3,a:'Wave '+S.wave+' cleared',b:'Next wave in '+SWARM.breakT+'s. The safehouse shop is open'};sfxAll('level')}
function endSwarm(){const S=G.swarm;if(!S||S.over)return;S.over=true;S.overT=SWARM.overT;G.enemies=[];G.boss=null;G.flesh=null;G.shots=[];G.hazards=[];G.arena=null;clearBells();clearGhoul();clearCyber();clearWeaver();clearScrap();
  const best=Math.max(0,...G.players.map(q=>q.swarmBest||0));G.banner={t:SWARM.overT,a:'The swarm wins',b:'You held out to wave '+S.wave+(best?'. Best: wave '+best:'')+'. A new run starts soon'};addLog('The swarm reached wave '+S.wave+'.')}
function restartSwarm(){for(const q of G.players){if(q.swarmSave)Object.assign(q,JSON.parse(JSON.stringify(q.swarmSave)));q.carry=null;q.secondWind=false;q.windDown=false;clearEncounterStatus(q);for(const k of ['deadT','respawnT','downCount','fastT','magicT','dashT','combo','comboT','comboPop','weaponHealCd','teamCd','breakReady','tauntGuard','mendT','reviveHold','reviveTarget','reviveProgress','killerT','specT','healFx','pillT','swing','atkT','pickT','hitT','castT'])q[k]=0;for(const k in q.cd)q.cd[k]=0;q.lastDown=-100;q.ult=q.mv=q.comboTier=null;q.guard=q.moving=false;q.inv=2;q.x=G.safe.x+60-G.players.indexOf(q)*30;q.y=G.safe.y+30;const me=G.p;G.p=q;recalc();fillUp(q);G.p=me}
  if(G.mp){G.hopeSpent=0;G.hope=G.hopeMax}startSwarm()}
function startSwarmRun(char,stage){const sv=readSave();saveHold=true;try{if(sv&&sv.char===char)loadRun(sv);else newRun(char);enterStage(stage);startSwarm()}finally{saveHold=false}setMode('play');startCount()}
/* ---------- Relax mode (owner request 2026-12-20) ----------
   Stage 1's land at night, with nobody to fight: no castle, villagers, minions, monsters or boss. C1 (the player) starts somewhere at
   random, walks to C3 (a bicycle) close by, rides it (E) round the map to find C2 (a friend, far away), calls them to follow (Q), and
   on the bike Space held pedals fast, and past bike.sway seconds as fast as it goes, rocking from side to side (owner 2026-12-22: every
   speed 70% lower than before); with both on it, three quick taps of Space open its wings and fly it, Space held keeps it up and climbing,
   let go and it glides down, Shift comes down faster, E lands and gets off. On foot Space jumps (owner 2026-12-20). Single player only;
   it never saves. The walk is a child's (owner's models, 2026-12-20): slower than a hero's, so the legs keep up with the ground.
   G.relax holds it all: bike {x,y,a heading,v speed,z height,vz,rider,mate,landing, and drawing phases}, mate (C2), found, cue (a sound
   for the page to play once). The art for C1, C2 and C3 comes later: until then C1 is the chosen hero, C2 a villager's body. */
const RELAX={hour:22,night:.62,/* how much of that night is laid over the picture in Classic 2D and in Pixel 3D, so nothing on the way is too dark to see; Voxel shows all of it. First [.3,.4], then the owner asked for 10% darker (2026-12-26): measured on the picture, 90 to 81 in Classic and 111 to 100 in Pixel 3D */clear:[.65,1],walk:120,run:1.5,/* the speeds are the owner's (2026-12-22): walk 120, bike 180, 240 and 300 */
  /* every walk starts heavy and gets easy (owner 2026-12-22): over up seconds of walking the pace rises from low of full speed to all of it,
     and the grip on a new speed or way from start to easy a second; stop: how fast a stop slides out; rest: seconds until it is heavy again */
  heavy:{up:.8,low:.45,start:3,easy:9,stop:7.5,rest:.3},
  /* top, fast, sway: units a second riding, with Space, and with Space held for swayT seconds; acc eases in over heave seconds of pushing;
     turn: radians a second at most (steer: how hard it aims at the way you push, grip: how soon the bars follow); back: rolling backwards;
     on, off: seconds to climb on and off, from side units to its left */
  bike:{top:180,fast:240,sway:300,swayT:10,acc:190,heave:1.1,brake:190,coast:44,drag:.24,turn:2.1,steer:2.6,grip:8,back:17,swing:1,reach:56,on:1.7,off:1.6,side:14},
  /* open: the wings open for this long before it lifts; rise: how fast it lifts off by itself for riseT seconds; level, glide: let go of Space
     and it sinks at level a second for float seconds, then faster and faster over fade seconds, up to glide; sink: with Shift. cruise: it keeps
     rolling forward this fast without a push; flare: near the ground it falls no faster than this times its height, plus touch; look: seconds it
     looks ahead for trees; roll: seconds until its brakes bite after touching down; low: from here up it is clear of the shores and their borders */
  fly:{top:240,climb:85,sink:66,level:3,glide:34,float:2.5,fade:8,cruise:110,rise:42,riseT:1.9,open:1,taps:3,tapGap:.45,ceil:460,clear:70,look:1.3,edge:8,ease:1.3,turn:1.3,drift:70,flare:.7,touch:5,roll:1.6,low:12},
  /* how the bike tilts in the air, in radians (owner 2026-12-26: never straight as on a road, but up or down a bit). It climbs with its front up, at least up, at most most; let go of
     Space and it comes level, stays so until level seconds have gone by, then tips down over tip seconds, to down. dive: with Shift; hold: this much of it while trees below keep it from
     sinking; soft: how gently it follows; near the ground (under near) it levels out and lifts its front to land */
  tilt:{up:.12,most:.26,down:.18,dive:.24,level:3.5,tip:6,hold:.5,soft:2.2,near:80},
  /* water (owner 2026-12-22): the bike hops over the shore by itself, in and out, and is slower in the water; off it, C1 and C2 swim and can climb
     on again. bike, foot: their share of the speed on land; drag: how fast the water takes the rest off; hop: seconds in the air, hopV: at least
     this fast over the shore, gap: seconds before the next hop; on: seconds to get round to the saddle in the water */
  water:{bike:.5,foot:.6,drag:2.4,hop:.5,hopV:50,gap:.15,on:6},
  mate:{callR:150,sitR:420,walk:115,run:380,keep:46,board:48,boardV:45,/* she climbs on and off beside the child seat (three/ridermoves.js): behind and side units from the bike's middle, on and off seconds; ahead: how
     long before C1 she starts to climb off; reach: she walks to within this of the place, or wait seconds at most */behind:25,side:16,on:1.35,off:1.2,ahead:.5,reach:5,wait:2.5,lost:1400,stuck:1.2,wave:2.5,art:'Gardener'},
  place:{bikeMin:90,bikeMax:170,mateMin:2600}};
const relaxSoft=u=>{u=clamp(u,0,1);return u*u*(3-2*u)};
/* an open, dry, out-of-the-cave spot at least min (and at most max) units from every one of `from` */
function relaxSpot(from,min=0,max=Infinity){const W=G.w;let best=null,bd=-1;
  // a ring close by (the bike next to you) is looked for round the first place; anywhere else, among all the open tiles
  const near=max<1e6&&from.length;for(let i=0;i<(near?600:400);i++){let c;if(near){const a=Math.random()*TAU,d=min+Math.random()*(max-min);c=idx(clamp((from[0].x+Math.cos(a)*d)/T|0,0,MW-1),clamp((from[0].y+Math.sin(a)*d)/T|0,0,MH-1))}else c=pick(W.open);
    const tx=c%MW,ty=c/MW|0;if(tx<3||ty<3||tx>MW-4||ty>MH-4||W.ground[c]===3||W.ground[c]===4||W.thicket&&W.thicket[c])continue;
    const o={x:(tx+.5)*T,y:(ty+.5)*T};if(inCave(o)||blocked(o.x,o.y,16)||hardIn(o.x,o.y,near&&i<450?46:16)/* room to walk round the bike */)continue;const d=from.length?Math.min(...from.map(f=>Math.hypot(f.x-o.x,f.y-o.y))):0;
    if(d>=min&&d<=max)return o;if(d<=max&&d>bd){bd=d;best=o}}
  return best||freeSpot((MW/2|0)*T,(MH/2|0)*T)}
function relaxRun(name){G=baseState(false);G.p=freshPlayer(name);G.p.weapon='fists';G.p.weapons=['fists'];G.players=[G.p];recalc();relaxEnter();fillUp(G.p)}
function relaxEnter(){const p=G.p,P=RELAX.place;G.relax={t:0,found:false,together:false,cue:null};
  G.stage=1;G.seed=stagePlan(1).seed;setMapSize(STAGE_MW,STAGE_MH);G.w=stageMap(1,G.seed);
  // only the lamp posts that took the place of the open fires: Stage 1's others are not here
  G.w.posts=G.w.fires;G.w.benches=G.w.benches.filter(o=>o.was);
  G.enemies=[];G.shots=[];G.loot=[];G.fx=[];G.texts=[];G.npcs=[];G.props=[];G.decals=[];G.hazards=[];G.side=[];G.graves=[];G.boss=null;G.arena=null;G.flesh=null;G.chain={n:0,t:0,tier:null};G.link=null;G.killsStage=0;G.spawnT=0;G.clearPending=0;G.hope=G.hopeMax=G.hopeSpent=0;
  G.obj={i:0,done:false,steps:[]};G.hour=RELAX.hour;G.wx=wxStageRoll();G.wxN=wxNight(G.hour);G.wxT=0;placeInStage(1);G.banner=null;
  const me=relaxSpot([]);p.x=me.x;p.y=me.y;p.fz=0;p.bike=false;p.face=p.moveA=Math.random()*TAU;
  const b=relaxSpot([me],P.bikeMin,P.bikeMax),m=relaxSpot([me,b],P.mateMin);
  G.relax.bike={x:b.x,y:b.y,a:Math.random()*TAU,v:0,z:0,vz:0,rider:0,go:null,mount:0,off:false,offT:0,mate:false,mateT:0,mateOff:false,landing:false,fly:false,up:false,flyT:0,upT:0,tier:0,holdT:0,pushT:0,back:false,backT:0,taps:0,tapT:0,upWas:false,fast:false,turnV:0,bank:0,pitch:0,ped:0,spin:0};
  G.relax.mate={name:'Friend',art:RELAX.mate.art,x:m.x,y:m.y,r:9,home:{x:m.x,y:m.y},dx:0,dy:1,walk:0,moving:false,follow:false,seat:false,z:0,wt:2};
  G.cam={x:p.x,y:p.y};updateFlow()}
/* the player's own wishes this frame: where to go, and up or down (Shift runs on foot) */
function relaxInput(){const e=typeof cineVec==='function'?cineVec():null,v=e||moveVec(),t=typeof relaxPadIn==='function'?relaxPadIn():{};return{x:v.x,y:v.y,up:keys.has('Space')||!!t.up,down:keys.has('ShiftLeft')||keys.has('ShiftRight')||keys.has('KeyC')||!!t.down,/* the Fly button on touch screens: one tap for the three of Space */fly:!!t.fly,/* third and first person: S backs the bike up in a straight line */back:!e&&typeof tpWant==='function'&&tpWant()&&(keys.has('KeyS')||keys.has('ArrowDown')||joy.on&&(joy.ry||0)>.7&&Math.abs(joy.rx||0)<.5)}}
function relaxUpdate(dt,inp){const R=G.relax,p=G.p;if(typeof exSlow==='function')dt*=exSlow();G.t+=dt;R.t+=dt;G.hour=RELAX.hour;wxStep(dt);
  for(const c of G.w.cars){if(c.v){c.y+=c.s*dt;if(c.y<-60)c.y=MH*T+60;if(c.y>MH*T+60)c.y=-60}else{c.x+=c.s*dt;if(c.x<-60)c.x=MW*T+60;if(c.x>MW*T+60)c.x=-60}}
  /* explore mode (explore.js) moves the hero that is played, with C1 and C2 on their bench */if(!(R.ex&&typeof exRules==='function'&&exRules(dt,inp))){relaxPlayer(p,dt,inp||relaxInput());relaxMate(dt)}
  if(p.lx!==undefined&&dt>0){p.vx=(p.x-p.lx)/dt;p.vy=(p.y-p.ly)/dt}p.lx=p.x;p.ly=p.y;
  tickFx(dt);if(G.banner){G.banner.t-=dt;if(G.banner.t<=0)G.banner=null}}
function relaxPlayer(p,dt,inp){const b=G.relax.bike;p.inv=p.swing=p.atkT=p.dashT=0;p.guard=false;
  if(b.rider){bikeStep(p,b,dt,inp);return}
  // on a bench: Space or a push of the walking keys gets him up as well as E
  if(p.sit){const tap=!!inp.up&&!p.upWas;p.upWas=!!inp.up;if(sitStep(p,dt,inp,tap,false)){p.rvx=p.rvy=p.rxU=0;return}}
  p.fz=0;p.bike=false;if(b.go){relaxGetOn(p,b,dt,inp);return}
  const v=relaxPace(p,inp.x,inp.y,RELAX.walk*relaxWet(p)*(inp.down?RELAX.run:1),dt);walkStep(p,v.x*dt,v.y*dt,dt);
  // Space jumps: the same crouch, rise and fall as the third-person jump (JUMP, jumpStep), one jump for each press
  const tap=!!inp.up&&!p.upWas;p.upWas=!!inp.up;if(tap&&!airborne(p)&&!(p.jcT>0)&&!(p.landT>.06)&&!relaxSwims(p))p.jcT=JUMP.crouch;jumpStep(p,dt);
  p.moving=!!(inp.x||inp.y);p.sprint=p.moving&&inp.down;if(p.moving){p.walk+=dt*11*(p.sprint?1.3:1);p.moveA=Math.atan2(inp.y,inp.x);p.face=p.moveA}}
/* in the water: how much of the speed on land is left; swimming, a step from the shore (SWIM) */
const relaxWet=o=>wetAt(o.x,o.y)&&!(o.jumpT>0)&&!(o.lz>0)?RELAX.water.foot:1,relaxSwims=o=>!(o.jumpT>0)&&!(o.lz>0)&&deepAt(o.x,o.y);
/* C1's walk on foot: heavy at first, then lighter, and heavy again after a stop or a sharp turn back (RELAX.heavy). Returns the speed now */
function relaxPace(p,ix,iy,top,dt){const H=RELAX.heavy,push=Math.min(1,Math.hypot(ix,iy)),on=push>.1,vx=p.rvx||0,vy=p.rvy||0,v=Math.hypot(vx,vy);
  let u=clamp((p.rxU||0)+(on?dt/H.up:-dt/H.rest),0,1);if(on&&v>20&&(vx*ix+vy*iy)/(v*push)<-.2)u*=Math.exp(-dt*7);p.rxU=u;
  const e=relaxSoft(u),want=on?top*(H.low+(1-H.low)*e):0,k=1-Math.exp(-dt*(on?H.start+(H.easy-H.start)*e:H.stop));
  let x=vx+(ix*want-vx)*k,y=vy+(iy*want-vy)*k;if(!on&&Math.hypot(x,y)<3)x=y=0;p.rvx=x;p.rvy=y;return{x,y}}
/* the bike's own sides: f ahead, l to its left, in the world */
const bikeSpot=(b,f,l)=>{const c=Math.cos(b.a),s=Math.sin(b.a);return{x:b.x+c*f+s*l,y:b.y+s*f-c*l}};
/* the bodies are drawn smaller in third person (effects3d.js vxBodyK): they get on and off where they are seen, not further out */
const relaxBodyK=()=>typeof vxBodyK==='function'?vxBodyK():1;
/* E near the bike: C1 walks round it to its left side, where he climbs on (a new push of the walking keys changes his mind) */
function relaxGetOn(p,b,dt,inp){const g=b.go,F=RELAX.bike,push=Math.hypot(inp.x,inp.y)>.1;g.t+=dt;if(!push)g.free=true;else if(g.free){b.go=null;return}
  const c=Math.cos(b.a),s=Math.sin(b.a),dx=p.x-b.x,dy=p.y-b.y,f=dx*c+dy*s,l=dx*s-dy*c,to=l<6?f>16?bikeSpot(b,Math.max(f,30),F.side):f>-28?bikeSpot(b,-36,Math.min(l,-12)):bikeSpot(b,-36,F.side):bikeSpot(b,0,F.side),d=Math.hypot(to.x-p.x,to.y-p.y);
  if(l>=6&&d<4||g.t>(wetAt(p.x,p.y)||wetAt(b.x,b.y)?RELAX.water.on:3)){b.go=null;b.rider=1;b.mount=F.on;b.v=0;p.x=b.x;p.y=b.y;p.bike=true;p.moving=false;p.jumpT=0;p.rvx=p.rvy=p.rxU=0;p.lz=p.lv=p.jcT=0;p.face=p.moveA=b.a;b.upWas=!!p.upWas;return}
  const v=relaxPace(p,(to.x-p.x)/(d||1),(to.y-p.y)/(d||1),RELAX.walk*relaxWet(p)*(l>=6&&d<20?.6:1),dt),q=Math.min(1,d/Math.max(.01,Math.hypot(v.x,v.y)*dt));walkStep(p,v.x*dt*q,v.y*dt*q,dt);jumpStep(p,dt);
  p.moving=true;p.sprint=false;p.walk+=dt*11;p.moveA=p.face=l>=6&&d<12?b.a:Math.atan2(v.y,v.x)}
/* The bike: it steers toward where you push, in curves (it cannot turn on the spot), gathers speed slowly and rolls to a stop when you let
   go. Three speeds: riding, Space held (tier 1) and Space held for bike.swayT seconds (tier 2, which rocks from side to side). Pushed the
   other way while it stands, it rolls back: straight for as long as you hold S in third person, else for a moment before its tail swings
   round to face your way. With the friend on the back, fly.taps quick taps of Space (each within fly.tapGap of the last) fly it: the wings
   open first (fly.open), then it lifts by itself. Flying, push to go forward and to turn, and hold Space to climb, up to fly.ceil. Let go of
   Space and it glides: nearly level at first, then sinking a little faster all the time, always moving forward, down to the ground if you do
   nothing. Shift comes down sooner (fly.sink). Every rise and fall eases in, and near the ground it falls slower and slower (fly.flare), so it
   touches gently and rolls on (fly.roll). It never comes down onto a wall or a tree (with one below or just ahead it floats at fly.clear until it is over open ground), above fly.clear
   it flies over everything but the watchtower, and it keeps fly.edge tiles inside the map's edge. */
const wrapTo=a=>((a+Math.PI)%TAU+TAU)%TAU-Math.PI;
/* something solid on the way within t seconds; and close to the edge of the map, heading out */
function relaxAhead(b,t){const c=Math.cos(b.a),s=Math.sin(b.a),l=b.v*t;for(let d=20;d<=l;d+=20)if(blocked(b.x+c*d,b.y+s*d,16))return true;return false}
function relaxEdge(b){const m=(RELAX.fly.edge+3)*T,x=b.x+Math.cos(b.a)*b.v,y=b.y+Math.sin(b.a)*b.v;return x<m||y<m||x>MW*T-m||y>MH*T-m}
/* the nearest open ground to come down on, inside the edge it may not fly past and outside the ring the watchtower pushes it out of
   (a place inside that ring held it in the air for ever, Z-298). Beside the tower it looks away from it first */
function relaxLandSpot(b){const m=RELAX.fly.edge*T,cx=MW*T/2-b.x,cy=MH*T/2-b.y,d=Math.hypot(cx,cy)||1,w=G.tw,R=WATCH.r+24,ex=w?b.x-w.x:0,ey=w?b.y-w.y:0,e=Math.hypot(ex,ey)||1,ways=w&&e<R?[[ex/e,ey/e],[cx/d,cy/d]]:[[cx/d,cy/d]];let q=null;
  for(const [ux,uy] of ways)for(let k=0;k<30;k++){q=freeSpot(b.x+ux*k*T,b.y+uy*k*T,16);if(q.x>=m&&q.y>=m&&q.x<=MW*T-m&&q.y<=MH*T-m&&!(w&&Math.hypot(q.x-w.x,q.y-w.y)<R))return q}return q}
function bikeStep(p,b,dt,inp){const F=RELAX.bike,L=RELAX.fly,Q=RELAX.water,air=b.z>0,wet=!air&&!(b.hop>0)&&wetAt(b.x,b.y),held=b.mount>0||b.off||b.mateT>0;b.mateT=Math.max(0,(b.mateT||0)-dt);let push=!held&&Math.hypot(inp.x,inp.y)>.1,da=0;
  const tap=!!inp.up&&!b.upWas;b.upWas=!!inp.up;b.tapT=Math.max(0,(b.tapT||0)-dt);
  if((tap||inp.fly)&&!held){b.taps=inp.fly?L.taps:(b.tapT>0?b.taps||0:0)+1;b.tapT=L.tapGap;if(b.taps>=L.taps){b.taps=0;if(b.mate&&!b.fly&&!b.landing){b.fly=true;b.up=false;b.flyT=b.upT=b.glT=0;b.vz=b.cv=0}}}
  b.mount=Math.max(0,b.mount-dt);
  // steering: the way you push, or backing up when it stands and you push behind it
  if(push){da=((Math.atan2(inp.y,inp.x)-b.a+Math.PI)%TAU+TAU)%TAU-Math.PI;const behind=Math.abs(da)>(b.back?1.5:2.3);
    if(!air&&!b.fly&&(inp.back&&Math.abs(da)>1.5||behind&&(b.back||Math.abs(b.v)<14))){if(!b.back){b.back=true;b.backT=0}}else b.back=false}else b.back=false;
  if(b.back)b.backT+=dt;const k0=Math.min(1,Math.abs(b.v)/90),swing=b.back&&!inp.back&&b.backT>.8;
  const most=air?L.turn:b.back?(swing?F.swing:0):F.turn*(.25+.75*k0),edge=air&&!push&&relaxEdge(b),want=push?clamp(da*F.steer,-most,most):edge?clamp(wrapTo(Math.atan2(MH*T/2-b.y,MW*T/2-b.x)-b.a),-1,1)*L.turn*.7:0;
  b.turnV+=(want-b.turnV)*(1-Math.exp(-dt*(air?F.grip*.5:F.grip)));if(Math.abs(b.turnV)<1e-4)b.turnV=0;b.a=((b.a+b.turnV*dt)%TAU+TAU)%TAU;
  // speed: Space held, and for how long
  b.fast=!air&&!b.fly&&push&&!b.back&&!!inp.up;b.holdT=b.fast?b.holdT+dt:0;b.tier=b.fast?b.holdT>=F.swayT?2:1:0;b.pushT=push?Math.min(F.heave,b.pushT+dt):Math.max(0,b.pushT-dt*2);
  b.rollT=air?0:Math.min(9,(b.rollT===undefined?9:b.rollT)+dt);const grip=.3+.7*relaxSoft(b.rollT/L.roll),cruise=air&&b.glT>0?(b.landing?(b.landTo||blocked(b.x,b.y,16)||relaxAhead(b,.8)?0:L.cruise*.6):L.cruise)*relaxSoft(b.glT/2):0;
  const goal=!push||b.landing?cruise:b.back?-F.back:/* a turn costs no speed (owner 2026-12-22) */(air?L.top:[F.top,F.fast,F.sway][b.tier]*(wet?Q.bike:1)),heave=.3+.7*relaxSoft(b.pushT/F.heave);
  if(b.v<goal)b.v=Math.min(goal,b.v+(b.v<0?F.brake:F.acc*heave*(1-.55*clamp(b.v/F.sway,0,1)))*dt);
  else b.v=Math.max(goal,b.v-(b.off||b.mateT>0?F.brake*(relaxAhead(b,1.2)?1:.25+.75*relaxSoft(b.rollT/L.roll)):b.back&&b.v>0?F.brake:push&&!b.back?F.coast*1.6:b.back?F.coast:F.coast*(air?.5:1)+F.drag*b.v)*(air||b.back?1:grip)*dt);
  if(!push&&b.v<0)b.v=0;
  // the water slows it down smoothly to its pace there
  if(wet&&b.v>0)b.v+=(Math.min(b.v,push?Math.max(goal,0):0)-b.v)*(1-Math.exp(-dt*Q.drag*(push?1:.35)));
  // off: it stops, the friend climbs down on its right, and a moment later C1 on its left
  if(b.off&&!(b.z>0)){if(b.v<4){b.v=0;const M=RELAX.mate;if(b.mate&&!b.mateOff){b.mateOff=true;b.mateT=M.off;G.relax.mate.side=-1}else if(b.mate&&!(b.mateT>0))relaxDropMate();if(!b.mate||b.mateT<=M.off-M.ahead)b.offT+=dt;if(b.offT>=F.off){relaxGetOff();return}}}
  if(b.fly&&b.mate){b.flyT+=dt;
    if(!b.up){if(inp.down||b.off)b.fly=false;else if(b.flyT>=L.open){b.up=true;b.upT=0}}
    if(b.up){b.upT+=dt;const rising=inp.up||b.upT<L.riseT,down=b.landing||inp.down&&b.upT>.4;
      // glT: how long it has been gliding. It floats first (fly.float seconds), then sinks a little faster all the time (over fly.fade seconds)
      b.glT=down?Math.max(b.glT||0,L.float+L.fade*.4):rising?0:(b.glT||0)+dt;
      const wz=down?-L.sink:inp.up?Math.max(L.rise*(b.upT<L.riseT?1:0),L.climb*(.55+.45*Math.min(1,b.v/L.top)))*relaxSoft(b.upT/1.4):rising?L.rise*relaxSoft(b.upT/1.4):-L.level-(L.glide-L.level)*relaxSoft((b.glT-L.float)/L.fade);
      b.cv=(b.cv||0)+(wz-(b.cv||0))*(1-Math.exp(-dt*L.ease));
      // the flare: the nearer the ground, the slower it may fall. Over trees and walls, or with one just ahead, the ground is fly.clear up
      const under=blocked(b.x,b.y,16),floor=under||!b.landing&&relaxAhead(b,L.look)?L.clear:0,h=b.z-floor,to=h<0?Math.max(b.cv,Math.min(L.climb*.7,-h*2.2)):Math.max(b.cv,-(floor?0:L.touch)-h*L.flare),z0=b.z;
      b.vz+=(to-b.vz)*(1-Math.exp(-dt*(h<0?3.5:9)));if(to>b.cv)b.cv=to;b.z=clamp(b.z+b.vz*dt,0,L.ceil);if(b.z>=L.ceil&&b.vz>0)b.vz=b.cv=0;
      if(under&&b.vz<0&&b.z<L.clear){b.z=Math.min(z0,L.clear);b.vz=b.cv=0}
      // landing (E) over a wall or trees: it drifts by itself to the nearest open ground, at fly.drift a second,
      // and stays over that place until it is down (its own glide used to carry it back over the trees, for ever)
      if(b.landing&&(b.landTo||b.z<=L.clear+1&&blocked(b.x,b.y,16))){if(!b.landTo||blocked(b.landTo.x,b.landTo.y,16))b.landTo=relaxLandSpot(b);const ex=b.landTo.x-b.x,ey=b.landTo.y-b.y,ed=Math.hypot(ex,ey),st=Math.min(ed,L.drift*dt);if(ed>.5){b.x+=ex/ed*st;b.y+=ey/ed*st;b.a+=clamp(((Math.atan2(ey,ex)-b.a+Math.PI)%TAU+TAU)%TAU-Math.PI,-L.turn*dt,L.turn*dt)}b.v*=Math.exp(-dt*3)}else b.landTo=null
      if(b.z<=0&&b.upT>.6){b.z=0;b.vz=0;b.fly=b.up=false;if(b.landing){b.landing=false;b.off=true;b.offT=0}}}}
  else{b.fly=b.up=false;b.z=0;b.vz=0;if(b.landing){b.landing=false;b.off=true;b.offT=0}}
  const dx=Math.cos(b.a)*b.v*dt,dy=Math.sin(b.a)*b.v*dt;p.x=b.x;p.y=b.y;/* walkStep reads a lift as standing on the watchtower and would hold the bike still */p.fz=0;
  if(b.z>L.clear){p.x+=dx;p.y+=dy;p.jumpT=0}
  else if(b.z>L.low){p.jumpT=0;move(p,dx,dy)}
  else{const ox=p.x,oy=p.y;p.jumpT=p.jumpP=0;b.hopGap=Math.max(0,(b.hopGap||0)-dt);
    // the shore: riding at it, in or out, it hops over by itself (backing up, or rolling out slowly, it just rolls through)
    if(b.hop>0){b.hop=Math.max(0,b.hop-dt);if(!b.hop)b.hopGap=Q.gap}
    else if(!b.back&&!b.fly&&!(b.z>0)&&!(b.hopGap>0)&&(push||b.v>Q.hopV)&&b.v>8){const l=Math.max(12,b.v*Q.hop*.5);if(rimAt(b.x+Math.cos(b.a)*l,b.y+Math.sin(b.a)*l,wetAt(b.x,b.y)))b.hop=Q.hop}
    const q=b.hop>0?Math.max(1,Q.hopV/Math.max(8,b.v)):1;move(p,dx*q,dy*q);const got=Math.hypot(p.x-ox,p.y-oy),wish=Math.hypot(dx,dy);if(wish>.3&&got<wish*.4)b.v*=Math.pow(.02,dt)}
  if(b.z>0){p.x=clamp(p.x,L.edge*T,(MW-L.edge)*T);p.y=clamp(p.y,L.edge*T,(MH-L.edge)*T);
    // the watchtower: round it below its top, over it above
    const w=G.tw,R=WATCH.r+20,top=WATCH.h+24;if(w){const ex=p.x-w.x,ey=p.y-w.y,d=Math.hypot(ex,ey)||1;if(d<R){if(b.z>=top-8&&!b.landing){b.z=Math.max(b.z,top);if(b.vz<0)b.vz=0}else{const q=Math.min(R-d,Math.max(L.drift,Math.abs(b.v)*1.2)*dt);p.x+=ex/d*q;p.y+=ey/d*q;if(b.z>L.clear&&b.z>=top-30){b.z=Math.max(b.z,top-30);if(b.vz<0)b.vz=0}}}}}
  b.x=p.x;b.y=p.y;p.fz=b.z;p.bike=true;p.moving=false;p.sprint=false;p.moveA=p.face=b.a;
  // for drawing: pedals turn while pushing on the ground (or climbing), wheels with the speed; it leans into turns and tips up as it climbs
  if(push&&!b.back&&(!air||b.vz>10))b.ped+=dt*(2+b.v/60);b.spin+=b.v*dt/9;
  b.bank+=(clamp(-b.turnV*b.v/1100,-.45,.45)-b.bank)*Math.min(1,dt*5);{const w=RELAX.tilt.soft;b.pitchV=(b.pitchV||0)+((bikeTilt(b,inp)-b.pitch)*w*w-2*w*(b.pitchV||0))*Math.min(dt,.05);b.pitch+=b.pitchV*Math.min(dt,.05)}}
function bikeTilt(b,inp){const K=RELAX.tilt;if(!b.fly||!b.up)return 0;const up=clamp(b.vz/300,0,K.most);if(!(b.glT>0))return Math.max(up,K.up*relaxSoft(b.upT/1.4));
  const dn=inp.down||b.landing?K.dive:K.down*relaxSoft((b.glT-K.level)/K.tip);return up-(up>.02?0:dn*(K.hold+(1-K.hold)*clamp(-b.vz/15,0,1))*relaxSoft(b.z/K.near))+(b.vz<-2?.13*(1-relaxSoft(b.z/55)):0)}
/* C2 gets on: she counts as on the bike at once, and it stands still while she climbs (b.mateT), from the side she stands on (m.side: 1 its left) */
function relaxSeat(){const R=G.relax,m=R.mate,b=R.bike;b.mateOff=false;b.mateT=b.z>0?0:RELAX.mate.on;m.side=(m.x-b.x)*Math.sin(b.a)-(m.y-b.y)*Math.cos(b.a)>0?1:-1;m.boardT=0;m.seat=true;m.follow=true;b.mate=true;m.moving=false;if(!R.together){R.together=true;R.cue=R.cue||'together'}}
function relaxDropMate(){const R=G.relax,b=R.bike,m=R.mate,k=relaxBodyK(),o=bikeSpot(b,-RELAX.mate.behind*k,-RELAX.mate.side*k),q=freeSpot(o.x,o.y,9);b.mate=b.mateOff=false;b.mateT=0;m.dx=Math.cos(b.a);m.dy=Math.sin(b.a);m.seat=false;m.z=0;m.v=0;m.x=q.x;m.y=q.y}
function relaxGetOff(){const R=G.relax,b=R.bike,p=G.p,o=bikeSpot(b,0,RELAX.bike.side*relaxBodyK());if(b.mate)relaxDropMate();Object.assign(b,{rider:0,mount:0,off:false,offT:0,v:0,vz:0,z:0,landing:false,fly:false,up:false,hop:0,fast:false,back:false,turnV:0,tier:0,holdT:0,pushT:0});p.upWas=b.upWas;p.bike=false;p.fz=0;p.rvx=p.rvy=p.rxU=0;
  const a=freeSpot(o.x,o.y,13);p.x=a.x;p.y=a.y}
/* E: near the bike, walk to its side and climb on (the friend hops on once he sits); on it, stop and climb off; in the air, come down first
   and get off on landing; again on the way to it, never mind */
function relaxRide(){const R=G.relax;if(!R)return'';const b=R.bike,p=G.p;
  if(b.rider){if(b.off||b.mount>0||b.mateT>0)return'wait';if(b.z>0){b.landing=true;return'land'}b.off=true;b.offT=0;return'off'}
  if(b.go){b.go=null;return'off'}
  if(Math.hypot(p.x-b.x,p.y-b.y)>RELAX.bike.reach)return'far';
  b.go={t:0,free:false};return'on'}
/* Q: ask the friend to follow, when close enough. The first time is the moment of finding them, and the page plays its song (cue) */
function relaxCall(){const R=G.relax;if(!R)return'';const m=R.mate,p=G.p;if(m.follow)return'already';
  if(Math.hypot(p.x-m.x,p.y-m.y)>RELAX.mate.callR)return'far';m.follow=true;m.wt=0;m.hold=RELAX.mate.wave;if(!R.found){R.found=true;R.cue='found'}return'follow'}
/* He waves from a bench: she waves back, comes over and sits down beside him, from as far as mate.sitR; she gets up when he does */
function relaxSitCall(){const R=G.relax,m=R.mate,p=G.p;if(!(p.sit>0)||p.sit>1000||m.seat||m.sit||m.toSit||Math.hypot(p.x-m.x,p.y-m.y)>RELAX.mate.sitR)return false;m.follow=true;m.wt=0;m.hold=RELAX.mate.wave;m.toSit=((p.sit-1)^1)+1;m.sitT=0;if(!R.found){R.found=true;R.cue=R.cue||'found'}return true}
/* the walk to her end of the bench: round it when she comes from behind, never through it or over his feet */
function relaxToSeat(m,p,dt){const M=RELAX.mate,n=m.toSit-1,o=benches()[n>>1];if(!o||!(p.sit>0)||G.relax.bike.rider){m.toSit=0;return false}m.sitT+=dt;const k=relaxBodyK(),s=benchSeat(o,n&1,k),mid=benchMid(o,k),c=Math.cos(o.a),e=Math.sin(o.a),sd=n&1?1:-1,f=(m.x-mid.x)*c+(m.y-mid.y)*e,l=(-(m.x-mid.x)*e+(m.y-mid.y)*c)*sd,
    spot=(a,b)=>({x:mid.x+c*a-e*b*sd,y:mid.y+e*a+c*b*sd}),end=spot(20*k,BENCH.seat*k),to=f<12*k&&l<48*k?spot(Math.min(f,0),56*k):f<12*k?spot(24*k,50*k):l<0&&f<44*k?spot(48*k,Math.min(0,l+20*k)):end,x=to.x-m.x,y=to.y-m.y,q=Math.hypot(x,y);
  if(to===end&&q<4||m.sitT>14){if(q>=4){m.x=end.x;m.y=end.y}m.sit=m.toSit;m.toSit=0;m.v=0;m.moving=false;return true}
  m.v=(m.v||0)+(Math.min(M.walk*(q>120?1.7:1),(to===end?14:46)+q*3)*relaxWet(m)-(m.v||0))*(1-Math.exp(-dt*4));const g=Math.min(m.v*dt,q);m.dx=x/(q||1);m.dy=y/(q||1);walkStep(m,m.dx*g,m.dy*g,dt);m.walk+=dt*8;m.moving=true;return true}
/* C2 is never steered: waits near home until asked (hold: standing to wave back at C1); then walks after C1 (runs when far, comes over if left far behind), and hops on a slow bike */
function relaxMate(dt){const R=G.relax,m=R.mate,b=R.bike,p=G.p,M=RELAX.mate;
  if(m.seat){const c=Math.cos(b.a),s=Math.sin(b.a);m.x=b.x-c*13;m.y=b.y-s*13;m.z=b.z;m.dx=c;m.dy=s;m.moving=false;m.v=0;return}m.z=0;
  if(m.sit){if(m.sit>0&&!(p.sit>0)){/* a moment after him */m.sitW=(m.sitW||0)+dt;if(m.sitW>.25)sitUp(m)}else m.sitW=0;const s=sitAt(m);if(s){m.dx=Math.cos(s.a);m.dy=Math.sin(s.a)}m.v=0;m.hold=0;sitHold(m,dt);return}
  if(m.hold>0){m.hold-=dt;m.moving=false;m.v=0;const x=p.x-m.x,y=p.y-m.y,q=Math.hypot(x,y);if(q>1){m.dx=x/q;m.dy=y/q}return}
  if(m.toSit&&relaxToSeat(m,p,dt))return;
  if(!m.follow){m.wt-=dt;if(m.wt<=0){m.wt=rnd(3,7);const a=Math.random()*TAU,far=Math.hypot(m.x-m.home.x,m.y-m.home.y)>50;m.go=Math.random()<.45||far?far?Math.atan2(m.home.y-m.y,m.home.x-m.x):a:null;m.goT=rnd(.8,1.8)}
    if(m.go!==null&&m.go!==undefined&&m.goT>0){m.goT-=dt;m.dx=Math.cos(m.go);m.dy=Math.sin(m.go);move(m,m.dx*30*dt,m.dy*30*dt);m.walk+=dt*5;m.moving=true}else m.moving=false;return}
  const t=b.rider?b:p,d=Math.hypot(t.x-m.x,t.y-m.y);
  // a slow bike close by: she walks to the side of the child seat she is on, turns to face the way it does, and climbs on
  if(b.rider&&!b.mate&&!b.off&&b.z<=0&&Math.abs(b.v)<M.boardV&&d<M.board+(m.boardT>0?16:0)){m.boardT=(m.boardT||0)+dt;
    const l=(m.x-b.x)*Math.sin(b.a)-(m.y-b.y)*Math.cos(b.a)>0?1:-1,k=relaxBodyK(),o=bikeSpot(b,-M.behind*k,l*M.side*k),x=o.x-m.x,y=o.y-m.y,q=Math.hypot(x,y);
    if(!(b.mount>0)&&(q<M.reach||m.boardT>M.wait+RELAX.bike.on)){relaxSeat();return}
    if(q<M.reach*.6){m.moving=false;m.v=0}else{m.v=(m.v||0)+(Math.abs(b.v)+Math.min(M.walk,16+q*3)-(m.v||0))*(1-Math.exp(-dt*6));const s=Math.min(m.v*dt,q);walkStep(m,x/q*s,y/q*s,dt);m.walk+=dt*8;m.moving=true}
    if(q<14){m.dx=Math.cos(b.a);m.dy=Math.sin(b.a)}else{m.dx=x/q;m.dy=y/q}return}m.boardT=0;
  if(d>M.lost){const a=Math.atan2(m.y-t.y,m.x-t.x),q=freeSpot(t.x+Math.cos(a)*160,t.y+Math.sin(a)*160,9);m.x=q.x;m.y=q.y;return}
  const keep=b.rider?M.board*.6:M.keep;if(d<=keep){m.moving=false;m.v=0;return}
  // the pace eases up from a stand and down again as they arrive
  m.v=(m.v||0)+(Math.min(d>260?M.run:M.walk*(d>120?1.7:1),14+(d-keep)*3)*relaxWet(m)-(m.v||0))*(1-Math.exp(-dt*3.2));const sp=m.v,a=Math.atan2(t.y-m.y,t.x-m.x),s=Math.min(sp*dt,d-keep);m.dx=Math.cos(a);m.dy=Math.sin(a);const ox=m.x,oy=m.y;walkStep(m,m.dx*s,m.dy*s,dt);m.walk+=dt*(sp>200?13:8);m.moving=true;
  // a wall or a tree in the way (they do not find paths): after a moment stuck they step round to a free spot beside you
  m.stuck=Math.hypot(m.x-ox,m.y-oy)<s*.25?(m.stuck||0)+dt:0;if(m.stuck>M.stuck){m.stuck=0;const q=freeSpot(t.x-Math.cos(a)*keep,t.y-Math.sin(a)*keep,9);m.x=q.x;m.y=q.y}}
/* Stage 7: rust weakens armor at night; disabled golems rebuild until their parts are destroyed. */
const RUST={gain:1.5,clean:4,max:50,repair:8,rebuild:10,golemCap:2};
function rustStep(p,dt){if(G.stage!==7||p.deadT>0||p.respawnT>0)return;const night=dn().id==='night',safe=havenDist(p)<HAVEN.safeR&&!(G.swarm&&G.swarm.breakT<=0);p.rust=clamp((p.rust||0)+(night&&!safe?RUST.gain:-RUST.clean)*dt,0,RUST.max)}
function spawnScrapGolem(){const e=spawnMob(500,null,true);if(!e)return null;e.scrapGolem=true;e.role='brute';e.hp*=1.4;e.maxHp*=1.4;e.sp*=.8;e.aware=true;return e}
const scrapGolemDue=()=>G.stage===7&&G.enemies.filter(e=>!e.dead&&e.scrapGolem).length<Math.round(RUST.golemCap*partyCrowd())&&spawnScrapGolem();
function clearScrap(){G.props=G.props.filter(c=>c.kind!=='scrapPart')}
function scrapSpot(e,dx,other){let best=null,bd=Infinity;for(const i of G.w.open){const o={x:(i%MW+.5)*T,y:((i/MW|0)+.5)*T};if(blocked(o.x,o.y,14)||other&&dist(o,other)<35||G.arena&&dist(o,G.arena)>G.arena.r-14)continue;const d=Math.hypot(o.x-e.x-dx,o.y-e.y);if(d<bd){bd=d;best=o}}return best||{x:e.x,y:e.y}}
function scrapDisable(e){if(e.scrapDown)return;e.hp=0;e.scrapDown=true;e.scrapT=RUST.rebuild;e.flash=0;e.wind=0;e.rotT=0;e.moving=false;const a=scrapSpot(e,-34),b=scrapSpot(e,34,a);for(const o of[a,b])addProp('scrapPart',o.x,o.y,14,{golem:e});text(e.x,e.y-90,'BREAK THE PARTS','#ffd080',true);G.banner={t:2.5,a:'Scrap Golem down',b:soloPlay()?'Break both parts before it rebuilds':'Two players must break its parts'};sfx('boom')}
function scrapPartHit(c,p){if(!c||c.done||!c.golem||!c.golem.scrapDown)return false;const e=c.golem,parts=G.props.filter(x=>x.kind==='scrapPart'&&x.golem===e),id=p.id||1,other=parts.find(x=>x!==c&&x.done);if(other&&other.by===id&&G.players.filter(q=>!(q.deadT>0||q.respawnT>0)).length>1){text(c.x,c.y-45,'ALLY NEEDED','#ffd080',true);return false}c.done=true;c.by=id;burst(c.x,c.y,'#d6b685',8,80);if(parts.length===2&&parts.every(x=>x.done)){for(const part of parts){const q=G.players.find(q=>(q.id||1)===part.by);if(q)achievementUnlock(q,'scrap')}G.props=G.props.filter(x=>x.golem!==e);e.scrapFinished=true;e.scrapDown=false;const me=G.p;G.p=p;killEnemy(e);G.p=me}return true}
function scrapTick(dt){for(const e of G.enemies){if(!e.scrapDown||e.dead)continue;e.scrapT-=dt;if(e.scrapT<=0){e.scrapDown=false;e.hp=e.maxHp*.5;e.cd=1;e.wind=0;G.props=G.props.filter(c=>c.golem!==e);text(e.x,e.y-90,'REBUILT','#ffd080',true)}}}
/* Stage 6: unstable floor warns before it collapses and reforms after a short time. */
const VALE={first:12,interval:11,warning:2,hole:4,radius:58,damage:2,fallCooldown:1,shieldCap:2};
function clearVale(){G.props=G.props.filter(o=>o.kind!=='collapse');G.valeT=VALE.first;for(const q of G.players)q.fallT=0}
function valeLanding(q,c){let best=null,bd=Infinity;for(const i of G.w.open){const o={x:(i%MW+.5)*T,y:((i/MW|0)+.5)*T};if(dist(o,c)<c.r+q.r+16||blocked(o.x,o.y,q.r)||G.arena&&dist(o,G.arena)>G.arena.r-q.r)continue;if(G.props.some(h=>h.kind==='collapse'&&h.by&&dist(o,h)<h.r+q.r+16))continue;const d=dist(o,q);if(d<bd){best=o;bd=d}}return best}
function valeFall(q,c){if(q.deadT>0||q.respawnT>0||q.fallT>0||q.dashT>0||q.fz>0)return false;const o=valeLanding(q,c);if(!o)return false;const me=G.p;G.p=q;hurtPlayer(mobHit(G.stage)*VALE.damage);G.p=me;q.x=o.x;q.y=o.y;q.fallT=VALE.fallCooldown;text(q.x,q.y-80,'FLOOR COLLAPSED','#ffb080',true);return true}
function valeTick(dt){if(G.stage!==6)return;for(const q of G.players)q.fallT=Math.max(0,(q.fallT||0)-dt);G.valeT=(G.valeT===undefined?VALE.first:G.valeT)-dt;if(G.valeT<=0&&!G.clearPending){G.valeT=VALE.interval;const live=G.players.filter(q=>!(q.deadT>0||q.respawnT>0)&&havenDist(q)>300);if(live.length){const q=pick(live);addProp('collapse',q.x,q.y,VALE.radius,{t:VALE.warning});text(q.x,q.y-60,'UNSTABLE FLOOR','#ffcf80',true)}}for(const c of G.props){if(c.kind!=='collapse')continue;c.t-=dt;if(!c.by&&c.t<=0){c.by=1;c.t=VALE.hole;G.fx.push({k:'ring',x:c.x,y:c.y,r:8,to:c.r,t:.35,m:.35,c:'#b59875'});sfx('boom')}if(c.by)for(const q of G.players)if(dist(q,c)<c.r+q.r)valeFall(q,c)}G.props=G.props.filter(c=>c.kind!=='collapse'||c.t>0)}
function spawnShieldbearer(){const e=spawnMob(500,null,true);if(!e)return null;e.role='guard';e.shieldbearer=true;e.method='shield';e.a.melee=true;e.sp*=.85;e.aware=true;return e}
const shieldbearerDue=()=>G.stage===6&&G.enemies.filter(e=>!e.dead&&e.shieldbearer).length<Math.round(VALE.shieldCap*partyCrowd())&&spawnShieldbearer();
/* Stage 5: spores slowly build toxin outside the haven, active vents and clean springs; spore clouds build it faster.
   Full toxin hurts gently (1.5% of life every 2 s) and never takes you below 20% life. Clean springs, scattered over
   the map, clear it fast while you stand in them. */
const SPORE={fill:.5,cloudFill:4,clean:14,drain:.015,every:2,floor:.2,cloudT:8,cloudR:95,bloaterCap:2,fuse:1.2},SPRING={n:8,r:110,clean:25,gap:700};
function springInit(){if(G.stage!==5||G.story)return;const at=[];for(let i=0;i<SPRING.n;i++){let o=null,best=-1;for(let t=0;t<30;t++){const c=propSpot(350,4200),g=Math.min(Infinity,...at.map(s=>Math.hypot(s.x-c.x,s.y-c.y)),Math.hypot(c.x-G.safe.x,c.y-G.safe.y));if(g>SPRING.gap){o=c;break}if(g>best){best=g;o=c}}at.push(o);addProp('spring',o.x,o.y,SPRING.r,{done:true})}}
const inSpring=p=>(G.props||[]).some(v=>v.kind==='spring'&&dist(p,v)<SPRING.r);
function sporeCloud(e){G.hazards.push({x:e.x,y:e.y,r:SPORE.cloudR,t:SPORE.cloudT,from:'e',col:'130,200,65',spore:true});G.fx.push({k:'ring',x:e.x,y:e.y,r:8,to:SPORE.cloudR,t:.4,m:.4,c:'#a8e668'});sfx('boom')}
function toxinStep(p,dt){if(G.stage!==5||p.deadT>0||p.respawnT>0||G.clearPending)return;const spring=inSpring(p),clean=spring||havenDist(p)<HAVEN.safeR+30&&!(G.swarm&&G.swarm.breakT<=0)||(G.props||[]).some(v=>v.kind==='vent'&&v.done&&dist(p,v)<110)||(G.boss&&(G.boss.kit||G.stage)===5&&cleanSporeAt(p));const inCloud=(G.hazards||[]).some(h=>h.spore&&h.t>0&&dist(p,h)<h.r+p.r),before=p.toxin||0;p.toxin=clamp((p.toxin||0)+(clean?-(spring?SPRING.clean:SPORE.clean):SPORE.fill+(inCloud?SPORE.cloudFill:0))*dt,0,100);if(p.toxin>=100){if(before<100)text(p.x,p.y-80,'TOXIN FULL · find a clean spring','#b8ec72',true);p.toxinTick=(p.toxinTick||0)-dt;if(p.toxinTick<=0){p.toxinTick=SPORE.every;if(p.hp>p.s.maxHp*SPORE.floor){const me=G.p;G.p=p;const keep=p.hp;hurtPlayer(p.s.maxHp*SPORE.drain);if(p.hp<p.s.maxHp*SPORE.floor&&keep>=p.s.maxHp*SPORE.floor)p.hp=p.s.maxHp*SPORE.floor;G.p=me}}}else p.toxinTick=0}
function spawnBloater(){const e=spawnMob(500,null,false);if(!e)return null;e.role='bloater';e.hp*=2;e.maxHp*=2;e.sp*=.8;e.aware=true;return e}
const bloaterDue=()=>G.stage===5&&G.enemies.filter(e=>!e.dead&&e.role==='bloater').length<Math.round(SPORE.bloaterCap*partyCrowd())&&spawnBloater();
function spawnLightbreaker(){const e=spawnMob(500,null,false);if(!e)return null;e.role='lightbreaker';e.title='Lightbreaker';e.hp*=WARREN.breakerHp;e.maxHp*=WARREN.breakerHp;e.dmg*=WARREN.breakerDmg;e.sp*=WARREN.breakerSp;e.xp*=2;e.gold*=2;e.elite=true;e.aware=true;return e}
const lightbreakerDue=()=>G.stage===8&&G.enemies.filter(e=>!e.dead&&e.role==='lightbreaker').length<Math.max(1,Math.round(WARREN.breakerCap*partyCrowd()))&&spawnLightbreaker();
function spawnCorruptor(){const e=spawnMob(500,null,false);if(!e)return null;e.role='corruptor';e.title='Corruptor';e.hp*=2.8;e.maxHp*=2.8;e.dmg*=1.2;e.sp*=.82;e.xp*=2.2;e.gold*=2;e.elite=true;e.aware=true;const h=corruptionPatches()[0];if(h){const x=h.x+rnd(-h.r*.35,h.r*.35),y=h.y+rnd(-h.r*.35,h.r*.35),o=freeSpot(x,y,e.r);if(o){e.x=o.x;e.y=o.y}}return e}
const corruptorDue=()=>G.stage===9&&!G.blightBurned&&G.enemies.filter(e=>!e.dead&&e.role==='corruptor').length<Math.max(1,Math.round(BLIGHT.corruptorCap*partyCrowd()))&&spawnCorruptor();
function bloaterAct(e,dt,d,seen){if(e.fuseT>0){e.fuseT-=dt;e.moving=false;if(e.fuseT<=0){sporeCloud(e);e.dead=true}return true}if(seen&&d<e.r+G.p.r+55&&havenDist(G.p)>HAVEN.safeR+40){e.fuseT=SPORE.fuse;text(e.x,e.y-90,'SPORES','#b8ec72',true);G.fx.push({k:'ring',x:e.x,y:e.y,r:8,to:SPORE.cloudR,t:SPORE.fuse,m:SPORE.fuse,c:'#a8e668'});return true}return false}
/* ---------- Stage 3: Duskwater Fen (C-24) ----------
   The water rises and falls on a cycle. It does not slow anybody (owner 2026-12-31; slow was .45, so for most of every 36 seconds
   the whole stage was walked at up to half speed; .1 would be 10% slower at high water). Off the islands, the clearings and bridges Lurkers wait
   under the water, grab a player and drag them away until an ally hits the Lurker. Solo, your own hits free you. */
const TIDE={rise:12,hold:8,fall:8,low:8,slow:0},LURKER={cap:2,grab:60,drag:55,hold:6,bite:.5};
const tideAt=t=>{const c=TIDE.rise+TIDE.hold+TIDE.fall+TIDE.low,u=t%c;return u<TIDE.rise?u/TIDE.rise:u<TIDE.rise+TIDE.hold?1:u<TIDE.rise+TIDE.hold+TIDE.fall?1-(u-TIDE.rise-TIDE.hold)/TIDE.fall:0};
function tideTick(dt){if(!G.w.isle){G.tide=0;return}const was=G.tide||0;G.tideT=(G.tideT||0)+dt;G.tide=tideAt(G.tideT);if(was===0&&G.tide>0)G.banner={t:2.4,a:'The water is rising',b:'Lurkers hunt off the islands'}}
const dryAt=o=>{if(bunkIn(o))return true;const W=G.w,i=idx(clamp(o.x/T|0,0,MW-1),clamp(o.y/T|0,0,MH-1));return !W.isle||!!W.isle[i]||W.ground[i]===2||W.ground[i]===4};
/* One speed rule for the server and for online prediction, so a slowed player does not snap back. */
const envSpeed=p=>{if(p.stunT>0||p.grabT>0||p.webT>0||treeOn(p))return 0;if(p.fz>0)return 1;let k=1;if((G.tide||0)>0&&!dryAt(p)&&!batForm(p)&&!beesOn(p))k*=1-TIDE.slow*G.tide;if(inCorruption(p))k*=BLIGHT.slow;if(p.possT>0)k*=BANSHEE.possSlow;if(G.pvp){if(p.slowT>0)k*=VERSUS.slow;if(p.flag)k*=VERSUS.flag.slow}return k};
function playerStatus(q,dt){perkStep(q,dt);if(q.webT>0&&(q.deadT>0||q.respawnT>0||G.players.filter(p=>!(p.deadT>0||p.respawnT>0)).length<=1))q.webT=Math.max(0,q.webT-dt);q.stunT=Math.max(0,(q.stunT||0)-dt);if(q.dz&&!(q.stunT>0))q.dz=0;if(q.zz&&!(q.stunT>0))q.zz=0;if(q.gasT>0)q.gasT=Math.max(0,q.gasT-dt);q.blindT=Math.max(0,(q.blindT||0)-dt);q.hushT=Math.max(0,(q.hushT||0)-dt);if(q.finGrab&&!(G.boss&&!G.boss.dead&&G.boss.fin)){q.finGrab=0;q.grabT=0}if(q.possT>0){q.possT=Math.max(0,q.possT-dt);const b=G.boss;if(b&&!(q.deadT>0)){const a=Math.atan2(b.y-q.y,b.x-q.x);move(q,Math.cos(a)*BANSHEE.pull*dt,Math.sin(a)*BANSHEE.pull*dt)}}}
function spawnLurker(){for(let t=0;t<60;t++){const c=pick(G.w.open),o={x:(c%MW+.5)*T,y:((c/MW|0)+.5)*T};if(dryAt(o)||dist(o,G.safe)<=HAVEN.w/2+130||G.players.some(q=>dist(o,q)<320))continue;const e=spawnMob(0,o,false);if(!e)return null;e.role='lurker';e.lurk=true;e.hp*=3;e.maxHp*=3;e.dmg*=1.2;e.xp*=2.5;e.gold*=2;return e}return null}
const lurkerDue=()=>G.w.isle&&G.enemies.filter(e=>!e.dead&&e.role==='lurker').length<Math.round(LURKER.cap*partyCrowd())&&spawnLurker();
function lurkRelease(e,freed){const q=G.players.find(x=>(x.id||1)===e.grab);if(q)q.grabT=0;e.grab=0;if(freed){e.stunT=1.5;expose(e,2);text(e.x,e.y-80,'FREED','#8fe6ff',true)}}
function lurkerAct(e,dt,d,seen){const p=G.p;
  if(e.grab){const q=G.players.find(x=>(x.id||1)===e.grab);if(!q||q.deadT>0||q.respawnT>0||!(q.grabT>0)){lurkRelease(e,false);return true}q.grabT-=dt;const ox=e.x,oy=e.y;move(e,Math.cos(e.dragA)*LURKER.drag*dt,Math.sin(e.dragA)*LURKER.drag*dt);move(q,e.x-ox,e.y-oy);e.moving=true;e.walk+=dt*5;e.biteT=(e.biteT||0)-dt;if(e.biteT<=0){e.biteT=LURKER.bite;const me=G.p;G.p=q;hurtPlayer(e.dmg*.45);G.p=me}if(!(q.grabT>0))lurkRelease(e,false);return true}
  if(e.lurk){if(seen&&d<LURKER.grab&&havenDist(p)>HAVEN.safeR+40&&!(p.grabT>0)&&!(p.deadT>0)&&!perkStops(p,true)){e.grab=p.id||1;p.grabT=LURKER.hold;e.dragA=Math.atan2(e.y-p.y,e.x-p.x);e.lurk=false;e.aware=true;e.biteT=.3;text(p.x,p.y-80,'GRABBED','#ff8f80',true);if(partySize()>1)G.banner={t:2,a:'A Lurker has '+(p.pname||'an ally'),b:'Hit the Lurker to free them'};return true}
    if(e.flash>0){e.lurk=false;e.aware=true;return false}return true}
  return false}
/* Stage rule: an enemy in the thicket stays hidden from a viewer beyond THICKET_SEE, unless it is marked, just hit or springing. */
const THICKET_SEE=120;
const inThicket=o=>!!G.w.thicket[idx(clamp(o.x/T|0,0,MW-1),clamp(o.y/T|0,0,MH-1))];
const concealed=(e,v)=>e.kind==='rival'&&!(e.markT>0)&&!(e.flash>0)&&!(e.aimT>0)&&!(e.pounceT>0)&&(inThicket(e)||(e.role==='lurker'&&e.lurk))&&dist(e,v)>THICKET_SEE;
/* Stalker: waits in cover, shows a short warning, then lunges. Dodging the lunge leaves it open. Afterwards it fights as a rusher. */
const STALKER_CAP=2,STALKER_SPRING=220,STALKER_AIM=.45,STALKER_LUNGE=.55;
function spawnStalker(){const W=G.w;for(let t=0;t<40;t++){const c=pick(W.cover),o={x:(c%MW+.5)*T,y:((c/MW|0)+.5)*T};if(dist(o,G.safe)<=HAVEN.w/2+130||G.players.some(q=>dist(o,q)<300))continue;const e=spawnMob(0,o,false);if(!e)return null;e.role='stalker';e.lurk=true;e.hp*=2.2;e.maxHp*=2.2;e.dmg*=1.6;e.sp*=1.15;e.xp*=2;e.gold*=2;return e}return null}
const stalkerDue=()=>G.w.cover.length&&G.enemies.filter(e=>!e.dead&&e.role==='stalker').length<Math.round(STALKER_CAP*partyCrowd())&&spawnStalker();
function stalkerAct(e,dt,d,seen){const p=G.p;
  if(e.pounceT>0){e.pounceT-=dt;move(e,Math.cos(e.ang)*e.sp*3.6*dt,Math.sin(e.ang)*e.sp*3.6*dt);e.walk+=dt*14;e.moving=true;
    if(!e.struck&&dist(e,p)<e.r+p.r+14){const was=p.hp;hurtPlayer(e.dmg*1.5);e.atkShow=.2;e.struck=p.hp<was?1:-1;e.pounceT=0}
    if(e.pounceT<=0){if(e.struck!==1)expose(e,2);e.struck=0;e.cd=1.2}return true}
  if(e.aimT>0){e.aimT-=dt;e.ang=Math.atan2(p.y-e.y,p.x-e.x);if(e.aimT<=0){e.aimT=0;e.lurk=false;e.pounceT=STALKER_LUNGE;e.aware=true}return true}
  if(!e.lurk){e.hideT=(e.hideT||0)+dt;if(e.hideAt||(e.hideT>AI.hideAfter&&d>160&&!(e.tok>0))){if(!e.hideAt){let b=null,bd=600;for(const c of G.w.cover){const o={x:(c%MW+.5)*T,y:((c/MW|0)+.5)*T},dd=dist(o,e);if(dd<bd){bd=dd;b=o}}if(!b){e.hideT=0;return false}e.hideAt=b}
      const L=dist(e,e.hideAt)||1;if(L<24||inThicket(e)){e.lurk=true;e.aware=false;e.hideT=0;e.hideAt=null;return true}e.ang=Math.atan2(e.hideAt.y-e.y,e.hideAt.x-e.x);if(move(e,(e.hideAt.x-e.x)/L*e.sp*dt,(e.hideAt.y-e.y)/L*e.sp*dt)){e.hideAt=null;e.hideT=0;return false}e.walk+=dt*7;e.moving=true;return true}return false}
  if(seen&&d<STALKER_SPRING&&havenDist(p)>HAVEN.safeR+40){e.aimT=STALKER_AIM;text(e.x,e.y-88,'AMBUSH','#ff8f80',true);G.fx.push({k:'ring',x:e.x,y:e.y,r:10,to:60,t:STALKER_AIM,m:STALKER_AIM,c:'#ff8f80'});return true}
  if(e.flash>0){e.lurk=false;e.aware=true;return false}
  return true}
function updateEnemy(e,dt){chronoTrack(e,dt);if(e.kind==='boss'||e.shade)escapeCheck(e);if(e.shade&&e.lives===1&&G.t-(e.lastHit||0)>SHADE.regenWait)e.hp=Math.min(e.maxHp,e.hp+e.maxHp*SHADE.regen*dt);
  if(e.dead||e.fleshDown||e.scrapDown)return;threatDecay(e,dt);const p=G.p;e.tauntT=Math.max(0,(e.tauntT||0)-dt);e.markT=Math.max(0,(e.markT||0)-dt);e.brokenT=Math.max(0,(e.brokenT||0)-dt);e.exposedT=Math.max(0,(e.exposedT||0)-dt);e.statusT=Math.max(0,(e.statusT||0)-dt);e.shatterT=Math.max(0,(e.shatterT||0)-dt);e.slowT=Math.max(0,(e.slowT||0)-dt);
  if(e.role==='corruptor'&&inCorruption(e))e.hp=Math.min(e.maxHp,e.hp+e.maxHp*BLIGHT.heal*dt);
  if(e.rotT>0&&!bossWarded(e)){e.rotT=Math.max(0,e.rotT-dt);const rotBy=G.players.find(x=>(x.id||0)===(e.rotBy||0)),was=G.p;if(rotBy)G.p=rotBy;e.hp-=e.rotRate*dt;if(e.kind==='boss'&&[6,7,8,9].includes(e.kit||G.stage))bossPhaseCheck(e);e.flash=Math.max(e.flash||0,.05);if(e.hp<=0){killEnemy(e);G.p=was;return}G.p=was}
  if(ccStep(e,dt))return;
  if(e.frozenT>0){e.frozenT=Math.max(0,e.frozenT-dt);e.moving=false;return}
  if(e.scaredT>0)e.scaredT=Math.max(0,e.scaredT-dt);
  if(e.voidT>0){e.voidT=Math.max(0,e.voidT-dt);e.moving=false;return}
  if(e.tiedT>0){e.tiedT=Math.max(0,e.tiedT-dt);e.moving=false;return}
  if(e.napT>0){e.napT=Math.max(0,e.napT-dt);e.moving=false;e.flash=Math.max(0,(e.flash||0)-dt);if(!(e.napT>0))e.napBy=0;return}
  if(e.stunT>0){e.stunT=Math.max(0,e.stunT-dt);e.moving=false;if(e.bunT>0)e.bunT=Math.max(0,e.bunT-dt);if(e.dz&&!(e.stunT>0))e.dz=0;return}
  if(e.bunT>0){bunStep(e,dt);return}
  if((e.retreat||e.bornNight)&&dawnRetreat(e,dt))return;
  /* An invisible target: the enemy loses track and stands still until it can see someone again */
  if(p&&abilStealth(p)&&e.kind!=='boss'){e.aware=false;e.moving=false;e.wind=0;return}e.moving=false;e.cd-=dt;e.flash=Math.max(0,e.flash-dt);e.atkShow=Math.max(0,e.atkShow-dt);e.castT=Math.max(0,(e.castT||0)-dt);
  if(e.kx||e.ky){const sp=Math.hypot(e.kx,e.ky);if(move(e,e.kx*dt,e.ky*dt))ccSlam(e,sp);const dec=Math.pow(.005,dt);e.kx*=dec;e.ky*=dec;if(Math.abs(e.kx)+Math.abs(e.ky)<4){e.kx=0;e.ky=0}}
  if(e.gasT>0&&gasBrawl(e,dt))return;
  const d=dist(e,p);if(d>1400&&!e.aware)return;
  const seen=d<560&&los(e,p);
  if(!e.aware&&d<360&&seen&&havenDist(p)>HAVEN.safeR+40)e.aware=true;
  e.lostT=seen?0:(e.lostT||0)+dt;if(e.aware&&e.kind!=='boss'&&!e.swarm&&!(e.mad>0)&&(d>AI.leash||e.lostT>AI.forget)){e.aware=false;e.alerted=false}
  /* annoyed: while it sees the one it hunts the timer stays full; with nobody in sight it runs down, and at zero the enemy calms down */
  e.annoy=e.mad>0&&!(seen&&e.aware)?1:0;
  if(e.mad>0&&e.kind!=='boss'){if(seen&&e.aware){e.mad=AI.mad;e.madX=p.x;e.madY=p.y;e.madLook=0}else{e.mad-=dt;if(e.mad<=0){e.mad=0;e.annoy=0;e.aware=false;e.alerted=false;e.lostT=0}else if(e.aware&&!e.swarm&&!e.lurk&&e.role!=='mushroom'&&!(p.fz>0)){madHunt(e,dt);return}}}
  if(e.aware&&!e.alerted&&e.kind!=='boss'){e.alerted=true;for(const o of G.enemies)if(o!==e&&!o.dead&&!o.lurk&&dist(o,e)<AI.alert)o.aware=true}
  if(e.kind==='boss')return updateBoss(e,dt,d,seen);
  if(e.role==='mushroom')return;
  if(e.role==='stalker'&&stalkerAct(e,dt,d,seen))return;
  if(e.role==='lurker'&&lurkerAct(e,dt,d,seen))return;
  if(e.role==='bloater'&&bloaterAct(e,dt,d,seen))return;
  if(!e.aware){let tg=null,bd=170;for(const c of G.npcs){const dd=dist(c,e);if(!c.dead&&!c.wounded&&dd<bd){bd=dd;tg=c}}if(tg){e.ang=Math.atan2(tg.y-e.y,tg.x-e.x);if(bd>e.r+14){move(e,Math.cos(e.ang)*e.sp*.8*dt,Math.sin(e.ang)*e.sp*.8*dt);e.walk+=dt*7;e.moving=true}else if(e.cd<=0){e.cd=1.1;e.atkShow=.2;hitNpc(tg,e.dmg*1.4,e.ang,false)}return}e.wander-=dt;if(e.wander<=0){e.wander=rnd(1.5,4);e.wa=rnd(TAU);e.still=Math.random()<.35}if(!e.still){const h=move(e,Math.cos(e.wa)*e.sp*.4*dt,Math.sin(e.wa)*e.sp*.4*dt);e.ang=e.wa;e.walk+=dt*6;e.moving=true;if(h)e.wander=0}return}
  const a=e.a;
  e.rushT=Math.max(0,(e.rushT||0)-dt);e.punishCd=Math.max(0,(e.punishCd||0)-dt);
  /* In the Swarm the safehouse only shelters the party between waves. */
  if(havenDist(p)<HAVEN.safeR&&!(G.swarm&&G.swarm.breakT<=0))return aiCamp(e,p,dt);
  aiPunish(e,p,d,seen);
  if(e.vill){e.spT=(e.spT===undefined?rnd(8,20):e.spT)-dt;e.smT=(e.smT||0)-dt;e.mdT=(e.mdT||0)-dt;updateMove(e,dt);e.ang=Math.atan2(p.y-e.y,p.x-e.x);if(e.mv)return;const key=KIT_OF[e.name],rng=key==='void'?300:key==='toxic'?150:112,dx=Math.abs(p.x-e.x),dy=Math.abs(p.y-e.y);
    if(e.spT<=0&&d<(key==='necro'?340:210)&&seen&&(key!=='necro'||dy<40)){e.spT=SPECIAL_CD;startMove(e,'special',p.x);return}
    if(e.mdT<=0&&d<(key==='void'?108:128)&&dy<70&&seen){e.mdT=3;startMove(e,'moderate',p.x);return}
    if(e.smT<=0&&dx<rng&&dy<(key==='void'?120:46)&&seen){e.smT=1.7;startMove(e,'small',p.x);return}
    if(d>(key==='void'?180:70)||!seen||dy>40)steer(e,dt,e.sp*.85,seen);return}
  e.guarding=e.method==='shield'&&d<170&&e.wind<=0;
  if(e.method==='heal'){if(e.healWind>0){e.healWind-=dt;if(e.healWind<=0){e.healT=5;const hurt=G.enemies.filter(o=>o.kind==='rival'&&!o.dead&&o.hp<o.maxHp&&dist(o,e)<190);hurt.slice(0,3).forEach(o=>{const h=o.maxHp*.16;o.hp=Math.min(o.maxHp,o.hp+h);text(o.x,o.y-70,'+'+Math.round(h),'#6fdca0');burst(o.x,o.y-24,'#6fdca0',6,80)})}return}e.healT-=dt;if(e.healT<=0&&G.enemies.some(o=>o.kind==='rival'&&!o.dead&&o.hp<o.maxHp*.9&&dist(o,e)<190)){e.healWind=.9;e.castT=.9;text(e.x,e.y-88,'HEALING','#6fdca0',true);return}}

  if(a.melee){
    if(e.wind>0){aiWindUp(e,p,dt);e.wind-=dt;if(e.wind<=0){if(e.role==='brute'&&p.dashT>0&&!e.delayed&&Math.random()<AI.delayChance){e.delayed=true;e.wind=e.windMax=AI.delay;return}e.cd=a.atk;e.atkShow=.2;let hit=false;if(dist(e,p)<a.range+e.r+p.r+8){let da=Math.abs(Math.atan2(p.y-e.y,p.x-e.x)-e.ang)%TAU;if(da>Math.PI)da=TAU-da;if(da<1.3){hit=true;hurtPlayer(e.dmg)}}if(e.role==='brute'&&p.dashT>0&&(!hit||p.inv>0))expose(e,2+Math.min(3,(p.runBoons||{}).opening||0));aiAfterSwing(e,p)}return}
    if(seen&&d<AI.engage&&!aiToken(e,p))return aiOrbit(e,p,dt);
    if(d<a.range+e.r+p.r-2&&e.cd<=0)return aiStartAttack(e,p);
    if(d>e.r+p.r)steer(e,dt,e.sp*(e.rushT>0?AI.rush:1),seen);else e.ang=Math.atan2(p.y-e.y,p.x-e.x);
  }else{
    e.ang=Math.atan2(p.y-e.y,p.x-e.x);
    e.strafeT=(e.strafeT||0)-dt;if(e.strafeT<=0){e.strafeT=rnd(1,2.5);e.strafeD=Math.random()<.5?1:-1}
    if(seen&&d<(e.role==='healer'?AI.healerKeep:AI.keep)){const b=Math.atan2(e.y-p.y,e.x-p.x);if(move(e,Math.cos(b)*e.sp*dt,Math.sin(b)*e.sp*dt)){const s=b+e.strafeD*Math.PI/2;if(move(e,Math.cos(s)*e.sp*dt,Math.sin(s)*e.sp*dt))e.strafeD=-e.strafeD}e.walk+=dt*6;e.moving=true}
    else if(!seen||d>310)steer(e,dt,e.sp,seen);
    else{const s=e.ang+e.strafeD*Math.PI/2;if(move(e,Math.cos(s)*e.sp*AI.strafe*dt,Math.sin(s)*e.sp*AI.strafe*dt))e.strafeD=-e.strafeD;e.walk+=dt*5;e.moving=true}
    if(e.role==='caster'){e.zoneT=(e.zoneT===undefined?rnd(4,7):e.zoneT)-dt;if(e.zoneT<=0&&seen&&d<360){e.zoneT=rnd(6,9);e.castT=.5;G.hazards=G.hazards||[];G.hazards.push({x:p.x+clamp((p.vx||0)*.6,-AI.leadMax,AI.leadMax),y:p.y+clamp((p.vy||0)*.6,-AI.leadMax,AI.leadMax),r:52,t:3.2,dps:e.dmg*.25,from:'e',col:'120,90,200'});text(e.x,e.y-88,'ZONE','#b98cff',true)}}
    if(seen&&e.cd<=0&&d<480){e.cd=a.atk;const sp=e.method==='spell',ss=sp?165:220,la=aiLead(e,p,ss);if(sp)e.castT=.3;else e.atkShow=.2;G.shots.push({x:e.x,y:e.y-22,vx:Math.cos(la)*ss,vy:Math.sin(la)*ss,r:sp?8:4,from:'e',life:3,dmg:e.dmg*(sp?1.25:1),web:e.role==='webber',spell:sp,hs:e.art||e.role==='webber'?undefined:e.name,fx:e.role==='webber'?'orb':sp?(e.w==='flask'?'flask':e.w==='staff'?'skull':e.w==='cards'?'card':e.w==='book'?'arcane':e.w==='candle'?'ember':'orb'):(e.w==='bow'?'arrow':e.w==='blaster'?'plasma':'bullet'),col:e.role==='webber'?'230,230,200':sp?spellCol(e.name,e.w==='flask'?'flask':'orb'):e.w==='blaster'?'111,220,255':'255,160,90',a:la})}
  }
}
/* A boss sometimes follows one attack straight into another, more often when hurt. Each still has its full warning. */
const bossChains=low=>Math.random()<(low?AI.bossChainLow:AI.bossChain);
/* ---------- Boss final attacks (Voxel villains Phase 9A, Z-144) ----------
   Once per fight, at a quarter of its life, a boss stops while a full-screen scene plays, then runs its own script of
   beats (FINAL.plan). Each beat shows its danger on the ground for its warning time, then strikes. Some keep going for a
   while: a turning beam, a charge, a moving wave, poison, a drag. The rules:
   - Damage is a share of your life after armour, the same in any party size. Guarding halves it, and a dodge's moment
     of invulnerability still avoids a strike. A beat hits each player once at most, and beats are 0.6 s apart.
   - Every living player is threatened at once. Every attack has a solo answer, and teamwork makes it easier.
   - On Stages 1 to 4 full life survives every hit. From Stage 5, failing everything downs you.
   - Staggering the boss breaks the rest of the attack. Surviving it leaves the boss worn out: 5 s, and 50% more damage.
   All numbers sit in this table and are a starting point for playtests. Online the server runs it; browsers draw e.fin. */
const FINAL={on:true,at:.25,wind:2.2,gap:.6,worn:5,wornTake:1.5,guardCut:.5,tick:.5,hitCd:.15,
  names:{'Crystal Scurrier':'Shard Storm','Gloom Eye':'Abyssal Gaze','Banshee Phantasm':'Death Wail','Chitin Horror':'Carapace Cataclysm','Spore Brute':'Rot Bloom','Flesh Amalgam':'Feast of Flesh','Rusted Ghoul':'Iron Requiem','Cyber Dread':'Overload Protocol','Void Weaver':'The Unmaking','Nameless King':'The Last Night'},
  plan:{
    'Crystal Scurrier':[{k:'drop',tel:1.3,dmg:.15,r:62,cr:1},{k:'storm',tel:2.4,dmg:.35,lee:42,safe:46},{k:'burst',tel:1.4,dmg:.2,r:96}],
    'Gloom Eye':[{k:'lines',tel:1.2,dmg:.3,w:20},{k:'gaze',tel:1.5,stun:1.5,cone:1},{k:'sweep',tel:1.1,act:3,dmg:.45,w:26,stop:3}],
    'Banshee Phantasm':[{k:'wail',tel:1.4,dmg:.3,gap:.5,pull:45,hush:4},{k:'wail',tel:1.4,dmg:.3,gap:.5,pull:45,hush:4},{k:'wail',tel:1.4,dmg:.3,gap:.5,pull:45,hush:4}],
    'Chitin Horror':[{k:'plates',tel:1.3,dmg:.3,w:24,extra:2},{k:'charge',tel:1,act:2.4,dmg:.25,sp:520},{k:'shell',tel:1.5,dmg:.4,gaps:4,gap:.3}],
    'Spore Brute':[{k:'band',tel:1.3,dmg:.3,r1:90,r2:300},{k:'poison',tel:1.8,act:6,dps:.08,zones:2,r:72},{k:'seed',tel:4,dmg:1.6,solo:.4,r:110}],
    'Flesh Amalgam':[{k:'arms',tel:1.2,act:3,dmg:.35,w:26,len:560,dps:.1,pull:140,frees:3},{k:'bite',tel:1.4,dmg:.5,r:110,heal:.03}],
    'Rusted Ghoul':[{k:'crack',tel:1.4,dmg:.3,w:34,rust:15},{k:'swing',tel:1.3,dmg:.4,r:270,half:1.57,rust:15},{k:'impale',tel:2.6,dmg:.5,r:320,rust:15,walk:.7}],
    'Cyber Dread':[{k:'dark',tel:1.2,party:10,solo:6},{k:'wave',tel:1,act:1.6,dmg:.25,w:20},{k:'wave',tel:.8,act:1.6,dmg:.25,w:20},{k:'overload',tel:2.2,dmg:.75,cut:.25}],
    'Void Weaver':[{k:'threads',tel:1.3,dmg:.25,n:4,w:18},{k:'threads',tel:1.2,dmg:.25,n:4,w:18},{k:'star',tel:2.6,dmg:.75,r:90}],
    'Nameless King':[{k:'dark',tel:1.5},{k:'echo',dmg:.25},{k:'echo',dmg:.25},{k:'toll',tel:12,solo:18,dmg:1,r:60,per:12}]},
  /* the Nameless King's echoes: one beat each from earlier bosses */
  echo:{wail:{k:'wail',tel:1.4,gap:.5},swing:{k:'swing',tel:1.3,r:270,half:1.57},drop:{k:'drop',tel:1.3,r:62},lines:{k:'lines',tel:1.2,w:20},band:{k:'band',tel:1.3,r1:90,r2:300}},
  /* the Void Weaver's floor comes apart from the edge through the whole attack */
  shrink:{to:170,t:7,dps:.1},
  hint:{drop:'Crystals fall where you stand',storm:'Hide behind a fallen crystal',burst:'Get away from the crystals',lines:'Step out of the lines',gaze:'Look away from the eye',sweep:'Dodge through the beam, or hit the eye on its back',wail:'Find the gap',plates:'Step out of the lines',charge:'It charges. Keep moving',shell:'Stand in a gap',band:'Hug it or run far',poison:'Stand in a clean circle',seed:'Stand together to share the seed',arms:'Step out of the arms',bite:'Get away from the mouth',crack:'Step out of the line',swing:'Get behind it',impale:'Get far away',wave:'Dodge through the wave',overload:'Hit its tail to weaken the blast',threads:'Step off the threads',star:'Run into the calm centre',toll:'Stand together on the crown, or stagger him',dark:'Lights out'}};
const finPlan=e=>FINAL.plan[e.art]||FINAL.plan['Crystal Scurrier'];
/* The beat now playing, with the Nameless King's echoes filled in */
/* the reaches that are measured from the boss's middle grow with its body (bossOut) */
const FIN_OUT={band:['r1','r2'],arms:['len'],swing:['r'],impale:['r']};
function finGrow(e,d){const L=d&&FIN_OUT[d.k],o=bossOut(e);if(!L||!o)return d;const q=Object.assign({},d);for(const k of L)q[k]+=o;return q}
function finBeat(e,f){const pl=finPlan(e),d=pl[f.b];if(!d||d.k!=='echo')return finGrow(e,d);const i=pl.slice(0,f.b).filter(x=>x.k==='echo').length;return finGrow(e,Object.assign({},FINAL.echo[f.echo[i]]||FINAL.echo.lines,{dmg:d.dmg,echo:1}))}
const finFolk=()=>G.players.filter(q=>!(q.deadT>0)&&!(q.respawnT>0)&&!q.summon);
const finArena=e=>G.arena||{x:e.x,y:e.y,r:bossRoom(e)},finFar_=e=>Math.max(900,(G.arena?G.arena.r0||G.arena.r:bossRoom(e))+350)/* how long its lines and beams are */;
const finUnit=a=>({x:Math.cos(a),y:Math.sin(a)});
const finLine=(x,y,a,len)=>[x,y,x+Math.cos(a)*len,y+Math.sin(a)*len].map(Math.round);
const finNear=e=>finFolk().sort((a,b)=>dist(a,e)-dist(b,e))[0]||G.p;
const finFar=e=>finFolk().sort((a,b)=>dist(b,e)-dist(a,e))[0]||G.p;
/* Open ground inside the arena, at least `gap` from every spot in `away` */
function finSpot(ar,away,gap,lo,hi){for(let i=0;i<60;i++){const a=rnd(TAU),d=rnd(lo,hi),x=ar.x+Math.cos(a)*d,y=ar.y+Math.sin(a)*d;if(!blocked(x,y,24)&&away.every(s=>Math.hypot(x-s[0],y-s[1])>gap+(s[2]||0)))return[Math.round(x),Math.round(y)]}return[Math.round(ar.x),Math.round(ar.y)]}
/* A final attack hit: a share of the player's life after armour. Guarding halves it; abilities, a tank's shield and a
   dodge still count, as in hurtPlayer. Damage over time (dot) ignores and leaves the moment of invulnerability. */
function finHurt(q,share,dot){if(!q||!(share>0)||q.deadT>0||q.respawnT>0||(!dot&&q.inv>0)||perkStops(q))return false;
  const me=G.p,inv=q.inv||0,ar=q.s.armor*(1-Math.min(90,(q.rust||0)+(q.fieldRust||0))/100)+(q.guard?guardArmor(q):0);
  G.p=q;if(dot)q.inv=0;try{hurtPlayer(q.s.maxHp*share*(q.guard?FINAL.guardCut:1)*(1+ar/60))}finally{if(dot)q.inv=inv;G.p=me}return true}
/* One hit per player per beat */
function finStrike(e,q,share){const id=q.id||1;if(e.finHit.indexOf(id)>=0)return false;if(!finHurt(q,share))return false;e.finHit.push(id);return true}
const finOnLines=(e,f,b,q)=>(f.z.l||[]).some(l=>pointOnLine(q,{x:l[0],y:l[1]},{x:l[2],y:l[3]},b.w+(q.r||12)));
const finRust=(e,f,b,q)=>{if(b.rust){q.rust=Math.min(90,(q.rust||0)+b.rust);text(q.x,q.y-92,'RUSTED','#e5aa70',true)}};
const finSweepA=(e,f)=>f.z.a+f.z.d*TAU*(f.ph===1?clamp(1-e.actT/f.T,0,1):0);
const finWaveOff=(e,f)=>-f.z.L+2*f.z.L*(f.ph===1?clamp(1-e.actT/f.T,0,1):0);
const finRelease=(f,q)=>{q.finGrab=0;q.grabT=0;q.finStr=0;if(f.z&&f.z.c)f.z.c=f.z.c.filter(id=>id!==(q.id||1));text(q.x,q.y-80,'FREED','#8fe6ff',true)};
const finDot=(e,dt)=>{e.finTk=(e.finTk||0)+dt;if(e.finTk<FINAL.tick)return false;e.finTk-=FINAL.tick;return true};
/* Each beat: start (its zones, kept in e.fin.z and sent to browsers), warn (each frame of the warning), hit (is this player
   caught when it strikes), onHit, strikeAll (a strike that is not one zone), after, tick (each frame it keeps going),
   skip (no need to keep going) and end. */
const FIN={
  drop:{start:(e,f,b)=>({s:finFolk().map(q=>[Math.round(q.x),Math.round(q.y)])}),hit:(e,f,b,q)=>f.z.s.some(s=>Math.hypot(q.x-s[0],q.y-s[1])<b.r+(q.r||12)),
    after:(e,f,b)=>{if(!b.cr)return;const ar=finArena(e),c=f.z.s.slice();c.push(finSpot(ar,c.concat([[e.x,e.y,bossOut(e)]]),130,110,ar.r-90));f.cr=c}},
  storm:{start:(e,f,b)=>({sh:(f.cr||[]).map(c=>{const a=Math.atan2(c[1]-e.y,c[0]-e.x);return[Math.round(c[0]+Math.cos(a)*b.lee),Math.round(c[1]+Math.sin(a)*b.lee)]})}),hit:(e,f,b,q)=>!f.z.sh.some(s=>Math.hypot(q.x-s[0],q.y-s[1])<b.safe)},
  burst:{hit:(e,f,b,q)=>(f.cr||[]).some(c=>Math.hypot(q.x-c[0],q.y-c[1])<b.r+(q.r||12)),after:(e,f)=>{f.cr=[]}},
  lines:{start:(e,f,b)=>({l:finFolk().map(q=>finLine(e.x,e.y,Math.atan2(q.y-e.y,q.x-e.x),finFar_(e)))}),hit:finOnLines},
  gaze:{strikeAll:(e,f,b)=>{for(const q of finFolk())if(!(q.inv>0)&&angGap(q.face||0,Math.atan2(e.y-q.y,e.x-q.x))<b.cone&&!perkStops(q,true)){q.stunT=Math.max(q.stunT||0,b.stun);text(q.x,q.y-80,'STUNNED','#c88cff',true)}}},
  sweep:{start:(e,f,b)=>{const t=finFar(e);return{a:+Math.atan2(t.y-e.y,t.x-e.x).toFixed(2),d:Math.random()<.5?1:-1}},
    tick:(e,f,b)=>{const a=finSweepA(e,f);e.eyeT=.3;e.eyeA=a;e.ang=a;for(const q of finFolk()){const dx=q.x-e.x,dy=q.y-e.y,al=dx*Math.cos(a)+dy*Math.sin(a),sd=Math.abs(-dx*Math.sin(a)+dy*Math.cos(a));if(al>0&&al<finFar_(e)&&sd<b.w+(q.r||12))finStrike(e,q,b.dmg)}},end:e=>{e.eyeT=0}},
  wail:{start:(e,f,b)=>{f.wg=f.wg===undefined?rnd(TAU):f.wg+rnd(1.8,2.6);return{g:+f.wg.toFixed(2)}},
    warn:(e,f,b,dt)=>{if(b.pull)for(const q of finFolk()){if(dist(q,e)<e.r+90||titanOn(q))continue;const a=Math.atan2(e.y-q.y,e.x-q.x);move(q,Math.cos(a)*b.pull*dt,Math.sin(a)*b.pull*dt)}},
    hit:(e,f,b,q)=>!f.z.off&&angGap(Math.atan2(q.y-e.y,q.x-e.x),f.z.g)>b.gap,onHit:(e,f,b,q)=>{if(b.hush){q.hushT=b.hush;text(q.x,q.y-80,'HUSHED','#c8b8ff',true)}}},
  plates:{start:(e,f,b)=>{const ar=finArena(e),as=finFolk().map(q=>Math.atan2(q.y-e.y,q.x-e.x));for(let i=0;i<b.extra;i++)as.push(rnd(TAU));return{l:as.map(a=>finLine(e.x,e.y,a,ar.r+dist(e,ar)+40))}},hit:finOnLines},
  charge:{start:(e,f,b)=>{const t=finFar(e);e.ang=Math.atan2(t.y-e.y,t.x-e.x);return{a:+e.ang.toFixed(2)}},
    tick:(e,f,b,dt)=>{const ar=finArena(e),hit=move(e,Math.cos(e.ang)*b.sp*dt,Math.sin(e.ang)*b.sp*dt);e.moving=true;e.walk=(e.walk||0)+dt*6;
      if(hit||dist(e,ar)>ar.r-e.r-10){const fk=finFolk(),t=fk.length?pick(fk):ar;e.ang=Math.atan2(t.y-e.y,t.x-e.x)+rnd(-.4,.4);quake(4);sfx('boom')}
      for(const q of finFolk())if(dist(q,e)<e.r+(q.r||12)+6)finStrike(e,q,b.dmg)}},
  shell:{start:()=>({g:+rnd(TAU).toFixed(2)}),hit:(e,f,b,q)=>{const a=Math.atan2(q.y-e.y,q.x-e.x);for(let i=0;i<b.gaps;i++)if(angGap(a,f.z.g+i*TAU/b.gaps)<b.gap)return false;return true}},
  band:{hit:(e,f,b,q)=>{const d=dist(q,e),r=q.r||12;return d+r>b.r1&&d-r<b.r2}},
  poison:{start:(e,f,b)=>{const ar=finArena(e),n=finFolk().length>1?b.zones:1,s=[];for(let i=0;i<n;i++)s.push(finSpot(ar,s.concat([[e.x,e.y,bossOut(e)]]),200,120,ar.r-90));return{s}},
    tick:(e,f,b,dt)=>{if(!finDot(e,dt))return;for(const q of finFolk())if(!f.z.s.some(s=>Math.hypot(q.x-s[0],q.y-s[1])<b.r))finHurt(q,b.dps*FINAL.tick,true)}},
  seed:{start:()=>{const c=pick(finFolk())||G.p;return{id:c.id||1}},
    strikeAll:(e,f,b)=>{const fk=finFolk(),c=fk.find(q=>(q.id||1)===f.z.id);if(!c)return;const grp=fk.filter(q=>dist(q,c)<b.r+(q.r||12)),s=fk.length===1?b.solo:b.dmg/grp.length;for(const q of grp)finStrike(e,q,s);f.z.x=Math.round(c.x);f.z.y=Math.round(c.y)}},
  arms:{start:(e,f,b)=>({l:finFolk().map(q=>finLine(e.x,e.y,Math.atan2(q.y-e.y,q.x-e.x),b.len)),c:[]}),hit:finOnLines,
    onHit:(e,f,b,q)=>{f.z.c.push(q.id||1);q.finGrab=1;q.grabT=.3;q.finStr=0;text(q.x,q.y-80,'CAUGHT','#ff8f80',true)},skip:(e,f)=>!f.z.c.length,
    tick:(e,f,b,dt)=>{const tk=finDot(e,dt);f.z.c=f.z.c.filter(id=>{const q=G.players.find(o=>(o.id||1)===id);if(!q||q.deadT>0||q.respawnT>0||!q.finGrab){if(q){q.finGrab=0;q.grabT=0}return false}
      q.grabT=.3;const L=dist(q,e)||1,room=L-e.r-(q.r||12)-8;if(room>0&&!titanOn(q)){const s=Math.min(room,b.pull*dt);move(q,(e.x-q.x)/L*s,(e.y-q.y)/L*s)}if(tk)finHurt(q,b.dps*FINAL.tick,true);return true});if(!f.z.c.length&&e.actT>.2)e.actT=.2},
    end:(e,f)=>{for(const q of G.players)if(q.finGrab){q.finGrab=0;q.grabT=0}f.z.c=[]}},
  bite:{hit:(e,f,b,q)=>dist(q,e)<e.r+b.r+(q.r||12),onHit:(e,f,b)=>{e.hp=Math.min(e.maxHp,e.hp+e.maxHp*b.heal);text(e.x,e.y-(e.ah||100),'FEAST','#ff8f80',true)}},
  crack:{start:(e,f,b)=>{const t=finNear(e),a=Math.atan2(t.y-e.y,t.x-e.x);e.ang=a;const L=finFar_(e)+100;return{l:[[e.x-Math.cos(a)*L,e.y-Math.sin(a)*L,e.x+Math.cos(a)*L,e.y+Math.sin(a)*L].map(Math.round)]}},hit:finOnLines,onHit:finRust},
  swing:{start:(e,f,b)=>{const t=finNear(e),a=Math.atan2(t.y-e.y,t.x-e.x);e.ang=a;return{a:+a.toFixed(2)}},hit:(e,f,b,q)=>dist(q,e)<b.r+(q.r||12)&&angGap(Math.atan2(q.y-e.y,q.x-e.x),f.z.a)<b.half,onHit:finRust},
  impale:{warn:(e,f,b,dt)=>{const t=finNear(e);if(!t||dist(t,e)<e.r+(t.r||12)+12)return;e.ang=Math.atan2(t.y-e.y,t.x-e.x);move(e,Math.cos(e.ang)*e.sp*b.walk*dt,Math.sin(e.ang)*e.sp*b.walk*dt);e.moving=true;e.walk=(e.walk||0)+dt*2},
    hit:(e,f,b,q)=>dist(q,e)<b.r+(q.r||12),onHit:finRust},
  dark:{start:(e,f,b)=>{f.dark=1;if(b.party){f.need=finFolk().length>1?b.party:b.solo;f.cut=0;f.ta=+e.ang.toFixed(2)}return{}}},
  wave:{start:(e,f)=>{const ar=finArena(e);f.wa=f.wa===undefined?rnd(TAU):f.wa+Math.PI/2;return{a:+f.wa.toFixed(2),cx:Math.round(ar.x),cy:Math.round(ar.y),L:Math.round(ar.r)}},
    tick:(e,f,b)=>{const z=f.z,off=finWaveOff(e,f),u=finUnit(z.a);for(const q of finFolk()){const dx=q.x-z.cx,dy=q.y-z.cy,al=dx*u.x+dy*u.y,sd=Math.abs(-dx*u.y+dy*u.x);if(Math.abs(al-off)<b.w+(q.r||12)&&sd<z.L+40)finStrike(e,q,b.dmg)}}},
  overload:{strikeAll:(e,f,b)=>{const s=f.cut>=f.need?b.cut:b.dmg;for(const q of finFolk())finStrike(e,q,s)}},
  threads:{start:(e,f,b)=>{const ar=finArena(e),l=[];for(let i=0;i<b.n;i++){const a=rnd(TAU),o=rnd(-ar.r*.6,ar.r*.6),px=-Math.sin(a)*o,py=Math.cos(a)*o,L=ar.r*1.1;l.push([ar.x+px-Math.cos(a)*L,ar.y+py-Math.sin(a)*L,ar.x+px+Math.cos(a)*L,ar.y+py+Math.sin(a)*L].map(Math.round))}
    if(!f.r0&&G.arena){f.r0=G.arena.r;e.finS=0}return{l}},hit:finOnLines},
  star:{start:(e,f,b)=>{const ar=finArena(e);let x=ar.x,y=ar.y;const d=Math.hypot(x-e.x,y-e.y),need=e.r+b.r+24;if(d<need){const a=d>1?Math.atan2(y-e.y,x-e.x):rnd(TAU);x=e.x+Math.cos(a)*need;y=e.y+Math.sin(a)*need}return{x:Math.round(x),y:Math.round(y)}},
    hit:(e,f,b,q)=>Math.hypot(q.x-f.z.x,q.y-f.z.y)>b.r},
  toll:{start:(e,f,b)=>{const ar=finArena(e),fk=finFolk(),cx=fk.reduce((s,q)=>s+q.x,0)/Math.max(1,fk.length),cy=fk.reduce((s,q)=>s+q.y,0)/Math.max(1,fk.length);let best=[ar.x,ar.y],bd=-1e9;
      for(let i=0;i<16;i++){const a=i/16*TAU,R=200+bossOut(e),x=ar.x+Math.cos(a)*R,y=ar.y+Math.sin(a)*R;if(blocked(x,y,30))continue;const d=Math.hypot(x-cx,y-cy)-(Math.hypot(x-e.x,y-e.y)<e.r+b.r+80?1e4:0);if(d>bd){bd=d;best=[x,y]}}
      return{x:Math.round(best[0]),y:Math.round(best[1]),r:b.r+b.per*fk.length}},
    hit:(e,f,b,q)=>Math.hypot(q.x-f.z.x,q.y-f.z.y)>f.z.r,warn:(e,f)=>{const s=Math.ceil(e.actT);if(s%3===0&&s!==e.finBell){e.finBell=s;sfx('bell')}}}};
/* Short help on the banner as each beat starts */
function finHint(e,f,b){const solo=finFolk().length===1,k=b.k;
  if(k==='dark')return b.party?'Lights out. Its tail is behind it':'Every eye opens';
  if(k==='seed')return solo?'A seed grows on you. Brace':(((G.players.find(q=>(q.id||1)===f.z.id)||{}).pname||'A player')+' carries a seed. Stand together');
  if(k==='toll')return solo?'Stand on the crown':FINAL.hint.toll;
  if(k==='sweep'&&solo)return 'Dodge through the beam';
  if(k==='wail'&&e.art==='Banshee Phantasm')return 'Find the gap, or ring a bell';
  if(k==='impale'&&e.art==='Rusted Ghoul')return 'Get far away, or lure it onto the coil';
  return (b.echo?'Echo: ':'')+(FINAL.hint[k]||'Get clear')}
/* What a strike looks like: the old white-hot flash, in each zone's shape */
function finFlash(e,f,b){const ar=finArena(e),fx=z=>G.fx.push({k:'finalfx',z,ex:e.x,ey:e.y,art:e.art,t:.55,m:.55}),k=f.k,z=f.z||{};
  if(k==='drop')(z.s||[]).forEach(s=>fx({k:'slam',x:s[0],y:s[1],r:b.r}));else if(k==='burst')(f.cr||[]).forEach(s=>fx({k:'slam',x:s[0],y:s[1],r:b.r}));
  else if(z.l)z.l.forEach(l=>fx({k:'beam',x:l[0],y:l[1],a:+Math.atan2(l[3]-l[1],l[2]-l[0]).toFixed(2),r:b.w,len:Math.round(Math.hypot(l[2]-l[0],l[3]-l[1]))}));
  else if(k==='seed')fx({k:'slam',x:z.x||e.x,y:z.y||e.y,r:b.r});else if(k==='band'||k==='bite'||k==='impale'||k==='swing')fx({k:'nova',r:b.r2||b.r+e.r});else fx({k:'nova',r:k==='gaze'?e.r+40:ar.r})}
function finStrikeBeat(e,f,b){const B=FIN[f.k]||{};if(!B.hit&&!B.strikeAll)return;
  if(B.strikeAll)B.strikeAll(e,f,b);else for(const q of finFolk())if(B.hit(e,f,b,q)&&finStrike(e,q,b.dmg)&&B.onHit)B.onHit(e,f,b,q);
  finFlash(e,f,b);if(B.after)B.after(e,f,b);G.hitStop=Math.max(G.hitStop||0,.08);quake((b.dmg||0)>=.5?14:8);sfx('boom')}
/* The Void Weaver's floor comes apart from the edge: anyone outside is pushed back and loses 10% a second */
function finShrink(e,f,dt){const S=FINAL.shrink,ar=G.arena;if(!ar)return;e.finS=(e.finS||0)+dt;ar.r=f.r0-(f.r0-Math.min(f.r0,S.to+1.5*bossOut(e)))*clamp(e.finS/S.t,0,1);e.finTk2=(e.finTk2||0)+dt;const tk=e.finTk2>=FINAL.tick;if(tk)e.finTk2-=FINAL.tick;
  for(const q of finFolk()){const d=dist(q,ar),out=d-(ar.r-(q.r||12));if(out<=0)continue;const a=Math.atan2(q.y-ar.y,q.x-ar.x);move(q,-Math.cos(a)*Math.min(out,220*dt),-Math.sin(a)*Math.min(out,220*dt));if(tk)finHurt(q,S.dps*FINAL.tick,true)}}
/* The end of a final attack. Survived: the boss is worn out. Broken by a stagger: it is not, the stagger is the reward. */
function finEnd(e,broken){const f=e.fin||{};for(const q of G.players)if(q.finGrab){q.finGrab=0;q.grabT=0}if(f.r0&&G.arena)G.arena.r=f.r0;
  e.fin=null;e.finHit=null;e.finPh=0;e.eyeT=0;e.tel=null;if(e.act==='final'){e.act='walk';e.actT=1.2;e.cd=1}
  const nm=FINAL.names[e.art]||'The final attack';
  if(broken)G.banner={t:2.6,a:nm+' broken',b:'It is staggered. Attack'};
  else if(finFolk().length&&!e.dead){e.wornT=FINAL.worn;text(e.x,e.y-(e.ah||100)-10,'Worn out','#ffd860',true);G.banner={t:2.8,a:'You survived '+nm,b:'It is worn out. Attack now'}}}
function bossFinal(e,dt=0){
  if(e.act!=='final'){if(!FINAL.on||e.finalDone||e.kind!=='boss'||e.act==='rise'||e.hp>e.maxHp*FINAL.at)return false;
    e.finalDone=true;e.act='final';e.actT=FINAL.wind;e.tel=null;e.wind=0;e.moving=false;e.finPh=0;e.finHit=[];e.finTk=0;
    const ek=Object.keys(FINAL.echo),one=ek.splice(Math.floor(Math.random()*ek.length),1)[0];e.fin={b:-1,k:'',ph:0,T:FINAL.wind,n:finPlan(e).length,echo:[one,pick(ek)]};
    G.fx.push({k:'bossult',art:e.art,name:e.name,move:FINAL.names[e.art]||'Final assault',x:e.x,y:e.y,t:FINAL.wind+.3,m:FINAL.wind+.3});
    if((e.kit||G.stage)===3)for(const b of G.props)if(b.arena){b.done=false;b.cool=0;b.by=-1}
    quake(6);sfx('boss_roar');text(e.x,e.y-(e.ah||100)-10,'Final attack','#ff8f80',true);return true}
  const f=e.fin;if(!f){finEnd(e);return true}
  e.moving=false;if(f.ta!==undefined)e.ang=f.ta;if(f.r0)finShrink(e,f,dt);
  const B=FIN[f.k]||{},b=f.b>=0?finBeat(e,f):null;
  if(b&&f.ph===0&&B.warn)B.warn(e,f,b,dt);if(b&&f.ph===1&&B.tick)B.tick(e,f,b,dt);
  if(e.actT>0)return true;
  if(b&&f.ph===0){finStrikeBeat(e,f,b);e.finHit=[];e.finTk=0;e.finPh=1;if(b.act&&!(B.skip&&B.skip(e,f,b))){f.ph=1;f.T=e.actT=b.act}else{f.ph=2;f.T=e.actT=FINAL.gap}return true}
  if(b&&f.ph===1){if(B.end)B.end(e,f,b);f.ph=2;f.rel=1;f.T=e.actT=FINAL.gap;return true}
  f.b++;if(f.b>=f.n){finEnd(e);return true}
  const nb=finBeat(e,f),NB=FIN[nb.k]||{};f.k=nb.k;f.ph=0;f.rel=0;e.finPh=0;e.finHit=[];e.finTk=0;f.T=e.actT=nb.k==='toll'&&finFolk().length===1?nb.solo:nb.tel;f.z=(NB.start&&NB.start(e,f,nb))||{};
  G.banner={t:Math.min(3,f.T+.4),a:FINAL.names[e.art]||'Final attack',b:finHint(e,f,nb)};sfx('boss_warn');return true}
/* A player's hit on a boss in its final attack: the Gloom Eye's back eye stops the beam, the Cyber Dread's tail is cut
   from behind, and a hit on the Flesh Amalgam frees a caught ally (or, by the caught player, struggles free). */
function finOnHit(e,p){const f=e.fin;if(!f||!p||f.b<0||(p.finHitT||0)>G.t)return;p.finHitT=G.t+FINAL.hitCd;
  if(f.k==='sweep'&&f.ph===1&&eyeBehind(e,p)){f.eye=(f.eye||0)+1;if(f.eye>=finBeat(e,f).stop&&e.actT>0){e.actT=0;text(e.x,e.y-(e.ah||100),'BEAM STOPPED','#ffd860',true)}}
  if(f.need&&!(f.cut>=f.need)&&angGap(Math.atan2(p.y-e.y,p.x-e.x),e.ang+Math.PI)<1.2){f.cut=(f.cut||0)+1;if(f.cut>=f.need){text(e.x,e.y-(e.ah||100),'TAIL CUT','#8fe6ff',true);G.banner={t:2.4,a:'Tail cut',b:'The overload is weaker'};sfx('slash')}}
  if(f.k==='arms'&&f.z&&f.z.c&&f.z.c.length){if(p.finGrab){p.finStr=(p.finStr||0)+1;if(p.finStr>=finBeat(e,f).frees)finRelease(f,p)}else{const q=G.players.filter(o=>f.z.c.includes(o.id||1)).sort((a,c)=>dist(a,p)-dist(c,p))[0];if(q)finRelease(f,q)}}}
/* Where an AI teammate should be during a final attack beat ({x,y}), where it should look ({look}) and whether to dodge now
   ({dash}). Null leaves it to its normal fighting. */
function finGoal(e,q){const g=finGoalAt(e,q),A=G.arena,f=e.fin;
  /* on the Void Weaver's shrinking floor, never aim outside it */
  if(A&&f&&f.r0){const m=A.r-(q.r||13)-14;if(g&&g.x!==undefined){const d=Math.hypot(g.x-A.x,g.y-A.y);if(d>m){g.x=A.x+(g.x-A.x)/d*m;g.y=A.y+(g.y-A.y)/d*m}}
    else if(!g&&dist(q,A)>m-20){const a=Math.atan2(q.y-A.y,q.x-A.x);return{x:A.x+Math.cos(a)*A.r*.6,y:A.y+Math.sin(a)*A.r*.6}}}return g}
function finGoalAt(e,q){const f=e.fin;if(!f||f.b<0||(f.ph===2&&f.k!=='poison'))return null;const z=f.z||{},b=finBeat(e,f),r=q.r||13,dq=dist(q,e),
  from=(x,y,R)=>{const a=Math.hypot(q.x-x,q.y-y)>1?Math.atan2(q.y-y,q.x-x):(q.id||1);return{x:x+Math.cos(a)*R,y:y+Math.sin(a)*R}},
  near=s=>s.slice().sort((a,c)=>Math.hypot(q.x-a[0],q.y-a[1])-Math.hypot(q.x-c[0],q.y-c[1]))[0],around=(a,R)=>({x:e.x+Math.cos(a)*R,y:e.y+Math.sin(a)*R}),
  back=()=>f.need&&!(f.cut>=f.need)?around(e.ang+Math.PI,e.r+r+30):null,
  /* off every line at once: the nearest clear spot, not just off the first line, which where lines cross led onto the next one */
  offLine=()=>{const on=(o,m)=>(z.l||[]).some(l=>pointOnLine(o,{x:l[0],y:l[1]},{x:l[2],y:l[3]},b.w+r+m)),ar=G.arena,in_=ar?ar.r-r-(f.r0?70:20):0/* well inside a floor that shrinks: finGoal pulls in whoever is at its edge */,out=o=>!!ar&&Math.hypot(o.x-ar.x,o.y-ar.y)>in_;if(!on(q,16)&&!(f.r0&&out(q)))return null;let any=null;
    for(let R=20;R<=380;R+=20)for(let i=0;i<20;i++){const o={x:q.x+Math.cos(i*Math.PI/10)*R,y:q.y+Math.sin(i*Math.PI/10)*R};if(out(o)||blocked(o.x,o.y,r))continue;if(!on(o,24))return o;if(!any&&!on(o,4))any=o}return any};
  switch(f.k){
    case 'drop':{const s=(z.s||[]).find(s=>Math.hypot(q.x-s[0],q.y-s[1])<b.r+r+10);return s?from(s[0],s[1],b.r+r+40):null}
    case 'storm':{const s=near(z.sh||[]);return s?{x:s[0],y:s[1]}:null}
    case 'burst':{const c=(f.cr||[]).find(c=>Math.hypot(q.x-c[0],q.y-c[1])<b.r+r+20);return c?from(c[0],c[1],b.r+r+50):null}
    case 'lines':case 'plates':case 'arms':case 'threads':case 'crack':return f.ph===0?offLine():null;
    case 'gaze':return{look:{x:q.x*2-e.x,y:q.y*2-e.y}};
    case 'sweep':{const a=finSweepA(e,f),g=around(a+Math.PI,clamp(dq,e.r+50,170));if(f.ph===1&&angGap(a,Math.atan2(q.y-e.y,q.x-e.x))<.45)g.dash=1;return g}
    case 'wail':return z.off?null:around(z.g,clamp(dq,e.r+70,260));
    case 'shell':{const m=Math.atan2(q.y-e.y,q.x-e.x);let best=z.g,bd=9;for(let i=0;i<b.gaps;i++){const a=z.g+i*TAU/b.gaps,d=angGap(a,m);if(d<bd){bd=d;best=a}}return around(best,clamp(dq,e.r+70,260))}
    case 'charge':{const g=from(e.x,e.y,Math.max(dq,240));if(f.ph===1&&dq<e.r+r+70)g.dash=1;return g}
    case 'band':return dq<(b.r1+b.r2)/2-40?around(Math.atan2(q.y-e.y,q.x-e.x),e.r+r+6):from(e.x,e.y,b.r2+r+50);
    case 'poison':{const s=near(z.s||[]);return s?{x:s[0],y:s[1]}:null}
    case 'seed':{const c=G.players.find(o=>(o.id||1)===z.id);if(!c)return null;if(c!==q)return{x:c.x,y:c.y};const m=finFolk().filter(o=>o!==q).sort((a,o)=>dist(a,q)-dist(o,q))[0];return m?{x:m.x,y:m.y}:null}
    case 'bite':return from(e.x,e.y,e.r+b.r+r+50);
    case 'swing':return around(z.a+Math.PI,e.r+r+40);
    case 'impale':return from(e.x,e.y,b.r+r+70);
    case 'wave':{const u=finUnit(z.a),ahead=(q.x-z.cx)*u.x+(q.y-z.cy)*u.y-finWaveOff(e,f);if(f.ph===1&&ahead>0&&ahead<b.w+r+110)return{x:q.x-u.x*120,y:q.y-u.y*120,dash:1};return back()}
    case 'overload':case 'dark':return back();
    case 'star':case 'toll':return{x:z.x,y:z.y}}
  return null}
function updateBoss(e,dt,d,seen){
  const p=G.p,n=e.kit||G.stage,low=e.hp<e.maxHp*.5;e.actT-=dt;e.hitCd=Math.max(0,e.hitCd-dt);e.ang=e.ang||0;
  e.recover=Math.max(0,e.recover-dt);e.recoil=Math.max(0,e.recoil-dt);e.release=Math.max(0,e.release-dt);e.wornT=Math.max(0,(e.wornT||0)-dt);
  if((e.staggerT||0)>0){e.staggerT=Math.max(0,e.staggerT-dt);e.moving=false;if(Math.random()<.12)burst(e.x+rnd(-e.r,e.r),e.y-16,'#ffd860',1,50);return}
  if((e.breatherT||0)>0){e.breatherT=Math.max(0,e.breatherT-dt);e.moving=false;e.tel=null;return}
  if((e.wornT||0)>0){e.moving=false;e.tel=null;return}
  if(bossFinal(e,dt))return;
  bossEnrage(e,dt);if(n===1)bossPillarRegen(e,dt);
  e.eyeT=Math.max(0,(e.eyeT||0)-dt);e.ghostT=Math.max(0,(e.ghostT||0)-dt);
  if(bossActStage(e,dt,d,seen,p,n))return;
  if(e.act==='charge'){e.trail.push({x:e.x,y:e.y});if(e.trail.length>4)e.trail.shift()}else if(e.trail.length)e.trail.shift();
  if(e.act==='rise'){if(Math.random()<.5)burst(e.x+rnd(-e.r,e.r),e.y,'#8a8478',2,90);if(e.actT<=0){e.act='walk';e.actT=rnd(1,1.8)}return}
  const before=Math.sin((e.walk||0)*BOSS_RATE(e));
  e.punishCd=Math.max(0,(e.punishCd||0)-dt);
  if(e.act==='walk'){
    if(e.punishCd<=0&&seen&&aiOpen(p)){e.punishCd=AI.bossPunishCd;e.actT=Math.min(e.actT,.1);e.cd=Math.min(e.cd,.1)}
    if(d>e.r+p.r+6)steer(e,dt,e.sp*(n===6&&e.fleshSplit&&soloPlay()?FLESH.soloSpeed:n===4?(e.phase>=2?1.5:1):(low?(n===3?BANSHEE.rush:1.25):1)),seen);
    const after=Math.sin((e.walk||0)*BOSS_RATE(e));
    if(e.moving&&before*after<0&&BOSS_STYLE[STYLE_OF[e.art]].step>=6){burst(e.x+(after>0?-1:1)*e.r*.6,e.y,'#8a8478',4,70);quake(.7)}
    if(d<e.r+p.r+14&&e.cd<=0){if(n===7){startGhoulCleave(e,false);return}if(n===6){startFleshGrasp(e);return}e.act=n===5?'sporeSlam':'slam';bossTelegraph(e,'circle',e.r+(n===5?100:52),n===5?.9:n===3?BANSHEE.slamTel:Math.max(.34,.6-n*.02));return}
    if(e.actT<=0&&seen)bossPick(e,n,low);else if(e.actT<=0)e.actT=.6;
  }else if(e.act==='slam'){
    if(e.actT<=0){e.tel=null;if(d<e.r+p.r+52)hurtPlayer(e.dmg*(n===4&&e.phase>=2?1.6:1.2));G.fx.push({k:'ring',x:e.x,y:e.y,r:12,to:e.r+50,t:.22,m:.22,c:'#f0805c'});burst(e.x,e.y,'#8a8478',12,160);e.recover=.3;quake(4);sfx('boom');e.cd=Math.max(.9,1.8-n*.07)*bossCd(e);e.act='walk';e.actT=rnd(1,2);if(bossChains(low)&&dist(e,p)<e.r+p.r+120){e.cd=0;e.act='slam';bossTelegraph(e,'circle',e.r+52,n===3?BANSHEE.slamTel:BOSS_TELEGRAPH)}}
  }else if(e.act==='aim'){if(e.actT>.2)e.ang=aiLead(e,p,430+n*14);if(e.actT<=0){e.act='charge';e.actT=.85;sfx('dash')}
  }else if(e.act==='charge'){const hit=move(e,Math.cos(e.ang)*(430+n*14)*dt,Math.sin(e.ang)*(430+n*14)*dt);if(dist(e,p)<e.r+p.r+2&&e.hitCd<=0){hurtPlayer(e.dmg*1.15);e.hitCd=.6}if(hit||e.actT<=0){if(hit){quake(6);sfx('boom');e.recover=.3}e.tel=null;e.act='walk';e.actT=rnd(1.4,2.6);if(bossChains(low)&&seen){e.act='aim';bossTelegraph(e,'line',e.r+230,BOSS_TELEGRAPH)}}
  }else if(e.act==='nova'){if(e.actT<=0){e.tel=null;const c=(low?16:10)+n,o=rnd(TAU);for(let i=0;i<c;i++){const a=o+i/c*TAU;G.shots.push({x:e.x+Math.cos(a)*bossOut(e),y:e.y-30+Math.sin(a)*bossOut(e),vx:Math.cos(a)*(170+n*4),vy:Math.sin(a)*(170+n*4),r:7,from:'e',life:3.2,dmg:e.dmg*.7,fx:'orb',col:'255,110,90',a})}sfx('bolt');e.release=.25;e.act='walk';e.actT=rnd(1.5,2.8)}
  }else if(e.act==='burrow'){e.moving=false;if(e.actT<=0){const t=topThreatPlayer(e);e.x=t.x;e.y=t.y;e.ang=0;e.act='erupt';bossTelegraph(e,'circle',e.r+82,.6)}
  }else if(e.act==='erupt'){e.moving=false;if(e.actT<=0){e.tel=null;e.buried=false;for(const q of G.players){if(q.deadT>0||q.respawnT>0)continue;if(Math.hypot(q.x-e.x,q.y-e.y)<e.r+82+q.r){G.p=q;hurtPlayer(e.dmg*1.6)}}G.fx.push({k:'ring',x:e.x,y:e.y,r:14,to:e.r+100,t:.3,m:.3,c:'#f0805c'});burst(e.x,e.y,'#8a8478',26,230);quake(7);sfx('boom');e.recover=.45;e.cd=Math.max(.9,1.8-n*.07)*bossCd(e);e.act='walk';e.actT=rnd(1.2,2.2)}
  }else if(e.act==='spray'){e.ang=aiLead(e,p,260+n*6);if(e.actT<=0){e.tel=null;const c=6;for(let i=0;i<c;i++){const a=e.ang+(i-(c-1)/2)*.13;G.shots.push({x:e.x+Math.cos(a)*bossOut(e),y:e.y-28+Math.sin(a)*bossOut(e),vx:Math.cos(a)*(260+n*6),vy:Math.sin(a)*(260+n*6),r:6,from:'e',life:2.4,dmg:e.dmg*.6,fx:'shard',col:'150,230,255',a})}sfx('bolt');quake(3);e.release=.2;e.act='walk';e.actT=rnd(1.4,2.6)}
  }else if(e.act==='call'){if(e.actT<=0){const minions=G.enemies.filter(o=>o.minion).length;if(minions<2+n)for(let i=0;i<2+(n>>2);i++){const a=rnd(TAU),nx=e.x+Math.cos(a)*(e.r+24),ny=e.y+Math.sin(a)*(e.r+24);if(!blocked(nx,ny,13)){const m=useMobs()?spawnMob(0,{x:nx,y:ny},false):spawnRival(0,false,{x:nx,y:ny});if(m){m.aware=true;m.minion=true;m.xp*=.3}}}e.act='walk';e.actT=rnd(1.8,3)}}
}
