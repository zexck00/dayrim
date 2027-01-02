/* Relax mode, the page side (owner request 2026-12-20). The rules are in game.js (RELAX, relaxUpdate, relaxRide, relaxCall); this file
   is the first screen with its spoken line, the keys, the hints, the map, the far view (V), the flashlight (F), and how C1 (the boy),
   C2 (the girl) and C3 (the bike) are drawn in Classic 2D, Pixel 3D and voxel (third person too). They are the owner's models
   (game/models/relax, three/riders.js) with their own clips, eased so every move is smooth (RXA); until the models load, or with no
   WebGL, stand-ins are drawn: the bike in lines and blocks, C1 and C2 as simple figures in their own colours (RX_FIG). Every movement has its
   sound (RXS). Sound levels are RELAX_SND; ui.js and weather.js read them for the night song, the finding song and the ambience. */
const RELAX_TXT={parts:['When things get too tough,',' it\'s best to chill out,',' relax,',' and think about how far you\'ve come.'],/* when each part shows, as it is said in the owner's recording (an-relax.m4a, 10.8 s from .25 s on). The line stays until Continue or Go back */at:[900,3500,5750,7000],go:'Continue',back:'Go back',buttons:7000};
/* how loud, as a share of full: the night song sits well over the ambience, weather and waterfall (owner: "the song is more louder") */
const RELAX_SND={night:.5,found:.45,/* the first flight's song, recorded 9 dB softer than the other two; twice as loud since 2027-01-01 (owner: "now make it louder"), behind a limiter so it never crackles (ui.js caveStart) */first:2.7,amb:.4,voice:1.1,foley:.6,/* the bike riding and flying, over the rest (owner 2026-12-22: "volume up the bike sound") */ride:4.2,fly:2.2,/* the bell, over everything (rxRing) */bell:1};
/* the page's own relax state: the intro's timers, the hint on screen and a message after a cue */
const RXU={timers:[],src:null,hint:'',ha:0,say:null,msg:null,song:false,flown:false,rideAt:-99,farOn:false,far:0,mapSeen:false};
/* the far view (V, owner 2026-12-20): the camera pulls back to zoom of its usual closeness; in third person it stands tp times further
   back and tpUp higher. It eases in and out at ease a second */
const RX_FAR={zoom:.45,tp:1.3,tpPitch:.1,ease:3};
/* the map: the friend shows on it after mate seconds of play without finding them (owner: 30 minutes); span is how many tiles it shows */
const RX_MAP={mate:1800,span:56,spanSmall:40};
/* ---- the first screen: dark, white words, the line spoken, then Continue or Go back ---- */
function relaxIntroOn(){const el=$('relaxin');return !!el&&!el.hidden}
function relaxIntro(){const el=$('relaxin');if(!el)return;audioOn();relaxIntroStop();relaxModels();
  const t=$('rxline');t.innerHTML=RELAX_TXT.parts.map(s=>'<span>'+esc(s)+'</span>').join('');const nav=$('rxnav');nav.classList.remove('on');
  el.hidden=false;el.classList.remove('on');void el.offsetWidth;el.classList.add('on');if(ac){frontStop(1.2);/* fetched now, so the night song is there when the game begins */longBuf(NIGHT.k)}
  const sp=[...t.children];RELAX_TXT.at.forEach((ms,i)=>RXU.timers.push(setTimeout(()=>sp[i].classList.add('on'),ms)));
  RXU.timers.push(setTimeout(()=>{nav.classList.add('on');try{$('rxgo').focus({preventScroll:true})}catch(e){}},RELAX_TXT.buttons));
  RXU.timers.push(setTimeout(relaxVoice,250))}
function relaxIntroStop(){RXU.timers.forEach(clearTimeout);RXU.timers=[];const s=RXU.src;RXU.src=null;if(s&&ac)try{const now=ac.currentTime;s.g.gain.setTargetAtTime(0,now,.15);s.s.stop(now+.6)}catch(e){}}
/* the spoken line (the owner's own recording since 2026-12-26, with its old radio hiss): it waits up to 4 s for its file if it has not loaded yet */
function relaxVoice(tries=0){if(!relaxIntroOn()||muted||!ac)return;const b=SOUND_BUF.an_relax;if(!b){if(tries<16)RXU.timers.push(setTimeout(()=>relaxVoice(tries+1),250));return}
  try{const s=ac.createBufferSource(),g=ac.createGain();s.buffer=b;g.gain.value=RELAX_SND.voice;s.connect(g).connect(mainOut());s.start();RXU.src={s,g};(window.__soundLog=window.__soundLog||[]).push('relax_voice')}catch(e){}}
function relaxIntroClose(){relaxIntroStop();const el=$('relaxin');if(el){el.hidden=true;el.classList.remove('on')}}
function relaxBack(){relaxIntroClose();frontMusic();try{$('modes').querySelector('[data-m=relax]').focus({preventScroll:true})}catch(e){}}
function relaxBegin(){relaxIntroClose();hideModes();relaxRun(chosen);RXU.hint='';RXU.ha=0;RXU.say=RXU.msg=null;RXU.song=RXU.flown=false;RXU.rideAt=-99;RXU.farOn=false;RXU.far=0;RXC.k='normal';RXC.up=0;RXU.mapSeen=false;torchOn=false;RXA.run=null;relaxModels();rxPanel(false);if(typeof exReset==='function')exReset();setMode('play');rxClaySounds();/* the night song at once, not after the first picture is drawn, and the title's song not in between (owner 2026-12-26: "3s quicker") */frontMusic();nightSong()}
function relaxIntroKey(ev){if(ev.code==='Escape'){relaxBack();return}if((ev.code==='Enter'||ev.code==='Space')&&$('rxnav').classList.contains('on')&&!ev.repeat){ev.preventDefault();const f=document.activeElement;if(f&&f.id==='rxback')relaxBack();else relaxBegin()}}
function initRelax(){const b=$('modes')&&$('modes').querySelector('[data-m=relax]');if(b)b.onclick=relaxIntro;const go=$('rxgo'),bk=$('rxback');if(go)go.onclick=relaxBegin;if(bk)bk.onclick=relaxBack;
  const pad=$('rxpad');if(pad){pad.addEventListener('pointerdown',rxPadDown);['pointerup','pointercancel','lostpointercapture'].forEach(n=>pad.addEventListener(n,rxPadUp));pad.addEventListener('contextmenu',ev=>ev.preventDefault())}}
/* ---- keys in play: E rides, Q calls the friend (C1 waves; near them, they follow: owner 2026-12-22, F did both and clashed), F is the
   flashlight, V the far view, M the sound, R looks up, and a click or B rings the bell (Space and Shift are read as held keys by relaxInput in game.js:
   on foot Space jumps; on the bike it pedals fast, three taps fly with the friend on, Shift comes down); everything else is quiet here ---- */
function relaxKey(ev){const c=ev.code;
  if(typeof exKey==='function'&&exKey(ev))return true;if(c==='KeyG'){if(!ev.repeat)rxPanel();return true}
  if(c==='KeyE'){rxRide();return true}
  if(c==='KeyF'){if(!ev.repeat)relaxTorch(!torchOn);return true}if(c==='KeyB'){if(!ev.repeat)relaxBell();return true}
  if(c==='KeyQ'){if(!ev.repeat)relaxWave();return true}if(c==='KeyR'){if(!ev.repeat)relaxLook();return true}
  if(c==='KeyV'){if(!ev.repeat)relaxView();return true}if(c==='KeyM'){toggleSound();return true}if(c==='KeyT'){if(!ev.repeat)setMode('menu');return true}
  if((c==='BracketLeft'||c==='BracketRight')&&tpWant())povSens(POV_SENS.k+(c==='BracketLeft'?-1:1)*POV_SENS.step,true);
  if(c==='Space'||c==='Tab')ev.preventDefault();return true}
function rxRide(){const p=G.p,b=G.relax.bike;/* a bench is nearer than the bike (or he sits on one): that is what E means. So is one of the owner's pieces */{const v=rxPiece();if(v){doPiece(v);if(p.sit>0)RXU.sitAt=G.relax.t;return}}if(p.sit||rxBench()){if(doSit()&&p.sit>0)RXU.sitAt=G.relax.t;return}
  const r=relaxRide();if(r==='on'){RXU.rideAt=G.relax.t;relaxTorch(true,true)}else if(r==='far')relaxSay('The bike is not close enough')}
/* ---- touch screens (owner 2026-12-22): the stick is the game's own; the buttons are #rxpad in page.html. The big one (go) runs, pedals fast or
   climbs, whichever fits now; the one beside it (two) jumps, takes off or comes down, and keeps the meaning it had when it was pressed, so
   the tap that takes off never turns into coming down. on: held buttons by finger; tap: pressed since the last step, so a quick tap counts ---- */
/* the seat E would take, unless the bike is nearer */
function rxBench(){const p=G.p,b=G.relax.bike;if(b.rider||b.go||p.sit)return 0;const n=benchAt(p);if(!n)return 0;const s=benchSeat(benches()[(n-1)>>1],(n-1)&1,sitK(p)),d=Math.hypot(p.x-b.x,p.y-b.y);return d<RELAX.bike.reach&&d<Math.hypot(p.x-s.x,p.y-s.y)?0:n}
/* the piece E would use (pieces.js), unless the bike is nearer */
function rxPiece(){const p=G.p,b=G.relax.bike;if(b.rider||b.go||b.mount>0||b.off||p.sit)return 0;const v=pieceNow(),s=v&&pcSign(v);if(!s)return 0;const d=Math.hypot(p.x-b.x,p.y-b.y);return d<RELAX.bike.reach&&d<Math.hypot(p.x-s.x,p.y-s.y)?0:v}
const RXP={on:new Map(),tap:new Set(),st:'',el:null};
function relaxPadReset(){RXP.on.clear();RXP.tap.clear();const el=$('rxpad');if(el)el.querySelectorAll('.held').forEach(b=>b.classList.remove('held'))}
function relaxPadIn(){const b=G.relax.bike,h=k=>RXP.tap.has(k)||[...RXP.on.values()].includes(k),go=h('go'),o={up:b.rider?go:h('jump'),down:b.rider?h('down'):go,fly:RXP.tap.has('fly')};RXP.tap.clear();return o}
function rxPadTwo(){const b=G.relax.bike;return!b.rider||exHero()?'jump':b.fly||b.z>0?'down':'fly'}
/* the words and the light on the buttons follow what C1 is doing; written only when something changed */
function relaxPad(){if(!touchMode||G.mode!=='play')return;if(mobileLand()&&!joy.on){$('joystick').hidden=false;joyHome()}const R=G.relax,b=R.bike,m=R.mate,p=G.p,busy=!!(b.go||b.mount>0||b.off||b.landing),two=rxPadTwo(),air=two==='down',
  xh=exHero(),can=b.rider||Math.hypot(p.x-b.x,p.y-b.y)<RELAX.bike.reach,pv=rxPiece(),sit=p.sit?2:rxBench()?1:0,ask=p.sit>0&&p.sit<1000&&!m.sit&&!m.toSit&&Math.hypot(p.x-m.x,p.y-m.y)<RELAX.mate.sitR,call=ask||!m.follow&&Math.hypot(p.x-m.x,p.y-m.y)<RELAX.mate.callR,st=[xh?xh.k+xh.air+xh.zerk+!!xh.aim:'',pv?pcWord(pv):'',sit,ask,b.rider,busy,two,can,call,!!b.mate,torchOn,RXC.k].join();
  if(st===RXP.st)return;RXP.st=st;const q=(k,s,c={})=>{const e=$('rxpad').querySelector('[data-r='+k+']');if(s)e.lastElementChild.textContent=s;e.classList.toggle('dim',!!c.dim);e.classList.toggle('ready',!!c.ready);if(c.on!==undefined)e.setAttribute('aria-pressed',String(c.on))};
  $('rxpad').classList.toggle('cine',RXC.k==='cine');if(exPad(q))return;q('go',b.rider?air?'Up':'Fast':'Run');q('two',two==='jump'?'Jump':air?'Down':'Fly',{dim:two==='fly'&&(!b.mate||busy)});$('rxpad').querySelector('[data-r=two] svg').style.transform=air?'rotate(180deg)':'';
  q('ride',pv?pcWord(pv):sit===2?'Get up':sit?'Sit':b.rider?air?'Land':'Get off':'Get on',{dim:!pv&&!sit&&(busy||!can),ready:!!pv||!!sit||!b.rider&&can&&!busy});q('bell','Bell',{dim:!can});q('wave',call?'Call':'Wave',{ready:call});q('light','',{on:torchOn});q('view','',{on:RXC.k!=='normal'});$('rxpad').classList.toggle('cine',RXC.k==='cine')}
function rxPadDown(ev){const e=ev.target.closest('button');if(!e||!G||!G.relax||G.mode!=='play')return;ev.preventDefault();const k=e.dataset.r,b=G.relax.bike;if(exPadDown(k,ev))return;
  if(k==='go'||k==='two'){const a=k==='go'?'go':rxPadTwo();if(a==='fly'&&!b.mate){relaxSay('You can fly when your friend is on the back');return}RXP.on.set(ev.pointerId,a);RXP.tap.add(a);e.classList.add('held');try{e.setPointerCapture(ev.pointerId)}catch(x){}}
  else if(k==='ride')rxRide();else if(k==='bell')relaxBell();else if(k==='wave')relaxWave();else if(k==='light')relaxTorch(!torchOn);else if(k==='view')relaxView();else if(k==='moves')rxPanel();else if(k==='menu')setMode('menu')}
function rxPadUp(ev){if(RXP.on.delete(ev.pointerId)){const e=ev.target.closest('button');if(e)e.classList.remove('held')}}
/* ---- the menu (T, the Menu buttons; owner 2026-12-22: "like the menu for quick-mode", without the shop, the gym and the rest of the fighting):
   the same sheet with tabs of its own. Every choice shows all its options, the one in use lit; a row is [name, what it does, options], an
   option [key, label, in use, off]. rxPick does what a key says, then the page is drawn again ---- */
const RX_TABS=[['views','Views'],['quality','Quality'],['settings','Settings'],['controls','Controls']];
const RX_KEYS=[['W A S D','Walk, or steer the bike'],['Mouse','Look round, in first person and in third person. You go the way you look. On the bike the view comes back to the front'],['Shift','Run on foot. In the air, come down'],['Space','Jump on foot. Hold it on the bike to pedal fast'],['Space 3 times','Take off, with your friend on the back. Hold it to climb, let go to glide'],['E','Get on or off the bike. In the air, land. By a bench, sit down or get up'],['Click, B','Ring the bell, on the bike or beside it'],['Q','Wave, or call your friend. From a bench, they come and sit with you'],['R','Look up at the sky'],['F','Flashlight'],['G','Moves: everything C1, C2 and C3 can do'],['V','Next view'],['X','Explore mode, when both sit on a bench: play Falcon EX or Pixie, or watch them. Their keys stand on the screen while you play'],['Z','Ask Falcon EX and Pixie to leave'],['M','Sound'],['T','This menu'],['Esc','Pause']],
  RX_TOUCH=[['Stick','Walk, or steer the bike'],['Drag on the picture','Look round, in first person and in third person. You go the way you look. On the bike the view comes back to the front'],['Run, Fast, Up','Hold to run, pedal fast or climb'],['Jump, Fly, Down','Jump on foot, take off with your friend, or come down'],['Get on, Sit','Get on or off the bike. In the air, land. By a bench, sit down or get up'],['Bell','Ring the bell, on the bike or beside it'],['Wave','Wave, or call your friend. From a bench, they come and sit with you'],['Light','Flashlight'],['Moves','Everything C1, C2 and C3 can do'],['View','Next view']];
function rxMenuRows(tab){const vx=rxCan3(),pc=!coarsePointer(),up=q=>q[0].toUpperCase()+q.slice(1);
  if(tab==='views')return[['View','How you see the ride. '+(vx?touchMode?'':'V changes it while you play.':'First person and cinematic need Voxel graphics.'),RX_VIEWS.map(k=>['view:'+k,RX_VIEW_N[k].replace(' view',''),RXC.k===k,!vx&&(k==='pov'||k==='cine')])],
    ['Camera motion','How much the camera moves by itself',CAM_MOTIONS.map(k=>['motion:'+k,up(k),camMotion===k])],...(vx&&pc?[['Camera','Follow turns with you. Isometric keeps its angle',[['iso:','Follow',!vxCamIso],['iso:1','Isometric',vxCamIso]]]]:[])];
  if(tab==='quality')return setRows('quality').concat(setRows('style'));
  return[...setRows('sound'),...(canFullscreen?[['Fullscreen','',[['full:1','On',!!fsEl()],['full:','Off',!fsEl()]]]]:[]),['Flashlight','It also comes on when you get on the bike',[['light:1','On',torchOn],['light:','Off',!torchOn]]]]}
async function rxPick(v){const i=v.indexOf(':'),k=v.slice(0,i),x=v.slice(i+1);if(k==='tab')menuTab=x;else if(k==='view')relaxSetView(x);else if(k==='iso'){vxCamIso=!!x;store.set('dayrim-vxcam',x?'iso':'follow')}else if(k==='light')relaxTorch(!!x);else await setPick(v);if(G&&G.relax&&G.mode==='menu')relaxMenu(v)}
function relaxMenu(focus){const c=$('card'),was=c.querySelector('.mlist'),top=was&&RXU.tab===menuTab?was.scrollTop:0;RXU.tab=menuTab;if(!RX_TABS.some(t=>t[0]===menuTab))menuTab='views';const btn=(key,label,on,off,cls)=>'<button class="'+cls+'" type="button" data-rx="'+key+'" aria-pressed="'+!!on+'"'+(off?' disabled':'')+'>'+label+'</button>';
  const body=menuTab==='controls'?(touchMode?RX_TOUCH:RX_KEYS).map(([k,d])=>'<div class="mrow rxkey"><strong>'+k+'</strong><span>'+d+'</span></div>').join(''):rxMenuRows(menuTab).map(([n,d,o])=>'<div class="mrow rxrow"><div><strong>'+n+'</strong><span>'+d+'</span></div><div class="rxopt" role="group" aria-label="'+n+'">'+o.map(q=>btn(q[0],q[1],q[2],q[3],'tab')).join('')+'</div></div>').join('')
    +(menuTab==='settings'?setVols()+setSens():'');
  c.innerHTML='<div class="sel-top"><h2>Relax mode</h2><div class="tabs">'+RX_TABS.map(([k,n])=>btn('tab:'+k,n,menuTab===k,false,'tab')).join('')+'</div></div><div class="mlist">'+body+'</div><div class="btnrow"><button class="go" id="go" type="button">Back to the ride</button><button class="ghost" id="tomenu" type="button">'+TXT.toMenu+'</button></div>';
  c.querySelectorAll('[data-rx]').forEach(b=>{b.onclick=()=>rxPick(b.dataset.rx);if(b.dataset.rx===focus)b.focus({preventScroll:true})});setWire(c,()=>relaxMenu());{const l=c.querySelector('.mlist');if(l)l.scrollTop=top}
  $('go').onclick=()=>setMode('play');$('tomenu').onclick=returnToMenu}
function relaxSay(s){RXU.say={s,t:1.8}}
/* the flashlight: F turns it on and off in every view (outside relax mode it is the voxel view's only); getting on the bike turns it on */
function relaxTorch(on,auto){if(torchOn===on)return;torchOn=on;rxClick(on);if(!auto)relaxSay(on?'Flashlight on':'Flashlight off')}
/* ---- V and the View button (owner 2026-12-22): normal, far, first person, cinematic, and round again. The first two are the game's own camera
   (from above or third person), with the riders in the middle of the picture, in the air too. The other two need the 3D world. ----
   mid: the middle of the riders over the ground, on foot and on the bike, at full body size (third person draws them smaller); room: how much
   farther off third person stands when they fly, for the wings. eye: first person looks from u over and back behind the joint of C1's own head, wherever his clip puts it (RIDER_EYE in three/riders.js), and
   looks up by sky with him; near: the closest thing drawn (his hands); fov, el: its lens and how far it looks down, on foot and riding, fly: how much more high up; turn: radians a second on foot, look: how far the mouse turns the head (across, up and down).
   shots: the cinematic view, each sec seconds: a: the way it looks from his heading (0: from behind, PI: at his face), l: how far off (two: it moves in or
   out), el: how far it looks down, fov in degrees; drift: how far it swings round in one shot; dip: seconds of fade at a cut */
const RX_VIEWS=['normal','far','pov','cine'],RX_VIEW_N={normal:'Normal view',far:'Far view',pov:'First person',cine:'Cinematic view'};
const RX_CAM={mid:[36,42],room:1.35,eye:{u:[3.4,5.2],back:[2.6,4.6],near:1.2,ease:10,sky:.75},fov:74,/* across at most, however wide the window */wide:98,el:[.14,.42],/* how far down he can look, on foot and riding (owner 2026-12-22) */down:[.5,.6],sec:5.5,drift:.3,dip:.35,shots:[
  {n:'front',a:Math.PI-.35,l:[74,74],el:.1,fov:46},{n:'side',a:Math.PI/2,l:[82,82],el:.07,fov:46},{n:'back',a:.3,l:[90,90],el:.2,fov:50},
  {n:'far',a:-.8,l:[250,250],el:.3,fov:46},{n:'very far',a:2.3,l:[520,520],el:.45,fov:42},{n:'zoom in',a:Math.PI+.7,l:[340,60],el:.16,fov:44},{n:'zoom out',a:-.5,l:[60,380],el:.24,fov:46}]};
const RXC={k:'normal',yaw:0,fv:0,fk:0,i:0,t:0,h:0,off:0,lift:0,up:0,auto:0};
/* ---- Two minutes on a bench (owner 2026-12-25: "when C1 sits at the bench, auto enter cinematic view or camera panning at the skies, after 2 minutes, if its disrupted,
   dont repeat the auto cinematic, start again when player re-seat at the bench") ----
   wait seconds on a seat without a key, a click, a touch or a real move of the mouse: the view lifts from behind him into the sky, drifts along it, comes down to his face
   and looks from far, round and round (shots: as in RX_CAM, with sec seconds each; look: how far the camera is tilted, under 0 up; pan: how far it turns). Anything you
   do ends it and gives the view back that was there; it comes again only after he has got up and sat down again. It needs the 3D world, as the cinematic view does */
const RX_REST={wait:120,t:0,mm:0,on:false,done:false,from:'normal',shots:[
  {n:'up',a:.16,l:[96,128],el:.16,fov:50,sec:17,look:[.02,-.6],pan:.16},{n:'sky',a:-.5,l:[128,128],el:.12,fov:56,sec:24,look:[-.56,-.42],pan:1.05},{n:'down',a:Math.PI-.3,l:[120,70],el:.08,fov:46,sec:13,look:[-.5,.02],pan:.2},{n:'far',a:-.8,l:[230,330],el:.26,fov:46,sec:12,pan:.35}]};
const rxShots=()=>RXC.auto?RX_REST.shots:RX_CAM.shots,rxSec=()=>rxShots()[RXC.i].sec||RX_CAM.sec;
function rxRest(dt){const Q=RX_REST,p=G.p;Q.mm=Math.max(0,Q.mm-dt*20);if(!(p.sit>0)||G.relax.bike.rider){if(Q.on)rxRestEnd();Q.t=0;Q.done=false;return}
  if(Q.on||Q.done||RXC.k==='cine'||!rxCan3())return;if((Q.t+=dt)>=Q.wait){Q.on=Q.done=true;Q.from=RXC.k;RXC.auto=1;relaxSetView('cine',true)}}
function rxRestEnd(){const Q=RX_REST;Q.on=false;if(RXC.auto){RXC.auto=0;RXC.i=0;if(RXC.k==='cine')relaxSetView(Q.from,true)}}
function rxRestTouch(){const Q=RX_REST;Q.t=Q.mm=0;if(Q.on&&G&&G.relax)rxRestEnd()}
for(const n of ['keydown','pointerdown','wheel'])addEventListener(n,rxRestTouch,{capture:true,passive:true});
addEventListener('pointermove',ev=>{if(ev.pointerType==='mouse'&&G&&G.relax&&(RX_REST.mm+=Math.abs(ev.movementX||0)+Math.abs(ev.movementY||0))>60)rxRestTouch()},{passive:true});
const relaxShot=()=>!!(G&&G.relax&&(RXC.k==='pov'||RXC.k==='cine')&&vxOn()&&RXA.run===G.relax&&RXA.boy.init),relaxPov=()=>relaxShot()&&RXC.k==='pov',relaxCine=()=>relaxShot()&&RXC.k==='cine';
/* the two views that need the 3D world can be chosen: it is on, or starts by itself as soon as play goes on (it is never on behind a menu) */
const rxCan3=()=>vxOn()||VX.want&&FX3.enabled&&!FX3.failed;
function relaxView(){const L=rxCan3()?RX_VIEWS:RX_VIEWS.slice(0,2);relaxSetView(L[(L.indexOf(RXC.k)+1)%L.length])}
function relaxSetView(k,quiet){if(RXC.k==='cine'&&k!=='cine'&&CINK.p===G.p&&tpWant())TP.yaw=wrapA(CINK.a);RXC.k=k;RXU.farOn=k==='far';RXC.eye=null;RXC.yaw=G.relax.bike.rider?G.relax.bike.a:G.p.face||0;RXC.h=RXC.yaw;if(k==='cine'){RXC.i=0;rxCut()}if(!touchMode){if(tpWant())tpLock();else if(!quiet)tpUnlock()}if(!quiet)relaxSay(RX_VIEW_N[k]+(k!=='pov'?'':touchMode?'. Drag on the picture to look round':'. The mouse looks round'))}
/* how high the ground is under C1 (over hills in flight, the eased height the bike keeps over them), and the middle of the riders over the
   game's own height (p.fz); own: only the riders' own part, for third person, which knows the ground */
const rxLand=()=>{const g=relaxGround();if(g!==null)return g;const M=FX3.mod&&FX3.mod.GROUND;return M?M.stand(G.p.x,G.p.y):0};
const relaxMid=(k=1,own=false)=>RX_CAM.mid[G.p.bike?1:0]*k+(own?0:rxLand());
const relaxRoom=()=>1+(RX_CAM.room-1)*RXC.up;
/* a new shot: of a few ways round, the one with the least hill and forest between it and him */
function rxCut(){if(!relaxShot())return;const S=rxShots()[RXC.i],B=rxStar(),GR=FX3.mod&&FX3.mod.GROUND;RXC.t=0;RXC.lift=0;let best=0,bc=1e9;
  if(GR)for(const o of [0,.4,-.4,.8,-.8,1.3,-1.3]){const a=RXC.h+S.a+o,L=Math.max(...S.l)*relaxRoom();let c=Math.abs(o)*1.5;for(let q=.15;q<=1.001;q+=.085){const x=B.x-Math.cos(a)*L*q,y=B.y-Math.sin(a)*L*q,z=B.z+Math.sin(S.el)*L*q;if(GR.stand(x,y)+10>z)c+=2;if(wall(x/T|0,y/T|0)&&z<rxLand()+90)c+=.6}if(c<bc){bc=c;best=o}}
  RXC.off=best}
/* who the picture is of: C1, or the bike with everyone on it, at the size third person draws them */
function rxStar(){const p=G.p;if(exHero())return{x:p.x,y:p.y,z:rxLand()+(p.fz||0)+relaxMid(TP_BODY,true)};const B=p.bike?RXA.bike:RXA.boy;return{x:B.x,y:B.y,z:rxLand()+(B.z||0)+relaxMid(TP_BODY,true)}}
/* time passes: the head turns, the shots follow one another; after the last one it is the normal view again */
function rxViewStep(dt){rxRest(dt);const b=G.relax.bike,e=r=>1-Math.exp(-dt*r);RXC.up+=((b.fly?1:0)-RXC.up)*e(1.5);if(RXC.k!=='normal'&&RXC.k!=='far'&&!rxCan3()){relaxSetView('normal');return}rxFront(dt);if(!relaxShot())return;
  if(RXC.k==='pov'){/* climbing on, he turns to look over the handlebar */{const q=b.mount>0?b.a:G.p.sit>0&&RXA.boy.sk<.93?G.p.face:null;if(q!==null&&TP.yaw!==null)TP.yaw=wrapA(TP.yaw+wrapA(q-TP.yaw)*e(4))}RXC.yaw=TP.yaw===null?RXC.yaw:TP.yaw;/* the mouse stops where the view does */const m=RX_CAM.down[b.rider?1:0]-(RXC.el||0)+TP_K.pitch;if(TP.el>m){TP.el=m;TP.my=TP.ny=0}return}
  RXC.h+=wrapA((b.rider?RXA.bike.yaw:RXA.boy.yaw)-RXC.h)*e(1.6);RXC.t+=dt;if(RXC.t>=rxSec()){if(++RXC.i>=rxShots().length){RXC.i=0;if(RXC.auto)rxCut();else relaxSetView('normal')}else rxCut()}}
/* The view on the bike, third and first person (owner 2026-12-24: "auto front view, softened its movement, so when bike rides straight, camera also go straight, but
   still can control"). W goes where you look, on the bike as on foot, so the bike comes round to the view while you turn it. When the mouse or the finger has
   rested for hold seconds and the bike rolls, the view goes to the bike's front: a critically damped spring (w: third person, first person; turn: the same
   while A or D steers, so the view keeps up with the curve) that starts over ease seconds. Neither ever starts with a jerk */
const RX_FRONT={w:[2.6,3.4],turn:[4.2,5.5],hold:.8,ease:.6,v:18};
function rxFront(dt){const b=G.relax.bike,F=RX_FRONT,C=RXC;if(!b.rider||b.mount>0||b.back||Math.abs(b.v)<F.v&&!(C.fk>0)/* once begun it gets there, also when the bike stops */||TP.yaw===null||!tpWant()||tpTurning()>.5||performance.now()-(TP.lt||0)<F.hold*1000){C.fk=C.fv=0;return}
  C.fk=Math.min(1,C.fk+dt/F.ease);const x=joy.on?joy.rx||0:(keys.has('KeyD')||keys.has('ArrowRight')?1:0)-(keys.has('KeyA')||keys.has('ArrowLeft')?1:0),w=(Math.abs(x)>.35?F.turn:F.w)[C.k==='pov'?1:0]*C.fk,n=Math.max(1,Math.ceil(dt*60)),h=dt/n;
  let q=wrapA(b.a-TP.yaw),s=0;for(let i=0;i<n;i++){C.fv+=(w*w*q-2*w*C.fv)*h;q-=C.fv*h;s+=C.fv*h}TP.yaw=wrapA(TP.yaw+s);if(C.k==='pov')TP.el+=(TP_K.pitch-TP.el)*(1-Math.exp(-dt*1.5))*C.fk}
/* the camera at an eye point, looking along a and el down, with the point in the middle dist ahead (three/voxel.js camFit; the lens is shifted, so
   upright things stay upright however it looks) */
function rxEye(x,y,z,a,tn,fov,dist){const M=FX3.mod,ph=clamp(Math.atan(tn),.05,1.1),c=Math.cos(a),s=Math.sin(a),h=Math.max(2,z),D=h/Math.sin(ph),ah=h/Math.tan(ph),C=M.camFit({cx:x+c*ah,cy:y+s*ah,s:H/(2*D*Math.tan(fov/2)),th:ph,roll:0,persp:true,fov,W,H,yaw:a});
  C.tn=tn;C.tp=1;C.focus=dist;C.maxW=VX_SPD.light?1700:TP_K.maxW;C.hi=0;C.back=dist+30;return C}
function relaxCam(){const K=RX_CAM,GR=FX3.mod.GROUND,p=G.p;
  if(RXC.k==='pov'){const Y=RXA.boy,E=K.eye,Q=FX3.mod.RIDER_EYE,h=p.bike||p.sit?Y.yaw:RXC.yaw,a=RXC.yaw,on=RXC.eye,k=on?1-Math.exp(-TP.ft*E.ease):1,L=RXC.el===undefined?RXC.el=K.el[0]:RXC.el;
    // the head's own place, eased a little, so a step sways the view without shaking it; the look goes down to the handlebar on the bike and up with him at the sky
    if(Q&&Q.on){const q=on||(RXC.eye={f:Q.f,r:Q.r,u:Q.u});for(const n of ['f','r','u'])q[n]+=(Q[n]-q[n])*(reduced&&!p.bike&&n!=='u'?k*.3:k)}const q=RXC.eye||{f:0,r:0,u:19};
    RXC.el=L+((p.bike?K.el[1]:K.el[0])-L)*Math.min(1,TP.ft*3);const sky=/LookUp/.test(Y.gn||'')?Y.gw*E.sky:0,look=TP.el+RXC.el-TP_K.pitch-sky,c=Math.cos(h),s=Math.sin(h),r=RXC.rk=(RXC.rk||0)+((p.bike?1:0)-(RXC.rk||0))*Math.min(1,TP.ft*3),f=q.f-(E.back[0]+(E.back[1]-E.back[0])*r);
    const C=rxEye(Y.x+c*f-s*q.r,Y.y+s*f+c*q.r,rxLand()+(Y.z||0)+q.u+E.u[0]+(E.u[1]-E.u[0])*r,a,Math.tan(.3),Math.min(K.fov*Math.PI/180,2*Math.atan(Math.tan(K.wide*Math.PI/360)*H/W)),160);
    // the whole camera turns down or up, like a head: a level lens stretched the ground and flattened his body
    FX3.mod.camTilt(C,clamp(look,-.9,K.down[0]+(K.down[1]-K.down[0])*r),1);C.near=E.near;return C}
  const S=rxShots()[RXC.i],B=rxStar(),u=clamp(RXC.t/rxSec(),0,1),q=reduced?1:u*u*(3-2*u),a=RXC.h+S.a+RXC.off+(reduced?0:(u-.5)*(S.pan||K.drift)),L=Math.exp(Math.log(S.l[0])+(Math.log(S.l[1])-Math.log(S.l[0]))*q)*relaxRoom(),l=L*Math.cos(S.el),x=B.x-Math.cos(a)*l,y=B.y-Math.sin(a)*l;
  // never in the ground: it rises over a hill softly, and still looks at him
  const z0=B.z+L*Math.sin(S.el),need=Math.max(0,Math.max(GR.stand(x,y),GR.stand(x+Math.cos(a)*30,y+Math.sin(a)*30))+14-z0);RXC.lift=RXC.t<=.05?need:RXC.lift+(need-RXC.lift)*Math.min(1,TP.ft*4);const z=z0+RXC.lift;
  const C=rxEye(x,y,z,a,(z-B.z)/l,S.fov*Math.PI/180,l);if(S.look)FX3.mod.camTilt(C,S.look[0]+(S.look[1]-S.look[0])*q,1);return C}
/* how far out the camera is now, 0 to 1, eased (ui.js camGoal, effects3d.js tpCam) */
const relaxFarK=()=>{if(!G||!G.relax)return 0;const u=clamp(RXU.far,0,1);return u*u*(3-2*u)};
/* ---- what the bike and the friend look like: one set of lines in the bike's own frame (f forward, s right, z up), stroked in the
   flat views and laid out in blocks in voxel. It leans into turns (bank), tips up as it climbs (pitch), and the wheels and pedals turn ---- */
const BIKE_K={wheel:8.5,base:16,seat:19,seat2d:12,col:0x3aa6a0,tyre:0x1d1f25,steel:0xc9ced6,dark:0x2a2420,lamp:0xfff2b0};
function bikeLines(b){const K=BIKE_K,r=K.wheel,L=[],wheel=f=>{const pts=[];for(let i=0;i<16;i++){const a=i/16*TAU;pts.push([f+Math.cos(a)*r,0,r+Math.sin(a)*r])}L.push({p:pts,c:K.tyre,w:2.6,closed:1});
    for(let k=0;k<3;k++){const a=-b.spin+k*TAU/3;L.push({p:[[f,0,r],[f+Math.cos(a)*r*.85,0,r+Math.sin(a)*r*.85]],c:K.steel,w:1})}};
  wheel(-K.base);wheel(K.base);
  const rh=[-K.base,0,r],bb=[-2,0,r-.5],st=[-8,0,24],hd=[11,0,23],fh=[K.base,0,r];
  L.push({p:[rh,bb,hd,st,rh],c:K.col,w:2.2},{p:[st,bb],c:K.col,w:2.2},{p:[hd,[12,0,28]],c:K.steel,w:1.6},{p:[[12,-6,29],[12,6,29]],c:K.dark,w:1.8},{p:[[11,0,24],fh],c:K.steel,w:1.8});
  L.push({p:[[-11,0,26],[-6,0,26.5]],c:K.dark,w:3},{p:[[-K.base-2,0,21],[-11,0,21]],c:K.dark,w:2.6},{p:[rh,[-K.base,0,21]],c:K.steel,w:1.4});
  const pa=b.ped*2.2;for(const sd of [-1,1]){const q=pa+(sd>0?Math.PI:0),e=[bb[0]+Math.cos(q)*4,sd*3.5,bb[2]+Math.sin(q)*4];L.push({p:[[bb[0],sd*2,bb[2]],e],c:K.steel,w:1.2},{p:[[e[0]-1.6,sd*4.5,e[2]],[e[0]+1.6,sd*4.5,e[2]]],c:K.dark,w:1.8})}
  L.push({p:[[13.5,0,22.5]],c:K.lamp,w:2.8,g:1});return L}
/* the bike's frame to the world: bank about its length, pitch about its middle, then its heading; returns [x,y,z] */
function bikeTo(b,x,y,bob){const ca=Math.cos(b.a),sa=Math.sin(b.a),cb=Math.cos(b.bank),sb=Math.sin(b.bank),cp=Math.cos(b.pitch),spp=Math.sin(b.pitch);
  return(f,s,z)=>{const s1=s*cb-z*sb,z1=s*sb+z*cb,f2=f*cp-(z1-9)*spp,z2=f*spp+(z1-9)*cp+9+bob;return[x+f2*ca-s1*sa,y+f2*sa+s1*ca,z2]}}
/* its hop over the shore (RELAX.water): 0 to 1 through it, else -1; and how high it is drawn: the hop, the sway in the air, the swell in the water */
const bikeHop=b=>b.hop>0?1-b.hop/RELAX.water.hop:-1;
const bikeBob=b=>b.hop>0?17*Math.sin(Math.PI*bikeHop(b)):reduced?0:b.z>0?Math.sin(G.t*2.1)*2.2*Math.min(1,b.z/40):.9*(RXA.bike&&RXA.bike.wk||0)*Math.sin(G.t*1.9);
/* how deep they sit in the water, in metres of the models: the bike to the middle of its wheels, a body wading, treading water, swimming */
const RX_SINK={bike:.3,wade:.2,tread:.54,swim:.22};
const rxSink=(B,o,dt)=>{const wet=wetAt(o.x,o.y)&&!(o.jumpT>0)&&!(o.lz>0),sw=wet&&relaxSwims(o),e=1-Math.exp(-dt*6);B.wk=(B.wk||0)+((wet?1:0)-(B.wk||0))*e;B.dk=(B.dk||0)+((sw?1:0)-(B.dk||0))*e;
  const go=B.go=(B.go||0)+(clamp(B.v/30,0,1)-(B.go||0))*(1-Math.exp(-dt*5));B.su=(B.su||0)+dt*(.55+.35*clamp(B.v/90,0,1.3));B.tu=(B.tu||0)+dt*.7;
  return B.wk*(RX_SINK.wade+(RX_SINK.tread+(RX_SINK.swim-RX_SINK.tread)*go-RX_SINK.wade)*B.dk)};
/* the things relax mode adds to the drawing list: the bike, the friend, and a small light over the friend until you find them. With the
   models, the flat views get one entry for each group drawn together (the bike with whoever sits on it, the boy and the girl on foot);
   voxel draws the models in the 3D world itself (relaxRiders3D) */
function relaxViews(VX){const R=G.relax;if(!R)return[];const b=R.bike,m=R.mate,p=G.p,out=[];
  if(relaxOwnView(VX)){if(!VX)for(const g of ['bike','boy','girl']){const L=RXA.items.find(it=>it.grp===g);if(L)out.push({relax:'model',grp:g,x:L.x,y:L.y,fz:0,az:0})}}
  else if(b.rider){const lift=p.fz||0;out.push({relax:'bike',x:p.x,y:p.y-.01,fz:lift,az:VX?0:lift*.8})}else out.push({relax:'bike',x:b.x,y:b.y,fz:0,az:0});
  if(!relaxOwnView(VX))out.push({relax:'fig',k:'girl',x:m.x,y:m.y+(m.seat?.01:0),fz:m.z,az:VX?0:m.z*.8},{relax:'fig',k:'boy',x:p.x,y:p.y,fz:(p.fz||0)+(p.lz||0),az:VX?0:((p.fz||0)+(p.lz||0))*.8});
  exViews(out);if(!R.found)out.push({relax:'beacon',x:m.x,y:m.y-.02,fz:0,az:0});return out}
/* the player's own lift in the flat views: up in the air, and on the seat */
const relaxLift2D=o=>(o.fz||0)*.8+(o.bike?BIKE_K.seat2d:0);
/* how high a rider's hips sit in voxel (third person halves the bodies, so the seat comes down with them) */
const relaxSeatZ=()=>BIKE_K.seat*(typeof vxBodyK==='function'?vxBodyK():1);
const hexCss=c=>'#'+c.toString(16).padStart(6,'0');
function relaxDraw(o,VX){if(o.relax==='cast'){exPaint(o);return}if(o.relax==='model'){relaxPaintGroup(o);return}if(o.relax==='bike'){if(VX)bikeVx(o);else bike2D(o)}else if(o.relax==='fig')relaxFig(o,VX);else relaxBeacon(o,VX)}
function bikeVx(o){const b=G.relax.bike,P=bikeTo(b,o.x,o.y,bikeBob(b));vxSmall(o,()=>{for(const l of bikeLines(b)){const n=l.p.length,seg=l.closed?n:n-1;
    if(n===1){const q=P(...l.p[0]);vxB(q[0],q[1],q[2],l.w,l.c,l.g);continue}
    for(let i=0;i<seg;i++){const a=P(...l.p[i]),c=P(...l.p[(i+1)%n]),k=Math.max(1,Math.ceil(Math.hypot(c[0]-a[0],c[1]-a[1],c[2]-a[2])/1.7));for(let j=0;j<k;j++){const t=j/k;vxB(a[0]+(c[0]-a[0])*t,a[1]+(c[1]-a[1])*t,a[2]+(c[2]-a[2])*t,l.w*.95,l.c,l.g)}}}})}
function bike2D(o){const b=G.relax.bike,P=bikeTo(b,o.x,o.y,bikeBob(b)),S=q=>{const w=P(...q);return[w[0],w[1]-w[2]]};
  // its shadow stays on the ground: the list lifted this drawing by o.az, so step back down for it
  ctx.save();ctx.translate(0,o.az||0);ctx.globalAlpha=clamp(1-b.z/700,.25,1);shadow(o.x,o.y,b.rider?17:15);ctx.restore();
  ctx.save();ctx.lineCap='round';ctx.lineJoin='round';
  for(const l of bikeLines(b)){if(l.p.length===1){const q=S(l.p[0]),gl=ctx.createRadialGradient(q[0],q[1],0,q[0],q[1],14);gl.addColorStop(0,'rgba(255,240,180,.9)');gl.addColorStop(1,'rgba(255,240,180,0)');ctx.fillStyle=gl;ctx.fillRect(q[0]-14,q[1]-14,28,28);continue}
    ctx.strokeStyle=hexCss(l.c);ctx.lineWidth=l.w;ctx.beginPath();l.p.forEach((q,i)=>{const s=S(q);if(i)ctx.lineTo(s[0],s[1]);else ctx.moveTo(s[0],s[1])});if(l.closed)ctx.closePath();ctx.stroke()}
  ctx.restore()}
/* C1 and C2 without their models: lines and balls in their own colours, ahead, right and up from the feet, in the size of the models. They
   walk, sit on the bike and hold the handlebar; never the hero you chose (owner 2026-12-22: "it should be C1, C2 and C3") */
const RX_FIG={boy:{skin:0xf2c9a4,hair:0x7a3f22,top:0x2f35b8,legs:0x3f8fc0,shoe:0xdfe6ee,scarf:0xd8302c},girl:{skin:0xf6d2b4,hair:0x5a3220,top:0xe27aa8,legs:0xf6d2b4,shoe:0xb8405a,long:true}};
function relaxFig(o,VX){const R=G.relax,b=R.bike,me=o.k==='boy',q=me?G.p:R.mate,C=RX_FIG[o.k],sit=me?!!b.rider:!!q.seat,a=sit?b.a:me?(G.p.face||0):(q.dx||q.dy)?Math.atan2(q.dy,q.dx):Math.PI/2,ca=Math.cos(a),sa=Math.sin(a),w=!sit&&q.moving?Math.sin(G.t*9)*6:0,z0=sit?BIKE_K.seat-20:0,
    P=(f,r,z)=>[o.x+ca*f-sa*r,o.y+sa*f+ca*r,z+z0],L=[];
  for(const s of [-1,1]){L.push(sit?[[[0,3*s,20],[8,4*s,17],[5,4*s,6]],4.6,C.legs]:[[[0,3*s,20],[w*s*.5,3*s,10],[w*s,3*s,2]],4.6,C.legs]);const e=L[L.length-1][0][2];L.push([[[e[0],e[1],e[2]],[e[0]+3,e[1],e[2]-.5]],4.4,C.shoe])}
  L.push([[[0,0,20],[sit?2:0,0,31]],11,C.top]);if(C.long)L.push([[[0,-3,19],[0,3,19]],8,C.top]);
  for(const s of [-1,1])L.push(sit&&me?[[[2,6*s,30],[8,7*s,26],[14,6*s,26]],3.6,C.top]:[[[0,6*s,30],[-w*s*.6,7.5*s,20]],3.6,C.top]);
  if(C.scarf)L.push([[[3,-2,32.5],[3,2,32.5]],3.4,C.scarf]);if(C.long)L.push([[[-5,0,44],[-6,0,32]],9,C.hair]);
  const back=[[[-2.5,0,45]],19,C.hair],face=[[[1,0,42]],16.5,C.skin],top=[[[-1,0,48]],15.5,C.hair];L.push(...(sa<-.3?[face,top,back]:[back,face,top]));
  if(sa>-.3)for(const s of [-1,1])L.push([[[9,3.2*s,42.5]],2,0x33201a]);
  if(VX){vxSmall(o,()=>{for(const [p,k,c] of L){if(p.length===1){vxB(...P(...p[0]),k*.82,c);continue}for(let i=0;i+1<p.length;i++){const A=P(...p[i]),B=P(...p[i+1]),n=Math.max(1,Math.ceil(Math.hypot(B[0]-A[0],B[1]-A[1],B[2]-A[2])/(k*.45)));for(let j=0;j<=n;j++)vxB(A[0]+(B[0]-A[0])*j/n,A[1]+(B[1]-A[1])*j/n,A[2]+(B[2]-A[2])*j/n,k,c)}}});return}
  const S=v=>{const u=P(...v);return[u[0],u[1]-u[2]]};if(!sit){ctx.save();ctx.translate(0,o.az||0);shadow(o.x,o.y,10);ctx.restore()}ctx.save();ctx.lineCap=ctx.lineJoin='round';
  for(const [p,k,c] of L){ctx.beginPath();if(p.length===1){const u=S(p[0]);ctx.fillStyle=hexCss(c);ctx.arc(u[0],u[1],k/2,0,TAU);ctx.fill();continue}ctx.strokeStyle=hexCss(c);ctx.lineWidth=k;p.forEach((v,i)=>{const u=S(v);if(i)ctx.lineTo(u[0],u[1]);else ctx.moveTo(u[0],u[1])});ctx.stroke()}ctx.restore()}
/* a soft light that drifts over the friend until you find them, so they can be seen from far away at night */
function relaxBeacon(o,VX){const t=G.t,z=62+Math.sin(t*1.6)*6,dx=Math.sin(t*.9)*7;
  if(VX){vxB(o.x+dx,o.y,z,3.2,0xffe7a8,1);vxB(o.x+dx,o.y,z,5.5,0xfff6d8,1);return}
  const y=o.y-z,g=ctx.createRadialGradient(o.x+dx,y,0,o.x+dx,y,26);g.addColorStop(0,'rgba(255,244,200,.95)');g.addColorStop(.25,'rgba(255,226,150,.55)');g.addColorStop(1,'rgba(255,220,140,0)');ctx.fillStyle=g;ctx.fillRect(o.x+dx-26,y-26,52,52)}
/* lights in the voxel view (the friend's light, the bike's lamp) and glows in the flat views */
function relaxLights(lights){const R=G.relax,b=R.bike,m=R.mate;if(!R.found)lights.push({x:m.x,y:m.y,z:64,col:'#ffe0a0',r:240,i:1.1});
  if(b.rider)lights.push({x:b.x+Math.cos(b.a)*24,y:b.y+Math.sin(b.a)*24,z:24+b.z,col:'#fff0c0',r:170,i:.8});}
function relaxGlows(glow,n){const R=G.relax,b=R.bike,m=R.mate;if(!R.found)glow(m.x,m.y-40,170,'255,225,160',(.35*n+.12).toFixed(2));if(b.rider)glow(b.x+Math.cos(b.a)*30,b.y+Math.sin(b.a)*30-(b.z*.8),110,'255,240,190',(.3*n).toFixed(2));}
/* the flashlight (torchAt in render.js): from where the boy is shown and the way he faces */
function relaxTorchAt(){const p=G.p,Y=RXA.boy;return exHero()?{x:p.x,y:p.y,z:p.fz||0,a:p.face||0}:Y&&Y.init?{x:Y.x,y:Y.y,z:Y.z||0,a:relaxPov()?RXC.yaw:Y.yaw}:{x:p.x,y:p.y,z:p.fz||0,a:p.face||0}}
/* ---- the words on screen: one hint at the bottom, a short reply to a key, and a message when something good happens ---- */
/* the 3D files did not come (most often a page left open while the game was updated): say what helps, for a while. From a file there is nothing to reload */
const rxBroken=()=>(RXM.st==='failed'||FX3.failed)&&location.protocol!=='file:';
function relaxHint(){if(rxBroken()&&G.relax.t<30)return'Some 3D files did not load. Reload the page to get them';const R=G.relax,b=R.bike,m=R.mate,p=G.p,dB=Math.hypot(p.x-b.x,p.y-b.y),dM=Math.hypot(p.x-m.x,p.y-m.y),near=!m.follow&&dM<RELAX.mate.callR,k=(key,tap)=>touchMode?tap:key;
  {const h=exHint();if(h!==null)return h}if(b.go||b.mount>0||b.off)return'';if(p.sit){const q=R.t-(RXU.sitAt||0);return m.toSit||m.sit?q<6?k('E to get up',''):'':dM<RELAX.mate.sitR&&p.sit<1000?k('Press Q to call your friend over · E to get up','Tap Call to call your friend over'):q<8?k('E to get up · V to change the view',''):''}{const v=rxPiece();if(v)return touchMode?'':'Press E: '+pcWord(v)}if(rxBench())return k('Press E to sit down','Tap Sit to sit down');if(b.rider){if(b.landing)return b.landTo?'Finding a clear place to land':'Coming down';if(b.mate)return b.fly?b.up?b.upT<14||b.glT<1?k('W to go forward · Hold Space to climb · Let go to glide · Shift to come down','Hold Up to climb · Let go to glide'):'':'':k('Tap Space 3 times to fly · Click or B rings the bell · E to get off','Tap Fly to take off');
    if(near)return k('Press Q to call your friend','Tap Call to call your friend');if(m.follow)return'Slow down next to your friend so they can hop on';
    const rt=R.t-RXU.rideAt;return rt<8?k('Look for your friend · Hold Space to pedal fast · E to get off','Look for your friend · Hold Fast to speed up'):rt<15?k('Click or B rings the bell · Q to wave and call · R to look up',''):''}
  if(dB<RELAX.bike.reach)return m.follow?k('Press E to ride together','Tap Get on to ride together'):k('Press E to ride','Tap Get on to ride');
  if(near)return k('Press Q to call your friend','Tap Call to call your friend');if(m.follow)return'Walk back to the bike together';
  return R.t<8?'Take a walk. A bike is waiting nearby':R.t<16?k('Space to jump · F for the flashlight · V to change the view',''):''}
function relaxCues(){const R=G.relax;if(!R||!R.cue)return;const c=R.cue;R.cue=null;
  if(c==='found'){RXU.msg={s:'You found your friend',t:5,m:5};RXU.song=true}else if(c==='together')RXU.msg={s:'Ride together',t:3.5,m:3.5}}
let relaxHudT=0;
function relaxHud(){const now=performance.now(),dt=Math.min(.1,(now-(relaxHudT||now))/1000);relaxHudT=now;relaxCues();
  const cine=relaxCine(),want=G.mode==='play'&&!cine?relaxHint():'';if(want!==RXU.hint){RXU.ha=Math.max(0,RXU.ha-dt*3);if(RXU.ha<=0)RXU.hint=want}else RXU.ha=Math.min(1,RXU.ha+dt*1.6);
  ctx.setTransform(dpr,0,0,dpr,0,0);exHud(dt);if(EX.film)return;if(cine){const d=RX_CAM.dip,a=clamp(1-Math.min(RXC.t,rxSec()-RXC.t)/d,0,1);if(a>.01){ctx.globalAlpha=a;ctx.fillStyle='#04060a';ctx.fillRect(0,0,W,H);ctx.globalAlpha=1}}ctx.textAlign='center';ctx.textBaseline='middle';ctx.shadowColor='rgba(0,0,0,.85)';ctx.shadowBlur=6;
  const small=W<640||touchMode&&H<=600,line=(s,y,px,a,wt=500)=>{if(!s||a<=.01)return;ctx.globalAlpha=a;ctx.font=wt+' '+px+'px "Barlow","Helvetica Neue",Arial,sans-serif';ctx.fillStyle='#ffffff';ctx.fillText(s,W/2,y)};
  line(RXU.hint,H-(small?36:52),small?15:19,RXU.ha*.92);
  if(RXU.say){RXU.say.t-=dt;line(RXU.say.s,H-(small?62:86),small?14:16,clamp(RXU.say.t/.4,0,1)*.85);if(RXU.say.t<=0)RXU.say=null}
  if(RXU.msg){const q=RXU.msg;q.t-=dt;line(q.s,H*.3,small?24:34,clamp(Math.min((q.m-q.t)/.8,q.t/1.2),0,1),400);if(q.t<=0)RXU.msg=null}
  ctx.globalAlpha=1;ctx.shadowBlur=0;ctx.textBaseline='alphabetic';
  // the map, top right: where the bike is, and the friend after half an hour of looking
  const R=G.relax;if(R&&!R.found&&R.t>=RX_MAP.mate&&!RXU.mapSeen){RXU.mapSeen=true;RXU.msg={s:'Your friend is on the map now',t:4,m:4}}
  if(G.mode==='play'&&!cine){const mw=small?118:170,mh=small?88:124;ctx.save();try{drawMiniMap(W-mw-14-rxNotch(),14,mw,mh,small?RX_MAP.spanSmall:RX_MAP.span,{small})}finally{ctx.restore()}}}
/* a phone's notch on the right pushes the buttons in (page.html); the map moves by as much. Measured again when the screen changes */
let rxNotchW=-1,rxNotchX=0;
function rxNotch(){if(!touchMode)return 0;if(rxNotchW!==W){const e=$('rxpad').querySelector('[data-r=go]');if(e.offsetWidth){rxNotchW=W;rxNotchX=Math.max(0,Math.round(W-e.offsetLeft-e.offsetWidth-23))}}return rxNotchX}
/* the map's own marks (guide.js drawMiniMap): the bike, held on the rim when it is far, and the friend once they show */
function relaxMapMarks(at,rim,disc,q,ink,pu){const R=G.relax,b=R.bike,m=R.mate;
  if(!b.rider){const P=rim(at(b.x,b.y));ctx.save();ctx.translate(P.x,P.y);ctx.lineCap=ctx.lineJoin='round';for(const [w,c] of [[4.4,ink],[2,'#7fe0d8']]){ctx.lineWidth=w*q;ctx.strokeStyle=c;rxBikeIcon(q);ctx.stroke()}ctx.restore()}
  if(!m.seat&&(R.found||R.t>=RX_MAP.mate))disc(rim(at(m.x,m.y)),(R.found?3.6:4.6+1.4*pu)*q,'#ff9ad0')}
function rxBikeIcon(s){ctx.beginPath();ctx.arc(-5*s,2*s,3.4*s,0,TAU);ctx.moveTo(8.4*s,2*s);ctx.arc(5*s,2*s,3.4*s,0,TAU);ctx.moveTo(-5*s,2*s);ctx.lineTo(-1*s,-3*s);ctx.lineTo(4*s,-3*s);ctx.lineTo(5*s,2*s);ctx.moveTo(-1*s,-3*s);ctx.lineTo(0,2*s);ctx.lineTo(4*s,-3*s)}
/* the finding song is asked for once, when the friend is found (caveSong in ui.js plays it) */
function relaxSongDue(){const d=RXU.song;RXU.song=false;return d}
/* the flying song: once a game, at the first moment both are off the ground. It is fetched as soon as the friend is found; not there yet, it starts later in the same flight */
function relaxFlyDue(k){const R=G.relax,b=R.bike;if(RXU.flown||!R.found&&!b.mate||!longBuf(k)||!b.up||!b.rider||!b.mate||b.landing)return false;return RXU.flown=true}
/* ---- C1, C2 and C3: the owner's models (game/models/relax, three/riders.js) ----
   s: world units a metre (third person scales it down with the other bodies, vxBodyK). walkL, mateL: how far the boy and the girl go
   for one loop of Walk (two steps; hers for WalkSlow, Walk and WalkFast, each with the speed it is made for), cap: loops a second at
   most; wheelL: how far the bike goes for one loop of its wheels (two turns of a 0.16 m wheel), which is one turn of the cranks; backL:
   how far it rolls back for one push of his foot; girlRide: her Ride's loop in seconds.
   fade: how fast one clip gives way to another, turn: how fast a body turns to face its way, glide: how fast a jump in place (getting
   on or off, a step round a wall) is eased away; snap: a jump longer than this is not eased (the friend coming over from far away).
   px: pixels a unit in the flat views, the 2D art's own pixel (PS), so the models sit with the pixel art round them. */
const RX_MODEL={s:54,walkL:54,mateL:[['WalkSlow',22,32.5],['Walk',45,45],['WalkFast',88,59]],cap:2.7,/* the same for the clay ones: C1's walk and run, and hers */boyClay:[['Walk',34,34],['Run',113,57]],mateClay:[['WalkSlow',14,20.4],['Walk',28.4,28.4],['WalkFast',54,36],['Run',97,48.6]],wheelL:108.6,backL:20.4,girlRide:1.333,fade:7,turn:10,glide:8,snap:300,px:1/PS,/* Classic 2D lays the night over them: lit this much more there. Pixel 3D brightens its night for the land only, not for bodies, so they were the darkest thing in it (owner 2026-12-26: "make the riders brighter in Pixel 3D at night") */lift:2.1,lift3:3.2};
/* the clay ones take the light the right way round, so they need less of it */
const rxLift=()=>RXM.clay?W3.d3?1.7:1.15:W3.d3?RX_MODEL.lift3:RX_MODEL.lift;
const RXM={st:'',mod:null,rigs:null,paint:null,paintBad:false,layer:null,layerOk:false,cards:{}};
/* load them once, while the first screen speaks (the 3D module is the same one the 3D views load) */
async function relaxModels(){if(RXM.st&&RXM.st!=='failed')return;RXM.st='loading';
  try{const mod=await import(new URL(THREE_WORLD_URL,document.baseURI).href),ks=['bike','boy','girl'];
    /* in clay (owner 2027-01-01); the older models stay for when the clay can't come */
    if(clayHave())try{const bufs=await Promise.all(['clay-bike-wings-play.glb','clay-boy-play.glb','clay-girl-play.glb'].map(clayBytes)),rigs={};ks.forEach((k,i)=>rigs[k]=mod.parseRig(bufs[i],k,true));RXM.mod=mod;RXM.rigs=rigs;RXM.clay=true;RXM.st='ready';return}catch(e){console.warn('Clay models unavailable, the older ones come',e)}
    const bufs=await Promise.all(ks.map(k=>fetch(new URL(RELAX_MODELS[k],document.baseURI).href).then(r=>{if(!r.ok)throw new Error(k+': '+r.status);return r.arrayBuffer()})));
    const rigs={};ks.forEach((k,i)=>rigs[k]=mod.parseRig(bufs[i],k));RXM.mod=mod;RXM.rigs=rigs;RXM.st='ready'}
  catch(e){console.warn('Relax models unavailable, drawing the stand-ins',e);RXM.st='failed'}}
function relaxPainter(){if(RXM.paint||RXM.paintBad||RXM.st!=='ready')return RXM.paint;try{RXM.paint=RXM.mod.createRiderPainter(RXM.rigs)}catch(e){RXM.paintBad=true;console.warn('Relax models: no WebGL for the flat views',e)}return RXM.paint}
/* the 3D layer is made again when the graphics change: each new one gets the models */
function relaxLayer(){const L=FX3.layer;if(!L||typeof L.riders!=='function')return false;if(RXM.layer!==L){RXM.layer=L;try{RXM.layerOk=!!L.riders(RXM.rigs)}catch(e){RXM.layerOk=false;console.warn(e)}}return RXM.layerOk}
/* whether this view draws the models (and so leaves the stand-ins and the hero out) */
function relaxOwnView(VX){if(!G||!G.relax||RXM.st!=='ready'||!RXA.items.length)return false;return VX?relaxLayer():!!relaxPainter()}
/* ---- how they move: every value eased, so nothing jumps ----
   Each body has its shown place (the rules' place, plus a jump being eased away), its facing, its speed, and two layers of clips: lo (hips
   and legs) and up (back, head and arms). The weights of a layer add up to 1 and move toward their goals at fade. The bike's wheels turn
   with the ground it covers, its cranks while it is pedalled, and the boy's legs with the cranks. What the bike and both riders do
   together (tw: the turn, -1 left to 1 right; sw: the fast wobble; rv: rolling back) is eased once and shared, so all three lean as one.
   Gestures (RXA.g) play on the up layer only: ringing, waving and looking up while the legs go on. C1's are the player's (right click, Q,
   R), or his own when it is calm; C2's always answer what happens (rxGirlUp and the triggers in relaxAnim).
   The wings: folded, opening while the rules hold it down (fly.open), flapping (faster as it climbs), Landing by height near the ground,
   and closing once it has touched down. */
const RXA={run:null,items:[],bike:null,boy:null,girl:null,g:{boy:null,girl:null},lev:0,rang:0,gz:null,calm:0,calmAt:12,joy:0};
/* the parked bike: lean must match PARK.lean in three/bikestand.js (test-three checks it). lift, fold: how far into climbing on it is pulled upright
   and its stand goes up; kick, tip: how far into climbing off the stand goes down and the bike leans over; down, up: seconds the stand takes;
   k, damp, bounce: the lean's spring; brush: how close somebody passes to rock it; shrug: seconds of a wing shrug */
const RX_PARK={lean:.21,lift:.12,fold:.5,kick:.45,tip:.74,down:.32,up:.3,k:46,damp:2.2,bounce:.38,brush:15,shrug:1.1};
const RX_CLIP={bell:2,wave:3,look:3,cheer:1.6,laugh:2,land:.38,/* seconds of one turn of the sitting clip */sit:12},RX_WING={close:1.3,land:120,slow:.85,fast:2.1};
/* start a gesture of 'boy' or 'girl' after a moment (at): k is bell, wave or look */
function rxGest(who,k,at=0,quiet){RXA.g[who]={k,t:-at,d:who==='girl'?{wave:2.5,look:2.67,laugh:2,cheer:2}[k]:RX_CLIP[k]};if(!quiet)armRelax(who,k,at)}
const rxNear=r=>{const R=G.relax,m=R.mate,p=G.p;return m.seat||Math.hypot(p.x-m.x,p.y-m.y)<r};
/* C2 waves back: standing still for it when she is on foot */
function rxAnswer(k,at,quiet){if(!rxNear(320)||RXA.g.girl||RXA.m.girl)return;rxGest('girl',k,at,quiet);const m=G.relax.mate;if(k==='wave'&&!m.seat&&!m.sit&&!m.toSit)m.hold=at+RX_CLIP.wave*.8}
/* the bell (owner 2026-12-24, twice: "bell doesnt work on relax mode", "fix bell in bike not working"). It rang only when the thumb's clip got to its stroke,
   only once he sat, and through the limiter it shared with the loud ride. It rings now the moment it is asked for, on a line of its own to the speakers: a click
   (either button), B or the Bell button, riding, flying, climbing on or off, and by hand beside the parked bike. gap: milliseconds between two rings */
const RX_RING={gap:240,col:'#ffe2a0'};
function relaxBell(){const R=G&&G.relax;if(!R||G.mode!=='play')return false;const b=R.bike,p=G.p,at=performance.now();
  if(!b.rider&&(p.sit||Math.hypot(p.x-b.x,p.y-b.y)>RELAX.bike.reach)){relaxSay('The bell is on the bike');return false}
  if(at-(RXA.rang||-1e9)<RX_RING.gap)return false;RXA.rang=at;if(muted)relaxSay('The sound is off'+(touchMode?'':'. M turns it on'));rxRing();
  const x=b.x+Math.cos(b.a)*13,y=b.y+Math.sin(b.a)*13;for(const [to,m] of [[30,.4],[48,.65]])G.fx.push({k:'ring',x,y,r:8,to,t:m,m,c:RX_RING.col});
  if(b.rider&&!(b.mount>0)&&!b.off){const g=RXA.g.boy;if(!(g&&g.k==='bell'&&g.t<.9)){rxGest('boy','bell');RXA.g.boy.t=.42}}else RXA.lev=.21;
  rxAnswer('wave',.6,rxBellAnswer());return true}
/* Q: C1 waves; the friend, when near and not following yet, waves back and comes along (relaxCall), and later just waves back */
function relaxWave(){const R=G.relax,b=R.bike,busy=b.go||b.mount>0||b.off;if(relaxSitCall()){rxGest('boy','wave');rxGest('girl','wave',.45);return}if(relaxCall()==='follow'){if(!busy)rxGest('boy','wave');rxGest('girl','wave',.35);return}
  if(busy||RXA.g.boy&&RXA.g.boy.k==='wave')return;rxGest('boy','wave');rxAnswer('wave',.7)}
function relaxLook(){const R=G.relax,b=R.bike;if(b.go||b.mount>0||b.off||RXA.g.boy&&RXA.g.boy.k==='look')return;rxGest('boy','look');rxAnswer('look',.5)}
/* the height of the ground under the riders in the 3D views while they ride, eased (hills pass softly below in flight); null on foot */
const relaxGround=()=>RXA.run&&RXA.run===G.relax&&G.relax.bike.rider?RXA.gz:null;
function rxGround3(b,v,dt){const GR=RXM.mod&&RXM.mod.GROUND;if(!GR){RXA.gz=null;return}const h=(x,y)=>GR.wet(x,y)?GR.water:GR.stand(x,y),k=clamp(b.z/90,0,1);let g=h(b.x,b.y);
  // it looks a little ahead when it flies, so it rises before a hill, not in it
  if(k>0)for(const t of [.4,.9])g=Math.max(g,g+(h(b.x+Math.cos(b.a)*v*t,b.y+Math.sin(b.a)*v*t)-g)*k);
  if(RXA.gz===null||!b.rider&&!RXA.rode){RXA.gz=g}else{const r=g>RXA.gz?14+(3-14)*k:1.1+12.9*(1-k)*(1-k)*(1-k);RXA.gz+=(g-RXA.gz)*(1-Math.exp(-dt*r))}RXA.rode=!!b.rider}
const rxBody=()=>({init:false,x:0,y:0,z:0,rx:0,ry:0,rz:0,ox:0,oy:0,oz:0,yaw:0,v:0,lo:{w:{}},up:{w:{}},gw:0,us:{},ph:0,u:0,iu:0,lean:0,mode:''});
function rxFollow(B,x,y,z,dt,cut){if(!B.init){Object.assign(B,{init:true,x,y,z,rx:x,ry:y,rz:z,ox:0,oy:0,oz:0});return}
  const dx=x-B.rx,dy=y-B.ry,dz=z-B.rz,d=Math.hypot(dx,dy),jump=cut||d>Math.max(36,dt*700);
  if(d>RX_MODEL.snap){B.ox=B.oy=B.oz=0}else if(jump){B.ox-=dx;B.oy-=dy;B.oz-=dz}else if(dt>0)B.v+=(d/dt-B.v)*(1-Math.exp(-dt*8));
  B.rx=x;B.ry=y;B.rz=z;const k=Math.exp(-dt*RX_MODEL.glide);B.ox*=k;B.oy*=k;B.oz*=k;B.x=x+B.ox;B.y=y+B.oy;B.z=z+B.oz}
function rxTurn(B,goal,dt,rate){const d=((goal-B.yaw+Math.PI)%TAU+TAU)%TAU-Math.PI;B.yaw+=d*(1-Math.exp(-dt*rate))}
function rxBlend(B,goal,dt,fade=RX_MODEL.fade){const k=B.wInit?1-Math.exp(-dt*fade):1;B.wInit=true;let sum=0;
  for(const n of new Set([...Object.keys(B.w),...Object.keys(goal)])){const v=(B.w[n]||0)+((goal[n]||0)-(B.w[n]||0))*k;if(v<.002&&!(goal[n]>0))delete B.w[n];else{B.w[n]=v;sum+=v}}
  if(sum>0)for(const n in B.w)B.w[n]/=sum}
/* a layer's list for pose(): its own clips, with what the three do together (mix) over them, and a gesture over that; at(n) is a clip's place in its loop */
function rxAct(out,L,sfx,mix,at,gest=null,gw=0){let rest=1;for(const n in mix)rest-=mix[n];const add=(n,w)=>{if(w>.001)out.push([n+sfx,at(n),w])};
  for(const n in L.w)add(n,L.w[n]*rest*(1-gw));for(const n in mix)add(n,mix[n]*(1-gw));if(gest)add(gest,gw)}
/* her walk: the two clips made for the nearest speeds, and how long a step she takes there */
/* faster than the walk was made for (v0), the steps get longer as well as quicker, so the legs never whirr */
const rxLong=(l,v,v0)=>l*Math.pow(Math.max(1,v/v0),.6);
function rxStride(v,S=RXM.clay?RX_MODEL.mateClay:RX_MODEL.mateL){if(v<=S[0][1])return{w:{[S[0][0]]:1},l:S[0][2]};for(let i=1;i<S.length;i++)if(v<S[i][1]){const k=(v-S[i-1][1])/(S[i][1]-S[i-1][1]);return{w:{[S[i-1][0]]:1-k,[S[i][0]]:k},l:S[i-1][2]+(S[i][2]-S[i-1][2])*k}}const e=S[S.length-1];return{w:{[e[0]]:1},l:e[2]}}
/* what she does with her arms and her seat by herself: holds on when it is fast, climbing or landing, puts a hand up when it is lovely */
function rxGirlUp(b){if(b.fly)return b.landing?'RideHold':RXM.clay?b.glT>.8?'RideFly':['RideHandUp','RideFly','RidePoint'][Math.floor(G.t/5)%3]:'RideHandUp';if(b.tier)return'RideHold';return RXA.joy>0?'RideHandUp':'Ride'}
/* a gesture runs its time, eased in and out; returns the clip's name while it shows */
function rxGestStep(who,B,dt,name){const g=RXA.g[who];if(g){g.t+=dt;if(g.t>=g.d-.25||!name(g.k)){RXA.g[who]=null}else if(g.t>=0){B.gn=name(g.k);B.us[B.gn]=clamp(g.t/g.d,0,.999)}}
  const on=RXA.g[who]&&RXA.g[who].t>=0;if(!on&&B.gn&&B.us[B.gn]<.999)B.us[B.gn]=Math.min(.999,B.us[B.gn]+dt/3);B.gw+=((on?1:0)-B.gw)*(1-Math.exp(-dt*(on?9:6)));if(!on&&B.gw<.01){B.gw=0;B.gn=null}return B.gn}
function relaxAnim(dt){const R=G.relax,b=R.bike,m=R.mate,p=G.p,K=RX_MODEL;
  if(RXA.run!==R){Object.assign(RXA,{run:R,bike:Object.assign(rxBody(),{wu:0,cu:0,cr:0,fw:0,bank:0,ped:b.ped,pedT:0,tw:0,sw:0,rv:0,ru:0,fu:0,ff:0,wing:{w:{}},wm:'fold',ct:0,bell:0}),boy:rxBody(),girl:rxBody(),g:{boy:null,girl:null},m:{},free:0,lev:0,gz:null,rode:false,calm:0,calmAt:12,joy:0,met:false})}
  const A=RXA.bike,Y=RXA.boy,Gl=RXA.girl,e=r=>1-Math.exp(-dt*r),ride=!!b.rider,seat=!!m.seat,seated=ride&&!(b.mount>0)&&!(b.off&&b.offT>0);
  rxMoveStep(dt);const M=RXA.m;
  // the bike: rolls, steers, leans into turns with its riders (and on its stand when parked), pedalled or freewheeling
  rxFollow(A,b.x,b.y,b.z+bikeBob(b),dt,false);if(!A.yawSet){A.yaw=b.a;A.yawSet=true}rxTurn(A,b.a,dt,16);
  const air=b.z>0,back=ride&&b.v<-1,roll=air?b.v*.6:back?-A.v:A.v;rxGround3(b,b.v,dt);
  A.wu+=roll*dt/K.wheelL;if(b.ped!==A.ped){A.ped=b.ped;A.pedT=.15}else A.pedT-=dt;const ped=A.pedT>0&&seated&&!back;
  A.cr+=((ped?/* geared: 1.2, 1.5 and 1.9 turns a second at the three speeds */Math.max(.35,Math.min(2,.3+(air?b.v*.6:A.v)*.0053)):/* in the air he goes on pedalling softly: a still pose looked frozen on a phone (owner 2027-01-01) */air&&seated&&b.up&&!b.landing?.55:0)-A.cr)*e(5);A.cu+=A.cr*dt;A.fw+=((ped&&b.tier?1:0)-A.fw)*e(4);
  // climbing on and off and pushing back are made for the cranks at rest at the top of their turn: they come round to it
  if(!seated||back)A.cu+=(Math.ceil(A.cu-.02)-A.cu)*e(5);
  A.tw+=((ride&&!back?clamp(b.turnV/1.5,-1,1)*Math.min(1,Math.abs(b.v)/45):0)-A.tw)*e(7);A.sw+=((seated&&b.tier===2&&ped?1:0)-A.sw)*e(1.8);A.rv+=((back&&seated?1:0)-A.rv)*e(5);if(back)A.ru+=A.v*dt/K.backL;
  /* parked (owner 2026-12-22): the stand swings down as C1 climbs off, the bike tips over onto it, knocks once or twice and comes to rest, its bars
     dropped to the same side. Climbing on, he pulls it upright first and then the stand folds up. st: how far down the stand is, bank: a spring,
     stopped by the stand; pk: how parked the bars are. Standing there it stirs in the wind, rocks when somebody brushes past, and now and
     then shrugs its folded wings (RX_PARK) */
  {const Q=RX_PARK,on=b.mount>0?1-b.mount/RELAX.bike.on:1,of=b.off&&ride&&b.offT>0?b.offT/RELAX.bike.off:0,dry=!wetAt(b.x,b.y)&&!(M.bike&&rxFull(M.bike.k)),down=dry&&(!ride||on<Q.fold||of>Q.kick),lean=dry&&(!ride||on<Q.lift||of>Q.tip);
   if(A.st===undefined){A.st=A.pk=down?1:0;A.bank=lean?Q.lean:0;A.bv=0;A.shT=rnd(4,9)}
   const s0=A.st;A.st=clamp(A.st+(down?dt/Q.down:-dt/Q.up),0,1);if(s0<1&&A.st===1&&ride||s0===1&&A.st<1)A.clack=(A.clack||0)+1;A.pk+=((lean?1:0)-A.pk)*e(lean?6:9);
   const wind=typeof WV!=='undefined'?clamp(WV.wind||0,0,1.5):.3,rock=ride?0:.006*wind*(1+Math.sin(G.t*1.7)*Math.sin(G.t*.63+1));
   if(!ride&&!b.go)for(const [o,d] of [[p,p.moving&&!(p.lz>0)],[m,m.moving]]){const q=Math.hypot(o.x-b.x,o.y-b.y);if(d&&q<Q.brush){if(!A.near)A.bv-=.55;A.near=.6}}A.near=Math.max(0,(A.near||0)-dt);
   for(let h=dt;h>0;h-=1/120){const d=Math.min(h,1/120);A.bv+=((lean?Q.lean-rock:0)-A.bank)*Q.k*d;A.bv*=Math.exp(-d*(lean?Q.damp:Q.damp*3));A.bank+=A.bv*d;if(lean&&A.bank>Q.lean){A.bank=Q.lean;if(A.bv>.25&&A.st===1)A.knock=Math.min(1,A.bv);A.bv*=-Q.bounce}}
   A.shT-=ride?0:dt;if(A.shT<-Q.shrug)A.shT=rnd(9,17);A.sh=!ride&&A.shT<0?Math.sin(Math.PI*clamp(-A.shT/Q.shrug,0,1))*(.75+.25*Math.sin(-A.shT*17)):0}
  // the hop over the shore: nose up, then down; in the water it floats to the middle of its wheels, upright
  const wetB=!air&&!(b.hop>0)&&wetAt(b.x,b.y);A.wk=(A.wk||0)+((wetB?1:0)-(A.wk||0))*e(6);
  A.pit=(A.pit||0)+((ride?b.pitch+(b.hop>0?.26*Math.cos(Math.PI*bikeHop(b)):0):0)-(A.pit||0))*e(b.hop>0?14:8);
  const T1=Math.abs(A.tw),rv=A.rv*(1-T1),sw=A.sw*(1-T1)*(1-A.rv),mixB={TurnLeft:A.tw<0?T1:0,TurnRight:A.tw>0?T1:0,Reverse:rv,RideFastSway:sw};
  // the wings
  const wm=b.fly?b.up?(b.landing||b.vz<(A.wm==='land'?8:-6))&&b.z<RX_WING.land&&b.upT>1?'land':'fly':'open':A.wm==='fold'?'fold':'close';if(wm!==A.wm){if(wm==='close')A.ct=0;A.flap=null;A.wm=wm}if(wm==='close'){A.ct+=dt;if(A.ct>=RX_WING.close+.3)A.wm='fold'}
  A.ff+=((b.vz>30?1:0)-A.ff)*e(1.6);A.gl=(A.gl||0)+((b.up&&b.glT>0?1:0)-(A.gl||0))*e(1.5);A.fu+=dt*(RX_WING.slow+(RX_WING.fast-RX_WING.slow)*A.ff)*(1-.6*A.gl);
  const U=A.us;if(wm==='open')U.WingsOpen=clamp(b.flyT/RELAX.fly.open,0,.999);if(wm==='close')U.WingsClose=clamp(A.ct/RX_WING.close,0,.999);if(wm==='land')U.Landing=clamp(1-b.z/RX_WING.land,0,.98);
  if(wm==='fold'&&A.sh>0)U.WingsOpen=.3;
  A.nowing=M.bike&&M.bike.k==='WingsGone'?true:M.bike&&M.bike.k==='WingsGrow'||b.fly?false:A.nowing;if(A.nowing&&!M.bike)U.WingsGone=.999;
  rxBlend(A.wing,M.bike&&rxWing(M.bike.k)?{[M.bike.k]:1}:A.nowing&&wm==='fold'?{WingsGone:1}:wm==='fold'&&A.sh>0?{WingsFolded:1-.55*A.sh,WingsOpen:.55*A.sh}:wm==='open'?{WingsOpen:1}:wm==='fly'?{FlySlow:1-A.ff,FlyFast:A.ff}:wm==='land'?{Landing:1}:wm==='close'?{WingsClose:1}:{WingsFolded:1},dt,5);
  // the gestures: his own when it has been calm for a while, hers to answer him or what she sees
  const calm=seated?b.tier===0&&!back&&T1<.3&&(b.v>30||air):!ride&&!b.go&&!p.moving&&!(p.lz>0);if(calm&&!RXA.g.boy)RXA.calm+=dt;else RXA.calm=0;
  if(RXA.calm>RXA.calmAt){RXA.calm=0;RXA.calmAt=rnd(12,22);if(ride&&seat&&!air&&Math.random()<.5)RXA.joy=rnd(3,5);else relaxLook()}RXA.joy=seat?Math.max(0,RXA.joy-dt):0;
  if(!RXA.met&&!m.follow&&Math.hypot(p.x-m.x,p.y-m.y)<300){RXA.met=true;rxAnswer('wave',.2)}
  const bg=rxGestStep('boy',Y,dt,k=>!ride?{wave:'Wave',look:'LookUp',cheer:RXM.clay?'Cheer':'Wave',laugh:RXM.clay?'Laugh':'Wave'}[k]:seated?{bell:'RideBell',wave:'RideWave',look:'RideLookUp'}[k]:null),gg=rxGestStep('girl',Gl,dt,k=>b.mateT>0?null:seat?{wave:'RideHandUp',look:'RideLookUp'}[k]:{wave:'WaveBack',look:'LookUp',laugh:RXM.clay?'Laugh':'WaveBack'}[k]);
  if(RXA.lev>0&&(RXA.lev+=dt/RX_CLIP.bell)>=1)RXA.lev=0;A.bell=bg==='RideBell'?Y.us.RideBell:RXA.lev;/* by hand: the lever alone */
  const gz=ride&&RXA.gz!==null?RXA.gz:undefined,bact=[['Wheels',A.wu,1],['Cranks',A.cu,1],['Bell',A.bell,1]];
  {let rest=1;for(const n in mixB){rest-=mixB[n];if(mixB[n]>.001)bact.push([n+':b',n==='Reverse'?A.ru:A.cu,mixB[n]])}if(rest>.001)bact.push(['Idle:b',0,rest*(1-A.pk)],['Parked:b',0,rest*A.pk]);bact.push(['Stand',.999*relaxSoft(A.st),1]);for(const n in A.wing.w)bact.push([n+':w',U[n]!==undefined?U[n]:n==='WingsFolded'?0:A.fu,A.wing.w[n]]);
   /* one of its own moves over all that */const q=M.bike&&!rxWing(M.bike.k)?M.bike:null;if(q)A.mk=q.k;A.mw=(A.mw||0)+((q?1:0)-(A.mw||0))*e(q&&q.t<.1?30:8);if(A.mw>.01&&A.mk){const all=rxFull(A.mk);for(const a of bact)if(all?!/:w$/.test(a[0]):/:b$/.test(a[0]))a[2]*=1-A.mw;bact.push([all?A.mk:A.mk+':b',U[A.mk]===undefined?.999:U[A.mk],A.mw])}}
  const bike={k:'bike',id:'bike',grp:'bike',x:A.x,y:A.y,z:A.z,yaw:A.yaw,pitch:A.pit,/* to its left, onto the stand */bank:-A.bank,s:K.s,gz,sink:RX_SINK.bike*A.wk,wet:A.wk>.5,moving:A.v>12,act:bact};
  // the boy: climbing on or off, on the saddle with his legs on the pedals (or both out, coasting fast), or on foot, leaning into a heavy start
  const ym=ride?'ride':'foot';Y.cut=Y.mode!==ym&&Y.init;Y.mode=ym;
  if(ride)rxFollow(Y,b.x,b.y,b.z+bikeBob(b),dt,Y.cut);else rxFollow(Y,p.x,p.y,p.lz||0,dt,Y.cut);
  if(!Y.yawSet){Y.yaw=p.face||0;Y.yawSet=true}rxTurn(Y,ride?A.yaw:(p.face||0),dt,ride?16:K.turn);Y.iu+=dt/2;
  const up=!ride&&(airborne(p)||p.jcT>0),ww=ride||p.sit?0:clamp(Y.v/22,0,1);const ys=RXM.clay?rxStride(Y.v,K.boyClay):null;if(!ride&&!up)Y.ph+=Math.min(K.cap,ys?Y.v/rxLong(ys.l,Y.v,113):Y.v/rxLong(K.walkL,Y.v,76))*dt;Y.tt=(Y.tt||0)+dt;Gl.tt=(Gl.tt||0)+dt;
  if(b.mount>0)Y.us.ClimbOn=clamp(1-b.mount/RELAX.bike.on,0,.999);else if(Y.us.ClimbOn!==undefined&&seated)Y.us.ClimbOn=.999;if(b.off&&ride)Y.us.ClimbOff=clamp(b.offT/RELAX.bike.off,0,.999);else if(!ride&&Y.us.ClimbOff!==undefined)Y.us.ClimbOff=.999;
  Y.free=seated&&!ped&&!air&&b.v>RELAX.bike.top*1.15&&!b.off?1:0;
  const ysk=ride?RX_SINK.bike*A.wk:rxSink(Y,p,dt);if(ride)Y.dk=Y.wk=0;const ysw=ride?0:Y.dk;
  Y.sk=(Y.sk||0)+((p.sit>0&&!ride?1:0)-(Y.sk||0))*e(p.sit>0?5:8);Y.st=(Y.st||0)+dt/RX_CLIP.sit;
  const yg=!ride&&p.sit>0?{Sit:1}:!ride?ysw>.5?{Swim:Y.go,Tread:1-Y.go}:{Walk:ww,Idle:1-ww}:b.mount>0?{ClimbOn:1}:b.off&&b.offT>0?{ClimbOff:1}:Y.free?{LegsOut:1}:{Ride:1-A.fw,RideFast:A.fw};
  if(ys&&yg.Walk){const w=yg.Walk;delete yg.Walk;for(const n in ys.w)yg[n]=ys.w[n]*w}
  // his jump (three/ridermoves.js): the crouch, then the clip follows his rise and fall, and after it the knees take the landing (longer than the rules' own, so it is seen)
  if(ride)Y.jT=0;else if(up){const u=p.jcT>0?.15*(1-p.jcT/JUMP.crouch):.15+.6*clamp((JUMP.v-(p.lv||0))/(2*JUMP.v),0,1);Y.us.Jump=clamp(u,0,.75);Y.jT=RX_CLIP.land}else if(Y.jT>0){Y.jT-=dt;Y.us.Jump=clamp(1-.25*Y.jT/RX_CLIP.land,0,.999)}
  const jw=ride?0:up?1:clamp(Y.jT/RX_CLIP.land*1.6,0,1)*(1-.65*ww);if(jw>0){for(const n in yg)yg[n]*=1-jw;yg.Jump=jw}
  const yf=up||Y.jT>0?20:Y.sk>.02?4.6:undefined;
  // hands off the bar when they glide or cruise calmly high up (owner 2027-01-01: "hands free for flying"), and the moves of the panel
  RXA.free=RXM.clay&&seated&&air&&b.up&&!b.landing&&b.vz<30&&T1<.45?RXA.free+dt:0;const yq=M.boy,yf2=yq?9:yf;rxBlend(Y.lo,yq&&!yq.up?{[yq.k]:1}:yg,dt,yf2);rxBlend(Y.up,yq?{[yq.k]:1}:RXA.free>(b.glT>0?.8:3)?{RideNoHands:1}:yg,dt,yf2);
  Y.lean+=((!ride&&p.moving&&!up&&!(ysw>.5)?1-relaxSoft(p.rxU||0):0)-Y.lean)*e(7);
  const yAt=n=>Y.us[n]!==undefined?Y.us[n]:RX_SECS[n]?Y.tt/RX_SECS[n]:n==='Swim'?Y.su:n==='Sit'?Y.st:n==='Tread'?Y.tu:n==='Walk'||n==='Run'?Y.ph:n==='Idle'?Y.iu:n==='LegsOut'?Y.iu*2:n==='Reverse'?A.ru:A.cu,yact=[];rxAct(yact,Y.lo,':lo',mixB,yAt);rxAct(yact,Y.up,':up',mixB,yAt,bg,Y.gw);
  const boy={k:'boy',id:'boy',grp:ride&&Math.hypot(Y.ox,Y.oy)<30?'bike':'boy',x:Y.x,y:Y.y,z:Y.z,yaw:Y.yaw,pitch:ride?A.pit:-.13*Y.lean,bank:0,s:K.s,gz,sink:ysk,wet:!ride&&Y.wk>.5,moving:Y.v>12,act:yact};
  // the girl: on the child seat, climbing on or off it (three/ridermoves.js, from the side she stands on), or on foot at the walk her speed asks for
  const gm=seat?'seat':'foot';Gl.cut=Gl.mode!==gm&&Gl.init;Gl.mode=gm;const gs=m.side>0?'L':'R',gc=seat&&b.mateT>0?(b.mateOff?'ClimbOff':'ClimbOn')+gs:'';if(gc)Gl.us[gc]=clamp(1-b.mateT/(b.mateOff?RELAX.mate.off:RELAX.mate.on),0,.999);else for(const n in Gl.us)if(/^Climb/.test(n))Gl.us[n]=.999;
  if(seat)rxFollow(Gl,b.x,b.y,b.z+bikeBob(b),dt,Gl.cut);else rxFollow(Gl,m.x,m.y,0,dt,Gl.cut);
  const ga=seat?A.yaw:(m.dx||m.dy)?Math.atan2(m.dy,m.dx):Gl.yaw;if(!Gl.yawSet){Gl.yaw=ga;Gl.yawSet=true}rxTurn(Gl,ga,dt,seat?16:K.turn*.7);
  const gw=seat||m.sit?0:clamp(Gl.v/16,0,1),st=rxStride(Gl.v);Gl.ph+=Math.min(K.cap,Gl.v/rxLong(st.l,Gl.v,RXM.clay?97:88))*dt;Gl.u+=dt/K.girlRide;Gl.iu+=dt/2;
  const gsk=seat?RX_SINK.bike*A.wk:rxSink(Gl,m,dt);if(seat)Gl.dk=Gl.wk=0;
  Gl.sk=(Gl.sk||0)+((m.sit>0?1:0)-(Gl.sk||0))*e(m.sit>0?5:8);Gl.st=(Gl.st===undefined?.37:Gl.st)+dt/(RX_CLIP.sit*1.13);
  let go;if(gc)go={[gc]:1};else if(m.sit>0)go={Sit:1};else if(seat)go={[rxGirlUp(b)]:1};else if(Gl.dk>.5)go={Swim:Gl.go,Tread:1-Gl.go};else{go={Idle:1-gw};for(const n in st.w)go[n]=st.w[n]*gw}const gf=gc?14:seat?4:Gl.sk>.02?4.6:K.fade;{const q=M.girl;if(q)go={[q.k]:1};rxBlend(Gl.lo,go,dt,q?9:gf);rxBlend(Gl.up,go,dt,q?9:gf)}
  const mixG=seat?{TurnLeft:mixB.TurnLeft,TurnRight:mixB.TurnRight,Reverse:rv,RideHoldSway:sw}:{},gAt=n=>(n===gg||/^Climb/.test(n)||Gl.old&&Gl.old.has(n))&&Gl.us[n]!==undefined?Gl.us[n]:RX_SECS[n]?Gl.tt/RX_SECS[n]:n==='Swim'?Gl.su:n==='Sit'?Gl.st:n==='Tread'?Gl.tu:/^Walk|^Run$/.test(n)?Gl.ph:n==='Idle'?Gl.iu:n==='RideHoldSway'?A.cu/4:n==='RideHold'?Gl.u*2:Gl.u,gact=[];
  rxAct(gact,Gl.lo,':lo',mixG,gAt);rxAct(gact,Gl.up,':up',mixG,gAt,gg,Gl.gw);
  const girl={k:'girl',id:'girl',grp:seat&&Math.hypot(Gl.ox,Gl.oy)<20?'bike':'girl',x:Gl.x,y:Gl.y,z:Gl.z,yaw:Gl.yaw,pitch:seat?A.pit:0,bank:0,s:K.s,gz:seat?gz:undefined,sink:gsk,wet:!seat&&Gl.wk>.5,moving:Gl.v>12,act:gact};
  RXA.items=[bike,boy,girl]}
/* the flat views: one group drawn by the painter where it stands, its shadow on the ground under it */
function relaxPaintGroup(o){const P=relaxPainter(),S=RX_MODEL.s,list=RXA.items.filter(it=>it.grp===o.grp);if(!P||!list.length)return;const L=list[0];
  ctx.save();ctx.globalAlpha=clamp(1-(L.z||0)/600,.25,1);shadow(L.x,L.y,L.k==='bike'?16:L.k==='boy'?9:8);ctx.restore();
  /* the open wings need a wider picture */const big=RXA.bike.wm!=='fold',vw=(big?3.6:1.8)*S,vh=(big?3.2:2.3)*S,cx=L.x,cy=L.y-(L.z||0)-.55*S,cv=P.draw(list,cx,cy,vw,vh,RX_MODEL.px,rxLift()),l=cx-vw/2,t=cy-vh/2,/* in the water, only what is above it shows */vis=L.wet?clamp((L.y+2-t)/vh,.05,1):1;if(L.wet&&!reduced)ripple({x:L.x,y:L.y+WADE-3});
  // Pixel 3D stands bodies up as cards (effects3d.js w3Boss): each group gets a canvas of its own, as the cards are drawn later
  if(W3.d3){let c=RXM.cards[o.grp];if(!c)c=RXM.cards[o.grp]=document.createElement('canvas');if(c.width!==cv.width||c.height!==cv.height){c.width=cv.width;c.height=cv.height}
    const g=c.getContext('2d');g.clearRect(0,0,c.width,c.height);g.drawImage(cv,0,0);if(vis<1)g.clearRect(0,c.height*vis,c.width,c.height);W3.cards.push({canvas:c,q:[l,t,l+vw,t,l+vw,t+vh,l,t+vh],footY:L.y,dynamic:true,body:true});return}
  ctx.save();ctx.imageSmoothingEnabled=false;ctx.drawImage(cv,0,0,cv.width,cv.height*vis,l,t,vw,vh*vis);ctx.restore()}
/* voxel and third person: the riders for the 3D world (three/world.js), at the bodies' size in that view */
function relaxRiders3D(){if(!relaxOwnView(true))return null;const k=typeof vxBodyK==='function'?vxBodyK():1;const fp=relaxPov(),Y=RXA.boy;
  // first person: C1 without his head, facing the way he looks on foot, his arms up in front as he walks (three/riders.js firstPerson)
  return RXA.items.map(it=>Object.assign({},it,{s:it.s*k},fp&&it.k==='boy'?{yaw:G.p.bike||G.p.sit?it.yaw:RXC.yaw,fp:{walk:G.p.bike||G.p.sit||Y.dk>.5?0:clamp(Y.v/45,0,1)*(1-Y.gw),up:Y.gw}}:null))}
/* ---- every movement has its sound (owner 2026-12-20: "suitable sounds for all the listed animations"), made live with Web Audio on a
   bus of its own under the night song (RELAX_SND.foley):
   the bike: the tyres on the ground (dirt, grass, stone, planks with a thump at each board, water), the chain while the cranks turn
   (Pedal and Ride clips), a click at each push of a pedal, the freewheel ticking while it rolls unpedalled (Wheels), a brake squeak,
   the bell (rxRing, on its own line), his clothes and the seat as he climbs on, and the stand's clack when he is off. The boy: a step at each footfall of Walk, a breath each turn of
   RideFast, his clothes settling when he comes to rest (Idle). The girl: her lighter steps, the child seat creaking with her Ride, a
   hop when she climbs on. Flying: the feathers as the
   wings open and close, a beat at each flap, the wind by speed and height, a soft thump on landing. ---- */
const RXS={bus:null,nz:null,roll:null,chain:null,wind:null,was:null,tick:0,plank:0,brk:0};
function rxNoise(){if(RXS.nz)return RXS.nz;const n=ac.sampleRate*2,b=ac.createBuffer(1,n,ac.sampleRate),d=b.getChannelData(0);for(let i=0;i<n;i++)d[i]=Math.random()*2-1;return RXS.nz=b}
function rxLoop(type,f,q){const s=ac.createBufferSource(),fl=ac.createBiquadFilter(),g=ac.createGain();s.buffer=rxNoise();s.loop=true;fl.type=type;fl.frequency.value=f;fl.Q.value=q;g.gain.value=0;s.connect(fl).connect(g).connect(RXS.bus);s.start(0,Math.random()*1.5);return{s,f:fl,g}}
function rxStart(){try{RXS.bus=ac.createGain();RXS.bus.gain.value=RELAX_SND.foley;/* louder peaks are held, so they never crackle */const lim=ac.createDynamicsCompressor();lim.threshold.value=-10;lim.knee.value=8;lim.ratio.value=8;lim.attack.value=.003;lim.release.value=.15;RXS.bus.connect(lim).connect(mainOut());RXS.roll=rxLoop('bandpass',500,.8);RXS.chain=rxLoop('bandpass',3000,6);RXS.wind=rxLoop('lowpass',400,.6);RXS.was=null}catch(e){RXS.bus=null}}
function rxStop(){const B=RXS,bus=B.bus,old=[B.roll,B.chain,B.wind];B.bus=B.roll=B.chain=B.wind=null;B.was=null;if(!bus||!ac)return;try{bus.gain.setTargetAtTime(0,ac.currentTime,.08)}catch(e){}
  setTimeout(()=>{for(const o of old)try{o.s.stop()}catch(e){}try{bus.disconnect()}catch(e){}},500)}
function rxSet(L,gain,freq){if(!L)return;const t=ac.currentTime;L.g.gain.setTargetAtTime(Math.max(0,gain),t,.08);if(freq)L.f.frequency.setTargetAtTime(freq,t,.1)}
/* one burst of filtered noise, its filter swept from f0 to f1 */
function rxHiss(type,f0,f1,q,dur,vol,att=.004,at=0){if(!RXS.bus||!(vol>0))return;try{const t=ac.currentTime+at,s=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain();s.buffer=rxNoise();f.type=type;f.Q.value=q;
  f.frequency.setValueAtTime(f0,t);f.frequency.exponentialRampToValueAtTime(Math.max(20,f1),t+dur);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol,t+att);g.gain.exponentialRampToValueAtTime(.0001,t+dur);
  s.connect(f).connect(g).connect(RXS.bus);s.start(t,Math.random()*1.5);s.stop(t+dur+.05)}catch(e){}}
/* one tone gliding from f0 to f1, through a band filter at bp when given */
function rxTone(type,f0,f1,dur,vol,att=.004,at=0,bp=0){if(!RXS.bus||!(vol>0))return;try{const t=ac.currentTime+at,o=ac.createOscillator(),g=ac.createGain();o.type=type;o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(Math.max(20,f1),t+dur);
  g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol,t+att);g.gain.exponentialRampToValueAtTime(.0001,t+dur);let end=o;if(bp){const f=ac.createBiquadFilter();f.type='bandpass';f.frequency.value=bp;f.Q.value=3;o.connect(f);end=f}
  end.connect(g).connect(RXS.bus);o.start(t);o.stop(t+dur+.05)}catch(e){}}
/* a bicycle bell: a push of the thumb and its way back, five quick strikes each on a small steel dome, two of whose notes lie so close that they shimmer.
   [pitch, how loud, seconds it rings on]. It has its own line to the speakers, over the song and the ride, and needs nothing else to be running */
const RX_BELL=[[1730,.2,1.1],[2050,.3,1.6],[2063,.2,1.4],[4870,.16,.7],[8100,.05,.3]],RX_STRIKES=[0,.045,.09,.135,.18,.33,.375,.42,.465,.51];
function rxRing(){audioOn();if(!ac||muted)return false;try{const t=ac.currentTime+.01,out=ac.createGain(),n=RX_STRIKES.length;out.gain.value=RELAX_SND.bell;out.connect(mainOut());let last=null;
  for(const [f,v,d] of RX_BELL){const o=ac.createOscillator(),g=ac.createGain(),q=g.gain;o.type='sine';o.frequency.value=f;q.setValueAtTime(.0001,t);RX_STRIKES.forEach((s,i)=>{const k=v*(i%5?.85:1),e=i<n-1?RX_STRIKES[i+1]:s+d;q.linearRampToValueAtTime(k,t+s+.003);q.exponentialRampToValueAtTime(i<n-1?k*.45:.0001,t+e)});
    o.connect(g).connect(out);o.start(t);o.stop(t+RX_STRIKES[n-1]+d+.05);if(d>1.5)last=o}
  if(last)last.onended=()=>{try{out.disconnect()}catch(e){}};(window.__soundLog=window.__soundLog||[]).push('bike_bell');return true}catch(e){return false}}
const rxFeathers=on=>{for(let i=0;i<5;i++)rxHiss('bandpass',on?900+i*260:2000-i*240,on?1300+i*260:1500-i*200,1.2,.2,.09*RELAX_SND.fly,.07,i*.13)};
const rxFlap=v=>{v*=RELAX_SND.fly;rxHiss('bandpass',420,190,.8,.34,.24*v,.1);rxHiss('highpass',2600,1800,.7,.16,.018*v,.05,.04)};
const rxStand=()=>{rxHiss('bandpass',2600,1900,3,.05,.1,.002);rxTone('triangle',150,70,.08,.05,.002,.015)};
const rxCreak=(v=1,at=0)=>rxTone('sawtooth',175,128,.14,.03*v,.012,at,900);
const rxHop=(at=0)=>{if(at)rxRustle();rxCreak(1,at);rxCreak(.8,at+.12);rxTone('sine',120,70,.1,.05,.004,.1)};
const rxWhoosh=()=>rxHiss('bandpass',260,1700,1.1,.95,.36*RELAX_SND.fly,.28);
const rxThump=v=>{rxTone('sine',95,45,.3,.45*v,.004);rxHiss('lowpass',500,180,.7,.16,.28*v)};
const rxSqueak=()=>{rxTone('sine',2380,2160,.34,.02,.03);rxTone('sine',2390,2180,.3,.012,.03,.01)};
const rxBreath=i=>rxHiss('bandpass',i%2?1150:780,i%2?1500:560,1.1,.36,.03*RELAX_SND.ride*.5,.1);
const rxClick=on=>{if(!RXS.bus)return;rxHiss('bandpass',3200,2800,2,.02,.07,.001);rxTone('triangle',on?1500:950,on?1450:900,.05,.03,.002)};
const rxRustle=()=>rxHiss('bandpass',2600,1500,.7,.32,.03,.06);
/* footsteps at a Walk clip's footfalls (u .1 and .6), on the ground's own sound (ui.js playStep), lighter than a hero's */
function rxSteps(B,was,vol,side){const s0=Math.floor((was-.1)*2),s1=Math.floor((B.ph-.1)*2);if(s1===s0||!((B.lo.w.Walk||0)+(B.lo.w.WalkSlow||0)+(B.lo.w.WalkFast||0)>.4))return;
  const g=G.w.ground[idx(clamp(B.x/T|0,0,MW-1),clamp(B.y/T|0,0,MH-1))]||0,set=STEP_OF[g]||'dirt';playStep(set,STEP_VOL[set]*vol,{side:s1%2?1:-1})}
const rxGround=(x,y)=>STEP_OF[G.w.ground[idx(clamp(x/T|0,0,MW-1),clamp(y/T|0,0,MH-1))]||0]||'dirt';
/* the tyres' sound on each ground: how loud, the filter's centre (and how much it rises with speed) */
const RX_ROLL={dirt:[1,480,1],dirtv2:[.8,380,.8],stone:[1.2,1100,2],wood:[1.1,700,1],water:[1.4,1500,.5]};
function relaxSound(dt){const on=!!(G&&G.relax&&ac&&!muted&&G.mode==='play'&&RXA.bike);if(!on){if(RXS.bus)rxStop();return}if(!RXS.bus){rxStart();if(!RXS.bus)return}
  const R=G.relax,b=R.bike,m=R.mate,p=G.p,A=RXA.bike,Y=RXA.boy,Gl=RXA.girl,air=b.z>0,K=RX_MODEL;
  const idle=Y.lo.w.Idle||0,w=RXS.was||{rider:b.rider,seat:m.seat,fly:b.fly,up:b.up,off:b.off&&b.offT>0,fu:A.fu,v:b.v,cu:A.cu,ph:Y.ph,gph:Gl.ph,gu:Gl.u,idle,lz:0};
  if(b.rider&&!w.rider){rxRustle();rxCreak(.9,RELAX.bike.on*.8)}for(;A.clack>0;A.clack--)rxStand();if(A.knock>0){rxTone('triangle',210,95,.07,.05*A.knock,.002);A.knock=0}if(b.off&&b.offT>0&&!w.off)rxRustle();if(m.seat&&!w.seat)rxHop(b.mateT>0?.6*RELAX.mate.on:0);if(!m.seat&&w.seat)rxTone('sine',105,58,.09,.045,.004);
  if(b.fly&&!w.fly)rxFeathers(true);if(b.up&&!w.up)rxWhoosh();if(!b.fly&&w.up){rxThump(.45*RELAX_SND.fly*.8);rxFeathers(false)}
  if(b.up&&Math.floor(A.fu)!==Math.floor(w.fu)&&(A.wm==='fly'||b.z>30))rxFlap(.55+.45*A.ff);
  // the tyres, the planks, the chain and the pedals, the freewheel, the brake
  const gs=rxGround(A.x,A.y),RL=RX_ROLL[gs]||RX_ROLL.dirt,v=air||b.hop>0?0:A.v,k=Math.min(1.6,v/180),RV=RELAX_SND.ride;
  rxSet(RXS.roll,v>4?.1*RV*Math.pow(k,.8)*RL[0]:0,RL[1]+v*RL[2]);
  if(gs==='wood'&&v>20){RXS.plank+=v*dt;if(RXS.plank>T){RXS.plank-=T;rxTone('sine',130,80,.07,.06*k+.02)}}else RXS.plank=0;
  rxSet(RXS.chain,A.cr>.05?.03*RV*Math.min(1.5,A.cr/1.2):0,2600+A.cr*700);
  if(A.cr>.2&&Math.floor(A.cu*2)!==Math.floor(w.cu*2))rxHiss('bandpass',2100,1700,4,.03,.035*RV);
  if(b.rider&&!air&&v>25&&A.cr<.15){RXS.tick+=Math.min(24,v/K.wheelL*2*12)*dt;let i=0;while(RXS.tick>=1){RXS.tick--;rxHiss('highpass',6200,5200,1,.012,.025*RV,.001,i++*.012)}}else RXS.tick=0;
  RXS.brk-=dt;if(b.rider&&!air&&dt>0&&(b.v-w.v)/dt<-90&&b.v>35&&RXS.brk<=0){rxSqueak();RXS.brk=1.5}
  // the hop over the shore, and the splash or the step it lands with; a stroke of the arms as they swim
  // none of it in the air: water is heard only by who touches it. Coming down on water splashes
  if(!air&&(b.hop>0!==!!w.hop||!b.fly&&w.up&&wetAt(b.x,b.y)))jumpSound(p,b.hop>0,wetAt(b.x,b.y));if(!b.rider&&Y.dk>.5&&Y.go>.4&&Math.floor(Y.su*2)!==Math.floor(w.su*2))playStep('water',STEP_VOL.water*.45,{});
  // the boy: a breath each crank turn when pedalling hard, his steps, settling when he stops, the game's own jump sounds
  if(A.fw>.6&&A.cr>.4&&Math.floor(A.cu)!==Math.floor(w.cu))rxBreath(Math.floor(A.cu));
  if(!b.rider&&!(p.lz>0))rxSteps(Y,w.ph,.6);
  if(idle>.9&&w.idle<=.9&&!b.rider)rxRustle();
  // the girl: her steps (quieter away from you), the seat creaking as she sways while it moves
  {const d=Math.hypot(Gl.x-Y.x,Gl.y-Y.y);if(!m.seat&&d<600&&!(air&&rxGround(Gl.x,Gl.y)==='water'))rxSteps(Gl,w.gph,.45*(1-d/600))}
  if(m.seat&&(A.v>40||air)&&Math.floor(Gl.u)!==Math.floor(w.gu)&&Math.random()<.65)rxCreak(.8);
  // the air: rushing past when fast, and all round when flying, more the higher it goes
  /* gliding, it is the air alone: a little more of it, and higher, swelling slowly */
  {const gl=air?(A.gl||0)*(1+.25*Math.sin(G.t*.9)):0;rxSet(RXS.wind,air?RELAX_SND.fly*(.05+.13*Math.min(1,b.v/240)+.06*Math.min(1,b.z/460)+.06*gl):b.rider?.05*RV*Math.max(0,Math.min(1.2,(A.v-110)/160)):0,320+b.v*1.6+(air?b.z*.6+260*gl:0))}
  RXS.was={hop:b.hop>0,su:Y.su||0,rider:b.rider,seat:m.seat,fly:b.fly,up:b.up,off:b.off&&b.offT>0,fu:A.fu,v:b.v,cu:A.cu,ph:Y.ph,gph:Gl.ph,gu:Gl.u,idle,lz:p.lz||0}}
/* once a frame (ui.js tick): the far view eases, the bodies move (paused: they hold still), and their sounds follow */
function relaxTick(dt){if(!G||!G.relax){if(RXS.bus)rxStop();RXU.far=0;return}relaxPad();const run=(G.mode==='play'?dt:0)*exSlow();
  rxViewStep(run);
  RXU.far+=((RXU.farOn?1:0)-RXU.far)*(reduced?1:Math.min(1,dt*RX_FAR.ease));
  try{exAs(()=>{relaxAnim(run);relaxSound(run)});exTick(run)}catch(err){if(!window.__relaxErr){window.__relaxErr=err.message;console.error(err)}}}
