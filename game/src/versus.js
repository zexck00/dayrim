/* ---------- Versus: players against players (owner request 2026-12-23) ----------
   Three modes, online only, in a round arena on any of the ten stages: Capture the Flag (ctf), Team Deathmatch (tdm) and Free for All (ffa).
   In the first two one side plays heroes and the other villains; in the last everybody picks whom they like. The server runs all of it (the lobby
   is server/versus.js); the browser gets G.pvp and draws it (src/arena.js).

   How it fits the rules of the game: every attack, shot and ability in game.js strikes G.enemies. In a match nobody is in that list, but while
   somebody has their turn (pvpAs) it holds a stand-in for each opponent (pvpFoe), whose place and life are the opponent's own, and G.players holds
   only their side. So all forty characters fight each other with the attacks they already have, and heals and shields only reach their own side.
   A hit on a stand-in goes through pvpHit, which weighs it against the armor and shield of the player it strikes.

   Nothing is brought in or taken out: everybody is level lvl with no gear, and a match never touches a saved game. Every number is here. */
const VERSUS={lvl:10,
  /* k: the share of a hit on an enemy that a hit on a player does; hit, ult: at most this share of full life in one blow; burst: and this much from
     one opponent in a second, so nobody falls to a single ability */
  k:.62,hit:.26,ult:.2,burst:.42,
  /* a push moves a player kb as far as an enemy. Stuns, freezes and holds last ccK as long, never over ccMax (those of an ability: KITNUM.all.hold), and then nothing holds them for ccRest.
     slow: how much of the speed is left while slowed, for slowMax seconds at most; grab: how long somebody can be held */
  kb:.55,ccK:.45,ccMax:1,ccRest:3,slow:.65,slowMax:2,grab:1.4,mark:1.2,
  /* ultR: how far an ultimate reaches (720 against enemies); hidden: harm taken while invisible or a shade, which makes nobody untouchable here */
  ultR:320,hidden:.5,cover:.94,
  /* seconds: back after a fall, safe after it, before the start, the result, extra time when it is even, and until a side left alone wins */
  back:4,safe:2,count:5,over:12,extra:60,alone:12,
  /* say: how long the red "Hit!" stays by somebody who was hit */
  say:1,
  rage:{deal:70,take:25,ko:15},bag:{potions:2,fast:0,magic:0,stamina:1},
  flag:{reach:34,base:62,lie:12,slow:.88},
  /* near: whoever fights within arm's reach (blades, fists, shields, tools: pvpNear) is faster and lasts longer than marksmen and casters, who strike from afar */
  near:{hp:1.25,speed:1.18},
  /* and a tank: slower than any marksman here too, so tougher still (owner 2026-12-25; 400 AI duels before and 400 after) */
  tank:{hp:1.45,speed:1.1},
  /* ally: how long the Inventor's Cyborg stays in a match (10 s elsewhere): two against one decided nearly every fight */
  ally:6,
  /* life: who lasts longer or shorter here than others of their kind. One blow can take a quarter of somebody's life at most, so those who strike hard but
     seldom gain nothing from stronger hits (even). 1.25 at most: the AI plays the Prodigy, the Siren and the Vigilante worse than a person does */
  life:{Prodigy:1.25,'Blood Reaper':1.25,'Deep Siren':1.25,Vigilante:1.25,'Mirror Jester':1.2,Exorcist:1.15,Guardian:1.04,'Ice Archmage':.84,Inventor:.83,'Void Empress':.83},
  /* the arena's radius: what a side, or everybody in a Free for All, adds to the first number, up to the last (15% wider since 2026-12-24, and 12% more since
     2026-12-25) */
  span:{ctf:[800,130,1060],tdm:[615,104,1030],ffa:[615,58,1080]},
  /* night: how dark a night match gets (1: as dark as the rest of the game) and lift: how much stronger its light is, so nobody needs a flashlight to fight; hill: no hill comes this near to the arena (owner 2026-12-25) */
  night:.2,lift:.55,hill:160,
  /* even: what each character's hits are multiplied by here, so the strong and the weak ones are closer to each other. Measured again on 2027-01-01 with all 40
     kits, in rounds of 1,560 to 3,120 fights between AI players, one against one; only who won less than 40 or more than 60% was moved, and never past .45 or 1.6. The Beastmaster and the Shadow Monarch stand between what is fair alone and in teams of four */
  even:{Detective:.56,Inventor:.45,Gunslinger:.6,Patriot:.78,Pyromancer:.82,Sage:.7,Necromancer:.66,'Ice Archmage':.45,'Gravity Mage':1.18,Phantom:1.5,'Toxin Alchemist':.82,'Swarm Queen':.6,Firefighter:.58,Ranger:1,Chronomancer:1.27,'Gravity Weaver':.9,Puppeteer:.74,Illusionist:.64,'Void Empress':.45,'Soul Stealer':.57,Beastmaster:.72,Guardian:1.54,'Chrono Thief':.61,Voidwalker:.97,'Mad Scientist':.71,Vigilante:1.6,'Soul Forger':1.17,Druid:1.34,'Shadow Monarch':.75,Exorcist:1.6,Prodigy:1.6,'Blood Reaper':1.6,'Demon Knight':.98,Cyborg:1.35,'Deep Siren':1.6,'Ash Shaman':1.28,'Plague Doctor':1.38,'Cyber Priest':.87,'Mecha Tyrant':1.28,'Mirror Jester':1.6},
  modes:{ctf:{n:'Capture the Flag',sizes:[1,2],time:360,goal:()=>3},tdm:{n:'Team Deathmatch',sizes:[1,2,3,4],time:300,goal:n=>5+5*n},ffa:{n:'Free for All',sizes:[8],time:300,goal:()=>10}},max:8};
/* the arena's radius: n is players a side, or everybody in a Free for All */
const pvpSpan=(m,n)=>{const a=VERSUS.span[m];return Math.min(a[2],a[0]+a[1]*n)};
/* who fights close up, and what a match gives them for it (recalc in game.js) */
const pvpNear=c=>!['shoot','spell'].includes(armOf({char:c,weapon:weaponOf(c)}));
const pvpStats=(p,s)=>{if(pvpNear(p.char)&&!p.summon){const k=VERSUS[archKey(p.char)==='bruiser'?'tank':'near'];s.maxHp*=k.hp;s.speed*=k.speed}if(!p.summon)s.maxHp*=VERSUS.life[p.char]||1};
const pvpTeams=()=>!!G.pvp&&G.pvp.m!=='ffa';
let PVP_ALL=null;
/* whose fight it is: a summoned ally or a wolf fights for the one who called it */
const pvpOwner=p=>p&&p.summon?(PVP_ALL||G.players).find(q=>(q.id||1)===p.owner)||p:p;
/* ---- The stand-ins ---- */
const PVP_FOES=new WeakMap(),PVP_FX=['stunT','frozenT','airT','voidT','slowT','blazeT','psnT','markT','exposedT','brokenT','shatterT','staggerT','flash','kx','ky','psnD','blazeD','bldT','bldD','redT','wind','castT'];
function pvpFoe(q){let e=PVP_FOES.get(q);if(e)return e;e={pl:q,kind:'rival',name:q.char,ah:78,sp:165,aware:true,wind:0,kx:0,ky:0,dmg:0,gold:0,xp:0};
  const by=(k,get,set)=>Object.defineProperty(e,k,{enumerable:true,get,set:set||(()=>{})});for(const k of ['x','y','r'])by(k,()=>q[k],v=>{q[k]=v});
  by('id',()=>q.id);by('fz',()=>q.fz||0);by('ang',()=>q.face||0);by('maxHp',()=>q.s.maxHp);by('dead',()=>q.deadT>0||q.respawnT>0);
  /* harm that doesn't come as a blow (a chained spark, a splash) is weighed here */
  by('hp',()=>q.hp,v=>{const d=q.hp-v;if(!(d>0)){q.hp=Math.min(q.s.maxHp,v);return}if(e.dead||q.inv>0||!G.pvp||G.pvp.st!=='play'||perkStops(q))return;q.hp-=Math.min(d*VERSUS.k,q.s.maxHp*VERSUS.hit)*perkCut(q);if(q.hp<=0)pvpDown(q,G.p)});
  PVP_FOES.set(q,e);return e}
/* everybody p fights, that p could hurt now */
const pvpFoes=p=>{const o=pvpOwner(p),L=[];if(o)for(const q of PVP_ALL||G.players)if(q.tm!==o.tm&&!(q.deadT>0||q.respawnT>0))L.push(pvpFoe(q));return L};
/* run fn as p sees the fight: opponents in G.enemies, only their own side in G.players. Allies called up meanwhile join the match on p's side */
function pvpAs(p,fn){const own=pvpOwner(p),me=G.p,P=G.players,E=G.enemies,outer=!PVP_ALL;if(outer)PVP_ALL=P;const mine=PVP_ALL.filter(q=>q.tm===own.tm),was=mine.slice();G.players=mine;G.enemies=pvpFoes(p);G.p=p;const by=SNDP;SNDP=p;
  try{return fn()}finally{SNDP=by;const now=G.players,all=PVP_ALL;G.enemies=E;G.p=me;G.players=P;if(outer){PVP_ALL=null;if(now.length!==was.length||now.some((q,i)=>q!==was[i])){const add=now.filter(q=>!all.includes(q));for(const q of add)q.tm=own.tm;G.players=all.filter(q=>!was.includes(q)||now.includes(q)).concat(add)}}}}
/* ---- Hits ---- */
/* what is left of d after the armor, shield, buffs and allies of the one it strikes (the sums of hurtPlayer) */
function pvpCut(q,d){const ar=q.s.armor+(q.guard&&PERK_BY!=='PrismLens'/* it goes through a raised shield too (perks.js) */?guardArmor(q):0);return pvpAs(q,()=>tankSoak(q,d*(1-ar/(ar+60))*abilGuard(q)*(auraHas(q,'bruiser')?.92:1)*(q.tauntGuard>0?.7:1)))}
function pvpHit(e,base,ang,kb,heavy){const q=e.pl,p=G.p,own=pvpOwner(p),V=G.pvp;if(!V||V.st!=='play'||!own||e.dead||own.tm===q.tm)return;
  if(q.inv>0){if(!(e.missT>G.t)){e.missT=G.t+.5;text(q.x,q.y-84,q.dashT>0?'Dodged':'Safe','#cfe6ff')}return}
  if(perkStops(q)){if(!(e.missT>G.t)){e.missT=G.t+.5;text(q.x,q.y-84,'Blocked','#8fc4ff')}return}
  if(p.breakReady>0){p.breakReady=0;base*=1.3;e.stunT=Math.max(e.stunT||0,1.6);text(q.x,q.y-92,'BROKEN','#ffd860',true)}
  base*=foeTakes(e)*weakK(own);const crit=Math.random()<p.s.crit+(auraHas(p,'striker')?.04:0),raw=base*(crit?1.6:1)*rnd(.9,1.1)*(e.markT>0?VERSUS.mark:1)*(e.exposedT>0?VERSUS.mark:1),full=q.s.maxHp,ab=q.abil&&abilityOf(q);
  let d=Math.max(0,pvpCut(q,raw*VERSUS.k*(VERSUS.even[own.char]||1)*(ab&&(ab.fx==='vanish'||ab.fx==='shade')?VERSUS.hidden:1)));/* Blue Hour is one strike for three, so the limit of one is that of three; burst still holds */d=Math.min(d,full*(own.ult?VERSUS.ult*((bzUltOf(own.ult.bz)||{}).whole||1):VERSUS.hit))*perkCut(q);
  {const B=PVP_BURST.get(q)||{};PVP_BURST.set(q,B);const b=B[own.id]&&G.t-B[own.id].t<1?B[own.id]:(B[own.id]={t:G.t,n:0});d=Math.min(d,Math.max(0,full*VERSUS.burst-b.n));b.n+=d}
  e.lastD=d;e.lastA=ang;e.flash=.11;if(q.guard)kb*=.5;e.kx+=Math.cos(ang)*kb*VERSUS.kb;e.ky+=Math.sin(ang)*kb*VERSUS.kb;q.slp=0;if(q.sit)q.sit=0;
  G.fx.push({k:'spark',x:q.x,y:q.y-24,a:ang,t:crit?.26:.18,m:crit?.26:.18,crit:crit?1:0,c:q.guard?'150,210,255':heavy||crit?'255,220,120':'255,250,235'});
  if(d<.5)return;q.hp-=d;q.hitT=.18;if(!q.summon)hitSay(q);dmgNum(e,d,crit,ELEMENT[p.char]);if(!q.guard)bleed(q.x,q.y-24,Math.cos(ang),Math.sin(ang),clamp(Math.round(d/full*50),2,14));
  addRage(d/full*VERSUS.rage.deal,own);addRage(d/full*VERSUS.rage.take,q);if(p.s.leech>0)p.hp=Math.min(p.s.maxHp,p.hp+p.s.leech);lifeSteal(p,d);
  if(p.char==='Pyromancer')ignite(e,p,raw);if(p.char==='Void Empress'&&(WEAPONS[p.weapon]||{}).m==='spell')e.slowT=Math.max(e.slowT||0,1);cue(q,q.guard?'block':'struck','hit',own.id);G.p=q;quake(3);G.p=p;
  if(q.hp<=0)pvpDown(q,p);else sigOnHit(p,e,raw,heavy)}
/* a small red "Hit!" at whoever was just hit, for VERSUS.say seconds, afresh with every blow (owner 2026-12-26). Everybody in the match sees it: render.js draws it (drawHitSay).
   Blow after blow on the same one, the word grows (owner 2027-01-01): w is its number in HIT_WORDS. Blows closer than .15 s count as one, and 1.6 s without one starts again */
const HIT_STEPS=[3,6,10,15],HIT_CHAIN=new WeakMap();
const hitSay=q=>{const id=q.id||1,c=HIT_CHAIN.get(q)||{t:-9,n:0};HIT_CHAIN.set(q,c);if(G.t<c.t||G.t-c.t>1.6)c.n=0,c.t=-9;if(G.t-c.t>=.15){c.n++;c.t=G.t}const w=HIT_STEPS.filter(k=>c.n>=k).length,f=G.fx.find(f=>f.k==='hitsay'&&f.id===id);if(f){f.t=f.m;f.w=w}else G.fx.push({k:'hitsay',id,x:q.x,y:q.y,t:VERSUS.say,m:VERSUS.say,w})};
/* how much each opponent did to somebody within the last second */
const PVP_BURST=new WeakMap();
/* p holds the opponent e: false once it has lasted long enough or e slips out (a dodge, the safe seconds after a fall) */
function pvpHold(p,e){const q=e.pl,a=p.abil;if(!a||a.armed>VERSUS.grab||q.inv>0||q.dashT>0||q.pfr>G.t||G.pvp.st!=='play'||perkStops(q,true))return false;q.stunT=Math.max(q.stunT||0,.12);q.ccRest=G.t+VERSUS.ccRest;return true}
/* a pull moves an opponent at most 120 toward the place */
function pvpPull(e,x,y,k){const dx=x-e.x,dy=y-e.y,d=Math.hypot(dx,dy);if(d<30||e.pl.inv>0||titanOn(e.pl)||treeOn(e.pl)||perkStops(e.pl,true))return;const v=Math.min(d-24,120*k)*5.5;e.kx=dx/d*v;e.ky=dy/d*v}
/* somebody falls: the point, the flag they carried, and a few seconds until they are back */
function pvpDown(q,by){if(q.deadT>0||q.respawnT>0||!G.pvp)return;if(q.summon){q.hp=0;q.summonT=0;return}if(ashSave(q)){pvpDrop(q);return}/* marked with ash: they stand up again, and it is no knockout */if(bzRise(q)){pvpDrop(q);return}/* so it is with the other life of berserk */const V=G.pvp,o=pvpOwner(by),own=o&&o!==q&&o.tm!==q.tm?o:null,e=pvpFoe(q),me=G.p;
  q.hp=0;downClear(q);clearEncounterStatus(q);q.ccRest=0;q.slowT=0;PVP_BURST.delete(q);pvpDrop(q);G.fx.push({k:'ko',name:q.char,x:q.x,y:q.y,a:Math.round((q.face||0)*100)/100,t:.7,m:.7},{k:'ring',x:q.x,y:q.y-20,r:8,to:58,t:.3,m:.3,c:'#fff2d0'});burst(q.x,q.y-20,'#f0805c',20,200);sfxBy(q,'downed');cue(q,'downed');
  for(const k of PVP_FX)e[k]=0;(G.graves||(G.graves=[])).push({x:Math.round(q.x),y:Math.round(q.y),n:'Skeleton',s:0,t:G.t,st:G.stage});if(G.graves.length>12)G.graves.shift();q.respawnT=VERSUS.back;q.falls=(q.falls||0)+1;
  if(own){own.kos=(own.kos||0)+1;addRage(VERSUS.rage.ko,own);text(q.x,q.y-96,'KO','#ffd860',true);if(V.m==='tdm')V.sc[own.tm-1]++}
  const n=v=>esc(v.pname||label(v.char));for(const v of PVP_ALL||G.players)if(!v.ai){G.p=v;addLog(own?(own===v?'<b>You</b>':n(own))+' knocked out '+(q===v?'<b>you</b>':n(q))+'.':n(q)+' fell.')}G.p=me}
/* ---- The arena ---- */
const PVP_FIELDS=new Map();
/* The best round place of radius r on this stage: open ground with some trees and walls to hide behind (VERSUS.cover), away from the castle, the barracks and the watchtowers, all of it joined up,
   with a clear, dry spot for a base on two opposite sides. The same stage always gives the same one. */
function pvpField(r){const key=G.w.key+':'+r,old=PVP_FIELDS.get(key);if(old)return old;const W=G.w,flat=(x,y)=>(W.hills||[]).reduce((n,h)=>n+clamp((r+Math.max(h.a,h.b)-Math.hypot(h.x-x,h.y-y))/(2*Math.max(h.a,h.b)),0,1),0),N=Math.ceil(r/T),was=G.arena;G.arena=null;
  const far=[[G.safe,r+Math.hypot(HAVEN.w/2,HAVEN.d/2)+HAVEN.cor+30],...towers().map(w=>[w,r+WATCH.r+40]),...(bunkHere()?[[G.bk,r+BUNK.w/2+40]]:[])],spots=[];
  const val=new Float32Array(MW*MH);for(let i=0;i<val.length;i++)val[i]=W.map[i]?0:W.ground[i]===3?.45:1;
  for(let ty=N+2;ty<MH-N-2;ty+=2)for(let tx=N+2;tx<MW-N-2;tx+=2){const x=(tx+.5)*T,y=(ty+.5)*T;if(far.some(([o,d])=>Math.hypot(o.x-x,o.y-y)<d))continue;let n=0,s=0;for(let j=-N;j<=N;j+=2)for(let i=-N;i<=N;i+=2)if(i*i+j*j<N*N){n++;s+=val[idx(tx+i,ty+j)]}spots.push({x,y,open:s/n,k:1-Math.abs(s/n-VERSUS.cover)-flat(x,y)*.12})}
  spots.sort((a,b)=>b.k-a.k);let best=null;
  const clear=(x,y)=>{for(let a=0;a<8;a++)for(const d of [0,28,56])if(blocked(x+Math.cos(a*TAU/8)*d,y+Math.sin(a*TAU/8)*d,16)||wetAt(x+Math.cos(a*TAU/8)*d,y+Math.sin(a*TAU/8)*d))return false;return true};
  for(const s of spots.slice(0,60)){G.arena={x:s.x,y:s.y,r};for(let i=0;i<12;i++){if(best&&s.k<=best.v)break;const a=i*Math.PI/12,d=r-130,A={x:s.x-Math.cos(a)*d,y:s.y-Math.sin(a)*d},B={x:s.x+Math.cos(a)*d,y:s.y+Math.sin(a)*d};if(!clear(A.x,A.y)||!clear(B.x,B.y))continue;
      const F=pvpFlow(A),n=F[idx(B.x/T|0,B.y/T|0)];if(n<0)continue;let all=0,got=0;for(let q=0;q<F.length;q++){const x=(q%MW+.5)*T,y=((q/MW|0)+.5)*T;if(Math.hypot(x-s.x,y-s.y)<r-T&&!W.map[q]){all++;if(F[q]>=0)got++}}
      const v=s.k*(got/all)-Math.max(0,n*T/(2*d)-1.27)*.3;if(got/all>.8&&(!best||v>best.v))best={v,x:Math.round(s.x),y:Math.round(s.y),r,a,open:+s.open.toFixed(2),joined:+(got/all).toFixed(2),way:n,bases:[A,B].map(o=>({x:Math.round(o.x),y:Math.round(o.y)}))}}}
  G.arena=was;PVP_FIELDS.set(key,best);return best}
/* a hill in an arena is a wall you can't see over and a better place for whoever stands on it (owner 2026-12-25: "avoid map with prominent hills"): the arena is laid
   where the land is flattest, and a hill that still comes near it isn't there in this match. The browser does the same when it hears where the arena is (net.js) */
function pvpFlat(){const A=G.arena,W=G.w;if(!G.pvp||!A||!W||!W.hills)return;const L=W.hills.filter(h=>Math.hypot(h.x-A.x,h.y-A.y)>A.r+Math.max(h.a,h.b)+VERSUS.hill);if(L.length<W.hills.length)G.w=Object.assign({},W,{hills:L})/* a copy: the other games on this stage share the map (stageMap) */}
/* steps to o from every tile of the arena, -1 where there is no way */
function pvpFlow(o){const F=new Int16Array(MW*MH).fill(-1),A=G.arena,Q=[idx(clamp(o.x/T|0,0,MW-1),clamp(o.y/T|0,0,MH-1))];F[Q[0]]=0;const ok=pvpWalk(A);
  for(let h=0;h<Q.length;h++){const c=Q[h],x=c%MW,y=c/MW|0;for(const [i,j] of [[1,0],[-1,0],[0,1],[0,-1]]){const X=x+i,Y=y+j;if(X<0||Y<0||X>=MW||Y>=MH)continue;const n=idx(X,Y);if(F[n]>=0||!ok[n])continue;F[n]=F[c]+1;Q.push(n)}}return F}
let PVP_OK=null;
function pvpWalk(A){const k=G.w.key+':'+A.x+':'+A.y+':'+A.r;if(PVP_OK&&PVP_OK.k===k)return PVP_OK.m;const m=new Uint8Array(MW*MH),n=Math.ceil(A.r/T)+1,cx=A.x/T|0,cy=A.y/T|0;for(let y=Math.max(0,cy-n);y<=Math.min(MH-1,cy+n);y++)for(let x=Math.max(0,cx-n);x<=Math.min(MW-1,cx+n);x++)if(!pvpOut((x+.5)*T,(y+.5)*T)&&!blocked((x+.5)*T,(y+.5)*T,14))m[idx(x,y)]=1;PVP_OK={k,m};return m}
/* nobody leaves the arena: for whoever walks there it ends like a wall (blocked in game.js) */
const pvpOut=(x,y)=>{const A=G.arena;return !!A&&(x-A.x)*(x-A.x)+(y-A.y)*(y-A.y)>(A.r-10)*(A.r-10)};
/* where p starts: at their base, a little apart; in a Free for All as far from the others as it goes */
function pvpSpot(p){const V=G.pvp,A=G.arena;if(V.m!=='ffa'){const b=V.bases[p.tm-1],i=G.players.filter(q=>q.tm===p.tm&&!q.summon).indexOf(p),a=Math.atan2(A.y-b.y,A.x-b.x),o=(i%2?1:-1)*(20+22*(i>>1));return freeSpot(b.x+Math.cos(a+Math.PI/2)*o,b.y+Math.sin(a+Math.PI/2)*o,p.r||13)}
  let best=null,bd=-1;const n0=rnd(TAU),others=(PVP_ALL||G.players).filter(q=>q!==p&&!q.summon&&!(q.respawnT>0));for(let i=0;i<16;i++){const a=n0+i*TAU/16,r=A.r*(i%2?.8:.55),o=dryNear(A.x+Math.cos(a)*r,A.y+Math.sin(a)*r,16),F=blocked(o.x,o.y,14)||pvpHome()[idx(o.x/T|0,o.y/T|0)]<0,d=F?-1:others.length?Math.min(...others.map(q=>dist(q,o))):rnd(1);if(d>bd){bd=d;best=o}}
  return best||freeSpot(V.bases[0].x,V.bases[0].y,p.r||13)}
/* the tiles joined to the first base: nobody starts in a pocket cut off from the rest */
function pvpHome(){const V=G.pvp;return V.home||(V.home=pvpFlow(V.bases[0]))}
function pvpStock(p){Object.assign(p,VERSUS.bag);p.cd={slash:0,bolt:0,pull:0,dash:0,potion:0};if(G.arena)p.face=Math.atan2(G.arena.y-p.y,G.arena.x-p.x)}
/* ---- The match ---- */
/* A match on stage n: size is players a side. The players are already in G.players with their side in tm (in a Free for All, a number each) */
function pvpEnter(n,m,size){const M=VERSUS.modes[m];G.stage=n;G.seed=stagePlan(n).seed;setMapSize(STAGE_MW,STAGE_MH);G.w=stageMap(n,G.seed);
  G.enemies=[];G.shots=[];G.loot=[];G.fx=[];G.texts=[];G.npcs=[];G.fauna=[];G.props=[];G.hazards=[];G.decals=[];G.side=[];G.graves=[];G.obj=null;G.boss=null;G.arena=null;G.flesh=null;G.swarm=null;G.chain={n:0,t:0,tier:null};G.link=null;G.killsStage=0;G.clearPending=0;G.hope=G.hopeMax=G.hopeSpent=0;
  G.hour=STAGES[n-1].h;G.wx=wxStageRoll();placeInStage(n);G.gate.open=false;const f=pvpField(pvpSpan(m,m==='ffa'?Math.max(2,G.players.length):size));
  G.arena={x:f.x,y:f.y,r:f.r};G.pvp={m,n:size,st:'count',t:VERSUS.count,time:M.time,goal:M.goal(size),sc:[0,0],win:0,extra:false,alone:0,bases:f.bases,f:m==='ctf'?f.bases.map(b=>({x:b.x,y:b.y,by:0,home:true,t:0})):[]};pvpFlat();
  for(const p of G.players)pvpJoin(p);G.p=G.players[0]||null;updateFlow();G.banner={t:VERSUS.count,a:M.n,b:pvpAim(m,G.pvp.goal)};return G.pvp}
const pvpAim=(m,g)=>m==='ctf'?'Take their flag to your base '+g+' times':m==='tdm'?'First side to '+g+' knockouts wins':'First to '+g+' knockouts wins';
function pvpJoin(p){const was=G.p;p.lvl=VERSUS.lvl;p.kos=p.kos||0;p.falls=p.falls||0;p.caps=p.caps||0;p.flag=0;p.rage=0;p.weapon=weaponOf(p.char);G.p=p;recalc();fillUp(p);const o=pvpSpot(p);p.x=o.x;p.y=o.y;pvpStock(p);p.inv=VERSUS.safe;G.p=was||p}
const pvpName=i=>{const V=G.pvp;return V.m==='ffa'?((G.players.find(q=>q.tm===i)||{}).pname||'Nobody'):(V.fac||['Heroes','Villains'])[i-1]};
function pvpEnd(win){const V=G.pvp;if(V.st==='over')return;V.st='over';V.t=VERSUS.over;V.win=win;G.shots=[];G.hazards=[];for(const p of G.players){downClear(p);p.flag=0;if(p.respawnT>0)p.respawnT=.01}G.banner=null}
/* points a side, or a player, has */
const pvpTally=()=>{const V=G.pvp;return V.m==='ffa'?G.players.filter(q=>!q.summon).map(q=>[q.tm,q.kos||0]):[[1,V.sc[0]],[2,V.sc[1]]]};
/* everything that isn't moving or fighting, once a step: the clock, the flags, who has won */
function pvpJudge(dt){const V=G.pvp;if(V.st==='count'&&startWait(dt))return;V.t-=dt;if(V.st==='count'){if(V.t<=0){V.st='play';V.t=V.time;G.banner=null/* the browser says "Game on!" */}return}if(V.st!=='play')return;
  if(V.m==='ctf')pvpFlags(dt);const L=pvpTally().sort((a,b)=>b[1]-a[1]),top=L[0]||[0,0],even=L.length>1&&L[1][1]===top[1];
  const sides=new Set(G.players.filter(q=>!q.summon).map(q=>q.tm));if(sides.size<2){V.alone+=dt;if(V.alone>VERSUS.alone){pvpEnd([...sides][0]||0);return}}else V.alone=0;
  if(top[1]>=V.goal&&!even||V.extra&&!even){pvpEnd(top[0]);return}
  if(V.t<=0){if(!even)pvpEnd(top[0]);else if(!V.extra){V.extra=true;V.t=VERSUS.extra;G.banner={t:3,a:'Extra time',b:V.m==='ctf'?'The next flag wins':'The next knockout wins'}}else pvpEnd(0)}}
/* what a match sounds like (flags, knockouts, the last seconds, the end) every browser tells from this state, each for its own side and wherever they stand: vsHear in arena.js */
/* Capture the Flag: walk over their flag to take it, bring it to your own base while your own flag stands there. A dropped flag lies for a while:
   its own side sends it home by touching it, the other can take it up again */
function pvpFlags(dt){const V=G.pvp,F=VERSUS.flag;V.f.forEach((f,i)=>{const side=i+1,home=V.bases[i],back=()=>{f.x=home.x;f.y=home.y;f.by=0;f.home=true;f.t=0};
    if(f.by){const c=G.players.find(q=>q.id===f.by);if(!c||c.flag!==side||c.respawnT>0||c.deadT>0){f.by=0;f.t=F.lie;return}f.x=c.x;f.y=c.y;const b=V.bases[c.tm-1];
      if(dist(c,b)<F.base){if(V.f[c.tm-1].home){c.flag=0;c.caps=(c.caps||0)+1;V.sc[c.tm-1]++;back();addRage(30,c);G.banner={t:2.6,a:pvpName(c.tm)+' score',b:(c.pname||label(c.char))+' brought the flag home'};G.fx.push({k:'ring',x:b.x,y:b.y,r:20,to:150,t:.7,m:.7,c:c.tm===1?'#6fb8ff':'#ff7a6a'})}
        else if(!(f.say>G.t)){f.say=G.t+2;text(c.x,c.y-96,'Your own flag is away','#ffd080',true)}}return}
    if(!f.home){f.t-=dt;if(f.t<=0){back();G.banner={t:2,a:'Flag returned',b:pvpName(side)+' have their flag back'};return}}
    for(const q of G.players){if(q.summon||q.deadT>0||q.respawnT>0||q.fz>0||dist(q,f)>F.reach)continue;
      if(q.tm===side){if(!f.home){back();text(q.x,q.y-92,'Flag returned','#86dccb',true);G.banner={t:2,a:'Flag returned',b:pvpName(side)+' have their flag back'};break}continue}
      if(q.flag)continue;f.by=q.id;f.home=false;q.flag=side;text(q.x,q.y-92,'You have the flag','#ffe27a',true);G.banner={t:2,a:pvpName(q.tm)+' have the flag',b:(q.pname||label(q.char))+' took it'};break}})}
function pvpDrop(q){const V=G.pvp;if(!q.flag||!V||!V.f.length){q.flag=0;return}const f=V.f[q.flag-1],o=dryNear(q.x,q.y,12);q.flag=0;f.by=0;f.x=o.x;f.y=o.y;f.t=VERSUS.flag.lie;f.home=false}
/* what the hits left on somebody: pushes, stuns (shorter than an enemy's, with a rest after each) and slows */
function pvpSettle(q,dt){const e=pvpFoe(q),F=VERSUS;if(perkGuard(q,true)){/* a push alone doesn't ring: the beam pushes too, and it goes through the shield */if(PVP_FX.some(k=>!['flash','redT','kx','ky'].includes(k)&&e[k]>0))perkStops(q,true);for(const k of PVP_FX)e[k]=0}if(e.kx||e.ky){if(!(q.dashT>0)&&!e.dead&&!titanOn(q)&&!treeOn(q)&&!q.dive)move(q,e.kx*dt,e.ky*dt);const k=Math.pow(.004,dt);e.kx*=k;e.ky*=k;if(Math.hypot(e.kx,e.ky)<6)e.kx=e.ky=0}
  const c=Math.max(e.stunT||0,e.frozenT||0,e.airT||0,e.voidT||0);if(c>0){if(!(q.ccRest>G.t)&&!(q.inv>0)){const H=KITNUM.all.hold,t=e.abH?Math.min(H.max,c*H.k):Math.min(F.ccMax,c*F.ccK);q.stunT=Math.max(q.stunT||0,t);if(e.zz)q.zz=e.zz;q.ccRest=G.t+t+F.ccRest;q.chg=q.holdT=0;q.beam=null;if(e.frozenT>0)G.fx.push({k:'kit',p:'ice',x:q.x,y:q.y,r:30,t,m:t,u0:0,c:'#bff0ff'})}e.stunT=e.frozenT=e.airT=e.voidT=0}e.abH=e.zz=0;
  if(e.tiedT>0){e.slowT=Math.max(e.slowT||0,.3);e.tiedT=Math.min(4,e.tiedT)-dt}if(e.slowT>0){q.slowT=Math.max(q.slowT||0,Math.min(F.slowMax,e.slowT));e.slowT=0}if(q.slowT>0)q.slowT=Math.max(0,q.slowT-dt);for(const k of ['markT','exposedT','brokenT','shatterT','staggerT','flash','redT'])if(e[k]>0)e[k]=Math.max(0,e[k]-dt)}
/* one step of a match, in place of update() */
function pvpUpdate(dt){const V=G.pvp;G.t+=dt;const hold=V.st!=='play';
  for(const p of G.players.slice()){if(!G.players.includes(p))continue;if(hold){p.stunT=Math.max(p.stunT||0,.12);p.inv=Math.max(p.inv||0,.2);if(p.input){p.actions=[];p.input.l=p.input.r=false}}pvpAs(p,()=>{if(p.ult){tickUlt(dt);tagOwned(p)}p.comboPop=0;p.combo=0;if(p.pet)petTurn(p,dt);else if(p.ai)aiTurn(p,dt);else updatePlayer(p,dt)})}
  G.p=G.players[0];seatStep();summonTick(dt);
  const who=id=>G.players.find(q=>(q.id||1)===id);
  if(G.hazards.length){const all=G.hazards,keep=[];G.hazards=[];for(const h of all){const o=who(h.pid);if(!o)continue;G.hazards=[h];pvpAs(o,()=>tickHazards(dt));keep.push(...G.hazards)}G.hazards=keep}
  for(const s of G.shots.slice()){const o=who(s.pid);if(!o){s.life=0;s.pooled=true;continue}const n=s.zd?Math.min(12,Math.ceil(Math.hypot(s.vx,s.vy)*dt/14)):1;pvpAs(o,()=>{for(let i=0;i<n&&(!i||s.life>0);i++)shotStep(s,dt/n);if(s.life<=0&&s.breaks&&!s.pooled){s.pooled=!s.pool;explode(s)}})}
  G.shots=G.shots.filter(s=>s.life>0);
  for(const q of G.players){pvpSettle(q,dt);playerStatus(q,dt)}bodyStep();
  for(const q of G.players){if(q.lx!==undefined&&dt>0){q.vx=(q.x-q.lx)/dt;q.vy=(q.y-q.ly)/dt}q.lx=q.x;q.ly=q.y}
  pvpJudge(dt);G.p=G.players[0]||null;G.hitStop=0;tickFx(dt);if(G.banner){G.banner.t-=dt;if(G.banner.t<=0)G.banner=null}}
/* what the browser is told, as one short text: only sent when it changes. A carried flag stands where its carrier does */
const pvpWire=()=>{const V=G.pvp;return V?JSON.stringify({m:V.m,n:V.n,st:V.st,t:Math.max(0,Math.ceil(V.t)),sc:V.sc,g:V.goal,w:V.win,x:V.extra?1:0,fac:V.fac,b:V.bases.map(o=>[o.x,o.y]),f:V.f.map(f=>[f.by?0:Math.round(f.x),f.by?0:Math.round(f.y),f.by||0,f.home?1:0]),p:G.players.filter(q=>!q.summon).map(q=>[q.id,q.kos||0,q.falls||0,q.caps||0])}):''};
function pvpRead(s){let o=null;try{o=s?JSON.parse(s):null}catch(e){}if(!o||!VERSUS.modes[o.m]){G.pvp=null;return}
  G.pvp={m:o.m,n:o.n,st:o.st,t:o.t,at:G.t,sc:o.sc,goal:o.g,win:o.w,extra:!!o.x,fac:o.fac,bases:o.b.map(a=>({x:a[0],y:a[1]})),f:o.f.map(a=>({x:a[0],y:a[1],by:a[2],home:!!a[3]}))};for(const [id,k,d,c] of o.p){const q=G.players.find(v=>v.id===id);if(q){q.kos=k;q.falls=d;q.caps=c}}}
/* where flag f is on this screen */
const pvpFlagAt=f=>f.by?G.players.find(q=>q.id===f.by)||f:f;
/* ---- AI players: they fill empty places in a lobby, so a match can be played without a full house ---- */
const PVP_BOT={think:.14,see:520,keep:{shoot:250,spell:230},low:.4};
/* the way to o: a few steps down the flow, straight when nothing is between */
const PVP_WAYS=new WeakMap();
function pvpWay(p,o){if(dist(p,o)<260&&los(p,o)&&!blocked(p.x+(o.x-p.x)*.2,p.y+(o.y-p.y)*.2,14))return o;const b=PVP_WAYS.get(p);let F=b&&G.t-b.t<.7&&Math.hypot(b.x-o.x,b.y-o.y)<90?b.F:null;if(!F){F=pvpFlow(o);PVP_WAYS.set(p,{t:G.t,x:o.x,y:o.y,F})}
  let x=clamp(p.x/T|0,1,MW-2),y=clamp(p.y/T|0,1,MH-2),v=F[idx(x,y)],to=null;if(v<0){let bd=1e9;for(let j=-2;j<=2;j++)for(let i=-2;i<=2;i++){const X=clamp(x+i,0,MW-1),Y=clamp(y+j,0,MH-1),f=F[idx(X,Y)];if(f>=0&&i*i+j*j<bd){bd=i*i+j*j;to={x:(X+.5)*T,y:(Y+.5)*T}}}return to||o}
  for(let n=0;n<4&&v>0;n++){let bx=x,by=y;for(const [i,j] of [[1,0],[-1,0],[0,1],[0,-1]]){const f=F[idx(x+i,y+j)];if(f>=0&&f<v){v=f;bx=x+i;by=y+j}}if(bx===x&&by===y)break;x=bx;y=by;const q={x:(x+.5)*T,y:(y+.5)*T};if(to&&!los(p,q))break;to=q}return to||o}
function pvpBot(p,dt){const i=p.aiIn||(p.aiIn={x:0,y:0,ax:p.x,ay:p.y-22,l:false,t:0}),V=G.pvp,B=PVP_BOT;i.t-=dt;if(p.respawnT>0||V.st!=='play'){i.x=i.y=0;i.l=false;return}if(i.t>0)return;i.t=B.think;
  const W=WEAPONS[p.weapon]||{},ranged=rangedArm(p),want=ranged?B.keep[armOf(p)]||B.keep.spell:(W.reach||50)*.7,low=p.hp<p.s.maxHp*B.low;let foe=null,bd=1e9;for(const e of G.enemies){if(!foeAlive(e)||concealed(e,p)&&dist(e,p)>160)continue;const d=dist(e,p)*(e.pl.flag?.6:1)*(los(e,p)?1:1.5);if(d<bd){bd=d;foe=e}}
  let goal=foe,run=false;
  if(V.m==='ctf'&&!p.summon){const mine=V.f[p.tm-1],theirs=V.f[2-p.tm],home=V.bases[p.tm-1],odd=G.players.filter(q=>!q.summon).indexOf(p)%2;
    if(p.flag&&(mine.home||!mine.by||dist(p,home)>90&&G.players.filter(q=>q.tm===p.tm&&!q.summon).length>1)){goal=mine.home||mine.by?home:mine;run=true}else if(p.flag)goal=mine;else if(!mine.home&&(odd||theirs.by||dist(p,mine)<400))goal=mine;else if(!theirs.by)goal=theirs;else goal=foe||theirs}
  let tx=p.x,ty=p.y;const near=foe&&dist(foe,p)<(run?260:B.see)&&los(foe,p);
  if(near){const d=dist(foe,p),a=Math.atan2(foe.y-p.y,foe.x-p.x),side=((G.t*.6+p.id*3.1)|0)%2?1:-1;i.ax=foe.x+(foe.pl.vx||0)*d/900;i.ay=foe.y-22+(foe.pl.vy||0)*d/900;
    if(d>want+30){const o=pvpWay(p,foe);tx=o.x;ty=o.y}else if(ranged&&d<want-70){tx=p.x-Math.cos(a)*80;ty=p.y-Math.sin(a)*80}else{tx=p.x+Math.cos(a+side*Math.PI/2)*50;ty=p.y+Math.sin(a+side*Math.PI/2)*50}
    if(perkOn(p,'BlitzMetronome'))p.aiHold=0;const reach=treeOn(p)?d<KITNUM.Druid.tree.r:d<=(ranged?want+160:(W.reach||50)+(foe.r||14)+8);if(p.abil&&!keepsAttack(p))i.l=!i.l;else if(reach&&perkOn(p,'BlitzMetronome'))i.l=true;else if(reach){if(p.aiHold>0){p.aiHold-=B.think;i.l=true}else if(Math.random()<(titanOn(p)||rideReady(p)||abilBuff(p,'price')?.35:.07)){p.aiHold=1.1;i.l=true}else i.l=!i.l}else i.l=false;
    if(p.rage>=100&&d<240&&!p.ult&&!p.summon&&!p.carry&&!(p.hushT>0||p.stunT>0)&&!foe.pl.ult/* whoever is in the middle of one cannot be hurt */&&Math.random()<.3)p.aiDo='ult';else if(aiFinish(p,d)||!(p.abilT>0)&&!p.abil&&!p.abilCast&&d<300&&Math.random()<.12&&aiWants(p,d))p.aiDo='ability';else if(low&&p.potions>0&&Math.random()<.25)p.aiDo='potion';else if(!(p.cd.dash>0)&&(low||run)&&Math.random()<.12)p.aiDo='dash';else if(perkBot(p,foe,d,low,run))p.aiDo='perk'}
  else{i.l=false;p.aiHold=0}
  if(goal&&(!near||V.m==='ctf'&&(run||!goal.pl&&dist(p,goal)<420))){const o=pvpWay(p,goal);tx=o.x;ty=o.y;if(!near){i.ax=tx;i.ay=ty-22}}
  {const a=!run&&aiAnvil(p);if(a){tx=a.x;ty=a.y}}
  const dx=tx-p.x,dy=ty-p.y,L=Math.hypot(dx,dy);if(L>10){i.x=dx/L;i.y=dy/L;if(blocked(p.x+i.x*20,p.y+i.y*20,p.r||13)){const a=Math.atan2(i.y,i.x)+(((G.t*.8+p.id)|0)%2?1:-1)*Math.PI/2;i.x=Math.cos(a);i.y=Math.sin(a)}}else i.x=i.y=0}
