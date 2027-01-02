/* Runs inside the same closure as src/game.js on the server.
   The rules stay exactly as written. Anything they do for the player's eyes and ears becomes an event sent to clients. */
let EV=[],CUR=null,nextId=1;
const ev=(e,x,y,to)=>EV.push({e,x,y,to});
const here=()=>G.p||{};
/* a sound goes to whoever is near, with the number of the player who is acting (SNDP), so a browser can make it softer the farther away they are; sfxMe only to p, sfxAll to everybody */
sfx=n=>{const p=here();ev(SNDP&&SNDP.id?['s',n,SNDP.id]:['s',n],p.x,p.y)};sfxMe=(p,n)=>ev(['s',n],undefined,undefined,p.id);sfxAll=n=>ev(['s',n]);
/* a weapon's or a voice's moment (cue in game.js): who (p, e or n and their number), what, the sound for browsers that have none of theirs, a number from 0 to 99 by which every
   browser picks the same version of it, who struck or what was struck, and for anybody but a player their name and place, since they may be gone from the picture by then */
let cueN=0;/* in a match the one who acts has only their own side in G.players: PVP_ALL is everybody (pvpAs) */
const cueRef=o=>!o?'':G.players.includes(o)||PVP_ALL&&PVP_ALL.includes(o)?'p'+o.id:o.id&&G.enemies.includes(o)?'e'+o.id:o.id&&G.npcs.includes(o)?'n'+o.id:'';
cue=(o,w,old,v,x,y)=>{const at=x===undefined?o||here():{x,y},r=cueRef(o),a=['c',r,w,old||0,cueN=(cueN+37)%100,v||0];if(r[0]!=='p'||x!==undefined)a.push(o&&r[0]!=='p'&&(o.kind==='boss'&&o.art||o.name)||0,Math.round(at.x),Math.round(at.y));ev(a,at.x,at.y)};
voice=t=>ev(['v',t],undefined,undefined,here().id);
/* the name of an ultimate, said by whoever does it: for everybody in the room */
ultSay=(p,n)=>ev(['u',p.id,n]);
tone=(...a)=>ev(['t',...a],undefined,undefined,here().id);
noiseHit=(...a)=>ev(['o',...a],undefined,undefined,here().id);
stinger=l=>ev(['g',l],undefined,undefined,here().id);
shake=v=>ev(['k',v],undefined,undefined,here().id);
quake=v=>ev(['k',v,1],undefined,undefined,here().id);
gunKick=v=>ev(['k',v,2],undefined,undefined,here().id);
achievementNotice=(p,id)=>ev(['achievement',id],undefined,undefined,p.id);
addLog=html=>ev(['l',html],undefined,undefined,here().id);
text=(x,y,s,c,big)=>{const z=upZ(x),e=['x',Math.round(x),Math.round(y),s,c,big?1:0];if(z)e.push(z);ev(e,x,y)};
burst=(x,y,c,n,sp=120)=>ev(['b',Math.round(x),Math.round(y),c,n,sp],x,y);
glowP=(x,y,c,n=1,sp=60,t=.4,s=3)=>ev(['w',Math.round(x),Math.round(y),c,n,sp,t,s],x,y);
bleed=(x,y,dx,dy,n)=>ev(['e',Math.round(x),Math.round(y),+dx.toFixed(2),+dy.toFixed(2),n],x,y);
addDecal=(x,y,r,pool,col)=>ev(['d',Math.round(x),Math.round(y),+r.toFixed(1),pool?1:0,typeof col==='string'?col.slice(0,7):''],x,y);
trail=()=>{};tickFx=()=>{};dirty=()=>{};audioOn=()=>{};writeSave=()=>{};
function setMode(m){if(m==='clear'&&CUR){CUR.cleared=true;ev(['clear',G.stage])}}

const roundDeep=o=>{for(const k in o){const v=o[k];if(typeof v==='number')o[k]=Math.round(v*100)/100}return o};
const SAVE_KEYS=['char','lvl','xp','gold','potions','fast','magic','stamina','gear','bag','weapons','weapon','weaponUpgrades','achievements','runBoons','skills','train','sp','kills','rage','bestCombo','maxStage','beaten','swarmBest'];

/* Input and actions from the network take effect at the start of that player's own turn */
applyInput=p=>{const i=p.input;joy.on=true;joy.dx=i.x;joy.dy=i.y;mouse.x=i.ax;mouse.y=i.ay;mouse.left=i.l;mouse.right=i.r;sprintKey=!!i.sp;p.pov=!!i.pv;p.la=typeof i.la==='number'&&isFinite(i.la)?clamp(i.la,0,LOB.max):0;
  const q=p.actions;p.actions=[];for(const a of q){if(!(p.deadT>0||p.respawnT>0)&&!(p.cl&&!CLIMB_OK.has(a.n))&&Object.prototype.hasOwnProperty.call(ACTIONS,a.n))ACTIONS[a.n](p,a.v)}};
const ACTIONS={
  /* the perk they brought (doPerk checks that they have one, that it is ready and that nothing holds them) */
  perk:()=>doPerk(),
  /* side quests: accept one offered on this stage (the id is checked against the stage's own list) */
  quest:(p,v)=>{if(typeof v==='string'&&v.length<12)sideAccept(v)},
  /* the secret stash's gun: take it when standing by it, drop it when holding it (gunUse checks both) */
  gun:()=>gunUse(),
  /* a pin on the map for the party to see (setPin checks the place) */
  pin:(p,v)=>{setPin(p,v)},
  /* the barracks: a bed, the potion shelf or the door, whichever they stand by (doBunk checks where) */
  bunk:()=>doBunk(),
  /* a bench by a lamp post: sit down or get up (doSit checks where they stand, that the seat is free and what they are doing) */
  sit:()=>doSit(),
  /* the weapon away or in hand (doHolster checks that they stand free and are doing nothing else) */
  holster:()=>doHolster(),
  /* their flashlight, on or off, for the others to see (torchOthers in render.js); it changes no rule */
  light:(p,v)=>{if(typeof v==='boolean')p.tor=v?1:0},
  /* one of the owner's pieces or a lamp post, by its number (doPiece checks that it is there and within reach) */
  piece:(p,v)=>{if(Number.isInteger(v)&&v>0)doPiece(v)},
  unstuck:()=>doUnstuck(),ride:()=>doRide(),tp:(p,v)=>{if(Number.isInteger(v)&&v>0)doTeleport(v)},
  team:()=>doTeam(),boon:(p,v)=>{if(typeof v==='string')chooseBoon(v)},
  revive:(p,v)=>{if(typeof v==='boolean')p.reviveHold=v?.45:0},
  /* third person (doJump checks that the player is in it, on the ground and free to move) */
  jump:()=>doJump(),
  /* the watchtower's ladder (doClimb checks where the player stands and what they are doing) */
  climb:()=>doClimb(),
  dash:()=>doDash(),ult:()=>doUlt(),special:()=>doMove('special'),ability:()=>doAbility(),arrow:p=>{arrowNext(p)},use:()=>doUse(),heal:()=>doHeal(),potion:()=>usePotion(),fast:()=>useFast(),magic:()=>useMagic(),tonic:()=>useTonic(),
  cycle:(p,v)=>cycleWeapon(v>0?1:-1),
  upgrade:(p,v)=>{upgradeWeapon(v)},
  weapon:(p,v)=>{if(typeof v==='string'&&Object.prototype.hasOwnProperty.call(WEAPONS,v))equipWeapon(v)},
  skill:(p,v)=>{const s=SKILLS.find(x=>x.id===v);if(!s||p.sp<=0||(p.skills[v]||0)>=s.max)return;p.sp--;p.skills[v]=(p.skills[v]||0)+1;sfxMe(p,'learn');recalc()},
  gym:(p,v)=>{if(!p.nearSafe||!GYM.some(x=>x.id===v))return;const c=gymCost(p.train[v]||0);if(p.gold<c)return;p.gold-=c;p.train[v]=(p.train[v]||0)+1;sfxMe(p,'train');recalc()},
  shop:(p,v)=>{const s=SHOP.find(x=>x.id===v);if(!p.nearSafe||!s)return;const c=shopCost(s);if(p.gold<c||p[s.id]>=9)return;p.gold-=c;p[s.id]++;sfxMe(p,'buy')}
};
function makePlayer(char,save,pname,id){
  const sv=save||{},p=Object.assign(freshPlayer(char),sv);
  p.char=char;p.id=id;p.pname=pname;p.gear=Object.assign({armor:null,clothes:null,tool:null},p.gear);delete p.gear.weapon;
  p.bag=(p.bag||[]).filter(i=>i.slot!=='weapon');
  if(!Array.isArray(p.weapons)||!p.weapons.includes('fists'))p.weapons=['fists'].concat(p.weapons||[]);if(!p.weapons.includes(p.weapon))p.weapon='fists';
  if(!p.runBoons||typeof p.runBoons!=='object'||Array.isArray(p.runBoons))p.runBoons={wide:0,opening:0};
  if(!p.weaponUpgrades||typeof p.weaponUpgrades!=='object'||Array.isArray(p.weaponUpgrades))p.weaponUpgrades={};
  achievementInit(p,false);p.perk='';p.input={s:0,x:0,y:0,ax:0,ay:0,l:false,r:false,sp:false,pv:false};p.actions=[];p.ack=0;p.stats=STATS[char];
  return p;
}
function freshHealth(p){G.p=p;recalc();fillUp(p)}
function afterStage(room){for(const q of G.players){freshHealth(q);q.deadT=0;q.respawnT=0;q.fastT=0;q.magicT=0}G.p=G.players[0];room.cleared=false;room.stageChanged=true}

return{
  /* perks: is it one that can be had ('' if not), which there are, and which the party in a room has already */
  perkOk,perkReady,perksIn:room=>room.G.players.filter(q=>!q.ai&&!q.summon&&q.perk).map(q=>q.perk),perkSeen:(room,p,me)=>{G=room.G;return perkSeen(p,me)},
  charExists:n=>typeof n==='string'&&Object.prototype.hasOwnProperty.call(STATS,n)&&!!archKey(n),factionOf,SAVE_KEYS,
  createRoom(room,char,save,pname,opts){
    G=baseState(false);G.mp=true;G.mode='play';EV=[];CUR=room;
    const id=nextId++,p=makePlayer(char,save,pname,id);p.perk=perkOk(opts&&opts.perk);G.p=p;G.players=[p];room.G=G;room.ev=EV;
    const top=Math.min(10,Math.max(1,p.maxStage||1)),swarm=!!(opts&&opts.mode==='swarm');
    recalc();enterStage(swarm?Math.min(top,Math.max(1,(opts.stage|0)||1)):top);afterStage(room);if(swarm){room.mode='swarm';startSwarm()}if(opts&&opts.count){startCount();G.hold=START.wait}room.stageChanged=false;
    return p;
  },
  addPlayer(room,char,save,pname,perk){
    G=room.G;EV=room.ev;CUR=room;const id=nextId++,p=makePlayer(char,save,pname,id);p.perk=perkOk(perk);G.players.push(p);rescaleParty();freshHealth(p);if(G.swarm)p.swarmSave=swarmSnap(p);p.x=G.safe.x+60-(G.players.length-1)*30;p.y=G.safe.y+30;
    /* more chests for each player who joins (up to four), the same secret stash chances (1 in 30, a hidden chest 1 in 20) */
    if(G.players.filter(q=>!q.ai&&!q.summon).length<=4)chestSpawn(CHEST.per);
    return p;
  },
  removePlayer(room,p){G=room.G;G.p=p;kitForget(p);if(hellOn(p))gunDrop(p,true);if(p.wb)bowDrop(p,true);const i=G.players.indexOf(p);if(i>=0){G.players.splice(i,1);rescaleParty()}G.p=G.players[0]||null},
  step(room,dt){
    G=room.G;EV=room.ev;CUR=room;
    for(const p of G.players)p.ack=p.input.s;
    update(dt);
    /* Far zones and the scout may be outside a client's view, so the server names the objective's targets and hold time. */
    if(G.obj){const st=G.obj.steps[G.obj.i];G.obj.wire={tg:objTargets().map(t=>[Math.round(t.x/10)*10,Math.round(t.y/10)*10,t.label]),hn:st&&st.kind==='hold'?zoneNeed():0}}
    G.pvWire=pvpWire();
    G.sideWire=sideWire();// side quests with their targets, for the snapshot
    for(const f of G.fx){roundDeep(f);ev(['f',f],f.x,f.y)}G.fx=[];G.texts=[];
    G.p=G.players[0];
  },
  /* Room-wide choices. The caller has already checked this player is the host. */
  hostAction(room,p,n,v){
    G=room.G;EV=room.ev;CUR=room;G.p=p;if(G.swarm)return;
    if(n==='travel'){const t=+v;if(!Number.isInteger(t)||t<1||t>10||t>p.maxStage||t===G.stage||!p.nearSafe)return;enterStage(t);afterStage(room)}
    else if(n==='next'){if(!room.cleared||G.stage>=10)return;enterStage(G.stage+1);afterStage(room)}
    else if(n==='stay'){if(!room.cleared)return;room.cleared=false;G.gate.open=true;ev(['clearDone'])}
  },
  /* ---- Versus (src/versus.js): the lobby in versus.js hands over the players it has, and gets the same objects back after the match ---- */
  versusRoom(room,o){
    G=baseState(false);G.mp=true;G.mode='play';EV=[];CUR=room;G.players=o.players.map(m=>{const p=makePlayer(m.char,null,m.name,nextId++);p.tm=m.tm;p.perk=perkOk(m.perk);if(m.ai)p.ai=1;m.p=p;return p});
    room.G=G;room.ev=EV;G.p=G.players[0]||null;pvpEnter(o.stage,o.mode,o.size);if(o.wait)G.hold=START.wait;G.pvp.fac=o.fac||null;room.stageChanged=true;return G.pvp;
  },
  versusLeave(room,p){G=room.G;EV=room.ev;CUR=room;kitForget(p);if(p.flag)pvpDrop(p);G.players=G.players.filter(q=>q!==p&&!(q.summon&&q.owner===p.id));G.p=G.players[0]||null},
  /* somebody whose connection dropped plays on as an AI player until they are back */
  versusAuto(room,p,on){if(on){p.ai=1;p.input.l=p.input.r=p.input.sp=false}else{p.ai=0;p.aiIn=null}},
  /* what a browser needs before the first picture of a match */
  versusInfo(room){const A=room.G.arena;G=room.G;return{pv:pvpWire(),ar:[A.x,A.y,A.r].map(Math.round)}},
  versusChars:{hero:Object.keys(ROSTER.hero),villain:Object.keys(ROSTER.villain)},
  versusLimits:{modes:Object.fromEntries(Object.entries(VERSUS.modes).map(([k,m])=>[k,{n:m.n,sizes:m.sizes}])),max:VERSUS.max,stages:STAGES.length},
  saveOf(p){const o={},src=p.swarmSave?Object.assign({},p.swarmSave,{swarmBest:p.swarmBest||0,achievements:p.achievements}):p;for(const k of SAVE_KEYS)o[k]=src[k];if(src===p)o.weapon=heldArm(p);return JSON.parse(JSON.stringify(o))},
  mapOf(room){return Buffer.from(room.G.w.map).toString('base64')},
  test:{fireGround,redPool,inPool,tickHazards,bzLong,berserkDue,bzK,bldFor,bldOff,bleeders,soulsOf,soulsNear,fallenBy,soulRaise,nextBall,zeroStep,duelPick,duelBars,gateSpot,inZero,skates,jumpOff,duels,tagOwned,earsOn:v=>{EARS=v?KITNUM.Illusionist.rabbit.boss:1},treeOn,beesOn,hostOn,HOST,hostPick,weakFor,weakK,beesDrop,bunny,nap,foeTurn,STRUNG,BATTERY,strungBy,gasOf,inGas,foesForget,KIT_ARM,forged,ashMark,holyOf,cleanse,rangedArm,pageUser,pvpNear,HELD_X,HELD_K,titanOn,magnetOn,rideReady,titanStomp,soulFoe,overWay,MAGNET,SOUL,aiFinish,wolfOff,hitSay,wolfK,KITNUM,downClear,PERKS,PERK_RULES,PERK_KEEPS,doPerk,perkClear,perkHaste,hasteOf,springPath,perkOf,perkOn,perkOk,perkCd,perkStart,perkEnd,perkStep,perkGuard,perkStops,perkCut,perkSeen,perkLit,perkBot,perkBy:v=>{PERK_BY=v||''},pvpSettle,pvpHold,pvpPull,envSpeed,paceOf,abilRun,plus,finHurt,lineKey,bossOut,bossRoom,arenaAt,roomK,sfxMe:(p,n)=>sfxMe(p,n),sfxAll:n=>sfxAll(n),sfxBy,SFX,LOOT_SND,LOOT_VOL,TEAM_SND,updateRevive,slingerShot,move,moveStep,HOLSTER,doHolster,doGuard:v=>{mouse.right=v},STAGES,HARD,PC_HARD,PC_LOOSE,hardSet,hardIn,hardGap,hardGone,hardViews,treesApart,PC,PC_LAMP,PC_LOOP,PC_SIZE,PC_SEATS,PC_ROOM,PC_LAND,PC_BUGS,PC_REACH,PC_GIVE,pcGift,HILL_TOPS,PC_HILLS,pcHills,pcHillMake,pcHillAt,pcLand,pcRoom,pcBugs,pcMap,pcUse,pcFair,pcRing,PC_CAMP,PC_LANDS,PC_BUGS_AT,playStage:(room,n)=>{G=room.G=baseState(false);G.players=[];G.stage=n;G.seed=stagePlan(n).seed;setMapSize(STAGE_MW,STAGE_MH);G.w=stageMap(n,G.seed);placeInStage(n);return G},pcOn,pieces,pieceAt,doPiece,pcWord,pcSign,pcShown,pcLamps,pcLit,pcDusk,pcCount,pcRead,pcSeat,pcFar,pcTop,pcStep,sitAt,JESTER,brokenMirror,copyFrom,VERSUS,pvpEnter,pvpField,pvpSpan,pvpFoe,pvpAs,pvpHit,pvpDown,pvpFlags,pvpJudge,pvpEnd,pvpUpdate,pvpWire,pvpRead,pvpOut,pvpSpot,pvpFoes,pvpBot,pvpSettle,pvpTally,NAMES,fullName,HERO_LIST:Object.keys(ROSTER.hero),VILLAIN_LIST:Object.keys(ROSTER.villain),SPECS,BENCH,benches,benchAt,benchSeat,doSit,relaxSitCall,setPin,homeTower,havenDist,DROP,bunkHere,leaveTop,WBOW,bowOn,bowNear,bowPlace,bowDrop,bowDmg,heldArm,BUNK,bunkWall,hillZ,hillStep,HILLS,HILL_LOOK,FIRE_LOOK,fireLook,LAMPP,FENCE,fenceAt,fenceFall,fenceRead,fenceStop,SWIM,swims,deepAt,NPC_SWIM,FAUNA,faunaInit,faunaStep,faunaOk,beastHit,beastShot,hungry,eatFood,bunkIn,bunkAt,bunkDoorAt,doBunk,MASTER_VOL,basicHit,STAGE_PLAN,stagePlan,stageMap,fixedSpots,towers,twAt,twSpot,inTower,towerWall,castleWall,towerSpot,setMapSize,HAVEN_SIZE,wetAt,dryNear,LOB,lobPath,ARROWS,abilityArm,equipWeapon,playerDown,CHEST,LOOTBOX,LOOT_BUFF,HELLGUN,lootRoll,lootOf,stashRoll,chestSpawn,chestSpots,chestStep,chestOpen,lootGive,lootTick,wallsNear,gunInWorld,gunUse,gunDrop,gunNear,hellOn,hellShot,hellHold,hellIgnite,hellBurn,paceOf,lifeSteal,BEAST,enterStage,petOf,callWolf,spearFlurry,flurryStep,wolfBites,beastSpear,petTurn,wolvesLeave,VITAL,VITALS,vitalsOf,vitalsShown,fillUp,stamMax,shake,quake,walkStep,rimAt,RIM,jumpStep,LEAP,leapGain,leapAir,leapH,mapSize:()=>[MW,MH],OVER,lowTile,lowWay,overGo,WX,rollWeather,wxStageRoll,wxStep,wxWire,wxRead,wxNight,sideTask,sideDef,moveBody:move,DASH,dashSpeed,CLICK_KEEP,spawnVillainPair,TILE:T,tileAt:idx,JUMP,COMBO3,POVK,povReach,doJump,airborne,foeTall,wetAt,losWalls,WATCH,doClimb,climbStep,climbDir,climbWhy,watchFix,havenDist,sameFloor,losHigh,CLIMB_OK,upZ,SAGE,SLINGER,slinger,dualOn,sigSpeed,abilRun,ABIL_TOP,BERSERK,weaponOf,streakUser,abilityOf,HAVEN,havenWall,havenInside,BELL,bellStrike,bellTick,tideBack,foeAlive,wailSafe,arenaBell,dawnRetreat,canRetreat,dayPick,isRangedName,DAYNIGHT,period,dn,elemTime,duskCrossed,shopCost,SHOP,nightness,CHARGED_SHOT,SIG,plus,sigHit,stealOf,tierMul,riding,batForm,batK,voidArea,truckStep,freeSpot,homeSpot,doUnstuck,UNSTUCK_CD,doRide,canHopIn,seatStep,SEAT,seatPos,SEAT_SIDE,pickUpTarget,partyGold,dropLoot,doTeleport,TELEPORT_CD,SPRING,springInit,STREAK,streakHaste,abilStealth,gunHero,GUN_BASIC,ENEMY_BOOST,vigSweep,ropeSnare,lassoHaste,rayBeam,invCharge,summonAlly,wolfPounce,arrowShower,aimCharge,TANK,tankSoak,guardCharge,forgeCharge,addCompanions,AI_MATE,soloPlay,humanSize,partySize,partyWeight,partyScale,aiLevel,ignite,blazeStep,pyroCharge,meteorStep,TOXIC_AURA,kitOf,shotUser,label,theName,PASSIVES,STATS,WEAPONS,weaponOf,archKey,ABILITY_FX,CHARGE,BEAM,LUNGE,STAGGER,basicHit,hasFinisher,SPRINT,canSprint,ABILITY_FIRE,abilSize,abilSpeed,abilGuard,ROSTER,isCaster,CASTER_REGEN,MOB,minionLevel,ABILITIES,abilityDamage,enemyLevel,recLevel,SKILLS,SKILL_MAX,SPECIAL_CD,PASSIVES,ULT_STYLE,ultOf,achievementCheck,achievementUnlock,stageCleared,waveCleared,GHOUL,clearGhoul,spawnGhoulArena,farthestLiving,startGhoulHook,startGhoulCleave,pickGhoul,ghoulTick,RUST,rustStep,spawnScrapGolem,scrapDisable,scrapPartHit,scrapTick,clearScrap,generatorStep,reactHit,nearestEnemy,FLESH,splitFlesh,fleshTick,fleshAfterDamage,fleshDownBody,fleshRejoin,startFleshGrasp,pickFlesh,VALE,valeTick,valeFall,valeLanding,clearVale,spawnShieldbearer,SPORE_BOSS,sporeBossTick,purifierTick,cleanSporeAt,spawnMushrooms,pickSpore,doMove,doUlt,tickUlt,SPORE,toxinStep,spawnBloater,sporeCloud,bloaterAct,WEBBED,spawnWebber,eggHit,clearWeb,SWARM,startSwarm,nextWave,swarmTick,endSwarm,restartSwarm,restartCheckpoint,GLOOM,BANSHEE,TIDE,tideAt,envSpeed,dryAt,spawnLurker,lurkRelease,bossWarded,spawnArenaBells,inBeam,mobHit,AI,concealed,inThicket,spawnStalker,genCitySeeded,RIVER,LAKE,FALL,END,inCave,WARREN,lanternCarrier,lanternLights,inLanternLight,spawnLightbreaker,lightbreakerDue,exitStep,CYBER,clearCyber,spawnCyberArena,cyberLine,cyberLineHit,startCyberGrid,startMissileLock,pickCyber,cyberOverheat,cyberTick,BLIGHT,spawnCorruption,corruptionPatches,inCorruption,blightInit,burnBlight,blightTick,spawnCorruptor,corruptorDue,WEAVER,clearWeaver,tetherTarget,pairTethers,weaveThreads,cutThread,startVoidOrb,pickWeaver,unmake,weaverTick,segmentCross,pointOnLine,BODY,bodyStep,bodyPart,bodyFree,bodySolid,bodySpot,havenWall,havenInside,blocked,get G(){return G},openGate,SIDE_QUESTS,LOST_WANDER,STAMINA,runTier,staminaStep,stamRegen,useTonic,STAGE_GOAL,sideInit,sideAccept,sideStep,sideOf,sideDef,sideTargets,sideWire,bossHp,CHARGE_TIER,chargeTier,CHRONO,timeStop,timeFan,chronoRewind,timeDmg,timeHaste,releaseCharge,FINAL,bossFinal,FIN,finBeat,finHurt,finGoal,finEnd,finOnHit,finFolk,finSpot,finSweepA,finWaveOff,eyeBehind,BOSS_PHASES,abilityBlocked,BOSS_MULT,bossMult,DODGE,dodgeChance,tryDodge,escapeCheck,SHADE,spawnShade,summonShades,shadesAlive,needShades,get MW(){return MW},get MH(){return MH},setMapSize,STAGE_MW,STAGE_MH,STORY_MW,STORY_MH,enter(room){G=room.G;EV=room.ev;CUR=room},summonBoss,addRage,gainXp,hurtPlayer,killEnemy,quota,bossUltDamage,hitNpc,fearedPlayer,blocked,ROSTER,auraOf,auraHas,upgradeLevel,doAttack,dmgMul,teamTarget,doTeam,chooseBoon,offerBoons,spawnMob,spawnRival,hitEnemy,updateEnemy,doDash,rusherTarget,nearestPlayer,threatAdd,threatDecay,threatScore,threatTarget,threatHeal,THREAT,doHeal,usePotion,recalc,addDecal,GORE,goreTrail,goreSpray,goreChunks,gorePool,ELEMENT,REACTIONS,REACT_NAME,REACT_FX,reactionOf,reactionCoverage,objStep,resetStepState,objectiveSteps,updateBoss,bossGuard,bossTelegraph,bossPhaseCheck,BOSS_TELEGRAPH,BOSS_STAGGER,ultHit,ultDmgFor,ULT_LEN,openLink,linkBonus,linkTier,tickLink,LINK_TIERS,LINK_WINDOW,weaponDamage,moveDamage,recDamage,mobUnit,REC_HITS,MELEE_UP,GUN_UP,SPELL_UP,UPGRADE_COSTS,WEAPON_LV,upgradeWeapon,WEAPONS,statMul,stageScale,recLevel,objTargets,holdStep,zoneNeed,HOLD_ALONE_T,chainAdd,chainBonus,chainReset,chainTick,cdMulOf,CHAIN_BONUS,CHAIN_WINDOW,rageShare,RAGE_SHARE_RANGE,pillarHit,spawnPillars,pillarsUp,breakPillar,startBurrow,startSpray,bossPick,CC,ccTier,throwFoe,ccJuggle,pullFoe,freezeFoe,panicFoe,ccStep,ccSlam,KIT_LOOK,kitFire,kitReact,dmgNum,ultHit,ABILITIES,ULT_RADIUS,blast,RELAX,relaxRun,relaxUpdate,relaxRide,relaxSeat,relaxGetOff,relaxCall,relaxSpot,nightness,writeSave,setG:g=>{G=g}}
};
