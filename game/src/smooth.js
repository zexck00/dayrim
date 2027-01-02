/* ---------- The smooth bodies of Falcon EX, Pixie and June (owner 2026-12-31), Ivy, Selene and Ember (owner 2027-01-02) ----------
   SMOOTH_BODIES is the one switch, also in Settings. Off, or where their files are missing (the single-file page), everything is as before.
   In a match (the second half of this file): for the heroes in SMOOTH_ART.match, in all three graphics styles (three/fighter.js).
   On the choosing screen: the finished picture at once, then the hero comes to life on a stage of its own (three/smooth.js) and goes through a round of moves without a
   sound. A button plays one move, with its sounds. If the model does not come, the picture stays. */
/* anim: whether the change into berserk and back is shown; off, the new look is there at once (also in Settings) */
const SMOOTH_BODIES={on:store.get('dayrim-smooth')!=='off',anim:store.get('dayrim-smooth-anim')!=='off',who:{Patriot:'falcon-ex','Mirror Jester':'mirror-jester',Ranger:'june-ranger','Toxin Alchemist':'ivy','Void Empress':'selene',Pyromancer:'ember'},
  /* these two are common enemies too: as enemies they have the small one of their two models, because several may stand there at once (owner 2027-01-02) */many:new Set(['Toxin Alchemist','Void Empress'])};
const smHave=()=>!!SMOOTH_ART.model,smId=n=>SMOOTH_BODIES.on&&smHave()&&!SM.bad&&Object.hasOwn(SMOOTH_BODIES.who,n)?SMOOTH_BODIES.who[n]:null;
/* wait: how long a hero is looked at before the model is fetched, so running down the list of names loads nothing */
const SM={S:null,box:null,pic:null,id:null,at:0,last:0,open:false,turn:0,loud:false,snd:null,more:false,on:null,zerk:false,bad:false,seen:0,wait:.25};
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
  try{const S=SM.S=FX3.mod.createSmoothShow({bytes:f=>fetch(SMOOTH_ART.model[f]).then(r=>{if(!r.ok)throw new Error(r.status);return r.arrayBuffer()}),lists:SMOOTH_ART.moves,buttons:SMOOTH_ART.buttons,light,still:reduced,real:{urls:realUrls(),on:()=>realFire}}),h=S.show;
    const ok=()=>SM.loud&&!muted&&SM.snd;h.onSound=s=>{if(ok()&&SM_BLOB.has(s.file)/* not fetched yet: silent */)SM.snd.play(s)};h.onBed=b=>{if(SM.snd&&(!b||ok()&&SM_BLOB.has(b.file)))SM.snd.bed(b)};h.onHush=smHush;h.onForm=f=>{if(f.hero===SM.id){SM.zerk=f.on;smForm()}};S.anim=SMOOTH_BODIES.anim;
    S.canvas.className='sm-cv';S.canvas.setAttribute('aria-hidden','true')}catch(e){SM.S=null;smFail('Smooth figures unavailable',e)}}
function smBox(cv){if(!SM.box){const b=SM.box=document.createElement('div');b.className='sm-box';SM.pic=document.createElement('img');SM.pic.className='sm-pic';SM.pic.alt='';SM.pic.draggable=false;b.append(SM.pic)}
  if(SM.box.parentNode!==cv.parentNode)cv.after(SM.box);if(SM.S&&SM.S.canvas.parentNode!==SM.box)SM.box.prepend(SM.S.canvas)}
/* true: the smooth figure is on the stage, so the block body is not drawn */
function smDraw(n,now,cv){const id=smId(n);if(!id||splashOn()||modesOn()){smHide();return false}if(PV3.failed&&!FX3.mod)return smFail();
  const t=now/1000,dt=clamp(t-SM.last,0,.25);SM.last=t;SM.seen=now;if(FX3.mod)smMake();if(SM.bad)return false;
  smBox(cv);if(SM.id!==id){if(SM.S)SM.S.close();smHush();SM.id=id;SM.at=t;SM.open=false;SM.loud=false;SM.turn=PVU.turn;SM.zerk=false;SM.pic.style.opacity=1;smForm();smLit(null)}
  SM.box.hidden=false;const S=SM.S;if(!S)return true;
  if(!SM.open&&t-SM.at>=SM.wait){SM.open=true;S.open(id).then(ok=>{if(!ok||SM.id!==id||!S.ready)return;if(SM.zerk&&!S.form)S.berserk(true,{now:true});smSounds(id)})}
  if(PVU.turn!==SM.turn){S.turn(-(PVU.turn-SM.turn));SM.turn=PVU.turn}
  if(muted&&SM.loud){SM.loud=false;smHush()}
  const r=cv.getBoundingClientRect(),p=SM.panel&&!SM.panel.hidden&&SM.panel.parentNode===cv.parentNode?SM.panel.offsetWidth+8:0;
  let drawn=false;try{drawn=S.frame(dt,Math.max(64,r.width),Math.max(64,r.height),{left:0,right:p,top:0,bottom:Math.min(64,r.height*.18)})}catch(e){return smFail('Smooth figures off',e)}
  const o=drawn?S.picture:1;S.canvas.style.visibility=drawn?'':'hidden';SM.pic.style.opacity=o;smLit(S.failed?'!':S.playing);return true}
function smHide(){if(!SM.id)return;SM.zerk=false;smForm();SM.id=null;SM.open=false;SM.loud=false;if(SM.S)SM.S.close();smHush();if(SM.box)SM.box.hidden=true}
/* away from the screen: the memory goes back */
function smStop(){smHide();if(SM.S){SM.S.canvas.remove();SM.S.dispose();SM.S=null}SM.snd=null}
/* this device cannot draw them: the block bodies and their buttons again, until the page is loaded anew */
function smFail(why,e){if(e)console.warn(why,e);SM.bad=true;smStop();smFaces();if($('csacts')&&PVU.hero)csActs(PVU.hero);return false}
/* every frame, also in a match: nobody looked at the figures for a second */
function smRest(){if(SM.S&&performance.now()-SM.seen>1000)smStop()}
/* the switch of the real fire: Ember's fires and the aura are made anew, or go */
function smFire(){if(SM.S)smStop()}
/* ---- the buttons ---- */
function smPress(id,loud){if(!SM.S||SM.id!==id.split('.')[0]||SM.S.failed)return;if(loud){audioOn();smHush();SM.loud=true;if(!SM.snd)smSounds(SM.id)}else SM.loud=false;SM.S.press(id)}
/* pointing at a skill shows it without a sound, a click with */
function smSkill(n,k,loud){const id=smId(n),b=id&&{attack:'Hold',ability:'Ability',ult:'Ultimate'}[k];if(b)smPress(id+'.'+smMain(id)[b],loud)}
/* the button that is on */
function smLit(id){if(SM.on===id)return;SM.on=id;const bad=id==='!';document.querySelectorAll('[data-sm]').forEach(b=>{b.setAttribute('aria-pressed',String(b.dataset.sm===id));b.disabled=bad});
  const s=$('smsees');if(s){const [h,k]=(id||'').split('.'),c=k&&smCast(h),b=c&&c.groups.flatMap(g=>g.buttons).find(q=>q.id===k);s.textContent=b?b.sees:SM.zerk&&SM.id&&!bad?smCast(SM.id).berserk.line:bad?'The figure did not load. Choose somebody else and come back to try again':''}}
function smActs(box,n){const id=smId(n),st=$('csstage');if(!id){const m=$('smmoves');if(m)m.remove();const z=$('smzerk');if(z)z.remove();smPanel(null);return false}if(box.dataset.for===id)return true;box.dataset.for=id;box.className='cs-acts sm';const c=smCast(id);
  box.innerHTML=Object.entries(c.main).map(([t,k])=>'<button type="button" data-main="'+t+'" data-sm="'+id+'.'+k+'" aria-pressed="false">'+t+'</button>').join('')+'<button type="button" class="sm-more" aria-expanded="'+SM.more+'">More moves</button>';
  // a phone held sideways has no room under the stage: there one button in its corner opens them all
  if(st&&!$('smmoves'))st.insertAdjacentHTML('beforeend','<button type="button" class="sm-more sm-corner" id="smmoves" aria-expanded="'+SM.more+'">Moves</button>');
  if(st&&!$('smzerk')){st.insertAdjacentHTML('beforeend','<div class="sm-zerk" id="smzerk"><button type="button" role="switch" data-smz="form" aria-checked="false"><i></i>Berserk</button><button type="button" role="switch" data-smz="anim" aria-checked="true" title="Off: the new look is there at once"><i></i>Berserk animations</button></div>');
    const z=$('smzerk');z.onpointerdown=ev=>ev.stopPropagation();z.querySelector('[data-smz=form]').onclick=()=>smBerserk();z.querySelector('[data-smz=anim]').onclick=()=>smAnim(!SMOOTH_BODIES.anim)}
  smForm();smPanel(id);[...box.querySelectorAll('[data-sm]')].forEach(smWire);for(const b of document.querySelectorAll('.sm-more'))b.onclick=()=>{SM.more=!SM.more;smPanel(id)};SM.on=undefined;smLit(null);return true}
/* ---- berserk on this screen (owner 2027-01-01): the switch, the finished picture and the four large buttons follow the form; choosing somebody else ends it ---- */
const smMain=id=>SM.zerk&&SM.id===id?smCast(id).berserk.main:smCast(id).main;
function smBerserk(){const S=SM.S,on=!SM.zerk;if(!SM.id)return;audioOn();if(S&&S.ready&&!S.failed){smHush();SM.loud=true;if(!SM.snd)smSounds(SM.id);S.berserk(on);return}/* only the picture so far: the figure comes in this form */SM.zerk=on;smForm()}
function smAnim(on){SMOOTH_BODIES.anim=on;store.set('dayrim-smooth-anim',on?'on':'off');if(SM.S)SM.S.anim=on;smForm()}
function smForm(){const id=SM.id,z=$('smzerk');if(z){z.querySelector('[data-smz=form]').setAttribute('aria-checked',String(SM.zerk));}for(const a of document.querySelectorAll('[data-smz=anim]'))a.setAttribute('aria-checked',String(SMOOTH_BODIES.anim));if(!id)return;
  const c=smCast(id),u=SMOOTH_ART.pic[id+(SM.zerk?'-berserk':'')],st=$('csstage'),box=$('csacts');if(SM.pic&&SM.pic.dataset.u!==u){SM.pic.dataset.u=u;SM.pic.src=u}
  for(const e of [st,box])if(e){if(SM.zerk)e.style.setProperty('--smz',c.berserk.accent);else e.style.removeProperty('--smz');e.classList.toggle('zerk',SM.zerk)}
  if(box&&box.dataset.for===id){const m=smMain(id);box.querySelectorAll('[data-main]').forEach(b=>{b.dataset.sm=id+'.'+m[b.dataset.main]})}const on=SM.on;SM.on=undefined;smLit(on)}
const smWire=b=>{b.onclick=()=>smPress(b.dataset.sm,true)};
/* all the moves of one hero, over the right side of the stage */
function smPanel(id){const st=$('csstage');let p=SM.panel;if(!id||!SM.more||!st){if(p)p.hidden=true}else{if(!p){p=SM.panel=document.createElement('div');p.className='sm-panel';p.setAttribute('role','group');p.setAttribute('aria-label','More moves');p.onpointerdown=ev=>ev.stopPropagation()}
    if(p.parentNode!==st)st.append(p);p.hidden=false;if(p.dataset.for!==id){p.dataset.for=id;p.innerHTML='<div class="sm-list">'+smCast(id).groups.map(g=>'<h4>'+esc(g.title)+'</h4><div>'+g.buttons.map(b=>'<button type="button" data-sm="'+id+'.'+b.id+'" aria-pressed="false" title="'+esc(b.sees)+'">'+esc(b.label)+'</button>').join('')+(g.buttons.some(b=>b.only)/* beside the moves of berserk: on a phone there is no room for it on the stage */?'<button type="button" class="sm-anim" role="switch" data-smz="anim" aria-checked="'+SMOOTH_BODIES.anim+'">Berserk animations</button>':'')+'</div>').join('')+'</div><p id="smsees"></p>';p.querySelectorAll('[data-sm]').forEach(smWire);p.querySelector('.sm-anim').onclick=()=>smAnim(!SMOOTH_BODIES.anim)}const on=SM.on;SM.on=undefined;smLit(on)}
  document.querySelectorAll('.sm-more').forEach(b=>b.setAttribute('aria-expanded',String(!!id&&SM.more)))}
/* ---------- In a match ----------
   The game goes on deciding everything. smRec says for one hero, each frame, what the game has it do (the words of three/smooth/smooth-fighter.js); nothing here changes a rule
   and nothing goes over the network. It is used by voxel (vxHeroNow and vxFoeOf in effects3d.js) and by the flat pictures (smFlat, from drawActor0 in render.js). */
const SMM={mod:null,get:false,paint:null,bad:false,at:new Map(),foes:new WeakMap(),n:0,cards:new Map(),px:2,land:.14,fall:.18,keep:{blue:.7,green:.8,red:1.2,gold:1.2,dive:.42,lastdive:1.25},
  /* the same for Pixie, whose splinters come back, and June, who lowers the bow */own:{'Mirror Jester':{blue:1.2,green:1.2,red:1.2,gold:1.2},Ranger:{blue:.9,green:1.05,red:1.35,gold:1.35},'Toxin Alchemist':{blue:1.05,green:1.3,red:1.45,gold:1.45},'Void Empress':{blue:1,green:1.15,red:1.5,gold:1.5},Pyromancer:{blue:.9,green:1,red:1.25,gold:1.25}},
  /* moves longer than what the game does: [the second the game's part comes, how long the rest goes on]. Whoever walks, strikes or is hit drops the rest */tail:{ability:[.3,1.1],copied:[.12,.85],arrow:[.3,1.05],ultimate:[.7,2.1]},
  /* and where a hero's own take another time */tails:{'Toxin Alchemist':{ability:[.3,2.1],ultimate:[.7,1.8]},'Void Empress':{ability:[.2,1.6],ultimate:[.7,1.5]},Pyromancer:{ability:[.55,1.5],ultimate:[.7,2.5]}}};
/* what kind of blow somebody else's weapon gives */
const SM_KIND={swing:'swing',guardsword:'swing',punch:'swing',heavy:'heavy',bash:'heavy',shoot:'point',bow:'point',thrust:'point',throw:'cast',cast:'cast'};
/* the smooth body of this character in a match, or null: off, no files, or not one of them */
function smMatch(n){if(!SMOOTH_BODIES.on||!SMOOTH_ART.match||!Object.hasOwn(SMOOTH_BODIES.who,n))return null;const id=SMOOTH_BODIES.who[n];if(!SMOOTH_ART.match[id])return null;
  const mod=FX3.mod;if(mod&&SMM.mod!==mod){SMM.mod=mod;mod.smoothBodies({match:SMOOTH_ART.match,bytes:f=>fetch(SMOOTH_ART.model[f]).then(r=>{if(!r.ok)throw new Error(f+': '+r.status);return r.arrayBuffer()})})}return id}
const smFew=n=>SMOOTH_BODIES.many.has(n),smRec=(n,o)=>{const id=smMatch(n);return id?o.stats?{id,now:smNow(o)}:{id,now:smFoeNow(o),small:smFew(n)}:undefined};
/* in the lobby of a Warzone (owner 2027-01-02): three blows when somebody is chosen, as the block bodies do, then it stands there breathing. u: seconds since then */
function smLobby(n,u){const id=smMatch(n);if(!id)return;const d=.7,i=Math.floor(u/d),o={moving:false,hold:'own'};if(i>=0&&i<3&&!reduced)Object.assign(o,{move:'blow'+(1+i),turn:'l'+i,at:smBlow(u/d-i,.38)});return{id,now:o,small:phoneLow(),show:true}}
/* how much higher a name stands over somebody taller than the old bodies: Pixie's hat */
const smTall=p=>{const id=smMatch(p.char),h=id&&!batForm(p)&&!wolfForm(p)?SMOOTH_ART.match[id].top*40-69:0;return h>8?h+(vxOn()?0:16):Math.max(0,h)};
/* the smooth hero this player shows now: what the older effects drew for bigger bodies is left out or drawn at the hand (owner 2026-12-31: "there is whitish block whenever she attack") */
const smHero=p=>!!p&&!!smMatch(p.char)&&!batForm(p)&&!wolfForm(p),SM_SHOT_Z=8,/* Selene floats along: no steps are heard, and none are left in snow or mud */smGlides=p=>smHero(p)&&SMOOTH_ART.match[SMOOTH_BODIES.who[p.char]].walk.clip==='Glide';
/* an old effect that would stand in front of one: the flash of a gun at a fist or a bow, and the ice round Pixie as she throws her mirror */
const smHides=f=>(f.k==='muz'||f.k==='kit'&&f.p==='ice'&&f.r===34)&&(G.players||[]).some(p=>smHero(p)&&(f.k==='kit'?p.char==='Mirror Jester'&&Math.hypot(p.x-f.x,p.y-f.y)<60:Math.hypot(p.x+Math.cos(f.a)*30-f.x,p.y-24+Math.sin(f.a)*30-f.y)<16));
/* beaten: over on the back. k: how far */
const smLies=(n,k)=>{const id=smMatch(n);return id?{id,small:smFew(n),now:{stunned:true,hold:'own',lies:k}}:undefined};
/* how far a blow is, in the body's terms (it lands at SMM.land): L is where in the attack the rules land it. The wind-up is the coiled start of the same blow */
const smBlow=(q,L)=>q<L?Math.max(.055,q/L*SMM.land):SMM.land+(q-L)/(1-L)*.48;
/* what a player's hero does now. p: the real player, never a copy made for drawing */
function smNow(p){const k='p'+(p.id||1),t=G.t;let s=SMM.at.get(k);if(!s||t<s.t||s.c!==p.char||t-s.t>1){s={t,c:p.char,n:0,at:0,chg:0,tier:0,rel:'',relT:-9,relN:0,dv:null,dvT:-9,z:p.fz||0,vz:0,tail:null,tn:0,cop:p.cop||null,ab:!!(p.abil||p.abilCast),aq:-1,ar:p.arrow?p.arrow.t:0,ark:p.arrow&&p.arrow.k,bz:!!p.bzk,ul:false,zu:null};SMM.at.set(k,s)}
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
  if(jump>=0||hop>=0||spring){o.air=true;if(hop>=0)o.jump=hop;else if(jump>=0&&p.lz<=JUMP.v*JUMP.v/(2*JUMP.g)*1.5)o.jump=jump}
  if(o.stunned&&!p.ult)return o;const go=(move,turn,x)=>Object.assign(o,{move,turn},x);
  /* the ultimate of berserk goes by its own clock, because playing alone the world nearly stands still */if(s.zu){const B=smBigNow(p,s);if(B!==null)return go('maxultimate',0,{at:B})}
  if(p.ult&&p.char==='Patriot')return go('ultimate',0,{at:clamp(p.ult.t/ULT_LEN,0,1)});if(p.ult&&!s.tail)return go('ultimate',s.tn,{hitAt:(SMM.tails[p.char]||SMM.tail).ultimate[0]});
  if((p.dive||dc&&s.dv)&&p.char!=='Patriot'){/* Falcon Dive, copied: Pixie has no dive of her own */if(s.dv)return go('heavy','v'+s.dv.k,{hitAt:SMM.fall});o.air=true;return o}
  if(s.tail)return go(s.tail.w,s.tail.n,s.tail.w==='berserk'||s.tail.w==='calm'?{}/* at its own pace */:{hitAt:s.tail.h});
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
/* ---- the ultimate of berserk ----
   How many seconds of it are over, or -1: your own by the rules' clock, somebody else's by this browser's from the moment it heard of it (p.bzu) */
const BZU=new WeakMap();
function bzUlt(p){if(p.ult&&p.ult.bz)return p.ult.t;if(!p.bzu||!p.bzk||!bzUltOf(p.char)){BZU.delete(p);return-1}let t=BZU.get(p);if(t===undefined||t>G.t)BZU.set(p,t=G.t);return G.t-t}
/* the record of a big ultimate whose move still goes on, after the rules are done with it too */
const bzBig=p=>{const s=SMM.at.get('p'+(p.id||1));return s&&s.c===p.char&&p.bzk?s.zu:null};
/* safe, and blinking because of it; in the big ultimate there is too much to see for that */
const bzBlink=p=>p.inv>0&&!p.dive&&p.dashT<=0&&!bzBig(p)&&Math.floor(G.t*22)%2===0;
/* where the body's move is then, in its own seconds: it strikes when the rules do and goes on at its own pace */
function bzMove(p,t){const M=SMOOTH_ART.match[SMOOTH_BODIES.who[p.char]],c=M.words.maxultimate,m=M.moves[c],h=bzUltOf(p.char).hits[0];return{t:t<h?t/h*m.hit:m.hit+t-h,T:m.seconds,beats:M.berserk.beats[c]}}
/* 0..1 through the move; once the rules are done it ends by itself, unless they do something else */
function smBigNow(p,s){const t=bzUlt(p),b=s.zu;if(t>=0)b.t=t;else{if(smBusy(p))return s.zu=null;b.t+=Math.max(0,G.t-b.g)}b.g=G.t;const m=bzMove(p,b.t);if(m.t>=m.T)return s.zu=null;return m.t/m.T}
/* the change into berserk and back, as long as the body's own move is */
function smTurn(p,s,w){const M=SMOOTH_ART.match[SMOOTH_BODIES.who[p.char]];s.tail={w,n:'t'+ ++s.tn,end:s.t+M.moves[M.berserk[w==='berserk'?'change':'back']].seconds}}
/* what is drawn round the big ultimate of whoever is berserk (bzk). The same put and ring for all three, with their colours */
function bzShow(p,put,ring){if(p.char==='Ranger')return echoHunt(p,put,ring);const b=bzBig(p),u=b?b.t:-1;if(u<0||!smHero(p)){HUNT.delete(p);return}const m=bzMove(p,u),t=m.t,E=m.beats,w=HUNT.get(p),was=w&&u>=w.u?w.t:t;HUNT.set(p,{u,t});
  const at=(a,secs)=>{const k=(t-a)/secs;return k>=0&&k<1?k:-1},near=p===G.p||Math.hypot(p.x-G.p.x,p.y-G.p.y)<500,jolt=(a,v)=>{if(near&&!reduced&&was<a&&t>=a)shake(v)},dust=(k,r,n,c1,c2)=>{if(!reduced)for(let i=0;i<n;i++){const a=i*TAU/n+i*.7,d=r*(.35+.65*k);put(p.x+Math.cos(a)*d,p.y+Math.sin(a)*d,6+(i%4)*9*k+k*18,5*(1-k)+.4,i%2?c1:c2)}};let k;
  if(p.char==='Patriot'){const G1=0xffdf6b,G2=0xfff8dc;if((k=at(E.storm,1))>=0){for(const q of[0,.33,.66]){const v=(k+q)%1;ring(p.x,p.y,90-62*v,.55*Math.sin(Math.PI*k),G1,G2)}}
    if((k=at(E.falcon,.7))>=0){ring(p.x,p.y,24+k*250,1-k,G1,G2);ring(p.x,p.y,12+k*160,(1-k)*.8,G2,G1);dust(k,150,18,G1,G2)}for(const a of E.wings){if((k=at(a,.55))>=0){ring(p.x,p.y,40+k*190,(1-k)*.8,G1,G2);dust(k,120,10,G2,G1)}jolt(a,4)}if((k=at(E.flies,.6))>=0)ring(p.x,p.y,70*(1-k)+20,(1-k)*.7,G2,G1)}
  else if(p.char==='Toxin Alchemist'){/* the light in the mouth of the gun, the jets and the last fat drop. The flood itself lies on the ground (bzPours) */const f=p.ult&&p.ult.a!==undefined?p.ult.a:p.face||0,c=Math.cos(f),s=Math.sin(f),z0=34+(p.fz||0),[a0,a1]=E.pour,A=0x6bff2e,B=0xd8ff7a,R=ultFar();if((k=at(.8,a0-.8+.1))>=0)for(let i=0;i<8;i++){const w=i*TAU/8+t*9,d=(1-k)*20;put(p.x+c*30+Math.cos(w)*d*-s,p.y+s*30+Math.cos(w)*d*c,z0+Math.sin(w)*d,(i?3:6+6*k)*(.3+.7*k),i%2?B:A)}
    if(t>=a0&&t<a1+.45)for(let j=0;j<(reduced?2:5);j++)for(let i=0;i<(reduced?8:15);i++){const u=vxFr(i/(reduced?8:15)+t*1.9+j*.13),h=t-u*.45;if(h<a0||h>a1)continue;const w=f-bzSweep(E.sweep,h)+(j-2)*.13,L=26+(R*(.3+.12*((j*3)%5))-26)*u,z=z0*(1-u)+(60+j*16)*4*u*(1-u);put(p.x+Math.cos(w)*L,p.y+Math.sin(w)*L,z,6.5-2.5*u+(i%3),i%4?A:B)}
    if((k=at(E.last,.5))>=0){const L=26+k*150;for(let i=0;i<4;i++)put(p.x+c*(L-i*7),p.y+s*(L-i*7),z0*(1-k)+56*4*k*(1-k)-i,12-i*2.6,i?A:B)}if((k=at(E.last+.5,.4))>=0)ring(p.x+c*176,p.y+s*176,10+k*44,1-k,A,B);jolt(a0,3);jolt(a1,4)}
  else if(p.char==='Pyromancer'){/* the star beside her head that all her fire goes into, and its fall to the floor in front of her. The floor and the flames are not hers alone (hourFloor) */const A=0x7fd2ff,B=0xdff4ff,f=p.face||0,c=Math.cos(f),s=Math.sin(f),z0=(p.fz||0),tip=vxOn()&&vxLocal(vxTip(p)),T=tip?[tip.x,tip.y,tip.z]:[p.x+c*10-s*5,p.y+s*10+c*5,z0+40],[f0,f1]=E.falls;
    if(t>=E.gathers&&t<f1){const g=clamp((t-E.gathers)/.5,0,1),q=t<f0?0:(t-f0)/(f1-f0),X=T[0]+(p.x+c*22-T[0])*q,Y=T[1]+(p.y+s*22-T[1])*q,Z=T[2]+(z0+2-T[2])*q*q,tw=1+(reduced?0:.18*Math.sin(t*31));put(X,Y,Z,4.6*g*tw,B);for(const e of[-1,1]){put(X,Y,Z+e*5*g,2.3*g*tw,A);put(X-s*e*5*g,Y+c*e*5*g,Z,2.3*g*tw,A)}
      if(!reduced&&t<f0)for(let i=0;i<14;i++){const u=vxFr(t*2.2+i/14),a=i*2.4,d=46*(1-u);put(T[0]+Math.cos(a)*d,T[1]+Math.sin(a)*d,T[2]-(1-u)*(26-i%5*12),(.8+1.5*u)*g,i%3?A:B)}}
    if((k=at(f1,.5))>=0)ring(p.x+c*22,p.y+s*22,8+k*46,1-k,A,B);if((k=at(E.burns[0],.7))>=0){ring(p.x,p.y,24+k*260,1-k,B,A);ring(p.x,p.y,14+k*150,(1-k)*.8,A,B)}jolt(E.burns[0],6)}
  else if(p.char==='Void Empress'){const[,shut]=E.pool,A=0xa04bff,B=0xe3c4ff;if((k=at(E.dive,.5))>=0)ring(p.x,p.y,70*(1-k)+14,.8*(1-k)+.2,A,B);if((k=at(shut,.8))>=0){ring(p.x,p.y,24+k*260,1-k,A,B);ring(p.x,p.y,12+k*170,(1-k)*.8,B,A)}jolt(E.pool[0],3);jolt(shut,6)}
  else if(p.char==='Mirror Jester'){const W=0xf6f2ff,K=0x0c0911;if((k=at(E.tap,.5))>=0)ring(p.x,p.y,14+k*60,(1-k)*.8,W,K);if((k=at(E.open,.9))>=0){ring(p.x,p.y,30+k*130,(1-k)*.8,W,K);ring(p.x,p.y,24+k*104,(1-k)*.7,K,W)}if((k=at(E.call,1))>=0)ring(p.x,p.y,150-110*k,.25+.55*k,W,K);
    if((k=at(E.strike,.75))>=0){ring(p.x,p.y,24+k*270,1-k,W,K);ring(p.x,p.y,14+k*180,(1-k)*.9,K,W);dust(k,170,20,W,K)}jolt(E.open,3);if((k=at(E.close,.5))>=0)ring(p.x,p.y,90*(1-k)+14,.7*(1-k),W,K);jolt(E.close,3)}}
/* ---- what the two big ultimates of Ivy and Selene put on the ground (owner 2027-01-02). It belongs to the game, not to the body: it is as far as the rules reach (r), in every style, and there when new bodies are off ---- */
/* where the gun points at time t: [seconds, angle] */
const bzSweep=(S,t)=>{if(t<=S[0][0])return S[0][1];for(let i=1;i<S.length;i++)if(t<S[i][0])return S[i-1][1]+(S[i][1]-S[i-1][1])*(t-S[i-1][0])/(S[i][0]-S[i-1][0]);return S[S.length-1][1]};
/* the ultimate's own time of a picture it sent: by its owner's clock where that is known (alone, time stands nearly still meanwhile), otherwise by the picture's. -1: over */
function bzPourT(f,from){const q=G.players.find(o=>(o.id||1)===f.by);if(!q||q.deadT>0||q.respawnT>0)return-1;return q.ult&&q.ult.bz?q.ult.t:G.mp?from+f.m-f.t:-1}
/* a flat shape round x, y whose edge is r(angle) away, from angle a0 to a1 */
function bzShape(g,x,y,a0,a1,n,r,r0){g.beginPath();for(let i=0;i<=n;i++){const a=a0+(a1-a0)*i/n,R=Math.max(r0||0,r(a,i/n));g.lineTo(x+Math.cos(a)*R,y+Math.sin(a)*R)}if(r0)for(let i=n;i>=0;i--){const a=a0+(a1-a0)*i/n;g.lineTo(x+Math.cos(a)*r0,y+Math.sin(a)*r0)}g.closePath()}
/* spread out by chance, and the same each time */
const bzR=(i,k)=>vxFr(Math.sin(i*12.9898+k*78.233)*43758.5);
/* the flood: fill(u) says how far it has come at u (0 left .. 1 right) of the fan, o how strong it still is */
function bzFlood(f,arc,fill,o){const g=ctx,t=reduced?0:G.t,n=72,wob=(a,k)=>1-.035*(1+Math.sin(a*9+t*1.7*k))/2-.02*(1+Math.sin(a*23-t*2.3*k))/2;g.save();g.lineJoin='round';
  for(const [c,q,al,w] of [['74,42,16',1,.85,1],['63,154,28',.975,.9,1.1],['107,255,46',.93,.5,1.3]]){g.fillStyle='rgba('+c+','+(al*o).toFixed(2)+')';bzShape(g,f.x,f.y,f.a-arc*(.96+.04*q),f.a+arc*(.96+.04*q),n,(a,u)=>f.r*fill(u)*q*wob(a,w),24+(1-q)*60);g.fill()}
  /* waves that run outward, then light pools and dark holes which drift */g.lineCap='round';for(let j=0;j<(reduced?8:20);j++){const v=vxFr(bzR(j,5)+t*.06),L=Math.sqrt(v),sd=Math.sin(Math.PI*v)*o;g.strokeStyle=j%2?'rgba(40,104,20,'+(.5*sd).toFixed(2)+')':'rgba(190,255,110,'+(.42*sd).toFixed(2)+')';g.lineWidth=j%2?13:6;for(let h=0;h<3;h++){const u0=bzR(j,h+6),w=.1+.12*bzR(j,h+9),d=f.r*L*.92;if(d<50||d>f.r*fill(Math.min(1,u0+w/2))*.88||u0+w>.97)continue;g.beginPath();for(let i=0;i<=12;i++){const u=u0+w*i/12,a=f.a+arc*(u*2-1),D=d+Math.sin(i*1.1+j*2+t*1.3)*7;g.lineTo(f.x+Math.cos(a)*D,f.y+Math.sin(a)*D)}g.stroke()}}for(let i=0;i<(reduced?18:44);i++){const u=bzR(i,1),d=f.r*Math.sqrt(.01+.85*bzR(i,2)),a=f.a+arc*(u*2-1)*.9;if(d>f.r*fill(u)*.86)continue;const r=(10+d*.045+12*vxFr(i*.27))*(1+.12*Math.sin(t*1.6+i));g.fillStyle=i%3?'rgba(216,255,122,'+(.45*o).toFixed(2)+')':'rgba(50,128,24,'+(.6*o).toFixed(2)+')';g.beginPath();g.ellipse(f.x+Math.cos(a)*d,f.y+Math.sin(a)*d,r*.95,r*.55,a+Math.PI/2,0,TAU);g.fill()}g.restore()}
/* bubbles that swell and burst, and blocks along its edge in the Voxel style */
function bzFoam(f,arc,fill,o,VX){const t=reduced?0:G.t,n=ksN(VX?42:26);if(!VX)ctx.save();for(let i=0;i<n;i++){const v=t*(.5+vxFr(i*.37)*.5)+i/n,k=Math.floor(v),q=v-k,u=bzR(i,k%50),d=f.r*Math.sqrt(.01+.9*bzR(i,k%50+60)),a=f.a+arc*(u*2-1)*.92;if(d>f.r*fill(u)*.92)continue;const x=f.x+Math.cos(a)*d,y=f.y+Math.sin(a)*d,s=Math.sin(Math.min(1,q*1.2)*Math.PI*.9)*(7+i%4*3)*o;if(!(s>.4))continue;
    if(VX)vxB(x,y,-s*.3+q*4,s,i%3?0x6bff2e:0xd8ff7a,1);else{ctx.fillStyle='rgba(216,255,122,'+(.8*o).toFixed(2)+')';ctx.beginPath();ctx.arc(x,y-s*.5,s*.62,0,TAU);ctx.fill();ctx.fillStyle='rgba(107,255,46,'+(.9*o).toFixed(2)+')';ctx.beginPath();ctx.arc(x+s*.1,y-s*.42,s*.46,0,TAU);ctx.fill()}}
  if(VX){const m=ksN(58);for(let i=0;i<=m;i++){const u=i/m,R=f.r*fill(u)*.985;if(R<30)continue;const a=f.a+arc*(u*2-1);vxB(f.x+Math.cos(a)*R,f.y+Math.sin(a)*R,-3,(7+4*vxFr(i*.618))*o,i%3?0x3f9a1c:0x8a4a18,0)}for(const s of[-1,1])for(let d=40;d<f.r*fill(s>0?1:0);d+=34)vxB(f.x+Math.cos(f.a+s*arc)*d,f.y+Math.sin(f.a+s*arc)*d,-3,(6+4*vxFr(d*.07))*o,(d/34|0)%3?0x3f9a1c:0x8a4a18,0)}else ctx.restore()}
/* how far the flood is at time t of the ultimate, at u of the fan: it follows the gun from her left to her right, as the body swings it */
const bzReach=(t,u)=>{const k=clamp((t-1.55-(1-u)*1.35)/.4,0,1);return k<=0?0:.25+.75*(1-(1-k)*(1-k))};
/* the pool: four dark spots that run into one, hands that come out of it, and all of it shut at the hit */
const BZ_DEATH={open:1.12,full:1.95,shut:3.1,spots:[[-1.15,1],[1.15,1],[-1.3,-.9],[1.3,-.9]]};
function bzDeathR(t,r){const D=BZ_DEATH,k=clamp((t-D.open-.12)/(D.full-D.open),0,1),s=clamp((t-D.shut)/.45,0,1);return r*(1-Math.pow(1-k,2.6))*(1-s*s)}
function bzDeathPool(x,y,r,t){const g=ctx,D=BZ_DEATH,tm=reduced?0:G.t,R=bzDeathR(t,r),n=84;if(t<D.open||t>D.shut+.45)return;g.save();const edge=(a,k)=>1-.03*(1+Math.sin(a*5+.8))/2-.022*(1+Math.sin(a*11+tm*1.3*k))/2-.014*(1+Math.sin(a*17-tm*2.1*k))/2;
  const k=clamp((t-D.open)/.4,0,1);if(R<r*.4&&t<D.shut)for(const [sx,sy] of D.spots)for(const [c,q] of [['181,122,255',1.08],['90,38,196',1],['42,16,88',.86]]){g.fillStyle='rgba('+c+',.92)';g.beginPath();g.arc(x+sx*62,y+sy*62,60*k*(2-k)*q,0,TAU);g.fill()}
  if(R>3){for(const [c,q,al] of [['181,122,255',1,.95],['90,38,196',.985,.95],['42,16,88',.955,.8],['26,9,56',.74,.75],['47,18,102',.4,.8]]){g.fillStyle='rgba('+c+','+al+')';bzShape(g,x,y,0,TAU,n,a=>R*q*edge(a,q<.9?2:1));g.fill()}
    /* arms of light that turn in it */g.lineCap='round';for(let j=0;j<7;j++)for(const [s,c,w] of [[.72,'122,62,220',9],[.5,'160,75,255',6]]){g.strokeStyle='rgba('+c+',.55)';g.lineWidth=w*Math.min(1,R/200);g.beginPath();for(let i=0;i<=12;i++){const u=i/12,a=j*TAU/7+u*1.25+tm*(s>.6?.5:-.4),d=R*s*(.35+.65*u);g.lineTo(x+Math.cos(a)*d,y+Math.sin(a)*d)}g.stroke()}}g.restore()}
/* what stands out of the pool: hands, one under each enemy near and some between, blisters, and pale souls that go up when it has shut */
function bzDeathUp(x,y,r,t,VX){const D=BZ_DEATH,tm=reduced?0:G.t,R=bzDeathR(t,r),B=VX?vxBodyK():1;const put=(X,Y,z,s,c,g)=>{if(!(s>.3))return;if(VX)vxB(X,Y,z*B,s*B,c,g?1:0);else{ctx.fillStyle='#'+c.toString(16).padStart(6,'0');ctx.fillRect(X-s/2,Y-z*.8-s/2,s,s)}};if(!VX)ctx.save();
  if(t>D.open+.3&&t<D.shut+.2){const up=clamp((t-D.open-.45)/.5,0,1)*(1-clamp((t-D.shut+.1)/.25,0,1)),L=G.enemies.filter(e=>!e.dead&&!e.fleshDown&&!e.scrapDown&&dist(e,{x,y})<R).slice(0,ksN(7)).map(e=>[e.x,e.y+4,1.15,(e.r||14)+5]);for(let i=0;i<ksN(13);i++){const a=(i+.5)*2.39996,d=90+r*.72*Math.sqrt(vxFr(i*.618+.1));if(d<R*.93)L.push([x+Math.cos(a)*d,y+Math.sin(a)*d,.8+.5*vxFr(i*.37),0])}
    L.forEach(([X,Y,s,w],i)=>{const sides=w?[-1,1]:[0];for(const q of sides){const X0=X+q*w,H=34*s*up*(1+.08*Math.sin(tm*5+i*2)),bend=Math.sin(tm*2.4+i*1.7)*3-q*5;/* the arm, the palm and four fingers that close */for(let j=0;j<6;j++){const u=j/5;put(X0+bend*u*u,Y,H*u,(6.4-2*u)*s*(.3+.7*up),j<2?0x5a26c4:0x2a1058,0)}put(X0+bend,Y,H+3*s,8*s*up,0x2a1058,0);const shut=clamp((t-D.shut+.35)/.3,0,1);for(let j=0;j<4;j++){const o=(j-1.5)*3.4*s*(1-.5*shut);put(X0+bend+o*1.25,Y,H+(10-5*shut-Math.abs(j-1.5)*1.4)*s,3.4*s*up,0x5a26c4,0);put(X0+bend+o*(1.5-.9*shut),Y,H+(15-9*shut-Math.abs(j-1.5)*2)*s,2.8*s*up,0xb57aff,1)}}});
    for(let i=0;i<ksN(26);i++){const v=tm*(.8+vxFr(i*.3)*.6)+i*.37,k=Math.floor(v),q=v-k,a=(i*2.4+k*1.3),d=R*.9*Math.sqrt(vxFr(i*.618+k*.37));if(d<30)continue;const s=Math.sin(q*Math.PI)*(6+i%4*2.6);put(x+Math.cos(a)*d,y+Math.sin(a)*d,-1+q*5,s,i%3?0x6a33cf:0xead2ff,i%3?0:1)}
    if(VX){const m=ksN(88);if(R>20)for(let i=0;i<m;i++){const a=i*TAU/m+tm*.1;vxB(x+Math.cos(a)*R*.97,y+Math.sin(a)*R*.97,-1,(5+3*vxFr(i*.618)),i%4?0x5a26c4:0xb57aff,i%4?0:1)}}}
  const s=t-D.shut-.06;if(s>0&&s<1.3)for(let i=0;i<ksN(12);i++){const u=clamp((s-.03*i)/1,0,1),a=i*2.39996,d=(40+r*.5*vxFr(i*.618))*(1-.3*u),z=8+150*u*u,X=x+Math.cos(a)*d+Math.sin(u*9+i)*6,Y=y+Math.sin(a)*d,o=Math.sin(Math.min(1,u*1.05)*Math.PI);put(X,Y,z,9*o,0xe3c4ff,1);put(X,Y,z-8*B,6*o,0xb57aff,1);put(X,Y,z-15*B,3.4*o,0x8a4ae0,1)}if(!VX)ctx.restore()}
/* ---- Blue Hour (Ember, owner 2027-01-02): from 1.5 s light runs out through cracks in the floor from her feet to the edge, where nothing hurts yet; at 2.5 she snaps her fingers, which is the strike, and all of it stands in flames until 4.1. As wide as the rules' circle, in every style, with and without new bodies ---- */
const HOUR={runs:[1.5,2.5],burns:[2.5,4.1],down:.7,clear:70,arms:22,rings:[.2,.36,.53,.7,.86],n:[72,120],cols:[['23,70,216',15,.42],['63,159,255',5,.85],['223,244,255',1.8,.95]]};
/* its cracks, once for all, in parts of the radius: {far: how far out it begins, L: [x,y,x,y..]}; arms that wander outward and joints across them, so the floor looks like broken slabs */
let hourWeb=null;
function hourLines(){if(hourWeb)return hourWeb;const H=HOUR,out=[],at=(j,u)=>{const a=(j+.5*bzR(j%H.arms,3))*TAU/H.arms+.16*Math.sin(u*9+j%H.arms*2.1)+.07*Math.sin(u*23+j%H.arms*5);return[Math.cos(a)*u,Math.sin(a)*u]};
  for(let j=0;j<H.arms;j++){const u0=j%2?.03:.16+.1*bzR(j,8);for(let i=0;i<22;i++){const a=u0+(1-u0)*i/22,b=u0+(1-u0)*(i+1)/22;out.push({far:a,to:b,L:[...at(j,a),...at(j,b)]})}
    H.rings.forEach((r,k)=>{if(bzR(j,k+20)>.78)return;const u=r*(1+.16*(bzR(j,k+30)-.5)),v=r*(1+.16*(bzR((j+1)%H.arms,k+30)-.5)),A=at(j,u),B=at(j+1,v),m=(u+v)/2*(1+.1*(bzR(j,k+40)-.5)),c=[(A[0]+B[0])/2,(A[1]+B[1])/2],q=Math.hypot(...c)||1;out.push({far:Math.max(u,v)+.03,to:Math.max(u,v)+.1,L:[...A,c[0]/q*m,c[1]/q*m,...B]})})}return hourWeb=out}
/* the time of it: by her own clock while she is at it, then by the game's; somebody else's by the picture's (bzPourT) */
function hourT(f){const q=G.players.find(o=>(o.id||1)===f.by);if(!q||q.deadT>0||q.respawnT>0)return-1;if(q.ult&&q.ult.bz){f.u=q.ult.t;f.g=G.t;return f.u}return f.u!==undefined?f.u+G.t-f.g:G.mp?f.m-f.t:-1}
/* how strong the light in the floor is, how far it has come (0..1), how high the flames are */
const hourNow=t=>{const H=HOUR,k=clamp((t-H.runs[0])/(H.runs[1]-H.runs[0]-.1),0,1),hit=t-H.burns[0],out=clamp(1-(t-H.burns[1])/H.down,0,1);return{on:t>=H.runs[0]&&out>0,far:Math.pow(k,.85),light:hit<0?.75+.25*k:(.8+.5*Math.exp(-hit*3))*out,up:hit<0?0:(u=>u*(2-u)*(1+.3*Math.sin(Math.PI*u)))(Math.min(1,hit/.28))*out,hit}};
function hourFloor(x,y,r,t){const g=ctx,N=hourNow(t),W=hourLines();if(!N.on)return;const R=r*N.far;g.save();g.lineCap=g.lineJoin='round';g.globalCompositeOperation='lighter';
  {const q=g.createRadialGradient(x,y,4,x,y,Math.max(8,R));q.addColorStop(0,'rgba(63,159,255,'+(.3*N.light).toFixed(2)+')');q.addColorStop(.75,'rgba(23,70,216,'+(.2*N.light).toFixed(2)+')');q.addColorStop(1,'rgba(23,70,216,0)');g.fillStyle=q;g.beginPath();g.arc(x,y,Math.max(8,R),0,TAU);g.fill()}
  /* three strokes for all of it: a wide dark blue, a blue, and a white heart */for(const [c,w,al] of HOUR.cols){g.strokeStyle='rgba('+c+','+Math.min(1,al*N.light).toFixed(2)+')';g.lineWidth=w;g.beginPath();for(const s of W){if(s.far>N.far)continue;const L=s.L,k=clamp((N.far-s.far)/(s.to-s.far),0,1);g.moveTo(x+L[0]*r,y+L[1]*r);for(let i=2;i<L.length;i+=2)g.lineTo(x+(L[0]+(L[i]-L[0])*k)*r,y+(L[1]+(L[i+1]-L[1])*k)*r)}g.stroke()}
  /* its front while it runs, and the edge once it is there */const e=N.hit<0?1:Math.max(0,1-Math.max(0,N.hit-.2)/1.2);if(e>0&&R>30){g.strokeStyle='rgba(127,210,255,'+(.55*e).toFixed(2)+')';g.lineWidth=4;g.beginPath();g.arc(x,y,R,0,TAU);g.stroke()}g.restore()}
/* her flames: 1 to 2 m high, low near her and lower still between her and who looks, so she is seen */
function hourFlames(f,x,y,r,t,VX){const N=hourNow(t),H=HOUR;if(!(N.up>.02))return;const n=ksN(Math.ceil(H.n[VX?0:1]*(r<400?.5:1)/Math.max(1,G.fx.filter(q=>q.k==='bluehour').length)))/* two at a time share them; fewer on the smaller round of Warzone */;if(VX)vxId('bh',f);const L=[];for(let i=0;i<n;i++){const v=Math.pow((i+.6)/n,.72),d=H.clear+(r-H.clear-14)*v*(1-.04*bzR(i,2))/* closer together round her, where most of it is looked at */,a=i*2.39996+.2*bzR(i,4),X=x+Math.cos(a)*d,Y=y+Math.sin(a)*d,wait=clamp((N.hit-d/r*.22)/.15,0,1),front=Y>y?1-.45*clamp(1-Math.abs(X-x)/130,0,1)*clamp(1-(Y-y)/330,0,1):1;L.push([X,Y,(44+44*Math.min(1,d/300)*(.75+.5*bzR(i,6)))*N.up*wait*front,i])}
  if(VX)for(const [X,Y,h,i] of L)vxFlame(X,Y,0,h,'ember',['dance','sway','flare'][i%3],-i*.37,{w:2.3,mass:1});else for(const [X,Y,h,i] of L.sort((a,b)=>a[1]-b[1]))if(h>2&&!drawFlame(ctx,X,Y,h,'ember',['dance','sway','flare'][i%3],-i*.37)){ctx.fillStyle='rgba(63,159,255,.85)';ctx.beginPath();ctx.moveTo(X-h*.2,Y);ctx.quadraticCurveTo(X-h*.24,Y-h*.45,X,Y-h);ctx.quadraticCurveTo(X+h*.24,Y-h*.45,X+h*.2,Y);ctx.fill();ctx.fillStyle='rgba(223,244,255,.9)';ctx.beginPath();ctx.ellipse(X,Y-h*.2,h*.09,h*.18,0,0,TAU);ctx.fill()}
  /* sparks that go up with it */if(!reduced)for(let i=0;i<ksN(30);i++){const v=G.t*(.7+.5*bzR(i,9))+bzR(i,10),q=v%1,k=Math.floor(v)%40,a=i*2.4+k*1.7,d=r*Math.sqrt(bzR(i,k+11)),X=x+Math.cos(a)*d,Y=y+Math.sin(a)*d,z=10+q*120,s=4.2*(1-q)*Math.min(1,N.up),c=i%3?0x3f9dff:0xdff4ff;if(s<.4)continue;if(VX)vxB(X,Y,z,s,c,1);else{ctx.fillStyle='#'+c.toString(16);ctx.fillRect(X-s/2,Y-z-s/2,s,s)}}}
/* where it lies: it goes with her until she snaps her fingers, then it stays */
const hourAt=(f,t)=>{const q=G.players.find(o=>(o.id||1)===f.by);if(q&&(t<HOUR.burns[0]||f.hx===undefined)){f.hx=q.x;f.hy=q.y}return[f.hx,f.hy]};
/* and the light it throws, for Voxel (vxEnv): [x,y,z,radius,strength] */
const hourLights=()=>{const L=[];for(const f of G.fx)if(f.k==='bluehour'){const t=hourT(f),N=hourNow(t);if(t<0||!N.on)continue;const [x,y]=hourAt(f,t),R=f.r*N.far,k=N.hit<0?.5*N.light:.55+.65*N.up;L.push([x,y,40,Math.max(90,R*.8),k]);if(R>300)for(let i=0;i<4;i++){const a=.8+i*TAU/4;L.push([x+Math.cos(a)*R*.62,y+Math.sin(a)*R*.62,46,R*.55,k*.8])}}return L};
/* up: false what lies on the ground, before anybody is drawn; true what stands out of it */
function bzPours(VX,up){const L=(G.hazards||[]).filter(h=>h.fan),F=G.fx.filter(f=>f.k==='tideflow'||f.k==='deathpool'||f.k==='bluehour');if(!L.length&&!F.length)return;const arc=bzUltOf('Toxin Alchemist').fan;
  for(const f of F)if(f.k==='tideflow'){const t=bzPourT(f,bzUltOf('Toxin Alchemist').hits[0]);if(t<0||L.some(h=>h.x===f.x&&h.y===f.y))continue;const fill=u=>bzReach(t,u);if(up)bzFoam(f,arc,fill,1,VX);else bzFlood(f,arc,fill,1)}else if(f.k==='bluehour'){const t=hourT(f);if(t<0)continue;const [x,y]=hourAt(f,t);if(up)hourFlames(f,x,y,f.r,t,VX);else hourFloor(x,y,f.r,t)}
    else{const t=bzPourT(f,0),q=G.players.find(o=>(o.id||1)===f.by);if(t<0||!q)continue;if(up)bzDeathUp(q.x,q.y,f.r,t,VX);else bzDeathPool(q.x,q.y,f.r,t)}
  for(const h of L){const o=clamp(h.t/.9,0,1),fill=()=>1;if(up)bzFoam(h,h.fan,fill,o,VX);else bzFlood(h,h.fan,fill,o)}}
/* Echo hunt: a ring runs out from each tap, whoever it meets is marked, and nine arrows find them (owner 2027-01-01). put(x, y, height, size, colour) is a spark, ring(x, y, r, strength) lies on the ground */
const HUNT=new WeakMap(),HUNT_COL={ring:0x34d661,light:0xc8ff9a};
function huntPrey(p){const mine=q=>G.pvp?q.tm===p.tm:true,r=G.pvp?VERSUS.ultR:ULT_RADIUS;return(G.pvp?G.players.filter(q=>!mine(q)&&!(q.deadT>0||q.respawnT>0)&&!abilStealth(q)):G.enemies.filter(e=>!e.dead&&!e.fleshDown&&!e.scrapDown)).map(e=>({e,d:dist(e,p)})).filter(o=>o.d<r).sort((a,b)=>a.d-b.d).slice(0,3).map(o=>o.e)}
function echoHunt(p,put,ring){const u=bzUlt(p);if(u<0||p.char!=='Ranger'||!smHero(p)||!SMM.mod||!SMM.mod.huntPath){HUNT.delete(p);return}const m=bzMove(p,u),t=m.t,E=m.beats;let h=HUNT.get(p);if(!h||u<h.u)HUNT.set(p,h={L:null});h.u=u;
  for(const a of E.tap){const k=(t-a)/1.25;if(k>=0&&k<1){ring(p.x,p.y,20+k*300,1-k);ring(p.x,p.y,10+k*190,(1-k)*.7)}}
  if(t<E.find[0])return;if(!h.L)h.L=huntPrey(p);const L=h.L.length?h.L:[{x:p.x+Math.cos(p.face||0)*170,y:p.y+Math.sin(p.face||0)*170,none:true}];
  if(t<E.strike+.3)L.forEach((e,i)=>{const k=clamp((t-E.find[i])/.2,0,1);if(!k||e.none)return;const q=t>E.strike?1-(t-E.strike)/.3:1,z=(e.fz||0)+74+(1-k)*40;ring(e.x,e.y,26-8*k,.9*q);put(e.x,e.y,z,5*k*q,HUNT_COL.light);for(const s of[-1,1]){put(e.x+s*6,e.y,z+5,3.4*k*q,HUNT_COL.ring);put(e.x+s*11,e.y,z+10,2.6*k*q,HUNT_COL.ring)}});
  if(t<E.loose)return;const k=(t-E.loose)/(E.strike-E.loose),from=[0,(p.fz||0)/40+2,0];
  if(k<1)for(let i=0;i<E.arrows;i++){const e=L[i%L.length],to=[(e.x-p.x)/40,(e.fz||0)/40+.6,(e.y-p.y)/40];for(let j=0;j<(reduced?3:7);j++){const v=k-j*.03;if(v<0)break;const o=SMM.mod.huntPath(from,to,i,v);put(p.x+o[0]*40,p.y+o[2]*40,o[1]*40,j?5.4-j*.6:7,j?HUNT_COL.ring:HUNT_COL.light)}}
  else{const w=(t-E.strike)/.5;if(w<1)for(const e of L){ring(e.x,e.y,12+w*70,1-w);if(!reduced)for(let i=0;i<8;i++){const a=i*TAU/8;put(e.x+Math.cos(a)*w*46,e.y+Math.sin(a)*w*46,24+w*30*(i%3),4*(1-w),i%2?HUNT_COL.ring:HUNT_COL.light)}}}}
/* the sign of the normal ultimate, which would stand in front of them meanwhile */
const huntSign=f=>!!bzUltOf(f.char)&&f.phase!=='impact'&&G.players.some(p=>HUNT.has(p)&&Math.hypot(p.x-f.x,p.y-30-f.y)<80);
/* the same for the flat styles, over the picture */
function huntFlat(){for(const p of G.players)if(p.bzk&&!(p.deadT>0)){let on=false;const css=c=>'#'+c.toString(16).padStart(6,'0'),open=()=>{if(!on){on=true;ctx.save();ctx.globalCompositeOperation='lighter'}};
  /* black cannot shine */const dark=c=>{ctx.globalCompositeOperation=c<0x202020?'source-over':'lighter'};bzShow(p,(x,y,z,s,c)=>{if(!(s>0))return;open();dark(c);ctx.globalAlpha=1;ctx.fillStyle=css(c);ctx.fillRect(x-s/2,y-z-s/2,s,s)},(x,y,r,a,c=HUNT_COL.ring)=>{if(!(a>0))return;open();dark(c);ctx.globalAlpha=clamp(a,0,1);ctx.strokeStyle=css(c);ctx.lineWidth=3;ctx.beginPath();ctx.ellipse(x,y,r,r*.62,0,0,TAU);ctx.stroke()});if(on)ctx.restore()}}
/* Pixie and June: the abilities and ultimates that go on after the game has done its part, June's lit arrowhead and berserk form, and Pixie's own splinters, which are gone while the game's fly */
function smTail(p,s,o){const t=s.t,jest=p.char==='Mirror Jester',set=(w,k,left)=>{const [h,l]=(SMM.tails[p.char]||SMM.tail)[k];s.tail={w,n:'t'+ ++s.tn,h:left||h,end:t+(left||h)+l}},ab=!!(p.abil||p.abilCast),aq=p.aq?p.aq.k:-1,ar=p.arrow&&p.arrow.t>0?p.arrow.t:0,ark=ar?p.arrow.k:undefined,bz=!!p.bzk,ul=!!p.ult;
  if(bzOf(p)){if(bz&&SMM.mod&&SMM.mod.besideSmooth)SMM.mod.besideSmooth(SMOOTH_BODIES.who[p.char]);if(bz!==s.bz&&SMOOTH_BODIES.anim!==false)smTurn(p,s,bz?'berserk':'calm');if(bz)o.rage=true}
  {const q=typeof ARM!=='undefined'&&ARM.talk&&ARM.talk.get(p);if(q&&q.L)o.talk=true}/* her mouth moves while her voice is heard (armBubbles) */
  if(jest){if(p.cop&&!s.cop)set('ability','ability');else if(ab&&!s.ab||aq>=0&&s.aq<0)set(p.cop?'copied':'ability',p.cop?'copied':'ability');
    if(s.rel||(G.shots||[]).some(q=>q.mir&&q.pid===(p.id||1)))o.bare=true}
  else if(p.char==='Ranger'){/* while she chooses, the arrow gets ready for the moment the two seconds are over */if(aq>=0){if(aq!==s.aq)set(ARROW_KINDS[aq],'arrow',Math.max(.3,p.aq.t))}else if(ar&&(ar>s.ar+1||ark!==s.ark)&&s.aq<0)set(ark,'arrow');if(ar)o.trick=ark}
  else if(p.char==='Toxin Alchemist'){if(ab&&!s.ab)set('ability','ability')}
  else if(p.char==='Void Empress'){/* aiming is not the spell: it is the second press, and the field is open when that is over */const c=!!(p.abilCast&&p.abilCast.fx==='voidfield'),f=p.voidF?p.voidF.t:0;if(c&&!s.vc)set('ability','ability',Math.max(.1,p.abilCast.t));else if(f>(s.vf||0)+1&&!s.vc)set('ability','ability',.1);s.vc=c;s.vf=f}
  else if(p.char==='Pyromancer'){/* as with Selene: the second press; the first stone lands a moment after that is over */const c=!!(p.abilCast&&p.abilCast.fx==='meteor'),f=!!p.meteor,l=SIG.Pyromancer.meteor.fall;if(c&&!s.vc)set('ability','ability',p.abilCast.t+l);else if(f&&!s.vf&&!s.vc)set('ability','ability',l);s.vc=c;s.vf=f}
  {const big=bzUlt(p)>=0;if(big&&!s.zu){s.zu={t:0,g:t};s.tail=null}else if(ul&&!s.ul&&!big&&p.char!=='Patriot'/* his own goes by the rules' clock all the way */)set('ultimate','ultimate')}Object.assign(s,{cop:p.cop||null,ab,aq,ar,ark,bz,ul});
  if(s.tail&&!s.tail.joy&&(t>=s.tail.end||!ul&&(smBusy(p)||p.char==='Patriot'&&!!(p.abilCast||p.dive))))s.tail=null;smJoy(p,s,o)}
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
function smWaits(p,id,acts){const k=acts.indexOf(id),hero=id!=='walk'&&k>=0&&!SMM.bad&&smMatch(p.char);if(!hero||!SMM.mod||!SMM.mod.needSmooth(hero))return null;const w='wait'+(k||''),clip=smWords(p.char)[w],m=clip&&SMOOTH_ART.match[hero].moves[clip];return m?{w,clip,T:m.seconds,own:!SMOOTH_BODIES.many.has(p.char)/* Selene's Stars and Pirouette only share their names with June's and Pixie's: no small things are drawn for them */}:null}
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
function smWaitDraw(p){const I=POV_IDLE;if(p!==G.p||!I.on||!I.id||!I.sm||!I.sm.own)return;const c=Math.cos(I.f),s=Math.sin(I.f),L=[],vx=vxOn();smWaitBits(I.sm.clip,I.at,(a,l,z,q,col)=>{const w=q.length?q:[q,q,q],x=p.x+(a*c-l*s)*40,y=p.y+(a*s+l*c)*40;if(vx){const n=Math.max(...w),m=Math.min(...w);if(n>m*1.5){const k=w.indexOf(n),st=Math.max(2,Math.round(n/m));for(let i=0;i<st;i++){const d=((i+.5)/st-.5)*n;vxB(x-(k===1?s*d*40:0),y+(k===1?c*d*40:0),(z+(k===2?d:0))*40,m*40,col,1)}}else vxB(x,y,z*40,n*40,col,1)}else L.push([x,y*1-z*40*.92-(p.fz>0?hpUp(p):0),Math.max(w[0],w[1])*40,w[2]*40,col])},!vx);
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
function smPicture(key,h,cut){const t=G.t,B0=SMM.mod.SMOOTH_BOX;let c=SMM.cards.get(key);if(!c){for(const [k,o] of SMM.cards)if(!(t-o.t<5&&t>=o.t))SMM.cards.delete(k);SMM.cards.set(key,c={cv:null,cvs:new Map(),t:-9,odd:false,B:null})}
  const old=t-c.t;c.t=t;if(SMM.cards.size>2&&key!=='p'+(G.p.id||1)&&old>=0&&old<.05&&(c.odd=!c.odd)&&c.B)return c;
  const cv=SMM.paint.draw(key,h,t,cut,blitSink),B=SMM.paint.box?SMM.paint.box():B0;/* a canvas for each size: the one Pixel 3D has made a picture of must not grow */if(c.B!==B){c.B=B;c.cv=c.cvs.get(B);if(!c.cv){c.cvs.set(B,c.cv=document.createElement('canvas'));c.cv.width=B.w*SMM.px;c.cv.height=B.h*SMM.px}}const g=c.cv.getContext('2d');g.clearRect(0,0,c.cv.width,c.cv.height);{/* what burns on Ember, in the flat films: behind her and before her */const F=SMM.paint.fires&&realFire?SMM.paint.fires(key,t,phoneLow()?0:26):[],k=SMM.px,put=q=>drawReal(g,q.x,q.y,q.h*1.15,'medium',q.rage?'ember':'inferno',q.n*.37,{a:q.power});g.save();g.scale(k,k);for(const q of F)if(q.back)put(q);g.restore();g.drawImage(cv,0,0);g.save();g.scale(k,k);for(const q of F)if(!q.back)put(q);g.restore()}if(cut>0)g.clearRect(0,(B.y-cut)*SMM.px,c.cv.width,c.cv.height);return c}
function smPaint(key,sm,a,name,face,alpha,size=1,mo,card){try{if(!SMM.paint)SMM.paint=SMM.mod.createSmoothPainter(SMM.px);const sp=SPECS[name]||{},w=a.stats?a.weapon:a.shade&&a.w||sp.w,wc=w===sp.w?sp.wc:undefined,wl=a.stats?a.wl||0:0,other=sm.now.hold==='other';
    const h={sm,x:a.x,y:a.y,face,size:1.55*size,hit:a.stats?a.hitT||0:Math.min(.2,a.flash||0),shade:blitDark,wl,weapon:w,wc,wart:other?vxWeaponArt(w,wc,sp.s,wl):null,offArt:other&&w==='shield'?vxWeaponArt('glowsword','#d9a22a',sp.s,wl):null,mk:vxMotionKind(w)};
    const wet=sm.now.water,legs=!!a.sit&&Math.sin(face)>-.5/* on a bench, seen from the front: his own legs hang down */,cut=wet?WADE-2:legs?0:blitSink,{cv,B}=smPicture(key,h,cut),H=cut>0?B.y-cut:B.h/* straight off at the water or the seat, like the pictures it stands in for */,x=a.x-B.x,y=a.y-B.y+(jumpOf(a)>=0&&mo?mo.dy||0:0),solid=alpha===undefined||alpha>=.99;
    if(!reduced&&sm.now.move==='dodge')for(let i=3;i>=1;i--){ctx.save();ctx.globalAlpha=.32/i;ctx.drawImage(cv,x-(a.dashX||0)*i*13,y-(a.dashY||0)*i*13,B.w,B.h);ctx.restore()}
    if(W3.d3&&!W3.baking&&(card||solid&&ctx===W3.octx)){/* Pixel 3D stands bodies up as cards, which are drawn later: each has a picture of its own */      const m=W3.baseInv.multiply(ctx.getTransform()),q=[];for(const [px,py] of [[x,y],[x+B.w,y],[x+B.w,y+B.h],[x,y+B.h]]){const o=m.transformPoint(new DOMPoint(px,py));q.push(o.x,o.y)}W3.cards.push({canvas:cv,q,footY:m.transformPoint(new DOMPoint(a.x,a.y+(sm.now.down||sm.now.lies||/^(wait|cheer|laugh|dodge|blow|berserk|calm)/.test(sm.now.move)?46:sm.now.move==='maxultimate'?120:0)/* whatever of it lies nearer than its feet would be under the ground */)).y+(W3.lift||0),dynamic:true,body:true});return true}
    ctx.save();ctx.imageSmoothingEnabled=true;if(!solid)ctx.globalAlpha*=alpha;ctx.drawImage(cv,0,0,cv.width,H*SMM.px,x,y,B.w,H);ctx.restore();return true}
  catch(e){SMM.bad=true;console.warn('Smooth bodies off in the flat pictures',e);return false}}
/* beaten, in the flat pictures: over on the back, fading. In Pixel 3D the ground would cover it, so there it is a card as well, which cannot fade and goes a little sooner */
function smKo(f){if(!smFlatOn(f.name))return false;const k=clamp(f.t/f.m,0,1);let id=SMM.foes.get(f);if(!id)SMM.foes.set(f,id='k'+ ++SMM.n);if(W3.d3&&k<.2)return true;return smPaint(id,smLies(f.name,clamp((1-k)/.36,0,1)),{x:f.x,y:f.y,stats:0},f.name,f.a===undefined?0:f.a,Math.min(.98,k*2),1,undefined,W3.d3)}
/* ---- the round face (owner 2026-12-31: "make it the current live face of the current player") ----
   Yours, at the top left in the game and in the character menu: the head of the new body, painted SM_FC.fps times a second. It breathes, blinks, flinches, talks and has Berserk's bandana and loose hair.
   On Low graphics, for somebody who asked for less motion, and until the body is there, it is the finished picture of the hero selection. Party members have that one too */
const SM_FC={fps:12,cv:null,at:-9,id:'',bad:false,img:new Map(),look:{'falcon-ex':{up:.25,tall:1,tilt:-.1,turn:-.28,mid:'#8a1f30',far:'#3f0c18'},'mirror-jester':{up:.31,tall:1.1,tilt:.03,turn:.24,mid:'#7a3a86',far:'#331440'},'june-ranger':{up:.27,tall:1,tilt:.03,turn:.28,mid:'#3f7a50',far:'#16332a'},ivy:{up:.3,tall:1.1,tilt:.03,turn:.28,mid:'#6a7a34',far:'#232c14'},selene:{up:.34,tall:1.16,tilt:.03,turn:.24,mid:'#5a3f92',far:'#1c1238'},ember:{up:.34,tall:1.16,tilt:.03,turn:.26,mid:'#a8431c',far:'#3a1009'}}};
/* the finished picture once it has loaded, or null: the old one */
function smStill(n){const u=smFace(n);if(!u)return null;let i=SM_FC.img.get(u);if(!i){i=new Image();i.src=u;SM_FC.img.set(u,i)}return i.complete&&i.naturalWidth?i:null}
const smLively=()=>!SM_FC.bad&&!SMM.bad&&!reduced&&!phoneLow()&&!/^(low|light)$/.test(voxLvl())&&!VX_SPD.low&&(!VX_SPD.light||coarsePointer());/* voxel is always the light one on a touch screen: there Phone graphics says */
/* what the head does: only what lasts or hurts, never a blow or a leap, so it stays in the picture. In the menu a flash would stand still with the game */
function smFaceNow(p){const o={hold:'own',moving:false},q=typeof ARM!=='undefined'&&ARM.talk&&ARM.talk.get(p);if(q&&q.L)o.talk=true;if(p.bzk&&bzOf(p))o.rage=true;if(p.arrow&&p.arrow.t>0&&p.char==='Ranger')o.trick=p.arrow.k;if(p.char==='Mirror Jester')o.bare=true;
  if(p.deadT>0||p.stunT>0||p.tiedT>0||p.webT>0||p.grabT>0)o.stunned=true;else if(p.frozenT>0)o.frozen=true;else if(p.scaredT>0)o.scared=true;return o}
/* the round face of this player as a picture, or null: the old one (another character, the wolf, the truck, the bats, or New bodies off) */
function smRound(p){if(!p||!smHero(p)||riding(p))return null;const id=smMatch(p.char),still=()=>smStill(p.char);if(!smLively()||!SMM.mod||!SMM.mod.needSmooth(id))return still();
  const now=performance.now()/1000,C=SM_FC;if(C.cv&&C.id===id&&now-C.at<1/C.fps&&now>=C.at)return C.cv;
  try{if(!SMM.paint)SMM.paint=SMM.mod.createSmoothPainter(SMM.px);const L=C.look[id],src=SMM.paint.face({sm:{id,now:smFaceNow(p)},x:0,y:0,face:Math.PI/2+L.turn,hit:G.mode==='play'?p.hitT||0:0,weapon:'none',wl:p.wl||0},now,L);
    if(!C.cv){C.cv=document.createElement('canvas');C.cv.width=C.cv.height=256}const g=C.cv.getContext('2d'),b=g.createRadialGradient(128,115,0,128,115,192);b.addColorStop(0,L.mid);b.addColorStop(1,L.far);g.globalCompositeOperation='source-over';g.fillStyle=b;g.fillRect(0,0,256,256);g.imageSmoothingEnabled=true;g.imageSmoothingQuality='high';{const B=SMM.mod.SMOOTH_BOX;/* the corner of a canvas that may have grown */if(B)g.drawImage(src,0,0,B.w*SMM.px,B.h*SMM.px,0,0,256,256);else g.drawImage(src,0,0,256,256)}
    if(p.deadT>0){g.globalCompositeOperation='saturation';g.fillStyle='#808080';g.fillRect(0,0,256,256)}C.id=id;C.at=now;return C.cv}
  catch(e){C.bad=true;console.warn('Live face off',e);return still()}}
/* the character menu's: the same picture on a canvas of the page */
function smMenuFace(){const c=$('gmface');if(!c)return;const s=smRound(G.p),k=s===SM_FC.cv&&s?SM_FC.at:s?1:0;if(!s||c._k===k)return;c._k=k;const g=c.getContext('2d');g.imageSmoothingQuality='high';g.drawImage(s,0,0,c.width,c.height)}
/* switched off: what they took goes back */
function smFree(){SM_FC.cv=null;if(SMM.paint){SMM.paint.dispose();SMM.paint=null}SMM.cards.clear();SMM.at.clear();if(FX3.layer&&FX3.layer.dropSmooth)FX3.layer.dropSmooth();if(PV3.pv&&PV3.pv.dropSmooth)PV3.pv.dropSmooth()}
