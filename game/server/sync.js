'use strict';
/* Builds one snapshot per client. Each client is sent only what changed since its last snapshot, and only what is near its player. */
const NEAR=1300,EVENT_AOI=1500,TOWER_AOI=2200;// from the watchtower you see further
const ENEMY_SKIP=new Set(['mad','madX','madY','madLook','spoke','attacking','xp','gold','dmg','sp','cd','wander','wa','still','kx','ky','spT','smT','mdT','healT','hitCd','pid','dead','id','th','tok','tokT','slotA','windMax','delayed','comboLeft','rushT','punishCd','lostT','alerted','strafeT','strafeD','hideT','hideAt','struck','reactAt','dragA','biteT','wailHit','driftTo','wardT','eyeCd','finHit','finS','finTk','finTk2','finBell','airT','airM','airH','jug','thrN','ccR','pullT','pullX','pullY','pullS','panicX','panicY','slamCd','lastD','lastA','hiT','dnT','dnN','dnS','dnY','bunBy','bunW','napBy','gasBy','slapT','sleepyX','abH','zz','fltT','flU','flH','dragT','dragK','slN','slBy','emBy','bldTk','bldD','bldBy']);
const NPC_SKIP=new Set(['kx','ky','t','sp','sw','scare','dead','id']);
const LOOT_SKIP=new Set(['t','amt','id','in']);
const OWN_SKIP=new Set(['btN','smokeAt','ashBy','rwH','rwT','rwB','stompCd','mgS','pb','pxn','pgT','pseen','ptk','pfr','copT','lvM','lvH','lvN','pk','hop','slept','wbPrev','goldRel','goldDash','goldA','input','actions','ack','id','pov','lz','lv','slam','landT','jcT','gvx','gvy','stepT','stepA','clT','cj','hopA','csT','blow','clickLatch','holdT','jumpT','jumpX','jumpY','jumpP','ovT','ovN','lg','rnT','rnK','ovX','ovY','ovAx','ovAy','ovP','atkBuf','atkQ','holT','holQ','combo_','x','y','vx','vy','lx','ly','toxinTick','fallT','finHitT','sitF','sitR']);
const OTHER_KEEP=['tor','char','pname','r','hp','lvl','face','pov','lz','lg','fz','cl','cs','cn','atkL','walk','moving','moveA','mv','inv','dashT','dashX','dashY','jumpT','hitT','guard','castT','atkT','atkDur','pickT','swing','swingA','swingR','swingArc','fastT','magicT','healFx','pillT','pillC','weapon','deadT','respawnT','reviveTarget','reviveProgress','stats','carry','grabT','possT','stunT','webT','toxicLoad','loadMark','rust','fieldRust','voidMate','voidAx','voidAy','abil','abilCast','cop','sprint','chg','gAura','bzk','bzu','arrow','beam','lungeT','lungeA','dive','sing','chgTier','timeBuffT','boost','voidF','risen','rideWith','tankPool','tankMax','tpT','empT','pet','rise','bite','owner','bootsT','ironT','fangT','emberT','hgFireT','slp','sit','wl','pin','tm','flag','slowT','hol','holD','px','pw','jp','pr','dz','rw','mg','kl','ashT','zz','bat','bldT','weakT'];
let nextEnt=1;
const entId=o=>o.id||(o.id=nextEnt++);
const rnum=(k,v)=>k==='x'||k==='y'||k==='walk'?Math.round(v*10)/10:Math.round(v*100)/100;
const replacer=(k,v)=>typeof v==='number'?Math.round(v*100)/100:v;
function val(k,v){if(typeof v==='number')return rnum(k,v);if(v&&typeof v==='object')return JSON.stringify(v,replacer);return v}
function flatten(o,skip){const f={};for(const k in o){if(skip.has(k))continue;const v=o[k];if(v===undefined||typeof v==='function')continue;f[k]=val(k,v)}return f}

/* Changed fields per object, plus the ids that are gone */
function diff(items,known,toFlat,once){
  const upd=[],seen=new Set();
  for(const o of items){
    const id=entId(o);seen.add(id);const prev=known.get(id);
    if(!prev){const f=toFlat(o);known.set(id,f);upd.push(Object.assign({id},f));continue}
    if(once&&o.home!==2)continue;/* the Necromancer's skulls turn as they hunt (soulStep in game.js), so where they are is told all the time */
    const f=toFlat(o);let d=null;
    for(const k in f)if(f[k]!==prev[k]){(d=d||{id})[k]=f[k]}
    for(const k in prev)if(!(k in f)){(d=d||{id})[k]=null}
    known.set(id,f);if(d)upd.push(d);
  }
  const rm=[];for(const id of known.keys())if(!seen.has(id)){rm.push(id);known.delete(id)}
  return upd.length||rm.length?[upd,rm]:undefined;
}
function newClient(){return{g:{},p:new Map(),e:new Map(),n:new Map(),an:new Map(),h:new Map(),l:new Map(),z:new Map(),pr:new Map()}}
const near=(a,o,r)=>Math.hypot(a.x-o.x,a.y-o.y)<r;

function snapshot(room,me,known,tick){
  const G=room.G,out={t:'s',k:tick,a:me.ack},AOI=me.fz>0?TOWER_AOI:NEAR;
  const players=diff(G.players,known.p,q=>{
    if(q===me){const f=flatten(q,OWN_SKIP);f.x=rnum('x',q.x);f.y=rnum('y',q.y);return f}
    const f={x:rnum('x',q.x),y:rnum('y',q.y),s:JSON.stringify({maxHp:Math.round(q.s.maxHp)})};for(const k of OTHER_KEEP)if(q[k]!==undefined)f[k]=val(k,q[k]);/* their perk: rivals see it from its first use on; pg: it is not ready yet */if(q.perk&&(!G.pvp||q.pseen||G.pvp.m!=='ffa'&&q.tm===me.tm)){f.perk=q.perk;f.pg=q.perkT>0?1:0}return f});
  if(players)out.p=players;
  const e=diff(G.enemies.filter(o=>o.kind==='boss'||near(me,o,AOI)),known.e,o=>flatten(o,ENEMY_SKIP));if(e)out.e=e;
  const n=diff(G.npcs.filter(o=>near(me,o,AOI)),known.n,o=>flatten(o,NPC_SKIP));if(n)out.n=n;
  const an=diff((G.fauna||[]).filter(o=>near(me,o,AOI)),known.an,o=>({beast:1,k:o.k,v:o.v,seed:o.seed,x:rnum('x',o.x),y:rnum('y',o.y),a:rnum('a',o.a),st:o.st,z:Math.round(o.z),flash:o.flash>0?.16:0}));if(an)out.an=an;
  const shot=s=>{const o={x:rnum('x',s.x),y:rnum('y',s.y),vx:Math.round(s.vx),vy:Math.round(s.vy),r:s.r,from:s.from,fx:s.fx,col:s.col,a:rnum('a',s.a||0),small:s.small?1:0,spell:s.spell?1:0};if(s.piercing)o.piercing=1;if(s.tier>0)o.tier=s.tier;if(s.lob)o.lob=rnum('lob',s.lob);if(s.hopT)o.hopT=rnum('hopT',s.hopT);if(s.big)o.big=1;if(s.ar)o.ar=s.ar;if(s.bz)o.bz=1;if(s.hs)o.hs=s.hs;if(s.bl)o.bl=1;if(s.nr)o.nr=s.nr;if(s.zd){if(s.tl)o.tl=s.tl;o.z0=s.z0;o.zd=s.zd;o.zt=s.zt;o.arc=s.arc;o.trav=Math.round(s.trav||0)}else if(s.z0)o.z0=s.z0;if(s.home===2)o.home=2;if(s.missile){o.missile=1;o.target=s.target||0}if(s.voidOrb){o.voidOrb=1;o.target=s.target||0}return o};
  const h=diff(G.shots.filter(o=>near(me,o,AOI)),known.h,shot,true);if(h)out.h=h;
  const hazard=z=>({x:rnum('x',z.x),y:rnum('y',z.y),r:z.r,t:rnum('t',z.t),from:z.from,col:z.col,k:z.kind||'',age:rnum('age',z.age||0),fire:z.fire?1:undefined,bl:z.bl?1:undefined,a:z.fan?rnum('a',z.a):undefined,fan:z.fan?rnum('fan',z.fan):undefined});
  const z=diff((G.hazards||[]).filter(o=>near(me,o,AOI)),known.z,hazard,true);if(z)out.z=z;
  const l=diff(G.loot.filter(o=>near(me,o,AOI)),known.l,o=>flatten(o,LOOT_SKIP));if(l)out.l=l;
  const prop=o=>({x:rnum('x',o.x),y:rnum('y',o.y),r:o.r,k:o.kind,t:rnum('t',o.t||0),by:o.by||0,d:o.done?1:0,q:o.q||''});
  const pr=diff((G.props||[]).filter(o=>near(me,o,AOI)||o.kind==='drop'||(o.kind&&o.kind.startsWith('sq_'))),known.pr,prop);if(pr)out.pr=pr;
  /* Room-wide values. The banner is only sent when a new one appears, and the client counts it down. */
  const b=G.banner;if(b&&!b.t0){b.t0=b.t;b.bid=entId({})}
  const g={pv:G.pvWire||'',cn:G.count>0?Math.ceil(G.count):0,fd:G.fd||'',pc:G.pc||'',lx:G.lx||'',bs:G.bk&&G.bk.shut?1:0,hour:Math.round(G.hour*20)/20,wx:G.wx?G.wx.k+':'+G.wx.lv:'',kills:G.killsStage,hope:G.hope,maxHope:G.hopeMax,hopeSpent:G.hopeSpent||0,ar:G.arena?JSON.stringify({x:Math.round(G.arena.x),y:Math.round(G.arena.y),r:Math.round(G.arena.r)}):'',sd:G.sideWire||'',obj:G.obj?JSON.stringify({i:G.obj.i,d:G.obj.done?1:0,h:(G.obj.steps[G.obj.i]||{}).have||0,n:(G.obj.steps[G.obj.i]||{}).need||0,l:(G.obj.steps[G.obj.i]||{}).label||'',tg:(G.obj.wire||{}).tg||[],hn:(G.obj.wire||{}).hn||0}):'',gate:G.gate.open?1:0,boss:G.boss?entId(G.boss):0,bd:G.bossDown||0,ban:b?JSON.stringify({a:b.a,b:b.b,t:b.t0,i:b.bid}):'',time:Math.floor(G.t/3)*3,td:Math.round((G.tide||0)*20)/20,sw:G.swarm?JSON.stringify({w:G.swarm.wave,l:G.swarm.left,b:Math.ceil(G.swarm.breakT),o:G.swarm.over?1:0}):'',ch:G.chain?G.chain.n:0,ct:G.chain?Math.round(Math.max(0,G.chain.t)*10)/10:0,lk:G.link?JSON.stringify({n:G.link.ids.length,t:Math.round(G.link.t*10)/10,in:G.link.ids.indexOf(me.id)>=0?1:0}):''};
  let gd=null;for(const k in g)if(g[k]!==known.g[k]){(gd=gd||{})[k]=g[k];known.g[k]=g[k]}
  if(gd)out.g=gd;
  const evs=[];for(const v of room.ev){if(v.to!==undefined?v.to===me.id:(v.x===undefined||Math.hypot(v.x-me.x,v.y-me.y)<Math.max(AOI,EVENT_AOI)))evs.push(v.e)}
  if(evs.length)out.v=evs;
  return out;
}
module.exports={snapshot,newClient};
