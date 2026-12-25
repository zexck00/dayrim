/* ---------- What perks look and sound like, and how one is chosen (owner 2026-12-25 and 26; the rules are in perks.js) ----------
   The tiles stand where his two pictures show it: on the right of the talking box under the champion (select.js), and on the right of the hint bar in Warzone's lobby (vslobby.js).
   On a phone one tile stands there and opens all ten. PERK_ART (tools/build.py) says where a perk's files are; each is fetched the first time it is needed, and without it the
   game goes on: no picture, no sound, but the perk works. */
const PKS={hov:'',im:new Map(),cv:new Map(),was:new Map(),t:0,open:null};
const pkPic=id=>(PERK_ART[id]||{}).pic||'',pkSaved=()=>perkOk(store.get('dayrim-perk')||'');
perkWanted=pkSaved;
/* ---- Choosing ---- */
/* o: {cur: yours, taken: Map of perk to who has it, big: the ten tiles of the sheet} */
function pkTiles(o){return perkIds().map(id=>{const P=PERKS.list[id],who=o.taken&&o.taken.get(id),me=o.cur===id,off=!P.on||!!who&&!me,s=P.n+'. '+(P.on?P.say:'Soon')+(who&&!me?' Taken by '+who:'');
  return'<button type="button" class="pk-t'+(me?' me':'')+(off?' off':'')+(P.on?'':' soon')+'" data-perk="'+id+'" data-f="pk'+id+(o.big?'b':'')+'" aria-pressed="'+me+'"'+(off?' aria-disabled="true"':'')+' aria-label="'+esc(s)+'" title="'+esc(s)+'" style="--c:'+P.col+'"><i style="background-image:url('+pkPic(id)+')"></i>'+(who&&!me?'<u>'+esc(who.slice(0,7))+'</u>':P.on?'':'<u>Soon</u>')+'</button>'}).join('')}
/* the line over the tiles: what you point at, or have */
function pkLine(o){const id=PKS.hov||o.cur,P=PERKS.list[id],who=id&&o.taken&&o.taken.get(id);return P?'<b>'+P.n+'</b> '+(P.on?who&&id!==o.cur?esc(who)+' has it.':P.say:'Soon.'):'<b>Choose a perk</b> '+(touchMode?'One for the whole game.':'One for the whole game, used with P.')}
/* the whole part. slot: one tile for a phone, which opens the sheet */
function pkBox(o){const P=PERKS.list[o.cur];return'<p class="pk-say">'+pkLine(o)+'</p><div class="pk-row" role="group" aria-label="Perks">'+pkTiles(o)+'</div><button type="button" class="pk-slot" data-pkopen="1" data-f="pkslot" aria-label="'+(P?'Perk: '+P.n+'. Change it':'Choose a perk')+'" style="--c:'+(P?P.col:'#aeb6c4')+'"><i'+(P?' style="background-image:url('+pkPic(o.cur)+')"':'')+'>'+(P?'':'+')+'</i><span><small>Perk</small>'+(P?P.n:'Choose one')+'</span></button>'}
/* a tap on a tile: take it, or give it back when it is yours. True when something changed */
function pkTap(id,o,set){const P=PERKS.list[id];if(!P)return false;const who=o.taken&&o.taken.get(id);if(!P.on||who&&o.cur!==id){PKS.hov=id;sfx('hover');return false}const v=o.cur===id?'':id;PKS.hov='';store.set('dayrim-perk',v);if(v)pkSound(v,'pickup',{r:Math.random()*99|0,own:1})||sfx('hover');else sfx('hover');set(v);return true}
/* quick mode: nobody else has any, the AI teammates go without */
const pkMine=()=>({cur:pkSaved(),taken:null});
/* Warzone: what your own side has, as the server says (server/versus.js tell) */
function pkLobby(){const L=VS.L,taken=new Map();let cur='';for(const [id,k] of L&&L.pk||[]){if(id===VS.you)cur=k;else{const m=L.m.find(a=>a[0]===id);taken.set(k,m?m[1].replace(/ \(AI\)$/,''):'Your side')}}return{cur,taken}}
/* put it into el and listen: get says what is so now, set what to do with a choice, paint draws the part again */
function pkMount(el,get,set,paint){if(el._pk)return;el._pk=1;
  el.addEventListener('click',ev=>{const b=ev.target.closest('[data-perk],[data-pkopen]');if(!b)return;ev.stopPropagation();audioOn();if(b.dataset.pkopen){pkSheet(get,set,paint);return}pkTap(b.dataset.perk,get(),set);paint()});
  const say=id=>{if(PKS.hov===id)return;PKS.hov=id;const p=el.querySelector('.pk-say');if(p)p.innerHTML=pkLine(get())};
  el.addEventListener('pointerover',ev=>{if(ev.pointerType!=='mouse')return;const b=ev.target.closest('[data-perk]');say(b?b.dataset.perk:'')});el.addEventListener('pointerleave',()=>say(''));
  el.addEventListener('focusin',ev=>{const b=ev.target.closest('[data-perk]');if(b&&b.matches(':focus-visible'))say(b.dataset.perk)});el.addEventListener('focusout',()=>say(''))}
/* on a phone: all ten, large enough for a finger, over the screen they belong to */
function pkSheet(get,set,paint){pkShut();const el=document.createElement('div');el.className='pk-sheet';el.setAttribute('role','dialog');el.setAttribute('aria-label','Choose a perk');$('screen').appendChild(el);PKS.hov='';PKS.open=el;
  const draw=()=>{const o=Object.assign(get(),{big:1});el.innerHTML='<div class="pk-card"><div class="pk-top"><h3>Perk</h3><button type="button" class="pk-x" data-x="1">Done</button></div><div class="pk-row" role="group" aria-label="Perks">'+pkTiles(o)+'</div><p class="pk-say">'+pkLine(o)+'</p></div>'};draw();el._draw=draw;
  el.addEventListener('click',ev=>{ev.stopPropagation();const b=ev.target.closest('[data-perk]');if(b){pkTap(b.dataset.perk,get(),set);paint();draw();return}if(ev.target===el||ev.target.closest('[data-x]')){pkShut();paint()}})}
function pkShut(){if(PKS.open){PKS.open.remove();PKS.open=null}PKS.hov=''}
/* quick mode's part (select.js) */
function pkSelect(){const el=$('csperk');if(!el)return;vsPut('csperk',pkBox(pkMine()));pkMount(el,pkMine,()=>{},pkSelect)}
/* Warzone's part (vslobby.js). The perk you had last time is asked for once in every lobby */
function pkLobbyFill(){const el=$('vlperk');if(!el)return;const o=pkLobby(),L=VS.L;if(L&&PKS.code!==L.code){PKS.code=L.code;const v=pkSaved();if(v&&!o.cur&&!o.taken.has(v)){vsSend('perk',v)}}vsPut('vlperk',pkBox(o));if(PKS.open&&PKS.open._draw)PKS.open._draw();pkMount(el,pkLobby,v=>vsSend('perk',v),pkLobbyFill)}
addEventListener('keydown',ev=>{if(PKS.open&&ev.key==='Escape'){ev.preventDefault();ev.stopImmediatePropagation();pkShut()}},true);
/* the room somebody wants to join has their perk already: another one, or none */
function pkRefused(k){return'<div class="mrow pk-ref" style="display:block"><strong>Choose another perk for room '+esc(k.code)+'</strong><div class="pk-row">'+pkTiles({cur:'',taken:new Map(k.has.map(id=>[id,'Taken']))})+'</div><button type="button" class="buy" data-perk="" style="margin-top:8px">Join without a perk</button></div>'}

/* ---- Pictures of the item ---- */
function pkIm(url){let e=PKS.im.get(url);if(!e){e={im:new Image(),ok:false};e.im.onload=()=>{e.ok=true};e.im.src=url;PKS.im.set(url,e)}return e.ok?e.im:null}
/* the item as a canvas, with its colours or grey; square, for the skill dots (big: pvPut smooths it) */
function pkCv(id,grey){const key=id+(grey?'g':'');let c=PKS.cv.get(key);if(c)return c;const url=pkPic(id),im=url&&pkIm(url);if(!im)return null;c=document.createElement('canvas');const n=c.width=c.height=Math.max(im.width,im.height),g=c.getContext('2d');g.drawImage(im,(n-im.width)/2,(n-im.height)/2);
  if(grey){const D=g.getImageData(0,0,n,n),p=D.data;for(let i=0;i<p.length;i+=4){const v=(p[i]*.3+p[i+1]*.59+p[i+2]*.11)*.62+34;p[i]=p[i+1]=p[i+2]=v}g.putImageData(D,0,0)}c.big=1;c.fit=1.5;PKS.cv.set(key,c);return c}
/* the round picture in the row of skills, with the wait like the others (povhud.js) */
const pkDot=p=>{const P=perkOf(p);if(!P||!P.on)return null;const cd=p.perkT||0;return{k:'P',i:pkCv(p.perk),cd:p.px?0:cd/perkCd(p),sec:p.px?0:cd,on:!!p.px}};

/* ---- The small item over a player's right shoulder ---- */
/* Everybody who may be seen with one: ready or at work it has its colours, on its way back it is grey (perkLit). In Voxel it is the 3D item (three/perks.js), elsewhere his picture */
const PK_ITEM={x:25,z:88,r:19,flat:[33,-50]};
const pkWho=()=>G.relax||!G.players?[]:G.players.filter(q=>q.perk&&PERK_ART[q.perk]&&perkSeen(q,G.p)&&!(q.deadT>0)&&!(q.respawnT>0)&&!pvpHid(q)&&!(q.slp>0));
function pkItems2D(inView){for(const q of pkWho()){if(!inView(q))continue;const c=pkCv(q.perk,!perkLit(q));if(PERK_ART[q.perk].sheet)pkIm(PERK_ART[q.perk].sheet);if(!c)continue;const up=(q.fz>0?hpUp(q):0)+jumpLift(jumpOf(q))*RIM.h+pkUp(q)*PK_FLAT_UP,y=q.y+PK_ITEM.flat[1]-up-tagLift(q)*.5+(reduced?0:Math.sin(G.t*2.4+(q.id||1))*1.6),r=PK_ITEM.r;
  ctx.save();ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='high';ctx.globalAlpha=perkLit(q)?1:.85;ctx.drawImage(c,q.x+PK_ITEM.flat[0]-r/2,y-r/2,r,r);ctx.restore()}}

/* ---- The effect in Classic 2D and Pixel 3D: pictures of the real 3D effect ----
   fx2 (sprites/perks/fx/*.json, made by tools/perks3d.py): fps, the size of a frame w h, where the feet are in it (ox, oy), k pictures a unit, how many in a row, the first
   picture and how many of start, active, end and hit, and dirs: 1, or 3 for down, up and right. With halves 2 every picture comes twice: the half behind the body, then the half in front */
const PK_BEAM={y:-26,from:40,to:20};/* the beam: how high it leaves the hands, and how much of its two ends is not stretched */
const pkFrame=(m,k,u)=>{const A=m.anim[k];return A[0]+(k==='active'?Math.floor(u*m.fps)%A[1]:Math.min(A[1]-1,Math.max(0,Math.floor(u*m.fps))))};
function pkDraw(im,m,f,x,y,o){const i=(((o.row||0)*m.n+f)*m.halves)+(m.halves>1&&o.front?1:0),q=(o.size||1)/m.k,sx=i%m.cols*m.w,sy=(i/m.cols|0)*m.h;ctx.save();ctx.imageSmoothingEnabled=false;ctx.translate(x,y);if(o.fl)ctx.scale(-1,1);
  if(o.len===undefined)ctx.drawImage(im,sx,sy,m.w,m.h,-m.ox*q,-m.oy*q,m.w*q,m.h*q);
  else{/* the beam, turned to where it goes: its two ends as they are, the middle as long as it has to be */const k=m.k,B=PK_BEAM,z=m.oy-36.4*k,a=m.ox+B.from*k,c=m.ox+(265-B.to)*k,l=Math.max(0,o.len-B.from-B.to),s=Math.min(1,o.len/(B.from+B.to)),h=m.h/k,put=(x0,x1,d,w)=>ctx.drawImage(im,sx+x0,sy,x1-x0,m.h,d,-z/k,w,h);ctx.rotate(o.a);
    put(0,a,-m.ox/k*s,(m.ox/k+B.from)*s);if(l>0)put(a,c,B.from,l);put(c,m.w,(B.from+l)*s,(m.w-c)/k*s)}
  ctx.restore()}
function pkFlat(inView,front){for(const q of pkAll()){const S=PKS.was.get(pkUid(q));if(!S||!inView(q)||q.respawnT>0||q.stats&&pvpHid(q))continue;for(const id in S.on){const a=PERK_ART[id],s=a&&a.sheet,m=s&&a.fx2;if(!s||!m)continue;const im=pkIm(s);if(!im)continue;
  const e=S.on[id],t=G.t-e.t0,A=m.anim,more=pkMore(id,e,q)||{};let k='active',u=t-A.start[1]/m.fps;if(e.end!==undefined){k='end';u=G.t-e.end;if(u*m.fps>=A.end[1])continue}else if(u<0){k='start';u=t}
  if(k==='active'&&A.hit&&e.hit!==undefined&&(G.t-e.hit)*m.fps<A.hit[1]){k='hit';u=G.t-e.hit}
  /* the well lies on the ground, under everybody */
  if(id==='CloverWell'){if(!front)pkDraw(im,m,pkFrame(m,k,u),more.at[0],more.at[1]-(more.at[2]>0?hpUp({fz:more.at[2]}):0),{});continue}
  const x=q.x,y=q.y-(q.fz>0?hpUp(q):0)-jumpLift(jumpOf(q))*RIM.h-(q.lz>0?q.lz*.3:0);
  if(id==='PrismLens'){/* in front of the body, or behind it when it goes up the picture */if((Math.sin(more.turn)<-.35)===front)continue;pkDraw(im,m,pkFrame(m,k,u),x,y+PK_BEAM.y,{len:more.len,a:more.turn});continue}
  const way=id==='LaneSpring'&&e.path?Math.atan2(e.path[3]-e.path[1],e.path[2]-e.path[0]):q.moving&&q.moveA!==undefined?q.moveA:q.face||0,d=m.dirs>1?dirOf(way):0,o={front,row:m.dirs>1?d===2?2:d===1?1:0:0,fl:m.dirs>1&&d===2&&Math.cos(way)<0};
  /* the jump: the pad where it began, the arrows with the body, the dust where it ended (three/perks.js, playHop) */
  if(id==='LaneSpring'&&e.path){if(k==='end')pkDraw(im,m,pkFrame(m,k,u),e.path[2],e.path[3],o);else{if(k==='start')pkDraw(im,m,pkFrame(m,k,u),e.path[0],e.path[1],o);pkDraw(im,m,pkFrame(m,'active',t),x,y-pkUp(q)*PK_FLAT_UP,o)}continue}
  o.size=q.stats?1:q.kind==='boss'?Math.min(2.6,(q.ah||110)/72):q.mob==='strong'?1.25:1;pkDraw(im,m,pkFrame(m,k,u),x,y,o)}}
  /* the stars on their way */
  if(front)for(const f of pkStars()){const c=pkCv('DizzyStar');if(!c)continue;ctx.save();ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='high';ctx.translate(f.X,f.Y-f.Z*.7);if(!reduced)ctx.rotate(f.u*TAU*1.5);ctx.drawImage(c,-14,-14,28,28);ctx.restore()}}

/* ---- Sounds ---- */
const pkKey=id=>'perk_'+((PERK_ART[id]||{}).snd||''),pkSound=(id,k,a)=>ac&&!muted?armPlay(pkKey(id),k,a):false;
/* what the rules say about a perk while it works (cue 'perk'+k in perks.js): hit, a blow that a guard stopped, and its shell flashes; tick, a second of healing; swing, a blow with
   the metronome; throw, the star leaves the hand */
function pkCue(k,o,id,r,x,y){if(!o||!PERK_ART[id])return;if(k==='hit'){const S=PKS.was.get(o.id||1);if(S&&S.on[id]){S.on[id].hit=G.t;S.on[id].hn=(S.on[id].hn||0)+1}}pkSound(id,k,{r,x,y,own:o===armMe(),ally:armAlly(o)})}
/* what works on somebody now. The Dizzy Star is not on whoever threw it but on whom it hit (dz, as long as the stun lasts) */
function pkNow(q){if(!q.dz&&!(q.px&&q.px.DizzyStar))return q.px||{};const o=Object.assign({},q.px);delete o.DizzyStar;if(q.dz&&q.stunT>0&&!q.dead)o.DizzyStar=q.dz;return o}
/* players by their number, and the enemies a star has hit */
const PK_EID=new WeakMap();let pkEn=0;
function pkUid(q){if(q.stats)return q.id||1;let k=PK_EID.get(q);if(!k)PK_EID.set(q,k='e'+(++pkEn));return k}
const pkAll=()=>{const L=G.players.slice();for(const e of G.enemies||[])if(!e.pl&&!e.dead&&(e.dz||PK_EID.has(e)&&PKS.was.has(PK_EID.get(e))))L.push(e);return L};
/* the jump of the Lane Spring, 0 to 1, or -1; how high it is then (only drawn: the rules know no height, it blocks nothing) */
function pkHop(p){if(!p||!p.px||!p.px.LaneSpring)return-1;const S=PKS.was.get(p.id||1),e=S&&S.on.LaneSpring;return e&&e.end===undefined?clamp((G.t-e.t0)/PERKS.list.LaneSpring.t,0,1):0}
const PK_UP=46,PK_FLAT_UP=.6/* less in the flat pictures */,pkUp=p=>{const u=pkHop(p);return u>0&&u<1?Math.sin(u*Math.PI)*PK_UP:0};
/* the way somebody looked when the ice closed round them, or undefined */
function pkIced(p){if(!p||!p.px||!p.px.FrostGlobe)return;const S=PKS.was.get(p.id||1),e=S&&S.on.FrostGlobe;return e?e.face:p.face||0}
/* once a picture: what began, what goes on and what is over, from what the rules say is working (p.px) */
function pkWatch(){if(!G||!G.players)return;const me=armMe(),seen=new Set(),wait=G.mode==='pause'||G.mode==='menu';if(G.t<PKS.t-.5){for(const S of PKS.was.values())pkQuiet(S);PKS.was.clear()}PKS.t=G.t;
  for(const q of pkAll()){const key=pkUid(q);let S=PKS.was.get(key);if(!S&&!q.px&&!q.perk&&!q.dz)continue;seen.add(key);if(!S)PKS.was.set(key,S={on:{}});
    // his sounds are fetched as soon as the perk is known, so the first use has them
    if(q.perk&&S.ask!==q.perk&&PERK_ART[q.perk]&&ac&&!muted){S.ask=q.perk;armNeed(pkKey(q.perk))}
    const px=pkNow(q),a={r:((+key||pkEn*7)*31+(q.pxn||q.dz||0)*17)%100,x:q.x,y:q.y,own:q===me,ally:!!q.stats&&armAlly(q)};
    for(const id in px){let e=S.on[id];if(e&&e.end===undefined&&e.n===px[id])continue;/* the same perk again: its time starts over (again in his playPerk) */const go=e&&e.end===undefined;if(go){e.n=px[id];e.t0=Math.max(e.t0,G.t-pkIn(id));pkSound(id,'start',a);continue}if(e&&e.loop)pkStop(e);S.on[id]={n:px[id],t0:G.t,face:q.face||0,at:id==='CloverWell'&&q.pw?[q.pw.x,q.pw.y,q.pw.z||0]:undefined,path:id==='LaneSpring'?q.jp:undefined};/* a rival's perk is only known now, and so his sounds are only fetched now: a moment later they are there */S.on[id].late=!pkSound(id,'start',a)}
    for(const id in S.on){const e=S.on[id];if(e.late&&(G.t-e.t0>.45||pkSound(id,'start',a)))e.late=false;if(e.end===undefined&&!(id in px)){e.end=G.t;pkStop(e);pkSound(id,'end',a)}if(e.end!==undefined){if(G.t-e.end>1.2)delete S.on[id];continue}
      if(!e.loop&&G.t-e.t0>=pkIn(id)&&!wait){const l=pkSound(id,'active',Object.assign({},a,{hold:true}));if(l&&l.stop)e.loop=l;else if(l)e.loop={stop(){}}}
      if(e.loop&&(wait||muted)){pkStop(e)}else if(e.loop&&e.loop.g&&(e.vt=(e.vt||0)+1)%6===0)try{e.loop.g.gain.setTargetAtTime(armGain(q.x,q.y)*(a.ally?ARMK.ally:1),ac.currentTime,.06)}catch(err){}}}
  for(const [k,S] of PKS.was)if(!seen.has(k)){pkQuiet(S);PKS.was.delete(k)}}
const pkIn=id=>((PERK_ART[id]||{}).start)||.5,pkStop=e=>{if(e.loop){e.loop.stop();e.loop=null}},pkQuiet=S=>{for(const id in S.on)pkStop(S.on[id])};

/* ---- For the 3D picture (three/perks.js) ---- */
/* the effects round the bodies and the small items over them, where the bodies are drawn. h: a body as Voxel draws it (vxHeroOf) */
function pkScene(){if(G.relax||!G.players)return null;const out=[],k=vxBodyK(),fp=fpOn(),shown=new Set(pkWho());for(const q of G.players){if(q.respawnT>0||pvpHid(q)||!vxInView(q))continue;const S=PKS.was.get(q.id||1),own=q===G.p;if(!S&&!shown.has(q))continue;const h=(W3.heroes||[]).find(o=>o.uid==='p'+(q.id||1)&&!o.ghost),x=h?h.x:q.x,y=h?h.y:q.y,z=(h&&h.z||0),face=h?h.face:q.face||0,size=k*(typeof abilSize==='function'?abilSize(q):1),lift=pkUp(q);
    const fx=[];if(S)for(const id in S.on){const e=S.on[id];fx.push([id,e.n,e.end===undefined?1:0,e.hn||0,G.t-e.t0,pkMore(id,e,q)])}
    out.push({uid:'p'+(q.id||1),x,y,z:z-lift,lift,face:pkIced(q)===undefined?face:pkIced(q),size,fx,fp:own&&fp?1:0,item:shown.has(q)&&!(own&&fp)?q.perk:'',lit:perkLit(q)?1:0,up:tagLift(q)*.6})}
  // the enemies with a Dizzy Star on them: as large as they are
  for(const e of G.enemies||[]){const S=!e.pl&&PK_EID.has(e)&&PKS.was.get(PK_EID.get(e));if(!S||e.dead||!vxInView(e))continue;const fx=[];for(const id in S.on){const o=S.on[id];fx.push([id,o.n,o.end===undefined?1:0,0,G.t-o.t0])}out.push({uid:PK_EID.get(e),x:e.x,y:e.y,z:e.az||0,face:e.ang||0,size:Math.min(3,foeTall(e)/POVK.body)*k,fx,item:'',lit:0,up:0})}
  out.stars=pkStars().map(f=>({n:f.n,x:f.X,y:f.Y,z:f.Z}));return out}
/* what an effect needs besides its owner's place (three/perks.js) */
function pkMore(id,e,q){if(id==='CloverWell')return{at:e.at||[q.x,q.y,0],k:PERKS.list.CloverWell.r/69.7/* the ring lies 1.7 m from the middle while it works, 41 units a metre */};if(id==='LaneSpring')return{path:e.path};if(id==='PrismLens'){if(e.end===undefined){e.len=18+(q.pr||0);e.turn=q.face||0}return{len:e.len||18,turn:e.turn||0}}return undefined}
/* the stars on their way: from the hand to where the enemy stood, in a low curve */
let pkStarN=0;const pkStars=()=>G.fx.filter(f=>f.k==='perkstar').map(f=>{if(!f.n)f.n=++pkStarN;const u=clamp(1-f.t/f.m,0,1);f.X=f.x+(f.x1-f.x)*u;f.Y=f.y+(f.y1-f.y)*u;f.Z=44+((f.h||60)-44)*u+Math.sin(u*Math.PI)*26;f.u=u;return f});
