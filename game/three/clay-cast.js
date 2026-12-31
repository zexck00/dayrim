/* Clay Falcon EX and Pixie in the land of Relax mode (owner 2027-01-01: explore mode). The rules (src/explore.js) say where the hero is, which way and how fast; the owner's scripts
   in three/clay/ play the body. They think in metres with y up; the land is mirrored, in units, with z up. So everything stands in one group (root) whose matrix is that turn:
     world (x, y, z) = (-S X, -S Z, S Y),  S units a metre.
   While a script runs, the group is not turned, because the scripts ask for places in the world; right after it is turned again for the picture.
   Who moves the body: mostly the rules. The script does it on the way through a door and with the thrown blade (self); then the rules read the place from here. */
import {ClayFalconEX} from './clay/clay-falcon-ex.js';
import {ClayPixie,ClayThings,DOOR} from './clay/clay-mirror-jester.js';
import {ClayScenes} from './clay/clay-scenes.js';
import {ClaySmooth} from './clay-smooth.js';
import {clayModel,turnOver} from './clay-model.js';
export const CLAY_CAST={doors:10,pairs:3,ahead:1.9,enter:1.05,side:.6};
const wrap=a=>Math.atan2(Math.sin(a),Math.cos(a));
/* a heading in the land and a turn on the stage */
export const clayTurn=a=>Math.atan2(-Math.cos(a),-Math.sin(a)),clayFace=t=>Math.atan2(-Math.cos(t),-Math.sin(t));
export function createClayCast(T,{bytes,lists,scale=54,ground=()=>0}){
  const root=new T.Group();root.name='clay-cast';root.matrixAutoUpdate=false;const A=new T.Matrix4(),I=new T.Matrix4();let S=scale;
  const place=()=>{A.makeRotationX(Math.PI/2).multiply(new T.Matrix4().makeScale(-S,S,S));root.matrix.copy(A);root.matrixWorldNeedsUpdate=true};place();
  const last={},say=(L,s)=>{const f=L.sounds[s.play];if(!f||!api.onSound)return;const i=f.length>1?((last[s.play]??-1)+1+Math.floor(Math.random()*(f.length-1)))%f.length:0;last[s.play]=i;api.onSound({file:f[i],gain:s.gain??1,seconds:s.for??null,part:s.for?L.loopParts?.[s.play]??null:null,voice:s.play.startsWith('voice')})};
  const H={falcon:null,pixie:null};let duo=null,props=null,dummy=null,waiting=null,dummyT=0,whirls=null;const pairs=[];
  const wire=(k,L)=>{const h=H[k].h;h.onSound=s=>say(L,s);h.onBed=b=>{if(api.lead===k&&api.onBed)api.onBed(b&&{file:L.sounds[b.play][0],gain:b.gain,part:L.loopParts?.[b.play]??null})};h.onMove=(n,m)=>{if(api.onMove)api.onMove(k,n,m)}};
  const figure=(h,k)=>({k,h,on:false,sm:new ClaySmooth(T),rs:new ClaySmooth(T),x:0,y:0,z:0,a:0,own:null,float:false,vel:0,was:false});
  let got=null;
  async function load(){if(got)return got;got=(async()=>{const M=f=>bytes(f).then(b=>clayModel(T,b,{srgb:true})),[f,p,q,fs,ps]=await Promise.all(['clay-falcon-ex-play.glb','clay-mirror-jester-play.glb','clay-pixie-props.glb','falcon-scenes.glb','pixie-scenes.glb'].map(M));
    const over=new Set();for(const g of [f,p,q])g.scene.traverse(o=>{if(o.isMesh){if(o.geometry.index&&!over.has(o.geometry)){over.add(o.geometry);turnOver(o.geometry.index.array)}o.castShadow=true;o.receiveShadow=false;if(o.material.normalMap)o.material.normalScale.multiplyScalar(1.5/Math.max(.001,Math.abs(o.material.normalScale.x)))}});props=q;
    const fh=new ClayFalconEX(T,f,lists.falcon,{boil:false}),ph=new ClayPixie(T,p,lists.pixie,{props:q,boil:false,ground:(X,Z)=>ground(-X*S,-Z*S)/S});fh.trail='green';
    // more doors than the script makes, because hers stay open in pairs here; one that stays isn't shut behind her
    const th=ph.things=new ClayThings(T,q,{doors:CLAY_CAST.doors}),shut=th.close.bind(th);th.close=d=>{if(d&&!d.keep)shut(d)};H.falcon=figure(fh,'falcon');H.pixie=figure(ph,'pixie');wire('falcon',lists.falcon);wire('pixie',lists.pixie);
    const pd=(play,gain,secs)=>say(lists.pixie,{play,gain,for:secs});th.onShut=()=>pd('door_shut',.6);ph.onDoor=w=>{const v={open:['door_open',.8],in:['door_in',.9],out:['door_out',.8]}[w];if(v)pd(...v);if(api.onDoor)api.onDoor(w)};ph.onBlade=w=>{if(w==='hit'){pd('blade_hit',1);pd('stars',.5,2.2);if(api.onHit)api.onHit()}if(w==='there')dummyT=2.6};
    duo=new ClayScenes(T,{falcon:fh,pixie:ph,info:lists.scenes,falconClips:fs.animations,pixieClips:ps.animations,things:th});duo.onSound=s=>say(lists.scenes,s);
    dummy=new T.Group();const d=q.scene.getObjectByName('Dummy').clone(),c=q.scene.getObjectByName('CloudA').clone();d.position.set(0,0,0);c.position.set(0,-.62,0);c.scale.set(1.1,.8,1.1);dummy.spot=new T.Object3D();dummy.spot.position.y=.82;dummy.cloud=c;dummy.add(d,c,dummy.spot);dummy.visible=false;root.add(dummy,th.root,duo.root);whirls=makeWhirls(T);root.add(whirls.root);api.ready=true;return api})();got.catch(()=>{got=null});return got}
  const busy=f=>!!(f.h.trip||f.h.shot||f.h.now==='BladeAppear');
  const throwIt=()=>{const f=H.pixie,p=f.h;if(busy(f)||p.move.white)return false;if(p.form!=='berserk')p.setForm('berserk',.4);f.own=null;const r=p.root.position,h=r.y+p.y,high=f.z/S>2.2,q=p.root.rotation.y,X=r.x+Math.sin(q)*4.4,Z=r.z+Math.cos(q)*4.4,g=ground(-X*S,-Z*S)/S;p.things.dizzy=[];dummy.position.set(X,high?h:g,Z);dummy.rotation.y=q+Math.PI;dummy.cloud.visible=high;dummy.visible=true;dummyT=1e9;p.queue=[];return p.throwBlade(dummy.spot,{up:.78,stun:2.5})};
  function step(dt,cs){dt=Math.min(dt,.1);const out={};if(dummyT>0&&(dummyT-=dt)<=0)dummy.visible=false;
      if(duo.now||H.falcon.stage){for(const f of [H.falcon,H.pixie]){f.sm.watch(f.h.root.children);f.sm.before()}const t=H.pixie.h.things;waiting||=new ClaySmooth(T);waiting.watch([t.root]);waiting.before();if(duo.now)duo.update(dt);else{H.falcon.h.update(dt);H.pixie.h.update(dt)}for(const f of [H.falcon,H.pixie])f.sm.after(dt);waiting.after(dt)}
      else{const p=H.pixie,ts=waiting||=new ClaySmooth(T);ts.watch([p.h.things.root]);ts.before();
        for(const f of [H.falcon,H.pixie])if(f.on)out[f.k]=drive(f,dt,cs.find(c=>c.k===f.k)||null);if(!p.on)p.h.things.update(dt);ts.after(dt)}
      place();root.updateMatrixWorld(true);return out}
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
    /* Pixie, by herself through a door that opens for her: to {x,y,z} in the land, z over the ground there, a the way she comes out */
    door(to,done){const p=H.pixie.h,g=ground(to.x,to.y);H.pixie.own=null;return p.door({x:-to.x/S,y:(g+to.z)/S,z:-to.y/S,yaw:clayTurn(to.a)},{done})},
    /* a door that stays: the first near her, the second where she aims; then they are a pair. Returns 'first' or 'pair' */
    lay(at){const t=H.pixie.h.things,g=ground(at.x,at.y),o={x:-at.x/S,y:(g+at.z)/S,z:-at.y/S},open=pairs[pairs.length-1],second=open&&!open.b;if(!second&&pairs.length>=CLAY_CAST.pairs)api.unlay(pairs[0]);
      const d=t.door(o,clayTurn(at.a),0,true);d.keep=true;if(second)open.b=d;else pairs.push({a:d,b:null});say(lists.pixie,{play:"door_open",gain:.8});return second?'pair':'first'},
    unlay(q){const i=pairs.indexOf(q);if(i<0)return;pairs.splice(i,1);for(const d of [q.a,q.b])if(d){d.keep=false;H.pixie.h.things.close(d)}},
    unlayAll(){while(pairs.length)api.unlay(pairs[0])},get pairs(){return pairs.length},get halfPair(){const q=pairs[pairs.length-1];return!!q&&!q.b},
    /* the doors that stand open now, for the flat views */
    doors(){return H.pixie?H.pixie.h.things.doors.filter(d=>d.o.visible).map(d=>({d,x:-d.at.x*S,y:-d.at.z*S,z:d.at.y*S})):[]},
    /* she runs or glides into one of a pair: through it, out of the other one */
    enter(dx,dy,v){const f=H.pixie,p=f.h;if(busy(f)||p.move.white||v<12)return null;const X=-f.x/S,Z=-f.y/S,Y=(ground(f.x,f.y)+f.z)/S,air=f.z>8;for(const q of pairs)if(q.b)for(const [d,e] of [[q.a,q.b],[q.b,q.a]]){if(!d.on||!e.on||p.things.time-e.on.from<.5||p.things.time-d.on.from<.5)continue;const nx=Math.sin(d.yaw),nz=Math.cos(d.yaw),ax=X-d.at.x,az=Z-d.at.z,n=ax*nx+az*nz,l=Math.abs(ax*nz-az*nx),up=Y-d.at.y;
      if(n<.15||n>CLAY_CAST.enter+v/S*.12||l>CLAY_CAST.side||up<-1.1||up>1.5||(-dx*nx-dy*nz)>-.3)continue;
      f.own=null;f.float=false;const F=new T.Vector3(-nx,0,-nz),mv=air?'DoorGlide':'DoorIn';p.root.rotation.y=Math.atan2(F.x,F.z);p.root.position.x=d.at.x+nx*n;p.root.position.z=d.at.z+nz*n;p.height=air?Math.max(0,d.at.y-p.root.position.y):0;p.queue=[];p.speed=v/S;
      p.trip={to:{x:e.at.x,y:e.at.y,z:e.at.z,yaw:e.yaw},bring:null,done:null,air,runs:!air,stage:'go',l:air?'Glide':'Run',f:F,a:d,b:e,own:p.moves[mv].travel.at(-1)[1]};p.play(mv,{between:0});return e}return null},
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
    at(k){return api.apart(()=>{const o=H[k].h.root,p=o.getWorldPosition(new T.Vector3()),q=new T.Vector3(0,0,1).applyQuaternion(o.getWorldQuaternion(new T.Quaternion())),x=-p.x*S,y=-p.z*S;return{x,y,z:Math.max(0,p.y*S-ground(x,y)),a:clayFace(Math.atan2(q.x,q.z))}},true)},
    whirl(on,x,y,t,dt,still,up=0){if(whirls)whirls.step(on,-x/S,-y/S,t,dt,(X,Z)=>ground(-X*S,-Z*S)/S,still,up/S)},
    /* ---- one frame. cs: what the rules want of each body: {k,x,y,z,gz,a,v,air,turbo,glide,ultra,steer}. Returns for each where it is, when the script has it */
    frame(dt,cs=[]){return api.ready?api.apart(()=>step(dt,cs)):null},
    dispose(){root.removeFromParent();root.traverse(o=>{if(!o.isMesh)return;o.geometry.dispose();for(const v of Object.values(o.material))if(v&&v.isTexture)v.dispose();o.material.dispose()})}};
  function drive(f,dt,c){const h=f.h,self=busy(f);f.sm.watch(h.root.children);f.sm.before();if(f.was)f.rs.before();
    if(c&&!self){f.x=c.x;f.y=c.y;f.z=c.z;f.a=c.a;f.gz=c.gz}const gz=(f.gz===undefined?ground(f.x,f.y):f.gz)/S,m0=h.move;
    if(!self){h.root.position.set(-f.x/S,gz+(f.float?f.z/S:0),-f.y/S);h.root.rotation.set(0,clayTurn(f.a),0);if(!f.float&&m0.air&&(m0.loop||!m0.lift))h.height=f.z/S;
      if(f.own){f.t+=dt;const m=h.move;if(!h.queue.length&&f.t>.1&&h.now!==f.own&&m.loop||f.own&&c&&c.cancel&&(m.loop||f.t>.5&&!m.form)){f.own=null;h.goal=null;if(f.float){f.float=false;h.queue=[];h.height=f.z/S;h.play(f.k==='falcon'?'Hover':'Glide',{between:3})}}}
      else if(c&&c.steer!==false)h.steer({speed:c.v/S,air:c.air,turbo:c.turbo,glide:c.glide,ultra:c.ultra})}
    else if(!f.was){f.rs.watch([h.root],false);f.rs.cut();f.rs.gap=.05}
    const news=h.update(dt),now=busy(f);if(news){const d=h.stride(c?c.v/S:0);if(self||now)h.root.translateZ(d);else f.vel=h.move.travel?d/Math.max(.03,h.gone)*S:0}
    f.sm.after(dt);const my=h.model.position.y;
    if(self||now||f.was){if(!f.was&&!self){f.rs.watch([h.root],false);f.rs.cut()}f.rs.after(dt);const p=h.root.position;f.x=-p.x*S;f.y=-p.z*S;const g=ground(f.x,f.y);f.z=Math.max(0,p.y*S+my*S-g);f.a=clayFace(h.root.rotation.y);f.gz=undefined;f.was=now;return{k:f.k,x:f.x,y:f.y,z:f.z,a:f.a,self:true}}
    const m=h.move,lift=!m.loop&&m.lift&&!f.float;if(lift){f.z=Math.max(0,my*S);return{k:f.k,z:f.z,lift:true,vel:f.vel}}
    if(!f.float&&m.air)h.model.position.y=f.z/S;return{k:f.k,z:f.z,vel:f.vel,push:h.push??1}}
  return api}
/* small whirlwinds while somebody is berserk: some on the land round the hero, some up in the sky. Rings of pale air that turn and sway, three of each kind */
function makeWhirls(T){const root=new T.Group(),g=new T.TorusGeometry(1,.035,4,20,Math.PI*1.55),mats=[],list=[];g.rotateX(Math.PI/2);
  for(let i=0;i<7;i++){const o=new T.Group(),m=new T.MeshBasicMaterial({color:i%2?0xe9eef6:0xcfd8e6,transparent:true,opacity:0,depthWrite:false});mats.push(m);const sky=i>3,n=9;for(let k=0;k<n;k++){const r=new T.Mesh(g,m);r.position.y=k*.27;const w=.12+.62*Math.pow(k/(n-1),1.4);r.scale.set(w,1.6,w);r.rotation.y=k*2.1;r.frustumCulled=false;o.add(r)}o.scale.setScalar(sky?.62:.72);root.add(o);list.push({o,m,sky,a:i*2.4,r:sky?3.4+i%3*1.3:3.6+i%3*2,h:sky?i%3*1.1-1.2:0,k:0,at:null})}root.visible=false;
  return{root,step(on,X,Z,t,dt,ground,still,up=0){let any=false;for(const w of list){w.k+=((on?1:0)-w.k)*Math.min(1,dt*1.6);w.m.opacity=(w.sky?.26:.34)*w.k;if(w.k>.01)any=true;else continue;const v=still?.15:1;w.a+=dt*.55*v;const x=X+Math.cos(w.a)*w.r,z=Z+Math.sin(w.a*1.13)*w.r;if(!w.at)w.at=[x,z];w.at[0]+=(x-w.at[0])*Math.min(1,dt*2.4);w.at[1]+=(z-w.at[1])*Math.min(1,dt*2.4);
      w.o.position.set(w.at[0],ground(w.at[0],w.at[1])+(w.sky?Math.max(2.2,up+w.h):0),w.at[1]);w.o.children.forEach((r,k)=>{r.rotation.y-=dt*(11-k*.6)*v;r.position.x=Math.sin(t*2.3+k*.55+w.a)*.05*k;r.position.z=Math.cos(t*1.9+k*.5)*.05*k})}root.visible=any}}}
