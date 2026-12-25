/* Full-body pixel character rig: every character is a small data record, drawn and animated in code. */
const C=o=>Object.assign({s:'#f0c8a0',h:'#3a2a20',hs:'short',hat:null,hc:'#333',t:'#556',t2:'#ddd',o:'shirt',b:'#39404e',f:'#20232c',m:null,w:null,cp:null},o);
const DARK='#6e4a30',TAN='#d2b486',BLK='#20222c',WHT='#eeeae0';
const SPECS={
Detective:C({hat:'fedora',hc:'#6b5540',o:'coat',t:TAN,t2:'#39404e',b:'#4a4238',w:'pistol'}),
Nurse:C({hs:'bun',h:'#6a4228',hat:'nurse',hc:WHT,t:'#6fd6d0',b:'#6fd6d0',f:WHT,w:'medkit'}),
'Beat Cop':C({s:DARK,hat:'police',hc:'#1f2f5e',t:'#2f55a0',o:'belt',t2:'#e8c95c',b:'#1f2f5e',w:'baton'}),
Reporter:C({hs:'long',h:'#6a4228',o:'coat',t:'#8a5a30',t2:'#3a3a44',b:'#3a3a44',w:'camera'}),
Doctor:C({o:'coat',t:WHT,t2:'#3a6a90',b:'#3a5a80',w:'book'}),
Boxer:C({s:'#c98a5e',hat:'hood',hc:'#d05a24',o:'open',t:'#d05a24',t2:'#c98a5e',b:WHT,f:'#a02020',w:'fist',wc:'#c8282a'}),
Priest:C({h:'#aaa',hs:'bald',o:'robe',t:'#1d1f28',t2:WHT,w:'book'}),
Mechanic:C({hs:'pony',h:'#7a5230',m:'goggles',o:'overalls',t:'#a8a48a',t2:'#6c705a',b:'#6c705a',w:'wrench'}),
SWAT:C({hat:'riot',hc:'#1b1e28',o:'vest',t:'#262c3a',t2:'#141720',b:'#262c3a',w:'shield'}),
Judge:C({hs:'long',h:'#4a3020',o:'robe',t:'#17181f',t2:WHT,w:'gavel'}),
Paramedic:C({s:'#7a4e30',hs:'pony',h:'#20150e',o:'hivis',t:'#b6e02a',t2:'#c8ccc0',b:'#1f2a38',w:'medkit'}),
Athlete:C({hat:'band',hc:WHT,o:'stripe2',t:'#1f4aa8',t2:WHT,b:'#1f4aa8',f:WHT,w:'fist',wc:'#f0c8a0'}),
Baker:C({h:'#a04a30',hs:'bun',o:'apron',t:'#b09a70',t2:WHT,b:'#5a4a38',w:'pin'}),
Boss:C({hat:'fedora',hc:'#20222c',hb:'#c8282a',h:'#a01818',hs:'long',m:'shade',o:'coat',t:'#262833',t2:'#a01818',b:'#20222c',w:'cane'}),
Brute:C({hat:'flat',hc:'#3a3e48',m:'skull',o:'vest',t:'#d8d4c8',t2:'#3a3e48',b:'#3a3e48',f:'#7a4e30',w:'tommy'}),
Sister:C({hat:'hood',hc:'#30323c',o:'robe',t:'#30323c',t2:'#e8c95c',w:'flask',wc:'#7a3ab0'}),
Shadow:C({hat:'fedora',hc:'#7a5a30',m:'void',o:'coat',t:'#8a6a3a',t2:'#20222c',b:'#20222c',w:'pistol',s:'#15161e'}),
Scribe:C({h:'#606060',m:'glasses',o:'suit',t:'#1a1b24',t2:WHT,b:'#1a1b24',cp:'#b81e28',w:'book'}),
Chemist:C({hat:'flat',hc:'#3a3e48',o:'apron',t:'#c8c4b4',t2:'#6a4a30',b:'#3a3a44',f:'#6a4a30',w:'flask',wc:'#3ac85a'}),
Driver:C({hat:'cap',hc:'#2a2c3a',m:'bandana',mc:'#a01818',o:'vest',t:'#2a2c3a',t2:'#a01818',b:'#20222c',w:'hook'}),
Soldier:C({s:'#a87850',hat:'hood',hc:'#a01818',o:'belt',t:'#20222c',t2:'#e8b82a',b:'#20222c',w:'tommy'}),
Spy:C({h:'#6a4228',m:'domino',mc:'#20222c',o:'coat',t:TAN,t2:'#20222c',b:'#3a3a44',w:'candle'}),
Prelate:C({h:'#15161e',o:'sash',t:'#1a1b24',t2:'#7a3a8a',b:'#1a1b24',w:'knife'}),
Grandmaster:C({h:'#b0b0b0',o:'robe',t:'#20182c',t2:'#d9a22a',w:'book',wc:'#e8702a'}),
Executioner:C({hat:'hood',hc:'#15161e',m:'void',s:'#15161e',o:'shirt',t:'#d8d4c8',b:'#3a3e48',f:'#7a4e30',w:'cleaver'}),
Undertaker:C({hat:'top',hc:'#20222c',s:'#b8b8a8',m:'shade',o:'coat',t:'#4a5238',t2:'#20222c',b:'#20222c',w:'shovel'}),
Whisperer:C({hat:'fedora',hc:'#5f5a2c',o:'coat',t:'#8a7a4a',t2:'#20222c',b:'#20222c',w:'orb',wc:'#a050d8'}),
Smuggler:C({h:'#4a3020',o:'coat',t:'#3f4a38',t2:'#6a4a30',b:'#2c3a5a',w:'pistol'}),
Apothecary:C({hat:'bowler',hc:'#20222c',m:'goggles',mc:'#3ac85a',o:'apron',t:'#c8c4b4',t2:'#6a4a30',b:'#3a3a44',w:'flask',wc:'#3ac85a'}),
Silencer:C({s:'#7a5a40',hat:'hood',hc:'#20222c',m:'skull',o:'coat',t:'#20222c',t2:'#15161e',b:'#15161e',w:'knife'}),
Medium:C({hs:'bob',h:'#15161e',hat:'band',hc:'#4a4a5a',o:'dress',t:'#20222c',t2:'#8a8a9a',w:'orb',wc:'#a050d8'}),
Usurer:C({h:'#b0b0b0',hs:'bald',m:'glasses',o:'suit',t:'#20222c',t2:WHT,b:'#20222c',w:'money'}),
Initiate:C({h:'#4a3020',hat:'band',hc:'#3a3e48',o:'open',t:'#20222c',t2:WHT,b:'#2c3f7a',w:'knife'}),
/* heroes from the update sheets */
Vigilante:C({hat:'hood',hc:'#20222c',m:'bandana',mc:'#15161e',o:'hoodie',t:'#2a2c36',t2:'#343744',b:'#23252f',f:'#2c2e38',w:'hook'}),
Guardian:C({hat:'helm',hc:'#30323c',o:'vest',t:'#3a3c48',t2:'#d9a22a',b:'#30323c',f:'#d9a22a',w:'shield',wc:'#d9a22a'}),
Ranger:C({hat:'hood',hc:'#2f5a30',m:'shade',cp:'#2f5a30',o:'belt',t:'#4a4e44',t2:'#6a4a2a',b:'#44483f',f:'#6a4a2a',w:'bow'}),
Inventor:C({h:'#5a3a20',m:'goggles',mc:'#3ac85a',o:'coat',t:'#6a4a2a',t2:'#7a8a70',b:'#2c3a5a',w:'blaster'}),
Firefighter:C({hat:'fire',hc:'#2a2a30',o:'hivis',t:'#3a3428',t2:'#e8d84a',b:'#3a3428',f:'#e8b82a',w:'axe'}),
/* The Gunslinger (replaced the Shadow, 2026-12-01): long dark hair under a purple bandana, a studded leather duster over a grey
   shirt, two crossed ammo belts, a sawed-off shotgun; in Dual Guns a second one in the other hand (spec 'Gunslinger Dual') */
Gunslinger:C({s:'#e2b48a',h:'#2a221c',hs:'long',hat:'band',hc:'#7a3ab0',o:'ammo',t:'#5a4a3e',t2:'#c8962a',b:'#3a3430',f:'#2a201a',w:'shotgun'}),
Prodigy:C({h:'#6a4228',hat:'band',hc:'#4a2a7a',o:'open',t:'#3a2448',t2:'#5a3090',b:'#2a2c3a',f:'#d8d4c8',w:'bat'}),
Sage:C({h:'#a8a8a8',m:'glasses',o:'coat',t:'#3a3a30',t2:'#7a4a20',b:'#2a2a24',w:'book',wc:'#a050d8'}),
/* Falcon EX (key Patriot): winged helm, glowing V visor, red falcon chest, red cape and scarf, wind gauntlets */
Patriot:C({hat:'falcon',hc:'#2f6ad8',m:'falcon',mc:'#6fe8ff',o:'falcon',t:'#2f55c8',t2:'#d82a2a',b:'#2f55c8',f:'#d82a2a',cp:'#b81e2a',w:'wind',wc:'#6fe8ff'}),
Phantom:C({s:'#2a6a50',hat:'hood',hc:'#2a5a48',m:'void',o:'robe',t:'#2f6a54',t2:'#6fe0a0',w:'orb',wc:'#6fe0a0'}),
Pyromancer:C({s:'#15161e',hat:'hood',hc:'#7a2a1a',m:'void',o:'robe',t:'#3a2a24',t2:'#d9702a',w:'orb',wc:'#ff8a2a'}),
Chronomancer:C({h:'#6a4228',m:'goggles',mc:'#3ac85a',o:'coat',t:'#20222c',t2:'#6a4a2a',b:'#20222c',w:'orb',wc:'#6fd6ff'}),
Beastmaster:C({s:'#c49068',h:'#5a3a20',hs:'long',o:'open',t:'#9a9080',t2:'#c49068',b:'#4a4a44',f:'#6a4a2a',w:'spear'}),
Voidwalker:C({s:'#10101c',hat:'hood',hc:'#2a2a38',m:'void',o:'robe',t:'#14142a',t2:'#6a4ad8',w:'orb',wc:'#a050d8'}),
Exorcist:C({h:'#909090',o:'robe',t:'#20222c',t2:WHT,w:'censer'}),
'Gravity Mage':C({h:'#5a3a20',cp:'#4a2a7a',o:'belt',t:'#2a2438',t2:'#7a4ad8',b:'#2a2438',f:'#6a3aa8',w:'orb',wc:'#a050d8'}),
Druid:C({hat:'antler',hc:'#3a5a28',o:'belt',t:'#3a6a2a',t2:'#6a4a2a',b:'#5a4028',f:'#5a4028',w:'herb'}),
Cyborg:C({m:'goggles',mc:'#6fd6ff',o:'vest',t:'#6a7078',t2:'#3a4048',b:'#5a6068',f:'#3a4048',w:'fist',wc:'#9aa4ae'}),
Illusionist:C({hat:'top',hc:'#20222c',o:'suit',t:'#20222c',t2:'#a01818',b:'#20222c',cp:'#a01818',w:'cards'}),
/* villains from the update sheets */
Necromancer:C({s:'#15201c',hat:'hood',hc:'#20242a',m:'void',mc:'#3ae890',o:'robe',t:'#20302a',t2:'#3a6a4a',w:'staff',wc:'#6fe0a0'}),
'Blood Reaper':C({s:'#15161e',hat:'hood',hc:'#6a1c24',m:'void',o:'vest',t:'#44464e',t2:'#7a1c28',b:'#44464e',f:'#30323a',w:'scythe'}),
'Toxin Alchemist':C({h:'#6a4228',m:'goggles',mc:'#3ac85a',o:'belt',t:'#5a6038',t2:'#6a4a2a',b:'#4a4438',f:'#6a4a2a',cp:'#6a7040',w:'flask',wc:'#3ac85a'}),
'Soul Stealer':C({s:'#15161e',hat:'hood',hc:'#4a3058',m:'void',o:'robe',t:'#4a3058',t2:'#a050d8',w:'candle'}),
'Shadow Monarch':C({s:'#b8bcc8',h:'#30323c',o:'suit',t:'#1a1b24',t2:'#a01818',b:'#1a1b24',cp:'#a01818',w:'sword',wc:'#7a3ab0'}),
Puppeteer:C({hat:'top',hc:'#30323c',hb:'#7a3a8a',o:'coat',t:'#2a2228',t2:'#7a3a8a',b:'#20222c',w:'orb',wc:'#a050d8'}),
'Void Empress':C({h:'#4a3020',hs:'long',hat:'crown',hc:'#40404e',o:'dress',t:'#2a2438',t2:'#a050d8',f:'#20222c',w:'orb',wc:'#a050d8'}),
'Plague Doctor':C({hat:'top',hc:'#2a2a30',m:'beak',o:'coat',t:'#3a3830',t2:'#20222c',b:'#2a2a24',f:'#5a4028',w:'medkit'}),
'Mad Scientist':C({h:'#d8dce0',hs:'wild',m:'goggles',mc:'#6fd6ff',o:'coat',t:WHT,t2:'#40404e',b:'#30323c',w:'blaster'}),
'Demon Knight':C({hat:'horn',hc:'#30323c',o:'vest',t:'#30323c',t2:'#d9702a',b:'#30323c',f:'#d9702a',w:'sword',wc:'#ff8a2a'}),
'Gravity Weaver':C({s:'#15161e',hat:'hood',hc:'#3a2a50',m:'void',o:'robe',t:'#3a2a50',t2:'#7a4ad8',w:'orb',wc:'#a050d8'}),
'Mecha Tyrant':C({s:'#8a8f98',hs:'bald',h:'#6a7078',m:'shade',mc:'#ff2020',o:'vest',t:'#5a5e66',t2:'#7a3a30',b:'#5a5e66',f:'#3a3e46',w:'fist',wc:'#9aa4ae'}),
'Chrono Thief':C({h:'#5a3a20',m:'bandana',mc:'#20222c',o:'belt',t:'#2a2c36',t2:'#c8a030',b:'#2a2c36',f:'#6a4a2a',w:'pistol'}),
'Swarm Queen':C({s:'#8a5a30',h:'#6a4220',hs:'bald',hat:'crown',hc:'#e8c02a',o:'stripes',t:'#8a5a30',t2:'#c8b040',b:'#6a4220',f:'#4a3018',cp:'#c8c0a0',w:'orb',wc:'#b6e02a'}),
'Ice Archmage':C({s:'#c8d8e8',hat:'hood',hc:'#5a8ac0',o:'robe',t:'#6a9ad0',t2:'#d8ecff',w:'staff',wc:'#a8e8ff'}),
'Deep Siren':C({s:'#3aa890',h:'#1a4a50',hs:'long',o:'robe',t:'#2a7a78',t2:'#c060a0',w:'trident'}),
'Ash Shaman':C({s:'#d8d0c0',hat:'horn',hc:'#3a2a24',m:'skull',o:'belt',t:'#6a3a28',t2:'#a02a20',b:'#3a3028',f:'#6a4a2a',w:'censer'}),
'Soul Forger':C({hat:'helm',hc:'#30323c',o:'vest',t:'#30323c',t2:'#e8892a',b:'#30323c',f:'#e8892a',w:'hammer'}),
'Mirror Jester':C({s:'#e8e4d8',hat:'jester',hc:'#a02a70',m:'domino',mc:'#a01818',o:'stripes',t:'#20222c',t2:'#a02a70',b:'#20222c',f:'#a02a70',w:'knife'}),
'Cyber Priest':C({s:'#10121a',hat:'hood',hc:'#22242e',m:'void',mc:'#a050d8',o:'robe',t:'#22242e',t2:'#6fe0d8',w:'medkit'}),
/* villain minions: weak ones, then the strong ones drawn larger */
Skeleton:C({s:'#e4dcc4',h:'#e4dcc4',hs:'bald',m:'skull',o:'ribs',t:'#2a2a32',t2:'#e4dcc4',b:'#d8d0b8',f:'#a8a090',w:'sword',wc:'#a8b0b8'}),
'Bone Goliath':C({s:'#e4dcc4',h:'#e4dcc4',hs:'bald',hat:'horn',hc:'#bdb59c',m:'skull',o:'ribs',t:'#30302e',t2:'#e4dcc4',b:'#d8d0b8',f:'#6a6458',w:'hammer'}),
Voidling:C({s:'#14142a',hat:'hood',hc:'#2a2048',m:'void',o:'robe',t:'#2a2048',t2:'#a050d8',w:'knife'}),
'Void Goliath':C({s:'#14142a',hs:'bald',h:'#14142a',hat:'horn',hc:'#3a2a58',m:'void',o:'vest',t:'#2a2048',t2:'#7a4ad8',b:'#20183a',f:'#a050d8',w:'fist',wc:'#a050d8'}),
'Toxin Grunt':C({s:'#5a6038',hat:'hood',hc:'#8aa83a',m:'goggles',mc:'#3ac85a',o:'hivis',t:'#6a8a2a',t2:'#d8e84a',b:'#4a5a28',f:'#2a3018',w:'flask',wc:'#8cf046'}),
'Toxin Enforcer':C({s:'#5a6038',hat:'helm',hc:'#4a5a28',o:'vest',t:'#5a7028',t2:'#b6e02a',b:'#3a4a20',f:'#b6e02a',cp:'#3a4a20',w:'cleaver'}),
/* city people */
Clerk:C({o:'suit',t:'#c8d8ea',t2:'#20305a',b:'#4a4c56'}),Busker:C({hat:'beanie',hc:'#3a3e48',hs:'long',h:'#7a5230',t:'#59603c',b:'#3a5a80'}),
Sweeper:C({s:DARK,hat:'cap',hc:'#5ab020',o:'hivis',t:'#b6e02a',t2:'#c8ccc0',b:'#2f7040'}),Mail:C({s:DARK,hat:'police',hc:'#2c3f7a',t:'#2f55a0',b:'#2f55a0'}),
/* the scout of Stage 1's main quest (2026-12-22): a royal falconer, teal and gold, who is nobody else on the map */
Falconer:C({hat:'hood',hc:'#1f7a78',hs:'long',h:'#a8482a',o:'belt',t:'#efe2c0',t2:'#e0a92e',b:'#4a3a2c',f:'#7a4a26',cp:'#1f7a78'}),
Tourist:C({hat:'ranger',hc:'#c8b88a',o:'stripes',t:'#d04a30',t2:'#e8c95c',b:'#c0ac78'}),Patron:C({hs:'long',h:'#4a3020',o:'coat',t:'#b09a70',t2:'#4a7a8a',b:'#6a2a3a'}),
Gardener:C({hat:'ranger',hc:'#c8b88a',o:'overalls',t:'#c8c4b4',t2:'#3a6a9a',b:'#3a6a9a'}),Builder:C({hat:'hard',hc:'#e8c02a',hs:'bun',o:'vest',t:'#30323c',t2:'#e8892a',b:'#3a5a80'}),
Shopper:C({hs:'long',h:'#7a5230',t:'#8a2a4a',b:'#4a6a9a'}),Plumber:C({hat:'cap',hc:'#3a5a7a',t:'#3f5a78',b:'#8a7040'}),
Commuter:C({h:'#606060',o:'coat',t:TAN,t2:'#20222c',b:'#3a3a44'}),Barista:C({hs:'bun',h:'#6a4228',o:'apron',t:WHT,t2:'#30323c',b:'#30323c'}),
Elder:C({h:'#c8c8c8',hs:'bun',t:'#8a5a70',t2:'#c8b0d0',b:'#6a4a5a'}),Janitor:C({o:'overalls',t:'#c8d0d8',t2:'#3a6a9a',b:'#3a6a9a'}),
Chef:C({hat:'chef',hc:WHT,t:WHT,b:'#30323c'}),Guard:C({s:DARK,hat:'police',hc:'#1b2040',t:'#1f2a48',b:'#1b2040'}),
Carpenter:C({h:'#7a4a28',o:'stripes',t:'#a02a2a',t2:'#30323c',b:'#3a4a5a'}),Singer:C({hat:'beanie',hc:'#3a3e48',hs:'long',t:'#30323c',b:'#30323c'}),
Fisher:C({hat:'ranger',hc:'#7a7a4a',o:'vest',t:'#4a6a4a',t2:'#7a7a50',b:'#5a5a48'}),Oldman:C({hat:'flat',hc:'#5a5a38',h:'#c8c8c8',o:'coat',t:'#6a5a38',t2:'#3a3a30',b:'#4a4438'})
};
const NPC_NAMES=['Clerk','Busker','Sweeper','Mail','Tourist','Patron','Gardener','Builder','Shopper','Plumber','Commuter','Barista','Elder','Janitor','Chef','Guard','Carpenter','Singer','Fisher','Oldman'];
const RANGED_W=new Set(['pistol','shotgun','tommy','hellfire','blaster','camera','book','flask','orb','candle','torch','medkit','money','bow','cards','herb','censer','staff']);
/* Frames are 64 px: full chibi bodies, about 2.5 heads tall, so faces have room for brows and details. */
const FS=64;
/* Long weapons are held upright between attacks, so the chibi silhouette reads clearly. */
const UPRIGHT_W=new Set(['sword','axe','bat','spear','trident','scythe','hammer','shovel','baton','knife','cleaver','gavel','wrench','pin','firestaff']);
/* The ten weapon levels (Z-222, 2026-12-22). Every weapon, the fists and the signature moves climb the same ten steps, and each step has its
   own name, colours, ornament and gain. r: dark, middle and light of the metal; a: the glowing accent; d: what the level adds. Levels keep what
   the ones before gave. three/levels.js draws the same ten on the block weapons (test-three.mjs compares the colours). */
const WEAPON_LV=[null,
 {n:'Honed',r:['#5c6876','#a9b8c6','#f2f8ff'],a:'#ffffff',d:'A keen white edge. Hits harder and covers more ground.'},
 {n:'Runed',r:['#243a66','#4a78b8','#a8d8ff'],a:'#58e0ff',d:'Blue runes. Covers more ground again and wakes the weapon’s own effect.'},
 {n:'Ember',r:['#3a1c16','#8a3a20','#e88848'],a:'#ff8a1e',d:'Burning seams. 15% more damage to an enemy at full life.'},
 {n:'Jade',r:['#0e4636','#2a9a70','#a4f0c8'],a:'#4cf0a0',d:'Green stone and spurs. Hits push enemies 25% further.'},
 {n:'Gilded',r:['#7a4c0c','#dca02c','#ffeea0'],a:'#ffd040',d:'Gold rims and a crowned tip. A hit gives back 1 mana.'},
 {n:'Frost',r:['#2c6a94','#7cc8ec','#f0fcff'],a:'#a8f0ff',d:'Ice crystals. Hits slow enemies for 1 second, but not bosses.'},
 {n:'Storm',r:['#2a2264','#6456c4','#cfc8ff'],a:'#fff060',d:'Lightning runs along it. Every 5th hit jumps to a second enemy for 40% damage.'},
 {n:'Blood',r:['#3c060e','#a01426','#f0586a'],a:'#ff2440',d:'Red thorns. 20% more damage to enemies under 30% life.'},
 {n:'Void',r:['#0c0616','#34184e','#8a58c0'],a:'#c060ff',d:'Black shards float round it. A hit heals 1% life, once a second at most.'},
 {n:'Dawn',r:['#c08a34','#fff0c0','#ffffff'],a:'#fff4a8',d:'Wings and a halo of light. Every 10th hit bursts for 60% damage to all enemies close by.'}];
/* weapons with no blade or barrel: the whole thing takes the level's colours, and the ornament goes all round it */
const LV_ROUND=new Set(['fist','fists','wind','shield','orb','flask','book','camera','candle','cards','medkit','herb','money','censer','lantern','watch','hourglass','blackhole','fire','holo','strings','torch']);
const LV_ART=new Map(),lvRgb=s=>[1,3,5].map(i=>parseInt(s.slice(i,i+2),16)),lvMix=(a,b,k)=>a.map((v,i)=>v+(b[i]-v)*k);
/* one weapon at one level: the plain drawing recoloured pixel by pixel, then the level's ornament along its outline. N: the picture's side, the hand in its middle */
function levelArt(id,a,wc,skin,atk,lv){const key=[id,Math.round(a*50),wc||'',skin||'',+atk||0,lv].join('|');let cv=LV_ART.get(key);if(cv)return cv;const N=112,O=N/2,L=WEAPON_LV[lv];
 cv=document.createElement('canvas');cv.width=cv.height=N;const g=cv.getContext('2d',{willReadFrequently:true});
 if(id==='fist'){/* an upgraded fist wears a plated glove */const P=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(O+x,O+y,w,h)};P(-4,-4,9,7,'#8a8f98');P(-4,-4,9,1,'#e8ecf0');for(const x of [-4,-2,0,2,4])P(x,-5,1,3,'#f4f6f8');for(const x of [-3,-1,1,3])P(x,-4,1,4,'#3a3e46');P(-5,-1,2,3,'#b4bac2');P(-3,3,7,1,'#30343c');P(-4,4,9,3,'#70767e');P(-4,4,9,1,'#d0d6dc')}
 else drawWeaponSprite(g,id,O,O,a,wc,skin,atk);
 const im=g.getImageData(0,0,N,N),D=im.data,round=LV_ROUND.has(id),bow=id==='bow',ea=round||id==='staff'||id==='skullstaff'||id==='firestaff'?-Math.PI/2:bow?a+Math.PI/2:UPRIGHT_W.has(id)&&!atk?a-2.75:a,c=Math.cos(ea),s=Math.sin(ea);
 const mask=new Uint8Array(N*N),lo={},hi={};let u0=99,u1=-99;
 for(let y=0;y<N;y++)for(let x=0;x<N;x++){if(D[(y*N+x)*4+3]<100)continue;mask[y*N+x]=1;const dx=x-O,dy=y-O,u=Math.round(dx*c+dy*s),v=-dx*s+dy*c;if(u<u0)u0=u;if(u>u1)u1=u;if(!(lo[u]<=v))lo[u]=v;if(!(hi[u]>=v))hi[u]=v}
 if(u1<u0){LV_ART.set(key,cv);return cv}
 const R=L.r.map(lvRgb),A=lvRgb(L.a),head=round||bow?u0:Math.round(u0+(u1-u0)*.4),W=[255,255,255];
 for(let i=0;i<mask.length;i++){if(!mask[i])continue;const j=i*4,dx=i%N-O,dy=(i/N|0)-O,u=dx*c+dy*s,l=(D[j]*.3+D[j+1]*.59+D[j+2]*.11)/255,t=l<.4?lvMix(R[0],R[1],l/.4):lvMix(R[1],R[2],(l-.4)/.6),k=u>=head?round?.68:.85:.3,o=lvMix([D[j],D[j+1],D[j+2]],t,k);D[j]=o[0];D[j+1]=o[1];D[j+2]=o[2]}
 const at=(u,v)=>{const x=Math.round(O+u*c-v*s),y=Math.round(O+u*s+v*c);return x<0||y<0||x>=N||y>=N?-1:y*N+x},px=(i,q)=>{const j=i*4;D[j]=q[0];D[j+1]=q[1];D[j+2]=q[2];D[j+3]=255};
 const on=(u,v,q)=>{const i=at(u,v);if(i>=0&&mask[i])px(i,q)},out=(u,v,q)=>{const i=at(u,v);if(i>=0&&!mask[i])px(i,q)},any=(u,v,q)=>{const i=at(u,v);if(i>=0)px(i,q)};
 const near=(T,u)=>{for(let k=0;k<6;k++){if(T[u-k]!==undefined)return T[u-k];if(T[u+k]!==undefined)return T[u+k]}return 0},H=u=>Math.round(near(hi,u)),B=u=>Math.round(near(lo,u)),mid=u=>Math.round((H(u)+B(u))/2),side=(u,q,d)=>q>0?H(u)+d:B(u)-d;
 const band=(u,q)=>{for(let v=B(u);v<=H(u);v++)on(u,v,q)},line=(q,d=0)=>{for(let u=head;u<=u1;u++)for(const z of [1,-1])(d?out:on)(u,side(u,z,d),q)};
 if(lv===1){for(let u=head;u<=u1;u++){on(u,H(u),W);on(u,H(u)-1,R[2])}band(head,R[2]);band(head+1,W)}
 else if(lv===2){band(head,A);for(let u=head+3;u<=u1-1;u+=4){const m=mid(u);on(u,m,A);on(u+1,m+1,A);on(u+1,m-1,A);on(u+2,m,W)}out(u1+1,mid(u1),A)}
 else if(lv===3){for(let u=head;u<=u1;u++)on(u,mid(u)+(u%4<2?0:1),u%3?A:[255,226,120]);for(let u=head+2;u<=u1;u+=4)for(const z of [1,-1]){out(u,side(u,z,1),A);out(u-1,side(u,z,1),[200,60,20]);if((u-head)%8<4)out(u+1,side(u,z,2),[255,210,90])}const m=mid(u1);for(let k=1;k<=4;k++){out(u1+k,m,k<3?A:[255,220,110]);if(k<3){out(u1+k,m+1,[230,80,24]);out(u1+k,m-1,[230,80,24])}}}
 else if(lv===4){for(const z of [1,-1]){for(let k=1;k<=4;k++){out(head+k-1,side(head,z,k),R[1]);out(head+k,side(head,z,k),R[2])}for(let u=head+5;u<=u1;u+=5){out(u,side(u,z,1),A);out(u+1,side(u,z,1),R[1])}}for(let u=head+3;u<=u1;u+=6){on(u,mid(u),A);on(u+1,mid(u),R[2])}}
 else if(lv===5){line(R[1],1);band(head,R[2]);band(head+1,R[0]);band(head+2,R[2]);const m=mid(u1);for(const v of [-3,0,3])for(let k=1;k<=(v?3:5);k++)out(u1+k,m+v,k>2?R[2]:A);for(const v of [-2,-1,1,2])out(u1+1,m+v,R[1]);on(head+5,mid(head+5),[230,40,60]);on(head+6,mid(head+5),[230,40,60])}
 else if(lv===6){let z=1;for(let u=head;u<=u1;u+=3,z=-z){const n=2+(u*7%3);for(let k=1;k<=n+1;k++){out(u+k,side(u,z,k),k>n?W:A);if(k<n)out(u+k-1,side(u,z,k),R[1])}}const m=mid(u1);for(let k=1;k<=6;k++){out(u1+k,m,k>4?W:R[2]);if(k<4){out(u1+k,m+1,A);out(u1+k,m-1,R[1])}}}
 else if(lv===7){const zz=u=>{const q=((u-head)%8+8)%8;return q<4?q/2-1:3-q/2};for(let u=Math.max(u0,head-4);u<=u1+2;u++){const h=Math.max(3,(H(u)-B(u))/2+2),v=mid(u)+Math.round(zz(u)*h);any(u,v,A);any(u,v+1,A);out(u,v-1,[180,150,255])}for(const z of [1,-1]){out(u1+3,mid(u1)+z*3,A);out(u1+4,mid(u1)+z*4,W)}}
 else if(lv===8){for(const z of [1,-1])for(let u=head+(z>0?0:2);u<=u1;u+=5)for(let k=1;k<=4;k++){out(u-k+1,side(u,z,k),k>3?A:R[1]);if(k<3)out(u-k+2,side(u,z,k),R[0])}for(let u=head;u<=u1;u++)on(u,mid(u),u%5?A:R[2]);const m=mid(u1);for(let k=1;k<=4;k++)out(u1+(k<4?k:2),m+k-1,k>2?A:R[1])}
 else if(lv===9){line(A,1);for(let u=head;u<=u1;u++)if(H(u)-B(u)>1)on(u,mid(u),R[0]);for(let u=head+1,z=1;u<=u1+4;u+=5,z=-z){const v=side(Math.min(u,u1),z,4);for(let i=0;i<3;i++)for(let j=0;j<2;j++)out(u+i-(j?1:0),v+j*z,i+j>2?[230,190,255]:j?A:R[1])}const m=mid(u1);out(u1+3,m,A);out(u1+4,m,W);out(u1+5,m,A)}
 else{line(R[1],1);for(let u=head;u<=u1;u++)on(u,mid(u),W);for(const z of [1,-1])for(let i=0;i<4;i++)for(let k=1;k<=8-i*2;k++){const v=side(head,z,k),u=head-i*2+Math.round(k*.45);any(u,v,k>6-i*2?W:i%2?R[1]:R[2]);out(u-1,v,R[0])}
  const m=mid(u1);for(let i=0;i<20;i++){const q=i/20*Math.PI*2;out(u1+1+Math.cos(q)*6,m+Math.sin(q)*6,i%5?A:W)}for(let k=1;k<=4;k++){out(u1+k,m,W);if(k<3){out(u1+1,m+k,A);out(u1+1,m-k,A)}}}
 g.putImageData(im,0,0);if(LV_ART.size>900)LV_ART.clear();LV_ART.set(key,cv);return cv}
/* A bow in the flat pictures: its grip is in the hand, the wood curves back from there and the string is behind it. pull: how far the string is drawn (0: at rest).
   This is where the string's middle is, with the arrow on top of the fist, and how deep the wood bends */
const bowNock=(hx,hy,a,pull)=>{const d=pull?8:6,u=Math.cos(a)<0?2:-2,p=a+Math.PI/2;return[hx-Math.cos(a)*(d+(pull||0))+Math.cos(p)*u,hy-Math.sin(a)*(d+(pull||0))+Math.sin(p)*u,d]};
/* How it is held (owner 2026-12-23: "left hand hold bow, right hand pulls the string"). w, e: the bow arm and its elbow, from straight out (0) to straight down (a quarter turn);
   t: how far the bow itself tips over; p: how far the string is pulled, -1 when the other hand is off it. sd: seen from the side, c: where the stride is */
function bowPose(sd,anim,f,c=0){const P=7;
 if(anim==='attack')return[{w:.4,e:0,t:0,p:2},{w:0,e:0,t:0,p:P},{w:-.05,e:0,t:0,p:-1},{w:.08,e:0,t:0,p:-1},{w:.6,e:-.3,t:0,p:-1}][f];
 if(anim==='charge')return{w:0,e:0,t:0,p:P-(f&1)};if(anim==='beam')return{w:-.05,e:0,t:0,p:-1};if(anim==='guard')return{w:.15,e:0,t:0,p:-1};if(anim==='cast')return{w:-1.1,e:0,t:0,p:-1};
 if(anim==='hit')return{w:.5,e:-.2,t:-.35,p:-1};if(anim==='dodge')return{w:.8,e:0,t:-.6,p:-1};if(anim==='ko')return{w:1.2,e:0,t:.9,p:-1};
 const run=anim==='run',k=run?.26:anim==='walk'?.13:0;return sd?{w:.85+k*c,e:-.6,t:run?.2:0,p:-1}:{w:.75-k*c*.6,e:.3,t:0,p:-1}}
/* The weapons, drawn anew (Z-265, owner 2026-12-24: "re-draw all the weapons (except June) based on the updated characters"): round bars and balls with a lit side and a
   shaded one, tapered blades, and the same shapes as the block weapons in three/arms.js. In a weapon d runs along the arm from the hand and i across it (down the page
   when the arm points right). Those that stand or hang in the hand (WEAPON_UP) keep to the page: d is up and i to the right. */
/* A weapon that is put away (R, game.js HOLSTER), in the flat pictures: a small one hangs at the hip, one of light or wind goes out, every other lies across the back.
   It is asked for by a mark after the weapon's name ('sword*7~2'): 0 away, 1 the hand on its way, 2 the hand at it, 3 in the hand, on its way (HOL in render.js) */
const STOW_OUT=new Set(['orb','wind','fire','blackhole','holo','strings','fist']),STOW_HIP=new Set(['pistol','knife','candle','book','flask','camera','money','medkit','censer','herb','cards','gavel','wrench','torch','watch','hourglass','lantern','cleaver','glowsword','hook']);
const stowOf=id=>!id||STOW_OUT.has(id)?'out':STOW_HIP.has(id)?'hip':'back';
/* when it is drawn: from the front a book or a bottle at the hip is half behind the body */
const stowWhen=(id,dir)=>{const s=stowOf(id);return s==='hip'&&dir===0&&WEAPON_UP.has(id)?'back':s};
/* the arm and its forearm on the way to it: sd from the side, n 1 half way, 2 there */
const stowArm=(at,sd,n)=>at==='back'?sd?n<2?[-1,-.9]:[-1.9,-1]:n<2?[-.3,-1]:[-.9,-1.5]:sd?n<2?[1.1,-.6]:[1.75,-.1]:n<2?[1.1,.3]:[1.7,.3];
function stowDraw(g,id,sp,dir,bx,ty,hip,skin,side=1){const at=stowOf(id);if(at==='out')return;const sd=dir===2,put=(x,y,a,up)=>{
  if(!WEAPON_UP.has(id)){drawWeaponSprite(g,id,x,y,a,sp.wc,skin,id==='bow'?false:true,sp.lv);return}
  if(!up){drawWeaponSprite(g,id,x,y,a,sp.wc,skin,false,sp.lv);return}
  const c=document.createElement('canvas');c.width=c.height=112;drawWeaponSprite(c.getContext('2d'),id,56,56,0,sp.wc,skin,false,sp.lv);g.save();g.imageSmoothingEnabled=false;g.translate(Math.round(x),Math.round(y));g.rotate(a+Math.PI/2);g.drawImage(c,-56,-56);g.restore()};
 if(at==='hip'){put(sd?bx-1:bx+side*9,hip+(WEAPON_UP.has(id)?3:0),sd?1.9:Math.PI/2-side*.12);return}
 if(id==='shield'){put(sd?bx-9:bx,ty+9,0);return}
 if(id==='bow'){put(sd?bx-6:bx,ty+9,sd?Math.PI+.25:dir===1?-.55:Math.PI+.55);return}
 // a pole: its head up over the shoulder; a blade or a club: its grip there
 if(WEAPON_UP.has(id)||id==='spear'||id==='trident'||id==='scythe'){if(dir===0)put(bx+4,ty+9,-.62,1);else put(sd?bx-7:bx+2,ty+10,sd?-Math.PI/2-.3:-.95,1);return}
 put(sd?bx-5:bx+side*12,ty-1,sd?Math.PI/2+.3:side>0?2.3:Math.PI-2.3)}
const WEAPON_UP=new Set(['book','shield','flask','wind','fist','medkit','orb','camera','candle','staff','skullstaff','firestaff','censer','herb','cards','money','watch','hourglass','blackhole','fire','holo','lantern','strings']);
function drawWeaponSprite(g,id,hx,hy,a,wc,skin,atk,lv){
 if(lv>0&&WEAPON_LV[lv]){const c=levelArt(id,a,wc,skin,atk,lv);g.drawImage(c,Math.round(hx)-c.width/2,Math.round(hy)-c.height/2);return}
 const P=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(Math.round(x),Math.round(y),w,h)};
 const L=(x,y,a,len,w,c)=>{g.fillStyle=c;for(let i=0;i<=len;i++)g.fillRect(Math.round(x+Math.cos(a)*i-w/2),Math.round(y+Math.sin(a)*i-w/2),w,w);return[x+Math.cos(a)*len,y+Math.sin(a)*len]};
 const at=(p,d,ang)=>[p[0]+Math.cos(ang)*d,p[1]+Math.sin(ang)*d];
 if(UPRIGHT_W.has(id)&&!atk)a=a-2.75;if(WEAPON_UP.has(id))a=-Math.PI/2;
 const pa=a+Math.PI/2,ca=Math.cos(a),sa=Math.sin(a),q=(d,i)=>[hx+ca*d-sa*i,hy+sa*d+ca*i];
 /* X: a pixel. R: a bar from (d,i) to (d,i), w wide at one end and v at the other, its colours from the shaded side to the lit one. B: a ball. A: part of a circle */
 const X=(d,i,c,s=1)=>{const p=q(d,i);g.fillStyle=c;g.fillRect(Math.floor(p[0]-(s-1)/2),Math.floor(p[1]-(s-1)/2),s,s)};
 const R=(d,i,e,j,w,v,m)=>{const D=Math.hypot(e-d,j-i)||1,x=(e-d)/D,y=(j-i)/D,lit=(sa*x+ca*y)*.55-(ca*x-sa*y)*.85>0?1:-1,n=m.length;for(let u=0;u<=D;u+=.5){const h=w+(v-w)*u/D;for(let k=-h/2+.25;k<h/2;k+=.5)X(d+x*u-y*k,i+y*u+x*k,m[Math.min(n-1,(lit*k/h+.5)*n|0)])}};
 const B=(d,i,r,m)=>{const p=q(d,i),n=m.length;for(let y=Math.floor(p[1]-r);y<=p[1]+r;y++)for(let x=Math.floor(p[0]-r);x<=p[0]+r;x++){const u=(x+.5-p[0])/r,v=(y+.5-p[1])/r;if(u*u+v*v>1.02)continue;const l=.5-u*.32-v*.42;g.fillStyle=m[Math.max(0,Math.min(n-1,l*n|0))];g.fillRect(x,y,1,1)}};
 const A=(d,i,r,f,t,c,s=1)=>{for(let u=f;u<=t;u+=.6/r)X(d+Math.sin(u)*r,i+Math.cos(u)*r,c,s)};
 const V=c=>[tint(c,.5),tint(c,.78),c,tint(c,1.45)],ST=['#4c5664','#8f9baa','#cdd7e0','#ffffff'],IR=['#171921','#30343f','#4e5463','#858da0'],WD=['#4a2c18','#6e4628','#8e6038','#b88a58'],GD=['#7e5012','#b8801e','#e4b43a','#fff0a0'],LE=['#24160e','#40291a','#5e4028'],BL=['#0e0f15','#1e2029','#343846'];
 /* a bent wooden grip, for the guns; a wound one with a guard and a pommel, for the blades */
 const grip=m=>{for(let k=0;k<=5.5;k+=.5)R(-1.4-k*.62,1+k,1.4-k*.5,1.2+k,1.4,1.4,[m[Math.min(3,k<1?1:2)]]);for(let k=0;k<=5.5;k+=.5)X(1.3-k*.5,1.2+k,m[3])};
 const hilt=(m,h,w=4,b=1)=>{R(-4,0,1,0,2.4,2.4,h);X(-1,0,h[0]);X(-3,0,h[0]);B(-5,0,1.7,m);for(const s of [1,-1]){R(1.6,0,1.6+b,s*w,2.6,1.6,m);X(1.8+b,s*w,m[3])}B(1.8,0,1.5,m)};
 switch(id){
  case'baton':R(-4,0,3,0,2.8,2.8,BL);for(const d of [-2,0,2])X(d,0,'#454a5a');R(3,0,4.4,0,4.2,4.2,IR);R(4.4,0,17,0,3,2.8,BL);R(5,-.9,15,-.9,1,1,['#6a7184']);B(17.4,0,1.6,IR);break;
  case'bat':{const W=['#8a5c30','#b98a52','#d8aa70','#f4d8a4'];B(-4,0,2.2,W);R(-3,0,5,0,2.6,2.6,BL);for(const d of [-1.4,1,3.4])R(d,-1.2,d+.8,1.2,1,1,['#4c5162']);R(5,0,12,0,2.8,4.4,W);R(12,0,20,0,4.4,5.8,W);R(20,0,22,0,5.8,3.4,W);R(11,-2,11,2,1.2,1.2,['#7a3ab0']);R(13,-2.2,13,2.2,.8,.8,['#b070e0'])}break;
  case'axe':{const D=['#7a1412','#a81c18','#cc2a22','#f0604a'];R(-5,0,2,0,3,2.8,BL);R(2,0,20,0,2.8,2.6,D);R(16.4,-1.4,16.8,-4,3.4,2,ST);R(16.8,-4,17.6,-6.6,2,.8,ST);R(16.4,1.2,16.4,4,4.2,5.6,D);R(16.4,4,16.4,6,5.6,8,ST);R(16.4,6,16.4,7.4,8.6,9.6,['#ffffff']);X(16.4,0,'#e8eef4',2)}break;
  case'wrench':B(-3,0,2.4,ST);X(-3,0,'#3a4250');R(-1,0,11,0,2.6,2.8,ST);R(1,0,8,0,1,1,['#8f9baa']);R(11,0,13,0,4,7,ST);for(const s of [1,-1])R(13,s*2.6,17,s*2,2.2,1.4,ST);break;
  case'pistol':grip(WD);R(-.8,-.8,2,-.8,4.2,4.2,IR);R(4,-1.6,11.6,-1.6,2.6,2.4,IR);R(5,.4,9.6,.4,1.2,1.2,IR);R(1.6,-.6,5.4,-.6,5.6,5.6,IR);for(const i of [-2,-.4,1.2])R(2.4,i,4.6,i,.8,.8,['#14161d']);R(11.4,-1.6,12.4,-1.6,3,3,['#858da0']);X(12.6,-1.6,'#08090d');X(11,-3.4,'#ffd860');R(-1.2,-2.4,-2.2,-3.6,1.4,1,['#858da0']);A(2,1.6,1.8,-.4,1.8,'#4e5463');X(1,-1,'#d9a22a');break;
  case'shotgun':grip(WD);R(-1.4,-1,2.4,-1,5,5,IR);R(2,1.4,8.6,1.2,2.6,2,WD);R(2,.2,13,.2,2.4,2.4,IR);R(2,-2.2,13,-2.2,2.6,2.6,IR);R(12.4,.2,13.6,.2,2.8,2.8,['#858da0']);R(12.4,-2.2,13.6,-2.2,3,3,['#a8b0c0']);X(14,.2,'#08090d');X(14,-2.2,'#08090d');R(1,-3,1,1.2,1.2,1.2,['#e4b43a']);X(12.6,-4,'#ffd860');R(-1.6,-2.8,-2.8,-4,1.4,1,['#858da0']);A(2,2.6,1.6,-.2,1.8,'#4e5463');break;
  /* Arma pesada incendiaria especial: a medieval hand-cranked volley gun. Oak stock, a dark iron breech with red-hot vents,
     three iron barrels bound in brass, a brass crank on the side and a glowing ember at the muzzle. */
  case'hellfire':{R(-9,-.6,-1,-1,6.4,4.6,WD);R(-10,-.6,-8.8,-.6,8,8,LE);R(0,-1,8.6,-1,8.6,8.6,['#101116','#1e2028','#30333e','#5a5f70']);for(const d of [2.4,4.6,6.8]){R(d,-3.4,d,1.4,1.2,1.2,['#ff3c10']);X(d,-1,'#ffc060')}
   for(const o of [1.8,-3.8,-1])R(8.6,o,20,o,2.6,2.6,['#1a1b22','#2e303a','#4a4e5c','#8088a0']);for(const d of [11,16.4])R(d,-4.8,d,2.8,1.6,1.6,GD);R(20,-1,22,-1,8.6,9.4,['#0c0d12','#1c1e26','#343844']);B(21.6,-1,1.7,['#ff4a1a','#ffb040','#fff0b0']);
   R(1.4,-5.4,-2.4,-6.8,1.4,1.4,GD);B(-3,-7,1.5,GD);R(0,2.4,-1.6,6,3,2.6,WD);
   if(atk){B(25,-1,2.8,['#ff6a20','#ffb030','#fff4c0'])}}break;
  case'tommy':grip(WD);R(-2,-.6,-9,.8,3.4,4.8,WD);R(-9,.8,-9.8,.8,5.2,5.2,LE);R(-2,-1,6.4,-1,4.6,4.6,IR);R(-1,-2.6,5,-2.6,.8,.8,['#858da0']);R(6.4,-1.2,16,-1.2,2.4,2.2,IR);for(let d=8;d<14;d+=1.8)R(d,-2.8,d,.4,1,1,['#6a7184']);R(15.6,-1.2,17.8,-1.2,3.4,3.4,IR);R(8.4,.6,7.6,4.2,2.4,2.2,WD);B(4,4,3.7,IR);B(4,4,1.5,['#14161d','#858da0']);break;
  case'blaster':{const c=wc||'#6fd6ff',K=['#7a4214','#b06a2a','#e09a50','#ffd8a0'];grip(WD);R(-2.4,-.8,6.4,-.8,5.4,5.4,ST);R(6.4,-.8,12,-.8,3,2.6,ST);for(const d of [6.6,8.8,11])R(d,-3.4,d,1.8,1.4,1.4,K);R(-1,-3.6,4,-3.6,2,2,V(c));R(-1.6,-.4,4.6,-.4,1,1,['#8f9baa']);R(12,-.8,13,-.8,4,4.6,ST);B(14.6,-.8,2.3,[tint(c,.7),c,tint(c,1.5),'#ffffff']);X(13.4,-3.4,'#cdd7e0');X(15.2,-3.4,'#cdd7e0');X(13.4,1.8,'#8f9baa');X(15.2,1.8,'#8f9baa')}break;
  case'knife':{hilt(GD,['#2a1026','#4c1c42','#74305e'],3.2,-.4);for(let d=2.6;d<=14;d+=.5){const u=(d-2.6)/11.4,o=u*u*-2.2,w=3.6*Math.pow(1-u,.6)+.2;R(d,o-w/2,d,o+w/2,1,1,[ST[1]]);X(d,o-w/2,ST[2]);X(d,o+w/2-.5,'#ffffff')}}break;
  case'gavel':R(-4,0,11,0,2.4,2.4,WD);B(-4,0,1.7,WD);R(12,-5,12,5,6.4,6.4,WD);for(const i of [-3.4,3.4])R(9,i,15,i,1.2,1.2,['#e4b43a']);for(const s of [1,-1])R(12,s*5,12,s*6,5,5,LE);break;
  /* an open book on the hand; a spell book has its light over it */
  case'book':{const c=wc?tint(wc,.8):'#8a5a34';for(let i=-7;i<=7;i+=.5){const k=Math.abs(i),u=Math.pow(k/7,.55)*2.4,l=i<0?1:0;R(-4+u,i,5+u,i,1,1,[k>6.6?'#4a2614':'#6e4022']);if(k<6.4)R(-2.6+u,i,4.4+u,i,1,1,[k<.8?'#b8a680':l?'#f6eeda':'#e8dcc0'])}for(const s of [1,-1]){for(let r=0;r<3;r++)R(3.8-r*2+(r?.4:0),s*2,4.6-r*2,s*(5.4-r),.9,.9,[c]);X(-1.4,s*7,'#e4b43a',2);X(6.6,s*7,'#e4b43a',2)}R(-4.4,0,5,0,1,1,['#4a2614']);
   if(wc){B(11,0,2.6,[wc,tint(wc,1.5),'#ffffff']);X(8.4,-3.6,wc);X(13.4,3.4,tint(wc,1.5));X(8.8,4,tint(wc,1.5))}}break;
  case'shield':{const c=wc||'#8fb0c8',m=V(c),f=wc?['#23252f','#30333f','#444858','#5c6176']:['#262d3a','#343d4e','#48546a','#66748c'];for(let k=0;k<25;k++){const w=17*(1-Math.pow(Math.max(0,k-3)/21.6,1.8))-(k<2?3-k*1.4:0);if(!(w>=1))continue;for(let x=-w/2;x<w/2;x+=.5){const e=w/2-Math.abs(x),t=(-x/w+.5)*.75+.12;X(11-k,x,k<2||e<1.2||w<3.4?m[x<0?2:1]:f[Math.min(3,t*4|0)])}}
   for(let k=2;k<22;k++){const w=k<7?1.9-k*.1:1.5;R(11-k,-w/2,11-k,w/2,1,1,[k&1?m[2]:m[2]]);X(11-k,-w/2,m[3])}for(let i=-6;i<=6;i+=.5){const w=1+Math.abs(i)*.14;R(4-w/2,i,4+w/2,i,1,1,[m[2]]);X(4+w/2,i,m[3])}B(4,0,1.9,wc?['#ffd860','#fff0a0','#ffffff']:['#5a7a96','#c8e0f0','#ffffff'])}break;
  case'flask':{const c=wc||'#3ac85a',m=V(c);B(-2,1,6,['#5c7a70','#a8ccc0','#e0fff4']);for(let y=-6;y<=5;y+=.5)for(let x=-6;x<=6;x+=.5){const r=x*x+y*y;if(r>24||y<-1.6)continue;X(-2-y,1+x,y<-.6?m[3]:r>16&&x+y>2?m[0]:x+y>2.4?m[1]:m[2])}B(.6,-1.4,1.3,['#ffffff']);X(-4,-2,tint(c,1.6));X(-5.4,2.4,m[3]);X(-3.2,4,m[3]);R(3.4,1,6.6,1,3.4,3.4,['#8fb0a6','#d0ece2','#ffffff']);R(6.4,1,7.6,1,5,5,['#8fb0a6','#d0ece2','#ffffff']);R(4.2,-1,4.2,3,1,1,['#6a4a2e']);R(7.6,1,10,1,3,3.4,WD)}break;
  case'pin':{const W=['#8e6034','#b8864e','#dcb07a','#fbe0b4'];R(-9,0,9,0,2,2,LE);for(const s of [1,-1]){R(s*7,0,s*10,0,2.4,2.4,['#8a1818','#b82a24','#e05040']);}R(-6.4,0,6.4,0,5.4,5.4,W);for(const s of [1,-1])R(s*6.4,-2,s*6.4,2,1,1,[W[0]])}break;
  case'cane':R(0,0,20,0,2.2,1.8,BL);R(1,-.6,18,-.6,.6,.6,['#5a6072']);R(18.6,0,21,0,2.2,1.8,ST);R(-3,0,0,0,2.8,2.6,GD);B(-4,0,2.6,GD);R(3,0,4,0,2.8,2.8,GD);break;
  case'shovel':R(-4,0,15,0,2.6,2.4,WD);A(-5.4,0,2.6,Math.PI,Math.PI*2,'#4e5463',1);R(-5.4,-2.6,-5.4,2.6,1.4,1.4,LE);R(13,0,16,0,3,4,IR);R(16,0,21,0,8,8,ST);R(21,0,25,0,8,1.4,ST);R(16.6,0,22.4,0,1,1,['#8f9baa']);break;
  case'cleaver':{R(-4,0,3,0,3.2,3,WD);X(-2,0,'#e4b43a');X(.6,0,'#e4b43a');const m=['#5c6674','#98a4b2','#ccd6e0','#ccd6e0'];R(3,1.4,14,1.8,8,9,m);R(3.4,5.4,14,6,1.4,1.4,['#ffffff']);R(3,-2.6,14,-2.8,1,1,['#5c6674']);X(12,-.6,'#2a2f3a',2)}break;
  case'wind':{const c=wc||'#6fe8ff';B(0,0,5.6,['#16296a','#2448a8','#3a68d8','#8ab0ff']);R(4.4,-3,4.4,3,2.4,2.4,['#8a1420','#c8242c','#f05a50']);for(const i of [-2.4,0,2.4])X(5,i,'#ffb0a0');R(-5,-3.4,-5,3.4,2,2,['#a81c26','#d8343a','#ff8070']);B(0,0,3,[tint(c,.6),c,tint(c,1.6),'#ffffff']);A(0,0,7,.5,2,tint(c,1.5));A(0,0,8,2.7,4,c);A(0,0,7,4.7,5.8,tint(c,1.5));if(atk){for(const [d,i,n] of [[3,6,5],[0,8,4],[-3,6,4]])R(d,i,d,i+n,1,1,['#d8f8ff'])}}break;
  case'fist':{const c=wc||skin;if(!c||c[0]!=='#'){P(hx-3,hy-3,7,7,c);P(hx-3,hy-3,7,1,'rgba(255,255,255,.35)');break}const m=V(c);R(-3,0,3.4,0,7.4,7.4,[m[1],m[2],m[2],m[3]]);for(const i of [-2.6,-.8,1,2.8])X(3.4,i,m[3]);for(const i of [-1.7,.1,1.9]){X(3.4,i,m[1]);X(2.4,i,m[1])}R(-.4,-3,-.4,.4,2,2,[m[1],m[3]]);R(-3.4,-3,-3.4,3,1,1,[m[0]])}break;
  case'medkit':{R(1.6,-2.4,3.4,-1.6,1.2,1.2,BL);R(1.6,3.4,3.4,2.6,1.2,1.2,BL);R(3.4,-1.6,3.4,2.6,1.4,1.4,['#4e5463']);const x=.5;R(-9.4,x,1.6,x,14,14,['#b4b0a4','#d8d4c8','#f2eee2','#ffffff']);R(-9.6,-6,-9.6,7,1.4,1.4,['#8a867a']);R(-1,-6.2,-1,7.2,.8,.8,['#a8a498']);R(-7.4,x,.2,x,3,3,['#a81c1c','#d8302a','#f0584a']);R(-3.6,-3.2,-3.6,4.2,3,3,['#a81c1c','#d8302a','#f0584a']);X(-1,-4.6,'#e4b43a');X(-1,5.6,'#e4b43a')}break;
  case'torch':R(-4,0,6,0,3.4,3.4,IR);for(const d of [-2.4,-.4,1.6])R(d,-1.6,d,1.6,.8,.8,['#14161d']);X(4,-1.4,'#d8302a');R(6,0,9,0,4,6.6,IR);R(9,0,10.4,0,6.8,6.8,ST);B(11,0,2.6,['#ffd860','#fff4b8','#ffffff']);break;
  case'orb':{const c=wc||'#a050d8';B(6,1,5.8,[tint(c,.45),tint(c,.7),c,tint(c,1.35),tint(c,1.7)]);A(6,1,3.4,.4,2.6,tint(c,1.7));A(5.4,1.4,2.2,3.4,5.6,tint(c,1.4));B(8,-1,1.4,['#ffffff']);for(const [d,i] of [[13,-3],[11,7],[1,-6],[14,3]])X(d,i,tint(c,1.5));}break;
  case'hook':{A(-2,3.6,3.4,0,Math.PI*2,'#8a744e',1);A(-2,3.6,2.4,0,Math.PI*2,'#5e4c30',1);R(-3,0,3,0,2.8,2.8,LE);R(3,0,12,0,1.8,1.8,ST);R(11,0,13,0,3,3,ST);for(const s of [1,-1]){R(12.6,0,15.4,s*2.8,1.8,1.6,ST);R(15.4,s*2.8,15,s*5.4,1.6,1.4,ST);R(15,s*5.4,12.4,s*6.4,1.4,.8,['#ffffff'])}R(13,0,16.4,0,1.6,1,ST)}break;
  case'camera':R(-4,3,4,3,13,13,IR);R(-4.6,3,-3.4,3,13,13,['#0e0f15']);R(1.4,-3,1.4,9,.8,.8,['#858da0']);R(4,.4,6,.4,4.4,3.6,IR);R(4,7,7,7,4,4,['#8f9baa','#dfe8f0','#ffffff']);B(-1,3,3.9,['#0e0f15','#2a2e3a','#4e5463']);B(-1,3,2.7,['#1c3a5c','#3a6a9a','#8ac0e8','#ffffff']);X(2.6,-2,'#d8302a');break;
  case'candle':R(-2.4,0,-.8,0,7,8,GD);R(-1,0,8,0,4.2,4,['#c8bc98','#e8dfc0','#fbf6e4','#ffffff']);for(const [d,i,e] of [[8,-1.8,4],[8,1.6,5.4],[8,.2,6.4]])R(d,i,e,i,1.2,1.2,['#ffffff']);R(8,0,9.6,0,.8,.8,['#2a1a12']);B(11,0,2.1,['#ff7a20','#ffb030','#ffd860']);R(12.4,0,14.8,.2,2,.6,['#ffb030','#fff4c0']);X(10.8,0,'#ffffff');break;
  /* a long bent shaft; the blade's inner edge, red with heat, faces the hand */
  case'scythe':{const W=['#4e3820','#6e5232','#8c6c44','#b08c5e'];R(-7,0,2,.7,2.4,2.2,W);R(2,.7,12,-.6,2.2,2,W);R(12,-.6,24,0,2,2.4,W);R(-1.4,.5,1.4,.5,3,3,LE);R(22,0,26,0,4,3,IR);R(26,0,28,0,2.2,.6,ST);const r=17,d0=9,b=wc||'#c8ccd4';for(let t=-.62;t<=1.42;t+=.022){const e=Math.max(0,1-Math.pow(Math.abs(t-.1)/1.36,1.6)),w=.8+5*e,c=Math.cos(t),s=Math.sin(t);for(let k=0;k<=w;k+=.5)X(d0+c*(r-k),s*(r-k),k>w-.9?'#f4f8fc':k>w-1.8?'#ff3a48':k<.8?'#1c1e26':k<w*.5?'#34363f':b)}}break;
  /* a plain sword of steel; one with a colour of its own is black, its edge like a flame and lit from inside */
  case'sword':if(wc&&wc!=='#d8e0e8'){const m=V(wc),K=['#17121f','#241c32','#352a48'];hilt(['#241c32','#3c3054','#5e4c80',m[3]],['#16121c','#2a2234','#443652'],5,1.8);for(let d=2.6;d<=23;d+=.5){const u=(d-2.6)/20.4,o=Math.sin(u*11)*.7*(1-u*.5),w=(5-1.4*u)*Math.min(1,(1-u)*2.4)+.2;R(d,o-w/2-.4,d,o+w/2+.4,1,1,[m[2]]);if(w>2)R(d,o-w/2+.7,d,o+w/2-.7,1,1,K);if(u<.86)X(d,o,m[3])}X(1.8,0,'#ffffff')}
   else{hilt(GD,LE);R(2.6,0,19,0,4.6,4,ST);R(19,0,23,0,4,.6,ST);R(4,0,17,0,1,1,['#7c8898']);X(1.8,0,'#58a0ff')}break;
  case'glowsword':{const m=['#e8a830','#ffcf58','#ffe998','#fffbe0'];hilt(GD,LE,4,1.4);R(2.4,0,19,0,4.8,4.2,m);R(19,0,23,0,4.2,.6,m);R(3,0,20.4,0,1.4,1,['#ffffff']);X(1.8,0,'#ffffff')}break;
  case'hammer':{const c=wc||'#ff8a2a';R(-6,0,14,0,2.6,2.6,IR);R(-2.6,0,2.6,0,3,3,LE);for(const d of [-6,-3,3])R(d,0,d+1,0,3.6,3.6,['#7e4a24','#b06a34','#e0a060']);R(16,-5,16,5,8,8,IR);for(const s of [1,-1]){R(16,s*5,16,s*7.4,9.6,9.6,IR);R(16,s*7.4,16,s*8.2,6.4,6.4,[c])}A(16,0,2.4,0,Math.PI*2,c);X(16,0,tint(c,1.6),2);R(16,-4.4,16,-3.2,1,1,[c]);R(16,3.2,16,4.4,1,1,[c]);R(20,0,21.4,0,3,2,['#7e4a24','#b06a34','#e0a060'])}break;
  case'trident':{const T=['#4c6478','#8aa4b8','#c0d6e4','#ffffff'];R(-7,0,20,0,2,2,T);for(const d of [-5,-1,6])R(d,0,d+1.2,0,3,3,T);R(19,0,21,0,3.6,4.4,T);for(const s of [1,-1]){R(20.4,0,20.8,s*4,2.2,1.8,T);R(20.8,s*4,27,s*4.6,1.8,1.4,T);R(27,s*4.6,29.6,s*4.4,2.2,.4,T);X(26,s*5.8,'#ffffff')}R(21,0,27.4,0,2,1.8,T);R(27.4,0,32,0,3.4,.4,T);B(20.4,0,1.5,['#2aa890','#6fe0c0','#ffffff'])}break;
  case'staff':case'skullstaff':case'firestaff':{const c=wc||'#6fe0a0',ice=wc==='#a8e8ff',W=ice?['#6c8ca8','#9ab8d0','#c8dcea','#ffffff']:WD,b=d=>1+Math.sin(d*.34)*.9;for(let d=-9;d<20;d+=.5)R(d,b(d)-1.4,d,b(d)+1.4,1,1,[W[2]]);for(let d=-9;d<20;d+=.5){X(d,b(d)-1.3,W[3]);X(d,b(d)+1,W[1])}for(let d=-3;d<18;d+=.5)if(Math.cos(d*.9)>-.2)X(d,b(d)+Math.sin(d*.9)*1.9,ice?'#7ad0f8':W[0]);R(-10.4,b(-9),-9,b(-9),1.4,2.4,[W[0]]);
   if(id==='skullstaff'){const e=wc||'#4af090';for(const s of [1,-1]){R(19,1,23,1+s*4.8,2,1.6,W);R(23,1+s*4.8,28,1+s*4,1.6,.8,W)}B(25,1,4.6,['#a89e80','#d0c8a8','#ece6d0','#ffffff']);R(19.8,1,22,1,4.6,5,['#b8ae90','#dcd4b8']);for(const i of [-.6,.8,2.2])X(20.4,i,'#3a3428');for(const s of [-1.8,1.6]){X(25,1+s,'#101018',3);X(25,1+s,e,1)}X(23,.8,'#3a3428');for(const [d,i,k] of [[31,1,2],[33.4,.4,1.4],[35.4,1.6,.8]])B(d,i,k,[tint(e,.8),e,tint(e,1.6)])}
   else if(id==='firestaff'){for(const s of [1,-1]){R(18,1,21.6,1+s*4.6,2.2,1.8,W);R(21.6,1+s*4.6,26.6,1+s*4.4,1.8,1.4,W);R(26.6,1+s*4.4,29.4,1+s*2.8,1.4,.6,W)}R(17,-1,17,3,1.4,1.4,['#c0241e','#e8503c']);R(16.4,2.8,13,3.2,1,1,['#ece6d0']);X(12.4,3.2,'#ece6d0',2);B(24,1,3.5,['#e8401a','#ff7a20','#ffa838','#ffd860']);R(26,1,33,.6,4.6,.8,['#ff6a20','#ff9a30','#ffd040']);B(23.6,1,1.8,['#fff4c0']);X(34.6,1.4,'#ffb040')}
   else if(ice){for(const s of [1,-1]){R(18,1,21,1+s*4.4,2,1.6,W);R(21,1+s*4.4,27,1+s*3.8,1.6,.6,W);R(25.4,1+s*6.6,28,1+s*6.6,.6,2,['#7ac4f0','#c8f0ff']);R(28,1+s*6.6,31,1+s*6.6,2,.4,['#c8f0ff'])}const m=['#4a94c8','#7ac4f0','#b8ecff','#ffffff'];R(18.6,1,24,1,1,5,m);R(24,1,33,1,5,.5,m)}
   else{for(const s of [1,-1]){R(18,1,21,1+s*4.6,2,1.6,W);R(21,1+s*4.6,26,1+s*4.2,1.6,.6,W)}B(24,1,4,V(c));B(25.4,-.4,1.3,['#ffffff']);A(24,1,5.8,.8,2.2,tint(c,1.4))}}break;
  case'bow':{const pl=atk===true?7:+atk||0,W=['#6e4426','#9a673a','#c08a54'],D='#3a2416',S='#cfd6de',[nx,ny,dp]=bowNock(hx,hy,a,pl),cv=i=>-dp*Math.pow(Math.max(0,Math.abs(i)-2)/12,1.8);
   const t1=q(cv(13),-13),t2=q(cv(13),13),str=(u,v)=>L(u[0],u[1],Math.atan2(v[1]-u[1],v[0]-u[0]),Math.hypot(v[0]-u[0],v[1]-u[1]),1,'#e8e0cc');if(pl){str(t1,[nx,ny]);str(t2,[nx,ny])}else str(t1,t2);
   for(let i=-14;i<=14;i+=.5){const k=Math.abs(i),d=cv(i)+(k>13?.8*(k-13):0),p=q(d,i),tip=k>=12.5,b=k>=9.5&&k<11||tip;P(p[0]-1,p[1]-1,k>8?2:3,k>8?2:3,tip?S:b?D:W[1]);if(!b){const h=q(d+1.1,i),l=q(d-1.1,i);P(l[0]-.5,l[1]-.5,1,1,W[0]);P(h[0]-.5,h[1]-.5,1,1,W[2])}}
   for(let i=-3;i<=3;i++){const p=q(0,i);P(p[0]-1,p[1]-1,3,3,i&1?'#54361f':D)}
   if(pl){L(nx,ny,a,20,1,'#d8c8a0');const v=pa,e=at([nx,ny],20,a),e1=at([nx,ny],18,a);for(const o of [2,3,4]){const f=at([nx,ny],o,a);for(const z of [-1,1]){const w=at(f,z,v);P(w[0]-.5,w[1]-.5,1,1,'#f4eedd')}}P(e1[0]-1,e1[1]-1,3,3,'#a8b0b8');P(e[0]-.5,e[1]-.5,1,1,'#ffffff')}}break;
  case'spear':{R(-9,0,20,0,2.2,2.2,WD);for(const d of [-1.6,0,1.6])R(d,0,d+.9,0,3,3,LE);for(const [s,c] of [[1,'#c23a2a'],[-1,'#ece4d0']]){R(19,s*1.2,13.4,s*2.8,1.2,2.4,[tint(c,.8),c]);R(13.4,s*2.8,11,s*3.2,2,.4,['#2a2a30'])}R(19,0,22,0,3.4,3.4,['#6a4a2e','#a8845a','#c8a478']);R(22,0,25,0,2.4,6,ST);R(25,0,32,0,6,.5,ST);R(22,0,30,0,1,1,['#8f9baa'])}break;
  /* a round censer of gold on its chain, the coals bright through its slits */
  case'censer':{for(let k=0;k<4;k++)k&1?R(-.6-k*2,0,-2.2-k*2,0,1,1,['#e4b43a']):A(-1.4-k*2,0,1.3,0,Math.PI*2,'#c8942a');R(-8,0,-9.4,0,1.6,4,GD);R(-9.4,0,-10.8,0,4,7,GD);B(-13.4,0,4.6,GD);R(-13.4,-4.4,-13.4,4.4,1,1,['#8a5a14']);for(const i of [-2.8,0,2.8])R(-11.4,i,-15,i,1.4,1.4,['#ff8a2a','#fff0a0']);R(-17.6,0,-19,0,3,5.4,GD);for(const [d,i] of [[-7,4],[-4.6,5.4],[-2,4.6]])X(d,i,'rgba(255,244,200,.7)')}break;
  case'herb':{for(const [e,j] of [[7,-4],[10,-1],[8,3.4],[5,5]])R(-3,0,e,j,1.2,1,['#2c6a28','#4c9a3c']);R(-1.4,-1.4,-1.4,1.4,2,2,['#a8845a','#d8b888']);const G=['#1e6a28','#36a040','#6fdc58','#d0ffb0'];for(const [d,i,x,y] of [[4,-2.4,6,-7],[6,.6,11,-4],[9,-1,15,-1],[7,2.6,12,4],[4,3.4,6,8],[3,0,8,1]]){const h=(d+x)/2,k=(i+y)/2;R(d,i,h,k,1,3.4,G);R(h,k,x,y,3.4,.5,G)}for(const [d,i] of [[14,4],[10,-5.6]]){B(d,i,1.7,['#d8609a','#ff9ac8','#ffe0f0']);X(d,i,'#ffe060')}}break;
  /* five cards, fanned */
  case'cards':for(let k=0;k<5;k++){const t=(k-2)*.34,s=Math.sin(t),c=Math.cos(t),u=(d,i)=>[-4+c*d-s*i,s*d+c*i],p=u(2.4,0),e=u(14,0),p1=u(3.2,0),e1=u(13.2,0),r=k&1?'#c8282a':'#20222c',m=u(8.2,0),n=u(11.8,-1.6),l=u(4.6,1.6);R(p[0],p[1],e[0],e[1],7,7,['#4a4636','#6a6450']);R(p1[0],p1[1],e1[0],e1[1],5.6,5.6,['#e4dcc8','#fbf6ea','#ffffff']);X(m[0],m[1],r,k&1?2:3);X(n[0],n[1],r);X(l[0],l[1],r)}break;
  case'money':{const S=['#5e4426','#8a6a40','#b08c5a','#d8b888'];B(-4,1,6.4,S);R(.6,1,3,1,7,4,S);R(3,1,4,1,3.6,3.6,['#5a2a1a','#a8402a']);R(4,1,6.4,1,4,7,S);R(-.4,1,-7.6,1,1,1,['#ffe08a']);for(const [d,i,e,j] of [[-1.6,3,-1.6,-.4],[-1.6,-.6,-3.4,-.6],[-4,0,-4,2.4],[-4.4,2.8,-6,2.8],[-6.4,2.4,-6.4,-1]])R(d,i,e,j,1,1,['#ffe08a']);B(-8,-5,2,GD);B(-9,7,2.2,GD)}break;
  /* visual-only weapons from the character cards */
  case'watch':{for(let k=0;k<3;k++)X(-k*1.4,k&1,'#e4b43a');A(-4.6,0,1.6,0,Math.PI*2,'#fff0a0');R(-6,0,-7.6,0,2.4,3,GD);const c=wc||'#6fd6ff';B(-14,0,7,GD);B(-14,0,5.6,['#8a5a14']);B(-14,0,5,['#e8dfc8','#fffaf0','#ffffff']);for(let k=0;k<8;k++)X(-14+Math.cos(k*Math.PI/4)*4.2,Math.sin(k*Math.PI/4)*4.2,k&1?'#a8a088':'#3a5a7a');R(-14,0,-10.6,0,1,1,['#20222c']);R(-14,0,-14,2.8,1,1,['#20222c']);X(-14,0,'#e4b43a');A(-14,0,8.6,.6,1.6,c);A(-14,0,8.6,3.6,4.6,c)}break;
  case'hourglass':{for(const [d,e] of [[-4,-5.6],[11,12.6]])R(d,0,e,0,11,11,GD);B(13.4,0,1.2,GD);for(const s of [1,-1])for(let d=-4;d<=11;d+=.5)R(d,s*4.4-.5,d,s*4.4+.5,1,1,[Math.cos(d*1.2)>0?'#e4b43a':'#a87018']);for(let d=-3.6;d<=10.6;d+=.5){const k=Math.abs(d-3.5)/7,w=.8+6.2*Math.pow(k,.75);for(let i=-w/2;i<w/2;i+=.5){const sand=d>3.5?d<7.4:d<.6-Math.abs(i)*.7;X(d,i,sand?i<0?'#ffe08a':'#e8a830':i<-w/4?'rgba(255,255,255,.95)':'rgba(190,226,244,.8)')}}R(-2,0,4,0,1,1,['#ffe08a'])}break;
  case'blackhole':{const c=wc||'#a050d8';A(7,1,7.4,0,Math.PI*2,tint(c,.55));A(7,1,6.4,0,Math.PI*2,c,2);A(7,1,5.2,0,Math.PI*2,tint(c,1.7));B(7,1,4.4,['#050308','#050308','#140c20']);for(let t=0;t<6.28;t+=.05){const s=Math.sin(t),k=Math.cos(t);if(s>0?1:Math.abs(k)>.62)X(5.6-s*1.4+k*2,1+k*9.4,s>0?tint(c,1.65):c)}X(14.6,6,'#ffffff');X(1,-6,tint(c,1.5))}break;
  case'fire':for(const [r,h,c] of [[5,15,'#c8301a'],[4.2,12.4,'#ff6a20'],[3.2,9.4,'#ffa030'],[2.1,6.4,'#ffe070'],[1.1,3.6,'#ffffff']]){for(let d=-r;d<=h;d+=.5){const w=d<0?Math.sqrt(Math.max(0,1-d*d/r/r)):Math.pow(1-d/h,.8),o=d>0?Math.sin(d*.55)*(d/h)*1.6:0;R(4+d,1+o-r*w,4+d,1+o+r*w,1,1,[c])}}for(const [d,i] of [[17,-4],[14,6],[20.6,3]])X(d,i,'#ffb040');break;
  /* the priest's cross of light, in its ring */
  case'holo':{const m=['#1e8a90','#3ad0d0','#8af4f0','#e8ffff'];for(let k=0;k<8;k++)A(9,1,8.4,k*Math.PI/4+.12,k*Math.PI/4+.6,k%4?'#3ad0d0':'#e05aff');R(3,1,15.4,1,4.6,4.6,m);R(10,-4.6,10,6.6,4.6,4.6,m);R(4,1,14.4,1,1.8,1.8,['#ffffff']);R(10,-3.6,10,5.6,1.8,1.8,['#ffffff']);R(.4,1,-1,1,1,3.4,['rgba(110,240,236,.6)'])}break;
  /* a caged soul on a chain */
  case'lantern':{const K=['#1e1c28','#34313f','#565268','#8a86a4'],c=wc||'#b45aff';for(let k=0;k<2;k++)A(-1.2-k*2.2,0,1.2,0,Math.PI*2,'#8a86a4');R(-5,0,-6.4,0,1.4,3,K);R(-6.4,0,-8.6,0,3,9.4,K);R(-8.6,0,-9.8,0,10,10,K);R(-9.8,0,-17.6,0,7.6,7.6,['#1a1426']);B(-14.4,0,3.1,[tint(c,.7),c,tint(c,1.4)]);R(-13,0,-10,0,3.6,.6,[c,tint(c,1.4)]);B(-14.8,0,1.6,['#ffffff']);for(const i of [-3.8,0,3.8])if(i)A(-13.7,0,4.3,i>0?.35:Math.PI+.35,i>0?2.8:Math.PI*2-.35,'#565268');R(-17.6,0,-18.8,0,10,10,K);R(-18.8,0,-20.6,0,7,2,K);X(-21.4,0,'#8a86a4')}break;
  /* crossed bars, the strings and two small puppets */
  case'strings':{const W=['#4e3420','#7a5638','#a47a50'];R(0,-7,0,8,2.2,2.2,W);R(-3,.5,4,.5,2.2,2.2,W);for(const i of [-7,8])X(0,i,'#e4b43a',2);B(0,.5,1.6,GD);[-5.4,6.4].forEach((i,k)=>{const z=k?-1.4:0;for(const o of [-2.6,2.6])for(let u=1;u<12.5;u+=1)X(-u,i+o*u/12,wc?tint(wc,1.4):'#d8a8ff');B(-10.6+z,i,2.8,['#15131c','#2a2636','#484258']);for(const e of [-1.1,1.1])X(-10.4+z,i+e,'#f0d8ff');X(-12+z,i,'#b45aff');R(-13+z,i,-16+z,i,3,3.6,['#1c1a26','#34303f']);X(-14.4+z,i,'#b45aff');for(const s of [1,-1]){R(-13.4+z,i+s*1.6,-12.4+z,i+s*3.4,1.2,1.2,['#2a2636']);R(-16+z,i+s*1,-19+z,i+s*(k?1.6:1),1.2,1.2,['#2a2636'])}})}break;
 }
}
/* Face and head design per character, studied from the select-menu cards.
   hair: style · ec: iris · br: brow slant (positive is angry, negative is worried) · bc: brow colour
   mo: mouth · fx: extras (stubble, beard, mustache, blush, ears, fur, quiver, collar, wings, star, paint, scar) */
const FACES={
 Detective:{fig:2,s:'#e2a982',h:'#3a2620',hs:'short',hat:'fedora',hc:'#7e6240',t:'#94744a',t2:'#3a3234',o:'coat',b:'#3c3436',f:'#242126',m:null,w:'pistol',cp:null,hair:'short',ec:'#5a86a8',mo:'flat',bw:'level',fc:'stubble',hb:'#2c2830',br2:'#94744a',lk:{v:[6,'#3a3234'],d:[[-2,0,4,4,'#e8e4da',4],[-1,1,2,7,'#23242e',5],[-6,5,2,6,'#7a5e3a',0],[4,5,2,6,'#7a5e3a']],bl:'#2a2224',k:{n:13,w:18,c:'#94744a',o:3,e:'#6e5432'},bh:12,o:[[-8,-2,6,4,'#a5845a'],[2,-2,6,4,'#a5845a'],[-3,0,1,3,'#6e5432'],[2,0,1,3,'#6e5432']],os:[[-6,-2,10,4,'#a5845a'],[3,0,1,3,'#6e5432']]}},
 Vigilante:{fig:2,s:'#d99c74',h:'#4a2a20',hs:'short',hat:'hood',hc:'#3a3b46',t:'#353640',t2:'#41424e',o:'hoodie',b:'#3b434b',f:'#2a2b33',m:'domino',w:'hook',cp:null,mc:'#15161e',ec:'#d8e0e8',hair:'short',up:1,rim:'#4e505c',fc:'domino',mk:'#16161c',pl:{e:'#2c2d36',Q:'#3c3d48'},br2:'#353640',gl:'#1c1d24',lk:{d:[[-3,2,1,5,'#c8ccd4',4],[2,2,1,6,'#c8ccd4'],[-5,8,10,4,'#2b2c35',2],[-5,8,10,1,'#4a4b57',2],[0,3,1,5,'#24252d']],bl:'#22232a',bk:'#8a8f98',bh:9,sole:'#14141a',kn:'#5a6068'}},
 Guardian:{fig:2,s:'#2e3038',h:'#3a2a20',hs:'short',hat:'helm',hc:'#30323c',t:'#4a4c58',t2:'#d9a22a',o:'vest',b:'#3a3c46',f:'#4a4c58',m:null,w:'shield',cp:null,wc:'#d9a22a',off:'glowsword',helm:'knight',me:'#4a4c58',rc:'#d9a22a',ec:'#c8902a',br2:'#3a3c46',gl:'#2e3038',lk:{d:[[-1,3,2,7,'#d9a22a',4],[-3,4,6,2,'#d9a22a'],[-7,9,14,1,'#d9a22a',-5],[-7,1,14,1,'#d9a22a',-4],[-5,3,3,3,'#626472']],bl:'#2a2420',bk:'#d9a22a',k:{n:6,w:15,c:'#3a3c46',h:'#d9a22a'},bh:7,sh:[5,4,'#565866','#d9a22a'],kn:'#d9a22a',sole:'#d9a22a'}},
 Ranger:{fig:1,hair:'braid',s:'#f3c39e',gl:'#7a5535',h:'#a5481f',ec:'#5c8f38',br:.35,mo:'flat',o:'bodice',t:'#474c51',t2:'#6e4a2c',b:'#3b3f3e',f:'#6a4628'},
 Inventor:{fig:2,s:'#e6ac86',h:'#5a3626',hs:'short',hat:null,hc:'#333',t:'#7a4a2a',t2:'#aab2a2',o:'coat',b:'#34465e',f:'#2e201a',m:'goggles',w:'blaster',cp:null,mc:'#3ac85a',hair:'slick',ec:'#34b454',mo:'grin',bw:'raised',fc:'goggles',me:'#4a3a2c',bd:'#3a2a20',br2:'#7a4a2a',lk:{v:[6,'#aab2a2'],d:[[-2,1,4,3,'#4a9a48',4],[-1,4,2,3,'#3a7a3a'],[-1,8,1,5,'#8a9284']],bl:'#2a2018',bk:'#c8ccd4',k:{n:12,w:18,c:'#7a4a2a',o:3.4,e:'#5a341c'},bh:12,ra:'#8a929c',o:[[-8,-1,6,4,'#8a5632'],[2,-1,6,4,'#8a5632']],os:[[-6,-1,9,4,'#8a5632']],u:[[-13,-8,4,15,'#767e88'],[-14,-11,6,4,'#949ca6']],us:[[-11,-8,4,14,'#767e88'],[-12,-11,5,4,'#949ca6']],ub:[[-6,3,12,10,'#6a727c'],[-10,-6,4,16,'#767e88'],[-3,5,6,5,'#3ac85a']]}},
 Firefighter:{fig:2,s:'#dca07a',h:'#3a2620',hs:'short',hat:'fire',hc:'#2c2c34',t:'#4c4438',t2:'#e6d83a',o:'hivis',b:'#40392f',f:'#dca02a',m:null,w:'axe',cp:null,hair:'short',ec:'#54545e',mo:'frown',bw:'level',fc:'stubble',br2:'#4c4438',gl:'#4e4e58',lk:{d:[[-8,7,16,2,'#e6d83a',-5],[-8,8,16,1,'#a8a89a',-5],[-7,1,2,6,'#6a6e76',2],[5,1,2,6,'#6a6e76'],[0,0,1,13,'#2a2620']],bl:'#2a2622',bk:'#c8ccd4',k:{n:6,w:16,c:'#4c4438',h:'#e6d83a'},cu:'#e6d83a',bh:12,sole:'#8a5f18',o:[[-7,-1,14,4,'#5a5144'],[-7,2,14,1,'#38322a']],os:[[-6,-1,11,4,'#5a5144']],us:[[-11,1,5,12,'#8a929c']],ub:[[-4,0,8,14,'#8a929c'],[-4,0,3,14,'#aab2bc']]}},
 Gunslinger:{fig:2,s:'#d2966c',h:'#3c3128',hs:'long',hat:'band',hc:'#7a3ab0',t:'#5c5242',t2:'#857c6a',o:'ammo',b:'#4a443a',f:'#543a28',m:null,w:'shotgun',cp:null,hair:'shag',ec:'#5a7a8a',mo:'smirk',bw:'angry',fc:'stubble',br2:'#5c5242',gl:'#3a302a',lk:{v:[8,'#857c6a'],d:[[-4,1,2,3,'#7a4a26'],[-2,4,2,3,'#7a4a26'],[0,7,2,3,'#7a4a26'],[2,1,2,3,'#7a4a26'],[0,4,2,3,'#7a4a26',4],[-2,7,2,3,'#7a4a26'],[-1,5,1,1,'#d9a640'],[2,3,1,1,'#d9a640']],bl:'#b0b4bc',bk:'#e0e4ea',k:{n:13,w:18,c:'#5c5242',o:4,e:'#3e372c',r:1},bh:9,sole:'#2a1c14',o:[[-8,-1,5,4,'#6e6352'],[3,-1,5,4,'#6e6352']],os:[[-6,-1,9,4,'#6e6352']]}},
 Prodigy:{fig:1,hair:'tail',hs:'pony',s:'#f3c39e',h:'#7f5034',ec:'#6a48c4',mo:'smirk',bd:'#3c2c78',hat:null,t:'#5e3854',t2:'#5a3283',br2:'#5e3854',b:'#38456a',f:'#743b78',lk:{v:[5,'#5a3283'],d:[[-3,1,1,11,'#e0dfe8'],[2,1,1,11,'#e0dfe8'],[-2,0,4,2,'#f3c39e']],bl:'#5c3c26',bk:'#e0dfe8',bh:8,sole:'#fbfbff',o:[[-7,0,4,3,'#4b2b47'],[3,0,4,3,'#4b2b47']],os:[[-5,0,8,3,'#4b2b47']],
   l:{F:[[-3,-2,[[0,0,5],[-5,-4,6],[-11,-2,6],[-14,5,5],[-13,12,3],[-11,16,1]]],[-12,5,[[0,0,2],[-3,4,2],[-2,8,1]],0]],S:[[-10,0,[[0,0,5],[-6,-4,6],[-11,0,6],[-12,8,5],[-10,15,3],[-8,19,1]]]],b:[[0,1,[[0,0,6],[1,-4,7],[3,2,7],[4,10,6],[3,18,4],[4,23,1]]]]}}},
 Sage:{fig:1,hair:'bun',hs:'bun',s:'#eec7a8',h:'#a09fa9',bc:'#67656f',ec:'#7a58c0',mo:'smile',bw:'kind',fc:'glasses old',m:'glasses',t:'#38383c',t2:'#8a4636',br2:'#38383c',b:'#38303a',f:'#302a36',lk:{v:[5,'#8a4636',2],d:[[-3,0,2,4,'#f6f3ee'],[1,0,2,4,'#f6f3ee'],[-1,1,2,3,'#302a36'],[0,5,1,1,'#f2dd90'],[0,8,1,1,'#f2dd90'],[0,10,1,1,'#f2dd90']],k:{n:13,w:18,c:'#38383c',o:3.2,e:'#54534e'},bh:9,
   l:{F:[[-4,-7,[[0,0,4],[0,1,7],[0,3,9],[0,6,9],[0,8,6]]]],S:[[-8,-7,[[0,0,4],[0,1,7],[0,3,9],[0,6,9],[0,9,6]]]],b:[[0,-7,[[0,0,4],[0,1,7],[0,3,9],[0,6,9],[0,9,5]]]]}}},
 Patriot:{fig:2,s:'#c81f2a',h:'#3a2a20',hs:'short',hat:'falcon',hc:'#2f6ad8',t:'#e4e8f0',t2:'#d82a2a',o:'falcon',b:'#e4e8f0',f:'#2f55c8',m:'falcon',w:'wind',cp:'#b81e2a',mc:'#6fe8ff',wc:'#6fe8ff',helm:'falcon',me:'#2f6ad8',rc:'#d82a2a',ec:'#30b8e0',br2:'#e4e8f0',gl:'#d82a2a',pl:{W:'#e8edf5',v:'#a9b4c8'},lk:{d:[[-6,3,12,3,'#d82a2a',0],[-4,6,8,2,'#d82a2a',1],[-2,8,4,2,'#d82a2a',2],[-6,10,12,3,'#2f55c8',-4]],bl:'#d82a2a',bk:'#e8edf5',bh:8,cl:'#7a141e',cr:1,cs:'#6fe8ff',nc:1,sh:[5,4,'#2f6ad8','#e8edf5'],kn:'#d82a2a',cu:'#6fe8ff',o:[[-7,-1,14,3,'#d82a2a'],[-5,2,10,1,'#9a1a24']],os:[[-6,-1,11,3,'#d82a2a']]}},
 Phantom:{fig:1,hair:'ghost',hs:'long',m:null,up:1,hc:'#2d504c',rim:'#6fe0a0',s:'#c2ead0',h:'#93d6b0',bc:'#64a88c',ec:'#5df0a8',bw:'level',o:'robe',t:'#2f5550',t2:'#3f6a5f',br2:'#2f5550',b:'#2f5550',f:'#2f5550',cp:'#25444a',gl:'#c2ead0',pl:{K:'#2c6658',k:'#58a088',W:'#8ff5c4',v:'#5df0a8',w:'#ffffff',j:'#5df0a8',i:'#d8ffec',I:'#8ff5c4',p:'#f2fff8',S:'#8cc4a8',b:'#a6d0b6',n:'#74ad92',m:'#3a8068',M:'#1f5548',l:'#5aa88a',L:'#cdeeda'},
   lk:{cl:'#143034',cr:1,cs:'#9effc4',gh:1,bl:'#4c7a6c',k:{n:9,w:17,r:1},sl:[7,'#2f5550','#4a8a72'],l:{f:[[-9,20,[[0,0,4],[-1,6,4],[-3,12,3],[-7,16,2],[-9,14,1]]],[9,20,[[0,0,3],[1,6,3],[4,11,3],[8,12,1]]]],s:[[1,20,[[0,0,4],[0,7,4],[-2,13,3],[-6,16,1]]]]}}},
 Pyromancer:{fig:1,hair:'flame',hs:'wild',m:null,hat:null,s:'#f8bf88',h:'#bf3a1a',h2:'#ff9430',bc:'#9c2416',ec:'#f0ac1c',mo:'smirk',bw:'sharp',o:'coat',t:'#5e493b',t2:'#5e493b',br2:'#5e493b',b:'#33222c',f:'#6d523c',cp:'#7a2c28',
   lk:{cl:'#38101d',cs:'#ffb050',d:[[0,3,1,9,'#dc6c2a']],bl:'#7a5c42',bk:'#f59a44',k:{n:10,w:18,h:'#dc6c2a',e:'#f59a44',o:2.4},cu:'#f08a34',l:{F:[[-9,8,[[0,0,4],[-5,2,4],[-7,-3,3],[-6,-7,2],[-8,-11,1]],.45],[9,8,[[0,0,4],[5,2,4],[6,-3,3],[5,-7,2],[7,-11,1]],.45],[-6,1,[[0,0,5],[-4,-4,4],[-3,-7,2],[-4,-10,1]],.4],[6,1,[[0,0,5],[4,-4,4],[2,-7,2],[4,-10,1]],.4],[0,0,[[0,0,5],[-1,-4,4],[1,-7,2],[0,-9,1]],.35]],
    S:[[-10,8,[[0,0,5],[-6,1,5],[-9,-4,3],[-8,-8,2],[-10,-11,1]],.45],[-5,1,[[0,0,6],[-4,-4,5],[-3,-7,3],[-5,-10,1]],.4],[4,0,[[0,0,5],[1,-4,4],[-1,-7,2],[1,-10,1]],.35]],b:[[-9,8,[[0,0,4],[-5,2,4],[-7,-3,3],[-6,-7,2],[-8,-11,1]],.45],[9,8,[[0,0,4],[5,2,4],[6,-3,3],[5,-7,2],[7,-11,1]],.45],[0,0,[[0,0,6],[-1,-4,5],[1,-7,3],[0,-9,1]],.35]]}}},
 Chronomancer:{fig:2,s:'#e2a682',h:'#5e4030',hs:'short',hat:null,hc:'#333',t:'#3a3840',t2:'#6e4634',o:'coat',b:'#40353a',f:'#26242a',m:'goggles',w:'orb',cp:null,mc:'#3ac85a',wc:'#6fd6ff',hair:'quiff',ec:'#34b454',mo:'flat',wv:'watch',bw:'level',fc:'goggles',me:'#a8843a',bd:'#4a3420',br2:'#3a3840',lk:{v:[6,'#6e4634'],d:[[-2,0,4,3,'#e8ecf2',4],[-1,1,2,4,'#64748a',5],[2,5,1,1,'#e0b84a'],[2,8,1,1,'#e0b84a'],[2,11,1,1,'#e0b84a'],[-6,4,1,1,'#c89a3a'],[5,4,1,1,'#c89a3a']],bl:'#2a2224',k:{n:15,w:18,c:'#3a3840',o:3,e:'#54525c'},bh:12,cu:'#c89a3a',o:[[-8,-1,5,4,'#4a4852'],[3,-1,5,4,'#4a4852']],os:[[-6,-1,9,4,'#4a4852']]}},
 Beastmaster:{fig:2,s:'#c4875f',h:'#5e3e2a',hs:'long',hat:null,hc:'#333',t:'#c4875f',t2:'#8c8678',o:'open',b:'#5c5c56',f:'#7a4a30',m:null,w:'spear',cp:null,hair:'mane',ec:'#8a9aa8',mo:'flat',bw:'angry',fc:'beard',be:'#4c2e20',br2:'#6a4630',lk:{d:[[-1,3,1,9,'#9a6244'],[-6,6,5,1,'#9a6244'],[1,6,5,1,'#9a6244'],[-4,9,3,1,'#a56a4a'],[1,9,3,1,'#a56a4a'],[-6,1,2,3,'#5a3a26'],[-4,4,2,3,'#5a3a26'],[-2,7,2,3,'#5a3a26',3]],bl:'#3a2a20',bk:'#c8ccd4',k:{n:8,w:16,c:'#7a5230',r:1},bh:9,sole:'#3a2216',ct:'#a09a8c',o:[[-11,-2,10,7,'#8c8678'],[1,-2,10,7,'#8c8678'],[-10,-2,8,2,'#b0aa9c'],[2,-2,8,2,'#b0aa9c'],[-11,5,3,2,'#6e685c'],[-6,5,3,2,'#6e685c'],[3,5,3,2,'#6e685c'],[8,5,3,2,'#6e685c']],os:[[-8,-2,14,7,'#8c8678'],[-7,-2,12,2,'#b0aa9c'],[-8,5,3,2,'#6e685c'],[-2,5,3,2,'#6e685c']],ub:[]}},
 Voidwalker:{fig:2,s:'#14122a',h:'#14122a',hs:'short',hat:'hood',hc:'#4c4c58',t:'#17142e',t2:'#6a4ad8',o:'robe',b:'#17142e',f:'#17142e',m:'void',w:'orb',cp:'#4c4c58',wc:'#a050d8',wv:'blackhole',hair:'short',up:1,rim:'#62626e',fc:'void',mk:'#0b0a18',ec:'#a256f0',st:'#a8b4ff',br2:'#17142e',gl:'#8a5af0',lk:{d:[[-4,3,1,1,'#c8d0ff',1],[3,6,1,1,'#ffffff'],[-2,9,1,1,'#a8b4ff',3],[5,2,1,1,'#c8a8ff'],[-6,7,1,1,'#ffffff']],k:{n:13,w:18,c:'#17142e',r:1,f:[3,'#241f48']},gh:1,cl:'#0f0d20',cr:1,cs:'#4c4c58'}},
 Exorcist:{fig:1,hair:'straight',hs:'long',s:'#f3c39e',h:'#b9b8c4',bc:'#807f8e',ec:'#358aa4',mo:'flat',t:'#2e2e39',t2:'#ece2cb',br2:'#2e2e39',f:'#1f202a',lk:{d:[[-2,0,4,2,'#fbf7ea',2],[-5,2,2,11,'#ece2cb',2],[3,2,2,11,'#ece2cb'],[-1,4,2,6,'#efbb45'],[-2,5,4,2,'#efbb45'],[0,10,1,2,'#4c4b56']],k:{n:14,w:17,c:'#2e2e39'},bh:11,o:[[-5,13,2,6,'#ece2cb'],[3,13,2,6,'#ece2cb'],[-5,17,2,1,'#c9912c'],[3,17,2,1,'#c9912c']],
   l:{f:[[-11,22,[[0,0,3],[0,8,3],[1,13,1]]]],b:[[-7,26,[[0,0,6],[0,9,6],[1,15,2]]],[0,26,[[0,0,8],[0,11,8],[0,17,3]]],[7,26,[[0,0,6],[0,9,6],[-1,15,2]]]],s:[[-9,22,[[0,0,8],[-1,9,7],[-1,16,2]]]]}}},
 'Gravity Mage':{fig:1,hair:'float',hs:'wild',s:'#f3c39e',h:'#7f5440',ec:'#8548ea',mo:'smirk',bw:'level',t:'#3b394c',t2:'#8a5ae0',br2:'#3b394c',b:'#3b394c',f:'#6c4699',cp:'#3d3962',lk:{cl:'#28174c',cs:'#cba4ff',d:[[0,4,1,8,'#7440c8'],[-3,3,1,2,'#7440c8'],[3,3,1,2,'#7440c8'],[-2,4,1,1,'#9d68ee'],[2,4,1,1,'#9d68ee']],bl:'#6c4699',bk:'#cba4ff',k:{n:9,w:17,c:'#3b394c',h:'#7440c8',e:'#9d68ee',o:3.4},cu:'#8a5ae0',
   l:{F:[[-10,15,[[0,0,4],[-5,4,4],[-9,1,3],[-8,-4,2],[-10,-7,1]]],[10,15,[[0,0,4],[5,3,4],[8,-1,3],[7,-5,2],[9,-8,1]]],[-10,6,[[0,0,5],[-5,1,5],[-8,-4,4],[-6,-8,2],[-8,-12,1]]],[10,6,[[0,0,5],[5,0,5],[7,-5,4],[5,-9,2],[7,-13,1]]],[-5,1,[[0,0,5],[-4,-4,4],[-3,-8,2]]],[5,1,[[0,0,5],[4,-4,4],[3,-8,2]]],[0,0,[[0,0,5],[-1,-4,3],[1,-8,1]]]],
    S:[[-11,14,[[0,0,5],[-6,3,5],[-11,-1,3],[-10,-5,2],[-12,-8,1]]],[-11,5,[[0,0,6],[-6,-1,5],[-9,-6,4],[-7,-10,2]]],[-4,0,[[0,0,6],[-4,-4,4],[-3,-8,2]]],[4,0,[[0,0,5],[1,-4,3],[-1,-8,1]]]],b:[[-10,15,[[0,0,4],[-5,4,4],[-9,1,3],[-8,-4,2]]],[10,15,[[0,0,4],[5,3,4],[8,-1,3],[7,-5,2]]],[-10,6,[[0,0,5],[-5,1,5],[-8,-4,4],[-6,-8,2]]],[10,6,[[0,0,5],[5,0,5],[7,-5,4],[5,-9,2]]],[0,1,[[0,0,7],[-1,-4,5],[1,-8,2]]]]}}},
 Druid:{fig:1,hair:'fall',hs:'long',s:'#efc69c',h:'#7d9040',bc:'#5f7433',ec:'#3f8a30',mo:'smile',bw:'kind',o:'leaf',t:'#734c38',t2:'#8c6446',br2:'#7a543c',b:'#643e34',f:'#74603a',cp:'#4a6726',lk:{cl:'#1c282b',cs:'#8bbf4d',d:[[-5,1,3,3,'#3f7d33',2],[-2,1,3,4,'#5f9d3e'],[1,1,3,3,'#3f7d33'],[-4,4,2,2,'#2b5f2b'],[3,4,1,2,'#2b5f2b'],[-1,5,2,2,'#3f7d33'],[-3,8,6,1,'#5c3a2c'],[-3,10,6,1,'#5c3a2c']],bl:'#4e3128',bk:'#d8b75c',k:{n:7,w:18,c:'#3f7d33',h:'#d8b75c'},bh:7,
   l:{f:[[-11,20,[[0,0,4],[-1,7,5],[0,14,4],[1,20,1]]],[11,20,[[0,0,4],[1,7,4],[0,13,3],[-1,18,1]]]],s:[[0,20,[[0,0,4],[0,8,4],[-1,15,1]]]]}}},
 Cyborg:{fig:2,s:'#d89c76',h:'#5a3428',hs:'short',hat:null,hc:'#333',t:'#6c757e',t2:'#929ca6',o:'vest',b:'#4e565e',f:'#6c757e',m:'visor',w:'fist',cp:null,mc:'#6fd6ff',wc:'#9aa4ae',hair:'widow',mo:'flat',ec:'#30b4ea',bw:'level',fc:'visor',me:'#3c434c',rc:'#f0902a',br2:'#5a626b',gl:'#808a94',lk:{d:[[-7,2,6,5,'#929ca6',-2],[1,2,6,5,'#929ca6',1],[3,3,2,2,'#f0902a'],[-4,8,8,1,'#4a525a',-1],[-4,10,8,1,'#4a525a',-1]],bl:'#3a4048',bk:'#929ca6',bh:9,sh:[4,4,'#808a94','#b8c2cc'],kn:'#a8b2bc',sole:'#3a4048',cu:'#38c8f0'}},
 Illusionist:{fig:1,hair:'waves',hs:'long',s:'#f3c39e',h:'#c0432f',ec:'#3f78d4',mo:'smile',bw:'kind',hc:'#30343f',t:'#3a404d',t2:'#a02c2c',br2:'#3a404d',b:'#424d68',f:'#2c303c',gl:'#eef2f6',cp:'#2d313d',pl:{m:'#a82436',M:'#8a1828',l:'#dc4a50'},lk:{cl:'#8a1f26',nc:1,v:[5,'#a02c2c',3],d:[[-1,1,3,4,'#f4f6f8',3],[0,6,1,1,'#f2dd90'],[0,9,1,1,'#f2dd90']],k:{n:9,w:15,c:'#3a404d',o:4.6},bh:10,cu:'#eef2f6',o:[[-4,1,3,3,'#c03a38'],[1,1,3,3,'#c03a38'],[-1,1,2,2,'#7a1822'],[-9,-3,3,5,'#8a1f26'],[6,-3,3,5,'#8a1f26']],os:[[1,1,3,3,'#c03a38'],[-7,-3,4,5,'#8a1f26']],
   l:{f:[[-11,20,[[0,0,5],[-2,5,5],[0,10,5],[-1,15,3],[1,19,1]]],[11,20,[[0,0,5],[2,5,5],[0,10,4],[1,14,3],[-1,18,1]]]],b:[[-7,26,[[0,0,7],[-2,6,7],[0,12,5],[-1,16,1]]],[0,26,[[0,0,8],[1,7,8],[-1,14,6],[0,18,2]]],[7,26,[[0,0,7],[2,6,7],[0,12,5],[1,16,1]]]],s:[[-8,22,[[0,0,8],[-2,6,8],[-1,12,6],[-3,18,2]]],[1,20,[[0,0,5],[1,6,5],[-1,12,3],[0,16,1]]]]}}},
 Necromancer:{fig:1,hair:'streak',hs:'long',m:null,up:1,hc:'#2d2d38',rim:'#4a7a58',s:'#d2d7c8',h:'#262633',h2:'#cfe0cc',bc:'#15151e',ec:'#3fdc8c',mo:'smirk',bw:'sharp',t:'#2d2d38',t2:'#2e4439',br2:'#2d2d38',b:'#23242e',f:'#1c1d26',gl:'#dfe3d4',cp:'#383844',wv:'skullstaff',pl:{m:'#5e3446',M:'#74405a',l:'#84506a',b:'#bfc2ae'},
  lk:{mt:1,cs:'#d8dcc4',v:[5,'#2e4439',4],bl:'#1c1d26',bk:'#d8dcc4',k:{n:14,w:20,c:'#2d2d38',f:[6,'#2e4439','#4a7a58'],h:'#3b3b46'},sl:[8,'#2d2d38','#4a7a58'],l:{f:[[-10,20,[[0,0,4],[0,8,4],[0,15,3],[1,20,1]]],[-8,17,[[0,0,3],[0,8,2],[0,15,2],[0,20,1]],-1],[10,20,[[0,0,4],[0,8,4],[0,14,3],[-1,19,1]]]],s:[[1,20,[[0,0,4],[0,8,4],[-1,16,1]]]]}}},
 'Blood Reaper':{fig:2,s:'#14141a',h:'#14141a',hs:'short',hat:'hood',hc:'#7c2a30',t:'#676a75',t2:'#7a1c28',o:'vest',b:'#54575f',f:'#676a75',m:'void',w:'scythe',cp:null,mc:'#ff3030',hair:'short',up:1,rim:'#94393f',fc:'reaper',mk:'#121217',me:'#5c5f6a',ec:'#f02a1e',br2:'#7c808c',gl:'#676a75',lk:{d:[[-7,1,6,5,'#838793',-2],[1,1,6,5,'#838793',1],[-5,7,10,1,'#45474f',-2],[-5,9,10,1,'#45474f',-2],[-5,11,10,1,'#45474f',-2]],bl:'#4a3626',bk:'#8a8f9a',k:{n:12,w:8,c:'#8e2430',r:1},bh:7,sh:[6,5,'#838793','#b4b8c4'],kn:'#9a9eaa',o:[[-7,-1,14,4,'#7c2a30'],[-5,3,10,1,'#5a1c22']],os:[[-6,-1,11,4,'#7c2a30']]}},
 'Toxin Alchemist':{fig:1,hair:'twist',hs:'bun',m:null,s:'#f9c19b',h:'#7a4a38',h2:'#4cc040',bc:'#53302a',ec:'#4cb83e',mo:'grin',bw:'level',fc:'freckles',t:'#4d4e32',t2:'#646340',br2:'#4d4e32',gl:'#5a4030',b:'#33302d',f:'#734a3a',cp:'#565838',
  lk:{cl:'#22342c',cr:1,cs:'#383a26',d:[[-4,2,8,4,'#424642',3],[-3,2,2,2,'#66e070'],[1,2,2,2,'#66e070'],[-4,6,3,3,'#6a6e66'],[1,6,3,3,'#6a6e66']],bl:'#5a3a2a',bk:'#c8ccd0',k:{n:6,w:17,o:2.6,e:'#383a26'},cu:'#e9ddb8',bh:7,u:[[12,-10,5,14,'#5e6472'],[13,-10,1,13,'#8a909c'],[11,-13,7,3,'#8a909c']],us:[[-12,-4,5,15,'#5e6472'],[-11,-4,1,14,'#8a909c'],[-13,-7,7,3,'#8a909c']],ub:[[-6,-2,6,17,'#5e6472'],[-5,-2,1,16,'#8a909c'],[-7,-5,8,3,'#8a909c'],[-7,9,8,2,'#5a3a2a']],
   l:{F:[[-7,-5,[[0,0,6],[0,1,9],[0,3,11],[0,6,11],[0,9,8]]],[-11,-2,[[0,0,3],[-4,-2,2],[-6,2,1]],.4],[-11,2,[[0,0,3],[-4,3,2],[-4,6,1]],.4],[-5,-5,[[0,0,2],[4,-2,2],[8,-1,1]],.4],[-10,-4,[[0,0,3],[-2,-3,2],[-6,-4,1]],.4]],f:[[-12,16,[[0,0,3],[-1,6,3],[0,11,2],[-1,14,1]],.55],[12,16,[[0,0,3],[1,5,3],[0,10,2],[1,13,1]],.55]],
    S:[[-11,-4,[[0,0,6],[0,1,9],[0,3,11],[0,6,11],[0,9,8]]],[-15,-1,[[0,0,3],[-4,-2,2],[-5,2,1]],.4],[-15,4,[[0,0,3],[-3,3,2],[-3,6,1]],.4],[-9,-4,[[0,0,2],[4,-2,2],[8,-1,1]],.4]],b:[[5,-5,[[0,0,6],[0,1,9],[0,3,11],[0,7,11],[0,10,7]]],[9,-2,[[0,0,3],[4,-2,2],[6,2,1]],.4],[1,-4,[[0,0,2],[-4,-3,2],[-7,-1,1]],.4],[8,-5,[[0,0,2],[2,-3,2],[5,-3,1]],.4]]}}},
 'Soul Stealer':{fig:1,hair:'aside',hs:'long',m:null,up:1,hc:'#49304c',rim:'#785878',s:'#e9cbce',h:'#2a2438',bc:'#1c1828',ec:'#a650f0',mo:'smirk',bw:'level',t:'#49304c',t2:'#785878',br2:'#e9cbce',b:'#5e4564',f:'#e9cbce',cp:'#553858',wv:'lantern',pl:{m:'#7a3058',M:'#8a3a6a',l:'#9a4676'},
  lk:{mt:1,cs:'#f2eef8',d:[[-5,4,3,2,'#553858'],[-1,4,2,4,'#553858'],[3,4,3,3,'#553858']],bl:'#b8b4c6',bk:'#e6e2ee',k:{n:9,w:18,r:1},bh:10,sole:'#c9a0a6',o:[[2,14,1,5,'#d8d4e2'],[-8,13,4,5,'#8a6f4c'],[-8,13,4,1,'#b09468']],l:{f:[[-10,20,[[0,0,5],[0,8,6],[-1,15,4],[0,21,1]]],[10,20,[[0,0,3],[0,5,3],[-1,9,1]]]],s:[[0,20,[[0,0,5],[0,9,5],[-1,17,1]]]]}}},
 'Shadow Monarch':{fig:2,s:'#bcc0d0',h:'#2e303a',hs:'short',hat:null,hc:'#333',t:'#30323c',t2:'#8a1c20',o:'suit',b:'#33353f',f:'#24252d',m:null,w:'sword',cp:'#2a2c36',wc:'#7a3ab0',hair:'widow',ec:'#c81c2c',bc:'#22222c',mo:'fang',cold:1,bw:'angry',ears:'long',br2:'#30323c',gl:'#d4d8e6',lk:{v:[6,'#8a1c20'],d:[[-2,0,4,3,'#eceef4',4],[0,4,1,1,'#e0b84a'],[0,7,1,1,'#e0b84a'],[0,10,1,1,'#e0b84a']],bl:'#1c1d24',cl:'#a01820',nc:1,bh:13,u:[[-13,-9,5,13,'#a01820'],[8,-9,5,13,'#a01820'],[-14,-11,4,5,'#22242c'],[10,-11,4,5,'#22242c']],o:[[-9,-1,4,5,'#a01820'],[5,-1,4,5,'#a01820'],[-4,1,2,2,'#e0b84a'],[2,1,2,2,'#e0b84a']],us:[[-9,-7,5,11,'#22242c']],os:[[-7,-4,4,8,'#22242c'],[-3,-1,6,4,'#a01820']]}},
 Puppeteer:{fig:2,s:'#d8ae92',h:'#33262a',hs:'short',hat:'top',hc:'#3e3e49',t:'#46453b',t2:'#5e4430',o:'coat',b:'#3e4652',f:'#2c2e36',m:null,w:'orb',cp:null,hb:'#7a3a8a',wc:'#a050d8',hair:'short',ec:'#9a50e0',mo:'evil',wv:'strings',bw:'angry',br2:'#46453b',gl:'#eceade',lk:{v:[6,'#5e4430'],d:[[-3,0,6,3,'#8a4aa0',4],[-1,3,2,1,'#6a3480'],[0,5,1,1,'#e0a83a'],[0,8,1,1,'#e0a83a'],[0,11,1,1,'#e0a83a']],bl:'#2a2224',k:{n:14,w:18,c:'#46453b',o:3.2,e:'#5e5d50'},bh:13,o:[[-8,-1,5,4,'#56554a'],[3,-1,5,4,'#56554a']],os:[[-6,-1,9,4,'#56554a']]}},
 'Void Empress':{fig:1,hair:'crop',hs:'bob',m:null,hat:'spikecrown',hc:'#4a4a58',s:'#eaa582',h:'#5b343a',bc:'#2a141d',ec:'#9a54e0',mo:'smirk',bw:'sharp',t:'#322d3c',t2:'#6a4e9e',br2:'#322d3c',b:'#231f2d',f:'#20222c',wv:'blackhole',pl:{m:'#4a162e',M:'#6a2440',l:'#8a3450'},
  lk:{d:[[-6,0,12,3,'#eaa582',1],[-3,0,6,1,'#1c1826',2],[-1,0,2,2,'#d040a0'],[-5,3,4,1,'#9478c8',2],[1,3,4,1,'#9478c8'],[0,4,1,9,'#9478c8'],[-3,5,1,7,'#231f2d'],[3,5,1,7,'#231f2d']],bl:'#6a4e9e',k:{n:14,w:21,c:'#322d3c',h:'#443d4d',f:[5,'#3c3648','#6a4e9e']},
   u:[[-15,-2,8,3,'#5b5078'],[-18,-5,6,3,'#7a6ea0'],[-13,1,6,3,'#3c3550'],[7,-2,8,3,'#5b5078'],[12,-5,6,3,'#7a6ea0'],[7,1,6,3,'#3c3550']],us:[[-9,-2,5,4,'#5b5078'],[-11,-5,4,4,'#7a6ea0']],ub:[[-12,-3,24,4,'#5b5078'],[-15,-6,6,4,'#7a6ea0'],[9,-6,6,4,'#7a6ea0']]}},
 'Plague Doctor':{fig:2,s:'#3c3830',h:'#3a2a20',hs:'short',hat:'top',hc:'#393842',t:'#4c483d',t2:'#3a372e',o:'coat',b:'#3a352d',f:'#66503a',m:'beak',w:'medkit',cp:null,wv:'flask',wc:'#3ac85a',helm:'beak',me:'#3e3a32',rc:'#5a4634',ec:'#2fb84e',hb:'#5c4836',br2:'#4c483d',gl:'#5a4030',pl:{W:'#e4d4ac',v:'#bca87c'},lk:{d:[[0,4,1,9,'#34312a',4],[1,5,1,1,'#c89a3a'],[1,9,1,1,'#c89a3a']],bl:'#4a3424',bk:'#d8dce2',k:{n:13,w:18,c:'#4c483d',r:1,o:1.6,e:'#35322a'},bh:11,ub:[],o:[[-11,-1,22,6,'#565246'],[-9,-2,18,2,'#646052'],[-11,5,22,1,'#35322a']],os:[[-8,-1,15,6,'#565246'],[-8,5,15,1,'#35322a'],[8,-13,5,5,'#e4d4ac'],[13,-11,4,4,'#d8c898'],[17,-8,3,3,'#bca87c'],[19,-5,2,3,'#9a8660']]}},
 'Mad Scientist':{fig:2,s:'#dfa482',h:'#8f959e',hs:'wild',hat:null,hc:'#333',t:'#dcdbd0',t2:'#403840',o:'coat',b:'#443a3e',f:'#2c2c34',m:'goggles',w:'blaster',cp:null,mc:'#6fd6ff',hair:'wild',bc:'#777d86',mo:'grin',ec:'#3aa8e8',bw:'angry',fc:'goggles',me:'#6e5c3a',bd:'#3a3028',br2:'#dcdbd0',gl:'#7a5238',lk:{v:[7,'#403840'],d:[[-2,0,4,2,'#eceade',4],[-1,2,2,6,'#5a4a50',4],[-7,8,3,1,'#a8a79c'],[4,8,3,1,'#a8a79c']],bl:'#2a2226',bk:'#c8ccd4',k:{n:12,w:18,c:'#dcdbd0',o:4,e:'#a8a79c'},bh:13,o:[[-8,-1,5,4,'#ecebe2'],[3,-1,5,4,'#ecebe2']],os:[[-6,-1,9,4,'#ecebe2']],ub:[[-5,1,10,11,'#5a5e68'],[-4,2,3,9,'#e0a83a'],[1,2,3,9,'#e0a83a']],us:[[-11,1,4,11,'#5a5e68'],[-11,3,4,2,'#e0a83a']]}},
 'Demon Knight':{fig:2,s:'#2c2a32',h:'#3a2a20',hs:'short',hat:'hornhelm',hc:'#a0622e',t:'#474551',t2:'#d8682a',o:'vest',b:'#3a3843',f:'#474551',m:null,w:'sword',cp:null,wc:'#ff8a2a',helm:'demon',me:'#474551',rc:'#d8682a',ec:'#e06018',br2:'#3a3843',gl:'#2c2a32',lk:{d:[[-1,2,2,7,'#d8682a',4],[-4,3,3,1,'#d8682a'],[1,3,3,1,'#d8682a'],[-7,9,14,1,'#d8682a',-5],[-6,2,2,4,'#5c5a68']],bl:'#4a3020',bk:'#8a8f9a',k:{n:8,w:16,c:'#4e3a34',r:1,f:[6,'#7a241c']},bh:7,sh:[5,5,'#565462','#e8803a'],kn:'#d8682a',sole:'#9a4a20'}},
 'Gravity Weaver':{fig:1,hair:'star',hs:'long',m:null,up:1,hc:'#372d50',rim:'#bc70e6',s:'#5646a6',h:'#844ccc',bc:'#241a56',ec:'#f0a8ff',bw:'level',fc:'stars',st:'#c8d6ff',t:'#372d50',t2:'#493d65',br2:'#372d50',b:'#28203c',f:'#28203c',cp:'#493d65',tie:'#e0b84a',pl:{K:'#18103c',k:'#3a2c80',W:'#ffffff',v:'#ecc0ff',w:'#ffffff',j:'#f0a8ff',i:'#ffdcff',I:'#ffffff',p:'#ffffff',n:'#3c2e86',S:'#43358c',b:'#6854b8',m:'#7a3aa8',M:'#9a4cc8',l:'#c06ae0'},
  lk:{mt:1,cs:'#f0d070',d:[[-3,3,1,9,'#8f48c4'],[2,3,1,9,'#8f48c4'],[-1,5,2,2,'#1a1430'],[-1,5,1,1,'#8a7ac0']],bl:'#8a6a28',k:{n:14,w:21,c:'#372d50',h:'#bc70e6',f:[6,'#493d65','#8f48c4']},sl:[9,'#372d50','#bc70e6'],bd:[9,19,6,5]}},
 'Mecha Tyrant':{fig:2,s:'#8c8e8c',h:'#6c6e6c',hs:'bald',hat:null,hc:'#333',t:'#77756e',t2:'#9a5a34',o:'vest',b:'#66645e',f:'#77756e',m:'robot',w:'fist',cp:null,mc:'#ff2020',wc:'#9aa4ae',ec:'#e8241a',hair:'bald',cold:1,fc:'robot',me:'#6e6c66',rc:'#8a5636',ears:0,br2:'#77756e',gl:'#8c8a82',pl:{W:'#c4c8cc'},lk:{d:[[-8,1,7,6,'#8c8a82',-3],[1,1,7,6,'#8c8a82',1],[-6,3,3,2,'#9a5a34'],[-3,8,6,1,'#ff4a30',2],[-3,10,6,1,'#ff4a30',2],[-3,12,6,1,'#c8301c',2]],bl:'#4a4844',bh:5,sh:[7,6,'#8c8a82','#a8a69c'],kn:'#9a988e',sole:'#4a4844',big:1}},
 'Chrono Thief':{fig:1,hair:'bob',hs:'bob',m:null,fx2:null,s:'#f3c39e',h:'#5e4036',bc:'#3c2620',ec:'#dc9a2c',bw:'level',fc:'mask',mk:'#353b45',bd:'#4c362c',t:'#353a43',t2:'#474c54',br2:'#353a43',gl:'#6b4d3f',b:'#353a43',f:'#6b4d3f',cp:'#404650',wv:'hourglass',pl:{e:'#38c49a',E:'#c8ffe8',G:'#d9a642'},
  lk:{mt:1,cs:'#e6b84c',d:[[-5,3,2,2,'#6b4d3f'],[-4,5,2,2,'#6b4d3f'],[-3,7,2,2,'#6b4d3f'],[3,3,2,2,'#6b4d3f'],[2,5,2,2,'#6b4d3f'],[1,7,2,2,'#6b4d3f'],[-1,7,3,3,'#e6b84c',4],[0,8,1,1,'#fff0c0']],bl:'#6b4d3f',bk:'#cfd4da',bh:7,cu:'#87644f',o:[[-8,13,3,4,'#87644f'],[-8,13,3,1,'#a87e64']],
   u:[[14,-13,8,0,'#a87a28'],[14,-13,7,0,'#d9a642'],[14,-13,5,0,'#eef4f8'],[14,-17,1,5,'#20242c'],[14,-13,3,1,'#20242c'],[8,-7,4,2,'#6b4d3f'],[6,-5,4,3,'#6b4d3f']],us:[[-13,2,3,0,'#a87a28'],[-13,2,2,0,'#d9a642'],[-14,-6,3,16,'#d9a642'],[-15,-5,2,14,'#eef4f8']],ub:[[0,4,8,0,'#a87a28'],[0,4,7,0,'#d9a642'],[0,4,5,0,'#eef4f8'],[0,0,1,5,'#20242c'],[0,4,3,1,'#20242c']]}},
 'Swarm Queen':{fig:1,hair:'shell',hs:'bald',m:null,hat:'crown',hc:'#e8c02a',s:'#de9c50',h:'#5f352d',bc:'#2c161a',ec:'#35c85a',bw:'sharp',t:'#5f352d',t2:'#e6cc34',br2:'#5f352d',gl:'#442424',b:'#de9c50',f:'#5f352d',cp:'#e09f3e',pl:{K:'#180b12',W:'#2fb452',v:'#17682f',w:'#eaffd8',j:'#0f5a2c',i:'#35c85a',I:'#b8ffb0',p:'#229447',M:'#4a1616',m:'#6a2018',l:'#a8482e',b:'#d8803c'},
  lk:{mt:1,cs:'#f6c768',wg:1,a2:1,d:[[-2,5,4,1,'#e6cc34'],[-2,7,4,1,'#e6cc34'],[-1,9,2,1,'#e6cc34'],[-2,11,4,1,'#e6cc34']],bh:8,ab:['#e6cc34','#2f5230'],o:[[-9,3,3,2,'#bc782a'],[-5,4,3,2,'#e09f3e'],[-1,4,3,3,'#bc782a'],[3,4,3,2,'#e09f3e'],[6,3,3,2,'#bc782a']],os:[[-5,4,3,2,'#bc782a'],[-1,4,3,2,'#e09f3e'],[3,3,3,2,'#bc782a']],l:{F:[[-10,3,[[0,0,2],[-1,-7,2],[-4,-10,2],[-8,-9,2],[-9,-6,1]]],[10,3,[[0,0,2],[1,-7,2],[4,-10,2],[8,-9,2],[9,-6,1]]]],S:[[7,2,[[0,0,2],[1,-7,2],[4,-9,2],[8,-8,2],[9,-5,1]]]],b:[[-10,3,[[0,0,2],[-1,-7,2],[-4,-10,2],[-8,-9,2],[-9,-6,1]]],[10,3,[[0,0,2],[1,-7,2],[4,-10,2],[8,-9,2],[9,-6,1]]]]}}},
 'Ice Archmage':{fig:2,s:'#d09672',h:'#dcecf8',hs:'short',hat:'hood',hc:'#6fa8da',t:'#9cc6ea',t2:'#3f6ea8',o:'robe',b:'#3a649a',f:'#4a7cb4',m:null,w:'staff',cp:null,wc:'#a8e8ff',ec:'#3a9cec',bc:'#cfe4f6',hair:'mane',bw:'angry',fc:'beard',be:'#dfeefa',up:1,rim:'#e6f5ff',br2:'#9cc6ea',lk:{v:[6,'#3f6ea8'],d:[[-3,8,6,1,'#27497a',3],[-3,10,6,1,'#27497a',3]],k:{n:15,w:21,c:'#9cc6ea',o:2.6,e:'#e6f5ff',h:'#d2eafb'},sl:[8,'#9cc6ea','#e6f5ff'],bh:14,o:[[-10,-1,8,5,'#dff1ff'],[2,-1,8,5,'#dff1ff'],[-4,-1,8,8,'#eaf5fd'],[-3,7,6,3,'#dcecf8'],[-2,10,4,3,'#cfe2f2']],os:[[-7,-1,10,5,'#dff1ff'],[2,-1,6,8,'#eaf5fd'],[3,7,4,4,'#dcecf8']]}},
 'Deep Siren':{fig:1,hair:'weed',hs:'long',s:'#68caac',h:'#1f5a56',h2:'#cc549c',bc:'#133f46',ec:'#38dc82',mo:'fang',bw:'sharp',t:'#68caac',t2:'#94488e',br2:'#68caac',b:'#33857a',f:'#3c4c80',pl:{K:'#07202a',m:'#4a1238',M:'#8a2c62',l:'#c0508a',W:'#eafff4',v:'#9ad0c0',b:'#8cb0b0'},
  lk:{d:[[-5,3,4,4,'#94488e',3],[1,3,4,4,'#94488e'],[-4,3,2,1,'#c26cb0'],[2,3,2,1,'#c26cb0'],[-1,4,2,1,'#f8b0d0'],[-4,0,1,3,'#643068'],[3,0,1,3,'#643068']],bl:'#c8509c',bk:'#f8b0d0',tl:['#3f9a90','#3c4c80','#c8509c'],
   fn:['#c8509c','#6a2458'],l:{
    f:[[-11,20,[[0,0,5],[-1,6,5],[1,12,4],[-1,18,3],[1,23,1]]],[-9,20,[[0,0,2],[0,6,2],[1,12,2],[0,18,1]],-1],[11,20,[[0,0,5],[1,6,5],[-1,12,4],[1,17,3],[-1,21,1]]],[9,20,[[0,0,2],[0,6,2],[-1,12,2],[0,16,1]],-1]],
    s:[[-8,22,[[0,0,8],[-2,7,8],[0,14,6],[-3,21,2]]],[-6,20,[[0,0,2],[-1,8,2],[0,15,1]],-1],[0,20,[[0,0,5],[1,7,5],[-1,14,3],[0,19,1]]]],
    b:[[-7,26,[[0,0,7],[-2,7,7],[0,14,5],[-1,20,1]]],[0,26,[[0,0,8],[1,8,8],[-1,16,6],[0,22,2]]],[7,26,[[0,0,7],[2,7,7],[0,14,5],[1,20,1]]],[-6,24,[[0,0,2],[-1,8,2],[0,15,1]],-1],[5,24,[[0,0,2],[1,8,2],[0,15,1]],-1]]}}},
 'Ash Shaman':{fig:2,s:'#e8dec2',h:'#33302e',hs:'short',hat:'horns',hc:'#4a3c36',t:'#a0603c',t2:'#a02a20',o:'belt',b:'#4a4038',f:'#a0603c',m:'skull',w:'censer',cp:null,hair:'mane',wv:'firestaff',ec:'#d81c14',fc:'skull',rc:'#b02c20',ears:0,br2:'#a0603c',gl:'#a0603c',lk:{d:[[-6,6,12,1,'#7c4528',0],[-4,9,8,1,'#7c4528',1],[-5,1,1,3,'#ece2c6'],[-2,2,1,4,'#ece2c6'],[1,2,1,4,'#ece2c6',4],[4,1,1,3,'#ece2c6']],bl:'#5a4632',bk:'#ece2c6',k:{n:10,w:15,c:'#5c5444',r:1,f:[6,'#a02a20']},bh:14,o:[[-11,-2,10,7,'#45434a'],[1,-2,10,7,'#45434a'],[-10,-2,8,2,'#5e5c64'],[2,-2,8,2,'#5e5c64'],[-9,5,3,2,'#302e34'],[5,5,3,2,'#302e34']],os:[[-8,-2,14,7,'#45434a'],[-7,-2,12,2,'#5e5c64']],cu:'#3a3230'}},
 'Soul Forger':{fig:2,s:'#2a2c34',h:'#3a2a20',hs:'short',hat:'helm',hc:'#30323c',t:'#454751',t2:'#e8842a',o:'vest',b:'#383a43',f:'#454751',m:null,w:'hammer',cp:null,helm:'forger',me:'#454751',rc:'#e8842a',ec:'#e8a030',br2:'#3a3c45',gl:'#5a4636',lk:{d:[[-6,2,4,4,'#e8842a',0],[-5,3,2,2,'#6a3416',1],[2,2,4,4,'#e8842a'],[3,3,2,2,'#6a3416'],[-3,8,6,3,'#e8842a',2],[-2,9,4,1,'#6a3416',3],[-1,5,2,3,'#ffc060']],bl:'#5a3a24',bk:'#a86a34',k:{n:11,w:14,c:'#6a4228',e:'#4a2c18'},bh:7,sh:[6,5,'#565964','#e8842a'],kn:'#e8842a',sole:'#9a5420',big:1}},
 'Mirror Jester':{fig:1,hair:'tails',hs:'long',m:null,hat:'jester',hc:'#c22480',hb:'#343940',s:'#ecebf2',h:'#3a3f49',h2:'#d62c8e',bc:'#14141c',ec:'#f03a48',mo:'grin',bw:'sharp',fc:'paint',t:'#343940',t2:'#c22480',br2:'#343940',gl:'#f4f4fa',b:'#343940',f:'#343940',pl:{K:'#12121a',m:'#a01028',M:'#c0142e',l:'#e03048',b:'#e4d4e0',S:'#c8c6d4',n:'#b4b0c4'},
  lk:{hf:'#c22480',d:[[-2,0,4,4,'#ecebf2',3],[-1,4,2,2,'#ecebf2'],[-1,7,2,1,'#ffd75a'],[-1,9,2,1,'#ffd75a']],bl:'#e0aa34',k:{n:8,w:18,z:'#ffd75a'},bh:11,o:[[-8,1,4,3,'#343940'],[-4,2,3,3,'#c22480'],[2,2,3,3,'#343940'],[5,1,4,3,'#c22480'],[-8,4,2,1,'#ffd75a'],[7,4,2,1,'#ffd75a']],
   l:{F:[[-11,14,[[0,0,3],[-5,2,5],[-7,9,6],[-6,17,4],[-8,23,1]]],[11,14,[[0,0,3],[5,2,5],[7,9,6],[6,17,4],[8,23,1]],-1]],S:[[-9,14,[[0,0,3],[-5,3,6],[-7,10,7],[-6,18,4],[-8,24,1]],-1]],b:[[-11,14,[[0,0,3],[-5,2,5],[-7,9,6],[-6,17,4],[-8,23,1]]],[11,14,[[0,0,3],[5,2,5],[7,9,6],[6,17,4],[8,23,1]],-1]]}}},
 'Cyber Priest':{fig:2,s:'#0e1018',h:'#0e1018',hs:'short',hat:'hood',hc:'#393a47',t:'#393a47',t2:'#6fe0d8',o:'robe',b:'#262731',f:'#30313c',m:'cyber',w:'medkit',cp:null,mc:'#6fe0d8',wv:'holo',hair:'short',up:1,rim:'#c848e0',fc:'cyber',mk:'#0b0d14',ec:'#2ad0c0',br2:'#393a47',gl:'#2ad0c0',lk:{v:[6,'#22232c'],d:[[-2,2,4,4,'#2ad0c0',4],[-1,3,2,2,'#d8fffa'],[-4,1,1,12,'#c848e0',3],[3,1,1,12,'#c848e0']],k:{n:14,w:19,c:'#393a47',o:3,e:'#c848e0',h:'#c848e0'},sl:[7,'#393a47','#c848e0'],bh:13,sole:'#2ad0c0',o:[[-9,-1,6,4,'#464857'],[3,-1,6,4,'#464857'],[-9,3,6,1,'#c848e0'],[3,3,6,1,'#c848e0']],os:[[-7,-1,11,4,'#464857'],[-7,3,11,1,'#c848e0']]}}
};
/* Visual changes so each sprite matches its card. The rules still use each character's own weapon. */
const CARD_LOOK={
 Guardian:{off:'glowsword',wc:'#d9a22a'},Ranger:{m:null},Voidwalker:{mc:'#b070ff'},'Blood Reaper':{mc:'#ff3030'},Inventor:{m:'goggles'},Chronomancer:{wv:'watch'},'Gravity Mage':{wv:'blackhole'},Voidwalker:{wv:'blackhole'},
 Pyromancer:{wv:'fire'},Druid:{hc:'#4a6726'},Cyborg:{m:'visor',mc:'#6fd6ff'},
 Vigilante:{m:'domino',mc:'#15161e',fx2:'bandana'},Gunslinger:{hat:'band',hc:'#7a3ab0'},Firefighter:{hat:'fire',hc:'#22222a'},
 Illusionist:{hb:'#a83030'},'Plague Doctor':{wv:'flask',wc:'#3ac85a'},
 Puppeteer:{wv:'strings'},
 'Cyber Priest':{wv:'holo',m:'cyber',mc:'#6fe0d8'},'Ash Shaman':{hat:'horns',wv:'firestaff'},
 'Mecha Tyrant':{m:'robot',hs:'bald'},'Demon Knight':{hat:'hornhelm'},
 'Soul Forger':{hat:'helm'}
};
/* Apply the card looks and faces to the specs above */
for(const n in FACES)Object.assign(SPECS[n],FACES[n]);
SPECS['Gunslinger Dual']=Object.assign({},SPECS.Gunslinger,{off:'shotgun'});
for(const n in CARD_LOOK)Object.assign(SPECS[n],CARD_LOOK[n]);
/* Body type. 18 of the 40 playable characters are women (owner 2026-12-23: 9 heroes, 9 villains; the first 18 names). They get a slimmer build, a rounder face with bigger lashed eyes, a hip-swaying walk
   and lighter attacks; everyone else gets the broad male build, square jaw, heavy brows, wider stride and harder swings. */
const FEMALE=['Ranger','Druid','Exorcist','Sage','Pyromancer','Prodigy','Gravity Mage','Illusionist','Phantom','Void Empress','Swarm Queen','Deep Siren','Necromancer','Soul Stealer','Gravity Weaver','Mirror Jester','Toxin Alchemist','Chrono Thief','Nurse','Reporter','Shopper','Barista','Elder','Singer','Patron','Medium','Sister','Baker','Mechanic','Paramedic','Apothecary'];
for(const n of FEMALE)if(SPECS[n])SPECS[n].sx='f';
function roundBox(P,x,y,w,h,r,c){for(let i=0;i<h;i++){const d=i<r?r-i:i>=h-r?i-(h-r)+1:0,cut=d?Math.round(r-Math.sqrt(Math.max(0,r*r-(r-d)*(r-d)))):0;P(x+cut,y+i,w-cut*2,1,c)}}
function tint(hex,f){if(!hex||hex[0]!=='#'||hex.length!==7)return hex;const n=parseInt(hex.slice(1),16),k=v=>Math.max(0,Math.min(255,f>1?v+(255-v)*(f-1):v*f))|0;return'#'+((1<<24)+(k(n>>16)<<16)+(k((n>>8)&255)<<8)+k(n&255)).toString(16).slice(1)}
/* ---- The women's own drawing (FEMALE_REDRAW_PLAN.md, Z-250; June first). fig:1 in a record turns it on: a small chin, big lashed eyes, thin brows and
   lips, hair drawn from the scalp, a hood pushed back so the face shows, and a waist. The 3D head is made from these same pictures. Pictures in letters:
   s S L skin, its shade and light · b blush · B brow · K k lash · W v w white, its shade and the glint · j i I iris dark to light · p pupil · n nose · m M l lips ·
   h H x hair, its light and shade. The front one is as on the card: parted on the right, swept to the left; the front view draws it the other way round. ---- */
const LADY_FACE=[
['ssssssssssssssssssss','ssssssssssssssssssss','ssssssssssssssssssss','ssssBBBssssssBBBssss','ssBBsssBssssBsssBBss','sssKKKKssssssKKKKsss','ssKKKKKKssssKKKKKKss','sKvjjjjvssssvjjjjvKs','ssWwwpjvssssvwwpjWss','ssWwppivssssvwppiWss','SsvippivssssvippivsS','SbsiIIissssssiIIisbS','.SbskksssLsssskksbS.','.SbbsssssnnsssssbbS.','..SssssssssssssssS..','...SssssmMMmssssS...','....SssssllssssS....','.....SSssssssSS.....','.......SSssSS.......'],
['ssssssssssssss...','sssssssssssssss..','sssssssssssssss..','sssssssssBBBBss..','ssssssssBssssss..','sssssssssKKKKs...','ssssssssKKKKKK...','sssssssKWjjjWs...','ssssssssWwpjWs...','ssssssssWwppWss..','ssssssssWippWsLs.','ssssssssbiIIssss.','ssssssSbbbkkssn..','ssssssSbbbsssss..','.sssSssssssssMM..','..Ssssssssssslm..','....SSsssssssss..','......SSSsssss...','.........SSss....']];
/* hair: [front, side, back], each [columns left of the middle, rows above the head, rows] */
const LADY_HAIR={braid:[[14,2,['..........hhhhhhhh..........','.......hhHHHHHhhhhhh........','.....hhHHHHHHHhhhhxhhhh.....','....hHHHHHhhhHHhhhxhhhhhh...','...hHHHhhhhhHHHhhxhhHHhhh...','..hHHhhhhxhhhhhhhxhhhHHhhh..','..hhhhhhxhhhhhhhxxxhhhHHhh..','.hhhhhhxhhhhhhhx...xhhhhhhh.','.hhhhhxhhhhhhxx.....xhhhhhh.','.hhhhxhhhhhhx........xhhhhh.','.hhhhxhhhhx...........xhhhh.','.hhhxhhhhx............xhhhh.','.hhhxhhhx..............xhhh.','.hhhxhhx...............xhhh.','.hhxhhhx...............xhhh.','.hhxhhx.................xhh.','.hhxhhx.................xhh.','.hhxhhx.................xhh.','..hhxhhx...............xhhx.','..hhxhhx...............xhhh.','..xhhxhhx.............xhhhh.','...xhhxhh.............xhhhx.','....xhhxhh............xhhhx.','.....xhhxh.............xhx..','......xxhx.............xx...']],
[14,2,['........hhhhhhhh..........','.....hhHHHHHHhhhhhh.......','...hhHHHHHHhhhhhhhhhhh....','..hHHHHhhhhhhhxxhhhhhhh...','.hHHHhhhhhhxxxhhhhhhhhhh..','.hHhhhhhxxxhhhhhhhhhhhhh..','hhhhhxxxhhhhhhhhhhhhhxxx..','hhhxxhhhhhhhhhhhhxxxx.....','hhxhhhhhhhhhhhhhxx........','hxhhhhhhhhhhhhhx..........','hhhhhhhhhhxhhhx...........','hhhhhhhhhxhhhhx...........','hhhhhhhhhxhhhx............','hhhhhhhhxhhhhx............','.hhhhhhhxhhhhx............','.hhhhhhxhhhhx.............','.hhhhhhxhhhhx.............','..hhhhxhhhhxx.............','..hhhhxhhhhx..............','...hhhxhhhhx..............','....xhhxhhhx..............','.....xhhxhhx..............','......xxhhhx..............','........xhhx..............','.........xx...............']],
[14,2,['..........hhhhhhhh..........','.......hhHHHHHHHHHhhh.......','.....hhHHHHHHHHHHHHHhhh.....','....hHHHhhhhhhhhhhhHHHhh....','...hHHhhhhhhxxhhhhhhhHHhh...','..hHhhhhhhxxhhxxhhhhhhhHhh..','..hhhhhhxxhhhhhhxxhhhhhhhh..','.hhhhhhxhhhhhhhhhhxhhhhhhhh.','.hhhhhxhhhhhhhhhhhhxhhhhhhh.','.hhhhxhhhhhxhhhhhhhhxhhhhhh.','.hhhhxhhhhxhhhhxhhhhxhhhhhh.','.hhhxhhhhhxhhhhxhhhhhxhhhhh.','.hhhxhhhhxhhhhhhxhhhhxhhhhh.','.hhhxhhhhxhhhhhhxhhhhxhhhhh.','.hhxhhhhhxhhhhhhxhhhhhxhhhh.','.hhxhhhhxhhhhhhhhxhhhhxhhhh.','.hhhhhhhxhhhhhhhhxhhhhhhhhh.','.xhhhhhxhhhhhhhhhhxhhhhhhhx.','..hhhhhxhhhhhhhhhhxhhhhhhh..','..xhhhxhhhhhhhhhhhhxhhhhhx..','...hhhxhhhhhhhhhhhhxhhhhh...','...xxhhhhhhhhhhhhhhhhhhxx...','.....xxhhhhhhhhhhhhhhxx.....','.......xxxhhhhhhhhxxx.......','..........xxxxxxxx..........']]]};
function ladyPal(sp){const s=sp.s,h=sp.h,ec=sp.ec||'#5a7a3a',u=sp.h2||h,a=sp.bd||'#4a3a88',q=sp.mk||'#23252e';return Object.assign({u,U:tint(u,1.32),y:tint(u,.68),a,A:tint(a,1.4),o:'#efe9f6',e:'#3f7d33',E:'#8bbf4d',q,Q:tint(q,1.4),G:'#d8b75c',t:sp.st||'#cbb8ff',r:'#c8203a',s,S:mixHex(tint(s,.93),'#c8765a',.3),L:tint(s,1.35),b:mixHex(s,'#e8705e',.3),B:tint(sp.bc||h,.62),K:'#1c1018',k:mixHex(s,'#7a3a28',.6),W:'#f6f2ec',v:'#d9cfc8',w:'#ffffff',j:tint(ec,.55),i:ec,I:tint(ec,1.45),p:'#10141a',n:mixHex(s,'#a8583c',.42),m:'#a8484c',M:'#8a3038',l:'#d97c74',h,H:tint(h,1.32),x:tint(h,.68)},sp.fig===2?manTone(sp):0,sp.pl)}
const mixHex=(a,b,k)=>{const p=c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16)),A=p(a),B=p(b);return'#'+A.map((v,i)=>Math.round(v+(B[i]-v)*k).toString(16).padStart(2,'0')).join('')};
const letters=(P,rows,x,y,pal,flip)=>rows.forEach((r,j)=>{const n=r.length;for(let i=0;i<n;i++){const c=pal[r[i]];if(c)P(flip?x+n-1-i:x+i,y+j,1,1,c)}});
/* a shape by its rows: [row, left, right] corners with straight edges between */
const slab=(P,ox,oy,k,c,l=0,r=0)=>{for(let i=0;i<k.length-1;i++){const [y0,a0,b0]=k[i],[y1,a1,b1]=k[i+1];for(let y=y0;y<y1;y++){const t=(y-y0)/(y1-y0),a=Math.round(a0+(a1-a0)*t)+l,b=Math.round(b0+(b1-b0)*t)+r;if(b>a)P(ox+a,oy+y,b-a,1,c)}}};
/* The other women's hair is drawn by rule from a cut (owner 2026-12-23: "the female character cards is edited aswell as their design in voxel"), in the same letters.
   p the parting, columns right of the middle as on the card · b the row it opens on · c half the width of the face it leaves free · e, e2 the last row on the left and on
   the right · k the last row behind · w half the width at the ends · v waves · g the front edge at the side · cut: even ends, sm: one smooth shell · f the fringe, locks as [column, last row,
   half width] · tw(x, y, view) where the second colour is (u U y) · on(x, y, view) a letter laid over it: a band, leaves. Views: 0 front, 1 side, 2 back */
const LADY_CUT={
 fall:{p:1,b:4,e:31,w:13,v:.6,on:(x,y,i)=>i===0?{'-11,8':'e','-12,9':'E','-11,9':'e','10,12':'e','11,12':'E','11,13':'e','-12,19':'e','-11,20':'E','10,22':'e','11,23':'e','-6,4':'e','-5,4':'E','6,4':'e','7,5':'E','0,2':'e','1,2':'E'}[x+','+y]:(x*7+y*13)%61===0&&y>4?'e':(x*7+y*13)%61===7&&y>4?'E':0},
 tail:{over:1,p:0,b:5,e:23,w:11,f:[[-5,5,3],[0,5,3],[5,5,3]],on:(x,y,i)=>y>3&&y<7&&x>=(i===1?-14:-13)&&x<(i===1?11:13)?y===5&&(x+30)%4===0?'o':y===4?'A':'a':0},
 bun:{p:1,b:3,c:9.4,e:19,w:11,k:20,cut:1},
 straight:{p:3,b:3,e:31,w:12.6},
 float:{p:0,b:4,e:20,w:13,v:.5,k:21},
 waves:{p:-3,b:5,e:31,w:14,v:1.3},
 ghost:{p:0,b:4,e:31,w:11.6,c:8.6},
 streak:{p:0,b:5,c:8.6,e:31,w:12,tw:(x,y,i)=>{const e=i?99:8.6*Math.pow(Math.min(1,Math.max(0,y-4)/7),.62);return x<-1.6-e&&x>=-5.6-e}},
 aside:{p:5,b:4,e:31,e2:20,w:13},
 star:{p:2,b:4,e:20,w:12},
 twist:{p:2,b:4,e:21,w:12,v:.6,tw:(x,y,i)=>y>17+(x*5+90)%3},
 bob:{p:3,b:4,e:21,w:13.4,cut:1,f:[[-6,6,2.6],[-2,7,2.4],[2,6,2.4],[6,6,2.4]],
  // the goggles pushed up on her hair (in 3D they are blocks: bob3)
  on:(x,y,i)=>{if(i===0)for(const m of [-5,4]){const d=Math.hypot(x+.5-m,y-.5);if(d<2.6)return d<1.6&&x<m-.4&&y<1?'E':'e';if(d<3.7)return'G'}return y>0&&y<3?i===0&&Math.abs(x+.5)<2?'G':i===1&&x>7?'G':'a':0}},
 bob3:{p:3,b:4,e:21,w:13.4,cut:1,f:[[-6,6,2.6],[-2,7,2.4],[2,6,2.4],[6,6,2.4]]},
 tails:{p:0,b:4,e:13,k:20,w:13,tw:x=>x>=0},
 crop:{p:2,b:4,e:23,w:13,cut:1},
 shell:{sm:1,cut:1,p:0,b:5,c:9.4,e:15,k:20,w:11.6,f:[[0,7,3]]},
 weed:{p:0,b:4,e:31,w:13.6,v:1.2,tw:(x,y,i)=>i===0?y>5&&Math.abs(x+.5)>8&&Math.abs(x+.5)<10.6:i===2?y>4&&(x===-8||x===-7||x===5||x===6):y>7&&(x===-3||x===-2)},
 flame:{p:2,b:4,e:19,w:13.4,k:19,f:[[-4,7,2.6],[0,6,2],[5,7,2.4]],tw:(x,y,i)=>y>12+(x*5+90)%4||i===0&&y>5&&Math.abs(x)<8}
};
function hairPics(o){const U=o.u||2,X=16,W=32,{p=0,b=4,c=9,v=0,g=2,w:wd=13,sm=0,n:sl=0}=o,E=[o.e,o.e2===undefined?o.e:o.e2],N=Math.max(...E),K=o.k===undefined?N:o.k,M=Math.max(N,K),cl=k=>k<0?0:k>1?1:k,fm=o.f?Math.max(...o.f.map(q=>q[1]))-1:b,
  dome=y=>(y<-1?y<-2?-9:4:y<0?7:y<1?9.6:y<2?10.8:y<3?11.8:y<5?12.4:13)-sl,wave=(y,s)=>v?Math.sin(y*.6+s)*v*cl((y-8)/5):0,half=(y,e)=>dome(y)+(y>12?(wd-13)*cl((y-12)/Math.max(1,e-12)):0),pic=()=>Array.from({length:M+U+1},()=>Array(W).fill('.')),put=(G,x,y,q)=>{const r=G[y+U];if(r&&x+X>=0&&x+X<W)r[x+X]=q},
  // a row of hair from column a to z in m locks: a dark line where one ends, a light band across them, and tips that end on rows of their own
  comb=(G,y,a,z,m,e,s)=>{if(sm)m=1;a=Math.round(a);z=Math.round(z);const w=z-a,end=j=>o.cut?e:e-(j*7+s)%4;if(w<1||y>e)return;
    for(let x=a;x<z;x++){const j=Math.min(m-1,Math.floor((x-a+.5)/w*m)),q=y+x*x*.03;if(y<=end(j)||y<15)put(G,x,y,q>1.7&&q<4.3&&j%3!==1||e>24&&y>15+j%2&&y<19&&j%2===0?'H':'h')}
    for(let j=1;j<m;j++){const n=j%4?j%2?1:2:4;if(w/m*n>=2&&(y<=end(j)||y<15))put(G,a+Math.round(w*j/m),y,'x')}},
  fr=y=>o.sb&&y>o.sb?-5-(y-o.sb)*.5:y<-1?y<-2?-99:2:y<0?5:y<1?8:y<2?9.4:y<=Math.max(b,fm)?10:Math.max(y>15?g-1:g,[8,6,4.4,3.4,2.6][y-Math.max(b,fm)-1]||0),bk=y=>-(y<-1?y<-2?-9:6:y<0?9:y<1?11:y<2?12:y<3?13:14)+sl*.7-(y>12?(wd-13)*cl((y-12)/Math.max(1,M-12)):0)+wave(y,1),F=pic(),S=pic(),B=pic();
  for(let y=-U;y<=M;y++){const t=Math.pow(cl((y-b+1)/7),.62),c1=c-(y>21?Math.min(2,(y-21)*.4):0),i=y<b?p:p-(p+c1)*t,r=y<b?p:p+(c1-p)*t;
    comb(F,y,-half(y,E[0])+wave(y,0),i,4,E[0],1);comb(F,y,r,half(y,E[1])+wave(y,2),4,E[1],2);if(y>-1&&y<b)put(F,p,y,'x');if(y>b+2){if(y<=E[0]-3)put(F,Math.round(i)-1,y,'x');if(y<=E[1]-3)put(F,Math.round(r),y,'x')}
    comb(S,y,bk(y),fr(y),7,M,3);if(y>b+6&&y<M-2)put(S,Math.round(fr(y))-1,y,'x');comb(B,y,-half(y,K)+wave(y,0),half(y,K)+wave(y,2),9,K,5)}
  for(const [x,l,w] of o.f||[])for(let y=b-3;y<=l;y++){const q=w*(1-Math.pow(cl((y-b+3)/(l-b+4)),1.6)),a=Math.round(x-q);for(let k=a;k<x+q;k++)put(F,k,y,k===a?'x':y<b?'H':'h')}
  // locks that stand up: [x, how high, half its width, how far its tip leans]; q.ts: the same from the side
  const up=(G,l,m)=>{for(const [x,t,w,d=0] of l||[])for(let y=-t;y<3;y++){const k=(y+t)/(t+3),q=w*Math.min(1,.16+k*1.1),c=m*(x+d*(1-k)*(1-k)),a=Math.round(c-q),z=Math.round(c+q);for(let j=a;j<z;j++)put(G,j,y,j===z-1?'x':j===a+(z-a>3?1:0)&&k>.15&&k<.8?'H':'h')}};
  up(F,o.tu,1);up(B,o.tu,-1);up(S,o.ts||o.tu,1);
  [F,S,B].forEach((G,i)=>G.forEach((r,j)=>{for(let q=0;q<W;q++){if(o.tw&&r[q]!=='.'&&o.tw(q-X,j-U,i))r[q]={h:'u',H:'U',x:'y'}[r[q]]||r[q];const l=o.on&&(o.over||r[q]!=='.')&&o.on(q-X,j-U,i);if(l)r[q]=l}}));
  return[F,S,B].map(G=>[X,U,G.map(r=>r.join(''))])}
const ladyHair=sp=>LADY_HAIR[sp.helm||sp.hair]||(LADY_HAIR[sp.helm||sp.hair]=sp.helm?helmPics(sp.helm):hairPics(LADY_CUT[sp.hair]||MAN_CUT[sp.hair]||LADY_CUT.straight));
/* Her own face on the same skull: mo the mouth, bw the brows, fc what is added (glasses, old, mask, stars, freckles, paint). Each [front, side], in [row, column, letters] */
const LADY_MO={talk:[[[13,8,'mMMm'],[14,7,'MWWWWM'],[15,7,'MKKKKM'],[16,8,'llll']],[[13,13,'MM'],[14,12,'MWW'],[15,12,'MKK'],[16,13,'ll']]],smile:[[[13,7,'m    m'],[14,8,'MMMM'],[15,8,'llll']],[[13,12,'m'],[14,13,'MM'],[15,13,'lm']]],small:[[[14,9,'MM'],[15,9,'ll']],[[14,13,'MM'],[15,13,'ls']]],smirk:[[[13,12,'m'],[14,7,'mMMMM'],[15,8,'llll']],[[13,12,'m'],[14,13,'MM'],[15,13,'lm']]],
  grin:[[[13,6,'M      M'],[14,6,'MWWWWWWM'],[15,7,'MWWWWM'],[16,8,'MMMM']],[[13,11,'M'],[14,11,'MWWM'],[15,12,'MWM'],[16,11,'MM']]],fang:[[[14,7,'mMMMMm'],[15,8,'W  W']],[[14,12,'MMM'],[15,13,'W']]]},
 LADY_BW={kind:[[[3,5,'BBB'],[3,12,'BBB'],[4,2,'BBB'],[4,15,'BBB']],[[3,10,'BBB'],[4,8,'BB']]],sharp:[[[3,2,'BBB'],[3,15,'BBB'],[4,5,'BBBB'],[4,11,'BBBB']],[[3,8,'BBB'],[4,11,'BBB']]],level:[[[4,2,'BBBBBB'],[4,12,'BBBBBB']],[[4,8,'BBBBBB']]]},
 LADY_FC={glasses:[[[12,2,'GGGGGG'],[12,12,'GGGGGG'],[8,9,'GG'],...[7,8,9,10,11].flatMap(y=>[[y,1,'G'],[y,8,'G'],[y,11,'G'],[y,18,'G']])],[[8,1,'GGGGGGG'],[12,8,'GGGGG'],[9,7,'G'],[10,7,'G'],[11,7,'G']]],
  mask:[[[12,0,'qQQQQQQQQQQQQQQQQQQq'],...[13,14,15,16,17,18].map(y=>[y,0,'qqqqqqqqqqqqqqqqqqqq']),[13,4,'KK'],[14,6,'KK'],[13,14,'KK'],[14,12,'KK'],[15,8,'QQQQ']],[[12,3,'QQQQQQQQQQQQQQ'],...[13,14,15,16,17,18].map(y=>[y,2,'qqqqqqqqqqqqqqq']),[14,8,'KK'],[15,10,'KK']]],
  stars:[[[1,9,'t'],[2,15,'t'],[4,10,'t'],[13,3,'t'],[12,5,'t'],[12,15,'t'],[13,17,'t'],[16,6,'t']],[[1,8,'t'],[3,6,'t'],[12,7,'t'],[13,10,'t'],[14,6,'t'],[15,9,'t']]],
  freckles:[[[12,4,'n'],[13,2,'n'],[13,5,'n'],[12,15,'n'],[13,14,'n'],[13,17,'n']],[[12,9,'n'],[13,8,'n'],[13,11,'n']]],
  paint:[[[1,4,'K'],[2,3,'KKK'],[1,15,'K'],[2,14,'KKK'],[12,3,'KKK'],[13,3,'KKK'],[14,4,'K'],[12,14,'KKK'],[13,14,'KKK'],[14,15,'K']],[[1,10,'K'],[2,9,'KKK'],[12,9,'KKK'],[13,9,'KK'],[14,9,'K']]],
  old:[[[13,4,'S'],[14,5,'S'],[13,15,'S'],[14,14,'S'],[1,6,'SSSSSSSS'],[12,3,'SS'],[12,15,'SS']],[[13,9,'S'],[14,10,'S']]]};
const LADY_FCS=new Map();
function ladyFace(sp,i){const man=sp.fig===2,key=[man?'m':'',i,sp.mo,sp.bw,sp.fc].join();let r=LADY_FCS.get(key);if(r)return r;const BW=(man?MAN_BW:LADY_BW)[sp.bw],MO=(man?MAN_MO:LADY_MO)[sp.mo],FC=man?MAN_FC:LADY_FC,G=(man?MAN_FACE:LADY_FACE)[i].map(q=>q.split('')),put=l=>l.forEach(([y,x,t])=>{for(let k=0;k<t.length;k++)if(t[k]!==' '&&G[y][x+k]!=='.')G[y][x+k]=t[k]}),wipe=(y0,y1,x0,x1)=>{for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++)if(G[y][x]!=='.')G[y][x]='s'};
  if(BW){wipe(3,4,1,i?14:18);put(BW[i])}if(MO){if(i)wipe(14,15,11,15);else wipe(14,15,7,12);put(MO[i])}for(const f of (sp.fc||'').split(' '))if(FC[f]){if(typeof FC[f]==='function')FC[f](G,i,put);else put(FC[f][i])}
  r=G.map(q=>q.join(''));LADY_FCS.set(key,r);return r}
/* the two edges of a shape (rows as in slab) at row y */
const edges=(k,y)=>{for(let i=0;i<k.length-1;i++)if(y>=k[i][0]&&y<k[i+1][0]){const t=(y-k[i][0])/(k[i+1][0]-k[i][0]);return[Math.round(k[i][1]+(k[i+1][1]-k[i][1])*t),Math.round(k[i][2]+(k[i+1][2]-k[i][2])*t)]}return null};
/* a hood that is up, with her face and hair in its opening */
const HOOD_UP={out:[[-6,-4,4],[-5,-8,8],[-4,-10,10],[-2,-13,13],[1,-15,15],[6,-16,16],[18,-16,16],[24,-14,14],[28,-12,12]],open:[[0,-6,6],[2,-9,9],[5,-11,11],[10,-12,12],[18,-12,12],[24,-10,10],[28,-7,7]],side:[[-6,-9,-1],[-5,-12,4],[-4,-14,7],[-2,-16,9],[1,-17,10],[4,-18,9],[8,-18,6],[14,-17,4],[20,-15,3],[28,-12,3]]};
/* one lock of hair along a line of points [x, y, width]; sw: how far its end has swung, two: from which part of it the second colour begins */
function ladyLock(P,pl,x0,y0,pts,fl,sw,two=9){let N=0;const S=pts.slice(1).map((q,i)=>{const n=Math.max(1,Math.round(Math.hypot(q[0]-pts[i][0],q[1]-pts[i][1])));N+=n;return n});let at=0;
  S.forEach((n,i)=>{const a=pts[i],b=pts[i+1],flat=Math.abs(b[0]-a[0])>Math.abs(b[1]-a[1]);for(let k=0;k<n;k++,at++){const t=k/n,u=at/N,x=x0+(fl?-1:1)*(a[0]+(b[0]-a[0])*t)+sw*u*u,y=y0+a[1]+(b[1]-a[1])*t,w=Math.max(1,Math.round(a[2]+(b[2]-a[2])*t)),c=u>two?['u','U','y']:['h','H','x'];
    for(let j=0;j<w;j++){const o=j-w/2,q=j===w-1&&w>2||w>4&&j===w>>1?2:j===(w>4?1:0)&&u>.18&&u<.5?1:0;if(flat)P(x,y+o,1,1,pl[c[q]]);else P(x+o,y,1,1,pl[c[q]])}}})}
const HOOD_BACK={front:[[-6,-5,5],[-5,-8,8],[-4,-10,10],[-3,-12,12],[-1,-14,14],[2,-16,16],[9,-16,16],[17,-15,15],[23,-13,13],[28,-10,10]],lining:[[-3,-8,8],[-2,-11,11],[0,-13,13],[3,-14,14],[10,-14,14],[17,-13,13],[23,-11,11],[27,-8,8]],
 side:[[-5,-9,-3],[-4,-12,-1],[-3,-14,-2],[-1,-16,-3],[2,-17,-5],[6,-18,-7],[12,-18,-8],[18,-17,-7],[22,-15,-5],[25,-13,0],[28,-11,4]],
 back:[[6,-5,5],[7,-9,9],[9,-12,12],[12,-14,14],[19,-14,14],[24,-13,13],[28,-11,11]],pouch:[[13,-6,6],[16,-5,5],[20,-3,3],[24,-1,1],[25,-1,1]]};
/* ---- The men's own drawing (docs/MALE_REDRAW_PLAN.md, Z-264). fig:2 in a record turns it on: a jaw with corners and a chin, heavy brows, narrower eyes, ears, and hair
   drawn from the scalp; helm: a whole helmet in its place. The same letters as the women's, and z stubble · d D f a beard, its light and shade · c C g metal, its light and
   shade · R T Y a trim, its light and shade ---- */
const MAN_FACE=[
 ['ssssssssssssssssssss','ssssssssssssssssssss','ssssssssssssssssssss','ssBBBBssssssssBBBBss','sssBBBBBBssBBBBBBsss','ssSSSSSSssssSSSSSSss','ssKKKKKKssssKKKKKKss','sSKWwpjWSssSWwpjWKSs','ssSviIivSssSviIivSss','sssSkkkSSssSSkkkSsss','ssssssssSLLSssssssss','sssssssnsLLsnsssssss','SssssssSnssnSssssssS','SSsssssssSSsssssssSS','.SSssssmMMMMmssssSS.','.SSsssssllllsssssSS.','..SSssssSSSSssssSS..','...SSSsssLLsssSSS...','.....SSSsSSsSSS.....'],
 ['ssssssssssssss...','ssssssssssssss...','sssssssssssssss..','sssssssssBBBsss..','ssssssssssBBBBs..','sssssssssSSSSS...','sssssssssKKKKK...','ssssssssKWwpjS...','sssssssssvipiSs..','sssssssssSkkkss..','sssssssssssssLss.','ssssssssssssssLs.','sssssssssssSSnn..','sssssssssssssss..','.ssssssssssSmMM..','..Sssssssssssll..','...SSsssssssSS...','.....SSSssssLs...','........SSSSss...']];
const MAN_BW={level:[[[3,2,'BBBBBB'],[4,2,'BBBBBB'],[3,12,'BBBBBB'],[4,12,'BBBBBB']],[[3,9,'BBBBB'],[4,9,'BBBBB']]],angry:[[[2,1,'BBB'],[3,2,'BBBBB'],[4,5,'BBBB'],[2,16,'BBB'],[3,13,'BBBBB'],[4,11,'BBBB']],[[2,8,'BBB'],[3,9,'BBBB'],[4,11,'BBB']]],raised:[[[2,3,'BBBB'],[3,2,'BBBBBBB'],[2,13,'BBBB'],[3,11,'BBBBBBB']],[[2,9,'BBB'],[3,8,'BBBBBB']]]},
 MAN_MO={talk:[[[13,7,'mMMMMm'],[14,7,'MWWWWM'],[15,7,'MKKKKM'],[16,8,'llll']],[[13,11,'mMM'],[14,11,'MWW'],[15,11,'MKK'],[16,13,'l']]],smirk:[[[13,12,'m'],[14,7,'mMMMMm'],[15,8,'lll']],[[13,11,'m'],[14,11,'mMM'],[15,13,'l']]],grin:[[[12,5,'S        S'],[13,6,'M      M'],[14,6,'MWWWWWWM'],[15,7,'MMMMMM']],[[13,10,'M'],[14,10,'MWWM'],[15,11,'MMM']]],
  evil:[[[11,3,'S            S'],[12,4,'M          M'],[13,4,'MWWWWWWWWWWM'],[14,4,'MWKWWKKWWKWM'],[15,5,'MWWWWWWWWM'],[16,6,'MMMMMMMM']],[[12,8,'M'],[13,8,'MWWWWW'],[14,9,'MWKWWK'],[15,10,'MWWW'],[16,10,'MMM']]],
  fang:[[[14,6,'mMMMMMMm'],[15,7,'W    W']],[[14,10,'mMMM'],[15,12,'W']]],frown:[[[14,7,'MMMMMM'],[15,6,'M      M']],[[14,11,'MMM'],[15,10,'M']]]};
/* what is laid over a face, or stands in its place: [front, side] as in LADY_FC, or a function that writes the rows G (i 0 front, 1 side) */
const overFace=(G,f)=>{for(let y=0;y<G.length;y++)for(let x=0;x<G[y].length;x++)if(G[y][x]!=='.'){const l=f(x,y,G[y][x]);if(l)G[y][x]=l}},gog=(x)=>[[4,x+1,'gggggg'],[5,x,'gcIIIIcg'],[6,x,'gIwwIIig'],[7,x,'gIwIIiig'],[8,x,'gIIIiijg'],[9,x,'gciiijcg'],[10,x+1,'gggggg']];
const MAN_FC={stubble:(G,i)=>overFace(G,(x,y,l)=>'sSL'.includes(l)&&y>10+(i?Math.abs(x-9)*.2:(10-Math.abs(x-9.5))*.28)&&((x+y)%2===0||y>15&&(x*3+y)%5<3)?'z':0),
  beard:(G,i)=>overFace(G,(x,y,l)=>{const a=i?14-x:Math.abs(x-9.5);if('mMl'.includes(l)&&y>13&&y<16)return y===14?'M':'f';if(!(y>15||y>9&&a>(i?7:7)-(y-10)*.5||(y===12||y===13)&&a<(i?4.5:3.8)&&a>.6||y>13))return 0;if(i&&x<3)return 0;return(x+y*2)%5===0?'D':y>17||(x*3+y)%4===0?'f':'d'}),
  goggles:[[[6,0,'a'],[7,0,'a'],[6,19,'a'],[7,19,'a'],[6,9,'gg'],[7,9,'gg'],...gog(1),...gog(11)],[[6,0,'aaaaaaaaaa'],[7,0,'aaaaaaaaaa'],[4,10,'ggg'],...[5,6,7,8,9].map(y=>[y,9,'gcIIg']),[10,10,'ggg'],[6,11,'w']]],
  visor:[[[4,0,'gggggggggggggggggggg'],[5,0,'gCCCCCCCCCCCCCCCCCCg'],[6,0,'gIwwwwwIIIIIIIIIIIig'],[7,0,'gIIIIIIIIIIIIIIIIiig'],[8,0,'gcccccccccccccccccgg'],[9,1,'gggggg      gggggg']],[[4,3,'ggggggggggg'],[5,3,'gCCCCCCCCCC'],[6,3,'gccgIIwwIII'],[7,3,'gccgIIIIIII'],[8,3,'gcccccccccc'],[9,3,'ggggggggggg'],[10,3,'gRRg']]],
  domino:(G,i,put)=>{put(i?[[4,5,'qqqqqqqqqq'],[5,3,'qqqqqqqqqqqq'],[6,1,'qqqqqqqqqqqqq'],[7,1,'qqqqqqqqqqqqq'],[8,3,'qqqqqqqqqqqq'],[9,6,'qqqqqqqq'],[6,10,'WWW'],[7,10,'wWW'],[8,11,'v']]:[[4,1,'qqqqqqqqqqqqqqqqqq'],...[5,6,7,8].map(y=>[y,0,'qqqqqqqqqqqqqqqqqqqq']),[9,1,'qqqqqqqq  qqqqqqqq'],[6,3,'WWWWW'],[7,3,'vwwWW'],[8,5,'vv'],[6,12,'WWWWW'],[7,12,'WWwwv'],[8,13,'vv']]);overFace(G,(x,y)=>y>11?y===12?'Q':(x+y*3)%11===0?'Q':'e':0)},
  void:(G,i,put)=>{overFace(G,(x,y)=>{const h=(x*73+y*179+x*y*31)%97;return h<4&&y>1?h<2?'w':'t':'q'});put(i?[[6,10,'III'],[7,9,'IwwI'],[8,10,'III']]:[[6,4,'III'],[7,3,'IwwI'],[8,4,'II'],[6,13,'III'],[7,13,'IwwI'],[8,14,'II']])},
  reaper:(G,i,put)=>{overFace(G,(x,y)=>y<10?y>8?'g':'q':(i?x%3===2:Math.abs(x-9.5)%3<1)?'K':y>16?'g':x<(i?8:7)?'C':'c');put(i?[[5,9,'II'],[6,10,'IwI'],[7,11,'II'],[9,5,'CCCCCCCCC']]:[[5,3,'II'],[6,3,'IwII'],[7,4,'IIII'],[8,6,'II'],[5,15,'II'],[6,13,'IIwI'],[7,12,'IIII'],[8,12,'II'],[9,3,'CCCCCgggCCCCCC']])},
  cyber:(G,i,put)=>{overFace(G,()=>'q');put(i?[[3,9,'I'],[4,10,'II'],[5,11,'I'],[6,11,'I'],[7,6,'II'],[7,9,'www'],[8,11,'I'],[9,11,'I'],[10,8,'I'],[11,9,'I'],[12,10,'II']]:[[2,7,'II  II'],[3,6,'I'],[3,8,'I  I'],[3,13,'I'],[4,5,'I'],[4,8,'I  I'],[4,14,'I'],[5,8,'I  I'],[6,2,'I'],[6,8,'I  I'],[6,17,'I'],[7,2,'I'],[7,4,'www'],[7,8,'I  I'],[7,13,'www'],[7,17,'I'],[8,3,'I'],[8,8,'I  I'],[8,16,'I'],[9,4,'I'],[9,15,'I'],[11,4,'I'],[11,15,'I'],[12,5,'I'],[12,14,'I'],[13,6,'II'],[13,12,'II'],[15,8,'I'],[15,11,'I']])},
  skull:(G,i,put)=>{overFace(G,(x,y,l)=>y>13&&(i?x<9:Math.abs(x-9.5)>6.6-(y-13)*.2)?'.':'BKWwvpjiIkmMlnL'.includes(l)||l==='S'?'s':0);put(i?[[4,9,'KKKK'],[5,8,'KKKKKK'],[6,8,'KKKIKK'],[7,8,'KKIwKK'],[8,8,'KKKIKK'],[9,9,'KKKK'],[10,13,'K'],[11,13,'K'],[12,7,'SSSSS'],[13,9,'SSSSS'],...[14,15,16].map(y=>[y,9,'KWWKW']),[17,10,'W KW'],[18,10,'S  S'],[1,11,'R'],[2,12,'R']]:[[4,3,'KKKK'],[4,13,'KKKK'],...[5,6,7,8].flatMap(y=>[[y,2,'KKKKKK'],[y,12,'KKKKKK']]),[9,3,'KKKK'],[9,13,'KKKK'],[6,4,'II'],[7,4,'wII'],[8,4,'II'],[6,14,'II'],[7,13,'IIw'],[8,14,'II'],[9,9,'KK'],[10,8,'KKKK'],[11,8,'KSSK'],[12,3,'SSS'],[12,14,'SSS'],[13,5,'SSSSSSSSSS'],...[14,15].map(y=>[y,4,'KWWKWWKWWKWW']),[16,4,'KWWKWWKWWKWW'],[17,5,'WWKWW WWKWW'],[18,7,'W  W W'],[0,10,'R'],[1,9,'R'],[1,11,'R'],[2,10,'R'],[3,9,'RR'],[3,12,'R'],[4,10,'R']])},
  robot:(G,i,put)=>{overFace(G,(x,y,l)=>'BKWwvpjiIkmMlnL'.includes(l)?'s':(x*5+y*7)%23===0?'R':0);put(i?[[2,0,'gggggggggggggg'],[4,8,'SSSSSS'],[5,8,'gggggg'],[6,9,'gIIIg'],[7,9,'gIwIg'],[8,9,'gIIIg'],[9,9,'ggggg'],[11,2,'gg'],[12,2,'gCg'],[13,2,'ggg'],...[13,16].map(y=>[y,8,'gggggg']),...[14,15].map(y=>[y,8,'gWgWgW'])]:[[0,9,'gg'],[1,9,'gg'],[2,0,'gggggggggggggggggggg'],[4,2,'SSSSSSSSSSSSSSSSS'],[5,2,'gggggg'],[6,2,'gIIIIg'],[7,2,'gIwwIg'],[8,2,'gIIIIg'],[9,2,'gggggg'],[6,13,'ggggg'],[7,13,'gIIIg'],[8,13,'ggggg'],[10,9,'gg'],[11,8,'gggg'],[13,5,'gggggggggg'],[14,5,'gWWgWWgWWg'],[15,5,'gWWgWWgWWg'],[16,5,'gggggggggg'],[12,1,'C'],[12,18,'C'],[3,3,'C'],[3,16,'C']])}};
/* the men's hair, as LADY_CUT; n: how much closer to the head, sb: the last row before the ear, tu and ts: locks that stand up (front, side), u: rows above the head */
const MAN_CUT={
 short:{n:1,p:3,b:3,c:9.7,e:8,k:15,w:11.6,cut:1,sb:9,g:1},
 slick:{n:.8,u:4,p:-3,b:3,c:9.7,e:8,k:16,w:11.8,cut:1,sb:9,g:1,tu:[[-5,3,4,2],[1,3.4,5,2],[6,2.4,4,1]],ts:[[-7,1,4,-2],[0,3,5,-2],[6,3.4,4,-1]]},
 quiff:{n:.8,u:6,p:4,b:3,c:9.7,e:8,k:16,w:11.8,cut:1,sb:9,g:1,tu:[[-6,4,3.4,3],[-1,5.4,4,3],[4,5,3.6,2],[8,3,2.6,1]],ts:[[-8,1.4,4,-2],[-2,3.4,4.4,-3],[4,5,4,-2],[8,5.2,2.6,0]]},
 widow:{n:.9,u:3,p:0,b:1,c:9.7,e:9,k:17,w:11.8,cut:1,sb:10,g:1,f:[[0,5,3.4]],tu:[[-4,2.4,4,1],[4,2.4,4,-1]],ts:[[-5,1,6,-3],[4,2.2,5,-2]]},
 shag:{n:0,u:5,p:-2,b:4,c:9.2,e:15,k:21,w:13,sb:18,g:1,f:[[-6,8,2.4],[-2,7,2.6],[3,8,2.4],[7,7,2]],tu:[[-8,3,3,-2],[-3,4.4,3.4,1],[2,4,3.4,3],[7,3.4,3,3]],ts:[[-9,2.4,3.4,-3],[-3,4,4,-3],[4,4,3.4,-2]]},
 mane:{n:-.4,u:4,p:2,b:4,c:9.2,e:25,k:28,w:14.6,v:.9,tu:[[-7,2.6,3,-1],[-2,3.4,4,1],[4,3,4,2]],ts:[[-8,2,4,-3],[0,3.4,5,-3]]},
 wild:{n:0,u:8,p:0,b:3,c:9.7,e:10,k:17,w:14.4,sb:11,g:1,tu:[[-12,3,2.6,-3],[-8,6,2.6,-3],[-3.4,7.6,2.8,-1],[1.6,8,2.6,1],[6,6.8,2.6,2],[10.4,4,2.6,3]],ts:[[-12,3,2.8,-4],[-8,5.6,3,-4],[-3,7,3,-4],[2,8,3,-3],[6.6,7,2.4,-1]]},
 bald:{n:14,e:-9,k:-9,b:-9}};
/* a helmet from the front, the side and behind, in the same letters: its outline, then what is cut into it and laid on it. K is a hole, R T Y the trim (both stand in and out in 3D) */
const HELM_OUT={f:[[-4,-4,4],[-3,-8,8],[-2,-10,10],[0,-11,11],[3,-12,12],[17,-12,12],[21,-10,10],[24,-7,7],[27,-7,7]],s:[[-4,-8,2],[-3,-11,6],[-2,-12,8],[0,-14,10],[3,-15,11],[15,-15,11],[18,-13,11],[21,-8,11],[24,-3,10],[27,-3,10]],
  cowl:[[-2,-6,6],[-1,-9,9],[0,-10,10],[2,-11,11],[4,-12,12],[16,-12,12],[21,-11,11],[27,-11,11]],cowls:[[-2,-9,3],[-1,-12,6],[0,-13,8],[3,-14,9],[16,-14,9],[21,-12,9],[27,-11,8]]};
const HELM={
 // a great helm: a slit that rises to the sides and a gap down the middle, a crest and trim in gold
 knight:(x,y,i,t)=>{const a=i===2?99:i?9.5-x:Math.abs(x+.5),h=(p,q)=>q>=9-Math.max(0,p-2)*.22&&q<12-Math.max(0,p-2)*.1&&p<(i?8:9.6)||p<(i?1.9:1.6)&&q>=9&&q<21;if(h(a,y))return t(a,y,h);if(h(a-1,y)||h(a+1,y)||h(a,y-1)||h(a,y+1))return y<10?'T':'R';if((i?Math.abs(x)<99&&y<-2:a<1.6||i===2&&Math.abs(x+.5)<1.6)&&y<(i===2?12:8))return x<0||i?'T':'R';if(y>24)return y>25?'Y':'R';if(i!==2&&Math.abs(y-13.5-(i?a*.5:a*.0))<.6&&a>(i?3:3.4)&&a<(i?99:99))return'g';return i!==2&&y===18&&(Math.round(a*2)===13||Math.round(a*2)===19)?'C':0},
 // the demon's: a ridge like a spine, a face plate edged with fire
 demon:(x,y,i,t)=>{const a=i===2?99:i?9.5-x:Math.abs(x+.5),h=(p,q)=>q>=9+Math.max(0,3-p)*.4&&q<12&&p<(i?6.6:7.6)&&p>1||p<(i?1.8:1.6)&&q>=10&&q<22;if(h(a,y))return t(a,y,h);if(h(a-1,y)||h(a+1,y)||h(a,y-1)||h(a,y+1))return y<10?'T':'R';const r=i?0:Math.abs(x+.5);if((i?y<-3:r<1.2)&&y<8)return'T';if(!i&&y<7&&y===Math.round(6-r*.55))return'R';if(y<6&&(i?(x+20)%6===0:Math.round(r)===5||Math.round(r)===9))return'g';return y>25?'R':0},
 // the smith's: heavy and black, cracked by the heat inside
 forger:(x,y,i,t)=>{const a=i===2?99:i?9.5-x:Math.abs(x+.5),h=(p,q)=>q>=9&&q<12-Math.max(0,p-4)*.4&&p<(i?6:7.4)&&p>2.4||p<(i?1.7:1.4)&&q>=9&&q<22;if(h(a,y))return t(a,y,h);if(h(a-1,y)||h(a+1,y)||h(a,y-1)||h(a,y+1))return y<10||(x+y)%3===0?'T':'R';const z=i?x+5:x;if(y<8&&y>-4&&Math.abs(z+.5-((y+20)%4<2?1:-1)*.8)<.8)return'T';if(y>4&&y<9&&Math.abs(y-8+Math.abs(z+.5)*.5)<.6&&Math.abs(z)<7)return'R';if(y>12&&y<20&&Math.abs(y-13-(a-3)*.9)<.6&&a>3.4)return'R';return y>25?'Y':(x*11+y*7)%37===0?'C':0},
 // the falcon's: a blue dome with a red band, a visor of light that runs down to a point, a silver mouth guard
 falcon:(x,y,i)=>{const a=i===2?99:i?10-x:Math.abs(x+.5),v=13-a*.42,s=i===2?Math.abs(x+.5):a;if(i!==2&&a<(i?10:10.4)){if(y>=v-3&&y<v)return y<v-2?'w':'I';if(y>=v-5&&y<v-3)return'R';if(y>=v&&y<v+1.2)return'K';if(y>=v&&y>12&&a<(i?7:8.4)-(y-14)*.16)return a<1?'g':(y>16&&Math.round(a)%3===0)?'v':a<4?'W':'v'}
   if((i?0:Math.abs(x+.5)<2.2)&&y<8)return Math.abs(x+.5)<1?'W':'R';if(i===1&&x>-9&&x<-3&&y>8&&y<15)return x>-8&&x<-4&&y>9&&y<14?'I':'R';if(i!==1&&s>11&&y>8&&y<15)return'R';return y>24?'R':0},
 // the plague doctor's leather hood, with two round lenses; the beak is laid on it
 beak:(x,y,i)=>{const a=i===2?99:i?(9-x)*1.2:Math.abs(x+.5),d=Math.hypot(a-(i?4.5:5.6),y-10);if(d<2.7)return d<1.2&&y<10?'w':d<1.9?'I':'i';if(d<3.9)return'g';if(i!==2&&a<(i?3:4)&&y>11&&y<19)return a<1?'W':'v';if(i!==2&&y===20&&a>2)return'g';return(i?(x+20)%8===0:Math.abs(x+.5)===9.5)&&y>3?'g':0}};
const helmPics=k=>{const U=6,cw=k==='beak',mk=i=>{const G=[];for(let y=-U;y<27;y++){const e=edges(HELM_OUT[cw?i===1?'cowls':'cowl':i===1?'s':'f'],y);let r='';for(let x=-16;x<16;x++){if(!e||x<e[0]||x>=e[1]){r+='.';continue}const l=HELM[k](x,y,i,(a,q)=>q===10&&a>3.6&&a<6.4?'I':'K');r+=l||(x<e[0]+1||y<0&&Math.hypot(x+5,y+1)<3.4||Math.hypot(x+6,y-3)<2?'C':x>e[1]-3||y>21?'g':'c')}G.push(r)}return[16,U,G]};return[mk(0),mk(1),mk(2)]};
function manTone(sp){const s=sp.s,h=sp.h,be=sp.be||h,me=sp.me||'#5a5048',rc=sp.rc||'#c83a2a';return{S:mixHex(tint(s,.86),'#8a4a3a',sp.cold?.04:.2),L:tint(s,1.25),n:mixHex(s,'#6a3828',.5),B:tint(sp.bc||h,.7),m:mixHex(s,'#5a2a24',.5),M:mixHex(s,'#3a1616',.7),l:mixHex(s,'#b05a4e',.32),k:mixHex(s,'#4a2a22',.5),z:mixHex(s,h,.2),d:be,D:tint(be,1.3),f:tint(be,.7),c:me,C:tint(me,1.32),g:tint(me,.64),R:rc,T:tint(rc,1.35),Y:tint(rc,.64)}}
/* a man's head: the back of his skull and his neck, his ears, then the same face, hair and hood as above, or his helmet */
function manSkull(P,sp,dir,cx,hy,pal){const sd=dir===2,S=(k,q)=>slab(P,cx,hy,k,q);if(sp.helm)return;
 if(dir===1){S([[-1,-6,6],[0,-8,8],[1,-9,9],[3,-10,10],[15,-10,10],[18,-7,7],[21,-4,4],[25,-4,4]],sp.s);P(cx-10,hy+13,1,5,pal.S);P(cx-4,hy+19,8,1,pal.S);for(const s of [-12,10])P(cx+s,hy+11,2,5,pal.S)}
 else if(sd){S([[-1,-7,3],[0,-10,6],[1,-11,8],[4,-12,9],[14,-12,9],[17,-10,-3],[20,-7,-3],[21,-7,0],[26,-7,0]],sp.s);S([[17,-9,-6],[26,-7,-5]],pal.S)}
 else S([[-1,-6,6],[0,-8,8],[1,-9,9],[3,-10,10],[8,-10,10]],sp.s)}
/* two horns that curve up from the temples, and the falcon's wings */
function manHorns(P,sp,dir,cx,hy){const c=sp.hc,S=[[0,4,5],[2,2,5],[4,0,5],[5,-3,4],[6,-6,4],[5,-9,3],[4,-11,2],[4,-13,1]];for(const s of dir===2?[1]:[-1,1])S.forEach(([x,y,w],i)=>{const X=dir===2?cx-3-(i>4?i-4:0)-(w>>1):s<0?cx-11-x-w+1:cx+10+x,k=.62+i*.1;P(X,hy+y,w,3,tint(c,k));P(s<0?X+w-1:X,hy+y,1,3,tint(c,k*1.3))})}
function manWings(P,sp,dir,cx,hy){for(const s of dir===2?[1]:[-1,1])for(let k=0;k<5;k++){const h=17-k*2,y=hy+4-k*3,x=dir===2?cx-8-k*2:s<0?cx-14-k*2:cx+12+k*2;P(x,y,2,h-k,k%2?sp.hc:'#e8edf5');P(x,y,2,2,k%2?tint(sp.hc,1.35):'#ffffff');P(x,y+h-k-1,2,1,tint(sp.hc,.6))}}
function manEars(P,sp,dir,cx,hy,pal){if(sp.helm||sp.ears===0||sp.up)return;const c=sp.s,t=sp.ears==='long';if(dir===2){P(cx-5,hy+11,4,5,c);P(cx-4,hy+16,2,1,c);P(cx-4,hy+12,2,3,pal.S);P(cx-5,hy+10,3,1,pal.L);if(t){P(cx-6,hy+8,2,3,c);P(cx-7,hy+6,1,3,c)}}
 else if(dir===0)for(const s of [-1,1]){const x=s<0?cx-12:cx+10;P(x,hy+11,2,5,c);P(s<0?x+1:x,hy+12,1,3,pal.S);if(t){P(s<0?x-1:x+2,hy+9,1,4,c);P(s<0?x-2:x+3,hy+7,1,3,c)}}}
function ladyHead(g,P,E,sp,dir,cx,hy,blink){const pal=ladyPal(sp),hr=ladyHair(sp),c=sp.hc,sd=dir===2,fl=dir===0,ant=sp.hat==='antler',up=sp.up&&sp.hat==='hood',hood=!up&&(sp.hat==='hood'||ant),D=c&&tint(c,.5),L=c&&tint(c,1.2),K=c&&tint(c,.74),S=(k,q,l,r,y=0)=>slab(P,cx,hy+y,k,q,l,r);
 if(hood&&dir===0){S(HOOD_BACK.front,c);S(HOOD_BACK.lining,D);P(cx-9,hy-4,9,1,L);P(cx-15,hy+3,1,11,L);P(cx+14,hy+6,1,12,K)}
 const man=sp.fig===2;if(man)manSkull(P,sp,dir,cx,hy,pal);
 if(up&&fl)S(HOOD_UP.open,D,-1,1);if(fl&&!sp.helm&&hr[2][2].length>25)P(cx-9,hy+15,18,8,pal.x);
 if(dir===1&&!hood&&!man)P(cx-2,hy+18,4,7,pal.S);if(dir!==1&&!sp.helm){if(!man)P(cx-(sd?4:2),hy+20,4,6,pal.S);else if(!sd)P(cx-4,hy+20,8,6,pal.S);if(!man)P(cx-(sd?2:9),hy+3,sd?11:18,2,pal.s);letters(P,ladyFace(sp,sd?1:0),cx-(sd?4:10),hy+5,pal,fl);
  if(blink&&(!man||!sp.fc||!/goggles|visor|domino|void|reaper|cyber|skull|robot/.test(sp.fc))){const W=sd?[[4,5]]:[[-8,6],[2,6]];for(const [x,w] of W){if(man){P(cx+x,hy+11,w,3,sp.s);P(cx+x,hy+13,w,1,pal.K);continue}P(cx+x,hy+10,w,6,sp.s);P(cx+x,hy+14,w,1,pal.K);P(cx+x+1,hy+15,w-2,1,pal.K)}}}
 {const [l,u,rows]=hr[sd?1:dir?2:0];letters(P,rows,cx-l,hy-u,pal,fl)}
 if(man)manEars(P,sp,dir,cx,hy,pal);
 if(hood&&sd){S(HOOD_BACK.side,D,0,1);S(HOOD_BACK.side,L);S(HOOD_BACK.side,c,0,-1);P(cx-20,hy+5,3,5,c);P(cx-21,hy+7,2,4,K);P(cx-15,hy+3,1,17,K);P(cx-11,hy+8,1,13,K);P(cx-12,hy-3,6,1,L)}
 if(hood&&dir===1){S(HOOD_BACK.back,D,0,0,-1);S(HOOD_BACK.back,L);S(HOOD_BACK.back,c,0,0,1);S(HOOD_BACK.pouch,K);P(cx-4,hy+13,8,1,D);P(cx-10,hy+12,1,12,K);P(cx+9,hy+12,1,12,K);P(cx-1,hy+16,2,6,D)}
 if(up){const R=sp.rim||L;if(fl)for(let y=-6;y<28;y++){const o=edges(HOOD_UP.out,y),n=edges(HOOD_UP.open,y);if(!n){P(cx+o[0],hy+y,o[1]-o[0],1,c);continue}P(cx+o[0],hy+y,n[0]-o[0],1,c);P(cx+n[1],hy+y,o[1]-n[1],1,c);P(cx+n[0]-1,hy+y,1,1,R);P(cx+n[1],hy+y,1,1,R);if(y>6&&y<24){P(cx+o[0]+1,hy+y,1,1,K);P(cx+o[1]-2,hy+y,1,1,K)}}
  else if(sd){S(HOOD_UP.side,c);for(let y=-4;y<28;y++){const o=edges(HOOD_UP.side,y);P(cx+o[1]-1,hy+y,1,1,R);if(y>3&&y<24)P(cx+o[0]+4+(y>>3),hy+y,1,1,K)}P(cx-11,hy-4,9,1,L)}
  else{S(HOOD_UP.out,c);P(cx-9,hy-3,9,1,L);for(let y=2;y<26;y++){P(cx-9-(y>12?1:0),hy+y,1,1,K);P(cx+8+(y>12?1:0),hy+y,1,1,K)}P(cx-1,hy+4,2,18,K)}}
 if(ant){const seg=(x0,y0,x1,y1,w,q)=>{const n=Math.max(Math.abs(x1-x0),Math.abs(y1-y0));for(let i=0;i<=n;i++)P(x0+(x1-x0)*i/n,y0+(y1-y0)*i/n,w,w,q)},A='#7a5a44',A2='#9a785c';for(const s of sd?[1]:[-1,1]){const x=cx+(sd?1:s*9-1),y=hy+1,m=sd?-1:s;seg(x,y,x+m*4,y-5,2,A);seg(x+m*4,y-5,x+m*5,y-9,2,A2);seg(x+m*3,y-4,x+m*8,y-6,2,A);seg(x+m*8,y-6,x+m*9,y-8,1,A2);seg(x+m*2,y-3,x,y-7,1,A2)}}
 if(man){if(sp.hat==='hornhelm'||sp.hat==='horns')manHorns(P,sp,dir,cx,hy);else if(sp.hat==='falcon')manWings(P,sp,dir,cx,hy);else if(sp.hat&&sp.hat!=='hood'&&sp.hat!=='helm')drawHat(P,E,sp,dir,cx,hy,cx-12+(sd?1:0),24,23,hy+14,sd?[cx+5]:[cx-7,cx+4],false)}
 else if(sp.hat==='top'||sp.hat==='spikecrown'||sp.hat==='crown'||sp.hat==='jester')drawHat(P,E,sp,dir,cx,hy,cx-12+(sd?1:0),24,23,hy+14,sd?[cx+5]:[cx-7,cx+4],true)}
/* The braid: lobes that lie left and right in turn, a tie, and the loose end. sw: how far its end has swung */
function ladyBraid(P,sp,x,y,n,dx,sw){const pl=ladyPal(sp);let X=x;for(let i=0;i<=n;i++){const k=i/n,q=Math.round(x+dx*k+sw*k*k),Y=y+i*3;X=q;if(i<n){const o=i%2;P(q-2+o,Y,4,3,pl.h);P(q-2+o+(o?1:0),Y,2,1,pl.H);P(q-2+(o?1:3),Y+2,2,1,pl.x);P(q-2+(o?4:0),Y+1,1,1,pl.x)}}
 const Y=y+n*3,e=Math.round(sw*.4);P(X-1,Y,3,2,sp.tie||'#3f7a46');P(X-2+e,Y+2,4,2,pl.h);P(X-1+e,Y+4,3,1,pl.h);P(X-1+e,Y+2,1,2,pl.H);P(X+e,Y+5,1,1,pl.x)}
/* A woman's body and the way she moves: narrow steps, hips over the standing foot with the shoulders going the other way, arms close and bent at the elbow,
   up on her toes to strike. The frames and when they play are the same as everyone's (WALK_N, ATTACK_N): only the drawing is lighter. idle 2 and 3: a hand to the braid */
const MAN_W={front:[10,15,17,17,17,16,15,14,13,13,13,13,13,13],side:[7,10,11,12,12,11,11,10,10,9,9,10,10,10],lean:[0,0,0,0,0,0,0,0,0,0,0,0,0,0]};
const LADY_W={front:[7,12,13,13,12,12,11,10,9,9,10,11,12,12],side:[6,9,10,11,11,11,10,9,8,8,9,10,11,11],lean:[0,0,0,1,1,1,0,0,0,0,0,-1,-1,-1]};
/* lk in a record: her clothes and loose hair as data. v [width, colour, first row] what an open front shows · d [[x, y, w, h, colour, x at the side]] on the chest · bl, bk the
   belt and its buckle · k the skirt or coat below the waist {n rows, w wide at the hem, c, h the hem, e its front edges, o how far it stands open, f [width, colour] a strip
   down the front, r torn} · bh the boots' first row under the hip, sole · gh legs that fade out · sl [width, colour, edge] wide sleeves · cu a cuff · cl the cloak's lining,
   cr its torn hem, cs its clasp, nc no collar, mt only the collar and no cloak · u, us, ub what is behind her from the front, the side and on her back, each [x, y, w, h,
   colour] (h 0: round, w the radius) · bd a braid [x, y, links, how far out it drifts] · hf the colour of her other half (a jester's suit) · z in k: a pointed hem with bells ·
   tl a fish's tail instead of legs [skin, end, fin] · wg wings, a2 a second pair of arms, ab the striped body behind her · fn fins at her ears and on her head [colour, spines] · l loose locks of hair: F behind and f before her from the front, S and s from the side, b from behind, each [x, y, points, two]
   (see ladyLock; x as on the card) · o, os what lies over the neck, from the front and the side */
function ladyFrame(g,P,L,E,sp,dir,anim,f){const left=dir===3;if(left)dir=2;const K=sp.lk||0,man=sp.fig===2,BW=man?MAN_W:LADY_W,bg=K.big?2:0,sd=dir===2,away=sp.hol===undefined?-1:sp.hol,gone=away>=0&&away<3,bow=sp.w==='bow'&&!gone,Q=Math.PI/2,wv=gone?null:sp.wv||sp.w,ranged=RANGED_W.has(sp.w);
 let by=0,hb=0,lean=0,sway=0,turn=0,lDx=0,rDx=0,lUp=0,rUp=0,aF=sd?Q+.12:Q-.2,aB=sd?Q-.12:Q+.2,eF=sd?-.25:.3,eB=sd?-.25:-.3,tuck=false,atk=false,glint=false,blink=false,touch=false,sw=0,cs=0;
 if(anim==='walk'||anim==='run'){const run=anim==='run',ph=f/WALK_N*TAU,c=Math.cos(ph),u=Math.sin(ph),k=run?.8:.42;by=hb=Math.abs(u)>.5?(run?-2:-1):0;
  if(sd){const st=run?6.4:4.2,up=run?5:2;lean=run?3:0;lDx=st*c;rDx=-st*c;lUp=Math.round(Math.max(0,-u)*up);rUp=Math.round(Math.max(0,u)*up);aF=Q+k*c;aB=Q-k*c;eF=eB=run?-1:-.35;sw=run?-4+(u>0?1:0):-1-Math.round(u);cs=run?-6+(u>0?1:0):-2-Math.round(u)}
  else{const up=run?5:3;sway=man?0:Math.round(u*1.6);turn=man?0:-Math.round(u*.9);lUp=Math.round(Math.max(0,u)*up);rUp=Math.round(Math.max(0,-u)*up);lDx=lUp?1:0;rDx=rUp?-1:0;aF=Q-.16+.16*c;aB=Q+.16+.16*c;sw=-Math.round(u*1.7);cs=-Math.round(u*1.6)}}
 else if(anim==='idle'){by=f%2;touch=!man&&f>1&&dir===0&&away<1&&(!wv||wv==='bow');if(sd){lDx=1.6;rDx=-1.6}else if(!man){sway=1;lDx=-1}sw=touch?-1:0}
 else if(anim==='attack'){lean=[-1,0,1,2,0][f];by=hb=[0,-1,-1,0,0][f];lDx=[1,2,4,3,1][f];rDx=-lDx;atk=f>=1&&f<=3;eF=eB=0;sw=[1,1,-2,-2,0][f]*(sd?1:.5);cs=[1,1,-2,-3,-1][f]*(sd?1:.4);
  if(sp.w==='fist')aF=[2.8,2.6,-.05,.25,.9][f];else if(ranged||sp.w==='shield')aF=[.7,.5,-.05,.08,.4][f];else aF=[-2.6,-2.3,-.5,.75,1.1][f];aB=Q+.5;if(sp.w==='shield'&&sp.off){aB=[-2.6,-2.3,-.5,.75,1.1][f];aF=.15}}
 else if(anim==='pickup'){if(f<2){by=hb=8;aF=1.2;aB=1.9;lDx=2;rDx=-2}else{aF=-1.45;aB=Q;glint=true}}
 else if(anim==='hit'){lean=-3;aF=-.6;aB=-2.5;lDx=2;rDx=-2;blink=true;sw=3}
 else if(anim==='dodge'){by=hb=9;tuck=true;aF=.6;aB=.9;sw=-3}
 else if(anim==='ko'){aF=.4;aB=2.7;lDx=3;rDx=-3;blink=true}
 else if(anim==='guard'){aF=-.15;aB=-.25;by=hb=1;lDx=3;rDx=-3;eF=eB=0}
 else if(anim==='cast'){aF=-1.25;aB=-1.9;by=hb=f?-1:0;glint=!!f;eF=eB=0;sw=f?1:0}
 else if(anim==='charge'){by=hb=1;lean=-2;lDx=3;rDx=-3;eF=eB=0;if(sd){aF=2.3;aB=2.45}else if(dir===0){aF=2.25;aB=.9}else{aF=-2.25;aB=-.9}}
 else if(anim==='beam'){lean=2;by=hb=f?0:-1;lDx=3;rDx=-3;eF=eB=0;sw=cs=-2;if(sd){aF=-.05;aB=.08}else if(dir===0){aF=1.85;aB=1.3}else{aF=-1.85;aB=-1.3}}
 if(!sd&&anim!=='walk'&&anim!=='run'&&anim!=='idle'){lDx=-Math.abs(lDx)*.6;rDx=-lDx}
 if(away>0&&(anim==='idle'||anim==='walk'||anim==='run')){const q=stowArm(stowOf(sp.wv||sp.w),sd,away%2?1:2);aF=q[0];eF=q[1]}
 const bx=32+lean,ty=31+by,hip=44+hb,hy=8+by,sx=bx+turn,px=bx+sway,cp=sp.cp,bt=sp.f,H=hip-ty,mid=y=>sx+(px-sx)*Math.max(0,Math.min(1,(y-ty-3)/(H-3)));
 const W=sd?BW.side:BW.front,row=(y,c,l=0,r=0)=>{const k=Math.max(0,Math.min(13,Math.round((y-ty)/H*13))),w=W[k]+bg,x=Math.round(mid(y)-w/2+(sd?BW.lean[k]:0));P(x+l,y,w-l-r,1,c);return x};
 const bh=hip+(K.bh||4),leg=(x0,dx,up,far,o)=>{const x1=x0+dx,fy=57-up,k=far?.74:1,bt=o&&K.hf?sp.t:K.hf||sp.f,cl=o&&K.hf?K.hf:sp.b||sp.t,b=tint(bt,k);for(let y=hip+1;y<fy;y++){const t=(y-hip)/Math.max(1,fy-hip),x=x0+(x1-x0)*t,w=(y<hip+9?4:3)+(man?1:0)+(bg>>1);if(K.gh){const v=Math.max(1,Math.round(4*(1-t*t*.8)));P(x-v/2,y,v,1,tint(sp.b,(1+.4*t)*k));continue}P(x-w/2,y,w,1,y<bh?tint(cl,k):y===bh?tint(bt,1.3*k):b);if(K.kn&&y>hip+4&&y<hip+8&&dir!==1)P(x-(sd?0:1.5),y,3,1,tint(K.kn,(y===hip+5?1.2:y===hip+7?.75:1)*k))}if(K.gh)return;P(sd?x1-2:x1-2.5,fy,sd?6:5,3,b);P(sd?x1-2:x1-2.5,fy+2,sd?6:5,1,K.sole?tint(K.sole,k):tint(bt,.6*k))};
 const legs=()=>{if(K.tl)return tail();if(tuck){P(bx-6,hip,12,7,sp.b||sp.t);P(bx-7,hip+6,6,4,bt);P(bx+1,hip+6,6,4,bt);return}if(sd){leg(px-.5,rDx,rUp,1);leg(px+.5,lDx,lUp,0,1)}else{const o=man?3.8+bg*.5:3;leg(px-o,lDx,lUp,0,dir===0);leg(px+o,rDx,rUp,0,dir===1)}};
 /* the fish's tail: down from the hips, round along the ground and up to the fin */
 const tail=()=>{const [a,z,f]=K.tl,d=sd?-1:dir===0?1:-1,q=cs*.6,S=tuck?[[0,0,10],[d*4,5,9],[d*9,8,6],[d*12,5,4]]:sd?[[0,0,9],[0,6,9],[-3,10,8],[-9,13,6],[-14,12,4],[-17,8,3]]:[[0,0,11],[0,6,10],[d*2,10,8],[d*7,13,6],[d*12,12,4],[d*15,8,3]];let e=[0,0];const N=S.length-1;
  for(let i=0;i<N;i++)for(let j=0;j<6;j++){const t=j/6,u=(i+t)/N,A=S[i],B=S[i+1],w=A[2]+(B[2]-A[2])*t,x=px+A[0]+(B[0]-A[0])*t+q*u*u,y=hip+A[1]+(B[1]-A[1])*t,c=mixHex(a,z,Math.max(0,u*1.3-.25));P(x-w/2,y,w,Math.max(3,w*.6),c);P(x-w/2,y,1,Math.max(3,w*.6),tint(c,.7));if(u<.75)P(x-w/4+(j%2)*2,y+1,1,1,tint(c,1.4));e=[x,y]}
  for(const s of [-1,1])for(let k=0;k<6;k++)P(e[0]+(s<0?-1-k:k),e[1]-2-k,2,5-(k>>1),k>4?f:tint(z,1.1+k*.06));if(!tuck)for(const s of sd?[-1]:[-1,1])for(let k=0;k<4;k++)P(px+s*(sd?4:6+k)-(sd?k:0),hip+2+k,sd?2:1,5-k,f)};
 /* tunic, a laced bodice, the belt with its pouches, and a short skirt that follows the hips */
 /* any other clothes, from lk */
 const half=(x,m)=>sd||(dir===1?x>=Math.round(m):x<Math.round(m));// the side of her other colour: on the left from the front, on the right from behind, from the side the whole of her
 const dress=()=>{const t=K.hf&&sd?K.hf:sp.t,dk=tint(t,.72),lt=tint(t,1.22),m0=Math.round(mid(hip));for(let y=ty;y<=hip;y++){const x=row(y,t),w=W[Math.max(0,Math.min(13,Math.round((y-ty)/H*13)))]+bg;if(K.hf&&!sd){const m=Math.round(mid(y));if(dir===1)P(m,y,x+w-m,1,K.hf);else P(x,y,m-x,1,K.hf)}P(x+w-1,y,1,1,K.hf&&dir===1?tint(K.hf,.72):dk);if(!sd)P(x,y,1,1,K.hf&&!dir?tint(K.hf,1.22):lt);if(K.v&&y>=ty+(K.v[2]||0)){if(dir===0)P(Math.round(mid(y)-K.v[0]/2),y,K.v[0],1,K.v[1]);else if(sd)P(x+w-2,y,2,1,K.v[1])}}
  for(const [x,y,w,h,c,q] of K.d||[])if(dir===0)P(Math.round(mid(ty+y))+x,ty+y,w,h,c);else if(sd&&q!==undefined)P(sx+q,ty+y,Math.min(2,w),h,c);
  if(K.k)hem(K.k);if(K.bl){for(let y=hip-2;y<hip;y++)row(y,K.bl,-1,-1);if(dir!==1&&K.bk)P(sd?m0+3:m0-2,hip-2,sd?2:4,2,K.bk)}};
 const hem=q=>{const n=tuck?4:q.n,c=q.c||sp.t,dk=tint(c,.74),lt=tint(c,1.22),w0=(sd?11:12)+(man?1:0)+bg,w1=(sd?q.w*.74:q.w)+(sd?Math.abs(lDx)*.8:0);for(let y=0;y<n;y++){const u=(y+1)/n,v=w0+(w1-w0)*Math.pow(u,.8),m=px+cs*.5*u,x=Math.round(m-v/2),w=Math.round(v),gap=dir===1||!q.o?0:q.o*Math.min(1,u*1.6);
  for(let i=0;i<w;i++){const X=x+i,D=Math.abs(X+.5-m);if(q.r&&y>n-5&&(i*5+3)%4+1>n-1-y+(i%3===0?1:0)&&y>n-1-(i*5+3)%4)continue;if(q.z&&y>n-4&&Math.abs(i%5-2)>n-1-y)continue;if(gap&&(sd?i>=w-gap*1.2:D<gap))continue;
   P(X,hip+y,1,1,q.z&&y===n-1?q.z:q.f&&dir===0&&D<q.f[0]/2?q.f[1]:q.f&&q.f[2]&&dir===0&&D<q.f[0]/2+1?q.f[2]:y===n-1&&q.h?q.h:q.e&&gap&&(sd?i>=w-gap*1.2-1:D<gap+1)?q.e:i&&[.24,.42,.6,.8].some(k=>Math.floor(k*w)===i)?K.hf&&half(X,m)?tint(K.hf,.74):dk:i===0?lt:K.hf&&half(X,m)?K.hf:c)}}};
 const torso=()=>{if(K)return dress();const t=sp.t,t2=sp.t2,d2=tint(t2,.68),l2=tint(t2,1.25);for(let y=ty;y<=hip;y++)row(y,t);for(let y=ty+4;y<hip-2;y++){row(y,t2);const x=row(y,d2,W[Math.round((y-ty)/H*13)]-1);P(x,y,1,1,l2)}
  if(!sd&&dir===0){for(let y=ty+4,i=0;y<hip-2;y++,i++){const m=Math.round(mid(y));P(m-1,y,2,1,i%2?'#d9c79a':d2);if(i%2===0)P(m-2,y,4,1,'#b89a68')}P(Math.round(mid(ty+3))-4,ty+3,8,1,l2)}
  for(let y=hip-2;y<hip;y++)row(y,sp.belt||'#2c1c12',-1,-1);{const m=Math.round(mid(hip));if(dir!==1&&!sd){P(m-2,hip-2,4,2,'#c9ced6');P(m-1,hip-2,2,1,'#6a4a2a')}
   for(let y=hip;y<hip+4&&!tuck;y++){const w=(sd?11:12)+(y-hip)*(sd?.8:1),x=Math.round(px-w/2);P(x,y,w,1,t);P(x+Math.round(w*.32),y,1,1,tint(t,.7));P(x+Math.round(w*.72),y,1,1,tint(t,.7));P(x,y,1,1,tint(t,1.2))}
   if(sd)P(m-1,hip-1,4,5,tint(t2,.9)),P(m-1,hip-1,4,1,l2);else{P(m-8,hip-1,3,4,tint(t2,.9));P(m+5,hip-1,3,4,tint(t2,.9));P(m-8,hip-1,3,1,l2);P(m+5,hip-1,3,1,l2)}}};
 const ax=man?8.6+bg*.6:7.5,aw=man?4+(bg>>1):3,sh=sd?[sx+1,ty+3]:[sx+ax,ty+3],sh2=sd?[sx-1.5,ty+3]:[sx-ax,ty+3],br=sp.br2||sp.t2,hs=sp.gl||sp.s;// gl: gloves
 const arm=(p,a,e,far)=>{const k=far&&sd?.76:1,o=K.hf&&!!far===(dir===0),ra=K.ra&&!!far===(dir!==1),m=L(p[0],p[1],a,5,aw,tint(ra?K.ra:o?K.hf:sp.t,k)),q=L(m[0],m[1],a+e,6,aw,tint(ra?K.ra:o?K.hf:br,k));if(K.sh){const [rx,ry,c,e2]=K.sh;E(Math.round(p[0]),Math.round(p[1])-1,rx,ry,tint(c,k));P(p[0]-rx+1,p[1]-ry+1,rx,1,tint(c,1.3*k));P(p[0]-rx+1,p[1]+ry-2,rx*2-2,1,tint(e2,k))}if(!K||br!==sp.t)P(m[0]-1.5,m[1]-.5,3,1,tint(br,1.35*k));if(K.sl)for(let i=1;i<6;i++){const w=3+(K.sl[0]-3)*i/5,z=Math.cos(a+e),v=Math.sin(a+e);const X=m[0]+z*(i+1)-w/2,Y=m[1]+v*(i+1)-w/2;P(X,Y,w,w,tint(K.sl[1],k));if(i===5){const c=tint(K.sl[2]||tint(K.sl[1],1.25),k);if(Math.abs(v)>.7)P(X,v>0?Y+w-1:Y,w,1,c);else P(z>0?X+w-1:X,Y,1,w,c)}}if(K.cu)P(q[0]-2,q[1]-2,4,2,tint(K.cu,k));P(q[0]-1.5,q[1]-(K.sl?0:1),man?4:3,man?4:3,ra?tint(K.ra,1.15):hs);return[q[0],q[1],a+e]};
 /* the arm with the bow and the arm with the string. From the side the far arm is her left one and holds the bow, unless she faces left (dir 3) */
 const BH=bow&&bowPose(sd,anim,f,Math.cos(f/WALK_N*TAU)),bowP=sd?[sx+(BH&&BH.w<.7?4:2),ty+3.5]:sh2,strP=left?sh2:sh,ba=BH&&(sd?BH.t:Math.PI-BH.t),
  bowArm=far=>{const e=arm(bowP,sd?BH.w:Math.PI-BH.w,sd?BH.e:-BH.e,far);drawWeaponSprite(g,'bow',e[0],e[1],ba,sp.wc,hs,BH.p>0?BH.p:false,sp.lv);P(e[0]-1.5,e[1]-1.5,3,3,far&&sd?tint(hs,.8):hs)},
  strArm=far=>{let a=far?aB:aF,e=far?eB:eF;if(BH.p>0){/* to the string: where her other hand holds the bow, then back along the arrow */const w=sd?BH.w:Math.PI-BH.w,k=sd?BH.e:-BH.e,n=bowNock(bowP[0]+Math.cos(w)*5+Math.cos(w+k)*6,bowP[1]+Math.sin(w)*5+Math.sin(w+k)*6,ba,BH.p),dx=n[0]-strP[0],dy=n[1]-strP[1],d=Math.max(1.6,Math.min(10.9,Math.hypot(dx,dy))),v=sd?1:-1;
    a=Math.atan2(dy,dx)+v*Math.acos(Math.max(-1,Math.min(1,(d*d-11)/(10*d))));e=Math.atan2(n[1]-strP[1]-Math.sin(a)*5,n[0]-strP[0]-Math.cos(a)*5)-a}
   else if(anim==='attack'||anim==='beam'){const q=anim==='attack'&&f>3;a=sd?q?2:2.5:q?1:.5;e=sd?q?-.5:-.7:q?.2:-1}
   const o=arm(strP,a,e,far);if(glint)shine(o)};
 const shine=e=>{P(e[0]-4,e[1]-9,8,8,'#fff6c0');P(e[0]-1,e[1]-13,2,16,'#ffffff');P(e[0]-7,e[1]-6,14,2,'#ffffff')};
 const armFar=()=>{if(bow){if(left)strArm(1);else bowArm(1);return}const e=arm(sh2,aB,eB,1);if(sp.w==='fist'){if(sp.lv)drawWeaponSprite(g,'fist',e[0],e[1]+1,aB,sp.wc,sp.s,atk,sp.lv);else P(e[0]-3,e[1]-2,6,6,sp.wc||sp.s)}if(sp.off&&!gone)drawWeaponSprite(g,sp.off,e[0],e[1],aB,sp.wc,sp.s,atk,sp.lv)};
 const armNear=()=>{if(touch){const m=L(sh[0],sh[1],Q-.35,6,3,sp.t),q=L(m[0],m[1],-Q-.5,5,3,br);P(q[0]-2,q[1]-2,3,3,hs);return}if(bow){if(left)bowArm(0);else strArm(0);return}const e=arm(sh,aF,eF);if(wv)drawWeaponSprite(g,wv,e[0],e[1],sd&&!atk?aF:aF+eF*.5,sp.wc,hs,atk,sp.lv);if(glint)shine(e)};
 /* the cloak: its lining behind her from the front, the whole of it from behind, and at her back from the side */
 const cape=()=>{if(!cp||K.mt||tuck&&sd)return;const D=K.cl||tint(cp,.52),l=tint(cp,1.2),k=tint(cp,.76),b=26-by;if(K.cr)for(let i=0;i<6&&!sd;i++)P(sx-12+cs+i*4,ty+b,3,1+(i*5+2)%4,dir===1?cp:D);if(dir===0){const c=[[1,-7,7],[5,-10,10],[14,-11,11],[b,-12+cs,12+cs]];slab(P,sx,ty,c,cp);slab(P,sx,ty,c,D,3,-3);P(sx-12+cs,ty+b,4,2,cp);P(sx+8+cs,ty+b,4,2,cp);P(sx-11,ty+8,1,12,l)}
  else if(dir===1){const c=[[0,-8,8],[4,-10,10],[14,-11,11],[b,-12+cs,12+cs]];slab(P,sx,ty,c,cp);for(const x of [-6,1,7])P(sx+x+Math.round(cs*.5),ty+7,1,b-8,k);P(sx-3+Math.round(cs*.5),ty+9,1,b-11,l);for(let i=0;i<6;i++)P(sx-12+cs+i*4,ty+b,3,1+i%2,cp)}
  else{const c=[[0,-6,0],[4,-9,-2],[14,-10+cs*.5,-4+cs*.3],[b,-12+cs,-3+cs*.7]];slab(P,sx,ty,c,cp);slab(P,sx,ty,c,k,5,0);slab(P,sx,ty,c,l,0,-8+(cs<-3?-1:0));P(sx-12+cs,ty+b,3,1,cp);P(sx-7+cs,ty+b,3,1,cp)}};
 /* the collar of the cloak round her neck, with its clasp */
 const collar=()=>{if(!cp||dir===1||K.nc)return;const l=tint(cp,1.2),k=tint(cp,.74),cs=K.cs||'#cfd6de';if(sd){slab(P,sx,ty,[[0,-5,5],[2,-6,6],[4,-5,5]],cp);P(sx-4,ty,8,1,l);P(sx+3,ty+2,2,2,cs);return}slab(P,sx,ty,[[0,-9,-3],[2,-9,-1],[4,-8,0]],cp);slab(P,sx,ty,[[0,3,9],[2,1,9],[4,0,8]],cp);P(sx-8,ty,5,1,l);P(sx+3,ty,5,1,l);P(sx-7,ty+3,7,1,k);P(sx+1,ty+3,6,1,k);P(sx-1,ty+2,2,2,cs)};
 const pal2=K.l&&ladyPal(sp),locks=v=>{for(const [x,y,pts,two] of K.l&&K.l[v]||[])ladyLock(P,pal2,sx+(dir===0?-x:x),hy+y,pts,dir===0,sw*(sd?1:.7),two)},over=()=>{for(const [x,y,w,h,c] of (sd?K.os:K.o)||[])P(sx+x,ty+y,w,h,c)};
 const quiver=()=>{if(sp.w!=='bow')return;const q='#6a4a2a',a=dir===0?2.2:dir===1?1.05:1.3,x=dir===0?sx+15:dir===1?sx-11:sx-15,y=ty+(dir===0?1:-3),n=dir===0?9:dir===1?15:13;for(const i of [-1,0,1]){const u=x-Math.cos(a)*3+i*2,v=y-Math.sin(a)*3+Math.abs(i);L(u,v,a+Math.PI,3,1,'#8a6a40');P(u-Math.cos(a)*3-1,v-Math.sin(a)*3-2,2,3,'#e8e4d8');P(u-Math.cos(a)*3,v-Math.sin(a)*3-1,1,2,'#b8b0a0')}L(x,y,a,n,4,q);L(x,y,a,1,5,tint(q,.6));const m=[x+Math.cos(a)*(n*.55),y+Math.sin(a)*(n*.55)];L(m[0],m[1],a,1,5,tint(q,.7))};
 const head=()=>drawHead(g,P,E,sp,dir,sx+(sd?1:0),hy,blink),braid=()=>{const B=K.bd;if(B&&dir!==1){if(sd)ladyBraid(P,sp,sx+2,hy+B[1]+1,B[2],-B[3]-3,sw);else ladyBraid(P,sp,sx+B[0],hy+B[1],B[2],B[3],sw);return}if(sp.hair!=='braid'||dir===1)return;if(sd)ladyBraid(P,sp,sx+3,hy+22,4,-1,sw);else ladyBraid(P,sp,sx+9,hy+20,4,-4,-sw)};
 /* seen from the front her left is on the right of the picture: the arms, the quiver and June's braid are drawn mirrored (as on her card and in blocks) */
 const june=sp.hair==='braid',mirror=q=>{g.save();g.translate(2*sx,0);g.scale(-1,1);q();g.restore()},arms=q=>dir===0&&(bow||june)?mirror(q):q();
 /* what is behind her or on her back; a queen's wings, her striped body and her lower arms */
 const back=v=>{for(const [x,y,w,h,c] of v||[])if(h)P(sx+x,ty+y,w,h,c);else E(Math.round(sx+x),ty+y,w,w,c)};
 const wings=()=>{if(!K.wg)return;const c=['rgba(224,206,190,.82)','rgba(150,118,104,.8)'];for(const [y0,n,h,r] of [[2,17,8,-.55],[9,12,6,.25]])for(const s of sd?[-1]:[-1,1])for(let i=0;i<n;i++){const w=2+h*Math.sin(Math.min(1,(i+2)/n*.86)*Math.PI*.82),x=sx+s*(sd?3:5)+(s<0?-i-1:i),y=ty+y0+i*r-w/2;P(x,y,1,w,c[0]);P(x,y,1,1,c[1]);if(i%4===2)P(x,y+w*.45,1,1,c[1]);if(i===n-1)P(x,y,1,w,c[1])}};
 const sting=()=>{if(!K.ab)return;const d=sd?-1:dir===0?1:-1;for(let i=0;i<13;i++){const u=i/12,w=(sd?10:11)*Math.sin(Math.min(1,.28+u*.86)*Math.PI*.9)+1;P(px+d*(sd?4+u*7:3+u*7)-w/2+cs*.4*u,hip-1+i,w,1,K.ab[(i>>1)%2])}};
 const fins=()=>{if(!K.fn)return;const [c,q]=K.fn,l=tint(c,1.35);for(const s of sd?[-1]:dir===1?[-1,1]:[-1,1])for(let j=-7;j<8;j++){const w=Math.round((11-Math.abs(j+1)*.85)+(j%3===0?2:0)),x=sx+s*(sd?3:11);P(s<0?x-w:x,hy+12+j-(w>>2),w,1,j%3===0?q:c);if(j%3)P(s<0?x-w:x+w-1,hy+12+j-(w>>2),1,1,l)}for(let j=0;j<9;j++){const w=[1,3,6,7,10,11,12,13,13][j];P(sx-(w>>1)-(sd?3:0),hy-8+j,w,1,c)}for(const [x,y] of [[-5,-4],[0,-8],[5,-4]])for(let y1=y;y1<1;y1++)P(sx+Math.round(x*(y1-1)/(y-1))-(sd?3:0),hy+y1,1,1,q)};
 const arms2=()=>{if(!K.a2)return;for(const s of sd?[1]:[-1,1]){const m=L(sx+s*(sd?1:6),ty+6,sd?Q+aF*.2:Q-s*.75,6,2,tint(sp.t,.86)),q=L(m[0],m[1],sd?.7:Q-s*.1,6,2,tint(sp.t,.86));P(q[0]-1,q[1],3,2,hs)}};
 const stow=at=>{if(!gone)return;const id=sp.wv||sp.w;if(stowWhen(id,dir)===at)stowDraw(g,id,sp,dir,sx,ty,hip,hs);if(sp.off&&stowWhen(sp.off,dir)===at)stowDraw(g,sp.off,sp,dir,sx,ty,hip,hs,-1)};
 if(dir===1){armNear();armFar();arms2();legs();torso();stow('hip');cape();sting();back(K.ub);wings();fins();head();locks('b');mirror(quiver);stow('back')}
 else if(sd){quiver();back(K.us);wings();sting();cape();armFar();legs();torso();stow('hip');locks('S');if(K.fn)fins();head();collar();over();locks('s');braid();stow('back');armNear()}
 else{stow('back');mirror(quiver);back(K.u);wings();sting();cape();legs();torso();stow('hip');arms2();fins();locks('F');head();collar();over();locks('f');arms(armFar);if(!touch)arms(armNear);if(june)mirror(braid);else braid();if(touch)arms(armNear)}}
/* The head: skin, hair, face, mask, then hat or hood. cx: head centre, hy: top of the head. */
function drawHead(g,P,E,sp,dir,cx,hy,blink){if(sp.fig){ladyHead(g,P,E,sp,dir,cx,hy,blink);return}
 const F=sp.sx==='f',sd=dir===2,back=dir===1,s=sp.s,hc=sp.h,hw=F?24:26,hx=cx-hw/2+(sd?1:0),hh=23,fc=sd?cx+4:cx,ey=hy+14;
 const style=sp.hair||(F&&!sp.hs?'long':sp.hs==='bald'?'bald':sp.hs==='long'?'long':sp.hs==='bun'?'bun':sp.hs==='pony'?'pony':sp.hs==='bob'?'bob':sp.hs==='wild'?'wild':'fringe');
 const hood=sp.hat==='hood'||sp.hat==='antler',helm=sp.hat==='helm'||sp.hat==='hornhelm'||sp.hat==='riot',fx=sp.fx||[];
 if(fx.includes('collar')&&!back){const r='#15161e';if(sd){P(hx-3,hy+8,5,17,r);P(hx-1,hy+10,2,15,'#a01828')}else{P(hx-6,hy+7,6,19,r);P(hx+hw,hy+7,6,19,r);P(hx-4,hy+9,3,17,'#a01828');P(hx+hw+1,hy+9,3,17,'#a01828');P(hx-7,hy+5,3,3,r);P(hx+hw+4,hy+5,3,3,r)}}
 if(style==='long'&&!hood&&!helm){if(back)P(hx-1,hy+4,hw+2,26,hc);else if(sd)P(hx-1,hy+5,9,24,hc);else{P(hx-3,hy+6,6,24,hc);P(hx+hw-3,hy+6,6,24,hc)}}
 /* female: round face and soft chin; male: squarer head with a broad jaw */
 roundBox(P,hx,hy,hw,hh,F?8:5,s);if(!F&&!back){P(hx+3,hy+hh-3,hw-6,2,s);P(hx+6,hy+hh-1,hw-12,1,tint(s,.78))}
 if(!sd&&!back)P(fc,hy+17,1,1,tint(s,.82));
 /* hair */
 const bangs=()=>{for(let i=0;i<4;i++)P(hx+3+i*5,hy+5,4,2+(i%2),hc)};
 if(back){if(style!=='bald')roundBox(P,hx-1,hy-1,hw+2,style==='long'?hh+1:hh-3,6,hc)}
 else if(style!=='bald'){const sides=(n)=>{if(sd)P(hx,hy+4,9,n,hc);else{P(hx-1,hy+4,3,n,hc);P(hx+hw-2,hy+4,3,n,hc)}};
  roundBox(P,hx-1,hy-1,hw+2,8,5,hc);
  if(style==='fringe'||style==='short'||style==='long'||style==='bun'||style==='pony'||style==='bob'){sides(style==='short'?7:style==='bob'?14:10);if(style!=='short')bangs();else P(hx+3,hy+6,hw-8,1,hc)}
  if(style==='bun')E(cx,hy-3,4,3,hc);if(style==='pony')P(sd?hx-3:hx+hw-1,hy+4,4,12,hc);
  if(style==='slick'||style==='widow'){sides(8);P(hx+4,hy,12,1,tint(hc,1.35));P(hx+2,hy+2,6,1,tint(hc,1.35));if(style==='widow'){P(fc-3,hy+6,6,2,hc);P(fc-1,hy+8,2,1,hc)}}
  if(style==='messy'||style==='quiff'||style==='spiky'){sides(8);const sp2=style==='spiky'?[[-12,-3,5,4],[-6,-6,5,6],[0,-7,5,7],[6,-5,5,5],[10,-2,4,4]]:style==='quiff'?[[-11,-3,5,4],[-5,-7,6,7],[2,-5,6,5],[7,-3,5,4]]:[[-10,-3,5,4],[-3,-5,6,5],[4,-4,5,4]];sp2.forEach(([a,b,w,h])=>P(cx+a,hy+b,w,h,hc));P(cx-4,hy-5,2,2,tint(hc,1.3));if(style!=='quiff')bangs()}
  if(style==='wild'){E(cx,hy-1,16,6,hc);E(hx-4,hy+8,5,7,hc);if(!sd)E(hx+hw+3,hy+8,5,7,hc);P(cx-8,hy-5,4,3,hc);P(cx+4,hy-6,4,4,hc);P(cx-1,hy-7,3,3,hc)}
  if(style==='fins'){sides(10);P(hx-5,hy+6,5,3,hc);P(hx-7,hy+3,4,3,hc);if(!sd){P(hx+hw,hy+6,5,3,hc);P(hx+hw+3,hy+3,4,3,hc)}P(cx-1,hy-6,3,6,hc);P(cx-4,hy-4,2,4,hc);P(cx+3,hy-4,2,4,hc)}}
 /* face */
 const covered=sp.m==='falcon'||sp.m==='void'||sp.m==='hero'||sp.m==='robot'||sp.m==='bug'||sp.m==='cyber'||helm||sp.m==='beak'||sp.m==='skull';
 const br=sp.br||0,bc=sp.bc||tint(hc,.7),ec=sp.ec||'#3a3a48';
 const eyesX=sd?[cx+5]:[cx-7,cx+4];
 if(!back&&!covered){
  if(fx.includes('hatshade'))P(hx+1,hy+8,hw-2,3,tint(s,.85));
  if(fx.includes('eyeshade'))eyesX.forEach(x=>P(x-2,ey+4,7,1,tint(s,.82)));
  if(sp.m!=='goggles'&&sp.m!=='gasmask'&&sp.m!=='visor'&&sp.m!=='shade')eyesX.forEach(x=>{if(blink){P(x-1,ey,5,1,'#14141c');return}
   if(F){P(x-1,ey-4,5,8,'#14141c');P(x,ey-3,3,6,ec);P(x+1,ey,2,2,tint(ec,1.4));P(x,ey-3,1,2,'#ffffff');if(!sd)P(x+2,ey+1,1,1,'#ffffff');P(x-2,ey-4,1,1,'#14141c');P(x+4,ey-4,1,1,'#14141c');P(x-2,ey-5,1,1,'#14141c');P(x+4,ey-5,1,1,'#14141c')}
   else{P(x-1,ey-2,5,6,'#14141c');P(x,ey-1,3,4,ec);P(x+1,ey+1,2,1,tint(ec,1.4));P(x,ey-1,1,1,'#ffffff')}
   if(fx.includes('lashes')){P(x-2,ey-3,1,1,'#14141c');P(x+4,ey-3,1,1,'#14141c')}});
  if(F&&!sd&&!fx.includes('blush')&&sp.s!=='#15201c'){P(cx-10,ey+5,3,1,'#f0a0a8');P(cx+7,ey+5,3,1,'#f0a0a8')}
  /* male: thick, straight-set brows; female: thin, arched */
  const brow=F?(x,inR)=>{for(let i=0;i<6;i++){const k=inR?i:5-i;P(x+i,ey-7+Math.round(br*k)-(i===2||i===3?1:0),1,1,bc)}}:(x,inR)=>{for(let i=0;i<7;i++){const k=inR?i:6-i;P(x+i-1,ey-6+Math.round(br*k),1,2,bc)}};
  if(sp.m!=='visor')if(sd)brow(cx+3,false);else{brow(cx-9,true);brow(cx+3,false)}
  const my=hy+20,mx=sd?cx+6:cx,mo=sp.mo||'flat',lip=F?'#c25a66':tint(s,.55);
  if(sp.m!=='gasmask'&&sp.m!=='bandana'&&fx2(sp)!=='bandana'){
   if(mo==='smile'){P(mx-2,my,4,1,sp.ec==='#a050d8'?'#8a2a6a':lip);P(mx-3,my-1,1,1,lip);P(mx+2,my-1,1,1,lip)}
   else if(mo==='smirk'){P(mx-2,my,4,1,lip);P(mx+2,my-1,1,1,lip)}
   else if(mo==='grin'){P(mx-4,my-1,8,3,'#3a1a1a');P(mx-3,my-1,6,1,'#ffffff');P(mx-4,my-2,1,1,lip);P(mx+3,my-2,1,1,lip)}
   else if(mo==='grit'){P(mx-3,my-1,6,2,'#ffffff');P(mx-3,my+1,6,1,'#3a1a1a');P(mx-1,my-1,1,2,'#c8c8c8');P(mx+1,my-1,1,2,'#c8c8c8')}
   else if(mo==='fang'){P(mx-3,my,6,1,'#5a2a34');P(mx+1,my+1,1,1,'#ffffff');P(mx-2,my+1,1,1,'#ffffff')}
   else if(mo==='talk'){/* the talk box's open mouth (talkPic, povhud.js) */P(mx-3,my-2,6,4,'#4a1a20');P(mx-2,my-2,4,1,'#ffffff');P(mx-2,my+1,4,1,'#c05a62');P(mx-3,my+2,6,1,lip)}
   else if(mo==='frown'){P(mx-2,my,4,1,lip);P(mx-3,my+1,1,1,lip);P(mx+2,my+1,1,1,lip)}
   else if(mo!=='none')P(mx-2,my,4,1,lip)}
  if(fx.includes('stubble'))[[-8,18],[-6,20],[-3,21],[3,21],[6,20],[8,18],[-9,16],[9,16],[0,22]].forEach(([a,b])=>{if(!sd||a>-2)P(cx+a+(sd?3:0),hy+b,1,1,tint(s,.74))});
  if(fx.includes('mustache')){P(mx-4,hy+18,8,2,bc);P(mx-5,hy+19,2,1,bc);P(mx+3,hy+19,2,1,bc)}
  if(fx.includes('beard')){const bd=sp.bc&&sp.bc!=='#5a5a5a'&&sp.bc!=='#7a7a7a'?sp.bc:hc;if(sd)roundBox(P,cx,hy+16,12,11,4,bd);else{roundBox(P,hx+2,hy+16,hw-4,12,5,bd);P(cx-3,hy+19,6,1,'#3a2420');P(hx+1,hy+12,3,6,bd);P(hx+hw-4,hy+12,3,6,bd)}if(sp.hat!=='hood')P(cx-4,hy+18,8,1,bd)}
  if(fx.includes('paint')&&!sd){P(cx-8,ey+4,2,3,'#c82030');P(cx+6,ey+4,2,3,'#c82030');P(cx-7,ey-6,2,2,'#20222c');P(cx+5,ey-6,2,2,'#20222c')}
  if(fx.includes('ears')){P(hx-2,hy+11,2,4,s);P(hx-3,hy+10,1,2,s);if(!sd){P(hx+hw,hy+11,2,4,s);P(hx+hw+2,hy+10,1,2,s)}}}
 /* masks */
 const mc=sp.mc||'#15161e';
 if(!back){
  if(sp.m==='domino'){P(hx+1,ey-3,hw-2,6,mc);eyesX.forEach(x=>{P(x,ey-1,3,2,'#f0f0f0');P(x+1,ey-1,1,2,'#14141c')})}
  if(sp.m==='shade'){P(hx+2,ey-2,hw-4,4,'#101018');P(hx+3,ey-2,6,1,'#5a5a70');if(sp.mc)eyesX.forEach(x=>P(x,ey-1,3,2,sp.mc))}
  if(sp.m==='glasses')eyesX.forEach(x=>{P(x-2,ey-4,7,1,'#c8d8e8');P(x-2,ey+4,7,1,'#c8d8e8');P(x-2,ey-4,1,9,'#c8d8e8');P(x+4,ey-4,1,9,'#c8d8e8')});
  if(sp.m==='goggles'||sp.m==='gasmask'){P(hx,ey-2,hw,2,'#4a3a28');eyesX.forEach(x=>{E(x+1,ey,4,4,'#3a3e3a');E(x+1,ey,3,3,sp.mc||'#6fd6ff');P(x-1,ey-2,1,2,'#f0fff0')})}
  if(sp.m==='gasmask'){roundBox(P,fc-8,hy+16,sd?13:16,7,3,'#5a5e58');P(fc-3,hy+18,7,7,'#3a3e3a');P(fc-2,hy+19,5,1,'#6a6e68');P(fc-2,hy+21,5,1,'#6a6e68');P(fc-3,hy+24,7,1,sp.mc||'#3ac85a')}
  if(sp.m==='bandana'||fx2(sp)==='bandana')P(hx+1,hy+16,hw-2,8,sp.m==='bandana'?mc:'#15161e');
  if(sp.m==='visor'){P(hx+1,ey-3,hw-2,5,'#20242c');P(hx+2,ey-2,hw-4,3,mc);P(hx+3,ey-2,8,1,'#e0fcff');P(hx-2,ey-2,3,7,'#40444c')}
  if(sp.m==='skull'){roundBox(P,hx+2,hy+3,hw-4,hh-2,5,'#e4dcc4');eyesX.forEach(x=>{P(x-1,ey-2,5,5,'#14141c');P(x+1,ey,2,1,sp.mc&&sp.mc!=='#15161e'?sp.mc:'#e02020')});P(fc-1,ey+5,2,2,'#14141c');P(fc-5,hy+20,10,1,'#14141c');for(let i=-4;i<5;i+=2)P(fc+i,hy+19,1,3,'#14141c');if(!sd)P(fc-6,hy+5,2,6,'#c02020')}
  if(sp.m==='beak'){roundBox(P,hx+1,hy+5,hw-2,hh-5,5,'#3a3830');eyesX.forEach(x=>{E(x+1,ey-1,2,2,'#3ac85a');P(x,ey-2,1,1,'#e0ffe0')});if(sd){for(let i=0;i<12;i++)P(cx+6+i,hy+16+Math.round(i*.5),Math.max(1,6-i/2|0),3,'#d8ccb0')}else{for(let i=0;i<10;i++){const w=Math.max(1,8-i*0.8|0);P(cx-w/2,hy+15+i,w,1,'#d8ccb0')}P(cx-1,hy+16,1,6,'#b8ac90')}}
  if(sp.m==='void'){roundBox(P,hx+3+(sd?4:0),hy+7,hw-6-(sd?6:0),15,5,'#06070a');const gc=mc==='#15161e'?'#e02020':mc;eyesX.forEach((x,i)=>{const L=!sd&&i===0;for(let k=0;k<5;k++)P(x-1+k,ey-1+Math.round((L?k:4-k)*.35),1,2,gc);P(x+(L?2:-1),ey-2,2,1,tint(gc,1.4));if(F)P(x+(L?-2:4),ey-2,1,2,gc)});if(fx.includes('stars'))[[-6,19],[5,18],[-2,10],[7,11]].forEach(([a,b])=>P(fc+a,hy+b,1,1,'#c8b0ff'))}
  if(sp.m==='hero'){roundBox(P,hx,hy,hw,hh,6,mc);eyesX.forEach((x,i)=>{E(x+1,ey,4,3,'#c82a2a');P(x-1,ey-1,5,3,'#f8f8f8');P(x+(i?0:2),ey,2,1,'#14141c')});if(!sd){P(cx-1,hy+3,3,5,'#ffffff');P(cx-3,hy+5,7,1,'#ffffff');P(cx-2,hy+7,1,1,'#ffffff');P(cx+2,hy+7,1,1,'#ffffff')}P(hx+2,hy+15,hw-4,8,sp.s);const my=hy+19,mx=sd?cx+6:cx;P(mx-3,my,6,2,'#ffffff');P(mx-3,my+2,6,1,'#3a1a1a')}
  if(sp.m==='robot'){roundBox(P,hx,hy,hw,hh,7,'#7a8088');P(hx+3,hy+2,10,2,'#a8b0b8');eyesX.forEach(x=>{P(x-1,ey-1,5,3,'#20222a');P(x,ey,3,1,mc==='#15161e'?'#ff2020':mc)});P(fc-6,hy+18,12,4,'#4a5058');for(let i=-5;i<6;i+=2)P(fc+i,hy+18,1,4,'#2a2e34');P(hx+1,hy+10,2,8,'#5a6068')}
  if(sp.m==='bug'){roundBox(P,hx,hy,hw,hh,7,'#8a5a30');eyesX.forEach(x=>{E(x+1,ey-1,5,6,'#2a6a2a');E(x+1,ey-2,3,4,'#6fe060');P(x-1,ey-4,2,2,'#e0ffd0')});P(fc-4,hy+20,3,4,'#5a3a18');P(fc+1,hy+20,3,4,'#5a3a18');P(cx-6,hy-8,1,8,'#3a2410');P(cx+5,hy-8,1,8,'#3a2410');P(cx-8,hy-8,3,2,'#3a2410');P(cx+5,hy-8,3,2,'#3a2410')}
  if(sp.m==='cyber'){roundBox(P,hx+3+(sd?4:0),hy+7,hw-6-(sd?6:0),15,5,'#06070a');P(hx+5,ey-1,hw-10,2,mc);eyesX.forEach(x=>P(x,ey-1,3,2,'#e0fffc'));P(fc-1,hy+18,2,2,mc)}}
 drawHat(P,E,sp,dir,cx,hy,hx,hw,hh,ey,eyesX,F)}
/* Hats and hoods. hx, hw, hh: the head's left edge and size; ey the eyes' row and eyesX where they begin; F a woman */
function drawHat(P,E,sp,dir,cx,hy,hx,hw,hh,ey,eyesX,F){const sd=dir===2,back=dir===1;
 const c=sp.hc,o=sd?3:0;
 switch(sp.hat){
  case'fedora':P(hx-4+o,hy+7,34,3,c);P(hx-4+o,hy+9,34,1,tint(c,.72));P(hx+2+o,hy,22,7,c);P(hx+4+o,hy-3,18,3,tint(c,1.12));P(cx-2+o,hy-3,4,1,tint(c,.8));P(hx+2+o,hy+4,22,2,sp.hb||'#2a2018');break;
  case'police':P(hx-1,hy-3,hw+2,7,c);P(hx+(sd?6:0),hy+4,sd?20:hw,2,'#101018');if(!back)P(cx-2,hy-1,4,3,'#e8c95c');break;
  case'nurse':P(hx+2,hy-3,hw-4,5,c);if(!back){P(cx-1,hy-3,2,4,'#c8282a');P(cx-2,hy-2,4,2,'#c8282a')}break;
  case'fire':E(cx+(sd?2:0),hy+4,16,4,c);roundBox(P,hx+1,hy-4,hw-2,10,5,c);P(hx+3,hy-3,8,1,tint(c,1.5));if(!back){P(cx-3,hy-3,6,6,'#c8282a');P(cx-2,hy-2,4,4,'#e8c95c')}P(hx-2,hy+6,hw+4,1,'#e8d84a');break;
  case'riot':roundBox(P,hx-1,hy-2,hw+2,18,6,c);if(!back){P(hx+2,ey-4,hw-4,8,'#8fb0c8');P(hx+3,ey-4,8,1,'#d0e4f0')}break;
  case'ranger':P(hx-5+o,hy+5,36,3,c);P(hx+3+o,hy-3,20,8,c);P(hx+3+o,hy+2,20,1,tint(c,.7));break;
  case'bowler':P(hx-2,hy+5,hw+4,3,c);E(cx,hy+2,10,6,c);break;
  case'top':P(hx-4+o,hy+5,34,3,c);P(hx+3+o,hy-7,20,13,c);P(hx+3+o,hy+1,20,3,sp.hb||'#6a5a4a');P(hx+5+o,hy-6,3,7,tint(c,1.4));break;
  case'flat':P(hx-1,hy-2,hw+2,7,c);if(sd)P(hx+hw-2,hy+3,6,2,c);break;
  case'cap':roundBox(P,hx,hy-2,hw,8,4,c);if(dir===0)P(hx+2,hy+5,hw-4,2,tint(c,.75));if(sd)P(hx+hw-3,hy+4,8,2,c);break;
  case'band':P(hx,hy+4,hw,3,c);if(!back)P(hx+hw-1,hy+5,4,6,c);break;
  case'beanie':roundBox(P,hx-1,hy-4,hw+2,11,5,c);P(hx-1,hy+4,hw+2,2,tint(c,.75));break;
  case'hard':P(hx-3,hy+4,hw+6,3,c);roundBox(P,hx+1,hy-4,hw-2,10,5,c);break;
  case'chef':P(hx+1,hy-7,hw-2,10,c);E(cx,hy-8,11,4,c);break;
  case'horn':case'hornhelm':roundBox(P,hx-1,hy-2,hw+2,back?24:22,7,c);if(!back){P(hx+2,ey-2,hw-4,3,'#0a0a10');P(cx-1,ey-2,2,9,'#0a0a10');eyesX.forEach(x=>P(x,ey-1,3,1,sp.t2||'#ff8a2a'))}for(const s2 of[-1,1]){if(sd&&s2<0)continue;const bx2=s2<0?hx-3:hx+hw-1;P(bx2,hy+2,4,5,'#7a4a2a');P(bx2+s2*3,hy-1,4,4,'#8a5a32');P(bx2+s2*5,hy-4,3,4,'#a87a4a');P(bx2+s2*6,hy-7,3,4,'#c89a6a');P(bx2+s2*6,hy-8,2,2,'#e8c8a0')}break;
  case'horns':for(const s2 of[-1,1]){if(sd&&s2<0)continue;const bx2=s2<0?hx-1:hx+hw-2;P(bx2,hy+2,3,4,'#3a2a24');P(bx2+s2*3,hy-2,3,5,'#3a2a24');P(bx2+s2*4,hy-6,2,5,'#5a4a40');P(bx2+s2*3,hy-8,2,3,'#7a6a5a')}break;
  case'crown':if(sp.fig){const l=tint(c,1.5),d=tint(c,.66);P(cx-7,hy-2,14,3,c);P(cx-7,hy,14,1,d);for(const [x,h] of [[-7,4],[-3,3],[0,6],[3,3],[6,4]]){P(cx+x-(x===0?1:0),hy-1-h,x===0?2:1,h,c);P(cx+x-(x===0?1:0),hy-1-h,x===0?2:1,1,l)}if(!back)P(cx-1+(sd?4:0),hy-2,2,2,'#3a9a3a');break}P(hx+4,hy-2,hw-8,3,c);P(hx+4,hy-6,3,4,c);P(cx-2,hy-8,4,6,c);P(hx+hw-7,hy-6,3,4,c);P(cx-1,hy-6,2,2,'#c82a2a');break;
  case'spikecrown':if(sp.fig){const l=tint(c,1.4),d=tint(c,.62);P(cx-12,hy-1,24,4,c);P(cx-12,hy+2,24,1,d);P(cx-11,hy-1,22,1,l);if(!back)P(cx-3,hy+3,6,1,c);for(const [x,h] of [[-12,3],[-9,5],[-5,6],[0,8],[5,6],[9,5],[12,3]]){P(cx+x-1,hy-1-(h>>1),3,h>>1,c);P(cx+x,hy-h,1,h-(h>>1)+1,l);P(cx+x+1,hy-1-(h>>1),1,h>>1,d)}if(!back){P(cx-1+(sd?7:0),hy-1,3,3,'#d040a0');P(cx+(sd?7:0),hy-1,1,1,'#ffd0f0')}break}P(hx+2,hy-2,hw-4,4,c);[-10,-5,0,5,10].forEach((a,i)=>P(cx+a-1,hy-(i===2?8:i%2?6:4),3,(i===2?8:i%2?6:4),c));if(!back){P(cx-1,hy-1,3,3,'#a050d8');P(cx,hy,1,1,'#f0d8ff')}break;
  case'jester':if(sp.fig){const k=sp.hb,G='#e0aa34';for(const [s,q] of sd?[[-1,c]]:back?[[-1,k],[1,c]]:[[1,k],[-1,c]]){for(let i=0;i<9;i++){const y=hy-4+i,w=[6,9,11,12,13,13,13,13,13][i];P(sd?cx-w+1:s>0?cx:cx-w,y,sd?w*2:w,1,q)}const T=sd?[[-3,-7,7],[-8,-8,6],[-13,-6,5],[-16,-1,4]]:[[3,-7,7],[8,-8,6],[13,-5,5],[16,0,4]];for(const [x,y,w] of T){P(cx+(sd?x:s>0?x:-x-w),hy+y,w,w,q);P(cx+(sd?x:s>0?x:-x-w),hy+y,w,1,tint(q,1.3))}E(cx+(sd?-15:s>0?18:-19),hy+5,2,2,G)}for(let i=-10;i<11;i+=4)if(!sd||i>-9)P(cx+i,hy+2,2,2,'#ffe06a');break}roundBox(P,hx-1,hy-3,hw+2,10,4,c);if(!back){P(hx+1,hy+5,hw-2,2,'#20222c')}P(hx-7,hy-7,8,5,c);P(hx-9,hy-3,4,4,c);P(hx+hw-1,hy-7,8,5,'#20222c');P(hx+hw+5,hy-3,4,4,'#20222c');E(hx-8,hy+2,2,2,'#e8c02a');E(hx+hw+7,hy+2,2,2,'#e8c02a');E(cx,hy-5,2,2,'#e8c02a');break;
  case'helm':{const tr=sp.t2||'#d9a22a';roundBox(P,hx-1,hy-2,hw+2,25,7,c);P(hx+3,hy,8,3,tint(c,1.35));if(back)break;P(cx-1+(sd?3:0),hy-4,3,16,tr);P(hx+3+(sd?4:0),ey-1,sd?14:hw-6,3,'#0a0a10');P(cx-1+(sd?5:0),ey-1,3,8,'#0a0a10');if(!sd){for(let i=0;i<9;i++){P(hx+2+i,hy+8+Math.round(i*.3),1,2,tr);P(hx+hw-3-i,hy+8+Math.round(i*.3),1,2,tr)}P(cx-7,ey,3,1,'#ffe08a');P(cx+4,ey,3,1,'#ffe08a')}else P(cx+6,ey,3,1,'#ffe08a');P(hx,hy+16,2,6,tr);if(!sd)P(hx+hw-2,hy+16,2,6,tr)}break;
  case'falcon':{const tr=sp.t2||'#d82a2a',mc2=sp.mc||'#6fe8ff',wing=(s2)=>{for(let k=0;k<4;k++){const wx=s2<0?hx-3-k*2:hx+hw+k*2,top=hy+5-k*4;P(wx,top,3,13-k*2,k%2?'#e8f0ff':'#3f7ad8');P(wx,top,3,2,'#9fe0ff')}};
   if(!sd||true)wing(1);if(!sd)wing(-1);
   roundBox(P,hx-1,hy-2,hw+2,25,7,c);P(hx+3,hy,8,3,tint(c,1.35));P(cx-2+(sd?3:0),hy-3,4,11,tr);P(cx-1+(sd?3:0),hy-3,2,4,'#ffffff');
   if(back)break;
   P(hx+2+(sd?6:0),ey-4,sd?16:hw-4,9,'#0e1626');
   for(let i=0;i<9;i++){if(!sd)P(hx+3+i,ey-2+Math.round(i*.45),2,2,mc2);P(hx+hw-5-i,ey-2+Math.round(i*.45),2,2,mc2)}
   for(let i=0;i<8;i++){if(!sd)P(hx+2+i,ey-6+Math.round(i*.4),1,2,tr);P(hx+hw-3-i,ey-6+Math.round(i*.4),1,2,tr)}
   P(hx+4+(sd?6:0),hy+18,sd?12:hw-8,4,'#d8e0ec');P(cx-1+(sd?4:0),hy+18,2,4,'#a8b4c8');
   if(!sd)P(hx-1,ey-1,3,3,mc2);P(hx+hw-2,ey-1,3,3,mc2)}break;
  case'hood':case'antler':{if(sp.hat==='antler')for(const s2 of[-1,1]){if(sd&&s2<0)continue;const ax=s2<0?hx+3:hx+hw-4;P(ax,hy-8,2,8,'#6a4a2a');P(ax+s2*2,hy-8,2,4,'#6a4a2a');P(ax-s2*3,hy-7,3,2,'#6a4a2a');P(ax+s2*4,hy-5,3,2,'#6a4a2a')}
   if(back){roundBox(P,hx-2,hy-4,hw+4,hh+5,8,c);P(cx-3,hy-7,6,4,c);break}
   roundBox(P,hx-2,hy-4,hw+4,12,7,c);P(cx-3+o,hy-7,6,4,c);P(hx-2,hy+4,5,20,c);if(!sd)P(hx+hw-3,hy+4,5,20,c);else P(hx-2,hy+4,9,20,c);if(sp.m!=='void'&&sp.m!=='cyber')P(hx+3,hy+7,hw-6,3,tint(c,.55));P(hx,hy-3,10,2,tint(c,1.3));if(sp.m==='cyber'){P(hx-2,hy+4,1,20,sp.mc);P(hx+hw+1,hy+4,1,20,sp.mc);P(hx+2,hy-4,hw-4,1,sp.mc)}
   /* long hair spilling out of the hood for female characters */
   if(F&&sp.m!=='cyber'){const h2=sp.h||'#3a2a20';P(hx+2,hy+8,3,17,h2);if(!sd)P(hx+hw-5,hy+8,3,17,h2);P(hx+2,hy+24,2,2,tint(h2,1.3));if(!sd)P(hx+hw-4,hy+24,2,2,tint(h2,1.3))}}break;
 }}
const fx2=sp=>sp.fx2||null;
function buildFrame(sp,dir,anim,f){/* dir 3: from the side, facing left (the picture is flipped later). Only a bow looks different then: the near hand holds it */const left=dir===3;
 const cv=document.createElement('canvas');cv.width=cv.height=FS;const g=cv.getContext('2d');
 const P=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(Math.round(x),Math.round(y),w,h)};
 const L=(x,y,a,len,w,c)=>{g.fillStyle=c;for(let i=0;i<=len;i++)g.fillRect(Math.round(x+Math.cos(a)*i-w/2),Math.round(y+Math.sin(a)*i-w/2),w,w);return[x+Math.cos(a)*len,y+Math.sin(a)*len]};
 const E=(cx,cy,rx,ry,c)=>{g.fillStyle=c;for(let y=-ry;y<=ry;y++)for(let x=-rx;x<=rx;x++)if((x*x)/(rx*rx)+(y*y)/(ry*ry)<=1)g.fillRect(Math.round(cx+x),Math.round(cy+y),1,1)};
 if(sp.fig){ladyFrame(g,P,L,E,sp,dir,anim,f);return edgePass(g,cv)}if(left)dir=2;
 const ranged=RANGED_W.has(sp.w),fx=sp.fx||[],F=sp.sx==='f',lw=F?4:6,away=sp.hol===undefined?-1:sp.hol,gone=away>=0&&away<3;
 let by=0,lean=0,lDx=0,rDx=0,lUp=0,rUp=0,aF=Math.PI/2+.08,aB=Math.PI/2-.08,tuck=false,glint=false,atk=false,blink=false;
 /* Walk and run are sampled from one smooth stride cycle; run has a longer stride, higher knees, a deeper bounce and a forward lean. */
 if(anim==='walk'||anim==='run'){const run=anim==='run',ph=f/WALK_N*TAU,sw=Math.cos(ph),up=Math.sin(ph),stride=(run?7:5)+(F?-1:1),lift=run?4:2,arm=(run?.95:.55)*(F?.75:1.15);
  /* male: heavier bounce; female: lighter step and a side-to-side hip sway */
  by=Math.abs(up)>.5?(run?-2:F?-1:-2):0;if(run&&dir===2)lean=3;if(F&&dir!==2)lean=Math.round(Math.sin(ph)*1.5);
  if(dir===2){lDx=stride*sw;rDx=-stride*sw;lUp=Math.round(Math.max(0,-up)*lift);rUp=Math.round(Math.max(0,up)*lift)}else{lUp=Math.round(Math.max(0,up)*(lift+1));rUp=Math.round(Math.max(0,-up)*(lift+1))}
  aF=Math.PI/2+arm*sw;aB=Math.PI/2-arm*sw}
 else if(anim==='idle'){by=f?1:0}
 /* Attack: wind-up, swing, impact, follow-through, recover */
 /* male swings lean in harder and plant wider; female attacks are quicker and lighter on the feet */
 else if(anim==='attack'){lean=F?[-1,0,2,2,1][f]:[-3,-2,4,4,1][f];lDx=F?[1,2,3,2,1][f]:[3,5,6,5,3][f];rDx=-lDx;atk=f>=1&&f<=3;
  if(sp.w==='fist')aF=[2.8,2.6,-.05,.25,.9][f];else if(ranged||sp.w==='shield')aF=[.7,.5,-.05,.08,.4][f];else aF=[-2.6,-2.3,-.5,.75,1.1][f];aB=Math.PI/2+.5;if(sp.w==='shield'&&sp.off){aB=[-2.6,-2.3,-.5,.75,1.1][f];aF=.15}}
 else if(anim==='pickup'){if(f<2){by=8;aF=1.2;aB=1.9;lDx=2;rDx=-2}else{aF=-1.45;aB=Math.PI/2;glint=true}}
 else if(anim==='hit'){lean=-3;aF=-.6;aB=-2.5;lDx=2;rDx=-2;blink=true}
 else if(anim==='dodge'){by=9;tuck=true;aF=.6;aB=.9}
 else if(anim==='ko'){aF=.4;aB=2.7;lDx=4;rDx=-4;blink=true}
 else if(anim==='guard'){aF=-.15;aB=-.25;by=1;lDx=4;rDx=-4}
 else if(anim==='cast'){aF=-1.25;aB=-1.9;by=f?-1:0;glint=!!f}
 /* Charge: hands cupped at the hip, leaning back. Beam: both arms thrust toward the target. */
 else if(anim==='charge'){by=1;lean=-2;lDx=3;rDx=-3;if(dir===2){aF=2.3;aB=2.45}else if(dir===0){aF=2.25;aB=.9}else{aF=-2.25;aB=-.9}}
 else if(anim==='beam'){lean=2;by=f?0:-1;lDx=4;rDx=-4;if(dir===2){aF=-.05;aB=.08}else if(dir===0){aF=1.85;aB=1.3}else{aF=-1.85;aB=-1.3}}
 if(away>0&&(anim==='idle'||anim==='walk'||anim==='run')){const q=stowArm(stowOf(sp.wv||sp.w),dir===2,away%2?1:2);aF=q[0]+q[1]*.55}
 /* Head 8..31, torso 31..44, short legs 44..56, boots 56..60: about 44% head, with room above for hats and horns */
 const bx=32+lean,ty=31+by,hip=44+by,hy=8+by,skin=sp.s;
 const leg=(hx,dx,up,col)=>{const fx2=hx+dx,fy=56-up;for(let y=hip;y<=fy;y++){const k=(y-hip)/Math.max(1,fy-hip);P(hx+(fx2-hx)*k-lw/2,y,lw,1,col)}const bw=(dir===2?8:6)+(F?-1:1);P(dir===2?fx2-2:fx2-bw/2,fy,bw,4,sp.f)};
 const longBody=sp.o==='robe'||sp.o==='dress';
 const legs=()=>{if(tuck){P(bx-7,hip,14,8,sp.b||sp.t);P(bx-8,hip+7,6,3,sp.f);P(bx+2,hip+7,6,3,sp.f);return}
  const c=sp.b||sp.t,gap=F?3:5,ll=dir===2?bx:bx-gap,rl=dir===2?bx:bx+gap;
  if(sp.o==='robe'){for(let y=hip;y<59;y++){const w=16+Math.round((y-hip)*.35);P(bx-w/2,y,w,1,sp.t)}if(sp.t2&&dir!==1)P(bx-1,hip,3,20,sp.t2===WHT?sp.t:sp.t2);P(bx-7+lDx*.3,58,6,3,sp.f);P(bx+1+rDx*.3,58,6,3,sp.f);return}
  if(dir===2){leg(rl,rDx,rUp,tint(c,.72));leg(ll,lDx,lUp,c)}else{leg(ll,lDx,lUp,c);leg(rl,rDx,rUp,c)}
  if(F&&sp.o!=='dress'&&dir!==2)P(bx-8,hip-1,16,4,c);
  if(sp.o==='dress'){for(let y=hip;y<hip+13;y++){const w=16+Math.round((y-hip)*.7);P(bx-w/2,y,w,1,sp.t)}}};
 /* male: broad shoulders and chest; female: narrower shoulders and a waist */
 const torso=()=>{const w=dir===2?(F?12:15):(F?15:20),x=bx-Math.floor(w/2),y=ty,h=13;if(F){P(x,y,w,8,sp.t);P(x+1,y+8,w-2,h-8,sp.t)}else P(x,y,w,h,sp.t);
  const front=dir!==1,mid=bx-1;
  switch(sp.o){
   case'coat':P(x-(dir===2?0:1),y+5,w+(dir===2?0:2),h+4,sp.t);if(front&&dir!==2){P(mid-1,y,4,h+4,sp.t2);P(mid,y,2,4,'#e8e4d8');P(mid,y+2,2,6,'#7a2a24');P(x+2,y,3,8,tint(sp.t,.82));P(x+w-5,y,3,8,tint(sp.t,.82))}break;
   case'ammo':P(x-(dir===2?0:1),y+5,w+(dir===2?0:2),h+4,sp.t);if(front&&dir!==2){P(mid-2,y,6,h,'#8a8780');for(let i=0;i<h;i++){const a1=x+1+i*.9,a2=x+w-3-i*.9;P(a1,y+i,3,1,'#3a2618');P(a2,y+i,3,1,'#3a2618');if(i%2===0){P(a1+1,y+i,1,1,sp.t2);P(a2+1,y+i,1,1,sp.t2)}}P(x,y+h-2,w,2,'#2a1a10');for(let i=1;i<w;i+=3)P(x+i,y+h-2,1,1,sp.t2);P(x,y,2,2,'#b8b4a8');P(x+w-2,y,2,2,'#b8b4a8')}else if(dir===2){for(let i=0;i<h;i++){P(mid-2+i*.4,y+i,3,1,'#3a2618');if(i%2===0)P(mid-1+i*.4,y+i,1,1,sp.t2)}P(x,y+h-2,w,2,'#2a1a10')}else{for(let i=0;i<h;i++){P(x+1+i*.9,y+i,3,1,'#3a2618');P(x+w-3-i*.9,y+i,3,1,'#3a2618')}P(x,y+h-2,w,2,'#2a1a10')}break;
   case'hoodie':if(front){P(x+3,y+7,w-6,5,sp.t2);P(mid,y,1,5,WHT);P(mid+2,y,1,5,WHT)}break;
   case'open':if(front)P(mid-2,y,6,h,sp.t2);break;
   case'vest':P(x+1,y+1,w-2,11,sp.t2);if(front&&sp.t2==='#d9a22a'){P(x+2,y+2,w-4,9,tint(sp.t,1.15));P(mid,y+3,3,6,sp.t2);P(mid-2,y+5,7,1,sp.t2)}break;
   case'hivis':P(x,y+3,w,2,sp.t2);P(x,y+8,w,2,sp.t2);P(bx-6,hip+8,12,2,sp.t2);break;
   case'belt':P(x,y+11,w,2,sp.t2===WHT?BLK:'#20222c');if(front){P(mid,y+11,3,2,sp.t2);P(mid-4,y+2,2,2,sp.t2)}break;
   case'ribs':if(front){P(mid,y,2,h,sp.t2);for(let i=1;i<h-2;i+=3)P(x+2,y+i,w-4,1,sp.t2)}else P(mid,y,2,h,sp.t2);break;
   case'stripes':for(let i=0;i<h;i+=3)P(x,y+i,w,1,sp.t2);if(front)P(x+3,y,w-6,4,'#2c3f7a');break;
   case'stripe2':if(front)P(mid,y,2,h,sp.t2);P(x,y,1,h,sp.t2);P(x+w-1,y,1,h,sp.t2);break;
   case'overalls':P(x+1,y+5,w-2,8,sp.t2);P(x+2,y,2,5,sp.t2);P(x+w-4,y,2,5,sp.t2);break;
   case'apron':if(front){P(x+3,y+2,w-6,11,sp.t2);P(bx-4,hip,9,7,sp.t2)}break;
   case'suit':if(front){P(mid-1,y,4,8,'#e8e4d8');P(mid,y+1,2,7,sp.t2==='#a01818'||sp.t2==='#7a3a8a'?sp.t2:'#a01818');P(mid-3,y+8,8,4,tint(sp.t,1.25))}break;
   case'sash':if(front)for(let i=0;i<12;i++)P(x+2+i,y+1+i,2,2,sp.t2);break;
   case'falcon':P(x,y,w,h,sp.t);if(front){P(x+2,y+1,w-4,9,sp.t2);for(let i=0;i<5;i++){P(mid-4+i,y+2+i,2,1,'#f0f4ff');P(mid+3-i,y+2+i,2,1,'#f0f4ff')}P(mid-4,y-1,10,3,sp.t2)}P(x,y+11,w,2,'#e8ecf4');P(x-3,y-1,6,5,'#e8ecf4');P(x+w-3,y-1,6,5,'#e8ecf4');P(x-2,y,4,1,'#ffffff');break;
   case'robe':if(front){P(mid,y,3,4,sp.t2);if(sp.t2!==WHT)P(mid,y,3,h,sp.t2);P(x,y+h-2,w,2,tint(sp.t,.8))}break;
   case'dress':if(front)for(let i=0;i<5;i++)P(mid-2+(i%2?4:0),y+i*2,2,1,sp.t2);P(x+3,y,w-6,3,sp.t2);break;
   default:if(front)P(mid,y,3,2,skin);
  }
  if(fx.includes('fur')){P(x-3,y-1,w+6,4,'#b8b4a8');P(x-2,y+2,4,2,'#d8d4c8');P(x+w-2,y+2,4,2,'#d8d4c8')}
  if(sp.pack&&dir!==0)P(dir===2?x-4:x+1,y+1,dir===2?5:12,10,sp.pack)};
 const sw2=F?8:11,sh=dir===2?[bx+1,ty+2]:[bx+sw2,ty+2],sh2=dir===2?[bx-2,ty+2]:[bx-sw2,ty+2],aw=F?4:6;
 const sleeve=sp.t,hand=skin==='#15161e'||skin==='#10101c'||skin==='#14142a'||skin==='#10121a'||skin==='#15201c'?'#c8d0c8':skin;
 const shine=e=>{P(e[0]-4,e[1]-9,8,8,'#fff6c0');P(e[0]-1,e[1]-13,2,16,'#ffffff');P(e[0]-7,e[1]-6,14,2,'#ffffff')};
 /* a bow: the left hand on its grip, the right hand on the string, as in ladyFrame */
 const sd=dir===2,bow=sp.w==='bow'&&!gone,BH=bow&&bowPose(sd,anim,f,Math.cos(f/WALK_N*TAU)),bowP=sd?[bx+(BH&&BH.w<.7?5:3),ty+2]:sh2,strP=left?sh2:sh,bw=BH&&BH.w+BH.e*.55,ba=BH&&(sd?BH.t:Math.PI-BH.t),
  bowArm=far=>{const e=L(bowP[0],bowP[1],sd?bw:Math.PI-bw,11,aw,tint(sleeve,far&&sd?.8:1));drawWeaponSprite(g,'bow',e[0],e[1],ba,sp.wc,hand,BH.p>0?BH.p:false,sp.lv);P(e[0]-2,e[1]-1.5,4,3,hand)},
  strArm=far=>{const c=tint(sleeve,far&&sd?.8:1);let e;if(BH.p>0){const w=sd?bw:Math.PI-bw,n=bowNock(bowP[0]+Math.cos(w)*11,bowP[1]+Math.sin(w)*11,ba,BH.p),k=sd?[strP[0]-8,strP[1]+4]:[(strP[0]+n[0])/2+2,strP[1]+6],go=(u,v)=>L(u[0],u[1],Math.atan2(v[1]-u[1],v[0]-u[0]),Math.hypot(v[0]-u[0],v[1]-u[1]),aw,c);go(strP,k);go(k,n);e=n}
   else e=L(strP[0],strP[1],anim==='attack'||anim==='beam'?(sd?2.5:.35):far?aB:aF,11,aw,c);P(e[0]-2,e[1]-1,4,4,hand);if(glint)shine(e)};
 const armFar=()=>{if(bow){if(left)strArm(1);else bowArm(1);return}const e=L(sh2[0],sh2[1],aB,10,aw,tint(sleeve,dir===2?.8:1));P(e[0]-2,e[1]-1,4,4,hand);if(sp.w==='fist'){if(sp.lv)drawWeaponSprite(g,'fist',e[0],e[1]+1,aB,sp.wc,hand,atk,sp.lv);else P(e[0]-3,e[1]-2,7,7,sp.wc||hand)}if(sp.off&&!gone)drawWeaponSprite(g,sp.off,e[0],e[1],aB,sp.wc,hand,atk,sp.lv)};
 const armNear=()=>{if(bow){if(left)bowArm(0);else strArm(0);return}const e=L(sh[0],sh[1],aF,11,aw,sleeve);P(e[0]-2,e[1]-1,4,4,hand);const wv=gone?null:sp.wv||sp.w;if(wv)drawWeaponSprite(g,wv,e[0],e[1],aF,sp.wc,hand,atk,sp.lv);if(glint)shine(e)};
 const cape=()=>{if(!sp.cp)return;if(dir===0){P(bx-11,ty+1,22,24,sp.cp);P(bx-11,ty+23,4,3,sp.cp);P(bx+7,ty+23,4,3,sp.cp)}else if(dir===2)P(bx-11,ty+1,7,25,sp.cp)};
 const wings=()=>{if(!fx.includes('wings'))return;const wc='rgba(220,230,240,.75)';for(const s of dir===2?[-1]:[-1,1]){for(let i=0;i<14;i++){const w=Math.round(9*Math.sin(i/14*Math.PI));P(s<0?bx-8-i:bx+8+i-1,ty-6+i*.4,1,w+4,wc)}}};
 const quiver=()=>{if(sp.w!=='bow')return;if(dir===0||dir===1){P(bx+5,ty-9,6,17,'#6a4a2a');P(bx+5,ty-9,6,2,'#4a3018');[0,2,4].forEach(i=>{P(bx+5+i,ty-13,1,4,'#8a6a40');P(bx+4+i,ty-15,3,3,'#e8e4d8')})}else{P(bx-9,ty-6,5,15,'#6a4a2a');[0,2].forEach(i=>P(bx-9+i,ty-10,3,3,'#e8e4d8'))}};
 const head=()=>drawHead(g,P,E,sp,dir,bx+(dir===2?1:0),hy,blink);
 const stow=at=>{if(!gone)return;const id=sp.wv||sp.w;if(stowWhen(id,dir)===at)stowDraw(g,id,sp,dir,bx,ty,hip,hand);if(sp.off&&stowWhen(sp.off,dir)===at)stowDraw(g,sp.off,sp,dir,bx,ty,hip,hand,-1)};
 if(dir===1){quiver();armNear();armFar();legs();torso();stow('hip');if(sp.cp)P(bx-11,ty+1,22,25,sp.cp);head();wings();stow('back')}
 else if(dir===2){wings();cape();quiver();armFar();legs();torso();stow('hip');head();stow('back');armNear()}
 else{/* from the front an archer's left hand is on the right of the picture */const arms=q=>{if(!bow)return q();g.save();g.translate(2*bx,0);g.scale(-1,1);q();g.restore()};stow('back');wings();arms(quiver);cape();legs();torso();stow('hip');head();arms(armFar);arms(armNear)}
 return edgePass(g,cv)}
/* outline, then a light top edge and a dark bottom edge on every shape: three tones per colour */
function edgePass(g,cv){const im=g.getImageData(0,0,FS,FS),d=im.data,o=new Uint8ClampedArray(d),S=FS*4;
 for(let y=0;y<FS;y++)for(let x=0;x<FS;x++){const i=(y*FS+x)*4;
  if(d[i+3]>200){if(y>0&&d[i-S+3]<40){for(let k=0;k<3;k++)o[i+k]=Math.min(255,d[i+k]*1.14+14)}else if(y<FS-1&&d[i+S+3]<40){for(let k=0;k<3;k++)o[i+k]=d[i+k]*.76}continue}
  if(d[i+3])continue;
  if((x>0&&d[i-1]>200)||(x<FS-1&&d[i+7]>200)||(y>0&&d[i-S+3]>200)||(y<FS-1&&d[i+S+3]>200)){o[i]=12;o[i+1]=13;o[i+2]=20;o[i+3]=255}}
 d.set(o);g.putImageData(im,0,0);
 return cv}
function shade(hex){if(hex.length!==7)return hex;const n=parseInt(hex.slice(1),16),f=.72,r=(n>>16)*f|0,g=((n>>8)&255)*f|0,b=(n&255)*f|0;return'#'+((1<<24)+(r<<16)+(g<<8)+b).toString(16).slice(1)}
/* Frame counts for the smooth cycles, and how game timers pick a frame. A stride is 4 units of walk. */
const WALK_N=8,ATTACK_N=5;
const walkFrame=w=>((Math.floor((w||0)*WALK_N/4)%WALK_N)+WALK_N)%WALK_N;
/* standing: breathing, slower for the women drawn anew, who now and then put a hand to their hair */
const idleFrame=(name,t)=>{const sp=SPECS[name];return sheetOf(name)?Math.floor(t*1.6)%4:sp&&sp.fig?Math.floor(t*1.3)%2+(t%9.4>7.7?2:0):Math.floor(t*2.4)%2};
const attackFrame=q=>Math.max(0,Math.min(ATTACK_N-1,Math.floor(q*ATTACK_N)));
/* Enemies keep their own timers: a wind-up shows the first pose, the strike plays the rest. */
const ENEMY_STRIKE=.2,enemyAttackFrame=e=>e.wind>0?0:Math.min(ATTACK_N-1,1+Math.floor((1-Math.max(0,e.atkShow)/ENEMY_STRIKE)*(ATTACK_N-1)));
const FRAMES=new Map();
/* A solid red copy of a frame, for the stagger flash */
const RED=new WeakMap();
/* The Shade's look: the same frame sunk into violet-black, with a faint cold rim (cached per frame) */
const SHADE_FR=new WeakMap();
function darkFrame(im){let r=SHADE_FR.get(im);if(!r){r=document.createElement('canvas');r.width=im.width;r.height=im.height;const g=r.getContext('2d');g.drawImage(im,0,0);g.globalCompositeOperation='source-atop';g.fillStyle='rgba(14,6,22,.8)';g.fillRect(0,0,r.width,r.height);g.globalCompositeOperation='lighter';g.globalAlpha=.18;g.drawImage(im,0,-1);g.globalAlpha=1;SHADE_FR.set(im,r)}return r}
function redFrame(im){let r=RED.get(im);if(!r){r=document.createElement('canvas');r.width=im.width;r.height=im.height;const g=r.getContext('2d');g.drawImage(im,0,0);g.globalCompositeOperation='source-atop';g.fillStyle='rgba(255,46,46,.85)';g.fillRect(0,0,r.width,r.height);RED.set(im,r)}return r}
/* wpn: the weapon in hand, with its level after a star when it has one ('sword*7', wpnLv). dir: 0 from the front, 1 from behind, 2 from the side, 3 from the side for a
   picture that will be flipped, so the left hand is the left one there too: only an archer has one of those, for all others it is the same picture as 2 */
/* villagers and minions drawn anew (three/people.js) have every frame in one picture made from their 3D body (PEOPLE_PICS, from build.py; tools/body-pictures.html):
   4 standing, 8 walking, 5 striking, 1 hit, in 3 rows: front, back, side. It is fetched when one is first seen; until it is here, and if it never comes, the old
   frames are drawn. Their cells are larger than a hero's frame, for what they hold: whoever draws one goes by the width and height of the picture, its feet 3 above the bottom */
const SHEET={w:104,h:88,at:{idle:[0,4],walk:[4,8],run:[4,8],attack:[12,5],hit:[17,1],dead:[17,1]}},SHEETS=new Map(),sheetOf=name=>typeof PEOPLE_PICS==='object'&&PEOPLE_PICS[name];
function sheetFrame(name,dir,anim,f){let s=SHEETS.get(name);if(!s){s={img:new Image(),cells:new Map()};s.img.src=PEOPLE_PICS[name];SHEETS.set(name,s)}if(!s.img.complete||!s.img.naturalWidth)return null;
 const [a,n]=SHEET.at[anim]||SHEET.at.idle,i=(dir===3?2:dir)*18+a+((f|0)%n+n)%n;let c=s.cells.get(i);if(!c){c=document.createElement('canvas');c.width=SHEET.w;c.height=SHEET.h;c.getContext('2d').drawImage(s.img,-(i%18)*SHEET.w,-Math.floor(i/18)*SHEET.h);s.cells.set(i,c)}return c}
function frame(name,dir,anim,f,wpn){if(sheetOf(name)){const c=sheetFrame(name,dir,anim,f);if(c)return c}const k=name+'|'+dir+'|'+anim+'|'+f+'|'+(wpn||'');let c=FRAMES.get(k);if(!c){let sp=SPECS[name]||SPECS.Tourist;if(wpn){const [wn,hol]=wpn.split('~'),[w0,l0]=wn.split('*'),rw=w0==='fists'?'fist':w0;sp=Object.assign({},sp,{w:rw,lv:+l0||0,hol:hol===undefined||rw==='fist'?undefined:+hol,wc:sp.w===rw?sp.wc:undefined},rw==='hellfire'?{wv:undefined}:{})}c=dir===3&&sp.w!=='bow'?frame(name,2,anim,f,wpn):buildFrame(sp,dir,anim,f);FRAMES.set(k,c)}return c}
const flipDir=(dir,flip)=>dir===2&&flip?3:dir;
const dirOf=a=>{const c=Math.cos(a),s=Math.sin(a);return Math.abs(c)>=Math.abs(s)*.9?2:(s<0?1:0)};
/* 64 px frames drawn 1.2x keep the same on-screen size as the old 48 px frames drawn 1.6x */
const PS=1.2;
/* mo: smooth motion added while drawing, so it moves every frame instead of in pose steps.
   dx, dy: offset · rot: lean about the feet · sx, sy: squash and stretch about the feet. */
/* Pixel 3D sets these: blitHook turns a sprite into a 3D card, shadowTo sends ground shadows to its decal layer */
let blitHook=null,shadowTo=null,blitSink=0,blitDark=false;
function blit(c2,name,x,y,dir,anim,f,flip,rot,alpha,wpn,size=1,mo){
  if(blitHook&&blitHook(c2,name,x,y,dir,anim,f,flip,rot,alpha,wpn,size,mo))return;
  // wading: hide what is under the waterline
  if(blitSink>0){c2.save();c2.beginPath();c2.rect(x-120,y-260,240,260-blitSink);c2.clip();try{blit0(c2,name,x,y,dir,anim,f,flip,rot,alpha,wpn,size,mo)}finally{c2.restore()}return}
  blit0(c2,name,x,y,dir,anim,f,flip,rot,alpha,wpn,size,mo)}
function blit0(c2,name,x,y,dir,anim,f,flip,rot,alpha,wpn,size=1,mo){
  let im=frame(name,flipDir(dir,flip),anim,f,wpn);if(blitDark)im=darkFrame(im);if(mo&&mo.red)im=redFrame(im);c2.save();c2.imageSmoothingEnabled=false;c2.translate(x,y);
  if(mo){c2.translate(mo.dx||0,mo.dy||0);if(mo.rot)c2.rotate(mo.rot);if(mo.sx||mo.sy)c2.scale(mo.sx||1,mo.sy||1)}
  if(size!==1)c2.scale(size,size);if(flip)c2.scale(-1,1);
  if(rot){c2.translate(0,-19*PS);c2.rotate(rot);c2.translate(0,19*PS)}
  if(alpha!==undefined)c2.globalAlpha=alpha;
  c2.drawImage(im,-im.width/2*PS,(3-im.height)*PS,im.width*PS,im.height*PS);c2.restore();
}
