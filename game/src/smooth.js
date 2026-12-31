/* ---------- The smooth bodies of Falcon EX, Pixie and June (owner 2026-12-31) ----------
   SMOOTH_BODIES is the one switch, also in Settings. Off, or where their files are missing (the single-file page), everything is as before.
   In a match (the second half of this file): for the heroes in SMOOTH_ART.match, in all three graphics styles (three/fighter.js).
   On the choosing screen: the finished picture at once, then the hero comes to life on a stage of its own (three/smooth.js) and goes through a round of moves without a
   sound. A button plays one move, with its sounds. If the model does not come, the picture stays. */
const SMOOTH_BODIES={on:store.get('dayrim-smooth')!=='off',who:{Patriot:'falcon-ex','Mirror Jester':'mirror-jester',Ranger:'june-ranger'}};
const smHave=()=>!!SMOOTH_ART.model,smId=n=>SMOOTH_BODIES.on&&smHave()&&!SM.bad&&Object.hasOwn(SMOOTH_BODIES.who,n)?SMOOTH_BODIES.who[n]:null;
/* wait: how long a hero is looked at before the model is fetched, so running down the list of names loads nothing */
const SM={S:null,box:null,pic:null,id:null,at:0,last:0,open:false,turn:0,loud:false,snd:null,more:false,on:null,bad:false,seen:0,wait:.25};
const SM_BLOB=new Map(),SM_PACK=new Map();
/* the small face in the lists of characters (tools/smooth_faces.py), or null: the old picture */
const smFace=n=>{const id=smId(n);return id?SMOOTH_ART.face[id]:null};
/* the lists that are on the page change with the switch */
function smFaces(){for(const n in SMOOTH_BODIES.who)for(const i of document.querySelectorAll('#csro [data-c="'+n+'"] i,.vl-ch [data-v="'+n+'"] i'))i.style.cssText=vsFace(n);const i=document.querySelector('#cstext>i');if(i&&PVU.hero)i.style.cssText=vsFace(PVU.hero)}
function smSwitch(on){SMOOTH_BODIES.on=on;store.set('dayrim-smooth',on?'on':'off');smFaces();if(!on){smStop();smFree()}if($('csacts')&&PVU.hero)csActs(PVU.hero)}
const smCast=id=>SMOOTH_ART.buttons.casts.find(c=>c.id===id);
/* ---- sounds: each is a part of one of the game's own .snd files, handed to the player as an address of its own ---- */
const smPack=url=>{let P=SM_PACK.get(url);if(!P){P=fetch(url).then(r=>{if(!r.ok)throw new Error(r.status);return r.arrayBuffer()});P.catch(()=>SM_PACK.delete(url));SM_PACK.set(url,P)}return P};
async function smSounds(id){if(!ac||muted||!SM.S)return;if(!SM.snd)SM.snd=new PV3_MOD.SmoothSounds({context:ac,out:mainOut(),url:f=>SM_BLOB.get(f)});
  const S=SM.snd,files=[...new Set(Object.values(SMOOTH_ART.moves[id].sounds).flat())].filter(f=>SMOOTH_ART.snd[f]);
  await Promise.all(files.map(async f=>{if(SM_BLOB.has(f))return;const [url,at,len]=SMOOTH_ART.snd[f];if(at===undefined){SM_BLOB.set(f,new URL(url,document.baseURI).href);return}
    try{const b=await smPack(url),n=4+new DataView(b).getUint32(0,true)+at;if(!SM_BLOB.has(f))SM_BLOB.set(f,URL.createObjectURL(new Blob([b.slice(n,n+len)],{type:'audio/mpeg'})))}catch(e){}}));
  SM_PACK.clear();if(SM.snd===S)await S.load(files.filter(f=>SM_BLOB.has(f)))}
const smHush=()=>{if(SM.snd)SM.snd.hush()};
/* ---- the stage ---- */
let PV3_MOD=null;
function smMake(){if(SM.S||SM.bad)return;PV3_MOD=FX3.mod;const light=phoneLow()||voxLvl()==='low'||voxLvl()==='light';
  try{const S=SM.S=FX3.mod.createSmoothShow({bytes:f=>fetch(SMOOTH_ART.model[f]).then(r=>{if(!r.ok)throw new Error(r.status);return r.arrayBuffer()}),lists:SMOOTH_ART.moves,buttons:SMOOTH_ART.buttons,light,still:reduced}),h=S.show;
    const ok=()=>SM.loud&&!muted&&SM.snd;h.onSound=s=>{if(ok())SM.snd.play(s)};h.onBed=b=>{if(SM.snd&&(!b||ok()))SM.snd.bed(b)};h.onHush=smHush;
    S.canvas.className='sm-cv';S.canvas.setAttribute('aria-hidden','true')}catch(e){SM.S=null;smFail('Smooth figures unavailable',e)}}
function smBox(cv){if(!SM.box){const b=SM.box=document.createElement('div');b.className='sm-box';SM.pic=document.createElement('img');SM.pic.className='sm-pic';SM.pic.alt='';SM.pic.draggable=false;b.append(SM.pic)}
  if(SM.box.parentNode!==cv.parentNode)cv.after(SM.box);if(SM.S&&SM.S.canvas.parentNode!==SM.box)SM.box.prepend(SM.S.canvas)}
/* true: the smooth figure is on the stage, so the block body is not drawn */
function smDraw(n,now,cv){const id=smId(n);if(!id||splashOn()||modesOn()){smHide();return false}if(PV3.failed&&!FX3.mod)return smFail();
  const t=now/1000,dt=clamp(t-SM.last,0,.25);SM.last=t;SM.seen=now;if(FX3.mod)smMake();if(SM.bad)return false;
  smBox(cv);if(SM.id!==id){if(SM.S)SM.S.close();smHush();SM.id=id;SM.at=t;SM.open=false;SM.loud=false;SM.turn=PVU.turn;SM.pic.src=SMOOTH_ART.pic[id];SM.pic.style.opacity=1;smLit(null)}
  SM.box.hidden=false;const S=SM.S;if(!S)return true;
  if(!SM.open&&t-SM.at>=SM.wait){SM.open=true;S.open(id).then(ok=>{if(ok&&SM.id===id&&S.ready)smSounds(id)})}
  if(PVU.turn!==SM.turn){S.turn(-(PVU.turn-SM.turn));SM.turn=PVU.turn}
  if(muted&&SM.loud){SM.loud=false;smHush()}
  const r=cv.getBoundingClientRect(),p=SM.panel&&!SM.panel.hidden&&SM.panel.parentNode===cv.parentNode?SM.panel.offsetWidth+8:0;
  let drawn=false;try{drawn=S.frame(dt,Math.max(64,r.width),Math.max(64,r.height),{left:0,right:p,top:0,bottom:Math.min(64,r.height*.18)})}catch(e){return smFail('Smooth figures off',e)}
  const o=drawn?S.picture:1;S.canvas.style.visibility=drawn?'':'hidden';SM.pic.style.opacity=o;smLit(S.failed?'!':S.playing);return true}
function smHide(){if(!SM.id)return;SM.id=null;SM.open=false;SM.loud=false;if(SM.S)SM.S.close();smHush();if(SM.box)SM.box.hidden=true}
/* away from the screen: the memory goes back */
function smStop(){smHide();if(SM.S){SM.S.canvas.remove();SM.S.dispose();SM.S=null}SM.snd=null}
/* this device cannot draw them: the block bodies and their buttons again, until the page is loaded anew */
function smFail(why,e){if(e)console.warn(why,e);SM.bad=true;smStop();smFaces();if($('csacts')&&PVU.hero)csActs(PVU.hero);return false}
/* every frame, also in a match: nobody looked at the figures for a second */
function smRest(){if(SM.S&&performance.now()-SM.seen>1000)smStop()}
/* ---- the buttons ---- */
function smPress(id,loud){if(!SM.S||SM.id!==id.split('.')[0]||SM.S.failed)return;if(loud){audioOn();smHush();SM.loud=true;if(!SM.snd)smSounds(SM.id)}else SM.loud=false;SM.S.press(id)}
/* pointing at a skill shows it without a sound, a click with */
function smSkill(n,k,loud){const id=smId(n),b=id&&{attack:'Hold',ability:'Ability',ult:'Ultimate'}[k];if(b)smPress(id+'.'+smCast(id).main[b],loud)}
/* the button that is on */
function smLit(id){if(SM.on===id)return;SM.on=id;const bad=id==='!';document.querySelectorAll('[data-sm]').forEach(b=>{b.setAttribute('aria-pressed',String(b.dataset.sm===id));b.disabled=bad});
  const s=$('smsees');if(s){const [h,k]=(id||'').split('.'),c=k&&smCast(h),b=c&&c.groups.flatMap(g=>g.buttons).find(q=>q.id===k);s.textContent=b?b.sees:bad?'The figure did not load. Choose somebody else and come back to try again':''}}
function smActs(box,n){const id=smId(n),st=$('csstage');if(!id){const m=$('smmoves');if(m)m.remove();smPanel(null);return false}if(box.dataset.for===id)return true;box.dataset.for=id;box.className='cs-acts sm';const c=smCast(id);
  box.innerHTML=Object.entries(c.main).map(([t,k])=>'<button type="button" data-sm="'+id+'.'+k+'" aria-pressed="false">'+t+'</button>').join('')+'<button type="button" class="sm-more" aria-expanded="'+SM.more+'">More moves</button>';
  // a phone held sideways has no room under the stage: there one button in its corner opens them all
  if(st&&!$('smmoves'))st.insertAdjacentHTML('beforeend','<button type="button" class="sm-more sm-corner" id="smmoves" aria-expanded="'+SM.more+'">Moves</button>');
  smPanel(id);[...box.querySelectorAll('[data-sm]')].forEach(smWire);for(const b of document.querySelectorAll('.sm-more'))b.onclick=()=>{SM.more=!SM.more;smPanel(id)};SM.on=undefined;smLit(null);return true}
const smWire=b=>{b.onclick=()=>smPress(b.dataset.sm,true)};
/* all the moves of one hero, over the right side of the stage */
function smPanel(id){const st=$('csstage');let p=SM.panel;if(!id||!SM.more||!st){if(p)p.hidden=true}else{if(!p){p=SM.panel=document.createElement('div');p.className='sm-panel';p.setAttribute('role','group');p.setAttribute('aria-label','More moves');p.onpointerdown=ev=>ev.stopPropagation()}
    if(p.parentNode!==st)st.append(p);p.hidden=false;if(p.dataset.for!==id){p.dataset.for=id;p.innerHTML='<div class="sm-list">'+smCast(id).groups.map(g=>'<h4>'+esc(g.title)+'</h4><div>'+g.buttons.map(b=>'<button type="button" data-sm="'+id+'.'+b.id+'" aria-pressed="false" title="'+esc(b.sees)+'">'+esc(b.label)+'</button>').join('')+'</div>').join('')+'</div><p id="smsees"></p>';p.querySelectorAll('[data-sm]').forEach(smWire)}const on=SM.on;SM.on=undefined;smLit(on)}
  document.querySelectorAll('.sm-more').forEach(b=>b.setAttribute('aria-expanded',String(!!id&&SM.more)))}
/* ---------- In a match ----------
   The game goes on deciding everything. smRec says for one hero, each frame, what the game has it do (the words of three/smooth/smooth-fighter.js); nothing here changes a rule
   and nothing goes over the network. It is used by voxel (vxHeroNow and vxFoeOf in effects3d.js) and by the flat pictures (smFlat, from drawActor0 in render.js). */
const SMM={mod:null,get:false,paint:null,bad:false,at:new Map(),foes:new WeakMap(),n:0,cards:new Map(),px:2,land:.14,fall:.18,keep:{blue:.7,green:.8,red:1.2,gold:1.2,dive:.42,lastdive:1.25},
  /* the same for Pixie, whose splinters come back, and June, who lowers the bow */own:{'Mirror Jester':{blue:1.2,green:1.2,red:1.2,gold:1.2},Ranger:{blue:.9,green:1.05,red:1.35,gold:1.35}},
  /* moves longer than what the game does: [the second the game's part comes, how long the rest goes on]. Whoever walks, strikes or is hit drops the rest */tail:{ability:[.3,1.1],copied:[.12,.85],arrow:[.3,1.05],berserk:[.3,1.6],ultimate:[.7,2.1]}};
/* what kind of blow somebody else's weapon gives */
const SM_KIND={swing:'swing',guardsword:'swing',punch:'swing',heavy:'heavy',bash:'heavy',shoot:'point',bow:'point',thrust:'point',throw:'cast',cast:'cast'};
/* the smooth body of this character in a match, or null: off, no files, or not one of them */
function smMatch(n){if(!SMOOTH_BODIES.on||!SMOOTH_ART.match||!Object.hasOwn(SMOOTH_BODIES.who,n))return null;const id=SMOOTH_BODIES.who[n];if(!SMOOTH_ART.match[id])return null;
  const mod=FX3.mod;if(mod&&SMM.mod!==mod){SMM.mod=mod;mod.smoothBodies({match:SMOOTH_ART.match,bytes:f=>fetch(SMOOTH_ART.model[f]).then(r=>{if(!r.ok)throw new Error(f+': '+r.status);return r.arrayBuffer()})})}return id}
const smRec=(n,o)=>{const id=smMatch(n);return id?{id,now:o.stats?smNow(o):smFoeNow(o)}:undefined};
/* how much higher a name stands over somebody taller than the old bodies: Pixie's hat */
const smTall=p=>{const id=smMatch(p.char),h=id&&!batForm(p)&&!wolfForm(p)?SMOOTH_ART.match[id].top*40-69:0;return h>8?h+(vxOn()?0:16):Math.max(0,h)};
/* the smooth hero this player shows now: what the older effects drew for bigger bodies is left out or drawn at the hand (owner 2026-12-31: "there is whitish block whenever she attack") */
const smHero=p=>!!p&&!!smMatch(p.char)&&!batForm(p)&&!wolfForm(p),SM_SHOT_Z=8;
/* an old effect that would stand in front of one: the flash of a gun at a fist or a bow, and the ice round Pixie as she throws her mirror */
const smHides=f=>(f.k==='muz'||f.k==='kit'&&f.p==='ice'&&f.r===34)&&(G.players||[]).some(p=>smHero(p)&&(f.k==='kit'?p.char==='Mirror Jester'&&Math.hypot(p.x-f.x,p.y-f.y)<60:Math.hypot(p.x+Math.cos(f.a)*30-f.x,p.y-24+Math.sin(f.a)*30-f.y)<16));
/* beaten: over on the back. k: how far */
const smLies=(n,k)=>{const id=smMatch(n);return id?{id,now:{stunned:true,hold:'own',lies:k}}:undefined};
/* how far a blow is, in the body's terms (it lands at SMM.land): L is where in the attack the rules land it. The wind-up is the coiled start of the same blow */
const smBlow=(q,L)=>q<L?Math.max(.055,q/L*SMM.land):SMM.land+(q-L)/(1-L)*.48;
/* what a player's hero does now. p: the real player, never a copy made for drawing */
function smNow(p){const k='p'+(p.id||1),t=G.t;let s=SMM.at.get(k);if(!s||t<s.t||s.c!==p.char||t-s.t>1){s={t,c:p.char,n:0,at:0,chg:0,tier:0,rel:'',relT:-9,relN:0,dv:null,dvT:-9,z:p.fz||0,vz:0,tail:null,tn:0,cop:p.cop||null,ab:!!(p.abil||p.abilCast),aq:-1,ar:p.arrow?p.arrow.t:0,ark:p.arrow&&p.arrow.k,bz:!!p.bzk,ul:false};SMM.at.set(k,s)}
  const dt=t-s.t;s.t=t;const own=!p.weapon||p.weapon===weaponOf(p.char),down=p.deadT>0,hs=holOf(p),ladder=!!p.cl&&p.fz>0&&p.fz<WATCH.h,jump=vxAir(p),hop=jumpOf(p),spring=pkUp(p)>0,away=!!(hs&&hs.a&&hs.k>=1)||p.weapon==='fists'&&!own;
  const o={moving:!!p.moving&&!ladder,hold:away||!own&&(ladder||p.carry||p.slp>0)?'none':own?'own':'other'};
  if(dt>0){s.vz+=(((p.fz||0)-s.z)/dt/40-s.vz)*Math.min(1,dt*12);s.z=p.fz||0}
  const at=p.atkT||0;if(at>s.at+.01){s.n++;if(t-s.relT>.12)s.rel=''}s.at=at;
  /* letting go of a held attack: the colour it had reached */
  if(p.chg>0){s.chg=p.chg;s.tier=p.gAura?4:p.chgTier||0}else if(s.chg>0){if(s.chg>=CHARGE.min&&!(p.stunT>0||p.guard||p.dashT>0||p.carry||p.ult||p.webT>0||down)){s.rel=['blue','blue','green','red','gold'][s.tier];s.relT=t;s.relN++}s.chg=0}
  /* Falcon Dive: he starts down SMM.fall seconds before the rules have a dive land, and each dive goes on for a moment after it */
  const dc=p.abilCast&&p.abilCast.fx==='dive'?p.abilCast:null;{const all=ABILITY_FX.dive.hits,i=dc?dc.t<=SMM.fall?0:-1:p.dive&&p.dive.t<=SMM.fall?all-p.dive.n:-1;if(i>=0){if(!s.dv||s.dv.n!==i||t-s.dvT>1)s.dv={n:i,k:(s.dvK=(s.dvK||0)+1),w:i>=all-1?'lastdive':'dive'};s.dvT=t}}
  smTail(p,s,o);
  if(down)return Object.assign(o,{down:true,moving:false});const u=vxUpOf(p).getup;if(u<1)o.up=u;
  if(p.slp>0)return Object.assign(o,{lie:true,moving:false});
  if(p.frozenT>0||p.px&&p.px.FrostGlobe)o.frozen=true;const slip=kitLies(p);if(p.stunT>0||p.tiedT>0||p.webT>0||p.grabT>0||slip>0)o.stunned=true;if(slip>0&&vxOn())o.lies=slip;if(p.scaredT>0)o.scared=true;if(p.guard)o.guard=true;if(p.carry)o.carry=true;
  if(p.rw>0)o.ride=true;else if(p.sit||p.rideWith&&vxOn()/* the flat truck is painted over a standing passenger */||riding(p))o.sit=true;else if(ladder)o.climb=s.vz;else if(swims(p))o.water=true;
  if(jump>=0||hop>=0||spring){o.air=true;if(hop>=0)o.jump=hop;else if(jump>=0&&p.lz<=JUMP.v*JUMP.v/(2*JUMP.g)*1.25)o.jump=jump}
  if(o.stunned&&!p.ult)return o;const go=(move,turn,x)=>Object.assign(o,{move,turn},x);
  if(p.ult&&p.char==='Patriot')return go('ultimate',0,{at:clamp(p.ult.t/ULT_LEN,0,1)});if(p.ult&&!s.tail)return go('ultimate',s.tn,{hitAt:SMM.tail.ultimate[0]});
  if((p.dive||dc&&s.dv)&&p.char!=='Patriot'){/* Falcon Dive, copied: Pixie has no dive of her own */if(s.dv)return go('heavy','v'+s.dv.k,{hitAt:SMM.fall});o.air=true;return o}
  if(s.tail)return go(s.tail.w,s.tail.n,{hitAt:s.tail.h});
  if(dc||p.dive)return s.dv&&t-s.dvT<SMM.keep.dive?go(s.dv.w,s.dv.k,{hitAt:SMM.fall}):go('ability',0);
  if(s.dv){if(s.dv.w==='lastdive'&&t-s.dvT<SMM.keep.lastdive&&!p.moving&&!(at>0)&&!(p.chg>0)&&!(p.dashT>0))return go('lastdive',s.dv.k);s.dv=null}
  if(p===G.p&&POV_IDLE.on&&POV_IDLE.id&&POV_IDLE.sm)return go(POV_IDLE.sm.w,'w',{at:clamp(POV_IDLE.at/POV_IDLE.T,0,1)});
  if(p.dashT>0)return go('dodge',0,{at:clamp(1-p.dashT/DASH.t,0,1)});
  if(p.chg>0)return go('charge',0);
  if(s.rel){if(t-s.relT<(SMM.own[p.char]||SMM.keep)[s.rel])return go(s.rel,s.relN,{hitAt:.1});s.rel=''}
  const kind=own?'blow'+((p.pov?p.cs|0:0)+1):SM_KIND[vxMotionKind(p.weapon)]||'swing';
  if(p.beam)return go(own?'charge':'point',0,own?null:{at:SMM.land});
  if(at>0)return go(kind,p.pov?'c'+(p.cn||0):s.n,{at:smBlow(clamp(1-at/(p.atkDur||.3),0,1),p.pov?clamp(p.atkL||.34,.02,.9):.38)});
  if(p.castT>0)return go('cast',0);
  if(hs&&own&&hs.k<1)return go(hs.a?'holster':'draw',0,{at:hs.k});
  return o}
/* Pixie and June: the abilities and ultimates that go on after the game has done its part, June's lit arrowhead and red eyes, and Pixie's own splinters, which are gone while the game's fly */
function smTail(p,s,o){const t=s.t,jest=p.char==='Mirror Jester',set=(w,k,left)=>{const [h,l]=SMM.tail[k];s.tail={w,n:'t'+ ++s.tn,h:left||h,end:t+(left||h)+l}},ab=!!(p.abil||p.abilCast),aq=p.aq?p.aq.k:-1,ar=p.arrow&&p.arrow.t>0?p.arrow.t:0,ark=ar?p.arrow.k:undefined,bz=!!p.bzk,ul=!!p.ult;
  if(p.char==='Patriot'){smJoy(p,s,o);return}
  {const q=typeof ARM!=='undefined'&&ARM.talk&&ARM.talk.get(p);if(q&&q.L)o.talk=true}/* her mouth moves while her voice is heard (armBubbles) */
  if(jest){if(p.cop&&!s.cop)set('ability','ability');else if(ab&&!s.ab||aq>=0&&s.aq<0)set(p.cop?'copied':'ability',p.cop?'copied':'ability');
    if(s.rel||(G.shots||[]).some(q=>q.mir&&q.pid===(p.id||1)))o.bare=true}
  else{/* while she chooses, the arrow gets ready for the moment the two seconds are over */if(aq>=0){if(aq!==s.aq)set(ARROW_KINDS[aq],'arrow',Math.max(.3,p.aq.t))}else if(ar&&(ar>s.ar+1||ark!==s.ark)&&s.aq<0)set(ark,'arrow');if(bz&&!s.bz)set('berserk','berserk');if(ar)o.trick=ark;if(bz)o.rage=true}
  if(ul&&!s.ul)set('ultimate','ultimate');Object.assign(s,{cop:p.cop||null,ab,aq,ar,ark,bz,ul});
  if(s.tail&&!s.tail.joy&&(t>=s.tail.end||!ul&&smBusy(p)))s.tail=null;smJoy(p,s,o)}
/* doing something of their own: whatever is only for show ends */
const smBusy=p=>!!p.moving||p.atkT>0||p.chg>0||p.dashT>0||p.hitT>0||!!p.guard||p.stunT>0||p.deadT>0||p.lz>0||jumpOf(p)>=0;
/* a cheer when a boss, a wave or a match is won, and Pixie's laugh when she knocks out somebody big. It is read from what everybody's game knows already, waits up to 4 seconds until the hero
   stands still, and ends with the next key. Both are silent */
const SM_JOY={wait:4,rest:8,far:700},smBig=e=>e.kind==='boss'||!!e.elite||!!e.vill||!!e.pl||e.mob==='strong';
function smJoy(p,s,o){const t=s.t,V=G.pvp,S=G.swarm,w=smWords(p.char),won={bd:G.bossDown||0,sw:!!S&&S.wave>0&&S.breakT>0&&!S.over,pv:!!V&&V.st==='over'&&!!V.win&&V.win===p.tm},was=s.won;s.won=won;
  if(was&&(won.bd>was.bd||won.sw&&!was.sw||won.pv&&!was.pv))s.joy={w:'cheer',end:t+SM_JOY.wait};
  if(w.laugh){const n=(p.kills||0)+(p.kos||0),L=s.big||[];if(s.kn!==undefined&&n>s.kn&&!s.joy&&!(t<s.lt)&&L.some(e=>e.dead||!(e.hp>0)||!G.enemies.includes(e))){s.joy={w:'laugh',end:t+SM_JOY.wait};s.lt=t+SM_JOY.rest}s.kn=n;s.big=G.enemies.filter(e=>smBig(e)&&!e.dead&&Math.hypot(e.x-p.x,e.y-p.y)<SM_JOY.far)}
  const busy=smBusy(p)||!!(p.sit||p.slp>0||p.rw>0||p.rideWith||p.cl||p.carry||p.beam||p.castT>0||p.dive||p.abilCast||p.ult||p.aq||p.respawnT>0)||swims(p);
  if(s.joy&&t>=s.joy.end)s.joy=null;if(s.joy&&!busy&&!s.tail){const m=SMOOTH_ART.match[SMOOTH_BODIES.who[p.char]].moves[w[s.joy.w]];s.tail={w:s.joy.w,n:'j'+ ++s.tn,end:t+m.seconds,joy:true};s.joy=null}
  if(s.tail&&s.tail.joy&&(busy||t>=s.tail.end))s.tail=null}
const smWords=n=>(SMOOTH_ART.match[SMOOTH_BODIES.who[n]]||{}).words||{};
/* two minutes without a key (pov.js): which of the body's own waiting acts stands in for this one, and how long it takes. null: the block body's act, or the walk-about, which is the same for both */
function smWaits(p,id,acts){const k=acts.indexOf(id),hero=id!=='walk'&&k>=0&&!SMM.bad&&smMatch(p.char);if(!hero||!SMM.mod||!SMM.mod.needSmooth(hero))return null;const w='wait'+(k||''),clip=smWords(p.char)[w],m=clip&&SMOOTH_ART.match[hero].moves[clip];return m?{w,clip,T:m.seconds}:null}
/* the small things of a waiting act, in metres from where the hero stands: put(ahead, to its left, up, size, colour). Close by in voxel June's butterfly is part of her model */
function smWaitBits(clip,t,put,fly){const u=(a,b)=>clamp((t-a)/(b-a),0,1),star=(x,y,z,s,c)=>{put(x,y,z,s,c);put(x,y,z,[s*.4,s*.4,s*2],c);put(x,y,z,[s*.4,s*2,s*.4],c)};
  if(clip==='Stars'){for(let i=0;i<5;i++){const [y,z,x]=[[-.72,2.32,.75],[-.36,2.52,.6],[.02,2.42,.7],[.34,2.58,.55],[.68,2.36,.7]][i],k=u(1.95+i*.32,2.13+i*.32)*(1-u(4.5,4.9))*(i===3&&t>3.62?0:1);if(k>0)star(x,y,z,.1*k,0xfff6c8)}if(t>3.62&&t<4.35){const k=u(3.62,4.35);for(let i=0;i<5;i++)put(.55-.4*k,.34+1.7*k-i*.07,2.58-1.05*k+i*.045,.08*(1-i/6)*(1-k*.6),0xfff6c8)}}
  else if(clip==='Pebble'){if(t<2.1){const k=Math.max(0,t-.955);put(.37+k*6.4,-.085+k*1.5,.035+k*3.6-1.5*k*k,.08*Math.min(1,t*6),0xb9c0b4)}}
  else if(clip==='Guitar'){if(t>.5&&t<4.7)for(let i=0;i<4;i++){const q=(t*.55+i/4)%1,s=.07*Math.min(1,q*7,(1-q)*5),y=.5+(i%2?.4:-.95)+.1*Math.sin(q*7+i),z=.85+q*1.05,c=[0xffd870,0x8fd8ff,0xff9ac0,0xb8f08a][i];put(.45-q*.2,y,z,s*1.6,c);put(.45-q*.2,y-s*.7,z+s*2,[s*.7,s*.7,s*3.4],c)}}
  else if(clip==='Pirouette'){const k=Math.min(1,(t-1.95)*5,(3.95-t)*5);if(k>0)for(let i=0;i<5;i++){const q=t*5+i*1.2566;star(Math.cos(q)*.5,Math.sin(q)*.5,1.95+.04*Math.sin(q*2),.08*k,0xffe070)}}
  else if(clip==='IdleShow'){for(const [a,y] of [[2.05,-.42],[3.3,.42]]){const q=(t-a)/.9;if(q>0&&q<1)for(let i=0;i<3;i++){const s=.075*(1-q),Y=y+(i-1)*.14,z=1.35+q*.5+i*.07;put(.3,Y-s*.55,z+s*.5,s,0xff6a8a);put(.3,Y+s*.55,z+s*.5,s,0xff6a8a);put(.3,Y,z,s*1.1,0xff6a8a)}}}
  else if(clip==='IdleBox'){const q=(t-2.01)/.4;if(q>0&&q<1)star(.6,-.2,1.5,.09*(1-q),0xffe070)}
  else if(fly&&clip==='Butterfly'){const a=t*2.6,k=u(1.3,2.4),v=u(6.6,8.6),w=.5+.5*Math.abs(Math.sin(t*(k===1&&!v?3:14))),x=(.75+Math.cos(a)*.15)*(1-k)+.42*k+v*.5,y=Math.sin(a)*.4*(1-k)+v*.7,z=1.52+Math.sin(a*2)*.18*(1-k)+v*v*1.1;if(v<1)for(const s of [-1,1])put(x,y+s*.05*w,z+.03,[.07,.09*w,.09],s>0?0x8fd0ff:0xbfe6ff)}}
/* the same in the picture there is now: blocks in voxel, squares in the flat styles */
function smWaitDraw(p){const I=POV_IDLE;if(p!==G.p||!I.on||!I.id||!I.sm)return;const c=Math.cos(I.f),s=Math.sin(I.f),L=[],vx=vxOn();smWaitBits(I.sm.clip,I.at,(a,l,z,q,col)=>{const w=q.length?q:[q,q,q],x=p.x+(a*c-l*s)*40,y=p.y+(a*s+l*c)*40;if(vx){const n=Math.max(...w),m=Math.min(...w);if(n>m*1.5){const k=w.indexOf(n),st=Math.max(2,Math.round(n/m));for(let i=0;i<st;i++){const d=((i+.5)/st-.5)*n;vxB(x-(k===1?s*d*40:0),y+(k===1?c*d*40:0),(z+(k===2?d:0))*40,m*40,col,1)}}else vxB(x,y,z*40,n*40,col,1)}else L.push([x,y*1-z*40*.92-(p.fz>0?hpUp(p):0),Math.max(w[0],w[1])*40,w[2]*40,col])},!vx);
  if(L.length){ctx.save();for(const [x,y,w,h,col] of L){if(w<.3||h<.3)continue;ctx.fillStyle='#'+(col>>>0).toString(16).padStart(6,'0');ctx.fillRect(x-w/2,y-h/2,Math.max(1,w),Math.max(1,h))}ctx.restore()}}
/* an enemy or a double, from what the block bodies read out of the rules (vxFoeMind) */
function smFoeNow(e){if(e.line)return{hold:'own'};const s=vxFoeMind(e),W=vxFoeArm(e),own=W.mine,k=own?'blow'+(1+s.n%3):SM_KIND[vxMotionKind(W.w)]||'swing',slip=kitLies(e),jump=jumpOf(e),o={moving:!!e.moving,hold:own?'own':'other'};
  if(e.frozenT>0||e.voidT>0)o.frozen=true;if(e.tiedT>0||e.stunT>0||slip>0){o.stunned=true;if(slip>0&&vxOn())o.lies=slip;return o}if(e.scaredT>0){o.scared=true;return o}if(jump>=0){o.air=true;o.jump=jump}if(e.guarding&&!e.moving)o.guard=true;
  if(s.act==='cast')Object.assign(o,{move:'cast',turn:s.n,at:s.u});else if(s.act==='wind')Object.assign(o,{move:'wind',turn:s.n,at:s.u});else if(s.act==='hit')Object.assign(o,{move:k,turn:s.n,at:s.u});return o}
/* ---- Classic 2D and Pixel 3D ---- */
/* whether the flat pictures of this character are the smooth body's now */
function smFlatOn(n){const id=!vxOn()&&!SMM.bad&&smMatch(n);if(!id)return false;
  if(!FX3.mod){if(!SMM.get){SMM.get=true;import(new URL(THREE_WORLD_URL,document.baseURI).href).then(m=>{if(!FX3.mod)FX3.mod=m},e=>{SMM.bad=true;console.warn('Smooth bodies unavailable',e)})}return false}
  return SMM.mod.needSmooth(id)}
/* true: drawn. a may be a copy that is lifted, sat down or turned (drawPlayer): it says where, the player it belongs to says what */
function smFlat(name,a,alpha,size,mo){if(W3.skip||!G||!smFlatOn(name))return false;const p=a.stats?G.players.find(q=>(q.id||1)===(a.id||1))||a:a,face=a.stats&&riding(p)?rideAng(p):mo&&mo.face!==undefined?mo.face:a.stats?a.face:a.ang||0;let id=SMM.foes.get(p);if(!a.stats&&!id)SMM.foes.set(p,id='e'+ ++SMM.n);
  const sm=smRec(name,p);if(a!==p&&a.stats)sm.now.moving=!!a.moving;const lad=a.stats&&sm.now.climb!==undefined;/* on a ladder he looks at it */return smPaint(a.stats?'p'+(a.id||1):id,sm,a,name,lad?-Math.PI/2:face||0,alpha,size,mo)}
/* the picture of one body now, each on a canvas of its own. With more than two of them about, all but your own hero are painted again only every second frame: where they stand is still new each frame */
function smPicture(key,h,cut){const t=G.t,B=SMM.mod.SMOOTH_BOX;let c=SMM.cards.get(key);if(!c){for(const [k,o] of SMM.cards)if(!(t-o.t<5&&t>=o.t))SMM.cards.delete(k);SMM.cards.set(key,c={cv:document.createElement('canvas'),t:-9,odd:false});c.cv.width=B.w*SMM.px;c.cv.height=B.h*SMM.px}
  const old=t-c.t;c.t=t;if(SMM.cards.size>2&&key!=='p'+(G.p.id||1)&&old>=0&&old<.05&&(c.odd=!c.odd))return c.cv;
  const cv=SMM.paint.draw(key,h,t,cut,blitSink),g=c.cv.getContext('2d');g.clearRect(0,0,cv.width,cv.height);g.drawImage(cv,0,0);if(cut>0)g.clearRect(0,(B.y-cut)*SMM.px,cv.width,cv.height);return c.cv}
function smPaint(key,sm,a,name,face,alpha,size=1,mo,card){try{if(!SMM.paint)SMM.paint=SMM.mod.createSmoothPainter(SMM.px);const sp=SPECS[name]||{},w=a.stats?a.weapon:a.shade&&a.w||sp.w,wc=w===sp.w?sp.wc:undefined,wl=a.stats?a.wl||0:0,other=sm.now.hold==='other',B=SMM.mod.SMOOTH_BOX;
    const h={sm,x:a.x,y:a.y,face,size:1.55*size,hit:a.stats?a.hitT||0:Math.min(.2,a.flash||0),shade:blitDark,wl,weapon:w,wc,wart:other?vxWeaponArt(w,wc,sp.s,wl):null,offArt:other&&w==='shield'?vxWeaponArt('glowsword','#d9a22a',sp.s,wl):null,mk:vxMotionKind(w)};
    const wet=sm.now.water,legs=!!a.sit&&Math.sin(face)>-.5/* on a bench, seen from the front: his own legs hang down */,cut=wet?WADE-2:legs?0:blitSink,cv=smPicture(key,h,cut),H=cut>0?B.y-cut:B.h/* straight off at the water or the seat, like the pictures it stands in for */,x=a.x-B.x,y=a.y-B.y+(jumpOf(a)>=0&&mo?mo.dy||0:0),solid=alpha===undefined||alpha>=.99;
    if(!reduced&&sm.now.move==='dodge')for(let i=3;i>=1;i--){ctx.save();ctx.globalAlpha=.32/i;ctx.drawImage(cv,x-(a.dashX||0)*i*13,y-(a.dashY||0)*i*13,B.w,B.h);ctx.restore()}
    if(W3.d3&&!W3.baking&&(card||solid&&ctx===W3.octx)){/* Pixel 3D stands bodies up as cards, which are drawn later: each has a picture of its own */      const m=W3.baseInv.multiply(ctx.getTransform()),q=[];for(const [px,py] of [[x,y],[x+B.w,y],[x+B.w,y+B.h],[x,y+B.h]]){const o=m.transformPoint(new DOMPoint(px,py));q.push(o.x,o.y)}W3.cards.push({canvas:cv,q,footY:m.transformPoint(new DOMPoint(a.x,a.y+(sm.now.down||sm.now.lies||/^(wait|cheer|laugh|dodge|blow)/.test(sm.now.move)?46:0)/* whatever of it lies nearer than its feet would be under the ground */)).y+(W3.lift||0),dynamic:true,body:true});return true}
    ctx.save();ctx.imageSmoothingEnabled=true;if(!solid)ctx.globalAlpha*=alpha;ctx.drawImage(cv,0,0,cv.width,H*SMM.px,x,y,B.w,H);ctx.restore();return true}
  catch(e){SMM.bad=true;console.warn('Smooth bodies off in the flat pictures',e);return false}}
/* beaten, in the flat pictures: over on the back, fading. In Pixel 3D the ground would cover it, so there it is a card as well, which cannot fade and goes a little sooner */
function smKo(f){if(!smFlatOn(f.name))return false;const k=clamp(f.t/f.m,0,1);let id=SMM.foes.get(f);if(!id)SMM.foes.set(f,id='k'+ ++SMM.n);if(W3.d3&&k<.2)return true;return smPaint(id,smLies(f.name,clamp((1-k)/.36,0,1)),{x:f.x,y:f.y,stats:0},f.name,f.a===undefined?0:f.a,Math.min(.98,k*2),1,undefined,W3.d3)}
/* ---- the round face (owner 2026-12-31: "make it the current live face of the current player") ----
   Yours, at the top left in the game and in the character menu: the head of the new body, painted SM_FC.fps times a second. It breathes, blinks, flinches, talks and has Berserk's red eyes.
   On Low graphics, for somebody who asked for less motion, and until the body is there, it is the finished picture of the hero selection. Party members have that one too */
const SM_FC={fps:12,cv:null,at:-9,id:'',bad:false,img:new Map(),look:{'falcon-ex':{up:.25,tall:1,tilt:-.1,turn:-.28,mid:'#8a1f30',far:'#3f0c18'},'mirror-jester':{up:.31,tall:1.1,tilt:.03,turn:.24,mid:'#7a3a86',far:'#331440'},'june-ranger':{up:.27,tall:1,tilt:.03,turn:.28,mid:'#3f7a50',far:'#16332a'}}};
/* the finished picture once it has loaded, or null: the old one */
function smStill(n){const u=smFace(n);if(!u)return null;let i=SM_FC.img.get(u);if(!i){i=new Image();i.src=u;SM_FC.img.set(u,i)}return i.complete&&i.naturalWidth?i:null}
const smLively=()=>!SM_FC.bad&&!SMM.bad&&!reduced&&!phoneLow()&&!/^(low|light)$/.test(voxLvl())&&!VX_SPD.low&&(!VX_SPD.light||coarsePointer());/* voxel is always the light one on a touch screen: there Phone graphics says */
/* what the head does: only what lasts or hurts, never a blow or a leap, so it stays in the picture. In the menu a flash would stand still with the game */
function smFaceNow(p){const o={hold:'own',moving:false},q=typeof ARM!=='undefined'&&ARM.talk&&ARM.talk.get(p);if(q&&q.L)o.talk=true;if(p.bzk&&p.char==='Ranger')o.rage=true;if(p.arrow&&p.arrow.t>0&&p.char==='Ranger')o.trick=p.arrow.k;if(p.char==='Mirror Jester')o.bare=true;
  if(p.deadT>0||p.stunT>0||p.tiedT>0||p.webT>0||p.grabT>0)o.stunned=true;else if(p.frozenT>0)o.frozen=true;else if(p.scaredT>0)o.scared=true;return o}
/* the round face of this player as a picture, or null: the old one (another character, the wolf, the truck, the bats, or New bodies off) */
function smRound(p){if(!p||!smHero(p)||riding(p))return null;const id=smMatch(p.char),still=()=>smStill(p.char);if(!smLively()||!SMM.mod||!SMM.mod.needSmooth(id))return still();
  const now=performance.now()/1000,C=SM_FC;if(C.cv&&C.id===id&&now-C.at<1/C.fps&&now>=C.at)return C.cv;
  try{if(!SMM.paint)SMM.paint=SMM.mod.createSmoothPainter(SMM.px);const L=C.look[id],src=SMM.paint.face({sm:{id,now:smFaceNow(p)},x:0,y:0,face:Math.PI/2+L.turn,hit:G.mode==='play'?p.hitT||0:0,weapon:'none',wl:p.wl||0},now,L);
    if(!C.cv){C.cv=document.createElement('canvas');C.cv.width=C.cv.height=256}const g=C.cv.getContext('2d'),b=g.createRadialGradient(128,115,0,128,115,192);b.addColorStop(0,L.mid);b.addColorStop(1,L.far);g.globalCompositeOperation='source-over';g.fillStyle=b;g.fillRect(0,0,256,256);g.imageSmoothingEnabled=true;g.imageSmoothingQuality='high';g.drawImage(src,0,0,256,256);
    if(p.deadT>0){g.globalCompositeOperation='saturation';g.fillStyle='#808080';g.fillRect(0,0,256,256)}C.id=id;C.at=now;return C.cv}
  catch(e){C.bad=true;console.warn('Live face off',e);return still()}}
/* the character menu's: the same picture on a canvas of the page */
function smMenuFace(){const c=$('gmface');if(!c)return;const s=smRound(G.p),k=s===SM_FC.cv&&s?SM_FC.at:s?1:0;if(!s||c._k===k)return;c._k=k;const g=c.getContext('2d');g.imageSmoothingQuality='high';g.drawImage(s,0,0,c.width,c.height)}
/* switched off: what they took goes back */
function smFree(){SM_FC.cv=null;if(SMM.paint){SMM.paint.dispose();SMM.paint=null}SMM.cards.clear();SMM.at.clear();if(FX3.layer&&FX3.layer.dropSmooth)FX3.layer.dropSmooth()}
