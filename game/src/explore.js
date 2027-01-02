/* ---------- Explore mode in Relax (owner 2027-01-01) ----------
   C1 and C2 sit on a bench: X (or the button) opens a window with clay Falcon EX and Pixie, showing what they can do. Choose one and you play that one, while C1 and C2 stay where they are,
   wave and cheer; choose nobody and the two play their six scenes together, one after another, round and round, while C1 walks where he likes. Near C1 and C2, E gives them back and the
   hero goes away; C1 can ask the two to leave (Z), and they say goodbye first. Nothing here has health, fights or saves.
   How it works: while a hero is played, G.p is the hero's place and R.ex.c1 is C1's; exAs lends G.p to C1 for everything that is about him. The rules below (exRules) say where the hero
   is and how fast; three/clay-cast.js shows him, and tells where he is while a move of his own lifts him or a door takes her (exTick). All lengths in units, 54 a metre. ---- */
const EX_K={near:170,see:520,/* quick taps of C: seconds between two, and how many make a berserk */gap:.5,taps:10,ceil:1200,floor:78,/* the bodies against the owner's models: near C1's own height (owner 2027-01-01) */size:.78,/* from this high a landing is a hero's; softer below */hero:260,/* portal door mode: the picture slows to this for so many seconds when it begins */slow:.16,slowFor:1.1,edge:48,edgeAir:230,
  /* run, fast: on foot they go as fast as C1 and with his weight (relaxPace); until 2027-01-02 they were up to twice as fast and steered in curves like the bike, and seemed to float */falcon:{run:122,fast:190,fly:300,/* Shift: one red boost that grows in four steps for as long as it is held, and the ultra boost of a berserk */boost:[620,740,860,980],every:1.25,turbo:1350,glide:240,up:230,down:250,sink:26,/* how high a take-off goes by itself */first:300,turn:3.4,acc:1.7},
  pixie:{run:118,fast:180,zrun:215,ultra:660,glide:225,drift:120,sink:46,down:150,turn:4.2,acc:3.1,/* her doors: nearest, farthest, how high over her the highest stands, and how near she has to come to the one she goes in by (metres) */near:95,far:900,top:620,high:330,reach:1.7,/* how far up and down the view turns (radians): the top and the nearest */lookUp:.5,lookDown:.7,/* seconds on her way until the door comes to her */walk:7},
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
const exScale=()=>EX_K.size*RX_MODEL.s*(vxOn()?vxBodyK():1);
/* ---- playing one ---- */
function exPlay(k,c,from){const R=G.relax,p=G.p,c1=Object.assign({},p),s=from?from[k]:exRoom(p,150,p.face||0),x=R.ex={k,c1,go:[],z:0,vz:0,v:0,a:from?s.a:(p.face||0),air:false,zerk:false,n:0,at:-9,auto:0,hold:0,ut:0,top:0,bt:0,bs:-1,jam:0,sl:1,el:0,want:'',self:false,upWas:false,hits:0};
  if(from){const o=k==='falcon'?'pixie':'falcon';x.go.push(exGoes(o,from[o],{x:p.x,y:p.y}))}
  c.size(exScale());c.dropDoors();if(!x.go.some(g=>g.k==='falcon'))c.show('falcon',false);if(!x.go.some(g=>g.k==='pixie'))c.show('pixie',false);Object.assign(p,{x:s.x,y:s.y,sit:0,fz:0,lz:0,lv:0,jcT:0,bike:false,moving:false,sprint:false,face:x.a,moveA:x.a,rvx:0,rvy:0});
  for(const g of x.go)c.show(g.k,true,g);c.show(k,true,{x:p.x,y:p.y,z:0,a:x.a,move:k==='falcon'?'HeroLanding':'Idle'});if(k==='pixie')c.act(k,'Bow');c.lead=k;c.form(k,'normal',0);if(RXC.k==='pov'||RXC.k==='cine')relaxSetView('normal',true);G.cam={x:p.x,y:p.y};EX.hint=G.relax.t;exFans(1.2);
  relaxSay('You are '+EX_N[k])}
/* C1 and C2 again: the hero says goodbye */
function exBack(){const x=exHero(),c=EX.cast;if(!x||!c||EX.film)return;const p=G.p,R=G.relax;if(Math.hypot(p.x-x.c1.x,p.y-x.c1.y)>EX_K.near*1.6){relaxSay('Go closer to C1 and C2');return}if(c.busy(x.k))return;
  const g=exGoes(x.k,{x:p.x,y:p.y,z:x.z,a:x.a},x.c1);for(const q of Object.keys(p))if(!(q in x.c1))delete p[q];Object.assign(p,x.c1);R.ex={k:'leave',go:[...x.go,g]};c.stop(x.k);c.dropDoors();c.form(x.k,'normal',.8);c.show(x.k,true,Object.assign({},g));c.lead=null;if(CLAY.snd)CLAY.snd.bed(null);rxPanel(false);G.cam={x:p.x,y:p.y};relaxSay('C1 and C2 again');exFans(.6)}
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
function exInput(){const t=relaxPadIn(),v=cineVec()||moveVec();return{x:v.x,y:v.y,up:keys.has('Space')||t.up||EX.sp&&!(EX.sp=false)/* a tap shorter than a picture */,down:keys.has('KeyX')||keys.has('ControlLeft')||[...RXP.on.values()].includes('sink'),fast:keys.has('ShiftLeft')||keys.has('ShiftRight')||t.down}}
function exC(at=performance.now()){const x=exHero(),c=EX.cast;if(!x||!c||EX.film||x.want)return;const now=at/1000;/* when it was pressed, so a slow picture loses no tap */x.n=now-x.at<EX_K.gap?x.n+1:1;x.at=now;
  if(x.n>1)x.goAt=0;if(x.n===EX_K.taps){exBerserk();return}
  if(x.k==='falcon'){if(x.n===1&&!x.air)x.goAt=performance.now()/1000+.32;/* not at once: it may be the first of ten taps */return}
  // one tap turns portal door mode on or off; a second quick one is on the way to ten, so the mode is off again
  if(x.n===1){if(x.aim)exAimOff('Portal doors off');else exAimOn(x)}else if(x.n===2)exAimOff()}
/* ---- Pixie's portal door mode (owner 2027-01-02): C and for a moment the time runs slowly. A pale door stands where the cursor points: the first click sets the door she comes out of,
   the second the one she goes in by. Then she goes there (or the player steers her), through, and the mode goes on with the next two. C again ends it. She cannot attack meanwhile.
   x.aim: at (since when), up (the keys' part of the height, in the views from above), to (the pale door), out and in (the two that stand), gt (how long she has been on her way).
   No door opens by itself any more: until 2027-01-02 one did every 2.3 seconds of gliding, every 1.7 of her ultra run and where she was stuck, and C was not heard during each ---- */
const exNow=()=>performance.now()/1000,exIn=(v,m,b)=>clamp(v,b,m-b),exX=v=>exIn(v,MW*T,T*4),exY=v=>exIn(v,MH*T,T*4);
/* how steeply he looks up (+) or down (-), from the cursor in third person; the other views look level */
const exLook=()=>tpWant()&&TP.k>.5?clamp(TP_K.pitch-TP.el,-.8,.6):0;
/* where the cursor is from the hero, as a heading and a distance in pixels; null: he is steered by the stick alone */
function exCursor(){if(tpWant())return{a:TP.yaw||0,d:999};if(touchMode||mouse.sx===undefined)return null;const r=canvas.getBoundingClientRect(),p=G.p,P=vxOn()?vxScreen(p.x,p.y,p.fz||0):{x:(p.x-G.cam.x)*zoom+W/2,y:(p.y-(p.fz||0)-G.cam.y)*zoom+H/2},dx=mouse.sx-r.left-P.x,dy=mouse.sy-r.top-P.y;return{a:Math.atan2(dy,dx),d:Math.hypot(dx,dy)}}
function exSpot(x,y,z,a){x=exX(x);y=exY(y);if(z<20){const s=freeSpot(x,y,16);x=s.x;y=s.y;z=0}return{x,y,z,a}}
/* the place in the land that lies under the cursor at this height, in the views from above; null: no cursor */
function exUnder(z){if(mouse.sx===undefined)return null;const r=canvas.getBoundingClientRect(),X=mouse.sx-r.left,Y=mouse.sy-r.top,p=G.p;if(!vxOn())return{x:(X-W/2)/zoom+G.cam.x,y:(Y-H/2)/zoom+G.cam.y+z};
  let x=p.x,y=p.y;for(let i=0;i<6;i++){const s=vxScreen(x,y,z),u=vxScreen(x+20,y,z),v=vxScreen(x,y+20,z),a=(u.x-s.x)/20,b=(v.x-s.x)/20,c=(u.y-s.y)/20,e=(v.y-s.y)/20,D=a*e-b*c,dx=X-s.x,dy=Y-s.y;if(Math.abs(D)<1e-4||!isFinite(D))break;x+=clamp((dx*e-dy*b)/D,-500,500);y+=clamp((dy*a-dx*c)/D,-500,500)}return isFinite(x+y)?{x,y}:null}
const exHigh=x=>x.z>8&&!x.lift&&!x.dn;
/* the place of a door for a look t, from 1 (as high as the view turns) over 0 (straight ahead) to -1 (down at her own feet): straight is farthest, down is nearest, up is over her.
   level: no door up there, for the one she walks into. Returns how far and how much higher */
function exArc(t,K,level){if(t>0&&!level){const a=t*Math.PI/2;return{d:K.near+(K.far-K.near)*Math.cos(a),h:K.top*Math.sin(a)}}return{d:K.near+(K.far-K.near)*Math.pow(1-Math.min(1,Math.max(0,-t)),1.7),h:0}}
function exAimAt(x){const p=G.p,K=EX_K.pixie,air=exHigh(x),level=!!(x.aim&&x.aim.out)&&!air;let a=x.a,d=K.far*.45,h=x.aim?x.aim.up:0;
  if(tpWant()){const e=exLook(),q=exArc(e>.05?Math.min(1,(e-.05)/(K.lookUp-.05)):e<0?Math.max(-1,e/K.lookDown):0,K,level);a=TP.yaw||0;d=q.d;h=q.h}
  else if(!touchMode){const q=exUnder((air?x.z:0)+(level?0:h));if(q&&Math.hypot(q.x-p.x,q.y-p.y)>8){a=Math.atan2(q.y-p.y,q.x-p.x);d=clamp(Math.hypot(q.x-p.x,q.y-p.y),K.near,K.far)}}
  let z=level?0:clamp((air?x.z:0)+h,0,EX_K.ceil-40);const X=exX(p.x+Math.cos(a)*d),Y=exY(p.y+Math.sin(a)*d);if(z<60)z=0;else if(blocked(X,Y,16))z=Math.max(z,EX_K.floor+14);return exSpot(X,Y,z,a)}
const exNear=x=>{const p=G.p,d=1.15*exScale();return{x:p.x+Math.cos(x.a)*d,y:p.y+Math.sin(x.a)*d,z:x.z>8?x.z:0,a:x.a}};
function exAimOn(x){x.aim={at:exNow(),up:0,to:null,out:null,in:null,gt:0};EX.cast.lite(true);relaxSay('Portal doors: place the exit')}
function exAimOff(say){const x=exHero();if(!x||!x.aim)return;x.aim=null;EX.cast.apart(()=>EX.cast.dropDoors(),true);if(say)relaxSay(say)}
/* a click: first the way out, then the way in */
function exPlace(){const x=exHero(),a=x&&x.aim;if(!a||a.in||x.self)return;const q=exAimAt(x);a.gt=0;if(a.out)a.in=q;else{a.out=q;relaxSay('Now place the entrance')}}
/* where the door is that she goes to by herself; null: nowhere, or the player steers */
const exGoal=(x,push)=>x.aim&&x.aim.in&&!x.self&&!x.want&&!(push>.12)?x.aim.in:null;
/* both doors at once and she is on her way: for the buttons of the panel (G) */
function exPass(x,to){const c=EX.cast;c.doorsAt(exNear(x),to);if(!c.pass(Math.max(x.v,120)))return false;x.self=true;x.sf=exNow();return true}
/* ---- berserk and calm, on the ground only (owner 2027-01-01): in the air he comes down first ---- */
function exBerserk(){const x=exHero();if(!x||x.zerk||x.want)return;exAimOff();x.want='zerk';x.wt=0;if(x.air||x.z>8)relaxSay('Down to the ground first')}
/* P: normal again. False when there is nothing to calm */
function exCalm(){const x=exHero();if(!x)return false;if(EX.film||x.want)return true;if(!x.zerk)return false;exAimOff();x.want='calm';x.wt=0;if(x.air||x.z>8)relaxSay('Down to the ground first');return true}
function exChange(x,c){if(x.want==='land'){x.want='';return}const z=x.want==='zerk';x.want='';x.v=0;x.zerk=z;x.still=0;if(!z){c.act(x.k,'FromBerserk',true);relaxSay('Calm again');return}
  c.act(x.k,'ToBerserk',true);const F=G.relax.exFilm||(G.relax.exFilm={});if(!F[x.k]&&exFilmOn(x.k)){F[x.k]=true;c.rate(x.k,x.k==='falcon'?1.12:.53)}relaxSay(touchMode?'Berserk. Tap Calm down to be normal again':'Berserk. P to calm down');exFans(1.5)}
/* ---- the film of a first berserk: three close pictures that rush past, a storm behind them, thunder at each ---- */
const EX_FILM={d:5,cuts:[0,1.55,3.1],
  /* from and to: the eye and what it looks at, metres to the left, up and ahead; fov; way: where the storm rushes */
  shots:[{on:'head',e:[[-1.5,-.3,1.7],[.55,-.28,1.95]],l:[[-.8,.22,0],[0,.24,0]],fov:34,way:-1},{on:'chest',e:[[1.9,-.35,1.5],[-.7,-.3,2.1]],l:[[1,.1,0],[0,.16,0]],fov:40,way:1},{e:[[-2.6,.35,2.6],[.55,.42,3.5]],l:[[-1.5,1.05,0],[0,1.05,0]],fov:40,way:-1}]};
function exFilmOn(k){const P=relaxPainter();if(!P||!P.film)return false;EX.film={k,t:0,i:-1,fl:0};$('screen').classList.add('filming');tpTurnStop();return true}
const tpTurnStop=()=>{TP.mx=TP.my=TP.nx=TP.ny=0};
function exFilmStep(dt){const f=EX.film;if(!f)return;f.t+=dt;f.fl=Math.max(0,f.fl-dt*2.6);const i=EX_FILM.cuts.filter(c=>f.t>=c).length-1;if(i!==f.i){f.i=i;f.fl=1;wxThunder(i===2?2.6:2);if(!reduced)quake(6)}if(f.t>=EX_FILM.d){EX.film=null;$('screen').classList.remove('filming')}}
function exFilmDraw(){const f=EX.film,c=EX.cast,P=relaxPainter();if(!f||!P||!c)return;const i=Math.max(0,f.i),S=EX_FILM.shots[i],t0=EX_FILM.cuts[i],t1=EX_FILM.cuts[i+1]||EX_FILM.d,u=clamp((f.t-t0)/(t1-t0),0,1),q=reduced?1:1-Math.pow(1-u,3.4),L=(a,b)=>a.map((v,j)=>v+(b[j]-v)*q),t=f.t,gold=f.k==='falcon',sp=reduced?0:Math.pow(1-u,2.4);
  ctx.save();ctx.setTransform(dpr,0,0,dpr,0,0);ctx.globalAlpha=1;ctx.shadowBlur=0;const g=ctx.createLinearGradient(0,0,0,H);for(const [o,s] of gold?[[0,'#05060d'],[.55,'#1d1a2b'],[1,'#3a2410']]:[[0,'#06050d'],[.55,'#241a33'],[1,'#3a1634']])g.addColorStop(o,s);ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
  // the clouds of the storm, and the streaks of the camera's rush
  for(let j=0;j<16;j++){const s=(j*7919%997)/997,y=((j*104729%1009)/1009)*H*.95,x=((s*1.7+t*S.way*(.05+.5*sp)*(1+s))%1.4+1.4)%1.4-.2,r=H*(.16+.22*s),G2=ctx.createRadialGradient(x*W,y,0,x*W,y,r);G2.addColorStop(0,'rgba(130,135,165,'+(.1+.2*f.fl).toFixed(3)+')');G2.addColorStop(1,'rgba(130,135,165,0)');ctx.fillStyle=G2;ctx.fillRect(x*W-r,y-r,r*2,r*2)}
  if(f.fl>.25){/* a bolt */let x=W*(.16+.66*((i*.47+.13)%1)),y=-10;ctx.strokeStyle='rgba(235,240,255,'+f.fl.toFixed(2)+')';ctx.lineWidth=3;ctx.shadowColor=gold?'#ffd98a':'#f4b8ff';ctx.shadowBlur=18;ctx.beginPath();ctx.moveTo(x,y);for(let j=0;j<13;j++){x+=(j%2?1:-.72)*(.3+((j*37+i*11)%10)/10)*W*.04;y+=H*(.035+((j*53+i*7)%9)*.008);ctx.lineTo(x,y)}ctx.stroke();ctx.shadowBlur=0}
  const k=touchMode?1:Math.min(1.5,dpr),cv=c.film(P,f.k,{on:S.on,eye:L(S.e[0],S.e[1]),look:L(S.l[0],S.l[1]),fov:S.fov*(W<H?1.6:1)},Math.round(Math.min(1600,W*k)),Math.round(Math.min(1600,W*k)*H/W));
  ctx.imageSmoothingEnabled=true;if(sp>.02){const n=5;for(let j=n;j>0;j--){ctx.globalAlpha=.16*(1-j/(n+1));ctx.drawImage(cv,S.way*j*W*.035*sp,0,W,H)}ctx.globalAlpha=1}ctx.drawImage(cv,0,0,W,H);
  if(sp>.02){ctx.strokeStyle='#eef2ff';for(let j=0;j<30;j++){const s=(j*7919%997)/997,y=((j*15485%1013)/1013)*H,x=(((s*3+t*S.way*3.2*(1+s))%1.6+1.6)%1.6-.3)*W;ctx.globalAlpha=.5*sp*s;ctx.lineWidth=1+2*s;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+W*(.12+.3*s),y);ctx.stroke()}}
  ctx.globalAlpha=f.fl*f.fl*(reduced?.25:.6);ctx.fillStyle='#f2f4ff';ctx.fillRect(0,0,W,H);ctx.globalAlpha=1;ctx.fillStyle='#000';const b=H*.1*Math.min(1,t*6);ctx.fillRect(0,0,W,b);ctx.fillRect(0,H-b,W,b);const e=clamp((t-EX_FILM.d+.25)/.25,0,1);if(e>0){ctx.globalAlpha=e;ctx.fillRect(0,0,W,H)}ctx.restore()}
/* a click, a right click, Q */
function exHit(b){const x=exHero(),c=EX.cast;if(!x||EX.film||x.want)return;if(x.aim){/* no attacks here: a click places a door */if(!b)exPlace();return}if(c.busy(x.k)||c.doing(x.k)&&!c.move(x.k).loop)return;
  if(x.k==='falcon')c.act('falcon',b?x.zerk?'MaxStorm':'FlySpin':'WindPunch',true);
  else if(b)c.act('pixie',x.zerk?'ShatteredDimension':'ShatteredReflection',true);else if(x.zerk)exBlade();else c.act('pixie',['KnifeSpin','HeelKick','BrokenMirror'][x.hits++%3],true)}
/* her blade needs room for the clay dummy: she turns to where there is some */
function exBlade(){const x=exHero(),p=G.p,d=4.4*exScale();for(let i=0;i<13;i++){const a=x.a+(i%2?1:-1)*Math.ceil(i/2)*.5,X=p.x+Math.cos(a)*d,Y=p.y+Math.sin(a)*d;if(X>150&&Y>150&&X<MW*T-150&&Y<MH*T-150&&(x.z>120||!blocked(X,Y,14))){x.a=a;break}}requestAnimationFrame(()=>{if(exHero()===x)EX.cast.blade()})}
function exCheer(){const x=exHero(),c=EX.cast;if(!x||x.aim||c.busy(x.k))return;c.act(x.k,x.k==='falcon'?'Cheer':'Laugh');exFans(.8)}
/* C1 and C2 on their bench: they wave and cheer when the hero is near, and she calls something */
function exFans(at=.3){const x=exHero();if(x&&Math.hypot(G.p.x-x.c1.x,G.p.y-x.c1.y)>EX_K.see)return;const t=G.relax.t;if(t-EX.cheer<4)return;EX.cheer=t;const k=['wave','cheer','laugh'][Math.floor(t)%3];rxGest('boy',k,at,true);rxGest('girl',k==='cheer'?'wave':k,at+.35,true);setTimeout(()=>{if(G&&G.relax){RXV.last=-9;exAs(rxBellAnswer)}},at*1000)}
function exMoved(k,n){const v=EX_K.shake[n],x=exOf();if(!v||!x)return;const l=exLoud();if(l>.05)quake(v*l*(EX_N[x.k]&&x.k!==k?.3:1));if(EX_N[x.k]&&x.k===k&&v>=5)exFans(.4)}
/* ---- the rules, in the game's steps. True while a hero is played: then C1 and C2 are done here too ---- */
function exRules(dt,inp){const x=exHero();if(!x)return false;const c=EX.cast,p=G.p,I=EX.film?{x:0,y:0}:Object.assign({},inp||exInput()),K=EX_K[x.k];exAs(()=>{relaxPlayer(x.c1,dt,{x:0,y:0});relaxMate(dt)});
  p.moving=p.sprint=false;p.inv=p.swing=p.atkT=p.dashT=0;exDoors(x,I,dt);let push=Math.min(1,Math.hypot(I.x,I.y)),on=push>.12&&!x.want,wish=on?Math.atan2(I.y,I.x):x.a;const air=x.air||x.z>8,go=x.way=exGoal(x,push);if(go){on=true;wish=go.a;I.fast=!x.zerk}
  // in the air he goes where the cursor points (owner 2027-01-01). Third person: the keys already follow the view. From above: W goes to the cursor, the others round it
  x.el=0;if(air&&!x.want&&!go){const C=exCursor();/* in portal door mode up and down belong to the door */x.el=x.aim?0:exLook();if(C&&tpWant()){if(!on&&x.v>40)wish=C.a;if(on&&Math.abs(wrapA(wish-C.a))>1.9)x.el=-x.el}else if(C&&C.d>46&&(on||x.v>40))wish=on?wrapA(C.a+wish+Math.PI/2):C.a}
  if(x.want&&!x.self){if(air){/* down, and where there is room */const s=x.spot||=freeSpot(p.x,p.y,18),d=Math.hypot(s.x-p.x,s.y-p.y);x.goal=d;if(d>12)wish=Math.atan2(s.y-p.y,s.x-p.x)}else if(!x.lift&&!c.busy(x.k)&&(!c.doing(x.k)||c.move(x.k).loop)&&x.v<25&&(x.wt+=dt)>.12){x.spot=null;exChange(x,c)}}else x.spot=null;
  x.on=on;x.wish=wish;x.fast=I.fast;if(x.self){/* a way through the doors that takes too long is over */if(exNow()-(x.sf||=exNow())>7){c.reset(x.k);x.self=false;exFree(x,p)}return true}
  const own=c&&c.doing(x.k),free=own==='Jump'||own==='Boost',still=!!EX.film||own&&!free&&!c.move(x.k).loop,d0=wrapA(wish-x.a);if(!still)x.a=wrapA(x.a+(x.pace===null||x.pace===undefined?clamp(d0*8,-1,1)*Math.min(Math.abs(d0),K.turn*(go?2.2:x.air&&x.v>420?.62:1)*dt):/* on foot he turns as C1 does */d0*(1-Math.exp(-dt*10))));x.pace=null;
  if(x.k==='falcon')exFalcon(x,p,dt,I,on,still,K,c);else exPixie(x,p,dt,I,on,still,K,c);
  if(x.want&&air&&x.goal!==undefined)x.v=Math.min(x.v,Math.max(0,x.goal*1.6));
  /* on foot: C1's own pace, heavy at first and out of a turn, and he goes where he is pushed, not in a curve */let D=x.a;if(x.pace===null){x.rvx=Math.cos(x.a)*x.v;x.rvy=Math.sin(x.a)*x.v;x.rxU=x.v>90?1:0}else{const w=x.pace>0?go?1:clamp(push,.4,1):0,V=relaxPace(x,Math.cos(wish)*w,Math.sin(wish)*w,x.pace,dt);x.v=Math.hypot(V.x,V.y);if(x.v>1)D=Math.atan2(V.y,V.x)}
  const s=x.v*dt*(x.push??1);if(s>.001){let X=Math.cos(D)*s,Y=Math.sin(D)*s;if(x.z>30){/* the end of the land slows what goes outward, so he follows it round */const g=EX_K.edgeAir,f=d=>clamp((d-g*.5)/g,0,1),X1=X,Y1=Y;if(X<0)X*=f(p.x);else X*=f(MW*T-p.x);if(Y<0)Y*=f(p.y);else Y*=f(MH*T-p.y);/* and along it, never against it */Y+=Math.abs(X1-X)*(Math.abs(Y1)>s*.08?Math.sign(Y1):(x.ey||=Math.sign(MH*T/2-p.y)||1))*f(Math.sign(Y1||1)<0?p.y:MH*T-p.y);X+=Math.abs(Y1-Y)>s*.02&&Y1!==Y&&Math.abs(Y1)>s*.3?(Math.abs(Y1)-Math.min(Math.abs(Y1),Math.abs(Y)))*(Math.abs(X1)>s*.08?Math.sign(X1):(x.ex||=Math.sign(MW*T/2-p.x)||1)):0;if(Y===Y1)x.ex=0;if(X===X1)x.ey=0;p.x+=X;p.y+=Y;x.jam=0}else exWalk(x,p,X,Y,s,dt,D)}else x.jam=0;
  const e=EX_K.edge;p.x=clamp(p.x,e,MW*T-e);p.y=clamp(p.y,e,MH*T-e);p.fz=x.z;p.face=p.moveA=x.a;p.walk=0;return true}
/* on foot: a wall, a rock or a tree is gone round. Stuck for a moment: out of it */
function exWalk(x,p,X,Y,s,dt,D){const X0=p.x,Y0=p.y,went=()=>Math.hypot(p.x-X0,p.y-Y0);walkStep(Object.assign(p,{fz:0}),X,Y,dt);if(went()>s*.4||p.jumpT>0){x.jam=Math.max(0,x.jam-dt*2);return}
  for(const o of [.55,-.55,1.05,-1.05,1.5,-1.5]){const q=x.side&&Math.sign(o)!==x.side?-o:o;move(p,Math.cos(D+q)*s*.8,Math.sin(D+q)*s*.8);if(went()>s*.35){x.side=Math.sign(q);x.a=wrapA(x.a+q*Math.min(1,dt*3));break}}
  x.jam+=dt*(went()>s*.35?.35:1);if(went()<=s*.35){x.side=0;x.v*=Math.exp(-dt*5);x.rvx*=Math.exp(-dt*5);x.rvy*=Math.exp(-dt*5)}if(x.jam<.35)return;x.jam=0;if(blocked(p.x,p.y,12)||hardIn(p.x,p.y,9)||x.v<20)exFree(x,p);}
function exFree(x,p){const s=freeSpot(p.x,p.y,16);p.x=s.x;p.y=s.y;x.side=0}
/* portal door mode, in every step: the pale door follows the cursor, those that stand are kept in their places, and who comes to the way in goes through */
function exDoors(x,I,dt){const a=x.aim,c=EX.cast,p=G.p,K=EX_K.pixie;x.sl+=((a&&exNow()-a.at<EX_K.slowFor?EX_K.slow:1)-x.sl)*Math.min(1,dt/Math.max(.05,x.sl)*(a?14:9));if(!a||x.k!=='pixie')return;const real=dt/Math.max(.05,x.sl),push=Math.hypot(I.x,I.y);
  if(x.self){a.out=a.in=a.to=null;c.ghost(null);return}if(!tpWant())a.up=clamp(a.up+(I.up?420:I.down?-420:0)*real,-K.top,K.top);if(a.out)c.lay('b',a.out);
  if(!a.in){a.to=exAimAt(x);c.ghost(a.to,!!a.out);/* standing, she turns to it */if(push<=.12&&!x.lift)x.a=wrapA(x.a+clamp(wrapA(a.to.a-x.a)*8,-9,9)*Math.min(real,.1));return}
  c.ghost(null);let q=a.in;if(push<=.12&&(a.gt+=real)>K.walk){/* something is in the way: the door comes to her */a.gt=0;q=a.in=exNear(x)}
  const low=x.z<=8&&!x.lift;if(low&&q.z>8)/* she is on the ground again: so is the door */q=a.in=exSpot(q.x,q.y,0,q.a);
  const dx=q.x-p.x,dy=q.y-p.y,d=Math.hypot(dx,dy),S=exScale();if(d>12)q.a=Math.atan2(dy,dx);/* it looks at her, so she goes straight in */c.lay('a',q);
  if(d<K.reach*S&&!x.lift&&!x.dn&&!c.busy('pixie')&&(q.z>8?Math.abs(x.z-q.z)<.9*S:low)){x.a=q.a;c.stop('pixie');if(c.pass(Math.max(x.v,120))){x.self=true;x.sf=exNow();a.out=a.in=a.to=null;exFans(.3)}}}
/* how fast the time runs: relaxUpdate and relaxTick ask */
const exSlow=()=>{const x=exHero();return x&&x.sl<.995?x.sl:1};
/* over trees and walls nobody comes lower than their tops */
const exFloor=(x,p)=>x.z>2&&(blocked(p.x,p.y,14)||x.v>60&&blocked(p.x+Math.cos(x.a)*x.v*.3,p.y+Math.sin(x.a)*x.v*.3,12))?EX_K.floor:0;
/* touching the ground: softly from a low flight, like a hero from high up */
function exTouch(x,c){const hero=x.top>EX_K.hero;x.air=false;x.hold=0;x.vz=0;x.v*=.55;c.stop(x.k);if(hero)c.act(x.k,'HeroLanding',true);else if(x.k==='falcon')c.act('falcon','Land',true);else x.dn=true;if(!x.dn)x.lift=true;x.top=0}
function exTop(x,vz){x.top=x.vz>=0&&vz>=0?x.z:Math.max(x.top,x.z)}
function exFalcon(x,p,dt,I,on,still,K,c){let want;x.turbo=false;x.glide=false;if(x.goAt&&exNow()>x.goAt){x.goAt=0;if(!x.air&&!still&&!x.want)exOff2(x,c)}
  if(!x.air){want=on&&!still?(I.fast?K.fast:K.run)*(wetAt(p.x,p.y)?.6:1):0;if(I.up&&!x.upWas&&!still&&!x.want)exOff2(x,c);x.upWas=!!I.up;x.pace=want;if(!x.lift){x.z=0;x.vz=0}x.bt=0;x.bs=-1;return}
  x.upWas=!!I.up;const back=on&&Math.abs(wrapA(x.wish-x.a))>2.4,zoom=on&&I.fast;x.turbo=zoom&&x.zerk;
  if(zoom&&!x.zerk){/* one red boost; its speed still grows while he holds it. Gold is for the ultra boost; no words on the screen for either (owner 2027-01-01) */x.bt+=dt;const n=Math.min(3,Math.floor(x.bt/K.every));if(n!==x.bs&&x.v>K.fly*.6){if(x.bs<0){c.trail('red');c.act('falcon','Boost',true)}x.bs=n}}else if(!zoom){x.bt=0;x.bs=-1}
  x.was=x.turbo;
  want=still||x.want?0:x.turbo?K.turbo:zoom?K.boost[Math.max(0,x.bs)]:on?K.fly*(back?.5:1):x.v>90?K.glide:0;x.glide=!on&&!x.want&&x.v>90;
  // let go and he glides on, sinking a little and slowing down until he hangs in the air
  if(x.glide){x.hold+=dt;want=K.glide*Math.max(0,1-x.hold/9)}else x.hold=0;x.v+=(want-x.v)*(1-Math.exp(-dt*(want>x.v?K.acc:x.want?2.6:1.1)));if(x.v<4)x.v=0;if(x.want&&x.goal>12&&x.v<160)x.v=160;
  if(x.lift)return;const fl=exFloor(x,p),tilt=(on||x.glide)&&x.v>60?Math.tan(x.el)*x.v:0;let vz=x.want?-Math.max(K.down,x.z*.9):I.up?K.up*(x.turbo?2.2:zoom?1.6:1)+Math.max(0,tilt):I.down?-K.down+Math.min(0,tilt):x.climb?K.up*1.2:Math.abs(tilt)>12?x.glide?Math.min(-K.sink,tilt):tilt:x.glide?-K.sink:0;
  if(x.z>=K.first||I.up||I.down||tilt<-60||x.want)x.climb=false;if(x.z<fl)vz=Math.max(vz,(fl-x.z)*5);else if(vz<0&&fl)vz=Math.max(vz,-(x.z-fl)*2.6-14);
  x.vz+=(vz-x.vz)*(1-Math.exp(-dt*(x.z<fl?14:4.5)));exTop(x,vz);x.z=clamp(x.z+x.vz*dt,0,EX_K.ceil);if(x.z>=EX_K.ceil&&x.vz>0)x.vz=0;
  // the ground: he lands by himself
  if(!fl&&vz<0&&x.vz<0&&x.z<=K.low)exTouch(x,c)}
function exOff2(x,c){c.stop('falcon');x.air=true;x.climb=true;x.goAt=0;x.top=0}
function exPixie(x,p,dt,I,on,still,K,c){const air=x.z>8&&!x.lift;if(x.dn){/* her own landing takes her down in a moment */if(x.lift||!air)x.dn=false;else return}const keys=!(x.aim&&!tpWant());x.ultra=!air&&x.zerk&&on&&I.fast&&!x.lift;let want;
  if(x.z<=8||x.lift){want=on&&!still?(x.ultra?K.ultra:x.zerk?K.zrun:I.fast?K.fast:K.run)*(wetAt(p.x,p.y)?.6:1):0;if(x.ultra||x.v>K.zrun*1.4){x.v+=(want-x.v)*(1-Math.exp(-dt*(want>x.v?K.acc:5.5)))}else x.pace=want;if(I.up&&!x.upWas&&!still&&!x.lift&&!x.want&&!x.way&&!(x.aim&&!tpWant()))c.act('pixie','Jump',true);x.upWas=!!I.up;if(!x.lift){x.z=0;x.vz=0;x.top=0;x.air=false}
    if(x.ultra&&!x.was)exWord('Ultra run','#ffffff');x.was=x.ultra;
    return}
  x.upWas=!!I.up;want=still||x.want?0:on?K.glide*(I.fast?1.5:1):/* while a door is placed she hangs in the air */x.aim?0:K.drift;x.v+=(want-x.v)*(1-Math.exp(-dt*1.8));if(x.want&&x.goal>12&&x.v<140)x.v=140;/* steered by hand toward her door, she keeps to its height too */const q=x.way||(x.aim&&x.aim.in&&on&&Math.abs(wrapA(x.wish-x.aim.in.a))<.8?x.aim.in:null),d=q?Math.hypot(q.x-p.x,q.y-p.y):0,fl=q&&d<120?0:exFloor(x,p),tilt=Math.min(0,Math.tan(x.el)*x.v*1.1);/* she can only go down where the cursor points: gliding, nobody climbs */let vz=x.want?-Math.max(K.down,x.z*.9):q?/* to the height of her door, by the time she is there */clamp((q.z-x.z)/Math.max(.22,(d-30)/Math.max(x.v,80)),-420,420):I.down&&keys?-K.down+tilt:Math.min(-K.sink*(x.aim&&!on?.12:on?.7:1),tilt);if(x.z<fl)vz=(fl-x.z)*5;else if(fl)vz=Math.max(vz,-(x.z-fl)*2.4-16);
  x.vz+=(vz-x.vz)*(1-Math.exp(-dt*(x.z<fl?14:q?9:3)));exTop(x,vz);x.z=clamp(x.z+x.vz*dt,0,EX_K.ceil);if(!fl&&x.vz<0&&x.z<=K.low){exTouch(x,c);return}}
/* ---- once a frame: the bodies, the storm round a berserk, the doors ---- */
function exTick(dt){const x=exOf(),c=EX.cast,t=performance.now()/1000,H=exHero();EX.z+=((H&&H.zerk?1:0)-EX.z)*Math.min(1,dt*1.8);EX.tr=(EX.tr||0)+((H&&(H.turbo&&H.v>760||H.ultra&&H.v>420||H.zerk&&H.self&&H.v>420)?1:0)-(EX.tr||0))*Math.min(1,dt*4);exFilmStep(dt);exBar();exWind(H,dt);if(!c)return;
  if(!x){if(c.root.parent)exOff();return}
  const vx=vxOn(),k=exScale(),K=k/RX_MODEL.s;c.size(k);if(vx&&FX3.layer&&FX3.layer.cast){if(EX.layer!==FX3.layer||!c.root.parent){EX.layer=FX3.layer;FX3.layer.cast(c.root)}}else if(c.root.parent){c.root.removeFromParent();EX.layer=null}
  if(!(dt>0))return;const cs=[];for(const g of x.go||[])if(!g.done){exLeaving(g,dt,c);if(g.done)c.show(g.k,false);else cs.push({k:g.k,x:g.x,y:g.y,z:g.z,a:g.a,v:g.v*K,air:!!g.air||g.z>8,turbo:false,glide:false})}
  if(x.go)x.go=x.go.filter(g=>!g.done);if(x.k==='leave'&&!x.go.length){G.relax.ex=null;exOff();return}
  if(x.k==='duo'&&!c.scening){x.rest-=dt;if(x.rest<=0){x.i=(x.i+1)%EX_DUO.length;c.scene(EX_DUO[x.i]);x.rest=x.i===EX_DUO.length-1?EX_K.again:EX_K.rest}}
  if(H){const p=G.p;EX_K.falcon.low=1.35*k;EX_K.pixie.low=1*k;
    cs.push({k:H.k,x:p.x,y:p.y,z:H.z,a:H.a,v:H.v*K,gv:H.v*(H.push??1),air:H.k==='falcon'?H.air:H.z>8&&!H.dn,turbo:H.turbo,glide:H.glide,ultra:H.ultra,cancel:H.on,steer:true})}
  const out=EX.out=c.frame(dt,cs)||{};if(H&&H.k==='pixie'&&!H.aim&&(H.warm=(H.warm||0)+1)<7)c.warm(H.warm<6);
  for(const g of x.go||[]){const o=out[g.k];if(o&&(o.self||o.lift)){g.z=o.z;if(o.self){g.x=o.x;g.y=o.y;g.a=o.a}}}
  if(H){const o=out[H.k],p=G.p;H.self=!!(o&&o.self);H.lift=!!(o&&o.lift);H.push=o&&o.push!==undefined?o.push:1;if(H.self&&!H.sf)H.sf=exNow();if(!H.self&&H.sf){/* out of the door: never in a tree or a wall */H.sf=0;H.top=0;if(H.z<=30&&(blocked(p.x,p.y,13)||hardIn(p.x,p.y,10)))exFree(H,p)}if(H.self){p.x=clamp(o.x,30,MW*T-30);p.y=clamp(o.y,30,MH*T-30);H.z=o.z;H.a=o.a;H.vz=0;H.air=o.z>8}else if(H.lift){H.z=o.z;H.vz=0}p.fz=H.z;p.face=H.a;
    const n=c.doing(H.k);if(n&&EX_K.hold[n]&&(H.hs=(H.hs||0)-dt)<=0){H.hs=.22;quake(1.6)}if(H.turbo&&(H.hs=(H.hs||0)-dt)<=0){H.hs=.3;quake(.9)}
    if(H.v>500&&H.z<330)exFans(0);if(!muted&&CLAY.snd&&!n&&H.v<20)CLAY.snd.bed(null)}}
/* how much faster than somebody on foot: the camera hurries as much, and glides after her through a door */
const exPace=()=>{const x=exHero();return x?x.self?3:Math.max(1,x.v/270):1};
function exOff(){const c=EX.cast;if(!c)return;c.lead=null;c.show('falcon',false);c.show('pixie',false);c.dropDoors();c.root.removeFromParent();EX.layer=null;if(CLAY.snd)CLAY.snd.bed(null)}
/* a new game of Relax, or out of it */
function exReset(){if(EX.win)exClose();if(EX.cast){if(EX.cast.scening||EX.cast.who('falcon').stage)EX.cast.endScenes();exOff()}EX.z=EX.tr=0;EX.film=null;$('screen').classList.remove('filming');EX.word=null;EX.help='';const h=$('exhelp');if(h)h.hidden=true;EX.bar='';const e=$('exbar');if(e)e.innerHTML='';if(G&&G.relax)G.relax.ex=null}
/* ---- the wind of a berserk and of speed: noise through a filter, on Relax mode's own sounds ---- */
function exWind(H,dt){const v=H&&G.mode==='play'&&!muted?clamp((H.v-260)/900,0,1)*(H.z>10?.7:.35):0;if(!ac||!RXS.bus){EX.wind=null;return}if(!EX.wind&&v<.01)return;const t=ac.currentTime;
  if(!EX.wind||EX.wind.bus!==RXS.bus){const s=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain();s.buffer=rxNoise();s.loop=true;f.type='bandpass';f.Q.value=.7;g.gain.value=0;s.connect(f).connect(g).connect(RXS.bus);s.start();EX.wind={s,f,g,bus:RXS.bus}}
  EX.wind.g.gain.setTargetAtTime(v*.5,t,.2);EX.wind.f.frequency.setTargetAtTime(280+v*900+Math.sin(t*.9)*120,t,.3);if(!H&&v<.01){const w=EX.wind;EX.wind=null;try{w.s.stop(t+.8)}catch(e){}}}
/* ---- on the screen: the dark edge of a berserk, the rushing land of the ultra boost, the crosshair, a word, the film ---- */
function exWord(s,c){EX.word={s,c,t:1.3}}
/* the smear of everything but the hero, as from the window of a fast train: how far to each side, the sharp spot round him (radius, shape) and its middle. three/post.js draws it; the classic look does it here */
function exTrain(){const k=EX.tr||0;if(k<.02||reduced||!exHero()||EX.film)return null;const P=exScreen();return[.05*k*(camCalm()?.4:1),.006*k,tpWant()?.2:.15,W/H,P.x/W,1-P.y/H]}
const exScreen=()=>{const p=G.p,z=(p.fz||0)+exScale()*.9;return vxOn()?vxScreen(p.x,p.y,z):{x:(p.x-G.cam.x)*zoom+W/2,y:(p.y-z-G.cam.y)*zoom+H/2}};
let exSmearCv=null;function exSmear(){const q=exTrain();if(!q||w3On())return;const a=exSmearCv||(exSmearCv=document.createElement('canvas')),w=a.width=Math.max(32,Math.round(W/26)),h=a.height=Math.max(64,Math.round(H/2)),g=a.getContext('2d');g.drawImage(canvas,0,0,w,h);g.globalCompositeOperation='destination-out';g.save();g.scale(w/W,h/H);const P=exScreen(),r=q[2]*H*1.7,f=g.createRadialGradient(P.x,P.y,r*.45,P.x,P.y,r);f.addColorStop(0,'rgba(0,0,0,1)');f.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=f;g.fillRect(0,0,W,H);g.restore();ctx.save();ctx.globalAlpha=.85*EX.tr;ctx.imageSmoothingEnabled=true;ctx.drawImage(a,0,0,W,H);ctx.restore()}
const EX_XH={falcon:['#5b9dff','#ffcb45'],pixie:['#ff86c2','#f7f7fb']};
function exCross(){const x=exHero();if(!x||G.mode!=='play'||EX.film||exWinOn()||relaxCine())return;let X,Y;if(tpWant()){/* a little over the middle, so that it stands clear of his head */X=W/2+TP.ax;Y=H/2+TP.ay-H*.075}else if(!touchMode&&mouse.sx!==undefined){const r=canvas.getBoundingClientRect();X=mouse.sx-r.left;Y=mouse.sy-r.top}else{const P=exScreen();X=P.x+Math.cos(x.a)*92;Y=P.y+Math.sin(x.a)*92}
  const c=EX_XH[x.k][x.zerk?1:0],k=touchMode?.85:1,o=(reduced?0:1.5*Math.sin(performance.now()/500))+(x.v>500?4:0);ctx.save();ctx.translate(X,Y);ctx.scale(k,k);ctx.lineCap='round';for(const [w,s] of [[5.4,'rgba(8,10,18,.75)'],[2.4,c]]){ctx.lineWidth=w;ctx.strokeStyle=s;ctx.beginPath();for(let i=0;i<4;i++){const a=i*Math.PI/2,C=Math.cos(a),S=Math.sin(a);ctx.moveTo(C*(9+o),S*(9+o));ctx.lineTo(C*(16+o),S*(16+o));ctx.moveTo(Math.cos(a+.4)*13,Math.sin(a+.4)*13);ctx.arc(0,0,13,a+.4,a+1.17)}ctx.stroke()}ctx.fillStyle='rgba(8,10,18,.75)';ctx.beginPath();ctx.arc(0,0,3.4,0,7);ctx.fill();ctx.fillStyle=c;ctx.beginPath();ctx.arc(0,0,2,0,7);ctx.fill();if(x.aim&&!x.aim.in&&!x.self){/* which door it is */ctx.font='700 15px "Barlow","Helvetica Neue",Arial,sans-serif';ctx.textAlign='center';ctx.lineJoin='round';ctx.lineWidth=4;ctx.strokeStyle='rgba(8,10,18,.8)';const s=x.aim.out?'Entrance':'Exit';ctx.strokeText(s,0,38);ctx.fillStyle=x.aim.out?'#ffb3da':'#a9dcff';ctx.fillText(s,0,38)}ctx.restore()}
function exHud(dt){if(G.mode==='title')return;const H1=exHero();if(H1)exSmear();const z=EX.z;if(z>.01){const t=performance.now()/1000,g=ctx.createRadialGradient(W/2,H/2,Math.min(W,H)*.34,W/2,H/2,Math.hypot(W,H)*.56),gold=H1&&H1.k==='falcon',beat=reduced?0:.05*Math.sin(t*3);ctx.save();g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(.62,gold?'rgba(60,34,0,'+(.22*z).toFixed(3)+')':'rgba(50,0,34,'+(.24*z).toFixed(3)+')');g.addColorStop(1,'rgba(4,2,8,'+((.74+beat)*z).toFixed(3)+')');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);ctx.restore()}
  if(!H1)return;if(H1.aim){/* the slow moment */ctx.save();ctx.fillStyle='rgba(40,20,70,'+(.2*(1-H1.sl)).toFixed(3)+')';ctx.fillRect(0,0,W,H);ctx.restore()}exCross();
  const w=EX.word;if(w&&G.mode==='play'){w.t-=dt;if(w.t<=0)EX.word=null;else{const s=Math.min(1,W/700);ctx.save();ctx.textAlign='center';ctx.globalAlpha=clamp(w.t/.35,0,1);ctx.font='italic 900 '+Math.round(40*s*(1+.35*clamp((w.t-1.15)/.15,0,1)))+'px "Barlow","Helvetica Neue",Arial,sans-serif';ctx.lineJoin='round';ctx.lineWidth=8*s;ctx.strokeStyle='rgba(6,8,14,.85)';ctx.strokeText(w.s,W/2,H*.24);ctx.fillStyle=w.c;ctx.fillText(w.s,W/2,H*.24);ctx.restore()}}
  if(EX.film)exFilmDraw()}
/* what the keys do, for as long as somebody plays one of them (owner 2027-01-01): [key, what] */
function exHelp(){const e=$('exhelp');if(!e)return;const x=exHero(),on=x&&G.mode==='play'&&!EX.film&&!exWinOn()&&!RXV.open&&!relaxCine(),q=touchMode,f=x&&x.k==='falcon',up=x&&(x.air||!f&&x.z>8);let L=[];if(on)L=x.aim?[[q?'Drag':'Mouse',q&&!tpWant()?'':tpWant()?'Straight is far, down is near, up is high':'Where the door stands'],[q?'Place':'Click',x.aim.in||x.self?'':x.aim.out?'Set the entrance':'Set the exit'],[q?'Jump':'Space, X',tpWant()?'':q?'Higher':'Higher, lower'],[q?'Stick':'W A S D',x.aim.in?'Steer her yourself':'Move'],[q?'Cancel':'C','End portal doors']]:
  f?up?[[q?'Stick':'W',tpWant()?'Fly where you look':q?'Fly':'Fly to the cursor'],[q?'Fast':'Shift',x.zerk?'Ultra boost':'Boost'],[q?'Up':'Space','Higher'],[q?'Down':'X','Lower. He lands by himself'],[q?'Punch':'Click','Wind punch'],[q?(x.zerk?'Storm':'Spin'):'Right click',x.zerk?'Falcon storm':'Spin']]:
      [[q?'Stick':'W A S D','Walk'],[q?'Fast':'Shift','Run'],[q?'Up, Fly':'Space, C','Take off'],[q?'Punch':'Click','Wind punch'],[q?(x.zerk?'Storm':'Spin'):'Right click',x.zerk?'Falcon storm':'Spin']]:
    up?[[q?'Stick':'W',tpWant()?'Glide where you look':'Glide'],[q?'Drag down':'X',q?'To the land':'Lower'],[q?'Door':'C','Portal doors']]:
      [[q?'Stick':'W A S D','Walk'],[q?'Fast':'Shift',x.zerk?'Ultra run':'Run'],[q?'Jump':'Space','Jump'],[q?'Door':'C','Portal doors'],[q?(x.zerk?'Blade':'Attack'):'Click',x.zerk?'Throw her blade':'Attack'],[q?(x.zerk?'Shatter':'Mirror'):'Right click',x.zerk?'Shattered dimension':'Broken mirror']];
  if(on&&!x.aim){L.push(x.zerk?[q?'Calm down':'P','Normal again, on the ground']:[(q?f?'Fly':'Door':'C')+' 10 times','Berserk, on the ground']);if(!q)L.push(['G','All moves'],['E','C1 and C2 again, near them'])}
  L=L.filter(r=>r[1]&&!(q&&!tpWant()&&r[0]==='Drag down'));const s=JSON.stringify(L);if(s===EX.help)return;EX.help=s;e.hidden=!L.length;e.innerHTML=L.length?'<b>'+EX_N[x.k]+'</b>'+L.map(r=>'<p><kbd>'+r[0]+'</kbd><span>'+r[1]+'</span></p>').join(''):''}
/* the hint at the bottom; null: Relax mode's own */
function exHint(){const x=exOf();if(exWinOn()||EX.film)return'';if(!x){return exCan()&&G.relax.t-(RXU.sitAt||0)<14?touchMode?'':'X for explore mode · E to get up':null}if(!EX_N[x.k])return x.k==='duo'&&exCan()?touchMode?'':'X to choose · Z to ask them to leave':null;const p=G.p;if(touchMode)return'';if(Math.hypot(p.x-x.c1.x,p.y-x.c1.y)<EX_K.near)return'E for C1 and C2 again';return''}
/* buttons on the picture, for a finger or a free mouse */
function exBar(){exHelp();const e=$('exbar');if(!e)return;const x=exOf(),L=[];if(G.mode==='play'&&!EX.film&&!exWinOn()&&!RXV.open&&!relaxCine()){if(exCan())L.push(['open',x?'Choose again':'Explore mode','X']);if(x&&x.k==='duo'&&!G.relax.bike.rider&&Math.hypot(G.p.x-x.at.x,G.p.y-x.at.y)<EX_K.see)L.push(['ask','Ask them to leave','Z']);
    if(EX_N[x&&x.k]){if(Math.hypot(G.p.x-x.c1.x,G.p.y-x.c1.y)<EX_K.near)L.push(['back','Back to C1 and C2','E']);if(x.zerk)L.push(['calm','Calm down','P'])}}
  const s=JSON.stringify(L);if(s===EX.bar)return;EX.bar=s;e.hidden=!L.length;e.innerHTML=L.map(([k,n,q])=>'<button type="button" class="ghost" data-xb="'+k+'">'+n+(touchMode?'':' <kbd>'+q+'</kbd>')+'</button>').join('');e.querySelectorAll('button').forEach(b=>b.onclick=()=>{b.blur();({open:exOpen,ask:exAsk,back:exBack,calm:exCalm})[b.dataset.xb]()})}
/* keys in play. True: it was ours */
function exKey(ev){const c=ev.code,x=exOf(),r=ev.repeat;if(!exHero()){if(c==='KeyX'&&(exCan()||x&&x.k==='duo')){if(!r){if(exCan())exOpen();else relaxSay('Go closer to them')}return true}if(c==='KeyZ'&&x&&x.k==='duo'){if(!r)exAsk();return true}return false}
  if(c==='KeyF'||c==='KeyG'||c==='KeyM'||c==='KeyT'||c==='BracketLeft'||c==='BracketRight')return false;if(c==='Space'||c==='Tab')ev.preventDefault();if(r)return true;
  if(c==='Space')EX.sp=true;if(c==='KeyC')exC(ev.timeStamp||undefined);else if(c==='KeyE')exBack();else if(c==='KeyQ')exCheer();else if(c==='KeyR')exHit(1);else if(c==='KeyV')relaxSetView(RXC.k==='far'?'normal':'far');else if(c==='KeyB')exHit(0);return true}
/* the touch buttons mean other things while a hero is played */
function exPadDown(k,ev){const x=exHero();if(!x)return false;if(k==='ride'){exC();if(x.k==='falcon'&&x.air&&ev){/* held in the air: down */const e=ev.target.closest('button');RXP.on.set(ev.pointerId,'sink');e.classList.add('held');try{e.setPointerCapture(ev.pointerId)}catch(z){}}}else if(k==='bell')exHit(0);else if(k==='wave')exHit(1);else if(k==='view')relaxSetView(RXC.k==='far'?'normal':'far');else return false;return true}
function exPad(q){const x=exHero();$('rxpad').classList.toggle('hero',!!x);if(!x)return false;const f=x.k==='falcon';q('go','Fast');q('two',f?'Up':'Jump');q('ride',f?x.air?'Down':'Fly':x.aim?'Cancel':'Door',{ready:true});q('bell',f?'Punch':x.aim?'Place':x.zerk?'Blade':'Attack');q('wave',f?x.zerk?'Storm':'Spin':x.zerk?'Shatter':'Mirror',{dim:!!x.aim});return true}
/* the panel (G): every button of the clay screen that fits here */
function exMoves(){const x=exHero();if(!x||!CLAY.data)return null;const C=CLAY.data.buttons.casts.find(c=>c.id===x.k);return{name:EX_N[x.k],list:C.groups.map(g=>[g.title,g.buttons.map(b=>[b.id,b.label])]),pick:id=>exDo(C.groups.flatMap(g=>g.buttons).find(b=>b.id===id))}}
function exDo(b){const x=exHero(),c=EX.cast,o=b&&b.does;if(!x||!o||c.busy(x.k)||EX.film||x.want)return;exAimOff();const k=x.k,p=G.p;if(o.trail){c.trail(o.trail);x.bs=Math.max(x.bs,0);return}if(o.form){if(o.form==='berserk')exBerserk();else exCalm();return}if(o.blade){if(x.zerk)exBlade();else exBerserk();return}
  if(o.door){const s=o.door==='ground'?freeSpot(p.x+Math.cos(x.a)*330,p.y+Math.sin(x.a)*330,12):{x:p.x+Math.cos(x.a)*330,y:p.y+Math.sin(x.a)*330};c.stop(k);exPass(x,exSpot(s.x,s.y,Math.min(EX_K.ceil-40,{ground:0,low:70,sky:EX_K.pixie.high}[o.door]+(x.z>8?x.z:0)),x.a));return}
  const n=o.clip;if(n==='ToBerserk'){exBerserk();return}if(n==='FromBerserk'){exCalm();return}if(k==='falcon'&&/^(TakeOff|Hover|FlyStart|Fly|Glide|FlyStop|Boost|FlyFast|FlySpin|TurboStart|FlyTurbo)$/.test(n)&&!x.air){if(n==='TakeOff'){exC();return}if(x.z<4)x.z=60;x.air=true}
  if(n==='Land'&&k==='falcon'){if(x.air)x.want='land';else c.act(k,n,true);return}const m=c.hero(k).moves[n];if(m&&m.only&&!x.zerk){exBerserk();return}if(k==='pixie'&&/^Glide(Point)?$/.test(n)&&x.z<9)x.z=90;c.act(k,n,!m.loop)}
/* ---- the flat views: painted where they stand, like C1 and C2 ---- */
function exViews(out){const x=exOf(),c=EX.cast;if(!x||!c||!c.ready||vxOn())return;if(x.k==='duo')out.push({relax:'cast',w:'duo',x:x.at.x,y:x.at.y+40,fz:0,az:0,bw:9.4,bh:7.6});else{const H=exHero();if(H)out.push({relax:'cast',w:H.k,x:G.p.x,y:G.p.y,z:H.z,fz:0,az:0,bw:4.4,bh:4.2});for(const g of x.go||[])out.push({relax:'cast',w:g.k,x:g.x,y:g.y,z:g.z,fz:0,az:0,bw:4.4,bh:4});
    c.doors().forEach((d,i)=>{if(!H||Math.hypot(d.x-G.p.x,d.y-d.z-G.p.y+H.z)>105)out.push({relax:'cast',w:'door'+i,x:d.x,y:d.y,z:d.z,d:d.d,fz:0,az:0,bw:2.6,bh:3.4})})}}
function exPaint(o){const P=relaxPainter(),c=EX.cast,S=RX_MODEL.s;if(!P||!P.paint)return;const vw=o.bw*S,vh=o.bh*S,cx=o.x,cy=o.y-(o.z||0)-(o.w==='duo'?1.7:.85)*S,l=cx-vw/2,t=cy-vh/2;if(!o.d){ctx.save();ctx.globalAlpha=clamp(1-(o.z||0)/600,.25,1);if(o.w!=='duo')shadow(o.x,o.y,11);ctx.restore()}
  const hide=[];if(o.w!=='duo')for(const k of ['falcon','pixie']){const r=c.hero(k).root;if(k!==o.w&&r.visible){r.visible=false;hide.push(r)}}if(o.d)for(const d of c.doors())if(d.d!==o.d){d.d.o.visible=false;hide.push(d.d.o)}
  let cv;try{cv=P.paint(c.root,cx,cy,vw,vh,RX_MODEL.px,rxLift())}finally{for(const r of hide)r.visible=true}
  if(W3.d3){const id='cast:'+o.w+':'+o.bw;let q=RXM.cards[id];if(!q)q=RXM.cards[id]=document.createElement('canvas');if(q.width!==cv.width||q.height!==cv.height){q.width=cv.width;q.height=cv.height}const g=q.getContext('2d');g.clearRect(0,0,q.width,q.height);g.drawImage(cv,0,0);W3.cards.push({canvas:q,q:[l,t,l+vw,t,l+vw,t+vh,l,t+vh],footY:o.y,dynamic:true,body:true});return}
  ctx.save();ctx.imageSmoothingEnabled=false;ctx.drawImage(cv,0,0,cv.width,cv.height,l,t,vw,vh);ctx.restore()}
