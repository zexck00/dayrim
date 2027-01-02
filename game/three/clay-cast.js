/* Clay Falcon EX and Pixie in the land of Relax mode (owner 2027-01-01: explore mode). The rules (src/explore.js) say where the hero is, which way and how fast; the owner's scripts
   in three/clay/ play the body. They think in metres with y up; the land is mirrored, in units, with z up. So everything stands in one group (root) whose matrix is that turn:
     world (x, y, z) = (-S X, -S Z, S Y),  S units a metre.
   While a script runs, the group is not turned, because the scripts ask for places in the world; right after it is turned again for the picture.
   Who moves the body: mostly the rules. The script does it on the way through a door and with the thrown blade (self); then the rules read the place from here. */
import {ClayFalconEX} from './clay/clay-falcon-ex.js';
import {ClayPixie,ClayThings,DOOR} from './clay/clay-mirror-jester.js';
import {ClayScenes} from './clay/clay-scenes.js';
import {ClaySmooth} from './clay-smooth.js';
import {clayModel,turnOver,thin} from './clay-model.js';
/* jump: how much higher Pixie jumps than in the owner's clip; lean, bank, dip: how he leans into speed and turns, and sinks at each step (owner 2027-01-01: "make some weight like C1") */
export const CLAY_CAST={doors:10,/* how many points are kept along the longest side in the light bodies */thin:{body:24,door:20},jump:2.6,lean:[.09,.085],bank:.16,/* on foot nobody leans into a turn like a rider */step:.045,dip:.06,turns:3.5,easy:.65};
/* Pixie lands like a hero too ("same with pixie"): Falcon EX's own clip on her joints, which have the same names; what only she has keeps the place of her stance */
const BODY=/^(clay|lean|hips|spine|chest|neck|head|arm[LR]|fore[LR]|hand[LR]|leg[LR]|shin[LR]|foot[LR])$/;
function heroLanding(T,f,p,L,FL){const a=f.animations.find(c=>c.name==='HeroLanding'),b=p.animations.find(c=>c.name==='JesterStance'),m=FL.moves.HeroLanding;if(!a||!b||!m)return L;const part=t=>t.name.split('.')[0],tr=[...b.tracks.filter(t=>!BODY.test(part(t))),...a.tracks.filter(t=>BODY.test(part(t))&&(/quaternion$/.test(t.name)||/^(clay|lean|hips)\./.test(t.name)))].map(t=>t.clone());
  p.animations.push(new T.AnimationClip('HeroLanding',a.duration,tr));const S={gust:'swish',splat:'land',slam:'splat',voice_ability:'voice_ability',swish:'shake'},J=L.moves.Jump;
  return Object.assign({},L,{moves:Object.assign({},L.moves,{HeroLanding:Object.assign({},m,{from:'Glide',to:'JesterStance',sounds:m.sounds.filter(s=>L.sounds[S[s.play]]).map(s=>Object.assign({},s,{play:S[s.play]}))}),Jump:Object.assign({},J,{lift:J.lift.map(v=>v*CLAY_CAST.jump)})})})}
const wrap=a=>Math.atan2(Math.sin(a),Math.cos(a));
/* a heading in the land and a turn on the stage */
export const clayTurn=a=>Math.atan2(-Math.cos(a),-Math.sin(a)),clayFace=t=>Math.atan2(-Math.cos(t),-Math.sin(t));
export function createClayCast(T,{bytes,lists,scale=54,ground=()=>0}){
  const root=new T.Group();root.name='clay-cast';root.matrixAutoUpdate=false;const A=new T.Matrix4(),I=new T.Matrix4();let S=scale;
  const place=()=>{A.makeRotationX(Math.PI/2).multiply(new T.Matrix4().makeScale(-S,S,S));root.matrix.copy(A);root.matrixWorldNeedsUpdate=true};place();
  const last={},say=(L,s)=>{const f=L.sounds[s.play];if(!f||!api.onSound)return;const i=f.length>1?((last[s.play]??-1)+1+Math.floor(Math.random()*(f.length-1)))%f.length:0;last[s.play]=i;api.onSound({file:f[i],gain:s.gain??1,seconds:s.for??null,part:s.for?L.loopParts?.[s.play]??null:null,voice:s.play.startsWith('voice')})};
  const H={falcon:null,pixie:null};let duo=null,props=null,dummy=null,waiting=null,dummyT=0,laid=null,pale=null,thins=null,isLite=false;
  const wire=(k,L)=>{const h=H[k].h;h.onSound=s=>say(L,s);h.onBed=b=>{if(api.lead===k&&api.onBed)api.onBed(b&&{file:L.sounds[b.play][0],gain:b.gain,part:L.loopParts?.[b.play]??null})};h.onMove=(n,m)=>{if(api.onMove)api.onMove(k,n,m)}};
  const figure=(h,k)=>({k,h,on:false,sm:new ClaySmooth(T),rs:new ClaySmooth(T),x:0,y:0,z:0,a:0,own:null,float:false,vel:0,was:false,lean:0,bank:0,v0:0,a0:0});
  let got=null;
  async function load(){if(got)return got;got=(async()=>{const M=f=>bytes(f).then(b=>clayModel(T,b,{srgb:true})),[f,p,q,fs,ps]=await Promise.all(['clay-falcon-ex-play.glb','clay-mirror-jester-play.glb','clay-pixie-props.glb','falcon-scenes.glb','pixie-scenes.glb'].map(M));
    const over=new Set();for(const g of [f,p,q])g.scene.traverse(o=>{if(o.isMesh){if(o.geometry.index&&!over.has(o.geometry)){over.add(o.geometry);turnOver(o.geometry.index.array)}o.castShadow=true;o.receiveShadow=false;if(o.material.normalMap)o.material.normalScale.multiplyScalar(1.5/Math.max(.001,Math.abs(o.material.normalScale.x)))}});props=q;lists=Object.assign({},lists,{pixie:heroLanding(T,f,p,lists.pixie,lists.falcon)});
    const fh=new ClayFalconEX(T,f,lists.falcon,{boil:false}),ph=new ClayPixie(T,p,lists.pixie,{props:q,boil:false,ground:(X,Z)=>ground(-X*S,-Z*S)/S});fh.trail='red';
    // more doors than the script makes: one pair is still shutting while the next is laid
    const th=ph.things=new ClayThings(T,q,{doors:CLAY_CAST.doors});H.falcon=figure(fh,'falcon');H.pixie=figure(ph,'pixie');wire('falcon',lists.falcon);wire('pixie',lists.pixie);
    const pd=(play,gain,secs)=>say(lists.pixie,{play,gain,for:secs});th.onShut=()=>pd('door_shut',.6);ph.onDoor=w=>{const v={open:['door_open',.8],in:['door_in',.9],out:['door_out',.8]}[w];if(v)pd(...v);if(api.onDoor)api.onDoor(w)};ph.onBlade=w=>{if(w==='hit'){pd('blade_hit',1);pd('stars',.5,2.2);if(api.onHit)api.onHit()}if(w==='there')dummyT=2.6};
    duo=new ClayScenes(T,{falcon:fh,pixie:ph,info:lists.scenes,falconClips:fs.animations,pixieClips:ps.animations,things:th});duo.onSound=s=>say(lists.scenes,s);
    dummy=new T.Group();const d=q.scene.getObjectByName('Dummy').clone(),c=q.scene.getObjectByName('CloudA').clone();d.position.set(0,0,0);c.position.set(0,-.62,0);c.scale.set(1.1,.8,1.1);dummy.spot=new T.Object3D();dummy.spot.position.y=.82;dummy.cloud=c;dummy.add(d,c,dummy.spot);dummy.visible=false;
    /* the pale door at the cursor in portal door mode: outside what ClaySmooth watches, so it keeps up with the cursor */
    pale=new ClayThings(T,q,{doors:1});for(const o of pale.all){o.material=o.material.clone();o.material.transparent=true;o.material.opacity=.5;/* drawn as if it stood in front of trees and rocks, so it never hides behind one */o.material.polygonOffset=true;o.material.polygonOffsetFactor=0;o.material.polygonOffsetUnits=-4e6;o.castShadow=false}pale.at=pale.doors[0];pale.at.pitch=0;pale.at.on={from:0,shut:1e9,gulps:[]};
    /* Pixie and her doors with about a third of the triangles, for that mode */
    thins=[];{const had=new Map();for(const [o,n] of [...[ph.body,ph.air]/* the glow is a shell that grows over her: it stays whole */.map(o=>[o,CLAY_CAST.thin.body]),...[th,pale].flatMap(t=>t.doors).flatMap(d=>{const L=[];d.o.traverse(o=>{if(o.isMesh)L.push([o,CLAY_CAST.thin.door])});return L})]){if(!had.has(o.geometry))had.set(o.geometry,thin(T,o.geometry,n));thins.push([o,o.geometry,had.get(o.geometry)])}}
    root.add(dummy,th.root,duo.root,pale.root);api.ready=true;return api})();got.catch(()=>{got=null});return got}
  /* a place in the land, on the stage */
  const stageAt=q=>({x:-q.x/S,y:(ground(q.x,q.y)+q.z)/S,z:-q.y/S});
  const busy=f=>!!(f.h.trip||f.h.shot||f.h.now==='BladeAppear');
  const throwIt=()=>{const f=H.pixie,p=f.h;if(busy(f)||p.move.white)return false;if(p.form!=='berserk')p.setForm('berserk',.4);f.own=null;const r=p.root.position,h=r.y+p.y,high=f.z/S>2.2,q=p.root.rotation.y,X=r.x+Math.sin(q)*4.4,Z=r.z+Math.cos(q)*4.4,g=ground(-X*S,-Z*S)/S;p.things.dizzy=[];dummy.position.set(X,high?h:g,Z);dummy.rotation.y=q+Math.PI;dummy.cloud.visible=high;dummy.visible=true;dummyT=1e9;p.queue=[];return p.throwBlade(dummy.spot,{up:.78,stun:2.5})};
  function step(dt,cs){dt=Math.min(dt,.1);const out={};for(const f of [H.falcon,H.pixie])f.h.aura.material.visible=true;/* the real fire puts it out again, where it is drawn (below) */if(dummyT>0&&(dummyT-=dt)<=0)dummy.visible=false;
      if(duo.now||H.falcon.stage){for(const f of [H.falcon,H.pixie]){f.sm.watch(f.h.root.children);f.sm.before()}const t=H.pixie.h.things;waiting||=new ClaySmooth(T);waiting.watch([t.root]);waiting.before();if(duo.now)duo.update(dt);else{H.falcon.h.update(dt);H.pixie.h.update(dt)}for(const f of [H.falcon,H.pixie])f.sm.after(dt);waiting.after(dt)}
      else{const p=H.pixie,ts=waiting||=new ClaySmooth(T);ts.watch([p.h.things.root]);ts.before();
        for(const f of [H.falcon,H.pixie])if(f.on)out[f.k]=drive(f,dt,cs.find(c=>c.k===f.k)||null);if(!p.on)p.h.things.update(dt);ts.after(dt)}
      place();root.updateMatrixWorld(true);return out}
  /* In Berserk a fire burns round the whole body. Where the real fire can be drawn (world.js asks) it takes the place of the clay one: an aura while they stand, and a larger one in the air */
  const FV=new T.Vector3();root.userData.fires=(t,on)=>{const L=[];if(!api.ready)return L;for(const f of [H.falcon,H.pixie]){const h=f.h;h.aura.material.visible=!on;if(!on||!h.root.parent||!h.aura.visible||!h.model.visible||!h.root.visible){f.fv=null;continue}
      FV.setFromMatrixPosition(h.model.matrixWorld);const up=FV.z,hip=f.hip||(f.hip=h.model.getObjectByName('hips'));FV.setFromMatrixPosition(hip.matrixWorld);const a=f.fv||(f.fv={x:FV.x,y:FV.y,t,vx:0,vy:0,air:0}),d=t-a.t;if(d>0&&d<.5){const k=Math.min(1,d*6);a.vx+=((FV.x-a.x)/d-a.vx)*k;a.vy+=((FV.y-a.y)/d-a.vy)*k;a.air+=((h.move.air&&Math.hypot(a.vx,a.vy)>S*2?1:0)-a.air)*Math.min(1,d*5)}a.x=FV.x;a.y=FV.y;a.t=t;
      const v=Math.hypot(a.vx,a.vy)||1,l=Math.min(.12,v/S*.05)/v,go=Math.min(1,v/S/3)/* on the move seen from behind, the body hides most of it */,high=S*(1.8+.15*go+.35*a.air);L.push({id:'clay'+f.k,kind:'aura',x:FV.x,y:FV.y,up:up+(FV.z-S*.85-up)*a.air,high,half:1,near:.1,wide:(f.k==='pixie'?1.4:1.25)+.3*go+.35*a.air,leanX:-a.vx*l,leanY:-a.vy*l,power:Math.min(1,.25+h.uniforms.glow.value)*(f.k==='pixie'?1.3:1.2)*(1+.25*go),colour:f.k==='falcon'?'#ffa51f':'#8d5cff'})}return L};
  const api={root,ready:false,lead:null,onSound:null,onBed:null,onMove:null,onDoor:null,onHit:null,load,get scale(){return S},get scenes(){return Object.keys(lists.scenes.scenes)},
    who:k=>H[k],hero:k=>H[k]&&H[k].h,now:k=>H[k].h.now,move:k=>H[k].h.move,busy:k=>busy(H[k]),
    /* the size of the bodies in this view (third person draws everybody smaller): what stands keeps its place in the land */
    size(s){if(Math.abs(s-S)<1e-6)return;const r=S/s;S=s;if(H.pixie)for(const d of H.pixie.h.things.doors)if(d.at)for(const k of ['x','y','z'])d.at[k]*=r;if(duo)duo.root.position.multiplyScalar(r);if(dummy)dummy.position.multiplyScalar(r);for(const f of Object.values(H))if(f)f.h.root.position.multiplyScalar(r);place()},
    /* on the stage, or off it */
    show(k,on,at){const f=H[k];if(!f||f.on===on&&!at)return;f.on=on;if(!on){f.h.root.removeFromParent();f.h.queue=[];return}const h=f.h;h.trip=h.shot=h.rider=null;h.queue=[];h.goal=null;f.own=null;f.float=false;root.add(h.root);if(h.mirror){h.mirror.position.set(0,0,0);h.mirror.rotation.set(0,0,0);h.mirror.scale.set(1,1,1);h.mirror.visible=true}
      if(at){f.x=at.x;f.y=at.y;f.z=at.z||0;f.a=at.a||0}h.height=f.z/S;h.play(at&&at.move||(f.z>1?k==='falcon'?'Hover':'Glide':k==='falcon'?'Stance':'JesterStance'),{between:0});f.sm.key='';f.sm.cut()},
    /* one of their own moves, by name. now: at once, without the moves between */
    act(k,name,now=false){const f=H[k],h=f.h,m=h.moves[name];if(!m||busy(f)&&k==='pixie')return false;const air=f.z>4;f.float=air&&!m.air;f.own=name;f.t=0;h.goal=null;h.rate=1;if(m.only&&h.form!==m.only&&!m.form)h.setForm(m.only,.5);
      if(name==='PuddleBack'){h.queue=[];h.play(name,{between:0})}else if(now||f.float||!m.loop&&(m.from===undefined||h.now===name)){h.queue=[];h.play(name)}else h.go(name);return true},
    stop(k){const f=H[k];if(f.own){f.own=null;f.h.goal=null;f.h.queue=[]}},doing:k=>H[k].own,
    form(k,form,s=.6){H[k].h.setForm(form,s)},trail(c){H.falcon.h.trail=c},
    /* Pixie, by herself through a door of the owner's script, which she points at first: only to say goodbye */
    door(to,done){const p=H.pixie.h,g=ground(to.x,to.y);H.pixie.own=null;return p.door({x:-to.x/S,y:(g+to.z)/S,z:-to.y/S,yaw:clayTurn(to.a)},{done})},
    /* her two doors: a is where she goes in, b where she comes out ({x,y,z: over the ground,a: the way she goes}). One stands open at once, without a move of hers. Called again, it moves there */
    lay(w,q){const t=H.pixie.h.things,at=stageAt(q),y=clayTurn(q.a+(w==='a'?Math.PI:0));laid||={a:null,b:null};let d=laid[w];if(!d||d.on!==laid[w+'on']){d=laid[w]=t.door(at,y,0,true);d.on.from-=.8;laid[w+'on']=d.on;say(lists.pixie,{play:'door_open',gain:.7})}d.at=at;d.yaw=y;t.set(d,t.time-d.on.from)},
    doorsAt(a,b){api.lay('a',a);api.lay('b',b)},
    /* the pale door at the cursor; null: none. enter: it is the one she goes in by, so it looks at her */
    ghost(q,enter){if(!pale)return;if(!q){pale.at.o.visible=false;return}pale.at.at=stageAt(q);pale.at.yaw=clayTurn(q.a+(enter?Math.PI:0));pale.at.other=true;if(pale.enter!==enter){pale.enter=enter;for(const o of pale.all){const c=enter?[1,.72,.9]:[.68,.86,1];o.material.color.setRGB(...c);/* it glows a little, so it is seen at night */o.material.emissive.setRGB(...c.map(v=>v*.3))}}pale.set(pale.at,2+performance.now()/1000)},
    /* Pixie and her doors with fewer triangles, or as they are */
    lite(on){if(!thins||on===isLite)return;isLite=on;for(const [o,a,b] of thins)o.geometry=on?b:a},get isLite(){return isLite},
    /* everything portal door mode draws, shown once under the ground when she comes, so that the first C doesn't stop the picture while the graphics card gets it ready */
    warm(on){if(!pale)return;const d=H.pixie.h.things.doors.at(-1);api.lite(on);if(on){const q={x:H.pixie.x,y:H.pixie.y,z:-9*S,a:0};api.ghost(q,false);d.pitch=0;d.at=stageAt(q);d.yaw=0;H.pixie.h.things.set(d,1,{from:0,shut:1e9,gulps:[]})}else{api.ghost(null);if(!d.on)d.o.visible=false}},
    dropDoors(){api.ghost(null);api.lite(false);if(!laid)return;for(const w of 'ab')if(laid[w]&&laid[w].on===laid[w+'on'])H.pixie.h.things.close(laid[w]);laid=null},get laid(){return!!laid},
    /* in at the one, out of the other, and both are gone behind her */
    pass(v){const f=H.pixie,p=f.h;if(!laid||!laid.a||!laid.b||busy(f)||p.move.white)return false;const {a:d,b:e}=laid,air=f.z>8;laid=null;const nx=Math.sin(d.yaw),nz=Math.cos(d.yaw),X=-f.x/S,Z=-f.y/S,n=Math.max(.9,(X-d.at.x)*nx+(Z-d.at.z)*nz),F=new T.Vector3(-nx,0,-nz),mv=air?'DoorGlide':'DoorIn',own=p.moves[mv].travel.at(-1)[1];
      f.own=null;f.float=false;p.root.rotation.set(0,Math.atan2(F.x,F.z),0);p.root.position.set(d.at.x+nx*n,d.at.y-(air?f.z/S:0),d.at.z+nz*n);p.height=air?f.z/S:0;p.queue=[];p.speed=v/S;
      p.trip={to:{x:e.at.x,y:e.at.y,z:e.at.z,yaw:e.yaw},bring:null,done:null,air,runs:!air,stage:'go',l:air?'Glide':'Run',f:F,a:d,b:e,own};p.play(mv,{between:0});if(api.onDoor)api.onDoor('open');return true},
    /* whatever she or he was in the middle of is over, and they stand here: when something went wrong on the way */
    reset(k){const f=H[k],h=f.h;h.trip=h.shot=h.rider=null;if(h.mirror){h.mirror.position.set(0,0,0);h.mirror.rotation.set(0,0,0);h.mirror.scale.set(1,1,1);h.mirror.visible=true;h.things.blade.visible=false}f.own=null;f.was=false;h.queue=[];h.goal=null;h.play(f.z>8?k==='falcon'?'Hover':'Glide':k==='falcon'?'Stance':'JesterStance',{between:0})},
    /* a faster or slower turn of what they do now */
    rate(k,r){H[k].h.rate=r},
    /* one picture of the film of a first berserk: P the painter of the flat views, cam: eye and look in metres from the feet, or from the joint on, to the left, up and ahead */
    film(P,k,cam,w,h){return api.apart(()=>{const o=H[k].h.root,b=cam.on&&o.getObjectByName(cam.on),c=b?b.getWorldPosition(new T.Vector3()):o.position,at=v=>new T.Vector3(...v).applyAxisAngle(new T.Vector3(0,1,0),o.rotation.y).add(c);return P.film(root,at(cam.eye),at(cam.look),cam.fov,w,h)},true)},
    /* the doors that stand open now, for the flat views */
    doors(){return H.pixie?H.pixie.h.things.doors.filter(d=>d.o.visible).concat(pale.at.o.visible?[pale.at]:[]).map(d=>({d,x:-d.at.x*S,y:-d.at.z*S,z:d.at.y*S})):[]},
    /* her blade, at a dummy of clay that stands there for it */
    blade(){return api.apart(()=>throwIt(),true)},
    /* the scripts measure in the world: for that long the cast stands by itself, in metres */
    apart(fn,all){const P=root.parent;root.parent=null;root.matrix.copy(I);/* whoever is in the middle of a door, a throw or a scene asks where a hand or a door is in the world */if(duo.now||busy(H.pixie)||all)root.updateMatrixWorld(true);try{return fn()}finally{root.parent=P;root.matrix.copy(A);root.updateMatrixWorld(true)}},
    /* ---- the scenes of both, at one place in the land */
    stand(at){const X=-at.x/S,Z=-at.y/S;duo.root.position.set(X,ground(at.x,at.y)/S,Z);duo.root.rotation.set(0,clayTurn(at.a),0);root.matrix.copy(I);root.updateMatrixWorld(true);const m=duo.marks('Friends');for(const [k,n] of [['falcon','Stance'],['pixie','JesterStance']]){api.show(k,true,{x:0,y:0,z:0});const h=H[k].h;h.setForm('normal');h.root.position.copy(m[k].position);h.root.rotation.set(0,m[k].yaw,0);h.play(n,{between:0});H[k].stage=true}place()},
    scene(name){root.matrix.copy(I);root.updateMatrixWorld(true);duo.play(name);place()},get scening(){return duo&&duo.now},
    endScenes(){if(!duo)return;root.matrix.copy(I);root.updateMatrixWorld(true);if(duo.now)duo.stop();for(const k in H)if(H[k])H[k].stage=false;H.pixie.h.things.hide();place()},
    /* where one of them stands now, in the land */
    /* where a body is now, also in the middle of a scene, where they stand on a stage of their own */
    /* where the middle of the body is drawn, in the world: the threads of air and the jet start from it (Z-354) */
    hips(k){const f=H[k],b=f.hipB||=f.h.root.getObjectByName('hips'),p=b.getWorldPosition(f.hipV||=new T.Vector3());return{x:p.x,y:p.y,z:p.z}},
    at(k){return api.apart(()=>{const o=H[k].h.root,p=o.getWorldPosition(new T.Vector3()),q=new T.Vector3(0,0,1).applyQuaternion(o.getWorldQuaternion(new T.Quaternion())),x=-p.x*S,y=-p.z*S;return{x,y,z:Math.max(0,p.y*S-ground(x,y)),a:clayFace(Math.atan2(q.x,q.z))}},true)},
    /* ---- one frame. cs: what the rules want of each body: {k,x,y,z,gz,a,v,air,turbo,glide,ultra,steer}. Returns for each where it is, when the script has it */
    frame(dt,cs=[]){return api.ready?api.apart(()=>step(dt,cs)):null},
    dispose(){root.removeFromParent();root.traverse(o=>{if(!o.isMesh)return;o.geometry.dispose();for(const v of Object.values(o.material))if(v&&v.isTexture)v.dispose();o.material.dispose()})}};
  /* weight: forward as he gains speed and back as he brakes, into his turns, and down a little where a foot comes down */
  function weigh(f,c,dt){const h=f.h,m=h.move,K=CLAY_CAST,v=c&&c.gv||0,own=f.own&&!m.loop,e=r=>1-Math.exp(-dt*r),acc=dt>0?(v-f.v0)/dt:0,turn=dt>0?wrap(f.a-f.a0)/dt:0;f.v0=v;f.a0=f.a;const on=!own&&c&&!m.air,k=Math.min(1,v/360);
    f.lean+=((on?K.lean[0]*k+Math.max(-.16,Math.min(.16,acc*K.lean[1]/100)):0)-f.lean)*e(7);f.bank+=((own?0:Math.max(-.42,Math.min(.42,turn*(m.air?K.bank*1.1:K.step*k))))-f.bank)*e(6);
    const s=on&&m.loop&&m.sounds.find(s=>s.play==='step'||s.play==='pat');if(!s)return 0;const u=(h.picture+h.time*m.pictures_a_second)/m.pictures-s.t/m.seconds;return K.dip*Math.min(1,v/150)*(.5+.5*Math.cos(4*Math.PI*u-.7))}
  function drive(f,dt,c){const h=f.h,self=busy(f);f.sm.watch(h.root.children);f.sm.before();if(f.was)f.rs.before();
    /* her jump: a short crouch, off the ground, and a quick landing, like C1's */if(h.now==='Jump'&&!self)h.rate=(h.picture<5?2.6:h.picture>18?1.5:1.05)/(h.form==='berserk'?2:1);
    if(c&&!self){f.x=c.x;f.y=c.y;f.z=c.z;f.a=c.a;f.gz=c.gz}const gz=(f.gz===undefined?ground(f.x,f.y):f.gz)/S,m0=h.move;
    if(!self){h.root.position.set(-f.x/S,gz+(f.float?f.z/S:0)-weigh(f,c,dt),-f.y/S);h.root.rotation.set(f.lean,clayTurn(f.a),f.bank,'YXZ');if(!f.float&&m0.air&&(m0.loop||!m0.lift))h.height=f.z/S;
      if(f.own){f.t+=dt;const m=h.move;if(!h.queue.length&&f.t>.1&&h.now!==f.own&&m.loop||f.own&&c&&c.cancel&&(m.loop||f.t>(f.own==='HeroLanding'?1.5:.5)&&!m.form&&!(m.lift&&h.y>.06))){f.own=null;h.goal=null;if(f.float){f.float=false;h.queue=[];h.height=f.z/S;h.play(f.k==='falcon'?'Hover':'Glide',{between:3})}else if(!m.loop&&/^(Land|HeroLanding|GlideDown|Jump)$/.test(h.now)){/* down again, and he runs on */h.queue=[];h.play('Run',{between:3})}}}
      else if(c&&c.steer!==false){h.steer({/* on foot by the ground he really covers; the fast run only for Shift, because in it both feet are off the ground most of the time and he seems to float */speed:c.air||c.ultra?c.v/S:(c.gv??c.v)/S*CLAY_CAST.easy,air:c.air,turbo:c.turbo,glide:c.glide,ultra:c.ultra});/* the feet keep up with the ground, without whirring */const m=h.move,k=f.k==='pixie'&&h.form==='berserk'?2:1;if(h.now==='TakeOff'||h.now==='GlideStart')h.rate=1.8;else if(!c.air&&m.loop&&m.suits&&c.gv)h.rate=Math.min(CLAY_CAST.turns*m.seconds/k,Math.max(.5,c.gv/S/k/m.suits))}}
    else if(!f.was){h.root.rotation.x=h.root.rotation.z=0;f.rs.watch([h.root],false);f.rs.cut();f.rs.gap=.05}
    const news=h.update(dt),now=busy(f);if(news){const d=h.stride(c?(self||now?c.gv??c.v:c.v)/S:0);if(self||now)h.root.translateZ(d);else f.vel=h.move.travel?d/Math.max(.03,h.gone)*S:0}
    f.sm.after(dt);const my=h.model.position.y;
    if(self||now||f.was){if(!f.was&&!self){f.rs.watch([h.root],false);f.rs.cut()}f.rs.after(dt);const p=h.root.position;f.x=-p.x*S;f.y=-p.z*S;const g=ground(f.x,f.y);f.z=Math.max(0,p.y*S+my*S-g);f.a=clayFace(h.root.rotation.y);f.gz=undefined;f.was=now;return{k:f.k,x:f.x,y:f.y,z:f.z,a:f.a,self:true}}
    const m=h.move,lift=!m.loop&&m.lift&&!f.float;if(lift){f.z=Math.max(0,my*S);return{k:f.k,z:f.z,lift:true,vel:f.vel}}
    if(!f.float&&m.air)h.model.position.y=f.z/S;return{k:f.k,z:f.z,vel:f.vel,push:h.push??1}}
  return api}
