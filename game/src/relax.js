/* Relax mode, the page side (owner request 2026-12-20). The rules are in game.js (RELAX, relaxUpdate, relaxRide, relaxCall); this file
   is the first screen with its spoken line, the keys, the hints, the map, the far view (V), the flashlight (F), and how C1 (the boy),
   C2 (the girl) and C3 (the bike) are drawn in Classic 2D, Pixel 3D and voxel (third person too). They are the owner's models
   (game/models/relax, three/riders.js) with their own clips, eased so every move is smooth (RXA); until the models load, or with no
   WebGL, stand-ins are drawn: the bike in lines and blocks, the boy as the chosen hero, the girl as a villager. Every movement has its
   sound (RXS). Sound levels are RELAX_SND; ui.js and weather.js read them for the night song, the finding song and the ambience. */
const RELAX_TXT={parts:['When things get too tough,',' it\'s best to chill out,',' relax,',' and think about how far you\'ve come so far.'],at:[300,2300,3900,4800],go:'Continue',back:'Go back',buttons:7000};
/* how loud, as a share of full: the night song sits well over the ambience, weather and waterfall (owner: "the song is more louder") */
const RELAX_SND={night:.5,found:.45,amb:.4,voice:1.1,foley:.6};
/* the page's own relax state: the intro's timers, the hint on screen and a message after a cue */
const RXU={timers:[],src:null,hint:'',ha:0,say:null,msg:null,song:false,rideAt:-99,farOn:false,far:0,mapSeen:false};
/* the far view (V, owner 2026-12-20): the camera pulls back to zoom of its usual closeness; in third person it stands tp times further
   back and tpUp higher. It eases in and out at ease a second */
const RX_FAR={zoom:.45,tp:1.3,tpUp:70,ease:3};
/* the map: the friend shows on it after mate seconds of play without finding them (owner: 30 minutes); span is how many tiles it shows */
const RX_MAP={mate:1800,span:56,spanSmall:40};
/* ---- the first screen: dark, white words, the line spoken, then Continue or Go back ---- */
function relaxIntroOn(){const el=$('relaxin');return !!el&&!el.hidden}
function relaxIntro(){const el=$('relaxin');if(!el)return;audioOn();relaxIntroStop();relaxModels();
  const t=$('rxline');t.innerHTML=RELAX_TXT.parts.map(s=>'<span>'+esc(s)+'</span>').join('');const nav=$('rxnav');nav.classList.remove('on');
  el.hidden=false;el.classList.remove('on');void el.offsetWidth;el.classList.add('on');if(ac)frontStop(1.2);
  const sp=[...t.children];RELAX_TXT.at.forEach((ms,i)=>RXU.timers.push(setTimeout(()=>sp[i].classList.add('on'),ms)));
  RXU.timers.push(setTimeout(()=>{nav.classList.add('on');try{$('rxgo').focus({preventScroll:true})}catch(e){}},RELAX_TXT.buttons));
  RXU.timers.push(setTimeout(relaxVoice,250))}
function relaxIntroStop(){RXU.timers.forEach(clearTimeout);RXU.timers=[];const s=RXU.src;RXU.src=null;if(s&&ac)try{const now=ac.currentTime;s.g.gain.setTargetAtTime(0,now,.15);s.s.stop(now+.6)}catch(e){}}
/* the spoken line (tools/make_relax_voice.sh): it waits up to 4 s for its file if it has not loaded yet */
function relaxVoice(tries=0){if(!relaxIntroOn()||muted||!ac)return;const b=SOUND_BUF.an_relax;if(!b){if(tries<16)RXU.timers.push(setTimeout(()=>relaxVoice(tries+1),250));return}
  try{const s=ac.createBufferSource(),g=ac.createGain();s.buffer=b;g.gain.value=RELAX_SND.voice;s.connect(g).connect(ac.destination);s.start();RXU.src={s,g};(window.__soundLog=window.__soundLog||[]).push('relax_voice')}catch(e){}}
function relaxIntroClose(){relaxIntroStop();const el=$('relaxin');if(el){el.hidden=true;el.classList.remove('on')}}
function relaxBack(){relaxIntroClose();frontMusic();try{$('modes').querySelector('[data-m=relax]').focus({preventScroll:true})}catch(e){}}
function relaxBegin(){relaxIntroClose();hideModes();relaxRun(chosen);RXU.hint='';RXU.ha=0;RXU.say=RXU.msg=null;RXU.song=false;RXU.rideAt=-99;RXU.farOn=false;RXU.far=0;RXU.mapSeen=false;torchOn=false;RXA.run=null;relaxModels();setMode('play')}
function relaxIntroKey(ev){if(ev.code==='Escape'){relaxBack();return}if((ev.code==='Enter'||ev.code==='Space')&&$('rxnav').classList.contains('on')&&!ev.repeat){ev.preventDefault();const f=document.activeElement;if(f&&f.id==='rxback')relaxBack();else relaxBegin()}}
function initRelax(){const b=$('modes')&&$('modes').querySelector('[data-m=relax]');if(b)b.onclick=relaxIntro;const go=$('rxgo'),bk=$('rxback');if(go)go.onclick=relaxBegin;if(bk)bk.onclick=relaxBack}
/* ---- keys in play: E rides, F asks the friend to follow when they are near and is the flashlight otherwise, V the far view, M the
   sound (Space and Shift are read as held keys by relaxInput in game.js: on foot Space jumps; on the bike it pedals fast, three taps
   fly with the friend on, Shift comes down); everything else is quiet here ---- */
function relaxKey(ev){const c=ev.code;
  if(c==='KeyE'){const r=relaxRide();if(r==='on'){RXU.rideAt=G.relax.t;relaxTorch(true,true)}else if(r==='far')relaxSay('The bike is not close enough');return true}
  if(c==='KeyF'){if(!ev.repeat){const R=G.relax,m=R.mate,p=G.p;if(!m.follow&&Math.hypot(p.x-m.x,p.y-m.y)<=RELAX.mate.callR)relaxCall();else relaxTorch(!torchOn)}return true}
  if(c==='KeyV'){if(!ev.repeat)relaxFar();return true}if(c==='KeyM'){toggleSound();return true}
  if((c==='BracketLeft'||c==='BracketRight')&&tpWant())povSens(POV_SENS.k+(c==='BracketLeft'?-1:1)*POV_SENS.step,true);
  if(c==='Space'||c==='Tab')ev.preventDefault();return true}
function relaxSay(s){RXU.say={s,t:1.8}}
/* the flashlight: F turns it on and off in every view (outside relax mode it is the voxel view's only); getting on the bike turns it on */
function relaxTorch(on,auto){if(torchOn===on)return;torchOn=on;rxClick(on);if(!auto)relaxSay(on?'Flashlight on':'Flashlight off')}
/* V: the far view, and back */
function relaxFar(){RXU.farOn=!RXU.farOn;relaxSay(RXU.farOn?'Far view':'Normal view')}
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
const bikeBob=b=>b.z>0&&!reduced?Math.sin(G.t*2.1)*2.2*Math.min(1,b.z/40):0;
/* the things relax mode adds to the drawing list: the bike, the friend, and a small light over the friend until you find them. With the
   models, the flat views get one entry for each group drawn together (the bike with whoever sits on it, the boy and the girl on foot);
   voxel draws the models in the 3D world itself (relaxRiders3D) */
function relaxViews(VX){const R=G.relax;if(!R)return[];const b=R.bike,m=R.mate,p=G.p,out=[];
  if(relaxOwnView(VX)){if(!VX)for(const g of ['bike','boy','girl']){const L=RXA.items.find(it=>it.grp===g);if(L)out.push({relax:'model',grp:g,x:L.x,y:L.y,fz:0,az:0})}}
  else if(b.rider){const lift=p.fz||0;out.push({relax:'bike',x:p.x,y:p.y-.01,fz:lift,az:VX?0:lift*.8})}else out.push({relax:'bike',x:b.x,y:b.y,fz:0,az:0});
  if(!relaxOwnView(VX))out.push({relax:'mate',x:m.x,y:m.y+(m.seat?.01:0),fz:m.z,az:VX?0:m.z*.8+(m.seat?BIKE_K.seat2d:0)});
  if(!R.found)out.push({relax:'beacon',x:m.x,y:m.y-.02,fz:0,az:0});return out}
/* the player's own lift in the flat views: up in the air, and on the seat */
const relaxLift2D=o=>(o.fz||0)*.8+(o.bike?BIKE_K.seat2d:0);
/* how high a rider's hips sit in voxel (third person halves the bodies, so the seat comes down with them) */
const relaxSeatZ=()=>BIKE_K.seat*(typeof vxBodyK==='function'?vxBodyK():1);
const hexCss=c=>'#'+c.toString(16).padStart(6,'0');
function relaxDraw(o,VX){if(o.relax==='model'){relaxPaintGroup(o);return}if(o.relax==='bike'){if(VX)bikeVx(o);else bike2D(o)}else if(o.relax==='mate')relaxMateDraw(o,VX);else relaxBeacon(o,VX)}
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
function relaxMateDraw(o,VX){const m=G.relax.mate,a=(m.dx||m.dy)?Math.atan2(m.dy,m.dx):Math.PI/2;
  if(VX){const h=vxPerson(m,m.art,a,m.moving,0);if(m.seat)Object.assign(h,{seated:true,moving:false,anim:'idle',z:m.z+relaxSeatZ(),up:m.z,face:G.relax.bike.a});h.uid='relax-mate';W3.heroes.push(h);return}
  drawNpc({art:m.art,name:m.name,x:m.x,y:m.y,dx:m.seat?0:m.dx,dy:m.seat?1:m.dy,walk:m.walk,flash:0,r:9,quip:null,moving:m.moving})}
/* a soft light that drifts over the friend until you find them, so they can be seen from far away at night */
function relaxBeacon(o,VX){const t=G.t,z=62+Math.sin(t*1.6)*6,dx=Math.sin(t*.9)*7;
  if(VX){vxB(o.x+dx,o.y,z,3.2,0xffe7a8,1);vxB(o.x+dx,o.y,z,5.5,0xfff6d8,1);return}
  const y=o.y-z,g=ctx.createRadialGradient(o.x+dx,y,0,o.x+dx,y,26);g.addColorStop(0,'rgba(255,244,200,.95)');g.addColorStop(.25,'rgba(255,226,150,.55)');g.addColorStop(1,'rgba(255,220,140,0)');ctx.fillStyle=g;ctx.fillRect(o.x+dx-26,y-26,52,52)}
/* lights in the voxel view (the friend's light, the bike's lamp) and glows in the flat views */
function relaxLights(lights){const R=G.relax,b=R.bike,m=R.mate;if(!R.found)lights.push({x:m.x,y:m.y,z:64,col:'#ffe0a0',r:240,i:1.1});
  if(b.rider)lights.push({x:b.x+Math.cos(b.a)*24,y:b.y+Math.sin(b.a)*24,z:24+b.z,col:'#fff0c0',r:170,i:.8});
  // the flashlight: voxel has its own beam (vxLamp); Pixel 3D gets pools of light along where you face
  if(torchOn&&!(W3.f&&W3.f.iso)){const s=relaxTorchAt();for(const [d,r,i] of RX_TORCH.pools)lights.push({x:s.x+Math.cos(s.a)*d,y:s.y+Math.sin(s.a)*d,z:RX_TORCH.z+s.z,col:'#fff2cc',r,i})}}
function relaxGlows(glow,n){const R=G.relax,b=R.bike,m=R.mate;if(!R.found)glow(m.x,m.y-40,170,'255,225,160',(.35*n+.12).toFixed(2));if(b.rider)glow(b.x+Math.cos(b.a)*30,b.y+Math.sin(b.a)*30-(b.z*.8),110,'255,240,190',(.3*n).toFixed(2));
  if(torchOn){const s=relaxTorchAt();for(const [d,r,i] of RX_TORCH.pools)glow(s.x+Math.cos(s.a)*d,s.y+Math.sin(s.a)*d-s.z,r*.7,'255,244,214',(i*(.3*n+.05)).toFixed(2))}}
/* the flashlight's light: pools at d units ahead, r wide and i bright, from where the boy is shown and the way he faces; in Pixel 3D
   they are lights z units over the ground (low, so the pools read against the night) */
const RX_TORCH={pools:[[50,80,1.6],[112,100,1.4],[180,120,1.1]],z:14};
function relaxTorchAt(){const p=G.p,Y=RXA.boy;return Y&&Y.init?{x:Y.x,y:Y.y,z:Y.z||0,a:Y.yaw}:{x:p.x,y:p.y,z:p.fz||0,a:p.face||0}}
/* ---- the words on screen: one hint at the bottom, a short reply to a key, and a message when something good happens ---- */
function relaxHint(){const R=G.relax,b=R.bike,m=R.mate,p=G.p,dB=Math.hypot(p.x-b.x,p.y-b.y),dM=Math.hypot(p.x-m.x,p.y-m.y),near=!m.follow&&dM<RELAX.mate.callR;
  if(b.rider){if(b.landing)return b.landTo?'Finding a clear place to land':'Coming down';if(b.mate)return b.fly?'Hold Space to stay up · Shift to come down · E to land':'Tap Space 3 times to fly · E to get off';
    if(near)return'Press F to ask your friend to follow';if(m.follow)return'Slow down next to your friend so they can hop on';
    return R.t-RXU.rideAt<7?'Look for your friend · Hold Space to pedal fast · E to get off':''}
  if(dB<RELAX.bike.reach)return m.follow?'Press E to ride together':'Press E to ride';
  if(near)return'Press F to ask your friend to follow';if(m.follow)return'Walk back to the bike together';
  return R.t<8?'Take a walk. A bike is waiting nearby':R.t<16?'Space to jump · F for the flashlight · V to see further':''}
function relaxCues(){const R=G.relax;if(!R||!R.cue)return;const c=R.cue;R.cue=null;
  if(c==='found'){RXU.msg={s:'You found your friend',t:5,m:5};RXU.song=true}else if(c==='together')RXU.msg={s:'Ride together',t:3.5,m:3.5}}
let relaxHudT=0;
function relaxHud(){const now=performance.now(),dt=Math.min(.1,(now-(relaxHudT||now))/1000);relaxHudT=now;relaxCues();
  const want=G.mode==='play'?relaxHint():'';if(want!==RXU.hint){RXU.ha=Math.max(0,RXU.ha-dt*3);if(RXU.ha<=0)RXU.hint=want}else RXU.ha=Math.min(1,RXU.ha+dt*1.6);
  ctx.setTransform(dpr,0,0,dpr,0,0);ctx.textAlign='center';ctx.textBaseline='middle';ctx.shadowColor='rgba(0,0,0,.85)';ctx.shadowBlur=6;
  const small=W<640,line=(s,y,px,a,wt=500)=>{if(!s||a<=.01)return;ctx.globalAlpha=a;ctx.font=wt+' '+px+'px "Alegreya",serif';ctx.fillStyle='#ffffff';ctx.fillText(s,W/2,y)};
  line(RXU.hint,H-(small?36:52),small?15:19,RXU.ha*.92);
  if(RXU.say){RXU.say.t-=dt;line(RXU.say.s,H-(small?62:86),small?14:16,clamp(RXU.say.t/.4,0,1)*.85);if(RXU.say.t<=0)RXU.say=null}
  if(RXU.msg){const q=RXU.msg;q.t-=dt;line(q.s,H*.3,small?24:34,clamp(Math.min((q.m-q.t)/.8,q.t/1.2),0,1),400);if(q.t<=0)RXU.msg=null}
  ctx.globalAlpha=1;ctx.shadowBlur=0;ctx.textBaseline='alphabetic';
  // the map, top right: where the bike is, and the friend after half an hour of looking
  const R=G.relax;if(R&&!R.found&&R.t>=RX_MAP.mate&&!RXU.mapSeen){RXU.mapSeen=true;RXU.msg={s:'Your friend is on the map now',t:4,m:4}}
  if(G.mode==='play'){const mw=small?118:170,mh=small?88:124;ctx.save();try{drawMiniMap(W-mw-14,14,mw,mh,small?RX_MAP.spanSmall:RX_MAP.span,{small})}finally{ctx.restore()}}}
/* the map's own marks (guide.js drawMiniMap): the bike, held on the rim when it is far, and the friend once they show */
function relaxMapMarks(at,rim,disc,q,ink,pu){const R=G.relax,b=R.bike,m=R.mate;
  if(!b.rider){const P=rim(at(b.x,b.y));ctx.save();ctx.translate(P.x,P.y);ctx.lineCap=ctx.lineJoin='round';for(const [w,c] of [[4.4,ink],[2,'#7fe0d8']]){ctx.lineWidth=w*q;ctx.strokeStyle=c;rxBikeIcon(q);ctx.stroke()}ctx.restore()}
  if(!m.seat&&(R.found||R.t>=RX_MAP.mate))disc(rim(at(m.x,m.y)),(R.found?3.6:4.6+1.4*pu)*q,'#ff9ad0')}
function rxBikeIcon(s){ctx.beginPath();ctx.arc(-5*s,2*s,3.4*s,0,TAU);ctx.moveTo(8.4*s,2*s);ctx.arc(5*s,2*s,3.4*s,0,TAU);ctx.moveTo(-5*s,2*s);ctx.lineTo(-1*s,-3*s);ctx.lineTo(4*s,-3*s);ctx.lineTo(5*s,2*s);ctx.moveTo(-1*s,-3*s);ctx.lineTo(0,2*s);ctx.lineTo(4*s,-3*s)}
/* the finding song is asked for once, when the friend is found (caveSong in ui.js plays it) */
function relaxSongDue(){const d=RXU.song;RXU.song=false;return d}
/* ---- C1, C2 and C3: the owner's models (game/models/relax, three/riders.js) ----
   s: world units a metre (third person scales it down with the other bodies, vxBodyK). walkL, mateL: how far the boy and the girl go
   for one loop of Walk (two steps), cap: loops a second at most; wheelL: how far the bike goes for one loop of its wheels (two turns of
   a 0.16 m wheel); crank, crankFast: crank turns a second at most, freewheeling past that; girlRide: her Ride's loop in seconds.
   fade: how fast one clip gives way to another, turn: how fast a body turns to face its way, glide: how fast a jump in place (getting
   on or off, a step round a wall) is eased away; snap: a jump longer than this is not eased (the friend coming over from far away).
   px: pixels a unit in the flat views, the 2D art's own pixel (PS), so the models sit with the pixel art round them. */
const RX_MODEL={s:54,walkL:64,mateL:54,cap:2.7,wheelL:108.6,crank:1.1,crankFast:2,girlRide:1.333,fade:7,turn:10,glide:8,snap:300,px:1/PS};
const RXM={st:'',mod:null,rigs:null,paint:null,paintBad:false,layer:null,layerOk:false,cards:{}};
/* load them once, while the first screen speaks (the 3D module is the same one the 3D views load) */
async function relaxModels(){if(RXM.st)return;RXM.st='loading';
  try{const mod=await import(new URL(THREE_WORLD_URL,document.baseURI).href),ks=['bike','boy','girl'];
    const bufs=await Promise.all(ks.map(k=>fetch(new URL(RELAX_MODELS[k],document.baseURI).href).then(r=>{if(!r.ok)throw new Error(k+': '+r.status);return r.arrayBuffer()})));
    const rigs={};ks.forEach((k,i)=>rigs[k]=mod.parseRig(bufs[i],k));RXM.mod=mod;RXM.rigs=rigs;RXM.st='ready'}
  catch(e){console.warn('Relax models unavailable, drawing the stand-ins',e);RXM.st='failed'}}
function relaxPainter(){if(RXM.paint||RXM.paintBad||RXM.st!=='ready')return RXM.paint;try{RXM.paint=RXM.mod.createRiderPainter(RXM.rigs)}catch(e){RXM.paintBad=true;console.warn('Relax models: no WebGL for the flat views',e)}return RXM.paint}
/* the 3D layer is made again when the graphics change: each new one gets the models */
function relaxLayer(){const L=FX3.layer;if(!L||typeof L.riders!=='function')return false;if(RXM.layer!==L){RXM.layer=L;try{RXM.layerOk=!!L.riders(RXM.rigs)}catch(e){RXM.layerOk=false;console.warn(e)}}return RXM.layerOk}
/* whether this view draws the models (and so leaves the stand-ins and the hero out) */
function relaxOwnView(VX){if(!G||!G.relax||RXM.st!=='ready'||!RXA.items.length)return false;return VX?relaxLayer():!!relaxPainter()}
/* ---- how they move: every value eased, so nothing jumps ----
   Each body has its shown place (the rules' place, plus a jump being eased away), its facing, its speed, and the weights of its clips
   (they add up to 1 and move toward their goals at fade). The bike's wheels turn with the ground it covers, its cranks while it is
   pedalled (at most crank turns a second: past that the wheels freewheel), and the boy's legs go round with the cranks. */
const RXA={run:null,items:[],bike:null,boy:null,girl:null};
const rxBody=()=>({init:false,x:0,y:0,z:0,rx:0,ry:0,rz:0,ox:0,oy:0,oz:0,yaw:0,v:0,w:{},ph:0,u:0,mode:''});
function rxFollow(B,x,y,z,dt,cut){if(!B.init){Object.assign(B,{init:true,x,y,z,rx:x,ry:y,rz:z,ox:0,oy:0,oz:0});return}
  const dx=x-B.rx,dy=y-B.ry,dz=z-B.rz,d=Math.hypot(dx,dy),jump=cut||d>Math.max(36,dt*700);
  if(d>RX_MODEL.snap){B.ox=B.oy=B.oz=0}else if(jump){B.ox-=dx;B.oy-=dy;B.oz-=dz}else if(dt>0)B.v+=(d/dt-B.v)*(1-Math.exp(-dt*8));
  B.rx=x;B.ry=y;B.rz=z;const k=Math.exp(-dt*RX_MODEL.glide);B.ox*=k;B.oy*=k;B.oz*=k;B.x=x+B.ox;B.y=y+B.oy;B.z=z+B.oz}
function rxTurn(B,goal,dt,rate){const d=((goal-B.yaw+Math.PI)%TAU+TAU)%TAU-Math.PI;B.yaw+=d*(1-Math.exp(-dt*rate))}
function rxBlend(B,goal,dt){const k=B.wInit?1-Math.exp(-dt*RX_MODEL.fade):1;B.wInit=true;let sum=0;
  for(const n of new Set([...Object.keys(B.w),...Object.keys(goal)])){const v=(B.w[n]||0)+((goal[n]||0)-(B.w[n]||0))*k;if(v<.002&&!(goal[n]>0))delete B.w[n];else{B.w[n]=v;sum+=v}}
  if(sum>0)for(const n in B.w)B.w[n]/=sum}
function relaxAnim(dt){const R=G.relax,b=R.bike,m=R.mate,p=G.p,K=RX_MODEL;
  if(RXA.run!==R){Object.assign(RXA,{run:R,bike:Object.assign(rxBody(),{wu:0,cu:0,cr:0,fw:0,bank:0,ped:b.ped,pedT:0}),boy:rxBody(),girl:rxBody()})}
  const A=RXA.bike,Y=RXA.boy,Gl=RXA.girl,e=r=>1-Math.exp(-dt*r);
  // the bike: rolls, steers, leans into turns (and on its stand when parked), pedalled or freewheeling
  rxFollow(A,b.x,b.y,b.z+bikeBob(b),dt,false);if(!A.yawSet){A.yaw=b.a;A.yawSet=true}rxTurn(A,b.a,dt,16);
  const air=b.z>0;A.wu+=(air?b.v*.6:A.v)*dt/K.wheelL;if(b.ped!==A.ped){A.ped=b.ped;A.pedT=.15}else A.pedT-=dt;const ped=A.pedT>0&&!!b.rider;
  A.cr+=((ped?Math.max(.5,Math.min(A.v/K.wheelL,b.fast?K.crankFast:K.crank)):0)-A.cr)*e(5);A.cu+=A.cr*dt;A.fw+=((ped&&b.fast?1:0)-A.fw)*e(5);
  A.bank+=((b.rider?b.bank:.09)-A.bank)*e(6);
  const bike={k:'bike',id:'bike',grp:'bike',x:A.x,y:A.y,z:A.z,yaw:A.yaw,pitch:b.pitch,bank:A.bank,s:K.s,act:[['Base',0,1],['Wheels',A.wu,1],['Cranks',A.cu,1]]};
  // the boy: on the saddle with his legs on the pedals, or on foot (walking with the ground he covers, still when he stops)
  const ride=!!b.rider,ym=ride?'ride':'foot';Y.cut=Y.mode!==ym&&Y.init;Y.mode=ym;
  if(ride)rxFollow(Y,b.x,b.y,b.z+bikeBob(b),dt,Y.cut);else rxFollow(Y,p.x,p.y,p.lz||0,dt,Y.cut);
  if(!Y.yawSet){Y.yaw=p.face||0;Y.yawSet=true}rxTurn(Y,ride?A.yaw:(p.face||0),dt,ride?16:K.turn);
  const up=!ride&&(airborne(p)||p.jcT>0),ww=ride?0:clamp(Y.v/35,0,1);if(!ride&&!up)Y.ph+=Math.min(K.cap,Y.v/K.walkL)*dt;
  rxBlend(Y,ride?{Ride:1-A.fw,RideFast:A.fw}:{Walk:ww,Idle:1-ww},dt);const yr=(Y.w.Ride||0)+(Y.w.RideFast||0);
  const boy={k:'boy',id:'boy',grp:ride&&Math.hypot(Y.ox,Y.oy)<20?'bike':'boy',x:Y.x,y:Y.y,z:Y.z,yaw:Y.yaw,pitch:b.pitch*yr,bank:A.bank*yr,s:K.s,
    act:Object.entries(Y.w).map(([n,w])=>[n,n==='Walk'?Y.ph:n==='Idle'?0:A.cu,w])};
  // the girl: on the child seat swaying with the ride, or on foot like the boy
  const seat=!!m.seat,gm=seat?'seat':'foot';Gl.cut=Gl.mode!==gm&&Gl.init;Gl.mode=gm;
  if(seat)rxFollow(Gl,b.x,b.y,b.z+bikeBob(b),dt,Gl.cut);else rxFollow(Gl,m.x,m.y,0,dt,Gl.cut);
  const ga=seat?A.yaw:(m.dx||m.dy)?Math.atan2(m.dy,m.dx):Gl.yaw;if(!Gl.yawSet){Gl.yaw=ga;Gl.yawSet=true}rxTurn(Gl,ga,dt,seat?16:K.turn);
  const gw=seat?0:clamp(Gl.v/30,0,1);Gl.ph+=Math.min(K.cap,Gl.v/K.mateL)*dt;Gl.u+=dt/K.girlRide;
  rxBlend(Gl,seat?{Ride:1}:{Walk:gw,Idle:1-gw},dt);const gr=Gl.w.Ride||0;
  const girl={k:'girl',id:'girl',grp:seat&&Math.hypot(Gl.ox,Gl.oy)<20?'bike':'girl',x:Gl.x,y:Gl.y,z:Gl.z,yaw:Gl.yaw,pitch:b.pitch*gr,bank:A.bank*gr,s:K.s,
    act:Object.entries(Gl.w).map(([n,w])=>[n,n==='Walk'?Gl.ph:n==='Ride'?Gl.u:0,w])};
  RXA.items=[bike,boy,girl]}
/* the flat views: one group drawn by the painter where it stands, its shadow on the ground under it */
function relaxPaintGroup(o){const P=relaxPainter(),S=RX_MODEL.s,list=RXA.items.filter(it=>it.grp===o.grp);if(!P||!list.length)return;const L=list[0];
  ctx.save();ctx.globalAlpha=clamp(1-(L.z||0)/600,.25,1);shadow(L.x,L.y,L.k==='bike'?16:L.k==='boy'?9:8);ctx.restore();
  const vw=1.8*S,vh=2.3*S,cx=L.x,cy=L.y-(L.z||0)-.55*S,cv=P.draw(list,cx,cy,vw,vh,RX_MODEL.px),l=cx-vw/2,t=cy-vh/2;
  // Pixel 3D stands bodies up as cards (effects3d.js w3Boss): each group gets a canvas of its own, as the cards are drawn later
  if(W3.d3){let c=RXM.cards[o.grp];if(!c)c=RXM.cards[o.grp]=document.createElement('canvas');if(c.width!==cv.width||c.height!==cv.height){c.width=cv.width;c.height=cv.height}
    const g=c.getContext('2d');g.clearRect(0,0,c.width,c.height);g.drawImage(cv,0,0);W3.cards.push({canvas:c,q:[l,t,l+vw,t,l+vw,t+vh,l,t+vh],footY:L.y,dynamic:true,body:true});return}
  ctx.save();ctx.imageSmoothingEnabled=false;ctx.drawImage(cv,l,t,vw,vh);ctx.restore()}
/* voxel and third person: the riders for the 3D world (three/world.js), at the bodies' size in that view */
function relaxRiders3D(){if(!relaxOwnView(true))return null;const k=typeof vxBodyK==='function'?vxBodyK():1;return RXA.items.map(it=>Object.assign({},it,{s:it.s*k}))}
/* rain, snow and fireflies in the 3D world itself (three/vfx.js, owner's choice 2026-12-20), as much as the screen layer shows */
function relaxFall(){const v=WV;return{rain:v.rain,snow:v.flake,fire:clamp(v.night*(1-v.rain)*(1-v.flake)*(1-.5*v.breeze)*1.3,0,1),wind:v.wind,dir:v.dir}}
/* ---- every movement has its sound (owner 2026-12-20: "suitable sounds for all the listed animations"), made live with Web Audio on a
   bus of its own under the night song (RELAX_SND.foley):
   the bike: the tyres on the ground (dirt, grass, stone, planks with a thump at each board, water), the chain while the cranks turn
   (Pedal and Ride clips), a click at each push of a pedal, the freewheel ticking while it rolls unpedalled (Wheels), a brake squeak,
   a bell when you get on and the stand's clack when you get off. The boy: a step at each footfall of Walk, a breath each turn of
   RideFast, his clothes settling when he comes to rest (Idle). The girl: her lighter steps, the child seat creaking with her Ride, a
   hop when she climbs on. Flying: the wind by speed and height, a whoosh at take-off, a thump on landing. ---- */
const RXS={bus:null,nz:null,roll:null,chain:null,wind:null,was:null,tick:0,plank:0,brk:0};
function rxNoise(){if(RXS.nz)return RXS.nz;const n=ac.sampleRate*2,b=ac.createBuffer(1,n,ac.sampleRate),d=b.getChannelData(0);for(let i=0;i<n;i++)d[i]=Math.random()*2-1;return RXS.nz=b}
function rxLoop(type,f,q){const s=ac.createBufferSource(),fl=ac.createBiquadFilter(),g=ac.createGain();s.buffer=rxNoise();s.loop=true;fl.type=type;fl.frequency.value=f;fl.Q.value=q;g.gain.value=0;s.connect(fl).connect(g).connect(RXS.bus);s.start(0,Math.random()*1.5);return{s,f:fl,g}}
function rxStart(){try{RXS.bus=ac.createGain();RXS.bus.gain.value=RELAX_SND.foley;RXS.bus.connect(ac.destination);RXS.roll=rxLoop('bandpass',500,.8);RXS.chain=rxLoop('bandpass',3000,6);RXS.wind=rxLoop('lowpass',400,.6);RXS.was=null}catch(e){RXS.bus=null}}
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
const rxBell=()=>{for(const at of [0,.17]){rxTone('sine',2640,2610,.9,.07,.003,at);rxTone('sine',3960,3920,.55,.03,.003,at)}};
const rxStand=()=>{rxHiss('bandpass',2600,1900,3,.05,.1,.002);rxTone('triangle',150,70,.08,.05,.002,.015)};
const rxCreak=(v=1,at=0)=>rxTone('sawtooth',175,128,.14,.03*v,.012,at,900);
const rxHop=()=>{rxCreak(1);rxCreak(.8,.12);rxTone('sine',120,70,.1,.05,.004,.1)};
const rxWhoosh=()=>rxHiss('bandpass',260,1700,1.1,.95,.2,.28);
const rxThump=v=>{rxTone('sine',95,45,.3,.45*v,.004);rxHiss('lowpass',500,180,.7,.16,.28*v)};
const rxSqueak=()=>{rxTone('sine',2380,2160,.34,.02,.03);rxTone('sine',2390,2180,.3,.012,.03,.01)};
const rxBreath=i=>rxHiss('bandpass',i%2?1150:780,i%2?1500:560,1.1,.36,.03,.1);
const rxClick=on=>{if(!RXS.bus)return;rxHiss('bandpass',3200,2800,2,.02,.07,.001);rxTone('triangle',on?1500:950,on?1450:900,.05,.03,.002)};
const rxRustle=()=>rxHiss('bandpass',2600,1500,.7,.32,.03,.06);
/* footsteps at a Walk clip's footfalls (u .1 and .6), on the ground's own sound (ui.js playStep), lighter than a hero's */
function rxSteps(B,was,vol,side){const s0=Math.floor((was-.1)*2),s1=Math.floor((B.ph-.1)*2);if(s1===s0||!((B.w.Walk||0)>.4))return;
  const g=G.w.ground[idx(clamp(B.x/T|0,0,MW-1),clamp(B.y/T|0,0,MH-1))]||0,set=STEP_OF[g]||'dirt';playStep(set,STEP_VOL[set]*vol,{side:s1%2?1:-1})}
const rxGround=(x,y)=>STEP_OF[G.w.ground[idx(clamp(x/T|0,0,MW-1),clamp(y/T|0,0,MH-1))]||0]||'dirt';
/* the tyres' sound on each ground: how loud, the filter's centre (and how much it rises with speed) */
const RX_ROLL={dirt:[1,480,1],dirtv2:[.8,380,.8],stone:[1.2,1100,2],wood:[1.1,700,1],water:[1.4,1500,.5]};
function relaxSound(dt){const on=!!(G&&G.relax&&ac&&!muted&&G.mode==='play'&&RXA.bike);if(!on){if(RXS.bus)rxStop();return}if(!RXS.bus){rxStart();if(!RXS.bus)return}
  const R=G.relax,b=R.bike,m=R.mate,p=G.p,A=RXA.bike,Y=RXA.boy,Gl=RXA.girl,air=b.z>0,K=RX_MODEL;
  const w=RXS.was||{rider:b.rider,seat:m.seat,fly:b.fly,v:b.v,cu:A.cu,ph:Y.ph,gph:Gl.ph,gu:Gl.u,idle:Y.w.Idle||0,lz:0};
  if(b.rider&&!w.rider)rxBell();if(!b.rider&&w.rider)rxStand();if(m.seat&&!w.seat)rxHop();
  if(b.fly&&!w.fly)rxWhoosh();if(!b.fly&&w.fly)rxThump(1);
  // the tyres, the planks, the chain and the pedals, the freewheel, the brake
  const gs=rxGround(A.x,A.y),RL=RX_ROLL[gs]||RX_ROLL.dirt,v=air?0:A.v,k=Math.min(1,v/300);
  rxSet(RXS.roll,v>4?.1*Math.pow(k,.8)*RL[0]:0,RL[1]+v*RL[2]);
  if(gs==='wood'&&v>20){RXS.plank+=v*dt;if(RXS.plank>T){RXS.plank-=T;rxTone('sine',130,80,.07,.06*k+.02)}}else RXS.plank=0;
  rxSet(RXS.chain,A.cr>.05?.03*Math.min(1,A.cr/1.4):0,2600+A.cr*700);
  if(A.cr>.2&&Math.floor(A.cu*2)!==Math.floor(w.cu*2))rxHiss('bandpass',2100,1700,4,.03,.035);
  if(b.rider&&!air&&v>25&&A.cr<.15){RXS.tick+=Math.min(24,v/K.wheelL*2*12)*dt;let i=0;while(RXS.tick>=1){RXS.tick--;rxHiss('highpass',6200,5200,1,.012,.025,.001,i++*.012)}}else RXS.tick=0;
  RXS.brk-=dt;if(b.rider&&!air&&dt>0&&(b.v-w.v)/dt<-220&&b.v>50&&RXS.brk<=0){rxSqueak();RXS.brk=1.5}
  // the boy: a breath each crank turn when pedalling hard, his steps, settling when he stops, the game's own jump sounds
  if(A.fw>.6&&A.cr>.5&&Math.floor(A.cu)!==Math.floor(w.cu))rxBreath(Math.floor(A.cu));
  if(!b.rider&&!(p.lz>0))rxSteps(Y,w.ph,.6);
  const idle=Y.w.Idle||0;if(idle>.9&&w.idle<=.9&&!b.rider)rxRustle();
  // the girl: her steps (quieter away from you), the seat creaking as she sways while it moves
  {const d=Math.hypot(Gl.x-Y.x,Gl.y-Y.y);if(!m.seat&&d<600)rxSteps(Gl,w.gph,.45*(1-d/600))}
  if(m.seat&&(A.v>40||air)&&Math.floor(Gl.u)!==Math.floor(w.gu)&&Math.random()<.65)rxCreak(.8);
  // the air: rushing past when fast, and all round when flying, more the higher it goes
  rxSet(RXS.wind,air?.05+.13*Math.min(1,b.v/440)+.06*Math.min(1,b.z/460):b.rider?.04*Math.max(0,(A.v-150)/330):0,320+b.v*1.6+(air?b.z*.6:0));
  RXS.was={rider:b.rider,seat:m.seat,fly:b.fly,v:b.v,cu:A.cu,ph:Y.ph,gph:Gl.ph,gu:Gl.u,idle,lz:p.lz||0}}
/* once a frame (ui.js tick): the far view eases, the bodies move (paused: they hold still), and their sounds follow */
function relaxTick(dt){if(!G||!G.relax){if(RXS.bus)rxStop();RXU.far=0;return}const run=G.mode==='play'?dt:0;
  RXU.far+=((RXU.farOn?1:0)-RXU.far)*(reduced?1:Math.min(1,dt*RX_FAR.ease));
  try{relaxAnim(run);relaxSound(run)}catch(err){if(!window.__relaxErr){window.__relaxErr=err.message;console.error(err)}}}
