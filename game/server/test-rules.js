'use strict';
/* Rules with several players, no network. Run with: node test-rules.js */
const s=require('./sim'),assert=require('assert');let n=0;const ok=(c,m)=>{assert.ok(c,m);n++;console.log('  ok  '+m)};
const T=s.test,mk=()=>({clients:new Map(),ev:null});
/* Map size comes from the rules (stages are 156×110) */
const MW_=s.test.MW,MH_=s.test.MH;
/* Older boss tests script exact fights, so the once-per-fight final attack stays off until its own tests */
s.test.FINAL.on=false;
/* The bands that wait on the hills stay away until their own test: they walked into fights that have nothing to do with them */
const HILL_NEAR=s.test.HILLS.near;s.test.HILLS.near=0;/* nor wander animals into them */const BEASTS=s.test.FAUNA.kinds;s.test.FAUNA.kinds={};
const room=mk(),a=s.createRoom(room,'Detective',null,'A'),b=s.addPlayer(room,'Firefighter',null,'B');const G=()=>T.G;
/* Several tests park an enemy 40 units east of a player. Require an open neighbour so a wall cannot make the case impossible. */
const openEast=()=>{const W=G().w;return W.open.find(c=>c%MW_<MW_-1&&!W.map[c+1]&&Math.hypot((c%MW_+.5)*40-G().safe.x,((c/MW_|0)+.5)*40-G().safe.y)>500)};
/* Flat dry ground round a spot: maps are random, and a wall, water (its border stops a walker) or thicket in the way would fail a test by chance */
const flat=(x,y,rx=14,ry=8)=>{const W=G().w,cx=x/40|0,cy=y/40|0;for(let j=Math.max(1,cy-ry);j<=Math.min(MH_-2,cy+ry);j++)for(let i=Math.max(1,cx-rx);i<=Math.min(MW_-2,cx+rx);i++){const k=j*MW_+i;W.map[k]=0;W.ground[k]=0;W.thicket[k]=0}
  /* trunks, posts and other heavy things too: until 2026-12-24 one stood in the way now and then */const S=T.hardSet();if(S)for(const L of S.grid.values())for(let i=L.length-1;i>=0;i--)if(Math.abs((L[i].x/40|0)-cx)<=rx+1&&Math.abs((L[i].y/40|0)-cy)<=ry+1)L.splice(i,1)};
const step=(k=1)=>{for(let i=0;i<k;i++){s.step(room,1/30);room.ev.length=0}};
T.enter(room);
const cityA=T.genCitySeeded(12345),cityB=T.genCitySeeded(12345);ok(cityA.boss.x===cityB.boss.x&&cityA.boss.y===cityB.boss.y&&Buffer.from(cityA.map).equals(Buffer.from(cityB.map)),'party runner reconstructs a seeded map deterministically');
ok(new Set(G().players.map(p=>p.id)).size===2,'two players, different ids');
const solo=mk(),sp=s.createRoom(solo,'Detective',null,'S');T.enter(solo);const soloHp=G().enemies[0].maxHp/ T.MOB[G().enemies[0].mob].hp;T.enter(room);
// Membership changes rescale living enemies without changing their life percentage.
const scaleRoom=mk(),scalePlayers=[s.createRoom(scaleRoom,'Detective',null,'Scale')];T.enter(scaleRoom);T.summonBoss();const boss=G().boss,minion=G().enemies.find(e=>e.mob),baseBossHp=boss.maxHp,baseBossDmg=boss.dmg,baseMinionHp=minion.maxHp,baseMinionDmg=minion.dmg;boss.hp*=.37;minion.hp*=.6;
for(let i=1;i<4;i++){scalePlayers.push(s.addPlayer(scaleRoom,'Detective',null,'Scale'));T.enter(scaleRoom);ok(Math.abs(boss.maxHp/baseBossHp-[1,2,4,8][i])<1e-8&&Math.abs(boss.dmg/baseBossDmg-[1,2,4,8][i])<1e-8&&Math.abs(boss.hp/boss.maxHp-.37)<1e-8,'boss scales on join '+(i+1));ok(Math.abs(minion.maxHp/baseMinionHp-[1,1.6,2.2,2.8][i])<1e-8&&minion.dmg===baseMinionDmg&&Math.abs(minion.hp/minion.maxHp-.6)<1e-8,'minion scales on join '+(i+1));ok(T.quota(1)===Math.ceil(8*[1,1.4,1.8,2.2][i]),'quota scales for '+(i+1));ok(Math.abs(T.bossUltDamage(boss,0)/boss.maxHp*(i+1)-.04)<1e-10,'ultimates share boss percent damage for '+(i+1))}
for(let i=3;i>0;i--){s.removePlayer(scaleRoom,scalePlayers[i]);T.enter(scaleRoom);ok(Math.abs(boss.maxHp/baseBossHp-[1,2,4,8][i-1])<1e-8&&Math.abs(boss.hp/boss.maxHp-.37)<1e-8,'boss rescales on leave to '+i)}
ok(T.quota(1)===8,'solo quota unchanged');T.enter(solo);ok(G().players.length===1&&G().enemies[0].maxHp/T.MOB[G().enemies[0].mob].hp===soloHp,'another room is untouched');T.enter(room);
// Citizen fear belongs to the player responsible, including when another ally is closer.
T.enter(room);const witness={x:a.x+70,y:a.y},victim=G().npcs[0];G().p=a;T.hitNpc(victim,1e9,0,true);b.x=witness.x+10;b.y=witness.y;ok(a.killerT===45&&!b.killerT,'civilian kill marks only its owner');ok(T.fearedPlayer(witness)===a,'citizen fears the killer even when an ally is closer');a.x=witness.x+200;ok(!T.fearedPlayer(witness),'citizen does not fear an innocent nearby ally');a.killerT=b.killerT=0;
// Objective NPCs can use a display name without a matching art spec.
{const c={name:'Scout',art:'Tourist',x:a.x+20,y:a.y,r:9,hp:1,maxHp:40,wounded:true};G().npcs=[c];G().p=a;T.hitNpc(c,10,0,true);ok(!c.dead&&c.hp===1&&!c.kx&&a.killerT===0,'the wounded scout cannot be hurt or knocked away before it is revived');c.wounded=false;T.hitNpc(c,10,0,true);ok(c.dead&&a.killerT===45,'killing the scout after it is revived uses fallback art and credits the player');a.killerT=0}
// Attack credit
a.x=G().safe.x;a.y=G().safe.y;
const e=G().enemies.find(x=>x.kind==='rival');e.x=a.x+30;e.y=a.y;e.hp=1;a.input.ax=a.x+30;a.input.ay=a.y-22;a.input.l=true;const ka=a.kills,kb=b.kills,xb=b.xp,la=b.lvl;
for(let i=0;i<20&&a.kills===ka;i++){e.x=a.x+30;e.y=a.y;step()}a.input.l=false;
ok(a.kills===ka+1&&b.kills===kb,'the kill goes to the player who made it');ok(b.xp>xb||b.lvl>la,'both players earn the experience');ok(a.combo===1&&b.combo===0,'combo belongs to the killer only');
// Enemy targets nearest
const f=G().enemies.find(x=>x.kind==='rival'&&!x.dead);G().enemies=[f];{const c=openEast();b.x=(c%MW_+.5)*40;b.y=((c/MW_|0)+.5)*40}a.x=G().safe.x;a.y=G().safe.y;a.hp=a.s.maxHp;f.x=b.x+40;f.y=b.y;f.aware=true;f.a.melee=true;f.method='melee';f.cd=0;f.wind=0;f.dmg=5;const ha=a.s.maxHp;b.inv=0;b.hp=b.s.maxHp;
const hb=b.hp;let hurtB=false;for(let i=0;i<60&&!hurtB;i++){f.x=b.x+24;f.y=b.y;G().enemies=[f];step();b.inv=0;hurtB=b.hp<hb}ok(hurtB&&a.hp===ha,'enemies hit the player beside them, not the far one');
// Downed, revive, repeat penalty and bleed-out.
T.enter(room);G().enemies=[];a.x=G().safe.x;a.y=G().safe.y;b.x=a.x+30;b.y=a.y;b.hp=1;b.inv=0;b.gold=100;G().p=b;T.hurtPlayer(9999);ok(b.deadT===20&&b.hp===0&&b.gold===100,'downed for 20 seconds without losing gold');
const oldX=b.x;b.input.x=1;step(15);b.input.x=0;ok(b.x>oldX,'downed players can crawl');b.x=a.x+30;b.y=a.y;
for(let i=0;i<100&&b.deadT>0;i++){if(i%6===0)a.actions.push({n:'revive',v:true});step()}ok(b.deadT===0&&b.hp>=b.s.maxHp*.35&&b.hp<b.s.maxHp*.36&&b.inv>0,'ally revives at 35 percent life');ok(a.achievements.revive&&!b.achievements.revive,'only the player who revives an ally earns the achievement');
T.enter(room);G().p=b;b.inv=0;T.hurtPlayer(9999);ok(b.deadT===15,'a repeat down within 60 seconds shortens bleed-out');a.actions.push({n:'revive',v:true});step(8);const progress=a.reviveProgress;a.x=b.x+200;step(1);ok(progress>0&&a.reviveProgress===0,'moving away cancels revive progress');
b.deadT=.01;step(1);ok(b.respawnT>0&&b.gold===80,'bleed-out starts respawn and costs gold');step(241);ok(b.respawnT===0&&b.hp===b.s.maxHp,'bleed-out respawns at the safehouse');
// Solo Second Wind is once per stage and costs no gold.
const wind=mk(),wp=s.createRoom(wind,'Detective',null,'Wind');T.enter(wind);G().mp=false;G().enemies=[];wp.gold=100;wp.hp=1;wp.inv=0;T.hurtPlayer(9999);ok(wp.deadT===3&&wp.gold===100,'solo Second Wind starts without gold loss');for(let i=0;i<91;i++){s.step(wind,1/30);wind.ev.length=0}ok(wp.deadT===0&&wp.hp>0&&wp.secondWind,'Second Wind revives once');ok(!wp.achievements.revive,'automatic self-revive does not earn the ally achievement');const onlineSolo=mk(),os=s.createRoom(onlineSolo,'Detective',null,'Solo');T.enter(onlineSolo);G().enemies=[];os.hp=1;os.inv=0;T.hurtPlayer(9999);ok(os.windDown&&os.deadT===3,'one online player also gets Second Wind');for(let i=0;i<91;i++)s.step(onlineSolo,1/30);ok(os.hp>0&&!os.deadT,'online Second Wind revives');T.enter(room);
// Medic range and speed, Scout dragging, and checked revive input.
const rr=mk(),med=s.createRoom(rr,'Exorcist',null,'Medic'),down=s.addPlayer(rr,'Detective',null,'Down'),scout=s.addPlayer(rr,'Vigilante',null,'Scout');T.enter(rr);G().enemies=[];med.x=G().safe.x;med.y=G().safe.y;down.x=med.x+90;down.y=med.y;scout.x=med.x+300;scout.y=med.y;G().p=down;down.hp=1;down.inv=0;T.hurtPlayer(9999);
med.actions.push({n:'revive',v:'true'});s.step(rr,1/30);ok(!med.reviveHold&&!med.reviveProgress,'non-boolean revive input is rejected');for(let i=0;i<47&&down.deadT>0;i++){if(i%6===0)med.actions.push({n:'revive',v:true});s.step(rr,1/30)}ok(down.deadT===0,'Medic revives from 90 units in 1.5 seconds');
T.enter(rr);G().p=down;down.inv=0;T.hurtPlayer(9999);med.x=down.x+300;scout.x=down.x-20;scout.y=down.y;scout.input.x=-1;const sx=scout.x,dx=down.x;for(let i=0;i<9;i++){if(i%6===0)scout.actions.push({n:'revive',v:true});s.step(rr,1/30)}scout.input.x=0;ok(scout.x<sx&&down.x<dx&&Math.abs((scout.x-sx)-(down.x-dx))<.1,'Scout drags an ally while reviving');
T.enter(rr);down.inv=0;const before=down.deadT;G().p=down;T.hurtPlayer(1);ok(Math.abs(down.deadT-(before-3))<.01,'a hit shortens the bleed-out timer');T.enter(room);
// Two simultaneous revivers do not revive the same ally twice or keep stale progress.
{const r=mk(),a=s.createRoom(r,'Detective',null,'R1'),b=s.addPlayer(r,'Guardian',null,'Down'),c=s.addPlayer(r,'Firefighter',null,'R2');T.enter(r);G().enemies=[];for(const p of [a,b,c]){p.x=G().safe.x;p.y=G().safe.y}b.deadT=10;b.hp=0;a.reviveTarget=c.reviveTarget=b.id;a.reviveProgress=c.reviveProgress=.999;a.actions.push({n:'revive',v:true});c.actions.push({n:'revive',v:true});s.step(r,1/30);ok(!b.deadT&&b.hp>=b.s.maxHp*.35&&b.hp<b.s.maxHp*.36&&!c.reviveProgress&&!c.reviveTarget,'simultaneous revivers finish once and clear the second target')}
// Hope is shared and a wipe retries the latest available checkpoint.
const hr=mk(),h1=s.createRoom(hr,'Detective',null,'H1'),h2=s.addPlayer(hr,'Firefighter',null,'H2');T.enter(hr);G().enemies=[];ok(G().hope===4&&G().hopeMax===4,'two-player party starts with four Hope');h1.deadT=.001;h1.hp=0;s.step(hr,1/30);ok(G().hope===3&&h1.respawnT>0,'bleed-out spends one shared Hope');
G().hopeSpent=4;G().hope=0;const h3=s.addPlayer(hr,'Detective',null,'H3');T.enter(hr);ok(G().hope===1&&G().hopeMax===5,'joining changes capacity while preserving spent Hope');s.removePlayer(hr,h3);T.enter(hr);ok(G().hope===0&&G().hopeMax===4,'leaving preserves spent Hope');const h4=s.addPlayer(hr,'Detective',null,'H4');T.enter(hr);ok(G().hope===1,'rejoining cannot erase spent Hope');s.removePlayer(hr,h4);T.enter(hr);
h1.respawnT=0;h1.deadT=.001;h2.deadT=0;h2.hp=h2.s.maxHp;s.step(hr,1/30);ok(h1.respawnT>0&&G().hope===0,'zero Hope does not wipe while an ally is standing');
T.enter(hr);G().killsStage=5;h1.respawnT=5;h2.deadT=.001;h2.hp=0;const lvl=h2.lvl,xp=h2.xp;s.step(hr,1/30);ok(G().hope===4&&G().killsStage===0&&h1.hp===h1.s.maxHp&&h2.hp===h2.s.maxHp,'wipe resets stage checkpoint and refills Hope');ok(h2.lvl===lvl&&h2.xp===xp&&!h1.deadT&&!h1.respawnT,'wipe keeps progress and clears downed states');
T.enter(hr);G().gate.open=true;G().killsStage=15;T.summonBoss();G().boss.hp*=.2;G().hope=0;G().hopeSpent=G().hopeMax;h1.deadT=2;h1.hp=0;h2.deadT=.001;h2.hp=0;G().shots.push({x:1,y:1,vx:0,vy:0,life:10,from:'e'});G().hazards.push({x:1,y:1,t:10,from:'e'});s.step(hr,1/30);ok(!G().boss&&G().gate.open&&G().killsStage===15&&G().hope===4,'boss wipe restores the gate checkpoint');ok(!G().shots.length&&!G().hazards.length&&!T.blocked(h1.x,h1.y,h1.r)&&!T.blocked(h2.x,h2.y,h2.r),'retry clears threats and places players on walkable ground');h1.x=G().gate.x;h1.y=G().gate.y;s.step(hr,1/30);ok(!!G().boss&&G().boss.hp===G().boss.maxHp,'party can start a fresh boss after a wipe');T.enter(room);
// Auras cover both rosters, affect nearby allies, and stop when their owner is down.
const ar=mk(),ap=s.createRoom(ar,'Detective',null,'Aura'),aq=s.addPlayer(ar,'Vigilante',null,'Scout');T.enter(ar);G().enemies=[];for(const side of Object.values(T.ROSTER))for(const ch of Object.keys(side))assert.ok(T.auraOf({char:ch}),'aura for '+ch);ok(true,'every hero and villain has an aura');ap.x=G().safe.x;ap.y=G().safe.y;aq.x=ap.x+100;aq.y=ap.y;ok(T.auraHas(ap,'scout')&&T.auraHas(aq,'shooter'),'auras apply to nearby allies and owner');aq.x=ap.x+400;ok(!T.auraHas(ap,'scout'),'auras do not reach distant allies');aq.x=ap.x+30;aq.deadT=10;ok(!T.auraHas(ap,'scout'),'a downed owner does not project an aura');aq.deadT=0;G().p=aq;ok(Math.abs(T.dmgMul()-1.08)<1e-9,'Marksman aura increases allied damage');aq.magicT=20;ok(Math.abs(T.dmgMul()-2.16)<1e-9,'Magic Pill doubles damage alongside Marksman aura');aq.magicT=0;ok(Math.abs(T.dmgMul()-1.08)<1e-9,'Magic Pill damage bonus ends when its timer expires');const bruiser=s.addPlayer(ar,'Guardian',null,'Bruiser');T.enter(ar);bruiser.x=ap.x;bruiser.y=ap.y;ap.x=bruiser.x+30;ap.y=bruiser.y;ap.s.armor=0;ap.hp=ap.s.maxHp;ap.inv=0;G().p=ap;T.hurtPlayer(100);ok(Math.abs(ap.s.maxHp-ap.hp-92)<1e-8,'Bruiser aura reduces allied damage');s.removePlayer(ar,bruiser);T.enter(ar);
// Upgrade actions check ownership, safety, affordability and the tier cap.
ap.gold=500;ap.nearSafe=false;ap.actions.push({n:'upgrade',v:'pistol'});s.step(ar,1/30);ok(!T.upgradeLevel(ap,'pistol')&&ap.gold===500,'upgrade is rejected away from the safehouse');ap.nearSafe=true;ap.actions.push({n:'upgrade',v:'__proto__'},{n:'upgrade',v:{id:'pistol'}},{n:'upgrade',v:'axe'});s.step(ar,1/30);ok(ap.gold===500&&!T.upgradeLevel(ap,'pistol'),'invalid and unowned upgrades are rejected');ap.gold=1000;ap.nearSafe=true;ap.actions.push({n:'upgrade',v:'pistol'});s.step(ar,1/30);ok(T.upgradeLevel(ap,'pistol')===1&&ap.gold===840,'first upgrade costs gold');ap.nearSafe=true;ap.actions.push({n:'upgrade',v:'pistol'});s.step(ar,1/30);ok(T.upgradeLevel(ap,'pistol')===2&&ap.gold===300,'second upgrade costs gold');ap.nearSafe=true;ap.actions.push({n:'upgrade',v:'pistol'});s.step(ar,1/30);ok(ap.gold===300&&T.upgradeLevel(ap,'pistol')===2,'third upgrade requires enough gold');
T.enter(ar);G().p=ap;ap.cd.slash=0;ap.weapon='pistol';G().shots=[];T.doAttack();ok(G().shots.length===5,'tier two gun fires a five-shot cone');ap.weapons.push('knife');ap.weapon='knife';ap.face=0;ap.cd.slash=0;const target=s.test.G.enemies[0]||{kind:'rival',x:0,y:0,r:13,hp:10000,maxHp:10000,kx:0,ky:0};target.x=ap.x+Math.cos(1.35)*45;target.y=ap.y+Math.sin(1.35)*45;target.hp=10000;G().enemies=[target];T.doAttack();ok(target.hp===10000,'unupgraded swing misses outside its arc');ap.weaponUpgrades.knife=2;ap.cd.slash=0;T.doAttack();ok(target.hp<10000,'upgraded swing hits inside its wider arc');ap.weapons.push('book');ap.weapon='book';ap.weaponUpgrades.book=2;ap.mana=ap.s.maxMana;ap.cd.slash=0;G().shots=[];T.doAttack();ok(G().shots.length===3&&G().shots.every(x=>x.blast===68),'upgraded spell spreads larger blasts');const saved=s.saveOf(ap),reload=mk(),reloaded=s.createRoom(reload,'Detective',saved,'Reload');ok(reloaded.weaponUpgrades.pistol===2,'weapon upgrades survive a save round trip');T.enter(room);
// Later tiers use the same checked purchase and save path for weapons and signature moves.
for(const [ch,id] of [['Detective','pistol']]){const r=mk(),p=s.createRoom(r,ch,null,'Later tiers');T.enter(r);G().enemies=[];p.gold=200000;p.weaponUpgrades[id]=0;for(const [tier,cost] of [[1,160],[2,540],[3,1200],[4,2250],[5,3900],[6,6300],[7,9600],[8,14400],[9,21000],[10,29700]]){const gold=p.gold;p.nearSafe=true;p.actions.push({n:'upgrade',v:id});s.step(r,1/30);ok(T.upgradeLevel(p,id)===tier&&p.gold===gold-cost,ch+' buys tier '+tier+' at the expected cost')}const gold=p.gold;p.nearSafe=true;p.actions.push({n:'upgrade',v:id});s.step(r,1/30);ok(T.upgradeLevel(p,id)===10&&p.gold===gold,ch+' cannot buy beyond level ten');if(id==='signature'){T.enter(r);G().p=p;const max=['small','moderate','special'].map(move=>T.moveDamage(p,'',move));p.weaponUpgrades[id]=0;ok(['small','moderate','special'].every((move,i)=>Math.abs(max[i]/T.moveDamage(p,'',move)-3)<1e-9),ch+' level ten triples all signature moves');p.weaponUpgrades[id]=10}const q=s.createRoom(mk(),ch,s.saveOf(p),'Reload');ok(T.upgradeLevel(q,id)===10,ch+' retains level ten after saving')}
// Later ranged tiers strengthen existing volleys without adding projectile count.
{const r=mk(),p=s.createRoom(r,'Inventor',null,'Late ranged');T.enter(r);G().p=p;G().enemies=[];p.weapons.push('book','pistol');for(const [id,powers,radii] of [['pistol',[.34,.38,.42,.45,.48,.51,.54,.6],null],['book',[.5,.55,.6,.64,.68,.72,.76,.85],[72,76,80,84,88,92,96,104]]])for(let tier=3;tier<=10;tier++){p.weapon=id;p.weaponUpgrades[id]=tier;p.cd.slash=0;p.mana=p.s.maxMana;G().shots=[];const base=T.weaponDamage(id)*T.dmgMul();T.doAttack();ok(G().shots.length===(id==='pistol'?5:3)&&G().shots.every(x=>Math.abs(x.dmg/base/T.WEAPONS[id].tap-powers[tier-3])<1e-9&&(!radii||x.blast===radii[tier-3])) ,id+' tier '+tier+' fires its balanced volley')}}
// Projectile appearance belongs to the fired shot and reaches all nearby clients.
{const r=mk(),p=s.createRoom(r,'Inventor',null,'Projectile tiers'),q=s.addPlayer(r,'Firefighter',null,'Observer'),sync=require('./sync');T.enter(r);G().p=p;G().enemies=[];q.x=p.x+20;q.y=p.y;p.weapons.push('book','pistol');for(const id of ['pistol','book'])for(const tier of [0,1,2,3,4,5,6,7,8,9,10]){p.weapon=id;p.weaponUpgrades[id]=tier;p.cd.slash=0;p.mana=p.s.maxMana;G().shots=[];T.doAttack();p.weaponUpgrades[id]=0;const snap=sync.snapshot(r,q,sync.newClient(),1),shots=snap.h&&snap.h[0];ok(shots&&shots.length>0&&shots.every(x=>(x.tier||0)===tier)&&G().shots.every(x=>x.tier===tier),id+' tier '+tier+' is fixed on projectiles and sent online')}}
// Late melee and signature damage share the same progression, while swing coverage remains bounded.
{const r=mk(),p=s.createRoom(r,'Detective',null,'Late melee');T.enter(r);G().p=p;p.weapons.push('knife');p.weapon='knife';G().enemies=[];for(const [tier,mul] of [[3,1.7],[4,1.9],[5,2.1],[6,2.25],[7,2.4],[8,2.55],[9,2.7],[10,3]]){p.weaponUpgrades.knife=tier;p.cd.slash=0;T.doAttack();ok(T.MELEE_UP[tier]===mul&&p.swingR===T.WEAPONS.knife.reach+36&&Math.abs(p.swingArc-1.6)<1e-9,'melee tier '+tier+' has bounded reach and arc')}}
// Z-222: ten levels for every weapon, the fists too; what each level adds to a hit; and everybody sees the level in hand.
{const L=T.WEAPON_LV,ids=Object.keys(T.WEAPONS);ok(L.length===11&&new Set(L.slice(1).map(l=>l.n)).size===10&&new Set(L.slice(1).map(l=>l.a)).size===10&&new Set(L.slice(1).map(l=>l.r.join())).size===10&&new Set(L.slice(1).map(l=>l.d)).size===10,'the ten levels each have their own name, colours and words');
 ok([T.UPGRADE_COSTS.length,T.MELEE_UP.length-1,T.GUN_UP.length-1,T.SPELL_UP.length-1].every(n=>n===10)&&T.UPGRADE_COSTS.every((c,i,a)=>!i||c>a[i-1])&&T.MELEE_UP.every((c,i,a)=>!i||c>a[i-1])&&[T.GUN_UP,T.SPELL_UP].every(U=>U.every((u,i)=>!i||u.angles.length*u.damage>=U[i-1].angles.length*U[i-1].damage-1e-9)),'every kind of weapon grows over ten levels, and each costs more than the last');
 const r=mk(),p=s.createRoom(r,'Detective',null,'Ten levels'),q=s.addPlayer(r,'Firefighter',null,'Watcher'),sync=require('./sync');T.enter(r);const H=T.G;H.npcs=[];H.enemies=[];p.weapons=ids.slice();
 ok(ids.every(id=>{H.p=p;p.weaponUpgrades={};p.gold=1e6;p.nearSafe=true;for(let i=0;i<12;i++)T.upgradeWeapon(id);return T.upgradeLevel(p,id)===10}),'all '+ids.length+' weapons, the fists among them, go up to level ten and no further');
 p.weaponUpgrades={knife:7};p.weapon='knife';q.x=p.x+20;q.y=p.y;s.step(r,1/30);let snap=sync.snapshot(r,q,sync.newClient(),1);ok(p.wl===7&&JSON.stringify(snap).includes('"wl":7'),'the level in hand is sent to the other players');p.weapon='fists';s.step(r,1/30);ok(p.wl===0,'and follows the weapon');
 const foe=(dx,hp)=>{const e=T.spawnMob(0,{x:p.x+dx,y:p.y},false);e.hp=e.maxHp=1e6;if(hp)e.hp*=hp;e.stunT=99;e.armor=0;return e},hit=(lv,hp=1,n=1)=>{H.p=p;H.enemies=[];p.weaponUpgrades={knife:lv};p.weapon='knife';p.face=0;p.s.crit=0;const e=foe(30,hp),o=foe(125);let d=0;for(let i=0;i<n;i++){p.cd.slash=0;e.kx=e.ky=0;e.statusT=0;e.statusType='';e.x=p.x+30;e.y=p.y;o.x=p.x+125;o.y=p.y;const b=e.hp;T.doAttack();d=(b-e.hp)/T.MELEE_UP[lv]}return{e,o,d,far:o.maxHp-o.hp}};
 /* every hit varies by a tenth, so these are averages */const near=(a,b)=>Math.abs(a/b-1)<.03,mean=(n,fn)=>{let t=0;for(let i=0;i<n;i++)t+=fn();return t/n},av=(lv,hp)=>mean(200,()=>hit(lv,hp).d),plain=av(0);
 ok(near(av(2),plain)&&near(av(3),plain*1.15)&&near(av(3,.9),plain),'level 3 adds 15% only to an enemy at full life');
 const k3=Math.abs(hit(3,.9).e.kx),k4=Math.abs(hit(4,.9).e.kx);ok(k3>0&&near(k4,k3*1.25),'level 4 pushes a quarter further');
 p.lvM=0;p.mana=5;hit(4,.9);const m4=p.mana;hit(5,.9);const m5=p.mana;hit(5,.9);ok(m4===5&&m5===6&&p.mana===6,'level 5 gives back 1 mana, not twice at once');
 ok(!(hit(5,.9).e.slowT>0)&&hit(6,.9).e.slowT===1,'level 6 slows for a second');
 p.lvN=0;ok(!hit(6,.9,5).far,'below level 7 nothing jumps');p.lvN=0;ok(!hit(7,.9,4).far,'four hits do not spark');ok(near(mean(200,()=>{p.lvN=0;return hit(7,.9,5).far}),plain*T.MELEE_UP[7]*.4),'the fifth hit at level 7 jumps to a second enemy for 40%');
 ok(near(av(8,.2),plain*1.2)&&near(av(8,.5),plain),'level 8 adds 20% under 30% life');
 p.hp=50;p.lvH=0;hit(8,.9);const h8=p.hp;hit(9,.9);const h9=p.hp;hit(9,.9);ok(h8===50&&near(h9,50+p.s.maxHp*.01)&&p.hp===h9,'level 9 heals 1% life, once a second');
 ok(near(mean(200,()=>{p.lvN=5;return hit(10,.9,5).far}),plain*T.MELEE_UP[10]),'the tenth hit at level 10 both jumps and bursts');
 H.enemies=[];H.shots=[];p.weaponUpgrades={pistol:3};p.weapon='pistol';p.cd.slash=0;T.doAttack();ok(H.shots.length&&H.shots.every(x=>x.lv===3),'shots carry the level they were fired at');H.shots=[];const e0=foe(60);e0.kx=0;const b0=e0.hp;H.p=p;T.hitEnemy(e0,100,0,10);ok(Math.abs(b0-e0.hp-100)<11,'an ability is not changed by the weapon in hand');
 const gr=mk(),g=s.createRoom(gr,'Gunslinger',null,'Guns');T.enter(gr);const shot=lv=>{T.G.p=g;T.G.enemies=[];T.G.shots=[];g.gsI=0;g.cd.slash=0;g.weaponUpgrades={[g.weapon]:lv};T.doAttack();return T.G.shots.reduce((a,x)=>a+x.dmg,0)},g0=shot(0);ok(g0>0&&Math.abs(shot(10)/g0-3)<1e-9&&T.G.shots.every(x=>x.tier===10),"the Gunslinger's shotgun, which had no gain from upgrades before, now grows with its level too");}
// Achievements backfill only recorded facts and notify the owner once on new unlocks.
{const r=mk(),p=s.createRoom(r,'Detective',{lvl:10,kills:50,bestCombo:20,beaten:3,weaponUpgrades:{pistol:5},swarmBest:5},'Veteran');T.enter(r);ok(['level10','kills50','combo20','story1','story3','weapon5','wave5'].every(id=>p.achievements[id])&&!p.achievements.story7&&!p.achievements.revive,'old saves backfill proven milestones without inventing team progress');ok(p.achievements.kills10&&p.achievements.weapon2&&p.achievements.wave1&&!p.achievements.reaction&&!p.achievements.egg,'new milestones backfill but action achievements are not invented');ok(!r.ev.some(x=>x.e&&x.e[0]==='achievement'),'old save migration is silent');const q=s.addPlayer(r,'Firefighter',null,'Partner');T.enter(r);G().p=q;q.kills=49;const e=T.spawnMob(0,{x:q.x+40,y:q.y},false);e.hp=1;T.hitEnemy(e,10000,0,0);ok(q.achievements.kills50&&!p.achievements.kills250,'kill milestone credits the acting player');const notices=r.ev.filter(x=>x.e&&x.e[0]==='achievement'&&x.e[1]==='kills50');ok(notices.length===1&&notices[0].to===q.id,'unlock notification is sent once to its owner');const sync=require('./sync'),own=sync.snapshot(r,q,sync.newClient(),1),other=sync.snapshot(r,p,sync.newClient(),1);ok(own.v.some(v=>v[0]==='achievement'&&v[1]==='kills50')&&!(other.v||[]).some(v=>v[0]==='achievement'&&v[1]==='kills50'),'only the unlocking client receives the notification');T.achievementCheck(q);ok(r.ev.filter(x=>x.e&&x.e[0]==='achievement'&&x.e[1]==='kills50').length===1,'rechecking an unlock does not duplicate its notification');T.enter(r);T.stageCleared();ok(p.achievements.partyBoss&&q.achievements.partyBoss,'party boss credit reaches every party member');const save=s.saveOf(q),reload=s.createRoom(mk(),'Firefighter',save,'Reload');ok(reload.achievements.kills50&&reload.achievements.partyBoss,'unlocks survive server saves')}
// Swarm achievements persist, but temporary story statistics cannot unlock story goals.
{const r=mk(),p=s.createRoom(r,'Detective',null,'Swarm achievements');T.enter(r);const gold=p.gold;T.startSwarm();p.gold=9999;p.lvl=25;p.kills=250;p.rage=100;G().p=p;T.doUlt();G().swarm.wave=5;T.waveCleared();const save=s.saveOf(p);ok(p.achievements.wave5&&!p.achievements.level25&&!p.achievements.kills250,'swarm unlocks its wave milestone without awarding temporary story progress');ok(save.achievements.wave5&&save.achievements.ultimate&&save.gold===gold&&save.lvl===1&&save.kills===0,'swarm unlock persists without carrying run progress');const q=s.createRoom(mk(),'Detective',save,'Reload');ok(q.achievements.wave5,'swarm unlock survives reloading')}
// The upgrade preview's tables also drive the actual projectile volleys.
{const r=mk(),p=s.createRoom(r,'Inventor',null,'Weapon tiers'),q=s.addPlayer(r,'Firefighter',null,'Observer');T.enter(r);G().enemies=[];p.weapons.push('book','pistol');G().p=p;
 for(const [weapon,counts,powers,radii] of [['pistol',[1,3,5],[1,.4,.3],null],['book',[1,3,3],[1,.45,.45],[44,56,68]]])for(let n=0;n<3;n++){p.weapon=weapon;p.weaponUpgrades[weapon]=n;p.cd.slash=0;p.mana=p.s.maxMana;G().shots=[];G().fx=[];const base=T.weaponDamage(weapon)*T.dmgMul();T.doAttack();ok(G().shots.length===counts[n]&&G().shots.every(x=>Math.abs(x.dmg/base/T.WEAPONS[weapon].tap-powers[n])<1e-9&&(!radii||x.blast===radii[n]))&&G().fx.some(f=>f.k==='ring')===(n>0),weapon+' tier '+n+' has the expected projectile effects')}
 p.weapon='pistol';p.weaponUpgrades.pistol=2;p.cd.slash=0;p.input.l=true;p.input.ax=p.x+100;p.input.ay=p.y;q.x=p.x+20;q.y=p.y;r.ev.length=0;s.step(r,1/30);p.input.l=false;const snap=require('./sync').snapshot(r,q,require('./sync').newClient(),1);ok(snap.v&&snap.v.some(v=>v[0]==='f'&&v[1].k==='ring'&&v[1].c==='#58e0ff'),'an upgraded attack pulse reaches nearby online allies')}
// Upgraded bullets pass through one distinct enemy, then stop.
{const r=mk(),p=s.createRoom(r,'Detective',null,'Pierce');T.enter(r);G().npcs=[];G().spawnT=999;const W=G().w,c=W.open.find(c=>c%MW_<MW_-4&&!W.map[c+1]&&!W.map[c+2]&&!W.map[c+3]);p.x=(c%MW_+.5)*40;p.y=((c/MW_|0)+.5)*40;p.face=0;p.weapon='pistol';p.s.crit=0;
 for(const tier of [0,1,2]){G().enemies=[];G().shots=[];const es=[65,100,135].map(dx=>{const e=T.spawnMob(0,{x:p.x+dx,y:p.y},false);e.hp=e.maxHp=1e6;e.sp=0;e.stunT=10;return e});p.cd.slash=0;p.face=0;p.weaponUpgrades.pistol=tier;G().p=p;T.doAttack();const shot=G().shots.find(s=>Math.abs(s.a)<.001);G().shots=[shot];const sync=require('./sync'),known=sync.newClient(),start=sync.snapshot(r,p,known,0),id=start.h[0][0].id;let stayed=false,pierceEvent=false;if(tier===2)ok(start.h[0][0].piercing===1,'online piercing shots carry their visual flag');for(let j=0;j<12;j++){s.step(r,1/30);if(tier===2&&r.ev.some(v=>v.e&&v.e[0]==='f'&&v.e[1].k==='pierceFx')){const fx=sync.snapshot(r,p,known,j+1);pierceEvent=!!(fx.v&&fx.v.some(v=>v[0]==='f'&&v[1].k==='pierceFx'))}r.ev.length=0;if(tier===2&&es[0].hp<es[0].maxHp&&es[1].hp===es[1].maxHp){const update=sync.snapshot(r,p,known,j+1);stayed=!update.h||!update.h[1].includes(id)}}if(tier===2){const finish=sync.snapshot(r,p,known,20);ok(stayed&&pierceEvent&&finish.h&&finish.h[1].includes(id),'online projectile and piercing flash survive the first hit and end after the second')}ok(es[0].hp<es[0].maxHp&&(tier===2?es[1].hp<es[1].maxHp:es[1].hp===es[1].maxHp)&&es[2].hp===es[2].maxHp,'pistol tier '+tier+' hits the permitted number of enemies')}
 p.weapons.push('bow','tommy');for(const id of ['bow','tommy']){G().p=p;p.weapon=id;p.weaponUpgrades[id]=2;p.cd.slash=0;G().shots=[];T.doAttack();ok(G().shots.length>0&&G().shots.every(s=>s.pierce===(id==='bow'?1:0)),id+' has the intended piercing behavior')}
}
// Shield interrupt requires tier two and an active non-boss wind-up.
{const r=mk(),p=s.createRoom(r,'Guardian',null,'Shield');T.enter(r);G().enemies=[];p.weapon='shield';p.face=0;p.s.crit=0;const e=T.spawnMob(0,{x:p.x+35,y:p.y},false);e.hp=e.maxHp=1e6;e.wind=.6;e.healWind=.7;for(const tier of [0,1,2]){e.dead=false;e.hp=e.maxHp;e.wind=.6;e.healWind=.7;p.cd.slash=0;p.weaponUpgrades.shield=tier;G().fx=[];G().p=p;T.doAttack();ok(tier===2?e.wind===0&&e.healWind===0&&e.cd>=1&&G().fx.some(f=>f.k==='shieldFx'):e.wind===.6&&e.healWind===.7&&!G().fx.some(f=>f.k==='shieldFx'),'shield tier '+tier+' only interrupts from tier two')}
 ok(p.achievements.interrupt,'shield interruption unlocks its achievement');G().enemies=[];G().gate.open=true;T.summonBoss();const boss=G().boss;boss.x=p.x+35;boss.y=p.y;boss.wind=.6;const act=boss.act;p.cd.slash=0;p.face=0;G().p=p;T.doAttack();ok(boss.wind===.6&&boss.act===act,'shield effect does not interrupt a boss')}
// Tier two healing weapons help one eligible nearby ally per cooldown.
{const r=mk(),p=s.createRoom(r,'Exorcist',null,'Healer'),q=s.addPlayer(r,'Guardian',null,'Injured'),v=s.addPlayer(r,'Ranger',null,'Other'),far=s.addPlayer(r,'Prodigy',null,'Far');T.enter(r);G().enemies=[];G().npcs=[];G().spawnT=999;const c=openEast();p.x=(c%MW_+.5)*40;p.y=((c/MW_|0)+.5)*40;q.x=p.x+30;q.y=p.y;v.x=p.x+40;v.y=p.y;far.x=p.x+250;far.y=p.y;q.hp=q.s.maxHp*.3;v.hp=v.s.maxHp*.5;far.hp=far.s.maxHp*.1;p.weapon='censer';p.face=0;p.s.crit=0;const es=[35,45].map(dx=>{const e=T.spawnMob(0,{x:p.x+dx,y:p.y},false);e.hp=e.maxHp=1e6;e.stunT=10;return e});
 for(const tier of [0,1]){p.cd.slash=0;p.weaponUpgrades.censer=tier;G().p=p;const hp=q.hp;p.smokeAt=G().t+1/* the smoke of the Exorcist's own censer (step 3 of the 40 kits) has its own tests */;T.doAttack();ok(q.hp===hp,'healing weapon tier '+tier+' does not heal allies')}
 p.cd.slash=0;p.weaponUpgrades.censer=2;G().p=p;const hq=q.hp,hv=v.hp,hf=far.hp;T.doAttack();ok(Math.abs(q.hp-hq-q.s.maxHp*.02)<1e-8&&v.hp===hv&&far.hp===hf&&G().fx.some(f=>f.k==='healLink'&&f.x===p.x&&f.x2===q.x),'upgraded healing strike restores the lowest-health nearby ally once even on multiple hits');ok(p.achievements.healAlly&&!q.achievements.healAlly,'healing weapon achievement belongs to the healer');
 p.smokeAt=G().t+1;p.cd.slash=0;const once=q.hp;T.doAttack();ok(q.hp===once,'healing weapon cooldown prevents repeated healing');G().enemies=[];for(let j=0;j<31;j++){s.step(r,1/30);r.ev.length=0}q.deadT=10;v.hp=v.s.maxHp-.5;G().enemies=es;es.forEach(e=>{e.dead=false;e.hp=e.maxHp;e.stunT=10});p.face=0;p.cd.slash=0;G().p=p;const hdown=q.hp;T.doAttack();ok(q.hp===hdown&&v.hp===v.s.maxHp,'after cooldown the effect ignores downed allies and clips overheal');const sync=require('./sync'),snap=sync.snapshot(r,v,sync.newClient(),1);ok(snap.p&&snap.p[0].some(x=>x.id===v.id&&x.hp===Math.round(v.hp*100)/100),'healing weapon ally health is present in the online snapshot')}
{const r=mk(),p=s.createRoom(r,'Exorcist',null,'Solo heal');T.enter(r);G().mp=false;G().enemies=[];p.weapon='censer';p.weaponUpgrades.censer=2;p.hp=p.s.maxHp*.5;p.face=0;const e=T.spawnMob(0,{x:p.x+35,y:p.y},false);e.hp=e.maxHp=1e6;G().p=p;const before=p.hp;T.doAttack();ok(p.hp>before&&!p.weaponHealCd,'solo healing weapon keeps self-healing without creating an ally-heal cooldown');p.cd.slash=0;G().enemies=[];const hp=p.hp;T.doAttack();ok(p.hp===hp&&!p.weaponHealCd,'a missed healing-weapon swing does not heal')}
// Effect cues are forwarded to nearby online observers.
{const r=mk(),p=s.createRoom(r,'Guardian',null,'Cue'),q=s.addPlayer(r,'Exorcist',null,'Observer');T.enter(r);G().enemies=[];G().npcs=[];q.x=p.x+20;q.y=p.y;p.weapon='shield';p.weaponUpgrades.shield=2;p.face=0;const e=T.spawnMob(0,{x:p.x+35,y:p.y},false);e.hp=e.maxHp=1e6;e.wind=.5;G().p=p;r.ev.length=0;T.doAttack();s.step(r,1/30);const sync=require('./sync');let snap=sync.snapshot(r,q,sync.newClient(),1);ok(snap.v&&snap.v.some(v=>v[0]==='f'&&v[1].k==='shieldFx'),'shield interrupt cue reaches a nearby observer');
 T.enter(r);G().enemies=[];q.weapon='censer';q.weaponUpgrades.censer=2;q.face=0;q.cd.slash=0;p.hp=p.s.maxHp*.5;const m=T.spawnMob(0,{x:q.x+35,y:q.y},false);m.hp=m.maxHp=1e6;G().p=q;r.ev.length=0;T.doAttack();s.step(r,1/30);snap=sync.snapshot(r,p,sync.newClient(),2);ok(snap.v&&snap.v.some(v=>v[0]==='f'&&v[1].k==='healLink'&&v[1].x2===p.x),'ally healing connection reaches the healed online player')}
// Signature characters upgrade their own move set through the checked action.
// Signature upgrades reach the real damage-over-time hazard, not only the preview.
{const r=mk(),p=s.createRoom(r,'Detective',null,'No kit');T.enter(r);p.nearSafe=true;p.gold=500;p.actions.push({n:'upgrade',v:'signature'});s.step(r,1/30);ok(p.gold===500&&!T.upgradeLevel(p,'signature'),'ordinary characters cannot buy signature upgrades')}
// Stage 1 gives both factions an interruptible healer encounter.
for(const ch of ['Detective','Necromancer']){const r=mk();s.createRoom(r,ch,null,'Stage');T.enter(r);ok(G().enemies.some(e=>e.role==='healer'),ch+' encounters a Stage 1 healer')}T.enter(room);
// Team abilities, exposed openings, reactions, and checkpoint choices.
const depth=mk(),markman=s.createRoom(depth,'Detective',null,'Marksman'),tank=s.addPlayer(depth,'Firefighter',null,'Bruiser'),striker=s.addPlayer(depth,'Prodigy',null,'Striker'),medic=s.addPlayer(depth,'Exorcist',null,'Medic');T.enter(depth);G().enemies=[];const point=openEast(),cx=(point%MW_+.5)*40,cy=((point/MW_|0)+.5)*40;for(const p of G().players){p.x=cx;p.y=cy;p.hp=p.s.maxHp;p.inv=0}const rusher=T.spawnMob(0,{x:cx+40,y:cy},false);rusher.role='rusher';rusher.aware=true;markman.x=cx+80;tank.x=cx+50;medic.x=cx+300;ok(T.rusherTarget(rusher)===markman,'Rusher prioritizes a nearby back-line ally');markman.x=cx;tank.x=cx;medic.x=cx;G().enemies=[];const brute=T.spawnMob(0,{x:cx+40,y:cy},true);brute.aware=true;brute.hp=brute.maxHp=100000;
G().p=markman;ok(T.teamTarget(markman,'shooter',{x:brute.x,y:brute.y})===brute,'Mark preview uses the same target selection');ok(T.doTeam()&&brute.markT===6&&markman.teamCd>0,'Marksman marks an enemy with a cooldown');ok(!T.doTeam(),'role ability cannot bypass its cooldown');
G().p=tank;ok(T.doTeam()&&brute.tauntId===tank.id&&brute.tauntT===4&&tank.tauntGuard>0,'Bruiser taunts and gains protection');
G().p=striker;ok(T.doTeam()&&striker.breakReady>0,'Striker primes Break');brute.healWind=.8;T.hitEnemy(brute,1,0,0);ok(brute.healWind===0&&brute.healT===3&&brute.exposedT>0&&brute.brokenT>0,'Break interrupts a healer and exposes the target');
const oldHp=brute.hp;markman.s.crit=0;G().p=markman;T.hitEnemy(brute,100,0,0,true);ok(oldHp-brute.hp>140&&brute.brokenT===0,'an ally heavy hit triggers Break Strike');
brute.statusT=0;brute.reactAt=0;G().p=tank;T.hitEnemy(brute,1,0,0);G().p=striker;T.hitEnemy(brute,1,0,0);ok(brute.stunT>0&&brute.statusT===0,'Soak and Shock from different allies cause Overload');ok(striker.achievements.reaction&&striker.achievements.teamReaction&&striker.achievements.teamAbility,'reaction and team ability unlock for the acting player');
markman.hp=markman.s.maxHp*.25;G().p=medic;ok(T.teamTarget(medic,'medic')===markman,'Mend Link previews the lowest-health ally');ok(T.doTeam()&&markman.mendT>0,'Medic links the lowest-health nearby ally');const beforeMend=markman.hp;for(let i=0;i<30;i++)s.step(depth,1/30);ok(markman.hp>beforeMend,'Mend Link heals over time');
T.enter(depth);brute.stunT=0;brute.role='brute';brute.wind=.01;brute.delayed=true;brute.aware=true;brute.x=tank.x+30;brute.y=tank.y;tank.dashT=.2;tank.inv=1;G().p=tank;T.updateEnemy(brute,.02);ok(brute.exposedT>0,'dodging a brute wind-up creates an opening');
T.enter(depth);markman.boonPending=false;markman.actions.push({n:'boon',v:'wide'});s.step(depth,1/30);ok(!markman.runBoons.wide,'unearned boon is rejected');T.enter(depth);T.offerBoons();markman.actions.push({n:'boon',v:'__proto__'},{n:'boon',v:'wide'},{n:'boon',v:'opening'});s.step(depth,1/30);ok(markman.runBoons.wide===1&&!markman.runBoons.opening&&!markman.boonPending,'checkpoint permits exactly one valid choice');ok(markman.achievements.boon,'a valid boon unlocks its achievement');ok(s.saveOf(markman).runBoons.wide===1,'checkpoint choice survives save round trip');
const sr=mk(),sc=s.createRoom(sr,'Vigilante',null,'Scout'),ally=s.addPlayer(sr,'Guardian',null,'Ally');T.enter(sr);G().enemies=[];ally.x=sc.x+90;ally.y=sc.y;ally.hp=ally.s.maxHp*.4;G().p=sc;ok(T.doTeam()&&sc.teamCd>0&&sc.inv>0&&ally.inv>0,'Scout dashes to an ally and shields both');T.enter(room);
// Shots credit owner
T.enter(room);const k2=b.kills,tgt=G().enemies.find(x=>!x.dead);tgt.hp=1;tgt.x=b.x+70;tgt.y=b.y;G().shots.push({x:b.x+20,y:b.y-22,vx:400,vy:0,r:4,from:'p',life:1,dmg:50,small:true,fx:'bullet',col:'255,220,120',a:0,pid:b.id});step(12);ok(b.kills===k2+1,'a shot credits the player who fired it');
// Every playable character has a distinct, server-authored ultimate identity.
{const names=Object.values(T.ROSTER).flatMap(side=>Object.keys(side)),styles=names.map(n=>T.ULT_STYLE[n]);ok(styles.length===40&&styles.every(u=>u&&u.length===4&&u.every(x=>typeof x==='string'&&x.length>0)),'all playable characters have named, colored ultimate styles');ok(new Set(styles.map(u=>u[0])).size===names.length&&new Set(styles.map(u=>u.slice(1).join('|'))).size===names.length,'every character has a unique name and visual combination');for(const ch of names){const r=mk(),p=s.createRoom(r,ch,null,'Ultimate identity');T.enter(r);G().enemies=[];p.rage=100;G().p=p;ok(T.doUlt()&&p.ult.name===T.ULT_STYLE[ch][0]&&G().fx.some(f=>f.k==='ultStyle'&&f.phase==='charge'&&f.char===ch),ch+' casts its own themed ultimate')}}
// The authoritative world effect reaches nearby observers while damage remains in shared rules.
{const r=mk(),p=s.createRoom(r,'Firefighter',null,'Ultimate actor'),q=s.addPlayer(r,'Detective',null,'Observer');T.enter(r);G().enemies=[];p.x=q.x+20;p.y=q.y;p.rage=100;p.actions.push({n:'ult'});s.step(r,1/30);const sync=require('./sync'),snap=sync.snapshot(r,q,sync.newClient(),1);ok(snap.v&&snap.v.some(v=>v[0]==='f'&&v[1].k==='ultStyle'&&v[1].char==='Firefighter'&&v[1].phase==='charge'),'themed ultimate effect reaches a nearby online observer');r.ev.length=0;T.enter(r);const e=T.spawnMob(0,{x:p.x+35,y:p.y},false);e.hp=e.maxHp=1e6;e.stunT=10;for(let i=0;i<25;i++)s.step(r,1/30);const hit=sync.snapshot(r,q,sync.newClient(),2);ok(hit.v&&hit.v.some(v=>v[0]==='f'&&v[1].k==='ultStyle'&&v[1].phase==='burst'&&v[1].char==='Firefighter')&&hit.v.some(v=>v[0]==='f'&&v[1].k==='ultStyle'&&v[1].phase==='impact'&&v[1].char==='Firefighter'),'themed bursts and target impacts reach online observers')}
// Ultimate
T.enter(room);G().enemies=[];G().shots=[];G().hazards=[];a.hp=a.s.maxHp;a.deadT=a.respawnT=a.stunT=0;a.rage=100;a.actions.push({n:'ult'});step(1);ok(a.ult&&a.rage===0,'ultimate starts on its owner only');ok(a.achievements.ultimate&&!b.achievements.ultimate,'ultimate achievement belongs to its user');ok(!b.ult,'the other player keeps their rage');const tt=G().t;step(30);ok(Math.abs(G().t-tt-1)<.05,'the world does not slow down for other players online');step(40);ok(!a.ult,'ultimate ends');
// Boss & clear
T.enter(room);G().gate.open=true;G().enemies=[];a.x=G().gate.x;a.y=G().gate.y;b.deadT=0;step(1);ok(!!G().boss,'walking to the gate wakes the boss');
ok(G().boss.maxHp>3600*1.6,'bosses have more life for a bigger party: '+Math.round(G().boss.maxHp));const spa=a.sp,spb=b.sp;T.enter(room);G().p=a;T.killEnemy(G().boss);ok(a.sp>=spa+2&&b.sp>=spb+2,'both players earn the boss skill points');ok(a.maxStage===2&&b.maxStage===2,'both players unlock stage 2');
step(60);ok(room.cleared,'the stage reports cleared');s.hostAction(room,a,'next');ok(G().stage===2&&!room.cleared&&room.stageChanged,'the host moves the party on');ok(Math.abs(a.x-b.x)<=30,'the party arrives together');
// Save round trip
const sv=s.saveOf(a);ok(sv.lvl===a.lvl&&!('input'in sv),'saves contain progress and nothing else');
const r3=mk(),p3=s.createRoom(r3,'Detective',{...sv,gold:777},'A');ok(p3.gold===777&&p3.lvl===a.lvl,'a loaded save restores the character');
// Asset villains and every character run for a minute without errors
for(const ch of['Necromancer','Void Empress','Toxin Alchemist','Mad Scientist','Demon Knight']){const r=mk(),p=s.createRoom(r,ch,null,'V'),q=s.addPlayer(r,ch,null,'W');for(let i=0;i<1800;i++){p.input.x=Math.sin(i/40);p.input.y=Math.cos(i/70);p.input.ax=p.x+Math.cos(i/9)*90;p.input.ay=p.y+Math.sin(i/9)*90;p.input.l=i%7<3;q.input.ax=p.x;q.input.ay=p.y;q.input.r=i%30<10;if(i%90===0){p.actions.push({n:'spell'},{n:'special'},{n:'dash'});q.actions.push({n:'heal'},{n:'potion'})}s.step(r,1/30);r.ev.length=0}ok(true,ch+' pair plays one minute: '+p.kills+' kills')}
s.removePlayer(room,a);step(30);ok(G().players.length===1,'the game carries on after a player leaves');
// Threat: an enemy walks at whoever earned its attention, not only whoever is nearest.
const tr=mk(),tp=s.createRoom(tr,'Cyborg',null,'Threat'),tq=s.addPlayer(tr,'Detective',null,'Quiet');T.enter(tr);G().enemies=[];
const tpt=G().w.open.find(c=>Math.hypot((c%MW_+.5)*40-G().safe.x,((c/MW_|0)+.5)*40-G().safe.y)>500),ttx=(tpt%MW_+.5)*40,tty=((tpt/MW_|0)+.5)*40;
tp.x=ttx-160;tp.y=tty;tq.x=ttx+40;tq.y=tty;
const te=T.spawnMob(0,{x:ttx,y:tty},false);te.aware=true;te.hp=te.maxHp=100000;te.role='';te.kind='rival';
ok(T.threatTarget(te)===tq,'an idle enemy targets the nearest player');
tp.s.crit=0;G().p=tp;for(let i=0;i<30;i++)T.hitEnemy(te,300,0,0);
ok(T.threatTarget(te)===tp,'damage pulls an enemy off the nearer player');
// A close race keeps its target; a clear lead takes it over.
tp.x=ttx-100;tq.x=ttx+100;te.th={[tp.id]:5,[tq.id]:6};te.targetId=tp.id;
ok(T.threatTarget(te)===tp,'a close race keeps the current target');
te.th[tq.id]=10;ok(T.threatTarget(te)===tq,'a clear lead takes the target');
// Threat fades, and the enemy goes back to the nearest player.
te.th={[tp.id]:6};T.threatDecay(te,1);ok(te.th[tp.id]===2,'threat decays every frame');
T.threatDecay(te,1);ok(!te.th[tp.id],'decayed threat is dropped');
tq.x=ttx+40;tq.y=tty;tp.x=ttx-700;ok(T.threatTarget(te)===tq,'attention returns to the nearer player');
// Healing earns attention too.
G().enemies=[te];te.th={};te.x=ttx;te.y=tty;tp.x=ttx-30;tp.y=tty;tp.hp=1;tp.mana=tp.s.maxMana;tp.cd.pull=0;G().p=tp;T.doHeal();
ok((te.th[tp.id]||0)>0,'healing earns attention from nearby enemies');
// Healing attention reflects actual life restored and the active healer.
{te.th={};tp.hp=tp.s.maxHp-1;tp.potions=1;tp.cd.potion=0;G().p=tp;T.usePotion();ok(Math.abs(te.th[tp.id]-T.THREAT.heal*100/tp.s.maxHp)<1e-8,'potion overheal produces threat for only one life');
 const m=s.addPlayer(tr,'Exorcist',null,'Medic threat');T.enter(tr);m.x=tp.x;m.y=tp.y;tp.hp=tp.s.maxHp-1;tp.mendT=1;tp.mendRate=100;tp.mendBy=m.id;te.th={};s.step(tr,1/30);ok((te.th[m.id]||0)>0&&!(te.th[tp.id]>0),'Mend Link credits the healer for effective healing');te.th={};s.step(tr,1/30);ok(!te.th[m.id],'full-health Mend Link creates no healing threat');tp.hp=tp.s.maxHp-1;tp.mendT=1;tp.mendBy=m.id;s.removePlayer(tr,m);T.enter(tr);te.th={};s.step(tr,1/30);ok(!te.th[tp.id],'disconnected healer does not transfer threat to the recipient')}
// Taunt overrides any amount of threat.
te.targetId=0;te.th={[tq.id]:200};ok(T.threatTarget(te)===tq,'threat alone picks the target');
G().p=tp;T.doTeam();ok(T.threatTarget(te)===tp,'taunt beats any amount of threat');
// A rusher still prefers a back-line ally until someone out-threatens it.
const ru=T.spawnMob(0,{x:ttx+40,y:tty},false);ru.role='rusher';ru.aware=true;ru.hp=ru.maxHp=100000;G().enemies=[ru];tp.x=ttx+60;tp.y=tty;tq.x=ttx+80;tq.y=tty;
ok(T.threatTarget(ru)===tq,'a rusher still prefers a nearby back-line ally');
ru.th={[tp.id]:40};ok(T.threatTarget(ru)===tp,'a rusher switches to whoever out-threatens the back line');
// Bosses keep to the nearest player for now.
T.enter(tr);G().enemies=[];G().gate.open=true;G().killsStage=15;T.summonBoss();const bz=G().boss;
if(bz){bz.tauntT=0;tp.x=bz.x-30;tp.y=bz.y;tq.x=bz.x+600;tq.y=bz.y;bz.th={[tq.id]:200};ok(T.threatTarget(bz)===tp,'bosses keep to the nearest player')}
// Haste: levels and Agility shorten every cooldown, with a floor at 60% of the base timer.
const hzr=mk(),hz=s.createRoom(hzr,'Guardian',null,'Haste');T.enter(hzr);
ok(Math.abs(hz.s.cdMul-1)<1e-9,'a level one character has no haste');
hz.lvl=10;T.recalc();const c10=hz.s.cdMul;ok(c10<1&&Math.abs(c10-.892)<1e-6,'ten levels give 10.8 percent haste: '+c10.toFixed(3));
hz.train.agi=4;T.recalc();ok(hz.s.cdMul<c10,'agility adds haste');
hz.lvl=99;hz.train.agi=20;T.recalc();ok(Math.abs(hz.s.cdMul-.6)<1e-9,'haste stops at 60 percent of the base timer');
const mkr=mk(),mkd=s.createRoom(mkr,'Detective',null,'Marksman');T.enter(mkr);ok(Math.abs(mkd.s.cdMul-.85)<1e-9,'the Marksman still starts 15 percent faster');mkd.lvl=99;mkd.train.agi=20;T.recalc();ok(Math.abs(mkd.s.cdMul-.6)<1e-9,'the Marksman cannot pass the floor either');
T.enter(hzr);hz.lvl=20;hz.train.agi=0;T.recalc();G().p=hz;hz.cd.dash=0;T.doDash();
ok(hz.cd.dash<hz.s.dashCd&&Math.abs(hz.cd.dash-hz.s.dashCd*hz.s.cdMul)<1e-9,'dash uses the haste timer');
hz.cd.dash=0;hz.teamCd=0;hz.x=G().safe.x;hz.y=G().safe.y;G().enemies=[];
ok(T.doTeam()&&hz.teamCd<14&&Math.abs(hz.teamCd-14*hz.s.cdMul)<1e-9,'team ability cooldowns shrink with haste');
// Gore: blood scales with the damage, kills leave chunks and a pool, wounds drip. On the server every
// drop and decal leaves as an event, so the counts here are what a client would draw.
const gr=mk(),gp=s.createRoom(gr,'Firefighter',null,'Gore');T.enter(gr);G().enemies=[];G().decals=[];gr.ev.length=0;
const gt=T.spawnMob(0,{x:G().safe.x+300,y:G().safe.y},false);gt.aware=true;gt.hp=gt.maxHp=1000;gt.kx=gt.ky=0;
const gBlood=()=>gr.ev.filter(v=>v.e&&v.e[0]==='e').reduce((a,v)=>a+v.e[5],0);
const gDecals=()=>gr.ev.filter(v=>v.e&&v.e[0]==='d');
gp.s.crit=0;G().p=gp;
gr.ev.length=0;T.hitEnemy(gt,10,0,0);const gLight=gBlood();
gr.ev.length=0;G().fx=[];T.hitEnemy(gt,400,0,0,true);const gHeavy=gBlood();
ok(gLight>0&&gHeavy>gLight,'a bigger hit bleeds more: '+gLight+' vs '+gHeavy);
ok(G().fx.some(f=>f.k==='gib'),'a heavy hit throws chunks');
gr.ev.length=0;G().fx=[];T.killEnemy(gt);
ok(G().fx.filter(f=>f.k==='gib').length>=6,'a kill throws chunks');
const gPool=gDecals().filter(v=>v.e[4]===1);
ok(gPool.length>=1,'a kill leaves a pool');
ok(gPool.every(v=>typeof v.e[5]==='string'&&v.e[5].length===7),'gore decals carry their own colour');
// A badly wounded enemy drips as it moves, once per interval, and a healthy one does not.
T.enter(gr);gr.ev.length=0;gt.dead=false;gt.hp=gt.maxHp*.2;gt.moving=true;gt.goreT=0;T.goreTrail(gt,1);
const dTrail=gDecals().length;T.goreTrail(gt,.05);
ok(dTrail===1&&gDecals().length===1,'a wounded enemy drips once per interval');
gt.hp=gt.maxHp;T.goreTrail(gt,1);ok(gDecals().length===1,'a healthy enemy leaves no trail');
// Elements and reactions: all 40 carry one, every row in the table has an effect, and each fires.
const eNames=Object.keys(T.ELEMENT);
const eRoster=Object.keys(T.ROSTER.hero).concat(Object.keys(T.ROSTER.villain));
ok(eRoster.length===40&&eRoster.every(n=>T.ELEMENT[n]),'every character in the roster has an element');
ok(eNames.length===40&&eNames.every(n=>eRoster.includes(n)),'the element table names no character the roster lacks');
ok(eNames.every(n=>['burn','toxin','chill','shock','soak','void','bleed','holy'].includes(T.ELEMENT[n])),'every element is one of the eight in the design');
ok(T.REACTIONS.length===10&&Object.keys(T.REACT_FX).length===11,'every reaction row has an implemented effect');
// Signature passives (Z-30): every character has one, the names are all different, and each changes that character's stats.
{const names=Object.keys(T.PASSIVES),titles=names.map(n=>T.PASSIVES[n][0]);
 ok(eRoster.every(n=>T.PASSIVES[n])&&names.every(n=>eRoster.includes(n)),'every character has a signature passive');
 ok(new Set(titles).size===titles.length,'no two characters share a passive name');
 const base={dmg:10,maxHp:100,maxMana:60,armor:5,crit:.05,speed:165,leech:0,regen:3,lifeRegen:0,blast:64,dashCd:2.4,spellCost:16,cdMul:1,guardMul:1,mendMul:1};
 ok(names.every(n=>{if(T.PASSIVES[n][3]==='effect')return true;const t=Object.assign({},base);T.PASSIVES[n][2](t);return Object.keys(base).some(k=>t[k]!==base[k])}),'each passive changes its character\'s stats, or works in play');
 const r=mk(),p=s.createRoom(r,'Firefighter',null,'Passive'),q=s.addPlayer(r,'Guardian',null,'Plain');T.enter(r);ok(p.s.maxHp>q.s.maxHp*1.05,'the Firefighter passive adds life in play')}
// The stage goal names the side you fight (found while playing villains, 2026-12-05).
for(const [c,w] of [['Detective','villains'],['Necromancer','heroes']]){const r=mk();s.createRoom(r,c,null,'Goal');T.enter(r);ok(G().obj.steps[0].label==='Defeat the '+w,'playing '+c+', the goal is to defeat the '+w)}
// Life, mana and stamina: everyone has their own, and all three grow with every level (owner request 2026-12-05).
{const V=T.VITALS,key=n=>V[n]&&V[n].join(),K=['maxHp','maxMana','maxStam'];
 ok(eRoster.every(n=>V[n]&&V[n].length===4)&&Object.keys(V).every(n=>eRoster.includes(n)),'every character has its own life, mana and stamina');
 ok(new Set(eRoster.map(key)).size===40&&new Set(eRoster.map(n=>K.map(k=>Math.round(T.vitalsShown(n,1)[k])).join())).size===40,'no two characters start with the same three');
 ok(eRoster.every(n=>{for(let l=1;l<40;l++){const a=T.vitalsShown(n,l),b=T.vitalsShown(n,l+1);if(!K.every(k=>b[k]>a[k]))return false}return true}),'life, mana and stamina all grow with every level, for everyone');
 ok(eRoster.every(n=>{const a=T.vitalsShown(n,1),b=T.vitalsShown(n,20);return b.maxHp>a.maxHp*3.5&&b.maxMana>a.maxMana*2.2&&b.maxStam>a.maxStam*1.8}),'by level 20 that is over 3.5 times the life, 2.2 times the mana and 1.8 times the stamina of level 1');
 for(const f of ['hero','villain']){const L=Object.keys(T.ROSTER[f]);[0,1,2].forEach(i=>{const m=L.reduce((t,n)=>t+V[n][i],0)/L.length;ok(Math.abs(m-100)<4,f+' '+K[i]+' shares average '+m.toFixed(1)+', so neither side is stronger')})}
 const r=mk(),ps=['Sage','Guardian','Chrono Thief'].map((n,i)=>i?s.addPlayer(r,n,null,n):s.createRoom(r,n,null,n));T.enter(r);
 ok(ps.every(p=>p.stam===p.s.maxStam&&p.hp===p.s.maxHp&&p.mana===p.s.maxMana),'everyone starts with all three full');
 ok(ps.every(p=>K.concat('speed').every(k=>Math.abs(p.s[k]-T.vitalsShown(p.char,1)[k])<1e-9)),'the character menu shows the real numbers');
 /* a speed of their own (owner 2026-12-25: "Give own speeds"; the average was 169.2 when 22 of them shared one) */
 {const sp=n=>T.vitalsShown(n,1).speed,all=eRoster.map(sp),role=n=>T.ROSTER.hero[n]||T.ROSTER.villain[n],of=k=>eRoster.filter(n=>role(n)===k).map(sp),avg=L=>L.reduce((a,b)=>a+b,0)/L.length;
  ok(new Set(all.map(v=>Math.round(v))).size===40,'no two characters walk at the same speed');ok(Math.abs(avg(all)-169.2)<1,'on average they are as fast as before ('+avg(all).toFixed(1)+')');
  ok(of('bruiser').every(v=>v>=165*.79&&v<=165*.86)&&Math.max(...of('bruiser'))<Math.min(...all.filter(v=>!of('bruiser').includes(v))),'every tank is 14 to 20% slower than 165 and slower than anybody else ('+Math.round(Math.min(...of('bruiser')))+' to '+Math.round(Math.max(...of('bruiser')))+')');
  ok(Math.min(...of('scout'))>Math.max(...['bruiser','striker','medic','shooter'].flatMap(of)),'and every scout is faster than anybody else');
  const h=avg(Object.keys(T.ROSTER.hero).map(sp)),v=avg(Object.keys(T.ROSTER.villain).map(sp));ok(Math.abs(h-v)<4,'heroes and villains are about as fast ('+h.toFixed(1)+' and '+v.toFixed(1)+')');ok(sp('Guardian')===T.vitalsShown('Guardian',20).speed,'speed does not grow with the level')}
 const p=ps[2],b=K.map(k=>p.s[k]);p.hp=5;p.mana=5;p.stam=5;G().p=p;G().log.length=0;r.ev=r.ev||[];T.gainXp(1e4);
 ok(p.lvl>1&&K.every((k,i)=>p.s[k]>b[i])&&p.hp===p.s.maxHp&&p.mana===p.s.maxMana&&p.stam===p.s.maxStam,'a new level raises all three and fills them');
 p.stam=T.STAMINA.max;G().enemies=[];for(let i=0;i<900;i++){p.input.x=p.input.y=0;G().enemies=[];G().spawnT=9;s.step(r,1/30)}ok(p.s.maxStam>T.STAMINA.max&&Math.abs(p.stam-p.s.maxStam)<1e-6,'stamina comes back up to your own maximum, '+Math.round(p.s.maxStam)+' here');
 {const r=mk(),d=s.createRoom(r,'Druid',null,'Druid');T.enter(r);const g=s.addPlayer(r,'Exorcist',null,'Other');T.enter(r);for(const q of [d,g]){q.hp=20}const m0=d.s.regen;for(let i=0;i<60;i++){G().enemies=[];G().spawnT=9;s.step(r,1/30)}ok(d.hp>25&&d.s.lifeRegen===3&&m0===g.s.regen,'Regrowth gives life back, not mana: '+d.hp.toFixed(1))}}
const eCov=T.reactionCoverage();
ok(eCov.total===780&&eCov.byElement===259&&eCov.byResonance===521&&eCov.covered===780,'coverage is pinned: '+eCov.covered+' of '+eCov.total+' ('+eCov.byElement+' by element, '+eCov.byResonance+' by resonance)');
const rx2=(ca,cb)=>{const r=mk(),a=s.createRoom(r,ca,null,'A'),b=s.addPlayer(r,cb,null,'B');T.enter(r);G().enemies=[];return[a,b]};
const rxBy=()=>G().safe.x+300;
const rxFoe=(x,y)=>{const e=T.spawnMob(0,{x,y},false);e.aware=true;e.hp=e.maxHp=10000;e.statusT=0;e.statusBy=0;e.cd=99;e.sp=0;e.kx=e.ky=0;return e};
const rxPair=(a,b,e)=>{G().p=a;T.hitEnemy(e,10,0,0);G().p=b;T.hitEnemy(e,10,0,0)};
// Inferno: burns the neighbours too.
{const [a,b]=rx2('Pyromancer','Ranger'),x=rxBy(),y=G().safe.y,e=rxFoe(x,y),n=rxFoe(x+90,y);
 G().enemies=[e,n];rxPair(a,b,e);ok(e.statusT===0&&n.hp<10000,'Inferno splashes onto a neighbour')}
// Shatter: armour off for four seconds.
{const [a,b]=rx2('Pyromancer','Chronomancer'),x=rxBy(),e=rxFoe(x,G().safe.y);
 G().enemies=[e];rxPair(a,b,e);ok(e.statusT===0&&Math.abs(e.shatterT-4)<1e-9,'Shatter strips armour for four seconds')}
// Freeze: a normal enemy is locked, a boss is only slowed.
{const [a,b]=rx2('Chronomancer','Firefighter'),x=rxBy(),e=rxFoe(x,G().safe.y);
 G().enemies=[e];rxPair(a,b,e);ok(e.frozenT>0,'Freeze locks a normal enemy')}
{const [a,b]=rx2('Chronomancer','Firefighter'),x=rxBy(),e=rxFoe(x,G().safe.y);
 e.kind='boss';e.hp=e.maxHp=40000;G().enemies=[e];rxPair(a,b,e);ok(e.frozenT===undefined&&e.slowT>0,'Freeze only slows a boss')}
// Rot: missing life burns away over five seconds.
{const [a,b]=rx2('Ranger','Gunslinger'),x=rxBy(),e=rxFoe(x,G().safe.y);
 e.hp=e.maxHp*.5;G().enemies=[e];rxPair(a,b,e);ok(Math.abs(e.rotT-5)<1e-9&&e.rotRate>0,'Rot starts a five second burn on missing life');
 const hp0=e.hp;T.updateEnemy(e,.5);T.updateEnemy(e,.5);ok(e.hp<hp0,'Rot keeps eating life')}
// Collapse: pulls the neighbours in.
{const [a,b]=rx2('Gunslinger','Detective'),x=rxBy(),y=G().safe.y,e=rxFoe(x,y),n=rxFoe(x+140,y);
 G().enemies=[e,n];const before=Math.hypot(n.x-e.x,n.y-e.y);rxPair(a,b,e);
 const after=Math.hypot(n.x-e.x,n.y-e.y);
 ok(n.hp<10000,'Collapse bursts the enemies it catches');
 ok(after<=before,'Collapse never pushes an enemy away, even when a wall blocks the pull')}
// Purge: heals the party.
{const [a,b]=rx2('Vigilante','Guardian'),x=rxBy(),e=rxFoe(x,G().safe.y);
 a.x=x-40;a.y=G().safe.y;b.x=x-60;b.y=G().safe.y;b.hp=b.s.maxHp*.5;G().enemies=[e];const hp0=b.hp;
 rxPair(a,b,e);ok(b.hp>hp0,'Purge heals nearby allies')}
// Eclipse: stuns everything nearby.
{const [a,b]=rx2('Guardian','Gunslinger'),x=rxBy(),y=G().safe.y,e=rxFoe(x,y),n=rxFoe(x+150,y);
 G().enemies=[e,n];rxPair(a,b,e);ok(n.stunT>0,'Eclipse stuns everything near the target')}
// Cauterise and Frostbite: the two Bleed rows.
{const [a,b]=rx2('Vigilante','Pyromancer'),x=rxBy(),y=G().safe.y,e=rxFoe(x,y),n=rxFoe(x+60,y);
 G().enemies=[e,n];rxPair(a,b,e);ok(e.statusT===0&&n.hp<10000,'Cauterise burns the neighbours')}
{const [a,b]=rx2('Vigilante','Chronomancer'),x=rxBy(),e=rxFoe(x,G().safe.y);
 G().enemies=[e];rxPair(a,b,e);ok(Math.abs(e.slowT-3)<1e-9,'Frostbite slows for three seconds')}
// Overload still stuns and now jumps.
{const [a,b]=rx2('Firefighter','Detective'),x=rxBy(),y=G().safe.y,e=rxFoe(x,y),n=rxFoe(x+140,y);
 G().enemies=[e,n];a.rage=0;b.rage=0;rxPair(a,b,e);ok(e.stunT>0&&n.hp<10000&&a.rage>0&&b.rage>0,'Overload stuns, jumps and pays rage to both')}
// Same element from two players resonates instead of reacting.
{const [a,b]=rx2('Detective','Inventor'),x=rxBy(),e=rxFoe(x,G().safe.y);
 G().enemies=[e];G().fx=[];rxPair(a,b,e);
 ok(e.statusT===0&&a.rage>0&&b.rage>0,'two players with the same element resonate and both gain rage')}
// A player's own attacks cannot trigger resonance in an online party.
{const [a,b]=rx2('Detective','Inventor'),e=rxFoe(rxBy(),G().safe.y);G().enemies=[e];a.rage=0;G().p=a;T.hitEnemy(e,10,0,0);T.hitEnemy(e,10,0,0);ok(e.statusT>0&&a.rage===0,'repeated hits from the same player do not react online')}
// Solo characters can trigger half-strength resonance with consecutive attacks.
{const r=mk(),a=s.createRoom(r,'Detective',null,'Solo reaction');T.enter(r);G().mp=false;G().enemies=[];const e=rxFoe(rxBy(),G().safe.y);G().enemies=[e];a.rage=0;G().p=a;T.hitEnemy(e,10,0,0);T.hitEnemy(e,10,0,0);ok(e.statusT===0&&a.rage===6,'solo second hit consumes status and grants half reaction rage');const online=rx2('Detective','Inventor'),q=rxFoe(rxBy(),G().safe.y);G().enemies=[q];G().p=online[0];T.hitEnemy(q,10,0,0);T.hitEnemy(q,10,0,0);ok(q.statusT>0&&online[0].rage===0,'solo reaction cannot be used in a party')}
// C-19: roles follow the weapon, guards block only the front, casters leave zones, shooters keep distance.
const c19=mk(),c1=s.createRoom(c19,'Firefighter',null,'Roles');T.enter(c19);G().enemies=[];
const roleWant={heal:'healer',shield:'guard',spell:'caster',shoot:'shooter'},badRole=[];
for(const n of Object.keys(T.ROSTER.villain)){const e=T.spawnRival(0,false,{x:G().safe.x+300,y:G().safe.y},n);const want=roleWant[e.method]||'rusher';if(e.role!==want)badRole.push(n)}
ok(!badRole.length,'every enemy takes the role its weapon implies'+(badRole.length?': '+badRole.join(', '):''));
const rAway=p=>{const c=G().w.open.find(c=>Math.hypot((c%MW_+.5)*40-G().safe.x,((c/MW_|0)+.5)*40-G().safe.y)>600);p.x=(c%MW_+.5)*40;p.y=((c/MW_|0)+.5)*40;return p};
// A guard blocks the front and not the back.
{const gr=mk(),v=s.createRoom(gr,'Necromancer',null,'Villain');T.enter(gr);G().enemies=[];rAway(v);
 const gd=T.spawnRival(0,true,{x:v.x+90,y:v.y},'Guardian');gd.aware=true;gd.hp=gd.maxHp=10000;gd.guarding=true;gd.ang=0;gd.cd=99;
 v.s.crit=0;G().p=v;const h0=gd.hp;T.hitEnemy(gd,100,Math.PI,0);const front=h0-gd.hp;
 const h1=gd.hp;gd.guarding=true;gd.ang=0;T.hitEnemy(gd,100,0,0);const back=h1-gd.hp;
 ok(gd.role==='guard'&&back>front*1.5,'a guard blocks the front and not the back: '+Math.round(front)+' vs '+Math.round(back))}
// A caster leaves a damaging zone.
{const cr=mk(),c2=s.createRoom(cr,'Firefighter',null,'Caster');T.enter(cr);G().enemies=[];rAway(c2);
 const ce=T.spawnRival(0,false,{x:c2.x+30,y:c2.y},'Necromancer');ce.aware=true;ce.cd=99;ce.zoneT=.01;G().hazards=[];
 G().p=c2;T.updateEnemy(ce,.05);
 ok(ce.role==='caster'&&G().hazards.some(h=>h.from==='e'&&h.dps>0),'a caster leaves a damaging zone')}
// A shooter backs off when a player closes in.
{const sr=mk(),sh=s.createRoom(sr,'Firefighter',null,'Shooter');T.enter(sr);G().enemies=[];
 const c=openEast();sh.x=(c%MW_+.5)*40;sh.y=((c/MW_|0)+.5)*40;
 const se=T.spawnRival(0,false,{x:sh.x+40,y:sh.y},'Mad Scientist');se.aware=true;se.cd=99;
 G().p=sh;const d0=Math.abs(se.x-sh.x);for(let i=0;i<10;i++)T.updateEnemy(se,.05);
 ok(se.role==='shooter'&&se.moving&&Math.abs(se.x-sh.x)>=d0-1,'a shooter backs away from a close player')}
// Every aware enemy records which player it is after, so the marker has something to draw.
{const mr2=mk(),m1=s.createRoom(mr2,'Firefighter',null,'Mark'),m2=s.addPlayer(mr2,'Detective',null,'Mate');T.enter(mr2);G().enemies=[];
 const me2=T.spawnMob(0,{x:m1.x+60,y:m1.y},false);me2.aware=true;me2.cd=99;G().enemies=[me2];
 for(let i=0;i<3;i++){s.step(mr2,1/30);mr2.ev.length=0}
 ok(me2.targetId===m1.id||me2.targetId===m2.id,'an aware enemy records the player it targets')}
// C-18: a stage runs its steps in order, and the gate opens on the last one.
{const or=mk(),op=s.createRoom(or,'Firefighter',null,'Obj');T.enter(or);G().enemies=[];
 ok(G().obj&&G().obj.steps.length===2&&G().obj.steps[0].kind==='kill'&&G().obj.steps[0].need===T.quota(1),'stage 1 starts on the kill step');
 G().killsStage=T.quota(1)-1;G().enemies=[];
 const foe=T.spawnMob(0,{x:op.x+40,y:op.y},false);foe.aware=true;foe.hp=1;G().p=op;op.s.crit=0;
 T.hitEnemy(foe,9999,0,0);s.step(or,1/30);or.ev.length=0;
 ok(G().obj.i===1&&G().obj.steps[1].kind==='revive'&&G().npcs.some(c=>c.wounded),'the kill quota hands over to the wounded scout');
 ok(!G().gate.open,'the gate waits for the scout');
 const sc=G().npcs.find(c=>c.wounded);op.x=sc.x+10;op.y=sc.y;op.reviveProgress=0;
 for(let i=0;i<120&&!G().gate.open;i++){op.actions.push({n:'revive',v:true});s.step(or,1/30);or.ev.length=0}
 ok(!sc.wounded&&G().obj.done&&G().gate.open,'reviving the scout finishes the objective and opens the gate');
 ok(op.hp>0&&sc.hp===sc.maxHp,'the scout is back on their feet')}
{const dr=mk(),dp=s.createRoom(dr,'Firefighter',null,'Default');T.enter(dr);
 const fb=T.objectiveSteps(99);ok(fb.length===1&&fb[0].kind==='kill','a stage with no steps defined falls back to the kill quota')}
// C-18 hold, carry, bells and the checkpoint between steps.
const stg=n=>{const r=mk(),p=s.createRoom(r,'Firefighter',{maxStage:n},'Obj');T.enter(r);G().enemies=[];G().spawnT=1e9;G().villT=1e9;return{r,p}};
const adv=r=>{G().killsStage=T.quota(G().stage);s.step(r,1/30);r.ev.length=0};
// Hold: three beacons, each lit by standing on it.
{const {r,p}=stg(2);adv(r);
 ok(G().obj.i===1&&G().obj.steps[1].kind==='hold'&&(G().obj.zones||[]).length===3,'stage 2 spawns three beacons');
 for(const z of G().obj.zones){for(let i=0;i<200&&!z.done;i++){p.x=z.x;p.y=z.y;G().enemies=[];s.step(r,1/30);r.ev.length=0}}
 ok(G().obj.zones.every(z=>z.done)&&G().obj.done&&G().gate.open,'lighting all three beacons finishes the objective')}
// Hold at once: both plates, at the same time, from two players.
{const rr=mk(),a=s.createRoom(rr,'Firefighter',{maxStage:6},'A'),b=s.addPlayer(rr,'Detective',null,'B');T.enter(rr);G().enemies=[];G().spawnT=1e9;G().villT=1e9;adv(rr);
 const zs=G().obj.zones;ok(G().obj.steps[1].simul&&zs.length===2,'stage 6 needs both plates at once');
 for(let i=0;i<120;i++){a.x=zs[0].x;a.y=zs[0].y;b.x=zs[1].x+900;b.y=zs[1].y;s.step(rr,1/30);rr.ev.length=0}
 ok(!G().obj.done,'one plate alone is not enough');
 for(let i=0;i<150&&!G().obj.done;i++){a.x=zs[0].x;a.y=zs[0].y;b.x=zs[1].x;b.y=zs[1].y;s.step(rr,1/30);rr.ev.length=0}
 ok(G().obj.done,'both plates held at once finishes the objective')}
// Carry: lift an item, a carrier cannot attack, delivering it counts.
{const {r,p}=stg(5);adv(r);
 const items=G().obj.items||[];ok(items.length===3&&!!G().obj.drop,'stage 5 spawns three canisters and a vent');
 const c=items[0];p.x=c.x;p.y=c.y;s.step(r,1/30);r.ev.length=0;
 ok(p.carry===c&&c.by===p.id,'walking over a canister picks it up '+JSON.stringify({step:G().obj.steps[G().obj.i].kind,idx:G().obj.i,d:Math.round(Math.hypot(p.x-c.x,p.y-c.y)),by:c.by,done:!!c.done,carry:!!p.carry,dead:p.deadT>0,res:p.respawnT>0,hope:G().hope}));
 p.weapon='pistol';p.cd.slash=0;const shots=G().shots.length;T.doAttack();
 ok(G().shots.length===shots&&T.doTeam()===false,'a carrier cannot attack or use a team ability');
 p.x=G().obj.drop.x;p.y=G().obj.drop.y;s.step(r,1/30);r.ev.length=0;s.step(r,1/30);r.ev.length=0;
 ok(c.done&&!p.carry&&G().obj.steps[1].have===1,'delivering a canister counts one')}
// Bells (Z-146): three drowned bells, three strikes each, by any attack or by holding F.
{const {r,p}=stg(3);adv(r);const go=(n=1)=>{for(let i=0;i<n;i++){s.step(r,1/30);r.ev.length=0}T.enter(r)},clear=()=>{G().enemies=[];G().npcs=[]/* a citizen in the way would take the shot */};
 const bs=G().obj.bells;ok(bs.length===3&&G().obj.steps[1].kind==='bells'&&bs.every(b=>b.kind==='bell'&&!b.arena),'stage 3 spawns three drowned bells');
 ok(bs.every((b,i)=>bs.every((c,k)=>k===i||Math.hypot(b.x-c.x,b.y-c.y)>=T.BELL.apart*.5)),'and they stand well apart');
 clear();const b=bs[0];G().p=p;ok(T.bellStrike(b,p)&&b.by===1&&!b.done,'one strike does not ring a bell');ok(!T.bellStrike(b,p)&&b.by===1,'strikes in the same moment count once');
 ok(G().enemies.filter(e=>e.aware).length>=1,'the first strike draws a small wave');const w=G().enemies.length;G().t+=1;T.bellStrike(b,p);ok(b.by===2&&G().enemies.length===w,'the next strike draws no more');
 clear();const e=T.spawnMob(0,{x:b.x+120,y:b.y},false),f=T.spawnMob(0,{x:b.x+T.BELL.stunR+400,y:b.y},false);G().t+=1;G().tideT=T.TIDE.rise+1;G().tide=1;T.bellStrike(b,p);
 ok(b.done&&e.stunT>0&&!(f.stunT>0),'the third strike rings it and stuns the enemies near it, not the ones far away');
 ok(Math.abs(T.tideAt(G().tideT)-1)<1e-9&&T.tideAt(G().tideT+T.TIDE.fall*.5)<.6,'the water starts to fall from where it stood');
 ok(T.objTargets().length===2&&T.objTargets().every(t=>t.label==='Bell'),'the map points at the two that are left');
 ok(T.objTargets('off').length===0&&T.objTargets('main').length===2,'with following turned off the map points at nothing, and following the stage goal points at the bells again (quest list, 2026-12-08)');
 // every kind of attack counts, and so does holding F
 const c=bs[1];clear();for(let y=-3;y<=3;y++)for(let x=-7;x<=7;x++){const W=G().w,k=T.tileAt((c.x/T.TILE|0)+x,(c.y/T.TILE|0)+y);if(k>=0&&k<W.map.length)W.map[k]=0}p.x=c.x+40;p.y=c.y;p.face=Math.PI;p.weapon='fists';p.inv=1e9;G().p=p;p.cd.slash=0;T.doAttack();go();ok(c.by===1,'a melee swing strikes a bell');
 clear();G().t+=1;p.x=c.x+200;p.y=c.y;p.weapon='pistol';p.weapons.push('pistol');p.face=Math.PI;p.swing=p.atkT=0;G().p=p;p.cd.slash=0;T.doAttack();for(let i=0;i<40&&c.by<2;i++){clear();p.x=c.x+200;p.y=c.y;p.face=Math.PI;go()}ok(c.by===2,'a shot from a distance does too');
 clear();p.x=c.x+60;p.y=c.y+20;p.face=0;p.swing=p.atkT=p.castT=0;go(20);ok(c.by===2,'standing beside it does nothing');p.reviveHold=.45;clear();go(3);ok(c.done,'holding F beside it strikes it');
 const d=bs[2];for(let i=0;i<60&&!d.done;i++){clear();p.x=d.x+50;p.y=d.y;p.reviveHold=.45;go(3)}go();ok(G().obj.done&&G().gate.open,'ringing all three opens the boss gate')}
{const {r,p}=stg(3);adv(r);const {snapshot,newClient}=require('./sync'),b=G().obj.bells[0],k=newClient();p.x=b.x+80;p.y=b.y;const first=snapshot(r,p,k,1);ok(JSON.stringify(first.pr).includes('bell')&&JSON.parse(first.g.obj).tg.length===3,'online, a browser is sent the bells near it and where all three stand');b.by=2;b.t=1.2;const next=JSON.stringify(snapshot(r,p,k,1).pr);ok(next.includes('"by":2')&&next.includes('"t":1.2'),'and each strike and swing as it happens')}
{const {r,p}=stg(3);adv(r);for(const u of [2,T.TIDE.rise+3,T.TIDE.rise+T.TIDE.hold+2,T.TIDE.rise+T.TIDE.hold+T.TIDE.fall+5]){G().tideT=u;const h=T.tideAt(u);T.tideBack();ok(Math.abs(T.tideAt(G().tideT)-h)<1e-9&&T.tideAt(G().tideT+.5)<=h,'a bell never makes the water jump or rise, from '+h.toFixed(2))}}
// A killed objective scout is replaced so the stage can still be completed.
{const {r,p}=stg(1);adv(r);const old=G().npcs.find(c=>c.wounded);G().p=p;T.hitNpc(old,1e9,0,true);ok(!old.dead,'hits cannot kill the wounded scout');old.dead=true;s.step(r,1/30);r.ev.length=0;const replacement=G().npcs.find(c=>c.wounded&&!c.dead);ok(old.dead&&replacement&&replacement!==old&&G().obj.steps[1].have===0,'a lost wounded scout is replaced while the revive objective is active')}
// A wipe restarts the current step but keeps finished steps.
{const {r,p}=stg(2);adv(r);
 const zs=G().obj.zones;zs[0].t=2.5;zs[0].done=true;G().obj.steps[1].have=1;
 T.resetStepState();
 ok(G().obj.i===1&&zs.every(z=>!z.done&&z.t===0)&&G().obj.steps[1].have===0,'a wipe restarts only the step in progress')}
// A retry resets carry and bell progress without undoing completed steps.
{const {r,p}=stg(5);adv(r);const items=G().obj.items;items[0].done=true;items[1].by=p.id;p.carry=items[1];G().obj.steps[1].have=1;T.resetStepState();ok(G().obj.i===1&&!p.carry&&items.every(c=>!c.done&&!c.by)&&G().obj.steps[1].have===0,'checkpoint retry resets carried and delivered items')}
{const {r,p}=stg(3);adv(r);const bs=G().obj.bells;bs[0].done=true;bs[0].by=3;bs[1].by=2;G().obj.steps[1].have=1;T.resetStepState();ok(G().obj.i===1&&bs.every(b=>!b.done&&!b.by)&&G().obj.steps[1].have===0,'checkpoint retry resets the bells')}
// C-17: guard bar, stagger, telegraph, enrage, phase changes and the arena.
{const br=mk(),bp=s.createRoom(br,'Detective',null,'Boss');T.enter(br);G().enemies=[];G().gate.open=true;G().killsStage=15;T.summonBoss();
 const bz=G().boss;
 ok(!!bz&&bz.guard===0&&bz.guardMax>0&&(bz.phase||0)===0&&!!G().arena,'a boss starts with a guard bar and closes the arena');
 ok(T.bossTelegraph(bz,'circle',100,.2).dur>=T.BOSS_TELEGRAPH,'a telegraph can never be shorter than the minimum');
 bp.s.crit=0;G().p=bp;
 for(let i=0;i<3;i++){bp.breakReady=6;T.hitEnemy(bz,10,0,0)}
 ok(bz.staggerT>0,'three Breaks fill the guard and stagger the boss');
 const rnd0=Math.random;Math.random=()=>.99;
 const h1=bz.hp;T.hitEnemy(bz,100,0,0);const staggeredHit=h1-bz.hp;
 bz.staggerT=0;const h2=bz.hp;T.hitEnemy(bz,100,0,0);const normalHit=h2-bz.hp;
 Math.random=rnd0;
 ok(staggeredHit>normalHit*1.2,'a staggered boss takes more damage: '+Math.round(staggeredHit)+' vs '+Math.round(normalHit));
 bz.staggerT=3;T.updateBoss(bz,.1,300,true);ok(bz.moving===false,'a staggered boss does not act');
 // A phase change clears enemy fire and gives the party a breather.
 bz.staggerT=0;bz.hp=bz.maxHp*.49;G().shots=[{x:1,y:1,vx:0,vy:0,life:9,from:'e'}];G().p=bp;
 T.hitEnemy(bz,1,0,0);
 ok(bz.phase===1&&bz.breatherT>0&&!G().shots.some(s=>s.from==='e'),'a phase change clears enemy shots and takes a breather');
 // Enrage when the clock runs out.
 bz.breatherT=0;bz.enrageT=.01;T.updateBoss(bz,.02,300,true);
 ok(bz.enraged,'the boss enrages when its clock runs out');
 // Players are free to leave the boss arena (it used to fence them in, which could trap them in walls); a respawn still lands near its edge, never in a wall.
 const out=G().arena;bp.x=out.x+out.r+400;bp.y=out.y;s.step(br,1/30);br.ev.length=0;
 ok(Math.hypot(bp.x-out.x,bp.y-out.y)>out.r+300,'players can leave the boss arena');
 bp.deadT=0;bp.respawnT=.01;bp.hp=0;s.step(br,1/30);br.ev.length=0;
 const rd=Math.hypot(bp.x-out.x,bp.y-out.y);ok(rd>out.r-300&&rd<out.r+300&&!T.blocked(bp.x,bp.y,bp.r||14),'a respawn lands near the arena edge, in the open: '+Math.round(rd));
 // Killing the boss opens the arena again.
 bp.deadT=0;bp.respawnT=0;bp.hp=bp.s.maxHp;G().p=bp;
 for(let i=0;i<20&&G().boss;i++)T.hitEnemy(bz,bz.maxHp,0,0);
 ok(!G().boss&&!G().arena,'killing the boss opens the arena')}
// C-21: the Crystal Scurrier, its pillars and its burrow.
{const cr=mk(),cp=s.createRoom(cr,'Detective',null,'Boss21');T.enter(cr);G().enemies=[];G().gate.open=true;G().killsStage=15;T.summonBoss();
 const cz=G().boss;cp.s.maxHp=99999;cp.hp=99999;
 ok(cz.name==='Crystal Scurrier','stage 1 fields the Crystal Scurrier');
 // Half life raises two pillars, and they heal it while they stand.
 cz.hp=cz.maxHp*.49;T.hitEnemy(cz,1,0,0);
 ok(cz.phase===1&&T.pillarsUp()===2,'half life raises two crystal pillars');
 cz.breatherT=0;cz.staggerT=0;const hp0=cz.hp;
 for(let i=0;i<30;i++)T.updateBoss(cz,1/30,400,false);
 ok(cz.hp>hp0,'standing pillars heal the boss: '+Math.round(hp0)+' to '+Math.round(cz.hp));
 // Solo: a plain swing does nothing, a charged move breaks it.
 const pl=(G().props||[]).find(c=>c.kind==='pillar'&&!c.done);
 ok(T.pillarHit(pl,G().p,false)===false&&!pl.done,'a plain swing does not break a pillar solo');
 ok(T.pillarHit(pl,G().p,true)===true&&pl.done,'one charged move breaks a pillar solo');ok(G().p.achievements.pillar,'charged pillar break unlocks the encounter achievement');
 // The burrow hides the boss, then it erupts under the top-threat player.
 T.startBurrow(cz);ok(cz.buried===true,'burrowing hides the boss');
 const hpB=cz.hp;T.hitEnemy(cz,500,0,0);ok(cz.hp===hpB,'a buried boss cannot be hit');
 for(let i=0;i<100&&cz.buried;i++)T.updateBoss(cz,1/30,300,true);
 ok(!cz.buried,'the boss comes back up');
 // Shard spray throws a cone, not a ring.
 G().shots=[];T.startSpray(cz);
 for(let i=0;i<40;i++)T.updateBoss(cz,1/30,200,true);
 ok(G().shots.filter(s=>s.fx==='shard').length>=5,'shard spray fires a cone of crystals')}
// Signature move hit detection uses the acting player when breaking a pillar.
// Party pillars: two players, within two seconds.
{const pr=mk(),pa=s.createRoom(pr,'Detective',null,'P21'),pb=s.addPlayer(pr,'Firefighter',null,'Q');T.enter(pr);G().enemies=[];G().gate.open=true;G().killsStage=15;T.summonBoss();
 T.spawnPillars(1);const pc=(G().props||[]).find(c=>c.kind==='pillar'&&!c.done);
 ok(T.pillarHit(pc,pa,false)===false&&!pc.done,'one hit is not enough in a party');
 ok(T.pillarHit(pc,pa,false)===false,'the same player twice is not enough either');
 ok(T.pillarHit(pc,pb,false)===true&&pc.done,'two players inside the window break the pillar');ok(pa.achievements.pillar&&pb.achievements.pillar,'both pillar contributors earn the achievement');
 // Outside the window it has to start over.
 const p2=T.spawnPillars(1),pc2=(G().props||[]).filter(c=>c.kind==='pillar'&&!c.done).pop();
 T.pillarHit(pc2,pa,false);G().t+=3;T.pillarHit(pc2,pb,false);
 ok(!pc2.done,'hits more than two seconds apart do not count')}
// C-15 party chain: one counter for the party, personal combos stay personal, and the bonus tiers bite.
{const cr=mk(),ca=s.createRoom(cr,'Detective',null,'ChainA'),cb=s.addPlayer(cr,'Firefighter',null,'ChainB');T.enter(cr);G().enemies=[];
 T.chainReset();ok(G().chain.n===0&&G().chain.t===0,'the chain starts empty');
 T.chainAdd();ok(G().chain.n===1&&Math.abs(G().chain.t-6)<1e-9,'a kill counts up and opens a six second window');
 T.chainTick(6.1);ok(G().chain.n===0,'the shared window runs out after six seconds');
 // A kill by either player feeds the same counter, and the personal combo belongs to the killer.
 const m1=T.spawnMob(0,{x:ca.x+30,y:ca.y},false),m2=T.spawnMob(0,{x:ca.x-30,y:ca.y},false);
 G().p=ca;T.killEnemy(m1);G().p=cb;T.killEnemy(m2);
 ok(G().chain.n===2&&ca.combo===1&&cb.combo===1,"either player's kill feeds the party chain while each keeps a personal combo");
 ok(ca.bestCombo===1&&cb.bestCombo===1,'the personal best is still recorded per player');
 for(let i=0;i<3;i++){G().p=ca;T.killEnemy(T.spawnMob(0,{x:ca.x+30,y:ca.y},false))}
 ok(G().chain.n===5&&T.chainBonus().spd===1.05&&/speed/.test(T.chainBonus().label),'five kills give the whole party 5 percent move speed');
 ok(T.chainBonus().dmg===1,'damage stays at 100 percent until twelve');
 while(G().chain.n<12){G().p=ca;T.killEnemy(T.spawnMob(0,{x:ca.x+30,y:ca.y},false))}
 ok(T.chainBonus().dmg===1.1,'twelve kills give the party 10 percent damage');
 while(G().chain.n<20){G().p=ca;T.killEnemy(T.spawnMob(0,{x:ca.x+30,y:ca.y},false))}
 ok(T.chainBonus().mana===2,'twenty kills double mana regeneration');
 while(G().chain.n<30){G().p=ca;T.killEnemy(T.spawnMob(0,{x:ca.x+30,y:ca.y},false))}
 ok(T.chainBonus().cd===.8,'thirty kills make every cooldown 20 percent faster');
 ok(/cooldowns/.test(T.chainBonus().label),'the label reports the strongest bonus, not the last one read');
 // The table has to reach the rules, not just exist.
 G().p=ca;G().enemies=[];
 const dm30=T.dmgMul(),cd30=T.cdMulOf(ca);T.chainReset();const dm0=T.dmgMul();
 ok(Math.abs(dm30/dm0-1.1)<1e-9,'the damage bonus reaches dmgMul');
 ok(Math.abs(cd30/ca.s.cdMul-.8)<1e-9,'the cooldown bonus reaches every ability timer');
 ok(Math.abs(T.cdMulOf(ca)/ca.s.cdMul-1)<1e-9,'and it is gone once the chain is');
 ca.x=G().safe.x;ca.y=G().safe.y;ca.input.x=1;s.step(cr,1/30);cr.ev.length=0;const x0=ca.x;
 ca.x=x0;ca.gvx=ca.gvy=0;ca.mana=0;T.chainReset();s.step(cr,1/30);cr.ev.length=0;const dx0=ca.x-x0,mg0=ca.mana;
 ca.x=x0;ca.gvx=ca.gvy=0;ca.mana=0;for(let i=0;i<5;i++)T.chainAdd();s.step(cr,1/30);cr.ev.length=0;
 ok(Math.abs((ca.x-x0)/dx0-1.05)<1e-6,'five kills really move the party 5 percent faster');
 ok(Math.abs(ca.mana/mg0-1)<1e-9,'five kills leave mana regeneration alone');
 ca.mana=0;while(G().chain.n<20)T.chainAdd();s.step(cr,1/30);cr.ev.length=0;
 ok(Math.abs(ca.mana/mg0-2)<1e-6,'twenty kills really double the mana that comes back');
 ca.input.x=0;
 // Rage: the killer fills up, allies inside 500 get a third of it, allies outside get nothing.
 T.enter(cr);G().enemies=[];T.chainReset();ca.rage=0;cb.rage=0;ca.x=G().safe.x;ca.y=G().safe.y;
 cb.x=ca.x+400;cb.y=ca.y;const rk1=T.spawnMob(0,{x:ca.x+10,y:ca.y},false);
 G().p=ca;T.killEnemy(rk1);const gainA=ca.rage,gainNear=cb.rage;
 ok(gainA>0&&Math.abs(gainNear/gainA-.35)<1e-9,"an ally inside 500 units earns 35 percent of the killer's rage");
 ca.rage=0;cb.rage=0;cb.x=ca.x+600;const rk2=T.spawnMob(0,{x:ca.x+10,y:ca.y},false);
 G().p=ca;T.killEnemy(rk2);
 ok(ca.rage>0&&cb.rage===0,'an ally beyond 500 units earns nothing');
 // A new stage wipes the chain.
 T.chainAdd();const nr=mk(),np=s.createRoom(nr,'Detective',null,'ChainNew');T.enter(nr);
 ok(G().chain.n===0,'a new stage starts with an empty chain')}
// C-16 linked ultimates: a three second window, and the party grows the effect.
{const lr=mk(),pa=s.createRoom(lr,'Detective',null,'L1'),pb=s.addPlayer(lr,'Firefighter',null,'L2'),pc=s.addPlayer(lr,'Prodigy',null,'L3'),pd=s.addPlayer(lr,'Exorcist',null,'L4');
 T.enter(lr);G().enemies=[];G().killsStage=99;G().gate.open=true;T.summonBoss();const bs=G().boss;
 T.tickLink(99);
 pa.rage=100;pa.actions.push({n:'ult'});s.step(lr,1/30);const evLink=lr.ev.slice();lr.ev.length=0;
 ok(G().link&&G().link.ids.length===1&&G().link.t>2.9&&!T.linkBonus(pa),'an ultimate alone opens a three second window and earns nothing');
 ok(evLink.some(v=>v.e&&v.e[0]==='x'&&v.e[3]==='LINK NOW!'),'allies are told to link now');
 T.openLink(pa);ok(G().link.ids.length===1&&G().link.dmg===0,'the same player cannot link twice');
 G().shots.push({from:'e',x:pa.x+20,y:pa.y,r:5,life:1,vx:0,vy:0,dmg:5});
 pb.rage=100;pb.actions.push({n:'ult'});s.step(lr,1/30);lr.ev.length=0;
 ok(G().link.ids.length===2&&G().link.dmg===.4&&T.linkTier(2)[2]==='Duo','a second ultimate inside the window makes a Duo link');
 ok(!G().shots.some(sh=>sh.from==='e'),'Duo clears every enemy shot on the field');
 ok(T.linkBonus(pa)===.4&&T.linkBonus(pb)===.4,'both ultimates gain 40 percent, including the one already running');
 pc.rage=100;pc.actions.push({n:'ult'});s.step(lr,1/30);lr.ev.length=0;
 ok(G().link.dmg===.7&&G().players.every(q=>q.inv>=T.ULT_LEN-.1),'a Trio gives 70 percent and makes the whole party invulnerable for the ultimate');
 pd.hp=1;pd.rage=100;pd.actions.push({n:'ult'});s.step(lr,1/30);lr.ev.length=0;
 ok(G().link.dmg===1&&pd.hp===pd.s.maxHp,'a Full Party doubles the ultimates and heals everyone');
 ok((bs.staggerT||0)>4&&bs.guard===0,'a Full Party staggers the boss for five seconds');
 ok(T.linkBonus(pa)===1,'the first caster still reads the new link strength');
 T.tickLink(3.1);ok(!G().link&&T.linkBonus(pa)===0,'the window closes after three seconds and the bonus goes with it');
 // The bonus has to reach ultimate damage, not just the table.
 const rnd0=Math.random;Math.random=()=>.4;
 const hitBoss=()=>{bs.hp=bs.maxHp;bs.guard=0;bs.staggerT=0;bs.armor=0;G().p=pa;pa.ult={t:0,hit:0,name:'x',col:'255,255,255',seed:1};pa.x=bs.x;pa.y=bs.y;T.ultHit(pa.ult,1);return bs.maxHp-bs.hp};
 G().p=pa;const plain=T.ultDmgFor(bs,pa,0),linked=T.ultDmgFor(bs,pa,.4);Math.random=rnd0;
 ok(plain>0&&Math.abs(linked/plain-1.4)<1e-9,'a Duo link multiplies the ultimate damage by 1.4: '+Math.round(plain)+' to '+Math.round(linked));
 const mob={kind:'rival',r:13,armor:0};ok(Math.abs(T.ultDmgFor(mob,pa,.4)/T.ultDmgFor(mob,pa,0)-1.4)<1e-9,'and the same on ordinary enemies');
 ok(Math.abs(T.bossUltDamage(bs,1e9)-bs.maxHp*.04/4)<1e-9,'even a high-damage build deals four percent divided by party size before the link bonus')}
// A late link upgrades damage that has already landed, without replaying reactions.
{const lr=mk(),a=s.createRoom(lr,'Detective',null,'Late A'),b=s.addPlayer(lr,'Detective',null,'Late B');T.enter(lr);G().enemies=[];const e=T.spawnMob(0,{x:a.x+20,y:a.y},false);e.hp=e.maxHp=100000;e.kx=e.ky=0;G().p=a;T.openLink(a);const hp=e.hp;T.ultHit({col:'255,255,255'},0);const damage=hp-e.hp;T.tickLink(2.9);G().p=b;T.openLink(b);ok(Math.abs((hp-e.hp)-damage*1.4)<1e-7,'late Duo upgrades earlier ultimate damage');ok(a.achievements.link&&b.achievements.link,'both linked players earn the achievement');T.openLink(b);ok(Math.abs((hp-e.hp)-damage*1.4)<1e-7,'repeat cast cannot apply the link bonus twice')}
// Delayed link upgrades handle target and caster state changes.
{const r=mk(),a=s.createRoom(r,'Detective',null,'Link A'),b=s.addPlayer(r,'Firefighter',null,'Link B'),c=s.addPlayer(r,'Prodigy',null,'Link C'),d=s.addPlayer(r,'Exorcist',null,'Link D');T.enter(r);G().enemies=[];const e=T.spawnMob(0,{x:a.x+30,y:a.y},false);e.hp=e.maxHp=100000;e.kx=e.ky=0;G().p=a;T.openLink(a);T.ultHit({col:'255,255,255'},0);const initial=100000-e.hp;e.hp=100000;G().p=b;T.openLink(b);ok(Math.abs(e.hp-(100000-initial*.4))<1e-7,'late bonus applies after target heals');G().p=c;T.openLink(c);ok(Math.abs(e.hp-(100000-initial*.7))<1e-7,'Trio applies only the additional tier bonus');d.deadT=10;d.hp=0;G().p=d;T.openLink(d);ok(d.hp===0&&d.deadT===10,'Full Party does not silently heal a downed player');ok(Math.abs(e.hp-(100000-initial))<1e-7,'Full Party applies only remaining bonus');
 T.tickLink(99);e.hp=e.maxHp;e.dead=false;G().p=a;T.openLink(a);T.ultHit({col:'255,255,255'},0);e.dead=true;const hp=e.hp;G().p=b;T.openLink(b);ok(e.hp===hp,'a dead target receives no late bonus');
 T.tickLink(99);e.dead=false;e.hp=e.maxHp;G().p=a;T.openLink(a);T.ultHit({col:'255,255,255'},0);const hp2=e.hp;s.removePlayer(r,a);T.enter(r);G().p=b;T.openLink(b);ok(e.hp<hp2,'a disconnected caster does not prevent a late link bonus')}
// A late bonus belongs to an earlier valid hit, even across a boss phase change.
{const r=mk(),a=s.createRoom(r,'Detective',null,'Boss link A'),b=s.addPlayer(r,'Firefighter',null,'Boss link B');T.enter(r);G().enemies=[];G().gate.open=true;T.summonBoss();const boss=G().boss;boss.x=a.x;boss.y=a.y;boss.phase=0;boss.hp=boss.maxHp*.51;boss.kx=boss.ky=0;G().p=a;T.openLink(a);T.ultHit({col:'255,255,255'},0);const afterHit=boss.hp;boss.buried=true;G().p=b;T.openLink(b);ok(boss.hp<afterHit&&boss.phase>=1,'late bonus from an earlier hit survives burrow and checks boss phase');T.tickLink(99);boss.buried=true;boss.hp=boss.maxHp;G().p=a;T.openLink(a);T.ultHit({col:'255,255,255'},0);const before=boss.hp;G().p=b;T.openLink(b);ok(boss.hp===before,'an ultimate blocked by burrow cannot create delayed damage')}
// Party feedback uses authoritative timers and enemy awareness in snapshots.
{const sr=mk(),p=s.createRoom(sr,'Detective',null,'HUD'),q=s.addPlayer(sr,'Firefighter',null,'Ally');T.enter(sr);G().enemies=[];const e=T.spawnMob(0,{x:p.x+30,y:p.y},false);e.aware=true;e.targetId=q.id;G().chain={n:12,t:2.6,tier:null};G().hopeSpent=1;const sync=require('./sync'),snap=sync.snapshot(sr,p,sync.newClient(),1),enemy=snap.e[0].find(x=>x.id===e.id);ok(snap.g.ch===12&&snap.g.ct===2.6&&snap.g.hopeSpent===1,'party chain time and Hope spent reach the client');ok(enemy.aware===true&&enemy.targetId===q.id,'enemy target marker has awareness and target in the snapshot')}
// Split objectives hand a party too small to split the design's timed version instead.
{const atStage=(n,chars)=>{const rr=mk(),list=[s.createRoom(rr,chars[0],null,'F'+n+chars.length)];
  for(let i=1;i<chars.length;i++)list.push(s.addPlayer(rr,chars[i],null,'F'+n+chars.length+i));
  T.enter(rr);const p=list[0];p.maxStage=10;p.nearSafe=true;s.hostAction(rr,p,'travel',String(n));T.enter(rr);
  T.G.enemies=[];T.G.killsStage=999;T.G.spawnT=1e9;for(const q of T.G.players)q.inv=1e9;const step=(k=1)=>{for(let i=0;i<k;i++){s.step(rr,1/30);rr.ev.length=0}};
  step(2);return {rr,list,p,step}};
 // Solo, two plates: the fallback, one plate at a time for eight seconds each.
 {const {list,p,step}=atStage(6,['Detective']);const o=T.G.obj,st=o.steps[o.i],zs=o.zones;
  ok(st.kind==='hold'&&st.simul&&!st.split&&st.aloneT===T.HOLD_ALONE_T,'one player cannot split a two plate step, so it uses the timed version');
  const stand=(z,n)=>{for(let i=0;i<n;i++){p.x=z.x;p.y=z.y;step(1)}};
  stand(zs[0],90);ok(!zs[0].done,'three seconds is not enough on the solo version');
  stand(zs[0],170);ok(zs[0].done&&zs[0].t>=T.HOLD_ALONE_T,'eight seconds lights the plate and it stays down');
  stand(zs[1],260);ok(T.G.obj.done&&T.G.gate.open,'the solo player finishes the two plate objective and the gate opens')}
 // Solo, three shrines: same fallback, and it also has to finish.
 {const {p,step}=atStage(9,['Detective']);const o=T.G.obj,st=o.steps[o.i],zs=o.zones;
  ok(zs.length===3&&!st.split&&st.aloneT===T.HOLD_ALONE_T,'a solo player lights three shrines one at a time');
  for(const z of zs){for(let i=0;i<260;i++){p.x=z.x;p.y=z.y;step(1)}}
  ok(T.G.obj.done&&T.G.gate.open,'three shrines are finishable alone')}
 // Two players still split two plates at once, and releasing one resets the hold.
 {const {list,step}=atStage(6,['Detective','Firefighter']);const o=T.G.obj,st=o.steps[o.i],zs=o.zones;
  ok(st.split&&st.aloneT===undefined,'two players for two plates keep the simultaneous version');
  const put=(a,b)=>{list[0].x=zs[0].x;list[0].y=zs[0].y;list[1].x=zs[1].x;list[1].y=zs[1].y};
  put();step(60);ok(!T.G.obj.done,'a partial hold is not the objective');
  for(let i=0;i<40;i++){put();step(1)}
  ok(T.G.obj.done&&T.G.gate.open,'two players holding both plates finish it in three seconds')}
 // A wipe restarts the step, and the step can still be finished afterwards.
 for(const [stage,name] of [[2,'beacons'],[6,'solo plates'],[9,'solo shrines']]){const {p,step}=atStage(stage,['Detective']);const zs=T.G.obj.zones;
  const light=z=>{for(let i=0;i<260&&!z.done;i++){p.x=z.x;p.y=z.y;step(1)}};
  light(zs[0]);ok(zs[0].done,stage+': first zone lit before the wipe');T.resetStepState();ok(!zs[0].done&&!T.G.obj.done,stage+': the wipe relights nothing');
  for(const z of zs)light(z);step(1);ok(T.G.obj.done&&T.G.gate.open,'a wipe does not soft-lock the '+name)}
 // A party that shrinks mid-step finishes with the fallback.
 {const {rr,list,p,step}=atStage(6,['Detective','Firefighter']);const zs=T.G.obj.zones,st=T.G.obj.steps[T.G.obj.i];ok(st.split&&st.met===false,'two players start on the simultaneous plates');
  s.removePlayer(rr,list[1]);T.enter(rr);for(const z of zs){for(let i=0;i<260&&!z.done;i++){p.x=z.x;p.y=z.y;step(1)}}step(1);
  ok(T.G.obj.done&&T.G.gate.open,'the player left behind can still finish both plates')}
 // Someone joining a fallback hold keeps the zone that is already lit.
 {const {rr,p,step}=atStage(6,['Detective']);const zs=T.G.obj.zones,st=T.G.obj.steps[T.G.obj.i];for(let i=0;i<260&&!zs[0].done;i++){p.x=zs[0].x;p.y=zs[0].y;step(1)}
  const j=s.addPlayer(rr,'Firefighter',null,'Late');T.enter(rr);j.inv=1e9;j.x=zs[0].x+900;j.y=zs[0].y;step(2);
  ok(zs[0].done&&!st.split&&T.objTargets().length===1,'a late joiner does not undo a lit plate, and the pointer stays on the other');
  for(let i=0;i<260&&!zs[1].done;i++){p.x=zs[1].x;p.y=zs[1].y;step(1)}step(1);ok(T.G.obj.done&&T.G.gate.open,'and the party finishes one plate at a time');
  const {rr:r2,step:st2,p:p2}=atStage(6,['Detective']);const z2=T.G.obj.zones;for(let i=0;i<260&&!z2[0].done;i++){p2.x=z2[0].x;p2.y=z2[0].y;st2(1)}const late=s.addPlayer(r2,'Firefighter',null,'Late2');T.enter(r2);late.inv=1e9;st2(2);s.removePlayer(r2,late);T.enter(r2);for(let i=0;i<260&&!z2[1].done;i++){p2.x=z2[1].x;p2.y=z2[1].y;st2(1)}st2(1);
  ok(T.G.obj.done&&T.G.gate.open,'joining and leaving during a hold cannot soft-lock it')}
 // The ring fills to the time the step really needs, on the server and from the wire.
 {const {step}=atStage(6,['Detective']);ok(T.zoneNeed()===T.HOLD_ALONE_T&&T.G.obj.wire.hn===T.HOLD_ALONE_T,'a fallback plate ring needs eight seconds');T.G.obj.holdNeed=T.G.obj.wire.hn;ok(T.zoneNeed()===8,'an online client reads the hold time it was sent');delete T.G.obj.holdNeed}
 {const {step}=atStage(6,['Detective','Firefighter']);ok(T.zoneNeed()===3&&T.G.obj.wire.hn===3,'a split plate ring needs three seconds')}
 // Two players on three shrines is too few to split, so it falls back.
 {const {step}=atStage(9,['Detective','Firefighter']);const o=T.G.obj,st=o.steps[o.i];
  ok(T.G.obj.zones.length===3&&!st.split&&st.aloneT===T.HOLD_ALONE_T,'two players on three shrines fall back to one at a time')}}
// Enemy health is set in hits, so the fight does not turn to chewing gum at high stages.
{const hr=mk(),hp=s.createRoom(hr,'Detective',null,'Hits');T.enter(hr);const hits=[],brutes=[];
 for(let st=1;st<=10;st++){hp.maxStage=10;hp.nearSafe=true;s.hostAction(hr,hp,'travel',String(st));T.enter(hr);
  const H=T.G;H.enemies=[];hp.lvl=st*3;T.recalc(hp);hp.weaponUpgrades={};
  const w=hp.weapons.find(x=>x!=='fists')||'fists';hp.weapon=w;const dmg=T.weaponDamage(w);
  const weak=T.spawnMob(0,{x:hp.x+200,y:hp.y},false),brute=T.spawnMob(0,{x:hp.x+240,y:hp.y},true);
  hits.push(weak.maxHp/dmg);brutes.push(brute.maxHp/weak.maxHp)}
 ok(Math.max(...hits)/Math.min(...hits)<1.001,'a weak minion takes the same number of hits at every stage: '+hits[0].toFixed(2));
 ok(hits[0]>1.2&&hits[0]<3,'and that number is snappy rather than spongy: '+hits[0].toFixed(2)+' hits at the recommended level');
 ok(Math.abs(brutes[0]-T.MOB.strong.hp/T.MOB.weak.hp)<1e-9&&Math.max(...brutes)/Math.min(...brutes)<1.001,'brutes keep their place in the family at every stage: '+(brutes[0]).toFixed(2)+' times a weak minion');
 ok(Math.abs(T.mobUnit(10)/T.mobUnit(1)-(11+2.6*30)/(11+2.6*3))<1e-9,'the unit follows recommended-level damage instead of a runaway curve')}
// A melee upgrade now buys damage as well as reach.
{const mr=mk(),mp=s.createRoom(mr,'Firefighter',null,'Melee');T.enter(mr);const H=T.G;H.enemies=[];
 const w=mp.weapons.find(x=>{const M=T.WEAPONS[x].m;return M!=='shoot'&&M!=='spell'})||'fists';mp.weapon=w;
 const dummy=T.spawnMob(0,{x:mp.x+40,y:mp.y},false);dummy.hp=dummy.maxHp=1e6;dummy.armor=0;dummy.kx=dummy.ky=0;
 const rnd0=Math.random;Math.random=()=>.4;
 const swing=(up)=>{mp.weaponUpgrades={[w]:up};T.recalc(mp);mp.s.crit=0;mp.cd.slash=0;mp.face=0;mp.x=dummy.x-24;mp.y=dummy.y;H.p=mp;
   mp.breakReady=0;dummy.kx=dummy.ky=0;dummy.brokenT=0;dummy.statusT=0;dummy.statusType='';dummy.statusBy=0;dummy.hp=dummy.maxHp;const before=dummy.hp;T.doAttack();return before-dummy.hp};
 const avg=(up)=>{let t=0;for(let i=0;i<60;i++)t+=swing(up);return t/60};
 const d0=avg(0),d1=avg(1),d2=avg(2);Math.random=rnd0;
 ok(T.MELEE_UP[0]===1&&T.MELEE_UP[1]===1.2&&T.MELEE_UP[2]===1.5,'the swing table is exactly 1, 1.2 and 1.5');
 ok(d0>0&&d1/d0>1.1&&d1/d0<1.33&&d2/d0>1.36&&d2/d0<1.66,'a melee upgrade adds damage in the same 1.2 and 1.5 steps a ranged upgrade gives (hit variance allowed): '+Math.round(d0)+' '+Math.round(d1)+' '+Math.round(d2))}
// The HUD pointer knows where every kind of objective is.
{const go=(n,chars)=>{const rr=mk(),list=[s.createRoom(rr,chars[0],null,'O'+n+chars.length)];
  for(let i=1;i<chars.length;i++)list.push(s.addPlayer(rr,chars[i],null,'O'+n+chars.length+i));
  T.enter(rr);const p=list[0];p.maxStage=10;p.nearSafe=true;s.hostAction(rr,p,'travel',String(n));T.enter(rr);
  T.G.enemies=[];T.G.killsStage=999;T.G.spawnT=1e9;for(const q of T.G.players)q.inv=1e9;s.step(rr,1/30);rr.ev.length=0;T.enter(rr);return {rr,p,list}};
 {const {rr,p}=go(1,['Detective']);const o=T.G.obj,st=o.steps[o.i],tg=T.objTargets(),scout=T.G.npcs.find(c=>c.wounded);
  ok(st.kind==='revive'&&tg.length===1&&tg[0].label==='Scout'&&tg[0].x===scout.x&&tg[0].y===scout.y,'the revive step points at the wounded scout')}
 {const {rr,p}=go(6,['Detective']);const o=T.G.obj,st=o.steps[o.i],zs=o.zones;
  ok(st.kind==='hold'&&T.objTargets().length===2,'a two plate step points at both plates');
  zs[0].done=true;zs[0].t=99;ok(T.objTargets().length===1,'and stops pointing at the plate that is already down');
  p.x=zs[1].x;p.y=zs[1].y;for(let i=0;i<260;i++){p.x=zs[1].x;p.y=zs[1].y;s.step(rr,1/30);rr.ev.length=0}
  ok(T.G.obj.done&&T.objTargets().length===0,'a finished objective leaves nothing to point at '+JSON.stringify({i:T.G.obj.i,done:!!T.G.obj.done,z:zs.map(z=>[!!z.done,+(z.t||0).toFixed(1)]),dead:p.deadT>0,inv:p.inv>9}))}
 {const {rr,p}=go(5,['Detective']);const o=T.G.obj,st=o.steps[o.i];
  ok(st.kind==='carry'&&T.objTargets().length===3&&T.objTargets().every(t=>t.label==='Canister'),'a carry step points at every canister still on the ground');
  p.carry={x:0,y:0,done:false,by:p.id};ok(T.objTargets().length===3&&T.objTargets().every(t=>t.label==='Vent'),'and points to each unfilled vent once somebody is carrying');p.carry=null}
 {const {rr,p}=go(3,['Detective']);const o=T.G.obj,st=o.steps[o.i];
  ok(st.kind==='bells'&&T.objTargets().length===3&&T.objTargets().every(t=>t.label==='Bell'),'a bell step points at every bell still to ring')}
 {const {rr,p}=go(2,['Detective']);const o=T.G.obj,st=o.steps[o.i];
  ok(T.objTargets().length>=1,'a beacon step points at the beacons that are still dark')}}
// C-50: Midnight Warrens keeps its lanterns, light radius, carrier targeting and exit hold on the shared rules.
{
 const go=(chars=['Detective'])=>{const rr=mk(),list=[s.createRoom(rr,chars[0],null,'W'+chars.length)];
  for(let i=1;i<chars.length;i++)list.push(s.addPlayer(rr,chars[i],null,'W'+chars.length+i));
  T.enter(rr);const p=list[0];p.maxStage=10;p.nearSafe=true;s.hostAction(rr,p,'travel','8');T.enter(rr);T.G.enemies=[];T.G.spawnT=1e9;T.G.killsStage=999;for(const q of list)q.inv=1e9;s.step(rr,1/30);rr.ev.length=0;T.enter(rr);return{rr,list,p,q:list[1],step:k=>{for(let i=0;i<(k||1);i++){s.step(rr,1/30);rr.ev.length=0}T.enter(rr)}}};
 {const {rr,p}=go(),o=T.G.obj,st=o.steps[o.i],ls=o.items||[],c=ls[0];
  ok(st.kind==='carry'&&ls.length===2&&ls.every(x=>x.kind==='lantern'),'Stage 8 brings two lanterns before the carry step');
  ok(T.objTargets().length===2&&T.objTargets().every(t=>t.label==='Lantern'),'both lanterns are objective targets');
  T.G.props=[c];p.x=c.x+T.WARREN.light-1;p.y=c.y;ok(T.inLanternLight(p),'a lantern clears the view inside 200 units');p.x+=2;ok(!T.inLanternLight(p),'the view returns to darkness outside 200 units');
  T.G.p=p;p.carry=c;c.by=p.id||1;const e=T.spawnLightbreaker();e.x=p.x+500;e.y=p.y;ok(T.threatTarget(e)===p,'a Lightbreaker crosses other threats to target the lantern carrier');
  T.playerDown(p);ok(!p.carry&&!c.by&&!T.lanternCarrier(p),'a fallen carrier drops the light where it is');
  ok(T.inLanternLight({x:c.x,y:c.y}),'a dropped lantern keeps lighting its radius')}
 {const {rr,p,q,step}=go(['Detective','Firefighter']),o=T.G.obj,items=o.items.slice(),drop=o.drop;
  ok(items.length===2&&drop.kind==='drop','the exit is ready for both lanterns');
  for(const c of items){p.x=c.x;p.y=c.y;step();ok(p.carry===c&&T.lanternCarrier(p),'walking over a lantern lifts it');p.x=drop.x;p.y=drop.y;step();ok(c.done&&!p.carry,'walking to the exit delivers each lantern')}
  step();T.enter(rr);let st=o.steps[o.i];ok(st.kind==='exit'&&T.objTargets().length===1&&T.objTargets()[0].label==='Exit','two delivered lanterns lead to the exit hold');
  p.x=drop.x;p.y=drop.y;q.x=q.y=drop.x+500;T.exitStep(st,2);ok(st.have===0,'one holder cannot finish a two-human party');
  q.x=drop.x;q.y=drop.y;T.exitStep(st,st.need);ok(st.have===st.need&&st.met,'two players hold the exit together');
  T.objStep(0);ok(o.done&&T.G.gate.open,'holding all five seconds opens the boss gate');
  p.carry=items[0];items[0].by=p.id||1;p.carry.done=false;const sync=require('./sync'),snap=sync.snapshot(rr,q,sync.newClient(),1),row=snap.p[0].find(x=>x.id===p.id),carry=JSON.parse(row.carry);ok(carry.kind==='lantern','the carried lantern is sent to the other player')}
}
// C-51: Cyber Dread's 60% shield, linked terminals, two attacks and 30% overheat.
{
 const go=(chars=['Detective'])=>{const rr=mk(),list=[s.createRoom(rr,chars[0],null,'C'+chars.length)];
  for(let i=1;i<chars.length;i++)list.push(s.addPlayer(rr,chars[i],null,'C'+chars.length+i));
  T.enter(rr);const p=list[0];p.maxStage=10;p.nearSafe=true;s.hostAction(rr,p,'travel','8');T.enter(rr);T.G.enemies=[];T.G.spawnT=1e9;T.summonBoss();const e=T.G.boss;e.act='walk';e.actT=99;e.cd=99;for(const q of list){q.inv=1e9;q.hp=q.s.maxHp}return{rr,list,p,q:list[1],e,G:T.G}};
 {const {rr,p,e,G}=go();e.hp=e.maxHp*.59;T.bossPhaseCheck(e);const terms=G.props.filter(o=>o.kind==='terminal'),drones=G.enemies.filter(o=>o.cyberDrone);
  ok(e.phase===1&&e.cyberShield===1&&terms.length===1&&drones.length===1,'at 60% the solo boss gets one linked terminal and Shield Drone');
  const hp=e.hp;p.x=e.x+30;p.y=e.y;G.p=p;T.hitEnemy(e,100,0,0,true);ok(e.hp===hp,'the Cyber Dread cannot be hurt while its shield is up');
  p.x=terms[0].x;p.y=terms[0].y;T.cyberTick(T.CYBER.soloHack-.2);ok(e.cyberShield===1&&e.hackT>0,'solo hacking needs the full doubled hold');
  T.cyberTick(.21);ok(!e.cyberShield&&!e.hackT&&terms[0].done&&drones[0].dead,'the solo terminal destroys its drone and drops the shield')}
 {const {rr,p,q,e,G}=go(['Detective','Firefighter']),terms=()=>G.props.filter(o=>o.kind==='terminal');
  e.hp=e.maxHp*.59;T.bossPhaseCheck(e);const ts=terms();ok(ts.length===2,'two players get two terminals');
  p.x=ts[0].x;p.y=ts[0].y;q.x=q.y=10000;T.cyberTick(T.CYBER.partyHack+1);ok(e.cyberShield&&e.hackT===0,'one holder cannot finish the party hack');
  q.x=ts[1].x;q.y=ts[1].y;T.cyberTick(T.CYBER.partyHack);ok(!e.cyberShield&&ts.every(t=>t.done),'two distinct holders strip the shield together');
  const sync=require('./sync'),snap=sync.snapshot(rr,q,sync.newClient(),1),wire=snap.pr&&snap.pr[0].filter(o=>o.k==='terminal');ok(wire&&wire.length===2&&wire.every(o=>o.d===1),'completed terminal state reaches the other player');
  e.hp=e.maxHp*.29;T.bossPhaseCheck(e);ok(e.phase===2&&e.overheat===1&&!e.cyberShield,'at 30% Overheat starts and remains vulnerable')}
 {const {rr,p,e,G}=go();e.finalDone=true;G.p=p;T.startCyberGrid(e);const l=T.cyberLine(e,1,1);p.inv=0;p.x=(l.x1+l.x2)/2;p.y=(l.y1+l.y2)/2;const hp=p.hp;e.actT=0;T.updateBoss(e,1/30,100,true);ok(p.hp<hp,'Laser Grid hurts a player standing on one of its moving lines');ok(G.fx.some(f=>f.k==='cyberGrid'),'the grid has a matching impact event');
  p.inv=1e9;e.act='walk';e.actT=1;T.startMissileLock(e);const target=e.lockId;e.actT=0;T.updateBoss(e,1/30,100,true);const ms=G.shots.filter(s=>s.missile);ok(ms.length===T.CYBER.missileCount&&ms.every(s=>s.target===target),'Missile Lock sends a three-missile volley at one player');
  const sync=require('./sync'),snap=sync.snapshot(rr,p,sync.newClient(),1),wire=snap.h&&snap.h[0].filter(s=>s.missile);ok(wire&&wire.length===T.CYBER.missileCount&&wire.every(s=>s.target===target),'homing missile target reaches the client')}
}
// C-52: Blightmoor's growing ground corruption, Corruptor and simultaneous shrine burn.
{
 const go=(chars=['Detective'])=>{const rr=mk(),list=[s.createRoom(rr,chars[0],null,'B'+chars.length)];
  for(let i=1;i<chars.length;i++)list.push(s.addPlayer(rr,chars[i],null,'B'+chars.length+i));
  T.enter(rr);const p=list[0];p.maxStage=10;p.nearSafe=true;s.hostAction(rr,p,'travel','9');T.enter(rr);T.G.enemies=[];T.G.spawnT=1e9;for(const q of list){q.inv=1e9;q.hp=q.s.maxHp}return{rr,list,p,q:list[1],r:list[2],G:T.G}};
 {const {rr,p,q,G}=go(['Detective','Firefighter']);const patches=T.corruptionPatches(),h=patches[0],r=h.r;ok(patches.length===T.BLIGHT.patches,'Stage 9 starts with three corruption patches');
  T.blightTick(2);ok(h.r>r&&h.r<=T.BLIGHT.maxR,'corruption grows across the moor');
  p.x=h.x;p.y=h.y;const slow=T.envSpeed(p);p.x=h.x+h.r+100;p.y=h.y;ok(slow<T.envSpeed(p)&&Math.abs(slow-T.BLIGHT.slow)<1e-6,'players move slower inside corruption');
  const e=T.spawnCorruptor(),inside=T.corruptionPatches()[0];e.x=inside.x;e.y=inside.y;e.sp=0;e.hp=e.maxHp*.5;G.p=p;const hp=e.hp;T.updateEnemy(e,1);ok(e.hp>hp,'a Corruptor heals while standing in corruption');
  G.p=p;const n=T.corruptionPatches().length;e.hp=1;T.hitEnemy(e,10,0,0,true);ok(e.dead&&T.corruptionPatches().length===n+1,'killing a Corruptor spreads a fresh patch');
  const sent=T.corruptionPatches().at(-1);q.x=sent.x;q.y=sent.y;const sync=require('./sync'),snap=sync.snapshot(rr,q,sync.newClient(),1),wire=snap.z&&snap.z[0].filter(h=>h.k==='corruption');ok(wire&&wire.some(h=>h.r>0&&h.r===sent.r),'corruption shape and radius reach other players')}
 {const {rr,list,p,q,r,G}=go(['Detective','Firefighter','Prodigy']);G.killsStage=T.quota(9);T.objStep(0);const st=G.obj.steps[G.obj.i],zs=G.obj.zones;ok(st.kind==='hold'&&zs.length===3,'Stage 9 now asks all three shrines to be held');
  p.x=zs[0].x;p.y=zs[0].y;q.x=zs[0].x;q.y=zs[0].y;r.x=zs[1].x;r.y=zs[1].y;T.holdStep(st,4);ok(st.have===2&&st.holdT===0,'the same player cannot count for two shrines');
  q.x=zs[1].x;q.y=zs[1].y;r.x=zs[2].x;r.y=zs[2].y;T.holdStep(st,4);ok(st.met&&G.blightBurned&&T.corruptionPatches().length===0,'three distinct holders burn back all corruption together');
  T.objStep(0);ok(G.obj.done&&G.gate.open,'the completed shrine hold opens the Stage 9 gate')}
 {const {rr,p,q,G}=go(['Detective','Firefighter']);G.killsStage=T.quota(9);T.objStep(0);const st=G.obj.steps[G.obj.i],zs=G.obj.zones;p.x=zs[0].x;p.y=zs[0].y;T.holdStep(st,T.HOLD_ALONE_T);ok(st.have===1&&zs[0].done&&!G.blightBurned,'a 2-human party falls back to one shrine at a time');
  p.x=zs[1].x;p.y=zs[1].y;T.holdStep(st,T.HOLD_ALONE_T);p.x=zs[2].x;p.y=zs[2].y;T.holdStep(st,T.HOLD_ALONE_T);ok(st.met&&G.blightBurned,'the solo fallback burns all three shrines in turn')}
}
// C-53: Void Weaver threads, pairs, guard exposure and the shrinking arena.
{
 const go=(chars=['Detective'])=>{const rr=mk(),list=[s.createRoom(rr,chars[0],null,'V'+chars.length)];
  for(let i=1;i<chars.length;i++)list.push(s.addPlayer(rr,chars[i],null,'V'+chars.length+i));
  T.enter(rr);const p=list[0];p.maxStage=10;p.nearSafe=true;s.hostAction(rr,p,'travel','9');T.enter(rr);T.G.enemies=[];T.G.spawnT=1e9;T.summonBoss();const e=T.G.boss;e.act='walk';e.actT=99;e.cd=99;for(const q of list){q.inv=1e9;q.hp=q.s.maxHp}return{rr,list,p,q:list[1],r:list[2],e,G:T.G}};
 {const {rr,p,q,e,G}=go(['Detective','Firefighter']);p.x=G.arena.x-100;p.y=G.arena.y;q.x=G.arena.x+100;q.y=G.arena.y;T.pairTethers(e);
  ok(p.voidMate===q.id&&q.voidMate===p.id,'two players receive distinct reciprocal tethers');
  p.inv=q.inv=0;const hp=p.hp, hq=q.hp;p.x=q.x=p.x+20;p.y=q.y=q.y;T.weaverTick(T.WEAVER.painCd);ok(p.hp<hp&&q.hp<hq,'standing too close hurts both tethered players');
  p.inv=q.inv=0;p.deadT=q.deadT=0;p.respawnT=q.respawnT=0;p.hp=p.s.maxHp;q.hp=q.s.maxHp;p.voidPain=q.voidPain=0;p.x=G.arena.x-200;q.x=G.arena.x+200;p.y=q.y=G.arena.y;const hp2=p.hp,hq2=q.hp;T.weaverTick(T.WEAVER.painCd);ok(p.hp<hp2&&q.hp<hq2,'standing too far apart hurts both tethered players');
  p.x=G.arena.x-90;p.y=G.arena.y;q.x=G.arena.x+90;q.y=G.arena.y;e.guard=0;T.bossGuard(e,T.WEAVER.threadGuard);ok(e.guard===0,'Void Weaver guard cannot fill without a thread cut');
  const t={x1:G.arena.x,y1:G.arena.y-300,x2:G.arena.x,y2:G.arena.y+300,cut:false};e.threads=[t];e.act='threadCut';T.weaverTick(1/30);ok(t.cut&&e.guardOpen>0&&e.guard===T.WEAVER.threadGuard,'a crossing tether cuts a thread and opens guard');
  const sync=require('./sync'),snap=sync.snapshot(rr,q,sync.newClient(),1),row=snap.p[0].find(o=>o.id===p.id);ok(row&&row.voidMate===q.id,'the partner id reaches the other player')}
 {const {rr,p,e,G}=go();T.pairTethers(e);const target=T.tetherTarget(p);ok(!p.voidMate&&target.x&&target.y,'solo is tethered to a fixed arena anchor');ok(Math.abs(Math.hypot(target.x-G.arena.x,target.y-G.arena.y)-T.WEAVER.anchor)<.01,'the solo anchor sits on the arena edge')}
 {const {rr,list,p,q,r,e,G}=go(['Detective','Firefighter','Prodigy']);T.pairTethers(e);ok(list.filter(x=>x.voidAx||x.voidAy).length===1&&list.filter(x=>x.voidMate).length===2,'an odd party tethers two players and anchors the third')}
 {const {rr,p,e,G}=go();e.finalDone=true;p.x=e.x+100;p.y=e.y;T.startVoidOrb(e);const target=e.orbTarget;e.actT=0;T.updateBoss(e,1/30,100,true);const orb=G.shots.find(s=>s.voidOrb);ok(orb&&orb.target===target,'Void Orb follows one targeted player');
  const sync=require('./sync'),snap=sync.snapshot(rr,p,sync.newClient(),1),wire=snap.h&&snap.h[0].find(s=>s.voidOrb);ok(wire&&wire.target===target,'the Void Orb target reaches the client')}
 {const {rr,p,e,G}=go();e.hp=e.maxHp*.59;T.bossPhaseCheck(e);ok(e.tethers&&e.phase===1,'the 60% phase creates tethers');e.hp=e.maxHp*.24;T.bossPhaseCheck(e);T.weaverTick(T.WEAVER.shrinkT);ok(e.phase===2&&G.arena.r0===600&&G.arena.r<T.WEAVER.shrinkMin+T.bossOut(e)+1,'at 25% Unmake shrinks the arena');
  const sync=require('./sync'),snap=sync.snapshot(rr,p,sync.newClient(),1);ok(JSON.parse(snap.g.ar).r===Math.round(G.arena.r),'shrinking arena radius reaches the client')}
}
// An online client cannot see the objective's rules or far props, so the snapshot carries where to point.
{const {snapshot,newClient}=require('./sync');const rr=mk(),p=s.createRoom(rr,'Detective',null,'Wire');T.enter(rr);p.maxStage=10;p.nearSafe=true;s.hostAction(rr,p,'travel','1');T.enter(rr);T.G.enemies=[];T.G.killsStage=999;T.G.spawnT=1e9;p.inv=1e9;s.step(rr,1/30);rr.ev.length=0;T.enter(rr);
 const scout=T.G.npcs.find(c=>c.wounded);scout.x=p.x+5000;scout.y=p.y;s.step(rr,1/30);rr.ev.length=0;T.enter(rr);
 const m=snapshot(rr,p,newClient(),1),o=JSON.parse(m.g.obj);ok(o.tg.length===1&&o.tg[0][2]==='Scout'&&Math.abs(o.tg[0][0]-scout.x)<=5&&!(m.n&&m.n[0].some(c=>c.wounded)),'the snapshot names a target the client has not been sent');
 const client={i:o.i,done:false,steps:[],cur:{have:o.h,need:o.n,label:o.l},tg:o.tg,holdNeed:o.hn},real=T.G.obj;T.G.obj=client;const out=T.objTargets();T.G.obj=real;ok(out.length===1&&out[0].label==='Scout'&&out[0].x===o.tg[0][0],'the client turns it into a pointer without the step list')}
// Reactions are limited per target, so fast weapons cannot turn every second hit into rage and boss guard.
{const r=mk(),a=s.createRoom(r,'Detective',null,'Rate');T.enter(r);G().mp=false;G().enemies=[];const e=rxFoe(rxBy(),G().safe.y);G().enemies=[e];a.rage=0;G().p=a;
 T.hitEnemy(e,10,0,0);T.hitEnemy(e,10,0,0);ok(a.rage===6,'the second hit reacts');for(let i=0;i<8;i++)T.hitEnemy(e,10,0,0);ok(a.rage===6&&e.statusT>0,'further hits only refresh the status during the cooldown');
 G().t+=2.01;T.hitEnemy(e,10,0,0);ok(a.rage===12,'the next reaction fires once the cooldown ends');
 const b=rxFoe(rxBy()+40,G().safe.y);G().enemies.push(b);T.hitEnemy(b,10,0,0);T.hitEnemy(b,10,0,0);ok(a.rage===18,'the cooldown belongs to each target')}
// C-22 Stage 2: the thicket hides enemies, Stalkers ambush from it, and beacons need defending.
{const go=(n,chars=['Detective'])=>{const rr=mk(),list=[s.createRoom(rr,chars[0],null,'T'+n)];for(let i=1;i<chars.length;i++)list.push(s.addPlayer(rr,chars[i],null,'T'+n+i));T.enter(rr);const p=list[0];p.maxStage=10;p.nearSafe=true;s.hostAction(rr,p,'travel',String(n));T.enter(rr);T.G.enemies=[];T.G.killsStage=999;T.G.spawnT=1e9;for(const q of T.G.players)q.inv=1e9;const step=(k=1)=>{for(let i=0;i<k;i++){s.step(rr,1/30);rr.ev.length=0}T.enter(rr)};step(1);T.G.enemies=[];return{rr,p,list,step}};
 const coverAt=()=>{const W=T.G.w,c=W.cover.find(c=>Math.hypot((c%MW_+.5)*40-T.G.safe.x,((c/MW_|0)+.5)*40-T.G.safe.y)>600);return{x:(c%MW_+.5)*40,y:((c/MW_|0)+.5)*40}};
 const clearTo=(a,b)=>{const W=T.G.w;for(let k=0;k<=20;k++){const x=(a.x+(b.x-a.x)*k/20)/40|0,y=(a.y+(b.y-a.y)*k/20)/40|0;W.map[y*MW_+x]=0}};
 {go(2);const a=T.G.w,c=T.genCitySeeded(777),d=T.genCitySeeded(777);ok(a.cover.length>=30&&a.props.some(o=>o.t==='thicket'),'stage 2 grows thicket patches: '+a.cover.length+' tiles');ok(c.cover.length===d.cover.length&&c.cover.every((v,i)=>v===d.cover[i]),'the same seed grows the same thicket, so client and server agree');go(1);ok(T.G.w.cover.length===0&&!T.G.w.props.some(o=>o.t==='thicket'),'other stages have none')}
 {const {p}=go(2),o=coverAt(),e=T.spawnMob(0,o,false);p.x=o.x+200;p.y=o.y;e.flash=0;ok(T.inThicket(e)&&T.concealed(e,p),'an enemy in the thicket is hidden beyond 120 units');p.x=o.x+100;ok(!T.concealed(e,p),'and shows inside 120 units');p.x=o.x+200;e.markT=2;ok(!T.concealed(e,p),'a marked enemy shows through the thicket');e.markT=0;e.flash=.1;ok(!T.concealed(e,p),'so does one that was just hit');e.flash=0;e.kind='boss';ok(!T.concealed(e,p),'a boss never hides');e.kind='rival';
  clearTo(o,{x:p.x,y:p.y});T.G.p=p;ok(T.teamTarget(p,'shooter',{x:o.x,y:o.y})===null,'Mark cannot pick an enemy the player cannot see');p.x=o.x+100;ok(T.teamTarget(p,'shooter',{x:o.x,y:o.y})===e,'but can once it is in sight')}
 {const {p,step}=go(2),o=coverAt();p.x=T.G.safe.x;p.y=T.G.safe.y;const made=[];for(let i=0;i<40&&made.length<2;i++){const e=T.spawnStalker();if(e)made.push(e)}ok(made.length>=1&&made.every(e=>e.role==='stalker'&&e.lurk&&T.inThicket(e)&&Math.hypot(e.x-p.x,e.y-p.y)>=300),'Stalkers spawn lurking in cover, away from players');T.G.enemies=[];
  const e=T.spawnStalker();e.x=o.x;e.y=o.y;e.cd=99;p.x=o.x+600;p.y=o.y;p.inv=1e9;step(30);ok(e.lurk&&e.x===o.x&&!(e.aimT>0),'a Stalker waits while nobody is near');
  const q={x:o.x+180,y:o.y};clearTo(o,q);p.x=q.x;p.y=q.y;step(1);ok(e.aimT>0&&!T.concealed(e,p),'a player in range sets off a visible warning first');
  const hp=p.hp;for(let i=0;i<30&&!(e.pounceT>0);i++){p.inv=0;p.x=q.x;p.y=q.y;step(1)}ok(e.pounceT>0&&!e.lurk,'then it lunges');for(let i=0;i<30&&e.pounceT>0;i++){p.inv=0;p.x=q.x;p.y=q.y;step(1)}ok(p.hp<hp&&!(e.exposedT>0),'a lunge that lands hurts');
  e.lurk=true;e.pounceT=0;e.aimT=0;e.x=o.x;e.y=o.y;e.kx=e.ky=0;p.x=q.x;p.y=q.y;p.inv=1e9;for(let i=0;i<60&&!(e.exposedT>0);i++){p.x=q.x;p.y=q.y;step(1)}ok(e.exposedT>0,'a lunge that is dodged leaves it open')}
 {const {p,step}=go(2),st=T.G.obj.steps[T.G.obj.i],zs=T.G.obj.zones;ok(st.guard&&zs.length===3&&T.objTargets()[0].label==='Beacon','Stage 2 asks for three guarded beacons');const z=zs[0],hold=k=>{for(let i=0;i<k;i++){p.x=z.x;p.y=z.y;step(1)}};
  T.G.w.cover.length=0;const before=T.G.enemies.length;hold(1);ok(T.G.enemies.length-before===2&&z.alarm,'starting a beacon draws a wave at the lighter');hold(30);ok(T.G.enemies.length-before===2,'but only one wave per beacon');
  T.G.enemies=[];p.x=z.x;p.y=z.y;const lit=z.t;p.inv=0;T.G.p=p;T.hurtPlayer(1);ok(Math.abs(z.t-(lit-1))<1e-9,'a hit on the lighter sets the beacon back a second');p.inv=1e9;
  const t0=z.t;p.x=z.x+300;p.y=z.y;p.inv=0;T.G.p=p;T.hurtPlayer(1);ok(z.t===t0,'a hit away from the beacon does not');p.inv=1e9;
  T.resetStepState();ok(!z.alarm&&z.t===0,'a wipe resets the beacon and its wave');for(const y of zs){for(let i=0;i<200&&!y.done;i++){p.x=y.x;p.y=y.y;T.G.enemies=[];step(1)}}step(1);ok(T.G.obj.done&&T.G.gate.open,'a solo player can light all three and open the gate')}
 {const {list,step}=go(2,['Detective','Firefighter']),z=T.G.obj.zones[0],before=T.G.enemies.length;list[0].x=z.x;list[0].y=z.y;step(1);ok(T.G.enemies.length-before===Math.round(2*1.3),'the wave grows with the party')}
 {const {snapshot,newClient}=require('./sync'),{rr,p}=go(2);s.step(rr,1/30);T.enter(rr);const w=JSON.parse(snapshot(rr,p,newClient(),1).g.obj);ok(w.hn===5&&w.tg.length===3&&w.tg[0][2]==='Beacon','online clients get the beacon names and the five second ring')}}
// Enemy AI: enemies press in turns, track then commit, punish openings, and do not forget a player at the safehouse.
{const arena=(chars=['Detective'])=>{const rr=mk(),list=[s.createRoom(rr,chars[0],null,'AI')];for(let i=1;i<chars.length;i++)list.push(s.addPlayer(rr,chars[i],null,'AI'+i));T.enter(rr);const W=T.G.w;for(let y=2;y<MH_-2;y++)for(let x=2;x<MW_-2;x++)W.map[y*MW_+x]=0;T.G.enemies=[];T.G.spawnT=1e9;T.G.villT=1e9;T.G.gate.open=true;const p=list[0];p.x=T.G.safe.x+900;p.y=T.G.safe.y;p.inv=1e9;const step=(k=1)=>{for(let i=0;i<k;i++){s.step(rr,1/30);rr.ev.length=0;T.enter(rr)}};return{rr,p,list,step}};
 const foe=(p,dx,dy,role='rusher')=>{const e=T.spawnMob(0,{x:p.x+dx,y:p.y+dy},role==='brute');e.role=role;e.method='melee';e.a.melee=true;e.aware=true;e.alerted=true;e.hp=e.maxHp=1e6;e.cd=0;return e};
 {const {p,step}=arena(),es=[0,1,2,3,4,5].map(i=>foe(p,Math.cos(i)*100,Math.sin(i)*100));let most=0,orbit=0;for(let i=0;i<30;i++){p.inv=1e9;step(1);most=Math.max(most,es.filter(e=>e.wind>0).length);orbit=Math.max(orbit,es.filter(e=>e.slotA!==undefined&&!(e.wind>0)).length)}ok(most<=2,'at most two enemies wind up on one player: '+most);ok(orbit>=4,'the others circle and wait');const had=new Set();for(let i=0;i<240;i++){p.inv=1e9;step(1);es.forEach((e,j)=>{if(e.wind>0)had.add(j)})}ok(had.size>2,'slots rotate, so more than two get a turn: '+had.size)}
 {const {p}=arena(),e=foe(p,20,0);T.G.p=p;e.wind=e.windMax=1;e.ang=Math.PI;p.x=e.x;p.y=e.y-100;T.updateEnemy(e,.1);const t1=e.ang;ok(t1!==Math.PI,'aim follows the player during the wind-up');e.wind=.2;e.ang=0;const x0=e.x;T.updateEnemy(e,.01);ok(e.ang===0&&e.x!==x0,'near the end it commits and steps forward, so a late dodge works')}
 {const {p}=arena(),e=foe(p,20,0,'brute');T.G.p=p;e.wind=e.windMax=.01;e.delayed=false;p.dashT=.2;const dc=T.AI.delayChance;T.AI.delayChance=1;T.updateEnemy(e,.02);T.AI.delayChance=dc;ok(e.wind>0&&e.delayed,'a brute can hold its swing to catch a panic dodge');p.dashT=0;e.wind=.01;T.updateEnemy(e,.02);ok(!(e.wind>0),'but only once per swing')}
 {const {p}=arena(),e=foe(p,20,0);T.G.p=p;e.wind=e.windMax=.01;e.comboLeft=1;e.delayed=true;T.updateEnemy(e,.02);ok(e.wind>0&&e.comboLeft===0,'an attack can chain into a second one');e.wind=.01;T.updateEnemy(e,.02);ok(!(e.wind>0)&&!e.tok,'and the slot is given up afterwards')}
 {const {p,step}=arena(),e=foe(p,200,0);e.cd=9;T.G.p=p;T.updateEnemy(e,.01);ok(!(e.rushT>0),'no rush while the player is not open');p.healFx=.8;T.updateEnemy(e,.01);ok(e.rushT>0&&e.cd<=.05,'healing draws a rush from nearby enemies');e.rushT=0;e.cd=9;T.updateEnemy(e,.01);ok(!(e.rushT>0),'on a cooldown');p.healFx=0;e.punishCd=0;p.reviveProgress=.3;T.updateEnemy(e,.01);ok(e.rushT>0,'reviving an ally leaves the reviver open too')}
 {const {p}=arena(),e=foe(p,300,0);e.a.melee=false;e.a.atk=1;e.method='shoot';e.role='shooter';T.G.shots=[];T.G.p=p;p.vx=0;p.vy=0;T.updateEnemy(e,.01);const st=T.G.shots.pop();e.cd=0;e.x=p.x+300;e.y=p.y;p.vx=0;p.vy=200;T.updateEnemy(e,.01);const ld=T.G.shots.pop();ok(Math.abs(st.vy)<1&&ld.vy>10,'a shooter leads a moving player')}
 {const {p,step}=arena(),e=foe(p,120,0);e.cd=0;p.x=T.G.safe.x;p.y=T.G.safe.y;e.x=p.x+120;e.y=p.y;const hp=p.hp;p.inv=0;for(let i=0;i<60;i++){p.inv=0;p.x=T.G.safe.x;p.y=T.G.safe.y;step(1)}ok(e.aware&&p.hp===hp,'enemies stay alert outside the safehouse without hurting anyone inside');ok(Math.hypot(e.x-p.x,e.y-p.y)>=150,'and keep back from it')}
 {const {p,step}=arena(),e=foe(p,1000,0);e.cd=9;T.G.p=p;T.updateEnemy(e,.01);ok(e.aware,'an enemy does not give up at 900 units');e.lostT=99;T.updateEnemy(e,.01);ok(!e.aware,'it forgets after losing sight for long enough')}
 {const {p}=arena(),a=foe(p,600,0),b=T.spawnMob(0,{x:p.x+700,y:p.y},false);a.alerted=false;b.aware=false;T.G.p=p;T.updateEnemy(a,.01);ok(b.aware,'a spotting enemy alerts the pack')}
 {const {p,step}=arena(),e=foe(p,60,0);e.method='shield';e.cd=9;e.ang=0;e.a.melee=true;p.x=e.x-60;p.y=e.y;step(1);ok(Math.abs(e.ang)<.2,'a guard turns slowly, so flanking it works')}
 {const {rr,p,step}=arena(),o=T.G.safe;T.G.w.cover=[Math.floor((p.y+200)/40)*MW_+Math.floor((p.x+300)/40)];T.G.w.thicket[T.G.w.cover[0]]=1;const e=foe(p,300,100,'stalker');e.lurk=false;e.tok=0;e.cd=9;e.hideT=99;T.G.p=p;for(let i=0;i<200&&!e.lurk;i++){e.cd=9;T.updateEnemy(e,.05)}ok(e.lurk&&!e.aware,'a Stalker slips back into cover after a while')}
 {const {p,step}=arena();T.summonBoss();const b=T.G.boss;b.x=p.x+80;b.y=p.y;T.G.p=p;b.act='walk';b.actT=5;b.cd=9;p.healFx=.8;T.updateEnemy(b,.01);ok(b.actT<=.1&&b.cd<=.1,'a boss punishes healing by acting sooner');p.healFx=0;b.act='slam';b.actT=.001;b.cd=0;b.tel={k:'circle',r:50};const bc=[T.AI.bossChain,T.AI.bossChainLow];T.AI.bossChain=T.AI.bossChainLow=1;T.updateEnemy(b,.01);[T.AI.bossChain,T.AI.bossChainLow]=bc;ok(b.act==='slam'&&b.tel&&b.actT>=.6,'a boss can chain attacks, and each keeps its full warning')}}
// Enemy damage is set in hits to down a player at the recommended level.
{const rr=mk(),p=s.createRoom(rr,'Detective',null,'Hits');T.enter(rr);const want=[10,8,7,7,7,7,7,7,7,7],got=[];for(let st=1;st<=10;st++){p.lvl=T.recLevel(st);T.recalc(p);const ar=p.s.armor,h=p.s.maxHp/(T.mobHit(st)*.7*(1-ar/(ar+60)));got.push(+h.toFixed(1));ok(h<=want[st-1]+.01,'stage '+st+': a weak hit takes at most '+want[st-1]+' to down a player at the recommended level: '+h.toFixed(1))}ok(got[0]>=got[1]&&got[1]>=got[2],'and Stage 1 stays the gentlest')}
// M1: Gloom Eye (C-23), Duskwater Fen (C-24) and Banshee Phantasm (C-25).
{const go=(n,chars=['Detective'])=>{const rr=mk(),list=[s.createRoom(rr,chars[0],null,'M'+n)];for(let i=1;i<chars.length;i++)list.push(s.addPlayer(rr,chars[i],null,'M'+n+i));T.enter(rr);const p=list[0];p.maxStage=10;p.nearSafe=true;s.hostAction(rr,p,'travel',String(n));T.enter(rr);const W=T.G.w;for(let y=2;y<MH_-2;y++)for(let x=2;x<MW_-2;x++)W.map[y*MW_+x]=0;T.G.enemies=[];T.G.spawnT=1e9;T.G.villT=1e9;for(const q of list){q.inv=0;q.hp=q.s.maxHp=1e6;q.x=1400+list.indexOf(q)*30;q.y=1000}const step=(k=1)=>{for(let i=0;i<k;i++){s.step(rr,1/30);rr.ev.length=0;T.enter(rr)}};return{rr,p,list,step}};
 const boss=(p)=>{T.G.gate.open=true;T.G.gate.x=p.x;T.G.gate.y=p.y-200;T.G.p=p;T.summonBoss();const b=T.G.boss;b.act='walk';b.actT=99;b.cd=99;b.hp=b.maxHp=1e7;b.x=p.x;b.y=p.y-200;return b};
 const tick=(b,p,dt=1/30,k=1)=>{for(let i=0;i<k;i++){T.G.p=p;T.updateEnemy(b,dt)}};
 {const {p,list}=go(2,['Detective','Firefighter']),b=boss(p),q=list[1];ok(T.G.boss.name&&(b.phase||0)===0,'the Stage 2 boss is summoned');
  b.act='beam';b.actT=1;b.beamDir=1;b.beamA=Math.atan2(p.y-(b.y),p.x-b.x);b.eyeT=0;const h0=p.hp,h1=q.hp;q.x=b.x-300;q.y=b.y;tick(b,p);ok(p.hp<h0&&q.hp===h1,'the gaze beam hits the player in its line and nobody else');
  b.act='slam3';b.tel={k:'spots',spots:[{x:q.x,y:q.y}],r:62,dur:.85};b.actT=0;p.inv=q.inv=0;const h2=q.hp,h3=p.hp;tick(b,p);ok(q.hp<h2&&p.hp===h3,'tentacle slam hits inside its marked circles only');
  b.act='pulse';b.actT=0;tick(b,p);ok(p.blindT>0&&q.blindT>0,'blinding pulse shrinks everyone\'s vision');
  b.act='gaze';b.gazeId=p.id;b.actT=0;p.face=Math.atan2(b.y-p.y,b.x-p.x);tick(b,p);ok(p.stunT>0&&!(b.eyeT>0),'facing the gaze stuns the player');T.G.p=p;const sh=T.G.shots.length;p.cd.slash=0;p.weapon='pistol';T.doAttack();ok(T.G.shots.length===sh,'a stunned player cannot attack');p.stunT=0;
  b.act='gaze';b.gazeId=p.id;b.actT=0;p.face=Math.atan2(p.y-b.y,p.x-b.x);tick(b,p);ok(b.eyeT>0&&!(p.stunT>0),'looking away opens the back eye');
  b.guard=0;b.staggerT=0;q.x=b.x+(b.x-p.x);q.y=b.y+(b.y-p.y);T.G.p=q;T.hitEnemy(b,10,0,0);ok(b.guard>=30,'an ally behind it lands a big guard hit: '+b.guard);const gb=b.guard;b.eyeCd=0;b.statusT=0;b.reactAt=0;T.G.p=p;T.hitEnemy(b,10,0,0);ok(b.guard===gb,'a hit from the front does not');
  b.act='beam';b.actT=.001;b.phase=2;b.beamTwice=false;tick(b,p);ok(b.act==='beamAim'&&b.tel&&b.tel.dur>=.6,'at 25% the beam sweeps back, with a fresh warning')}
 {const {p}=go(2),b=boss(p);b.act='beam';b.actT=1;b.beamDir=1;b.beamA=Math.atan2(p.y-b.y,p.x-b.x);b.eyeT=0;p.dashT=.2;p.inv=1;tick(b,p);ok(b.eyeT>0,'solo, dodging through the beam opens the eye')}
 {go(3);const w=T.G.w;ok(w.isle&&w.isle.some(v=>v),'Duskwater Fen has islands');go(2);ok(!T.G.w.isle,'other stages do not');
  ok(T.tideAt(0)===0&&Math.abs(T.tideAt(T.TIDE.rise/2)-.5)<1e-9&&T.tideAt(T.TIDE.rise+1)===1,'the tide rises, holds and falls on a cycle')}
 {const {p,step}=go(3);const w=T.G.w,wet=w.open.find(c=>!w.isle[c]&&!w.ground[c]),dry=w.open.find(c=>w.isle[c]);T.G.tide=1;p.x=(wet%MW_+.5)*40;p.y=((wet/MW_|0)+.5)*40;ok(T.TIDE.slow===0&&T.envSpeed(p)===1&&!T.dryAt(p),'high water slows nobody, off the islands too (owner 2026-12-31)');p.x=(dry%MW_+.5)*40;p.y=((dry/MW_|0)+.5)*40;ok(T.envSpeed(p)===1,'and an island is as fast')}
 {const {p,list,step}=go(3,['Detective','Firefighter']),q=list[1];const w=T.G.w;T.G.tide=0;const e=T.spawnLurker();ok(e&&e.role==='lurker'&&e.lurk&&!T.dryAt(e),'a Lurker waits under the water');e.x=1400;e.y=1000;e.cd=99;p.x=e.x+40;p.y=e.y;T.G.p=p;T.updateEnemy(e,1/30);ok(p.grabT>0&&e.grab===p.id,'it grabs a player who comes close');
  const x0=p.x;T.G.p=p;T.updateEnemy(e,.5);ok(p.x!==x0&&T.envSpeed(p)===0,'and drags them, and they cannot walk away');T.G.p=p;p.cd.dash=0;p.dashT=0;T.doDash();ok(!(p.dashT>0),'or dodge out');
  T.G.p=p;T.hitEnemy(e,1,0,0);ok(e.grab===p.id,'in a party, your own hits do not free you');T.G.p=q;T.hitEnemy(e,1,0,0);ok(!e.grab&&!(p.grabT>0)&&e.exposedT>0,'an ally\'s hit frees you and leaves it open')}
 {const {p}=go(3);T.G.tide=0;const e=T.spawnLurker();e.cd=99;p.x=e.x+40;p.y=e.y;T.G.p=p;T.updateEnemy(e,1/30);T.G.p=p;T.hitEnemy(e,1,0,0);ok(!e.grab&&!(p.grabT>0),'solo, your own hit frees you')}
 // Z-147: the Banshee can always be hurt, and her two bells help without being needed.
 {const {rr,p,list,step}=go(3,['Detective','Firefighter']),q=list[1],b=boss(p),bs=()=>T.G.props.filter(o=>o.kind==='bell'&&o.arena);ok(bs().length===2&&bs().every(o=>!o.done)&&!T.bossWarded(b),'the Banshee arrives with two bells and no ward');const hp=b.hp;T.G.p=p;T.hitEnemy(b,100,0,0);ok(b.hp<hp,'she can be hurt at once, with no lantern');ok(!T.G.props.some(o=>o.kind==='lantern'),'and no lanterns are left in the game');
  const l=bs()[0];b.act='wail';b.tel={k:'wail',r:120,dur:1};b.guard=0;q.possT=3;T.G.p=p;T.bellStrike(l,p);ok(b.act==='walk'&&!b.tel&&b.staggerT>0&&b.staggerT<=T.BANSHEE.daze&&b.guard===T.BANSHEE.bellGuard,'ringing a bell stops her attack, dazes her and fills some guard');ok(!(q.possT>0),'and frees a possessed player');ok(l.done&&!T.bellStrike(l,p),'a rung bell is silent');
  for(const x of T.G.players){x.x=2400;x.y=1000}step(Math.ceil(T.BANSHEE.bellT*30)+3);ok(!l.done&&l.by===-1,'and ready again after '+T.BANSHEE.bellT+' seconds');
  b.staggerT=0;b.act='drift';b.actT=1;b.ghostT=1;T.G.t+=1;T.bellStrike(l,p);ok(!T.bossWarded(b),'it also ends her drift');
  }
 {const {p}=go(3),b=boss(p);b.act='rise';b.actT=.5;T.bellStrike(T.G.props.find(o=>o.arena),p);ok(b.act==='rise'&&!(b.staggerT>0),'a bell does nothing to her while she rises')}
 {const {p,list}=go(3,['Detective','Firefighter']),q=list[1],b=boss(p);b.act='wailGo';b.wailR=150;b.wailHit=[];b.wailGap=0;p.x=b.x;p.y=b.y+152;q.x=b.x+152;q.y=b.y;const h0=p.hp,h1=q.hp;tick(b,p,.001);ok(p.hp<h0&&q.hp===h1,'the wail hits everyone on the ring except in its gaps');ok(T.wailSafe(b,0)&&T.wailSafe(b,Math.PI)&&!T.wailSafe(b,Math.PI/2)&&!T.wailSafe(b,-Math.PI/2),'there is a gap on each side of her');const h2=p.hp;tick(b,p,.001);ok(p.hp===h2,'once per wail')}
 {const {p}=go(3),b=boss(p);b.act='drift';b.actT=1;b.ghostT=1;b.driftTo={x:b.x+200,y:b.y};const hp=b.hp;T.G.p=p;T.hitEnemy(b,100,0,0);ok(b.hp===hp,'she cannot be hurt while drifting')}
 {const {p}=go(3),b=boss(p);b.act='tether';b.possId=p.id;b.actT=0;tick(b,p);ok(p.possT>0&&p.possT<=3&&T.envSpeed(p)===T.BANSHEE.possSlow,'possess slows the player for up to 3 seconds')}
 {const {p}=go(3),b=boss(p);b.act='tether';b.possId=p.id;b.actT=0;p.dashT=.2;tick(b,p);ok(!(p.possT>0),'a dash at the right moment breaks it')}
 {const {rr,p,step}=go(3),b=boss(p);b.act='walk';b.actT=99;const d0=Math.hypot(b.x-p.x,b.y-p.y);p.possT=3;step(30);ok(Math.hypot(b.x-p.x,b.y-p.y)<d0,'and drifts them toward her');T.restartCheckpoint();ok(!T.G.props.some(o=>o.arena),'a wipe clears her bells')}}
// C-31: Chitin Horror, solo and party.
{const setup=(party=false)=>{const r=mk(),p=s.createRoom(r,'Detective',null,'Chitin'),q=party?s.addPlayer(r,'Firefighter',null,'Chitin ally'):null;T.enter(r);p.maxStage=10;p.nearSafe=true;s.hostAction(r,p,'travel','4');T.enter(r);for(let y=2;y<MH_-2;y++)for(let x=2;x<MW_-2;x++)T.G.w.map[y*MW_+x]=0;T.G.enemies=[];T.G.spawnT=T.G.villT=1e9;T.G.gate.x=1400;T.G.gate.y=1000;T.G.gate.open=true;T.G.p=p;T.summonBoss();const b=T.G.boss;b.x=1400;b.y=960;b.ang=0;b.act='walk';b.actT=99;b.cd=99;b.hp=b.maxHp=1e7;p.x=1500;p.y=960;p.s.crit=0;p.inv=0;if(q){q.x=1300;q.y=960;q.s.crit=0;q.inv=0}return{r,p,q,b}};
 {const {p,q,b}=setup(true);T.G.p=p;let h=b.hp;T.hitEnemy(b,1000,0,0);const front=h-b.hp;T.G.p=q;h=b.hp;b.statusT=0;T.hitEnemy(b,1000,0,0);const back=h-b.hp;ok(back>front*7,'Chitin shell blocks most damage from the front while an ally can hit its back');b.hp=b.maxHp*.59;T.bossPhaseCheck(b);const eggs=T.G.props.filter(o=>o.bossEgg);ok(b.phase===1&&eggs.length===3&&eggs.every(o=>o.t===10),'at 60 percent three sacs have ten seconds to hatch');T.eggHit(eggs[0]);b.hp=b.maxHp*.29;T.bossPhaseCheck(b);ok(b.phase===2&&T.G.props.filter(o=>o.bossEgg&&!o.done).length===2,'molting leaves unbroken sacs active');T.G.p=p;h=b.hp;T.hitEnemy(b,1000,0,0);ok(h-b.hp>front*7,'the molt removes the front armor');T.restartCheckpoint();ok(!T.G.props.some(o=>o.bossEgg),'a wipe clears boss egg sacs')}
 {const {r,p,b}=setup();b.hp=b.maxHp*.59;T.bossPhaseCheck(b);const eggs=T.G.props.filter(o=>o.bossEgg);T.eggHit(eggs[0]);for(let i=0;i<305;i++){s.step(r,1/30);r.ev.length=0}T.enter(r);ok(eggs.every(o=>o.done)&&T.G.enemies.filter(e=>e.minion&&!e.dead).length===2,'only uncut sacs hatch once');T.G.p=p;T.killEnemy(b);ok(!T.G.props.some(o=>o.bossEgg),'boss death removes its sacs')}
 {const {p,b}=setup();b.act='chitinCharge';b.actT=1;b.chargeHits=[];b.ang=0;p.x=b.x+b.r+p.r;p.y=b.y;p.dashT=.2;p.inv=1;T.G.p=p;T.updateBoss(b,1/30,100,true);ok(b.staggerT>0&&b.act==='walk','solo dodging through the charge makes the boss stumble')}
 {const {p,q,b}=setup(true);b.act='webSpit';b.actT=0;T.G.p=p;T.updateBoss(b,1/30,100,true);ok(T.G.shots.some(o=>o.web&&o.from==='e'),'web spit fires a rooting projectile');b.act='chitinCharge';b.actT=1;b.chargeHits=[];b.ang=0;p.x=b.x+b.r+p.r;p.y=b.y;p.dashT=.2;p.inv=1;T.G.p=p;T.updateBoss(b,1/30,100,true);ok(!(b.staggerT>0),'the solo charge stumble is not granted to a party')}
}
// The Swarm: endless waves on a stage map, with no rewards carried back to the story character.
{const sw=(chars=['Detective'],stage=1,save={maxStage:3})=>{const rr=mk(),list=[s.createRoom(rr,chars[0],JSON.parse(JSON.stringify(save)),'S',{mode:'swarm',stage})];for(let i=1;i<chars.length;i++)list.push(s.addPlayer(rr,chars[i],null,'S'+i));T.enter(rr);for(const q of list)q.inv=1e9;const step=(k=1)=>{for(let i=0;i<k;i++){for(const q of list)q.inv=1e9;s.step(rr,1/30);rr.ev.length=0;T.enter(rr)}};return{rr,p:list[0],list,step}};
 const S=()=>T.G.swarm,clearWave=(p)=>{for(const e of T.G.enemies.slice()){if(!e.dead){T.G.p=p;T.killEnemy(e)}}};
 {const {rr}=sw(['Detective'],3);ok(T.G.stage===3&&S()&&S().wave===0&&!T.G.obj&&!T.G.gate.open&&!T.G.enemies.length,'a Swarm room starts on the chosen stage with no objective and a short break');ok(rr.mode==='swarm','the room knows its mode')}
 {sw(['Detective'],9);ok(T.G.stage===3,'the stage is clamped to the furthest one reached')}
 {const {p,step}=sw();step(Math.ceil(T.SWARM.first*30)+2);ok(S().wave===1&&S().total===T.SWARM.base+T.SWARM.step,'the first wave starts after the break, sized base plus step');step(200);ok(S().spawned===S().total&&T.G.enemies.filter(e=>!e.dead).every(e=>e.aware),'every enemy of the wave arrives and comes for the party');
  const w1=S().total;clearWave(p);const pot=p.potions;step(1);ok(S().breakT>0&&p.swarmBest===1&&p.potions===Math.min(5,pot+1),'clearing a wave starts a break, records the best wave and hands out a potion');step(Math.ceil(T.SWARM.breakT*30)+2);ok(S().wave===2&&S().total>w1,'each wave is bigger than the last')}
 {const {p,step}=sw();S().breakT=0;S().wave=39;T.nextWave();step(30*40);const own=T.G.enemies.filter(e=>!e.dead&&e.swarm).length;ok(own<=T.SWARM.cap&&own>=T.SWARM.cap-5,'the director keeps about '+T.SWARM.cap+' of its enemies alive at once, never more: '+own);const base=T.spawnMob(0,{x:p.x+900,y:p.y},false);base.dead=true;const late=T.G.enemies.find(e=>!e.dead&&e.swarm&&e.mob==='weak');ok(late&&late.maxHp>=base.maxHp*2&&late.dmg>base.dmg*2,'and late waves are tougher instead: '+(late?Math.round(late.maxHp/base.maxHp*10)/10:0)+'x life')}
 {const {p,rr,step}=sw();const kits=[];for(const w of[4,9,14]){T.G.enemies=[];T.G.boss=null;S().breakT=0;S().wave=w;T.nextWave();kits.push(T.G.boss&&T.G.boss.kit)}ok(kits.join()==='1,2,3','boss waves rotate the three stage bosses: '+kits.join());ok(T.G.props.filter(o=>o.kind==='bell'&&o.arena).length===2,'and the Banshee brings her bells on any map');
  const ms=p.maxStage;T.G.p=p;T.killEnemy(T.G.boss);step(2);ok(!rr.cleared&&!T.G.clearPending&&p.maxStage===ms,'killing a Swarm boss does not clear the stage')}
 {const {p,rr,step}=sw(['Detective'],1,{maxStage:3,gold:40,lvl:5});const g0=p.gold,l0=p.lvl;p.gold+=900;p.lvl=12;p.swarmBest=7;const sv=s.saveOf(p);ok(sv.gold===g0&&sv.lvl===l0&&sv.swarmBest===7,'nothing earned in the Swarm reaches the saved character, except the best wave')}
 {const {p,rr,step}=sw();S().breakT=0;T.nextWave();p.gold+=500;T.restartCheckpoint();ok(S().over&&!T.G.enemies.length,'a wipe ends the run');step(Math.ceil(T.SWARM.overT*30)+2);ok(!S().over&&S().wave===0&&p.gold<500,'and a fresh run starts with the character as it was')}
 {const {p,rr,step}=sw(),rrOf=()=>rr;S().breakT=0;T.nextWave();step(1);const e=T.G.enemies.find(x=>!x.dead)||T.spawnMob(0,{x:T.G.safe.x+40,y:T.G.safe.y});e.method='melee';e.a.melee=true;e.role='rusher';e.cd=0;p.x=T.G.safe.x;p.y=T.G.safe.y;e.x=p.x+20;e.y=p.y;const hp=p.hp;for(let i=0;i<60;i++){p.inv=0;p.x=T.G.safe.x;p.y=T.G.safe.y;e.x=p.x+20;e.y=p.y;s.step(T.G===undefined?null:rrOf(),1/30)}ok(p.hp<hp,'during a wave the safehouse is no shelter')}
 {const {p,rr}=sw(['Detective'],1);p.nearSafe=true;s.hostAction(rr,p,'travel','2');T.enter(rr);ok(T.G.stage===1&&T.G.swarm,'travel is ignored during the Swarm')}
 {const {snapshot,newClient}=require('./sync'),{p,rr}=sw();const g=snapshot(rr,p,newClient(),1).g;const o=JSON.parse(g.sw);ok(o.w===0&&o.b>0&&o.o===0,'snapshots carry the wave state')}}
// Encounter cleanup must also work for damage over time, wipes and endless-mode retries.
{const r=mk(),p=s.createRoom(r,'Detective',{maxStage:3},'Cleanup');const q=s.addPlayer(r,'Firefighter',null,'Ally');T.enter(r);
 const e=T.spawnMob(0,{x:p.x+200,y:p.y},false);e.role='lurker';e.grab=p.id;p.grabT=6;T.G.p=q;T.killEnemy(e);ok(!p.grabT&&!e.grab,'killing a grabbing Lurker directly releases its victim');
 T.summonBoss(3);const b=T.G.boss;p.possT=6;T.G.p=q;T.killEnemy(b);ok(!p.possT&&!T.G.props.some(o=>o.arena),'a defeated Banshee leaves no bells and no possession');
 p.grabT=6;p.stunT=2;p.blindT=5;p.possT=6;T.restartCheckpoint();ok(!p.grabT&&!p.stunT&&!p.blindT&&!p.possT,'checkpoint retries clear encounter statuses');
 p.grabT=6;p.stunT=2;p.blindT=5;p.possT=6;p.nearSafe=true;s.hostAction(r,p,'travel',2);T.enter(r);ok(!p.grabT&&!p.stunT&&!p.blindT&&!p.possT,'stage travel clears encounter statuses')}
{const r=mk(),p=s.createRoom(r,'Detective',{maxStage:3,potions:9,gold:40},'Retry',{mode:'swarm'});T.enter(r);
 const S=T.G.swarm;S.breakT=0;S.wave=1;S.spawned=S.total=0;T.swarmTick(1/30);ok(p.potions===9,'a wave reward never removes potions above the reward cap');
 T.G.loot.push({x:p.x,y:p.y,kind:'gold',amt:999,t:0});p.fastT=20;p.magicT=20;p.combo=10;p.comboT=6;p.teamCd=12;p.mendT=10;p.breakReady=4;p.dashT=.2;p.cd.dash=3;T.G.chain={n:20,t:6,tier:null};T.G.link={t:5,ids:[p.id],hits:[]};
 T.endSwarm();T.restartSwarm();ok(!T.G.loot.length&&!T.G.link&&!T.G.chain.n,'a fresh Swarm run clears old loot and party combat bonuses');ok(!p.fastT&&!p.magicT&&!p.combo&&!p.teamCd&&!p.mendT&&!p.breakReady&&!p.dashT&&!p.cd.dash,'a fresh Swarm run clears temporary player effects and cooldowns');s.step(r,1/30);ok(p.gold===40,'old loot cannot grant rewards in the new run')}
// Webbed Barrow: objectives cannot soft-lock, and roots behave identically online and solo.
{const r=mk(),p=s.createRoom(r,'Firefighter',{maxStage:4},'Web');T.enter(r);G().enemies=[];G().spawnT=1e9;G().villT=1e9;G().killsStage=T.quota(4);s.step(r,1/30);T.enter(r);const eggs=G().obj.eggs;ok(eggs&&eggs.length===4&&G().obj.steps[1].kind==='eggs','stage 4 spawns four egg clusters after the quota');
 const egg=eggs[0];egg.t=.01;const before=G().enemies.length;T.objStep(.1);ok(!egg.done&&egg.t>0&&G().enemies.length>before,'an egg hatches enemies and remains available to cut');
 T.eggHit(egg);T.resetStepState();ok(eggs.every(e=>!e.done&&e.t===T.WEBBED.eggHatch),'retry resets the egg objective');
 for(const e of eggs)T.eggHit(e);T.objStep(1/30);ok(G().obj.done&&G().gate.open,'cutting four clusters opens the gate');
 p.webT=5;ok(T.envSpeed(p)===0,'web roots movement');const dash=p.cd.dash;T.doDash();ok(p.cd.dash===dash&&!p.dashT,'web prevents dodging');for(let i=0;i<151;i++){s.step(r,1/30);r.ev.length=0}T.enter(r);ok(!p.webT,'a solo player escapes the web after five seconds');
 const w=T.spawnWebber();ok(w&&w.role==='webber'&&!w.a.melee&&w.method==='shoot','a Webber attacks from range')}
{const r=mk(),p=s.createRoom(r,'Detective',{maxStage:4},'Shot'),q=s.addPlayer(r,'Firefighter',null,'Webbed');T.enter(r);G().enemies=[];G().npcs=[];G().spawnT=1e9;G().villT=1e9;G().killsStage=T.quota(4);s.step(r,1/30);T.enter(r);const e=G().obj.eggs[0];G().shots.push({x:e.x,y:e.y-22,vx:0,vy:0,r:5,life:2,from:'p',pid:p.id,small:true,dmg:1,fx:'bullet',col:'255,255,255'});s.step(r,1/30);T.enter(r);ok(e.done,'a ranged attack cuts an egg');ok(p.achievements.egg&&!q.achievements.egg,'egg achievement goes to the projectile owner');
 q.inv=0;q.x=G().safe.x+100;q.y=G().safe.y;G().shots.push({x:q.x,y:q.y-22,vx:0,vy:0,r:5,life:2,from:'e',web:true,dmg:1,fx:'orb',col:'255,255,255'});s.step(r,1/30);T.enter(r);ok(q.webT>0&&T.envSpeed(q)===0,'a Webber projectile roots its target');G().shots.push({x:q.x,y:q.y-22,vx:0,vy:0,r:5,life:2,from:'p',pid:p.id,small:true,dmg:1,fx:'bullet',col:'255,255,255'});s.step(r,1/30);T.enter(r);ok(!q.webT,'an allied projectile cuts the web');ok(p.achievements.freeWeb&&!q.achievements.freeWeb,'web rescue achievement goes to the rescuer')}
{const r=mk(),p=s.createRoom(r,'Firefighter',{maxStage:4},'Web'),q=s.addPlayer(r,'Detective',null,'Ally');T.enter(r);G().enemies=[];G().spawnT=1e9;p.x=q.x+30;p.y=q.y;p.face=Math.PI;p.weapon='fists';p.cd.slash=0;q.webT=5;G().p=p;T.doAttack();ok(!q.webT,'an ally can cut a web with a melee attack');
 q.webT=5;const {snapshot,newClient}=require('./sync'),wire=snapshot(r,p,newClient(),1);const ally=wire.p[0].find(x=>x.id===q.id);ok(ally&&ally.webT===5,'web state reaches other online players');T.restartCheckpoint();ok(!q.webT,'checkpoint retry clears webs')}
{const r=mk(),p=s.createRoom(r,'Detective',{maxStage:4},'Webber');T.enter(r);G().enemies=[];G().npcs=[];G().spawnT=1e9;G().villT=1e9;const w=T.spawnWebber(),c=openEast();w.x=(c%MW_+.5)*40;w.y=((c/MW_|0)+.5)*40;p.x=w.x+35;p.y=w.y;w.cd=0;G().p=p;T.updateEnemy(w,1/30);ok(G().shots.some(x=>x.web&&x.from==='e'),'a Webber fires a web projectile at a visible player')}
{const r=mk(),list=[s.createRoom(r,'Detective',{maxStage:4},'Web')];for(let i=1;i<4;i++)list.push(s.addPlayer(r,'Firefighter',null,'Ally'+i));T.enter(r);G().enemies=[];G().npcs=[];G().spawnT=1e9;G().villT=1e9;const q=list[0];q.webT=5;for(let i=0;i<180;i++){s.step(r,1/30);r.ev.length=0}T.enter(r);ok(q.webT===5,'a web remains until rescued when allies are alive');for(const p of list.slice(1))s.removePlayer(r,p);for(let i=0;i<151;i++){s.step(r,1/30);r.ev.length=0}T.enter(r);ok(!q.webT,'a webbed player can escape after allies leave')}
// C-32: Sporefall Marsh toxin, canisters, vents and Bloaters.
{const setup=(party=false)=>{const r=mk(),p=s.createRoom(r,'Necromancer',{maxStage:5},'Marsh'),q=party?s.addPlayer(r,'Detective',null,'Ally'):null;T.enter(r);G().enemies=[];G().npcs=[];G().spawnT=G().villT=1e9;return{r,p,q}};
 {const {r,p,q}=setup(true);const springs=G().props.filter(o=>o.kind==='spring');G().props=G().props.filter(o=>o.kind!=='spring');p.x=G().safe.x+T.HAVEN.w/2+140;p.y=G().safe.y;q.x=G().safe.x;q.y=G().safe.y;p.toxin=q.toxin=0;T.toxinStep(p,10);T.toxinStep(q,10);ok(Math.abs(p.toxin-T.SPORE.fill*10)<1e-9&&q.toxin===0,'ambient spores build toxin separately for each player and the safehouse cleans it');T.sporeCloud({x:p.x,y:p.y});const old=p.toxin;T.toxinStep(p,1);ok(p.toxin-old>T.SPORE.fill,'a Bloater cloud builds toxin faster');p.toxin=100;p.hp=p.s.maxHp;p.inv=0;T.toxinStep(p,1);ok(p.hp<p.s.maxHp,'full toxin drains life');p.x=G().safe.x;p.y=G().safe.y;T.toxinStep(p,1);ok(p.toxin<100,'returning to the safehouse clears toxin');const sync=require('./sync'),wire=sync.snapshot(r,p,sync.newClient(),1);ok(wire.p[0].find(o=>o.id===p.id).toxin===p.toxin,'the toxin meter reaches its owner online');T.restartCheckpoint();ok(!p.toxin&&!q.toxin,'checkpoint retries clear toxin')}
 {const {r,p}=setup();const sp=G().props.filter(o=>o.kind==='spring');ok(sp.length===T.SPRING.n&&sp.every(o=>Math.hypot(o.x-G().safe.x,o.y-G().safe.y)>300),'Stage 5 scatters '+T.SPRING.n+' clean springs away from the haven');
  ok(T.SPORE.fill<=.5&&T.SPORE.drain<=.02&&T.SPORE.every>=2,'toxin builds slowly and full toxin only hurts every 2 seconds');
  p.toxin=60;p.x=sp[0].x;p.y=sp[0].y;T.toxinStep(p,2);ok(p.toxin<15,'standing in a clean spring clears toxin fast');
  p.x=G().safe.x+T.HAVEN.w/2+140;p.y=G().safe.y;G().props=G().props.filter(o=>o.kind!=='spring');p.toxin=100;p.hp=p.s.maxHp*.21;for(let i=0;i<40;i++){p.inv=0;T.toxinStep(p,.5)}ok(p.hp>=p.s.maxHp*.2-1e-6&&!(p.deadT>0),'full toxin never takes you below 20% life')}
 {const {r,p}=setup();G().killsStage=T.quota(5);s.step(r,1/30);T.enter(r);const o=G().obj;ok(o.items.length===3&&o.vents.length===3,'Stage 5 creates three canisters and three vents');for(let i=0;i<3;i++){const c=o.items[i],v=o.vents[i];p.x=c.x;p.y=c.y;s.step(r,1/30);T.enter(r);ok(p.carry===c,'a canister can be picked up '+(i+1));p.x=v.x;p.y=v.y;s.step(r,1/30);T.enter(r);ok(c.done&&v.done&&!p.carry,'delivery activates one vent '+(i+1));if(i===0){p.toxin=50;T.toxinStep(p,1);ok(p.toxin<50,'an active vent cleans toxin');const sync=require('./sync'),snap=sync.snapshot(r,p,sync.newClient(),1);ok(snap.pr[0].some(x=>x.k==='vent'&&x.d===1),'active vents reach online clients')}}s.step(r,1/30);T.enter(r);ok(o.done&&G().gate.open,'all three deliveries open the boss gate')}
 {const {r,p}=setup();G().killsStage=T.quota(5);s.step(r,1/30);T.enter(r);const o=G().obj,c=o.items[0],v=o.vents[0];p.x=c.x;p.y=c.y;s.step(r,1/30);T.enter(r);const x=p.x;p.x+=60;s.step(r,1/30);T.enter(r);ok(c.x===p.x&&c.x!==x,'a carried canister follows its carrier');p.rage=100;G().p=p;T.doMove('special');ok(!p.mv&&!(p.specT>0)&&!T.doUlt(),'a carrier cannot use signature attacks or ultimates');p.hp=.01;p.inv=0;T.hurtPlayer(1e6);ok(!p.carry&&!c.by,'going down drops the canister');T.restartCheckpoint();ok(o.items.every(i=>!i.done&&!i.by&&i.x===i.startX&&i.y===i.startY)&&o.vents.every(v=>!v.done),'a retry resets canister positions and vents')}
 {const {r,p,q}=setup(true);const b=T.spawnBloater();ok(b&&b.role==='bloater','Stage 5 can spawn a Bloater');b.x=p.x=G().safe.x+T.HAVEN.w/2+140;b.y=p.y=G().safe.y;b.aware=true;G().p=p;T.updateEnemy(b,1/30);ok(b.fuseT>0,'a nearby Bloater warns before exploding');T.updateEnemy(b,T.SPORE.fuse+.1);ok(b.dead&&G().hazards.some(h=>h.spore),'its explosion leaves a spore cloud');const b2=T.spawnBloater();G().p=q;T.killEnemy(b2);ok(G().hazards.filter(h=>h.spore).length===2,'killing a Bloater also releases a cloud');const sync=require('./sync'),wire=sync.snapshot(r,p,sync.newClient(),1);ok(wire.z&&wire.z[0].some(h=>h.col==='130,200,65'),'spore clouds reach online clients')}
}
// C-33: Spore Brute and Share the Poison.
{const setup=(party=false)=>{const r=mk(),p=s.createRoom(r,'Detective',{maxStage:5},'Spore boss'),q=party?s.addPlayer(r,'Firefighter',null,'Ally'):null;T.enter(r);G().enemies=[];G().npcs=[];G().spawnT=G().villT=1e9;for(let y=2;y<MH_-2;y++)for(let x=2;x<MW_-2;x++)G().w.map[y*MW_+x]=0;G().gate.x=1400;G().gate.y=1000;G().gate.open=true;G().p=p;T.summonBoss();const b=G().boss;b.act='walk';b.actT=99;b.cd=99;p.x=b.x+150;p.y=b.y;p.inv=0;if(q){q.x=b.x-150;q.y=b.y;q.inv=0}return{r,p,q,b}};
 {const {p,q,b}=setup(true);ok(G().props.filter(o=>o.kind==='sporeVent').length===2&&G().props.some(o=>o.kind==='purifier'),'party boss has two clean zones and a purifier in its arena');b.loadId=p.id;b.loadCd=100;p.toxicLoad=60;q.toxicLoad=0;q.x=p.x+30;q.y=p.y;T.sporeBossTick(1);ok(p.toxicLoad<65&&q.toxicLoad>0&&Math.abs(p.toxicLoad+q.toxicLoad-65)<.01,'nearby allies share load without losing it');const sync=require('./sync'),snap=sync.snapshot({G:G(),ev:[]},q,sync.newClient(),1);ok(snap.p[0].some(o=>o.id===p.id&&o.toxicLoad>0&&o.loadMark===1),'the marked player and load reach allies online');q.x=p.x+300;p.toxicLoad=99;p.inv=0;const hp=p.hp;T.sporeBossTick(1);ok(p.toxicLoad===0&&p.hp<hp,'an unshared full load bursts and hurts its owner')}
 {const {r,p,q,b}=setup(true),c=G().props.find(o=>o.kind==='purifier');p.x=b.x+300;p.y=b.y;q.x=c.x;q.y=c.y;T.purifierTick(.1);ok(q.carry===c&&c.by===q.id,'an ally picks up the purifier');q.toxicLoad=50;b.loadId=p.id;b.loadCd=100;T.sporeBossTick(1);ok(q.toxicLoad<50,'carrying the purifier cleans the carrier load');q.actions.push({n:'revive',v:true});s.step(r,1/30);T.enter(r);ok(!q.carry&&!c.by,'the online revive action drops the purifier');T.purifierTick(.1);ok(!q.carry,'the dropped purifier is not picked straight back up');T.restartCheckpoint();ok(!G().props.some(o=>o.sporeBoss)&&!p.toxicLoad&&!q.toxicLoad,'retry clears boss props and loads')}
 {const {p,b}=setup();ok(!G().props.some(o=>o.kind==='purifier'),'solo uses the vents instead of a carried purifier');b.loadId=p.id;b.loadCd=100;p.toxicLoad=50;const v=G().props.find(o=>o.kind==='sporeVent');p.x=v.x;p.y=v.y;T.sporeBossTick(1);ok(p.toxicLoad<50,'solo load is cleaned at a vent');p.toxin=50;T.toxinStep(p,1);ok(p.toxin<50,'boss clean zones also clear marsh toxin');p.x=b.x;p.y=b.y;const before=p.toxicLoad;T.sporeBossTick(1);ok(Math.abs(p.toxicLoad-before-T.SPORE_BOSS.soloRate)<.01,'solo load grows at its slower rate')}
 {const {p,q,b}=setup(true);b.hp=b.maxHp*.59;T.bossPhaseCheck(b);const mushrooms=G().enemies.filter(e=>e.role==='mushroom');ok(b.phase===1&&mushrooms.length===3,'at 60 percent the boss grows three mushrooms');const hp=b.hp;T.sporeBossTick(1);ok(b.hp>hp,'living mushrooms heal the boss');for(const m of mushrooms){G().p=p;T.killEnemy(m)}const after=b.hp;T.sporeBossTick(1);ok(b.hp===after,'destroying the mushrooms stops their healing');b.hp=b.maxHp*.29;T.bossPhaseCheck(b);ok(b.phase===2,'at 30 percent the boss enters the storm phase');const v=G().props.find(o=>o.kind==='sporeVent');p.x=v.x;p.y=v.y;q.x=b.x;q.y=b.y;p.inv=q.inv=0;const ph=p.hp,qh=q.hp;b.act='toxicStorm';b.actT=0;b.breatherT=0;G().p=p;T.updateBoss(b,1/30,0,true);ok(p.hp===ph&&q.hp<qh,'the toxic storm hits exposed players and spares players in clean zones');b.act='sporeCast';b.actT=0;b.tel={spots:[{x:p.x,y:p.y}]};G().p=p;T.updateBoss(b,1/30,0,true);ok(G().hazards.some(h=>h.bossSpore&&h.t===T.SPORE_BOSS.cloudT),'spore cloud attack leaves a lingering damaging zone');G().p=p;T.killEnemy(b);ok(!G().props.some(o=>o.sporeBoss)&&!G().hazards.some(h=>h.bossSpore)&&!p.toxicLoad&&!q.toxicLoad,'defeating the boss cleans up the encounter')}
 {const {r,p,b}=setup();const q=s.addPlayer(r,'Firefighter',null,'Joined');T.enter(r);T.sporeBossTick(.1);ok(G().props.some(o=>o.kind==='purifier'),'a player joining a solo encounter brings the party purifier')}
}
// C-34: Ruined Vale plates, warned collapses and Shieldbearers.
{const setup=(party=false)=>{const r=mk(),p=s.createRoom(r,'Detective',{maxStage:6},'Vale'),q=party?s.addPlayer(r,'Firefighter',null,'Ally'):null;T.enter(r);G().enemies=[];G().npcs=[];G().spawnT=G().villT=1e9;for(let y=2;y<MH_-2;y++)for(let x=2;x<MW_-2;x++)G().w.map[y*MW_+x]=0;p.x=1400;p.y=1000;p.inv=0;if(q){q.x=p.x;q.y=p.y;q.inv=0}return{r,p,q}};
 {const {r,p,q}=setup(true);G().valeT=0;const hp=p.hp,hq=q.hp;T.valeTick(.1);const c=G().props.find(o=>o.kind==='collapse');ok(c&&!c.by&&c.t>0&&p.hp===hp&&q.hp===hq,'unstable floor warns before it harms anyone');const sync=require('./sync'),known=sync.newClient(),snap=sync.snapshot(r,p,known,1);ok(snap.pr&&snap.pr[0].some(o=>o.k==='collapse'&&!o.by&&o.t>0),'the warning reaches online players');T.valeTick(T.VALE.warning);ok(c.by===1&&p.hp<hp&&q.hp<hq,'collapse hurts every standing player in the hole');ok(Math.hypot(p.x-c.x,p.y-c.y)>c.r+p.r&&Math.hypot(q.x-c.x,q.y-c.y)>c.r+q.r&&!T.blocked(p.x,p.y,p.r),'each falls onto walkable ground outside the hole');const change=sync.snapshot(r,p,known,2);ok(change.pr&&change.pr[0].some(o=>o.id===c.id&&o.by===1),'the collapsed state reaches online players');T.valeTick(T.VALE.hole+.1);ok(!G().props.includes(c),'the collapsed floor reforms');T.restartCheckpoint();ok(!G().props.some(o=>o.kind==='collapse')&&G().valeT===T.VALE.first,'a wipe clears collapse hazards and restarts the warning timer')}
 {const {p}=setup();G().valeT=0;T.valeTick(.1);const c=G().props.find(o=>o.kind==='collapse');p.dashT=.2;const hp=p.hp;T.valeTick(T.VALE.warning);ok(p.hp===hp&&p.x===c.x&&p.y===c.y,'a dodge can cross a collapsing floor');p.dashT=0;T.valeTick(.1);ok(p.hp<hp&&Math.hypot(p.x-c.x,p.y-c.y)>c.r,'standing in the hole after a dodge causes a fall')}
 {const {p}=setup();p.x=G().safe.x;p.y=G().safe.y;G().valeT=0;T.valeTick(.1);ok(!G().props.some(o=>o.kind==='collapse'),'unstable floor does not target the safehouse');p.x=1400;p.y=1000;G().stage=5;G().valeT=0;T.valeTick(20);ok(!G().props.some(o=>o.kind==='collapse'),'other stages do not create collapsing floor')}
 {const {p}=setup();G().gate.x=1400;G().gate.y=1000;G().gate.open=true;G().p=p;T.summonBoss();const c={kind:'collapse',x:1400,y:960,r:T.VALE.radius,by:1};G().props.push(c);p.x=c.x;p.y=c.y;p.inv=0;T.valeFall(p,c);ok(Math.hypot(p.x-G().arena.x,p.y-G().arena.y)<=G().arena.r-p.r&&!T.blocked(p.x,p.y,p.r),'fall recovery stays on walkable ground inside a boss arena')}
 {const {r,p}=setup();const e=T.spawnShieldbearer();ok(e&&e.shieldbearer&&e.method==='shield'&&e.role==='guard','Stage 6 can spawn a shield-bearing guard');e.x=1400;e.y=1000;e.ang=0;e.guarding=true;e.hp=e.maxHp=1e6;p.s.crit=0;p.x=e.x+70;p.y=e.y;G().p=p;let hp=e.hp;T.hitEnemy(e,1000,Math.PI,0);const front=hp-e.hp;e.statusT=0;p.x=e.x-70;hp=e.hp;T.hitEnemy(e,1000,0,0);const back=hp-e.hp;ok(back>front*1.7,'a frontal shield block reduces damage while a flank bypasses it');const sync=require('./sync'),snap=sync.snapshot(r,p,sync.newClient(),1);ok(snap.e&&snap.e[0].some(x=>x.shieldbearer&&x.guarding),'shield bearer and its guarding state reach online players')}
 {const {r,p,q}=setup(true);G().killsStage=T.quota(6);T.objStep(0);const o=G().obj,st=o.steps[o.i],zs=o.zones;ok(st.plate&&zs.length===2&&zs.every(z=>z.kind==='plate'),'the objective creates two pressure plates');p.x=zs[0].x;p.y=zs[0].y;q.x=zs[1].x;q.y=zs[1].y;T.objStep(st.t+.01);ok(o.done&&G().gate.open,'two players holding both plates open the boss gate');const sync=require('./sync'),snap=sync.snapshot(r,p,sync.newClient(),1);ok(snap.pr&&snap.pr[0].some(x=>x.k==='plate'&&x.d===1),'plate completion is sent to clients')}
}
// C-35: Flesh Amalgam split, separation and timed defeat.
{const setup=(party=false)=>{const r=mk(),p=s.createRoom(r,'Detective',{maxStage:6},'Flesh'),q=party?s.addPlayer(r,'Firefighter',null,'Ally'):null;T.enter(r);G().enemies=[];G().npcs=[];G().spawnT=G().villT=G().valeT=1e9;for(let y=2;y<MH_-2;y++)for(let x=2;x<MW_-2;x++)G().w.map[y*MW_+x]=0;G().gate.x=1400;G().gate.y=1000;G().gate.open=true;G().p=p;T.summonBoss();const b=G().boss;b.act='walk';b.actT=99;b.cd=99;p.x=b.x+100;p.y=b.y;p.inv=0;if(q){q.x=b.x-100;q.y=b.y;q.inv=0}return{r,p,q,b}};
 const split=b=>{b.hp=b.maxHp*.65;T.bossPhaseCheck(b);return G().flesh};
 {const {r,p,q,b}=setup(true),f=split(b);ok(f&&f.one===b&&f.two!==b&&G().enemies.includes(f.two)&&b.phase===1,'at 66 percent the boss splits into two live bodies');ok(Math.abs(b.fleshTotal-b.maxHp*T.FLESH.split)<.01&&b.hp===f.two.hp,'both bodies contribute to the same encounter health');b.x=1200;b.y=1000;f.two.x=1600;f.two.y=1000;T.threatAdd(b,p.id,100);T.threatAdd(f.two,q.id,100);ok(T.threatTarget(b)===p&&T.threatTarget(f.two)===q,'each body independently follows the player who built threat on it');b.hp-=b.maxHp*.01;f.two.hp-=b.maxHp*.01;const a=b.hp,bb=f.two.hp;T.fleshTick(1);ok(b.hp===a&&f.two.hp===bb,'separated bodies do not heal');f.two.x=b.x+100;T.fleshTick(1);ok(b.hp>a&&f.two.hp>bb,'bodies within 300 units heal');const sync=require('./sync'),snap=sync.snapshot(r,p,sync.newClient(),1);ok(snap.e&&snap.e[0].filter(x=>x.fleshSplit).length===2&&snap.e[0].some(x=>x.id===b.id&&x.fleshTotal>0),'both bodies and their combined health reach online clients');T.restartCheckpoint();ok(!G().boss&&!G().flesh&&!G().enemies.length,'a wipe clears both bodies and the shared state')}
 {const {p,b}=setup(),f=split(b);b.hp=b.maxHp*.17;f.two.hp=b.maxHp*.17;b.x=1000;f.two.x=1500;G().p=p;p.s.crit=0;f.two.statusT=0;T.hitEnemy(f.two,b.maxHp*.02,0,0);ok(!G().flesh&&G().boss===b&&b.phase===2&&f.two.dead&&b.hp<=b.maxHp*.33,'at 33 percent combined life two living bodies rejoin');ok(!G().clearPending,'rejoining does not count as a boss kill')}
 {const {p,b}=setup(),f=split(b);b.x=1000;f.two.x=1500;G().p=p;p.s.crit=0;T.hitEnemy(b,b.maxHp,0,0);ok(G().boss===b&&b.fleshDown&&!b.dead&&!b.flash&&G().flesh&&f.t===T.FLESH.soloWindow,'a solo down starts the 20 second window without clearing the stage');const root=b.hp;p.x=b.x;p.y=b.y;ok(T.nearestEnemy()!==b,'auto aim skips the downed body');T.hitEnemy(b,b.maxHp,0,0);ok(b.hp===root&&b.fleshDown,'a downed body cannot be damaged again');T.fleshTick(T.FLESH.soloWindow+.01);ok(!b.fleshDown&&b.hp>0&&G().flesh,'the first body revives after the solo window expires')}
 {const {r,p,q,b}=setup(true),f=split(b);b.x=1000;f.two.x=1500;G().p=p;p.s.crit=0;T.hitEnemy(f.two,b.maxHp,0,0);ok(f.two.fleshDown&&f.t===T.FLESH.partyWindow&&!G().clearPending,'a party gets 10 seconds after the first body goes down');const sync=require('./sync'),wire=sync.snapshot(r,q,sync.newClient(),1);ok(wire.e[0].some(e=>e.fleshDown)&&wire.e[0].some(e=>e.fleshSide===1&&e.fleshTime===10),'the downed body and party countdown reach clients');G().p=q;q.s.crit=0;T.hitEnemy(b,b.maxHp,0,0);ok(!G().flesh&&G().boss===b&&b.phase===2&&b.hp>0&&!G().clearPending,'defeating the second body in time rejoins the final phase');G().p=p;T.hitEnemy(b,b.maxHp*2,0,0);ok(!G().boss&&G().clearPending>0&&p.beaten>=6&&q.beaten>=6,'only defeating the rejoined boss clears the stage for the party')}
 {const {p,b}=setup();G().p=p;b.hp=b.maxHp*.67;T.reactHit(b,b.maxHp*.03,'#fff');ok(G().flesh&&b.phase===1&&!b.dead,'reaction splash crossing 66 percent starts the split');T.restartCheckpoint();T.G.gate.open=true;T.summonBoss();const c=T.G.boss;T.G.p=p;T.hitEnemy(c,c.maxHp*10,0,0);T.fleshTick(.1);ok(T.G.flesh&&!T.G.clearPending,'a large hit cannot skip the split and award the boss kill')}
 {const {p,q,b}=setup(true);b.hp=b.maxHp*.67;p.s.crit=0;G().p=p;T.openLink(p);T.ultHit({col:'255,255,255'},0);const f=G().flesh,h=G().link.hits.find(h=>h.e===b);ok(f&&Math.abs(f.two.hp-b.maxHp*T.FLESH.split/2)<.01,'an ultimate crossing the split does not hit the newly spawned body in the same pulse');ok(h&&h.base>0&&h.base<b.maxHp*.02,'linked ultimate credit uses the encounter health lost across the split');T.hitEnemy(b,b.maxHp,0,0);G().p=q;T.openLink(q);ok(b.fleshDown&&b.hp===0,'late link damage cannot hit a downed body')}
 {const {p,b}=setup();p.x=b.x+150;p.y=b.y;p.inv=0;G().p=p;T.startFleshGrasp(b);ok(b.tel&&b.tel.dur>=T.BOSS_TELEGRAPH,'Grasp has a full warning');b.actT=0;const before=Math.hypot(p.x-b.x,p.y-b.y);T.updateBoss(b,1/30,before,true);ok(Math.hypot(p.x-b.x,p.y-b.y)<before,'Grasp pulls its target toward the boss');b.act='fleshBile';b.actT=0;b.tel={spots:[{x:p.x,y:p.y}]};T.updateBoss(b,1/30,0,true);ok(G().hazards.some(h=>h.col==='125,180,75'&&h.t===T.FLESH.bileT),'Bile Lob leaves a damaging pool at the marked position')}
}
// C-36: Rustleaf Woods rust, generator and Scrap Golems.
{const setup=(party=false)=>{const r=mk(),p=s.createRoom(r,'Detective',{maxStage:7},'Rustleaf'),q=party?s.addPlayer(r,'Firefighter',null,'Ally'):null;T.enter(r);G().enemies=[];G().npcs=[];G().spawnT=G().villT=1e9;for(let y=2;y<MH_-2;y++)for(let x=2;x<MW_-2;x++)G().w.map[y*MW_+x]=0;p.x=1400;p.y=1000;p.inv=0;if(q){q.x=1600;q.y=1000;q.inv=0}return{r,p,q}};
 {const {r,p,q}=setup(true);G().hour=21;p.rust=0;q.rust=20;q.x=G().safe.x;q.y=G().safe.y;T.rustStep(p,10);T.rustStep(q,10);ok(p.rust===15&&q.rust===0,'night rust grows per player while shelter clears it');p.s.armor=100;p.s.maxHp=p.hp=1000;p.rust=0;p.inv=0;G().p=p;T.hurtPlayer(100);const normal=1000-p.hp;p.hp=1000;p.rust=50;p.inv=0;T.hurtPlayer(100);ok(1000-p.hp>normal,'rust reduces effective armor and increases incoming damage');G().hour=10;T.rustStep(p,2);ok(p.rust<50,'daylight clears rust');const sync=require('./sync'),snap=sync.snapshot(r,q,sync.newClient(),1);ok(snap.p[0].some(x=>x.id===p.id&&x.rust>0),'rust reaches party clients');T.restartCheckpoint();ok(!p.rust&&!q.rust,'a checkpoint retry clears rust')}
 {const {r,p,q}=setup(true);G().killsStage=T.quota(7);T.objStep(0);const o=G().obj,st=o.steps[o.i],c=o.items[0],g=o.drop;ok(st.kind==='generator'&&g.kind==='generator'&&T.objTargets()[0].label==='Fuel','Stage 7 asks players to carry fuel to the generator');p.x=g.x;p.y=g.y;p.actions.push({n:'revive',v:true});s.step(r,1/30);T.enter(r);ok(!(g.t>0)&&!g.by,'repair cannot start before fuel arrives');p.x=c.x;p.y=c.y;s.step(r,1/30);T.enter(r);ok(p.carry===c,'walking over the fuel picks it up');p.x=g.x;p.y=g.y;s.step(r,1/30);T.enter(r);ok(c.done&&!p.carry&&!G().gate.open,'delivery fuels the generator but does not open the gate');s.step(r,1/30);T.enter(r);ok(g.by===1&&st.alarm&&T.objTargets()[0].label==='Generator','fuel delivery calls defenders and directs the party to repair');p.inv=1e9;for(let i=0;i<90;i++){G().enemies=[];p.actions.push({n:'revive',v:true});s.step(r,1/30)}T.enter(r);const before=g.t;p.inv=0;p.reviveHold=.3;G().p=p;T.hurtPlayer(20);ok(before>1&&g.t<before,'a hit on the repairer sets back progress');p.inv=1e9;for(let i=0;i<300&&!G().gate.open;i++){G().enemies=[];p.actions.push({n:'revive',v:true});s.step(r,1/30)}T.enter(r);ok(g.done&&o.done&&G().gate.open,'holding the checked revive action finishes the repair and opens the gate');const sync=require('./sync'),snap=sync.snapshot(r,p,sync.newClient(),1);ok(snap.pr&&snap.pr[0].some(x=>x.k==='generator'&&x.d===1),'generator state reaches online clients')}
 {const {r,p}=setup();G().killsStage=T.quota(7);T.objStep(0);const o=G().obj,c=o.items[0],g=o.drop;p.x=c.x;p.y=c.y;s.step(r,1/30);p.x=g.x;p.y=g.y;s.step(r,1/30);T.enter(r);g.t=3;T.restartCheckpoint();ok(!c.done&&!c.by&&c.x===c.startX&&c.y===c.startY&&!g.by&&!g.t&&!G().obj.steps[G().obj.i].alarm,'retry resets fuel, repair progress and the defense wave')}
 {const {r,p,q}=setup(true);const e=T.spawnScrapGolem();ok(e&&e.scrapGolem,'Stage 7 can spawn a Scrap Golem');e.x=1400;e.y=1000;G().p=p;p.s.crit=0;const kills=p.kills;T.hitEnemy(e,e.maxHp*5,0,0);const parts=G().props.filter(x=>x.kind==='scrapPart');ok(e.scrapDown&&!e.dead&&parts.length===2&&p.kills===kills,'defeating the Golem exposes two parts without awarding a kill');ok(parts.every(x=>!T.blocked(x.x,x.y,x.r)),'both parts appear on walkable ground');p.x=parts[0].x-30;p.y=parts[0].y;ok(T.nearestEnemy()===parts[0],'touch auto aim can target a Golem part');const sync=require('./sync'),snap=sync.snapshot(r,p,sync.newClient(),1);ok(snap.e[0].some(x=>x.scrapDown)&&snap.pr[0].filter(x=>x.k==='scrapPart').length===2,'the disabled body and both parts reach online players');ok(T.scrapPartHit(parts[0],p)&&!T.scrapPartHit(parts[1],p)&&!e.dead,'one player cannot destroy both parts while allies stand');const qkills=q.kills;ok(T.scrapPartHit(parts[1],q)&&e.dead&&q.kills===qkills+1&&!G().props.some(x=>x.kind==='scrapPart'),'a second player destroys the other part and earns the kill');ok(p.achievements.scrap&&q.achievements.scrap,'both Scrap Golem part contributors earn the achievement')}
 {const {p}=setup();const e=T.spawnScrapGolem();e.x=1400;e.y=1000;G().p=p;T.hitEnemy(e,e.maxHp*5,0,0);const parts=G().props.filter(x=>x.kind==='scrapPart');T.scrapPartHit(parts[0],p);T.scrapTick(T.RUST.rebuild+.1);ok(!e.scrapDown&&e.hp===e.maxHp*.5&&!G().props.some(x=>x.kind==='scrapPart'),'unfinished parts rebuild the Golem after the timer');T.hitEnemy(e,e.maxHp*5,0,0);const next=G().props.filter(x=>x.kind==='scrapPart');ok(T.scrapPartHit(next[0],p)&&T.scrapPartHit(next[1],p)&&e.dead,'solo can break both parts before the rebuild')}
 {const {r,p,q}=setup(true);const e=T.spawnScrapGolem();e.x=1400;e.y=1000;G().p=p;T.hitEnemy(e,e.maxHp*5,0,0);const parts=G().props.filter(x=>x.kind==='scrapPart');p.x=parts[0].x-60;p.y=parts[0].y;G().shots.push({x:parts[0].x,y:parts[0].y-22,vx:0,vy:0,r:4,from:'p',pid:p.id,life:2,small:true,dmg:1,fx:'bullet',col:'255,255,255'});s.step(r,1/30);T.enter(r);ok(parts[0].done&&parts[0].by===p.id,'a ranged shot destroys a Golem part for its owner');q.deadT=10;ok(T.scrapPartHit(parts[1],p)&&e.dead,'a lone standing party member can finish both parts')}
 {const a=setup(),e=T.spawnScrapGolem();e.x=1400;e.y=1000;G().p=a.p;T.hitEnemy(e,e.maxHp*5,0,0);const parts=G().props.filter(x=>x.kind==='scrapPart'),saved=G().props,wire={k:'scrapPart',d:0,x:parts[0].x,y:parts[0].y,r:parts[0].r};a.p.x=wire.x-25;a.p.y=wire.y;G().props=[wire];ok(T.nearestEnemy()===wire,'online touch auto aim recognizes the network part shape');G().props=saved;const b=setup();T.scrapTick(T.RUST.rebuild+1);T.enter(a.r);ok(e.scrapDown&&G().props.filter(x=>x.kind==='scrapPart').length===2,'a different room cannot advance the Golem rebuild timer')}
 {const r=mk(),p=s.createRoom(r,'Detective',{maxStage:7},'Swarm scrap',{mode:'swarm',stage:7});T.enter(r);const e=T.spawnScrapGolem();e.x=1400;e.y=1000;G().p=p;T.hitEnemy(e,e.maxHp*5,0,0);ok(G().props.some(x=>x.kind==='scrapPart'),'a disabled Golem keeps its parts during a Swarm wave');T.endSwarm();ok(!G().props.some(x=>x.kind==='scrapPart'),'ending a Swarm run clears Golem parts')}

}
// C-37: Rusted Ghoul, Generator Shock and Last Stand.
{const setup=(n=1)=>{const r=mk(),p=s.createRoom(r,'Detective',{maxStage:7},'Ghoul'),list=[p];for(let i=1;i<n;i++)list.push(s.addPlayer(r,'Firefighter',null,'Ally'+i));T.enter(r);G().enemies=[];G().npcs=[];G().spawnT=G().villT=1e9;G().hour=10;for(let y=2;y<MH_-2;y++)for(let x=2;x<MW_-2;x++)G().w.map[y*MW_+x]=0;G().gate.x=1400;G().gate.y=1000;G().gate.open=true;G().p=p;T.summonBoss();const b=G().boss;b.act='walk';b.actT=99;b.cd=99;b.breatherT=0;for(const q of list){q.x=b.x+100;q.y=b.y;q.inv=0}const g=G().props.find(o=>o.kind==='ghoulGen'),c=G().props.find(o=>o.kind==='ghoulCoil');g.x=1200;g.y=1000;c.x=1600;c.y=1000;return{r,p,list,b,g,c}};
 {const {p,list,b}=setup(2),q=list[1];p.x=b.x+80;p.y=b.y;q.x=b.x-250;q.y=b.y;q.inv=0;const ph=p.hp,qh=q.hp,qd=Math.hypot(q.x-b.x,q.y-b.y);T.startGhoulHook(b);ok(b.hookId===q.id&&b.tel.dur>=T.BOSS_TELEGRAPH,'Chain Hook selects the farthest living player and gives a full warning');b.actT=0;G().p=p;T.updateBoss(b,1/30,80,true);ok(Math.hypot(q.x-b.x,q.y-b.y)<qd&&q.hp<qh&&p.hp===ph,'Chain Hook pulls and damages that player only');q.x=b.x-250;q.y=b.y;q.inv=1;const hp=q.hp,x=q.x;T.startGhoulHook(b);b.actT=0;T.updateBoss(b,1/30,80,true);ok(q.hp===hp&&q.x===x,'dodging avoids the hook')}
 {const {p,list,b}=setup(2),q=list[1];p.x=b.x+80;p.y=b.y;q.x=b.x-80;q.y=b.y;p.inv=q.inv=0;const ph=p.hp,qh=q.hp;T.startGhoulCleave(b,false);b.ang=0;b.actT=0;G().p=p;T.updateBoss(b,1/30,80,true);ok(p.hp<ph&&q.hp===qh,'Rust Cleave hits the wide front and spares the rear')}
 {const {r,p,list,b,g,c}=setup(2),q=list[1];b.hp=b.maxHp*.49;T.bossPhaseCheck(b);ok(b.phase===1&&b.rustField,'the 50 percent phase activates Rust Field');p.x=g.x;p.y=g.y;q.x=c.x;q.y=c.y;b.x=c.x-200;b.y=c.y;p.reviveHold=1;T.ghoulTick(1);ok(p.fieldRust>0&&q.fieldRust>0,'Rust Field builds separate armor penalties on living players');p.s.armor=100;p.s.maxHp=p.hp=1000;p.rust=0;p.fieldRust=0;p.inv=0;G().p=p;T.hurtPlayer(100);const normal=1000-p.hp;p.hp=1000;p.inv=0;p.fieldRust=40;T.hurtPlayer(100);ok(1000-p.hp>normal,'Rust Field reduces effective armor');p.inv=0;p.reviveHold=1;T.ghoulTick(T.GHOUL.partyCharge);ok(c.by===1&&c.t===1,'a player powering the generator charges the coil');const sync=require('./sync'),known=sync.newClient(),snap=sync.snapshot(r,q,known,1);ok(snap.pr[0].some(o=>o.k==='ghoulCoil'&&o.by===1)&&snap.p[0].some(o=>o.id===p.id&&o.fieldRust>0),'charged coil and field rust sync to party clients');p.reviveHold=0;b.x=c.x;b.y=c.y;T.ghoulTick(.01);ok(c.by===1&&!b.staggerT&&b.rustField,'a charged coil waits while nobody powers the generator');p.reviveHold=1;p.rust=15;T.ghoulTick(.01);ok(b.staggerT>0&&!b.rustField&&!p.fieldRust&&!q.fieldRust&&p.rust===15&&!c.by,'powering the charged coil under the boss staggers it and clears only the Rust Field')}
 {const {p,b,c}=setup();b.x=c.x-200;b.y=c.y;T.ghoulTick(T.GHOUL.soloCharge-1);ok(!c.by&&c.t<1,'solo coil is not ready before 15 seconds');T.ghoulTick(1.1);ok(c.by===1,'solo coil charges itself');b.rustField=true;p.fieldRust=20;b.x=c.x;b.y=c.y;T.ghoulTick(.01);ok(b.staggerT>0&&!b.rustField&&!p.fieldRust,'a solo player can lure the boss onto the charged coil')}
 {const {p,b}=setup();b.hp=b.maxHp*.19;T.bossPhaseCheck(b);b.breatherT=0;ok(b.phase===2&&b.rustField,'crossing 20 percent starts Last Stand and retains an uncleared field');T.startGhoulCleave(b,false);ok(b.tel.dur===T.BOSS_TELEGRAPH,'Last Stand cleaves use the minimum safe warning');T.bossGuard(b,99);ok(!b.staggerT&&b.act==='ghoulCleave','a partially filled guard bar does not interrupt the combo');T.bossGuard(b,1);ok(b.staggerT>0&&b.act==='walk','a full guard bar staggers the boss');b.staggerT=0;b.breatherT=0;T.startGhoulCleave(b,false);for(let i=0;i<T.GHOUL.combo;i++){b.actT=0;G().p=p;T.updateBoss(b,1/30,80,true);if(i<T.GHOUL.combo-1)ok(b.act==='ghoulCleave'&&b.tel.dur>=T.BOSS_TELEGRAPH,'each follow-up cleave has its own full warning '+(i+1))}ok(b.act==='walk','Last Stand ends after the faster three-hit combo')}
 {const {p,list,b}=setup(4);b.hp=b.maxHp*.19;T.bossPhaseCheck(b);b.breatherT=0;T.startGhoulCleave(b,false);for(const q of list){G().p=q;T.openLink(q)}ok(!b.staggerT&&b.guard>0&&b.act==='ghoulCleave','a full-party link contributes guard but cannot bypass Last Stand immunity')}
 {const {p,b,g,c}=setup();b.hp=b.maxHp*.49;T.bossPhaseCheck(b);p.fieldRust=30;T.restartCheckpoint();ok(!G().props.some(o=>o.kind==='ghoulGen'||o.kind==='ghoulCoil')&&!p.fieldRust,'a wipe clears boss props and field rust');G().p=p;T.summonBoss();const next=G().boss;p.fieldRust=30;T.killEnemy(next);ok(!G().props.some(o=>o.kind==='ghoulGen'||o.kind==='ghoulCoil')&&!p.fieldRust,'boss death clears encounter props and field rust')}
 {const {r,p,b,c}=setup();b.x=c.x-200;T.ghoulTick(T.GHOUL.soloCharge/2);const progress=c.t,q=s.addPlayer(r,'Firefighter',null,'Joined');T.enter(r);T.ghoulTick(1);ok(c.t===progress,'after a player joins, a coil pauses until someone powers it');q.x=G().props.find(o=>o.kind==='ghoulGen').x;q.y=G().props.find(o=>o.kind==='ghoulGen').y;q.reviveHold=1;T.ghoulTick(1);ok(c.t>progress,'a joining player can power the existing coil')}
 {const {r,p,list,b,g,c}=setup(2),q=list[1];p.x=g.x;p.y=g.y;q.x=c.x;q.y=c.y;p.inv=q.inv=1e9;b.breatherT=1e9;b.x=c.x-180;b.y=c.y;for(let i=0;i<100;i++){p.actions.push({n:'revive',v:true});s.step(r,1/30);r.ev.length=0}T.enter(r);ok(c.by===1&&g.by===1,'the checked online revive action powers and charges the coil');b.x=c.x;b.y=c.y;p.actions.push({n:'revive',v:true});s.step(r,1/30);T.enter(r);ok(b.staggerT>0&&!c.by,'the checked online action triggers the shock when the boss reaches the coil')}
 {const {p,list,g,c}=setup(3),down=list[2];p.x=g.x;p.y=g.y;p.reviveHold=1;down.x=p.x+20;down.y=p.y;down.deadT=10;T.ghoulTick(1);ok(!c.t,'reviving a nearby ally takes priority over powering the generator');down.x=p.x+200;T.ghoulTick(1);ok(c.t>0,'powering resumes when no downed ally is nearby')}

 {const {p,b}=setup();G().p=p;b.hp=b.maxHp*.51;T.reactHit(b,b.maxHp*.02,'#fff');ok(b.phase===1&&b.rustField,'reaction splash crossing half life activates Rust Field');T.restartCheckpoint();G().p=p;T.summonBoss();const next=G().boss;next.hp=next.maxHp*.51;next.rotT=2;next.rotRate=next.maxHp*.02;G().p=p;T.updateEnemy(next,1);ok(next.phase===1&&next.rustField,'damage over time crossing half life activates Rust Field')}

}
// Abilities: C readies an aimed ability (the Mad Scientist's battery), a click fires it, then the special cooldown runs.
{const r=mk(),p=s.createRoom(r,'Mad Scientist',null,'Mark');T.enter(r);G().enemies=[];G().p=p;const e=T.spawnMob(0,{x:p.x+30,y:p.y},false);e.hp=e.maxHp=1e7;e.sp=0;e.stunT=30;
 const run=k=>{for(let i=0;i<k;i++){s.step(r,1/30);r.ev.length=0}};p.input.ax=e.x;p.input.ay=e.y;
 p.actions.push({n:'use'});run(1);ok(!p.abilCast&&!(p.abilT>0),'Use does nothing until the Ability is armed');
 p.actions.push({n:'ability'});run(1);ok(p.abil&&p.abil.fx==='battery'&&Math.abs(p.abil.x-e.x)<1&&!p.abilCast,'C readies the battery on the enemy nearest the aim');
 p.input.l=true;run(1);ok(p.abilCast&&!p.abil&&p.abilT>T.SPECIAL_CD*.5&&!(p.cd.slash>0),'a click fires it and starts the cooldown, without a normal attack');run(1);ok(!p.abil&&!(p.cd.slash>0),'holding the click does not attack until it is let go');p.input.l=false;
 const hp=e.hp;G().p=p;const d=T.abilityDamage(p);run(75);ok(!p.abilCast&&hp-e.hp>d*.3,'the battery hits the marked enemy for special-attack damage');
 p.actions.push({n:'ability'});run(1);ok(!p.abil,'the Ability waits for its cooldown');
 G().enemies=[];p.abilT=0;p.actions.push({n:'ability'});run(1);ok(!p.abil,'an aimed ability needs a target in range')}
// Strong minions: twice the old brute life, damage and speed. Minions follow the party's level when it is above the stage's.
{const r=mk(),p=s.createRoom(r,'Detective',null,'Grow');T.enter(r);G().p=p;G().stage=2;p.lvl=1;const w=T.spawnMob(0,{x:p.x+30,y:p.y},false),st=T.spawnMob(0,{x:p.x+30,y:p.y},true);
 ok(Math.abs(st.maxHp/w.maxHp-2*3.2/.6)<1e-9&&Math.abs(st.dmg/w.dmg-2*1.7/.7)<1e-6&&st.sp===2*60*(1+2*.012),'a strong minion has twice the old life, damage and speed');
 ok(T.enemyLevel(w)===T.recLevel(2),'below the stage level, minions keep the stage level');
 p.lvl=30;const w2=T.spawnMob(0,{x:p.x+30,y:p.y},false);ok(T.enemyLevel(w2)===30&&w2.maxHp>w.maxHp*2&&w2.dmg>w.dmg,'minions grow with a higher-level party')}
// Characters whose own weapon is a spell regain mana twice as fast.
{const r=mk(),c=s.createRoom(r,'Sage',null,'Cast'),d=s.addPlayer(r,'Detective',null,'Shoot'),n=s.addPlayer(r,'Necromancer',null,'Kit');T.enter(r);for(const q of [c,d,n]){G().p=q;T.recalc()}
 ok(T.isCaster('Sage')&&!T.isCaster('Detective')&&T.isCaster('Necromancer'),'spell-weapon characters count as casters, the Necromancer included');
 ok(Math.abs(c.s.regen/d.s.regen-T.CASTER_REGEN)<1e-9&&Math.abs(n.s.regen/d.s.regen-T.CASTER_REGEN)<1e-9,'casters regain mana twice as fast')}
// Every character has an Ability and Use pair, and each one lands.
const PLAY=Object.keys(T.ROSTER.hero).concat(Object.keys(T.ROSTER.villain));
ok(PLAY.every(n=>T.ABILITIES[n]&&T.ABILITY_FIRE[T.ABILITIES[n].fx]&&T.ABILITIES[n].n&&(T.ABILITIES[n].use||['spiritwolf','quiver','holy','rise','forge','rabbit','lull','gas','duel','lantern','tree','bees'].includes(T.ABILITIES[n].fx))),'all '+PLAY.length+' playable characters have an Ability, and all but twelve (one press: a wolf, an arrow, a circle, the ash, an anvil, the rabbits, a song, the gas, a duel, the lantern, the tree, the bees) a Use');
/* The Ranger's trick arrows and Berserk (2026-12-16) */
{const r=mk(),p=s.createRoom(r,'Ranger',null,'Tr');T.enter(r);const g=G();g.enemies=[];g.npcs=[];g.spawnT=g.villT=1e9;g.p=p;p.x=3000;p.y=2000;
 const W=g.w,cx=p.x/40|0,cy=p.y/40|0;for(let j=cy-8;j<=cy+8;j++)for(let i=cx-12;i<=cx+12;i++){const k=j*T.MW+i;W.map[k]=0;W.ground[k]=0;W.thicket[k]=0}
 const run=k=>{for(let i=0;i<k;i++){s.step(r,1/30);r.ev.length=0;T.enter(r)}};const act=(n,v)=>{p.actions.push(v===undefined?{n}:{n,v});run(1)};
 const foe=(dx,dy)=>{const e=T.spawnMob(0,{x:p.x+dx,y:p.y+dy},false);Object.assign(e,{sp:0,cd:99,hp:1e6,maxHp:1e6});return e};
 const shoot=e=>{p.cd.slash=0;p.input=Object.assign({},p.input,{l:true,pv:true,ax:e.x,ay:e.y});run(1);p.input=Object.assign({},p.input,{l:false});const h=e.hp;for(let i=0;i<25&&e.hp>=h;i++)run(1);return e.hp<h};
 const W2=T.KITNUM.Ranger.pick,go=n=>run(Math.round(n*30)),{snapshot,newClient}=require('./sync');
 act('arrow');ok(!p.aq&&!p.arrow,'Ranger: E changes nothing while no choice is open');
 act('ability');ok(p.aq&&p.aq.k===0&&!p.arrow&&!(p.abilT>0),'Ranger: C opens the choice, with fire marked and no wait yet');
 {const see=me=>{const k=newClient(),o=snapshot(r,me,k,1);T.enter(r);return o.p[0].find(z=>z.id===p.id)},q=s.addPlayer(r,'Detective',null,'Eye');T.enter(r);q.x=p.x+60;q.y=p.y;ok(/"k":0/.test(see(p).aq)&&see(q).aq===undefined,'Ranger: only the Ranger is told about the open choice');G().players.splice(G().players.indexOf(q),1);G().p=p}
 {const seen=[];for(let i=0;i<4;i++){act('arrow');seen.push(p.aq.k)}ok(seen.join()==='1,2,0,1','Ranger: each E goes on to the next arrow, and after poison comes fire again')}
 act('ability');ok(p.aq&&p.aq.k===2&&!p.arrow,'Ranger: C (the Ability button on a phone) goes on to the next one too');
 go(W2);ok(!p.aq&&p.arrow&&p.arrow.k==='poison'&&p.abilT>T.SPECIAL_CD-2&&p.abilN===1,'Ranger: when the 2 seconds are over it stays on that arrow, and the wait starts');
 p.arrow=null;p.abilT=0;act('ability');go(W2-.2);ok(p.aq&&!p.arrow,'Ranger: the choice is open for all of the 2 seconds');go(.4);ok(p.arrow&&p.arrow.k==='fire'&&p.arrow.t>T.ARROWS.t-.5&&p.abilT>0,'Ranger: with no press it is fire, for 20 s');
 p.arrow=null;p.abilT=0;p.abilN=1;act('ability');T.downClear(p);go(W2+.2);ok(!p.aq&&!p.arrow&&!(p.abilT>0)&&p.abilN===1,'Ranger: going down ends the choice, and it costs nothing');
 act('ability');T.enterStage(G().stage||1);T.enter(r);ok(!p.aq&&!p.arrow&&!(p.abilT>0),'Ranger: so does the next stage');g.enemies=[];g.npcs=[];g.spawnT=g.villT=1e9;g.p=p;p.x=3000;p.y=2000;{const W=g.w,cx=75,cy=50;for(let j=cy-8;j<=cy+8;j++)for(let i=cx-12;i<=cx+12;i++){const k=j*T.MW+i;W.map[k]=0;W.ground[k]=0;W.thicket[k]=0}}
 p.arrow={k:'fire',t:20};
 let e=foe(250,0);ok(shoot(e)&&e.blazeT>0,'Ranger: a fire arrow sets what it hits burning');
 p.arrow={k:'poison',t:20};e=foe(250,60);ok(shoot(e)&&e.psnT>9,'Ranger: a poison arrow poisons for 10 s');const h=e.hp;run(90);ok(e.hp<h,'Ranger: the poison keeps biting after the hit');
 p.arrow={k:'ice',t:20};e=foe(250,-60);ok(shoot(e)&&e.slowT>0,'Ranger: an ice arrow slows what it hits');
 run(30*21);ok(!p.arrow,'Ranger: the trick arrow ends after 20 s');
 p.abilN=T.BERSERK.every-1;p.abilT=0;act('ability','ice');go(W2+.1);ok(!p.bzk&&p.arrow&&p.abilN===3,'Ranger: the third use is still a trick arrow');p.arrow=null;
 p.abilT=0;act('ability');ok(p.bzk===1&&!p.aq&&!p.arrow&&p.abilN===0,'Ranger: after three trick arrows the next press makes her Berserk, with no choice');
 p.s.crit=0;/* a lucky neighbour lost more than the one it hit */g.enemies=[];const a=foe(250,0),b=foe(250,50),c=foe(250,400);shoot(a);ok(b.hp<b.maxHp&&c.hp===c.maxHp&&(a.maxHp-a.hp)>(b.maxHp-b.hp),'Berserk: a dark arrow bursts on what it hits and the enemies next to it, not far ones');
 T.enterStage(G().stage||1);ok(!p.bzk,'Berserk ends at the next stage')
 /* berserk, step 3 (owner 2027-01-01): another life, and Echo hunt */
 const hurt=()=>{p.inv=0;p.ashT=0;G().p=p;T.hurtPlayer(1e6)};p.hp=p.s.maxHp;p.secondWind=true;p.bzk=1;hurt();ok(p.bzk===2&&p.hp===p.s.maxHp&&!(p.deadT>0)&&p.inv>=T.BERSERK.rise-.01,'Berserk: out of life once, she stands there at once with all of it, still berserk');
 const h0=p.hp;G().p=p;T.hurtPlayer(20);ok(p.hp===h0,'Berserk: and nothing touches her for a moment');hurt();ok(!p.bzk&&p.deadT>0,'Berserk: the second time she falls, and it is over');
 p.deadT=0;p.hp=p.s.maxHp;p.bzk=0;hurt();ok(p.deadT>0,'without Berserk there is no other life');p.deadT=0;p.hp=p.s.maxHp;
 const ult=(z)=>{const g=G();g.enemies=[];p.mv=null;p.ult=null;p.bzk=z;p.bzu=0;p.combo=p.comboT=0;p.comboTier=null;p.stunT=p.hushT=0;g.clearPending=false;const e=foe(200,0);e.stunT=99;p.rage=100;p.castT=0;p.actions.push({n:'ult'});const at=[];let last=e.hp,n=0,safe=true,end=0;for(let i=0;i<120;i++){s.step(r,1/30);r.ev.length=0;T.enter(r);if(e.hp<last-.5){at.push(i/30);last=e.hp}if(p.ult&&!(p.inv>0))safe=false;if(p.ult){end=i/30;n=Math.max(n,p.bzu||0)}}return{at,lost:e.maxHp-e.hp,safe,end,n,after:p.bzu||0,name:T.ultOf({...p,bzk:z})[0]}};
 p.s.crit=0;const A=ult(0),B=ult(1);ok(A.at.length===3&&B.at.length===3&&Math.abs(A.at[0]-.7)<.08&&Math.abs(B.at[0]-1.6)<.08&&Math.abs(A.lost-B.lost)<A.lost*.25/* each strike varies by about a tenth */&&B.safe&&B.end>2.7&&!A.n&&B.n===1&&!B.after&&B.name==='Echo hunt'&&A.name!==B.name,'Echo hunt strikes three times from 1.6 seconds on, as hard as her normal ultimate, and she is safe in it ('+A.at.map(v=>v.toFixed(2))+' and '+B.at.map(v=>v.toFixed(2))+', '+Math.round(A.lost)+' and '+Math.round(B.lost)+')');
 p.ult={t:.2,hit:0,bz:'Ranger',name:'x',col:'1,1,1'};p.bzu=1;p.bzk=1;T.downClear(p);ok(!p.bzu&&!p.bzk,'falling ends the signal for Echo hunt too')}

/* berserk, step 4 (owner 2027-01-01): Falcon EX and Pixie, one table for all three */
for(const ch of ['Patriot','Mirror Jester']){const B=T.BERSERK.who[ch],nm=ch==='Patriot'?'Falcon EX':'Pixie',r=mk(),p=s.createRoom(r,ch,null,'Bz');T.enter(r);const g=G();g.enemies=[];g.npcs=[];g.spawnT=g.villT=1e9;g.p=p;p.inv=1e9;
 const run=k=>{for(let i=0;i<k;i++){s.step(r,1/30);r.ev.length=0;T.enter(r)}},press=()=>{p.actions.push({n:'ability'});run(1)},near=()=>{G().enemies=[];const e=T.spawnMob(0,{x:p.x+60,y:p.y},false);e.hp=e.maxHp=1e7;e.sp=0;e.stunT=1e9;p.input.ax=e.x;p.input.ay=e.y;return e},free=()=>{p.abilT=0;p.cop=null;p.abil=p.abilCast=null;p.dive=null;p.stunT=0};
 const friend=ch==='Mirror Jester'?s.createRoom?s.addPlayer(r,'Sage',null,'Fr'):null:null;T.enter(r);G().p=p;
 const use=()=>{free();const e=near();if(friend){friend.x=p.x+50;friend.y=p.y;friend.inv=1e9;press()}else{press();p.actions.push({n:'use'});run(150)}return e};
 if(friend){/* nobody near: her own image, which is no copy */friend.x=p.x+3000;free();near();press();ok(!p.cop&&!p.abilN,'Pixie: her own mirror image does not count toward Berserk')}
 const n=[];for(let i=0;i<3;i++){use();n.push(p.abilN)}ok(n.join()==='1,2,3'&&!p.bzk,nm+': each '+(friend?'copy':'Falcon Dive')+' counts, and the third is still a normal one');
 const w0=T.sigSpeed(p),h0=T.hasteOf?T.hasteOf(p):0;if(friend){press();ok(!p.bzk,'Pixie: what she holds is used first')}
 free();near();press();ok(p.bzk===1&&p.abilN===0&&!p.cop&&!p.abil&&!p.dive&&p.abilT>0,nm+': the press after three uses starts Berserk and nothing else');
 ok(Math.abs(T.bzK(p,'haste')-2)<1e-9&&Math.abs(T.bzK(p,'speed')-(1+.5*B.speed))<1e-9&&B.haste===2&&B.speed===(friend?2:1)&&Math.abs(T.sigSpeed(p)/w0-(1+.5*B.speed))<1e-9,nm+': +2 attack speed and +'+B.speed+' speed');
 if(friend){friend.x=p.x+50;friend.y=p.y;free();press();ok(!!p.cop&&p.bzk===1&&!p.abilN,'Pixie: she goes on copying while it lasts')}else{const e=use();ok(e.hp<e.maxHp&&p.bzk===1&&!p.abilN,'Falcon EX: his dive works on while it lasts')}
 free();G().enemies=[];G().shots=[];p.cd.slash=0;p.input=Object.assign({},p.input,{l:true});let col='';for(let i=0;i<40&&!col;i++){run(1);const q=G().shots.find(q=>q.pid===(p.id||1)&&(q.fx==='wind'||q.fx==='shard'));if(q)col=q.col+(q.bz?' bz':'')}p.input.l=false;ok(friend||col===B.hue.own,nm+': '+(friend?'her blows stay blows':'his wind is gold and does not burst')+(col?' ('+col+')':''));
 const hurt=()=>{p.inv=0;p.ashT=0;p.secondWind=true;G().p=p;T.hurtPlayer(1e6)};p.bzk=1;hurt();const up=p.bzk===2&&p.hp===p.s.maxHp&&!(p.deadT>0);hurt();ok(up&&!p.bzk&&p.deadT>0,nm+': one other life in each Berserk');p.deadT=0;p.hp=p.s.maxHp;p.inv=1e9;
 const ult=z=>{const g=G();g.enemies=[];p.mv=null;p.ult=null;p.bzk=z;p.bzu=0;p.combo=p.comboT=0;p.comboTier=null;p.stunT=p.hushT=0;p.s.crit=0;g.clearPending=false;const e=T.spawnMob(0,{x:p.x+200,y:p.y},false);e.hp=e.maxHp=1e7;e.sp=0;e.stunT=99;if(friend)friend.x=p.x+3000;p.rage=100;p.castT=0;p.input.l=false;p.actions.push({n:'ult'});const at=[];let last=e.hp,end=0,name='';for(let i=0;i<120;i++){run(1);if(e.hp<last-.5){at.push(i/30);last=e.hp}if(p.ult){end=i/30;name=p.ult.name}}return{at,lost:e.maxHp-e.hp,end,name}},A=ult(0),C=ult(1);
 ok(A.at.length===3&&C.at.length===3&&Math.abs(C.at[0]-B.ult.hits[0])<.08&&Math.abs(A.lost-C.lost)<A.lost*.25&&Math.abs(C.end-B.ult.len)<.1&&C.name===B.ult.style[0]&&A.name!==C.name,nm+': '+B.ult.style[0]+' strikes first after '+B.ult.hits[0]+' s, as hard as the normal one ('+A.at.map(v=>v.toFixed(2))+' and '+C.at.map(v=>v.toFixed(2))+', '+Math.round(A.lost)+' and '+Math.round(C.lost)+')');
 {free();near();p.cop=null;p.bzk=0;p.abilN=3;press();const on=p.bzk;G().enemies=[];run(30*25);ok(on===1&&p.bzk===1&&!p.bzT,nm+': in quick game it has no time limit')}
 p.bzk=1;T.enterStage(G().stage||1);ok(!p.bzk,nm+': Berserk ends at the next stage');
 p.abilN=3;G().pvp=G().pvp||null;{const was=G().pvp;G().pvp={st:'x'};const no=T.berserkDue(p);G().pvp=was;ok(no&&T.berserkDue(p),nm+': in Warzone as in quick game')}}
/* Pixie with June's arrows: they stay June's choice and do not count twice */
{const r=mk(),p=s.createRoom(r,'Mirror Jester',null,'Bz');T.enter(r);const g=G();g.enemies=[];g.npcs=[];g.spawnT=g.villT=1e9;g.p=p;p.inv=1e9;p.bzk=1;p.cop='Ranger';p.copT=20;p.actions.push({n:'ability'});for(let i=0;i<70;i++){s.step(r,1/30);r.ev.length=0;T.enter(r)}ok(!!p.arrow&&!p.abilN&&p.bzk===1,'a berserk Pixie can use copied trick arrows, and they do not count as her own use')}

/* Owner 2026-12-25: "the movement speed is +10, reduce it, make it +5 only", for every ability of every character */
{const bad=[],top=T.plus(T.ABIL_TOP),got={};ok(top===3.5,'an ability takes nobody past +5');
 for(const ch of PLAY){const r=mk(),p=s.createRoom(r,ch,null,'Sp');T.enter(r);const g=G();g.enemies=[];g.npcs=[];g.spawnT=g.villT=1e9;p.inv=1e9;p.input.ax=p.x+200;p.input.ay=p.y;g.p=p;
  const at=t=>{g.p=p;p.sprint=t>0;p.sprintT=t>0?9:0;const v=T.abilRun(p);p.sprint=false;p.sprintT=0;return v},w0=at(0),f0=at(1);if(w0!==1||Math.abs(f0-1.9)>1e-9)bad.push(ch+' runs otherwise without it');
  p.actions.push({n:'ability'});let w=0,f=0,b=0;for(let i=0;i<40;i++){s.step(r,1/30);r.ev.length=0;w=Math.max(w,at(0));f=Math.max(f,at(1));const o=p.boost;p.boost=1;b=Math.max(b,at(0),at(1));p.boost=o}got[ch]=[w,f,b];if(Math.max(w,f,b)>top+1e-9)bad.push(ch+' ×'+f.toFixed(2))}
 ok(!bad.length,'at a full run no ability of the '+PLAY.length+' characters goes past +5 (×3.5 of a walk)'+(bad.length?': '+bad.join(', '):''));
 ok(['Shadow Monarch','Detective','Firefighter'].every(c=>got[c][0]===2.5&&got[c][1]===3.5)&&got.Firefighter[2]>2.5&&got.Beastmaster[0]===2&&got.Beastmaster[1]===3.5,'the vampire, the werewolf and the fire truck are +3 and reach +5 at a run, and so does the Beastmaster with the wolf (+2)');
 const r=mk(),p=s.createRoom(r,'Ranger',null,'Bz');T.enter(r);G().p=p;p.bzk=1;p.abil={fx:'shade',t:3};p.sprint=true;p.sprintT=9;ok(T.abilRun(p)<=top+1e-9,'two boosts at once stop at +5 too')}
for(const ch of PLAY){const ab=T.ABILITIES[ch];if(!ab.use)continue;const r=mk(),p=s.createRoom(r,ch,null,'Ab');T.enter(r);G().enemies=[];G().npcs=[];G().p=p;if(ab.fx==='doors'){p.x=2400;p.y=2000;flat(p.x,p.y,14,12)}/* no doors in a building */const e=T.spawnMob(0,{x:p.x+40,y:p.y},false);e.hp=e.maxHp=1e7;e.sp=0;
 const run=k=>{for(let i=0;i<k;i++){s.step(r,1/30);r.ev.length=0}};p.input.ax=e.x;p.input.ay=e.y;if(ab.fx==='blood'||ab.fx==='save')p.hp=p.s.maxHp*.3;const h0=p.hp;
 p.actions.push({n:'ability'});run(ab.charge?Math.ceil(ab.charge*30)+2:1);const armed=!!(p.abil||p.abilCast);const x0=e.x,y0=e.y;if(ab.fx==='save')p.hp=p.s.maxHp*.1;if(ab.fx==='doors'){run(8);p.input.ax=p.x-120}if(ab.fx==='price')T.bldFor(e,p,100,4);if(ab.fx==='strikes'){for(let i=0;i<3;i++){while(p.abil&&p.abil.u>.05)run(1);p.actions.push({n:'use'});run(1)}}else p.actions.push({n:'use'});if(ab.fx==='doors'){run(9);if(p.abil){e.x=p.abil.x;e.y=p.abil.y}}run(ab.fx==='meteor'?90:ab.fx==='dive'?170:ab.fx==='zero'?190:ab.fx==='doors'?320:ab.fx==='stolen'?75:45);
 const landed=ab.fx==='save'?p.hp>=h0-1:e.hp<e.maxHp||Math.hypot(e.x-x0,e.y-y0)>20;
 ok(armed&&landed&&!p.abil&&!p.abilCast&&p.abilT>0,ch+': '+ab.n+' then '+ab.use+' lands')}
// One button: a hold kind fires on release, an again kind fires its finisher on the second press.
{const r=mk(),p=s.createRoom(r,'Mecha Tyrant',null,'Again');T.enter(r);G().enemies=[];G().p=p;const e=T.spawnMob(0,{x:p.x+60,y:p.y},false);e.hp=e.maxHp=1e7;e.sp=0;const run=k=>{for(let i=0;i<k;i++){s.step(r,1/30);r.ev.length=0}};
 p.input.ax=e.x;p.input.ay=e.y-22;p.actions.push({n:'ability'});run(1);const on=T.abilSize(p)===2;p.actions.push({n:'ability'});run(40);ok(on&&e.hp<e.maxHp&&!p.abil,'pressing Titan Form again fires the Red Eye')}
ok(T.hasFinisher(T.ABILITIES.Cyborg)&&T.hasFinisher(T.ABILITIES.Prodigy)&&T.hasFinisher(T.ABILITIES.Sage)&&!T.hasFinisher(T.ABILITIES['Mad Scientist'])&&!T.hasFinisher(T.ABILITIES['Soul Stealer']),'buffs and grabs fire their finisher on a second C; aimed abilities do not');
{const r=mk(),p=s.createRoom(r,'Pyromancer',null,'Cancel');T.enter(r);G().enemies=[];G().p=p;p.actions.push({n:'ability'});s.step(r,1/30);p.actions.push({n:'ability'});s.step(r,1/30);r.ev.length=0;ok(!p.abil&&!p.abilCast&&!(p.abilT>0),'C again cancels an aimed ability without a cooldown')}
// The Necromancer throws a skull with its small attack.
// Ranged abilities launch a projectile that travels before it lands.
{const r=mk(),p=s.createRoom(r,'Druid',null,'Shot'),back=(w=>(T.ABILITIES.Druid=Object.assign({fx:'pool'},T.ABILITY_FX.pool,{n:'pool',use:'x'}),()=>{T.ABILITIES.Druid=w}))(T.ABILITIES.Druid);/* nobody throws a pool any more (step 7); its rule is tried with a borrowed one */T.enter(r);G().enemies=[];G().p=p;const W=G().w;const e=T.spawnMob(0,{x:p.x+40,y:p.y},false);e.hp=e.maxHp=1e7;e.sp=0;e.stunT=30;e.x=p.x+40;
 const run=k=>{for(let i=0;i<k;i++){s.step(r,1/30);r.ev.length=0}};p.input.ax=e.x;p.input.ay=e.y;p.actions.push({n:'ability'});run(1);p.actions.push({n:'use'});run(1);
 let flew=false,landedHp=null;for(let i=0;i<60&&p.abilCast;i++){if(p.abilCast.fly&&e.hp===e.maxHp)flew=true;run(1)}run(60);
 back();ok(flew&&e.hp<e.maxHp&&!p.abilCast,'an aimed ability fires a projectile that flies before it hits')}
/* nobody has the hook or the roar any more (step 6 of the 40 kits); their rules are tried with borrowed ones */
const lend=(c,fx)=>{const was=T.ABILITIES[c];T.ABILITIES[c]=Object.assign({fx},T.ABILITY_FX[fx],{n:fx,use:'x'});return()=>{T.ABILITIES[c]=was}};
{const r=mk(),p=s.createRoom(r,'Soul Stealer',null,'Hook'),back=lend('Soul Stealer','hook');T.enter(r);G().enemies=[];G().p=p;const e=T.spawnMob(0,{x:p.x+40,y:p.y},false);e.hp=e.maxHp=1e7;e.sp=0;
 const run=k=>{for(let i=0;i<k;i++){s.step(r,1/30);r.ev.length=0}};p.input.ax=e.x+300;p.input.ay=e.y;p.actions.push({n:'ability'});run(1);p.actions.push({n:'use'});let fly=false;for(let i=0;i<60;i++){run(1);if(p.abilCast&&p.abilCast.fly)fly=true;if(!p.abilCast&&i>2)break}
 back();ok(fly&&e.hp<e.maxHp,'the hook flies out and catches the first enemy on its line')}
// Toxin Alchemist throws flasks: a straight one for the small attack, a lobbed one for the moderate.
// Buffs change the rules only while they are armed.
{const r=mk(),p=s.createRoom(r,'Mecha Tyrant',null,'Titan'),q=s.addPlayer(r,'Guardian',null,'Wall');T.enter(r);G().enemies=[];G().p=p;const base=T.abilityDamage(p);p.actions.push({n:'ability'});s.step(r,1/30);r.ev.length=0;G().p=p;
 ok(T.abilSize(p)===2&&Math.abs(T.abilityDamage(p)/base-2.5)<1e-9&&T.abilGuard(p)<.7,'Titan Form doubles size, gives +3 attack and cuts damage taken');
 q.x=p.x+30;q.y=p.y;q.actions.push({n:'ability'});s.step(r,1/30);r.ev.length=0;G().p=p;p.inv=0;const h=p.hp;T.hurtPlayer(50);ok(p.hp===h&&q.tankPool<q.tankMax,'the Guardian\'s Aegis soaks damage to an ally inside')}
{const r=mk(),p=s.createRoom(r,'Phantom',null,'Fast'),back=lend('Phantom','blitz');T.enter(r);G().p=p;ok(T.abilSpeed(p)===1,'no speed boost before Overdrive');p.actions.push({n:'ability'});s.step(r,1/30);r.ev.length=0;back();ok(T.abilSpeed(p)===2&&p.abilT>0,'Overdrive doubles speed and starts its cooldown')}
{const r=mk(),p=s.createRoom(r,'Ranger',null,'Gone');T.enter(r);G().enemies=[];G().p=p;const e=T.spawnMob(0,{x:p.x+60,y:p.y},false);e.aware=true;/* Vanish is no longer the Ranger's ability (2026-12-16); its rule is armed directly */const ab=Object.assign({fx:'shade'},T.ABILITY_FX.shade);p.abil={fx:'shade',aim:'self',t:ab.dur,armed:0,x:p.x,y:p.y};T.abilityArm(p,ab);for(let i=0;i<10;i++){s.step(r,1/30);r.ev.length=0}ok(!e.aware&&p.hp===p.s.maxHp,'enemies lose track of an invisible player, who cannot be hurt')}
{const r=mk(),p=s.createRoom(r,'Blood Reaper',null,'Roar'),back=lend('Blood Reaper','roar');T.enter(r);G().enemies=[];G().p=p;const e=T.spawnMob(0,{x:p.x+150,y:p.y},false);p.actions.push({n:'ability'});s.step(r,1/30);r.ev.length=0;back();ok(e.tauntT>0&&e.tauntId===(p.id||0),'a roar taunts nearby enemies')}
// Sprint: faster with Shift held, costs mana, and stops while attacking.
{const go=(sp,l,frames=15,setup)=>{const r=mk(),p=s.createRoom(r,'Detective',null,'Run');T.enter(r);G().enemies=[];p.mana=p.s.maxMana;p.stam=T.STAMINA.max;if(setup)setup(p);p.x=G().safe.x;p.y=G().safe.y+T.HAVEN.d/2+40;const m0=p.mana,s0=p.stam;p.input.x=1;p.input.y=0;p.input.sp=sp;p.input.l=l;p.input.ax=p.x+500;p.input.ay=p.y;let last=0,x1=p.x;for(let i=0;i<frames;i++){x1=p.x;s.step(r,1/30);r.ev.length=0;last=p.x-x1}return{p,step:last,mana:p.mana-m0,stam:p.stam-s0,sprint:p.sprint,tier:T.runTier(p)}};
 const walk=go(false,false),run=go(true,false),hit=go(true,true);
 ok(run.sprint&&run.tier===1&&Math.abs(run.step/walk.step-T.STAMINA.mul[1])<.08,'a short run is the normal run, '+T.STAMINA.mul[1]+' times walking: '+(run.step/walk.step).toFixed(2));
 const med=go(true,false,15,p=>{p.sprintT=1.4}),fast=go(true,false,15,p=>{p.sprintT=2.8});
 ok(med.tier===2&&Math.abs(med.step/walk.step-T.STAMINA.mul[2])<.1&&fast.tier===3&&Math.abs(fast.step/walk.step-T.STAMINA.mul[3])<.1,'holding Shift longer moves up to a medium run and then a fast run ('+(med.step/walk.step).toFixed(2)+', '+(fast.step/walk.step).toFixed(2)+')');
 ok(run.stam<0&&fast.stam<med.stam&&Math.abs(run.mana)<1e-9,'running uses stamina (faster runs use more), not mana');ok(!hit.sprint,'attacking stops a sprint');
 const empty=go(true,false,15,p=>{p.stam=0});ok(!empty.sprint,'with no stamina left you walk');
 {const r=mk(),p=s.createRoom(r,'Detective',null,'Dodge');T.enter(r);G().enemies=[];p.stam=0;p.cd.dash=0;p.actions.push({n:'dash'});s.step(r,1/30);ok(p.dashT>0&&p.stam===0,'a dodge works even with no stamina');p.stam=50;p.cd.dash=0;p.actions.push({n:'dash'});s.step(r,1/30);ok(Math.abs(p.stam-(50-T.STAMINA.dodge))<.5,'a dodge takes '+T.STAMINA.dodge+' stamina')}
 {const lo={lvl:1},hi={lvl:20};ok(T.stamRegen(hi)>T.stamRegen(lo),'stamina comes back faster at higher levels ('+T.stamRegen(lo).toFixed(1)+' vs '+T.stamRegen(hi).toFixed(1)+' a second)')}
 {const r=mk(),p=s.createRoom(r,'Detective',null,'Tonic');T.enter(r);G().enemies=[];p.stam=10;p.stamina=1;p.actions.push({n:'tonic'});s.step(r,1/30);ok(p.stam>=p.s.maxStam-1&&p.stamina===0,'the Stamina Tonic refills stamina');
  ok(T.SHOP.some(x=>x.id==='stamina'),'the haven shop sells the Stamina Tonic');p.nearSafe=true;p.x=G().safe.x;p.y=G().safe.y;p.gold=999;p.actions.push({n:'shop',v:'stamina'});s.step(r,1/30);ok(p.stamina===1,'buying a tonic adds one')}}
// Skills train to 100, and enemies carry a level from the stage.
ok(T.SKILLS.every(k=>k.max===T.SKILL_MAX&&T.SKILL_MAX===100),'every skill trains to rank 100');
{const r=mk(),p=s.createRoom(r,'Detective',null,'Rank');T.enter(r);p.sp=3;p.skills.power=15;p.actions.push({n:'skill',v:'power'});s.step(r,1/30);r.ev.length=0;ok(p.skills.power===16,'a skill trains past the old cap of 15');
 G().stage=3;const w=T.spawnMob(0,{x:p.x+30,y:p.y},false),st=T.spawnMob(0,{x:p.x+30,y:p.y},true);ok(T.enemyLevel(w)===T.recLevel(3)&&T.enemyLevel(st)===T.recLevel(3)+1,'enemy level follows the stage')}
// Charge, beam, lunge and stagger.
{const r=mk(),p=s.createRoom(r,'Sage',null,'Beam');T.enter(r);G().enemies=[];G().p=p;const run=k=>{for(let i=0;i<k;i++){s.step(r,1/30);r.ev.length=0}};
 const c=openEast();p.x=(c%MW_+.5)*40;p.y=((c/MW_|0)+.5)*40;const e=T.spawnMob(0,{x:p.x+60,y:p.y},false);e.hp=e.maxHp=1e7;e.sp=0;e.stunT=30;
 p.input.ax=e.x;p.input.ay=e.y-22;p.mana=p.s.maxMana;p.input.l=true;run(1);ok(p.cd.slash>0&&!(p.chg>0),'a tap still attacks at once');
 run(Math.ceil((T.CHARGE.delay+.1)*30));ok(p.chg>0&&p.chg<1,'holding the attack builds charge');
 const x0=p.x;p.input.x=1;run(10);ok(p.x-x0<p.s.speed*10/30*.6,'charging slows movement');p.input.x=0;
 run(Math.ceil(T.CHARGE.time*30));ok(p.chg===1,'charge tops out');
 const hp=e.hp;p.input.l=false;run(1);ok(p.beam&&!(p.chg>0)&&!p.holdT,'letting go at full charge fires a beam');
 const bx=p.x;p.input.x=1;run(5);ok(Math.abs(p.x-bx)<.01,'the beam holds the caster in place');p.input.x=0;
 ok(e.redT>0,'a beam hit flashes the enemy red');run(20);ok(!p.beam&&hp-e.hp>T.basicHit(p)*T.BEAM.mul*3,'the beam burns several ticks along its line');
 const far=T.spawnMob(0,{x:p.x,y:p.y+200},false);far.hp=far.maxHp=1e7;far.sp=0;far.stunT=30;const fh=far.hp;p.input.l=true;run(Math.ceil((T.CHARGE.delay+T.CHARGE.time+.1)*30));p.input.l=false;run(20);ok(far.hp===fh,'a beam only hits along its line');
 p.input.l=true;run(Math.ceil((T.CHARGE.delay+.1)*30));p.input.l=false;run(1);ok(!p.beam,'letting go early does not fire a beam')}
{const r=mk(),p=s.createRoom(r,'Firefighter',null,'Lunge');T.enter(r);G().enemies=[];G().p=p;const run=k=>{for(let i=0;i<k;i++){s.step(r,1/30);r.ev.length=0}};
 const c=openEast();p.x=(c%MW_+.5)*40;p.y=((c/MW_|0)+.5)*40;const e=T.spawnMob(0,{x:p.x+70,y:p.y},false);e.hp=e.maxHp=1e7;e.sp=0;e.stunT=30;
 p.input.ax=e.x;p.input.ay=e.y-22;p.input.l=true;run(Math.ceil((T.CHARGE.delay+T.CHARGE.time+.1)*30));const hp=e.hp,x0=p.x;p.input.l=false;run(8);
 ok(!p.beam&&p.x>x0+40,'a melee fighter lunges forward instead of firing a beam');ok(hp-e.hp>T.basicHit(p)*2&&(e.redT>0||e.kx),'the lunge hits and staggers the enemy in its path')}
// Falcon EX (the former Patriot): name, wind attack, Tailwind and the triple Falcon Dive.
{ok(T.label('Patriot')==='Falcon EX'&&T.theName('Patriot')==='Falcon EX'&&T.theName('Detective')==='The Detective','the Patriot is shown as Falcon EX');
 ok(T.weaponOf('Patriot')==='wind'&&T.WEAPONS.wind.m==='shoot'&&T.archKey('Patriot')==='shooter','Falcon EX fights with wind shots as a Marksman');
 ok(T.PASSIVES.Patriot[0]==='Tailwind','Falcon EX has the Tailwind passive');
 const r=mk(),p=s.createRoom(r,'Patriot',null,'Falcon');T.enter(r);G().enemies=[];G().npcs=[];G().p=p;const run=k=>{for(let i=0;i<k;i++){s.step(r,1/30);r.ev.length=0}};
 /* a spot with eight open tiles to the east, so the wind shot cannot hit a wall */
 const W=G().w,c=W.open.find(c=>c%MW_<MW_-10&&[1,2,3,4,5,6,7,8].every(k=>!W.map[c+k]));p.x=(c%MW_+.5)*40;p.y=((c/MW_|0)+.5)*40;const es=[0,1,2].map(i=>{const e=T.spawnMob(0,{x:p.x+120+i*20,y:p.y},false);e.hp=e.maxHp=1e7;e.sp=0;e.stunT=30;return e});
 p.input.ax=es[0].x;p.input.ay=es[0].y-22;p.input.l=true;run(1);p.input.l=false;run(1);ok(G().shots.some(x=>x.fx==='wind'&&x.from==='p'),'the basic attack fires a wind shot'+(G().shots.some(x=>x.fx==='wind')?'':/* missed once in some 950 tries (2026-12-25): say what was there */' (shots '+JSON.stringify(G().shots.map(x=>[x.fx,x.from]))+', cooldown '+p.cd.slash+', hurt '+es.map(e=>1e7-e.hp)+', hour '+G().hour+', down '+p.deadT+')'));
 G().shots=[];const hp0=es.reduce((n,e)=>n+e.hp,0);p.actions.push({n:'ability'});run(1);p.input.l=true;run(1);p.input.l=false;
 let dives=0,was=0;for(let i=0;i<60;i++){run(1);const n=p.dive?p.dive.n:0;if(n!==was){was=n;dives++}}
 ok(!p.dive&&dives===3&&hp0-es.reduce((n,e)=>n+e.hp,0)>T.basicHit(p)*15,'Falcon Dive lands three dives')}
// Marksmen fire a charged shot that suits their gun instead of a beam, and it stays below an ability.
{const fire=(char,wait=true)=>{const r=mk(),p=s.createRoom(r,char,null,'M');T.enter(r);G().enemies=[];G().npcs=[];G().p=p;const run=k=>{for(let i=0;i<k;i++){s.step(r,1/30);r.ev.length=0}};
   /* open a patch of ground so a fan of shots cannot clip a wall on its first frame */
   const W=G().w,c=W.open.find(c=>c%MW_>6&&c%MW_<MW_-12&&(c/MW_|0)>6&&(c/MW_|0)<MH_-7);for(let dy=-5;dy<=5;dy++)for(let dx=-4;dx<=9;dx++)W.map[c+dy*MW_+dx]=0;p.x=(c%MW_+.5)*40;p.y=((c/MW_|0)+.5)*40;p.input.ax=p.x+200;p.input.ay=p.y-22;
   p.input.l=true;run(Math.ceil((T.CHARGE.delay+T.CHARGE.time+.1)*30));G().shots=[];p.input.l=false;run(1);return{p,shots:G().shots.filter(x=>x.from==='p'),run}};
 const det=fire('Detective');ok(!det.p.beam&&det.shots.length===T.CHARGED_SHOT.pistol.n&&det.shots.every(x=>x.fx==='pellet'),'the Detective fires a shotgun spread instead of a beam');
 const rng=fire('Ranger');ok(!rng.p.beam&&rng.shots.length===T.CHARGED_SHOT.bow.n&&rng.shots.every(x=>x.fx==='arrow'&&x.piercing),'the Ranger looses a volley of piercing arrows');
 const inv=fire('Inventor');ok(!inv.p.beam&&inv.shots.length===1&&inv.shots[0].blast>0,'the Inventor fires one overcharged plasma bolt that explodes');
 const fal=fire('Patriot');ok(!fal.p.beam&&fal.shots.length===3&&fal.shots.every(x=>x.fx==='wind'&&x.pierce===3),'Falcon EX fires three gusts that go through three enemies');
 for(const char of ['Patriot']){const r=fire(char),total=r.shots.reduce((n,x)=>n+x.dmg,0);G().p=r.p;ok(total>T.basicHit(r.p)*2&&total<T.basicHit(r.p)*8,char+': a charged shot hits hard but stays well below the ability (20 ordinary hits)')}
 const sage=fire('Sage');ok(!!sage.p.beam,'casters still fire a beam')}
// The three asset villains play like everyone else: no move kit, a basic attack, a charged attack, a new ability and passive.
{for(const ch of ['Necromancer','Void Empress','Toxin Alchemist']){const r=mk(),p=s.createRoom(r,ch,null,'Asset');T.enter(r);ok(!T.kitOf(p)&&T.isCaster(ch)&&T.PASSIVES[ch][3]==='effect',ch+' has no move kit, attacks with its own spell weapon, and has a new passive')}
 const run=(r,k)=>{for(let i=0;i<k;i++){s.step(r,1/30);r.ev.length=0}};
 const setup=ch=>{const r=mk(),p=s.createRoom(r,ch,null,'Asset');T.enter(r);G().enemies=[];G().npcs=[];G().p=p;const W=G().w,c=W.open.find(c=>c%MW_>6&&c%MW_<MW_-12&&(c/MW_|0)>6&&(c/MW_|0)<MH_-7);for(let dy=-5;dy<=5;dy++)for(let dx=-6;dx<=9;dx++)W.map[c+dy*MW_+dx]=0;p.x=(c%MW_+.5)*40;p.y=((c/MW_|0)+.5)*40;
   const es=[0,1,2].map(i=>{const e=T.spawnMob(0,{x:p.x+150+i*20,y:p.y-20+i*20},false);e.hp=e.maxHp=1e7;e.sp=0;e.stunT=60;return e});p.input.ax=es[1].x;p.input.ay=es[1].y-22;p.mana=p.s.maxMana;return{r,p,es}};
 const hold=(r,p)=>{p.input.l=true;run(r,Math.ceil((T.CHARGE.delay+T.CHARGE.time+.1)*30));G().shots=[];p.input.l=false;run(r,1)};
 {const {r,p}=setup('Toxin Alchemist');p.input.l=true;run(r,Math.ceil((T.CHARGE.delay+4.4)*30));G().shots=[];hold(r,p);const f=G().shots.filter(x=>x.from==='p'&&x.fx==='flask'&&x.lob);ok(!p.beam&&f.length===6&&f.every(x=>x.pool),'Toxin Alchemist: a full throw lobs six flasks that leave pools')}
 {const {r,p,es}=setup('Void Empress');hold(r,p);ok(!p.beam&&!G().shots.some(x=>x.from==='p'&&x.big)&&es.some(e=>e.hp<e.maxHp),'Void Empress: a charged cast opens a void area at the aim')}
 {const {r,p}=setup('Necromancer');hold(r,p);ok(!!p.beam,'Necromancer: a charged cast fires a soul beam')}
 {const {r,p,es}=setup('Necromancer');p.actions.push({n:'ability'});run(r,1);p.actions.push({n:'use'});let skulls=0;for(let i=0;i<70;i++){run(r,1);skulls=Math.max(skulls,G().shots.filter(x=>x.home).length)}ok(skulls===5&&es.some(e=>e.hp<e.maxHp),'Soul Swarm releases five homing skulls that hit')}
 {const {r,p,es}=setup('Void Empress');p.lvl=1;p.actions.push({n:'ability'});run(r,1);p.actions.push({n:'use'});run(r,40);const held=es.every(e=>e.voidT>4);const h1=es.map(e=>e.hp);run(r,150);
  ok(held&&!p.voidF&&es.every((e,i)=>e.hp<h1[i]||e.hp<e.maxHp),'Void Field traps every enemy in the area for 5 seconds and small voids strike them')}
 {const {r,p,es}=setup('Toxin Alchemist');const e=es[0];e.x=p.x+50;e.y=p.y;const hp=e.hp;run(r,40);ok(e.hp<hp,'Toxic Aura poisons a nearby enemy')}
 {const {r,p,es}=setup('Necromancer');p.hp=p.s.maxHp*.5;const hp=p.hp;const e=es[0];e.hp=1;G().p=p;T.hitEnemy(e,10,0,0);ok(e.dead&&p.hp>hp,'Grave Harvest heals the Necromancer on a kill')}
 {const {r,p,es}=setup('Void Empress');G().p=p;T.hitEnemy(es[0],5,0,0);ok(es[0].slowT>=1.4,'Gravity Well slows enemies hit by her spells')}}

/* ---------- Signature kits: Firefighter, Voidwalker, Shadow Monarch, Void Empress ---------- */
{const run=(r,k)=>{for(let i=0;i<k;i++){s.step(r,1/30);r.ev.length=0}};
 const setup=(ch,n=3)=>{const r=mk(),p=s.createRoom(r,ch,null,'Kit');T.enter(r);G().enemies=[];G().npcs=[];G().spawnT=G().villT=1e9;G().p=p;const W=G().w,c=W.open.find(c=>c%MW_>10&&c%MW_<MW_-16&&(c/MW_|0)>8&&(c/MW_|0)<MH_-9&&Math.hypot((c%MW_+.5)*40-G().safe.x,((c/MW_|0)+.5)*40-G().safe.y)>900);p.x=(c%MW_+.5)*40;p.y=((c/MW_|0)+.5)*40;flat(p.x,p.y);p.inv=1e9;p.s.crit=0;
   const es=[...Array(n)].map((_,i)=>{const e=T.spawnMob(0,{x:p.x+150+i*20,y:p.y-20+i*20},false);e.hp=e.maxHp=1e7;e.sp=0;e.stunT=60;e.dodge=0;return e});p.input.ax=es[1].x;p.input.ay=es[1].y-22;p.mana=p.s.maxMana;return{r,p,es,x0:p.x,y0:p.y}};
 const plus=T.plus;
 ok(plus(1)===1.5&&plus(2)===2&&plus(6)===4,'a +1 on attacks, abilities and speed is +50%');
 {const {p}=setup('Firefighter');ok(T.sigHit(p,'axe')===2&&T.sigHit(p,'pistol')===1,'Firefighter: the fire axe hits +2 (double)');ok([1,2,3].map(t=>T.tierMul(p,t)).join()==='4,6,10','Firefighter: the quick attack is 4×, 6× and 10× (blue, green, red)')}
 {const {p}=setup('Patriot');ok([1,2,3].map(t=>T.tierMul(p,t)).join()==='1,2,4','other characters keep 1×, 2× and 4×')}
 {const {r,p,es,x0,y0}=setup('Firefighter');p.input.x=1;run(r,15);const walk=p.x-x0;p.x=x0;p.y=y0;p.input.x=0;p.actions.push({n:'ability'});run(r,1);const on=T.riding(p);p.x=x0-40;p.input.x=1;run(r,15);const ride=p.x-x0+40;
  ok(on&&ride>walk*2&&ride<walk*3,'Fire Truck: the ride is about two and a half times as fast ('+Math.round(walk)+' → '+Math.round(ride)+' px)');ok(es[0].hp<es[0].maxHp,'Fire Truck: ramming an enemy hurts it');
  p.input.l=true;run(r,10);ok(p.boost===1&&!(p.chg>0),'holding attack while riding boosts instead of charging');p.input.l=false;p.input.x=0;run(r,8*30);ok(!T.riding(p),'the ride ends after 8 seconds')}
 {const {r,p,es}=setup('Firefighter');p.actions.push({n:'ability'});run(r,1);G().p=p;const hit=boost=>{const e=es[boost];e.x=p.x+20;e.y=p.y;e.stunT=60;p.moving=true;p.moveA=0;p.boost=boost;const h0=e.hp;T.truckStep(p,1/30);return h0-e.hp};
  let a=0,b=0;for(let i=0;i<400;i++){G().t+=1;a+=hit(0);b+=hit(1)}ok(Math.abs(b/a-4/3)<.1,'a boosted ram (+6) hits a third harder than a plain ram (+4)')}
 {const {r,p,es}=setup('Shadow Monarch');G().p=p;ok(Math.abs(T.stealOf(p)-.1)<1e-9,'Shadow Monarch: sword hits steal 10% of the damage as life');p.hp=p.s.maxHp*.3;const h=p.hp;T.hitEnemy(es[0],100,0,0,true);ok(p.hp>h,'the stolen life heals the Monarch');
  ok([1,2,3].map(t=>T.tierMul(p,t)).join()==='1,2,5','Shadow Monarch: the quick attack is 1×, 2× and 5×');
  p.actions.push({n:'ability'});run(r,1);G().p=p;ok(T.batForm(p)&&Math.abs(T.stealOf(p)-.3)<1e-9&&T.batK(p,'dmg')===2.5&&T.batK(p,'haste')===2.5,'Vampire Form: +3 attack, attack speed and life steal');
  run(r,7*30+20);ok(T.batForm(p),'Vampire Form still lasts after 7.7 seconds');run(r,12);ok(!T.batForm(p),'and ends after 8')}
 for(const [ch,hold,sc] of [['Voidwalker',3,1],['Void Empress',5,2]]){const {r,p,es}=setup(ch);run(r,1);G().p=p;es.forEach(e=>e.stunT=0);T.releaseCharge(p,1,3);
  ok(es[1].scaredT>sc-.05&&es[1].hp<es[1].maxHp,ch+': a red void area hurts and scares for '+sc+' s');
  const q=setup(ch);run(q.r,1);G().p=q.p;q.p.weapon=T.weaponOf(ch);q.p.cd.slash=0;G().shots=[];T.doAttack();ok(G().shots.some(x=>x.vpush>0),ch+': basic shots open a void that pushes back');
  if(ch==='Voidwalker')continue;/* the Void Field is the Empress's alone since step 5 of the 40 kits */const v=setup(ch);v.p.lvl=7;v.p.actions.push({n:'ability'});run(v.r,1);v.p.actions.push({n:'use'});run(v.r,40);const F=v.p.voidF;
  ok(F&&v.es.every(e=>e.voidT>hold-.5&&e.voidT<=hold),ch+': Void Field traps for '+hold+' s');ok(F&&Math.abs(F.gap-hold/7)<.01,ch+': a level 7 caster sends seven void strikes');
  {const b=setup(ch),e=b.es[0];G().p=b.p;e.kind='boss';b.p.voidF=null;b.p.actions.push({n:'ability'});run(b.r,1);b.p.actions.push({n:'use'});run(b.r,40);ok(e.voidT>0&&e.voidT<=hold/2,ch+': bosses are trapped for half as long')}}
 {const {r,p,es}=setup('Pyromancer');run(r,1);G().p=p;ok(T.sigHit(p,'orb')===1.5&&[1,2,3].map(t=>T.tierMul(p,t)).join()==='2,3,5','Pyromancer: fire bolts hit +1; quick attack ×2, ×3, ×5');
  const e=es[0];T.hitEnemy(e,100,0,0,true);ok(e.blazeT===3&&e.blazeD>0,'Pyromancer: a hit sets the enemy ablaze for 3 s');const h=e.hp;run(r,30);ok(e.hp<h,'burning keeps hurting the enemy');run(r,70);ok(!(e.blazeT>0),'the burn ends after 3 s')}
 {const {r,p,es}=setup('Pyromancer');run(r,1);G().p=p;G().hazards=[];T.releaseCharge(p,1,1);ok(es.some(e=>e.hp<e.maxHp)&&!G().hazards.length,'blue: Flame Wave burns the enemies in front')}
 {const {r,p,es}=setup('Pyromancer');run(r,1);G().p=p;G().hazards=[];T.releaseCharge(p,1,2);ok(es.some(e=>e.hp<e.maxHp)&&G().hazards.filter(h=>h.fire).length===3,'green: Fire Wall leaves three patches of burning ground')}
 {const {r,p,es}=setup('Pyromancer');run(r,1);G().p=p;G().hazards=[];es.forEach(e=>e.stunT=0);T.releaseCharge(p,1,3);ok(es[1].hp<es[1].maxHp&&es[1].stunT>0&&G().hazards.filter(h=>h.fire).length===1,'red: Flame Pillar at the aim hurts, stuns and burns the ground')}
 {const {r,p,es}=setup('Pyromancer');p.lvl=7;p.actions.push({n:'ability'});run(r,1);p.actions.push({n:'use'});let n=0;for(let i=0;i<45&&!n;i++){run(r,1);if(p.meteor)n=p.meteor.left+p.meteor.falls.length+(p.meteor.tick>0?1:0)}
  ok(n===9,'Meteor Storm: a level 7 Pyromancer calls 9 meteors ('+n+')');run(r,150);ok(!p.meteor&&es.some(e=>e.hp<e.maxHp),'the meteors land and hurt enemies in the area')}
}

/* ---------- Never stuck: boss-fight respawn spot and Unstuck ---------- */
{let bad=0,tot=0;for(let st=1;st<=10;st++)for(let k=0;k<6;k++){const r=mk(),p=s.createRoom(r,'Detective',{maxStage:st},'Spot');T.enter(r);if(G().stage!==st){p.nearSafe=true;s.hostAction(r,p,'travel',String(st));T.enter(r)}
   G().arena={x:G().gate.x,y:G().gate.y-40,r:430};G().boss={dead:false};const at=T.homeSpot(p);tot++;if(T.blocked(at.x,at.y,p.r||14))bad++;G().boss=null;G().arena=null}
 ok(bad===0,'a boss-fight respawn spot is never inside a wall ('+tot+' maps, stages 1 to 10)')}
{const r=mk(),p=s.createRoom(r,'Detective',null,'Stuck');T.enter(r);G().enemies=[];const W=G().w,c=W.open.find(c=>W.map[c+1]&&W.map[c+2]);
 p.x=(c%MW_+1.5)*40;p.y=((c/MW_|0)+.5)*40;ok(T.blocked(p.x,p.y,p.r||14),'a player can end up inside a wall');p.actions.push({n:'unstuck'});s.step(r,1/30);r.ev.length=0;
 ok(!T.blocked(p.x,p.y,p.r||14)&&Math.hypot(p.x-(c%MW_+1.5)*40,p.y-((c/MW_|0)+.5)*40)<200,'Unstuck moves them to the nearest open spot');
 const x1=p.x,y1=p.y;p.actions.push({n:'unstuck'});s.step(r,1/30);r.ev.length=0;ok(Math.hypot(p.x-x1,p.y-y1)<6/* something may nudge them; Unstuck would carry them home */&&p.unstuckT>T.UNSTUCK_CD-1,'Unstuck has a 10 second cooldown (moved '+Math.hypot(p.x-x1,p.y-y1).toFixed(2)+')');
 p.unstuckT=0;p.x=G().safe.x+900;p.y=G().safe.y;{const o=T.freeSpot(p.x,p.y,14);p.x=o.x;p.y=o.y}p.actions.push({n:'unstuck'});s.step(r,1/30);r.ev.length=0;ok(Math.hypot(p.x-G().safe.x,p.y-G().safe.y)<160,'when not inside a wall, Unstuck sends them back to the haven');
 p.unstuckT=0;p.deadT=5;const x2=p.x;p.actions.push({n:'unstuck'});s.step(r,1/30);r.ev.length=0;ok(p.x===x2||p.deadT>0,'a downed player cannot use Unstuck')}

/* ---------- Fire Truck passenger seat ---------- */
{const r=mk(),f=s.createRoom(r,'Firefighter',null,'Driver'),q=s.addPlayer(r,'Detective',null,'Rider'),z=s.addPlayer(r,'Ranger',null,'Third');T.enter(r);G().enemies=[];G().spawnT=G().villT=1e9;
 const run=k=>{for(let i=0;i<k;i++){s.step(r,1/30);r.ev.length=0}};for(const o of [f,q,z]){o.x=G().safe.x;o.y=G().safe.y;o.inv=1e9}q.x+=50;z.x-=50;
 G().p=q;ok(!T.canHopIn(q),'nobody can hop in before the truck is out');f.actions.push({n:'ability'});run(1);G().p=q;ok(T.canHopIn(q)&&T.canHopIn(z),'players near a riding Firefighter can hop in');
 q.actions.push({n:'ride'});run(1);ok(q.rideWith===(f.id||1),'the first one in takes the seat');G().p=z;ok(!T.canHopIn(z),'the seat is taken, so a third player gets no hop-in');
 z.actions.push({n:'ride'});run(1);ok(!z.rideWith,'the third player cannot squeeze in');
 f.input.x=1;f.input.ax=f.x+300;f.input.ay=f.y-22;run(20);f.input.x=0;f.input.ax=f.x+300;f.input.ay=f.y-22;run(1);ok(Math.abs(Math.abs(q.x-f.x)-T.SEAT.back)<1&&Math.abs(q.y-f.y)<2,'the passenger rides along behind the driver');
 q.actions.push({n:'ride'});run(1);ok(!q.rideWith,'hopping out frees the seat');G().p=z;z.x=f.x;z.y=f.y+30;ok(T.canHopIn(z),'then someone else can hop in');
 z.actions.push({n:'ride'});run(1);{const views=[[0,'right'],[Math.PI,'left'],[Math.PI/2,'toward you'],[-Math.PI/2,'away']].map(([ang,n])=>{f.input.x=0;f.input.y=0;f.input.ax=f.x+Math.cos(ang)*200;f.input.ay=f.y-22+Math.sin(ang)*200;run(2);const o=T.seatPos(f);return Math.abs(z.x-o.x)<1&&Math.abs(z.y-o.y)<1&&(Math.abs(Math.sin(ang))>.5?Math.abs(z.x-f.x-T.SEAT_SIDE)<1:Math.abs(Math.abs(z.x-f.x)-T.SEAT.back)<1)});ok(views.every(Boolean),'the passenger has a seat for every view: right, left, toward you and away')}
 z.actions.push({n:'dash'});run(1);ok(!z.rideWith,'dodging also hops out');G().p=z;z.x=f.x;z.y=f.y+30;z.actions.push({n:'ride'});run(1);ok(z.rideWith,'they take the free seat');run(9*30);ok(!z.rideWith,'the ride ending drops the passenger off')}

{const r=mk(),f=s.createRoom(r,'Firefighter',null,'Driver2'),q=s.addPlayer(r,'Detective',null,'Rider2');T.enter(r);G().enemies=[];G().spawnT=G().villT=1e9;const run=k=>{for(let i=0;i<k;i++){s.step(r,1/30);r.ev.length=0}};
 for(const o of [f,q]){o.x=G().safe.x;o.y=G().safe.y;o.inv=1e9}q.x+=140;f.actions.push({n:'ability'});run(1);G().p=f;ok(T.pickUpTarget(f)===q,'a riding Firefighter can pick up a player within reach');
 f.actions.push({n:'ride'});run(1);ok(q.rideWith===(f.id||1),'one H press from the driver puts the nearest player in the seat');f.actions.push({n:'ride'});run(1);ok(!q.rideWith,'H again drops them off')}
{const r=mk(),p=s.createRoom(r,'Detective',null,'Gold');T.enter(r);ok(T.partyGold()===1,'solo gold drops are unchanged');s.addPlayer(r,'Guardian',null,'G2');s.addPlayer(r,'Ranger',null,'G3');T.enter(r);ok(T.partyGold()===2,'a party of three gets twice the gold per drop');
 G().loot=[];G().p=p;const e=T.spawnMob(0,{x:p.x+300,y:p.y},false);e.gold=10;let got=0;for(let i=0;i<40;i++){G().loot=[];T.dropLoot(e,1);got=Math.max(got,...G().loot.filter(l=>l.kind==='gold').map(l=>l.amt))}ok(got>=20,'drops carry the party gold bonus ('+got+' from a 10 gold enemy)')}
/* ---------- Tanks: Guardian and Soul Forger ---------- */
{const run=(r,k)=>{for(let i=0;i<k;i++){s.step(r,1/30);r.ev.length=0}};
 const setup=(ch,n)=>{const r=mk(),t=s.createRoom(r,ch,null,'Tank'),list=[t];for(let i=1;i<n;i++)list.push(s.addPlayer(r,'Detective',null,'Ally'+i));T.enter(r);G().enemies=[];G().spawnT=G().villT=1e9;for(const q of list){q.x=G().safe.x+list.indexOf(q)*30;q.y=G().safe.y}return{r,t,list}};
 for(const ch of ['Guardian']){
  {const {r,t}=setup(ch,1);t.actions.push({n:'ability'});run(r,1);ok(Math.abs(t.tankMax-t.s.maxHp*.5)<1,ch+': alone, the shield is worth half the tank\'s life')}
  {const {r,t,list}=setup(ch,4);t.actions.push({n:'ability'});run(r,1);ok(Math.abs(t.tankMax-t.s.maxHp*1.25)<1,ch+': in a party of four it is worth one and a quarter lives');
   const a=list[1];G().p=a;a.inv=0;const h=a.hp,pool=t.tankPool;T.hurtPlayer(120);ok(a.hp===h&&t.tankPool<pool,ch+': damage to an ally nearby is soaked by the shield');
   const far=list[2];far.x=t.x+600;G().p=far;far.inv=0;const h2=far.hp;T.hurtPlayer(60);ok(far.hp<h2,ch+': allies far away are not covered');
   const e=T.spawnMob(0,{x:t.x+150,y:t.y},false);e.hp=e.maxHp=1e6;e.sp=0;run(r,16);ok(e.tauntT>0&&e.tauntId===(t.id||0),ch+': nearby enemies turn on the tank');
   G().p=a;a.inv=0;T.hurtPlayer(t.tankPool+500);ok(!(t.tankPool>0)&&!t.abil,ch+': a big enough hit breaks the shield');run(r,1)}
  {const {r,t}=setup(ch,1);t.actions.push({n:'ability'});run(r,6*30+5);ok(!t.abil&&!(t.tankPool>0),ch+': the shield lasts 6 seconds')}}
 {const {r,t}=setup('Guardian',1);G().p=t;const e=T.spawnMob(0,{x:t.x+40,y:t.y},false);e.hp=e.maxHp=1e6;T.hitEnemy(e,10,0,0);ok(e.tauntT>0&&e.tauntId===(t.id||0),'Guardian: a hit taunts the enemy');ok(T.tierMul(t,3)===4,'Guardian: quick attack up to ×4')}
 {const {r,t}=setup('Soul Forger',1);G().p=t;t.s.crit=0;const e=T.spawnMob(0,{x:t.x+40,y:t.y},false),o=T.spawnMob(0,{x:t.x+80,y:t.y},false);for(const x of [e,o]){x.hp=x.maxHp=1e6;x.dodge=0}T.hitEnemy(e,100,0,0);ok(o.hp<o.maxHp,'Soul Forger: hammer hits splash molten sparks on enemies next to the target');ok(T.tierMul(t,3)===5,'Soul Forger: quick attack up to ×5')}
 for(const [ch,f] of [['Guardian','guardCharge'],['Soul Forger','forgeCharge']])for(const tier of [1,2,3]){const {r,t}=setup(ch,1);run(r,1);G().p=t;t.face=0;t.input.ax=t.x+150;t.input.ay=t.y;run(r,1);G().p=t;t.face=0;const e=T.spawnMob(0,{x:t.x+90,y:t.y},false);e.hp=e.maxHp=1e6;e.dodge=0;G().hazards=[];T[f](t,tier,1);ok(e.hp<e.maxHp,ch+': quick attack tier '+tier+' hits')}}

/* ---------- Detective and Ranger ---------- */
{const run=(r,k)=>{for(let i=0;i<k;i++){s.step(r,1/30);r.ev.length=0}};
 const setup=ch=>{const r=mk(),p=s.createRoom(r,ch,null,'Gun');T.enter(r);G().enemies=[];G().npcs=[];G().spawnT=G().villT=1e9;G().p=p;p.inv=1e9;p.x=G().safe.x;p.y=G().safe.y+T.HAVEN.d/2+90;flat(p.x,p.y+120,12,6);p.s.crit=0;const e=T.spawnMob(0,{x:p.x+120,y:p.y},false);e.hp=e.maxHp=1e7;e.sp=0;e.stunT=60;e.dodge=0;p.input.ax=e.x;p.input.ay=e.y-22;return{r,p,e}};
 ok(['Detective','Ranger','Inventor','Patriot'].every(n=>T.gunHero({char:n}))&&!['Sage','Firefighter','Necromancer','Mad Scientist'].some(n=>T.gunHero({char:n})),'every hero whose own weapon shoots gets the gun basic attack, and nobody else');
 for(const ch of ['Detective','Ranger','Inventor','Patriot']){
  {const {p}=setup(ch);if(ch==='Detective'||ch==='Ranger')ok([1,2,3].map(t=>T.tierMul(p,t)).join()==='3,4,7',ch+': quick attack ×3, ×4, ×7');ok(T.sigHit(p,T.weaponOf(ch))===1.5,ch+': basic shots hit +1')}
  {const {r,p}=setup(ch);run(r,1);G().p=p;p.cd.slash=0;G().shots=[];T.doAttack();ok(ch==='Inventor'?G().shots.some(x=>x.slowS>0):G().shots.some(x=>x.kb>=200),ch+(ch==='Inventor'?': ray gun shots slow enemies':': basic shots push back'))}
  {const {r,p}=setup(ch);p.input.l=false;const cds=[];for(let i=0;i<110;i++){p.input.l=i%2===0;run(r,1);if(p.cd.slash>0&&p.input.l)cds.push(p.cd.slash)}G().p=p;ok(T.streakHaste(p)===2,ch+': after 2 seconds of steady fire, attack speed goes +2')}}
 {const {r,p}=setup('Detective');run(r,1);G().p=p;const x0=p.x,y0=p.y;T.releaseCharge(p,1,3);ok(Math.hypot(p.x-x0,p.y-y0)>60&&p.inv>0,'Detective: a red charged shot rolls you aside')}
 {const {r,p}=setup('Ranger');run(r,1);G().p=p;T.releaseCharge(p,1,3);ok(p.empT>3.9,'Ranger: a red charged shot empowers the next 4 seconds of shots');p.cd.slash=0;G().shots=[];T.doAttack();const a=G().shots[0].dmg;p.empT=0;p.cd.slash=0;G().shots=[];T.doAttack();const b=G().shots[0].dmg;ok(Math.abs(a/b-3)<.01,'empowered shots hit +4 (three times)')}
 {const {r,p,e}=setup('Detective');p.actions.push({n:'ability'});run(r,1);G().p=p;ok(p.abil&&p.abil.fx==='wolf'&&Math.abs(T.stealOf(p)-.3)<1e-9&&T.wolfK(p,'dmg')===2.5&&T.wolfK(p,'haste')===2.5,'Detective: Wolf Form with +3 attack, attack speed and life steal');
  const far=T.freeSpot(e.x+300,e.y,14);p.x=far.x;p.y=far.y;e.stunT=0;p.input.l=true;run(r,12);p.input.l=false;run(r,1);ok(Math.hypot(p.x-e.x,p.y-e.y)<120&&e.hp<e.maxHp&&e.stunT>0,'holding attack in Wolf Form pounces on the nearest enemy and stuns it');
  run(r,7*30+6);ok(p.abil,'Wolf Form still lasts after 7.7 seconds');run(r,12);ok(!p.abil,'and ends after 8')}
 /* Vanish was the Ranger's ability until 2026-12-16; trick arrows replaced it (checked with the other abilities) */}

/* ---------- Vigilante, Inventor and the enemy boost ---------- */
{const run=(r,k)=>{for(let i=0;i<k;i++){s.step(r,1/30);r.ev.length=0}};
 const setup=(ch,n=1)=>{const r=mk(),p=s.createRoom(r,ch,null,'Kit');T.enter(r);G().enemies=[];G().npcs=[];G().spawnT=G().villT=1e9;G().p=p;p.inv=1e9;p.s.crit=0;const es=[...Array(n)].map((_,i)=>{const e=T.spawnMob(0,{x:p.x+70+i*30,y:p.y+(i%2?20:-20)},false);e.hp=e.maxHp=1e7;e.sp=0;e.stunT=60;e.dodge=0;return e});p.input.ax=p.x+200;p.input.ay=p.y-22;return{r,p,es}};
 {const {p}=setup('Vigilante');ok([1,2,3].map(t=>T.tierMul(p,t)).join()==='2,4,7'&&T.sigHit(p,T.weaponOf('Vigilante'))===1.5,'Vigilante: hook hits +1; quick attack ×2, ×4, ×7')}
 {const {r,p}=setup('Vigilante');const e=T.spawnMob(0,{x:p.x+20,y:p.y-40},false);e.hp=e.maxHp=1e7;e.sp=0;e.stunT=60;e.dodge=0;run(r,1);G().p=p;p.face=0;p.cd.slash=0;T.doAttack();ok(e.hp<e.maxHp,'Vigilante: the hook sweep is wide enough to catch an enemy off to the side')}
 {const {r,p}=setup('Vigilante');for(let i=0;i<70;i++){p.input.l=i%2===0;run(r,1)}G().p=p;ok(T.streakHaste(p)===2,'Vigilante: Rapid fire after 2 seconds of steady attacks')}
 {const reach=t=>{const {r,p}=setup('Vigilante');run(r,1);G().p=p;p.face=0;const e=T.spawnMob(0,{x:p.x+150,y:p.y},false);e.hp=e.maxHp=1e7;e.dodge=0;T.vigSweep(p,t,1);return e.hp<e.maxHp};ok(!reach(1)&&reach(3),'Vigilante: the red sweep reaches much farther than blue')}
 {const {r,p,es}=setup('Vigilante',3);es.forEach(e=>e.stunT=0);p.actions.push({n:'ability'});run(r,1);G().p=p;const tied=es.filter(e=>e.tiedT>5).length;ok(tied===1&&T.lassoHaste(p)===2.5,'Lasso ties up the nearest enemy and gives +3 attack speed');
  p.input.ax=es[1].x;p.input.ay=es[1].y-22;p.input.l=true;run(r,12);p.input.l=false;run(r,1);ok(es.every(e=>e.tiedT>0),'holding attack ropes every enemy in the area')}
 {const {r,p,es}=setup('Inventor');run(r,1);G().p=p;p.face=0;p.input.ax=es[0].x;p.input.ay=es[0].y-22;run(r,1);G().p=p;G().shots=[];p.cd.slash=0;T.doAttack();ok(G().shots.length&&G().shots.every(x=>x.slowS>0&&!x.kb),'Inventor: ray gun shots slow instead of pushing');
  ok([1,2,3].map(t=>T.tierMul(p,t)).join()==='2,4,5','Inventor: quick attack ×2, ×4, ×5')}
 {const {r,p,es}=setup('Inventor',3);run(r,1);G().p=p;p.face=0;es.forEach((e,i)=>{e.x=p.x+100+i*120;e.y=p.y});T.rayBeam(p,1);ok(es.every(e=>e.hp<e.maxHp&&e.slowT>3),'Inventor: the red ray beam hits and slows every enemy in a line')}
 {const {r,p,es}=setup('Inventor');const n0=T.partySize();p.actions.push({n:'ability'});run(r,1);const c=G().players.find(q=>q.summon);G().p=p;
  ok(c&&c.char==='Cyborg'&&c.owner===(p.id||1)&&T.partySize()===n0,'Cyborg Ally: a Cyborg joins (without making enemies tougher)');
  ok(c&&c.s.dmg>=p.s.dmg*1.5-1e-6&&c.s.maxHp>=p.s.maxHp*1.5-1e-6,'the Cyborg has +1 on the Inventor\'s stats');
  es[0].stunT=0;es[0].x=p.x+60;run(r,90);ok(es[0].hp<es[0].maxHp,'the Cyborg fights beside the Inventor');run(r,9*30);ok(!G().players.some(q=>q.summon),'the Cyborg leaves after 10 seconds')}
 ok(T.ENEMY_BOOST.hp===1.25&&T.ENEMY_BOOST.dmg===1.25&&T.ENEMY_BOOST.count===1.25&&T.ENEMY_BOOST.spawn===1.25,'enemies are 25% stronger, 25% more and arrive 25% faster');
}

/* ---------- The Sage (owner spec 2026-11-30) ---------- */
{const run=(r,k)=>{for(let i=0;i<k;i++){s.step(r,1/30);r.ev.length=0}};
// The Gunslinger (replaced the Shadow, 2026-12-01): shotgun combo ×2, ×2, ×3 on a held attack, no charge; Dual Guns 8 s
{const setup=()=>{const r=mk(),p=s.createRoom(r,'Gunslinger',null,'Slinger');T.enter(r);G().enemies=[];G().npcs=[];G().spawnT=G().villT=1e9;G().p=p;p.inv=1e9;p.s.crit=0;p.input.ax=p.x+300;p.input.ay=p.y-24;return{r,p}};
  const run=(r,k)=>{for(let i=0;i<k;i++){s.step(r,1/30);r.ev.length=0}},S=T.SLINGER;
  {const {r,p}=setup();ok(T.weaponOf('Gunslinger')==='shotgun'&&T.ROSTER.hero.Gunslinger==='shooter'&&!T.ROSTER.hero['Hero Shadow'],'the Gunslinger replaces the Shadow as a shooter with a sawed-off shotgun');
    run(r,1);G().p=p;const per=[];for(let i=0;i<4;i++){G().shots=[];p.cd.slash=0;T.doAttack();const sh=G().shots.filter(x=>x.from==='p');per.push(sh.length?sh.reduce((a,x)=>a+x.dmg,0):0);if(i===0)ok(sh.length===S.pellets&&sh.every(x=>x.fx==='pellet'),'each blast is '+S.pellets+' shotgun pellets')}
    ok(Math.abs(per[1]/per[0]-1)<1e-9&&Math.abs(per[2]/per[0]-1.5)<1e-9&&Math.abs(per[3]/per[0]-1)<1e-9,'the combo hits ×2, ×2, ×3, then starts again ('+per.map(v=>v.toFixed(1)).join(', ')+')');
    G().p=p;p.cd.slash=0;p.gsT=G().t-S.reset-.1;p.gsI=2;G().shots=[];T.doAttack();ok(p.gsI===1,'a pause starts the combo again')}
  {const {r,p}=setup();run(r,1);G().p=p;G().shots=[];p.input.l=true;let most=0,n=0,last=p.gsT;for(let i=0;i<45;i++){s.step(r,1/30);r.ev.length=0;most=Math.max(most,p.chg||0);if(p.gsT!==last){n++;last=p.gsT}}p.input.l=false;
    ok(n>=3&&most===0,'holding attack keeps firing the combo and never charges ('+n+' blasts in 1.5 s)')}
  {const {r,p}=setup();run(r,1);G().p=p;const v0=T.sigSpeed(p);p.actions.push({n:'ability'});run(r,1);G().p=p;
    ok(T.dualOn(p)&&p.abil.t>7&&Math.abs(T.sigSpeed(p)/v0-T.plus(S.speed))<1e-9,'Dual Guns lasts 8 s and gives +3 speed');
    G().shots=[];p.cd.slash=0;T.doAttack();const sh=G().shots.filter(x=>x.from==='p'),ang=sh.map(x=>Math.atan2(x.vy,x.vx)),s1=p.spin;
    const opp=ang.some(a=>ang.some(b=>Math.abs(Math.abs(Math.atan2(Math.sin(a-b),Math.cos(a-b)))-Math.PI)<.3));ok(sh.length===S.pellets*2&&opp,'in Dual Guns both guns fire at once, back to back');
    G().shots=[];p.cd.slash=0;T.doAttack();ok(Math.abs(p.spin-s1-S.spin)<1e-9,'and each blast turns round him, so the shots circle all the way');
    G().shots=[];p.actions.push({n:'ability'});let ring=0;for(let i=0;i<40&&T.dualOn(p);i++){s.step(r,1/30);r.ev.length=0;ring=G().shots.filter(x=>x.from==='p'&&x.kb===260).length}ok(!T.dualOn(p)&&ring>=S.storm.n-2,'Bullet Storm (the finisher) rings him with shots and ends Dual Guns')}
  {const fs=require('fs'),os=require('os'),path=require('path'),{Profiles}=require('./profiles'),dir=fs.mkdtempSync(path.join(os.tmpdir(),'dayrim-ren-')),P=new Profiles(dir);
    P.saveSync('tok',{chars:{'Hero Shadow':{lvl:7}}});const o=P.load('tok');ok(o.chars.Gunslinger&&o.chars.Gunslinger.lvl===7&&!o.chars['Hero Shadow'],'an online Shadow save loads as the Gunslinger');fs.rmSync(dir,{recursive:true,force:true})}}
 const setup=(ch='Sage',n=1)=>{const r=mk(),p=s.createRoom(r,ch,null,'Sage');T.enter(r);G().enemies=[];G().npcs=[];G().spawnT=G().villT=1e9;G().p=p;p.inv=1e9;p.s.crit=0;p.mana=p.s.maxMana=1e6;const es=[...Array(n)].map((_,i)=>{const e=T.spawnMob(0,{x:p.x+70+i*30,y:p.y+(i%2?20:-20)},false);e.hp=e.maxHp=1e7;e.sp=0;e.stunT=60;e.dodge=0;return e});p.input.ax=p.x+200;p.input.ay=p.y-22;return {r,p,es}};
 const S=T.SAGE;
 {const {p}=setup();ok(T.sigHit(p,T.weaponOf('Sage'))===1.5,'Sage: spells hit +1');ok([1,2,3].map(t=>T.tierMul(p,t)).join()==='3,4,6','Sage: quick attack blue +3, green +4, red +6')}
 {const {r,p}=setup();run(r,1);G().p=p;p.cd.slash=0;G().shots=[];T.doAttack();const sh=G().shots.filter(x=>x.from==='p');ok(sh.length&&sh.every(x=>x.col==='255,255,255'),'Sage: basic spells are white');ok(sh.every(x=>x.kb===S.kb),'Sage: basic spells push back')}
 {const {r,p}=setup();for(let i=0;i<110;i++){p.input.l=i%2===0;run(r,1)}G().p=p;ok(T.streakHaste(p)===2,'Sage: after 2 seconds of steady casting, attack speed goes +2');
  p.cd.slash=0;G().shots=[];T.doAttack();ok(G().shots.some(x=>x.from==='p'&&x.kb===S.kb*2),'Sage: Rapid fire also gives +2 push back')}
 {const {p:q}=setup('Druid');G().p=q;ok(!T.streakUser(q),'other casters do not get Rapid fire')}
 for(const [t,col] of [[1,'blue'],[2,'green'],[3,'red']]){const {r,p}=setup();run(r,1);G().p=p;p.face=0;T.releaseCharge(p,1,t);ok(p.beam&&p.beam.col===S.col[t],'Sage: the '+col+' charge fires a '+col+' beam')}
 {const {r,p,es}=setup('Sage',3);run(r,1);G().p=p;p.face=Math.PI;es[2].x=p.x+600;es[2].y=p.y;es.forEach(e=>e.slowT=0);T.releaseCharge(p,1,3);ok(es[0].slowT>=S.slow.t-.01&&es[1].slowT>=S.slow.t-.01&&!(es[2].slowT>0),'Sage: red slows every enemy near the Sage (and only near)')}
 {const {r,p,es}=setup('Sage',3);run(r,1);G().p=p;es.forEach(e=>e.slowT=0);T.releaseCharge(p,1,2);ok(es.every(e=>!(e.slowT>0)),'Sage: green does not slow')}
 {const {r,p,es}=setup('Sage',2);ok(T.abilityOf(p).fx==='raise'&&T.abilityOf(p).dur===15,'Sage: the ability is Raise Dead, 15 seconds');
  es[0].hp=1;es[0].x=p.x+60;G().p=p;T.hitEnemy(es[0],10,0,0);run(r,1);
  p.actions.push({n:'ability'});run(r,1);G().p=p;ok(p.abil&&p.abil.fx==='raise'&&(p.risen||[]).length===1,'Raise Dead raises an enemy that fell nearby just before');
  es[1].stunT=0;es[1].x=p.x+150;es[1].y=p.y;const hp=es[1].hp;run(r,60);ok(es[1].hp<hp,'the raised minion fights the remaining enemies');
  const e2=T.spawnMob(0,{x:p.x-60,y:p.y},false);e2.hp=1;e2.dodge=0;G().p=p;T.hitEnemy(e2,10,0,0);ok(p.risen.length===2,'enemies that die near the Sage while it lasts rise at once');
  run(r,7*30);ok(p.abil&&p.risen,'the raised minions still stand 10 seconds in');run(r,7*30);ok(!p.abil&&!p.risen,'the raised minions crumble when Raise Dead ends after 15 seconds')}
 {const {r,p}=setup();p.actions.push({n:'ability'});run(r,1);G().p=p;for(let i=0;i<S.raise.max+3;i++){const e=T.spawnMob(0,{x:p.x+40,y:p.y+((i%3)-1)*30},false);e.hp=1;e.dodge=0;G().p=p;T.hitEnemy(e,10,0,0)}ok(p.risen.length===S.raise.max,'at most '+S.raise.max+' raised minions at once')}
 {const {r,p}=setup();p.actions.push({n:'ability'});run(r,1);G().p=p;const b=T.spawnMob(0,{x:p.x+40,y:p.y},false);b.vill=true;b.hp=1;b.dodge=0;T.hitEnemy(b,10,0,0);ok(!(p.risen||[]).length,'villains do not rise')}
 {const {r,p}=setup();p.actions.push({n:'ability'});run(r,1);G().p=p;const e=T.spawnMob(0,{x:p.x+40,y:p.y},false);e.hp=1;e.dodge=0;T.hitEnemy(e,10,0,0);p.input.l=true;run(r,2);G().p=p;ok(p.abil&&p.abil.fx==='raise','attacking while the dead are raised does not end it');p.input.l=false;
  p.actions.push({n:'ability'});run(r,45);ok(!p.abil&&!p.risen,'C again fires Last Rites, which ends it')}
 {const sync=require('./sync'),{r,p}=setup();const q=s.addPlayer(r,'Guardian',null,'Watcher');q.x=p.x+40;q.y=p.y;p.actions.push({n:'ability'});run(r,1);G().p=p;const e=T.spawnMob(0,{x:p.x+40,y:p.y},false);e.hp=1;e.dodge=0;T.hitEnemy(e,10,0,0);
  const snap=sync.snapshot(r,q,sync.newClient(),1),row=(snap.p&&snap.p[0]||[]).find(o=>o.id===p.id);ok(row&&typeof row.risen==='string'&&JSON.parse(row.risen).length===1,'online, other players are sent the raised minions')}
}
/* ---------- Teleport to a teammate ---------- */
{const r=mk(),a=s.createRoom(r,'Detective',null,'TA'),b=s.addPlayer(r,'Guardian',null,'TB'),c=s.addPlayer(r,'Ranger',null,'TC'),d=s.addPlayer(r,'Druid',null,'TD');T.enter(r);G().enemies=[];G().spawnT=G().villT=1e9;const run=k=>{for(let i=0;i<k;i++){s.step(r,1/30);r.ev.length=0}};
 const far=o=>{const p=T.freeSpot(G().safe.x+700,G().safe.y+300,13);o.x=p.x;o.y=p.y};a.x=G().safe.x;a.y=G().safe.y;far(c);
 a.actions.push({n:'tp',v:c.id});run(1);ok(Math.hypot(a.x-c.x,a.y-c.y)<120&&a.tpT>T.TELEPORT_CD-1,'Teleport puts you next to the teammate you picked');
 const x=a.x,y=a.y;b.x=G().safe.x;b.y=G().safe.y;a.actions.push({n:'tp',v:b.id});run(1);ok(a.x===x&&a.y===y,'only one teleport per minute, whoever you pick');
 a.tpT=0;d.deadT=10;a.actions.push({n:'tp',v:d.id});run(1);ok(a.x===x&&a.y===y,'you cannot teleport to a downed teammate');
 a.actions.push({n:'tp',v:'x'});a.actions.push({n:'tp',v:-5});a.actions.push({n:'tp',v:a.id});run(1);ok(a.x===x&&a.y===y&&!(a.tpT>0),'bad or self targets are ignored');
 a.actions.push({n:'tp',v:b.id});run(1);ok(Math.hypot(a.x-b.x,a.y-b.y)<120,'after the cooldown you can teleport to another teammate')}

/* ---------- AI teammates (single player) ---------- */
{const r=mk(),p=s.createRoom(r,'Detective',{lvl:6},'Solo');T.enter(r);G().mp=false;G().enemies=[];G().spawnT=G().villT=1e9;p.lvl=6;G().p=p;T.recalc&&0;
 const run=k=>{for(let i=0;i<k;i++){s.step(r,1/30);r.ev.length=0}};T.addCompanions(3);const ai=G().players.filter(q=>q.ai);
 ok(ai.length===3&&new Set(ai.map(q=>q.char)).size===3&&ai.every(q=>q.char!==p.char&&s.factionOf(q.char)==='hero'),'three AI teammates join, different heroes from your side');
 ok(ai.every(q=>q.lvl===p.lvl-1),'AI teammates play one level below you');
 {const q=ai[0],was=G().p;G().p=q;T.recalc();const s1=Object.assign({},q.s);q.ai=0;T.recalc();const s0=Object.assign({},q.s);q.ai=1;T.recalc();G().p=was;
  ok(Math.abs(s1.dmg/s0.dmg-.85)<1e-6&&Math.abs(s1.maxHp/s0.maxHp-.85)<1e-6&&s1.speed<s0.speed&&s1.cdMul>s0.cdMul,'AI teammates have 15% less damage and life, less speed and slower attacks')}
 {const w=T.AI_MATE.weight,d3=T.partyScale();ok(T.partySize()===4&&Math.abs(T.partyWeight()-(1+3*w))<1e-9,'three AI teammates count as a small part of a player each when enemies scale');
  ok(d3.difficulty>1&&d3.difficulty<2&&d3.minion>1&&d3.minion<1.6&&d3.count<1.3&&d3.quota<1.4,'three AI teammates make enemies tougher than alone, but less than one real player does');
  let was=1,up=true;for(const n of [0,1,2,3]){T.addCompanions(n);const d=T.partyScale().difficulty;if(n?d<=was:d!==1)up=false;was=d}ok(up,'each AI teammate adds a little: none is exactly the solo scale');
  const boss=T.spawnMob(0,{x:p.x+400,y:p.y},false);T.addCompanions(0);const hp=boss.maxHp;T.addCompanions(3);ok(Math.abs(boss.maxHp/hp-T.partyScale().minion)<1e-6,'enemies already there are rescaled when AI teammates join');boss.dead=true;ai.length=0;ai.push(...G().players.filter(q=>q.ai))}
 ok(T.soloPlay()&&T.humanSize()===1,'puzzles that need real teammates keep their solo rules');
 for(const q of ai){const o=T.freeSpot(p.x+450,p.y,13);q.x=o.x;q.y=o.y}p.input.x=0;run(360);ok(ai.every(q=>Math.hypot(q.x-p.x,q.y-p.y)<400),'AI teammates come back to you');
 const e=T.spawnMob(0,{x:p.x+150,y:p.y},false);e.hp=e.maxHp=1e6;e.sp=0;e.stunT=60;p.inv=1e9;run(150);ok(e.hp<e.maxHp||ai.some(q=>q.abil&&q.abil.fx==='possess')/* a Phantom among them may have flown into it */,'AI teammates fight the enemy near you');
 const q=ai[1];{const o=T.freeSpot(G().safe.x+700,G().safe.y+300,13);q.x=o.x;q.y=o.y}/* out of the castle, whose tower is safe */G().p=q;q.inv=0;q.hp=1;T.hurtPlayer(999);ok(G().mode==='play'&&q.deadT>0,'a fallen AI teammate goes down; your run goes on');
 {const x=q.x,y=q.y,hope=G().hope,spent=G().hopeSpent;q.hp=0;T.hurtPlayer(999);ok(Math.abs(q.deadT-T.AI_MATE.up)<.5,'hits on a fallen AI teammate do not change how long it stays down');G().enemies=[];G().p=p;run(Math.ceil((T.AI_MATE.up+.3)*30));
  ok(!(q.deadT>0)&&!(q.respawnT>0)&&q.hp>0&&Math.hypot(q.x-x,q.y-y)<300,'it gets back up by itself where it fell');ok(G().hope===hope&&G().hopeSpent===spent,'and never spends Hope')}
 G().p=p;T.addCompanions(0);ok(G().players.length===1&&T.partySize()===1,'choosing none removes them')}

/* ---------- Bigger stages ---------- */
{const r=mk(),p=s.createRoom(r,'Detective',null,'V');T.enter(r);const g=G(),w=g.w,MWv=T.MW,MHv=T.MH,N=MWv*MHv,tile=(x,y)=>Math.floor(y/40)*MWv+Math.floor(x/40);
 ok(MWv===156&&MHv===110&&w.map.length===N&&T.STORY_MW===78&&T.STORY_MH===55,'stages are 156×110 tiles; story chapters keep 78×55');
 const reach=(from,okTile)=>{const seen=new Uint8Array(N),q=[from];seen[from]=1;for(let h=0;h<q.length;h++){const c=q[h];for(const n of[c-1,c+1,c-MWv,c+MWv])if(n>=0&&n<N&&!seen[n]&&okTile(n)){seen[n]=1;q.push(n)}}return seen};
 ok(reach(tile(g.safe.x,g.safe.y),n=>!w.map[n])[tile(g.gate.x,g.gate.y)]===1,'the gate can be walked to from the haven');
 ok(w.ground.filter(x=>x===3).length>150&&w.props.filter(o=>o.t==='tree').length>500,'big stages have plenty of water and woods');
 ok(g.vehicles===undefined&&!w.track&&!w.vspots&&!w.ground.includes(9)&&!('drive' in (s.test.ACTIONS||{})),'no vehicles, race track or driving remain')}

/* ---------- Late stages: boss scaling, dodging, escaping and the Shade ---------- */
{const r=mk(),p=s.createRoom(r,'Detective',null,'L');T.enter(r);const g=G(),st=(k=1)=>{for(let i=0;i<k;i++){s.step(r,1/30);r.ev.length=0}};
 const go=n=>{p.maxStage=10;p.x=g.safe.x;p.y=g.safe.y;p.nearSafe=true;s.hostAction(r,p,'travel',String(n));T.enter(r);G().enemies=[];G().spawnT=1e9;return G()};
 const bossAt=n=>{const G2=go(n);G2.boss=null;T.summonBoss();const b=G2.boss;b.act='walk';b.actT=99;b.cd=99;return{G2,b}};
 {const {b}=bossAt(4);ok(Math.abs(b.maxHp-T.bossHp(4)*T.ENEMY_BOOST.hp)<1&&!b.mult,'stage 4 bosses have no late-stage multiplier (only the general 25% boost)')}
 for(const [n,m] of [[5,2],[7,3],[9,4],[10,10]]){const {b}=bossAt(n);ok(Math.abs(b.maxHp/T.bossHp(n)/T.ENEMY_BOOST.hp-m)<1e-6,'stage '+n+' boss has '+m+'× life')}
 {const {G2,b}=bossAt(8),keep=T.DODGE.boss;T.DODGE.boss=()=>1;b.dodgeCd=0;b.dodgeUntil=0;const hp=b.hp;G2.p=p;T.hitEnemy(b,50,0,90);ok(b.hp===hp&&b.dodgeUntil>G2.t,'a late boss can dodge a plain hit');
  b.dodgeUntil=0;b.dodgeCd=0;const hp2=b.hp;T.hitEnemy(b,50,0,90,true);ok(b.hp<hp2,'charged hits, beams and abilities are never dodged');T.DODGE.boss=keep}
 {go(4);ok(T.dodgeChance({mob:'weak'})===0&&T.dodgeChance({kind:'boss'})===0,'nothing dodges on stages 1 to 4');go(6);ok(T.dodgeChance({mob:'weak'})>0&&T.dodgeChance({kind:'boss'})>T.dodgeChance({mob:'weak'}),'from stage 5 minions dodge, bosses more often')}
 {const {G2,b}=bossAt(6);b.escT0=G2.t;b.escHp=b.maxHp;b.hp=b.maxHp*.8;b.escCd=0;b.act='walk';const x=b.x,y=b.y;T.escapeCheck(b);ok(Math.hypot(b.x-x,b.y-y)>=100&&b.escCd>G2.t,'a late boss escapes after a burst of damage')}
 {const G2=go(1);G2.boss=null;G2.gate.open=true;p.x=G2.gate.x;p.y=G2.gate.y;st(2);ok(!!G2.boss&&!G2.enemies.some(e=>e.shade),'stage 1 goes straight to the boss')}
 {const G2=go(4);G2.boss=null;G2.gate.open=true;p.x=G2.gate.x;p.y=G2.gate.y;st(2);ok(!!G2.boss&&!G2.enemies.some(e=>e.shade),'the Shade waits until stage 5');
  G2.stage=5;G2.boss=null;G2.shadeUp=false;G2.shadeDone=false;st(2);const sh=G2.enemies.filter(e=>e.shade);
  ok(sh.length===1&&!G2.boss&&sh[0].name===p.char&&sh[0].title==='Shade of '+T.label(p.char),'from stage 5 your shade appears at the gate first');
  ok(Math.abs(sh[0].sp-2*p.s.speed)<1e-6&&sh[0].lvl===p.lvl+2,'the shade is twice as fast and matches your level');
  p.x=G2.gate.x;p.y=G2.gate.y;st(10);ok(!G2.boss,'no boss while the shade lives');
  T.restartCheckpoint();ok(!G2.shadeUp&&!G2.enemies.some(e=>e.shade),'a wipe clears the shade');p.x=G2.gate.x;p.y=G2.gate.y;G2.gate.open=true;st(2);const sh2=G2.enemies.find(e=>e.shade);ok(!!sh2,'it waits at the gate again');
  ok(sh2.lives===3,'the shade has three lives');G2.p=p;sh2.dodgeUntil=0;T.killEnemy(sh2);ok(!sh2.dead&&sh2.lives===2&&sh2.hp===sh2.maxHp,'it rises again at full life after its first fall');
  sh2.dodgeUntil=0;T.killEnemy(sh2);ok(sh2.lives===1&&!sh2.dead,'and again after its second');
  sh2.dodgeUntil=0;sh2.dodgeCd=G2.t+99;const crit=p.s.crit;p.s.crit=0;const before=sh2.hp;T.hitEnemy(sh2,1000,0,90,true);const lost=before-sh2.hp;p.s.crit=crit;
  ok(lost>0&&lost<=1000*T.SHADE.lastTake*1.2,'on its last life it takes much less damage ('+Math.round(lost)+' of 1000)');
  ok(T.dodgeChance(sh2)===T.SHADE.lastDodge,'and dodges far more often');
  sh2.hp=sh2.maxHp*.5;sh2.lastHit=G2.t-10;const h0=sh2.hp;st(30);ok(sh2.hp>h0||sh2.dead,'and heals when it is left alone');
  sh2.hp=1;sh2.dodgeUntil=0;T.killEnemy(sh2);st(1);p.x=G2.gate.x;p.y=G2.gate.y;st(2);ok(G2.shadeDone&&!!G2.boss,'only beating its last life lets the boss come')}
 {const G2=go(10);G2.boss=null;G2.gate.open=true;p.x=G2.gate.x;p.y=G2.gate.y;st(2);const sh=G2.enemies.find(e=>e.shade);const five=2,ten=4;
  ok(!!sh&&Math.abs(sh.sp-Math.min(T.SHADE.maxSpeed,ten)*p.s.speed)<1e-6,'on stage 10 the shade is faster still (capped)');
  ok(Math.abs(sh.dmg/(T.mobHit(10,p.lvl)*sh.a.dmg*1.3)-ten)<1e-6,'on stage 10 the shade hits four times as hard as its base')}
 }

/* ---------- Side quests ---------- */
{const r=mk(),p=s.createRoom(r,'Detective',null,'Q');T.enter(r);const st=(k=1)=>{for(let i=0;i<k;i++){p.inv=9;p.hp=p.s.maxHp;s.step(r,1/30);r.ev.length=0}};
 const go=n=>{p.maxStage=10;const g=G();p.x=g.safe.x;p.y=g.safe.y;p.nearSafe=true;if(g.stage!==n)s.hostAction(r,p,'travel',String(n));T.enter(r);G().enemies=[];G().spawnT=1e9;return G()};
 const SQ=T.SIDE_QUESTS,all=Object.values(SQ).flat();
 ok(Object.keys(SQ).length===10&&Object.values(SQ).every(l=>l.length===3)&&new Set(all.map(q=>q.id)).size===30,'every stage has three side quests of its own (30 in all)');
 ok(all.every(q=>q.giver&&q.title&&q.story.length>=2&&q.gold>0)&&Object.keys(T.STAGE_GOAL).length===10,'each quest has a giver, a story and a reward; each stage has a goal');
 {let good=true;for(let n=1;n<=10;n++){const g=go(n);const ids=SQ[n].map(q=>q.id);if(!(g.side.length>=2&&g.side.length<=3&&g.side.every(q=>ids.includes(q.id)&&q.st===0)&&g.props.filter(o=>o.kind==='sq_giver').length===g.side.length))good=false}ok(good,'each stage offers two or three of its own quests, each with its own giver')}
 {const g=go(4);const gv=g.props.filter(o=>o.kind==='sq_giver');ok(gv.every(o=>Math.hypot(o.x-g.safe.x,o.y-g.safe.y)>400)&&gv.every((o,i)=>gv.every((q,j)=>i===j||Math.hypot(o.x-q.x,o.y-q.y)>200)),'givers are scattered over the map, not gathered at the haven')}
 ok(new Set(Object.values(T.SIDE_QUESTS).flat().map(q=>q.art)).size===30,'every quest giver looks different')
 const finish={
  gather:(g,q)=>{for(const o of g.props.filter(o=>o.q===q.id&&o.kind==='sq_item')){p.x=o.x;p.y=o.y;st()}},
  cleanse:(g,q)=>{for(const o of g.props.filter(o=>o.q===q.id&&o.kind==='sq_totem')){p.x=o.x;p.y=o.y;st(90)}},
  rescue:(g,q)=>{const o=g.props.find(o=>o.q===q.id&&o.kind==='sq_lost');p.x=o.x+20;p.y=o.y;st(2);ok(!!o.by,'the lost one follows you once found');o.x=g.safe.x;o.y=g.safe.y;p.x=g.safe.x+30;p.y=g.safe.y;st(2)},
  deliver:(g,q)=>{const o=g.props.find(o=>o.q===q.id&&o.kind==='sq_parcel'),to=g.props.find(o=>o.q===q.id&&o.kind==='sq_drop');p.x=o.x;p.y=o.y;st(2);p.x=to.x;p.y=to.y;st(2)},
  hold:(g,q)=>{q.need=2;const o=g.props.find(o=>o.q===q.id&&o.kind==='sq_shrine');p.x=o.x;p.y=o.y;for(let i=0;i<80;i++){g.enemies=[];p.x=o.x;p.y=o.y;st()}},
  bounty:(g,q)=>{const e=g.enemies.find(e=>e.sq===q.id);ok(!!e&&e.title===T.sideDef(q.id).item,'a bounty target carries its name');e.dead=true;st(2)}};
 for(const kind of ['gather','cleanse','rescue','deliver','hold','bounty']){const d=all.find(q=>q.kind===kind),n=+Object.keys(SQ).find(k=>SQ[k].includes(d));const g=go(n);
  g.side=[{id:d.id,kind,st:0,have:0,need:d.n||1,t:0}];g.props=g.props.filter(o=>o.kind!=='sq_giver');const gold=p.gold,xp=p.xp+p.lvl*1e6;
  p.actions.push({n:'quest',v:d.id});st();const q=g.side[0];ok(q.st===1,kind+': accepting starts the quest');finish[kind](g,q);
  ok(q.st===2&&p.gold>gold&&(p.xp+p.lvl*1e6)>xp,kind+': finishing pays gold and experience')}
 {const d=all.find(q=>q.kind==='rescue'),n=+Object.keys(SQ).find(k=>SQ[k].includes(d));const g=go(n);g.side=[{id:d.id,kind:'rescue',st:0,have:0,need:1,t:0}];g.props=g.props.filter(o=>o.kind!=='sq_giver');
  p.actions.push({n:'quest',v:d.id});st();const o=g.props.find(o=>o.q===d.id&&o.kind==='sq_lost');p.x=o.x+900;p.y=o.y;const x0=o.x,y0=o.y;let far=0,moved=0,px=o.x,py=o.y;
  for(let i=0;i<30*14;i++){st();far=Math.max(far,Math.hypot(o.x-x0,o.y-y0));moved+=Math.hypot(o.x-px,o.y-py);px=o.x;py=o.y}
  ok(!o.by&&moved>20&&far<=T.LOST_WANDER.r*2+1,'the lost wander near where they were lost while nobody has found them ('+Math.round(moved)+' walked, never more than '+Math.round(far)+' from home)')}
 {const g=go(2);const q=g.side[0],before=JSON.stringify(g.side);p.actions.push({n:'quest',v:'nope'});p.actions.push({n:'quest',v:{x:1}});p.actions.push({n:'quest',v:'x'.repeat(5000)});st();ok(JSON.stringify(g.side)===before,'the quest action ignores unknown or malformed ids')}
 {const g=go(3);g.side.forEach(q=>{q.st=1});g.killsStage=1e6;st(3);g.gate.open=false;T.openGate();ok(g.gate.open,'unfinished side quests never keep the gate shut')}
}

/* ---------- Boss final attacks (Z-144): every beat, solo and party answers, blocking, worn out, AI and online ---------- */
{T.FINAL.on=true;const sync=require('./sync'),F=T.FINAL,TAU=Math.PI*2,lost=q=>1-q.hp/q.s.maxHp,near=(a,v,t=.03)=>Math.abs(a-v)<=t,pc=v=>Math.round(v*100)+'%';
 let rid=0;
 const go=(n,chars=['Detective'])=>{const tag='FA'+n+'-'+(rid++),rr=mk(),list=[s.createRoom(rr,chars[0],null,tag)];for(let i=1;i<chars.length;i++)list.push(s.addPlayer(rr,chars[i],null,tag+'-'+i));T.enter(rr);const p=list[0];p.maxStage=10;p.nearSafe=true;s.hostAction(rr,p,'travel',String(n));T.enter(rr);
   const W=T.G.w;for(let y=2;y<MH_-2;y++)for(let x=2;x<MW_-2;x++){const k=y*MW_+x;W.map[k]=0;W.ground[k]=0;W.thicket[k]=0}T.G.tws=[];/* nor the castle's tower, where nobody is hurt */T.G.enemies=[];T.G.loot=[];T.G.spawnT=1e9;T.G.villT=1e9;// no loot: an Iron Skin Tonic picked up on the way takes a quarter off a hit
   for(const q of list){q.lvl=T.recLevel(n);T.G.p=q;T.recalc(q);q.hp=q.s.maxHp;q.inv=0;q.x=1400+list.indexOf(q)*40;q.y=1000;q.input.ax=q.x;q.input.ay=q.y+100}
   T.G.gate.open=true;T.G.gate.x=1400;T.G.gate.y=800;T.G.p=p;T.summonBoss();const b=T.G.boss;b.act='walk';b.actT=99;b.cd=99;b.hp=b.maxHp*.2;b.phase=(T.BOSS_PHASES[n]||[]).length;b.cyberShield=0;
   /* the bands waiting on Stage 1's hills stand close to this spot: they are out of these fights */T.G.hillDone={w:T.G.w,s:new Set((T.G.w.hills||[]).flatMap((h,i)=>h.sites.map((_,j)=>i*8+j)))};T.G.enemies=T.G.enemies.filter(e=>e.kind==='boss');const step=(k=1)=>{for(let i=0;i<k;i++){s.step(rr,1/30);rr.ev.length=0;T.enter(rr)}};return{rr,p,list,b,step}};
 const until=(step,c,max=1200)=>{for(let i=0;i<max&&!c();i++)step();return c()};
 const beat=(b,i)=>()=>!!b.fin&&b.fin.b===i&&b.fin.ph===0,active=b=>()=>!!b.fin&&b.fin.ph===1;
 const at=(q,x,y)=>{q.x=x;q.y=y;q.inv=0},round=(b,a,r)=>({x:b.x+Math.cos(a)*r,y:b.y+Math.sin(a)*r}),full=list=>list.forEach(q=>{q.hp=q.s.maxHp;q.inv=0;q.rust=0;q.hushT=0;q.stunT=0});
 /* hold players where `pos` puts them until beat i strikes */
 const play=(step,b,i,pos)=>{for(let k=0;k<900&&beat(b,i)();k++){pos();step()}};
 /* a spot at least R from every point in pts, inside the arena and away from the boss */
 const clear=(b,pts,R)=>{for(let k=0;k<200;k++){const o=round(b,k*.7,140+(k%5)*50);if(pts.every(s=>Math.hypot(o.x-s[0],o.y-s[1])>R))return o}return round(b,0,300)};
 // The table
 const plan=F.plan,bosses=['Crystal Scurrier','Gloom Eye','Banshee Phantasm','Chitin Horror','Spore Brute','Flesh Amalgam','Rusted Ghoul','Cyber Dread','Void Weaver','Nameless King'];
 ok(bosses.every(n=>plan[n]&&plan[n].length>=2)&&Object.values(plan).every(pl=>pl.every(x=>x.k==='echo'||T.FIN[x.k])),'all 10 bosses have a final attack of several beats, each a known kind');
 const echoT=x=>x.k==='echo'?F.echo.wail.tel:x.tel,len=(pl,solo)=>pl.reduce((t,x)=>t+(solo&&x.solo&&x.k==='toll'?x.solo:echoT(x))+(x.act||0)+F.gap,0);
 ok(bosses.every(n=>len(plan[n])>=5&&len(plan[n])<=20),'after its scene, each runs its beats over 5 to 20 seconds in a party: '+bosses.map(n=>len(plan[n]).toFixed(1)).join(', ')+' s');
 ok(len(plan['Nameless King'],true)>20,'alone, Final Toll gives 18 seconds instead of 12, as designed ('+len(plan['Nameless King'],true).toFixed(1)+' s)');
 ok(F.gap>=.5,'beats are at least half a second apart, longer than the 0.4 s after a hit');
 const worst=pl=>pl.reduce((t,x)=>t+(x.k==='seed'?x.solo:x.k==='poison'?x.dps*x.act:x.k==='arms'?x.dmg+x.dps*x.act:(x.dmg||0)),0);
 ok(bosses.slice(0,4).every(n=>worst(plan[n])<1),'Stages 1 to 4: full life survives every beat: '+bosses.slice(0,4).map(n=>pc(worst(plan[n]))).join(', '));
 ok(bosses.slice(4).every(n=>worst(plan[n])>=1),'Stages 5 to 10: failing every beat downs you, even alone: '+bosses.slice(4).map(n=>pc(worst(plan[n]))).join(', '));
 // A share of life after armour, the same for anyone; guarding halves it; a dodge avoids it
 {const {p,list}=go(9,['Ranger','Detective']),q=list[1];full(list);p.s.armor=q.s.armor+90;ok(p.s.armor>q.s.armor,'a heavily armoured hero and a light one');T.finHurt(p,.2);T.finHurt(q,.2);ok(near(lost(p),.2,.005)&&near(lost(q),.2,.005),'a final attack takes the same share of life whatever your armour ('+pc(lost(p))+', '+pc(lost(q))+')');
  full(list);p.guard=true;q.inv=.3;T.finHurt(p,.2);T.finHurt(q,.2);p.guard=false;ok(near(lost(p),.1,.005)&&lost(q)===0,'guarding halves it and a dodge avoids it');
  full(list);q.inv=.3;T.finHurt(q,.1,true);ok(near(lost(q),.1,.005)&&q.inv===.3,'poison and drains still hurt while dodging, and leave the dodge as it was')}
 // 1. Crystal Scurrier, Shard Storm
 {const {p,list,b,step,rr}=go(1,['Detective','Ranger']),q=list[1];ok(b.act==='walk','the boss fights normally above a quarter of its life');const evs=[];rr.ev=evs;s.step(rr,1/30);const saw=evs.some(v=>v.e&&v.e[0]==='f'&&v.e[1].k==='bossult');rr.ev=[];T.enter(rr);
  ok(b.act==='final'&&b.finalDone&&b.fin&&b.fin.b===-1&&saw,'at a quarter of its life it starts its final attack with the full-screen scene');
  until(step,beat(b,0));ok(b.fin.k==='drop'&&b.fin.z.s.length===2,'Shard Storm: a crystal falls where each player stands');const [s0,s1]=b.fin.z.s;full(list);
  play(step,b,0,()=>{at(p,s0[0],s0[1]);at(q,s1[0]+160,s1[1])});ok(near(lost(p),.15)&&lost(q)===0,'staying under it costs 15% of your life, stepping away nothing ('+pc(lost(p))+')');
  ok(b.fin.cr&&b.fin.cr.length===3,'the fallen crystals stay as cover, with one more');
  until(step,beat(b,1));const sh=b.fin.z.sh,o=clear(b,sh,90);full(list);play(step,b,1,()=>{at(p,sh[0][0],sh[0][1]);at(q,o.x,o.y)});ok(lost(p)===0&&near(lost(q),.35),'the storm: behind a crystal is safe, open ground costs 35%');
  until(step,beat(b,2));const cr=b.fin.cr,o2=clear(b,cr,150);full(list);play(step,b,2,()=>{at(p,cr[0][0]+20,cr[0][1]);at(q,o2.x,o2.y)});ok(near(lost(p),.2)&&lost(q)===0,'then the crystals burst: 20% beside one, nothing away from them');
  until(step,()=>!b.fin);ok(b.act!=='final'&&b.wornT===F.worn,'surviving leaves it worn out for '+F.worn+' seconds');const x0=b.x,y0=b.y;at(p,b.x+60,b.y);at(q,b.x-60,b.y);full(list);step(30);ok(Math.hypot(b.x-x0,b.y-y0)<1&&!b.tel&&lost(p)===0&&lost(q)===0,'a worn-out boss neither moves nor attacks');
  const hits=k=>{let t=0;for(let i=0;i<k;i++){b.hp=b.maxHp*.2;b.buried=false;b.ghostT=0;b.staggerT=0;b.dodgeUntil=0;T.G.t+=1;T.G.p=p;const h=b.hp;T.hitEnemy(b,50,0,0);t+=h-b.hp}return t/k},crit=p.s.crit;p.s.crit=-1;const w1=hits(8);step(Math.ceil(F.worn*30)+2);ok(!(b.wornT>0),'and then recovers');const w0=hits(8);p.s.crit=crit;
  ok(w1/w0>1.35&&w1/w0<1.65,'while worn out it takes 50% more damage (×'+(w1/w0).toFixed(2)+')');
  b.hp=b.maxHp*.1;step(3);ok(b.act!=='final'&&!b.fin,'the final attack comes once per fight')}
 // 2. Gloom Eye, Abyssal Gaze
 {const {p,list,b,step}=go(2,['Detective','Ranger']),q=list[1];step();until(step,beat(b,0));ok(b.fin.k==='lines'&&b.fin.z.l.length===2,'Abyssal Gaze: a thin line aims at each player');
  const l=b.fin.z.l[1],a=Math.atan2(l[3]-l[1],l[2]-l[0]),px=p.x,py=p.y,qx=q.x-Math.sin(a)*90,qy=q.y+Math.cos(a)*90;full(list);play(step,b,0,()=>{at(p,px,py);at(q,qx,qy)});ok(near(lost(p),.3)&&lost(q)===0,'staying in your line costs 30%, stepping aside nothing');
  until(step,beat(b,1));full(list);p.input.ax=b.x;p.input.ay=b.y;q.input.ax=q.x*2-b.x;q.input.ay=q.y*2-b.y;play(step,b,1,()=>{at(p,px,py);at(q,qx,qy)});ok(p.stunT>0&&!(q.stunT>0)&&lost(p)===0,'the great eye stuns whoever faces it; looking away is safe');
  until(step,active(b));full(list);const t0=b.actT;until(step,()=>!active(b)());ok(near(lost(p),.45)&&near(lost(q),.45),'the beam turns a full circle and hits each player once: 45%')}
 {const {list,b,step}=go(2,['Detective','Ranger']),q=list[1];step();until(step,active(b));const T0=b.fin.T;let n=0;
  for(let k=0;k<3;k++){step();const a=T.finSweepA(b,b.fin);at(q,b.x+Math.cos(a+Math.PI)*70,b.y+Math.sin(a+Math.PI)*70);T.G.t+=.3;T.G.p=q;T.hitEnemy(b,5,a,0);n++}step();
  ok(b.fin&&b.fin.ph===2&&b.fin.eye>=3,'in a party, three hits on the eye on its back stop the beam early')}
 {const {p,b,step}=go(2);step();until(step,active(b));full([p]);for(let k=0;k<200&&active(b)();k++){p.inv=1;step()}ok(lost(p)===0,'alone, dodging through the beam avoids it')}
 // 3. Banshee Phantasm, Death Wail
 {const {p,b,step}=go(3);const bells=()=>T.G.props.filter(o=>o.kind==='bell'&&o.arena);bells().forEach(o=>{o.done=true});step();ok(b.act==='final'&&bells().every(o=>!o.done),'Death Wail: both bells are ready when it starts');
  until(step,beat(b,0));at(p,b.x,b.y+300);const d0=Math.hypot(p.x-b.x,p.y-b.y);step(10);ok(Math.hypot(p.x-b.x,p.y-b.y)<d0-5,'she pulls players closer while she draws breath');
  const g=b.fin.z.g;full([p]);play(step,b,0,()=>{const o=round(b,g,220);at(p,o.x,o.y)});ok(lost(p)===0,'a scream is a ring with one gap: standing in the gap is safe');
  until(step,beat(b,1));const g2=b.fin.z.g;ok(Math.abs(Math.atan2(Math.sin(g2-g),Math.cos(g2-g)))>1,'the next gap is somewhere new');full([p]);play(step,b,1,()=>{const o=round(b,g2+Math.PI,220);at(p,o.x,o.y)});
  ok(near(lost(p),.3)&&p.hushT>0&&T.abilityBlocked(p),'outside the gap it costs 30%, and you cannot use abilities for 4 seconds');p.hushT=0;
  until(step,beat(b,2));T.G.t+=1;T.bellStrike(bells()[0],p);ok(b.act==='final'&&b.fin.z.off&&b.fin.ph===2&&!(b.staggerT>0),'a bell rung during a scream breaks that scream only');
  until(step,()=>!b.fin);ok(b.wornT>0,'and she is worn out after the last one');for(let i=0;i<200;i++){b.hp=b.maxHp*.2;step();if(b.act==='final')break}ok(b.act!=='final','Death Wail does not come back')}
 // 4. Chitin Horror, Carapace Cataclysm
 {const {p,list,b,step}=go(4,['Detective','Ranger']),q=list[1];step();until(step,beat(b,0));ok(b.fin.k==='plates'&&b.fin.z.l.length===4,'Carapace Cataclysm: its plates fly back along a line through each player, and two more');
  const l=b.fin.z.l[1],a=Math.atan2(l[3]-l[1],l[2]-l[0]),o=clear(b,[],0),px=p.x,py=p.y;let qx=q.x,qy=q.y;for(let k=60;k<400&&b.fin.z.l.some(L=>T.pointOnLine({x:qx,y:qy,r:13},{x:L[0],y:L[1]},{x:L[2],y:L[3]},40));k+=20){qx=q.x-Math.sin(a)*k;qy=q.y+Math.cos(a)*k}
  full(list);play(step,b,0,()=>{at(p,px,py);at(q,qx,qy)});ok(near(lost(p),.3)&&lost(q)===0,'staying on your line costs 30%, stepping off nothing');
  until(step,active(b));full(list);for(let k=0;k<200&&active(b)();k++){at(p,b.x+b.r+10,b.y);step()}ok(near(lost(p),.25),'its armoured charge hits on contact, once: 25%');
  until(step,beat(b,2));const g=b.fin.z.g;full(list);play(step,b,2,()=>{const A=round(b,g,200),B=round(b,g+Math.PI/4,200);at(p,A.x,A.y);at(q,B.x,B.y)});ok(lost(p)===0&&near(lost(q),.4),'then its shell bursts into blades: a gap is safe, the rest costs 40%')}
 // 5. Spore Brute, Rot Bloom
 {const {p,list,b,step}=go(5,['Detective','Ranger','Sage']),q=list[1],w=list[2];step();until(step,beat(b,0));full(list);
  play(step,b,0,()=>{const A=round(b,0,b.r+p.r+3),o=T.bossOut(b),B=round(b,2,200+o),C=round(b,4,370+o);at(p,A.x,A.y);at(q,B.x,B.y);at(w,C.x,C.y)});ok(lost(p)===0&&near(lost(q),.3)&&lost(w)===0,'Rot Bloom: the double-fist slam is a wide ring: hug it or run far, between costs 30%');
  until(step,beat(b,1));ok(b.fin.z.s.length===2,'in a party two clean circles appear');const c=b.fin.z.s[0],o=clear(b,b.fin.z.s,120);until(step,active(b));full(list);for(let k=0;k<400&&active(b)();k++){at(p,c[0],c[1]);at(q,o.x,o.y);at(w,c[0]+20,c[1]);step()}
  ok(lost(p)===0&&lost(w)===0&&near(lost(q),.48,.05),'poison fills the arena for 6 seconds: 8% a second outside a clean circle ('+pc(lost(q))+'), nothing inside')}
 {const seed=(chars,where)=>{const {list,b,step}=go(5,chars);step();until(step,beat(b,2));const c=list.find(q=>q.id===b.fin.z.id);full(list);play(step,b,2,()=>where(list,c));return{list,c}};
  {const {list}=seed(['Detective','Ranger','Sage','Phantom'],(l,c)=>l.forEach((q,i)=>at(q,c.x+(i%2)*28,c.y+(i>>1)*28)));ok(list.every(q=>near(lost(q),.4)),'the seed: four players together share it, 40% each')}
  {const {list,c}=seed(['Detective','Ranger'],(l,c)=>l.forEach(q=>q===c?at(q,c.x,c.y):at(q,c.x+300,c.y)));const o=list.find(q=>q!==c);ok((c.deadT>0||c.hp<=0)&&lost(o)===0,'a carrier left alone takes all 160% and goes down; the others are untouched')}
  {const {list}=seed(['Detective'],(l,c)=>at(c,c.x,c.y));ok(near(lost(list[0]),.4),'alone, the seed costs 40%')}}
 // 6. Flesh Amalgam, Feast of Flesh
 {const {p,list,b,step}=go(6,['Detective','Ranger']),q=list[1];step();until(step,beat(b,0));const l=b.fin.z.l[1],a=Math.atan2(l[3]-l[1],l[2]-l[0]),px=p.x,py=p.y,qx=q.x-Math.sin(a)*90,qy=q.y+Math.cos(a)*90;full(list);
  play(step,b,0,()=>{at(p,px,py);at(q,qx,qy)});ok(near(lost(p),.35)&&p.finGrab&&!q.finGrab&&b.fin.ph===1,'Feast of Flesh: its arms shoot out at every player, and catch whoever stays (35%)');
  const d0=Math.hypot(p.x-b.x,p.y-b.y);step(20);const d1=Math.hypot(p.x-b.x,p.y-b.y);ok(d1<d0-30&&lost(p)>.38&&T.envSpeed(p)===0,'a caught player is dragged to the chest mouth, losing life, and cannot walk ('+Math.round(d0)+' to '+Math.round(d1)+', '+pc(lost(p))+', speed '+T.envSpeed(p)+')');
  T.G.t+=1;T.G.p=q;T.hitEnemy(b,5,0,0);ok(!p.finGrab&&!(p.grabT>0),'an ally hitting it frees them')}
 {const {p,b,step}=go(6);step();until(step,beat(b,0));const px=p.x,py=p.y;play(step,b,0,()=>at(p,px,py));ok(p.finGrab,'alone, you are caught too');for(let k=0;k<2;k++){T.G.t+=1;T.G.p=p;T.hitEnemy(b,5,0,0)}ok(p.finGrab,'two of your own hits are not enough');T.G.t+=1;T.G.p=p;T.hitEnemy(b,5,0,0);ok(!p.finGrab,'a third struggles you free');
  until(step,beat(b,1));const hp=b.hp;full([p]);play(step,b,1,()=>{const o=round(b,1,b.r+p.r+20);at(p,o.x,o.y)});ok(near(lost(p),.5)&&b.hp>hp,'the bite costs 50% beside its mouth and heals it')}
 // 7. Rusted Ghoul, Iron Requiem
 {const {p,list,b,step}=go(7,['Detective','Ranger']),q=list[1];at(p,b.x,b.y+150);at(q,b.x+160,b.y+250);step();until(step,beat(b,0));const l=b.fin.z.l[0],a=Math.atan2(l[3]-l[1],l[2]-l[0]),nx=-Math.sin(a),ny=Math.cos(a),sd=Math.sign((q.x-b.x)*nx+(q.y-b.y)*ny)||1,px=p.x,py=p.y,qx=q.x+nx*sd*120,qy=q.y+ny*sd*120;full(list);
  play(step,b,0,()=>{at(p,px,py);at(q,qx,qy)});ok(near(lost(p),.3)&&p.rust>=15&&lost(q)===0,'Iron Requiem: the first blow cracks a line across the arena (30%) and rusts your armour');
  until(step,beat(b,1));const g=b.fin.z.a;full(list);play(step,b,1,()=>{const A=round(b,g,b.r+40),B=round(b,g+Math.PI,b.r+40);at(p,A.x,A.y);at(q,B.x,B.y)});ok(near(lost(p),.4)&&lost(q)===0,'the second is a half-circle swing: behind him is safe, in front costs 40%');
  until(step,beat(b,2));full(list);play(step,b,2,()=>{const A=round(b,1,b.r+p.r+14),B=round(b,1+Math.PI,b.r+380);at(p,A.x,A.y);at(q,B.x,B.y)});ok(near(lost(p),.5)&&lost(q)===0,'the third drives the sword into the ground: 50% close, nothing far away')}
 {const {b,step}=go(7);b.phase=1;step();until(step,beat(b,0));b.hp=b.maxHp*.19;T.bossPhaseCheck(b);ok(b.phase===2&&b.act==='final'&&b.fin&&b.fin.b===0&&!(b.breatherT>0),'a phase change during a final attack (the Ghoul at 20%) does not cut it short')}
 {const {p,b,step}=go(7);step();until(step,beat(b,2));const c=T.G.props.find(o=>o.kind==='ghoulCoil');c.t=1;c.by=1;b.x=c.x;b.y=c.y;at(p,c.x+250,c.y);step(2);ok(!b.fin&&b.staggerT>0&&!(b.wornT>0)&&b.act!=='final','luring the Ghoul onto the charged coil breaks the last blow and staggers it')}
 // 8. Cyber Dread, Overload Protocol
 {const {p,b,step}=go(8);step();until(step,beat(b,0));ok(b.fin.k==='dark'&&b.fin.dark===1&&b.fin.need===6,'Overload Protocol: the lights go out and it plugs in its tail (6 hits cut it alone)');
  until(step,active(b));full([p]);const px=p.x,py=p.y;for(let k=0;k<200&&active(b)();k++){at(p,px,py);step()}ok(near(lost(p),.25),'a laser wave crosses the arena: 25% if it passes you');
  until(step,active(b));full([p]);for(let k=0;k<200&&active(b)();k++){p.x=px;p.y=py;p.inv=1;step()}ok(lost(p)===0,'dodging through the second wave avoids it');
  until(step,beat(b,3));for(let k=0;k<6;k++){const o=round(b,b.ang+Math.PI,b.r+20);at(p,o.x,o.y);T.G.t+=1;T.G.p=p;T.hitEnemy(b,5,0,0)}ok(b.fin.cut>=b.fin.need,'hitting it from behind cuts the tail');full([p]);play(step,b,3,()=>at(p,px,py));ok(near(lost(p),.25),'then the overload costs 25% instead of 75%')}
 {const {list,b,step}=go(8,['Detective','Ranger']);step();until(step,beat(b,0));ok(b.fin.need===10,'in a party the tail takes 10 hits');until(step,beat(b,3));full(list);const ps=list.map(q=>[q.x,q.y]);play(step,b,3,()=>list.forEach((q,i)=>at(q,ps[i][0],ps[i][1])));ok(list.every(q=>near(lost(q),.75)),'an uncut overload costs everyone 75%')}
 // 9. Void Weaver, The Unmaking
 {const {p,list,b,step}=go(9,['Detective','Ranger']),q=list[1];step();until(step,beat(b,0));const r0=T.G.arena.r;ok(b.fin.k==='threads'&&b.fin.z.l.length===4&&b.fin.r0===r0,'The Unmaking: its four arms string threads across the arena');
  const L=b.fin.z.l[0],mx=(L[0]+L[2])/2,my=(L[1]+L[3])/2,o=(()=>{for(let k=0;k<300;k++){const c=round(b,k*.37,100+k%6*40);if(!b.fin.z.l.some(l=>T.pointOnLine({x:c.x,y:c.y},{x:l[0],y:l[1]},{x:l[2],y:l[3]},50)))return c}return null})();full(list);
  play(step,b,0,()=>{at(p,mx,my);at(q,o.x,o.y)});ok(near(lost(p),.25)&&lost(q)===0,'when they snap, standing on one costs 25%');
  until(step,beat(b,1));ok(T.G.arena.r<r0-40,'the floor comes apart from the edge ('+Math.round(r0)+' to '+Math.round(T.G.arena.r)+')');full(list);at(q,T.G.arena.x+T.G.arena.r+60,T.G.arena.y);for(let k=0;k<20;k++){q.inv=0;step()}ok(lost(q)>0&&Math.hypot(q.x-T.G.arena.x,q.y-T.G.arena.y)<T.G.arena.r+40,'outside it hurts and pushes you back in');
  until(step,beat(b,2));const z=b.fin.z;full(list);play(step,b,2,()=>{at(p,z.x,z.y);const c=round(b,Math.atan2(z.y-b.y,z.x-b.x)+Math.PI,130);at(q,c.x,c.y)});ok(lost(p)===0&&near(lost(q),.75,.06),'the star collapses: the calm centre is safe, anywhere else costs 75%');
  until(step,()=>!b.fin);ok(T.G.arena.r===r0,'and the floor comes back afterwards')}
 // 10. Nameless King, The Last Night
 {const {p,list,b,step}=go(10,['Detective','Ranger']),q=list[1];step();until(step,beat(b,0));ok(b.fin.k==='dark'&&b.fin.dark===1,'The Last Night: every eye opens and the stage goes black');
  const ks=[];for(const i of [1,2]){until(step,beat(b,i));const f=b.fin,bt=T.finBeat(b,f),k=f.k;ks.push(k);let hot=null;for(let j=0;j<400&&!hot;j++){const c=round(b,j*.53,40+j%9*40);if(T.FIN[k].hit(b,f,bt,{x:c.x,y:c.y,r:13}))hot=c}full(list);
   play(step,b,i,()=>{if(hot)at(p,hot.x,hot.y)});ok(near(lost(p),.25),'echo '+i+': '+k+' from an earlier boss, 25%')}ok(ks[0]!==ks[1]&&ks.every(k=>F.echo[k]),'the two echoes are different earlier beats');
  until(step,beat(b,3));const z=b.fin.z;ok(b.fin.T===12&&z.r===60+12*2,'Final Toll: a bell counts down 12 seconds over a crown big enough for the party');full(list);play(step,b,3,()=>{at(p,z.x-15,z.y);at(q,z.x+15,z.y)});ok(lost(p)===0&&lost(q)===0,'everyone standing together on the crown survives it')}
 {const {p,list,b,step}=go(10,['Detective','Ranger']),q=list[1];step();until(step,beat(b,3));const z=b.fin.z;full(list);play(step,b,3,()=>{at(p,z.x,z.y);at(q,z.x+z.r+120,z.y)});ok(lost(p)===0&&(q.deadT>0||q.hp<=0),'anyone off the crown takes 100% and goes down')}
 {const {p,b,step}=go(10);step();until(step,beat(b,3));ok(b.fin.T===18,'alone, the toll counts 18 seconds');b.guard=(b.guardMax||100)-1;T.bossGuard(b,5);ok(!b.fin&&b.staggerT>0&&b.act!=='final','staggering him breaks Final Toll')}
 // AI teammates know every answer: one that goes where finGoal says (and dodges when told) is never hit, except by the
 // seed it shares; it hits the Cyber Dread's tail from behind, so the overload is weaker.
 {const got=[];for(let n=1;n<=10;n++){const {p,list,b,step}=go(n,['Detective','Ranger']),q=list[1];full(list);step();let k=0;
   for(;k<2400&&b.fin;k++){p.hp=p.s.maxHp;p.deadT=0;const g=T.finGoal(b,q);if(g){if(g.dash)q.inv=Math.max(q.inv||0,.32);else if(g.x!==undefined){q.x=g.x;q.y=g.y}if(g.look){q.input.ax=g.look.x;q.input.ay=g.look.y}if(b.fin.need&&k%5===0){T.G.t+=.2;T.G.p=q;T.hitEnemy(b,1,0,0)}}else{q.input.ax=b.x;q.input.ay=b.y}step()}
   const cap=n===5?.8:n===8?.25:0;got.push(pc(lost(q)));ok(!b.fin&&lost(q)<=cap+.03,'stage '+n+': an AI teammate following its final attack answers takes '+pc(lost(q))+(cap?' (at most '+pc(cap)+')':''))}}
 // Online: browsers get the beat and its zones, never the server's bookkeeping
 {const {p,b,step,rr}=go(1);step();until(step,beat(b,0));const snap=sync.snapshot(rr,p,sync.newClient(),1),e=snap.e&&snap.e[0].find(o=>o.id===b.id);const fin=e&&JSON.parse(e.fin);
  ok(fin&&fin.k==='drop'&&fin.z.s.length===1&&e.act==='final'&&e.actT>0,'online, the snapshot carries the beat, its zones and its timer');ok(!('finHit' in e)&&!('finTk' in e),'but not who was hit or the drain timers')}
 T.FINAL.on=false}
// C-73: day and night rules read from one table.
{const DN=T.DAYNIGHT,dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y),at=h=>T.period(h).id,VM_MATH=()=>T.G.constructor.constructor('return Math')(); // the rules run in their own vm realm, with their own Math
 ok([[0,'night'],[4.99,'night'],[5,'dawn'],[7.99,'dawn'],[8,'day'],[16.99,'day'],[17,'dusk'],[19.99,'dusk'],[20,'night'],[23.99,'night'],[24,'night'],[-1,'night']].every(([h,id])=>at(h)===id),'four periods cover the clock: dawn 05-08, day 08-17, dusk 17-20, night 20-05');
 ok(DN.periods.length===4&&new Set(DN.periods.map(q=>q.id)).size===4,'the table has exactly the four design periods');
 const r=mk(),p=s.createRoom(r,'Detective',null,'DayNight');T.enter(r);const g=G();g.enemies=[];g.npcs=[];g.spawnT=g.villT=1e9;
 const potion=T.SHOP.find(x=>x.id==='potions');g.hour=12;const day=T.shopCost(potion);g.hour=22;const night=T.shopCost(potion);g.hour=6;const dawn=T.shopCost(potion);
 ok(day<night&&night===dawn&&Math.abs(day-night*.9)<=1,'shops are 10% cheaper by day ('+day+' gold by day, '+night+' at night)');
 g.hour=12;ok(T.elemTime('holy')===1.15&&T.elemTime('void')===1&&T.elemTime('burn')===1&&T.elemTime(undefined)===1,'holy deals 15% more by day, nothing else does');
 g.hour=18;ok(T.elemTime('burn')===1.15&&T.elemTime('holy')===1,'burn deals 15% more at dusk');
 g.hour=23;ok(T.elemTime('void')===1.15&&T.elemTime('holy')===1,'void deals 15% more at night');
 const hitAt=h=>{g.hour=h;g.enemies=[];const e=T.spawnRival(0,false,{x:p.x+60,y:p.y},'Necromancer');e.hp=e.maxHp=1e9;e.statusT=0;e.statusType=null;e.guarding=false;e.ang=0;g.p=p;const M=VM_MATH(),keep=p.char,crit=p.s.crit,rnd=M.random;p.char='Exorcist';p.s.crit=-1;M.random=()=>.5;try{T.hitEnemy(e,100,Math.PI,0,true)}finally{M.random=rnd;p.char=keep;p.s.crit=crit}return 1e9-e.hp};
 {const hd=hitAt(12),hn=hitAt(22);ok(hd>0&&Math.abs(hd/hn-1.15)<.01,'a holy hit really lands 15% harder by day ('+hd.toFixed(1)+' vs '+hn.toFixed(1)+')')}
 g.hour=6;ok(T.elemTime('holy')===1&&T.elemTime('void')===1&&T.elemTime('burn')===1,'dawn gives no element bonus');
 const dmgAt=h=>{g.hour=h;g.enemies=[];const e=T.spawnRival(0,false,{x:p.x+300,y:p.y},'Necromancer');return e.dmg};
 const dd=dmgAt(12),nd=dmgAt(22),ud=dmgAt(18);ok(Math.abs(nd/dd-1.15)<1e-9&&ud===dd,'enemies that arrive at night hit 15% harder; dusk is still day strength');
 const mobAt=h=>{g.hour=h;g.enemies=[];return T.spawnMob(0,{x:p.x+300,y:p.y},false).dmg};ok(Math.abs(mobAt(22)/mobAt(12)-1.15)<1e-9,'minions that arrive at night hit 15% harder too');
 const withRoll=(v,f)=>{const M=VM_MATH(),rnd=M.random;M.random=()=>v;try{return f()}finally{M.random=rnd}};
 {const sp=h=>{g.hour=h;g.enemies=[];return withRoll(.2,()=>T.spawnMob(0,{x:p.x+300,y:p.y},null)).mob};ok(g.stage===1&&sp(12)==='weak'&&sp(22)==='strong','strong minions are twice as likely at night (a 0.2 roll misses the 0.158 day chance and hits the 0.316 night chance)')}
 {const ep=h=>{g.hour=h;g.enemies=[];return withRoll(.1,()=>T.spawnRival(0,null,{x:p.x+300,y:p.y},'Necromancer')).elite};ok(ep(12)===false&&ep(22)===true,'elites are twice as likely at night (a 0.1 roll misses the 0.068 day chance and hits the 0.136 night chance)')}
 ok(T.duskCrossed(18.99,19.01)&&!T.duskCrossed(19.01,19.2)&&!T.duskCrossed(23.99,.01)&&T.duskCrossed(18.5,.2)&&!T.duskCrossed(12,13),'the warning hour is crossed once, including across midnight');
 g.enemies=[];g.banner=null;g.hour=DN.warnAt-.0005;s.step(r,1/30);r.ev.length=0;ok(g.banner&&g.banner.a===DN.warn.a,'a warning shows when the clock reaches 19:00');
 g.banner=null;g.hour=DN.warnAt+.1;s.step(r,1/30);r.ev.length=0;ok(!g.banner||g.banner.a!==DN.warn.a,'and not again later the same evening');
 const heal=h=>{g.enemies=[];g.hour=h;p.x=g.safe.x;p.y=g.safe.y;p.s.regen=0;p.hp=p.s.maxHp*.3;const h0=p.hp;s.step(r,1/30);r.ev.length=0;return p.hp-h0};
 const hd=heal(12),hw=heal(6);ok(hd>0&&Math.abs(hw/hd-1.5)<.05,'the safehouse heals 50% more at dawn');
 // Open items: crowd, day shooters and the dawn retreat.
 ok(DN.crowdNight===5&&DN.periods.every(q=>typeof q.ranged==='number'),'crowd and shooter numbers live in the table');
 const ranged=h=>{g.hour=h;let n=0;for(let i=0;i<3000;i++)if(T.isRangedName(T.dayPick('hero')))n++;return n};
 {const rd=ranged(12),rn=ranged(22);ok(rd>rn*1.25,'more shooters and casters by day ('+rd+' by day, '+rn+' at night, of 3000 hero picks)')}
 const nightFoe=()=>{g.hour=22;g.enemies=[];const at=[];for(let i=0;i<64;i++){const a=i*Math.PI/8,R=430+60*(i>>4),c=Math.cos(a),q=Math.sin(a);if([0,30,60,90].every(d=>!T.blocked(p.x+c*(R+d),p.y+q*(R+d),16)))at.push({x:p.x+c*R,y:p.y+q*R})}const e=T.spawnRival(0,false,at[0],'Necromancer');e.role='rusher';return e};/* open ground outside the castle, with room to walk off */// p is at the haven's centre, and since 2026-12-10 its castle wall stands between them
 {const e=nightFoe();ok(e.bornNight===true,'enemies remember they arrived at night');g.hour=12;g.enemies=[];ok(T.spawnRival(0,false,{x:p.x+200,y:p.y},'Necromancer').bornNight===false,'and day arrivals do not')}
 {const e=nightFoe();g.enemies=[e];g.hour=22;T.updateEnemy(e,.1);ok(!e.retreat,'night enemies fight on through the night');
  g.hour=6;g.p=p;const x0=dist(e,p);T.updateEnemy(e,.25);ok(e.retreat&&dist(e,p)>x0,'at dawn they turn and walk away from the players');
  const k=g.killsStage,gold=g.loot.length;for(let i=0;i<300&&!e.dead;i++)T.updateEnemy(e,1/30);ok(e.dead&&e.gone&&g.killsStage===k&&g.loot.length===gold,'and vanish without counting as a kill or dropping loot')}
 {const keep=[['elite',e=>{e.elite=true}],['villain',e=>{e.vill=true}],['mid-attack',e=>{e.wind=.5}],['stage enemy',e=>{e.role='stalker'}]];
  ok(keep.every(([n,f])=>{const e=nightFoe();f(e);g.enemies=[e];g.hour=6;T.updateEnemy(e,.1);return !e.retreat}),'elites, villains, stage enemies and anyone mid-attack stay and fight')}
 {const e=nightFoe();g.enemies=[e];g.hour=6;g.swarm={wave:1,breakT:0};let r1;try{r1=T.canRetreat(e)}finally{g.swarm=null}ok(!r1,'nobody retreats in the Swarm')}
 {g.hour=6;g.enemies=[];const e=T.spawnRival(0,false,{x:p.x+200,y:p.y},'Necromancer');e.role='rusher';T.updateEnemy(e,.1);ok(!e.retreat,'enemies that arrive at dawn do not retreat')}
 const drop=h=>{g.hour=h;g.enemies=[];g.loot=[];const e=T.spawnRival(0,false,{x:p.x+300,y:p.y},'Necromancer');e.gold=100;const M=VM_MATH(),rnd=M.random;M.random=()=>0;try{T.killEnemy(e)}finally{M.random=rnd}const l=g.loot.find(x=>x.kind==='gold');return l?l.amt:0};
 ok(drop(12)===100&&drop(22)===125&&drop(18)===100,'a kill at night drops 25% more gold')}

/* ---------- The Beastmaster: spear thrust, Spear Flurry and the spirit wolf (owner request 2026-12-07) ---------- */
{const r=mk(),p=s.createRoom(r,'Beastmaster',null,'Beast'),o=s.addPlayer(r,'Detective',null,'Watch');T.enter(r);const g=G(),W=T.BEAST.wolf;g.enemies=[];g.npcs=[];g.spawnT=1e9;g.p=p;
 const st=(k=1)=>{for(let i=0;i<k;i++){s.step(r,1/30);r.ev.length=0}};
 const foe=(dx,dy,strong)=>{const e=T.spawnMob(0,{x:p.x+dx,y:p.y+dy},!!strong);e.hp=e.maxHp=1e6;e.sp=0;e.cd=99;e.stunT=60;e.aware=false;return e};
 p.x=g.safe.x+600;p.y=g.safe.y+(g.safe.y>MH_*20?-500:500);flat(p.x,p.y);// out in the open, clear of the haven castle (twice the size since 2026-12-10), towards the middle: south of a castle at the bottom edge there is no map left
 o.x=p.x-300;o.y=p.y;p.face=0;p.weapon='spear';
 ok(T.beastSpear(p),'the Beastmaster fights with his spear');
 {const far=foe(105,0),side=foe(60*Math.cos(.8),60*Math.sin(.8));g.p=p;p.cd.slash=0;T.doAttack();ok(far.hp<far.maxHp&&side.hp===side.maxHp,'his spear thrust reaches farther straight ahead and misses to the side');g.enemies=[]}
 {const shots=t=>{g.fx=[];g.p=p;p.face=0;T.spearFlurry(p,t,1);const n=p.flurry.n;for(let i=0;i<40&&p.flurry;i++)T.flurryStep(p,1/30);const f=g.fx.filter(x=>x.k==='thrust');const sp=Math.max(...f.map(x=>Math.abs(x.a)));return{n,c:f.length,sp}};
  const b=shots(1),gr=shots(2),rd=shots(3);ok(b.c===3&&gr.c===5&&rd.c===7&&b.n===3&&rd.n===7,'Spear Flurry thrusts 3 times at blue, 5 at green and 7 at red');
  ok(b.sp<gr.sp&&gr.sp<rd.sp&&Math.abs(rd.sp-T.BEAST.flurry.spread[3])<.01,'each colour spreads the thrusts wider');
  const dmg=t=>{g.enemies=[];const e=foe(80,0);g.p=p;p.face=0;T.spearFlurry(p,t,1);p.flurry.n=1;p.flurry.order=[0];for(let i=0;i<5&&p.flurry;i++)T.flurryStep(p,1/30);return e.maxHp-e.hp};
  const M=T.G.constructor.constructor('return Math')(),rnd=M.random;M.random=()=>.99;let d1,d3;try{d1=dmg(1);d3=dmg(3)}finally{M.random=rnd}ok(d1>0&&Math.abs(d3/d1-1.5)<.02,'a red thrust hits half again as hard as a blue one');
  g.enemies=[];g.p=p;p.cd.slash=0;T.releaseCharge(p,1,2);ok(p.flurry&&p.flurry.n===5,'releasing a green charge starts the flurry');p.flurry=null}
 const sp0=(g.p=p,T.sigSpeed(p));p.abilT=0;
 p.actions.push({n:'ability'});st(1);const w=T.petOf(p);
 ok(w&&w.pet==='wolf'&&w.summon&&w.owner===(p.id||1)&&w.rise>0,'Spirit Wolf calls a ghost wolf, which rises first');
 ok(w&&Math.abs(w.s.maxHp/p.s.maxHp-W.hp)<1e-9&&w.hp===w.s.maxHp,'the wolf has twice his life');
 ok(p.abilT>50,'the cooldown starts with the call (2026-12-26)');
 ok((g.p=p,Math.abs(T.sigSpeed(p)/sp0-T.plus(W.speed))<1e-9)&&T.plus(W.speed)===2,'he is +2 faster while the wolf is out');
 p.actions.push({n:'ability'});st(1);ok(g.players.filter(q=>q.pet).length===1,'pressing again with the wolf out does nothing');
 st(Math.ceil(W.rise*30)+2);ok(w.rise===0,'the wolf finishes rising');
 {const weak=foe(150,0,false),strong=foe(150,40,true);ok(!T.wolfBites(weak)&&T.wolfBites(strong)&&T.wolfBites({kind:'boss'})&&T.wolfBites({vill:1}),'the wolf bites strong enemies, bosses and villains, and rams the weak');
  g.enemies=[strong];let bit=false;for(let i=0;i<150&&!bit;i++){st(1);if(w.bite)bit=true}ok(bit&&strong.hp<strong.maxHp,'the wolf runs to a strong enemy and bites it');
  g.enemies=[weak];weak.x=w.x+150;weak.y=w.y;w.petCd=0;w.bite=0;w.atkT=0;let charged=false,bitWeak=false;for(let i=0;i<90&&weak.hp===weak.maxHp;i++){st(1);if(w.lungeT>0)charged=true;if(w.bite)bitWeak=true}ok(charged&&!bitWeak&&weak.hp<weak.maxHp,'the wolf charges straight at a weak enemy and rams it without biting');
  const k0=p.kills,wk=w.kills||0;weak.hp=1;for(let i=0;i<120&&!weak.dead;i++)st(1);ok(weak.dead&&p.kills===k0+1&&(w.kills||0)===wk,'the wolf\'s kills count for the Beastmaster');g.enemies=[]}
 {const snap=require('./sync').snapshot(r,o,require('./sync').newClient(),1),j=JSON.stringify(snap.p||'');ok(j.includes('"pet":"wolf"')&&j.includes('"owner"'),'other players are told it is a wolf and whose')}
 w.inv=0;w.rise=0;g.p=w;T.hurtPlayer(1e9);st(1);ok(!T.petOf(p)&&!g.players.some(q=>q.pet)&&p.abilT>T.SPECIAL_CD*.5,'when the wolf dies it goes, and the cooldown runs on');
 p.actions.push({n:'ability'});st(1);ok(!T.petOf(p),'no new wolf until the cooldown ends');
 p.abilT=0;p.actions.push({n:'ability'});st(1);ok(T.petOf(p),'after the cooldown he can call it again');p.deadT=10;st(1);ok(!T.petOf(p)&&p.abilT>0,'when he goes down the wolf goes too');p.deadT=0;p.hp=p.s.maxHp;
 p.abilT=0;p.actions.push({n:'ability'});st(1);ok(T.petOf(p),'he calls it again');T.enterStage(g.stage+1);ok(!g.players.some(q=>q.pet),'the wolf leaves at the end of the stage')}
{const r=mk(),p=s.createRoom(r,'Beastmaster',null,'Solo');T.enter(r);G().enemies=[];G().p=p;p.abilT=0;p.actions.push({n:'ability'});s.step(r,1/30);r.ev.length=0;G().p=p;ok(T.petOf(p)&&G().players.length===2&&T.partySize()===1&&T.soloPlay(),'alone with the wolf out still counts as playing alone (no party scaling, links or ally banners)')}

/* ---------- Graphics for a phone (Z-339): what each chip gets ---------- */
{const src=require('fs').readFileSync(require('path').join(__dirname,'..','src','phonepick.js'),'utf8'),F=new Function(src.match(/function ppChip[^]*?(?=\nfunction ppDevice)/)[0]+';return{ppChip,ppKind}')(),k=(chip,mem=0,cores=8,gl=true)=>F.ppKind({chip,mem,cores,gl}),is=(w,L)=>L.every(c=>k(c)===w);
 ok(is('weak',['Adreno (TM) 506','Adreno (TM) 610','Mali-G52 MC2','Mali-T830','PowerVR Rogue GE8320','SwiftShader']),'phone graphics: weak chips get Classic 2D');ok(is('middle',['Adreno (TM) 619','Adreno (TM) 642L','Mali-G57 MC3','Mali-G610 MC4','Apple GPU','']),'phone graphics: middle ones, every iPhone and unknown ones get Pixel 3D, Low');ok(is('strong',['Adreno (TM) 740','Adreno (TM) 660','Mali-G715 MC7','Mali-G78 MC14','Xclipse 940']),'phone graphics: strong ones get High');
 ok(k('Adreno (TM) 740',4)==='middle'&&k('Adreno (TM) 740',2)==='weak'&&k('Adreno (TM) 740',8,4)==='middle'&&k('Adreno (TM) 740',8,8,false)==='weak'&&k('Mali-T830',8)==='weak','phone graphics: little memory, few cores or no WebGL pull it down, much memory never up')}
/* ---------- Unique quick attack and the Chronomancer ---------- */
{const r=mk(),p=s.createRoom(r,'Mad Scientist',null,'U');T.enter(r);const g=G();g.enemies=[];g.spawnT=1e9;g.p=p;
 const tier=(chg,h)=>{p.chg=chg;p.holdT=h;const t=T.chargeTier(p);p.chg=0;p.holdT=0;return t};
 ok(tier(.8,1)===0&&tier(1,1.3)===1&&tier(1,1.9)===1&&tier(1,2.1)===2&&tier(1,3.9)===2&&tier(1,4.2)===3,'holding gives blue at a full charge (about 1.2 s), green at 2 s and red at 4 s');
 const plain=PLAY.filter(c=>!(T.KITNUM[c]||{}).held&&!(T.SIG[c]||{}).tier);ok(plain.length>0&&plain.every(c=>{p.char=c;const [b,g2,r2]=[1,2,3].map(t=>T.tierMul(p,t));return b===1&&g2===2&&r2===4}),'whoever has no kit numbers yet: green charged attacks hit twice as hard as blue, red four times ('+plain.length+' characters)')}
{const r=mk(),p=s.createRoom(r,'Chronomancer',null,'C');T.enter(r);const g=G();g.enemies=[];g.spawnT=1e9;g.p=p;const st=(k=1)=>{for(let i=0;i<k;i++){s.step(r,1/30);r.ev.length=0}};
 const foe=(dx,dy,boss)=>{const e=T.spawnMob(0,{x:p.x+dx,y:p.y+dy},false);e.hp=e.maxHp=1e6;if(boss)e.kind='boss';e.cd=99;e.aware=false;return e};
 p.face=0;
 {const e=foe(120,0);e.hist=[];for(let i=0;i<8;i++)e.hist.push({x:p.x+40+i*10,y:p.y});const back=e.hist[e.hist.length-1-T.CHRONO.back];T.hitEnemy(e,10,0,90);ok(e.x===back.x&&e.y===back.y,'a basic shot rewinds the enemy two steps back');g.enemies=[]}
 for(const [t,sec] of [[1,1],[2,2],[3,3]]){const e=foe(80,0);g.p=p;T.releaseCharge(p,1,t);ok(Math.abs(e.frozenT-sec)<.01,['','blue','green','red'][t]+' time-stop fan freezes enemies hit for '+sec+' s');g.enemies=[]}
 {const e=foe(80,0,true);T.releaseCharge(p,1,3);ok(Math.abs(e.frozenT-1.5)<.01,'bosses are frozen half as long');g.enemies=[]}
 {const e=foe(80,0),e2=foe(-80,0);T.releaseCharge(p,1,1);ok(e.frozenT>0&&!(e2.frozenT>0),'the fan only reaches enemies in front');
  const crit=p.s.crit;p.s.crit=0;let fz=0,nm=0;for(let k=0;k<20;k++){g.enemies=[];const a=foe(80,0),o=foe(60,40);T.timeStop(a,4,p.id||1);let h=a.hp;T.hitEnemy(a,100,0,0,true);fz+=h-a.hp;h=o.hp;T.hitEnemy(o,100,0,0,true);nm+=h-o.hp}p.s.crit=crit;
  ok(fz/nm>1.35&&fz/nm<1.65,'enemies frozen by the Chronomancer take 50% more from it ('+(fz/nm).toFixed(2)+'x on average)');g.enemies=[]}
 {const ab=T.ABILITIES.Chronomancer;ok(ab.fx==='timefield'&&ab.n==='Time Field','the Chronomancer ability is Time Field');
  const near=foe(200,0),far=foe(900,0);const q2=s.addPlayer(r,'Ranger',null,'C2');T.enter(r);q2.x=p.x+40;q2.y=p.y;g.boss=null;
  T.ABILITY_FIRE.timefield(p,ab,{},T.abilityDamage(p));ok(Math.abs(near.frozenT-6)<.01&&!(far.frozenT>0),'Time Field freezes enemies in a wide area for 6 s');
  ok(p.timeBuffT===6&&q2.timeBuffT===6&&T.timeHaste(p)===2&&Math.abs(T.timeDmg(q2)-1.5)<1e-9,'and gives the party +50% damage and double speed for that time');
  g.p=p;p.cd.slash=0;p.weapon=p.weapon||'pistol';const W=s.test.WEAPONS?null:null;T.doAttack();const fast=p.cd.slash;p.timeBuffT=0;p.cd.slash=0;T.doAttack();const slow=p.cd.slash;ok(fast>0&&Math.abs(slow/fast-2)<.01,'and attacks come twice as fast');
  g.enemies=[];const b=foe(150,0,true);g.boss=b;T.ABILITY_FIRE.timefield(p,ab,{},T.abilityDamage(p));ok(Math.abs(b.frozenT-3)<.01&&p.timeBuffT===3&&T.timeHaste(p)===1.5&&Math.abs(T.timeDmg(p)-1.25)<1e-9,'against a boss the freeze and the buff are halved');g.boss=null;g.enemies=[]}
}
// The haven's house (2026-11-30): solid walls with a wide door; anyone inside is at the haven
{const r=mk(),p=s.createRoom(r,'Detective',null,'Haven');T.enter(r);const g=G(),S=g.safe,H=T.HAVEN,hx=H.w/2,hy=H.d/2,rr=p.r||13;
  ok(!T.havenWall(S.x,S.y,rr*.8)&&!T.havenWall(S.x,S.y+hy,rr*.8),'the middle of the haven and its doorway are open');
  ok(T.havenWall(S.x-hx+2,S.y,rr*.8)&&T.havenWall(S.x+hx-2,S.y,rr*.8)&&T.havenWall(S.x,S.y-hy+2,rr*.8)&&T.havenWall(S.x-hx+20,S.y+hy-2,rr*.8),'the haven walls block on every side');
  ok(H.door>2*rr*.8+20,'the haven door is comfortably wider than a hero');
  // walking into the west wall from inside stops at it; walking south through the door gets out
  p.x=S.x-hx+30;p.y=S.y;for(let i=0;i<60;i++)if(!T.blocked(p.x-2,p.y,rr))p.x-=2;ok(p.x>S.x-hx,'a hero cannot walk out through the haven wall');
  p.x=S.x;p.y=S.y+hy-30;let out=false;for(let i=0;i<60;i++){if(!T.blocked(p.x,p.y+2,rr))p.y+=2;if(p.y>S.y+hy+rr)out=true}ok(out,'a hero walks out through the haven door');
  p.x=S.x+hx-20;p.y=S.y-hy+20;ok(T.havenInside(p)&&Math.hypot(p.x-S.x,p.y-S.y)>70,'a far corner of the house is still inside the haven');
  p.actions=[];s.step(r,1/30);ok(p.nearSafe,'anyone inside the house can use the haven menus')}
/* Owner requests of 2 December 2026 */
{const r=mk(),p=s.createRoom(r,'Detective',null,'Owner');T.enter(r);const g=G(),w=g.w,TL=T.TILE,at=(x,y)=>w.map[T.tileAt(x,y)];
  // a wall one tile thick stops even a very long step (a wolf sprinting on a slow computer used to jump over it)
  let c=null;for(let y=3;y<MH_-3&&!c;y++)for(let x=4;x<MW_-4;x++)if(!at(x-2,y)&&!at(x-1,y)&&at(x,y)&&!at(x+1,y)&&!at(x+2,y)){const o={x:(x-.6)*TL,y:(y+.5)*TL,r:13};if(!T.blocked(o.x,o.y,13)){c=[x,o];break}}
  ok(!!c,'there is a thin wall to test against');T.moveBody(c[1],TL*2.6,0);ok(c[1].x<c[0]*TL,'one long step cannot jump over a thin wall');
  // dodge: quick at the start, easing out, and shorter in time than before
  ok(T.DASH.t<=.25&&T.dashSpeed(T.DASH.t)>T.dashSpeed(.02)*2,'the dodge bursts off and eases out');
  // a click made while the last shot is still cooling down is fired as soon as it can be
  p.x=g.safe.x;p.y=g.safe.y;g.enemies.length=0;const push=l=>{p.input.l=l;p.input.ax=p.x+300;p.input.ay=p.y;s.step(r,1/60);r.ev.length=0};const seen=new Set(),look=()=>G().shots.forEach(x=>seen.add(x));
  for(let i=0;i<30;i++)push(false);push(true);look();push(false);look();const one=seen.size;push(true);look();push(false);look();ok(one===1&&seen.size===1,'the second click waits for the pistol');for(let i=0;i<20;i++){push(false);look()}ok(seen.size===2,'and is fired when it is ready, not lost');
  for(let i=0;i<60;i++){push(false);look()}ok(seen.size===2,'a kept click fires once only');
  // two villains arrive without an announcement
  T.enter(r);g.banner=null;const had=g.enemies.length;T.spawnVillainPair();ok(g.enemies.length>had&&!g.banner,'villains arrive without an announcement')}
/* The quest path (guide.js is browser code, but the route needs only the map) */
{const r=mk(),p=s.createRoom(r,'Detective',null,'Path');T.enter(r);const g=G(),src=require('fs').readFileSync(require('path').join(__dirname,'..','src','guide.js'),'utf8'),idx=T.tileAt;let tg=[];
  const A=new Function('G','T','MW','MH','idx','blocked','freeSpot','HAVEN','clamp','dist','objTargets','trackedQuest','store','reduced','TAU','WATCH','BUNK','bunkHere','bunkIn','towers','inTower','twSpot',src+';return{guideRoute,ROUTE}')(g,T.TILE,MW_,MH_,idx,T.blocked,T.freeSpot,T.HAVEN,(v,a,b)=>Math.max(a,Math.min(b,v)),(a,b)=>Math.hypot(a.x-b.x,a.y-b.y),()=>tg,()=>({id:'x'}),{get:()=>'x'},true,Math.PI*2,T.WATCH,T.BUNK,T.bunkHere,T.bunkIn,T.towers,T.inTower,T.twSpot);
  const open=g.w.open.filter((c,i)=>i%97===0).slice(0,40);let walls=0,none=0,ends=0,n2=0;p.x=g.safe.x;p.y=g.safe.y+g.safe.r+160;{const f=T.freeSpot(p.x,p.y,11);p.x=f.x;p.y=f.y}
  for(const c of open){const x=(c%MW_+.5)*T.TILE,y=((c/MW_|0)+.5)*T.TILE;if(Math.hypot(x-g.safe.x,y-g.safe.y)<400)continue;tg=[{x,y,label:'t'}];g.t+=1;const R=A.guideRoute();n2++;if(R.pts.length<2){none++;continue}const e=R.pts[R.pts.length-1];if(Math.hypot(e.x-x,e.y-y)>1)ends++;
    for(let i=1;i<R.pts.length;i++){const a=R.pts[i-1],b=R.pts[i],L=Math.hypot(b.x-a.x,b.y-a.y);for(let d=0;d<L;d+=8)if(g.w.map[idx((a.x+(b.x-a.x)*d/L)/T.TILE|0,(a.y+(b.y-a.y)*d/L)/T.TILE|0)]){walls++;break}}}
  ok(n2>10&&!none&&!ends,'the quest path reaches the target from the haven ('+n2+' places)');ok(!walls,'the quest path goes round walls, never through them');
  p.x=g.safe.x;p.y=g.safe.y;g.t+=1;const R=A.guideRoute(),door=g.safe.y+T.HAVEN.d/2;ok(R.pts.some(q=>Math.abs(q.x-g.safe.x)<4&&q.y>door||Math.abs(q.x-g.safe.x-T.HAVEN.back)<4&&q.y<g.safe.y-T.HAVEN.d/2),'from inside the house the path leaves by one of the two doors');
  tg=[];g.t+=1;ok(A.guideRoute().pts.length===0,'no target, no path')}





;;;

/* ---------- Every stage has one map of its own (2026-12-22): the same places every time, no two stages alike ---------- */
{const r=mk(),p=s.createRoom(r,'Detective',null,'Fixed');T.enter(r);const g=G(),keep=g.stage,sum=w=>w.map.reduce((a,v,i)=>(a*31+v*7+w.ground[i])%1000000007,7),row=[];let same=true,room=true;
 for(let n=1;n<=10;n++){T.G.p=p;T.enterStage(n);const w=g.w,at=()=>[g.safe.x,g.safe.y,g.gate.x,g.gate.y,g.tw.x,g.tw.y,sum(g.w)].join(),a=at();if(Math.hypot(g.tw.x-g.safe.x,g.tw.y-g.safe.y)<440||Math.hypot(g.tw.x-g.gate.x,g.tw.y-g.gate.y)<440)room=false;
   g.w.map[g.w.open[0]]=1;/* what is broken or dug in one game must not stay for the next */T.enterStage(n);if(at()!==a)same=false;row.push({n,map:sum(g.w),tw:g.tw.x+','+g.tw.y,sb:[g.safe.x,g.safe.y,g.gate.x,g.gate.y].join()})}
 ok(same,'each of the ten stages loads the same map every time: castle, boss gate, watchtower, walls and water');
 ok(new Set(row.map(q=>q.map)).size===10&&new Set(row.map(q=>q.sb)).size>=8&&new Set(row.map(q=>q.tw)).size===10,'and every stage has a design of its own, with its watchtower in a different place ('+new Set(row.map(q=>q.tw)).size+' places)');
 ok(room,'the watchtower stands well away from the castle and the boss gate');
 const scout=()=>{T.G.p=p;T.enterStage(1);g.npcs=[];g.enemies=[];g.spawnT=g.villT=1e9;g.killsStage=T.quota(1);s.step(r,1/30);r.ev.length=0;T.enter(r);return g.npcs.find(q=>q.wounded)};
 const a=scout(),b=scout();ok(a&&b&&a!==b&&a.x===b.x&&a.y===b.y&&a.art==='Falconer'&&a.campX===a.x,'the falconer of the Stage 1 quest is always at the same camp');
 b.wounded=false;b.sp=45;b.scare=0;g.enemies=[];b.x+=60;for(let i=0;i<240;i++){g.enemies=[];p.x=b.campX+300;p.y=b.campY;p.killerT=0;s.step(r,1/30)}ok(Math.hypot(b.x-b.campX,b.y-b.campY)<14,'and once helped walks back to it and stays');T.enter(r);T.G.p=p;T.enterStage(keep)}

/* ---------- Weather, water borders, quest words and screen shake (2026-12-02) ---------- */
{const r=mk(),p=s.createRoom(r,'Detective',null,'W');T.enter(r);const g=G(),W=g.w,TL=T.TILE;
 const seen={};for(let i=0;i<600;i++){const w=T.rollWeather();seen[w.k]=(seen[w.k]||0)+1;if(w.lv<1||w.lv>3||(w.k!=='rain'&&w.k!=='storm'&&w.lv!==1))seen.bad=1}
 ok(T.WX.w.every(q=>seen[q[0]]>0)&&!seen.bad,'sun, breeze, rain, snow and storm all come up, and only rain has three strengths');
 let same=0;for(let i=0;i<200;i++)if(T.rollWeather('sun').k==='sun')same++;ok(!same,'a new roll never repeats the weather it replaces');
 g.wx={k:'rain',lv:2};const back=T.wxRead(T.wxWire());ok(back.k==='rain'&&back.lv===2&&T.wxRead('lava:2')===null&&T.wxRead('rain:99').lv===3,'the weather survives the wire, and nonsense is refused');
 g.hour=12;g.wxN=T.wxNight(12);g.wx={k:'sun',lv:1};g.wxT=0;for(let i=0;i<T.WX.every-5;i++)T.wxStep(1);ok(g.wx.k==='sun','a weather holds for 6 game hours');
 for(let i=0;i<10;i++)T.wxStep(1);ok(g.wx.k!=='sun'&&g.wxT<10,'then new weather rolls without waiting for dawn or dusk (owner report 2026-12-07)');
 g.hour=23;g.wx={k:'sun',lv:1};g.wxT=0;T.wxStep(1);ok(g.wx.k!=='sun','nightfall brings new weather');const nk=g.wx;T.wxStep(60);ok(g.wx===nk,'and that lasts until 6 game hours pass');g.hour=9;g.wx={k:'storm',lv:3};T.wxStep(1);ok(g.wx.k!=='storm','dawn changes it again');
 {const st=g.story;g.story={ci:0};g.hour=12;g.wxN=T.wxNight(12);g.wx={k:'snow',lv:1};g.wxT=0;for(let i=0;i<T.WX.story-5;i++)T.wxStep(1);const held=g.wx.k==='snow';for(let i=0;i<10;i++)T.wxStep(1);ok(T.WX.story===150&&held&&g.wx.k!=='snow','story chapters change the weather every 150 s');g.story=st}
 {let rep=0,free=0;for(let i=0;i<300;i++){g.wx={k:'sun',lv:1};if(T.wxStageRoll().k==='sun')rep++;g.wx={k:'breeze',lv:1};if(T.wxStageRoll().k==='breeze')rep++;g.wx={k:'rain',lv:1};if(T.wxStageRoll().k==='rain')free++}
  ok(!rep&&free>0,'a new stage never repeats the calm weather of the stage before (sun or breeze); other weather can come again')}
 {const rv=mk();s.createRoom(rv,'Necromancer',null,'Villain weather');T.enter(rv);const gv=G();gv.hour=12;gv.wxN=T.wxNight(12);gv.wx={k:'sun',lv:1};gv.wxT=0;for(let i=0;i<T.WX.every+5;i++)T.wxStep(1);
  ok(gv.wx.k!=='sun','a villain\'s stage gets new weather on the same clock as a hero\'s');T.enter(r)}
 // a straight bank: two open land tiles with two open water tiles to the east, and the same the other way
 const at=(x,y)=>y*MW_+x,land=i=>!W.map[i]&&W.ground[i]!==3,wet=i=>!W.map[i]&&W.ground[i]===3;let b=null;
 for(let y=2;y<MH_-2&&!b;y++)for(let x=3;x<MW_-4&&!b;x++)if([-1,0,1].every(d=>land(at(x-1,y+d))&&land(at(x,y+d))&&wet(at(x+1,y+d))&&wet(at(x+2,y+d))))b={x,y};
 ok(!!b,'the first stage has a bank to test');const edge=(b.x+1)*TL,y0=(b.y+.5)*TL,set=(x)=>{p.x=x;p.y=y0;p.jumpT=0;p.jumpP=0;p.sprint=false;p.dashT=0},dt=1/60,v=170*dt;
 set(edge-30);let n2=0;while(p.x+v+T.RIM.pad<edge&&n2++<60)T.walkStep(p,v,0,dt);const stop=p.x;T.walkStep(p,v,0,dt);T.walkStep(p,v,0,dt);ok(p.x===stop&&!(p.jumpT>0),'walking up to the border stops you');
 T.walkStep(p,0,0,dt);ok(!(p.jumpP>0),'letting go forgets the push');
 for(let i=0;i<30&&!(p.jumpT>0);i++)T.walkStep(p,v,0,dt);ok(p.jumpT>0,'pushing on makes you jump by yourself');
 for(let i=0;i<40&&p.jumpT>0;i++)T.walkStep(p,0,0,dt);ok(p.x>edge+T.RIM.pad&&!T.rimAt(p.x,p.y,true),'the jump lands in the water, clear of the border');
 for(let i=0;i<90&&p.x>edge-12;i++)T.walkStep(p,-v,0,dt);ok(p.x<edge,'and the same jump brings you back out');
 set(edge-T.RIM.pad-1);p.sprint=true;T.walkStep(p,v*1.6,0,dt);ok(p.jumpT>0,'running at the border jumps at once');
 /* in third person too (Z-301, owner 2026-12-25: running through a pond did not jump) */{p.pov=true;set(edge-30);for(let i=0;i<60&&!(p.jumpT>0);i++)T.walkStep(p,v,0,dt);const by=p.jumpT>0;for(let i=0;i<40&&p.jumpT>0;i++)T.walkStep(p,0,0,dt);const inn=p.x>edge+T.RIM.pad;set(edge-T.RIM.pad-1);p.sprint=true;T.walkStep(p,v*1.6,0,dt);const run=p.jumpT>0;p.pov=false;p.sprint=false;ok(by&&inn&&run,'and all of it in third person as well: walking on or running takes you in without Space')}
 set(edge-T.RIM.pad-1);for(let i=0;i<30;i++)T.walkStep(p,v*.2,v*.98,dt);ok(!(p.jumpT>0)||p.y>y0+TL,'a light touch only slides along it');
 set(edge-30);for(let i=0;i<30;i++)T.moveBody(p,v,0);ok(p.x>edge,'a dodge or an ability passes over it');
 let stuck=0;for(let a=0;a<16;a++){set(edge-T.RIM.pad-2);const c=Math.cos(a*Math.PI/8)*v,q=Math.sin(a*Math.PI/8)*v,x=p.x,y=p.y;for(let i=0;i<70;i++)T.walkStep(p,c,q,dt);if(Math.hypot(p.x-x,p.y-y)<20)stuck++}ok(!stuck,'no direction leaves a player stuck at a border');
}
/* ---------- The uphill jump (Z-354 step 4) ---------- */
{const r=mk(),p=s.createRoom(r,'Patriot',null,'Leap');T.enter(r);const g=G(),L=T.LEAP,J=T.JUMP,dt=1/120,near=(a,b,e)=>Math.abs(a-b)<=e;p.pov=true;let full=null,flat=null;
 const reset=(x,y,a,tier)=>{Object.assign(p,{x,y,lz:0,lv:0,pk:0,lg:0,rnT:0,jcT:0,landT:0,jumpT:0,ovT:0,ovN:0,fz:0,cl:0,slam:0,hop:0,moving:tier>=0,moveA:a,sprint:tier>0,sprintT:[0,0,2,3][Math.max(0,tier)]})};
 const jump=(x,y,a,tier,v=200)=>{reset(x,y,a,tier);T.jumpOff(p);const g0=p.lg,x0=p.x,y0=p.y;let top=0,t=0;while((p.lz>0||p.lv>0)&&t<300){T.walkStep(p,Math.cos(a)*v*dt,Math.sin(a)*v*dt,dt);T.jumpStep(p,dt);top=Math.max(top,p.lz);t++}return{g:g0,top,way:Math.hypot(p.x-x0,p.y-y0),t:t*dt}};
 const clear=(x,y,a)=>{for(let d=0;d<260;d+=10)for(const s of[-14,0,14]){const X=x+Math.cos(a)*d-Math.sin(a)*s,Y=y+Math.sin(a)*d+Math.cos(a)*s;if(T.blocked(X,Y,14)||T.hardIn(X,Y,16)||T.wetAt(X,Y))return false}return true};
 T.G.p=p;T.enterStage(2);g.enemies=[];for(const h of g.w.hills)for(let y=h.y-h.b;y<h.y+h.b&&!full;y+=20)for(let x=h.x-h.a;x<h.x+h.a&&!full;x+=20)for(let k=0;k<16&&!full;k++){const a=k*Math.PI/8,c=Math.cos(a)*20,q=Math.sin(a)*20;if((T.hillZ(x+c,y+q)-T.hillZ(x,y))/20>=L.steep&&clear(x,y,a))full={x,y,a}}
 for(let y=400;y<4000&&!flat;y+=40)for(let x=400;x<5800&&!flat;x+=40)if(clear(x,y,0)&&T.hillZ(x,y)===0&&T.hillZ(x+20,y)===0&&T.hillZ(x+260,y)===0)flat={x,y,a:0};
 ok(full&&flat,'a steep hill and flat ground to test the jump on');const H=J.v*J.v/(2*J.g),f=jump(flat.x,flat.y,0,3),u=jump(full.x,full.y,full.a,3);
 ok(f.g===0&&near(f.top,H,.2)&&near(f.way,200*J.air*2*J.v/J.g,3),'on flat ground a running jump is exactly as before ('+f.top.toFixed(1)+' high, '+f.way.toFixed(0)+' far)');
 ok(u.g===1&&near(u.top/f.top,1+L.higher,.01)&&near(u.way/f.way,1+L.farther,.02),'running up a steep hill: '+u.top.toFixed(1)+' high, '+u.way.toFixed(0)+' far ('+(u.top/f.top).toFixed(2)+' and '+(u.way/f.way).toFixed(2)+' times)');
 const G0=(a,t)=>{reset(full.x,full.y,a,t);return T.leapGain(p)};ok(G0(full.a+Math.PI,3)===0&&G0(full.a,-1)===0&&G0(full.a,0)===0,'downhill, standing and at a walk give nothing');
 ok(G0(full.a,1)>.3&&G0(full.a,1)<1&&G0(full.a,2)===1,'the first moment of a run gives a part ('+G0(full.a,1).toFixed(2)+'), a full run all');p.s.speed*=3;ok(G0(full.a,3)===1,'whoever is made faster gets no more than all');p.s.speed/=3;
 {reset(full.x,full.y,full.a,3);T.jumpStep(p,.05);p.sprint=false;p.sprintT=0;T.jumpStep(p,.15);const a=T.leapGain(p);T.jumpStep(p,.3);ok(a===1&&T.leapGain(p)===0,'the run counts for a moment after Shift is let go (Shift and Space together dodge), and then no more')}
 let most=0,n=0;for(let st=1;st<=10;st++){T.G.p=p;T.enterStage(st);for(const h of g.w.hills)for(let i=0;i<400;i++){reset(h.x+(i%20/10-1)*h.a,h.y+((i/20|0)/10-1)*h.b,i*.7,3);const k=T.leapGain(p);if(k>0)n++;most=Math.max(most,k);if(!(k>=0&&k<=1))throw Error('gain '+k)}}ok(most===1&&n>500,'on every hill it stays between nothing and all');
 reset(full.x,full.y,full.a,3);p.lg=1;p.lz=H*(1+L.higher);ok(near(T.leapH(p),H,1e-6),'what stands in the way is measured against today\'s height, so it opens no new ways');p.lz=p.lg=0;
 {let n=0,bad=0;for(let st=1;st<=10;st++){T.G.p=p;T.enterStage(st);g.enemies=[];for(const h of g.w.hills)for(let i=0;i<60;i++){const a=i*2.4,x=h.x+Math.cos(i*1.7)*h.a*(i%10)/10,y=h.y+Math.sin(i*1.7)*h.b*(i%10)/10;if(T.blocked(x,y,p.r)||T.hardIn(x,y,p.r)||T.wetAt(x,y))continue;const q=jump(x,y,a,3,300);if(!(q.g>0))continue;n++;if(T.blocked(p.x,p.y,p.r-1))bad++}}ok(n>150&&!bad,'on all ten stages nobody lands inside anything after it ('+n+' leaps)')}
 ok(H*(1+L.higher)<T.DROP.safe,'landing from it does not hurt')}
/* ---------- Over low land: a jump, and a slide above it (owner 2027-01-01) ---------- */
{const r=mk(),p=s.createRoom(r,'Patriot',null,'Over');T.enter(r);const g=G(),O=T.OVER,dt=1/60,v=170*dt;let runs=0,over=0,bad=[],high=0,cliff=0,short=0,top=0,deep=0,late=0;p.pov=true;
 const open=(x,y)=>!g.w.map[y*MW+x],put=(x,y)=>{Object.assign(p,{x,y,lz:0,lv:0,pk:0,jcT:0,landT:0,jumpT:0,jumpP:0,ovT:0,ovP:0,dashT:0,fz:0,cl:0,stam:undefined,slam:0,hop:0});p.hp=p.s.maxHp};let MW=0,MH=0;
 for(let n=1;n<=10;n++){T.G.p=p;T.enterStage(n);g.enemies=[];MW=T.mapSize()[0];MH=T.mapSize()[1];const F=g.w.fall,reach=new Uint8Array(MW*MH),Q=[(g.safe.y/40+2|0)*MW+(g.safe.x/40|0)];reach[Q[0]]=1;for(let h=0;h<Q.length;h++)for(const d of[1,-1,MW,-MW]){const k=Q[h]+d;if(!reach[k]&&!g.w.map[k]){reach[k]=1;Q.push(k)}}
  for(let y=4;y<MH-4;y++)for(let x=4+(y*3+n)%5;x<MW-4;x+=5)for(const[a,b]of[[1,0],[0,1],[-1,0],[0,-1]]){if(!open(x,y)||open(x+a,y+b)||g.w.ground[y*MW+x]===3)continue;const X=(x+.5)*40,Y=(y+.5)*40;if(T.blocked(X,Y,p.r)||T.hardIn(X,Y,p.r))continue;
   put(X,Y);runs++;if(!T.doJump()){bad.push('no jump');continue}let went=0,mid=0,t=0;for(;t<200;t++){T.jumpStep(p,dt);if(t>6&&!(p.lz>0||p.lv>0))break;T.walkStep(p,a*v,b*v,dt);if(p.ovT>0)went=1;const tx=p.x/40|0,ty=p.y/40|0;if(!open(tx,ty)){mid=Math.max(mid,p.lz);if(!T.lowTile(tx,ty))deep++}}
   if(t>150)late++;if(T.blocked(p.x,p.y,p.r)||!reach[(p.y/40|0)*MW+(p.x/40|0)])bad.push(n+':'+x+','+y);if(went){over++;top=Math.max(top,mid);if(mid<O.h-.01)short++}
   else if(!open(p.x/40|0,p.y/40|0))bad.push('in '+n+':'+x+','+y);
   if(F&&Math.abs(x+a-F.x)<=F.cliff&&y+b<=F.face){cliff+=went}if([-1,0,1].every(i=>[1,2,3,4,5].every(k=>!open(x+a*k+(a?0:i),y+b*k+(b?0:i)))))high+=went}}
 console.log('over low land: '+over+' of '+runs+' jumps into land go over it');
 ok(over>300,'on all ten stages a jump carries you over low land ('+over+' of '+runs+')');ok(!bad.length,'nobody ends inside the land or cut off from the haven '+bad.slice(0,5));ok(!deep,'nobody is ever above land that is not low ('+deep+')');ok(!high&&!cliff,'high land and the waterfall stop you as before ('+high+', '+cliff+')');ok(!late,'every slide ends ('+late+')');ok(!short&&top<=62,'the slide clears the land and stays low ('+Math.round(top)+')');
 /* a wall found for the rest: one tile thick, open behind */let w=null;T.enterStage(1);g.enemies=[];for(let y=5;y<MH-5&&!w;y++)for(let x=5;x<MW-5&&!w;x++)if([-1,0,1].every(k=>open(x-2,y+k)&&open(x-1,y+k)&&g.w.ground[(y+k)*MW+x-1]!==3&&open(x+1,y+k)&&open(x+2,y+k))&&!open(x,y)&&T.lowTile(x,y)&&!T.hardIn((x-1)*40,(y+.5)*40,20)&&!T.hardIn((x+2)*40,(y+.5)*40,20))w={x,y};
 if(w){const y=(w.y+.5)*40,x0=w.x*40-p.r*.8-1;put(x0,y);for(let i=0;i<90;i++)T.walkStep(p,v,0,dt);ok(p.x<w.x*40&&!(p.ovT>0),'walking into it does nothing in third person');
  p.pov=false;put(x0,y);let n=0;for(let i=0;i<140;i++){T.jumpStep(p,dt);if(p.ovT>0)n++;T.walkStep(p,p.x<w.x*40+70?v:0,0,dt)}ok(n>3&&p.x>w.x*40+40&&!(p.lz>0),'in the views without a jump, pushing into it takes you over');
  put(x0,y);for(let i=0;i<12;i++)T.walkStep(p,v,0,dt);T.walkStep(p,0,0,dt);for(let i=0;i<12;i++)T.walkStep(p,v,0,dt);ok(!(p.lv>0)&&p.x<w.x*40,'a short push does not');p.pov=true;
  put(x0,y);T.doJump();for(let i=0;i<60&&!(p.ovT>0);i++){T.jumpStep(p,dt);T.walkStep(p,v,0,dt)}ok(p.ovT>0,'the slide begins');for(let i=0;i<60;i++)T.jumpStep(p,dt);ok(!T.blocked(p.x,p.y,p.r)&&p.x>w.x*40,'letting go of the key does not leave you on top');
  put(x0,y);T.doJump();for(let i=0;i<60&&!(p.ovT>0);i++){T.jumpStep(p,dt);T.walkStep(p,v,0,dt)}for(let i=0;i<4;i++)T.jumpStep(p,dt);p.dive={n:1,t:.3,d:1};T.jumpStep(p,dt);p.dive=null;ok(!T.blocked(p.x,p.y,p.r)&&!(p.ovT>0),'whatever ends it puts you beside the land, not in it')}else ok(false,'a thin wall to test with')}
{const r=mk();s.createRoom(r,'Detective',null,'D');T.enter(r);const all=Object.values(T.SIDE_QUESTS).flat(),word={gather:/Walk over each/,cleanse:/Stand beside each one for [\d.]+ seconds/,bounty:/defeat/,rescue:/back to the haven/,deliver:/marked spot/,hold:/inside the ring for \d+ seconds/};
 ok(all.every(q=>{const t=T.sideTask(q.id);return word[q.kind].test(t)&&(!q.n||t.includes(' '+q.n+' '))&&(q.kind!=='bounty'||t.includes(q.item.replace(/^The /,'')))}),'every quest giver asks for exactly what the quest counts');
 ok(all.every(q=>q.yes&&q.no&&q.mid&&q.won)&&new Set(all.map(q=>q.won)).size===30,'every quest giver has words of their own for yes, no, waiting and done')}
{const r=mk();s.createRoom(r,'Firefighter',null,'K');r.ev=[];T.enter(r);T.shake(5);const one=JSON.stringify(r.ev);T.quake(5);const two=JSON.stringify(r.ev);ok(one.includes('["k",5]')&&!one.includes('["k",5,1]'),'an ability sends a shake the browser may ignore');ok(two.includes('["k",5,1]'),'a boss sends one it never ignores')}

/* ---------- Treasure chests and the secret stash's gun (owner request 2026-12-07) ---------- */
{const C=T.CHEST,H=T.HELLGUN,L=T.LOOTBOX,hyp=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
 const r=mk(),p=s.createRoom(r,'Detective',null,'Loot');T.enter(r);const stepR=(k=1)=>{for(let i=0;i<k;i++){s.step(r,1/30)}};const g=G(),chests=()=>g.loot.filter(l=>l.kind==='chest');
 ok(chests().length===10,'a solo stage hides 10 chests');
 ok(chests().every(l=>!T.blocked(l.x,l.y,16)&&hyp(l,g.safe)>=C.safe&&hyp(l,g.gate)>=C.gate&&g.w.ground[(l.y/40|0)*MW_+(l.x/40|0)]!==3),'chests stand on dry open ground, away from the haven and the gate');
 ok(chests().every(a=>chests().every(b=>a===b||hyp(a,b)>=C.gap)),'chests are scattered, never bunched together');
 const hid=chests().filter(l=>l.hid),seen=chests().filter(l=>!l.hid);ok(hid.length>=3&&seen.length>=3&&hid.every(l=>T.wallsNear(l.x/40|0,l.y/40|0)>=4)&&seen.every(l=>T.wallsNear(l.x/40|0,l.y/40|0)===0),'some are tucked into corners and alleys, the rest stand in plain sight');
 const q2=s.addPlayer(r,'Firefighter',null,'Loot2');T.enter(r);ok(chests().length===15,'a second player brings 5 more chests');
 const q3=s.addPlayer(r,'Ranger',null,'Loot3'),q4=s.addPlayer(r,'Sage',null,'Loot4');T.enter(r);T.enterStage(2);ok(chests().length===25,'a party of four finds 25 chests on the next stage');
 for(const q of [q4,q3,q2])s.removePlayer(r,q);T.enter(r);T.enterStage(1);ok(chests().length===10,'back to 10 for one player');
 // the loot table
 ok(Math.abs(L.reduce((s,x)=>s+x.w,0)-100)<1e-9&&L.every((x,i)=>!i||(x.w<=L[i-1].w&&x.tier>=L[i-1].tier)),'nine loots whose chances add up to 100%, rarer ones in higher tiers');
 const cnt={},hc={};for(let i=0;i<40000;i++){const a=T.lootRoll(false).id,b=T.lootRoll(true);cnt[a]=(cnt[a]||0)+1;if(b.tier>=2)hc.rare=(hc.rare||0)+1;if(T.lootRoll(false).tier>=2)hc.base=(hc.base||0)+1}
 ok(L.every(x=>Math.abs(cnt[x.id]/40000-x.w/100)<.012),'each loot comes up about as often as its chance');
 ok(hc.rare>hc.base*1.4/* it is 1.55; at 1.5 pure luck failed it now and then */,'a hidden chest holds the rarer loots more often ('+(hc.rare/400).toFixed(1)+'% against '+(hc.base/400).toFixed(1)+'%)');
 const rollN=200000;let sec=0;g.loot=g.loot.filter(l=>l.kind!=='hgun'&&!(l.kind==='chest'&&l.secret));g.players.forEach(q=>q.hg=0);let secH=0;for(let i=0;i<rollN;i++){if(T.stashRoll(0))sec++;if(T.stashRoll(1))secH++}
 ok(Math.abs(C.secret-1/30)<1e-9&&Math.abs(sec/rollN-1/30)<.003,'a chest in plain sight is a secret stash 1 time in 30 ('+(sec/rollN*100).toFixed(2)+'%)');
 ok(Math.abs(C.secretHid-1/20)<1e-9&&Math.abs(secH/rollN-1/20)<.003,'a hidden chest is a secret stash 1 time in 20 ('+(secH/rollN*100).toFixed(2)+'%)');
 {const keep=C.secret,keepH=C.secretHid;C.secret=C.secretHid=1;g.loot=[];T.chestSpawn(10);const n=chests().filter(l=>l.secret).length;C.secret=keep;C.secretHid=keepH;ok(n===1&&chests().find(l=>l.secret).tier===4,'even at certain odds only one secret stash appears while it is unopened')}
 // opening a chest
 g.loot=[];g.enemies=[];p.x=g.safe.x;p.y=g.safe.y;const box=(id,x,y)=>{const l={kind:'chest',x,y,t:0,tier:T.lootOf(id).tier,secret:0,hid:0,f:1.57,in:id};g.loot.push(l);return l};
 let c1=box('boots',p.x+12,p.y);r.ev=[];stepR(1);ok(c1.o===1&&c1.got==='boots'&&c1.in===undefined&&p.bootsT>29,'walking into a chest opens it and gives what is inside');
 ok(r.ev.some(v=>v.e.join()==='s,chest,'+p.id),'a chest makes its own sound as it opens, and says who opened it');
 {const ai=s.addPlayer(r,'Firefighter',null,'Bot');T.enter(r);ai.ai=true;const c2=box('copper',ai.x,ai.y);g.p=ai;T.chestStep(c2);ok(!c2.o,'a helper bot never takes the treasure');s.removePlayer(r,ai);T.enter(r)}
 stepR(Math.round(C.stay*30)+5);ok(!g.loot.includes(c1),'an open chest goes away after a few seconds');
 {g.p=p;const r2=box('iron',p.x+12,p.y);r.ev=[];stepR(1);ok(r.ev.some(v=>v.e[0]==='s'&&v.e[1]==='chest_rare'),'a rare chest has a brighter sound')}
 // each effect
 g.p=p;const give=id=>T.lootGive(p,T.lootOf(id));
 for(const [id,n] of [['copper',50],['stash',250],['royal',1000]]){const g0=p.gold;give(id);ok(p.gold===g0+n,T.lootOf(id).n+' gives '+n+' gold')}
 p.hp=p.s.maxHp*.2;p.webT=3;p.blindT=2;p.toxin=40;p.rust=30;p.stunT=0;give('vital');ok(Math.abs(p.hp-p.s.maxHp*.55)<1e-6&&!p.webT&&!p.blindT&&!p.toxin&&!p.rust,'Vitality Draught gives back 35% of life and clears minor ailments');
 {const sp0=p.sp;give('tome');ok(p.sp===sp0+1,'Tome of Novice gives a skill point')}
 for(const [id,k,t] of [['boots','bootsT',30],['iron','ironT',30],['fang','fangT',25],['ember','emberT',20]]){p[k]=0;give(id);const a=p[k];T.lootTick(p,t-1);const b=p[k];T.lootTick(p,2);ok(a===t&&b>0&&p[k]===0,T.lootOf(id).n+' lasts '+t+' seconds')}
 {p.bootsT=0;const v0=T.paceOf(p,false,false);p.bootsT=10;const v1=T.paceOf(p,false,false);p.bootsT=0;ok(Math.abs(v1/v0-1.2)<1e-9,'Swift Boots Charm: 20% faster')}
 {const hit=()=>{p.inv=0;p.hp=p.s.maxHp;const h=p.hp;g.p=p;T.hurtPlayer(40);return h-p.hp};p.ironT=0;const d0=hit();p.ironT=10;const d1=hit();p.ironT=0;ok(Math.abs(d1/d0-.75)<1e-6,'Iron Skin Tonic: 25% less damage taken')}
 {p.hp=p.s.maxHp*.5;const h0=p.hp;p.fangT=0;T.lifeSteal(p,100);const none=p.hp-h0;p.fangT=5;T.lifeSteal(p,100);ok(none===0&&Math.abs(p.hp-h0-10)<1e-6,'Vampiric Fang: hits heal 10% of their damage');p.fangT=0}
 {const foe={kind:'rival',x:p.x+500,y:p.y,r:14,hp:1e9,maxHp:1e9,ang:0,kx:0,ky:0,a:{},name:'Cultist'};g.enemies=[foe];const c0=p.s.crit,sum=[0,0];p.s.crit=1;g.p=p;
  for(let i=0;i<4000;i++)for(const k of [0,1]){p.emberT=k*5;foe.hp=1e9;foe.statusT=0;foe.statusType=undefined;T.hitEnemy(foe,100,0,0,true);sum[k]+=1e9-foe.hp}p.s.crit=c0;p.emberT=0;
  ok(Math.abs(sum[1]/sum[0]-1.3)<.01,"Berserker's Ember: critical hits deal 30% more ("+(sum[1]/sum[0]).toFixed(3)+'x)')}
 // the secret stash and the gun
 g.loot=[];g.enemies=[];p.hp=p.s.maxHp;p.x=g.safe.x;p.y=g.safe.y;p.weapon=p.weapons.includes('pistol')?'pistol':p.weapons[p.weapons.length-1];const before=p.weapon;
 const st={kind:'chest',x:p.x+12,y:p.y,t:0,tier:4,secret:1,hid:0,f:1.57,in:'gun'};g.loot.push(st);r.ev=[];stepR(1);const lying=g.loot.find(l=>l.kind==='hgun');
 ok(st.o&&lying&&lying.ammo===10000&&g.banner&&/Secret stash/.test(g.banner.a)&&r.ev.some(v=>v.e[0]==='s'&&v.e[1]==='stash'),'a secret stash opens with its own sound and leaves the gun lying with 10,000 rounds');
 ok(!T.stashRoll(),'no second secret stash can roll while the gun is in the world');
 p.x=lying.x+200;p.y=lying.y;g.p=p;ok(!T.gunUse()&&!T.hellOn(p),'the gun cannot be taken from afar');
 p.x=lying.x+10;p.y=lying.y;p.actions.push({n:'gun'});r.ev=[];stepR(1);ok(T.hellOn(p)&&p.hg===10000&&p.weapon==='hellfire'&&!g.loot.some(l=>l.kind==='hgun')&&r.ev.some(v=>v.e[0]==='s'&&v.e[1]==='hgpick'),'the use key takes it, with its own sound');
 g.p=p;T.equipWeapon('fists');ok(p.weapon==='hellfire','no swapping weapons while holding it');
 {const sv=s.saveOf(p);ok(sv.weapon===before,'it is never saved: a save keeps the weapon held before')}
 // hold to fire
 g.enemies=[];g.shots=[];p.input.ax=p.x+300;p.input.ay=p.y-22;p.input.l=true;r.ev=[];const h0=p.hg;let shots=0;for(let i=0;i<30;i++){s.step(r,1/30);shots+=g.shots.filter(x=>x.hell&&!x.counted&&(x.counted=1)).length}
 const fired=h0-p.hg,kicks=r.ev.filter(v=>v.e[0]==='k'&&v.e[2]===2);
 ok(fired>=9&&fired<=11&&shots===fired,'holding attack fires about 10 rounds a second ('+fired+' in 1 s), each taking a round');
 ok(g.shots.filter(x=>x.hell).every(x=>x.fx==='hellfire'&&Math.abs(Math.atan2(x.vy,x.vx)-p.face)<=H.spread+1e-6),'the rounds are fiery, with slight spread');
 ok(kicks.length>=9&&kicks.every(v=>v.to===p.id&&v.e[1]<=1),'each round gives the shooter, and only the shooter, a slight shake');
 ok(r.ev.filter(v=>v.e[0]==='c'&&v.e[1]==='p'+p.id&&v.e[2]==='attack'&&v.e[3]==='hgfire').length===fired,'each round has the gun\'s firing sound');
 p.input.l=false;r.ev=[];const h1=p.hg;stepR(15);ok(p.hg===h1,'letting go stops the fire');
 {p.timeBuffT=5;p.fastT=5;p.input.l=true;const h=p.hg;stepR(30);p.input.l=false;const n2=h-p.hg;p.timeBuffT=0;p.fastT=0;stepR(5);ok(n2>=9&&n2<=11,'haste does not change its rate ('+n2+' in 1 s under a time buff and a Fast Pill)')}
 // burning rounds
 {g.shots=[];T.enter(r);const e2={kind:'rival',x:p.x+90,y:p.y,r:14,hp:5000,maxHp:5000,ang:Math.PI,kx:0,ky:0,a:{},name:'Cultist',aware:true,cd:9};g.enemies=[e2];p.input.ax=e2.x;p.input.ay=e2.y-22;p.input.l=true;r.ev=[];let hit=false;for(let i=0;i<20&&!hit;i++){e2.x=p.x+90;e2.y=p.y;e2.cd=9;s.step(r,1/30);hit=e2.hbT>0}p.input.l=false;
  ok(hit&&r.ev.some(v=>v.e[0]==='s'&&v.e[1]==='hghit')&&r.ev.some(v=>v.e[0]==='f'&&v.e[1].k==='hgHit'),'a round sets its target burning, with a fiery hit and embers');
  const hp0=e2.hp;for(let i=0;i<30;i++){e2.x=p.x+90;e2.y=p.y;e2.cd=9;s.step(r,1/30)}ok(e2.hp<hp0&&e2.hbT<H.burn.t,'the burn keeps hurting after the shooting stops');
  for(let i=0;i<120;i++){e2.cd=9;s.step(r,1/30)}ok(!(e2.hbT>0),'and goes out after 3 seconds')}
 {T.enter(r);T.summonBoss();const b=g.boss;b.x=p.x+120;b.y=p.y;g.enemies=[b];g.p=p;r.ev=[];const sh={x:b.x,y:b.y-22,vx:-1,vy:0,dmg:5,hell:1};T.hellIgnite(b,sh,p);
  ok(b.hbT===H.burn.t,'bosses burn too');g.enemies=[];g.boss=null}
 // running out
 g.enemies=[];g.shots=[];p.hg=3;p.input.ax=p.x+300;p.input.ay=p.y-22;p.input.l=true;r.ev=[];stepR(15);p.input.l=false;
 ok(p.hg===0&&!T.hellOn(p)&&p.weapon===before&&!g.loot.some(l=>l.kind==='hgun')&&r.ev.some(v=>v.e[0]==='s'&&v.e[1]==='hgout'),'at 0 rounds the gun is gone for good and the old weapon is back');
 ok(!T.gunInWorld(),'and a new secret stash can roll again');
 // dropping, falling, leaving
 g.loot=[];g.loot.push({kind:'hgun',x:p.x+8,y:p.y,t:0,ammo:500});g.p=p;T.gunUse();ok(p.hg===500,'a dropped gun keeps the rounds it had');
 g.p=p;T.gunUse();const d1=g.loot.find(l=>l.kind==='hgun');ok(d1&&d1.ammo===500&&!T.hellOn(p)&&p.weapon===before,'the same key drops it where you stand');
 g.p=p;T.gunUse();p.inv=0;g.p=p;T.hurtPlayer(1e6);ok(!T.hellOn(p)&&g.loot.some(l=>l.kind==='hgun'&&l.ammo===500),'a player who falls drops it');
 {const q=s.addPlayer(r,'Ranger',null,'Leaver');T.enter(r);g.loot=g.loot.filter(l=>l.kind!=='hgun');g.loot.push({kind:'hgun',x:q.x,y:q.y,t:0,ammo:77});g.p=q;T.gunUse();ok(T.hellOn(q),'another player can take it');s.removePlayer(r,q);T.enter(r);ok(g.loot.some(l=>l.kind==='hgun'&&l.ammo===77),'a player who leaves leaves it on the ground')}
 // what each browser is told
 {const sync=require('./sync'),known=sync.newClient();p.deadT=0;p.respawnT=0;g.loot.push({kind:'chest',x:p.x+30,y:p.y,t:0,tier:2,secret:0,hid:0,f:1.57,in:'royal'});const out=sync.snapshot(r,p,known,1),ls=out.l?out.l[0]:[];
  ok(ls.some(o=>o.kind==='chest')&&ls.every(o=>o.in===undefined),'a closed chest\'s contents are never sent to the browser');
  ok(ls.some(o=>o.kind==='hgun'&&o.ammo===77),'the lying gun and its rounds are')}
}
/* ---------- Solid bodies and the haven castle (owner requests 2026-12-10) ---------- */
{const r=mk(),p=s.createRoom(r,'Detective',null,'Solid'),q=s.addPlayer(r,'Guardian',null,'Solid2');T.enter(r);const g=G();g.enemies=[];g.npcs=[];g.spawnT=g.villT=1e9;
 const st=(k=1)=>{for(let i=0;i<k;i++){s.step(r,1/30);r.ev.length=0}};const H=T.HAVEN;
 ok(H.w===620&&H.d===500&&H.door>=2*14*2,'the haven castle is one great hall, 620 by 500, with a door two players wide');
 const ids=[0,1,2,3].map(i=>({x:g.safe.x+60-i*30,y:g.safe.y+30,r:14}));ok(ids.every(o=>T.havenInside(o)&&!T.blocked(o.x,o.y,14))&&ids.every((a,i)=>ids.every((b,j)=>i===j||Math.hypot(a.x-b.x,a.y-b.y)>=a.r+b.r+T.BODY.gap)),'four players start inside the castle without touching each other or a wall');
 {let bad=0;for(let k=0;k<6;k++){const w=T.genCitySeeded(1000+k*7919),sx=(w.start.x+6)*40,sy=(w.start.y+5)*40;for(let y=sy-H.d/2;y<sy+H.d/2;y+=20)for(let x=sx-H.w/2;x<sx+H.w/2;x+=20){const c=(y/40|0)*MW_+(x/40|0);if(w.map[c]||w.ground[c]===3)bad++}}ok(bad===0,'the castle floor is open, dry ground on every map ('+bad+' blocked samples in 6 maps)')}
 // out in the open for the push tests, towards the middle of the map: south of a castle at the bottom edge there is none left
 const at=(o,x,y)=>{o.x=x;o.y=y};const ox=g.safe.x+700,oy=g.safe.y+(g.safe.y>MH_*20?-500:500);flat(ox,oy);at(p,ox,oy);at(q,ox-400,oy);p.input={s:0,x:0,y:0,ax:0,ay:0,l:false,r:false,sp:false};q.input=Object.assign({},p.input);
 const mob=T.spawnMob(0,{x:ox+60,y:oy},false);mob.sp=0;mob.stunT=0;mob.cd=99;mob.aware=false;mob.hp=mob.maxHp=1e6;
 p.input.x=1;st(45);p.input.x=0;const dm=Math.hypot(p.x-mob.x,p.y-mob.y);ok(dm>=p.r+mob.r-1,'walking into a minion stops at its body instead of passing through ('+dm.toFixed(1)+' apart, '+(p.r+mob.r)+' to touch)');
 g.enemies=[];const B={kind:'boss',x:ox+60,y:oy,r:40,hp:1e6,maxHp:1e6,sp:60};g.enemies.push(B);at(p,ox+40,oy);for(let i=0;i<10;i++){p.x+=4;T.bodyStep()}ok(B.x===ox+60&&B.y===oy&&Math.hypot(p.x-B.x,p.y-B.y)>=p.r+B.r-1,'a boss cannot be pushed or walked through');
 g.enemies=[];const e2=T.spawnMob(0,{x:ox+20,y:oy},false);e2.sp=1;e2.stunT=0;e2.aware=false;e2.hp=e2.maxHp=1e6;at(p,ox,oy);T.bodyStep();ok(Math.hypot(p.x-e2.x,p.y-e2.y)>=p.r+e2.r-.01&&e2.x>ox+20&&p.x<ox,'an overlap parts both bodies, along the line between them');
 g.enemies=[];at(q,ox+10,oy);at(p,ox,oy);for(let i=0;i<3;i++)T.bodyStep();ok(Math.abs(Math.hypot(p.x-q.x,p.y-q.y)-(p.r+q.r+T.BODY.gap))<.01&&Math.abs((ox-p.x)-(q.x-ox-10))<.01,'two players part evenly within a few steps (at most '+T.BODY.max+' a step, so it is a push, not a jump)');
 at(q,ox+10,oy);at(p,ox,oy);p.dashT=.2;T.bodyStep();ok(p.x===ox&&q.x===ox+10,'a dodge passes through bodies, so a crowd cannot trap you');p.dashT=0;
 {const W=g.w,tx=(ox/40|0)+3,ty=oy/40|0;W.map[ty*MW_+tx]=1;const wx=tx*40-14-1;at(p,wx,oy);const e3=T.spawnMob(0,{x:wx-6,y:oy},false);e3.sp=1;e3.stunT=0;e3.aware=false;T.bodyStep();ok(!T.blocked(p.x,p.y,p.r),'a push never puts anyone into a wall');W.map[ty*MW_+tx]=0;g.enemies=[]}
 {g.enemies=[];at(q,ox,oy);at(p,ox+200,oy);p.tpT=0;g.p=p;p.actions.push({n:'tp',v:q.id});st(1);const d=Math.hypot(p.x-q.x,p.y-q.y);ok(d>=p.r+q.r+T.BODY.gap-.01&&d<120,'Teleport lands you beside your teammate, clear of their body')}
}
// Camera Phase 7 (VOXEL_CAMERA_PLAN B2): how enemies react. Minions fully, elites less, bosses never thrown, pulled or frozen.
{const r=mk(),p=s.createRoom(r,'Prodigy',null,'Thrower');T.enter(r);const g=G();g.enemies=[];g.spawnT=1e9;g.p=p;const C=T.CC,dt=1/30;
 const foe=(dx,dy,o={})=>{const e=T.spawnMob(0,{x:p.x+dx,y:p.y+dy},false);Object.assign(e,{hp:1e6,maxHp:1e6,cd:99,aware:false,kx:0,ky:0,sp:80},o);e.mob=o.mob;if(o.boss)e.kind='boss';delete e.boss;return e};
 const fly=e=>{let top=0,n=0;while((e.airT>0||n===0)&&n<200){T.ccStep(e,dt);top=Math.max(top,e.az||0);n++}return{top,t:n*dt}};
 {const e=foe(60,0);ok(T.throwFoe(e,1)&&e.airT>0,'a minion is thrown up');const m=e.airM,f=fly(e);ok(Math.abs(m-.9)<1e-9&&f.top>=85&&f.top<=90&&e.az===0&&e.stunT>=C.air.getUp-1e-9,'a full-power throw lifts 90 for 0.9 s, lands, then a 0.35 s get-up (top '+f.top+')')}
 {const e=foe(60,0,{mob:'strong'});ok(T.ccTier(e)===1&&!T.throwFoe(e,1)&&T.throwFoe(e,1),'an elite needs two throws')}
 {const b=foe(90,0,{boss:1});b.staggerT=3;ok(!T.throwFoe(b,1)&&!T.pullFoe(b,p.x,p.y)&&!T.freezeFoe(b)&&!(b.airT>0)&&!(b.pullT>0)&&!(b.frozenT>0)&&b.slowT>0,'a boss is never thrown, pulled or frozen, even in its stagger break; a freeze slows it instead')}
 {const e=foe(60,0);e.fin={b:0};ok(!T.throwFoe(e,1)&&!T.freezeFoe(e),'nothing in a final attack is thrown or frozen (the villain rules come first)')}
 {const e=foe(60,0);T.throwFoe(e,0);const a=e.airM;ok(T.ccJuggle(e)&&T.ccJuggle(e)&&!T.ccJuggle(e)&&Math.abs(e.airM-a-.5)<1e-9,'a hit in the air keeps a minion up 0.25 s longer, at most twice a throw')}
 {const e=foe(60,0);T.throwFoe(e,0);const t1=e.airM;fly(e);e.stunT=0;T.throwFoe(e,0);const t2=e.airM;for(let i=0;i<6;i++)T.throwFoe(e,0)||0;e.airT=0;e.ccR=5;T.throwFoe(e,0);
  ok(Math.abs(t1-.6)<1e-9&&t2<t1&&Math.abs(e.airM-.6*C.res.floor)<1e-9,'control fades with use: the second throw is shorter ('+t2.toFixed(2)+' s), never below 30%');
  e.airT=0;e.az=0;const r0=e.ccR;T.ccStep(e,1);ok(Math.abs(e.ccR-(r0-C.res.fade))<1e-9,'resistance fades by 0.2 a second')}
 {const e=foe(200,0),m=foe(200,40,{mob:'strong'});T.pullFoe(e,p.x,p.y);T.pullFoe(m,p.x,p.y);const x0=m.x;for(let i=0;i<30;i++){T.ccStep(e,dt);T.ccStep(m,dt)}
  ok(Math.abs(Math.hypot(e.x-p.x,e.y-p.y)-C.pull.stop)<1||e.pullT===0,'a pull drags a minion in and stops 20 short ('+Math.hypot(e.x-p.x,e.y-p.y).toFixed(1)+')');ok(m.pullS===C.pull.speed/2&&m.x<x0,'elites are pulled at half speed')}
 {const e=foe(60,0),m=foe(60,30,{mob:'strong'});T.freezeFoe(e);T.freezeFoe(m);ok(Math.abs(e.frozenT-1.5)<1e-9&&Math.abs(m.frozenT-.75)<1e-9,'frozen solid: 1.5 s for a minion, 0.75 s for an elite');
  T.hitEnemy(e,10,0,0,true);ok(e.frozenT===0&&g.fx.some(f=>f.k==='kit'&&f.p==='ice'),'a heavy hit ends a freeze early with a shatter burst');
  const t=foe(60,-30);t.frozenT=2;t.tsBy=p.id;T.hitEnemy(t,10,0,0,true);ok(t.frozenT===2,'Time Stop keeps its own rules')}
 {const W=g.w,ox=p.x,oy=p.y,tx=(ox/40|0)+4,ty=oy/40|0;for(let j=-2;j<=2;j++)W.map[(ty+j)*MW_+tx]=1;const e=foe(tx*40-ox-40,0);e.lastD=100;e.kx=900;e.ky=0;const hp=e.hp;
  for(let i=0;i<10&&!(e.stunT>0);i++){s.step(r,dt);r.ev.length=0}
  ok(e.stunT>0&&hp-e.hp>=15&&hp-e.hp<=16,'a minion knocked into a wall fast is stunned and takes 15% of the last hit ('+(hp-e.hp)+')');for(let j=-2;j<=2;j++)W.map[(ty+j)*MW_+tx]=0;
  const k=foe(30,0);k.hp=5;k.lastD=1e4;T.ccSlam(k,999);ok(k.hp===1&&!k.dead,'a wall slam never kills')}
 {g.enemies=[];const pr=s.addPlayer(r,'Pyromancer',null,'Burner');g.p=pr;const e=foe(0,0);e.x=pr.x+50;e.y=pr.y;T.hitEnemy(e,10,0,0,true);const d0=Math.hypot(e.x-pr.x,e.y-pr.y);for(let i=0;i<6;i++)T.ccStep(e,dt);
  ok(e.panicT>=0&&Math.hypot(e.x-pr.x,e.y-pr.y)>d0+5,'a heavy fire hit makes a minion run in panic');g.p=p}
 {g.enemies=[];const E=[0,1,2,3,4,5,6,7].map(i=>foe(40+i*6,0));g.hitStop=0;for(const e of E)T.hitEnemy(e,1,0,10,true);ok(Math.abs(g.hitStop-C.stop.max)<1e-9,'hit stop grows with each enemy a heavy blow hits, up to 0.09')}
 {g.enemies=[];g.fx=[];const e=foe(40,0);e.r=14;e.hp=1;T.hitEnemy(e,50,0,0,true);g.fx=g.fx.filter(f=>f.k==='brk');ok(g.fx.length===1&&g.fx[0].n>=6&&g.fx[0].n<=20,'a dying minion breaks into 6 to 20 blocks (drawn)')}
 {g.enemies=[];const q=s.addPlayer(r,'Ranger',null,'Watcher');q.x=p.x+30;q.y=p.y;const e=foe(40,0);T.throwFoe(e,1);T.ccStep(e,.3);T.ccStep(e,.05);g.p=p;T.kitFire(p,'u');r.ev.length=0;s.step(r,1/30);
  const sy=require('./sync'),snap=sy.snapshot(r,q,sy.newClient(),1),js=JSON.stringify(snap.e||{});
  ok(e.az>0&&/"az":\d+/.test(js)&&!/"(airT|airM|airH|ccR|pullX|lastD)"/.test(js),'online, a second player gets the height of an enemy in the air (az) and none of the server-side bookkeeping');
  ok(snap.v&&snap.v.some(v=>v[0]==='f'&&v[1].k==='kit'),'online, a second player sees the kit pieces')}
 g.enemies=[]}
// Camera Phase 8 (B3): every character's ability and ultimate use the kit, and their reactions go through the Phase 7 rules
{const P=['rune','pillar','dome','ring','tornado','ice','meteor','summon','chain','field'],R=['throw','pull','freeze','push','slow','stun','panic'],W='saec6l';
 const names=Object.keys(T.ABILITIES),good=names.every(n=>{const L=T.KIT_LOOK[n];if(!L||!L.u)return false;for(const k of ['f','u'])for(const q of L[k]||[])if(!P.includes(q[0])||!W.includes(q[2]))return false;for(const k of ['fr','ur'])if(L[k]&&(!R.includes(L[k][0])||!W.includes(L[k][3])))return false;return true});
 ok(names.length===40&&good,'all 40 characters have kit pieces for their ultimate (and ability), each a known piece and reaction');
 const r=mk(),p=s.createRoom(r,'Prodigy',null,'Slugger');T.enter(r);const g=G();g.enemies=[];g.spawnT=1e9;g.p=p;
 const foe=(dx,o={})=>{const e=T.spawnMob(0,{x:p.x+dx,y:p.y},false);Object.assign(e,{hp:1e6,maxHp:1e6,cd:99,aware:false,sp:80},o);return e};
 const m=foe(80);g.fx=[];p.rage=100;p.actions.push({n:'ult'});let up=0;const sent=[];for(let i=0;i<30;i++){s.step(r,1/30);for(const v of r.ev)if(v.e&&v.e[0]==='f')sent.push(v.e[1]);r.ev.length=0;up=Math.max(up,m.az||0)}
 const kits=sent.filter(f=>f.k==='kit');ok(kits.length>=2&&kits.every(f=>f.by===(p.id||1)),'the ultimate starts kit pieces, marked with who made them ('+kits.length+')');
 const b=foe(-90);b.kind='boss';T.kitReact(p,T.KIT_LOOK.Prodigy.ur,p);ok(up>0&&!(b.airT>0),"Prodigy's Power Play throws the minions near up (to "+up+"), never the boss");b.kind='mob';g.enemies=g.enemies.filter(e=>e!==b);
 const said=()=>r.ev.filter(v=>v.e&&v.e[0]==='x').map(v=>({y:v.e[2],s:v.e[3],c:v.e[4]}));
 g.enemies=[];r.ev.length=0;const e=foe(60);for(let i=0;i<7;i++)T.dmgNum(e,10+i,false,'burn');const X=said(),ys=X.slice(0,5).map(t=>t.y);
 ok(X.length===7&&ys.every((y,i)=>i===0||Math.abs(ys[i-1]-y-14)<=1)&&X[5].s==='75'&&X[0].c==='#ffa070','damage numbers on one enemy within 0.25 s stack 14 px apart, 5 high, then roll into one total, in the element colour');
 r.ev.length=0;const E=[0,1,2,3,4,5].map(i=>foe(40+i*4));T.blast(p.x,p.y,200,5,0,0);ok(said().some(t=>/^Total \d+/.test(t.s)),'an area hit on 5 or more enemies shows one total over the caster');r.ev.length=0;g.enemies=[]}

/* ---------- The third-person view's own rules: jump, three clicks, shots ---------- */
{const r=mk(),p=s.createRoom(r,'Detective',null,'Pov');T.enter(r);const g=G(),dt=1/30;g.bk=null;g.w.fences=[];g.fauna=[];g.enemies=[];g.npcs=[];g.spawnT=g.villT=1e9;p.x=3000;p.y=2000;flat(p.x,p.y,30,14);
 const inp=o=>{p.input=Object.assign({s:0,x:0,y:0,ax:p.x+300,ay:p.y,l:false,r:false,sp:false,pv:true},o)},st=(k=1,f)=>{for(let i=0;i<k;i++){s.step(r,dt);r.ev.length=0;T.enter(r);if(f)f(i)}};
 const foe=(dx,dy=0,o={})=>{const e=T.spawnMob(0,{x:p.x+dx,y:p.y+dy},false);Object.assign(e,{sp:0,cd:99,hp:1e6,maxHp:1e6},o);return e};
 inp({pv:false});st();p.actions.push({n:'jump'});st();ok(!(p.lz>0),'outside the third-person view nobody jumps');
 inp({});st();p.actions.push({n:'jump'});let top=0,air=0;st(40,()=>{top=Math.max(top,p.lz);if(p.lz>0)air++});ok(top>36&&top<46&&air>=17&&air<=21&&p.lz===0,'a jump rises about 41 units and lasts about 0.65 s ('+top.toFixed(0)+', '+(air*dt).toFixed(2)+' s)');
 {const x0=p.x;inp({x:1});p.actions.push({n:'jump'});st(12);ok(p.lz>0&&p.x>x0+30,'you steer in the air');inp({});st(20)}
 /* Phase 16 (2026-12-20): starting, stopping, the jump's crouch and landing */
 {inp({});st(30);p.gvx=p.gvy=0;p.actions.push({n:'jump'});st();const crouched=p.jcT>0&&!(p.lz>0);st(3);ok(crouched&&p.lz>0,'a jump crouches for a moment (0.07 s), then leaves the ground');st(40);
  const run=()=>{const x=p.x;st();return p.x-x};inp({x:1});p.gvx=p.gvy=0;const f1=run();st(20);const full=run();
  ok(f1>0&&f1<full*.45,'from standing you speed up over a few steps (first step '+f1.toFixed(1)+' of '+full.toFixed(1)+')');
  st(10);let t=0;const xs=p.x;inp({});while(Math.hypot(p.gvx||0,p.gvy||0)>0&&t<60){st();t++}const slide=p.x-xs,sp=full/dt;
  ok(slide>2&&slide<sp*.1&&t*dt<.5,'letting go stops you in a short slide ('+slide.toFixed(1)+' units, '+(t*dt).toFixed(2)+' s)');
  inp({x:1});st(20);inp({x:-1});const xb=p.x;st();ok(p.x-xb>-full*.9,'turning round takes a moment, not one frame');
  inp({});st(30);p.gvx=p.gvy=0;p.actions.push({n:'jump'});let k=0;while(!(p.lz>0)&&k++<10)st();k=0;while(p.lz>0&&k++<40)st();ok(p.landT>0,'a jump lands with a moment of landing');
  inp({x:1});p.gvx=full/dt;st(3);const landed=p.gvx*dt;st(20);ok(landed<full*.75&&p.gvx*dt>full*.95,'you walk slower while the landing settles, then at full speed again ('+(landed/full*100).toFixed(0)+'%)');inp({});st(30)}
 /* two players in one room: one jumping, speeding up and stopping does not touch the other */
 {const q=s.addPlayer(r,'Ranger',null,'Pov2');T.enter(r);q.x=p.x+200;q.y=p.y+70;q.input={s:0,x:0,y:0,ax:q.x+300,ay:q.y,l:false,r:false,sp:false,pv:true};st(5);const qx=q.x;
  inp({x:1});p.actions.push({n:'jump'});st(30);ok(!(q.lz>0)&&!(q.jcT>0)&&!(q.gvx)&&Math.abs(q.x-qx)<1e-6&&p.x>qx-200+20,'with two players, one jumping and running leaves the other standing still');
  q.input.x=-1;st(15);ok(q.x<qx-40&&q.gvx<0,'and the other speeds up on their own');inp({});q.input.x=0;st(30);g.players=g.players.filter(o=>o!==q)}
 for(const v of [1,'x',{},[]]){p.input.pv=v;st();}ok(p.pov===true,'whatever the view flag is sent as, it is only ever yes or no');inp({});st();
 {p.weapon='fists';const e=foe(30),D=[];const hit=()=>{const h=e.hp;e.x=p.x+30;e.y=p.y;inp({l:true,ax:e.x,ay:e.y});st(2);inp({ax:e.x,ay:e.y});let k=0;while(e.hp===h&&k++<20)st();D.push(h-e.hp);let q=0;while(p.cd.slash>0&&q++<60)st()};g.flowT=99;p.s.crit=0;/* no lucky hits: the three are compared */hit();hit();hit();
  ok(D.every(d=>d>0)&&D[2]>D[0]*1.25&&D[2]>D[1]*1.15,'three clicks: the third blow is clearly the strongest ('+D.map(d=>Math.round(d)).join(', ')+')');g.enemies=[]}
 {p.weapon='pistol';p.s.crit=0;const shoot=(pv,d)=>{g.enemies=[];g.shots=[];p.cd.slash=0;p.csT=-9;p.x=2600;p.y=2000;const e=foe(d),h=e.hp;inp({pv,l:true,ax:e.x,ay:e.y-(pv?0:22)});st(2);inp({pv,ax:e.x,ay:e.y-(pv?0:22)});st(60);return h-e.hp};flat(3000,2000,34,14);
  let a0=0,b0=0;for(let i=0;i<8;i++){a0+=shoot(true,300);b0+=shoot(false,300)}ok(a0>b0*1.1,'the same pistol hits harder through the crosshair ('+Math.round(a0/8)+' against '+Math.round(b0/8)+')');
  ok(shoot(true,820)>0&&shoot(false,820)===0,'and farther: 820 units are in reach in third person only');
  const far=T.povReach(p);p.chg=1;ok(T.povReach(p)>far*1.6,'a held shot reaches much farther');p.chg=0}
 {const S=g.safe,W=T.HAVEN;p.x=S.x;p.y=S.y-40;const wx=S.x+W.w/2+120;flat(S.x,S.y,14,12);const shot=pv=>{g.enemies=[];g.shots=[];p.cd.slash=0;p.x=S.x+40;p.y=S.y-60;const e=T.spawnMob(0,{x:wx,y:p.y},false);Object.assign(e,{sp:0,cd:99,hp:1e6,maxHp:1e6});const h=e.hp;inp({pv,l:true,ax:e.x,ay:e.y-(pv?0:22)});st(2);inp({pv,ax:e.x,ay:e.y-(pv?0:22)});st(40);return h-e.hp};
  ok(shot(true)===0,"in third person the haven castle's walls stop a shot")}
 /* shots aimed up (owner request 2026-12-16): past the straight reach a shot is thrown up and comes down by gravity; level, it flies straight */
 {p.weapon='pistol';p.s.crit=0;p.chg=0;const fire=(la,o={})=>{inp({});st();g.enemies=[];g.shots=[];p.cd.slash=0;p.csT=-9;p.x=1200;p.y=2000;p.face=0;const R=T.povReach(p);inp(Object.assign({l:true,ax:p.x+R+20,ay:p.y,la},o));st(1);inp(Object.assign({ax:p.x+R+20,ay:p.y,la},o));return g.shots.find(q=>q.from==='p')};
  for(let x=20;x<160;x++)for(let y=40;y<60;y++){const k=y*MW_+x;g.w.map[k]=0;g.w.ground[k]=0;g.w.thicket[k]=0}
  let q=fire(0);ok(q&&q.arc===0&&!q.lb,'aimed level, a third-person shot flies a straight line, with no curve');
  q=fire(.6);const L=T.lobPath(T.povReach(p),.6,q?q.z0:17),R=T.povReach(p);ok(q&&q.lb&&q.zd===L.d&&q.zt===0&&L.d>R*1.6,'aimed above the reach, it is thrown up and comes down '+(q&&q.zd)+' units away (the straight reach is '+Math.round(R)+')');
  let hz=0,end=null;for(let i=0;i<300&&g.shots.includes(q);i++){hz=Math.max(hz,q.z||0);end={x:q.x,y:q.y};st()}ok(hz>300&&end&&Math.abs(end.x-1200-L.d)<80,'it rises '+Math.round(hz)+' units and lands where its curve says ('+Math.round(end.x-1200)+')');
  const e=T.spawnMob(0,{x:1200+L.d,y:2000},false),mid=T.spawnMob(0,{x:1200+L.d/2,y:2000},false);for(const f of [e,mid])Object.assign(f,{sp:0,cd:99,hp:1e6,maxHp:1e6});inp({});st();g.enemies=[e,mid];g.shots=[];p.cd.slash=0;p.csT=-9;p.x=1200;p.y=2000;inp({l:true,ax:p.x+R+20,ay:p.y,la:.6});st(1);g.enemies=[e,mid];
  inp({ax:p.x+R+20,ay:p.y,la:.6});st(200);ok(e.hp<e.maxHp&&mid.hp===mid.maxHp,'it hits the enemy where it comes down and flies over the one halfway');
  p.chg=1;const far=T.lobPath(T.povReach(p),.6,17).d;p.chg=0;ok(far>L.d*1.6,'held, it is thrown much farther ('+far+')');
  for(const [v,w] of [[5,T.LOB.max],['x',0],[-1,0],[NaN,0]]){p.input.la=v;st();ok(p.la===w,'a launch angle sent as '+String(v)+' is taken as '+w)}
  g.enemies=[];g.shots=[];inp({})}
 g.enemies=[]}
/* ---------- Hills, swimming, animals and fences (owner requests 2026-12-22) ---------- */
T.FAUNA.kinds=BEASTS;
{const dt=1/30,go=(n,char='Detective')=>{const r=mk(),p=s.createRoom(r,char,null,'Wild'+n+char);T.enter(r);if(n>1){p.maxStage=10;p.nearSafe=true;s.hostAction(r,p,'travel',String(n));T.enter(r)}const g=G();g.enemies=[];g.npcs=[];g.spawnT=g.villT=1e9;
   const inp=o=>{p.input=Object.assign({s:0,x:0,y:0,ax:p.x,ay:p.y+300,l:false,r:false,sp:false,pv:true},o)};inp({});return{r,p,g,inp,st:(k=1,f)=>{for(let i=0;i<k;i++){s.step(r,dt);r.ev.length=0;T.enter(r);if(f)f(i)}}}};
 /* every stage: 2 or 3 hills, fences that are straight and apart, all kinds of animals where they belong */
 {const bad=[];for(let n=1;n<=10;n++){const {g,r}=go(n),W=g.w,H=W.hills,F=W.fences;if(H.length<2||H.length>3)bad.push(n+': '+H.length+' hills');for(const h of H){if(!(T.hillZ(h.x,h.y)>30))bad.push(n+': a flat hill');for(const q of h.sites)if(T.blocked(q.x,q.y,10)||T.wetAt(q.x,q.y))bad.push(n+': a place on a hill is walled or wet')}
    const runs={};for(const f of F)(runs[f.run]=runs[f.run]||[]).push(f);const L=Object.values(runs);if(L.length<6)bad.push(n+': '+L.length+' fences');
    for(const q of L){if(q.length<3||!q.every(f=>f.v===q[0].v&&(f.v?f.x===q[0].x:f.y===q[0].y))||q.filter(f=>f.end).length!==1)bad.push(n+': a crooked fence');for(const o of L)if(o!==q&&q.some(a=>o.some(b=>Math.hypot(a.x-b.x,a.y-b.y)<200)))bad.push(n+': two fences in one place');for(const f of q)if(T.wetAt(f.x,f.y+(f.v?0:6))||T.blocked(f.x+(f.v?20:0),f.y+(f.v?0:20),8))bad.push(n+': a fence in a wall or water')}
    const K=Object.keys(T.FAUNA.kinds),wetN=g.fauna.filter(a=>a.k==='fish').length;for(const k of K)if(!g.fauna.some(a=>a.k===k)&&(k!=='fish'))bad.push(n+': no '+k);if(!wetN)bad.push(n+': no fish');
    if(g.fauna.some(a=>(a.k==='fish')!==T.wetAt(a.x,a.y)))bad.push(n+': an animal in the wrong place');
    for(const a of g.fauna)a.t=Math.min(a.t,1);for(const q of g.players){const a=g.fauna[0];q.x=a.x+300;q.y=a.y}for(let i=0;i<300;i++){s.step(r,dt);r.ev.length=0}T.enter(r);if(g.fauna.some(a=>!Number.isFinite(a.x+a.y+a.z+a.a)))bad.push(n+': an animal got lost');if(g.fauna.some(a=>a.k!=='bird'&&a.k!=='butterfly'&&(a.k==='fish')!==T.wetAt(a.x,a.y)))bad.push(n+': an animal left its element')}
  ok(!bad.length,'all 10 stages have 2 or 3 hills with dry, open places, straight fences well apart from each other, and all nine kinds of animals where they belong'+(bad.length?' ('+[...new Set(bad)].slice(0,8).join('; ')+')':''))}
 /* Z-231: each stage's hills have a form of their own, and all of them, their places, the towers and the boss can be walked to */
 {const bad=[],hs={};for(let n=1;n<=10;n++){const {g}=go(n),W=g.w,MW=T.STAGE_MW,MH=T.STAGE_MH,L=T.HILL_LOOK[n-1],seen=new Uint8Array(MW*MH),q=[(W.start.y+5)*MW+W.start.x+6];seen[q[0]]=1;for(let k=0;k<q.length;k++)for(const d of [1,-1,MW,-MW]){const c=q[k]+d;if(c>=0&&c<seen.length&&!seen[c]&&!W.map[c]){seen[c]=1;q.push(c)}}
    const at=(x,y,what)=>{if(!seen[(y/40|0)*MW+(x/40|0)])bad.push(n+': no way to '+what)};at((W.boss.x+6)*40,(W.boss.y+5)*40,'the boss');for(const p of T.STAGE_PLAN[n-1].tower?[T.STAGE_PLAN[n-1].mid]:[])if(!p)bad.push(n+': no middle');
    hs[n]=Math.max(...W.hills.map(h=>h.h));for(const h of W.hills){at(h.x,h.y,'a hill');for(const s of h.sites)at(s.x,s.y,'a place on a hill');if(h.form!==L.form)bad.push(n+': another form');
      for(let a=0;a<24;a++){const c=Math.cos(a/24*6.2832),v=Math.sin(a/24*6.2832);if(T.hillZ(h.x+c*h.a*1.001,h.y+v*h.b*1.001)>.01)bad.push(n+': a step at a hill\'s rim');for(let r=0;r<1;r+=.05){const z=T.hillZ(h.x+c*h.a*r,h.y+v*h.b*r);if(!(z>=0&&z<=h.h*1.15+8))bad.push(n+': a wild height '+z)}}}}
  ok(!bad.length,'each stage has hills of its own form, level at the rim, and every one can be walked to from the start'+(bad.length?' ('+[...new Set(bad)].slice(0,8).join('; ')+')':''));ok(hs[3]<hs[4]&&hs[8]<hs[2]&&hs[10]>hs[1],'low in the Fen and the Warrens, high in the Thicket and the Last Night '+JSON.stringify(hs))}
 /* the hills' people come out for somebody near, once (off elsewhere in this file: HILL_NEAR) */
 {const {p,g,st}=go(2),n=()=>g.enemies.filter(e=>!e.dead).length;T.HILLS.near=HILL_NEAR;const h=g.w.hills.map(h=>h.sites.find(q=>q.k==='foes')).find(Boolean);p.inv=1e9;st(40);const far=n();let k=0;const seen=()=>g.hillDone&&g.hillDone.s.size;p.x=h.x;p.y=h.y;st(40);k=n();ok(seen()>0&&k>=3&&far===0,'people wait on a hill for whoever comes near ('+k+' enemies)');const had=seen();st(60);ok(seen()===had,'and only once');T.HILLS.near=0}
 /* the castle: in by the back door, through to the tower, up and down again, on every stage */
 {const bad=[];for(let q=1;q<=10;q++)for(const char of q===1?['Detective','Necromancer']:['Detective']){const {p,g,inp,st}=go(q,char),S=g.safe,H=T.HAVEN,w=g.tc,walk=(x,y,lim=200)=>{let k=0;while(Math.hypot(x-p.x,y-p.y)>5&&k++<lim){const a=Math.atan2(y-p.y,x-p.x);inp({x:Math.cos(a),y:Math.sin(a)});st()}inp({});st(3);return Math.hypot(x-p.x,y-p.y)<12};g.fauna=[];g.w.fences=[];
   if(!w){bad.push(q+': no castle tower');continue}p.x=S.x+H.back;p.y=S.y-H.d/2-60;st(2);if(!walk(S.x+H.back,S.y-H.d/2+40))bad.push(q+': the back door');
   const dx=S.x+H.w/2-40;if(!walk(S.x+60,S.y-H.d/2+90)||!walk(dx,S.y+H.ty)||!walk(w.x-20,w.y))bad.push(q+': the way into the tower');const f=T.twSpot(w,-T.WATCH.foot);walk(f.x,f.y);p.actions.push({n:'climb'});st(8);inp({y:-1});st(150);inp({});if(p.fz!==T.WATCH.h)bad.push(q+': the climb ('+Math.round(p.fz)+')')}
  ok(!bad.length,'all 10 stages: in by the castle\'s back door, through the hall into its tower and up to the top'+(bad.length?' ('+bad.join('; ')+')':''))}
 /* swimming */
 {const {p,g,inp,st}=go(1);g.fauna=[];g.w.fences=[];p.x=3000;p.y=1600;flat(p.x,p.y,20,12);const run=()=>{g.loot=[]/* boots lying on the way made the first walk faster */;p.x=3000;p.y=1600;p.gvx=p.gvy=0;inp({x:1});st(30);const x=p.x;st(30);inp({});return p.x-x},dry=run();for(let j=-8;j<=8;j++)for(let i=-12;i<=16;i++)g.w.ground[(40+j)*MW_+75+i]=3;const wet=run();
  ok(T.swims(p)&&Math.abs(wet/dry-T.SWIM.mul)<.03,'in deep water you swim, at '+Math.round(wet/dry*100)+'% of your walking speed');p.x=3000;p.stam=50;p.stamRest=0;inp({x:1,sp:true});st(20);ok(!p.sprint,'and cannot sprint');inp({});ok(!T.swims({x:(75-12)*40+6,y:1600}),'a step from the bank you still stand');
  const go0=T.NPC_SWIM.go;T.NPC_SWIM.go=1;g.npcs=[{name:'Tourist',x:(75-12)*40-30,y:1600,r:9,dx:1,dy:0,t:9,walk:0,qt:0,sp:50,hp:50,maxHp:50,scare:0,kx:0,ky:0,flash:0}];const c=g.npcs[0];p.x=c.x-300;let sw=false;st(60*30,()=>{sw=sw||T.deepAt(c.x,c.y);if(sw&&!(c.sw>0))T.NPC_SWIM.go=0});ok(sw&&!T.wetAt(c.x,c.y),'a villager goes in for a swim and comes out again');T.NPC_SWIM.go=go0}
 /* animals */
 {const {p,g,inp,st}=go(1);g.w.fences=[];g.bk=null;p.x=3000;p.y=2000;flat(p.x,p.y,24,14);p.nearSafe=false;const put=(k,x,o)=>{const K=T.FAUNA.kinds[k],a=Object.assign({beast:1,k,v:0,x:p.x+x,y:p.y,hx:p.x+x,hy:p.y,r:K.r,hp:K.hp,a:0,want:0,st:0,t:99,z:0,seed:1},o);g.fauna=[a];return a};g.faunaT=1e9;
  let a=put('rabbit',60);st(30);ok(a.st===3&&Math.hypot(a.x-p.x,a.y-p.y)>120,'a rabbit runs from somebody who comes near');a=put('bird',60);st(30);ok(a.st===4&&a.z>40,'a bird flies up');a=put('cow',60);st(30);ok(a.st===0,'a cow does not mind');
  p.weapon='pistol';p.inv=1e9;const shoot=(a,n=1)=>{for(let i=0;i<n&&a.st!==5;i++){g.shots=[];p.cd.slash=0;p.csT=-9;inp({l:true,ax:a.x,ay:a.y});st(2);inp({ax:a.x,ay:a.y});let q=0;const h=a.hp;while(a.hp===h&&q++<40)st()}};
  p.hp=1;a=put('cow',220);shoot(a,1);ok(a.hp===2&&a.scare>0,'a shot hurts a cow and it bolts');shoot(a,6);ok(a.st===5&&g.loot.filter(l=>l.kind==='food').length===3,'after three it falls and leaves three pieces of food');st(60);ok(!g.fauna.length,'and is gone soon after');
  const f=g.loot.find(l=>l.kind==='food');p.stam=5;const h0=p.hp;p.x=f.x;p.y=f.y;st(3);ok(p.hp-h0>=p.s.maxHp*T.FAUNA.food.hp*.9&&p.stam>35,'food gives life and stamina back');
  g.loot=[{x:p.x,y:p.y,kind:'food',t:0}];p.hp=p.s.maxHp;p.stam=1e4;st(3);const left=g.loot.length;g.loot=[];ok(left===1,'and stays on the ground while you are full');
  p.x=3000;p.y=2000;a=put('bird',240,{z:80,st:4,fl:99,top:80});a.fl=99;g.shots=[];shoot(a,4);ok(a.st===5,'a bird can be shot out of the air');
  p.weapon='fists';a=put('goat',30);inp({l:true,ax:a.x,ay:a.y});st(8);inp({});ok(a.hp<2,'a blow reaches an animal too')}
 /* fences */
 {const {p,g,inp,st}=go(1);g.fauna=[];g.bk=null;p.x=3000;p.y=2000;flat(p.x,p.y,24,14);const row=()=>{g.fd='';g.w.fences=[-1,0,1].map((k,i)=>({i,x:3100,y:2000+k*40,v:1,end:i===2?1:0,run:0,dn:0,dt:-9}));return g.w.fences},home=()=>{p.x=3000;p.y=2000;p.gvx=p.gvy=0;p.lz=p.lv=0;p.stam=100;inp({});st(3)};
  let F=row();home();inp({x:1});st(60);ok(p.x<3100&&p.x>3070&&!F.some(f=>f.dn),'a fence stops you, however long you push');p.actions.push({n:'jump'});st(30);ok(p.x>3110&&!F.some(f=>f.dn),'a jump takes you over it and it stays up');
  F=row();home();p.weapon='pistol';inp({l:true,ax:3300,ay:2000});st(2);inp({ax:3300,ay:2000});st(15);ok(F[1].dn===1&&!F[0].dn&&!F[2].dn,'a shot knocks one panel down, away from you');inp({x:1});st(40);ok(p.x>3130,'and you walk through the gap');ok(g.fd==='1','the browsers hear which one');
  F=row();T.fenceRead('0p,-2');ok(F[0].dn===1&&F[2].dn===-1&&!F[1].dn,'and read it back');T.fenceRead('9,x,,-77');ok(!F[1].dn,'nonsense changes nothing');
  F=row();home();p.x=3075;p.weapon='fists';inp({l:true,ax:3300,ay:2000});st(10);inp({});ok(F[1].dn===1,'a punch knocks it down');
  F=row();home();inp({x:1,pv:false});st(40);const held=p.x<3100;p.cd.dash=0;p.actions.push({n:'dash'});st(20);ok(held&&p.x>3110,'in the views from above a dodge takes you over');
  F=row();home();const e=T.spawnMob(0,{x:3180,y:2000},false);T.fenceStop(e,3110,2000,-1,0);ok(F[1].dn===-1,'an enemy crashes through it');g.enemies=[]}}
T.FAUNA.kinds={};
/* ---------- Pins on the map, the castle's tower, and the barracks door online (owner requests 2026-12-23) ---------- */
{const sync=require('./sync'),r=mk(),p=s.createRoom(r,'Detective',null,'Pinner'),q=s.addPlayer(r,'Ranger',null,'Friend');T.enter(r);const g=G(),mx=MW_*40,my=MH_*40,one=1/30,cl=sync.newClient(),act=v=>{p.actions.push({n:'pin',v});s.step(r,one);T.enter(r)};g.enemies=[];g.npcs=[];g.spawnT=g.villT=1e9;
 act([1200,900]);ok(p.pin&&p.pin.x===1200&&p.pin.y===900&&!q.pin,'a pin goes where the player put it, for that player only');
 const him=o=>((o.p||[[]])[0]).some(d=>d.id===p.id&&d.pin==='{"x":1200,"y":900}');ok(him(sync.snapshot(r,q,cl,1)),'the rest of the party is told of the pin');ok(him(sync.snapshot(r,p,sync.newClient(),1)),'and so is its owner');
 for(const v of ['x',5,true,{},[],[1],[1,2,3],[NaN,1],[Infinity,1],['1','2'],[null,4],undefined])act(v);ok(p.pin.x===1200&&p.pin.y===900,'nonsense from a client changes nothing');
 act([-500,1e9]);ok(p.pin.x===0&&p.pin.y===my,'a pin stays on the map');act([mx/2,my/2]);ok(p.pin.x===mx/2,'a second click moves it');act(null);ok(p.pin===null,'and it can be taken off');
 T.setPin(p,[50,60]);T.setPin(q,[70,80]);T.enterStage(2);ok(!p.pin&&!q.pin,'pins do not follow the party to the next stage');
 /* the door of the barracks and the bosses down are two things in what is sent */
 const b=G().bk;b.shut=true;G().bossDown=0;const g1=JSON.stringify(sync.snapshot(r,q,sync.newClient(),1).g||sync.snapshot(r,q,sync.newClient(),1));b.shut=false;G().bossDown=1;const g2=JSON.stringify(sync.snapshot(r,q,sync.newClient(),1));ok(/"bs":1/.test(g1)&&/"bd":0/.test(g1)&&/"bs":0/.test(g2)&&/"bd":1/.test(g2),'the barracks door is sent on its own, apart from the bosses down');
 ok(/g\.bs!==undefined&&G\.bk/.test(require('fs').readFileSync(require('path').join(__dirname,'..','src','net.js'),'utf8')),'and the browser reads it')}
{const r=mk(),p=s.createRoom(r,'Detective',null,'Tower');T.enter(r);const g=G(),w=g.tc,hurt=()=>{g.mode='play';p.inv=0;p.hp=p.s.maxHp;T.hurtPlayer(60);return p.hp<p.s.maxHp};g.enemies=[];g.npcs=[];g.spawnT=g.villT=1e9;
 p.x=w.x;p.y=w.y;p.fz=0;ok(T.homeTower(p)&&T.havenDist(p)===0&&!hurt(),'inside the castle\'s tower a hit does nothing');
 const e=T.spawnMob(0,{x:w.x+30,y:w.y},false);e.aware=true;e.hp=e.maxHp=1e6;p.hp=p.s.maxHp;let low=p.hp;for(let i=0;i<240;i++){p.x=w.x;p.y=w.y;s.step(r,1/30);T.enter(r);low=Math.min(low,p.hp)}ok(low===p.s.maxHp,'an enemy beside you there never hurts you');
 g.enemies=[];g.shots.push({from:'e',x:p.x,y:p.y-22,vx:0,vy:0,r:8,dmg:50,life:1,c:'#fff'});p.inv=0;s.step(r,1/30);T.enter(r);ok(p.hp===p.s.maxHp,'nor does a shot');
 p.x=g.tw.x;p.y=g.tw.y;ok(!T.homeTower(p)&&hurt(),'the watchtower out on the map is not the castle');
 p.x=w.x;p.y=w.y;g.swarm={breakT:0,wave:1};ok(hurt(),'and in a Swarm wave the tower shelters nobody, like the hall');g.swarm=null}
/* ---------- The watchtower, alone in a corner of the map (S is its middle; F: how far down the map its ladder is, on the wall across from the door) ---------- */
{const W=Object.assign({x:0,y:0},T.WATCH),F=-W.foot,dt=1/30,setup=(char,opts,save)=>{const r=mk(),p=s.createRoom(r,char,save||null,'Tower',opts);T.enter(r);const g=G(),S=g.tw;g.npcs=[];g.enemies=[];g.spawnT=g.villT=1e9;for(let y=2;y<MH_-2;y++)for(let x=2;x<MW_-2;x++){const k=y*MW_+x;g.w.map[k]=0;g.w.ground[k]=0;g.w.thicket[k]=0}
  const inp=o=>{p.input=Object.assign({s:0,x:0,y:0,ax:S.x,ay:S.y+900,l:false,r:false,sp:false,pv:true},o)};inp({});const ev=[];
  const st=(k=1,f)=>{for(let i=0;i<k;i++){s.step(r,dt);for(const v of r.ev)ev.push(v);r.ev.length=0;T.enter(r);if(f)f(i)}};
  const foe=(x,y,o={})=>{const e=T.spawnMob(0,{x:S.x+x,y:S.y+y},false);Object.assign(e,{sp:0,cd:99,hp:1e6,maxHp:1e6},o);return e};
  const up=()=>{p.x=S.x+W.x;p.y=S.y+W.y;p.fz=W.h;p.cl=0;p.lz=p.lv=0},from=()=>Math.hypot(p.x-S.x-W.x,p.y-S.y-W.y);return{r,p,g,S,inp,st,foe,up,from,ev}};
 for(const char of ['Detective','Necromancer']){const {p,S,inp,st,from}=setup(char),side=char==='Detective'?'heroes':'villains';
  ok(T.towerWall(S.x-58,S.y,4)&&!T.blocked(S.x,S.y,13)&&!T.blocked(S.x,S.y+F,13)&&!T.castleWall(S.x,S.y,1),side+': the tower\'s wall is solid, its inside is hollow, it stands away from the castle, and its ladder can be reached');
  p.x=S.x;p.y=S.y+130;inp({y:-1});st(40);inp({});ok(Math.hypot(p.x-S.x,p.y-S.y)<W.in,side+': you walk in through the door');p.y=S.y+130;p.x=S.x+40;inp({y:-1});st(40);inp({});ok(Math.hypot(p.x-S.x,p.y-S.y)>W.r,side+': and not through the wall beside it');
  p.x=S.x;p.y=S.y-W.r-14;ok(T.climbDir(p)===0,side+': nothing to climb from behind the wall');p.x=S.x+10;p.y=S.y+F+15;p.actions.push({n:'climb'});st();ok(p.cl===1,side+': the key by the foot takes hold of the ladder');
  st(30);ok(p.cl&&p.fz===0,side+': and nobody climbs until you do');inp({y:-1});st(30);const m0=p.fz;inp({});st(30);ok(m0>60&&p.fz===m0&&p.cl,side+': forward climbs, and letting go of it you hang where you are');inp({y:1});st(8);ok(p.fz<m0-20,side+': back goes down');p.fz=0;inp({y:-1});
  let k=0;while(p.cl&&k++<400)st();inp({});ok(p.fz===W.h&&k*dt>3&&k*dt<4.6&&from()<=W.walk,side+': it ends on top, '+W.h+' units up, after '+(k*dt).toFixed(1)+' s');
  let far=0;for(let a=0;a<8;a++){inp({x:Math.cos(a),y:Math.sin(a),sp:true});if(a%3===0)p.actions.push({n:'dash'});st(16,()=>{far=Math.max(far,from())})}ok(far<=W.walk+.01&&p.fz===W.h,side+': running and dodging, you stay behind the parapet');inp({});
  p.x=S.x;p.y=S.y+F+12;p.actions.push({n:'climb'});st();inp({y:1});k=0;while(p.cl&&k++<400)st();ok(p.fz===0&&Math.abs(p.y-S.y-F)<.5&&k*dt<3.2,side+': and down again')}
 {const {p,g,S,inp,st,foe,up,from,r}=setup('Detective');
  up();p.inv=0;p.hp=p.s.maxHp*.5;const h0=p.hp;G().p=p;T.hurtPlayer(50);g.shots.push({x:p.x,y:p.y-22,vx:0,vy:0,r:8,from:'e',life:1,dmg:50});st(20);ok(p.hp>h0,'nothing hurts you up there, and you heal as in the haven');g.shots=[];
  const shoot=(x,y,pv,hold=2)=>{g.enemies=[];g.shots=[];up();p.cd.slash=0;p.holdT=p.chg=0;const e=foe(x,y),h=e.hp,X=e.x,Y=e.y,stay=()=>{e.x=X;e.y=Y}/* a knock would move it off the aim */;inp({pv,l:true,ax:X,ay:Y-(pv?0:22)});st(hold,stay);inp({pv,ax:X,ay:Y-(pv?0:22)});st(90,stay);return h-e.hp};
  const dn=W.y+Math.min(458,MH_*40-110-S.y-W.y);/* never in the map's own border */const uy=W.y+Math.max(-200,110-S.y-W.y);ok(shoot(W.x-94,W.y,true)>0&&shoot(W.x+60,uy,true)>0&&shoot(W.x,dn,true)>0,'a shot from the top comes down on an enemy near or far, over the castle walls');ok(shoot(W.x,dn,false)>0,'in the other views too');
  {const ty=W.y+(S.y+W.y+700<MH_*40-160?700:-700)/* inside the map */,ex=S.x+1000<MW_*40?900:-900,one=shoot(W.x+ex,ty,true),held=shoot(W.x+ex,ty,true,50);ok(held>150&&held>one*3,'a held shot reaches an enemy 1,140 units away ('+Math.round(held)+')');
   const eg=S.x+1100<MW_*40?1:-1/* inside the map */;const c={kind:'egg',x:S.x+W.x+eg*500,y:S.y+W.y,r:16,done:false},props=g.props;g.props=[c];const past=shoot(W.x+eg*1000,W.y,true,50);ok(past>150&&!c.done,'and flies over an egg half way, far below it ('+Math.round(past)+(c.done?', broken':'')+')');shoot(W.x+eg*500,W.y,true);ok(c.done,'which a shot aimed at it still breaks');g.props=props}
  {const x=S.x+W.x,y=S.y+W.y+420,k=(y/40|0)*MW_,t=x/40|0;for(let i=-3;i<=3;i++)g.w.map[k+t+i]=1;const d=shoot(W.x,W.y+470,true);ok(d===0&&T.losHigh(p,{x,y:y+50},W.h+17,20)>0,'a hill right in front of an enemy still covers it');for(let i=-3;i<=3;i++)g.w.map[k+t+i]=0}
  {g.enemies=[];up();p.weapon='fists';const e=foe(W.x,W.r+20),h=e.hp;inp({l:true,ax:e.x,ay:e.y});st(12);inp({});st(20);ok(e.hp===h,'a blow from the top does not reach the ground');p.weapon='pistol'}
  {g.enemies=[];up();const e=foe(W.x+300,W.y+420,{sp:120,aware:true});G().p=p;T.hitEnemy(e,10,0,0);const d0=Math.hypot(e.x-p.x,e.y-p.y);st(60);ok(Math.hypot(e.x-p.x,e.y-p.y)>d0+60,'an enemy hit from up there runs away')}
  {g.enemies=[];up();const a=foe(W.x,W.y+330),b=foe(W.x+1000,W.y+500),ha=a.hp,hb=b.hp;p.rage=100;p.ult=null;p.mv=null;p.actions.push({n:'ult'});st(90);ok(a.hp<ha&&b.hp===hb&&p.fz===W.h,'an ultimate from the top reaches the ground round the castle, not the whole map');p.ult=null;p.mv=null;st(30)}
  g.enemies=[];p.x=S.x+W.x;p.y=S.y+F;p.fz=0;p.cl=0;p.lz=0;p.dashT=0;p.actions.push({n:'climb'});inp({y:-1});st(60);const mid=p.fz;p.actions.push({n:'dash'},{n:'ability'},{n:'ult'},{n:'special'});inp({l:true});g.shots=[];st(8);ok(mid>100&&!(p.dashT>0)&&!p.abil&&!p.ult&&!g.shots.some(q=>q.from==='p'),'no dodge, power or shot with your hands on the rungs');inp({});
  p.inv=0;p.hp=p.s.maxHp;p.actions.push({n:'climb'});st(2);ok(!p.cl&&p.fz===0&&p.lz>100,'the key lets go of the ladder');{let k=0;while(p.lz>0&&k++<200)st()}ok(p.lz===0&&p.hp<p.s.maxHp&&p.hp>p.s.maxHp*.5&&!T.blocked(p.x,p.y,p.r)&&!(p.dashT>0),'and the fall hurts');
  p.carry=1;ok(/hands/.test(T.climbWhy(p)),'nobody climbs with their hands full');p.carry=0;
  p.hp=p.s.maxHp;p.x=S.x+W.x;p.y=S.y+F;p.actions.push({n:'climb'});inp({y:-1});st(50);p.actions.push({n:'unstuck'});st(2);ok(p.fz===0&&!p.cl&&!T.blocked(p.x,p.y,13),'Unstuck on the ladder puts you on the ground');
  for(const v of [undefined,null,1e9,{},[],'x'])p.actions.push({n:'climb',v});p.x=S.x+120;p.y=S.y;st(2);ok(!p.cl&&!(p.fz>0),'a climb sent from away from the ladder does nothing');
  up();p.x=S.x+900;p.y=S.y+600;st();ok(p.fz===0,'somebody moved far away is not left up in the air');up();p.deadT=5;st();ok(p.fz===0&&Math.abs(p.y-S.y-F)<12,'somebody who goes down up there lies at the foot');p.deadT=0;p.hp=p.s.maxHp;
  const q=s.addPlayer(r,'Ranger',null,'Two');T.enter(r);q.input={s:0,x:0,y:0,ax:0,ay:0,l:false,r:false,sp:false,pv:false};up();q.x=S.x+900;q.y=S.y+700;q.actions.push({n:'tp',v:p.id});st();ok(!(q.fz>0)&&!T.blocked(q.x,q.y,13)&&Math.hypot(q.x-p.x,q.y-p.y)<140,'a teleport to somebody up there lands on the ground');
  const sy=require('./sync'),snap=JSON.stringify(sy.snapshot(r,q,sy.newClient(),1));ok(/"fz":400/.test(snap),'online, the others see how high you stand')}
 /* falls: from the ladder, from the top, from anywhere (2026-12-22) */
 {const {p,g,S,inp,st,up}=setup('Detective'),M=()=>p.s.maxHp,land=()=>{let k=0;while(T.airborne(p)&&k++<300)st();return M()-p.hp},put=(h,x=300,y=300)=>{g.hazards=[];p.deadT=0;p.inv=0;p.x=S.x+x;p.y=S.y+y;p.fz=p.cl=0;p.hp=M();p.lz=h;p.lv=0;p.pk=0;p.landT=0;p.nearSafe=false};
  const lost=[42,80,150,250,400].map(h=>{put(h);return land()/M()});ok(lost[0]===0&&lost[1]===0&&lost[2]>0&&lost[3]>lost[2]&&lost[4]>lost[3]&&lost[4]<T.DROP.max+.001,'a fall from any height: none from a jump\'s, more the higher it is ('+lost.map(v=>Math.round(v*100)+'%').join(', ')+')');
  let worst=0,off=0,stuck=0;for(let a=0;a<8;a++){up();p.deadT=0;p.inv=0;p.hp=M();p.landT=0;const vx=Math.cos(a*Math.PI/4),vy=Math.sin(a*Math.PI/4);inp({x:vx,y:vy});p.actions.push({n:'jump'});let k=0;while(!(p.fz===0&&!T.airborne(p))&&k++<240){if(!T.airborne(p)&&!(p.jcT>0)&&p.fz>0)p.actions.push({n:'jump'});st()}inp({});if(p.fz===0)off++;if(T.blocked(p.x,p.y,p.r))stuck++;worst=Math.max(worst,(M()-p.hp)/M())}
  ok(off===8&&!stuck&&worst>.35&&worst<=T.DROP.max+.001,'a running jump leaves the top on every side, lands on open ground and costs up to '+Math.round(worst*100)+'% of full life');
  up();p.landT=0;p.hp=M();p.actions.push({n:'jump'});st(60);ok(p.fz===W.h&&p.hp===M(),'a jump on the spot stays on top and hurts nobody');
  inp({pv:false,x:1});p.landT=0;p.actions.push({n:'jump'});st(30);ok(p.fz===0,'in the views from above too');inp({});land();
  put(420);p.hp=5;land();ok(p.deadT>0||p.respawnT>0,'a fall can take the last of your life');p.deadT=0;p.hp=M();
  p.fz=0;p.lz=p.lv=0;p.x=S.x+W.x;p.y=S.y+F;p.landT=0;p.actions.push({n:'climb'});inp({y:-1});st(70);inp({});const h=p.fz,y=p.y;p.actions.push({n:'jump'});st(2);ok(h>150&&!p.cl&&p.fz===0&&p.lz>h-20,'a jump off the ladder');land();ok(p.y>y+30&&p.hp<M(),'goes backwards, away from the tower')}
 /* the watcher's bow */
 {const {p,g,S,inp,st,foe,up,r}=setup('Detective');let n=0;for(let i=0;i<400;i++){g.loot=[];T.bowPlace();n+=g.loot.length}ok(n>150&&n<250,'the bow is on the tower about half the time ('+n+' of 400)');
  const said=r.ev.length;g.loot=[];while(!g.loot.length||Math.hypot(g.loot[0].x-S.x-W.x,g.loot[0].y-S.y-W.y)>60){g.loot=[];T.bowPlace()}ok(r.ev.length===said&&!/bow/i.test(JSON.stringify(g.banner||'')),'and nothing says so');const l=g.loot[0];ok(l.kind==='tbow'&&l.fz===W.h,'it lies on the top');
  p.fz=0;p.x=l.x;p.y=l.y;G().p=p;ok(!T.bowNear(p),'nobody takes it through the floor');up();const w0=p.weapon;p.actions.push({n:'gun'});st(2);ok(T.bowOn(p)&&p.weapon==='bow'&&!g.loot.some(q=>q.kind==='tbow'),'the key takes it');
  G().p=p;ok(T.heldArm(p)===w0&&s.saveOf(p).weapon===w0,'a save keeps your own weapon');T.equipWeapon('fists');ok(p.weapon==='bow','no other weapon until it is put down');
  const base=T.basicHit(p);ok([0,.9,1,2.5,6].every((t,i)=>Math.abs(T.bowDmg(p,t)-base-2-[0,0,1,2,6][i])<1e-9),'an arrow: the usual hit and 2, and 1 more for each full second');
  const shot=t=>{g.enemies=[];g.shots=[];p.fz=0;p.cl=0;p.lz=0;p.x=S.x+300;p.y=S.y+300;p.cd.slash=0;p.holdT=p.chg=0;const e=foe(420,300),h=e.hp;const s0=()=>{e.x=S.x+420;e.y=S.y+300};inp({l:true,ax:e.x,ay:e.y});st(Math.max(1,Math.round(t*30)),s0);inp({ax:e.x,ay:e.y});let d=0;st(1);d=(g.shots.find(q=>q.fx==='arrow')||{}).dmg;st(40,s0);return[d,h-e.hp]};
  const a=shot(.1),b=shot(3.1);ok(Math.abs(b[0]-a[0]-3)<.01&&a[1]>0&&b[1]>0,'held three seconds, the arrow is worth 3 more ('+a[0].toFixed(1)+', '+b[0].toFixed(1)+') and both hit');
  p.actions.push({n:'gun'});st();ok(!p.wb&&p.weapon===w0&&g.loot.filter(q=>q.kind==='tbow').length===1,'the key puts it down, and your own weapon is back');const d=g.loot.find(q=>q.kind==='tbow');d.x=p.x;d.y=p.y;p.actions.push({n:'gun'});st();ok(p.wb,'and up again');
  p.inv=0;p.fz=0;p.hp=1;p.nearSafe=false;G().p=p;T.hurtPlayer(1e5);ok(!p.wb&&g.loot.some(q=>q.kind==='tbow'),'whoever goes down drops it');st(2)}
 /* the lamp posts and the open fires (Z-232) */
 {const r=mk();s.createRoom(r,'Detective',null,'Lamps');T.enter(r);const bad=[],L=T.LAMPP,F=T.FIRE_LOOK;let n0=0,n1=0;for(let k=1;k<=10;k++){T.enterStage(k);const g=G(),w=g.w,P=w.posts.filter(o=>!o.was),at=o=>(o.y/40|0)*MW_+(o.x/40|0);n0+=P.spots=w.posts.spots;n1+=P.length;
    if(Math.abs(P.length/P.spots-L.share)>.03)bad.push(k+' '+P.length+' of '+P.spots);if(P.some(o=>w.map[at(o)]||w.ground[at(o)]===3))bad.push(k+' a post in a wall or in the water');if(w.lamps.concat(w.posts.filter(o=>o.was)).some(o=>w.map[at(o)]||w.ground[at(o)]===3))bad.push(k+' an open fire in a wall or in the water');
    if(P.some((a,i)=>P.some((b,j)=>j>i&&Math.hypot(a.x-b.x,a.y-b.y)<L.gap*40-1)))bad.push(k+' two too near');if(P.some(o=>Math.hypot(o.x-g.gate.x,o.y-g.gate.y)<400||Math.hypot(o.x-g.tw.x,o.y-g.tw.y)<250||Math.hypot(o.x-g.bk.x,o.y-g.bk.y)<250||Math.abs(o.x-g.safe.x)<400&&Math.abs(o.y-g.safe.y)<320))bad.push(k+' in the way of a building or the boss')}
  ok(!bad.length,'lamp posts stand on a quarter of the places for them ('+n1+' of '+n0+'), on dry open ground, well apart and clear of the buildings'+(bad.length?': '+bad.join(', '):''));
  {T.enterStage(1);const g=G(),w=g.w,a=T.fireLook(),sf=g.safe,n=w.posts.filter(o=>o.was).length;T.enterStage(2);const b=T.fireLook(),two=G().w.lamps.length;
   ok(a.lamp==='OldTown'&&a.fl==='inferno'&&a.smooth===1&&n>2&&w.posts.length>n&&w.fires.length===n+1&&!w.posts.some(o=>Math.abs(o.x-sf.x)<T.HAVEN.w/2+34&&Math.abs(o.y-sf.y)<T.HAVEN.d/2+20)&&!w.lamps.length&&!w.props.some(o=>o.t==='lamp')&&new Set(w.posts.map(o=>o.i)).size===w.posts.length&&b===F[1]&&two>2,'Stage 1 in quick mode: Old Town lamp posts with the inferno flame only ('+w.posts.length+', '+n+' where an open fire was), none in the castle, and Stage 2 keeps its own')}
  ok(F.length===10&&['lamp','hold'].every(q=>new Set(F.map(f=>f[q])).size===10)&&new Set(F.map(f=>f.fl+f.op+f.mv)).size===10&&new Set(F.flatMap(f=>[f.fl,f.op])).size===8,'every stage has its own post, its own fire stand and its own flames, and all eight flames are used')}
 /* the barracks */
 {const r=mk(),p=s.createRoom(r,'Detective',null,'Home');T.enter(r);const g=G(),bad=[],K=T.BUNK,D=W;for(let k=1;k<=10;k++){T.enterStage(k);const b=G().bk,t=G().tw,w=G().w;if(!b){bad.push(k+' has none');continue}if(Math.hypot(b.x-t.x,b.y-t.y)<12*40-1)bad.push(k+' too near the tower');if(Math.hypot(b.x-MW_*20,b.y-MH_*20)>MW_*40*.3)bad.push(k+' far from the middle');
    if(T.blocked(b.x,b.y,13)||T.blocked(b.x,b.y+K.d/2,13)||T.blocked(b.x,b.y+K.d/2+40,13)||!T.blocked(b.x-K.w/2+3,b.y,13)||!T.blocked(b.x,b.y-K.d/2+3,13))bad.push(k+' walls or door');for(const o of K.spots)if(T.blocked(b.x+o.x,b.y+o.y,13))bad.push(k+' '+o.k+' out of reach');
    // from the door to the tower's foot on open ground
    const at=(x,y)=>(y/40|0)*MW_+(x/40|0),seen=new Set([at(b.x+20,b.y+K.d/2+30)]),q=[...seen],goal=at(t.x+20,t.y+D.foot+50);for(let i=0;i<q.length&&!seen.has(goal);i++)for(const d of [1,-1,MW_,-MW_]){const c=q[i]+d;if(!seen.has(c)&&!w.map[c]&&w.ground[c]!==3){seen.add(c);q.push(c)}}if(!seen.has(goal))bad.push(k+' cut off from the tower')}
  ok(!bad.length,'all 10 stages have barracks near the middle, with a door and a dry way to the tower'+(bad.length?': '+bad.join(', '):''));
  const G1=G(),b=G1.bk,go=k=>{const o=K.spots.find(q=>q.k===k);p.x=b.x+o.x;p.y=b.y+o.y;p.input={s:0,x:0,y:0,ax:b.x,ay:b.y,l:false,r:false,sp:false,pv:true}},st=(n=1)=>{for(let i=0;i<n;i++){s.step(r,1/30);r.ev.length=0;T.enter(r)}};G1.spawnT=G1.villT=1e9;G1.enemies=[];
  go('shelf');p.potions=1;p.fast=0;p.magic=9;p.stamina=0;const gold=p.gold;p.actions.push({n:'bunk'});st();ok(p.potions===K.potions&&p.fast===K.other&&p.magic===9&&p.stamina===K.other&&p.gold===gold,'the shelf fills your potions for nothing and takes none away');
  p.hp=p.s.maxHp*.5;st(30);ok(p.hp>p.s.maxHp*.5&&p.nearSafe&&T.havenDist(p)===0,'inside you are safe, heal, and can shop');
  go('bed');p.hp=1;p.mana=0;G1.hour=1;p.actions.push({n:'bunk'});st(5);ok(p.slp>0,'the bed: asleep');st(90);ok(!p.slp&&p.hp===p.s.maxHp&&p.mana>p.s.maxMana*.9&&Math.abs(G1.hour-5.17)<.2&&!T.blocked(p.x,p.y,13),'and awake 4 hours later beside the bed, with full life and mana');
  go('bed');G1.hour=22;p.actions.push({n:'bunk'});st(95);ok(G1.hour>2&&G1.hour<2.4,'a sleep at 22:00 ends after 02:00, and by day it moves the clock on as well');
  G1.hour=1;const q=s.addPlayer(r,'Ranger',null,'Two');T.enter(r);q.input={s:0,x:0,y:0,ax:0,ay:0,l:false,r:false,sp:false,pv:true};go('bed');p.actions.push({n:'bunk'});st(95);ok(G1.hour<1.5,'online, one sleeper does not move the clock');go('bed');q.x=p.x;q.y=p.y+80;p.actions.push({n:'bunk'});q.actions.push({n:'bunk'});st(95);ok(G1.hour>5&&G1.hour<5.7,'everybody together moves it on once, by 4 hours');
  // the door (owner request 2026-12-22)
  {const y0=b.y+K.d/2-K.t/2,use=(w,x,y)=>{w.x=x;w.y=y;w.actions.push({n:'bunk'});st()};q.x=b.x+900;q.y=b.y;ok(!b.shut&&!T.blocked(b.x,y0,13),'the barracks door starts open');
    /* owner 2026-12-25: "Door at barracks won't close when player inside". It shuts wherever E is pressed beside it, and whoever stands in the doorway is moved to the side they are on */const shut=(y)=>{b.shut=0;use(p,b.x,y);const ok=b.shut===1&&!T.bunkWall(p.x,p.y,11)&&!T.blocked(p.x,p.y,11);return ok&&Math.sign(p.y-y0)===(y<y0+1?-1:1)};ok(shut(y0-1)&&shut(y0+6),'somebody in the doorway is moved to the side they are on, and it shuts');const from=[y0-14,y0-24,y0-34,y0-42].map(shut);ok(from.every(Boolean),'E shuts it from everywhere just inside it ('+from.map(Number).join('')+')');b.shut=0;use(p,b.x,y0-40);ok(b.shut===1&&T.blocked(b.x,y0,13)&&T.bunkWall(b.x,y0,1),'E closes it from inside, and then it is a wall');
    use(q,b.x,y0+42);ok(b.shut===0&&!T.blocked(b.x,y0,13),'another player opens it from outside');use(q,b.x,y0+42);ok(b.shut===1,'and closes it from outside');use(p,b.x,y0-40);ok(b.shut===0,'and from inside it opens again');
    use(p,b.x,y0-40);use(q,b.x+300,y0+42);ok(b.shut===1,'from farther away E does nothing to it');T.enterStage(G1.stage);ok(!G().bk.shut,'on the next stage it stands open')}
  p.x=b.x+600;p.y=b.y;p.potions=0;p.actions.push({n:'bunk'});st();ok(p.potions===0&&!p.slp,'from outside it does nothing')}
 {const fs=require('fs'),path=require('path'),src=f=>fs.readFileSync(path.join(__dirname,'../src',f),'utf8'),all=['game.js','ui.js','relax.js'].map(src).join('');ok(T.MASTER_VOL===.7&&all.split('.connect(ac.destination)').length===2&&/mainBus\.connect\(ac\.destination\)/.test(all),'every sound goes through the one volume, at 70%');
  const g=src('guide.js'),d=g.slice(g.indexOf('function drawGuide('),g.indexOf('const metres='));ok(!/alongRoute|lineTo/.test(d)&&/alongRoute/.test(g.slice(g.indexOf('function drawMiniMap('))),'the quest path is drawn on the small map only')}
 {const {p,g,st,up,S}=setup('Detective');g.mp=false;G().p=p;T.addCompanions(2);up();st(240);const ai=G().players.filter(q=>q.ai);ok(ai.length===2&&ai.every(q=>!(q.fz>0)&&!T.blocked(q.x,q.y,10)&&Math.hypot(q.x-S.x,q.y-S.y)<320),'AI teammates wait below while you are up there')}
 {const {p,g,st,up,S,ev}=setup('Detective',{mode:'swarm'},{maxStage:3});p.x=S.x+W.x;p.y=S.y+W.foot;g.swarm.breakT=30;ok(!T.climbWhy(p),'in the Swarm the ladder is open between waves');g.swarm.breakT=0;ok(/wave/.test(T.climbWhy(p)),'and shut during one');
  g.swarm.breakT=.05;up();let k=0;while((p.fz>0||p.cl)&&k++<300){st();G().enemies=[];}ok(p.fz===0&&ev.some(v=>v.e&&v.e[0]==='x'&&/wave is coming/.test(v.e[3]||'')),'a new wave calls everybody down')}
 {const src=require('fs').readFileSync(require('path').join(__dirname,'index.js'),'utf8').match(/function aimIn[\s\S]*?\n(?=const roomList)/)[0],fin=(v,a,b)=>typeof v==='number'&&isFinite(v)?Math.min(b,Math.max(a,v)):0,aimIn=new Function('finite','return '+src)(fin);
  const p={x:400,y:2200,fz:400},A=aimIn(p,400-2500,2200-900),B=aimIn({x:400,y:2200},400-2500,2200-900);ok(Math.abs(Math.atan2(A[1]-2200,A[0]-400)-Math.atan2(-900,-2500))<1e-6&&Math.abs(Math.atan2(B[1]-2200,B[0]-400)-Math.atan2(-900,-2500))<1e-6,'an aim far past the edge of the map keeps its direction on the server');ok(aimIn(p,NaN,'x').every(isFinite),'and a broken one is made safe')}
 {const bad=[],acts=['special','ability','ult','team','heal','dash','jump'];let tries=0;for(const char of Object.keys(T.ABILITIES)){const {p,g,S,inp,st,foe,from}=setup(char);let near=[];const hp=()=>near.reduce((a,e)=>a+e.hp,0);
   const ready=(fz)=>{/* fresh enemies and nobody else: an ally called by the last power, or its fire, is not a reach through the air */g.players=[p];g.enemies=[];g.hazards=[];near=[[-94,0],[0,-94],[68,68]].map(q=>foe(...q));p.pet=null;p.x=S.x+W.x;p.y=S.y+(fz===W.h?W.y:W.foot);p.fz=fz;p.cl=fz===W.h?0:1;p.clT=1;p.lz=p.lv=0;p.cd={};p.abil=p.abilCast=p.ult=p.mv=p.beam=p.blow=null;p.abilT=p.teamCd=p.dashT=p.holdT=p.chg=0;p.rage=100;p.mana=p.s.maxMana;p.hp=p.s.maxHp;g.shots=[]};
   for(const [fz,list] of [[200,acts.concat('click')],[W.h,acts.concat('click','hold')]])for(const a of list){tries++;ready(fz);const h=hp();try{inp({ax:S.x+W.x,ay:S.y+W.y+420});if(a==='click'||a==='hold'){inp({l:true,ax:S.x+W.x,ay:S.y+W.y+420});st(a==='hold'?40:2);inp({ax:S.x+W.x,ay:S.y+W.y+420})}else p.actions.push({n:a});st(fz===W.h?36:12)}catch(e){bad.push(char+' '+a+': '+e.message);continue}
    if(fz!==W.h&&hp()!==h)bad.push(char+' hit somebody from the ladder with '+a);if(fz===W.h&&(p.fz!==W.h||from()>W.walk+.6))bad.push(char+' left the top with '+a);if(fz===W.h&&a!=='ult'&&a!=='ability'&&hp()!==h)bad.push(char+' reached the ground with '+a);
    for(const q of g.players)if(q!==p&&q.fz>0)bad.push(char+': an ally in the air after '+a);if(a==='ability'||a==='ult')st(75)}}
  ok(!bad.length,'all 40 characters: no power, blow or dodge throws them off the tower or reaches through the air ('+tries+' tries)'+(bad.length?': '+bad.slice(0,6).join('; '):''))}}

/* ---------- The river, its bridges and the lakes (GRAPHIC_UP_PLAN Phase 3, 2026-12-17) ---------- */
{const r=mk();s.createRoom(r,'Detective',null,'River');T.enter(r);const g=G(),keep=g.stage,R=T.RIVER,N=200,bad={river:[],count:[],ends:[],way:[],small:[],lakes:[],reach:[]};let pieces=0,least=1e9;
 try{for(let k=0;k<N;k++){g.stage=1+k%10;const seed=1000+k*7919,w=T.genCitySeeded(seed),at=(x,y)=>y*MW_+x,wet=i=>!w.map[i]&&w.ground[i]===3;let s0={x:w.start.x+6,y:w.start.y+5},e0={x:w.boss.x+6,y:w.boss.y+5};if(s0.x>e0.x)[s0,e0]=[e0,s0];
   // one river from the waterfall's pool to the locked end, never broken: water or a bridge on every row
   for(let y=w.fall.pool.y;y<w.lockY;y++){let n=0;for(let x=w.river.x[y]-w.river.w;x<=w.river.x[y]+w.river.w;x++){const c=at(x,y);if(!w.map[c]&&(w.ground[c]===3||w.ground[c]===4))n++}if(!n){bad.river.push(seed);break}}
   if(w.bridges.length!==R.bridges[g.stage-1]||w.ground.filter(v=>v===4).length>w.bridges.reduce((a,b)=>a+(b.x1-b.x0+1)*(b.y1-b.y0+1),0))bad.count.push(seed);
   // each bridge touches dry land at both ends, with a way there from the clearing on its own bank (the haven's or the boss's) that never wades
   const way=(sx,sy,tx,ty)=>{const seen=new Uint8Array(MW_*MH_),q=[at(sx,sy)];seen[q[0]]=1;for(let h=0;h<q.length;h++){const c=q[h];if(Math.abs(c%MW_-tx)<2&&Math.abs((c/MW_|0)-ty)<2)return true;for(const o of [c-1,c+1,c-MW_,c+MW_])if(!seen[o]&&!w.map[o]&&w.ground[o]!==3&&w.ground[o]!==4){seen[o]=1;q.push(o)}}return false};
   for(const b of w.bridges){const m=(b.y0+b.y1)>>1,L=at(b.x0-1,m),E=at(b.x1+1,m);if(w.map[L]||w.map[E]||wet(L)||wet(E))bad.ends.push(seed);else if(!way(s0.x,s0.y,b.x0-1,m)||!way(e0.x,e0.y,b.x1+1,m))bad.way.push(seed)}
   // every other water is a lake of at least 50 tiles: no ponds
   const lab=new Uint8Array(MW_*MH_);for(let i=0;i<lab.length;i++)if(wet(i)&&!lab[i]){const q=[i];lab[i]=1;let river=false;for(let h=0;h<q.length;h++){const c=q[h],x=c%MW_,y=c/MW_|0;if(Math.abs(x-w.river.x[y])<=w.river.w)river=true;for(const o of [c-1,c+1,c-MW_,c+MW_])if(wet(o)&&!lab[o]){lab[o]=1;q.push(o)}}if(!river){pieces++;least=Math.min(least,q.length);if(q.length<50)bad.small.push(seed)}}
   if(!w.lakes.length)bad.lakes.push(seed);
   // the haven, the boss clearing and all open ground join up (wading counts)
   {const seen=new Uint8Array(MW_*MH_),q=[at(s0.x,s0.y)];seen[q[0]]=1;for(let h=0;h<q.length;h++){const c=q[h];for(const o of [c-1,c+1,c-MW_,c+MW_])if(!seen[o]&&!w.map[o]){seen[o]=1;q.push(o)}}if(!seen[at(e0.x,e0.y)]||w.open.some(i=>!seen[i]))bad.reach.push(seed)}}}
 finally{g.stage=keep}
 const say=k=>bad[k].length?' (fails on seeds '+bad[k].slice(0,5).join(', ')+')':'';
 ok(!bad.river.length,'on '+N+' maps one river runs unbroken from the waterfall to the locked end'+say('river'));
 ok(!bad.count.length,'each stage has its own number of bridges (one on Stages 1, 4, 5, 7 and 9, two on the rest), and no trail makes more'+say('count'));
 ok(!bad.ends.length&&!bad.way.length,'every bridge reaches dry land at both ends, with a dry way from the haven and on to the boss'+say('ends')+say('way'));
 ok(!bad.small.length&&!bad.lakes.length,'every map has lakes, and no water outside the river is under 50 tiles ('+pieces+' lakes, the smallest '+least+' tiles)'+say('small')+say('lakes'));
 ok(!bad.reach.length,'the haven, the boss clearing and every open tile can be reached'+say('reach'))}

/* ---------- The waterfall, its cave and the locked end (GRAPHIC_UP_PLAN Phase 4, 2026-12-17) ---------- */
{const r=mk(),p=s.createRoom(r,'Detective',null,'Fall');T.enter(r);const g=G(),keep=g.stage,F=T.FALL,N=200,bad={cave:[],dry:[],cliff:[],out:[],lock:[]};let least=1e9;
 try{for(let k=0;k<N;k++){g.stage=1+k%10;const seed=1000+k*7919,w=T.genCitySeeded(seed),at=(x,y)=>y*MW_+x,f=w.fall,s0=at(w.start.x+6,w.start.y+5),e0=at(w.boss.x+6,w.boss.y+5);
   const reach=(st,ok)=>{const seen=new Uint8Array(MW_*MH_),q=[st];seen[st]=1;for(let h=0;h<q.length;h++){const c=q[h];for(const o of [c-1,c+1,c-MW_,c+MW_])if(!seen[o]&&ok(o)){seen[o]=1;q.push(o)}}return seen};
   const all=reach(s0,o=>!w.map[o]),dry=n=>reach(n,o=>!w.map[o]&&w.ground[o]!==3&&w.ground[o]!==4),mouth=at(f.x,f.face);
   // inside the cliff the only open ground is the cave and its mouth; all of it can be reached, and the mouth by a way that never wades
   let n=0;for(let y=2;y<=f.face;y++)for(let x=f.x-F.cliff;x<=f.x+F.cliff;x++){const i=at(x,y);if(w.map[i])continue;n++;if(!all[i])bad.cave.push(seed);
     if(!(y===f.face?Math.abs(x-f.x)<=1:((x-f.cave.x)/(f.cave.a+.5))**2+((y-f.cave.y)/(f.cave.b+.5))**2<1))bad.cliff.push(seed)}
   least=Math.min(least,n);if(n<40)bad.cave.push(seed);if(!dry(s0)[mouth]&&!dry(e0)[mouth])bad.dry.push(seed);
   // the falling water lands in the pool, in front of the ledge: open water against the ledge, behind it the cliff
   if(w.ground[at(f.x,f.face+2)]!==3||w.map[at(f.x,f.face+2)]||w.ground[at(f.x,f.ledge.y)]!==2||!w.map[at(f.x,f.face-1-2*f.cave.b-1)])bad.cliff.push(seed);
   // the locked end: the river's last rows are water nobody can enter, and no open ground touches the map's edge
   let L=0;for(let i=0;i<MW_*MH_;i++){const y=i/MW_|0;if(w.lock[i]){L++;if(!w.map[i]||w.ground[i]!==3||y<w.lockY)bad.lock.push(seed)}if(!w.map[i]&&(y>=MH_-2||y<2||i%MW_<2||i%MW_>=MW_-2))bad.out.push(seed)}
   if(L<(MH_-w.lockY)*(2*w.river.w+1))bad.lock.push(seed)}}
 finally{g.stage=keep}
 const say=k=>bad[k].length?' (fails on seeds '+[...new Set(bad[k])].slice(0,5).join(', ')+')':'';
 ok(!bad.cave.length&&!bad.dry.length,'on '+N+' maps the cave behind the waterfall can be reached, its mouth without wading (the smallest cave '+least+' tiles)'+say('cave')+say('dry'));
 ok(!bad.cliff.length,'the waterfall\'s cliff is solid but for the cave, with the ledge behind the falling water'+say('cliff'));
 ok(!bad.lock.length&&!bad.out.length,'the river runs on to the map\'s edge as water nobody can enter, and no open ground reaches the edge'+say('lock')+say('out'));
 // in the room's own map: walk and wade down the river as far as you can, and try the cliff
 const w=g.w,f=w.fall,y0=w.lockY-3;p.x=(w.river.x[y0]+.5)*40;p.y=(y0+.5)*40;for(let i=0;i<400;i++)T.moveBody(p,0,6);
 ok(p.y<w.lockY*40,'walking down the river stops before its locked end (at row '+(p.y/40).toFixed(1)+', locked from '+w.lockY+')');
 p.x=(f.x+F.cliff+1.5)*40;p.y=(f.face+3.5)*40;for(let i=0;i<120;i++)T.moveBody(p,0,-6);ok(T.blocked((f.x+.5)*40,(f.cave.y-f.cave.b-1.5)*40,13)&&p.y>3*40&&!T.inCave(p),'nobody climbs the waterfall\'s cliff');
 ok(T.inCave({x:(f.cave.x+.5)*40,y:(f.cave.y+.5)*40})&&T.inCave({x:(f.x+.5)*40,y:(f.face+.5)*40})&&!T.inCave({x:(f.x+.5)*40,y:(f.ledge.y+.5)*40})&&!T.inCave(g.safe),'the cave and its mouth count as the cave for its song; the ledge and the haven don\'t')}

/* ---------- Relax mode (owner request 2026-12-20) ---------- */
{const r=mk();s.createRoom(r,'Detective',null,'Relax');T.enter(r);const RX=T.RELAX,d=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y),go=(sec,inp)=>{for(let i=0;i<Math.round(sec*30);i++)T.relaxUpdate(1/30,Object.assign({x:0,y:0,up:false,down:false},inp))};
 const N=40,bad={world:[],bike:[],mate:[],spot:[]};let near=1e9,far=0,tight=0;
 for(let k=0;k<N;k++){T.relaxRun('Detective');const g=G(),R=g.relax,b=R.bike,m=R.mate,p=g.p;
   if(g.enemies.length||g.npcs.length||g.loot.length||g.side.length||g.boss||g.props.length)bad.world.push(k);
   const db=d(p,b),dm=Math.min(d(p,m),d(b,m));near=Math.min(near,db);far=Math.max(far,db);
   if(db<RX.place.bikeMin-1||db>RX.place.bikeMax+1||T.hardIn(b.x,b.y,16))bad.bike.push(k);if(T.hardIn(b.x,b.y,46))tight++;if(dm<RX.place.mateMin*.8)bad.mate.push(Math.round(dm));
   for(const o of [p,b,m])if(T.blocked(o.x,o.y,13)||T.inCave(o)||T.wetAt(o.x,o.y))bad.spot.push(k)}
 ok(!bad.world.length,'relax mode: '+N+' starts with no enemies, villagers, boss, loot, quests or props');
 ok(!bad.bike.length&&!bad.mate.length,'relax mode: the bike starts a short walk away ('+Math.round(near)+' to '+Math.round(far)+' units) and the friend far from both'+(bad.mate.length?' (friend at '+bad.mate.slice(0,4)+')':''));
 ok(!bad.spot.length,'relax mode: C1, the bike and the friend start on open dry ground, out of the cave');
 ok(tight<=1,'relax mode: with room to walk round the bike');
 const g=G(),R=g.relax,b=R.bike,m=R.mate,p=g.p;
 ok(!T.havenWall(g.safe.x+T.HAVEN.w/2,g.safe.y,4)&&!T.blocked(g.safe.x+T.HAVEN.w/2,g.safe.y,4)||T.blocked(g.safe.x+T.HAVEN.w/2,g.safe.y,0),'relax mode: no castle walls');
 ok(!g.w.lamps.length&&!g.w.props.some(o=>o.t==='lamp')&&g.w.posts.length>2&&T.fireLook().lamp==='OldTown'&&T.fireLook().fl==='inferno','relax mode: every open fire is an Old Town lamp post with the inferno flame ('+g.w.posts.length+')');
 go(5);ok(g.hour===RX.hour&&Math.abs(T.nightness(g.hour)-RX.night)<1e-9,'relax mode: it stays night ('+g.hour+':00), drawn at '+RX.night+' of full dark');
 // walking, and the bike out of reach
 /* towards the middle: a start near the east edge ended at the map's border */const to=p.x>T.MW*20?-1:1;if(g.tw&&Math.abs(g.tw.y-p.y)<200&&(g.tw.x-p.x)*to>-100&&(g.tw.x-p.x)*to<600)p.y+=(p.y<T.MH*20?1:-1)*400;/* and not into the watchtower */flat(p.x,p.y,10,6);const leg=()=>{const x=p.x;go(.3,{x:to});return(p.x-x)*to/.3},h1=leg();go(1.2,{x:to});const h2=leg();go(.5);const h0=Math.hypot(p.rvx,p.rvy),h3=leg();
 ok(h2>RX.walk*.95&&h2<RX.walk*1.05&&h1<h2*.45,'relax mode: a walk starts heavy and gets easy ('+Math.round(h1)+' then '+Math.round(h2)+' units a second)');
 ok(h0===0&&h3<h2*.45,'relax mode: after a stop the next walk starts heavy again ('+Math.round(h3)+')');go(.6);
 {flat(p.x,p.y,6,6);go(.2,{up:true});const up1=p.lz>0;go(1.2,{up:true});const held=!(p.lz>0)&&!(p.lv>0);go(.1);go(.2,{up:true});ok(up1&&held&&p.lz>0&&!b.rider,'relax mode: Space jumps on foot, once for each press (holding it does not jump again)');go(1)}
 p.x=b.x+RX.bike.reach+20;p.y=b.y;ok(T.relaxRide()==='far'&&!b.rider&&!p.bike,'relax mode: E does nothing away from the bike');
 // riding alone: faster than walking, and no flying
 b.x=Math.min(b.x,40*(T.MW-40));/* the watchtower is no tile: flat() leaves it, and on 1 map in 1900 it stood in the way */if(g.tw&&Math.abs(g.tw.y-b.y)<260&&g.tw.x>b.x-300&&g.tw.x<b.x+1400)b.y+=(b.y<T.MH*20?1:-1)*640;flat(b.x+560,b.y,30,3);p.x=b.x+20;p.y=b.y;b.a=0;ok(T.relaxRide()==='on'&&!b.rider,'relax mode: E near the bike starts getting on');{let right=false;for(let i=0;i<120&&!b.rider;i++){go(1/30);if(!b.rider&&Math.abs(p.y-b.y)<5&&Math.abs(p.x-b.x)<18)right=true}
  ok(b.rider&&p.bike&&b.mount>0&&!right,'relax mode: he walks round to its left side, not through it, and climbs on');const mx=b.x;go(1,{x:1});ok(b.x===mx,'relax mode: the bike waits while he climbs on');go(RX.bike.on)}
 const bx=b.x;go(3,{x:1});ok(b.v>RX.bike.top*.95&&b.v<=RX.bike.top&&RX.bike.top>RX.walk&&b.x>bx,'relax mode: the bike rides at '+Math.round(b.v)+' units a second');
 const v1=b.v;go(3,{x:1,up:true});const v2=b.v,t1=b.tier;ok(v2>v1*1.3&&t1===1&&b.z===0,'relax mode: Space pedals fast ('+Math.round(v1)+' to '+Math.round(v2)+' units a second)');
 ok(RX.walk===120&&RX.bike.top===180&&RX.bike.fast===240&&RX.bike.sway===300,'relax mode: the owner\'s speeds: walk 120, bike 180, 240 and 300');
 {const hold=(x)=>{b.x=40*50;b.y=p.y;go(1/30,{x:1,up:true})};flat(40*50,b.y,34,3);b.x=40*30;p.x=b.x;go(6.5,{x:1,up:true});const t2=b.tier;b.x=40*30;p.x=b.x;go(3,{x:1,up:true});ok(t2===1&&b.tier===2&&b.v>v2*1.2,'relax mode: Space held for more than 10 s rides fastest, wobbling ('+Math.round(b.v)+' units a second)');
  go(.3,{x:1});ok(b.tier===0,'relax mode: letting go of Space ends the wobble')}
 // steering: a curve, not a spin; and rolling back
 {flat(40*40,b.y,20,8);b.x=p.x=40*40;b.a=0;b.v=RX.bike.top;b.turnV=0;let most=0,jerk=0,last=0;for(let i=0;i<75;i++){go(1/30,{y:1});most=Math.max(most,b.turnV);jerk=Math.max(jerk,Math.abs(b.turnV-last));last=b.turnV}
  ok(Math.abs(b.a-Math.PI/2)<.12&&most<=RX.bike.turn&&jerk<.6&&b.x>40*40+20,'relax mode: a turn is a curve that eases in and out ('+most.toFixed(2)+' radians a second at most)');
  b.y=p.y=Math.min(b.y,40*(T.MH-14));flat(40*40,b.y,14,5);/* the turn before it left the cleared ground */{const lost=[],y0=b.y;for(const [v,up] of [[RX.bike.top,false],[RX.bike.fast,true]]){b.x=p.x=40*36;b.y=p.y;b.a=0;b.v=v;b.turnV=0;let low=v;for(let i=0;i<60;i++){const a=b.a+1.4;go(1/30,{x:Math.cos(a),y:Math.sin(a),up});b.x=p.x=40*36;b.y=p.y=y0;low=Math.min(low,b.v)}lost.push(1-low/v)}ok(lost.every(q=>q<.02),'relax mode: a long sharp turn keeps the speed ('+lost.map(q=>(q*100).toFixed(1)+'%').join(' and ')+' lost)')}
  b.y=p.y=Math.min(b.y,40*(T.MH-14));flat(40*40,b.y,14,8);b.x=p.x=40*40;b.a=0;b.v=b.turnV=0;b.back=false;go(1.5,{x:-1,back:true});ok(b.x<40*40-12&&b.v===-RX.bike.back&&Math.abs(b.a)<1e-6,'relax mode: S in third person rolls it straight back ('+Math.round(40*40-b.x)+' units in 1.5 s)');
  b.x=p.x=40*40;b.a=0;b.v=b.turnV=0;b.back=false;go(5,{x:-1});ok(Math.abs(b.a-Math.PI)<.2&&b.v>40,'relax mode: pushed the other way from a stand it backs round and rides off');b.v=0;b.a=0}
 /* water (owner 2026-12-22): over the shore in a hop by itself, slower in the water, off it he swims, and on again; the same in third person */
 {const keep={x:b.x,y:b.y},ty=b.y/40|0,W=g.w,MW_=T.MW,old=[],x0=40*40;flat(40*42,b.y,24,6);for(let j=-4;j<=4;j++)for(let i=40;i<54;i++){const k=(ty+j)*MW_+i;old.push([k,W.ground[k]]);W.ground[k]=3}
  const y0=(ty+.5)*40,start=(x,a,v=0)=>{Object.assign(b,{x,y:y0,a,v,z:0,turnV:0,back:false,hop:0,hopGap:0,rider:1,mount:0,off:false,offT:0,holdT:0,tier:0});p.x=x;p.y=y0;p.bike=true};
  for(const pov of [false,true]){p.pov=pov;const say=pov?' (third person)':'';start(x0-260,0);let hop=0,from=0,low=999;for(let i=0;i<75;i++){go(1/30,{x:1});if(b.hop>0&&!hop){hop=1;from=b.x}if(b.hop>0)low=Math.min(low,b.v)}
   ok(hop&&from<x0&&x0-from<60&&low>RX.bike.top*.9&&b.x>x0,'relax mode: the bike hops into the water by itself, without a stop'+say);
   go(1.5,{x:1});const w1=b.v;go(1.5,{x:1,up:true});ok(Math.abs(w1-RX.bike.top*RX.water.bike)<3&&b.v>w1*1.2&&b.v<=RX.bike.fast*RX.water.bike+1,'relax mode: it is slower in the water ('+Math.round(w1)+', and '+Math.round(b.v)+' with Space)'+say);
   start(x0+300,Math.PI,60);let out=0;for(let i=0;i<150&&b.x>x0-100;i++){go(1/30,{x:-1});if(b.hop>0)out=1}go(1.5,{x:-1});ok(out&&b.x<x0-100&&b.v>RX.bike.top*.9,'relax mode: it hops out again and is as fast as before'+say);
   start(x0+240,0);T.relaxRide();go(3.2);const sw=!b.rider&&T.swims(p),a=[p.x,p.y];p.y=y0-20;p.x=x0+200;go(1.2,{x:1});const x1=p.x;go(.5,{x:1});const v=(p.x-x1)*2;go(.3);ok(sw&&Math.abs(v-RX.walk*RX.water.foot)<4,'relax mode: off the bike he swims ('+Math.round(v)+' units a second)'+say);
   go(1/30,{up:true});go(.3,{up:true});ok(!(p.lz>0),'relax mode: no jumping while he swims'+say);go(.2);
   for(const [dx,dy] of [[-30,25],[35,-20]]){p.x=b.x+dx;p.y=b.y+dy;p.rvx=p.rvy=0;ok(T.relaxRide()==='on','relax mode: E in the water');let n=0;while(!b.rider&&n++<200)go(1/30);ok(b.rider&&n<181,'relax mode: he swims round and climbs on again ('+(n/30).toFixed(1)+' s)'+say);if(dx<0){go(RX.bike.on+.1);T.relaxRide();go(3.2)}}
   go(RX.bike.on+.1);go(1,{x:1});ok(b.v>40,'relax mode: and rides on from there'+say);
   // from the shore, to a bike left in the water
   start(x0+30,Math.PI/2);T.relaxGetOff();p.x=x0-20;p.y=y0;T.relaxRide();{let n=0;while(!b.rider&&n++<200)go(1/30);ok(b.rider,'relax mode: from the shore he gets in and onto the bike ('+(n/30).toFixed(1)+' s)'+say)}}
  p.pov=false;for(const [k,v] of old)W.ground[k]=v;start(keep.x,0);b.y=p.y=keep.y;go(.1)}
 const taps=(n=3)=>{for(let i=0;i<n;i++){go(.1,{up:true});go(.1)}};taps();go(1,{up:true});ok(!b.fly&&b.z===0&&p.fz===0,'relax mode: three taps of Space do not fly alone');
 b.x=Math.max(b.x-600,40*20);p.x=b.x;b.v=RX.bike.sway;go(6);ok(b.v<1,'relax mode: let go and the bike rolls to a stop');
 // finding the friend
 flat(p.x,p.y,8,4);m.x=p.x+RX.mate.callR+40;m.y=p.y;m.home={x:m.x,y:m.y};ok(T.relaxCall()==='far'&&!m.follow&&!R.found,'relax mode: F does nothing far from the friend');
 m.x=p.x+70;m.y=p.y;m.home={x:m.x,y:m.y};ok(T.relaxCall()==='follow'&&m.follow&&R.found&&R.cue==='found'&&T.relaxCall()==='already','relax mode: F near the friend makes them follow, once, and cues the finding song');
 R.cue=null;go(1);ok(!m.seat&&!m.moving&&m.hold>0,'relax mode: the friend stands and waves back first');{let n=0;while(!m.seat&&n++<180)go(1/30);ok(n<150,'relax mode: then she walks to the bike and climbs on ('+(n/30).toFixed(1)+' s)')}ok(b.mate&&m.seat&&R.together&&R.cue==='together','relax mode: the friend hops on a slow bike beside them');
 // 2026-12-22: E in the air always brings it down, also over woods and near the map's edge (one landing in five used to hang over the trees for ever)
 {const keep=[p.x,p.y],K=Object.assign({},b),S=Object.assign({},m);let n=0,slow=0,most=0;const down=(x,y)=>{Object.assign(b,{x,y,a:Math.random()*6.28,z:60+Math.random()*200,v:Math.random()*130,vz:0,cv:0,rider:1,mount:0,off:false,offT:0,fly:true,up:true,flyT:5,upT:5,glT:0,landing:false,landTo:null,mate:true,mateT:0,mateOff:false});p.bike=true;p.x=x;p.y=y;m.seat=m.follow=true;T.relaxRide();let t=0;while(b.rider&&t<30){go(1/30);t+=1/30}most=Math.max(most,t);if(t>=30||T.blocked(p.x,p.y,13))slow++};for(let i=0;i<120;i++){const x=(9+Math.random()*(T.MW-18))*40,y=(9+Math.random()*(T.MH-18))*40;if(i%2&&!T.blocked(x,y,16))continue;n++;down(x,y)}
  ok(n>45&&!slow,'relax mode: E in the air brings it down on open ground from anywhere ('+n+' landings, '+most.toFixed(1)+' s at most)');
  /* Z-298: beside the watchtower too (1 landing in 60 there chose a place the tower pushes it out of, and hung in the air) */if(g.tw){slow=most=0;for(let i=0;i<400;i++){const a=i*2.4,r=i/2;down(g.tw.x+Math.cos(a)*r,g.tw.y+Math.sin(a)*r)}ok(!slow,'relax mode: and beside the watchtower ('+slow+' of 400 stayed up, '+most.toFixed(1)+' s at most)')}for(const k in b)if(!(k in K))delete b[k];Object.assign(b,K);Object.assign(m,S);p.x=keep[0];p.y=keep[1];p.bike=!!b.rider}
 // 2026-12-22 (owner: "make both"): she climbs on beside the child seat while the bike stands still, and climbs off before C1 does
 {while(b.mateT>0)go(1/30);T.relaxGetOff();const s=Math.sin(b.a),c=Math.cos(b.a);b.rider=1;b.mount=0;b.v=0;p.bike=true;p.x=b.x;p.y=b.y;m.x=b.x-c*40+s*28;m.y=b.y-s*40-c*28;m.follow=true;m.boardT=0;let n=0;while(!m.seat&&n++<120)go(1/30);const near=Math.hypot(m.x-b.x,m.y-b.y)<40,x0=b.x,y0=b.y,side=m.side;go(1,{x:1});const still=Math.hypot(b.x-x0,b.y-y0),wait=T.relaxRide();go(.5);
  ok(m.seat&&n<90&&near&&side===1&&still<1&&wait==='wait'&&!(b.mateT>0),'relax mode: the friend walks to the side of the child seat and climbs on while the bike stands still ('+(n/30).toFixed(1)+' s to get there)');
  T.relaxRide();let mateAt=0,meAt=0;for(let i=1;i<=150&&!meAt;i++){go(1/30);if(!m.seat&&!mateAt)mateAt=i/30;if(!b.rider)meAt=i/30}ok(mateAt>1&&meAt>mateAt&&meAt<3.2&&!b.mate&&!b.mateOff&&m.side===-1,'relax mode: getting off, the friend climbs down first and C1 after ('+mateAt.toFixed(1)+' and '+meAt.toFixed(1)+' s)');
  b.rider=1;b.mount=0;b.v=0;p.bike=true;p.x=b.x;p.y=b.y;n=0;while((!m.seat||b.mateT>0)&&n++<200)go(1/30);ok(m.seat&&b.mate,'relax mode: and gets on again')}
 // flying together
 R.cue=null;go(2,{up:true});ok(b.z===0&&!b.fly,'relax mode: together, holding Space does not take off on its own');
 taps(2);go(.6);ok(!b.fly&&b.z===0,'relax mode: two taps are not enough');
 b.taps=0;go(1/30,{fly:true});go(.3);ok(b.fly&&!b.up,'relax mode: one tap of the Fly button on touch screens takes off too');go(.2,{down:true});ok(!b.fly&&b.z===0,'relax mode: Down while the wings open calls it off');
 flat(40*50,b.y,34,6);b.x=p.x=40*30;b.a=0;b.v=0;go(2,{x:1});taps(3);const z1=b.z;ok(b.fly&&!b.up&&z1===0,'relax mode: the wings open before it lifts');
 {let vm=0,am=0,lv=0,slow=1e9,x=b.x,n=0;while(b.z<=60&&n++<200){go(1/30,{x:1,up:true});if(b.z>0){slow=Math.min(slow,(b.x-x)*30);vm=Math.max(vm,b.vz);am=Math.max(am,Math.abs(b.vz-lv)*30)}x=b.x;lv=b.vz}
  ok(slow>60&&b.z>60,'relax mode: it rides on while it lifts off ('+Math.round(slow)+' units a second at its slowest; it used to stop dead below '+RX.fly.clear+')');ok(vm<=RX.fly.climb&&am<110,'relax mode: the lift-off eases in ('+Math.round(am)+' units a second each second at most; it used to jump to 200 at once)')}
 go(1,{up:true});const z2=b.z;ok(b.fly&&z2>40&&p.fz===b.z&&m.z===b.z,'relax mode: together, three taps of Space fly, and holding it climbs (to '+Math.round(z2)+')');
 go(30,{up:true,x:1});ok(Math.abs(b.z-RX.fly.ceil)<1e-6,'relax mode: it climbs no higher than '+RX.fly.ceil);
 const z3=b.z;go(2);const f1=z3-b.z,z4=b.z;go(2);const f2=z4-b.z;go(4);const z5=b.z;go(2);const f3=z5-b.z;
 ok(f1>=0&&f1<12&&f2>f1&&f3>f2&&f3<=RX.fly.glide*2+1&&b.v>RX.fly.cruise*.9,'relax mode: let go of Space and it glides forward, nearly level, then sinks faster little by little ('+[f1,f2,f3].map(Math.round).join(', ')+' units in 2 s, after 0, 2 and 8 s)');go(3,{up:true});
 // how it tilts (owner 2026-12-26): front up while it climbs and at the top, level for a while after Space, then slowly down; never a jerk
 {go(12,{up:true,x:1});const deg=q=>q*180/Math.PI,top=deg(b.pitch),P=[];let lp=b.pitch,rate=0;for(let i=0;i<30*13;i++){go(1/30);P.push(deg(b.pitch));rate=Math.max(rate,Math.abs(b.pitch-lp)*30);lp=b.pitch}
  const flatT=P.filter(q=>Math.abs(q)<1.5).length/30,at=t=>P[Math.round(t*30)-1];if(process.env.TILT)console.log('tilt each second after letting go:',[1,2,3,4,5,6,7,8,9,10,11,12,13].map(t=>at(t).toFixed(1)).join(' '),'| height',Math.round(b.z));
  ok(b.z>=RX.fly.ceil*.4&&top>5&&top<9,'relax mode: at the top, still climbing, its front stays up ('+top.toFixed(1)+' degrees)');
  ok(flatT>=2&&flatT<5&&at(12)<-8&&at(12)>-13&&P.every((q,i)=>i<150||q<=P[i-1]+.01),'relax mode: let go of Space, it stays level for '+flatT.toFixed(1)+' s, then tips down little by little (to '+(-at(12)).toFixed(1)+' degrees)');
  const r0=deg(rate);lp=b.pitch;rate=0;let up=0;for(let i=0;i<90;i++){go(1/30,{up:true,x:1});rate=Math.max(rate,Math.abs(b.pitch-lp)*30);lp=b.pitch;up=Math.max(up,deg(lp))}ok(r0<8&&deg(rate)<22&&up>8,'relax mode: it never tilts with a jerk ('+r0.toFixed(1)+' degrees a second at most by itself, '+deg(rate).toFixed(1)+' when Space lifts it again)')}
 // over a wall it flies on, and it never comes down onto one
 b.x=40*20.5;b.y=40*20.5;b.a=0;b.v=0;const W=g.w,row=20,MW_=T.MW;for(let i=22;i<60;i++)for(let j=17;j<24;j++)W.map[j*MW_+i]=1;
 go(2.4,{x:1});ok(b.x>40*22.5&&T.blocked(b.x,b.y,16),'relax mode: high up it flies over walls');b.v=0;go(9,{down:true});ok(b.z>=RX.fly.clear-1e-6,'relax mode: it will not come down onto a wall (it hovers at '+Math.round(b.z)+')');
 // E over the wall: it drifts by itself to open ground and comes down there (it never lands on the wall)
 {const sx=b.x,sy=b.y,sz=b.z,sv=b.v;ok(T.relaxRide()==='land'&&b.landing,'relax mode: E over a wall starts the landing');let onWall=false;for(let i=0;i<900&&b.rider;i++){go(1/30);if(b.z<RX.fly.clear-1&&T.blocked(b.x,b.y,16))onWall=true}
  ok(!b.rider&&!onWall&&!T.blocked(p.x,p.y,13),'relax mode: landing over a wall drifts to open ground and lands there ('+Math.round(Math.hypot(b.x-sx,b.y-sy))+' units over)');
  // back up over the wall with the friend on, for the landing below
  b.x=sx;b.y=sy;b.z=sz;b.v=sv;b.rider=1;b.fly=true;b.flyT=1;b.vz=0;b.landing=false;b.landTo=null;p.bike=true;p.x=b.x;p.y=b.y;T.relaxSeat()}
 // E in the air lands, then both get off on open ground
 for(let i=22;i<60;i++)for(let j=17;j<24;j++)W.map[j*MW_+i]=0;flat(b.x,b.y,6,6);ok(T.relaxRide()==='land'&&b.landing,'relax mode: E in the air starts the landing');
 {let v=0,z=b.z,n=0;while(b.z>0&&n++<900){go(1/30);if(b.z>0)v=(z-b.z)*30;z=b.z}ok(b.z===0&&v<14,'relax mode: it touches down softly ('+v.toFixed(1)+' units a second; it used to be '+170+')')}
 go(6);ok(!b.rider&&!p.bike&&p.fz===0&&!m.seat&&m.follow&&!T.blocked(p.x,p.y,13)&&!T.blocked(m.x,m.y,9),'relax mode: on landing both get off on open ground, and the friend keeps following');
 // the friend catches up, or comes over when left far behind
 {const w=g.tw,R=w&&(T.WATCH.r+T.WATCH.in)/2,x=w&&w.x-Math.cos(w.a)*R,y=w&&w.y-Math.sin(w.a)*R;ok(w&&T.towerWall(x,y,4)&&T.blocked(x,y,4),'relax mode: the watchtower stands on the map, its round wall solid')}
 p.x=m.x+600;p.y=m.y;flat(p.x,p.y,20,4);flat(m.x,m.y,4,4);const d0=d(p,m);go(1.5);ok(d(p,m)<d0-300,'relax mode: the friend runs to catch up ('+Math.round(d0)+' to '+Math.round(d(p,m))+' units)');
 m.x=p.x+RX.mate.lost+400;go(1/30);ok(d(p,m)<300,'relax mode: a friend left far behind comes over');
 // stuck behind a wall the friend steps round to a free spot beside you
 flat(p.x,p.y,8,8);{const tx=(p.x/40|0)+3,ty=p.y/40|0;for(let j=ty-3;j<=ty+3;j++)W.map[j*MW_+tx]=1;m.x=(tx+2.5)*40;m.y=p.y;m.stuck=0;go(2.5);
  ok(m.x<tx*40&&d(p,m)<RX.mate.keep*2&&!T.blocked(m.x,m.y,9),'relax mode: a friend stuck behind a wall steps round to you');for(let j=ty-3;j<=ty+3;j++)W.map[j*MW_+tx]=0}
 T.enter(room)}

/* Phase 21.1: nobody and nothing starts in water, on 200 maps (20 a stage), and calm villagers stay out of it */
{const wet=(g,o)=>T.wetAt(o.x,o.y),seen={},bad=[];let walkers=0,swim=0,n0=0,who='';
 for(let st=1;st<=10;st++)for(let k=0;k<20;k++){const r=mk(),p=s.createRoom(r,'Detective',{lvl:st*3,maxStage:st},'A',{mode:'story',stage:st});T.enter(r);const g=G();
  for(const [kind,l] of [['enemy',g.enemies],['villager',g.npcs],['prop',g.props]])for(const o of l){n0++;if(wet(g,o))bad.push('Stage '+st+' '+(o.kind&&kind==='prop'?o.kind:kind))}
  if(!k){for(let i=0;i<600;i++){p.inv=1e9;s.step(r,1/30);r.ev.length=0}T.enter(r);const calm=c=>G().npcs.includes(c)/* at dusk some go home */&&!c.dead&&!c.scare&&!(c.sw>0)&&wet(G(),c)&&!G().enemies.some(e=>!e.dead&&Math.hypot(e.x-c.x,e.y-c.y)<400);walkers+=G().npcs.length;let L=G().npcs.filter(calm);/* one back from a swim is still wading out: only those who stay in count */for(let j=0;j<36&&L.length;j++){for(let i=0;i<15;i++){p.inv=1e9;s.step(r,1/30);r.ev.length=0}T.enter(r);L=L.filter(calm)}swim+=L.length;for(const c of L)who+=' stage '+st+' '+JSON.stringify([c.name,c.x|0,c.y|0,c.wb,+(c.wa||0).toFixed(2),c.campX&&[c.campX|0,c.campY|0],c.t])}}
 ok(n0>5000&&!bad.length,'200 maps: no enemy, villager or quest piece starts in water ('+n0+' looked at)'+(bad.length?' '+bad.slice(0,6).join(', '):''));
 ok(walkers>50&&!swim,'after 20 seconds calm villagers are on land, out for a swim or wading back ('+swim+' of '+walkers+' stay in water)'+who);
 // a villager standing in water wades out, and one on the shore does not walk in
 const r=mk(),p=s.createRoom(r,'Detective',{lvl:3,maxStage:1},'A',{mode:'story',stage:1});T.enter(r);const g=G(),W=g.w,ww=W.ground.findIndex((v,i)=>v===3&&!W.map[i]&&Math.hypot((i%MW_+.5)*40-g.safe.x,((i/MW_|0)+.5)*40-g.safe.y)>600);
 const o={x:(ww%MW_+.5)*40,y:((ww/MW_|0)+.5)*40},dry=T.dryNear(o.x,o.y,9);ok(T.wetAt(o.x,o.y)&&!T.wetAt(dry.x,dry.y)&&!T.blocked(dry.x,dry.y,9),'dryNear finds dry open ground beside water');
 const c=g.npcs.find(n=>!n.fixed&&!n.wounded&&n.campX===undefined);g.npcs=[c];let k=0;Object.assign(c,{x:o.x,y:o.y,sw:0,t:0,scare:0,kx:0,ky:0,dx:0,dy:0});for(;k<600&&T.wetAt(c.x,c.y);k++){g.enemies.length=0;g.spawnT=g.villT=1e9;p.inv=1e9;s.step(r,1/30);r.ev.length=0;T.enter(r)}
 ok(k<600,'and a calm villager in the water wades straight back to it ('+(k/30).toFixed(1)+' seconds)');
 // a pool walled in but for a gap at the far end: the nearest dry spot is behind the wall, the way out is round it
 const bx=30,by=30;flat((bx+4)*40,(by+4)*40,9,8);for(let j=by;j<=by+6;j++)for(let i=bx;i<=bx+7;i++){W.ground[j*MW_+i]=3;if(j===by||j===by+6||i===bx+7)W.map[j*MW_+i]=1}
 Object.assign(c,{x:(bx+6.5)*40,y:(by+3.5)*40,sw:0,t:0,wt:0,wb:0,scare:0,kx:0,ky:0,dx:0,dy:0});const d1=T.dryNear(c.x,c.y,9);p.x=c.x+900;p.y=c.y;for(k=0;k<900&&T.wetAt(c.x,c.y);k++){g.enemies.length=0;g.spawnT=g.villT=1e9;p.inv=1e9;s.step(r,1/30);r.ev.length=0;T.enter(r)}
 ok(d1.x>(bx+7)*40&&k<900&&c.x<(bx+1)*40,'walled in on three sides, with the nearest land behind the wall, they go round ('+(k/30).toFixed(1)+' seconds)')}

/* ---------- Benches beside the lamp posts (owner 2026-12-23: "player to rest, maximum 2 player can sit down, press E to sit/get up", "C2 can sit together when C1 wave at her") ---------- */
{const r=mk(),p=s.createRoom(r,'Detective',null,'Sit'),q=s.addPlayer(r,'Firefighter',null,'Two'),c=s.addPlayer(r,'Gunslinger',null,'Three');T.enter(r);const g=G(),B=T.benches(),W=g.w,st=k=>{for(let i=0;i<k;i++){g.enemies.length=0;g.spawnT=g.villT=1e9;s.step(r,1/30)}T.enter(r)},gr=(x,y)=>W.ground[(y/40|0)*MW_+(x/40|0)];
 g.npcs=[];const wrong=B.filter(o=>!W.posts.some(l=>l.x===o.px&&l.y===o.py)||[0,1].some(k=>{const m=T.benchSeat(o,k,T.BENCH.big);return T.blocked(m.x,m.y,4)||gr(m.x,m.y)>2})||W.props.some(l=>['tree','rock','shrub','ruin'].includes(l.t)&&Math.hypot(l.x-o.x,l.y-o.y)<50)||B.some(l=>l!==o&&Math.hypot(l.x-o.x,l.y-o.y)<300));
 ok(B.length>=12&&B.length<W.posts.length&&!wrong.length,'benches: '+B.length+' of the '+W.posts.length+' lamp posts of Stage 1 have one, on open dry ground, clear of trees and rocks and apart from each other');
 const o=B[0],put=(a,k)=>{const m=T.benchSeat(o,k,T.BENCH.big*(a.input&&a.input.pv||a.pov?T.BENCH.tp:1));a.x=m.x+Math.cos(o.a)*14;a.y=m.y+Math.sin(o.a)*14;a.inv=1e9};for(const a of [p,q,c]){a.inv=1e9;a.x=o.px+500;a.y=o.py}
 p.actions.push({n:'sit'});st(3);ok(!p.sit,'benches: E away from one does nothing');
 put(p,0);p.actions.push({n:'sit'});st(20);const f=Math.cos(p.moveA-o.a);ok(p.sit===1&&f>.99&&!p.moving,'benches: E sits you down, facing the way the bench does');
 put(q,0);q.actions.push({n:'sit'});st(20);ok(q.sit===2&&Math.hypot(p.x-q.x,p.y-q.y)>14,'benches: the second player gets the other seat');
 put(c,0);c.actions.push({n:'sit'});st(20);ok(!c.sit,'benches: there is no third seat');
 const x0=p.x,y0=p.y;p.actions.push({n:'sit'});st(20);ok(!p.sit&&(p.x-x0)*Math.cos(o.a)+(p.y-y0)*Math.sin(o.a)>8,'benches: E again gets you up, in front of it');
 c.actions.push({n:'sit'});st(20);ok(c.sit===1,'benches: the free seat can be taken again');
 c.input.x=Math.cos(o.a);c.input.y=Math.sin(o.a);st(25);c.input.x=c.input.y=0;ok(!c.sit,'benches: walking off gets you up');
 q.stunT=1;st(2);ok(!q.sit,'benches: a stun takes you off it');q.stunT=0;
 put(p,1);p.actions.push({n:'sit'});st(20);const was=p.sit;p.deadT=5;st(2);ok(was===2&&!p.sit,'benches: nobody sits while they are down')}
{const r=mk();s.createRoom(r,'Detective',null,'Relax');T.enter(r);T.relaxRun('Detective');const g=G(),R=g.relax,m=R.mate,b=R.bike,p=g.p,B=T.benches(),go=(sec,inp)=>{for(let i=0;i<Math.round(sec*30);i++)T.relaxUpdate(1/30,Object.assign({x:0,y:0,up:false,down:false},inp))};
 ok(B.length>=5&&B.length<g.w.posts.length&&B.every(o=>g.w.posts.some(l=>l.x===o.px&&l.y===o.py)),'relax mode: '+B.length+' of its '+g.w.posts.length+' lamp posts have a bench');
 let joined=0,left=0,worst=0;for(let i=0;i<B.length;i++)for(const k of [0,1]){const o=B[i],h=T.benchSeat(o,k,.45),a=i*1.7+k*2;p.sit=0;m.sit=m.toSit=0;m.seat=false;p.x=h.x+Math.cos(o.a)*12;p.y=h.y+Math.sin(o.a)*12;
   let far=null;for(let j=0;j<16&&!far;j++){const x=o.px+Math.cos(a+j*.4)*190,y=o.py+Math.sin(a+j*.4)*190;if(!T.blocked(x,y,8)&&!T.wetAt(x,y))far=[x,y]}m.x=far[0];m.y=far[1];m.follow=false;T.doSit();go(1);if(!T.relaxSitCall())continue;let t=0;while(!(m.sit>0)&&t<20){go(.1);t+=.1}worst=Math.max(worst,t);go(1);
   if(p.sit>0&&m.sit>0&&m.sit!==p.sit&&(m.sit-1>>1)===(p.sit-1>>1)&&!T.blocked(m.x,m.y,2))joined++;else console.log('   bench',i,k,p.sit,m.sit,m.toSit);T.doSit();go(3);if(!p.sit&&!m.sit)left++}
 ok(joined===B.length*2,'relax mode: C1 waves from a bench and C2 comes and sits beside him, at every bench and on either side ('+worst.toFixed(1)+' s at most)');
 ok(left===B.length*2,'relax mode: when he gets up, so does she');
 p.sit=0;ok(!T.relaxSitCall(),'relax mode: a wave while he stands calls her as before, not to a bench')}

/* names (e3) and women (e1), owner 2026-12-23 */
{const all=[...T.HERO_LIST,...T.VILLAIN_LIST],F=L=>L.filter(n=>T.SPECS[n]&&T.SPECS[n].sx==='f').length;
 ok(all.length===40&&all.every(n=>T.NAMES[n])&&new Set(all.map(n=>T.NAMES[n])).size===40,'each of the 40 characters has a name of their own');
 ok(T.fullName('Detective')==='Joe The Detective'&&T.fullName('Ranger')==='June The Ranger'&&T.fullName('Nobody')!==undefined,'names read like "Joe The Detective"');
 ok(F(T.HERO_LIST)===9&&F(T.VILLAIN_LIST)===9,'18 of the 40 are women: 9 heroes and 9 villains')}

/* Warzone: Capture the Flag, Team Deathmatch and Free for All (owner 2026-12-23) */
{const V_=T.VERSUS,DT=1/30,match=(mode,size,chars,stage=2)=>{const r={},ffa=mode==='ffa';s.versusRoom(r,{mode,size,stage,players:chars.map((c,i)=>({char:c,name:'V'+i,tm:ffa?i+1:i%2+1})),fac:ffa?null:['Heroes','Villains']});T.enter(r);return r},
  run=(r,sec)=>{for(let i=0;i<sec*30;i++){s.step(r,DT);r.ev.length=0}},put=(p,o)=>{p.x=o.x;p.y=o.y;p.kx=p.ky=0},live=r=>{run(r,V_.count+.2);for(const p of r.G.players)p.inv=0};
 /* every stage, every mode: a place to fight in, with everybody inside it and standing on open ground */
 {let bad='';for(let st=1;st<=10;st++)for(const [m,k] of [['ctf',1],['ctf',2],['tdm',1],['tdm',4],['ffa',8]]){const r=match(m,k,Array.from({length:m==='ffa'?8:k*2},(_,i)=>i%2&&m!=='ffa'?'Demon Knight':'Ranger'),st),g=r.G,A=g.arena;
   if(!A||g.players.some(p=>Math.hypot(p.x-A.x,p.y-A.y)>A.r||T.blocked(p.x,p.y,10))||g.enemies.length||m==='ctf'&&(g.pvp.f.length!==2||Math.hypot(g.pvp.bases[0].x-g.pvp.bases[1].x,g.pvp.bases[0].y-g.pvp.bases[1].y)<A.r))bad+=' '+m+k+'@'+st}
  ok(!bad,'versus: all 10 stages have an arena for every mode, with everybody on open ground and the flags far apart'+bad)}
 /* the start */
 {const r=match('tdm',1,['Ranger','Demon Knight']),[p,q]=r.G.players,hp=q.hp;ok(r.G.pvp.st==='count'&&p.lvl===V_.lvl&&q.lvl===V_.lvl,'versus: everybody has level '+V_.lvl+', and a count comes first');
  T.pvpAs(p,()=>T.pvpHit(T.pvpFoe(q),500,0,0));ok(q.hp===hp,'versus: nobody can be hurt during the count');run(r,V_.count+.2);ok(r.G.pvp.st==='play','versus: then the fight is on');
  p.inv=q.inv=0;T.pvpAs(p,()=>T.pvpHit(T.pvpFoe(q),1e6,0,0));ok(q.hp<hp&&q.hp>=hp*(1-V_.hit)-1,'versus: one blow takes at most '+V_.hit*100+'% of a full life');
  let hits=0;while(hits++<20)T.pvpAs(p,()=>T.pvpHit(T.pvpFoe(q),1e6,0,0));ok(q.hp>=hp*(1-V_.burst)-1&&q.falls===0,'versus: and one opponent at most '+Math.round(V_.burst*100)+'% within a second')}
 /* Team Deathmatch */
 {const r=match('tdm',2,['Ranger','Demon Knight','Guardian','Shadow Monarch']),g=r.G,V=g.pvp,[a1,b1,a2]=g.players;live(r);ok(V.goal===V_.modes.tdm.goal(2)&&V.goal===15,'team deathmatch: 2 against 2 goes to 15');
  const hp=a2.hp;T.pvpAs(a1,()=>T.pvpHit(T.pvpFoe(a2),500,0,0));ok(a2.hp===hp,'team deathmatch: your own side cannot be hurt');
  T.pvpDown(b1,a1);ok(V.sc.join()==='1,0'&&a1.kos===1&&b1.falls===1&&b1.respawnT>0,'team deathmatch: a knockout is a point for the side');run(r,V_.back+.3);ok(!(b1.respawnT>0)&&b1.hp>0&&b1.inv>0,'team deathmatch: the fallen are back after '+V_.back+' s, safe for a moment');
  V.sc[1]=V.goal;run(r,.1);ok(V.st==='over'&&V.win===2,'team deathmatch: the side that reaches the goal wins')}
 {const r=match('tdm',1,['Ranger','Demon Knight']),V=r.G.pvp;live(r);V.t=.05;run(r,.2);ok(V.st==='play'&&V.extra,'versus: an even match gets extra time');T.pvpDown(r.G.players[1],r.G.players[0]);run(r,.1);ok(V.st==='over'&&V.win===1,'versus: the next knockout in extra time wins')}
 {const r=match('tdm',1,['Ranger','Demon Knight']),V=r.G.pvp;live(r);V.t=.05;run(r,.2);V.t=.05;run(r,.2);ok(V.st==='over'&&V.win===0,'versus: still even after extra time is a draw')}
 /* Capture the Flag */
 {const r=match('ctf',1,['Ranger','Demon Knight'],6),g=r.G,V=g.pvp,[a,b]=g.players,far={x:g.arena.x,y:g.arena.y};live(r);
  put(a,V.f[1]);run(r,.1);ok(a.flag===2&&V.f[1].by===a.id,'capture the flag: walking over their flag takes it');
  put(b,V.f[0]);run(r,.1);put(a,V.bases[0]);run(r,.1);ok(V.sc[0]===0&&a.flag===2,'capture the flag: no point while your own flag is away');
  T.pvpDown(b,a);ok(b.flag===0&&!V.f[0].home&&!V.f[0].by,'capture the flag: a fallen carrier drops the flag');put(a,V.f[0]);run(r,.1);ok(V.f[0].home,'capture the flag: touching your own flag sends it home');
  put(a,V.bases[0]);run(r,.1);ok(V.sc.join()==='1,0'&&a.caps===1&&a.flag===0&&V.f[1].home,'capture the flag: bringing theirs home then scores');
  put(a,V.f[1]);run(r,.1);put(a,far);T.pvpDown(a,b);run(r,V_.flag.lie+.3);ok(V.f[1].home,'capture the flag: a flag left lying goes home after '+V_.flag.lie+' s');
  V.sc[0]=V.goal;run(r,.1);ok(V.goal===3&&V.st==='over'&&V.win===1,'capture the flag: three flags win')}
 /* Free for All */
 {const r=match('ffa',8,['Ranger','Guardian','Demon Knight']),V=r.G.pvp,[a,b,c]=r.G.players;live(r);ok(T.pvpFoes(a).length===2&&T.pvpFoes(b).length===2,'free for all: everybody else is an opponent, heroes among heroes too');
  T.pvpDown(b,a);ok(a.kos===1&&T.pvpTally().find(o=>o[0]===a.tm)[1]===1,'free for all: a knockout counts for whoever did it');c.kos=V.goal;run(r,.1);ok(V.goal===10&&V.st==='over'&&V.win===c.tm,'free for all: the first to ten wins')}
 /* what the browser is told survives the trip, and rubbish does not */
 {const r=match('ctf',2,['Ranger','Demon Knight','Guardian','Shadow Monarch']),was=r.G.pvp,w=T.pvpWire();T.pvpRead(w);const V=r.G.pvp;ok(V.m==='ctf'&&V.f.length===2&&V.bases.length===2&&V.goal===was.goal&&V.fac.join()==='Heroes,Villains','versus: the browser reads the match back as it is');T.pvpRead('{"m":"nope"}');const gone=r.G.pvp;T.pvpRead('{');ok(gone===null&&r.G.pvp===null,'versus: anything else is no match');r.G.pvp=was}
 /* AI players play all three to the end */
 for(const [m,k,L] of [['ctf',1,['Ranger','Demon Knight']],['tdm',2,['Ranger','Demon Knight','Guardian','Shadow Monarch']],['ffa',8,['Ranger','Guardian','Demon Knight','Shadow Monarch']]]){const r=match(m,k,L,3);for(const p of r.G.players)p.ai=1;let i=0;while(r.G.pvp.st!=='over'&&i++<30*430){s.step(r,DT);r.ev.length=0}
  ok(r.G.pvp.st==='over'&&r.G.players.every(p=>isFinite(p.x)&&isFinite(p.hp)),'versus: AI players finish a '+V_.modes[m].n+' ('+Math.round(i/30)+' s, '+r.G.players.reduce((v,p)=>v+(p.kos||0),0)+' knockouts)')}
 T.enter(room)}

/* ---------- Mirror Jester: +2 on everything, Broken Mirror, Mirror Copy (2026-12-23) ---------- */
{const open=()=>{const r=mk(),p=s.createRoom(r,'Mirror Jester',null,'Pixie');T.enter(r);const g=G();g.enemies=[];g.npcs=[];g.fauna=[];g.props=[];g.spawnT=g.villT=1e9;g.p=p;p.x=3000;p.y=2000;flat(3000,2000,18,14);p.s.crit=0;
  const run=k=>{for(let i=0;i<k;i++){s.step(r,1/30);r.ev.length=0;T.enter(r)}},foe=(dx,dy)=>{const e=T.spawnMob(0,{x:p.x+dx,y:p.y+dy},false);Object.assign(e,{sp:0,cd:99,hp:1e7,maxHp:1e7});return e};return{r,g,p,run,foe}};
 {const {g,p}=open();g.p=p;const a=T.basicHit(p),o=T.JESTER.hit;T.JESTER.hit=0;const b=T.basicHit(p);T.JESTER.hit=o;ok(Math.abs(a/b-2)<1e-9,'Mirror Jester: every attack and ability hits +2 (twice as hard)')}
 {const {g,p,run,foe}=open(),n=[1,2,3].map(t=>{g.shots=[];g.p=p;p.face=0;T.brokenMirror(p,t,1);return g.shots.length});ok(n.join()==='3,5,7','Broken Mirror throws 3, 5 and 7 shards');
  g.shots=[];const e=foe(140,0);let hits=0,h=e.hp,turned=false;g.p=p;p.face=0;T.brokenMirror(p,1,1);for(let i=0;i<60;i++){run(1);if(e.hp<h){hits++;h=e.hp}if(g.shots.some(x=>x.mir===2))turned=true}ok(turned&&hits>=2,'Broken Mirror: the shards turn back and cut on both ways ('+hits+' hits)');ok(!g.shots.length,'and are gone once they are back')}
 /* every other character's ability, once copied, does what it does for its owner */
 {const bad=[];for(const ch of Object.keys(T.ABILITIES)){if(ch==='Mirror Jester')continue;const {g,p,run,foe}=open(),ab=T.ABILITIES[ch],q={id:77,char:ch,x:p.x+60,y:p.y+90,r:13,hp:100,s:p.s};g.p=p;
   g.players.push(q);const got=T.copyFrom(p);g.players.pop();if(!got||got[0]!==ch){bad.push(ch+' not found');continue}p.cop=ch;p.copT=20;
   const e=foe(45,0),x0=e.x,y0=e.y;p.input.ax=e.x;p.input.ay=e.y;if(ab.fx==='blood'||ab.fx==='save')p.hp=p.s.maxHp*.3;try{
    if(ab.fx==='quiver'){p.actions.push({n:'ability'},{n:'arrow'},{n:'arrow'});run(62);if(!p.arrow||p.bzk)bad.push(ch+' no arrow');p.cd.slash=0;p.input=Object.assign({},p.input,{l:true});run(4);if(!(e.psnT>0))bad.push(ch+' knife carries no poison')}
    else{p.actions.push({n:'ability'});run(ab.charge?Math.ceil(ab.charge*30)+2:1);if(ab.fx==='spiritwolf'){if(!T.petOf(p))bad.push(ch+' no wolf')}else if(!ab.use){if(!p.abil||p.abil.fx!==ab.fx||p.cop!==ch)bad.push(ch+' does not run');run(Math.ceil(ab.dur*30)+3);if(p.abil)bad.push(ch+' does not end')}else{const armed=!!(p.abil||p.abilCast);if(ab.fx==='price')T.bldFor(e,p,100,4);if(ab.fx==='strikes'){for(let i=0;i<3;i++){while(p.abil&&p.abil.u>.05)run(1);p.actions.push({n:'use'});run(1)}}else p.actions.push({n:'use'});if(ab.fx==='doors'){run(9);if(p.abil){e.x=p.abil.x;e.y=p.abil.y}}run(ab.fx==='meteor'?90:ab.fx==='dive'?170:ab.fx==='zero'?190:ab.fx==='doors'?320:ab.fx==='stolen'?75:45);const landed=ab.fx==='save'?p.hp>=p.s.maxHp*.29:e.hp<e.maxHp||Math.hypot(e.x-x0,e.y-y0)>20;if(!armed||!landed)bad.push(ch+(armed?' did not land':' was not readied'))}}
    run(3);if(p.cop)bad.push(ch+' kept after use');if(!(p.abilT>0))bad.push(ch+' no cooldown')}catch(err){bad.push(ch+': '+err.message)}}
  ok(!bad.length,'Mirror Copy: all 39 other abilities work once and are then gone'+(bad.length?': '+bad.join('; '):''))}
 {const bad=[];for(const ch of Object.keys(T.ABILITIES)){const ab=T.ABILITIES[ch];if(ch==='Mirror Jester'||ab.fx==='quiver'||ab.fx==='spiritwolf')continue;const {g,p,run,foe}=open(),e=foe(150,0);p.input.ax=e.x;p.input.ay=e.y;p.cop=ch;p.copT=20;p.actions.push({n:'ability'});run(2);p.actions.push({n:'use'});run(12);
   try{g.p=p;T.playerDown(p);run(40);if(p.cop||p.abil||p.abilCast)bad.push(ch+' goes on')}catch(err){bad.push(ch+': '+err.message)}}ok(!bad.length,'a copied ability ends when she is knocked down in the middle of it'+(bad.length?': '+bad.join('; '):''))}
 {const {p,run}=open();p.actions.push({n:'ability'});run(1);ok(p.abil&&p.abil.fx==='decoy'&&!p.cop,'with nobody near she leaves her own mirror image')}
 {const {p,run,foe}=open(),v=foe(200,0);v.vill=1;v.name='Necromancer';p.input.ax=v.x;p.input.ay=v.y;p.actions.push({n:'ability'});run(1);ok(p.cop==='Necromancer'&&!p.abil&&!(p.abilT>0),'an enemy villain can be copied, and the first press costs no cooldown');p.s.maxHp=p.hp=1e9;run(30*21);ok(!p.cop&&!(p.abilT>0),'an unused copy fades after 20 s without a cooldown')}
 {const room={};s.versusRoom(room,{mode:'tdm',size:1,stage:1,fac:['Heroes','Villains'],players:[{char:'Patriot',name:'A',tm:1},{char:'Mirror Jester',name:'B',tm:2}]});T.enter(room);const g=G(),[a,b]=g.players,st=()=>{b.x=a.x+120;b.y=a.y;b.input=Object.assign({},b.input,{ax:a.x,ay:a.y});s.step(room,1/30);room.ev.length=0;T.enter(room)};g.pvp.st='play';g.pvp.t=300;for(let i=0;i<8;i++)st();
  b.actions.push({n:'ability'});for(let i=0;i<3;i++)st();ok(b.cop==='Patriot','in a match she copies her opponent');T.pvpDown(b,a);ok(!b.cop,'and loses the copy when she falls')}
}
/* Warzone, 2026-12-24 (Z-260) and 2026-12-25 (Z-305): a wider arena, and close fighters faster and tougher */
{const V_=T.VERSUS,room=(chars,mode='tdm')=>{const r={};s.versusRoom(r,{mode,size:chars.length/2,stage:2,players:chars.map((c,i)=>({char:c,name:'W'+i,tm:i%2+1})),fac:['Heroes','Villains']});T.enter(r);return r},story=c=>{const r={ev:[],players:new Map()},p=s.createRoom(r,c,null,'S');T.enter(r);p.lvl=V_.lvl;G().p=p;T.recalc();return p};
 const old={ctf:n=>n>1?820:720,tdm:n=>480+80*n,ffa:n=>Math.min(840,480+45*n)},k=[['ctf',1],['ctf',2],['tdm',1],['tdm',2],['tdm',3],['tdm',4],['ffa',2],['ffa',4],['ffa',8]].map(([m,n])=>T.pvpSpan(m,n)/old[m](n));ok(k.every(v=>v>1.25&&v<1.33),'versus: every arena is about 29% wider than at first: 15% since 2026-12-24 (Z-260), and 12% more since 2026-12-25 (Z-305) ('+k.map(v=>v.toFixed(2)).join(' ')+')');
 const bad=[];let tank=0,slow=1e9;for(const c of [...T.HERO_LIST,...T.VILLAIN_LIST]){const a=story(c),p=room([c,c==='Ranger'?'Demon Knight':'Ranger']).G.players[0],far=['shoot','spell'].includes(T.WEAPONS[p.weapon].m)||c==='Cyber Priest'/* he throws pages (step 3 of the 40 kits) */,h=p.s.maxHp/a.s.maxHp/(V_.life[c]||1)/* what some have on top: VERSUS.life */,v=p.s.speed/a.s.speed;if((T.ROSTER.hero[c]||T.ROSTER.villain[c])==='bruiser'){tank=Math.max(tank,p.s.speed);if(Math.abs(h-V_.tank.hp)>1e-6||Math.abs(v-V_.tank.speed)>1e-6)bad.push(c+' tank')}else if(far)slow=Math.min(slow,p.s.speed);if((T.ROSTER.hero[c]||T.ROSTER.villain[c])!=='bruiser'&&(far?Math.abs(h-1)>1e-6||Math.abs(v-1)>1e-6:Math.abs(h-V_.near.hp)>1e-6||Math.abs(v-V_.near.speed)>1e-6))bad.push(c+' '+h.toFixed(2)+' '+v.toFixed(2))}
 ok(!bad.length&&V_.near.hp>1&&V_.near.speed>1,'versus: whoever fights within reach has '+Math.round(V_.near.hp*100-100)+'% more health and '+Math.round(V_.near.speed*100-100)+'% more speed there, marksmen and casters as before, and nobody has it outside a match'+(bad.length?' ('+bad.join(', ')+')':''));
 ok(tank<slow&&V_.tank.hp>V_.near.hp,'versus: a tank is tougher still, and slower than any marksman or caster ('+Math.round(tank)+' and '+Math.round(slow)+')');
 const r=room(['Vigilante','Ranger']),p=r.G.players[0];ok(Math.abs(p.hp-p.s.maxHp)<1,'versus: and they start with all of it')}
/* the Ranger's Berserk in a match (owner 2026-12-25: "make it 3 times only, apply on quick mode and warzone") */
{const room={};s.versusRoom(room,{mode:'tdm',size:1,stage:1,fac:['Heroes','Villains'],players:[{char:'Ranger',name:'A',tm:1},{char:'Demon Knight',name:'B',tm:2}]});T.enter(room);const g=G(),[a,b]=g.players,st=()=>{a.hp=a.s.maxHp;b.hp=b.s.maxHp;s.step(room,1/30);room.ev.length=0;T.enter(room)};g.pvp.st='play';g.pvp.t=300;for(let i=0;i<8;i++)st();
 const got=[];for(let i=0;i<4;i++){a.abilT=0;a.arrow=null;a.actions.push({n:'ability'});for(let j=0;j<63;j++)st();got.push(a.bzk?'B':a.arrow?'a':'-')}ok(got.join('')==='aaaB','versus: after three trick arrows the Ranger goes Berserk in a match too ('+got.join('')+')')
 const hit=()=>{a.inv=0;T.enter(room);T.pvpDown(a,b)},k0=b.kos||0;hit();ok(a.bzk===2&&a.hp===a.s.maxHp&&!(a.respawnT>0)&&(b.kos||0)===k0,'versus: her other life is no knockout');hit();ok(a.respawnT>0&&!a.bzk&&b.kos===k0+1,'versus: the next one is');
 const sync=require('./sync');a.respawnT=0;a.hp=a.s.maxHp;a.bzk=1;a.rage=100;a.actions.push({n:'ult'});st();const seen=JSON.stringify(sync.snapshot(room,b,sync.newClient(),1));ok(/"bzu":1/.test(seen)&&/"bzk":1/.test(seen),'versus: the other side is told that she is berserk and that Echo hunt runs')}
/* berserk, step 5 (owner 2027-01-01): Falcon EX and Pixie in a match, by the rules of quick game, and nobody gets there by pressing fast or by sending it */
for(const ch of ['Patriot','Mirror Jester','Ranger']){const nm={Patriot:'Falcon EX','Mirror Jester':'Pixie',Ranger:'June'}[ch],room={},foe=ch==='Mirror Jester'?'Sage':'Demon Knight';s.versusRoom(room,{mode:'tdm',size:1,stage:1,fac:['Heroes','Villains'],players:[{char:ch,name:'A',tm:1},{char:foe,name:'B',tm:2}]});T.enter(room);const g=G(),[a,b]=g.players;g.pvp.st='play';g.pvp.t=300;
 const st=k=>{for(let i=0;i<k;i++){b.x=a.x+60;b.y=a.y;b.stunT=9;a.input.ax=b.x;a.input.ay=b.y;a.hp=a.s.maxHp;b.hp=b.s.maxHp;b.inv=a.inv=0;s.step(room,1/30);room.ev.length=0;T.enter(room)}};st(8);
 const E0=JSON.stringify(T.VERSUS.even),S0=JSON.stringify([a.s.maxHp,a.s.speed,a.s.dmg]);
 if(ch!=='Mirror Jester'){a.abilT=0;for(let i=0;i<40;i++){for(let j=0;j<8;j++)a.actions.push({n:'ability',v:{bzk:1,abilN:3}});st(1)}st(90);ok((a.abilN||0)<=1&&!a.bzk,'versus: '+nm+' pressing her Ability hundreds of times in a second is one use'.replace('her','the'));a.abilN=0}
 for(const n of ['bzk','berserk','bzStart','abilN','bzu'])a.actions.push({n,v:1});a.input=Object.assign({},a.input,{bzk:1,abilN:9});st(3);ok(!a.bzk&&!a.abilN&&!a.bzu,'versus: '+nm+' cannot ask the server for Berserk');
 a.abilN=3;a.abilT=0;a.cop=null;a.arrow=null;a.abil=a.abilCast=a.dive=null;st(1);a.actions.push({n:'ability'});st(2);ok(a.bzk===1&&!a.abilN&&a.abilT>0,'versus: '+nm+' goes Berserk on the press after three uses');
 const x0=a.hp;a.inv=0;T.enter(room);const inv=a.inv>0,mv=a.stunT>0;ok(!inv&&!mv,'versus: '+nm+' is neither safe nor stuck while the change shows');
 ok(JSON.stringify(T.VERSUS.even)===E0&&JSON.stringify([a.s.maxHp,a.s.speed,a.s.dmg])===S0,'versus: the normal numbers of '+nm+' stay');
 {/* 20 seconds here (owner 2027-01-01) */const E=()=>{b.input.l=false;st(1)};let n=0;while(a.bzk&&n<900){E();n++}ok(Math.abs(n/30-T.BERSERK.len)<.3&&!a.abilN,'versus: '+nm+"'s Berserk ends after 20 seconds, and the uses count from nothing ("+(n/30).toFixed(1)+')');
  a.abilN=3;a.abilT=0;a.cop=null;a.arrow=null;a.abil=a.abilCast=a.dive=null;a.actions.push({n:'ability'});st(2);const again=a.bzk===1;a.bzT=.5;a.rage=100;a.castT=a.stunT=0;a.actions.push({n:'ult'});st(3);let bad=0,k=0;while(a.bzu&&k++<200){if(!a.bzk)bad++;st(1)}st(2);ok(again&&k>30&&!bad&&!a.bzk,'versus: '+nm+' can go Berserk again, and the time does not run out in the middle of the big ultimate');
  a.bzk=1;a.bzT=0;a.stunT=0}
 const hit=()=>{a.inv=0;T.enter(room);T.pvpDown(a,b)},k0=b.kos||0;hit();const one=a.bzk===2&&a.hp===a.s.maxHp&&(b.kos||0)===k0;hit();ok(one&&a.respawnT>0&&!a.bzk&&!a.abilN&&b.kos===k0+1,'versus: '+nm+' has one other life, no knockout, and counts from nothing after the fall')}

/* Warzone, 2026-12-25: no hill stands in an arena, and the night is light enough to fight in (Z-303, Z-304) */
{const room=(mode,n,stage)=>{const r={};s.versusRoom(r,{mode,size:n,stage,players:Array.from({length:mode==='ffa'?n:n*2},(_,i)=>({char:i%2?'Demon Knight':'Ranger',name:'H'+i,tm:i%2+1})),fac:['Heroes','Villains']});T.enter(r);return r};
 const bad=[];let gone=0;for(let st=1;st<=10;st++){const alone=mk();s.createRoom(alone,'Detective',null,'S',{stage:st});T.enter(alone);if(G().stage!==st)T.enterStage(st);const all=(G().w.hills||[]).length;
  for(const [m,n] of [['ctf',2],['tdm',4],['ffa',8]]){room(m,n,st);const g=G(),A=g.arena,left=g.w.hills||[];gone+=all-left.length;for(const h of left)if(Math.hypot(h.x-A.x,h.y-A.y)<A.r+Math.max(h.a,h.b))bad.push(m+' '+st);
   for(let i=0;i<48;i++){const a=i*Math.PI/24;for(const k of [.2,.5,.8])if(T.hillZ&&T.hillZ(A.x+Math.cos(a)*A.r*k,A.y+Math.sin(a)*A.r*k)>12)bad.push(m+' '+st+' high ground')}}
  T.enter(alone);if((G().w.hills||[]).length!==all)bad.push('stage '+st+' lost its hills outside the match')}
 ok(!bad.length&&gone>0,'versus: no arena has a hill in it, on any stage or in any mode, and the stages keep theirs'+(bad.length?' ('+[...new Set(bad)].slice(0,6).join(', ')+')':''));
 room('tdm',2,6);let dark=0;for(let h=0;h<24;h+=.5)dark=Math.max(dark,T.nightness(h));const al=mk();s.createRoom(al,'Detective',null,'N');T.enter(al);let real=0;for(let h=0;h<24;h+=.5)real=Math.max(real,T.nightness(h));ok(dark<=.21&&real>.8,'versus: the darkest hour is a fifth as dark as in the story ('+dark.toFixed(2)+' and '+real.toFixed(2)+')')}
/* What a weapon or a voice does goes to every screen as one event (Z-306): ['c', whose, what, the sound it replaces, which version, more] */
{const R=mk(),p=s.createRoom(R,'Detective',null,'Cue'),q=s.addPlayer(R,'Guardian',null,'Two');T.enter(R);const g=G();g.enemies=[];g.boss=null;g.fauna=[];g.npcs=[];/* open ground, six tiles wide */{const M=g.w.map,w=T.MW;let k=-1;for(let y=20;y<T.MH-20&&k<0;y++)for(let x=20;x<w-20&&k<0;x++){let ok=1;for(let j=-1;j<=1&&ok;j++)for(let i=-2;i<=5;i++)if(M[(y+j)*w+x+i]||g.w.ground[(y+j)*w+x+i]===3){ok=0;break}if(ok&&Math.hypot((x-g.safe.x/40),(y-g.safe.y/40))>14)k=y*w+x}p.x=(k%w+.5)*40;p.y=((k/w|0)+.5)*40}q.x=p.x-40;q.y=p.y;p.inv=q.inv=0;const ev=()=>{const L=R.ev.map(o=>o.e).filter(e=>e[0]==='c');R.ev.length=0;return L};
 const run=(n,f)=>{let L=[];for(let i=0;i<n;i++){if(f)f(i);s.step(R,1/30);T.enter(R);L=L.concat(ev())}return L};ev();const e=T.spawnMob(0,{x:p.x+120,y:p.y},false);e.name=e.art='Skeleton';e.id=900;e.x=p.x+120;e.y=p.y;e.hp=e.maxHp=1e6;e.sp=0;
 p.input=Object.assign({},p.input,{ax:e.x,ay:e.y-22,l:true});let L=run(8);p.input.l=false;L=L.concat(run(10));const has=(r,w)=>L.some(x=>x[1]===r&&x[2]===w);
 ok(has('p'+p.id,'attack')&&L.some(x=>x[2]==='struck'&&x[1]==='e'+e.id&&x[5]===p.id),'online: a shot and the hit it makes go out as events, with who struck whom'+(has('p'+p.id,'attack')&&has('e'+e.id,'struck')?'':/* missed once in some 25 runs of this file, never alone (2026-12-25) */' ('+JSON.stringify(L).slice(0,400)+', cooldown '+p.cd.slash+', at '+[p.x|0,p.y|0,e.x|0,e.y|0]+', stage '+g.stage+', stunned '+p.stunT+', shots '+g.shots.length+')'));ok(L.every(x=>x[4]>=0&&x[4]<100),'online: each names the version to play, so all screens play the same one');
 p.actions.push({n:'holster'});L=run(40);p.actions.push({n:'holster'});L=L.concat(run(40));ok(has('p'+p.id,'holster')&&has('p'+p.id,'draw'),'online: putting the weapon away and drawing it go out too');
 G().p=q;q.hp=10;T.hurtPlayer(1e6);L=ev();ok(L.some(x=>x[1]==='p'+q.id&&x[2]==='downed'),'online: and somebody who falls')}
/* Every moment of quick mode and Warzone is heard (Z-312, owner 2026-12-25) */
{const fs=require('fs'),path=require('path'),dir=path.join(__dirname,'../src'),V_=T.VERSUS,snd=(r,f)=>{r.ev.length=0;f();const L=r.ev.slice();r.ev.length=0;return L};
 /* a name nobody has a sound for is silent without a word: every one the sources ask for must exist */
 {const rec=new Set(fs.readdirSync(path.join(__dirname,'../assets')).filter(f=>/^sfx-/.test(f)).map(f=>f.replace(/\..*$/,'').replace(/-/g,'_').replace(/^sfx_/,'').replace(/_\d+$/,''))),names=new Set();
  for(const f of fs.readdirSync(dir).filter(f=>f.endsWith('.js'))){const t=fs.readFileSync(path.join(dir,f),'utf8');for(const m of t.matchAll(/(?<!\w)sfx(?:By|Me|All)?\(([^()]*(?:\([^()]*\))?[^()]*)\)/g))for(const q of m[1].matchAll(/([=!]==)?'(\w+)'(\s*\+)?/g))if(!q[1]&&!q[3])names.add(q[2])}
  Object.values(T.TEAM_SND).forEach(n=>names.add(n));const own=new Set(['bell','bell_strike','wolf_howl','wolf_bite','rivalDown']),none=[...names].filter(n=>!T.SFX[n]&&!T.LOOT_SND[n]&&!rec.has(n)&&!own.has(n));
  ok(names.size>50&&!none.length,'sound: each of the '+names.size+' names the game asks for has a sound'+(none.length?' (not: '+none.join(', ')+')':''));ok(Object.keys(T.LOOT_VOL).every(n=>T.LOOT_SND[n]),'sound: and what is made louder exists')}
 /* a match: the one who is hit, blocks or falls is named, though only your own side is in G.players while you act */
 {const r={};s.versusRoom(r,{mode:'tdm',size:1,stage:2,players:[{char:'Ranger',name:'A',tm:1},{char:'Demon Knight',name:'B',tm:2}],fac:['Heroes','Villains']});T.enter(r);for(let i=0;i<30*(V_.count+.2);i++){s.step(r,1/30);r.ev.length=0}T.enter(r);const [p,q]=r.G.players;p.inv=q.inv=0;
  let L=snd(r,()=>T.pvpAs(p,()=>T.pvpHit(T.pvpFoe(q),50,0,0))).map(o=>o.e).filter(e=>e[0]==='c');ok(L.length&&L.every(e=>e[1]),'warzone: whoever is hit is named, so their weapon and voice are heard and not a plain beep');
  let E=snd(r,()=>T.pvpDown(q,p));ok(E.some(o=>o.e[0]==='c'&&o.e[1]==='p'+q.id&&o.e[2]==='downed')&&E.some(o=>o.e[0]==='s'&&o.e[1]==='downed'&&o.e[2]===q.id),'warzone: the one who falls cries out themselves');
  ok(!E.some(o=>o.e[0]==='s'&&o.e[1]==='rivalDown'),'warzone: the announcer is each browser\'s own, or your own side would hear "enemy down" for a friend')}
 /* whose it is, and who hears it */
 {const R=mk(),p=s.createRoom(R,'Guardian',null,'One'),q=s.addPlayer(R,'Sage',null,'Two');T.enter(R);const g=G();g.enemies=[];g.boss=null;g.npcs=[];g.fauna=[];const two=q;p.id=p.id||1;R.ev.length=0;
  let E=snd(R,()=>T.sfxMe(two,'level'));ok(E.length===1&&E[0].to===two.id&&E[0].e.join()==='s,level','sound: what is yours alone goes to you alone');E=snd(R,()=>T.sfxAll('bell'));ok(E.length===1&&E[0].x===undefined&&!E[0].to,'sound: what is for all goes to all, wherever they stand');
  g.p=p;E=snd(R,()=>T.sfxBy(two,'boom'));ok(E[0].e[2]===two.id&&E[0].x===two.x&&g.p===p,'sound: what somebody does carries their number and place, so it can be softer far away');
  two.rage=99;g.p=p;E=snd(R,()=>T.addRage(50,two));ok(two.rage===100&&E.some(o=>o.e[0]==='s'&&o.e[1]==='level')&&E.filter(o=>o.e[0]==='s'||o.e[0]==='v').every(o=>o.to===two.id),'sound: "ultimate ready" is told to the one whose rage is full, not to the one whose turn it is');
  const roles={};for(const c of Object.keys(T.STATS||{Guardian:1,Vigilante:1,Detective:1,Exorcist:1,Phantom:1,Firefighter:1,Samurai:1}))if(T.archKey(c))/* a few names there are retired */roles[T.archKey(c)]=roles[T.archKey(c)]||c;
  for(const c of Object.values(roles)){const u=G().p=p;u.char=c;T.recalc();T.fillUp(u);u.teamCd=0;u.deadT=0;u.x=two.x+50;u.y=two.y;g.enemies=[];const foe=T.spawnMob(0,{x:u.x+90,y:u.y},false);foe.x=u.x+60;foe.y=u.y;foe.hp=foe.maxHp=1e7;E=snd(R,()=>T.doTeam());const a=T.TEAM_SND;ok(E.some(o=>o.e[0]==='c'&&o.e[2]==='ability')&&E.some(o=>o.e[0]==='s'),'sound: the team ability of a '+T.archKey(c)+' ('+c+') is heard')}
  const u=G().p=p;u.char='Guardian';T.recalc();u.gold=1e6;u.nearSafe=true;u.weaponUpgrades={};E=[];for(const id of ['signature',...u.weapons])if(!E.length)E=snd(R,()=>T.upgradeWeapon(id));ok(E.some(o=>o.e[1]==='upgrade'&&o.to===p.id),'sound: a stronger weapon rings for its owner');
}}
/* The ultimate strikes villains, minions and bosses only (Z-266, owner 2026-12-24) */
{const R={ev:[],players:new Map()},p=s.createRoom(R,'Detective',null,'Ult'),q=s.addPlayer(R,'Sage',null,'Friend');T.enter(R);const g=G();g.enemies=[];g.boss=null;g.fauna=[];const npc=g.npcs[0]||{};Object.assign(npc,{x:p.x+60,y:p.y+400,campX:undefined});p.y+=400;q.x=p.x-50;q.y=p.y;g.npcs=[npc];const deer={k:'cow',x:p.x+40,y:p.y+30,z:0,r:12,hp:3,st:0,t:9,hx:p.x+40,hy:p.y+30,v:0,a:0};
 G().p=p;const foe=T.spawnEnemy?null:null,e=Object.assign({},{x:p.x+90,y:p.y,r:14});let made=null;for(let i=0;i<400&&!made;i++){s.step(R,1/30);R.ev.length=0;T.enter(R);made=G().enemies.find(o=>!o.dead)}
 if(made){made.x=p.x+90;made.y=p.y;made.maxHp=made.hp=1e6}const N=G().npcs[0],nh=N.hp,qh=q.hp=q.s.maxHp;N.x=p.x+60;N.y=p.y+20;G().fauna=[deer];p.rage=100;G().p=p;const on=T.doUlt();for(let i=0;i<60;i++){N.x=p.x+60;N.y=p.y+20;if(made){made.x=p.x+90;made.y=p.y;made.dmg=0}T.enter(R);G().p=p;const d0=N.hp;if(p.ult)T.tickUlt(1/30);if(N.hp<d0)break}
 ok(on&&made&&made.hp<1e6-10,'ultimate: the enemies in reach are struck');ok(N.hp===nh&&!N.dead&&deer.hp===3&&q.hp===qh,'ultimate: people, animals and friends right beside it are not');
 p.ult={t:0,hit:9,name:'x',col:'1,1,1'};G().p=p;T.hitNpc(N,5,0,true);T.beastHit(deer,p);const spared=N.hp===nh&&deer.hp===3;p.ult=null;T.hitNpc(N,5,0,true);T.beastHit(deer,p);ok(spared&&N.hp===nh-5&&deer.hp===2,'ultimate: a shot that lands while it runs spares them too, and your other attacks work as before')}
/* The pieces on all ten maps, in relax mode and in Warzone (Z-262) */
{const R={},bad=[],few=[],beds=[];let all=0,seats=0;for(let n=1;n<=10;n++){T.playStage(R,n);const g=G(),w=g.w,L=T.pieces(),land=L.filter(o=>!o.room);all+=L.length;if(land.length<45||L.length-land.length<17||!T.pcHills(n).length)few.push(n+': '+land.length+' and '+(L.length-land.length));
   for(const o of land){const i=(o.y/40|0)*156+(o.x/40|0);if(w.map[i]||w.ground[i]>1||T.blocked(o.x,o.y,2)||Math.abs(o.x-g.safe.x)<T.HAVEN.w/2+30&&Math.abs(o.y-g.safe.y)<T.HAVEN.d/2+30||T.towers().some(t=>Math.hypot(t.x-o.x,t.y-o.y)<T.WATCH.r+20)||T.bunkIn(o))bad.push(n+' '+o.id)}
   const t=land.find(o=>o.k==='seat'&&T.pcTop(o.x,o.y)>30);if(t)seats++;for(const q of T.BUNK.spots.filter(q=>q.k==='bed')){const b=L.find(o=>o.room&&o.k==='bed'&&Math.hypot(o.x-g.bk.x-q.x,o.y-g.bk.y-q.y)<14);if(!b)beds.push(n)}}
 ok(!few.length,'pieces: all ten maps have theirs, with a hill and a furnished barracks ('+all+' in all)'+few.join(', '));ok(!bad.length,'pieces: every one stands in a free, dry place'+(bad.length?' ('+bad.slice(0,8).join(', ')+')':''));ok(seats===10&&!beds.length,'pieces: every hill has a seat on its top, and both beds of every barracks are where one sleeps'+(beds.length||seats<10?' ('+seats+' seats, beds '+beds+')':''));
 // relax mode: Stage 1's fields and its camp, no barracks; E works there
 T.playStage(R,1);const g=G();const n0=T.pieces().filter(o=>!o.room).length;g.relax={};const L=T.pieces();ok(L.length===n0+T.PC_CAMP.length&&!L.some(o=>o.room)&&T.pcUse(),'pieces: relax mode has the fields\' pieces and a camp, and E uses them');
 g.relax=null;
 // Warzone: nothing that hides anybody, no hill, and E means the fight
 const hide=[],on=[];for(let n=1;n<=10;n++){T.playStage(R,n);G().pvp={m:'tdm'};const L=T.pieces();for(const o of L)if(!T.pcFair(o.id)||o.room||o.k)hide.push(n+' '+o.id);if(T.pcHills(n).some(h=>T.pcTop(h.x,h.y))||T.pcUse())on.push(n);if(L.length<25)on.push(n+': '+L.length)}
 ok(!hide.length&&!on.length,'pieces: in Warzone only what hides nobody, no hills, and E leaves them alone'+hide.slice(0,5).join(', ')+on.join(', '))}
/* What is heavy stands in the way (Z-271, owner 2026-12-24: "block for heavy stuff, like post lamp, woods, trees etc") */
{const R={},C=10,W=Math.floor(MW_*40/C),H=Math.floor(MH_*40/C),N=W*H,cut=[],near=[],inn=[],kinds=new Set(),stuck=[],deep=[];let walks=0,all=0;
 for(let n=1;n<=10;n++){T.playStage(R,n);const g=G(),S=T.hardSet();all+=S.L.length;for(const q of S.L)kinds.add(q.id||'own');
  // no part of the map is cut off by them
  const b0=new Uint8Array(N),b1=new Uint8Array(N);for(let j=0;j<H;j++)for(let i=0;i<W;i++){const x=(i+.5)*C,y=(j+.5)*C,k=j*W+i;b0[k]=T.blocked(x,y,14)?1:0;b1[k]=b0[k]||T.hardIn(x,y,7.7)?1:0}
  const fill=b=>{const F=new Uint8Array(N),q=[];const sx=(g.safe.x+60)/C|0,sy=(g.safe.y+30)/C|0;out:for(let r=0;r<30;r++)for(let j=-r;j<=r;j++)for(let i=-r;i<=r;i++){const k=(sy+j)*W+sx+i;if(!b[k]){q.push(k);F[k]=1;break out}}for(let h=0;h<q.length;h++)for(const m of [q[h]-1,q[h]+1,q[h]-W,q[h]+W])if(m>=0&&m<N&&!F[m]&&!b[m]){F[m]=1;q.push(m)}return F},A=fill(b0),B=fill(b1);let c=0;for(let k=0;k<N;k++)if(A[k]&&!B[k]&&!b1[k])c++;if(c>40)cut.push(n+': '+c);
  // everything the barracks is for can still be reached
  if(g.bk)for(const s of T.BUNK.spots){let got=false;for(let j=-3;j<=3;j++)for(let i=-3;i<=3;i++){const x=g.bk.x+s.x+i*C,y=g.bk.y+s.y+j*C;if(Math.hypot(i,j)*C<T.BUNK.reach-4&&B[(y/C|0)*W+(x/C|0)])got=true}if(!got)inn.push(n+' '+s.n)}
  // the map's own trees leave room between them
  const tr=g.w.props.filter(o=>o.t==='tree').sort((p,q)=>p.x-q.x);for(let i=0;i<tr.length;i++)for(let j=i+1;j<tr.length&&tr[j].x-tr[i].x<T.HARD.gap;j++)if(Math.hypot(tr[i].x-tr[j].x,tr[i].y-tr[j].y)<T.HARD.gap)near.push(n);
  // an enemy finds its way round, whatever side it comes from, and never through
  let own=0;for(const q of S.L){if(q.room||!q.id&&++own>40)continue;for(const a of [0,.8,1.57,2.6,3.14,4,4.71,5.5]){const D=q.R+60,c=Math.cos(a),s=Math.sin(a);let free=true;for(let k=0;k<=12&&free;k++)for(const w of [-q.R-30,0,q.R+30]){const f=(k/6-1)*D,x=q.x+c*f-s*w,y=q.y+s*f+c*w;if(T.blocked(x,y,16)||T.wetAt(x,y))free=false}const b={x:q.x+c*D,y:q.y+s*D},e={x:q.x-c*D,y:q.y-s*D,r:13,kind:'rival',mob:1};if(!free||T.hardIn(b.x,b.y,12)||T.hardIn(e.x,e.y,12))continue;
     let i=0;const most=D*2/3.6*3;for(;i<most;i++){g.t+=1/30;const dx=b.x-e.x,dy=b.y-e.y,l=Math.hypot(dx,dy);if(l<14)break;T.move(e,dx/l*3.6,dy/l*3.6);if(T.hardIn(e.x,e.y,4))deep.push(n+' '+(q.id||'own'))}walks++;if(i>=most)stuck.push(n+' '+(q.id||'own')+' from '+a)}}}
 ok(all>9000&&['own','GreatOak','LogPile','FieldBoulder','OakTable','Wardrobe'].every(k=>kinds.has(k)),'heavy: '+all+' things stand in the way on the ten maps, of '+kinds.size+' kinds');ok(!cut.length&&!inn.length,'heavy: they cut off no part of any map, and nothing in the barracks'+cut.concat(inn).join(', '));
 ok(!near.length,'heavy: the map\'s own trees stand far enough apart to walk between any two'+(near.length?' ('+near.length+' too close)':''));ok(walks>1500&&!stuck.length&&!deep.length,'heavy: '+walks+' walks past them from every side, and nobody is stuck or goes through'+(stuck.length||deep.length?' ('+stuck.slice(0,4).concat(deep.slice(0,4)).join(', ')+')':''));}
{const r=mk(),p=s.createRoom(r,'Detective',null,'Heavy');T.enter(r);const g=G(),L=T.hardSet().L,q=L.find(o=>o.id==='LogPile'),D=q.R+45,go=(k=60)=>{for(let i=0;i<k;i++)T.move(p,190/60,0)};g.p=p;
 p.x=q.x-D;p.y=q.y;p.fz=p.lz=0;go();const stop=p.x<q.x-q.r-6;p.x=q.x-D;p.lz=q.h+10;go();const over=p.x>q.x+q.R;p.lz=0;p.x=q.x+2;p.y=q.y;let n=0;while(T.hardIn(p.x,p.y,7)&&n<200){T.move(p,190/60,0);n++}
 ok(stop&&over&&n>2&&n<60,'heavy: a player stops at a log pile, jumps over it, and whoever stands in one is moved out ('+n+' steps)');
 const post=g.w.posts.find(o=>!T.blocked(o.x,o.y,40)&&!T.hardIn(o.x-40,o.y,14)),b={x:post.x-40,y:post.y,r:34,kind:'boss'};p.x=post.x-40;p.y=post.y;p.lz=0;for(let i=0;i<30;i++){T.move(p,1.5,0);T.move(b,3,0)}ok(p.x<post.x-8&&b.x>post.x+20,'heavy: a lamp post stops a player, and a boss walks on');
 const log=L.find(o=>o.id==='SawnLog');const was=T.hardGone(log);g.pc='0'.repeat(log.i)+'1';const gone=T.hardGone(log)&&!T.hardIn(log.x,log.y,2);g.pc='';ok(!was&&gone&&T.hardIn(log.x,log.y,2),'heavy: a log that was rolled away is not in the way any more');
 const f=T.freeSpot(q.x,q.y,14);ok(!T.hardIn(f.x,f.y,7),'heavy: nobody is put down inside one');
 const story=T.G.story;g.story={ci:0};ok(T.hardSet()===null&&!T.hardIn(q.x,q.y,5),'heavy: the story\'s hand-made maps are as they were');g.story=story}
/* Warzone has none of the pieces in its arena (Z-262, put right in Z-271) */
{const R={},bad=[];let own=0;for(let n=1;n<=10;n++){T.playStage(R,n);const g=G();for(const [m,k] of [['ctf',1],['ctf',2],['tdm',1],['tdm',4],['ffa',8]]){g.pvp=null;g.arena=null;const r=T.pvpSpan(m,k),f=T.pvpField(r);g.pvp={m};g.arena={x:f.x,y:f.y,r};for(const o of T.pieces())if(Math.hypot(o.x-f.x,o.y-f.y)<r)bad.push(n+m+k+' '+o.id);const L=T.hardSet().L;for(const q of L)if(Math.hypot(q.x-f.x,q.y-f.y)<r){if(q.id)bad.push(n+' '+q.id);else own++}
   for(const b of f.bases){const o=T.freeSpot(b.x,b.y,13);if(Math.hypot(o.x-b.x,o.y-b.y)>60)bad.push(n+m+k+' base')}}}
 ok(!bad.length&&own>500,'heavy: in Warzone no piece stands in any arena, only the map\'s own trees and lamp posts, and every base can be stood on'+(bad.length?' ('+bad.slice(0,5).join(', ')+')':''))}
/* The pieces you use with E (Z-257) */
{const R={ev:[],players:new Map()},p=s.createRoom(R,'Detective',null,'Pieces');T.enter(R);const L=T.pieces(),g=G(),use=v=>{p.actions.push({n:'piece',v});s.step(R,1/30);R.ev.length=0};
 ok(L.length>60,'pieces: '+L.length+' on Stage 1');
 const chest=L.find(o=>o.id==='IronBoundChest'),i=L.indexOf(chest)+1;p.x=chest.x;p.y=chest.y-20;p.face=Math.PI/2;const v=T.pieceAt(p);ok(v===i&&/Open/.test(T.pcWord(v)),'pieces: near the chest E says "'+T.pcWord(v)+'"');
 const was=T.pcRead?g.pc:'';use(v);const one=G().pc;ok(one!==was&&/Close/.test(T.pcWord(v)),'pieces: E opens it, and then offers to close it');use(v);ok(/Open/.test(T.pcWord(v)),'pieces: E again closes it');
 const keep=G().pc;p.x+=400;use(v);for(const x of ['a',-1,1e9,null,{},1.5,NaN])use(x);ok(G().pc===keep,'pieces: from far away, or with nonsense, nothing happens');
 const seat=L.find(o=>o.id==='HalfLogBench'&&!o.room),k=L.indexOf(seat)+1;p.x=seat.x;p.y=seat.y+20;p.face=-Math.PI/2;const w=T.pieceAt(p);if(w===k){use(w)}ok(w===k&&p.sit>1000,'pieces: on a bench E sits you down')}
/* and the small things some of them give (owner 2026-12-24: "Yes, small rewards") */
{const R={ev:[],players:new Map()},p=s.createRoom(R,'Detective',null,'Gifts'),q=s.addPlayer(R,'Firefighter',null,'Two');T.enter(R);const g=G(),L=T.pieces(),of=id=>L.find(o=>o.id===id),use=(w,o,d=22)=>{w.sit=0;w.x=o.x;w.y=o.y+(o.hy+d)*(o.room?-1:1);if(o.room){w.x=o.x;w.y=o.y+(o.y<g.bk.y?1:-1)*(o.hy+4)}w.actions.push({n:'piece',v:o.i+1});s.step(R,1/30);R.ev.length=0};
 const chest=of('IronBoundChest'),was=p.gold,two=q.gold;use(p,chest);const got=p.gold-was;ok(got===T.PC_GIVE.IronBoundChest.gold+g.stage&&q.gold===two,'pieces: the chest in the barracks gives '+got+' gold, to whoever opens it');
 for(let i=0;i<80;i++)use(p,chest);use(q,chest);ok(p.gold-was===got&&q.gold===two,'pieces: and only once for everybody, however often it is opened and shut');
 const eat=()=>g.loot.filter(l=>l.kind==='food'&&l.fr),full=w=>{w.hp=w.s.maxHp;w.stam=1e4};g.loot=[];const tree=of('AppleTree');full(p);full(q);q.x+=900;use(p,tree);ok(eat().length===2&&eat().every(l=>l.fr==='apple'&&!T.blocked(l.x,l.y,6)&&!T.hardIn(l.x,l.y,3)&&Math.hypot(l.x-tree.x,l.y-tree.y)<60),'pieces: two apples fall beside the tree, and lie there while nobody needs them');
 p.hp=p.s.maxHp*.5;const h0=p.hp;p.stam=1e4;for(let i=0;i<60&&eat().length;i++)s.step(R,1/30);ok(!eat().length&&p.hp-h0>=p.s.maxHp*T.FAUNA.food.hp*1.9,'pieces: whoever is hurt eats them and gets life back');
 {g.loot=[{x:q.x,y:q.y,kind:'food',fr:'berry',t:0}];full(q);p.x=q.x+40;p.y=q.y;p.hp=p.s.maxHp*.5;p.stam=1e4;const h=p.hp;for(let i=0;i<60&&eat().length;i++)s.step(R,1/30);ok(!eat().length&&p.hp>h+p.s.maxHp*.09,'pieces: a healthy friend standing on it does not keep food from the one who needs it')}
 use(p,tree);use(p,tree);ok(!eat().length,'pieces: apples that grow back are only for show');
 const bad=[];for(let n=1;n<=10;n++){T.playStage(R,n);let gold=0,fruit=0;for(const o of T.pieces()){const m=T.PC_GIVE[o.id];if(!m)continue;if(!T.PC[o.id]||T.PC[o.id].k!=='two')bad.push(o.id);gold+=m.gold?m.gold+n:0;fruit+=m.n||0}if(gold<20||gold>80||!fruit||fruit>8)bad.push(n+': '+gold+' gold, '+fruit+' fruit')}ok(!bad.length,'pieces: every stage has a little gold and fruit, never much'+bad.join(', '));
 T.playStage(R,1);{const g=G(),a=T.pieces().find(o=>o.id==='AppleTree'),gold=p.gold,give=()=>{g.loot=[];T.pcGift(p,a);T.pcGift(p,{id:'IronBoundChest'});return g.loot.length+(p.gold-gold)};g.relax={};const calm=give();g.relax=null;const sw=g.swarm;g.swarm={};const swarm=give();g.swarm=sw;ok(calm===0&&swarm===0&&give()===22,'pieces: relax mode and the Swarm have no such gifts')}}

/* Z-285: the Crystal Scurrier is three times its size. Its body takes hits as large as it looks, but it still walks where it did */
{const R=mk(),p=s.createRoom(R,'Vigilante',null,'Big');T.enter(R);const g=G();g.enemies=[];g.gate.open=true;g.killsStage=15;T.summonBoss();const b=g.boss;p.s.maxHp=p.hp=99999;
 ok(b.r===90&&b.wr===30&&b.ah===288,'big boss: the Scurrier is 288 high and 90 round, and walks as if it were 30 round');
 {const st=T.STAGES;ok(st.filter(q=>q.big).every(q=>q.wr&&q.wr<q.r&&q.ah>=250),'big boss: every boss made larger keeps a smaller size for walking')}
 flat(b.x,b.y,16,10);const W=g.w,cy=b.y/40|0,cx=(b.x/40|0)+4;for(let j=cy-6;j<=cy+6;j++)if(Math.abs(j-cy)>1)W.map[j*MW_+cx]=1;b.y=(cy+.5)*40;const x0=b.x;for(let i=0;i<120;i++)T.moveStep(b,3,0);
 ok(b.x-x0>300,'big boss: it goes through a gap three tiles wide ('+Math.round(b.x-x0)+' units)');
 for(let j=cy-6;j<=cy+6;j++)W.map[j*MW_+cx]=0;const h=b.hp;p.x=b.x-120;p.y=b.y;p.face=0;const near=T.dist?T.dist(p,b):Math.hypot(p.x-b.x,p.y-b.y);ok(near>100&&near-b.r<40,'big boss: beside its legs you are '+Math.round(near)+' from its middle but '+Math.round(near-b.r)+' from its body');
 /* a real blow with the fists, whose reach alone ends far from its middle */p.weapon='fists';T.recalc(p);for(let i=0;i<40&&b.hp>=h;i++){b.x=p.x+120;b.y=p.y;b.act='walk';b.actT=9;b.tel=null;p.hp=99999;p.input.x=p.input.y=0;p.input.ax=b.x;p.input.ay=b.y-20;p.input.l=i%12<8;p.input.s=i;s.step(R,1/30);R.ev.length=0}ok(b.hp<h,'big boss: and a blow with the fists reaches it there')}

/* Z-289: the weapon away and in hand (R, owner 2026-12-24) */
{const sync=require('./sync'),R=mk(),p=s.createRoom(R,'Shadow Monarch',null,'Hol'),q=s.addPlayer(R,'Cyborg',null,'Two');T.enter(R);const g=G();g.enemies=[];g.npcs=[];g.spawnT=g.villT=1e9;p.x=g.safe.x;p.y=g.safe.y+400;flat(p.x,p.y,12,8);p.inv=q.inv=1e9;q.x=p.x+20;q.y=p.y+60;
 const run=k=>{for(let i=0;i<k;i++){s.step(R,1/30);R.ev.length=0}},foe=()=>{const e=T.spawnMob(0,{x:p.x+50,y:p.y},false);Object.assign(e,{sp:0,cd:99,hp:1e7,maxHp:1e7,stunT:99});g.enemies=[e];p.input.ax=e.x;p.input.ay=e.y-22;return e},press=()=>{p.actions.push({n:'holster'});run(1)};
 run(2);press();ok(p.hol===1&&p.holT>.5,'holster: R puts the weapon away');const c=sync.newClient();sync.snapshot(R,q,c,1);press();ok(p.hol===1,'holster: a second press while the hand is on its way changes nothing');run(30);ok(p.hol===1&&p.holT===0,'holster: and there it stays');
 press();ok(p.hol===0&&/"hol":0/.test(JSON.stringify(sync.snapshot(R,q,c,2))),'holster: R draws it again, and the others see it');run(30);
 press();run(30);let e=foe(),h=e.hp;p.input.l=true;run(1);p.input.l=false;ok(p.hol===0&&e.hp===h,'holster: a click draws it first');run(12);const one=h-e.hp;run(20);ok(one>0&&h-e.hp===one,'holster: and strikes once when it is in the hand ('+Math.round(one)+' damage)');
 press();run(30);e=foe();h=e.hp;p.input.l=true;run(40);p.input.l=false;ok(p.hol===0&&e.hp<h,'holster: holding the button does the same, and goes on to charge');run(40);
 press();run(30);p.input.r=true;run(1);ok(p.guard&&p.hol===0,'holster: the shield draws it');p.input.r=false;run(20);
 p.weapons.push('knife');press();run(30);p.actions.push({n:'cycle',v:1});run(1);ok(p.hol===0,'holster: and so does another weapon');run(30);p.weapon='sword';
 p.atkT=.2;press();ok(!p.hol,'holster: not in the middle of a blow');p.atkT=0;run(20);press();run(5);T.enter(R);T.playerDown(p);ok(!p.hol&&!p.holT,'holster: who goes down has it in hand again');
 q.weapon='fists';q.actions.push({n:'holster',v:{a:1}});run(1);ok(!q.hol,'holster: bare hands have nothing to put away')}

/* Z-292: a flashlight is seen by everybody in the room (owner 2026-12-24) */
{const sync=require('./sync'),R=mk(),p=s.createRoom(R,'Detective',null,'Light'),q=s.addPlayer(R,'Ranger',null,'Two');T.enter(R);G().enemies=[];const run=k=>{for(let i=0;i<k;i++){s.step(R,1/30);R.ev.length=0}},c=sync.newClient(),of=()=>{const m=sync.snapshot(R,q,c,1).p,d=m&&m[0].find(o=>o.id===p.id);return d&&d.tor};
 of();p.actions.push({n:'light',v:true});run(1);ok(p.tor===1&&of()===1,'flashlight: the others are told that it is on');p.actions.push({n:'light',v:false});run(1);ok(of()===0,'flashlight: and that it is off again');
 for(const v of [1,'on',null,{},[true]])p.actions.push({n:'light',v});run(1);ok(p.tor===0,'flashlight: nonsense changes nothing');ok(!('tor' in s.saveOf(p)),'flashlight: it is not part of a save')
 ;ok(['holster','light'].every(a=>new RegExp("ACTS=new Set\\([^)]*'"+a+"'").test(require('fs').readFileSync(require('path').join(__dirname,'versus.js'),'utf8'))),'flashlight, holster: both work in Warzone too')}

/* Z-294: 5, 4, 3, 2, 1, Game on! before every game but Relax (owner 2026-12-24) */
{const sync=require('./sync'),R={},p=s.createRoom(R,'Detective',null,'Count',{count:true}),run=t=>{for(let i=0;i<Math.round(t*30);i++){s.step(R,1/30);R.ev.length=0}},c=sync.newClient(),cn=()=>{const g=sync.snapshot(R,p,c,1).g;if(g&&g.cn!==undefined)seen=g.cn;return seen};let seen;T.enter(R);const g=G(),x=p.x,y=p.y;
 ok(g.count===5&&cn()===5,'count: an online room starts at 5');Object.assign(p.input,{x:1,y:0});run(1);ok(cn()===5,'count: it waits until the picture is up');p.input.s=2;
 g.enemies=[];const e=T.spawnEnemy?T.spawnEnemy(p.x+60,p.y):null,hp=p.hp;const said=[];for(let i=0;i<4;i++){run(i?1:1.1);said.push(cn())}ok(said.join()==='4,3,2,1','count: then 4, 3, 2, 1, a second each');ok(p.x===x&&p.y===y&&p.hp===hp&&g.count>0,'count: nobody walks or is hurt meanwhile');
 p.actions.push({n:'dash'});run(.5);ok(p.actions.length===1,'count: what was asked for waits');run(.7);ok(cn()===0&&!(g.count>0)&&p.actions.length===0,'count: then the game is on');run(.5);ok(p.x>x+20,'count: and everybody can walk');
 const R2={};s.createRoom(R2,'Detective',null,'None');T.enter(R2);ok(!(G().count>0),'count: only a real server and the menus start it');
 const R3={},q=s.createRoom(R3,'Detective',null,'Slow',{count:true});T.enter(R3);for(let i=0;i<30*14;i++){s.step(R3,1/30);R3.ev.length=0}ok(!(G().count>0)&&q.input.s===0,'count: somebody who never answers does not hold it for good');
 const src=f=>require('fs').readFileSync(require('path').join(__dirname,'..','src',f),'utf8');ok((src('select.js').match(/setMode\('play'\);startCount\(\)/g)||[]).length===2&&/setMode\('play'\);startCount\(\)/.test(src('game.js'))&&/setMode\('play'\);startCount\(\)/.test(src('story.js'))&&!/startCount/.test(src('relax.js'))&&T.VERSUS.count===5,'count: a new game, a saved one, the Swarm, a story and Warzone have it, Relax has not')}

/* Z-293: Warzone says in a few words what everybody's attack and ability do (owner 2026-12-24) */
{const src=require('fs').readFileSync(require('path').join(__dirname,'..','src','vslobby.js'),'utf8'),A=new Function('return'+src.match(/const VS_ATK=(\{[^]*?\});/)[1])(),B=new Function('return'+src.match(/const VS_ABL=(\{[^]*?\});/)[1])(),all=s.versusChars.hero.concat(s.versusChars.villain),no=all.filter(c=>{const a=A[T.weaponOf(c)],b=B[c]||B[T.ABILITIES[c].fx];return!a||!b||a.length>60||b.length>72});ok(all.length===40&&!no.length,'warzone hints: all 40 characters have one for the attack and one for the ability, each short'+(no.length?': '+no:''))}

/* Z-295: the castle, the barracks and the watchtowers in Classic 2D and Pixel 3D are pictures of Voxel's own (owner 2026-12-25) */
{const fs=require('fs'),path=require('path'),dir=path.join(__dirname,'..','sprites','houses'),P=JSON.parse(fs.readFileSync(path.join(dir,'houses.json'),'utf8')),want=['icons'];for(const f of ['hero','villain']){want.push('castle-'+f,'keep-'+f,'tower-'+f,'lone-'+f,'bunk-out-'+f);for(let i=1;i<=10;i++)want.push('bunk-'+f+'-'+i)}
 ok(want.every(k=>P[k]&&fs.existsSync(path.join(dir,k+'.webp')))&&Object.keys(P).length===want.length,'houses: a sheet for every building, side and stage');
 /* the size of a webp, from its header */const size=k=>{const b=fs.readFileSync(path.join(dir,k+'.webp')),t=b.toString('latin1',12,16);return t==='VP8X'?[1+b.readUIntLE(24,3),1+b.readUIntLE(27,3)]:t==='VP8L'?(v=>[1+(v&16383),1+(v>>>14&16383)])(b.readUInt32LE(21)):[b.readUInt16LE(26)&16383,b.readUInt16LE(28)&16383]};
 const bad=want.filter(k=>{const [w,h]=size(k);return Object.values(P[k]).some(L=>Array.isArray(L)&&L.some(c=>Array.isArray(c)&&c.length===7&&(c[0]<0||c[1]<0||c[0]+c[2]>w||c[1]+c[3]>h)))});ok(!bad.length,'houses: every piece lies on its sheet '+bad.join());
 ok(want.filter(k=>k!=='icons'&&!k.startsWith('bunk-')).every(k=>P[k].in.length&&P[k].out.length)&&want.filter(k=>/^bunk-\w+-\d/.test(k)).every(k=>P[k].in.length&&!P[k].out),'houses: an open and a closed view of each');
 const H=T.HAVEN;ok(['castle-hero','castle-villain','keep-hero','keep-villain'].every(k=>{const hx=k[0]==='c'?H.w/2:210,L=P[k].st;return L.map(q=>q[0]).sort().join()==='gym,save,shop,weapons'&&L.every(q=>Math.abs(q[1])<hx-10&&Math.abs(q[2])<hx-10&&P.icons[q[0]])}),'houses: the four glowing spots are inside the hall, each with its icon');
 ok(['castle-hero','castle-villain'].every(k=>'g1,g2,g3,g4,b1,b2,b3,b4'.split(',').every(q=>P[k][q].length))&&['bunk-out-hero','bunk-hero-1','bunk-villain-10'].every(k=>P[k].d1.length&&P[k].d2.length)&&['tower-hero','lone-villain'].every(k=>P[k].h1.length),'houses: the doors and the hatch have their open pictures');
 const src=f=>fs.readFileSync(path.join(__dirname,'..','src',f),'utf8'),e=src('effects3d.js');ok((e.match(/=houseDoors\(/g)||[]).length+(src('houses.js').match(/=houseDoors\(/g)||[]).length===2&&(e+src('houses.js')).match(/=houseStep\(/g).length===2,'houses: doors and spots work by the same code in every style');ok(/!\(vxOn\(\)\|\|HP\.room/.test(src('story.js')),'houses: E works on the furniture of the barracks in every style');ok(!/t:'house'/.test(src('houses.js'))&&/o\.t==='hpic'\)\{hpDraw/.test(src('render.js')),'houses: the houses of a story village keep their own drawing')}
/* Z-296: a hill in the flat pictures is the shade of its real height, right where the rules have it (owner 2026-12-25) */
{const src=require('fs').readFileSync(require('path').join(__dirname,'..','src','render.js'),'utf8'),a=src.indexOf('const HILL_2D='),b=src.indexOf('function drawHills2D()');ok(a>0&&b>a,'hills: found in render.js');
 const make=new Function('document','W3','G',src.slice(a,b)+';return{hillPic,HILL_2D}'),doc={createElement:()=>{const c={getContext:()=>({createImageData:(w,h)=>({data:new Uint8ClampedArray(w*h*4)}),putImageData:d=>{c.d=d.data}})};return c}},R={};s.createRoom(R,'Detective',null,'Hill');T.enter(R);let n0=0,off=0,lit=0,dark=0,far=0;
 for(let st=1;st<=10;st++){if(G().stage!==st)T.enterStage(st);const g=G(),{hillPic,HILL_2D:K}=make(doc,{d3:0},g),bg=g.w.biome;if(!bg)continue;for(const h of g.w.hills){const at=(x,y)=>Math.abs(x-h.x)<h.a&&Math.abs(y-h.y)<h.b&&!T.pcTop(x,y)?T.hillZ(x,y):0/* without the owner's own near it */,o=hillPic(h,at,h.a,h.b),W=o.cv.width,px=(x,y)=>{const i=(Math.floor((y-o.y)/K.c)*W+Math.floor((x-o.x)/K.c))*4;return[o.cv.d[i],o.cv.d[i+3]]};n0++;
   for(let k=0;k<72;k++){const an=k/72*Math.PI*2,rim=1.02,x=h.x+Math.cos(an)*h.a*rim,y=h.y+Math.sin(an)*h.b*rim;if(T.hillZ(x,y)<=0&&Math.sin(an)<-.2&&px(x,y)[1]>0)off++}
   let nw=0,se=0;for(let j=0;j<o.cv.height;j++)for(let i=0;i<W;i++){const x=o.x+(i+.5)*K.c,y=o.y+(j+.5)*K.c,al=o.cv.d[(j*W+i)*4+3],dx=(x-h.x)/h.a,dy=(y-h.y)/h.b,r=Math.hypot(dx,dy);if(!al)continue;if(r>1&&(r-1)*Math.min(h.a,h.b)>70&&!g.w.hills.some(q=>q!==h&&Math.hypot((x-q.x)/q.a,(y-q.y)/q.b)<1.3))far++;const v=o.cv.d[(j*W+i)*4]>parseInt(bg.g[0].slice(1,3),16)?al:-al;if(r<1&&dx+dy<-.5)nw+=v;if(r<1&&dx+dy>.5)se+=v}
   if(nw>0)lit++;if(se<0)dark++}}
 ok(n0>=20,'hills: all ten stages have theirs ('+n0+')');ok(off===0&&far===0,'hills: nothing is drawn north of a hill or far off it ('+off+', '+far+')');ok(lit===n0&&dark===n0,'hills: lit from the north-west, dark in the south-east ('+lit+', '+dark+' of '+n0+')');ok(/pcHills\(n\)\)put\(/.test(src),"hills: the owner's own hills are drawn too")}

/* Z-313: bosses made larger (owner 2026-12-25): three times, the Brute 3.5, the King 5, each with room to fight in */
{const want=T.STAGES.map(q=>q.boss==='Spore Brute'?3.5:q.boss==='Nameless King'?5:3);ok(T.STAGES.length===10&&T.STAGES.every((q,i)=>q.big===want[i]),'big boss: all ten are three times their size, the Brute 3.5 times and the King 5 times');
 const bad=[],far=[];for(let k=1;k<=10;k++){const R=mk(),p=s.createRoom(R,'Detective',null,'Room');T.enter(R);if(k>1)T.playStage(R,k);const g=G();g.p=p;g.shadeDone=true;p.x=g.gate.x;p.y=g.gate.y;T.summonBoss();const A=g.arena,b=g.boss;let c=0,w=0;for(let y=-A.r;y<=A.r;y+=20)for(let x=-A.r;x<=A.r;x+=20){if(x*x+y*y>A.r*A.r)continue;c++;if(T.blocked(A.x+x,A.y+y,1))w++}
  if(w/c>.02||A.r<430)bad.push(k+': '+(100*w/c).toFixed(1)+'% walls');const st=T.STAGES[k-1];if(b.r!==st.r||b.wr!==st.wr||T.blocked(b.x,b.y,b.wr)||Math.hypot(b.x-A.x,b.y-A.y)>A.r)far.push(k)}
 ok(!bad.length,'big boss: its ground is clear of walls on every stage'+bad.join(', '));ok(!far.length,'big boss: each stands free inside its own ground'+far.join())}

/* the Void Empress and the Voidwalker (owner 2026-12-25: "her basic attacks don't do any damage, now only displace her enemy") */
for(const ch of ['Void Empress','Voidwalker'])for(const pv of [false,true]){const R=mk(),p=s.createRoom(R,ch,null,'Orb');T.enter(R);const g=G();g.npcs=[];g.spawnT=g.villT=1e9;p.x=60*40;p.y=50*40;flat(p.x,p.y,14,10);const e=T.spawnMob(0,{x:p.x+100,y:p.y},false);e.hp=e.maxHp=1e6;let hit=0;
 for(let k=0;k<4;k++){const h=e.hp;e.x=p.x+100;e.y=p.y;for(let i=0;i<30;i++){g.enemies=[e];e.stunT=9;e.cd=9;e.wind=0;p.hp=p.s.maxHp;p.inv=9;p.mana=p.s.maxMana;p.input.ax=e.x;p.input.ay=pv?e.y:e.y-22;p.input.pv=pv;p.input.l=i<4;s.step(R,1/30);R.ev.length=0}if(h-e.hp>10)hit++}
 ok(hit===4,ch+': every tap hurts whom it pulls, '+(pv?'in third person':'from above')+' ('+Math.round((1e6-e.hp)/4)+' a tap)')}

/* Z-319: the names of the ultimates, spoken by each hero and villain (the owner's 40 recordings, 2026-12-25) */
{const fs=require('fs'),path=require('path'),dir=path.join(__dirname,'..','sprites','voice'),all=T.HERO_LIST.concat(T.VILLAIN_LIST),keys=all.map(c=>T.lineKey(T.ULT_STYLE[c][0])),no=keys.filter(k=>{try{const b=fs.readFileSync(path.join(dir,k+'.wav'));return b.toString('latin1',0,4)!=='RIFF'||b.readUInt32LE(24)!==24000||b.length<2e4}catch(e){return true}});
 ok(all.length===40&&new Set(keys).size===40&&!no.length,'voices: all 40 ultimates find their recording by name'+(no.length?' (not '+no.join(', ')+')':''));
 const html=fs.readFileSync(path.join(__dirname,'..','dayrim.html'),'utf8'),clips=JSON.parse(html.match(/VOICE_CLIPS=(\{[^}]*\})/)[1]),gone=keys.filter(k=>!clips[k]||!fs.existsSync(path.join(__dirname,'..',clips[k])));ok(!gone.length,'voices: and the built game knows where each one is'+gone.join(', '));
 const R=mk(),p=s.createRoom(R,'Ice Archmage',null,'Say'),q=s.addPlayer(R,'Necromancer',null,'Hear');T.enter(R);G().enemies=[];for(const [w,o] of [[p,q],[q,p]]){w.rage=100;w.ult=null;R.ev.length=0;w.actions.push({n:'ult'});s.step(R,1/30);const v=R.ev.filter(x=>x.e[0]==='u');ok(v.length===1&&v[0].e[1]===w.id&&v[0].e[2]===T.ULT_STYLE[w.char][0]&&v[0].x===undefined,'voices: '+w.char+"'s line goes to everybody in the room, once, as the banner opens");const c=R.ev.filter(x=>x.e[0]==='c'&&x.e[1]==='p'+w.id).map(x=>x.e[2]);assert.ok(c.includes('ult')&&!c.includes('ability'),w.char+': '+c)}
 const gs=fs.readFileSync(path.join(__dirname,'..','src','game.js'),'utf8'),L=new Function('return '+gs.match(/const LINE=(\{[^}]*\})/)[1])();ok(Math.abs(L.vol/.9-Math.pow(10,3/20))<.02&&L.duck===9,'voices: while a line is spoken the strikes are 9 dB softer and the voice 3 dB louder, and the speaker does not shout over it')}

/* the bow on top of a watchtower in the flat views: drawn after the tower's own picture, hidden while you stand inside under it (owner 2026-12-25) */
{const src=require('fs').readFileSync(require('path').join(__dirname,'..','src','houses.js'),'utf8'),a=src.indexOf('const hpUp='),b=src.indexOf('\n',src.indexOf('const hpSeen='));ok(a>0&&b>a,'tower bow: found in houses.js');const w={x:500,y:600},g={w:{},p:{x:0,y:0,fz:0}},S={live:true,inn:true},
 H=new Function('WATCH','HP','HP_S','twAt','G','hpLive','inTower',src.slice(a,b)+';return{hpKey,hpSeen}')(T.WATCH,{tow:null},.5,o=>Math.hypot(o.x-w.x,o.y-w.y)<T.WATCH.r+20?w:null,g,()=>S.live,()=>S.inn&&w),bow={kind:'tbow',x:w.x+10,y:w.y-12,fz:T.WATCH.h};
 ok(H.hpKey(bow)>w.y+T.WATCH.r&&H.hpKey({kind:'gold',x:9,y:77})===77,'tower bow: it is drawn after the tower it lies on');const under=H.hpSeen(bow);g.p.fz=T.WATCH.h;const on=H.hpSeen(bow);g.p.fz=0;S.inn=false;ok(!under&&on&&H.hpSeen(bow),'tower bow: not seen through the floor from below, seen from the top and from outside')}

/* Z-322: the perks (owner 2026-12-25 and 26); how perks meet stands in PERK_RULES (perks.js). First the Hex Shield and the Zoom Wheel, then the other eight and each of his twelve rules */
{const P=T.PERKS.list,R_=T.PERK_RULES,DT=1/30,room1=(ch,perk,more)=>{const r=mk(),p=s.createRoom(r,ch,null,'P',{perk});const q=(more||[]).map(c=>s.addPlayer(r,c,null,'Q',''));T.enter(r);const g=G();g.enemies=[];g.npcs=[];g.spawnT=g.villT=1e9;g.p=p;p.x=60*40;p.y=50*40;flat(p.x,p.y);return{r,g,p,q}},
  tick=(o,k=1)=>{for(let i=0;i<k;i++){o.g.enemies=o.e||[];s.step(o.r,DT);o.r.ev.length=0}T.enter(o.r);o.g.p=o.p},use=o=>{T.enter(o.r);o.g.p=o.p;T.doPerk()};
 ok(Object.keys(P).length===10&&P.HexShield.t===3&&P.ZoomWheel.t===3&&P.ZoomWheel.speed===5,"perks: all ten are in the table, with the owner's seconds");
 ok(R_.order.join()==='FrostGlobe,HexShield,TurtleGuard'&&R_.guard.HexShield.not.join()==='PrismLens'&&R_.guard.TurtleGuard.stun===0&&R_.held.join()==='SlipKey','perks: how they meet stands in one table: ice, shield, turtle');
 for(const bad of ['nope','constructor','__proto__',5,null,{},['HexShield'],undefined])assert.strictEqual(T.perkOk(bad),'');ok(Object.keys(P).every(k=>P[k].on&&T.perkOk(k)===k),'perks: all ten can be had, and nothing else');
 // using it: the wait is the Ability's less two seconds, it runs out by itself, and it can be used again and again
 {const o=room1('Detective','HexShield'),p=o.p;use(o);const cd=T.SPECIAL_CD;ok(p.px.HexShield===1&&Math.abs(p.pb.HexShield-3)<1e-9&&p.perkT<=cd-2+1e-9&&p.perkT>cd*.5,'perks: G starts it, and the wait is 2 seconds shorter than the Ability ('+p.perkT.toFixed(1)+' of '+cd+')');
  use(o);ok(p.pxn===1,'perks: not again while it is on its way back');tick(o,87);ok(!!p.px,'perks: the shield is still up after 2.9 seconds');tick(o,5);ok(!p.px&&!p.pb&&p.perkT>10,'perks: and gone after 3');
  p.perkT=.02;tick(o,2);use(o);ok(p.px.HexShield===2,'perks: used again when the wait is over');tick(o,30);T.perkStart(p,'HexShield');ok(Math.abs(p.pb.HexShield-3)<1e-9&&Object.keys(p.pb).length===1&&p.px.HexShield===3,'perks: the same one again starts its time over, it does not add up');
  p.hp=1;p.inv=0;p.px=undefined;p.pb=undefined;o.g.p=p;T.hurtPlayer(9999);T.perkStart(p,'HexShield');tick(o,1);ok(p.deadT>0&&!p.px,'perks: whoever is down has nothing working')}
 {const o=room1('Detective',''),p=o.p;use(o);ok(!p.px&&!p.perkT,'perks: without one G does nothing');const r=room1('Detective','HexShield');r.g.relax={};use(r);ok(!r.p.px,'perks: none in Relax mode');delete r.g.relax;
  for(const k of ['stunT','grabT','webT']){r.p[k]=2;use(r);assert.ok(!r.p.px,k);r.p[k]=0}ok(true,'perks: rule 7, none while stunned, grabbed or webbed');use(r);ok(!!r.p.px,'perks: and right after it is')}
 // the shield: every harm, every stun
 {const o=room1('Detective','HexShield'),p=o.p,hp=()=>{p.inv=0;p.hp=p.s.maxHp;return p.hp};use(o);let h=hp();T.hurtPlayer(50);ok(p.hp===h,'hex shield: no blow gets through');h=hp();ok(T.finHurt(p,.9,false)===false&&T.finHurt(p,.9,true)===false&&p.hp===h,"hex shield: nor a boss's final attack");
  for(const k of T.PERK_KEEPS)p[k]=k==='toxicLoad'||k==='rust'?20:2;tick(o,1);ok(T.PERK_KEEPS.every(k=>!(p[k]>0)),'hex shield: rule 4, no stun, web, grab, slow or poison sticks');
  o.r.ev.length=0;p.pgT=0;hp();T.enter(o.r);o.g.p=p;T.hurtPlayer(5);T.hurtPlayer(5);const c=o.r.ev.filter(v=>v.e[0]==='c'&&v.e[2]==='perkhit');ok(c.length===1&&c[0].e[5]==='HexShield','hex shield: everybody is told that it stopped something, not once for every pellet');
  T.perkBy('PrismLens');h=hp();T.hurtPlayer(50);const beam=h-p.hp;T.perkBy('');ok(beam>0,'hex shield: rule 3, the beam goes through it ('+beam.toFixed(0)+')');h=hp();T.hurtPlayer(50);ok(p.hp===h,'hex shield: and it stays up against everything else');
  p.px=p.pb=undefined;h=hp();T.hurtPlayer(50);ok(Math.abs(h-p.hp-beam)<1e-6,'hex shield: the beam does full damage through it');
  // rules 5, 6 and 12: the turtle halves, only what gets past the shield
  T.perkStart(p,'TurtleGuard');h=hp();T.hurtPlayer(50);ok(Math.abs((h-p.hp)/beam-.5)<1e-6,'turtle guard: rule 5, half of it');T.perkBy('PrismLens');h=hp();T.hurtPlayer(50);T.perkBy('');ok(Math.abs((h-p.hp)/beam-.5)<1e-6,'turtle guard: of the beam too');ok(T.perkGuard(p,true)==='','turtle guard: it stops no stun');
  T.perkStart(p,'HexShield');h=hp();T.hurtPlayer(50);ok(p.hp===h,'rule 6: with the shield up nothing is left for the turtle');T.perkBy('PrismLens');h=hp();T.hurtPlayer(50);T.perkBy('');ok(Math.abs((h-p.hp)/beam-.5)<1e-6,'rule 6: what gets past the shield is halved once');
  T.perkStart(p,'FrostGlobe');T.perkBy('PrismLens');ok(T.perkGuard(p,false)==='FrostGlobe','rule 12: ice before shield before turtle, and the beam ends at the ice');T.perkBy('');ok(T.perkOn(p,'FrostGlobe'),'rule 2: the ice stops everything')}
 // what stuck before the shield went up is still there, and wears off by itself
 {const o=room1('Detective','HexShield'),p=o.p;p.rust=30;use(o);tick(o,2);ok(p.rust>0&&p.rust<=30,'hex shield: it keeps new harm off, it does not heal the old')}
 // the wheel: +5 as the game counts it, never more, three seconds
 {const o=room1('Detective','ZoomWheel'),p=o.p,sp=()=>T.paceOf(p,false,false);p.sprint=false;const walk=sp();use(o);const fast=sp(),top=T.plus(5);ok(Math.abs(fast/walk-Math.min(top,top))<1e-6,'zoom wheel: +5 speed ('+(fast/walk).toFixed(2)+' times)');
  p.sprint=true;p.sprintT=9;ok(sp()<=walk*top*1.0001&&sp()>=fast*.9999,'zoom wheel: running does not make it more than +5');const x0=p.x;p.sprint=false;p.input.x=1;tick(o,30);p.input.x=0;ok(p.x-x0>walk*2.5,'zoom wheel: the server moves its owner that fast ('+Math.round(p.x-x0)+' units in a second, '+Math.round(walk)+' before)');tick(o,65);p.sprint=false;ok(!p.px&&Math.abs(sp()-walk)<1e-6,'zoom wheel: after 3 seconds it is over')}
 // Warzone: between players
 {const r={};s.versusRoom(r,{mode:'tdm',size:2,stage:2,players:['Ranger','Demon Knight','Guardian',T.VILLAIN_LIST.find(c=>c!=='Demon Knight')].map((c,i)=>({char:c,name:'W'+i,tm:i%2+1,perk:['ZoomWheel','HexShield','HexShield','nope'][i]})),fac:['Heroes','Villains']});T.enter(r);const g=G(),[a,b,c,d]=g.players,E=T.pvpFoe(b),own={ult:0,p:a};
  ok(a.perk==='ZoomWheel'&&b.perk==='HexShield'&&d.perk==='','warzone: everybody brings the perk of the lobby, and a wrong name is none');g.pvp.st='play';g.pvp.t=300;for(const q of g.players){q.inv=0;q.hp=q.s.maxHp}
  const {snapshot,newClient}=require('./sync'),see=(me,q)=>{const k=newClient(),o=snapshot(r,me,k,1);T.enter(r);return o.p[0].find(z=>z.id===q.id)};
  ok(see(b,b).perk==='HexShield'&&see(d,b).perk==='HexShield'&&see(a,b).perk===undefined&&!('pseen' in see(b,b)),'warzone: your own side sees your perk, the other side does not');
  T.pvpAs(b,()=>{g.p=b;T.doPerk()});T.enter(r);ok(!!b.px,'warzone: used');const w=see(a,b);ok(w.perk==='HexShield'&&w.pg===1&&/HexShield/.test(w.px),'warzone: from its first use on the rivals see it');
  let h=b.hp;T.pvpAs(a,()=>{g.p=a;T.hitEnemy(E,400,1,0)});T.enter(r);ok(b.hp===h,'warzone: the shield stops a blow');T.pvpAs(a,()=>{E.hp-=300});T.enter(r);ok(b.hp===h,'warzone: and what splashes');
  E.stunT=2;E.slowT=2;E.kx=300;T.pvpSettle(b,DT);ok(!(b.stunT>0)&&!(b.slowT>0)&&!(E.stunT>0),'warzone: and a stun');ok(T.pvpHold(E,a)===false||!(b.grabT>0),'warzone: nobody can grab whoever has it up');
  T.perkEnd(b,'HexShield');b.inv=0;T.pvpAs(a,()=>{g.p=a;T.hitEnemy(E,400,1,0)});T.enter(r);const full=h-b.hp;ok(full>0,'warzone: without it the same blow lands ('+full.toFixed(0)+')');b.hp=h;b.inv=0;b.hitN=0;b.burst=undefined;
  b.pseen=0;g.pvp.m='ffa';ok(see(d,b).perk===undefined,'warzone: in a Free for All nobody sees what the others chose');g.pvp.m='tdm';
  // AI players use theirs
  let on=0;for(let i=0;i<400&&!on;i++){b.perkT=0;b.px=b.pb=undefined;b.hp=b.s.maxHp*.2;if(T.perkBot(b,E,100,true,false))on=1}ok(on===1&&!T.perkBot(d,E,100,true,false),'warzone: an AI player raises the shield when it is in trouble')}}

/* The 40 kits, step 1 (owner 2026-12-26, src/kits.js): the table is what the game goes by, one wait for all perks, and what an ability's hold does to a player */
{const K=T.KITNUM,DT=1/30;ok(T.SPECIAL_CD===K.all.wait&&T.SIG.Detective.wolf.dmg===K.Detective.dmg&&T.SIG['Shadow Monarch'].bat.steal===K['Shadow Monarch'].steal&&T.CHRONO.field.stop===K.Chronomancer.t&&T.SAGE.raise.r===K.Sage.r&&T.ARROWS.t===K.Ranger.t&&T.BERSERK.every===K.Ranger.berserk&&T.ABILITIES.Detective.dur===K.Detective.t,'kits: the rules take their numbers from the one table');
 ok(Object.keys(K).every(c=>c==='all'||T.ABILITIES[c]&&K[c].wait===(T.ABILITIES[c].cd||T.SPECIAL_CD)),'kits: every line of the table is a character, with the wait the game uses');
 ok(['Detective','Shadow Monarch','Chronomancer','Sage','Ranger'].every(c=>!/\b10 seconds\b.*(werewolf|vampire|freeze)|\+5 attack,/.test(T.ABILITIES[c].d))&&T.ABILITIES.Detective.d.includes('for 8 seconds')&&T.ABILITIES.Chronomancer.d.includes('freeze for 6 seconds (3 for bosses)'),'kits: the texts say the new times');
 {const bad=[],w=[];for(const c of PLAY){const r=mk(),p=s.createRoom(r,c,null,'Pk');T.enter(r);G().p=p;w.push(T.perkCd(p));if(Math.abs(T.perkCd(p)-(K.all.wait*T.cdMulOf(p)-2))>1e-9||T.perkCd(p)>K.all.perk+1e-9)bad.push(c+' '+T.perkCd(p))}ok(!bad.length&&K.all.perk===58&&Math.max(...w)===58,'perks: ready again after 58 seconds, less only what a character\'s own shorter waits take off, for all '+w.length+', also those whose ability waits longer'+(bad.length?': '+bad.join(', '):''))}
 const duel=(ca,cb)=>{const r={};s.versusRoom(r,{mode:'tdm',size:1,stage:2,players:[{char:ca,name:'A',tm:1},{char:cb,name:'B',tm:2}],fac:['Villains','Heroes']});T.enter(r);const g=G(),[a,b]=g.players;g.pvp.st='play';g.pvp.t=300;flat(g.arena.x,g.arena.y,12,12);const o={g,a,b,E:T.pvpFoe(b),put(d){for(const q of [a,b]){q.inv=0;q.hp=q.s.maxHp;q.ccRest=0;q.stunT=0;q.abilT=0;q.abil=q.abilCast=null}a.x=g.arena.x-d/2;b.x=g.arena.x+d/2;a.y=b.y=g.arena.y;a.input=Object.assign({},a.input,{x:0,y:0,l:false,ax:b.x,ay:b.y-22});b.input=Object.assign({},b.input,{x:0,y:0,l:false})},tick(k,f){for(let i=0;i<k;i++){s.step(r,DT);r.ev.length=0;T.enter(r);if(f)f(i)}}};return o};
 {const o=duel('Chronomancer','Guardian'),{a,b}=o;o.tick(3);o.put(120);a.actions.push({n:'ability'});o.tick(1);a.actions.push({n:'use'});let top=0,left=0,n=0;o.tick(150,()=>{b.hp=b.s.maxHp;top=Math.max(top,b.stunT||0);if(b.stunT>0){n++}});ok(top>1.9&&top<=2.001&&n/30>1.8&&n/30<2.2,'warzone: Time Field holds a player for 2 seconds at most ('+(n/30).toFixed(1)+' of its 6)');
  ok(b.ccRest-o.g.t<3.2,'warzone: and nothing holds them for 3 seconds after it');
  o.put(120);o.E.stunT=o.E.frozenT=0;o.E.frozenT=6;T.pvpSettle(b,DT);ok(Math.abs(b.stunT-T.VERSUS.ccMax)<.05,'warzone: a held attack or a blow still holds for 1 second at most')}
 {const o=duel('Detective','Guardian'),{a,b}=o;o.tick(3);o.put(200);a.actions.push({n:'ability'});o.tick(1);let top=0;a.input.l=true;o.tick(20,()=>{b.hp=b.s.maxHp;top=Math.max(top,b.stunT||0)});a.input.l=false;ok(top>.6&&top<=T.SIG.Detective.wolf.stun*K.all.hold.k+.01,'warzone: the leap of the wolf stuns a player for half its time ('+top.toFixed(2)+' s)')}
 {const o=duel('Chronomancer','Guardian'),{a,b}=o;o.tick(3);o.put(120);b.perk='HexShield';T.perkStart(b,'HexShield');a.actions.push({n:'ability'});o.tick(1);a.actions.push({n:'use'});let top=0;o.tick(30,()=>{top=Math.max(top,b.stunT||0)});ok(!(top>0),'warzone: the Hex Shield stops the Time Field as well')}
}

/* The 40 kits, step 2 (owner 2026-12-26): Beastmaster, Falcon EX, Necromancer, Mecha Tyrant and Cyborg, and the red "Hit!" of Warzone */
{const K=T.KITNUM,DT=1/30,
 /* open ground, no crits: n(e) is what e lost, in ordinary hits */
 field=(ch,opt)=>{const r=mk(),p=s.createRoom(r,ch,null,'K2');T.enter(r);const g=G();g.enemies=[];g.npcs=[];g.fauna=[];g.spawnT=g.villT=1e9;g.hour=6/* dawn: no element hits harder */;g.p=p;p.x=60*40;p.y=50*40;flat(p.x,p.y,18,14);p.inv=0;const o={r,g,p,L:[],ev:[],
   foe(dx,dy,strong){const e=T.spawnMob(0,{x:p.x+dx,y:p.y+dy},!!strong);Object.assign(e,{hp:1e7,maxHp:1e7,sp:0,cd:99,stunT:0,aware:true,reactAt:1e9,x:p.x+dx,y:p.y+dy});o.L.push(e);return e},
   tick(k=1,f){for(let i=0;i<k;i++){g.enemies=o.L.filter(e=>!e.dead);p.s.crit=-1/* the striker's circle adds 4% */;s.step(r,DT);for(const v of r.ev)o.ev.push(v.e);r.ev.length=0;T.enter(r);g.p=p;if(f)f(i)}},
   act(n,k=1){p.actions.push({n});o.tick(k)},aim(x,y){p.input=Object.assign({},p.input,{ax:x,ay:y-22});return o},base(){g.p=p;return T.basicHit(p)},n(e){return(1e7-e.hp)/o.one},hold(t){p.chg=p.holdT=0;p.beam=null;p.input=Object.assign({},p.input,{l:true});o.tick(1);p.input=Object.assign({},p.input,{l:false});o.tick(1);for(const e of o.L)e.hp=1e7;g.shots=[];g.p=p;p.cd.slash=0;p.mv=null;T.releaseCharge(p,1,t)}};
   o.tick(1);p.s.crit=-1;o.one=o.base();p.face=0;o.aim(p.x+300,p.y);return o},
 duel=(ca,cb)=>{const r={};s.versusRoom(r,{mode:'tdm',size:1,stage:2,players:[{char:ca,name:'A',tm:1},{char:cb,name:'B',tm:2}],fac:['Villains','Heroes']});T.enter(r);const g=G(),[a,b]=g.players;g.pvp.st='play';g.pvp.t=300;flat(g.arena.x,g.arena.y,14,12);const o={r,g,a,b,ev:[],E:T.pvpFoe(b),put(d){for(const q of [a,b]){q.inv=0;q.hp=q.s.maxHp;q.ccRest=0;q.stunT=0;q.abilT=0;q.abil=q.abilCast=null}a.x=g.arena.x-d/2;b.x=g.arena.x+d/2;a.y=b.y=g.arena.y;a.input=Object.assign({},a.input,{x:0,y:0,l:false,ax:b.x,ay:b.y-22});b.input=Object.assign({},b.input,{x:0,y:0,l:false})},tick(k=1,f){for(let i=0;i<k;i++){s.step(r,DT);for(const v of r.ev)o.ev.push(v.e);r.ev.length=0;T.enter(r);if(f)f(i)}},act(n,k=1){a.actions.push({n});o.tick(k)}};o.tick(3);return o},
 bossIn=(ch,d=150)=>{const o=field(ch),g=o.g,p=o.p;g.shadeDone=true;p.x=g.gate.x;p.y=g.gate.y;T.summonBoss();const b=g.boss;flat(b.x,b.y,16,14);p.x=b.x-d;p.y=b.y;o.L=[b];o.aim(b.x,b.y);const t=o.tick;o.tick=(k=1,f)=>t(k,i=>{p.inv=Math.max(p.inv||0,.5);p.hp=p.s.maxHp;b.act=b.act==='burrow'?'':b.act;if(f)f(i)});return Object.assign(o,{b})},
 near=(a,b,k=.14)=>Math.abs(a-b)<=k*Math.abs(b);
 ok(['Beastmaster','Patriot','Necromancer','Mecha Tyrant','Cyborg'].every(c=>K[c].wait===60),'kits, step 2: all five wait 60 seconds');
 ok(T.ABILITIES.Cyborg.fx==='magnet'&&T.ABILITIES['Mecha Tyrant'].fx==='titan'&&Object.keys(T.ABILITIES).filter(c=>T.ABILITIES[c].fx==='titan').length===1,'kits: Titan Form belongs to the Mecha Tyrant alone, and the Cyborg has the Magnet Core');
 for(const c of ['Patriot','Necromancer','Mecha Tyrant','Cyborg']){const o=field(c);ok(T.sigHit(o.p,o.p.weapon)===T.plus(K[c].hit)&&[1,2,3].every(t=>T.tierMul(o.p,t)===K[c].held[t-1]),c+': an ordinary attack hits +'+K[c].hit+', and the held one +'+K[c].held.join(', +'))}

 /* ---- Beastmaster ---- */
 {const o=field('Beastmaster'),{p,g}=o;o.act('ability');const w=T.petOf(p),one=o.one;ok(w&&w.summonT<=20&&w.summonT>19.8&&p.abilT>58,'Spirit Wolf: it stays 20 seconds, and the wait starts at once');o.tick(45);ok(!T.rideReady(field('Beastmaster').p),'no wolf, no ride');T.enter(o.r);g.p=p;ok(!!T.rideReady(p),'it can be ridden once it has risen');
  const v0=T.sigSpeed(p),e=o.foe(60,0);o.aim(e.x,e.y);p.input.l=true;o.tick(8);ok(!p.rw,'a tap or a short press only thrusts');o.tick(4);ok(p.rw===1&&!p.chg,'holding attack puts him on its back');ok(v0===2&&T.sigSpeed(p)===2.5,'on it he is +3 fast, beside it +2');
  o.tick(50);ok(!p.chg&&p.rw,'still holding, nothing else begins');p.input.l=false;o.tick(1);e.x=p.x+50;e.y=p.y;e.kx=e.ky=0;let bites=0,h=1e7;e.hp=1e7;const lost=[];for(let i=0;i<90;i++){e.x=p.x+50;e.y=p.y;o.tick(1);if(e.hp<h){bites++;lost.push((h-e.hp)/one);h=e.hp}}ok(bites===4&&lost.every(x=>near(x,T.plus(5),.2)||near(x,2*T.plus(5),.2))/* one may be a critical hit */,'its bites come every .75 s and hit +5 ('+lost.map(x=>x.toFixed(1)).join(' ')+' ordinary hits)');
  e.x=p.x-300;const x0=p.x;p.input.x=1;o.tick(10);ok(p.x>x0+20&&w.x===p.x&&Math.abs(w.y-p.y)<1,'the wolf carries him');p.input.x=0;{const {snapshot,newClient}=require('./sync'),q=s.addPlayer(o.r,'Detective',null,'Eye');T.enter(o.r);q.x=p.x+60;q.y=p.y;const j=snapshot(o.r,q,newClient(),1);T.enter(o.r);ok(j.p[0].find(z=>z.id===p.id).rw===1,'online: the others are told that he rides');g.players.splice(g.players.indexOf(q),1);g.p=p}
  let t=0;while(p.rw&&t++<300)o.tick(1);ok(!p.rw&&T.petOf(p)===w&&Math.hypot(w.x-p.x,w.y-p.y)>20,'after 6 seconds he is off, and the wolf goes on beside him');p.input.l=true;o.tick(30);ok(!p.rw&&p.chg>0,'the second hold charges the Spear Flurry');p.input.l=false;o.tick(30);t=0;while(T.petOf(p)&&t++<700)o.tick(1);ok(!T.petOf(p)&&p.abilT>30,'after its 20 seconds it goes')}
 {const o=field('Beastmaster'),{p,g}=o;o.act('ability');o.tick(45);p.input.l=true;o.tick(14);ok(p.rw===1,'he rides');g.p=p;T.playerDown(p);o.tick(2);ok(!p.rw&&!T.petOf(p),'going down in the middle of a ride ends it, and the wolf leaves');const q=field('Beastmaster');q.act('ability');q.tick(45);q.p.input.l=true;q.tick(14);q.p.input.l=false;T.enterStage(2);ok(!q.p.rw&&!G().players.some(z=>z.pet),'so does the next stage')}

 /* ---- Falcon EX ---- */
 /* his older rules, back on the owner's word (2026-12-31, Z-344) */
 {const got=(t,pov)=>{const o=field('Patriot'),e=o.foe(200,0),f=o.foe(260,0);if(pov)o.p.pov=1;o.hold(t);const S=o.g.shots.filter(x=>x.from==='p');o.tick(75);return{S:S.map(x=>x.fx).join(),d:S.reduce((n,x)=>n+x.dmg,0),a:o.n(e),b:o.n(f)}},B=got(1),N=got(2),R=got(3);
  ok([B,N,R].every(q=>q.S==='wind,wind,wind'&&q.a>0&&q.b>0),'Falcon EX: every colour is Gale Burst, three gusts that go through whoever stands there');ok(near(N.d/B.d,2)&&near(R.d/B.d,4),'green hits twice as hard as blue and red four times ('+(N.d/B.d).toFixed(2)+', '+(R.d/B.d).toFixed(2)+')');ok(near(B.a,1.1,.12),'one blue gust is a little more than an ordinary hit ('+B.a.toFixed(2)+')');ok(!T.HELD_X.Patriot,'feathers, blade and tornado are gone')}
 {const o=field('Patriot'),{p}=o;o.act('ability');ok(!p.abil&&!p.dive&&!(p.abilT>0),'Falcon Dive does not start with nobody near, and costs nothing')}
 {const o=field('Patriot'),{p,g}=o,E=[[200,0],[0,230]].map(q=>o.foe(...q)),x0=p.x;o.aim(E[0].x,E[0].y+22);o.act('ability');ok(p.abil&&!p.dive&&!(p.abilT>0),'C locks onto the enemy at the aim');o.act('use');let t=0;while(!p.dive&&t++<40)o.tick(1);ok(p.dive&&p.dive.n===2&&Math.hypot(p.x-E[0].x,p.y-E[0].y)<60&&p.abilT>49,'using it dives there at once and starts the wait');
  p.inv=Math.max(p.inv,0);const h=p.hp;g.p=p;T.hurtPlayer(500);ok(p.hp===h,'nothing hurts him in a dive');o.aim(E[1].x,E[1].y+22);t=0;while(p.dive&&t++<60)o.tick(1);ok(t>18&&t<28&&o.n(E[0])>6&&o.n(E[1])>12/* a hit's strength varies by chance */&&Math.hypot(p.x-E[1].x,p.y-E[1].y)<60,'the other two follow by themselves, .38 s apart, at whoever is nearest the aim then ('+t+' steps, '+o.n(E[0]).toFixed(1)+' and '+o.n(E[1]).toFixed(1)+' ordinary hits)')}
 {const o=field('Patriot'),{p}=o,e=o.foe(200,0);o.aim(e.x,e.y+22);o.act('ability');o.act('use');let t=0;while(!p.dive&&t++<40)o.tick(1);o.g.p=p;T.playerDown(p);o.tick(2);ok(!p.dive&&!p.abil,'knocked down between two dives it is over')}
 {const o=field('Patriot'),{p}=o,e=o.foe(200,0);p.fz=T.WATCH?T.WATCH.h:200;o.aim(e.x,e.y+22);o.act('ability');ok(!p.abil&&!p.dive,'nobody dives from up on a tower')}
 {const o=bossIn('Patriot',200);o.aim(o.b.x,o.b.y+22);const bx=o.b.x,by=o.b.y;o.act('ability');o.act('use');o.tick(45);const l=(o.b.maxHp-o.b.hp)/o.one;ok(l>5&&!(o.b.airT>0),'a boss takes the dives and is not thrown ('+l.toFixed(1)+' ordinary hits)')}
 {const o=duel('Patriot','Guardian'),{a,b}=o;o.put(200);o.act('ability');o.act('use');let top=0,h=b.hp,most=0;o.tick(45,()=>{top=Math.max(top,b.stunT||0);most=Math.max(most,h-b.hp);h=b.hp});ok(most>0&&most<=b.s.maxHp*T.VERSUS.hit+1&&top<=.21,'warzone: a dive takes at most what one blow may, and stuns for half its time ('+Math.round(most/b.s.maxHp*100)+'% , '+top.toFixed(2)+' s)')}

 /* ---- Necromancer ---- */
 {const got=t=>{const o=field('Necromancer'),e=o.foe(200,0),f=o.foe(400,0);o.p.hp=o.p.s.maxHp*.5;const h=o.p.hp;o.hold(t);const len=o.p.beam.far;let L=0;o.tick(20,()=>{e.x=o.p.x+200;f.x=o.p.x+400;if(o.p.beam&&o.p.beam.ext>=1)L=o.p.beam.len});return{len,L,a:o.n(e),b:o.n(f),up:(o.p.hp-h)/o.p.s.maxHp}},B=got(1),N=got(2),R=got(3);
  ok(B.len<N.len&&B.a>0&&B.b===0&&N.a>0&&N.b===0&&B.L<230,'Necromancer: the blue and the longer green beam stop at the first enemy');ok(R.a>0&&R.b>0&&near(R.a/N.a,6/4)&&near(N.a/B.a,2),'the red one goes through everybody ('+[B.a,N.a,R.a].map(x=>x.toFixed(1)).join(', ')+' ordinary hits)');ok(R.up>.049&&R.up<.07&&B.up<.02&&N.up<.02,'and gives back 5% life, once ('+(R.up*100).toFixed(1)+'%)')}
 {const o=field('Necromancer'),{p,g}=o,E=[[150,-90],[170,-40],[180,10],[170,60],[150,110]].map(q=>o.foe(...q));o.aim(E[2].x,E[2].y);o.act('ability');o.act('use');let top=0;const aimed=new Set();o.tick(80,()=>{const S=g.shots.filter(x=>x.home===2);top=Math.max(top,S.length);for(const x of S)if(x.foe)aimed.add(x.foe)});ok(top===5&&aimed.size===5&&E.every(e=>near(o.n(e),4)),'Soul Swarm: five skulls, one for each of five enemies, '+E.map(e=>o.n(e).toFixed(1)).join(' ')+' ordinary hits');ok(!g.shots.some(x=>x.home),'a skull that only hurts is spent');ok(T.KITNUM.Necromancer.wait*T.cdMulOf(p)-p.abilT<3,'Soul Swarm waits 60 seconds, less what every caster has off')}
 {const o=field('Necromancer'),{p,g}=o;for(let i=0;i<8;i++){const e=o.foe(130+i*45,i%2?70:-70);e.hp=e.maxHp=1}o.aim(p.x+130,p.y-70);o.act('ability');o.act('use');let alive=0,t=0;while(o.L.some(e=>!e.dead)&&t++<240)o.tick(1);ok(o.L.every(e=>e.dead),'a skull that kills flies on to the next: 8 fell to 5 skulls in '+(t/30).toFixed(1)+' s');o.tick(50);alive=g.shots.filter(x=>x.home===2).length;ok(alive===5&&g.shots.every(x=>Math.hypot(x.x-p.x,x.y-p.y)<120),'with nobody left they circle her');t=0;while(g.shots.some(x=>x.home)&&t++<300)o.tick(1);ok(!g.shots.some(x=>x.home),'and are gone after 8 seconds');
  const {snapshot,newClient}=require('./sync'),q=field('Necromancer');q.foe(400,0);q.aim(q.p.x+400,q.p.y);q.act('ability');q.act('use');for(let i=0;i<60&&!q.g.shots.length;i++)q.tick(1);T.enter(q.r);const kn=newClient(),a1=snapshot(q.r,q.p,kn,1).h;T.enter(q.r);q.g.p=q.p;q.tick(1);const a2=snapshot(q.r,q.p,kn,2).h;ok(a1&&a1[0].length===5&&a1[0].every(x=>x.home===2)&&a2&&a2[0].length===5&&a2[0].every(x=>x.x!==undefined&&x.home===undefined),'online: where they fly is told all the time')}
 {const o=bossIn('Necromancer',220);o.act('ability');o.act('use');o.tick(90);const l=(o.b.maxHp-o.b.hp)/o.one;ok(l>8,'all five hunt one boss ('+l.toFixed(1)+' ordinary hits, less its armour)');const q=field('Necromancer');q.foe(500,0);q.aim(q.p.x+500,q.p.y);q.act('ability');q.act('use');for(let i=0;i<60&&!q.g.shots.length;i++)q.tick(1);ok(q.g.shots.some(x=>x.home),'in the air');q.g.p=q.p;T.playerDown(q.p);q.tick(3);ok(!q.g.shots.some(x=>x.home),'she falls: the skulls are gone')}
 {const o=duel('Necromancer','Guardian'),{a,b}=o;o.put(300);o.act('ability');o.act('use');o.tick(70);const l=(b.s.maxHp-b.hp)/b.s.maxHp;ok(l>.05&&l<=T.VERSUS.burst+.01,'warzone: the skulls find an opponent, and together stay under the limit of a second ('+Math.round(l*100)+'%)')}

 /* ---- Mecha Tyrant ---- */
 {const got=(t,d=170)=>{const o=field('Mecha Tyrant'),e=o.foe(d,0),f=o.foe(d+70,0);o.hold(t);const S=o.g.shots.filter(x=>x.fx==='fist').length;let back=false,h=1e7,hits=0;o.tick(60,()=>{if(o.g.shots.some(x=>x.mir===2))back=true;if(e.hp<h){hits++;h=e.hp}});return{S,back,hits,a:o.n(e),kx:e.x-(o.p.x+d),b:o.n(f)}},B=got(1),N=got(2),R=got(3);
  ok(B.S===1&&B.back&&B.hits===2&&near(B.a,2.4*3),'Mecha Tyrant: blue is one fist that flies out and back, hitting both ways ('+B.a.toFixed(1)+' ordinary hits)');ok(N.S===2&&N.back&&near(N.a,2.4*5*.95,.2)&&N.b>0&&N.kx>50,'green both fists, with a push ('+N.a.toFixed(1)+')');ok(R.S===2&&!R.back&&near(R.a,2.4*8*1.25,.16)&&R.kx>150/* what is red counts a quarter more for everybody who fights within reach (GOLD.redMelee) */,'red both fists, which explode ('+R.a.toFixed(1)+', thrown back '+Math.round(R.kx)+')')}
 {const o=field('Mecha Tyrant'),{p,g}=o,e=o.foe(150,0),far=o.foe(260,0),ln=o.foe(500,25),side=o.foe(400,120);o.act('ability');g.p=p;ok(T.abilSize(p)===2&&near(T.basicHit(p),o.one*2.5,.001)&&p.abilT>58,'Titan Form: twice the size and +3 attack');p.input.l=true;const hits=[];let h=1e7;e.stunT=0;o.tick(100,i=>{e.x=p.x+150;e.y=p.y;if(e.hp<h-1){hits.push(i);h=e.hp}});p.input.l=false;ok(hits.length===3&&hits[1]-hits[0]>=44&&hits[1]-hits[0]<=47,'held, he stomps every 1.5 s ('+hits.map(x=>(x/30).toFixed(1)).join(', ')+')');ok(near(o.n(e)/hits.length,2.5*3.5)&&e.stunT>0&&e.stunT<=1.01&&o.n(far)===0,'a stomp hits +5 all round and stuns for a second ('+(o.n(e)/hits.length).toFixed(1)+' ordinary hits)');
  e.x=p.x+150;e.y=p.y;far.x=p.x+260;far.y=p.y;ln.x=p.x+500;ln.y=p.y+25;side.x=p.x+400;side.y=p.y+120;for(const q of o.L){q.hp=1e7;q.kx=q.ky=0}o.aim(p.x+400,p.y+22);o.act('ability');o.tick(50);ok(near(o.n(e),10,.2)&&near(o.n(far),10,.2)&&near(o.n(ln),10,.2)&&o.n(side)===0&&!p.abil&&T.abilSize(p)===1,'C again: the red eye burns the line, 14 metres long ('+o.n(e).toFixed(1)+' ordinary hits), and the form is over');
  const q=field('Mecha Tyrant');q.act('ability');q.tick(235);ok(!!q.p.abil,'it lasts 8 seconds');q.tick(10);ok(!q.p.abil&&T.abilSize(q.p)===1,'and ends by itself');const w=field('Mecha Tyrant');w.act('ability');w.g.p=w.p;T.playerDown(w.p);ok(!w.p.abil&&T.abilSize(w.p)===1,'he falls: he is his own size again')}
 {const o=duel('Guardian','Mecha Tyrant'),{a,b,E}=o;o.put(120);E.kx=600;const x=b.x;o.tick(6);ok(b.x>x+20,'warzone: a push moves him');o.put(120);b.actions.push({n:'ability'});o.tick(1);E.kx=600;const x1=b.x;o.tick(6);ok(Math.abs(b.x-x1)<1,'warzone: not in Titan Form');T.pvpPull(E,a.x,a.y,1);ok(!(Math.hypot(E.kx||0,E.ky||0)>200),'warzone: nor does a pull')}
 {const o=bossIn('Mecha Tyrant',130);o.act('ability');o.p.input.l=true;let top=0;o.tick(20,()=>{top=Math.max(top,o.b.stunT||0)});o.p.input.l=false;ok(o.b.hp<o.b.maxHp&&top<=.31,'a boss is hurt by the stomp and stunned only for a moment ('+top.toFixed(2)+' s)')}

 /* ---- Cyborg ---- */
 {const got=t=>{const o=field('Cyborg'),e=o.foe(70,0),f=o.foe(-90,0);e.stunT=0;o.hold(t);let top=0;o.tick(6,()=>{top=Math.max(top,e.stunT||0)});return{a:o.n(e),b:o.n(f),top}},B=got(1),N=got(2),R=got(3);ok(near(B.a,2.4*3)&&B.b===0&&!(B.top>0),'Cyborg: blue is a charged punch ('+B.a.toFixed(1)+' ordinary hits)');ok(near(N.a,2.4*5)&&N.b===0&&N.top>.4&&N.top<=.5,'green stuns for half a second');ok(near(R.a,2.4*8*1.25,.16)&&near(R.b,2.4*8*1.25,.16)&&R.top>.9&&R.top<=1,'red hits everybody round him and stuns for a second')}
 {const o=field('Cyborg'),{p,g}=o,e=o.foe(240,0),v=o.foe(0,240,true),far=o.foe(330,0);for(const q of o.L)q.sp=.01;/* one that never walks is fixed to the ground */o.act('ability');ok(p.abil&&p.abil.fx==='magnet'&&p.abilT>58,'Magnet Core: C starts it, and the wait');o.tick(45);ok(Math.hypot(e.x-p.x,e.y-p.y)<80&&Math.hypot(v.x-p.x,v.y-p.y)<215&&Math.hypot(v.x-p.x,v.y-p.y)>Math.hypot(e.x-p.x,e.y-p.y)&&Math.abs(far.x-p.x-330)<5,'it pulls in whoever is near, the strong more slowly, and nobody farther off');
  g.shots.push({x:p.x+100,y:p.y-22,vx:-10,vy:0,r:6,from:'e',life:3,dmg:50,small:true,fx:'orb',col:'255,0,0',a:0});const h=p.hp;o.tick(1);ok(!g.shots.length&&p.mg===1&&p.hp===h,'a shot is caught in the air');e.hp=1e7;p.input.l=false;o.tick(30);ok(near(o.n(e),1.5,.16),'and each second those who are close get a shock ('+o.n(e).toFixed(1)+' ordinary hits)');
  for(const q of o.L){q.hp=1e7}const d0=Math.hypot(e.x-p.x,e.y-p.y);o.act('ability');o.tick(50);ok(near(o.n(e),8,.35)&&Math.hypot(e.x-p.x,e.y-p.y)>d0+50&&!p.abil&&!p.mg,'C again throws them all out ('+o.n(e).toFixed(1)+' ordinary hits, '+Math.round(Math.hypot(e.x-p.x,e.y-p.y)-d0)+' units)');
  const q=field('Cyborg');q.act('ability');q.tick(148);ok(!!q.p.abil,'it lasts 5 seconds');q.tick(5);ok(!q.p.abil,'and ends by itself');const w=field('Cyborg'),x=w.foe(200,0);x.sp=.01;w.act('ability');w.tick(3);w.g.p=w.p;T.playerDown(w.p);w.tick(1);const at=x.x;w.tick(20);ok(!w.p.abil&&Math.abs(x.x-at)<3,'he falls: the pull stops')}
 {const o=bossIn('Cyborg',200),x=o.b.x-o.p.x;o.b.sp=0;o.act('ability');const bx=o.b.x,by=o.b.y;let near_=0;o.tick(1);o.g.shots.push({x:o.p.x+60,y:o.p.y-22,vx:-10,vy:0,r:6,from:'e',life:3,dmg:50,small:true,fx:'orb',col:'255,0,0',a:0});o.tick(1);ok(Math.hypot(o.b.x-bx,o.b.y-by)<30&&o.p.mg===1,'a boss is not pulled, but its shots are caught')}
 {const o=duel('Cyborg','Ranger'),{a,b,g}=o;o.put(200);o.act('ability');b.inv=0;const d=()=>Math.hypot(b.x-a.x,b.y-a.y),d0=d();o.tick(30,()=>{b.inv=0});ok(d()<d0-60,'warzone: the magnet draws an opponent in ('+Math.round(d0-d())+' units in a second)');b.input=Object.assign({},b.input,{x:1});const d1=d();o.tick(15,()=>{b.inv=0});ok(d()>d1,'warzone: who walks away gets away');b.input.x=0;o.put(200);b.input=Object.assign({},b.input,{ax:a.x,ay:a.y-22,l:true});o.act('ability');let n=0;const h=a.hp;o.tick(40,()=>{n=Math.max(n,a.mg||0)});ok(n>=1&&a.hp===h,'warzone: and an opponent\'s arrows are caught ('+n+')')}
 /* the ally of the Inventor, and AI players, use the second press as well */
 {const o=field('Inventor'),{p,g}=o;const e=o.foe(90,0);o.act('ability');const q=g.players.find(z=>z.summon);ok(q&&T.abilityOf(q).fx==='magnet','the Inventor\'s Cyborg has the Magnet Core');q.abil={fx:'magnet',t:1,armed:4};ok(T.aiFinish(q,60)&&!T.aiFinish(q,400),'an AI player throws them out just before it ends');q.abil=null}
 {const bad=[];for(const c of ['Beastmaster','Patriot','Necromancer','Mecha Tyrant','Cyborg']){const o=duel(c,'Guardian'),{a,b}=o;o.put(130);a.ai=1;let used=0,fin=0;o.tick(30*25,()=>{b.hp=b.s.maxHp;a.hp=a.s.maxHp;if(a.abilT>0)used=1;if(!used)a.abilT=0});if(!used)bad.push(c)}ok(!bad.length,'warzone: AI players use all five abilities'+(bad.length?' (not '+bad.join(', ')+')':''))}
 /* the small red "Hit!" of Warzone */
 {const o=duel('Detective','Guardian'),{a,b,g}=o;o.put(150);g.fx=[];const blow=d=>{T.pvpAs(a,()=>{g.p=a;T.hitEnemy(o.E,d,0,0)});T.enter(o.r)},L=()=>g.fx.filter(f=>f.k==='hitsay');blow(60);ok(L().length===1&&L()[0].id===b.id&&L()[0].t===1,'warzone: "Hit!" shows at whoever was hit, for one second');o.ev.length=0;o.tick(1);ok(o.ev.some(v=>v[0]==='f'&&v[1].k==='hitsay'&&v[1].id===b.id),'warzone: every screen hears of it');T.hitSay(b);ok(L().length===1,'one at a time for each player');o.tick(32);ok(!L().length,'and it is gone after the second');b.inv=1;blow(60);ok(!L().length,'a blow that does nothing says nothing')
  /* blow after blow on the same one the word grows (Z-350) */b.inv=0;const W=[];g.t+=5;for(let i=0;i<15;i++){g.t+=.3;T.hitSay(b);W.push(L()[0].w)}ok(W.join('')==='001112222333334','Hit!, Crit!, Fabulous!, Superb! and Ultimate! follow one another ('+W.join('')+')');g.t+=.05;T.hitSay(b);g.t+=2;T.hitSay(b);ok(L()[0].w===0&&L().length===1,'after a pause it is Hit! again')}
 /* ---------- Step 3 (owner 2026-12-26): Exorcist, Plague Doctor, Ash Shaman, Cyber Priest and Soul Forger ---------- */
 const pal=(o,ch,dx,dy,hp=1)=>{const q=s.addPlayer(o.r,ch,null,'Pal');T.enter(o.r);o.g.p=o.p;q.x=o.p.x+dx;q.y=o.p.y+dy;q.hp=q.s.maxHp*hp;q.inv=0;const aim=o.aim;o.aim=(x,y)=>{q.input=Object.assign({},q.input,{ax:x,ay:y-22});return aim(x,y)};o.tick(1);q.hp=q.s.maxHp*hp;o.one=o.base();return q},
  part=q=>q.hp/q.s.maxHp,shotAt=(g,x,y,vx,vy,more)=>{const z=Object.assign({x,y:y-22,vx,vy,r:6,from:'e',life:3,dmg:50,small:true,fx:'orb',col:'255,0,0',a:0},more);g.shots.push(z);return z},
  FIVE=['Exorcist','Plague Doctor','Ash Shaman','Cyber Priest','Soul Forger'],
  /* a match of two against two: a and c, b and d */
  four=(ca,cb,cc='Detective',cd='Detective')=>{const r={};s.versusRoom(r,{mode:'tdm',size:2,stage:2,players:[{char:ca,name:'A',tm:1},{char:cb,name:'B',tm:2},{char:cc,name:'C',tm:1},{char:cd,name:'D',tm:2}],fac:['Villains','Heroes']});T.enter(r);const g=G(),P=g.players,o={r,g,a:P[0],b:P[1],c:P[2],d:P[3],ev:[],put(...xy){g.pvp.st='play';g.pvp.t=300;flat(g.arena.x,g.arena.y,18,14);P.forEach((q,i)=>{q.inv=0;q.hp=q.s.maxHp;q.ccRest=q.stunT=q.abilT=0;q.abil=q.abilCast=null;q.deadT=q.respawnT=0;q.x=g.arena.x+(xy[i]||[0,0])[0];q.y=g.arena.y+(xy[i]||[0,0])[1];q.input=Object.assign({},q.input,{x:0,y:0,l:false,ax:q.x+100,ay:q.y-22});const e=T.pvpFoe(q);e.kx=e.ky=0})},tick(k=1,f){for(let i=0;i<k;i++){s.step(r,DT);for(const v of r.ev)o.ev.push(v.e);r.ev.length=0;T.enter(r);if(f)f(i)}}};o.tick(3);return o};
 ok(FIVE.map(c=>K[c].wait).join()==='60,90,90,90,60'&&FIVE.every(c=>(T.ABILITIES[c].cd||60)===K[c].wait),'kits, step 3: the Plague Doctor, the Ash Shaman and the Cyber Priest wait 90 seconds, the other two 60');
 ok(Object.keys(T.ABILITIES).filter(c=>T.ABILITIES[c].fx==='aegis').join()==='Guardian'&&!T.ABILITIES['Soul Forger'].use,'kits: the shield and the taunt belong to the Guardian alone');
 for(const c of FIVE){const o=field(c);ok(T.sigHit(o.p,o.p.weapon)===T.plus(K[c].hit)&&[1,2,3].every(t=>T.tierMul(o.p,t)===K[c].held[t-1]),c+': an ordinary attack hits +'+K[c].hit+', and the held one +'+K[c].held.join(', +'))}

 /* ---- Exorcist ---- */
 {const o=field('Exorcist'),{p,g}=o,q=pal(o,'Detective',150,0,.5),far=pal(o,'Detective',0,260,.5),e=o.foe(40,0);p.face=0;p.hp=p.s.maxHp*.5;p.cd.slash=0;T.doAttack();ok(near(o.n(e),1.5)&&Math.abs(part(q)-.52)<.001&&Math.abs(part(far)-.5)<.001&&part(p)>.519,'Exorcist: a swing that strikes gives friends near him, and himself, 2% life');const h=part(q);p.cd.slash=0;T.doAttack();ok(part(q)===h,'once a second at most');o.tick(35);const h1=part(q);p.cd.slash=0;p.face=Math.PI;T.doAttack();ok(part(q)===h1,'a miss gives nothing');
  const got=t=>{const o=field('Exorcist'),q=pal(o,'Detective',60,40,.5),a=o.foe(110,0),b=o.foe(0,190),c=o.foe(150,150);o.aim(o.p.x+300,o.p.y+22);o.hold(t);q.hp=q.s.maxHp*.5;o.g.p=o.p;for(const z of o.L){z.hp=1e7;z.x=[110,0,150][o.L.indexOf(z)]+o.p.x;z.y=[0,190,150][o.L.indexOf(z)]+o.p.y;z.kx=z.ky=0}o.g.fx=[];o.p.face=0;o.p.chg=0;T.HELD_X.Exorcist(o.p,t,T.tierMul(o.p,t));return{h:part(q)-.5,n:o.L.map(z=>o.n(z)),k:o.g.fx.map(f=>f.k).join()}},B=got(1),N=got(2),R=got(3);
  ok(near(B.n[0],2.4)&&B.n[1]===0&&near(B.h,.05,.01),'blue: a ring of smoke, +1, and 5% life ('+B.n[0].toFixed(1)+' ordinary hits)');ok(near(N.n[0],4.8)&&N.n[1]===0&&near(N.h,.1,.01),'green: +2, and 10%');ok(near(R.n[0],12)&&near(R.n[1],12)&&R.n[2]===0&&near(R.h,.15,.01)&&/goldbell/.test(R.k),'red: a golden bell, +5 as far as it rings and nothing beyond, and 15% ('+R.n[0].toFixed(1)+')')}
 {const o=field('Exorcist'),{p,g}=o,q=pal(o,'Detective',40,30),e=o.foe(90,0),v=o.foe(0,-100,true),w=o.foe(300,0);for(const z of o.L)z.sp=.01;q.stunT=3;q.toxin=4;q.slowT=3;p.webT=2;o.act('ability');ok(p.abil&&p.abil.fx==='holy'&&near(p.abilT,60*T.cdMulOf(p),.02)&&!(q.stunT>0||q.toxin>0||q.slowT>0||p.webT>0),'Holy Circle: friends inside lose poison, webs and stuns at once, and the wait starts');
  const c={x:p.abil.x,y:p.abil.y},D=z=>Math.hypot(z.x-c.x,z.y-c.y);o.tick(20);ok(D(e)>=160&&D(v)>=160&&Math.abs(D(w)-300)<3,'enemies inside are pushed out ('+Math.round(D(e))+' and '+Math.round(D(v))+' units), those outside stay');
  e.sp=300;e.aware=true;let least=1e9;o.tick(40,()=>{least=Math.min(least,D(e))});ok(least>150,'and nobody comes in ('+Math.round(least)+')');e.sp=.01;
  g.shots=[];const h=p.hp;p.inv=q.inv=0;shotAt(g,p.x+230,p.y,-400,0);shotAt(g,q.x+10,q.y+260,0,-2600);shotAt(g,p.x-200,p.y,500,0,{lob:1,zt:0,blast:90,breaks:1,small:false});o.tick(12);ok(!g.shots.length&&p.hp===h&&part(q)===1,'no shot comes in, neither a fast one nor one that bursts');
  e.x=c.x-330;e.y=c.y;/* out of the way */p.x+=20;w.x=p.x+230;w.y=p.y;w.hp=1e7;g.p=p;p.face=0;q.face=0;let out=0;for(let i=0;i<5&&!o.n(w);i++){/* whoever he shoots at may dodge one */g.p=q;q.x=c.x;q.y=c.y;q.cd.slash=0;T.doAttack();g.p=p;out=out||g.shots.length;o.tick(20)}ok(out>0,'a friend shoots');ok(o.n(w)>0,'and the shot goes out');
  p.x=c.x+300;o.tick(2);ok(p.abil&&p.abil.x===c.x,'he may leave, and the circle stays where it is');o.act('ability');ok(p.abil&&!p.abilCast,'a second C does not end it');let t=0;while(p.abil&&t++<200)o.tick(1);e.x=c.x;e.y=c.y;o.tick(5);ok(!p.abil&&D(e)<20,'when the time is over anybody may stand there')}
 {const o=field('Exorcist');o.act('ability');o.tick(174);ok(!!o.p.abil,'it stands 6 seconds');o.tick(8);ok(!o.p.abil,'and not longer');const q=field('Exorcist'),e=q.foe(90,0);e.sp=.01;q.act('ability');q.g.p=q.p;T.playerDown(q.p);q.tick(1);const x=e.x;q.tick(10);ok(!q.p.abil&&Math.abs(e.x-x)<3,'he falls: the circle is gone');const w=field('Exorcist');w.act('ability');T.enterStage(2);ok(!w.p.abil,'so it is with the next stage')}
 {const o=bossIn('Exorcist',60),{p,b,g}=o;b.sp=0;o.act('ability');const x=b.x;o.tick(10);ok(Math.abs(b.x-x)<8&&Math.hypot(b.x-p.abil.x,b.y-p.abil.y)<160,'a boss walks in and is not pushed');const lose=()=>{p.inv=0;p.hp=p.s.maxHp;g.p=p;T.hurtPlayer(80);const l=p.s.maxHp-p.hp;p.hp=p.s.maxHp;return l},inn=lose();p.abil=null;const out=lose();ok(near(inn,out*.5,.02),'its blows do half the harm in there ('+inn.toFixed(0)+' for '+out.toFixed(0)+')')}
 {const o=four('Exorcist','Guardian','Detective','Ranger'),{a,b,c,d,g}=o;o.put([0,0],[90,0],[40,40],[-400,0]);c.stunT=2;a.actions.push({n:'ability'});o.tick(2);ok(!(c.stunT>0)&&a.abil.t<=4,'warzone: a friend is free of a stun, and the circle stands 4 seconds');o.tick(20,()=>{b.inv=0});ok(Math.hypot(b.x-a.abil.x,b.y-a.abil.y)>150,'warzone: opponents are pushed out ('+Math.round(Math.hypot(b.x-a.abil.x,b.y-a.abil.y))+')');b.input.x=-1;let near_=1e9;o.tick(20,()=>{b.inv=0;if(a.abil)near_=Math.min(near_,Math.hypot(b.x-a.abil.x,b.y-a.abil.y))});b.input.x=0;ok(near_>140,'warzone: and cannot walk in ('+Math.round(near_)+')');
  o.put([0,0],[600,300],[40,40],[-260,0]);d.input=Object.assign({},d.input,{ax:a.x,ay:a.y-22,l:true});a.actions.push({n:'ability'});const h=a.hp;let n=0;o.tick(80,()=>{a.inv=0;n=Math.max(n,g.shots.length)});ok(n>0&&a.hp===h&&part(c)===1,'warzone: an opponent\'s arrows stop at its edge');d.input.l=false;d.hp=d.s.maxHp;d.inv=0;c.input=Object.assign({},c.input,{ax:d.x,ay:d.y-22,l:true});o.tick(1);o.tick(25,()=>{d.inv=0});ok(d.hp<d.s.maxHp,'warzone: his friend shoots out of it')}

 /* ---- Plague Doctor ---- */
 {const o=field('Plague Doctor'),{p,g}=o,e=o.foe(40,0);p.face=0;p.cd.slash=0;T.doAttack();const n=o.n(e);ok(near(n,1.5)&&e.psnT>1.9&&e.psnT<=2,'Plague Doctor: the needle poisons for 2 seconds');o.tick(75);ok(!(e.psnT>0)&&o.n(e)>n+.2&&o.n(e)<n+.65,'the poison takes some more ('+(o.n(e)-n).toFixed(2)+' of an ordinary hit)');
  const got=(t,first)=>{const o=field('Plague Doctor'),q=pal(o,'Detective',120,0,first?.5:1),e=o.foe(220,0);o.aim(e.x,e.y);o.hold(t);q.hp=q.s.maxHp*(first?.5:1);const h=part(q);o.tick(30);return{h:part(q)-h,n:o.n(e),left:o.g.shots.length}},B=got(1,1),N=got(2,1),b=got(1),n2=got(2),R=got(3);
  ok(near(B.h,.05,.15)&&B.n===0&&near(N.h,.1,.1)&&N.n===0,'blue and green: the syringe gives the first hurt friend in its way 5% and 10% life');ok(near(b.n,2.4,.2)&&near(n2.n,7.2,.2),'one with full life lets it pass, and the enemy behind gets +1 or +3 ('+b.n.toFixed(1)+', '+n2.n.toFixed(1)+')');ok(near(R.n,15,.16)/* red counts a quarter more for who fights within reach (GOLD.redMelee) */&&!R.left,'red: the green flask breaks on whom it meets, +5 ('+R.n.toFixed(1)+')');
  const w=field('Plague Doctor'),q=pal(w,'Detective',200,40,.5),e2=w.foe(200,-60);w.aim(w.p.x+200,w.p.y+22);w.p.hp=w.p.s.maxHp*.5;w.hold(3);q.hp=q.s.maxHp*.5;w.tick(30);ok(near(part(q),.65,.02)&&near(w.n(e2),15,.16),'and breaks where he aims too: 15% life for friends near it, +5 for enemies')}
 {const o=field('Plague Doctor'),{p,g}=o,a=pal(o,'Detective',100,0,.3),b=pal(o,'Guardian',-300,0,.9),far=pal(o,'Ranger',600,0,.3),ok_=pal(o,'Sage',0,100,1);p.hp=p.s.maxHp*.5;const e=o.foe(200,30),back=o.foe(-200,0),out=o.foe(400,0);a.x=p.x;a.y=p.y+60;o.act('ability');ok(near(part(a),.7,.01)&&part(b)===1&&near(part(p),.9,.01)&&near(part(far),.3,.01),'Bad Blood: friends within 10.5 metres and himself get 40% life back');ok(p.abil&&p.abil.n===3&&near(p.abilT,90*T.cdMulOf(p),.02),'it counts those who were hurt (3), and the wait is 90 seconds');
  o.aim(e.x,e.y);o.act('ability');ok(!!p.abilCast,'C again sprays');o.tick(45);ok(near(o.n(e),9)&&o.n(back)===0&&o.n(out)===0&&!p.abil,'all enemies ahead within 8 metres get +3 for each of them ('+o.n(e).toFixed(1)+' ordinary hits)');
  const q=field('Plague Doctor');for(let i=0;i<5;i++)pal(q,'Detective',30*i-60,80,.5);const z=q.foe(150,0);q.act('ability');q.act('ability');q.tick(45);ok(near(q.n(z),10),'+10 at most ('+q.n(z).toFixed(1)+')');const w=field('Plague Doctor');w.act('ability');ok(!w.p.abil&&!(w.p.abilT>0),'with nobody hurt nothing is spent');w.p.hp=w.p.s.maxHp*.5;w.act('ability');w.tick(236);ok(!!w.p.abil,'he has 8 seconds to spray');w.tick(8);ok(!w.p.abil,'then the blood is gone')}
 {const o=bossIn('Plague Doctor',140),{p,b}=o;p.hp=p.s.maxHp*.4;p.inv=1;p.actions.push({n:'ability'});o.tick(1);if(!p.abil)p.abil={fx:'blood',t:8,armed:0,x:p.x,y:p.y,n:1};b.hp=b.maxHp;o.act('ability');o.tick(45);ok(b.hp<b.maxHp,'a boss gets the spray too')}
 {const o=four('Plague Doctor','Guardian'),{a,b,c}=o;o.put([0,0],[150,0],[-100,0],[500,300]);c.hp=c.s.maxHp*.3;b.hp=b.s.maxHp*.99;a.hp=a.s.maxHp*.5;const hb=b.hp;a.actions.push({n:'ability'});o.tick(1);ok(near(part(c),.7,.02)&&b.hp===hb&&a.abil.n===2,'warzone: only his own side is healed');a.input=Object.assign({},a.input,{ax:b.x,ay:b.y-22});a.actions.push({n:'ability'});o.tick(45,()=>{b.inv=0});const l=(hb-b.hp)/b.s.maxHp;ok(l>.05&&l<=T.VERSUS.hit+.011,'warzone: the spray takes no more than one blow may ('+Math.round(l*100)+'%)')}

 /* ---- Ash Shaman ---- */
 {const o=field('Ash Shaman'),{p}=o,e=o.foe(40,0);p.face=0;p.cd.slash=0;T.doAttack();const n=o.n(e);ok(near(n,1.5)&&e.blazeT>1.9&&e.blazeT<=2,'Ash Shaman: the staff burns for 2 seconds');o.tick(75);ok(!(e.blazeT>0)&&o.n(e)>n+.3&&o.n(e)<n+.8,'the fire takes some more ('+(o.n(e)-n).toFixed(2)+' of an ordinary hit)');
  const got=(t,d)=>{const o=field('Ash Shaman'),e=o.foe(d,0),f=o.foe(-100,0),q=pal(o,'Detective',0,90,.5);o.aim(e.x,e.y);o.hold(t);q.hp=q.s.maxHp*.5;for(const z of o.L){z.hp=1e7;z.slowT=0}o.g.shots=[];o.g.p=o.p;o.p.face=0;T.HELD_X['Ash Shaman'](o.p,t,T.tierMul(o.p,t));const sl=e.slowT,h=part(q);if(t===1)o.tick(25);return{n:o.n(e),b:o.n(f),sl,h:h-.5}},B=got(1,220),N=got(2,150),R=got(3,120);
  ok(near(B.n,4.8,.2)&&B.b===0,'blue: a hot ember, +2 ('+B.n.toFixed(1)+')');ok(near(N.n,7.2)&&N.b===0&&N.sl===2,'green: a cloud of ash ahead, +3, slows for 2 seconds');ok(near(R.n,12)&&near(R.b,12)&&near(R.h,.1,.02),'red: a circle of fire all round, +5, and 10% life for friends in it ('+R.n.toFixed(1)+')')}
 {const o=field('Ash Shaman'),{p,g}=o,q=pal(o,'Detective',120,0),far=pal(o,'Detective',600,0);const e=o.foe(180,60);e.sp=.01;o.act('ability');ok(p.kl&&p.kl.m.length===2&&p.kl.m.includes(q.id)&&!p.kl.m.includes(far.id)&&near(p.abilT,90*T.cdMulOf(p),.02),'Rise from the Ash: friends within 10 metres are marked, he too');
  const fall=z=>{g.p=z;z.inv=0;T.hurtPlayer(1e6);g.p=p};fall(q);ok(!(q.deadT>0)&&q.ashT>0&&!p.kl.m.includes(q.id),'a marked friend who falls turns to ash instead');const h=q.hp;fall(q);const x0=q.x;q.input.x=1;o.tick(20);ok(q.ashT>0&&q.hp<h+1&&Math.abs(q.x-x0)<1,'the ash cannot be hurt and does not move');q.input.x=0;o.tick(22);ok(!(q.ashT>0)&&!(q.stunT>0)&&near(part(q),.5,.03)&&near(o.n(e),6)&&!(q.deadT>0),'then the friend stands up with 50% life in a burst of fire, +6 ('+o.n(e).toFixed(1)+' ordinary hits)');
  q.inv=0;fall(q);ok(q.deadT>0,'once for each friend');fall(p);ok(p.ashT>0&&p.abil&&!(p.deadT>0),'he rises himself');o.tick(45);ok(near(part(p),.5,.05)&&!(p.ashT>0)&&p.abil,'and his marks stay');far.inv=0;fall(far);ok(far.deadT>0,'who was not marked falls')}
 {const o=field('Ash Shaman'),{p,g}=o,q=pal(o,'Detective',120,0);o.act('ability');o.tick(354);ok(!!p.abil,'the marks last 12 seconds');o.tick(8);g.p=q;q.inv=0;T.hurtPlayer(1e6);ok(!p.abil&&q.deadT>0,'and not longer');const w=field('Ash Shaman'),z=pal(w,'Detective',120,0);w.act('ability');T.enterStage(2);G().p=z;z.inv=0;ok(!w.p.kl&&!w.p.abil,'a new stage clears them');const y=field('Ash Shaman'),v=pal(y,'Detective',100,0);y.act('ability');G().p=v;v.inv=0;T.hurtPlayer(1e6);T.enterStage(2);ok(!(v.ashT>0),'and nobody stays ash')}
 {const o=four('Ash Shaman','Guardian'),{a,b,c,g}=o;o.put([0,0],[-60,60],[-100,0],[500,300]);a.actions.push({n:'ability'});o.tick(1);const sc=JSON.stringify(g.pvp.sc||g.pvp.pts||0),hit=q=>{T.pvpAs(b,()=>{g.p=b;const E=T.pvpFoe(q);for(let i=0;i<40&&!(q.ashT>0)&&!(q.deadT>0||q.respawnT>0);i++){q.inv=0;q.hp=1;T.hitEnemy(E,500,0,0)}});T.enter(o.r)};hit(c);ok(c.ashT>0&&!(c.deadT>0||c.respawnT>0)&&JSON.stringify(g.pvp.sc||g.pvp.pts||0)===sc,'warzone: a marked friend turns to ash, and it is no knockout');b.hp=b.s.maxHp;o.tick(45,()=>{b.inv=0});ok(near(part(c),.25,.05)&&b.hp<b.s.maxHp,'warzone: and stands up with 25%, in fire');c.inv=0;hit(c);ok(c.deadT>0||c.respawnT>0,'warzone: once')}

 /* ---- Cyber Priest ---- */
 {const o=field('Cyber Priest'),{p,g}=o,e=o.foe(260,0);p.face=0;p.cd.slash=0;T.doAttack();ok(g.shots.length===1&&g.shots[0].fx==='page'&&T.rangedArm(p),'Cyber Priest: he throws a page of light');o.tick(25);ok(near(o.n(e),1.5)&&!g.shots.length,'which hits from afar ('+o.n(e).toFixed(2)+')');ok(T.povReach(p)!==T.povReach(field('Plague Doctor').p),'in third person he aims as those who fight from afar do');
  const got=t=>{const o=field('Cyber Priest'),a=pal(o,'Detective',-100,0,.5),b=pal(o,'Detective',-200,0,.5),e=o.foe(220,0),f=o.foe(280,60);o.aim(e.x,e.y+22);o.hold(t);a.hp=a.s.maxHp*.5;b.hp=b.s.maxHp*.5;o.p.hp=o.p.s.maxHp*.5;for(const z of o.L)z.hp=1e7;o.g.shots=[];o.g.p=o.p;o.p.face=0;T.HELD_X['Cyber Priest'](o.p,t,T.tierMul(o.p,t));const r=[part(a),part(b),part(o.p)].map(x=>Math.round(x*100-50));o.tick(25);return{r:r.join(),n:o.n(e),f:o.n(f)}},B=got(1),N=got(2),R=got(3);
  ok(B.r==='5,0,0'&&near(B.n,2.4),'blue: +1, and 5% life for the friend nearest to him');ok(N.r==='10,0,0'&&near(N.n,7.2),'green: +3, and 10%');ok(/^10,10,1[0-5]$/.test(R.r)&&near(R.n,12)&&near(R.f,12),'red: a cross of light from above, +5, and 10% for all friends near ('+R.n.toFixed(1)+')')}
 {const o=field('Cyber Priest'),{p,g}=o,a=pal(o,'Detective',90,0,.8),b=pal(o,'Guardian',560,0,.4),c=pal(o,'Ranger',0,120,.9),at=[p,a,b].map(q=>[q.x,q.y]);p.hp=p.s.maxHp*.7;o.act('ability');ok(p.kl&&p.kl.s.length===4&&near(p.abilT,90*T.cdMulOf(p),.02),'Save Point: the whole party is saved, however far away');
  a.x+=400;a.hp=a.s.maxHp*.1;a.stunT=5;a.toxin=5;b.x-=300;b.hp=b.s.maxHp*.9;p.y+=200;p.hp=p.s.maxHp*.2;g.p=c;c.inv=0;c.windDown=1;T.hurtPlayer(1e6);g.p=p;const cx=c.x;c.x+=200;ok(c.deadT>0&&p.kl.s.length===3,'who falls is not in it any more');o.act('ability');o.tick(45);ok([p,a,b].every((q,i)=>Math.hypot(q.x-at[i][0],q.y-at[i][1])<6)&&!p.abil,'C again: everybody is back where they stood');ok(near(part(a),.8,.02)&&near(part(p),.7,.03)&&near(part(b),.9,.02)&&!(a.stunT>0||a.toxin>0),'with the life they had, or more if they have more, and free of poison and stuns');ok(c.deadT>0&&c.x===cx+200,'a fallen friend stays down')}
 {const o=field('Cyber Priest'),{p,g}=o,W=g.w,cx=p.x/40|0,cy=p.y/40|0,a=pal(o,'Detective',200,0);a.x=(cx+5.5)*40;a.y=(cy+.5)*40;o.act('ability');const sx=a.x,sy=a.y;a.x=p.x;W.map[cy*T.MW+cx+5]=1;o.act('ability');o.tick(45);ok(!T.blocked(a.x,a.y,a.r)&&Math.hypot(a.x-sx,a.y-sy)<120,'a place that is blocked by now: the nearest free one ('+Math.round(Math.hypot(a.x-sx,a.y-sy))+' units away)');W.map[cy*T.MW+cx+5]=0;
  const q=field('Cyber Priest');q.act('ability');q.tick(294);ok(!!q.p.abil,'he has 10 seconds to load it');q.tick(8);ok(!q.p.abil&&!q.p.kl,'then it is gone');const w=field('Cyber Priest'),z=pal(w,'Detective',90,0);w.act('ability');const x=z.x;z.x+=300;w.g.p=w.p;T.playerDown(w.p);w.tick(30);ok(!w.p.abil&&!w.p.kl&&Math.abs(z.x-x-300)<2,'he falls: nobody is moved');const y=field('Cyber Priest');y.act('ability');T.enterStage(2);ok(!y.p.kl&&!y.p.abil,'a new stage forgets it')}
 {const o=bossIn('Cyber Priest',120),{p,g,b}=o,A=g.arena;b.sp=0;const a=pal(o,'Detective',0,60,1),out=pal(o,'Detective',0,0,1);out.x=A.x+A.r+260;out.y=A.y;flat(out.x,out.y,4,4);out.inv=1e9;a.inv=1e9;p.inv=1e9;p.actions.push({n:'ability'});o.tick(1);ok(p.kl&&p.kl.s.length===3,'saved in the middle of a boss fight');const ax=a.x;a.x+=90;out.x=A.x+60;out.y=A.y+60;out.hp=out.s.maxHp*.2;const ox=out.x;p.actions.push({n:'ability'});o.tick(45);ok(Math.abs(a.x-ax)<8&&Math.hypot(out.x-A.x,out.y-A.y)<200&&part(out)>.95,'nobody is moved into or out of the fight: only the life comes back')}
 {const o=four('Cyber Priest','Guardian'),{a,b,c}=o;o.put([0,0],[60,0],[-100,0],[500,300]);const x=c.x,bx=()=>b.x;a.actions.push({n:'ability'});o.tick(1);ok(a.kl.s.length===2,'warzone: he saves his own side only');c.x+=150;c.hp=c.s.maxHp*.2;T.pvpFoe(c).psnT=5;T.pvpFoe(c).psnD=1;a.actions.push({n:'ability'});o.tick(40);ok(Math.abs(c.x-x)<8&&part(c)>.95&&!(T.pvpFoe(c).psnT>0),'warzone: and brings it back, life, place and all')}

 /* ---- Soul Forger ---- */
 {const o=field('Soul Forger'),{p,g}=o,q=pal(o,'Detective',300,0),e=o.foe(-80,0);o.act('ability');ok(p.abil&&p.abil.fx==='forge'&&!(p.tankPool>0)&&p.abilT>58,'Reforge: the anvil stands, and there is no shield any more');o.tick(2);const A={x:p.abil.x,y:p.abil.y};ok(Math.hypot(A.x-p.x,A.y-p.y)<60&&T.forged(p)&&!T.forged(q),'he stands by it and has a glowing weapon');g.p=q;const one=T.basicHit(q);g.p=p;ok(near(T.basicHit(p),o.one*2,.01),'which hits +2');
  q.x=A.x+40;q.y=A.y;o.tick(1);g.p=q;const two=T.basicHit(q);ok(T.forged(q)&&near(two,one*2,.01),'a friend who touches it gets one too');q.x=e.x+60;q.y=e.y;T.hitEnemy(e,two,0,0);ok(e.blazeT>1.9&&e.blazeT<=2,'and their hits burn for 2 seconds');g.p=p;q.x=A.x+500;o.tick(30);ok(T.forged(q),'it stays with them when they go');let t=0;while(p.abil&&t++<400)o.tick(1);ok(!T.forged(q)&&!T.forged(p)&&near((g.p=q,T.basicHit(q)),one,.01),'until the 10 seconds are over')}
 {const o=field('Soul Forger'),{p,g}=o,q=pal(o,'Detective',40,20);o.act('ability');o.tick(294);ok(!!p.abil&&T.forged(q),'it stands 10 seconds');o.tick(8);ok(!p.abil&&!T.forged(q),'and not longer');const w=field('Soul Forger'),z=pal(w,'Detective',40,20);w.act('ability');w.tick(2);ok(T.forged(z),'forged');w.g.p=w.p;T.playerDown(w.p);w.tick(1);ok(!T.forged(z)&&!w.p.abil,'he falls: the anvil and the glow are gone');const y=field('Soul Forger'),v=pal(y,'Detective',40,20);y.act('ability');y.tick(2);y.g.p=v;T.playerDown(v);ok(!T.forged(v)&&T.forged(y.p),'who falls loses the glow');T.enterStage(2);ok(!T.forged(y.p),'a new stage ends it')}
 {const o=four('Soul Forger','Guardian'),{a,b,c}=o;o.put([0,0],[60,50],[60,-40],[500,300]);a.face=0;a.actions.push({n:'ability'});o.tick(1);c.x=a.abil.x+30;c.y=a.abil.y-20;b.x=a.abil.x+20;b.y=a.abil.y+30;o.tick(2);ok(T.forged(c)&&T.forged(a)&&!T.forged(b),'warzone: only his own side can touch it')}

 /* ---- all five ---- */
 {const o=field('Exorcist'),{p,g}=o,q=pal(o,'Detective',60,0),{snapshot,newClient}=require('./sync'),see=ch=>{const o=field(ch),q=pal(o,'Detective',60,0,.5);o.act('ability');o.tick(2);T.enter(o.r);const z=snapshot(o.r,q,newClient(),1).p[0].find(z=>z.id===o.p.id);return{abil:JSON.parse(z.abil),kl:z.kl?JSON.parse(z.kl):null}};const H=see('Exorcist'),B=see('Plague Doctor'),A=see('Ash Shaman'),C=see('Cyber Priest'),F=see('Soul Forger');ok(H.abil.fx==='holy'&&H.abil.x>0&&B.abil.n===1&&A.kl.m.length===2&&C.kl.s.length===2&&F.kl.m.length===2,'online: the others see the circle, the black syringe, the marks, the saved places and the anvil')}
 {const bad=[];for(const c of FIVE){const o=four(c,'Guardian'),{a,b,c:m,d}=o;o.put([0,0],[130,0],[-60,40],[200,80]);a.ai=1;let used=0,again=0,k=0;for(let i=0;i<50&&!(used&&(again||!T.ABILITIES[c].use));i++)o.tick(30,()=>{k++;for(const q of [b,d]){q.hp=q.s.maxHp;q.deadT=q.respawnT=0}m.hp=m.s.maxHp*(k%240<120?.9:.3);a.hp=a.s.maxHp*(k%240<120?.9:.45);if(a.abil&&T.ABILITIES[c].use&&!again)again=0;if(a.abilCast&&T.ABILITIES[c].use)again=1;if(a.abilT>0)used=1;if(!used)a.abilT=0});if(!used)bad.push(c);else if(T.ABILITIES[c].use&&!again)bad.push(c+' the second press')}ok(!bad.length,'warzone: AI players use all five, and the second press'+(bad.length?' (not '+bad.join(', ')+')':''))}
 {const o=duel('Exorcist','Soul Forger'),{a,b}=o;ok(T.pvpFoe(a)&&['Exorcist','Plague Doctor','Ash Shaman','Soul Forger'].every(c=>T.pvpNear(c))&&!T.pvpNear('Cyber Priest'),'warzone: who throws pages counts as one who strikes from afar')}
 /* ---------- Step 4 (owner 2026-12-31): Illusionist, Deep Siren, Toxin Alchemist, Puppeteer and Mad Scientist ---------- */
 const FOUR=['Illusionist','Deep Siren','Toxin Alchemist','Puppeteer','Mad Scientist'];
 ok(FOUR.every(c=>K[c].wait===60&&!T.ABILITIES[c].cd)&&FOUR.map(c=>T.ABILITIES[c].fx).join()==='rabbit,lull,gas,string,battery','kits, step 4: all five wait 60 seconds');
 for(const c of FOUR){const o=field(c);ok(T.sigHit(o.p,o.p.weapon)===T.plus(K[c].hit)&&[1,2,3].every(t=>T.tierMul(o.p,t)===K[c].held[t-1]),c+': an ordinary attack hits +'+K[c].hit+', and the held one +'+K[c].held.join(', +'))}
 /* the held attack t of c at foes who stand at L: what each lost, in ordinary hits */
 const heldAt=(c,t,L,far=300,k=60)=>{const o=field(c),F=L.map(q=>o.foe(...q));for(const e of F){e.sp=.01;e.stunT=99}o.p.face=0;o.aim(o.p.x+far,o.p.y+22);o.tick(1);for(const e of F){e.hp=1e7;e.kx=e.ky=0}o.g.fx=[];o.g.p=o.p;o.p.face=0;T.HELD_X[c](o.p,t,T.tierMul(o.p,t),1);T.tagOwned(o.p);const S=o.g.shots.slice(),fx=o.g.fx.map(f=>f.k).join();o.tick(k);return{n:F.map(e=>o.n(e)),S,fx,F,o}};

 /* ---- Illusionist ---- */
 {const o=field('Illusionist'),{p,g}=o,e=o.foe(60,0);p.face=0;let t=0;for(let i=0;i<5&&!o.n(e);i++){g.p=p;p.face=0;p.cd.slash=0;p.mana=99;T.doAttack();o.tick(12,()=>{t=Math.max(t,e.slowT||0)})}ok(o.n(e)>0&&t>.6&&t<=K.Illusionist.slow,'Illusionist: a card slows a little ('+t.toFixed(2)+' s)');
  const B=heldAt('Illusionist',1,[[90,0]]),N=heldAt('Illusionist',2,[[90,0]]),R=heldAt('Illusionist',3,[[200,0],[200,110],[-100,0],[340,0]]);ok(B.S.length===3&&near(B.n[0],2.4*2,.2),'blue: three cards, +2 ('+B.n[0].toFixed(1)+' ordinary hits)');ok(N.S.length===5&&near(N.n[0],2.4*4,.2)&&N.S.every(z=>z.slowS===2),'green: five, +4, and slow for 2 seconds ('+N.n[0].toFixed(1)+')');ok(near(R.n[0],2.4*6,.2)&&near(R.n[1],2.4*6,.2)&&R.n[2]===0&&R.n[3]===0&&/cardstorm/.test(R.fx),'red: the whole pack hits all ahead, +6 ('+R.n[0].toFixed(1)+')')}
 {const o=field('Illusionist'),{p,g}=o,e=o.foe(150,0),v=o.foe(200,120,true),side=o.foe(60,200),back=o.foe(-90,0),far=o.foe(420,0);for(const z of o.L){z.sp=60;z.aware=true}p.face=0;o.aim(p.x+300,p.y+22);o.act('ability');ok(p.abil&&p.abil.fx==='rabbit'&&p.abilT>55&&e.bunT>3.9&&v.bunT>3.9&&!(side.bunT>0||back.bunT>0||far.bunT>0),'Rabbit Trick: one press, and all in a quarter circle ahead are rabbits; the wait starts');
  const one=o.base();g.p=p;e.hp=1e7;T.hitEnemy(e,one,0,0);ok(near(o.n(e),2,.2),'a rabbit takes +2 damage ('+o.n(e).toFixed(1)+' ordinary hits for one)');e.dmg=v.dmg=50;for(const z of [side,back,far])z.dead=true;const h=p.hp=p.s.maxHp;let far_=0;const x0=e.x;e.x=p.x+20;v.x=p.x+24;v.y=p.y;o.tick(100,()=>{p.inv=0;far_=Math.max(far_,Math.abs(e.x-p.x-20))});ok(p.hp>=h-.01&&far_>8,'rabbits hop and do not attack');o.tick(24);ok(!(e.bunT>0)&&!(v.bunT>0),'after 4 seconds they are themselves')}
 {const o=field('Illusionist'),e=o.foe(120,0);o.p.face=0;o.act('ability');ok(e.bunT>0,'a rabbit');o.g.p=o.p;T.playerDown(o.p);ok(!(e.bunT>0)&&!o.p.abil,'she falls: nobody is a rabbit any more')}
 {const o=bossIn('Illusionist',140),{p,b,g}=o;p.face=0;o.act('ability');ok(b.earT>3.8&&!(b.bunT>0),'a boss only grows the ears');const lose=()=>{let l=0;const was=b.act;for(const k of ['x'])0;p.inv=0;p.hp=p.s.maxHp;g.p=p;T.earsOn(b.earT>0);T.hurtPlayer(80);T.earsOn(false);l=p.s.maxHp-p.hp;p.hp=p.s.maxHp;return l},w=lose();b.earT=0;ok(near(w,lose()*.7,.02),'and its blows do 30% less harm ('+w.toFixed(0)+')')}
 {const o=four('Illusionist','Detective','Guardian','Ranger'),{a,b,c,d}=o;o.put([0,0],[150,20],[100,-60],[-200,0]);a.face=0;a.input=Object.assign({},a.input,{ax:a.x+200,ay:a.y-22});a.actions.push({n:'ability'});o.tick(2);ok(b.stunT>1.8&&b.stunT<=2&&b.zz===1&&!(d.stunT>0)&&!(c.stunT>0),'warzone: an opponent ahead is a rabbit for 2 seconds, and no friend is ('+b.stunT.toFixed(2)+')');const x=b.x;b.input.l=true;o.tick(60);ok(!(b.stunT>0)&&!b.zz,'warzone: and then free')}

 /* ---- Deep Siren ---- */
 {const B=heldAt('Deep Siren',1,[[200,0],[260,0]]),N=heldAt('Deep Siren',2,[[120,0],[220,20],[-90,0]]),R=heldAt('Deep Siren',3,[[110,0],[-110,30],[230,0]]);ok(near(B.n[0],2.4*3,.2)&&B.n[1]===0&&B.S[0].fx==='waterbolt','Deep Siren: blue is a bolt of water, +3 ('+B.n[0].toFixed(1)+')');ok(near(N.n[0],2.4*5,.2)&&near(N.n[1],2.4*5,.2)&&N.n[2]===0&&N.S[0].kb===400,'green is a wave that goes through all of them and pushes, +5');ok(near(R.n[0],2.4*7,.16)&&near(R.n[1],2.4*7,.16)&&R.n[2]===0,'red is a whirlpool all round her, +7 ('+R.n[0].toFixed(1)+')')}
 {const o=field('Deep Siren'),{p,g}=o,e=o.foe(70,0),f=o.foe(0,290),far=o.foe(420,0);for(const z of o.L)z.sp=.01;o.act('ability');o.tick(6);ok(p.abil&&p.abil.fx==='lull'&&e.napT>4.8&&!(f.napT>0),'Lullaby: whoever is near falls asleep first');o.tick(30);ok(f.napT>4.5&&!(far.napT>0)&&!!p.abil,'the sound reaches the others within a second, and nobody beyond 8 metres');o.tick(30);ok(!p.abil,'she sings for 2 seconds');
  const one=o.base();e.hp=1e7;g.p=p;T.hitEnemy(e,one,0,0);ok(near(o.n(e),2,.2)&&!(e.napT>0),'the first hit does double damage and wakes it');e.hp=1e7;T.hitEnemy(e,one,0,0);ok(near(o.n(e),1,.2),'the second is an ordinary one');ok(f.napT>2,'the others sleep on');f.dmg=60;f.aware=true;f.x=p.x+16;f.y=p.y;const h=p.hp=p.s.maxHp;o.tick(Math.floor(f.napT*30)-2,()=>{p.inv=0;e.x=p.x+900});ok(p.hp===h,'who sleeps does nothing');o.tick(4);ok(!(f.napT>0),'after 5 seconds it wakes by itself')}
 {const o=field('Deep Siren'),e=o.foe(70,0),f=o.foe(280,0);e.sp=f.sp=.01;o.act('ability');o.tick(7);ok(e.napT>0,'one sleeps');o.g.p=o.p;T.playerDown(o.p);ok(!(e.napT>0),'she falls: they wake');o.tick(40);ok(!(f.napT>0)&&!o.p.abil,'and the song is over')}
 {const o=bossIn('Deep Siren',90),{p,b,g}=o;b.hp=b.maxHp=1e7;b.reactAt=1e9;o.act('ability');o.tick(3);ok(b.sleepyT>3.7&&b.sleepyX===1&&!(b.napT>0),'a boss only gets sleepy');const h0=b.hp;g.p=p;T.hitEnemy(b,1000,0,0);const one=h0-b.hp,h1=b.hp;T.hitEnemy(b,1000,0,0);ok(near(one,(h1-b.hp)*2,.25)&&b.sleepyT>0,'the next hit on it does double damage, the ones after it do not');let s0=0;const was=b.actT;b.act='walk';b.actT=9;b.punishCd=9/* or it may answer an open moment at once, which sets actT */;T.foeTurn(b,.1);ok(near(9-b.actT,.07,.02)||b.act!=='walk','it is 30% slower')}
 {const o=four('Deep Siren','Detective','Guardian','Ranger'),{a,b,c,d,g}=o;o.put([0,0],[100,20],[60,-60],[200,0]);a.actions.push({n:'ability'});o.tick(11);ok(b.stunT>1.7&&b.stunT<=2&&b.zz===2&&!(c.stunT>0),'warzone: an opponent sleeps for 2 seconds, a friend does not');b.inv=0;T.pvpAs(a,()=>T.hitEnemy(T.pvpFoe(b),20,0,0));ok(!(b.stunT>0)&&!b.zz&&b.hp<b.s.maxHp,'warzone: a hit wakes them')}

 /* ---- Toxin Alchemist ---- */
 {const o=field('Toxin Alchemist'),{p,g}=o,e=o.foe(200,0);e.sp=.01;let t=0;for(let i=0;i<6&&!(t>0);i++){g.p=p;p.face=0;p.cd.slash=0;p.mana=99;T.doAttack();o.tick(24,()=>{t=Math.max(t,e.psnT||0)})}ok(t>1.8&&t<=2,'Toxin Alchemist: a flask poisons for 2 seconds');
  const B=heldAt('Toxin Alchemist',1,[[200,0]],200),N=heldAt('Toxin Alchemist',2,[[200,0]],200),R=heldAt('Toxin Alchemist',3,[[200,0]],200,20);ok(B.S.length===2&&near(B.n[0],2.4*2,.15)&&!B.S[0].pool,'blue: two flasks, +2 ('+B.n[0].toFixed(1)+')');ok(N.S.length===3&&near(N.n[0],2.4*3,.15),'green: three, +3 ('+N.n[0].toFixed(1)+')');ok(R.S.length===6&&R.S.every(z=>z.pool&&z.pool.t===4)&&R.n[0]>2.4*5*.9,'red: six, +5, and poison pools for 4 seconds ('+R.n[0].toFixed(1)+')');const h=R.n[0];R.o.tick(130);const more=R.o.n(R.F[0])-h;ok(more>1&&more<2.4*5*.45&&!R.o.g.hazards.length,'the pools take some more ('+more.toFixed(1)+')')}
 {const o=field('Toxin Alchemist'),{p,g}=o,e=o.foe(150,0),f=o.foe(190,0),lone=o.foe(-190,0),out=o.foe(330,0);for(const z of o.L){z.sp=60;z.aware=true;z.dmg=30}lone.sp=out.sp=.01;lone.stunT=out.stunT=99;o.act('ability');const at={x:p.abil.x,y:p.abil.y};ok(p.abil.fx==='gas'&&p.abilT>55,'Laughing Gas: C opens it, and the wait starts');p.x-=300;p.y+=300;o.tick(106);ok(p.abil&&p.abil.x===at.x,'it stays where she opened it');ok(near(o.n(lone),1.5*4,.25)&&o.n(out)===0,'who is inside loses life each second, +1 ('+o.n(lone).toFixed(1)+' in 3.5 seconds)');ok(o.n(e)>o.n(lone)+.5&&o.n(f)>o.n(lone)+.5,'two next to each other hit each other as well ('+o.n(e).toFixed(1)+', '+o.n(f).toFixed(1)+')');
  const lose=()=>{p.inv=0;p.hp=p.s.maxHp;g.p=p;T.hurtPlayer(60);const l=p.s.maxHp-p.hp;p.hp=p.s.maxHp;return l},outside=lose();p.x=at.x;p.y=at.y;const inside=lose();ok(near(inside,outside*.7,.02),'friends inside take 30% less damage');let t=0;while(p.abil&&t++<300)o.tick(1);ok(t<76&&t>62,'it is gone after 6 seconds');const h=o.n(lone);o.tick(40);ok(o.n(lone)===h&&!(lone.gasT>0),'and does nothing more')}
 {const o=field('Toxin Alchemist'),e=o.foe(100,0);e.stunT=99;o.act('ability');o.tick(20);o.g.p=o.p;T.playerDown(o.p);const h=o.n(e);o.tick(40);ok(!o.p.abil&&o.n(e)===h,'she falls: the gas is gone')}
 {const o=bossIn('Toxin Alchemist',120);o.b.hp=o.b.maxHp=1e7;o.act('ability');o.tick(2);const b=o.b;ok(b.gasT>0,'a boss in the gas');b.act='walk';b.actT=9;b.punishCd=9/* or it may answer an open moment at once, which sets actT */;T.foeTurn(b,.1);ok(near(9-b.actT,.07,.02)||b.act!=='walk','is 30% slower')}
 {const o=four('Toxin Alchemist','Detective','Guardian','Ranger'),{a,b,c,d}=o;o.put([0,0],[100,20],[60,-60],[400,0]);const h=b.s.maxHp;a.actions.push({n:'ability'});o.tick(30,()=>{b.inv=0;b.ccRest=99});ok(b.gasT>0&&!(c.gasT>0)&&!(d.gasT>0)&&b.hp<h&&c.hp===c.s.maxHp,'warzone: an opponent inside loses life, a friend does not');b.cd.slash=1;o.tick(10,()=>{b.inv=0});ok(near(b.cd.slash,1-.7/3,.03),'warzone: and attacks 30% slower');b.x=a.abil.x+600;o.tick(12);ok(!(b.gasT>0),'warzone: outside it is over at once')}

 /* ---- Puppeteer ---- */
 {const B=heldAt('Puppeteer',1,[[220,0],[280,0]]),N=heldAt('Puppeteer',2,[[220,0]]),R=heldAt('Puppeteer',3,[[250,0],[250,120]],250);ok(B.S.length===1&&near(B.n[0],2.4*2,.2)&&B.n[1]===0,'Puppeteer: blue is one puppet that punches from afar, +2 ('+B.n[0].toFixed(1)+')');ok(N.S.length===2&&near(N.n[0],2.4*4,.2),'green is both, +4 ('+N.n[0].toFixed(1)+')');ok(near(R.n[0],2.4*6,.2)&&R.n[1]===0&&/strlift/.test(R.fx),'red lifts the one he aims at, +6 ('+R.n[0].toFixed(1)+')');const o=field('Puppeteer'),e=o.foe(200,0);e.sp=60;o.aim(e.x,e.y);o.g.p=o.p;T.HELD_X.Puppeteer(o.p,3,6);ok(e.airT>0&&e.stunT===1,'and stuns for a second')}
 {const o=field('Puppeteer'),{p,g}=o,L=[[90,0],[-90,0],[0,120],[0,-120],[150,60],[230,0],[500,0]].map(q=>o.foe(...q));for(const e of L){e.sp=.01;e.stunT=99}o.act('ability');ok(p.abil.fx==='string'&&L.filter(e=>e.str).length===5&&!L[5].str&&!L[6].str,'One String: the five nearest are tied, not a sixth');for(const e of L)e.hp=1e7;g.p=p;const one=o.base();T.hitEnemy(L[0],one*10,0,0);const a=o.n(L[0]);ok(near(a,10,.2)&&L.slice(1,5).every(e=>near(o.n(e),a*.6,.02))&&o.n(L[5])===0,'hurt one, and the others feel 60% of it ('+a.toFixed(1)+' and '+o.n(L[1]).toFixed(1)+')');
  for(const e of L)e.hp=1e7;const x=L[0].x;o.act('ability');o.tick(40);ok(!p.abil&&L.slice(0,5).every(e=>near(o.n(e),6,.2)&&!e.str)&&L[0].x<x-20,'C again: they crash together, +6 each ('+o.n(L[0]).toFixed(1)+')');for(const e of L)e.hp=1e7;g.p=p;T.hitEnemy(L[0],one*10,0,0);ok(o.n(L[1])===0,'and nobody is tied any more');const h=L[1];p.abilT=0;o.act('ability');h.hp=1;T.hitEnemy(L[0],1e4,0,0);ok(h.dead,'the string can kill')}
 {const o=field('Puppeteer'),e=o.foe(90,0),f=o.foe(-90,0);e.stunT=f.stunT=99;o.act('ability');o.tick(174);ok(!!o.p.abil&&e.str,'the string holds 6 seconds');o.tick(8);ok(!o.p.abil&&!e.str,'and not longer');const w=field('Puppeteer'),x=w.foe(90,0),y=w.foe(-90,0);w.act('ability');w.g.p=w.p;T.playerDown(w.p);ok(!x.str&&!y.str,'he falls: it is cut')}
 {const o=bossIn('Puppeteer',140),{p,b,g}=o,e=T.spawnMob(0,{x:p.x-90,y:p.y},false);e.hp=e.maxHp=1e7;e.stunT=99;o.L.push(e);b.sp=0;o.tick(1);o.act('ability');ok(b.str&&e.str,'a boss can be tied');const h=b.hp;g.p=p;T.hitEnemy(e,1000,0,0);ok(b.hp<h,'and feels the others');const x=b.x,y=b.y;o.act('ability');o.tick(45);ok(Math.hypot(b.x-x,b.y-y)<30&&!b.str,'but is not pulled')}
 {const o=four('Puppeteer','Detective','Guardian','Ranger'),{a,b,c,d}=o;o.put([0,0],[120,20],[60,-60],[-120,0]);a.actions.push({n:'ability'});o.tick(2);ok(a.kl&&a.kl.k.length===2&&a.kl.k.includes(b.id)&&a.kl.k.includes(d.id),'warzone: both opponents are tied');b.inv=d.inv=0;b.hp=b.s.maxHp;d.hp=d.s.maxHp;T.pvpAs(a,()=>T.hitEnemy(T.pvpFoe(b),60,0,0));const x=b.s.maxHp-b.hp,y=d.s.maxHp-d.hp;ok(x>0&&near(y,x*.6,.05),'warzone: and one feels 60% of what the other loses ('+x.toFixed(0)+', '+y.toFixed(0)+')');o.g.p=d;d.hp=0;T.pvpDown(d,a);T.enter(o.r);ok(a.kl.k.join()===String(b.id),'warzone: who falls is off the string')}

 /* ---- Mad Scientist ---- */
 {const o=field('Mad Scientist'),{p,g}=o,e=o.foe(150,0),f=o.foe(230,60),h=o.foe(330,60);for(const z of o.L)z.stunT=99;let k=0;while(!o.n(e)&&k++<6){g.p=p;p.face=0;p.cd.slash=0;T.doAttack();o.tick(18)}ok(o.n(e)>0&&near(o.n(f),o.n(e)*.6,.25)&&o.n(h)===0,'Mad Scientist: his shot jumps to one more ('+o.n(e).toFixed(1)+', '+o.n(f).toFixed(1)+')');
  g.enemies.length=0;o.L.length=0;p.input.l=true;let on=0;o.tick(75,()=>{p.input.l=(Math.floor(g.t*30)%2)===0;on=Math.max(on,p.streakOn||0)});p.input.l=false;ok(on===1,'after 2 seconds of shooting he fires faster');
  const B=heldAt('Mad Scientist',1,[[150,0],[230,60],[330,60],[430,60]]),N=heldAt('Mad Scientist',2,[[150,0],[230,60],[330,60],[430,60]]),R=heldAt('Mad Scientist',3,[[150,0],[260,10],[150,140]],300,85);ok(near(B.n[0],2.4*2,.2)&&B.n[1]>0&&B.n[2]>0&&B.n[3]===0,'blue jumps to two more ('+B.n.map(v=>v.toFixed(1)).join(', ')+')');ok(near(N.n[0],2.4*4,.2)&&N.n[3]>0,'green to three');ok(near(R.n[0],2.4*6,.2)&&near(R.n[1],2.4*6,.2)&&R.n[2]===0,'red is a ball that rolls through all of them, +6 ('+R.n[0].toFixed(1)+')')}
 {const o=field('Mad Scientist'),{p,g}=o,e=o.foe(200,0),f=o.foe(260,60),far=o.foe(200,300);for(const z of o.L){z.sp=.01;z.stunT=99}o.aim(e.x,e.y);o.act('ability');ok(p.abil&&p.abil.fx==='battery'&&!(p.abilT>0),'Living Battery: C marks the one he aims at');o.act('use');let k=0;while(!e.bat&&k++<40)o.tick(1);for(const z of o.L)z.hp=1e7;ok(e.bat===p.id&&p.abilT>58*T.cdMulOf(p),'the second press fills it with lightning');o.tick(150);const n5=o.n(f);ok(near(o.n(e),2.5*5,.14)&&near(n5,2.5*5,.14)&&o.n(far)===0,'+3 each second to it and all near it ('+n5.toFixed(1)+' ordinary hits in 5 seconds)');let t=150;for(const z of o.L)z.hp=1e7;while(e.bat&&t++<240)o.tick(1);ok(t>174&&t<190&&near(o.n(e),10.5,.16)&&near(o.n(f),10.5,.16)&&o.n(far)===0,'after 6 seconds it blows up, +8 on top of the last shock ('+o.n(f).toFixed(1)+')');const nf=o.n(f);o.tick(40);ok(o.n(f)===nf,'and that is all')}
 {const go=()=>{const o=field('Mad Scientist'),e=o.foe(200,0),f=o.foe(260,0);for(const z of o.L){z.sp=.01;z.stunT=99}o.aim(e.x,e.y);o.act('ability');o.act('use');let k=0;while(!e.bat&&k++<40)o.tick(1);o.tick(5);f.hp=1e7;return{o,e,f}};const A=go();A.o.g.p=A.o.p;A.e.hp=0;T.killEnemy(A.e);A.f.hp=1e7;A.o.tick(2);ok(near(A.o.n(A.f),8,.15),'if it falls before, it blows up there and then');const B=go();B.o.g.p=B.o.p;T.playerDown(B.o.p);B.f.hp=1e7;B.o.tick(200);ok(!B.e.bat&&B.o.n(B.f)===0,'he falls: the lightning is gone');const C=go();T.enterStage(2);const g=C.o.g;C.o.tick(3);ok(!T.BATTERY.has(C.o.p),'so it is with the next stage')}
 {const o=bossIn('Mad Scientist',200),{p,b}=o;o.aim(b.x,b.y);o.act('ability');o.act('use');let k=0;while(!b.bat&&k++<40)o.tick(1);const h=b.hp;o.tick(195);ok(k<40&&h-b.hp>o.base()*12,'it works on a boss in full')}
 {const o=four('Mad Scientist','Detective','Guardian','Ranger'),{a,b,c,d}=o;o.put([0,0],[220,0],[240,60],[260,-40]);a.input=Object.assign({},a.input,{ax:b.x,ay:b.y-22});a.actions.push({n:'ability'});o.tick(1);a.actions.push({n:'use'});let k=0;while(!b.bat&&!d.bat&&k++<40)o.tick(1);const u=b.bat?b:d,v=b.bat?d:b;ok(u.bat===a.id,'warzone: an opponent is the battery, and all see it');b.inv=d.inv=0;b.hp=b.s.maxHp;d.hp=d.s.maxHp;o.tick(40,()=>{b.inv=d.inv=0});ok(v.hp<v.s.maxHp&&u.hp<u.s.maxHp&&c.hp===c.s.maxHp,'warzone: the lightning hurts those near it, but no friend of his');s.versusLeave(o.r,a);T.enter(o.r);o.tick(5);ok(!u.bat,'warzone: he leaves, and it is over')}

 /* ---- all five ---- */
 {const Q=duel('Illusionist','Guardian');const {a,b}=Q;Q.put(150);a.input=Object.assign({},a.input,{ax:b.x,ay:b.y-22});a.face=0;b.perk='HexShield';T.perkStart(b,'HexShield');a.actions.push({n:'ability'});Q.tick(3);ok(!(b.stunT>0)&&!b.zz,'the Hex Shield keeps the rabbit away');T.perkEnd(b,'HexShield');Q.put(150);a.abilT=0;a.abil=null;b.ccRest=0;b.inv=0;b.stunT=0;a.face=0;a.actions.push({n:'ability'});Q.tick(2);ok(b.zz===1&&b.stunT>1,'without it he is one');T.perkStart(b,'SlipKey');Q.tick(34);ok(!(b.stunT>0)&&!b.zz,'and the Slip Key ends it')}
 {const {snapshot,newClient}=require('./sync'),o=field('Illusionist'),q=pal(o,'Detective',60,0),e=o.foe(140,0);o.p.face=0;o.act('ability');T.enter(o.r);const z=snapshot(o.r,q,newClient(),1),E=z.e[0].find(v=>v.id===e.id);ok(E.bunT>3&&E.bunBy===undefined,'online: the others see the rabbit');const w=field('Puppeteer'),v=pal(w,'Detective',60,0),f=w.foe(90,0);w.act('ability');T.enter(w.r);const y=snapshot(w.r,v,newClient(),1);ok(y.e[0].find(v=>v.id===f.id).str===w.p.id,'and the string')}
 {const bad=[];for(const c of FOUR){const o=four(c,'Guardian'),{a,b,c:m,d}=o;o.put([0,0],[130,0],[-60,40],[100,80]);a.ai=1;let used=0,again=0;for(let i=0;i<50&&!(used&&(again||c!=='Puppeteer'));i++)o.tick(30,()=>{for(const q of [a,b,m,d]){q.hp=q.s.maxHp;q.deadT=q.respawnT=0}if(a.abilCast)again=1;if(a.abilT>0)used=1;if(!used){a.abilT=0;b.x=a.x+120;b.y=a.y}});if(!used)bad.push(c);else if(c==='Puppeteer'&&!again)bad.push(c+' the second press')}ok(!bad.length,'warzone: AI players use all five of step 4'+(bad.length?' (not '+bad.join(', ')+')':''))}

 /* ---------- Step 5 (owner 2026-12-31): Gravity Mage, Gravity Weaver, Voidwalker, Ice Archmage and Demon Knight ---------- */
 const FIVE5=['Gravity Mage','Gravity Weaver','Voidwalker','Ice Archmage','Demon Knight'],D9=T.gateSpot;
 ok(FIVE5.every(c=>K[c].wait===60&&!T.ABILITIES[c].cd)&&FIVE5.map(c=>T.ABILITIES[c].fx).join()==='zero,clash,doors,lake,duel','kits, step 5: all five wait 60 seconds');
 for(const c of FIVE5){const o=field(c);ok(T.sigHit(o.p,o.p.weapon)===T.plus(K[c].hit)&&[1,2,3].every(t=>T.tierMul(o.p,t)===K[c].held[t-1]),c+': an ordinary attack hits +'+K[c].hit+', and the held one +'+K[c].held.join(', +'))}
 /* one ordinary attack of c at a foe who stands d ahead: how far it moved, and what it did to it */
 const tap=(c,d)=>{const o=field(c),e=o.foe(d,0);e.sp=.01;let slow=0,burn=0;for(let i=0;i<6&&!o.n(e);i++){o.g.p=o.p;o.p.face=0;o.p.cd.slash=0;o.p.mana=99;T.doAttack();o.tick(18,()=>{slow=Math.max(slow,e.slowT||0);burn=Math.max(burn,e.blazeT||0)})}return{o,e,dx:e.x-o.p.x-d,slow,burn}};

 /* ---- Gravity Mage ---- */
 {const a=tap('Gravity Mage',170);ok(a.o.n(a.e)>0&&a.dx<-25&&a.dx>-60,'Gravity Mage: her orb pulls the enemy one step closer ('+a.dx.toFixed(0)+')');
  const B=heldAt('Gravity Mage',1,[[200,0]]),N=heldAt('Gravity Mage',2,[[200,0]]),R=heldAt('Gravity Mage',3,[[250,0],[250,70],[60,0]],250,3);ok(B.S.length===1&&near(B.n[0],2.4*2,.2),'blue: a floating stone, +2 ('+B.n[0].toFixed(1)+')');ok(N.S.length===3&&near(N.n[0],2.4*4,.2),'green: three, +4 ('+N.n[0].toFixed(1)+')');ok(near(R.n[0],2.4*6,.2)&&near(R.n[1],2.4*6,.2)&&R.n[2]===0&&/stonefall/.test(R.fx),'red: a heavy one falls where she aims, +6 ('+R.n[0].toFixed(1)+')');const o=field('Gravity Mage'),e=o.foe(200,0);o.aim(e.x,e.y+22);o.tick(1);o.g.p=o.p;T.HELD_X['Gravity Mage'](o.p,3,6);ok(e.stunT>.99&&e.stunT<=1.01,'and stuns for 1 second ('+e.stunT+')')}
 const lift=(o,x=200)=>{o.aim(o.p.x+x,o.p.y+22);o.act('ability');o.act('use');let k=0;while(!(o.p.abil&&o.p.abil.done)&&k++<40)o.tick(1);o.tick(2)};
 {const o=field('Gravity Mage'),{p,g}=o,e=o.foe(200,0),f=o.foe(300,120,true),out=o.foe(200,320);for(const z of [e,f]){z.sp=60;z.aware=true;z.dmg=60;z.cd=0}out.sp=.01;o.aim(p.x+200,p.y+22);o.act('ability');ok(p.abil&&p.abil.aim==='spot'&&!(p.abilT>0),'Zero Gravity: C marks the spot');o.act('ability');lift(o);const a=p.abil;ok(a&&a.done&&a.fx==='zero'&&p.abilT>45,'the click starts it, and the wait');o.tick(20);ok(e.az>50&&f.az>50&&!out.az,'who is inside floats, a strong one too, and nobody outside ('+e.az+')');p.x=a.x;p.y=a.y;const h=p.hp=p.s.maxHp;for(const z of o.L)z.hp=1e7;let t=0;while(p.abil&&t++<200)o.tick(1,()=>{p.inv=0});ok(p.hp===h,'and cannot attack');ok(t>118&&t<136,'5 seconds long');ok(near(o.n(e),8,.18)&&near(o.n(f),8,.18)&&o.n(out)===0,'then they crash down, +8 ('+o.n(e).toFixed(1)+', '+o.n(f).toFixed(1)+')');o.tick(3);ok(!e.az&&!f.az&&!(e.fltT>0),'and stand on the ground again')}
 {const top=(o,q)=>{let m=0;o.g.p=q;q.input=Object.assign({},q.input,{j:true,x:0,y:0});q.actions.push({n:'jump'});o.tick(45,()=>{m=Math.max(m,q.lz||0,q.jz||0,q.z||0)});return m};const o=field('Gravity Mage'),q=pal(o,'Detective',400,0);lift(o,400);q.x=o.p.abil.x;q.y=o.p.abil.y;ok(T.inZero(q)&&!T.inZero(o.p),'a friend inside is light, and nobody outside');const o2=field('Gravity Mage'),q2=pal(o2,'Detective',200,0);const v=(o,q)=>{T.enter(o.r);o.g.p=q;q.lz=0;q.lv=0;q.land=0;T.jumpOff(q);const v=q.lv;q.lv=0;q.lz=0;return v},a=v(o,q),b=v(o2,q2);ok(near(a*a/(b*b),2,.02),'and jumps twice as high ('+(a*a/b/b).toFixed(2)+')')}
 {const o=field('Gravity Mage'),e=o.foe(200,0);e.sp=.01;lift(o);o.tick(20);ok(e.az>40,'in the air');o.g.p=o.p;T.playerDown(o.p);const h=o.n(e);o.tick(60);ok(!e.az&&!(e.fltT>0)&&!o.p.abil&&o.n(e)===h,'she falls: they come down unhurt');const w=field('Gravity Mage');w.foe(200,0);lift(w);T.enterStage(2);ok(!w.p.abil,'so it is with the next stage')}
 {const o=bossIn('Gravity Mage',200),{b,p}=o;b.hp=b.maxHp=1e7;lift(o);ok(p.abil&&p.abil.done&&b.dragT>0&&!(b.fltT>0)&&!(b.az>0),'a boss stays on the ground');b.act='walk';b.actT=9;b.punishCd=9/* or it may answer an open moment at once, which sets actT */;T.foeTurn(b,.1);ok(near(9-b.actT,.06,.02)||b.act!=='walk','and is slower');const h=b.hp;let t=0;while(p.abil&&t++<200)o.tick(1);ok(near((h-b.hp)/o.base(),8,.25),'but takes the +8 ('+((h-b.hp)/o.base()).toFixed(1)+')')}
 {const o=four('Gravity Mage','Detective','Guardian','Ranger'),{a,b,c,d}=o;o.put([0,0],[200,20],[180,-60],[-300,0]);a.input=Object.assign({},a.input,{ax:b.x,ay:b.y-22});a.actions.push({n:'ability'});o.tick(1);a.actions.push({n:'use'});let k=0;while(!(b.stunT>0)&&k++<40)o.tick(1);ok(b.stunT>1.8&&b.stunT<=2&&b.zz===3&&!(c.stunT>0)&&!(d.stunT>0),'warzone: an opponent floats for 2 seconds, a friend does not ('+(b.stunT||0).toFixed(2)+')');b.hp=b.s.maxHp;o.tick(70,()=>{b.inv=0});ok(!(b.stunT>0)&&!b.zz&&b.hp<b.s.maxHp&&!a.abil,'warzone: then crashes down, and is free ('+(b.s.maxHp-b.hp).toFixed(0)+' of '+b.s.maxHp+')')}

 /* ---- Gravity Weaver ---- */
 {const a=tap('Gravity Weaver',120),b=tap('Sage',120);ok(a.o.n(a.e)>0&&a.dx>25,'Gravity Weaver: her planet pushes ('+a.dx.toFixed(0)+')');
  const B=heldAt('Gravity Weaver',1,[[200,0]]),N=heldAt('Gravity Weaver',2,[[200,0]]),R=heldAt('Gravity Weaver',3,[[120,0],[220,10],[340,-10]]);ok(B.S.length===1&&near(B.n[0],2.4*2,.2),'blue: a ringed planet, +2 ('+B.n[0].toFixed(1)+')');ok(N.S.length===2&&near(N.n[0],2.4*4,.2),'green: two, +4 ('+N.n[0].toFixed(1)+')');ok(R.n.every(v=>near(v,2.4*6,.2)),'red: the ring saws through everyone, +6 ('+R.n.map(v=>v.toFixed(1)).join(', ')+')')}
 {const o=field('Gravity Weaver'),{p,g}=o,L=[[200,0],[200,120],[200,-130],[300,0],[200,260]].map(q=>o.foe(...q));for(const e of L){e.sp=.01;e.stunT=0;e.aware=false}o.aim(p.x+200,p.y+22-160);o.act('ability');ok(p.abil&&p.abil.fx==='clash'&&!p.abil.done&&p.abilT>58*T.cdMulOf(p),'Planet Clash: C leaves the first planet, and the wait starts');o.tick(30);ok(L.every(e=>o.n(e)===0),'which does nothing by itself');o.aim(p.x+200,p.y+22+160);const one=o.base();o.act('ability');o.tick(8);ok(p.abil&&p.abil.done&&p.abil.y2>p.abil.y+250,'C again leaves the other');let st=0;o.tick(25,()=>{st=Math.max(st,L[0].stunT||0)});ok(!p.abil&&L.slice(0,3).every(e=>near(o.n(e),10,.2))&&o.n(L[3])===0&&o.n(L[4])===0,'they crush everyone between them, +10, and nobody beside ('+L.map(e=>o.n(e).toFixed(1)).join(', ')+')');ok(st>2.8&&st<=3.01,'and stun for 3 seconds ('+st.toFixed(2)+')')}
 {const o=field('Gravity Weaver'),{p}=o,e=o.foe(200,0);e.sp=.01;o.aim(p.x+200,p.y);o.act('ability');o.tick(146);ok(!!p.abil,'she has 5 seconds for the second');o.tick(6);ok(!p.abil&&o.n(e)===0&&p.abilT>40,'after that the first is gone, and the wait goes on');const w=field('Gravity Weaver'),f=w.foe(200,0);f.sp=.01;w.aim(w.p.x+200,w.p.y-100);w.act('ability');w.aim(w.p.x+200,w.p.y+140);w.act('ability',9);ok(w.p.abil&&w.p.abil.done,'both are flying');w.g.p=w.p;T.playerDown(w.p);w.tick(40);ok(!w.p.abil&&w.n(f)===0,'she falls: no clash')}
 {const o=bossIn('Gravity Weaver',200),{b,p}=o;b.hp=b.maxHp=1e7;o.tick(1);o.aim(b.x,b.y+22-90);o.act('ability');o.aim(b.x,b.y+22+90);const h=b.hp,x=b.x;b.sp=0;o.act('ability');o.tick(30);ok(near((h-b.hp)/o.base(),10,.25)&&!(b.stunT>0),'a boss takes the damage without the stun ('+((h-b.hp)/o.base()).toFixed(1)+')')}
 {const o=four('Gravity Weaver','Detective','Guardian','Ranger'),{a,b,c,d}=o;o.put([0,0],[200,0],[200,30],[-300,0]);const at=y=>{a.input=Object.assign({},a.input,{ax:a.x+200,ay:a.y+y-22})};at(-120);a.actions.push({n:'ability'});o.tick(2);at(120);a.actions.push({n:'ability'});let st=0;o.tick(32,()=>{b.inv=0;st=Math.max(st,b.stunT||0)});ok(b.hp<b.s.maxHp&&st>1.3&&st<=1.51&&c.hp===c.s.maxHp&&!(c.stunT>0),'warzone: an opponent between them is hurt and held for half as long, a friend is not ('+st.toFixed(2)+' s, '+(b.s.maxHp-b.hp).toFixed(0)+' of '+b.s.maxHp+')')}

 /* ---- Voidwalker ---- */
 const gates=(o,d1,d2)=>{const {p}=o;o.aim(p.x+d1[0],p.y+d1[1]);o.act('ability');o.aim(p.x+d2[0],p.y+d2[1]);o.act('ability');o.tick(7);return p.abil};
 {const o=field('Voidwalker'),{p,g}=o;o.aim(p.x+100,p.y);o.act('ability');ok(p.abil&&p.abil.fx==='doors'&&!p.abil.done&&Math.hypot(p.abil.x-p.x-100,p.abil.y-p.y)<30&&p.abilT>58*T.cdMulOf(p),'Two Doors: C places the first');const q=pal(o,'Detective',0,100);o.tick(3);o.aim(p.x+400,p.y);o.act('ability');o.tick(7);const a=p.abil;ok(a.done&&Math.abs(a.x2-p.x-400)<2&&a.t>9.8,'C again places the second, and the 10 seconds start');
  q.inv=0;q.x=a.x-40;q.y=a.y;q.input=Object.assign({},q.input,{x:1,y:0});let k=0;while(q.x<a.x+100&&k++<40)o.tick(1);ok(q.x>a.x2&&q.x<a.x2+60&&q.hp===q.s.maxHp,'a friend who walks in comes out of the other, unhurt');o.tick(6);ok(q.x>a.x2+20,'and walks on');q.input=Object.assign({},q.input,{x:0});
  const e=o.foe(100,0);e.x=a.x2;e.y=a.y2;e.sp=.01;o.tick(1);ok(Math.hypot(e.x-a.x,e.y-a.y)<60&&near(o.n(e),2.5,.2),'an enemy comes out too, and is hurt on the way, +3 ('+o.n(e).toFixed(1)+')');const h=o.n(e);o.tick(20);ok(o.n(e)===h,'who stays at the door is not sent back and forth');e.dead=true;
  const f=o.foe(520,0);f.y=a.y2;f.sp=.01;f.stunT=99;q.x=q.y=100;p.x=a.x-80;p.y=a.y;let k2=0;while(!o.n(f)&&k2++<6){p.x=a.x-80;p.y=a.y;p.face=0;g.p=p;p.cd.slash=0;p.mana=99;o.aim(p.x+300,p.y+22);T.doAttack();o.tick(16)}ok(o.n(f)>0,'a shot that flies in flies out of the other, and hits there');let t=0;while(p.abil&&t++<400)o.tick(1);ok(p.abil===null,'then both close')}
 {const o=field('Voidwalker'),{p}=o;gates(o,[100,0],[300,0]);let t=0;while(p.abil&&t++<400)o.tick(1);ok(t>288&&t<302,'they stay open for 10 seconds ('+(t/30).toFixed(1)+')');const w=field('Voidwalker'),cx=Math.round(w.p.x/40)+4,cy=Math.floor(w.p.y/40);w.p.abilT=0;for(let j=-5;j<=5;j++)for(let i=-5;i<=5;i++)w.g.w.map[(cy+j)*T.MW+cx+i+3]=1;w.aim((cx+3.5)*40,(cy+.5)*40+22);w.act('ability');ok(!w.p.abil&&!(w.p.abilT>0),'where there is no room it says so, and no wait is used');for(let j=-5;j<=5;j++)for(let i=-5;i<=5;i++)w.g.w.map[(cy+j)*T.MW+cx+i+3]=0;w.g.w.map[cy*T.MW+cx+3]=1;w.act('ability');ok(w.p.abil&&Math.hypot(w.p.abil.x-(cx+3.5)*40,w.p.abil.y-(cy+.5)*40)<=82&&!T.blocked(w.p.abil.x,w.p.abil.y,14),'a blocked door moves up to 2 metres');w.g.p=w.p;T.playerDown(w.p);ok(!w.p.abil,'he falls: the doors are gone')}
 {const o=bossIn('Voidwalker',120),{b,p,g}=o;b.sp=0;b.hp=b.maxHp=1e7;o.aim(b.x,b.y+22);o.act('ability');o.aim(p.x-60,p.y+22+60);o.act('ability');o.tick(7);const x=b.x,y=b.y;o.tick(4);ok(p.abil&&p.abil.done&&Math.hypot(b.x-x,b.y-y)<40,'a boss does not fit through');const A=g.arena;if(A){p.x=A.x+A.r-60;p.y=A.y;p.abil=null;p.abilT=0;o.aim(A.x+A.r+300,A.y+22);o.tick(1);p.x=A.x+A.r-60;p.y=A.y;const s0=T.gateSpot(p);ok(!s0,'and no door stands across the edge of a boss fight')}}
 {const o=four('Voidwalker','Detective','Guardian','Ranger'),{a,b,c,d}=o;o.put([0,0],[300,100],[-60,0],[-300,0]);const at=(x,y)=>{a.input=Object.assign({},a.input,{ax:a.x+x,ay:a.y+y-22})};at(100,0);a.actions.push({n:'ability'});o.tick(2);at(-100,120);a.actions.push({n:'ability'});o.tick(9);const A=a.abil;ok(A&&A.done,'warzone: both doors stand');b.x=A.x;b.y=A.y;b.inv=0;c.x=A.x2;c.y=A.y2;c.hp=c.s.maxHp;b.hp=b.s.maxHp;o.tick(1);ok(Math.hypot(b.x-A.x2,b.y-A.y2)<60&&b.hp<b.s.maxHp&&Math.hypot(c.x-A.x,c.y-A.y)<60&&c.hp===c.s.maxHp,'warzone: an opponent goes through and is hurt, a friend goes through unhurt')}

 /* ---- Ice Archmage ---- */
 {const a=tap('Ice Archmage',150);ok(a.o.n(a.e)>0&&a.slow>.6&&a.slow<=1,'Ice Archmage: a shard slows ('+a.slow.toFixed(2)+' s)');
  const B=heldAt('Ice Archmage',1,[[180,0]]),N=heldAt('Ice Archmage',2,[[120,0],[260,10],[120,90],[-80,0]],300,2),R=heldAt('Ice Archmage',3,[[170,0],[170,120],[-60,0]],300,2);ok(B.S.length===3&&near(B.n[0],2.4*2,.2),'blue: three icicles, +2 ('+B.n[0].toFixed(1)+')');ok(near(N.n[0],2.4*4,.2)&&near(N.n[1],2.4*4,.2)&&N.n[2]===0&&N.n[3]===0&&N.F[0].slowT>1.8&&N.F[0].slowT<=2,'green: a row of spikes, +4, slows for 2 seconds ('+N.n[0].toFixed(1)+')');ok(near(R.n[0],2.4*6,.2)&&near(R.n[1],2.4*6,.2)&&R.n[2]===0&&R.F[0].slowT>2.8,'red: a snowstorm ahead, +6, slows for 3 ('+R.n[0].toFixed(1)+')')}
 {const o=field('Ice Archmage'),{p,g}=o,q=pal(o,'Detective',60,40),e=o.foe(120,0),f=o.foe(-150,60),out=o.foe(400,0);for(const z of o.L){z.sp=.01;z.dmg=40}const v0=T.sigSpeed(p);o.act('ability');const a={x:p.abil.x,y:p.abil.y};ok(p.abil.fx==='lake'&&p.abilT>58*T.cdMulOf(p)&&near(T.sigSpeed(p)/v0,2.5,.02)&&T.skates(q),'Frozen Lake: friends skate, +3');let falls=0,was=0,lie=0;o.tick(180,()=>{const s=e.slipT>0;if(s&&!was)falls++;was=s;if(s)lie++});ok(falls===3&&lie>50,'who is inside slips every 2 seconds and lies there ('+falls+' times in 6 seconds)');ok(near(o.n(e),6,.25)&&near(o.n(f),6,.25)&&o.n(out)===0,'+2 each time ('+o.n(e).toFixed(1)+')');for(const z of o.L)z.hp=1e7;p.abil.t=1.5;for(const z of o.L)z.slN=9;o.act('ability');o.tick(33);ok(!p.abil&&near(o.n(e),8,.2)&&near(o.n(f),8,.2)&&o.n(out)===0,'C again breaks the ice, +8 ('+o.n(e).toFixed(1)+')');ok(!(e.slipT>0)&&near(T.sigSpeed(p),v0),'and nobody skates or slips any more')}
 {const o=field('Ice Archmage'),{p}=o,e=o.foe(100,0);e.sp=.01;o.act('ability');p.x+=500;let t=0;while(p.abil&&t++<300)o.tick(1);ok(t>232&&t<242&&!T.skates(p),'the ice lies where he opened it, for 8 seconds ('+(t/30).toFixed(1)+')');const w=field('Ice Archmage'),f=w.foe(100,0);f.sp=.01;w.act('ability');w.tick(20);w.g.p=w.p;T.playerDown(w.p);const h=w.n(f);w.tick(80);ok(!w.p.abil&&w.n(f)===h&&!(f.slipT>0),'he falls: the ice is gone')}
 {const o=bossIn('Ice Archmage',120),{b,p}=o;b.hp=b.maxHp=1e7;o.act('ability');o.tick(70);ok(b.dragT>0&&!(b.slipT>0)&&b.hp>=1e7*.9999,'a boss does not fall, but is slow');const h=b.hp;o.act('ability');o.tick(33);ok(near((h-b.hp)/o.base(),8,.25),'and takes the +8 ('+((h-b.hp)/o.base()).toFixed(1)+')')}
 {const o=four('Ice Archmage','Detective','Guardian','Ranger'),{a,b,c,d}=o;o.put([0,0],[120,20],[60,-60],[420,0]);a.actions.push({n:'ability'});let top=0,lay=0;o.tick(60,()=>{b.inv=0;if(b.stunT>0){top=Math.max(top,b.stunT);if(b.zz===4)lay=1}});ok(top>.3&&top<=.41&&lay&&b.hp<b.s.maxHp&&c.hp===c.s.maxHp&&!(c.stunT>0)&&T.skates(c)&&!T.skates(b),'warzone: an opponent falls and lies for half as long; friends only skate ('+top.toFixed(2)+' s)')}

 /* ---- Demon Knight ---- */
 {const a=tap('Demon Knight',40);ok(a.o.n(a.e)>0&&a.burn>1.6&&a.burn<=2,'Demon Knight: his sword burns for 2 seconds ('+a.burn.toFixed(2)+')');
  const one=(t,L,far)=>{const o=field('Demon Knight'),F=L.map(q=>o.foe(...q));for(const e of F){e.sp=.01;e.stunT=99}o.p.face=0;o.aim(o.p.x+far,o.p.y+22);o.tick(1);for(const e of F)e.hp=1e7;o.g.p=o.p;o.p.face=0;const x=o.p.x;T.HELD_X['Demon Knight'](o.p,t,T.tierMul(o.p,t));const n=F.map(e=>o.n(e)),burn=F[0].blazeT;return{n,burn,dx:o.p.x-x,o}},B=one(1,[[70,0],[60,60],[-60,0]],100),N=one(2,[[90,0],[200,20],[90,-120]],100),R=one(3,[[260,0],[260,90],[40,0]],260);
  ok(near(B.n[0],2.4*3,.2)&&near(B.n[1],2.4*3,.2)&&B.n[2]===0&&B.burn===2,'blue: +3 to all ahead, burns 2 seconds ('+B.n[0].toFixed(1)+')');ok(near(N.n[0],2.4*5,.2)&&near(N.n[1],2.4*5,.2)&&N.n[2]===0,'green: a burning cut ahead, +5 ('+N.n[1].toFixed(1)+')');ok(near(R.n[0],2.4*9,.2)&&near(R.n[1],2.4*9,.2)&&R.n[2]===0&&R.burn===3&&near(R.dx,260,.05),'red: he leaps and slams, +9, burns 3 seconds ('+R.n[0].toFixed(1)+')')}
 {const o=field('Demon Knight'),{p,g}=o;o.act('ability');ok(!p.abil&&!(p.abilT>0),"Hell's Duel: with nobody near nothing happens, and no wait is used");{const x=p.x,y=p.y,e=o.foe(0,0);p.x=g.safe.x;p.y=g.safe.y;e.x=p.x+150;e.y=p.y;o.act('ability');ok(!p.abil&&!(p.abilT>0),'nor in a building');e.dead=true;p.x=x;p.y=y}const e=o.foe(150,0),s1=o.foe(-160,0,true),by=o.foe(60,80);for(const z of o.L){z.dmg=50;z.sp=.01}s1.hp=1e7;const q=pal(o,'Detective',0,300),d0=T.abilityDamage(p);o.tick(1);o.act('ability');const a=p.abil;ok(a&&a.fx==='duel'&&a.foe===s1.id&&p.abilT>58*T.cdMulOf(p)&&near(T.abilityDamage(p)/d0,2.5,.02),'he takes the strongest one near, and hits +3 harder');for(const z of [s1,by])z.sp=90;by.aware=s1.aware=true;o.tick(40,()=>{p.inv=0;p.hp=p.s.maxHp});const R=K['Demon Knight'].duel.r,D=z=>Math.hypot(z.x-a.x,z.y-a.y);ok(D(s1)<R&&D(p)<R&&D(e)>=R&&D(by)>=R,'the others are outside, those two inside');
  p.input=Object.assign({},p.input,{x:0,y:-1});o.tick(90,()=>{p.inv=1;p.hp=p.s.maxHp});ok(D(p)<R,'he cannot walk out');p.input=Object.assign({},p.input,{x:0,y:0});q.x=a.x;q.y=a.y+R+80;q.input=Object.assign({},q.input,{x:0,y:-1});o.tick(20);ok(D(q)>=R,'and a friend cannot walk in');q.input=Object.assign({},q.input,{x:0,y:0});
  const lose=(z,w)=>{w.inv=0;w.hp=w.s.maxHp;w.shield=0;z.dmg=60;const x=z.x,y=z.y;return z};g.p=q;const h=s1.hp;T.hitEnemy(s1,500,0,0);ok(s1.hp===h,'a friend cannot hurt the one in the ring');g.p=p;const hb=by.hp;T.hitEnemy(by,500,0,0);ok(by.hp===hb,'nor he anyone outside');T.hitEnemy(s1,500,0,0);ok(s1.hp<h,'only each other');
  g.shots=[];g.shots.push({x:a.x+R+60,y:a.y-22,vx:-600,vy:0,r:4,life:2,dmg:50,wid:q.id,hits:new Set(),pierce:1,col:'255,255,255'});const h2=s1.hp;s1.x=a.x;s1.y=a.y;s1.stunT=9;s1.blazeT=0;o.tick(12);ok(!g.shots.length&&s1.hp>=h2-600,'no shot gets in');p.hp=p.s.maxHp*.4;s1.hp=1;g.p=p;T.hitEnemy(s1,500,0,0);o.tick(2);ok(!p.abil&&near(p.hp,p.s.maxHp*.7,.03),'winning gives him 30% of his life back')}
 {const o=field('Demon Knight'),{p}=o,e=o.foe(100,0);e.sp=.01;e.stunT=99;o.act('ability');let t=0;while(p.abil&&t++<300)o.tick(1);ok(t>232&&t<242,'8 seconds long ('+(t/30).toFixed(1)+')');const w=field('Demon Knight'),f=w.foe(100,0);f.sp=.01;w.act('ability');ok(T.duels()&&T.duels().length===1,'a duel');w.g.p=w.p;T.playerDown(w.p);w.tick(2);ok(!w.p.abil&&!(T.duels()||[]).length,'he falls: the ring is gone')}
 {const o=bossIn('Demon Knight',300),{b,p,g}=o;b.hp=b.maxHp=1e7;const x=b.x,y=b.y;o.act('ability');const a=p.abil;ok(a&&Math.hypot(a.x-x,a.y-y)<3&&Math.hypot(p.x-a.x,p.y-a.y)<200,'the ring goes up where the boss stands, and he is in it');g.p=p;const h=b.hp;T.hitEnemy(b,500,0,0);ok(b.hp<h,'he can hurt it');o.tick(60);ok(!!p.abil,'and it goes on')}
 {const o=four('Demon Knight','Detective','Guardian','Ranger'),{a,b,c,d}=o;o.put([0,0],[120,20],[60,-260],[-120,0]);d.s.maxHp=1;a.actions.push({n:'ability'});o.tick(2);const A=a.abil;ok(A&&A.pf===1&&A.foe===b.id&&A.t>3.8&&A.t<=4,'warzone: an opponent, for 4 seconds');d.s.maxHp=b.s.maxHp;o.tick(20,()=>{for(const q of [a,b,c,d]){q.inv=0;q.hp=q.s.maxHp}});const R=K['Demon Knight'].duel.r,D=z=>Math.hypot(z.x-A.x,z.y-A.y);ok(D(b)<R&&D(a)<R&&D(d)>=R&&D(c)>=R,'warzone: the others are outside');b.inv=0;b.hp=b.s.maxHp;T.pvpAs(c,()=>T.hitEnemy(T.pvpFoe(b),60,0,0));ok(b.hp===b.s.maxHp,'warzone: his friend cannot hurt the opponent');a.inv=0;T.pvpAs(d,()=>T.hitEnemy(T.pvpFoe(a),60,0,0));ok(a.hp===a.s.maxHp,'warzone: nor the opponent\'s friend him');T.pvpAs(a,()=>T.hitEnemy(T.pvpFoe(b),60,0,0));ok(b.hp<b.s.maxHp,'warzone: he can');let t=0;while(a.abil&&t++<200)o.tick(1,()=>{for(const q of [a,b])q.hp=q.s.maxHp});ok(t<100,'warzone: and it ends in time')}

 /* ---- all five ---- */
 {const Q=duel('Gravity Mage','Guardian'),{a,b}=Q;const go=()=>{Q.put(150);a.abilT=0;a.abil=null;b.ccRest=0;b.inv=0;b.stunT=0;a.input=Object.assign({},a.input,{ax:b.x,ay:b.y-22});a.actions.push({n:'ability'});Q.tick(1);a.actions.push({n:'use'});let k=0;while(!(b.stunT>0)&&k++<36)Q.tick(1)};b.perk='HexShield';T.perkStart(b,'HexShield');go();ok(!(b.stunT>0)&&!b.zz,'the Hex Shield keeps the weight on');T.perkEnd(b,'HexShield');go();ok(b.zz===3&&b.stunT>1,'without it one floats');T.perkStart(b,'SlipKey');Q.tick(34);ok(!(b.stunT>0)&&!b.zz,'and the Slip Key ends it')}
 {const {snapshot,newClient}=require('./sync'),o=field('Gravity Mage'),q=pal(o,'Detective',60,0),e=o.foe(200,0);e.sp=.01;lift(o);o.tick(10);T.enter(o.r);const z=snapshot(o.r,q,newClient(),1),E=z.e[0].find(v=>v.id===e.id);ok(E.az>10&&E.fltT===undefined&&E.flH===undefined,'online: the others see it float');T.enter(o.r);ok(JSON.parse(z.p[0].find(v=>v.id===o.p.id).abil).done===1,'and where the area is')}
 {const bad=[];for(const c of FIVE5){const two=!!T.ABILITIES[c].use&&c!=='Gravity Mage',o=four(c,'Guardian'),{a,b,c:m,d}=o;o.put([0,0],[130,0],[-60,40],[200,80]);a.ai=1;let used=0,again=0;for(let i=0;i<50&&!(used&&(again||!two));i++)o.tick(30,()=>{for(const q of [a,b,m,d]){q.hp=q.s.maxHp;q.deadT=q.respawnT=0}if(a.abilCast||a.abil&&a.abil.done)again=1;if(a.abilT>0)used=1;if(!used){a.abilT=0;b.x=a.x+120;b.y=a.y}});if(!used)bad.push(c);else if(two&&!again)bad.push(c+' the second press')}ok(!bad.length,'warzone: AI players use all five of step 5'+(bad.length?' (not '+bad.join(', ')+')':''))}
 {const o=field('Demon Knight'),e=o.foe(100,0),q=pal(o,'Mirror Jester',30,60);ok(['zero','clash','doors','lake','duel'].every(f=>T.ABILITY_FIRE[f]&&T.ABILITY_FX[f].d.length<330),'step 5: every one has its text')}

 /* ---------- Step 6 (owner 2026-12-31): Prodigy, Blood Reaper, Chrono Thief and Soul Stealer ---------- */
 const FOUR6=['Prodigy','Blood Reaper','Chrono Thief','Soul Stealer'];
 ok(FOUR6.every(c=>c==='Chrono Thief'?K[c].wait===90&&T.ABILITIES[c].cd===90:K[c].wait===60&&!T.ABILITIES[c].cd)&&FOUR6.map(c=>T.ABILITIES[c].fx).join()==='strikes,price,stolen,lantern','kits, step 6: they wait 60 seconds, the Chrono Thief 90');
 for(const c of FOUR6){const o=field(c);ok(T.sigHit(o.p,o.p.weapon)===T.plus(K[c].hit)&&[1,2,3].every(t=>T.tierMul(o.p,t)===K[c].held[t-1]),c+': an ordinary attack hits +'+K[c].hit+', and the held one +'+K[c].held.join(', +'))}
 /* swing k times with nobody pushed away: what each swing did to e */
 const swings=(o,e,k,dx)=>{const L=[];for(let i=0;i<k;i++){o.g.p=o.p;o.p.face=0;o.p.cd.slash=0;o.p.mana=99;e.x=o.p.x+dx;e.y=o.p.y;e.kx=e.ky=0;const h=o.n(e);T.doAttack();L.push(o.n(e)-h)}return L};

 /* ---- Prodigy ---- */
 {const o=field('Prodigy'),e=o.foe(50,0),L=swings(o,e,6,50);ok(L.every((v,i)=>near(v,i%3===2?2:1.5,.13)),'Prodigy: +1, and every third hit sparks, +2 ('+L.map(v=>v.toFixed(2)).join(', ')+')');ok(o.g.fx.filter(f=>f.k==='batspark').length===2,'the spark is seen');const M=swings(o,e,1,900);const N=swings(o,e,3,50);ok(M[0]===0&&near(N[2],2,.13)&&near(N[0],1.5,.13),'a miss does not count');const t=tap('Prodigy',50);ok(t.dx>40,'and his bat pushes back ('+t.dx.toFixed(0)+')');
  const at=(t,L)=>{const o=field('Prodigy'),F=L.map(q=>o.foe(...q));for(const e of F){e.sp=.01;e.stunT=99}o.p.face=0;o.aim(o.p.x+300,o.p.y+22);o.tick(1);for(const e of F)e.hp=1e7;o.g.p=o.p;o.p.face=0;const x=o.p.x;T.HELD_X.Prodigy(o.p,t,T.tierMul(o.p,t));const dx=F.map(e=>e.kx);o.tick(20);return{n:F.map(e=>o.n(e)),dx,mv:o.p.x-x}},B=at(1,[[70,0],[-70,0]]),N2=at(2,[[90,0],[170,10],[0,110]]),R=at(3,[[100,0],[-100,0],[0,110],[230,0]]);
  ok(near(B.n[0],2.4*2,.2)&&B.n[1]===0&&B.dx[0]>300,'blue: a quick swing, +2, pushes ('+B.n[0].toFixed(1)+')');ok(near(N2.n[0],2.4*4,.2)&&near(N2.n[1],2.4*4,.2)&&N2.n[2]===0&&N2.mv>170,'green: he slides through them, +4 ('+N2.n[0].toFixed(1)+', '+N2.mv.toFixed(0)+' far)');ok(R.n.slice(0,3).every(v=>near(v,2.4*7,.2))&&R.n[3]===0&&R.dx[0]>B.dx[0],'red: a full spin, +7 to all around, pushes ('+R.n[0].toFixed(1)+')')}
 const ball=(o,u)=>{let k=0;while(o.p.abil&&o.p.abil.u>u&&k++<90)o.tick(1)};
 {const o=field('Prodigy'),{p}=o,L=[[120,0],[300,8],[560,-8],[300,120],[-80,0]].map(q=>o.foe(...q));for(const e of L){e.sp=.01;e.stunT=99}o.act('ability');ok(p.abil&&p.abil.fx==='strikes'&&p.abil.n===1&&p.abilT>58*T.cdMulOf(p),'Three Strikes: C calls the balls, and the wait starts');const got=[];for(let i=0;i<3;i++){const h=L.map(e=>o.n(e));ball(o,.05);p.input=Object.assign({},p.input,{l:true});o.tick(1);p.input=Object.assign({},p.input,{l:false});o.tick(2);got.push(L.map((e,j)=>o.n(e)-h[j]));for(const e of L){e.kx=e.ky=0;e.y=p.y+[0,8,-8,120,0][L.indexOf(e)];e.x=p.x+[120,300,560,300,-80][L.indexOf(e)]}}
  ok([5,7,10].every((v,i)=>[0,1,2].every(j=>near(got[i][j],v,.18)))&&got.every(g=>g[3]===0&&g[4]===0),'hit in time with the attack button they shoot through everyone in line: +5, +7, +10 ('+got.map(g=>g[0].toFixed(1)).join(', ')+')');ok(!p.abil,'and after the third it is over')}
 {const o=field('Prodigy'),{p}=o,e=o.foe(200,0);e.sp=.01;e.stunT=99;o.act('ability');ball(o,-.3);o.act('use',2);ok(near(o.n(e),3,.18)&&p.abil&&p.abil.n===2,'a late swing gives only +3 ('+o.n(e).toFixed(1)+')');e.hp=1e7;ball(o,.7);o.act('ability',2);ok(o.n(e)===0&&p.abil.n===2,'one that comes too early hits nothing');o.act('use');ok(o.n(e)===0,'and hammering does not help');ball(o,.05);o.act('ability',2);ok(near(o.n(e),7,.18),'the Ability button swings too');e.hp=1e7;let t=0;while(p.abil&&t++<120)o.tick(1);ok(o.n(e)===0&&!p.abil&&t<70,'without a swing the ball flies by');
  const w=field('Prodigy'),f=w.foe(200,0);f.sp=.01;w.act('ability');w.tick(20);w.g.p=w.p;T.playerDown(w.p);w.tick(60);ok(!w.p.abil&&w.n(f)===0,'he falls: no more balls');const z=field('Prodigy');z.act('ability');T.enterStage(2);ok(!z.p.abil,'so it is with the next stage')}
 {const o=bossIn('Prodigy',150),{b,p}=o;b.hp=b.maxHp=1e7;b.sp=0;o.act('ability');ball(o,.05);o.aim(b.x,b.y+22);const h=b.hp;p.face=Math.atan2(b.y-p.y,b.x-p.x);o.act('use',2);ok(near((h-b.hp)/o.base(),5,.25),'a boss takes them in full ('+((h-b.hp)/o.base()).toFixed(1)+')')}
 {const o=four('Prodigy','Detective','Guardian','Ranger'),{a,b,c,d}=o;o.put([0,0],[200,0],[120,0],[-300,0]);a.actions.push({n:'ability'});o.tick(2);let k=0;while(a.abil&&a.abil.u>.05&&k++<60)o.tick(1);b.inv=0;b.hp=b.s.maxHp;a.actions.push({n:'use'});o.tick(2);const lost=1-b.hp/b.s.maxHp;ok(lost>.02&&lost<=T.VERSUS.hit+.001&&c.hp===c.s.maxHp,'warzone: a ball hurts an opponent, one blow at most, and flies through a friend ('+Math.round(lost*100)+'%)')}

 /* ---- Blood Reaper ---- */
 {const o=field('Blood Reaper'),e=o.foe(60,0),side=o.foe(20,75);const v=swings(o,e,1,60);ok(near(v[0],2,.13)&&o.n(side)>0,'Blood Reaper: a wide swing, +2 ('+v[0].toFixed(2)+')');
  const at=(t,L)=>{const o=field('Blood Reaper'),F=L.map(q=>o.foe(...q));for(const e of F){e.sp=.01;e.stunT=99}o.p.face=0;o.aim(o.p.x+300,o.p.y+22);o.tick(1);for(const e of F)e.hp=1e7;o.g.p=o.p;o.p.face=0;T.HELD_X['Blood Reaper'](o.p,t,T.tierMul(o.p,t));const n=F.map(e=>o.n(e)),bl=F[0].bldT;let bites=0,was=o.n(F[0]);o.tick(150,()=>{const h=o.n(F[0]);if(h>was+1e-6)bites++;was=h});return{n,bl,bites,all:was,left:F[0].bldT}},B=at(1,[[80,0],[-80,0]]),N=at(2,[[110,0],[-80,0]]),R=at(3,[[110,0],[-110,0],[230,0]]);
  ok(near(B.n[0],2.4*3,.2)&&B.n[1]===0&&B.bl===2&&B.bites===2,'blue: +3, bleeds 2 seconds ('+B.n[0].toFixed(1)+')');ok(near(N.n[0],2.4*5,.2)&&N.bl===3&&N.bites===3,'green: +5, bleeds 3 ('+N.n[0].toFixed(1)+')');ok(near(R.n[0],2.4*8,.2)&&near(R.n[1],2.4*8,.2)&&R.n[2]===0&&R.bl===4&&R.bites===4&&!R.left,'red: a full circle, +8, bleeds 4 ('+R.n[0].toFixed(1)+', then '+(R.all-R.n[0]).toFixed(1)+')')}
 {const o=field('Blood Reaper'),{p,g}=o,e=o.foe(150,0);e.sp=.01;e.stunT=99;p.s.leech=0;const h=p.hp=p.s.maxHp;o.act('ability');ok(p.abil&&p.abil.fx==='price'&&p.abilT>58*T.cdMulOf(p)&&p.hp===h,'Blood Price: C starts it, and the wait');let v=swings(o,e,1,155);ok(near(v[0],4,.13)&&near(h-p.hp,h*.04,.01),'each swing hits +6, twice as far, and costs 4% of his life ('+v[0].toFixed(2)+', '+((h-p.hp)/h*100).toFixed(1)+'%)');p.hp=h*.12;v=swings(o,e,3,60);ok(near(p.hp,h*.1,.001)&&v.every(x=>near(x,4,.13)),'it never takes the last 10%, and the swings go on');e.hp=1e7;o.act('use');ok(!!p.abil&&!p.abilCast,'with nobody bleeding the second press does nothing');
  const L=[0,1,2,3,4,5,6,7,8].map(i=>o.foe(100+i*15,i%2?60:-60)),far=o.foe(420,0);for(const z of [...L,far]){z.sp=.01;z.stunT=99}g.p=p;p.hp=h*.2;for(const z of [...L,far])T.bldFor(z,p,1,4);ok(T.bleeders(p).length===9,'nine bleed near him');for(const z of o.L)z.hp=1e7;o.act('ability');o.tick(12);ok(!p.abil&&L.every(z=>near(o.n(z),7,.2)&&!(z.bldT>0))&&o.n(e)===0&&o.n(far)<.2,'C again: all who bleed near burst, +7, nobody else ('+o.n(L[0]).toFixed(1)+')');ok(near(p.hp,h*.6,.03),'each gives back 5% life, 40% at most ('+(p.hp/h*100).toFixed(0)+'%)')}
 {const o=field('Blood Reaper'),{p}=o,e=o.foe(100,0);e.sp=.01;o.act('ability');let t=0;while(p.abil&&t++<300)o.tick(1);ok(t>232&&t<242,'8 seconds long ('+(t/30).toFixed(1)+')');const w=field('Blood Reaper'),f=w.foe(100,0);f.sp=.01;w.g.p=w.p;T.bldFor(f,w.p,100,4);w.act('ability');T.playerDown(w.p);const h=w.n(f);w.tick(60);ok(!w.p.abil&&!(f.bldT>0)&&w.n(f)===h,'he falls: nobody bleeds any more')}
 {const o=bossIn('Blood Reaper',90),{b,p,g}=o;b.hp=b.maxHp=1e7;g.p=p;T.bldFor(b,p,.01,4);ok(b.bldT===4,'a boss bleeds too');o.act('ability');const h=b.hp;o.act('ability');o.tick(12);ok(near((h-b.hp)/o.base(),7,.3)&&!(b.bldT>0),'and bursts ('+((h-b.hp)/o.base()).toFixed(1)+')')}
 {const o=four('Blood Reaper','Detective','Guardian','Ranger'),{a,b,c,d}=o;o.put([0,0],[90,0],[80,40],[-300,0]);T.pvpAs(a,()=>{a.face=0;T.HELD_X['Blood Reaper'](a,3,1)});o.tick(2);ok(b.bldT>3.7&&!(c.bldT>0),'warzone: an opponent bleeds, for all to see, and a friend does not');b.hp=b.s.maxHp;a.actions.push({n:'ability'});o.tick(2);a.hp=a.s.maxHp*.5;b.hp=b.s.maxHp;b.inv=0;o.tick(30);const h=b.hp;a.actions.push({n:'ability'});o.tick(12);ok(!a.abil&&b.hp<h&&!(b.bldT>0)&&a.hp>a.s.maxHp*.54&&(h-b.hp)/b.s.maxHp<=T.VERSUS.hit+.001,'warzone: the burst hurts, one blow at most, and gives life back ('+Math.round((h-b.hp)/b.s.maxHp*100)+'%)');T.pvpAs(a,()=>{a.face=0;b.x=a.x+90;b.y=a.y;T.HELD_X['Blood Reaper'](a,3,1)});o.tick(1);T.cleanse(b);ok(!(b.bldT>0)&&!(T.pvpFoe(b).bldT>0),'what takes away poison and burns takes this away too')}
 {const o=field('Mirror Jester'),e=o.foe(50,0);e.sp=.01;e.stunT=99;o.p.cop='Blood Reaper';o.p.copT=20;o.act('ability');const v=swings(o,e,1,50);ok(o.p.abil&&o.p.abil.fx==='price'&&v[0]>3&&e.bldT>0,"the Mirror Jester's knife bleeds while she has Blood Price, as she has no held cut")}

 /* ---- Chrono Thief ---- */
 {const a=tap('Chrono Thief',150);ok(a.o.n(a.e)>0&&a.slow>.5&&a.slow<=.8,'Chrono Thief: his pistol slows a little ('+a.slow.toFixed(2)+' s)');const o=field('Chrono Thief'),{p}=o;p.input=Object.assign({},p.input,{l:false});let n=0,was=0;const rate=t=>{let k=0;for(let i=0;i<t;i++){o.g.p=p;if(!(p.cd.slash>0)){T.doAttack();k++}o.tick(1)}return k},r1=rate(45);rate(20);const h=T.streakHaste(p);ok(h===2,'after 2 seconds his attack speed is +2');o.tick(40);ok(T.streakHaste(p)===1,'until he stops');
  const B=heldAt('Chrono Thief',1,[[200,0]]),N=heldAt('Chrono Thief',2,[[200,0]],300,14),R=heldAt('Chrono Thief',3,[[250,0],[250,90],[60,0]],250,3);ok(B.S.length===1&&near(B.n[0],2.4*3,.2),'blue: a cog, +3 ('+B.n[0].toFixed(1)+')');ok(near(N.n[0],2.4*4,.2)&&N.F[0].slowT>1.5&&N.F[0].slowT<=2,'green: a clock hand, +4, slows for 2 seconds ('+N.n[0].toFixed(1)+')');ok(near(R.n[0],2.4*6,.2)&&near(R.n[1],2.4*6,.2)&&R.n[2]===0&&R.F[0].slowT>2.8&&/hourglass/.test(R.fx),'red: the hourglass breaks where he aims, +6, slows all near for 3 ('+R.n[0].toFixed(1)+')')}
 /* Stolen Time (owner 2026-12-31): the Chronomancer's time stop, with a longer wait and a longer cast */
 {const o=field('Chrono Thief'),{p,g}=o,q=pal(o,'Detective',0,300),e=o.foe(250,0),far=o.foe(600,0),rim=o.foe(-430,0);e.sp=far.sp=rim.sp=.01;o.act('ability');ok(p.abil&&p.abil.fx==='stolen'&&!(e.frozenT>0)&&near(p.abilT,90*T.cdMulOf(p),.1),'Stolen Time: the first press readies it, and the wait is 90 seconds');o.act('use');let t=1;while(!(e.frozenT>0)&&t++<200)o.tick(1);ok(t>=59&&t<=62,'the cast takes 2 seconds ('+(t/30).toFixed(2)+')');ok(e.frozenT>5.9&&e.frozenT<=6&&rim.frozenT>5.9&&!(far.frozenT>0)&&!p.abil&&!p.abilCast,'then everybody within 11 m stands still for 6 seconds');ok(near(T.timeHaste(p),2)&&near(T.timeDmg(p),1.5)&&near(T.timeHaste(q),2)&&p.timeBuffT>5.9,'and she and her friend are +2 faster and +1 stronger');let k=0;while(e.frozenT>0&&k++<300)o.tick(1);ok(k>174&&k<184&&!(p.timeBuffT>.1),'for 6 seconds ('+(k/30).toFixed(1)+')')}
 {const cast=c=>{const o=field(c),e=o.foe(200,0);e.sp=.01;o.act('ability');o.act('use');let t=0;while(!(e.frozenT>0)&&t++<200)o.tick(1);return t/30},a=cast('Chrono Thief'),b=cast('Chronomancer');ok(a>b*1.7&&K['Chrono Thief'].wait>K.Chronomancer.wait,'longer to cast than the Time Field ('+a.toFixed(1)+' and '+b.toFixed(1)+' s), and a longer wait')}
 {const o=field('Chrono Thief'),{p,g}=o,e=o.foe(200,0);e.sp=.01;o.act('ability');o.act('use');o.tick(30);g.p=p;T.playerDown(p);o.tick(60);ok(!(e.frozenT>0)&&!p.abil&&!p.abilCast&&!(p.timeBuffT>0),'she falls while she casts: nothing happens')}
 {const o=field('Chrono Thief'),{p}=o;o.act('ability');let t=1;while(p.abil&&t++<400)o.tick(1);ok(t>230&&t<250&&p.abilT>75,'not used within 8 seconds: gone')}
 {const o=bossIn('Chrono Thief',200),{b,p}=o;b.sp=0;b.hp=b.maxHp=1e7;o.act('ability');o.act('use');let top=0;o.tick(75,()=>{top=Math.max(top,b.frozenT||0)});ok(top>2.9&&top<=3&&near(T.timeHaste(p),1.5),'a boss stands still for 3 seconds, and the rest is half as much too ('+top.toFixed(1)+')')}
 {const o=four('Chrono Thief','Detective','Guardian','Ranger'),{a,b,c,d}=o;o.put([0,0],[200,0],[-100,0],[0,900]);a.actions.push({n:'ability'});o.tick(1);a.actions.push({n:'use'});let top=0,n=0;o.tick(150,()=>{for(const q of[a,b,c]){q.hp=q.s.maxHp}b.x=a.x+200;b.y=a.y;top=Math.max(top,b.stunT||0);if(b.stunT>0)n++;if(top&&!o.seen)o.seen=[a.timeBuffT>0,c.timeBuffT>0,b.timeBuffT>0,c.stunT>0]});ok(top>1.9&&top<=2.001&&n<66&&o.seen.join()==='true,true,false,false','warzone: opponents are held for 2 seconds at most, and only her side is faster ('+(n/30).toFixed(1)+' s, '+o.seen+')')}
 {const Q=duel('Chrono Thief','Guardian'),{a,b}=Q;Q.put(150);a.actions.push({n:'ability'});Q.tick(1);a.actions.push({n:'use'});Q.tick(50);T.perkStart(b,'HexShield');let top=0;Q.tick(20,()=>{top=Math.max(top,b.stunT||0)});ok(!(top>0)&&!a.abilCast,'warzone: the Hex Shield stops it')}

 /* ---- Soul Stealer ---- */
 {const a=tap('Soul Stealer',150);ok(a.o.n(a.e)>0&&a.slow>.5&&a.slow<=.8,'Soul Stealer: her ghost slows ('+a.slow.toFixed(2)+' s)');
  const B=heldAt('Soul Stealer',1,[[200,0]]),N=heldAt('Soul Stealer',2,[[200,0]]),R=heldAt('Soul Stealer',3,[[120,0],[-120,0],[260,0]],300,3);ok(B.S.length===1&&near(B.n[0],2.4*2,.2),'blue: one ghost, +2 ('+B.n[0].toFixed(1)+')');ok(N.S.length===2&&near(N.n[0],2.4*4,.2),'green: two, +4 ('+N.n[0].toFixed(1)+')');ok(near(R.n[0],2.4*6,.2)&&near(R.n[1],2.4*6,.2)&&R.n[2]===0&&/ghostbite/.test(R.fx),'red: three bite all around, +6 ('+R.n[0].toFixed(1)+')');const o=field('Soul Stealer'),e=o.foe(100,0);o.g.p=o.p;T.HELD_X['Soul Stealer'](o.p,3,6);ok(e.stunT>.99&&e.stunT<=1.01,'and hold for 1 second')}
 {const o=field('Soul Stealer'),{p,g}=o;o.act('ability');ok(!p.abil&&!(p.abilT>0),'Soul Lantern: with nobody near nothing happens, and no wait is used');const L=[[100,0],[150,60],[-200,0],[300,0]].map(q=>o.foe(...q));for(const z of L){z.sp=60;z.dmg=60}const d0=T.abilityDamage(p),v0=T.sigSpeed(p);o.act('ability');ok(p.abil&&p.abil.fx==='lantern'&&p.abil.n===3&&p.abilT>58*T.cdMulOf(p)&&L.slice(0,3).every(e=>e.emptyT>2.9)&&!(L[3].emptyT>0),'it takes the souls of the 3 nearest');ok(near(T.abilityDamage(p)/d0,2.5,.01)&&near(T.sigSpeed(p)/v0,2.5,.01),'each gives +1 attack and +1 speed');
  g.p=p;L[0].hp=L[3].hp=1e7;T.hitEnemy(L[0],1000,0,0);T.hitEnemy(L[3],1000,0,0);ok(near((1e7-L[0].hp)/(1e7-L[3].hp),2,.2),'the empty bodies take +2');L[3].dead=true;const x=L[1].x,h=p.hp=p.s.maxHp;o.tick(80,()=>{p.inv=0});ok(Math.abs(L[1].x-x)<30&&p.hp===h&&L[0].emptyT>0,'and stand still');o.tick(14);ok(!(L[0].emptyT>0),'for 3 seconds');let t=95;while(p.abil&&t++<400)o.tick(1);ok(t>292&&t<304&&near(T.sigSpeed(p),v0),'the souls stay for 10 seconds ('+(t/30).toFixed(1)+')')}
 {const o=field('Soul Stealer'),{p,g}=o,q=pal(o,'Detective',50,0),far=pal(o,'Ranger',0,160),L=[[200,0],[-200,0]].map(q=>o.foe(...q));for(const z of L)z.sp=.01;o.act('ability');ok(p.abil.n===2,'two souls');p.input=Object.assign({},p.input,{l:true});o.tick(14);p.input=Object.assign({},p.input,{l:false});o.tick(1);ok(p.abil.n===2,'with nobody on the ground holding attack is only an attack');for(const z of [q,far]){g.p=z;T.playerDown(z)}g.p=p;p.chg=p.holdT=0;p.input=Object.assign({},p.input,{l:true});o.tick(5);ok(q.deadT>0,'a tap raises nobody');o.tick(7);ok(!(q.deadT>0)&&q.hp>q.s.maxHp*.3&&p.abil.n===1&&far.deadT>0,'hold attack beside a fallen friend: one soul is used up, and the friend stands up');far.x=p.x+40;far.y=p.y;o.tick(20);ok(far.deadT>0,'one for each time the button is held');p.input=Object.assign({},p.input,{l:false});o.tick(2);p.input=Object.assign({},p.input,{l:true});o.tick(12);ok(!(far.deadT>0)&&p.abil.n===0&&near(T.abilityDamage(p)/(p.abil=null,T.abilityDamage(p)),1,.01),'the second for the other; with no soul left she is as strong as before')}
 {const o=field('Soul Stealer'),e=o.foe(100,0);e.sp=60;o.act('ability');ok(e.emptyT>0,'an empty body');o.g.p=o.p;T.playerDown(o.p);ok(!(e.emptyT>0)&&!o.p.abil,'she falls: its soul is back')}
 {const o=bossIn('Soul Stealer',150),{b,p}=o;o.act('ability');ok(p.abil&&p.abil.n===1&&!(b.emptyT>0)&&!(b.stunT>0),'a boss gives one soul and is not held')}
 {const o=four('Soul Stealer','Detective','Guardian','Ranger'),{a,b,c,d}=o;o.put([0,0],[150,0],[-60,0],[0,900]);a.actions.push({n:'ability'});let top=0,z=0;o.tick(3,()=>{top=Math.max(top,b.stunT||0);z=b.zz||z});ok(a.abil&&a.abil.n===1&&top>1.3&&top<=1.51&&z===5&&!(c.stunT>0),'warzone: an opponent is held for half as long, a friend is not ('+top.toFixed(2)+' s)');T.pvpAs(d,()=>T.pvpDown(c,d));ok(c.respawnT>0,'warzone: a friend is knocked out');c.x=a.x-50;c.y=a.y;a.input=Object.assign({},a.input,{l:true});o.tick(12);ok(!(c.respawnT>0)&&c.hp>0&&a.abil.n===0&&Math.hypot(c.x-a.x,c.y-a.y)<90,'warzone: and stands up again at once, where they fell')}

 /* ---- all four ---- */
 {const Q=duel('Soul Stealer','Guardian'),{a,b}=Q;Q.put(150);T.perkStart(b,'HexShield');a.actions.push({n:'ability'});Q.tick(2);ok(!a.abil&&!(b.stunT>0),'the Hex Shield keeps the soul in');T.perkEnd(b,'HexShield');a.actions.push({n:'ability'});Q.tick(2);ok(b.stunT>1&&b.zz===5,'without it, it is gone');T.perkStart(b,'SlipKey');Q.tick(34);ok(!(b.stunT>0)&&!b.zz,'and the Slip Key ends the hold')}
 {const {snapshot,newClient}=require('./sync'),o=field('Soul Stealer'),q=pal(o,'Detective',60,0),e=o.foe(100,0);e.sp=.01;o.act('ability');o.g.p=o.p;T.bldFor(e,o.p,1,3);T.enter(o.r);const z=snapshot(o.r,q,newClient(),1),E=z.e[0].find(v=>v.id===e.id),P=z.p[0].find(v=>v.id===o.p.id);ok(E.emptyT>2&&E.bldT>2&&E.emBy===undefined&&E.bldD===undefined&&JSON.parse(P.abil).n===1,'online: the others see the empty body, the bleeding and the souls')}
 {const bad=[];for(const c of FOUR6){const o=four(c,'Guardian'),{a,b,c:m,d}=o;o.put([0,0],[90,0],[-60,40],[200,80]);a.ai=1;let used=0,again=0;for(let i=0;i<90&&!(used&&(again||c==='Soul Stealer'));i++)o.tick(30,j=>{if(!j){a.x=o.g.arena.x;a.y=o.g.arena.y}for(const q of [a,b,m,d]){q.hp=q.s.maxHp;q.deadT=q.respawnT=0}if(a.abilCast||a.abil&&a.abil.fx==='strikes'&&a.abil.n>1)again=1;if(a.abilT>0)used=1;if(!used||(c==='Blood Reaper'||c==='Chrono Thief')&&!a.abil&&!a.abilCast&&!again)a.abilT=0;b.x=a.x+90;b.y=a.y});if(!used)bad.push(c);else if(!again&&c!=='Soul Stealer')bad.push(c+' the second press')}ok(!bad.length,'warzone: AI players use all four of step 6'+(bad.length?' (not '+bad.join(', ')+')':''))}
 ok(['strikes','price','stolen','lantern'].every(f=>T.ABILITY_FIRE[f]&&T.ABILITY_FX[f].d.length<380),'step 6: every one has its text');

 /* ======== step 7 of the 40 kits (Z-329): Druid, Swarm Queen, Phantom ======== */
 /* ---- Druid ---- */
 {const o=field('Druid'),{p}=o,v=swings(o,o.foe(45,0),1,45),e=o.L[0];ok(near(v[0],1.5,.2)&&e.psnT>1.8&&e.psnT<=2,'Druid: thorns, +1, and poison for 2 seconds ('+v[0].toFixed(2)+')');const a=o.n(e);o.tick(70);ok(o.n(e)>a&&!(e.psnT>0),'the poison bites and ends');
  const B=heldAt('Druid',1,[[150,0],[150,130],[-60,0]]),N=heldAt('Druid',2,[[200,0],[260,40]],200,0),R=heldAt('Druid',3,[[120,0],[-120,0],[240,0]],300,3);ok(near(B.n[0],2.4*2,.2)&&B.n[1]===0&&B.n[2]===0&&/thornwhip/.test(B.fx),'blue: a thorn whip ahead, +2 ('+B.n[0].toFixed(1)+')');ok(near(N.n[0],2.4*3,.2)&&N.n[1]===0&&/rootup/.test(N.fx),'green: roots hold one, +3 ('+N.n[0].toFixed(1)+')');ok(near(R.n[0],2.4*5,.2)&&near(R.n[1],2.4*5,.2)&&R.n[2]===0&&/flowers/.test(R.fx),'red: flowers all around, +5 ('+R.n[0].toFixed(1)+')');
  const q=field('Druid'),z=q.foe(150,0),f=pal(q,'Detective',60,0,.3),g=pal(q,'Ranger',400,0,.3);q.aim(z.x,z.y);q.g.p=q.p;q.p.face=0;T.HELD_X.Druid(q.p,2,3);ok(z.stunT>.99&&z.stunT<=1.01,'the roots hold for 1 second');q.g.p=q.p;const h=f.hp,h2=g.hp;T.HELD_X.Druid(q.p,3,5);ok(near(f.hp-h,f.s.maxHp*.1,.02)&&g.hp===h2,'friends near the flowers get 10% life, those far away nothing')}
 {const o=field('Druid'),{p,g}=o,q=pal(o,'Detective',100,0,.2),far=pal(o,'Ranger',0,240,.2),L=[[170,0],[-170,0],[0,-150],[260,0]].map(z=>o.foe(...z));for(const z of L){z.sp=.01;z.stunT=99}const v0=T.abilGuard(p),h0=q.hp,f0=far.hp;o.act('ability');ok(T.treeOn(p)&&p.abil.done&&near(p.abilT,90*T.cdMulOf(p),.02),'Great Tree: C makes her a tree, and the wait is 90 seconds');ok(near(T.abilGuard(p),v0*.5,.001),'she takes half the damage');
  const x=p.x,y=p.y;p.input=Object.assign({},p.input,{x:1,y:0});o.tick(15);p.actions.push({n:'dash'});o.tick(5);g.p=p;T.jumpOff(p);ok(p.x===x&&p.y===y&&!(p.dashT>0)&&!(p.lz>0),'she cannot walk, dodge or jump');ok(L.every(z=>o.n(z)===0),'without the button the branches are still');
  p.input=Object.assign({},p.input,{x:0,l:true});o.tick(1);ok(L.slice(0,3).every(z=>near(o.n(z),2.5,.2))&&o.n(L[3])===0,'attack: the branches hit all around, +3 ('+o.n(L[0]).toFixed(2)+')');const n1=o.n(L[0]);o.tick(44);ok(o.n(L[0])>n1*2.5&&!(p.chg>0),'and go on while the button is held ('+(o.n(L[0])/n1).toFixed(1)+' in a second and a half)');
  p.input=Object.assign({},p.input,{l:false});o.act('ability');ok(T.treeOn(p),'a second press does not end it');let t=67;while(p.abil&&t++<400)o.tick(1);ok(t>232&&t<244,'8 seconds long ('+(t/30).toFixed(1)+')');ok(near((q.hp-h0)/q.s.maxHp,.4,.16)&&far.hp-f0<far.s.maxHp*.05,'friends under the leaves get 5% life each second ('+Math.round((q.hp-h0)/q.s.maxHp*100)+'%), those outside nothing');p.input=Object.assign({},p.input,{x:1,y:0});o.tick(15);ok(p.x>x+20,'then she walks again')}
 {const o=field('Druid');o.act('ability');o.g.p=o.p;T.playerDown(o.p);ok(!o.p.abil&&!T.treeOn(o.p),'she falls: no tree is left')}
 {const o=field('Druid'),{p}=o;p.rideWith=9;o.act('ability');ok(!p.abil&&!(p.abilT>0),'not while she rides along, and nothing is used up');p.rideWith=0}
 {const Q=duel('Guardian','Druid'),{a,b}=Q;Q.put(60);b.actions.push({n:'ability'});Q.tick(2);ok(T.treeOn(b),'warzone: a tree');const x=b.x,E=Q.E;E.kx=900;Q.tick(8,()=>{b.inv=0});ok(Math.abs(b.x-x)<.01,'warzone: nothing pushes it');a.hp=a.s.maxHp;b.input=Object.assign({},b.input,{l:true});Q.tick(6,()=>{a.inv=0});ok(a.hp<a.s.maxHp,'warzone: its branches hurt an opponent')}

 /* ---- Swarm Queen ---- */
 {const a=tap('Swarm Queen',150);ok(a.o.n(a.e)>1.1&&a.e.psnD>0||a.o.n(a.e)>1.5,'Swarm Queen: a bee, +1 ('+a.o.n(a.e).toFixed(2)+')');const o=field('Swarm Queen'),e=o.foe(120,0);e.sp=.01;o.p.face=0;o.g.p=o.p;o.p.mana=99;T.doAttack();let top=0;o.tick(20,()=>{top=Math.max(top,e.psnT||0)});ok(top>1.8&&top<=2,'it poisons for 2 seconds');
  const B=heldAt('Swarm Queen',1,[[200,0]]),N=heldAt('Swarm Queen',2,[[200,0]],300,14),R=heldAt('Swarm Queen',3,[[120,0],[-120,0],[230,0]],300,3);ok(B.S.length===3&&B.S.every(s=>s.fx==='bee')&&near(B.n[0],2.4*2,.2)&&!(B.F[0].psnT>0),'blue: 3 bees, +2 ('+B.n[0].toFixed(1)+')');ok(N.S.length===6&&near(N.n[0],2.4*4,.2)&&N.F[0].psnT>2.5&&N.F[0].psnT<=3,'green: 6 bees, +4, poison for 3 seconds ('+N.n[0].toFixed(1)+')');ok(near(R.n[0],2.4*5,.2)&&near(R.n[1],2.4*5,.2)&&R.n[2]===0&&/hiveburst/.test(R.fx),'red: the hive bursts all around, +5 ('+R.n[0].toFixed(1)+')')}
 {const o=field('Swarm Queen'),{p,g}=o,e=o.foe(70,0),far=o.foe(0,300);for(const z of [e,far]){z.sp=.01;z.stunT=99}g.p=p;const v0=T.sigSpeed(p);o.act('ability');ok(T.beesOn(p)&&p.abil.done&&near(T.sigSpeed(p)/v0,2.5,.01),'Body of Bees: +3 speed');o.tick(3);ok(near(o.n(e),2.5*1.15/* the poison's first bite comes with the sting */,.11)&&e.psnT>1.7&&o.n(far)===0,'whoever she passes is stung, +3, and poisoned ('+o.n(e).toFixed(2)+')');const one=o.n(e);o.tick(18);ok(o.n(e)<one*1.6,'not again at once');o.tick(14);ok(o.n(e)>one*1.7,'but again after a second');
  p.input=Object.assign({},p.input,{l:true});g.shots=[];o.tick(20);ok(!g.shots.some(s=>s.from==='p')&&!(p.chg>0),'she cannot shoot');p.input=Object.assign({},p.input,{l:false});p.inv=0;const h=p.hp=p.s.maxHp*.6;g.shots=[{x:p.x-60,y:p.y-22,vx:400,vy:0,r:6,from:'e',life:2,dmg:50,small:true}];o.tick(10);ok(p.hp>=h&&g.shots.length===1&&g.shots[0].x>p.x+30,'a shot goes right through her');g.p=p;T.hurtPlayer(50);ok(p.hp>=h,'and so does a blow');
  let t=68;while(p.abil&&t++<300)o.tick(1);ok(t>144&&t<156,'5 seconds long ('+(t/30).toFixed(1)+')');p.inv=0;g.p=p;T.hurtPlayer(50);ok(p.hp<p.s.maxHp*.999,'then she can be hurt again')}
 {const o=field('Swarm Queen'),{p,g}=o,q=pal(o,'Detective',30,0),two=pal(o,'Ranger',60,0);for(const z of [q,two]){g.p=z;T.playerDown(z)}g.p=p;const d0=q.deadT;o.act('ability');o.tick(2);ok(p.abil.c===q.id||p.abil.c===two.id,'over a fallen friend the bees lift them');const c=p.abil.c===q.id?q:two,other=c===q?two:q,x=p.x;p.input=Object.assign({},p.input,{x:-1,y:0});const b0=c.deadT;o.tick(40);ok(p.x<x-150&&Math.hypot(c.x-p.x,c.y-p.y)<26&&Math.abs(c.deadT-b0)<.1&&other.deadT<d0-.5,'carry them along, and they bleed no further up there ('+[x-p.x,Math.hypot(c.x-p.x,c.y-p.y),c.deadT-b0,other.deadT-d0].map(v=>v.toFixed(2))+')');ok(Math.hypot(other.x-c.x,other.y-c.y)>100,'one friend at a time');p.input=Object.assign({},p.input,{x:0,y:0});let t=0;while(p.abil&&t++<300)o.tick(1);ok(c.deadT>0&&!T.blocked(c.x,c.y,10)&&Math.hypot(c.x-p.x,c.y-p.y)<60,'and set them down where there is room');const y=c.y;p.input=Object.assign({},p.input,{y:1});o.tick(20);ok(Math.abs(c.y-y)<30,'after that they stay there')}
 {const o=field('Swarm Queen'),{p,g}=o,q=pal(o,'Detective',30,0);g.p=q;T.playerDown(q);g.p=p;o.act('ability');o.tick(3);g.p=p;T.playerDown(p);ok(!p.abil&&q.deadT>0,'she falls: her friend is set down too')}
 {const Q=duel('Guardian','Swarm Queen'),{a,b}=Q;Q.put(60);b.actions.push({n:'ability'});Q.tick(1);ok(T.beesOn(b)&&b.abil.t>2.8&&b.abil.t<=3,'warzone: 3 seconds');const h=b.hp=b.s.maxHp;T.pvpAs(a,()=>T.pvpHit(Q.E,500,0,0,true));ok(b.hp===h,'warzone: a blow goes through her');a.hp=a.s.maxHp;let t=1;while(b.abil&&t++<200)Q.tick(1);ok(a.hp<a.s.maxHp&&t<96,'warzone: and she stings');const z=four('Swarm Queen','Detective','Guardian','Ranger');z.put([0,0],[500,0],[20,0],[500,90]);T.pvpAs(z.d,()=>T.pvpDown(z.c,z.d));z.a.actions.push({n:'ability'});z.tick(3);ok(!z.a.abil.c,'warzone: nobody is carried')}

 /* ---- Phantom ---- */
 {const a=tap('Phantom',150);ok(near(a.o.n(a.e),1.5*T.WEAPONS.orb.tap,.15),'Phantom: a ghost orb, +1 ('+a.o.n(a.e).toFixed(2)+')');const o=field('Phantom'),L=[100,170,240].map(x=>o.foe(x,0));for(const z of L){z.sp=.01;z.stunT=99}o.g.p=o.p;o.p.face=0;o.p.mana=99;T.doAttack();o.tick(30);ok(L.every(z=>near(o.n(z),1.5*T.WEAPONS.orb.tap,.15)),'it goes through all of them, and hits each one once');
  const B=heldAt('Phantom',1,[[90,0],[-90,0]],300,1),N=heldAt('Phantom',2,[[120,0],[220,0],[320,0]],300,20),R=heldAt('Phantom',3,[[140,0],[-140,0],[260,0]],300,2);ok(near(B.n[0],2.4*2,.2)&&B.n[1]===0&&B.F[0].slowT>.9,'blue: a cold touch, +2, slows ('+B.n[0].toFixed(1)+')');ok(N.S.length===1&&N.n.every(v=>near(v,2.4*4,.2))&&N.F[2].slowT>1.3,'green: a bigger orb through the whole line, +4, slows for 2 seconds ('+N.n.map(v=>v.toFixed(1))+')');ok(near(R.n[0],2.4*5,.2)&&near(R.n[1],2.4*5,.2)&&R.n[2]===0&&R.F[0].weakT>2.8&&R.F[0].weakT<=3&&!(R.F[2].weakT>0),'red: a scream all around, +5, and they are weak for 3 seconds ('+R.n[0].toFixed(1)+')')}
 /* Warzone's balance (Z-352) */
 {const E=T.VERSUS.even,L=T.VERSUS.life,A=Object.keys(T.ABILITIES);ok(A.every(c=>E[c]>=.45&&E[c]<=1.6)&&Object.keys(L).every(c=>A.includes(c)&&L[c]>=.8&&L[c]<=1.25),'warzone: every character has a strength from .45 to 1.6, and nobody has more than a quarter more life');
  const Q=duel('Void Empress','Guardian'),{a,b}=Q;Q.put(160);a.input=Object.assign({},a.input,{ax:b.x,ay:b.y});T.pvpAs(a,()=>{Q.g.p=a;T.ABILITY_FIRE.voidfield(a,{r:270},{x:b.x,y:b.y},0)});ok(a.voidF&&a.voidF.t<=2&&a.voidF.left===4,'warzone: the Void Field holds 2 seconds and strikes 4 times at level 10');
  const s1=field('Void Empress');s1.p.lvl=10;s1.g.p=s1.p;s1.foe(100,0);T.ABILITY_FIRE.voidfield(s1.p,{r:270},{x:s1.p.x,y:s1.p.y},0);ok(s1.p.voidF.t===5&&s1.p.voidF.left===10,'elsewhere it is 5 seconds and 10 strikes, as before');
  const I=duel('Inventor','Guardian');I.put(200);I.act('ability',1);for(let i=0;i<40&&!I.g.players.some(q=>q.summon);i++)I.tick(1);const al=I.g.players.find(q=>q.summon);ok(al&&al.summonT<=6&&al.summonT>4,'warzone: the Cyborg ally stays 6 seconds');
  const lf=c=>duel(c,'Guardian').a.s.maxHp,pr=lf('Prodigy'),k=L.Prodigy;L.Prodigy=1;ok(near(pr/lf('Prodigy'),k,.01),'warzone: the Prodigy has a quarter more life');L.Prodigy=k}
 {const o=field('Phantom'),{p,g}=o,e=o.foe(40,0);const blow=w=>{let s=0;for(let i=0;i<40;i++){e.weakT=w?9:0;e.stunT=0;e.cd=0;e.wind=.001;e.ang=Math.PI;e.sp=.01;e.dmg=40;e.x=p.x+30;e.y=p.y;p.inv=0;p.hp=p.s.maxHp;g.p=p;T.foeTurn(e,.05);s+=p.s.maxHp-p.hp}return s},a=blow(0),b=blow(1);ok(a>0&&near(b/a,.7,.06),'a weak enemy hits 30% weaker ('+(b/a).toFixed(2)+')');e.weakT=1;for(let i=0;i<25;i++)T.foeTurn(e,.05);ok(!(e.weakT>0),'until it wears off')}
 {const o=field('Phantom'),{p,g}=o;o.act('ability');ok(!p.abil&&!(p.abilT>0),'Possession: with nobody near nothing happens, and no wait is used');const e=o.foe(200,40),n=o.foe(300,0),far=o.foe(0,420);for(const z of o.L){z.sp=.01;z.stunT=99}e.hp=5000;g.p=p;const d0=T.basicHit(p),ex=e.x,ey=e.y;p.actions.push({n:'ability'});o.L=o.L.filter(z=>z!==e);g.enemies=[e,...o.L];s.step(o.r,DT);T.enter(o.r);g.p=p;
  ok(T.hostOn(p)&&!g.enemies.includes(e)&&Math.hypot(p.x-ex,p.y-ey)<20&&p.abil.as.name===e.name&&p.abil.as.ah===e.ah&&T.HOST.get(p)===e,'she flies into the nearest enemy and looks like it');ok(near(T.basicHit(p)/d0,2.5,.01),'with +3 attack');ok(p.abilT>58*T.cdMulOf(p),'and the wait');p.cd.slash=0;p.face=0;p.mana=99;T.doAttack();ok(g.shots.some(s=>s.from==='p'),'she attacks as herself');g.shots=[];n.x=p.x+100;n.y=p.y;const h=n.hp;
  p.actions.push({n:'ability'});for(let i=0;i<14;i++){g.enemies=[...o.L,...g.enemies.filter(z=>z===e&&!z.dead)];p.s.crit=-1;s.step(o.r,DT);o.r.ev.length=0;T.enter(o.r);g.p=p}ok(!p.abil&&e.dead&&!T.HOST.has(p),'C again: she jumps out, and the body is gone');ok(near((h-n.hp)/o.one,7,.2)&&o.n(far)===0,'it bursts, +7 around it ('+((h-n.hp)/o.one).toFixed(1)+')')}
 {const go=(more,end)=>{const o=field('Phantom'),{p,g}=o,e=T.spawnMob(0,{x:p.x+100,y:p.y},true);Object.assign(e,{hp:7777,maxHp:9000,sp:.01,cd:99,reactAt:1e9},more||{});o.L=[];g.enemies=[e];p.actions.push({n:'ability'});s.step(o.r,DT);T.enter(o.r);g.p=p;const on=T.hostOn(p);const run=k=>{for(let i=0;i<k;i++){s.step(o.r,DT);o.r.ev.length=0;T.enter(o.r);g.p=p;g.enemies=g.enemies.filter(z=>z===e);p.inv=1}};return{o,p,g,e,on,run}};
  const a=go();let t=1;while(a.p.abil&&t++<400)a.run(1);ok(a.on&&t>232&&t<244&&a.g.enemies.includes(a.e)&&a.e.hp===7777&&a.e.stunT>1,'after 8 seconds the enemy is itself again, with the life it had, dazed for a moment ('+(t/30).toFixed(1)+')');
  const b=go();b.g.p=b.p;T.playerDown(b.p);ok(b.on&&b.g.enemies.includes(b.e)&&!b.e.dead&&!T.HOST.has(b.p),'she falls: the enemy is back');
  const c=go({vill:true,hp:1e7,maxHp:1e7});c.p.actions.push({n:'ability'});c.run(14);ok(c.on&&!c.e.dead&&c.e.hp<1e7&&c.e.stunT>0,'a villain lives through the burst, hurt and dazed');
  const q=go({sq:'elite'});ok(!q.on&&!(q.p.abilT>0),'one that a task is about is left alone');
  const w=go(),gs=w.g.swarm;w.g.swarm={wave:1,left:0,total:1,spawned:1,spawnT:9,breakT:0,over:false,overT:0};w.g.enemies=[];w.run(2);ok(w.g.swarm.breakT===0&&w.g.swarm.left===1,'in the Swarm a wave is not over while she is in its last enemy');w.g.swarm=gs;
  const r=go();T.sim||0;r.o.r.ev.length=0;s.removePlayer?0:0;T.foesForget(r.p);ok(r.on,'taken over');}
 {const o=bossIn('Phantom',200),{b,p}=o;b.hp=b.maxHp=1e7;o.act('ability');ok(!p.abil&&b.weakT>4.8&&b.weakT<=5&&p.abilT>58*T.cdMulOf(p),'a boss cannot be taken over: it hits 30% weaker for 5 seconds');ok(T.weakK(b)===.7,'by 30%')}
 {const Q=duel('Phantom','Guardian'),{a,b}=Q;Q.put(200);a.actions.push({n:'ability'});Q.tick(1);ok(!a.abil&&b.weakT>4.8,'warzone: an opponent is not taken over, but weak for 5 seconds');const E=T.pvpFoe(a),hit=w=>{let s=0;for(let i=0;i<60;i++){b.weakT=w;a.inv=0;a.hp=a.s.maxHp;b.s.crit=-1;Q.g.t+=1.1;T.pvpAs(b,()=>T.pvpHit(E,40,0,0,false));s+=a.s.maxHp-a.hp}return s},h0=hit(0),h1=hit(5);ok(h0>0&&near(h1/h0,.7,.04),'warzone: their hits do 30% less ('+(h1/h0).toFixed(2)+')');b.weakT=5;T.cleanse(b);ok(!(b.weakT>0),'what takes away poison and stuns takes this away too');b.weakT=0;T.perkStart(b,'HexShield');a.abilT=0;a.actions.push({n:'ability'});Q.tick(1);ok(!(b.weakT>0),'warzone: the Hex Shield stops it')}

 /* ---- all three ---- */
 {const o=field('Mirror Jester'),{p}=o;for(const c of ['Druid','Swarm Queen']){p.cop=c;p.copT=20;p.abil=null;p.abilT=0;o.act('ability');ok(p.abil&&p.abil.fx===T.ABILITIES[c].fx,'the Mirror Jester can copy '+T.ABILITIES[c].n)}}
 {const {snapshot,newClient}=require('./sync'),o=field('Phantom'),q=pal(o,'Detective',60,0),e=T.spawnMob(0,{x:o.p.x+80,y:o.p.y},false);o.L=[];o.g.enemies=[e];o.g.p=o.p;o.p.actions.push({n:'ability'});s.step(o.r,DT);T.enter(o.r);const z=snapshot(o.r,q,newClient(),1),P=z.p[0].find(v=>v.id===o.p.id),A=JSON.parse(P.abil);ok(A.as&&A.as.name===e.name&&!(z.e&&z.e[0].some(v=>v.id===e.id)),'online: the others see which enemy she is, and that enemy is not there')}
 {const bad=[];for(const c of ['Druid','Swarm Queen','Phantom']){const o=four(c,'Guardian'),{a,b,c:m,d}=o;o.put([0,0],[90,0],[-60,40],[200,80]);a.ai=1;let used=0;for(let i=0;i<60&&!used;i++)o.tick(30,()=>{for(const q of [a,b,m,d]){q.hp=q.s.maxHp;q.deadT=q.respawnT=0}if(a.abilT>0)used=1;b.x=a.x+90;b.y=a.y});if(!used)bad.push(c)}ok(!bad.length,'warzone: AI players use all three'+(bad.length?' (not '+bad.join(', ')+')':''))}
 ok(['tree','bees','possess'].every(f=>T.ABILITY_FX[f].d.length<380&&T.KIT_ARM[f]),'step 7: every one has its text');
 ok(Object.keys(T.ABILITIES).every(c=>!['pool','blitz','hook','roar','mark','pierce'].includes(T.ABILITIES[c].fx)),'nobody has an old ability any more');
}

/* the other eight, and how they meet (part C of the owner's list, by the number of each rule) */
{const P=T.PERKS.list,R_=T.PERK_RULES,DT=1/30,duel=(pa,pb,ca='Guardian',cb='Demon Knight',gap=150)=>{const r={};s.versusRoom(r,{mode:'tdm',size:1,stage:2,players:[{char:ca,name:'A',tm:1,perk:pa},{char:cb,name:'B',tm:2,perk:pb}],fac:['Heroes','Villains']});T.enter(r);const g=G(),[a,b]=g.players;g.pvp.st='play';g.pvp.t=300;
   const o={r,g,a,b,E:T.pvpFoe(b),A:T.pvpFoe(a),ev:[],put(d=gap){flat(g.arena.x,g.arena.y,12,12);a.x=g.arena.x-d/2;a.y=g.arena.y;b.x=g.arena.x+d/2;b.y=g.arena.y;o.aim()},aim(){a.input=Object.assign({},a.input,{x:0,y:0,l:false,r:false,ax:b.x,ay:b.y-22});b.input=Object.assign({},b.input,{x:0,y:0,l:false,r:false,ax:a.x,ay:a.y-22})},
    tick(k=1,f){for(let i=0;i<k;i++){if(f)f(i);s.step(r,DT);for(const v of r.ev)o.ev.push(v.e);r.ev.length=0;T.enter(r)}},use(p){p.perkT=0;p.actions=p.actions||[];p.actions.push({n:'perk'});o.tick(1)},ready(){for(const q of [a,b]){q.inv=0;q.hp=q.s.maxHp;q.ccRest=0;q.stunT=0;q.rage=0;T.perkClear(q);if(q.pb)T.perkEnd(q,'LaneSpring')}}};
   o.put();o.tick(2);o.put();o.ready();return o},
  solo=(ch,perk,more)=>{const r=mk(),p=s.createRoom(r,ch,null,'P',{perk}),q=(more||[]).map(c=>s.addPlayer(r,c,null,'Q',''));T.enter(r);const g=G();g.enemies=[];g.npcs=[];g.spawnT=g.villT=1e9;g.p=p;p.x=60*40;p.y=50*40;flat(p.x,p.y,14,14);q.forEach((v,i)=>{v.x=p.x+40;v.y=p.y+30*i});const o={r,g,p,q,e:[],ev:[],tick(k=1,f){for(let i=0;i<k;i++){g.enemies=o.e.filter(e=>!e.dead);if(f)f(i);s.step(r,DT);for(const v of r.ev)o.ev.push(v.e);r.ev.length=0;T.enter(r);g.p=p}},use(){p.perkT=0;p.actions.push({n:'perk'});o.tick(1)}};return o},
  near=(a,b,k=.02)=>Math.abs(a-b)<=k*Math.max(1,Math.abs(b));

 // 1: the Slip Key breaks a stun after a second, the Dizzy Star's and any other, and opens one's own ice
 {const o=duel('DizzyStar','SlipKey'),{a,b}=o;o.use(a);ok(a.px.DizzyStar&&!(b.stunT>0),'dizzy star: it flies first');o.tick(14);ok(b.stunT>2.5&&b.dz>0&&b.stunT<=3,'dizzy star: and stuns for 3 seconds ('+b.stunT.toFixed(2)+' left)');const x=b.x;b.input.x=1;b.input.l=true;o.tick(5);ok(Math.abs(b.x-x)<.01,'rule 7: a stunned player stands still');
  o.use(b);ok(b.px&&b.px.SlipKey,'rule 7: the Slip Key works in a stun');o.tick(26);ok(b.stunT>0,'rule 1: still stunned just before the second is over');o.tick(6);ok(!(b.stunT>0)&&!b.dz&&!b.px,'rule 1: free 1 second after the key');const x1=b.x;o.tick(6);ok(b.x>x1+5,'rule 1: and walking again');b.input.l=false;
  const c=o.g.t+T.VERSUS.ccRest;ok(b.ccRest>o.g.t+2&&b.ccRest<=c+.01,'dizzy star: after it nobody can stun them for 3 seconds');T.pvpFoe(b).stunT=2;o.tick(1);ok(!(b.stunT>0),'dizzy star: no other stun does');a.perkT=0;o.put();o.use(a);o.tick(14);ok(!(b.stunT>0),'dizzy star: nor a second star');
  for(const k of ['stunT','webT','grabT','possT']){const q=solo('Detective','SlipKey',['Guardian']);q.p[k]=9;q.use();q.tick(20);assert.ok(q.p[k]>0,k+' too early');q.tick(12);assert.ok(!(q.p[k]>0),k)}ok(true,'rule 1: any other stun too: webs, grabs and a possessed walk');
  const q=solo('Detective','SlipKey');T.perkStart(q.p,'FrostGlobe');q.tick(2);q.use();ok(q.p.px.SlipKey&&q.p.px.FrostGlobe,'rule 7: the key works inside the ice');q.tick(31);ok(!q.p.px&&!(q.p.stunT>0),'rule 7: and opens it early');
  const h=duel('','SlipKey','Beastmaster');h.b.pfr=h.g.t+1;h.a.abil={armed:0};ok(T.pvpHold(h.a,h.E)===false,'rule 1: whoever held them has to let go')}
 // the star in co-op: enemies, bosses by the rule of the game, nobody in range
 {const o=solo('Detective','DizzyStar'),p=o.p;o.use();ok(!p.px&&p.perkT===0,'dizzy star: without a target it is not spent');const e=T.spawnMob(0,{x:p.x+150,y:p.y},false);e.hp=e.maxHp=1e6;o.e=[e];p.input.ax=e.x;p.input.ay=e.y;o.use();o.tick(14);ok(e.stunT>2.5&&e.stunT<=3&&e.dz>0,'dizzy star: 3 seconds on an enemy');ok(o.ev.some(v=>v[0]==='f'&&v[1].k==='perkstar')&&o.ev.some(v=>v[0]==='c'&&v[2]==='perkthrow'),'dizzy star: everybody sees and hears the throw');
  const x=e.x,y=e.y;o.tick(60);ok(Math.hypot(e.x-x,e.y-y)<1,'dizzy star: it does not move');o.tick(40);ok(!(e.stunT>0)&&!e.dz,'dizzy star: over after 3 seconds');const q=solo('Detective','DizzyStar');q.g.shadeDone=true;q.p.x=q.g.gate.x;q.p.y=q.g.gate.y;T.summonBoss();const b=q.g.boss;q.e=[b];q.p.x=b.x-150;q.p.y=b.y;flat(b.x,b.y);q.p.input=Object.assign({},q.p.input,{ax:b.x,ay:b.y});T.perkStart(q.p,'DizzyStar');let top=0;q.tick(14,()=>{q.p.inv=9;top=Math.max(top,b.stunT||0)});ok(top>.7&&top<=.9,'dizzy star: a boss keeps the rule for bosses ('+top.toFixed(2)+' s)')}
 // 2: the ice stops everything, and the beam ends at it
 {const o=duel('PrismLens','FrostGlobe'),{a,b,g}=o;o.use(b);ok(b.px.FrostGlobe&&b.stunT>0,'frost globe: the ice holds its own player');const h=b.hp;T.pvpAs(a,()=>{g.p=a;T.hitEnemy(o.E,400,0,0,true);o.E.hp-=200});T.enter(o.r);ok(b.hp===h,'rule 2: no blow gets in');T.pvpAs(a,()=>{a.ult={t:0};g.p=a;T.hitEnemy(o.E,900,0,0,true);a.ult=null});T.enter(o.r);ok(b.hp===h,'rule 2: nor an ultimate');
  o.E.stunT=o.E.frozenT=2;o.tick(1);ok(b.stunT<=.13&&!(o.E.stunT>0),'rule 2: nor a stun');a.perk='DizzyStar';o.use(a);o.tick(14);ok(!b.dz&&b.stunT<=.13,'rule 2: nor the Dizzy Star');T.perkClear(b);
  a.perk='PrismLens';o.ready();o.put(200);T.perkStart(b,'FrostGlobe');o.use(a);o.tick(12);ok(b.hp===b.s.maxHp&&a.pr>120&&a.pr<200,'rule 2: the beam ends at the ice ('+a.pr+' of '+P.PrismLens.len+' units)');ok(o.ev.some(v=>v[0]==='c'&&v[2]==='perkhit'&&v[5]==='FrostGlobe'),'rule 2: and is heard on it')}
 {const r={};s.versusRoom(r,{mode:'tdm',size:2,stage:2,players:['Guardian','Demon Knight','Ranger','Blood Reaper'].map((c,i)=>({char:c,name:'W'+i,tm:i%2+1,perk:i?'':'PrismLens'})),fac:['Heroes','Villains']});T.enter(r);const g=G(),[a,b,c,d]=g.players;g.pvp.st='play';g.pvp.t=300;const A=g.arena;flat(A.x,A.y,14,12);const put=()=>{[[a,-150],[b,0],[d,120]].forEach(([q,x])=>{q.x=A.x+x;q.y=A.y;q.inv=0;q.input=Object.assign({},q.input,{x:0,y:0,l:false,ax:A.x+300,ay:A.y-22})});c.x=A.x;c.y=A.y+300;c.inv=9};
  const run=ice=>{T.enter(r);for(const q of g.players){T.perkClear(q);q.hp=q.s.maxHp}put();if(ice)T.perkStart(b,'FrostGlobe');a.perkT=0;a.actions.push({n:'perk'});for(let i=0;i<20;i++){put();s.step(r,DT);r.ev.length=0;T.enter(r)}return[b.s.maxHp-b.hp,d.s.maxHp-d.hp]};const no=run(false),yes=run(true);
  ok(no[0]>0&&no[1]>0,'prism lens: it goes on through one opponent to the next');ok(yes[0]===0&&yes[1]===0,'rule 2: whoever stands behind the ice is safe')}
 // 3, 4, 5: beam and star against the shield and the turtle
 {const bite=(perk,guard)=>{const o=duel('PrismLens',perk),{a,b}=o;if(perk)T.perkStart(b,perk);if(guard)b.input.r=true;const h=b.hp;o.use(a);for(let i=0;i<61;i++){o.put();if(guard)b.input.r=true;b.inv=0;a.s.crit=0;o.tick(1)}return{hurt:h-b.hp,o}};
  const no=bite(''),sh=bite('HexShield'),tu=bite('TurtleGuard'),gu=bite('',true);ok(no.hurt>0&&near(sh.hurt,no.hurt,.08),'rule 3: the beam goes through the Hex Shield at full damage ('+sh.hurt.toFixed(0)+' and '+no.hurt.toFixed(0)+')');ok(!sh.o.ev.some(v=>v[0]==='c'&&v[2]==='perkhit'),'rule 3: and the shield does not ring for it');
  ok(near(tu.hurt,no.hurt/2,.08),'rule 5: the turtle halves the beam ('+tu.hurt.toFixed(0)+')');ok(near(gu.hurt,no.hurt,.08),'prism lens: it goes through a raised shield too');
  const o=sh.o,{a,b,g}=o;o.ready();T.perkStart(b,'HexShield');T.perkStart(a,'PrismLens');const h=b.hp;o.put();T.pvpAs(a,()=>{g.p=a;T.hitEnemy(o.E,400,0,0)});T.enter(o.r);ok(b.hp===h,'rule 3: the shield stays up against everything else');
  o.ready();a.perk='DizzyStar';T.perkStart(b,'HexShield');o.ev.length=0;o.use(a);const wait=a.perkT;o.tick(14);ok(!(b.stunT>0)&&!b.dz&&wait>5,'rule 4: the shield blocks the Dizzy Star, and the star is used up');ok(o.ev.some(v=>v[0]==='c'&&v[2]==='perkhit'&&v[5]==='HexShield'),'rule 4: the shield rings');
  o.ready();T.perkStart(b,'TurtleGuard');o.use(a);o.tick(14);ok(b.stunT>2,'rule 5: the turtle does not stop a stun')}
 // 6 and 12 between two players: the turtle counts for what the shield lets through, or once it is over
 {const o=duel('',''),{a,b,g}=o,blow=beam=>{let sum=0;for(let i=0;i<40;i++){b.hp=b.s.maxHp;b.inv=0;a.s.crit=0;o.g.t+=2;T.perkBy(beam?'PrismLens':'');T.pvpAs(a,()=>{g.p=a;T.hitEnemy(o.E,60,0,0)});T.perkBy('');T.enter(o.r);sum+=b.s.maxHp-b.hp}return sum/40};const full=blow();T.perkStart(b,'TurtleGuard');const half=blow();T.perkStart(b,'HexShield');const none=blow(),beam=blow(true);T.perkEnd(b,'HexShield');const after=blow();T.perkStart(b,'FrostGlobe');const ice=blow(true);
  ok(near(half,full/2,.05)&&none===0&&near(after,half,.05),'rule 6: shield and turtle do not add up, and the turtle counts once the shield is over');ok(near(beam,half,.05),'rule 6: it halves what gets past the shield');ok(ice===0,'rule 12: the ice is asked first, then the shield, then the turtle')}
 // 7: nothing but the key in a stun or in the ice
 for(const how of ['a stun','the ice']){const o=solo('Detective','ZoomWheel'),p=o.p,hold=()=>{if(how==='a stun')p.stunT=1;else if(!T.perkOn(p,'FrostGlobe'))T.perkStart(p,'FrostGlobe')};hold();o.tick(1);const x=p.x,y=p.y,e=T.spawnMob(0,{x:p.x+60,y:p.y},false);e.hp=e.maxHp=1e6;e.sp=0;o.e=[e];p.rage=100;p.abilT=0;const mana=p.cd.slash;
  p.input=Object.assign({},p.input,{x:1,y:1,l:true,ax:e.x,ay:e.y});for(const n of ['perk','ult','ability','dash'])p.actions.push({n});o.tick(20,()=>{hold();p.input.l=!p.input.l;e.stunT=1;e.x=x+60;e.y=y});ok(Math.hypot(p.x-x,p.y-y)<.01&&e.hp===1e6&&!p.px?.ZoomWheel&&!p.ult&&!p.abil&&!p.abilCast&&!(p.dashT>0),'rule 7: in '+how+' no step, no blow, no ultimate, no ability and no perk')}
 // 8: a stun or the ice ends the beam, everything else runs on
 for(const how of ['a stun','the ice']){const o=solo('Detective','PrismLens'),p=o.p;o.use();T.perkStart(p,'ZoomWheel');T.perkStart(p,'TurtleGuard');T.perkStart(p,'BlitzMetronome');o.tick(3);assert.ok(p.px.PrismLens&&p.pr>0);const was=p.pb.TurtleGuard;if(how==='a stun')p.stunT=1;else T.perkStart(p,'FrostGlobe');o.tick(3);ok(!p.px.PrismLens&&p.pr===undefined,'rule 8: '+how+" ends the player's own beam");ok(p.px.ZoomWheel&&p.px.TurtleGuard&&p.px.BlitzMetronome&&near(was-p.pb.TurtleGuard,3*DT,.001),'rule 8: the other perks keep running, and so does their time')}
 // 9: the well
 {const o=solo('Detective','CloverWell',['Guardian']),p=o.p,q=o.q[0],full=p.s.maxHp;for(const v of [p,q]){v.hp=v.s.maxHp*.3;v.s.lifeRegen=0}const at=[p.x,p.y],rest=()=>{const r0=[p.hp,q.hp];o.tick(30);return[p.hp-r0[0],q.hp-r0[1]]};const idle=rest();o.use();ok(p.pw&&Math.hypot(p.pw.x-at[0],p.pw.y-at[1])<2,'clover well: it lies where it was laid');const w=rest();ok(near((w[0]-idle[0])/full,.05,.004)&&near((w[1]-idle[1])/q.s.maxHp,.05,.004),'clover well: 5% of life a second, for a teammate too');
  p.stunT=2;const st=rest();p.stunT=0;T.perkStart(p,'FrostGlobe');const ic=rest();T.perkEnd(p,'FrostGlobe');ok(near(st[0],w[0])&&near(ic[0],w[0]),'rule 9: a stunned or frozen player is healed the same');T.perkStart(p,'CloverWell');T.perkStart(q,'CloverWell');const two=rest();ok(near(two[0],w[0]),'rule 9: two wells on one spot heal like one');ok(o.ev.some(v=>v[0]==='c'&&v[2]==='perktick'),'clover well: every second of healing is heard');
  p.x+=150;const out=rest();ok(near(out[0],idle[0],.3)&&p.pw.x===Math.round(at[0]),'clover well: it stays on the ground, and away from it nothing heals');
  const d=duel('CloverWell','');d.a.hp=d.a.s.maxHp*.5;d.b.hp=d.b.s.maxHp*.5;d.put(40);const h=[d.a.hp,d.b.hp];d.use(d.a);d.tick(30,()=>d.put(40));ok((d.a.hp-h[0])/d.a.s.maxHp>.04&&(d.b.hp-h[1])/d.b.s.maxHp<.02,"clover well: not for the other side");
  const c=solo('Detective','CloverWell');c.p.hp=c.p.s.maxHp*.2;c.p.s.lifeRegen=0;const h0=c.p.hp;c.use();c.tick(160);ok(!c.p.px&&!c.p.pw&&near((c.p.hp-h0)/c.p.s.maxHp,.25,.02),'clover well: a quarter of life in 5 seconds ('+Math.round((c.p.hp-h0)/c.p.s.maxHp*100)+'%)')}
 // 10: the spring
 {const jump=(ix,iy,more)=>{const o=solo('Detective','LaneSpring'),p=o.p;p.input=Object.assign({},p.input,{x:ix,y:iy,ax:p.x+300,ay:p.y-22});o.tick(2);p.input.x=p.input.y=0;const x=p.x,y=p.y;p.input.x=ix;p.input.y=iy;if(more)more(o);o.use();p.input.x=p.input.y=0;const mid=[];o.tick(34,i=>{if(i===14){mid.push(p.x-x,p.y-y);if(more&&more.mid)more.mid(o)}});return{x:p.x-x,y:p.y-y,mid,o}};
  const r=jump(0,0),u=jump(0,-1),d=jump(0,1);ok(near(r.y,170,.02)&&Math.abs(r.x)<2,'lane spring: standing, 170 units to the right ('+r.y.toFixed(0)+')');ok(u.y<-160&&d.y>160,'lane spring: otherwise to the side you walk to');ok(r.mid[1]>60&&r.mid[1]<110&&!r.o.p.px&&!r.o.p.jp,'lane spring: half way after half a second, over after one');
  const f=()=>{};f.mid=o=>{o.p.stunT=3};const st=jump(0,0,f);ok(near(st.y,170,.02)&&st.o.p.stunT>0,'rule 10: a stun does not stop a jump');const z=jump(0,0,o=>T.perkStart(o.p,'ZoomWheel'));ok(near(z.y,170,.02),'rule 10: the Zoom Wheel does not make it longer');
  const o=solo('Detective','LaneSpring'),p=o.p;o.use();o.tick(5);p.inv=0;p.hp=p.s.maxHp;const h=p.hp;T.hurtPlayer(50);ok(p.hp<h,'rule 10: it blocks nothing');
  const W=solo('Detective','LaneSpring'),q=W.p;q.input=Object.assign({},q.input,{ax:q.x+300,ay:q.y-22});const ty=(q.y/40|0)+3;for(let i=-3;i<=3;i++)for(let j=0;j<4;j++)W.g.w.map[(ty+j)*T.MW+((q.x/40|0)+i)]=1;q.input.y=1;W.tick(1);q.input.y=1;W.use();q.input.y=0;const y0=q.y;W.tick(34);ok(!T.blocked(q.x,q.y,q.r)&&q.y<ty*40&&q.y-y0<125,'rule 10: it ends before a wall, never inside one ('+Math.round(q.y-y0)+' units)');for(let i=-3;i<=3;i++)for(let j=0;j<4;j++)W.g.w.map[(ty+j)*T.MW+((q.x/40|0)+i)]=0}
 // 11: wheel and metronome together; the metronome is for ordinary attacks
 {const count=(ch,perks,pv,sec=2)=>{const o=solo(ch,perks[0]||''),p=o.p,e=T.spawnMob(0,{x:p.x+50,y:p.y},false);o.e=[e];e.hp=e.maxHp=1e7;p.input=Object.assign({},p.input,{ax:e.x,ay:pv?e.y:e.y-22,pv:!!pv});for(const k of perks)T.perkStart(p,k);let n=0,last=0;o.ev.length=0;const x=e.x,y=e.y;o.tick(Math.round(sec*30),i=>{e.x=x;e.y=y;e.stunT=9;p.mana=p.s.maxMana;p.stam=99;p.inv=9;p.input.l=perks.length?true:i%2===0;if(p.cd.slash>last+.02)n++;last=p.cd.slash});return{n,o,swing:o.ev.filter(v=>v[0]==='c'&&v[2]==='perkswing').length}};
  for(const ch of ['Detective','Sage','Demon Knight','Guardian']){const a=count(ch,[]),b=count(ch,['BlitzMetronome']);ok(b.n>=a.n*2.2&&b.swing>=b.n-1,'blitz metronome: '+ch+' strikes '+b.n+' times in 2 seconds, '+a.n+' without')}
  {/* and so does everybody, half of them as seen from above and half as in third person: what they do to one enemy in 2 seconds, against the same two seconds without */const slow=[];T.HERO_LIST.concat(T.VILLAIN_LIST).forEach((ch,i)=>{const run=m=>{const o=solo(ch,''),p=o.p,e=T.spawnMob(0,{x:p.x+60,y:p.y},false),x=e.x,y=e.y;o.e=[e];e.hp=e.maxHp=1e8;if(m)T.perkStart(p,'BlitzMetronome');
     o.tick(60,k=>{e.x=x;e.y=y;e.stunT=9;p.mana=p.s.maxMana;p.stam=99;p.inv=9;p.s.crit=0;p.input=Object.assign({},p.input,{ax:e.x,ay:i%2?e.y:e.y-22,pv:!!(i%2),l:m?true:k%2===0})});return 1e8-e.hp},q=run(true)/run(false);if(!(q>=2))slow.push(ch+' '+q.toFixed(1))});ok(!slow.length,'blitz metronome: all 40 hit at least twice as hard in its 2 seconds'+(slow.length?' (not '+slow.join(', ')+')':''))}
  const both=count('Detective',['BlitzMetronome','ZoomWheel']),one=count('Detective',['BlitzMetronome']);ok(Math.abs(both.n-one.n)<=1,'rule 11: the Zoom Wheel and the Blitz Metronome work at the same time');const q=solo('Detective','');T.perkStart(q.p,'ZoomWheel');const v=T.perkHaste(q.p);T.perkStart(q.p,'BlitzMetronome');ok(v===1&&near(T.perkHaste(q.p),T.plus(5))&&near(T.paceOf(q.p,false,false)/(()=>{const px=q.p.px;q.p.px=undefined;const w=T.paceOf(q.p,false,false);q.p.px=px;return w})(),T.plus(5)),'rule 11: +5 for the legs, +5 for the blows');
  q.p.timeBuffT=9;ok(near(T.perkHaste(q.p)*T.hasteOf(q.p),T.plus(5)),'blitz metronome: with something else that makes attacks faster it is still +5');
  const beam=m=>{const o=solo('Detective','PrismLens'),p=o.p,e=T.spawnMob(0,{x:p.x+200,y:p.y},false);o.e=[e];e.hp=e.maxHp=1e7;p.input=Object.assign({},p.input,{l:false,ax:e.x,ay:e.y-22});const x=e.x,y=e.y;if(m)T.perkStart(p,'BlitzMetronome');o.use();o.tick(64,()=>{e.x=x;e.y=y;e.stunT=9;e.statusT=0;p.s.crit=0});return(1e7-e.hp)/T.basicHit(p)},b0=beam(false),b1=beam(true);ok(near(b0,b1,.09),'rule 11: the metronome does not speed up the beam');ok(b0>4.5&&b0<7.5,'prism lens: about six ordinary hits in 2 seconds ('+b0.toFixed(1)+')')}
 // the walls, the tower and the table itself
 {const o=solo('Detective','PrismLens'),p=o.p;p.fz=T.WATCH.h;g_(o);function g_(o){o.g.p=p;T.doPerk()}ok(!p.px&&!p.perkT,'prism lens: not from the top of a watchtower, and it is not spent');p.fz=0;const tx=(p.x/40|0)+5,ty=p.y/40|0;for(let j=-2;j<=2;j++)o.g.w.map[(ty+j)*T.MW+tx]=1;p.input=Object.assign({},p.input,{ax:p.x+400,ay:p.y-22});o.use();o.tick(3);ok(p.pr>80&&p.pr<200,'prism lens: a wall ends it ('+p.pr+' units)');for(let j=-2;j<=2;j++)o.g.w.map[(ty+j)*T.MW+tx]=0;
  R_.metronome.beam=1;R_.spring.zoom=1;R_.wells=2;const z=solo('Detective','LaneSpring');z.p.input=Object.assign({},z.p.input,{ax:z.p.x+300,ay:z.p.y-22});T.perkStart(z.p,'ZoomWheel');const y=z.p.y;z.use();z.tick(34);ok(z.p.y-y>250,'the table: one line there changes a rule ('+Math.round(z.p.y-y)+' units with the wheel)');R_.metronome.beam=0;R_.spring.zoom=0;R_.wells=1}
 // on the wire: what others need to draw it
 {const {snapshot,newClient}=require('./sync'),o=solo('Detective','CloverWell',['Guardian']),see=()=>{const k=newClient(),z=snapshot(o.r,o.q[0],k,1);T.enter(o.r);return z.p[0].find(v=>v.id===o.p.id)};o.use();T.perkStart(o.p,'LaneSpring');T.perkStart(o.p,'PrismLens');o.tick(2);const w=see();ok(/"x":/.test(w.pw)&&/^\[/.test(w.jp)&&w.pr>0&&/PrismLens/.test(w.px),'online: the others are told where the well is, where the jump goes and how far the beam reaches')}
 // AI players in Warzone use every one of them
 {const o=duel('',''),{a,b,E,A}=o,bad=[];for(const id of Object.keys(P)){let on=0;for(let i=0;i<900&&!on;i++){b.perk=id;b.perkT=0;b.px=b.pb=undefined;b.stunT=id==='SlipKey'?1:0;b.hp=b.s.maxHp*.25;a.ccRest=0;if([60,150,300].some(d=>T.perkBot(b,A,d,true,true)))on=1}if(!on)bad.push(id)}b.stunT=0;ok(!bad.length,'warzone: AI players know when to use each of the ten'+bad.join(', '))}}

/* Z-330 to Z-334 (owner 2026-12-26): the ability guide with its small i, the Save button in Settings, night rides you can see in, Back to the title, the big Heroes and Villains switch.
   The guide's words are read from the page's own files and tried on all 40, on a keyboard and on a phone */
{const fs=require('fs'),path=require('path'),at=f=>fs.readFileSync(path.join(__dirname,'../src',f),'utf8'),g=at('abguide.js'),v=at('vslobby.js'),cut=n=>{const i=v.indexOf('const '+n+'={');return v.slice(i,v.indexOf('};',i)+2)};
 const make=touch=>new Function('T','touchMode','with(T){'+cut('VS_ATK')+cut('VS_ABL')+g.slice(g.indexOf('const AG_HOLD'),g.indexOf('const agRow'))+'return c=>[VS_ATK[c]||VS_ATK[weaponOf(c)],agHold(c),VS_ABL[c]||VS_ABL[ABILITIES[c].fx],agHow(c),agTimes(c).join(". ")]}')(T,touch),key=make(false),tap=make(true),all=[...T.HERO_LIST,...T.VILLAIN_LIST];
 const bad=all.filter(c=>[...key(c),...tap(c)].some(t=>typeof t!=='string'||t.length<8||t.length>130||/undefined|NaN|null/.test(t)));ok(all.length===40&&!bad.length,'the guide: all 40 have an attack, a held attack, an ability, how to use it and its times, each short'+(bad.length?' (not: '+bad.join(', ')+')':''));
 ok(all.every(c=>/C|E/.test(key(c)[3])&&!/Press|click/i.test(tap(c)[3])&&/tap/i.test(tap(c)[3])),'the guide: keys on a keyboard, buttons on a phone');
 const K=T.KITNUM;ok(key('Ranger')[3].includes(K.Ranger.pick+' seconds')&&key('Ranger')[4].includes(K.Ranger.t+' seconds')&&key('Detective')[4].includes(T.ABILITIES.Detective.dur+' seconds')&&key('Chronomancer')[1].includes(K.Chronomancer.held.join(', ').replace(/, (\d+)$/,' or $1'))&&all.filter(c=>c!=='Beastmaster').every(c=>key(c)[4].includes((T.ABILITIES[c].cd||T.SPECIAL_CD)+' seconds')),'the guide: its seconds are the ones the game uses');
 const sel=at('select.js'),pg=at('page.html'),st=at('story.js'),ui=at('ui.js'),se=at('settings.js'),rd=at('render.js'),R=T.RELAX;ok(/AG_BTN/.test(sel)&&/AG_BTN/.test(v)&&/guide:/.test(v),'the guide: its i stands by the character in Quick Game and in Warzone');
 ok(/id="setsave"/.test(se)&&/setSave/.test(se),'Settings: there is a Save button');ok(/id="mdback"/.test(pg)&&/\$\('mdback'\)\.onclick=toTitle/.test(st)&&/if\(b\)b\.click\(\);else toTitle\(\)/.test(ui),'the menu: Back and Escape lead to the title screen');
 ok(/CS_SIDE=\{hero:\['Heroes'/.test(sel)&&/class="cs-t /.test(sel),'choosing a character: the switch between heroes and villains is the large one');
 ok(R.clear.length===2&&R.clear.every(k=>k>=0&&k<=1)&&R.clear[0]<1&&/nv=G\.relax&&!VX\?n\*RELAX\.clear\[D3\?1:0\]:n/.test(rd),'night rides: Classic 2D shows less of the night, and Voxel all of it as before')}

console.log('\n'+n+' checks passed');
