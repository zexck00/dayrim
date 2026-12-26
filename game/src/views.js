/* First person and the cinematic view in quick play (owner 2026-12-22, Z-223: "apply the same mechanics for quick mode"; Relax mode had them first,
   relax.js). Drawing only: the rules never see them.
   First person is the fifth view on V, PC and Voxel only. It is third person with the camera brought in to the hero's eyes (tpCam), so the aim, the
   zoom, slow motion and every key are the same; the hero's own arms and weapon are drawn in front (h.fp, three/voxel.js). While the hero climbs,
   sleeps, lies down, rides or is a beast it steps back to third person by itself.
   fwd: how far before the hero's middle the eyes are, eye: how high, focus: what is sharp, near: the closest thing drawn, ease: seconds in or out */
const FP={eye:28,fwd:1,focus:170,near:2,ease:.35};
const fpWant=()=>{const p=G.p;return camMode===4&&tpWant()&&!G.relax&&!(p.deadT>0||p.respawnT>0||p.cl||p.slp>0||p.bike||p.rideWith||riding(p)||p.pet==='wolf'||p.dive||p.rw>0||wolfForm(p)||batForm(p)||swims(p))&&!(POV_IDLE.of>0)};
const fpOn=()=>(TP.fpk||0)>.6&&TP.k>.9&&!cineOn();
function fpStep(dt){const w=fpWant()?1:0,u=TP.fpu=reduced||camCalm()?w:clamp((TP.fpu||0)+(w?1:-1)*dt/FP.ease,0,1);return TP.fpk=povSoft(u)}
/* The cinematic view, after the last view on V: Relax mode's shots (RX_CAM.shots) round your hero, one after another, then the view you had. It is
   for quiet moments: it ends the moment you attack, are hit or something has seen you, and does not start in a fight. */
const CINE={on:false,i:0,t:0,h:0,off:0,lift:0,x:0,y:0,z:0,near:460};
const cineOn=()=>CINE.on&&!!G&&!G.relax&&!!G.p&&vxOn();
function cineBusy(){const p=G.p;return !p||p.deadT>0||p.respawnT>0||p.atkT>0||p.chg>0||p.guard||p.hitT>0||p.slp>0||!!p.beam||!!p.px||!!p.abilCast||!!G.boss||!!tpRoom()||G.enemies.some(e=>!e.dead&&e.aware&&dist(e,p)<CINE.near)}
function cineStart(){if(G.relax||!vxOn()||G.mode!=='play'||cineBusy())return false;const p=G.p;Object.assign(CINE,{on:true,i:0,h:p.moveA===undefined?p.face||0:p.moveA,x:p.x,y:p.y,z:cineZ()});cineCut();return true}
/* leaving it, the ordinary camera comes back behind the hero, looking the way they go */
function cineStop(){if(CINE.on&&CINK.p===G.p&&tpWant())TP.yaw=wrapA(CINK.a);CINE.on=false}
/* Both cinematic views (this one and relax mode's) are steered with the keys alone (owner 2026-12-23: "disregard the cursor movement ... wasd only, to
   avoid spinning around movement"). The shots change their side all the time, so the keys go by the hero, not by the picture: W ahead, A and D turn to
   the hero's own left and right while walking, S turns round and comes back. a: the way they go; to: where S is turning them; x, y: the push now */
const CINK={a:0,p:null,x:0,y:0,to:null,was:false,turn:2.3,round:5.5};
const cineAny=()=>cineOn()||relaxCine();
function cineKeys(dt){const K=CINK,p=G&&G.p;if(!p||!cineAny()){K.p=null;return}const b=G.relax&&G.relax.bike.rider?G.relax.bike:null,k=(...a)=>a.some(c=>keys.has(c))?1:0;
  let x=k('KeyD','ArrowRight')-k('KeyA','ArrowLeft'),f=k('KeyW','ArrowUp')-k('KeyS','ArrowDown');if(joy.on){x=joy.rx||0;f=-(joy.ry||0);if(Math.abs(f)<.2)f=0}
  if(K.p!==p){K.p=p;K.a=b?b.a:p.sit||p.moveA===undefined?p.face||0:G.relax?p.face:p.moving?p.moveA:p.face||0;K.to=null;K.was=false}
  if(b){K.a=b.a;const m=Math.max(1,Math.hypot(x,f)),c=Math.cos(b.a),s=Math.sin(b.a);K.x=(c*f-s*x)/m;K.y=(s*f+c*x)/m;K.back=f<-.5;return}K.back=false;
  if(p.sit)K.a=p.face;const back=f<0;if(back&&!K.was)K.to=wrapA(K.a+Math.PI);if(!back)K.to=null;K.was=back;
  if(K.to!==null){const d=wrapA(K.to-K.a),q=K.round*dt;K.a=Math.abs(d)<=q?K.to:wrapA(K.a+Math.sign(d)*q);K.to=wrapA(K.to+x*K.turn*dt)}else K.a=wrapA(K.a+x*K.turn*dt);
  const go=Math.min(1,Math.max(Math.abs(f),Math.abs(x)*.75));K.x=Math.cos(K.a)*go;K.y=Math.sin(K.a)*go}
/* the push for moveVec and relaxInput; null outside the cinematic view, and for anybody else's turn */
const cineVec=()=>CINK.p&&CINK.p===G.p&&cineAny()?{x:CINK.x,y:CINK.y,back:!!CINK.back}:null;
const cineZ=()=>{const p=G.p,M=FX3.mod&&FX3.mod.GROUND;return(M?M.stand(p.x,p.y):0)+(p.fz||0)+(p.lz||0)*.5+16};
/* a new shot: of a few ways round, the one with the least hill and forest in between */
function cineCut(){const S=RX_CAM.shots[CINE.i],GR=FX3.mod&&FX3.mod.GROUND,B=CINE,L=Math.max(...S.l);B.t=0;B.lift=0;let best=0,bc=1e9;
  if(GR)for(const o of [0,.4,-.4,.8,-.8,1.3,-1.3]){const a=B.h+S.a+o;let c=Math.abs(o)*1.5;for(let q=.15;q<=1.001;q+=.085){const x=B.x-Math.cos(a)*L*q,y=B.y-Math.sin(a)*L*q,z=B.z+Math.sin(S.el)*L*q;if(GR.stand(x,y)+10>z)c+=2;if(wall(x/T|0,y/T|0)&&z<B.z+74)c+=.6}if(c<bc){bc=c;best=o}}B.off=best}
function cineStep(dt){if(!CINE.on)return;if(!cineOn()){cineStop();return}if(G.mode!=='play')return;if(cineBusy()){cineStop();return}const p=G.p,B=CINE,k=1-Math.exp(-dt*12);B.x+=(p.x-B.x)*k;B.y+=(p.y-B.y)*k;B.z+=(cineZ()-B.z)*Math.min(1,dt*6);
  if(Math.hypot(p.x-B.x,p.y-B.y)>300){B.x=p.x;B.y=p.y;B.z=cineZ()}if(p.moving&&p.moveA!==undefined)B.h+=wrapA(p.moveA-B.h)*(1-Math.exp(-dt*1.6));
  B.t+=dt;if(B.t>=RX_CAM.sec){if(++B.i>=RX_CAM.shots.length)cineStop();else cineCut()}}
/* a camera at an eye point, looking along a and tn (its slope) down */
function eyeCam(x,y,z,a,tn,fov,dist){const M=FX3.mod,ph=clamp(Math.atan(tn),.05,1.1),h=Math.max(2,z),D=h/Math.sin(ph),ah=h/Math.tan(ph),C=M.camFit({cx:x+Math.cos(a)*ah,cy:y+Math.sin(a)*ah,s:H/(2*D*Math.tan(fov/2)),th:ph,roll:0,persp:true,fov,W,H,yaw:a});
  M.camTilt(C,Math.atan(tn));C.tp=1;C.focus=dist;C.maxW=VX_SPD.light?1700:TP_K.maxW;C.hi=0;C.back=dist+30;return C}
function cineCam(){if(!cineOn())return null;const K=RX_CAM,B=CINE,S=K.shots[B.i],GR=FX3.mod.GROUND,u=clamp(B.t/K.sec,0,1),q=reduced?1:u*u*(3-2*u),a=B.h+S.a+B.off+(reduced?0:(u-.5)*K.drift),L=Math.exp(Math.log(S.l[0])+(Math.log(S.l[1])-Math.log(S.l[0]))*q),l=L*Math.cos(S.el),x=B.x-Math.cos(a)*l,y=B.y-Math.sin(a)*l,z0=B.z+L*Math.sin(S.el);
  const need=Math.max(0,Math.max(GR.stand(x,y),GR.stand(x+Math.cos(a)*30,y+Math.sin(a)*30))+14-z0);B.lift=B.t<=.05?need:B.lift+(need-B.lift)*Math.min(1,TP.ft*4);const z=z0+B.lift;return eyeCam(x,y,z,a,(z-B.z)/l,S.fov*Math.PI/180,l)}
/* nothing on the picture but the view's name and a short fade at each cut */
function cineHud(){const K=RX_CAM,a=clamp(1-Math.min(CINE.t,K.sec-CINE.t)/K.dip,0,1);ctx.save();ctx.setTransform(dpr,0,0,dpr,0,0);if(a>.01){ctx.globalAlpha=a;ctx.fillStyle='#04060a';ctx.fillRect(0,0,W,H)}ctx.restore();ctx.setTransform(dpr,0,0,dpr,0,0);if(G.camNote)drawCamNote()}
let cineDom=null;function viewsDom(){const c=cineOn()&&G.mode==='play';if(c!==cineDom)$('screen').classList.toggle('cine',cineDom=c)}
