/* ---------- Explore mode in Relax (owner 2027-01-01) ----------
   C1 and C2 sit on a bench: X (or the button) opens a window with clay Falcon EX and Pixie, showing what they can do. Choose one and you play that one, while C1 and C2 stay where they are,
   wave and cheer; choose nobody and the two play their six scenes together, one after another, round and round, while C1 walks where he likes. Near C1 and C2, E gives them back and the
   hero goes away; C1 can ask the two to leave (Z), and they say goodbye first. Nothing here has health, fights or saves.
   How it works: while a hero is played, G.p is the hero's place and R.ex.c1 is C1's; exAs lends G.p to C1 for everything that is about him. The rules below (exRules) say where the hero
   is and how fast; three/clay-cast.js shows him, and tells where he is while a move of his own lifts him or a door takes her (exTick). All lengths in units, 54 a metre. ---- */
const EX_K={near:170,see:520,/* quick taps of C: seconds between two, and how many make a berserk */gap:.5,taps:10,ceil:760,floor:78,edge:48,edgeAir:230,
  falcon:{run:189,fast:378,fly:300,flyFast:620,turbo:1080,glide:240,up:210,down:230,sink:26,/* how high a take-off goes by itself */first:165,turn:3.4,acc:1.7},
  pixie:{run:150,fast:300,zrun:300,ultra:660,glide:225,drift:120,sink:46,down:150,turn:4.2,acc:4,/* doors that open by themselves: seconds between two, how far ahead, how much higher */auto:2.3,ahead:330,rise:324,utime:1.7,uahead:470,/* her own: the near one and the far one, and high up */near:78,far:430,high:330},
  /* how much the picture shakes at each move; hold: as long as it lasts */
  shake:{TakeOff:3,Boost:3,TurboStart:5,HeroLanding:5,Land:2,WindPunch:4,ToBerserk:7,MaxStorm:6,FromBerserk:3,Splat:4,KnifeSpin:2,HeelKick:3,BrokenMirror:4,MirrorCopy:3,ShatteredReflection:5,ShatteredDimension:6,BladeThrow:4,BladeAppear:4,UltraStart:4,DoorIn:2,DoorHop:2,DoorGlide:2,OutJump:2.5,OutGlide:2},hold:{MaxStorm:1,ShatteredDimension:1,ToBerserk:1},rest:2.5,again:9};
const EX_N={falcon:'Falcon EX',pixie:'Pixie'},EX_DUO=['FightFist','FightHeads','FightDoors','Friends','DoorTrip','Envy'];
const EX={cast:null,wait:null,layer:null,z:0,wind:null,win:null,bar:'',hint:0,cheer:-9,out:{},bad:false};
const exOf=()=>G&&G.relax&&G.relax.ex||null,exHero=()=>{const x=exOf();return x&&EX_N[x.k]?x:null},exPlays=()=>{const x=exOf();return!!x&&x.k==='duo'};
/* C1's place in G.p for as long as fn takes */
function exAs(fn){const x=exHero();if(!x)return fn();const h=G.p;G.p=x.c1;try{return fn()}finally{G.p=h}}
/* ---- getting the cast ---- */
function exCast(){if(!EX.wait)EX.wait=(async()=>{const [M,I]=await Promise.all([clayMods(),clayInfo()]);const c=M.createClayCast(CLAY.three.CLAY_THREE,{bytes:clayBytes,lists:I.lists,scale:RX_MODEL.s,ground:exGround});
    c.onSound=s=>{if(!muted&&CLAY.snd&&CLAY_BLOB.has(s.file)&&G&&G.relax&&G.mode==='play')CLAY.snd.play(Object.assign({},s,{gain:s.gain*exLoud()}))};c.onBed=b=>{if(CLAY.snd&&(!b||!muted&&CLAY_BLOB.has(b.file)&&exHero()))CLAY.snd.bed(b)};c.onMove=exMoved;await c.load();EX.cast=c;return c})();EX.wait.catch(()=>{EX.wait=null});return EX.wait}
function exGround(x,y){const g=vxOn()&&FX3.mod&&FX3.mod.GROUND;return g?g.wet(x,y)?g.water:g.stand(x,y):0}
const exLoud=()=>{const x=exOf();if(!x||!EX.cast)return 0;if(EX_N[x.k])return 1;const at=x.at||x.go&&x.go[0];return at?clamp(1.15-Math.hypot(G.p.x-at.x,G.p.y-at.y)/900,.0,1):1};
/* ---- the window ---- */
const exCan=()=>{const R=G&&G.relax;if(!R||!clayHave()||G.mode!=='play'||exHero()||R.ex&&R.ex.k==='leave')return false;const p=G.p,m=R.mate;return p.sit>0&&m.sit>0||exPlays()&&!R.bike.rider&&Math.hypot(p.x-R.ex.at.x,p.y-R.ex.at.y)<EX_K.see};
async function exOpen(){if(!exCan())return;audioOn();if(packHave()&&!packDone('explore')&&!packDone('high')){let n;try{n=await packSize('explore')}catch(e){relaxSay('The files are not here. Check the connection');return}
    tpUnlock();const d=ppCard('pack','Explore mode','Falcon EX and Pixie in clay, with their sounds. The files stay in this browser, so this is needed only once.','Download '+packMB(n),'Not now',y=>{if(y)packCard('explore',ok=>{if(ok)exWindow();else exLock()});else exLock()});return d}
  exWindow()}
const exLock=()=>{if(!touchMode&&G&&G.relax&&G.mode==='play'&&tpWant())tpLock()};
const exWinOn=()=>!!EX.win;
/* what the two show, one after another: the button of the clay screen, seconds, and the words under it */
const EX_SHOW={falcon:[['TakeOff',3.2,'Takes off'],['FlyFast',2.8,'Flies fast'],['Glide',3,'Glides'],['WindPunch',3,'Wind punch'],['ToBerserk',6,'Turns berserk'],['FlyTurbo',3,'Turbo flight'],['MaxStorm',8.4,'Falcon storm'],['HeroLanding',3.4,'Lands like a hero']],
  pixie:[['Run',2.4,'Runs'],['OutJump',4.4,'Opens doors anywhere'],['OutGlide',5,'Also high in the sky'],['Glide',3,'Glides'],['ToBerserk',3.2,'Turns berserk'],['UltraRun',3,'Ultra run'],['BladeThrow',4.6,'Throws her blade'],['ShatteredDimension',6.6,'Shattered dimension']]};
async function exWindow(){if(EX.win||!G||!G.relax)return;rxPanel(false);tpUnlock();keys.clear();const e=$('expick'),w=EX.win={i:[0,0],t:[0,0],raf:0,last:performance.now(),S:null,n:0};e.hidden=false;
  e.innerHTML='<div class="ex-in"><h2>Who do you want to play?</h2><div class="ex-stage" id="exstage"><p role="status" id="exwait">Getting them ready…</p></div><div class="ex-two">'+['falcon','pixie'].map((k,i)=>'<div><b>'+EX_N[k]+'</b><span id="excap'+i+'"></span><div class="ex-show">'+EX_SHOW[k].map((q,j)=>'<button type="button" class="tab" data-ex="'+i+'.'+j+'">'+q[2]+'</button>').join('')+'</div><button type="button" class="go" data-go="'+k+'">Play '+EX_N[k]+'</button></div>').join('')+'</div><button type="button" class="ghost" data-go="duo">Nobody, let the two play together</button></div>';
  e.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>exChoose(b.dataset.go));e.querySelectorAll('[data-ex]').forEach(b=>b.onclick=()=>{const [i,j]=b.dataset.ex.split('.').map(Number);w.i[i]=j;exShow(i)});
  exCast().catch(()=>{});try{const [M,I]=await Promise.all([clayMods(),clayInfo()]);if(EX.win!==w)return;const S=w.S=M.createClayShow(CLAY.three.CLAY_THREE,{bytes:clayBytes,lists:I.lists,buttons:I.buttons,light:phoneLow()||touchMode,wide:2,floor:false,clear:true});S.smooth=true;$('exstage').prepend(S.canvas);
    await Promise.all(['falcon','pixie'].map((k,i)=>S.open(k,i)));if(EX.win!==w)return;S.smooth=true;$('exwait').hidden=true;w.last=performance.now();exShow(0);exShow(1);w.raf=requestAnimationFrame(exWinFrame)}catch(x){console.warn('Explore mode:',x);if(EX.win===w)$('exwait').textContent='They did not load. Check the connection and try again'}}
function exShow(i){const w=EX.win,k=['falcon','pixie'][i];if(!w||!w.S)return;const q=EX_SHOW[k][w.i[i]];w.t[i]=q[1];$('excap'+i).textContent=q[2];document.querySelectorAll('[data-ex^="'+i+'."]').forEach((b,j)=>b.setAttribute('aria-pressed',String(j===w.i[i])));w.S.press(k+'.'+q[0],i).catch(()=>{})}
function exWinFrame(now){const w=EX.win;if(!w||!w.S)return;w.raf=requestAnimationFrame(exWinFrame);const dt=clamp((now-w.last)/1000,0,.1),r=$('exstage').getBoundingClientRect();w.last=now;for(const i of [0,1])if((w.t[i]-=dt)<=0){const L=EX_SHOW[['falcon','pixie'][i]];w.i[i]=(w.i[i]+1)%L.length;exShow(i)}
  try{w.S.frame(dt,Math.max(64,r.width),Math.max(64,r.height))}catch(e){cancelAnimationFrame(w.raf);console.warn(e)}}
function exClose(){const w=EX.win,e=$('expick');EX.win=null;if(w){cancelAnimationFrame(w.raf);if(w.S)w.S.dispose()}if(e){e.hidden=true;e.innerHTML=''}exLock()}
function exWinKey(ev){if(ev.code==='Escape'&&!ev.repeat){ev.preventDefault();exChoose('duo')}}
async function exChoose(k){exClose();const R=G.relax;if(!R)return;let c;if(!EX.cast)relaxSay('Getting them ready…');try{c=await exCast();claySounds(await clayCastFiles(k)).catch(()=>{})}catch(e){console.warn('Explore mode:',e);relaxSay('They did not load. Check the connection');return}if(!G||G.relax!==R)return;
  const was=exOf(),x0=was&&was.k==='duo'?was:null;if(was&&!x0)return;if(k==='duo'){if(!x0)exDuo(c);return}
  // whoever was on the stage goes on from there
  const from=x0?{falcon:c.at('falcon'),pixie:c.at('pixie')}:null;if(x0)c.endScenes();exPlay(k,c,from)}
/* ---- the two together ---- */
function exRoom(p,d,a){for(let i=0;i<14;i++){const b=a+(i%2?1:-1)*Math.ceil(i/2)*.42,x=clamp(p.x+Math.cos(b)*d,T*5,MW*T-T*5),y=clamp(p.y+Math.sin(b)*d,T*5,MH*T-T*5);let ok=!wetAt(x,y);for(let q=0;q<8&&ok;q++)ok=!blocked(x+Math.cos(q*.785)*85,y+Math.sin(q*.785)*85,10);if(ok)return{x,y}}const f=freeSpot(p.x+Math.cos(a)*d,p.y+Math.sin(a)*d,16);return{x:f.x,y:f.y}}
function exDuo(c){const p=G.p,s=exRoom(p,215,p.face||0),a=Math.atan2(p.y-s.y,p.x-s.x);G.relax.ex={k:'duo',at:{x:s.x,y:s.y,a},i:-1,rest:1.2};c.size(exScale());c.stand(G.relax.ex.at);relaxSay('Falcon EX and Pixie are here')}
const exScale=()=>RX_MODEL.s*(vxOn()?vxBodyK():1);
/* ---- playing one ---- */
function exPlay(k,c,from){const R=G.relax,p=G.p,c1=Object.assign({},p),s=from?from[k]:exRoom(p,150,p.face||0),x=R.ex={k,c1,go:[],z:0,vz:0,v:0,a:from?s.a:(p.face||0),air:false,land:false,zerk:false,n:0,at:-9,auto:0,hold:0,ut:0,self:false,upWas:false,hits:0};
  if(from){const o=k==='falcon'?'pixie':'falcon';x.go.push(exGoes(o,from[o],{x:p.x,y:p.y}))}
  c.size(exScale());c.unlayAll();if(!x.go.some(g=>g.k==='falcon'))c.show('falcon',false);if(!x.go.some(g=>g.k==='pixie'))c.show('pixie',false);Object.assign(p,{x:s.x,y:s.y,sit:0,fz:0,lz:0,lv:0,jcT:0,bike:false,moving:false,sprint:false,face:x.a,moveA:x.a,rvx:0,rvy:0});
  for(const g of x.go)c.show(g.k,true,g);c.show(k,true,{x:p.x,y:p.y,z:0,a:x.a,move:k==='falcon'?'HeroLanding':'Idle'});if(k==='pixie')c.act(k,'Bow');c.lead=k;c.form(k,'normal',0);if(RXC.k==='pov'||RXC.k==='cine')relaxSetView('normal',true);G.cam={x:p.x,y:p.y};EX.hint=G.relax.t;exFans(1.2);
  relaxSay('You are '+EX_N[k])}
/* C1 and C2 again: the hero says goodbye */
function exBack(){const x=exHero(),c=EX.cast;if(!x||!c)return;const p=G.p,R=G.relax;if(Math.hypot(p.x-x.c1.x,p.y-x.c1.y)>EX_K.near*1.6){relaxSay('Go closer to C1 and C2');return}if(c.busy(x.k))return;
  const g=exGoes(x.k,{x:p.x,y:p.y,z:x.z,a:x.a},x.c1);for(const q of Object.keys(p))if(!(q in x.c1))delete p[q];Object.assign(p,x.c1);R.ex={k:'leave',go:[...x.go,g]};c.stop(x.k);c.unlayAll();c.form(x.k,'normal',.8);c.show(x.k,true,Object.assign({},g));c.lead=null;if(CLAY.snd)CLAY.snd.bed(null);rxPanel(false);G.cam={x:p.x,y:p.y};relaxSay('C1 and C2 again');exFans(.6)}
/* C1 asks the two to go home */
function exAsk(){const x=exOf(),c=EX.cast;if(!x||x.k!=='duo'||!c)return;const p=G.p;if(G.relax.bike.rider||Math.hypot(p.x-x.at.x,p.y-x.at.y)>EX_K.see){relaxSay('Go closer to them');return}
  const at={falcon:c.at('falcon'),pixie:c.at('pixie')};c.endScenes();const go=['falcon','pixie'].map((k,i)=>exGoes(k,Object.assign(at[k],{z:at[k].z>30?at[k].z:0}),p,1.1+i*.5));G.relax.ex={k:'leave',go};for(const g of go)c.show(g.k,true,g);
  if(!p.sit)p.face=p.moveA=Math.atan2(x.at.y-p.y,x.at.x-p.x);rxGest('boy','wave');rxGest('girl','wave',.5);rxBellAnswer();RXU.msg={s:'Thank you for coming. See you soon!',t:4,m:4}}
function exGoes(k,at,to,wait=.2){return{k,x:at.x,y:at.y,z:at.z||0,a:at.z>30?at.a:Math.atan2(to.y-at.y,to.x-at.x),away:Math.atan2(at.y-to.y,at.x-to.x),v:0,t:-wait,st:0,act:false}}
/* a goodbye, step by step: Falcon EX cheers, takes off and flies away; Pixie bows, opens a door and hops in */
function exLeaving(g,dt,c){g.t+=dt;if(g.t<0||g.done)return;const next=()=>{g.st++;g.t=0;g.act=false};
  if(g.k==='falcon'){if(g.st===0){if(g.z>30){next();return}if(!g.act){g.act=true;c.act('falcon','Cheer')}else if(g.t>2.9)next()}
    else if(g.st===1){g.air=true;if(!g.act){g.act=true;c.stop('falcon')}if(g.t>.3&&/Hover|Fly/.test(c.now('falcon'))||g.t>3.6)next()}
    else{const d=wrapA(g.away-g.a);g.a+=d*Math.min(1,dt*2.2);g.v+=((g.t>1?760:320)-g.v)*Math.min(1,dt*1.6);g.x+=Math.cos(g.a)*g.v*dt;g.y+=Math.sin(g.a)*g.v*dt;g.z+=(60+g.t*70)*dt;if(g.t>5.2)g.done=true}}
  else{if(g.st===0){if(g.z>30){g.z=Math.max(0,g.z-90*dt);g.air=g.z>8;return}if(!g.act){g.act=true;c.act('pixie','Bow')}else if(g.t>3.1)next()}
    else if(!g.act){g.act=true;c.stop('pixie');const s=freeSpot(clamp(g.x+Math.cos(g.away)*900,T*4,MW*T-T*4),clamp(g.y+Math.sin(g.away)*900,T*4,MH*T-T*4),12);if(!c.door({x:s.x,y:s.y,z:0,a:g.away},()=>{g.done=true}))g.done=true}else if(g.t>8)g.done=true}}
/* ---- what the keys and the buttons do ---- */
function exInput(){const t=relaxPadIn(),v=cineVec()||moveVec();return{x:v.x,y:v.y,up:keys.has('Space')||t.up,down:keys.has('KeyX')||keys.has('ControlLeft'),fast:keys.has('ShiftLeft')||keys.has('ShiftRight')||t.down}}
function exC(at=performance.now()){const x=exHero(),c=EX.cast;if(!x||!c)return;const now=at/1000;/* when it was pressed, so a slow picture loses no tap */x.n=now-x.at<EX_K.gap?x.n+1:1;x.at=now;
  if(x.n>1)x.landAt=0;if(x.n===EX_K.taps)exBerserk();if(x.n>1)return;
  if(x.k==='falcon'){if(!x.air){c.stop('falcon');x.air=true;x.land=false;x.climb=true}else if(x.land)x.land=false;else x.landAt=now+EX_K.gap;/* not at once: it may be the first of ten taps */return}
  if(c.busy('pixie'))return;const p=G.p,high=keys.has('Space')||[...RXP.on.values()].includes('jump')||tpWant()&&TP.el<-.12,first=!c.halfPair,K=EX_K.pixie,a=x.a,d=first?K.near:K.far,q=high&&!first||x.z>40&&first?{x:p.x+Math.cos(a)*d,y:p.y+Math.sin(a)*d}:freeSpot(clamp(p.x+Math.cos(a)*d,T*3,MW*T-T*3),clamp(p.y+Math.sin(a)*d,T*3,MH*T-T*3),12);
  // she goes in against the way a door looks, and comes out the way it looks
  c.lay({x:q.x,y:q.y,z:first?x.z:high?Math.max(K.high,x.z+K.high*.6):x.z>40?x.z:0,a:first?a+Math.PI:a});if(x.v<30)c.act('pixie',x.z>8?'GlidePoint':'Point');relaxSay(first?touchMode?'The first door. Tap again for the other one':'The first door. C again opens the other one':high?'A door high in the sky. Walk through the first one':'The two doors belong together now')}
function exBerserk(){const x=exHero(),c=EX.cast;if(!x||x.zerk)return;if(c.busy(x.k)){x.n=EX_K.taps-1;return}x.zerk=true;x.land=false;c.act(x.k,'ToBerserk',true);relaxSay(touchMode?'Berserk. Tap Calm to calm down':'Berserk. P to calm down');exFans(1.5)}
/* P: normal again. False when there is nothing to calm */
function exCalm(){const x=exHero(),c=EX.cast;if(!x||!x.zerk)return false;if(c.busy(x.k))return true;x.zerk=false;if(x.v<60)c.act(x.k,'FromBerserk',true);else c.form(x.k,'normal',.8);relaxSay('Calm again');return true}
/* a click, a right click, Q */
function exHit(b){const x=exHero(),c=EX.cast;if(!x||c.busy(x.k)||c.doing(x.k)&&!c.move(x.k).loop)return;
  if(x.k==='falcon')c.act('falcon',b?x.zerk?'MaxStorm':'FlySpin':'WindPunch',true);
  else if(b)c.act('pixie',x.zerk?'ShatteredDimension':'ShatteredReflection',true);else if(x.zerk)exBlade();else c.act('pixie',['KnifeSpin','HeelKick','BrokenMirror'][x.hits++%3],true)}
/* her blade needs room for the clay dummy: she turns to where there is some */
function exBlade(){const x=exHero(),p=G.p,d=4.4*exScale();for(let i=0;i<13;i++){const a=x.a+(i%2?1:-1)*Math.ceil(i/2)*.5,X=p.x+Math.cos(a)*d,Y=p.y+Math.sin(a)*d;if(X>150&&Y>150&&X<MW*T-150&&Y<MH*T-150&&(x.z>120||!blocked(X,Y,14))){x.a=a;break}}requestAnimationFrame(()=>{if(exHero()===x)EX.cast.blade()})}
function exCheer(){const x=exHero(),c=EX.cast;if(!x||c.busy(x.k))return;c.act(x.k,x.k==='falcon'?'Cheer':'Laugh');exFans(.8)}
/* C1 and C2 on their bench: they wave and cheer when the hero is near, and she calls something */
function exFans(at=.3){const x=exHero();if(x&&Math.hypot(G.p.x-x.c1.x,G.p.y-x.c1.y)>EX_K.see)return;const t=G.relax.t;if(t-EX.cheer<4)return;EX.cheer=t;const k=['wave','cheer','laugh'][Math.floor(t)%3];rxGest('boy',k,at,true);rxGest('girl',k==='cheer'?'wave':k,at+.35,true);setTimeout(()=>{if(G&&G.relax){RXV.last=-9;exAs(rxBellAnswer)}},at*1000)}
function exMoved(k,n){const v=EX_K.shake[n],x=exOf();if(!v||!x)return;const l=exLoud();if(l>.05)quake(v*l*(EX_N[x.k]&&x.k!==k?.3:1));if(EX_N[x.k]&&x.k===k&&v>=5)exFans(.4)}
/* ---- the rules, in the game's steps. True while a hero is played: then C1 and C2 are done here too ---- */
function exRules(dt,inp){const x=exHero();if(!x)return false;const c=EX.cast,p=G.p,I=inp||exInput(),K=EX_K[x.k];exAs(()=>{relaxPlayer(x.c1,dt,{x:0,y:0});relaxMate(dt)});
  p.moving=p.sprint=false;p.inv=p.swing=p.atkT=p.dashT=0;const push=Math.min(1,Math.hypot(I.x,I.y)),on=push>.12;x.on=on;x.wish=on?Math.atan2(I.y,I.x):x.a;x.fast=I.fast;
  if(x.self)return true;const own=c&&c.doing(x.k),still=own&&!c.move(x.k).loop;if(on&&!still)x.a=wrapA(x.a+clamp(wrapA(x.wish-x.a)*8,-1,1)*Math.min(Math.abs(wrapA(x.wish-x.a)),K.turn*(x.air&&x.v>420?.62:1)*dt));
  if(x.k==='falcon')exFalcon(x,p,dt,I,on,still,K);else exPixie(x,p,dt,I,on,still,K,c);
  const s=x.v*dt*(x.push??1);if(s>.001){let X=Math.cos(x.a)*s,Y=Math.sin(x.a)*s;if(x.z>30){/* the end of the land slows what goes outward, so he follows it round */const g=EX_K.edgeAir,f=d=>clamp((d-g*.5)/g,0,1);if(X<0)X*=f(p.x);else X*=f(MW*T-p.x);if(Y<0)Y*=f(p.y);else Y*=f(MH*T-p.y)}if(x.z>30){p.x+=X;p.y+=Y}else{const X0=p.x,Y0=p.y;walkStep(Object.assign(p,{fz:0}),X,Y,dt);/* a wall takes the speed away */if(Math.hypot(p.x-X0,p.y-Y0)<s*.4)x.v*=Math.exp(-dt*9)}}
  const e=EX_K.edge;p.x=clamp(p.x,e,MW*T-e);p.y=clamp(p.y,e,MH*T-e);
  p.fz=x.z;p.face=p.moveA=x.a;p.walk=0;return true}
/* over trees and walls nobody comes lower than their tops */
const exFloor=(x,p)=>x.z>2&&(blocked(p.x,p.y,14)||x.v>60&&blocked(p.x+Math.cos(x.a)*x.v*.3,p.y+Math.sin(x.a)*x.v*.3,12))?EX_K.floor:0;
function exFalcon(x,p,dt,I,on,still,K){if(x.landAt&&performance.now()/1000>x.landAt){x.landAt=0;if(x.air){x.land=!blocked(p.x,p.y,14);if(!x.land)relaxSay('No room to land here')}}let want;x.turbo=false;x.glide=false;
  if(!x.air){want=on&&!still?(I.fast?K.fast:K.run)*(wetAt(p.x,p.y)?.6:1):0;if(I.up&&!x.upWas&&!still){EX.cast.stop('falcon');x.air=true;x.land=false}x.upWas=!!I.up;x.v+=(want-x.v)*(1-Math.exp(-dt*(on?5:9)));if(!x.lift){x.z=0;x.vz=0}return}
  x.upWas=!!I.up;const back=on&&Math.abs(wrapA(x.wish-x.a))>2.4,zoom=on&&I.fast;x.turbo=zoom&&x.zerk;want=still||x.land?0:x.turbo?K.turbo:zoom?K.flyFast:on?K.fly*(back?.5:1):x.v>90?K.glide:0;x.glide=!on&&!x.land&&x.v>90;
  // let go and he glides on, sinking a little and slowing down until he hangs in the air
  if(x.glide){x.hold+=dt;want=K.glide*Math.max(0,1-x.hold/9)}else x.hold=0;x.v+=(want-x.v)*(1-Math.exp(-dt*(want>x.v?K.acc:x.land?2.2:1.1)));if(x.v<4)x.v=0;
  if(x.lift)return;const fl=exFloor(x,p);let vz=x.land?-K.down*.7:I.up?K.up*(x.turbo?2:zoom?1.5:1):x.climb&&!I.down?K.up*.8:I.down?-K.down:x.glide?-K.sink:0;if(x.z<fl)vz=Math.max(vz,(fl-x.z)*5);else if(vz<0)vz=Math.max(vz,-(x.z-fl)*2.6-(fl?0:14));
  if(x.z>K.first||I.up||I.down||x.land)x.climb=false;x.vz+=(vz-x.vz)*(1-Math.exp(-dt*(x.z<fl?14:4.5)));x.z=clamp(x.z+x.vz*dt,0,EX_K.ceil);if(x.z>=EX_K.ceil&&x.vz>0)x.vz=0;if(x.land&&fl){x.land=false;relaxSay('No room to land here')}
  // low enough: his own landing takes him down
  if((x.land||I.down)&&!fl&&x.z<=K.low&&!(x.v>140)){x.air=false;x.land=false}}
function exPixie(x,p,dt,I,on,still,K,c){const air=x.z>8;x.ultra=!air&&x.zerk&&on&&I.fast;let want;x.auto+=dt;
  if(!air){want=on&&!still?(x.ultra?K.ultra:x.zerk?K.zrun:I.fast?K.fast:K.run)*(wetAt(p.x,p.y)?.6:1):0;x.v+=(want-x.v)*(1-Math.exp(-dt*(on?K.acc:8)));if(I.up&&!x.upWas&&!still&&!x.lift)c.act('pixie','Jump',true);x.upWas=!!I.up;if(!x.lift){x.z=0;x.vz=0}
    // in her ultra run a door opens before her again and again, and she comes out farther on
    x.ut=x.ultra&&x.v>K.ultra*.8?x.ut+dt:0;if(x.ut>K.utime&&!c.busy('pixie')){x.ut=0;const s=freeSpot(clamp(p.x+Math.cos(x.a)*K.uahead,T*3,MW*T-T*3),clamp(p.y+Math.sin(x.a)*K.uahead,T*3,MH*T-T*3),14);if(Math.abs(wrapA(Math.atan2(s.y-p.y,s.x-p.x)-x.a))<.7)c.door({x:s.x,y:s.y,z:0,a:x.a})}return}
  x.upWas=!!I.up;want=still?0:on?K.glide*(I.fast?1.5:1):K.drift;x.v+=(want-x.v)*(1-Math.exp(-dt*1.8));if(x.lift)return;const fl=exFloor(x,p);let vz=I.down?-K.down:-K.sink*(on?.7:1);if(x.z<fl)vz=(fl-x.z)*5;else vz=Math.max(vz,-(x.z-fl)*2.4-(fl?0:16));
  x.vz+=(vz-x.vz)*(1-Math.exp(-dt*(x.z<fl?14:3)));x.z=clamp(x.z+x.vz*dt,0,EX_K.ceil);
  // gliding on, a door opens by itself in front of her and lets her out higher up: so she keeps flying
  if(on&&!I.down&&x.auto>K.auto&&!c.busy('pixie')&&x.z<EX_K.ceil-60&&x.z>K.low+30){x.auto=0;c.door({x:clamp(p.x+Math.cos(x.a)*K.ahead,90,MW*T-90),y:clamp(p.y+Math.sin(x.a)*K.ahead,90,MH*T-90),z:Math.min(EX_K.ceil-20,x.z+K.rise),a:x.a})}}
/* ---- once a frame: the bodies, the storm round a berserk, the doors ---- */
function exTick(dt){const x=exOf(),c=EX.cast,t=performance.now()/1000,H=exHero();EX.z+=((H&&H.zerk?1:0)-EX.z)*Math.min(1,dt*1.8);exBar();exWind(H,dt);if(!c)return;
  if(!x){if(c.root.parent)exOff();return}
  const vx=vxOn(),k=exScale(),K=k/RX_MODEL.s;c.size(k);if(vx&&FX3.layer&&FX3.layer.cast){if(EX.layer!==FX3.layer||!c.root.parent){EX.layer=FX3.layer;FX3.layer.cast(c.root)}}else if(c.root.parent){c.root.removeFromParent();EX.layer=null}
  if(!(dt>0))return;const cs=[];for(const g of x.go||[])if(!g.done){exLeaving(g,dt,c);if(g.done)c.show(g.k,false);else cs.push({k:g.k,x:g.x,y:g.y,z:g.z,a:g.a,v:g.v*K,air:!!g.air||g.z>8,turbo:false,glide:false})}
  if(x.go)x.go=x.go.filter(g=>!g.done);if(x.k==='leave'&&!x.go.length){G.relax.ex=null;exOff();return}
  if(x.k==='duo'&&!c.scening){x.rest-=dt;if(x.rest<=0){x.i=(x.i+1)%EX_DUO.length;c.scene(EX_DUO[x.i]);x.rest=x.i===EX_DUO.length-1?EX_K.again:EX_K.rest}}
  if(H){const p=G.p;EX_K.falcon.low=1.35*k;EX_K.pixie.low=1*k;const d=!c.busy(H.k)&&H.k==='pixie'&&H.v>12?c.enter(Math.cos(H.a),Math.sin(H.a),H.v*K):null;if(d)H.auto=0;
    cs.push({k:H.k,x:p.x,y:p.y,z:H.z,a:H.a,v:H.v*K,air:H.k==='falcon'?H.air:H.z>8&&!(H.vz<0&&H.z<EX_K.pixie.low),turbo:H.turbo,glide:H.glide,ultra:H.ultra,cancel:H.on,steer:true})}
  const out=EX.out=c.frame(dt,cs)||{};
  for(const g of x.go||[]){const o=out[g.k];if(o&&(o.self||o.lift)){g.z=o.z;if(o.self){g.x=o.x;g.y=o.y;g.a=o.a}}}
  if(H){const o=out[H.k],p=G.p;H.self=!!(o&&o.self);H.lift=!!(o&&o.lift);H.push=o&&o.push!==undefined?o.push:1;if(H.self){p.x=clamp(o.x,30,MW*T-30);p.y=clamp(o.y,30,MH*T-30);H.z=o.z;H.a=o.a;H.vz=0;H.air=o.z>8}else if(H.lift){H.z=o.z;H.vz=0}p.fz=H.z;p.face=H.a;
    const n=c.doing(H.k);if(n&&EX_K.hold[n]&&(H.hs=(H.hs||0)-dt)<=0){H.hs=.22;quake(1.6)}if(H.turbo&&(H.hs=(H.hs||0)-dt)<=0){H.hs=.3;quake(.9)}
    if(H.v>500&&H.z<330)exFans(0);if(!muted&&CLAY.snd&&!n&&H.v<20)CLAY.snd.bed(null)}
  c.whirl(!!(H&&H.zerk),G.p.x,G.p.y,t,dt,reduced||camCalm(),H?H.z:0)}
/* how much faster than somebody on foot: the camera hurries as much, and glides after her through a door */
const exPace=()=>{const x=exHero();return x?x.self?3:Math.max(1,x.v/270):1};
function exOff(){const c=EX.cast;if(!c)return;c.lead=null;c.show('falcon',false);c.show('pixie',false);c.unlayAll();c.whirl(false,0,0,0,1);c.root.removeFromParent();EX.layer=null;if(CLAY.snd)CLAY.snd.bed(null)}
/* a new game of Relax, or out of it */
function exReset(){if(EX.win)exClose();if(EX.cast){if(EX.cast.scening||EX.cast.who('falcon').stage)EX.cast.endScenes();exOff()}EX.z=0;EX.bar='';const e=$('exbar');if(e)e.innerHTML='';if(G&&G.relax)G.relax.ex=null}
/* ---- the wind of a berserk and of speed: noise through a filter, on Relax mode's own sounds ---- */
function exWind(H,dt){const v=H&&G.mode==='play'&&!muted?clamp(EX.z*.5+clamp((H.v-260)/900,0,1)*(H.z>10?.7:.35),0,1):0;if(!ac||!RXS.bus){EX.wind=null;return}if(!EX.wind&&v<.01)return;const t=ac.currentTime;
  if(!EX.wind||EX.wind.bus!==RXS.bus){const s=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain();s.buffer=rxNoise();s.loop=true;f.type='bandpass';f.Q.value=.7;g.gain.value=0;s.connect(f).connect(g).connect(RXS.bus);s.start();EX.wind={s,f,g,bus:RXS.bus}}
  EX.wind.g.gain.setTargetAtTime(v*.5,t,.2);EX.wind.f.frequency.setTargetAtTime(280+v*900+Math.sin(t*.9)*120,t,.3);if(!H&&v<.01){const w=EX.wind;EX.wind=null;try{w.s.stop(t+.8)}catch(e){}}}
/* ---- on the screen: the dark edge and the rushing air of a berserk, the words, the buttons ---- */
function exHud(dt){const z=EX.z;if(z<.01||G.mode==='title')return;const t=performance.now()/1000,g=ctx.createRadialGradient(W/2,H/2,Math.min(W,H)*.34,W/2,H/2,Math.hypot(W,H)*.56),gold=exHero()&&exHero().k==='falcon',beat=reduced?0:.05*Math.sin(t*3);ctx.save();g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(.62,gold?'rgba(60,34,0,'+(.22*z).toFixed(3)+')':'rgba(50,0,34,'+(.24*z).toFixed(3)+')');g.addColorStop(1,'rgba(4,2,8,'+((.74+beat)*z).toFixed(3)+')');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
  if(!reduced&&!camCalm()){ctx.lineCap='round';for(let i=0;i<26;i++){const s=(i*7919%997)/997,u=(t*(1.1+s*.9)+s*9)%1,y=((i*104729%1009)/1009)*H,e=Math.abs(y/H-.5)*2,x=W*1.15-u*W*1.45,l=70+s*150;ctx.globalAlpha=z*(.07+.2*e)*Math.sin(Math.PI*u);ctx.strokeStyle='#eef3fb';ctx.lineWidth=1+s*1.4;ctx.beginPath();ctx.moveTo(x,y);ctx.quadraticCurveTo(x+l*.5,y-9*Math.sin(t*2+i),x+l,y+3);ctx.stroke()}}ctx.restore()}
/* the hint at the bottom; null: Relax mode's own */
function exHint(){const x=exOf();if(exWinOn())return'';if(!x){return exCan()&&G.relax.t-(RXU.sitAt||0)<14?touchMode?'':'X for explore mode · E to get up':null}if(!EX_N[x.k])return x.k==='duo'&&exCan()?touchMode?'':'X to choose · Z to ask them to leave':null;const p=G.p;if(touchMode)return'';if(Math.hypot(p.x-x.c1.x,p.y-x.c1.y)<EX_K.near)return'E for C1 and C2 again';if(G.relax.t-EX.hint>26)return'';
  return x.k==='falcon'?x.air?'W to fly · Shift to go faster · Space up, X down · C to land':'C to fly · Shift to run fast · Click to punch · C 10 times for berserk':x.z>8?'W to glide on, doors open by themselves · X to come down':'C opens a door, C again the other one, with Space high in the sky · C 10 times for berserk'}
/* buttons on the picture, for a finger or a free mouse */
function exBar(){const e=$('exbar');if(!e)return;const x=exOf(),L=[];if(G.mode==='play'&&!exWinOn()&&!RXV.open&&!relaxCine()){if(exCan())L.push(['open',x?'Choose again':'Explore mode','X']);if(x&&x.k==='duo'&&!G.relax.bike.rider&&Math.hypot(G.p.x-x.at.x,G.p.y-x.at.y)<EX_K.see)L.push(['ask','Ask them to leave','Z']);
    if(EX_N[x&&x.k]){if(Math.hypot(G.p.x-x.c1.x,G.p.y-x.c1.y)<EX_K.near)L.push(['back','Back to C1 and C2','E']);if(x.zerk)L.push(['calm','Calm down','P'])}}
  const s=JSON.stringify(L);if(s===EX.bar)return;EX.bar=s;e.hidden=!L.length;e.innerHTML=L.map(([k,n,q])=>'<button type="button" class="ghost" data-xb="'+k+'">'+n+(touchMode?'':' <kbd>'+q+'</kbd>')+'</button>').join('');e.querySelectorAll('button').forEach(b=>b.onclick=()=>{b.blur();({open:exOpen,ask:exAsk,back:exBack,calm:exCalm})[b.dataset.xb]()})}
/* keys in play. True: it was ours */
function exKey(ev){const c=ev.code,x=exOf(),r=ev.repeat;if(!exHero()){if(c==='KeyX'&&(exCan()||x&&x.k==='duo')){if(!r){if(exCan())exOpen();else relaxSay('Go closer to them')}return true}if(c==='KeyZ'&&x&&x.k==='duo'){if(!r)exAsk();return true}return false}
  if(c==='KeyF'||c==='KeyG'||c==='KeyM'||c==='KeyT'||c==='BracketLeft'||c==='BracketRight')return false;if(c==='Space'||c==='Tab')ev.preventDefault();if(r)return true;
  if(c==='KeyC')exC(ev.timeStamp||undefined);else if(c==='KeyE')exBack();else if(c==='KeyQ')exCheer();else if(c==='KeyR')exHit(1);else if(c==='KeyV')relaxSetView(RXC.k==='far'?'normal':'far');else if(c==='KeyB')exHit(0);return true}
/* the touch buttons mean other things while a hero is played */
function exPadDown(k){if(!exHero())return false;if(k==='ride')exC();else if(k==='bell')exHit(0);else if(k==='wave')exHit(1);else if(k==='view')relaxSetView(RXC.k==='far'?'normal':'far');else return false;return true}
function exPad(q){const x=exHero();$('rxpad').classList.toggle('hero',!!x);if(!x)return false;const f=x.k==='falcon';q('go','Fast');q('two',f?'Up':'Jump');q('ride',f?x.air?'Land':'Fly':'Door',{ready:true});q('bell',f?'Punch':x.zerk?'Blade':'Attack');q('wave',f?x.zerk?'Storm':'Spin':x.zerk?'Shatter':'Mirror');return true}
/* the panel (G): every button of the clay screen that fits here */
function exMoves(){const x=exHero();if(!x||!CLAY.data)return null;const C=CLAY.data.buttons.casts.find(c=>c.id===x.k);return{name:EX_N[x.k],list:C.groups.map(g=>[g.title,g.buttons.map(b=>[b.id,b.label])]),pick:id=>exDo(C.groups.flatMap(g=>g.buttons).find(b=>b.id===id))}}
function exDo(b){const x=exHero(),c=EX.cast,o=b&&b.does;if(!x||!o||c.busy(x.k))return;const k=x.k,p=G.p;if(o.trail){c.trail(o.trail);return}if(o.form){if(o.form==='berserk')exBerserk();else exCalm();return}if(o.blade){x.zerk=true;exBlade();return}
  if(o.door){const s=o.door==='ground'?freeSpot(p.x+Math.cos(x.a)*330,p.y+Math.sin(x.a)*330,12):{x:p.x+Math.cos(x.a)*330,y:p.y+Math.sin(x.a)*330};c.stop(k);c.door({x:s.x,y:s.y,z:{ground:0,low:70,sky:EX_K.pixie.high}[o.door]+(x.z>8?x.z:0),a:x.a});return}
  const n=o.clip;if(n==='ToBerserk'){exBerserk();return}if(n==='FromBerserk'){exCalm();return}if(k==='falcon'&&/^(TakeOff|Hover|FlyStart|Fly|Glide|FlyStop|Boost|FlyFast|FlySpin|TurboStart|FlyTurbo)$/.test(n)&&!x.air){if(n==='TakeOff'){exC();return}if(x.z<4)x.z=60;x.air=true}
  if(n==='Land'&&k==='falcon'){if(x.air)x.land=true;else c.act(k,n,true);return}const m=c.hero(k).moves[n];if(m&&m.only&&!x.zerk)x.zerk=true;if(k==='pixie'&&/^Glide(Point)?$/.test(n)&&x.z<9)x.z=90;c.act(k,n,!m.loop)}
/* ---- the flat views: painted where they stand, like C1 and C2 ---- */
function exViews(out){const x=exOf(),c=EX.cast;if(!x||!c||!c.ready||vxOn())return;if(x.k==='duo')out.push({relax:'cast',w:'duo',x:x.at.x,y:x.at.y+40,fz:0,az:0,bw:9.4,bh:7.6});else{const H=exHero();if(H)out.push({relax:'cast',w:H.k,x:G.p.x,y:G.p.y,z:H.z,fz:0,az:0,bw:EX.z>.02?13:4.4,bh:EX.z>.02?11:4.2});for(const g of x.go||[])out.push({relax:'cast',w:g.k,x:g.x,y:g.y,z:g.z,fz:0,az:0,bw:4.4,bh:4});
    c.doors().forEach((d,i)=>{if(!H||Math.hypot(d.x-G.p.x,d.y-d.z-G.p.y+H.z)>105)out.push({relax:'cast',w:'door'+i,x:d.x,y:d.y,z:d.z,d:d.d,fz:0,az:0,bw:2.6,bh:3.4})})}}
function exPaint(o){const P=relaxPainter(),c=EX.cast,S=RX_MODEL.s;if(!P||!P.paint)return;const vw=o.bw*S,vh=o.bh*S,cx=o.x,cy=o.y-(o.z||0)-(o.w==='duo'?1.7:.85)*S,l=cx-vw/2,t=cy-vh/2;if(!o.d){ctx.save();ctx.globalAlpha=clamp(1-(o.z||0)/600,.25,1);if(o.w!=='duo')shadow(o.x,o.y,11);ctx.restore()}
  const hide=[];if(o.w!=='duo')for(const k of ['falcon','pixie']){const r=c.hero(k).root;if(k!==o.w&&r.visible){r.visible=false;hide.push(r)}}if(o.d)for(const d of c.doors())if(d.d!==o.d){d.d.o.visible=false;hide.push(d.d.o)}
  let cv;try{cv=P.paint(c.root,cx,cy,vw,vh,RX_MODEL.px,rxLift())}finally{for(const r of hide)r.visible=true}
  if(W3.d3){const id='cast:'+o.w+':'+o.bw;let q=RXM.cards[id];if(!q)q=RXM.cards[id]=document.createElement('canvas');if(q.width!==cv.width||q.height!==cv.height){q.width=cv.width;q.height=cv.height}const g=q.getContext('2d');g.clearRect(0,0,q.width,q.height);g.drawImage(cv,0,0);W3.cards.push({canvas:q,q:[l,t,l+vw,t,l+vw,t+vh,l,t+vh],footY:o.y,dynamic:true,body:true});return}
  ctx.save();ctx.imageSmoothingEnabled=false;ctx.drawImage(cv,0,0,cv.width,cv.height,l,t,vw,vh);ctx.restore()}
