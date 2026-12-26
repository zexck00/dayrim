/* ---------- Perks (owner 2026-12-25 and 26; the models, effects, pictures and sounds are his pack, models/perks and sounds/perks) ----------
   Everybody may take one perk into a quick game or a Warzone match. It is chosen on the champion screen (src/perkshow.js), nobody else of the same party or side can
   take the same one, and it is used with P, again and again: it is ready PERKS.sooner seconds before the Ability would be. No perks in Relax or in the story.
   Every number is in PERKS, and how the perks meet each other and everything else is in PERK_RULES, so one line there changes one rule. The server runs this same file.

   On a player: perk (which one, '' for none), perkT (seconds until it is ready), pb (what is working now and for how many seconds more), px (the same for browsers:
   which ones, each with a number that goes up every time, so a picture knows when to start again), pseen (used at least once in this match: from then on rivals see it).
   pw: where their well is, jp: from where to where they jump, pr: how far their beam reaches now, dz: a number that goes up with every Dizzy Star that hit them (an enemy has it too).
   on: built and to be had; one without it stands on the champion screen as "Soon". */
const PERKS={sooner:KITNUM.all.wait-KITNUM.all.perk,
  list:{
    /* r: how far the ground reaches; heal: the share of full life it gives in a second (25% in all) */
    CloverWell:{on:1,n:'Clover Well',t:5,r:98,heal:.05,col:'#22c55e',say:'Healing ground for 5 seconds, for your team too.'},
    /* len: how far, to the side you are walking to, otherwise to the right */
    LaneSpring:{on:1,n:'Lane Spring',t:1,len:170,col:'#ff8a1f',say:'Jump far to the side in 1 second.'},
    SlipKey:{on:1,n:'Slip Key',t:1,col:'#ff3f9b',say:'Breaks you out of any stun in 1 second.'},
    /* t: how long it stuns; run: how long the star flies; r: how far it can be thrown */
    DizzyStar:{on:1,n:'Dizzy Star',t:3,run:.4,r:420,col:'#ffd21f',say:'Stuns an enemy for 3 seconds.'},
    HexShield:{on:1,n:'Hex Shield',t:3,col:'#2f6bff',say:'A shield that stops everything for 3 seconds.'},
    /* speed: as the game counts it, +5 is the most anybody can have, running included (ABIL_TOP) */
    ZoomWheel:{on:1,n:'Zoom Wheel',t:3,speed:5,col:'#f2323c',say:'+5 movement speed for 3 seconds.'},
    /* haste: +5 is the most here too: what makes the attacks faster already counts towards it */
    BlitzMetronome:{on:1,n:'Blitz Metronome',t:2,haste:5,col:'#8b3dff',say:'+5 attack speed for 2 seconds. Hold to keep striking.'},
    /* hits: how many ordinary hits the whole beam does to one who stays in it; len, w: its reach and half its width; tick: seconds between two bites */
    PrismLens:{on:1,n:'Prism Lens',t:2,hits:6,len:560,w:20,tick:.2,kb:20,col:'#ff5fd2',say:'A rainbow beam for 2 seconds. It goes through shields.'},
    TurtleGuard:{on:1,n:'Turtle Guard',t:5,col:'#12b5ae',say:'Attacks hurt you half as much for 5 seconds.'},
    FrostGlobe:{on:1,n:'Frost Globe',t:3,col:'#8fe3ff',say:'Ice round you for 3 seconds: you stand still and nothing hurts you.'}}};
/* How perks meet (part C of the owner's list; the number of his rule stands in front of each).
   guard: what stops harm. harm: the share it takes away (1: all). stun: it stops stuns, webs, grabs and the like too. not: what goes through it as if it weren't there. */
const PERK_RULES={
  /* 12, 6 */order:['FrostGlobe','HexShield','TurtleGuard'],/* asked in this order; what the first one stops never reaches the next, so they don't add up */
  guard:{
    /* 2 */FrostGlobe:{harm:1,stun:1,not:[]},
    /* 3, 4 */HexShield:{harm:1,stun:1,not:['PrismLens']},
    /* 5 */TurtleGuard:{harm:.5,stun:0,not:[]}},
  /* 1, 7 */breaks:['stunT','webT','grabT','possT','FrostGlobe'],/* what the Slip Key opens when its second is over, the player's own ice too */
  /* 2 */ends:{PrismLens:['FrostGlobe']},/* whose ice the beam ends at */
  /* 7 */held:['SlipKey'],/* the only ones that can be used while stunned or frozen */
  /* 8 */stops:['PrismLens'],/* what a stun or the ice ends; every other perk keeps running, and its time with it */
  /* 9 */wells:1,/* so many wells count for one who stands in several */
  /* 10 */spring:{finish:1/* a jump that has started always finishes */,zoom:0/* the Zoom Wheel makes it longer */},
  /* 11 */metronome:{beam:0/* it speeds up the beam too */},
  again:'restart'};/* a perk never stacks with itself: taken again, its time starts over */
/* what a guard with stun keeps off, by its field on the player */
const PERK_KEEPS=['stunT','webT','grabT','possT','blindT','hushT','slowT','rust','fieldRust','toxin','toxicLoad'];
/* the perk an attack comes from while it strikes (the beam), '' for all else */
let PERK_BY='';
const perkOf=p=>p&&PERKS.list[p.perk]||null,perkOn=(p,id)=>!!(p&&p.px&&p.px[id]),perkOk=id=>typeof id==='string'&&Object.prototype.hasOwnProperty.call(PERKS.list,id)&&PERKS.list[id].on?id:'';
const perkIds=()=>Object.keys(PERKS.list),perkReady=()=>perkIds().filter(id=>PERKS.list[id].on);
/* which perk whoever starts a game on this device has chosen (perkshow.js); the server never asks */
let perkWanted=()=>'';
/* how long until it can be used again: the same for everybody (KITNUM.all.perk), also for those whose Ability waits longer (owner 2026-12-26) */
const perkCd=p=>Math.max(1,SPECIAL_CD*cdMulOf(p)-PERKS.sooner);
const perkHeld=p=>p.stunT>0||p.grabT>0||p.webT>0||perkOn(p,'FrostGlobe');
const perkSpeed=p=>perkOn(p,'ZoomWheel')?plus(PERKS.list.ZoomWheel.speed):1;
/* how much faster ordinary attacks go now, on top of what else speeds them up: together never more than +5 */
const hasteOf=p=>timeHaste(p)*batK(p,'haste')*bzK(p,'haste')*streakHaste(p)*shadeK(p,'haste')*lassoHaste(p)*wolfK(p,'haste');
const perkHaste=p=>perkOn(p,'BlitzMetronome')?Math.max(1,plus(PERKS.list.BlitzMetronome.haste)/hasteOf(p)):1;
/* P: use it */
function doPerk(){const p=G.p,id=p.perk,P=perkOf(p);if(!P||!P.on||G.mode!=='play'||G.relax||p.ult||p.deadT>0||p.respawnT>0)return;
  if((p.perkT||0)>0){addLog(P.n+' ready in '+Math.ceil(p.perkT)+' seconds.');return}
  if(perkHeld(p)&&!PERK_RULES.held.includes(id)){text(p.x,p.y-70,'Not while you are held','#ffb080');return}
  const no=PERK_NEEDS[id]&&PERK_NEEDS[id](p);if(no){text(p.x,p.y-70,no,'#ffb080');return}
  p.perkT=perkCd(p);p.pseen=1;perkStart(p,id)}
/* what a perk needs before it is spent: the reason why not, or nothing */
const PERK_NEEDS={
  DizzyStar:p=>starFor(p)?'':'No target in range',
  LaneSpring:p=>p.cl||p.rideWith||riding(p)||batForm(p)||p.dive||p.rw>0?'Not now':p.fz>0?'Not from up here':springPath(p)?'':'No room to jump',
  PrismLens:p=>p.fz>0?'Not from up here':p.cl||p.rideWith?'Not now':''};
/* what the keeping guards found when they went up, by player */
const PERK_WAS=new WeakMap();
function perkStart(p,id){const P=PERKS.list[id];(p.pb||(p.pb={}))[id]=P.run||P.t;p.pxn=(p.pxn||0)+1;p.px=Object.assign({},p.px,{[id]:p.pxn});if((PERK_RULES.guard[id]||{}).stun)PERK_WAS.set(p,PERK_KEEPS.map(k=>p[k]||0));if(PERK_GO[id])PERK_GO[id](p)}
const PERK_GO={
  CloverWell(p){p.pw={x:Math.round(p.x),y:Math.round(p.y),z:Math.round(p.fz||0)}},
  LaneSpring(p){p.jp=springPath(p)||[p.x,p.y,p.x,p.y];p.dashT=p.lungeT=0;p.gvx=p.gvy=0},
  DizzyStar(p){const e=starFor(p);PERK_STAR.set(p,e);if(e)G.fx.push({k:'perkstar',x:Math.round(p.x),y:Math.round(p.y),x1:Math.round(e.x),y1:Math.round(e.y),h:Math.round((e.ah||78)*.8),t:PERKS.list.DizzyStar.run,m:PERKS.list.DizzyStar.run});cue(p,'perkthrow',0,'DizzyStar')},
  PrismLens(p){p.ptk=PERKS.list.PrismLens.tick/2;p.pr=0},
  FrostGlobe(p){p.dashT=p.lungeT=0;p.gvx=p.gvy=0;p.beam=null;p.burst=null;p.flurry=null;p.chg=p.holdT=0;p.stunT=ICE_HOLD}};
/* over: its time is up (not cut short) */
function perkEnd(p,id,over){if(!p.pb||!(id in p.pb))return;delete p.pb[id];const x=Object.assign({},p.px);delete x[id];if(Object.keys(x).length)p.px=x;else{delete p.px;delete p.pb}
  if(id==='CloverWell')delete p.pw;else if(id==='LaneSpring')delete p.jp;else if(id==='PrismLens')delete p.pr;else if(id==='FrostGlobe')p.stunT=0;
  if(over&&id==='SlipKey')keyOpens(p);if(id==='DizzyStar'){const e=PERK_STAR.get(p);PERK_STAR.delete(p);if(over)starLands(p,e)}}
function perkClear(p){if(p.pb)for(const id of Object.keys(p.pb))if(!(id==='LaneSpring'&&PERK_RULES.spring.finish))perkEnd(p,id)}
/* ---- The Clover Well ---- */
const perkSide=(a,b)=>!G.pvp||a.tm===b.tm,WELL_SUM=new WeakMap();
/* the wells of p's own side that p stands in */
const wellsAt=p=>{const L=[];for(const q of G.players)if(q.pw&&perkOn(q,'CloverWell')&&perkSide(q,p)&&Math.hypot(q.pw.x-p.x,q.pw.y-p.y)<PERKS.list.CloverWell.r&&Math.abs((q.pw.z||0)-(p.fz||0))<30)L.push(q);return L};
function wellStep(p,dt){const L=wellsAt(p);let S=WELL_SUM.get(p);if(!L.length){if(S)WELL_SUM.delete(p);return}if(!S)WELL_SUM.set(p,S={t:0,n:0});const h=Math.max(0,Math.min(p.s.maxHp-p.hp,p.s.maxHp*PERKS.list.CloverWell.heal*Math.min(L.length,PERK_RULES.wells)*dt));p.hp+=h;S.n+=h;S.t+=dt;if(S.t<1)return;
  if(S.n>=.5){text(p.x,p.y-84,'+'+Math.round(S.n),'#80ffaa');threatHeal(L[0],S.n);const o=L[0];if(!(o.pgT>G.t)||o.pgT>G.t+2){o.pgT=G.t+.6;cue(o,'perktick',0,'CloverWell',o.pw.x,o.pw.y)}}S.t-=1;S.n=0}
/* ---- The Lane Spring ---- */
/* from where to where: as far as nothing solid is in the way (walls, the castle, the arena's edge), over what is low, and down on free ground. Null: no room */
function springPath(p){const P=PERKS.list.LaneSpring,v=moveVec(),R=p.face+Math.PI/2,lat=v.x*Math.cos(R)+v.y*Math.sin(R),r=p.r||13,far=P.len*(PERK_RULES.spring.zoom?perkSpeed(p):1);
  const way=k=>{const cx=Math.cos(R)*k,cy=Math.sin(R)*k;let d=0;while(d<far){const n=Math.min(far,d+5);if(blocked(p.x+cx*n,p.y+cy*n,r))break;d=n}while(d>0&&hardIn(p.x+cx*d,p.y+cy*d,r*.7))d=Math.max(0,d-5);return[p.x,p.y,p.x+cx*d,p.y+cy*d,d]};
  let w=way(lat<-.25?-1:1);if(Math.abs(lat)<=.25&&w[4]<far*.6){const o=way(-1);if(o[4]>w[4])w=o}return w[4]<30?null:w.slice(0,4).map(n=>Math.round(n*10)/10)}
/* where the jump is, u from 0 to 1 */
const springAt=(J,u)=>({x:J[0]+(J[2]-J[0])*u,y:J[1]+(J[3]-J[1])*u});
function springStep(p,dt){const T1=PERKS.list.LaneSpring.t,u=k=>clamp(1-k/T1,0,1),left=p.pb.LaneSpring,a=springAt(p.jp,u(left+dt)),b=springAt(p.jp,u(left));/* taken somewhere else meanwhile (a new stage, a teleport): it is over */if(Math.hypot(p.x-a.x,p.y-a.y)>140){perkEnd(p,'LaneSpring');return}p.x=b.x;p.y=b.y;p.lx=b.x;p.ly=b.y;p.gvx=p.gvy=0}
/* ---- The Slip Key ---- */
function keyOpens(p){const was=perkHeld(p)||p.possT>0;for(const k of PERK_RULES.breaks)if(PERKS.list[k])perkEnd(p,k);else if(p[k])p[k]=0;if(p.finGrab&&G.boss&&G.boss.fin)finRelease(G.boss.fin,p);if(!was)return;p.pfr=G.t+1;if(G.pvp)p.ccRest=G.t+VERSUS.ccRest;text(p.x,p.y-84,'FREE','#ff9fd0',true)}
/* ---- The Dizzy Star ---- */
const PERK_STAR=new WeakMap(),starFor=p=>markTarget(p,{range:PERKS.list.DizzyStar.r});
let DIZZY=0;
/* bosses keep the game's own rule for stuns (stunFor). A player is stunned as long as an enemy, and after that nobody can stun them for VERSUS.ccRest seconds */
function starLands(p,e){if(!e||!foeAlive(e))return;const t=PERKS.list.DizzyStar.t,q=e.pl;if(q){if(!G.pvp||G.pvp.st!=='play')return;if(q.inv>0){text(q.x,q.y-84,q.dashT>0?'Dodged':'Safe','#cfe6ff');return}
    PERK_BY='DizzyStar';const no=perkStops(q,true);PERK_BY='';if(no){text(q.x,q.y-84,'Blocked','#8fc4ff');return}if(q.ccRest>G.t){text(q.x,q.y-84,'Too soon','#cfe6ff');return}
    q.stunT=Math.max(q.stunT||0,t);q.ccRest=G.t+t+VERSUS.ccRest;q.chg=q.holdT=0;q.beam=null;q.slp=0;if(q.sit)q.sit=0;q.dz=DIZZY=DIZZY%999+1}
  else{stunFor(e,t);e.aware=true;e.dz=DIZZY=DIZZY%999+1}text(e.x,e.y-96,'DIZZY','#ffe27a',true)}
/* ---- The Prism Lens ---- */
/* one step of the beam: as far as the next wall or the next opponent in the ice, and it bites every tick. It runs in the player's own turn, so G.enemies are theirs */
function prismStep(p,dt){const P=PERKS.list.PrismLens,a=p.face||0,x=p.x+Math.cos(a)*18,y=p.y+Math.sin(a)*18;let len=P.len;for(let d=8;d<=P.len;d+=8)if(wall((x+Math.cos(a)*d)/T|0,(y+Math.sin(a)*d)/T|0)){len=d-8;break}
  for(const e of G.enemies){const q=e.pl;if(!q||!PERK_RULES.ends.PrismLens.some(k=>perkOn(q,k)))continue;const f=(q.x-x)*Math.cos(a)+(q.y-y)*Math.sin(a),s=Math.abs((q.y-y)*Math.cos(a)-(q.x-x)*Math.sin(a));if(f>0&&s<P.w+q.r&&f<len){len=Math.max(0,f-q.r);if(!(q.pgT>G.t+.05)||q.pgT>G.t+1){q.pgT=G.t+.25;cue(q,'perkhit',0,'FrostGlobe')}}}
  p.pr=Math.round(len/4)*4;p.ptk-=dt*(PERK_RULES.metronome.beam?perkHaste(p):1);if(p.ptk>0)return;p.ptk+=P.tick;PERK_BY='PrismLens';try{const d=basicHit(p)*P.hits*P.tick/P.t;for(const e of onLine(x,y,a,len,P.w))hitEnemy(e,d,a,P.kb,true)}finally{PERK_BY=''}}
/* the ice holds its own player like a stun, step by step, so nothing they could do in a stun works in it */
const ICE_HOLD=.12;
/* the first guard p has up that stops all of it, or ''; stun: a stun, not a blow */
function perkGuard(p,stun){if(!p.px)return'';for(const id of PERK_RULES.order){const g=PERK_RULES.guard[id];if(perkOn(p,id)&&!g.not.includes(PERK_BY)&&(stun?g.stun:g.harm>=1))return id}return''}
/* true: a guard stopped this, and everybody sees it on the shield (at most five times a second) */
function perkStops(p,stun){const id=perkGuard(p,stun);if(!id)return false;if(!(p.pgT>G.t)||p.pgT>G.t+1){p.pgT=G.t+.2;cue(p,'perkhit',0,id)}return true}
/* the share of a blow that is left after the guards that only weaken it */
function perkCut(p){let k=1;if(p.px)for(const id of PERK_RULES.order){const g=PERK_RULES.guard[id];if(g.harm<1&&perkOn(p,id)&&!g.not.includes(PERK_BY))k*=1-g.harm}return k}
/* one step for one player: the wait, what is working, and nothing new sticks to somebody whom a guard keeps free */
function perkStep(p,dt){const down=p.deadT>0||p.respawnT>0;if(p.perkT>0&&!down)p.perkT=Math.max(0,p.perkT-dt);if(!down)wellStep(p,dt);if(!p.pb)return;if(down){perkClear(p);if(!p.pb)return}
  const ice=perkOn(p,'FrostGlobe');if(perkGuard(p,true)){const w=PERK_WAS.get(p)||[];PERK_KEEPS.forEach((k,i)=>{if(ice&&k==='stunT')return;const v=p[k]||0,o=w[i]||0;if(v>o+1e-6){p[k]=o;perkStops(p,true)}else w[i]=v})}
  if(ice)p.stunT=ICE_HOLD;if(p.pb&&perkHeld(p))for(const id of PERK_RULES.stops.concat(PERK_RULES.spring.finish?[]:['LaneSpring']))perkEnd(p,id);
  for(const id of Object.keys(p.pb||{})){if(!p.pb||!(id in p.pb))continue;p.pb[id]-=dt;if(id==='LaneSpring')springStep(p,dt);if(p.pb&&p.pb[id]<=0)perkEnd(p,id,true)}}
/* what others may know: your own party or side all of it, rivals only once it has been used */
const perkSeen=(p,me)=>!!p.perk&&(p===me||!G.pvp||!!p.pseen||pvpTeams()&&p.tm===(me||{}).tm);
/* ready or at work: its picture over the player has its colours, otherwise it is grey */
const perkLit=p=>p.pg===undefined?!(p.perkT>0)||!!p.px:!p.pg||!!p.px;
/* an AI player in Warzone: d: how far the opponent is, low: little life left, run: it carries the flag */
const PERK_BOT={
  CloverWell:(p,f,d,low)=>p.hp<p.s.maxHp*.6&&Math.random()<.3,LaneSpring:(p,f,d,low)=>!!f&&d<190&&(low||Math.random()<.3)&&Math.random()<.2,
  DizzyStar:(p,f,d)=>!!f&&d<360&&!(f.pl&&f.pl.ccRest>G.t)&&Math.random()<.2,HexShield:(p,f,d,low)=>!!f&&d<260&&(low||p.hp<p.s.maxHp*.6)&&Math.random()<.35,
  ZoomWheel:(p,f,d,low,run)=>(run||!!f&&d>200&&d<520)&&Math.random()<.12,BlitzMetronome:(p,f,d)=>!!f&&d<(rangedArm(p)?300:80)&&Math.random()<.3,PrismLens:(p,f,d)=>!!f&&d<440&&Math.random()<.18,
  TurtleGuard:(p,f,d,low)=>!!f&&d<260&&p.hp<p.s.maxHp*.8&&Math.random()<.3,FrostGlobe:(p,f,d,low)=>!!f&&d<240&&low&&Math.random()<.4};
function perkBot(p,foe,d,low,run){const P=perkOf(p);if(!P||!P.on||p.perkT>0)return false;if(perkHeld(p))return p.perk==='SlipKey'&&p.stunT>.5&&Math.random()<.5;return!!PERK_BOT[p.perk]&&PERK_BOT[p.perk](p,foe,d,low,run)}
