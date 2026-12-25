/* The owner's perks in 3D (2026-12-26, game/models/perks: an item and an effect for each). three/pieces.js reads a file into one mesh on a few bones for each kind of part.
     load(a)        {id:{item:url, fx:url, sec}}: where the files are. One is fetched when that perk is first seen in the stage, never before
     update(f,o)    f.perks from src/perkshow.js: for everybody in the picture (enemies too, with a Dizzy Star on them) {uid,x,y,z,face,size,lift,fx:[[id,number,working,hits,age,more]],item,lit},
                    and f.perks.stars: the stars in the air {n,x,y,z}
     more: at [x,y,z]: it lies there and doesn't go along (the Clover Well), with a size of its own (k); turn: which way it looks instead of the body; len: how far the beam reaches;
           path [x0,y0,x1,y1]: a jump. Its pad stays at the take-off, its arrows fly along and its dust comes up at the landing (playHop in the pack's README)
   An effect goes as playPerk in the pack's README: Start once, Active round and round, End once, Hit over it when a blow is stopped. How long Active lasts is the rules' word (a perk
   can end early or start over), so it goes on until fx says it no longer works. The small item floats at the player's upper right on the screen: its colours when it is ready or at
   work, grey while it is on its way back. Drawing only; a file that can't be read leaves the game without that picture and nothing else. */
import {Group,AnimationMixer,DoubleSide,FrontSide,VectorKeyframeTrack,LoopOnce,LoopRepeat,MeshLambertMaterial,MeshBasicMaterial,CustomBlending,AddEquation,SrcAlphaFactor,OneMinusSrcAlphaFactor,ZeroFactor,OneFactor} from '../vendor/three.module.js';
import {GLTFLoader} from '../vendor/GLTFLoader.js';
import {clone as cloneRig} from '../vendor/SkeletonUtils.js';
import {toPiece,PIECE_M} from './pieces.js';

export const PERK_3D={m:41/* units a metre: the pack is made for a body of 1.8 m, ours stands 74 units tall in Voxel */,item:{right:41,up:74,k:1.08,turn:.3,by:{ZoomWheel:1.05}/* how far each is turned from the camera, so its shape is seen as in its picture */},own:.3/* the light an item has of its own */,glass:1.35/* how much more of the shell's glass is seen than in the pack */,big:{FrostGlobe:1.2}/* so a wide hat is in the ice too */,low:11/* your own lens in first person: lower, so it isn't in front of what you aim at */,over:1.5/* units above the ground, so a ring isn't lost between the cobbles */,beam:{from:.62,len:6}/* metres: where the beam of the Prism Lens starts and how long it is made */,fly:{k:1.5,h:44}/* the Dizzy Star in the air: its size, and how high it leaves the hand */};
/* the two parts of the beam that the length moves have no clip: with a still one they stay parts of their own (toPiece) */
const BEAM_AT={PrismLensEffect_length:[0,1.05,.62],PrismLensEffect_impact_at:[0,1.05,6.62]};
export function perkPiece(id,g){if(id==='PrismLens')for(const c of g.animations)for(const n in BEAM_AT)if(g.scene.getObjectByName(n))c.tracks.push(new VectorKeyframeTrack(n+'.position',[0],BEAM_AT[n]));return toPiece(g)}
/* len: units from the player to the end of the beam, s: units a metre */
export function beamLength(c,len,s){const B=PERK_3D.beam,L=Math.max(.05,len/s-B.from),a=c.len||(c.len=[c.o.getObjectByName('PrismLensEffect_length'),c.o.getObjectByName('PrismLensEffect_impact_at')]);if(a[0])a[0].scale.y=L/B.len;if(a[1])a[1].position.y=(B.from+L)*PIECE_M}
/* an effect shines by itself: its colours as they are, a little darker where they face down. An item is lit like the rest, with some light of its own, and can go grey. Both write a flame's
   mark (.976): no dark outline round every small part, and the night leaves them as they are. Glass leaves the marks alone */
const GREY='\nfloat pg=dot(gl_FragColor.rgb,vec3(.3,.59,.11));gl_FragColor.rgb=mix(gl_FragColor.rgb,vec3(pg*.62+.07),uGrey);';
function perkMat(kind,grey,fx){const clear=kind==='clear',lit=kind==='solid'&&!fx,M=lit?MeshLambertMaterial:MeshBasicMaterial,m=new M({vertexColors:true});
  if(clear){m.transparent=true;m.depthWrite=false;m.blending=CustomBlending;m.blendEquation=AddEquation;m.blendSrc=SrcAlphaFactor;m.blendDst=OneMinusSrcAlphaFactor;m.blendSrcAlpha=ZeroFactor;m.blendDstAlpha=OneFactor}m.userData={nomark:1};
  m.onBeforeCompile=sh=>{sh.uniforms.uGrey=grey;sh.fragmentShader='uniform float uGrey;\n'+sh.fragmentShader.replace('#include <opaque_fragment>','#include <opaque_fragment>'+GREY+(clear?'\ngl_FragColor.a=min(.9,gl_FragColor.a*'+PERK_3D.glass.toFixed(2)+');':'\ngl_FragColor.a=.976;'));
    if(kind==='solid'&&fx){sh.vertexShader='varying float vUp;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvUp=normal.z;');sh.fragmentShader='varying float vUp;\n'+sh.fragmentShader.replace('#include <opaque_fragment>','outgoingLight*=.9+.1*vUp;\n#include <opaque_fragment>')}
    if(lit){sh.vertexShader='attribute float glow;varying float vGlow;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvGlow=glow;');sh.fragmentShader='varying float vGlow;\n'+sh.fragmentShader.replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\ntotalEmissiveRadiance+=diffuseColor.rgb*(vGlow*.35+'+PERK_3D.own.toFixed(2)+');')}};
  m.customProgramCacheKey=()=>'perk'+kind+(fx?1:0);return m}
/* one copy of a file, playing its clips */
function copyOf(P,grey,fx){const o=cloneRig(P.proto),mats=[];o.traverse(m=>{if(!m.isMesh)return;m.material=perkMat(m.name.slice(2),grey,fx);m.frustumCulled=false;m.castShadow=m.receiveShadow=false;/* after the bodies (10), or a body behind the shell would be drawn through it as if behind a wall (XRAY in voxel.js) */m.renderOrder=11;mats.push(m.material)});const mixer=new AnimationMixer(o);
  const once=n=>{const c=P.clips[n];if(!c)return null;const a=mixer.clipAction(c).setLoop(LoopOnce);a.clampWhenFinished=true;return a.reset()},loop=n=>P.clips[n]?mixer.clipAction(P.clips[n]).setLoop(LoopRepeat).reset():null;return{o,mixer,once,loop,drop(){mixer.stopAllAction();o.removeFromParent();for(const m of mats)m.dispose()}}}
/* one effect's shape at a moment of a clip, for the pictures of the flat views (tools/perk-pictures.html) */
export function stillPerk(P){const c=copyOf(P,{value:0},true);return{o:c.o,set(n,t,more){c.mixer.stopAllAction();const go=(k,at)=>{const a=c.once(k);if(!a)return;a.play();a.time=Math.min(at,P.clips[k].duration)};go(n,t);if(more)go(more[0],more[1]);c.mixer.update(0)}}}
/* an effect on somebody: again, hit and stop are the pack's (stop is the owner's line of 2026-12-25) */
export function playPerk(P,grey){const c=copyOf(P,grey,true),start=c.once('Start'),active=c.loop('Active'),S=P.clips.Start.duration;let t=0,step=0,over=0;start.play();
  return{o:c.o,drop:c.drop,step:()=>step,at:()=>t,
    hit(){if(P.clips.Hit&&step<2){const a=c.once('Hit');a.clampWhenFinished=false;a.play()}},
    again(){if(step<2)t=Math.min(t,S)},
    stop(){if(step<2){step=2;over=t;const e=c.once('End').play();const from=active.isRunning()?active:start;from.crossFadeTo(e,.08)}},
    update(dt){t+=dt;if(step===0&&t>=S){step=1;start.stop();active.reset().play()}if(step===2&&t>=over+P.clips.End.duration)step=3;c.mixer.update(dt);return step<3}}}

/* the Lane Spring: three copies, as playHop in the pack */
export function playHop(P,grey){const g=new Group(),pad=copyOf(P,grey,true),trail=copyOf(P,grey,true);let land=null,t=0,over=-1,path=null;g.add(pad.o,trail.o);pad.once('Start').play();trail.loop('Active').play();
  return{o:g,hop:1,drop(){for(const c of [pad,trail,land])if(c)c.drop();g.removeFromParent()},step:()=>over>=0?2:t<.5?0:1,at:()=>t,hit(){},again(){},stop(){if(over<0)over=t},
    /* q: where the player is, path: the jump, s: size, zg: how high the ground is */place(q,p,s,z,ground){if(p)path=p;if(!path)return;const a=Math.atan2(path[3]-path[1],path[2]-path[0]),put=(c,x,y,h)=>{c.o.position.set(x,y,h);c.o.rotation.z=a;c.o.scale.setScalar(s)};/* the model moves towards +x, which is the way of the jump */put(pad,path[0],path[1],ground(path[0],path[1]));put(trail,q.x,q.y,z);if(land)put(land,path[2],path[3],ground(path[2],path[3]))},
    update(dt){t+=dt;if(over>=0&&!land){trail.o.visible=false;land=copyOf(P,grey,true);g.add(land.o);land.once('End').play()}for(const c of [pad,trail,land])if(c)c.mixer.update(dt);return over<0||t<over+P.clips.End.duration}}}
export function createPerks(scene){const root=new Group(),READY=new Map(),WANT=[],FRESH=[],FAIL=new Set(),who=new Map(),LOADER=new GLTFLoader(),NONE={value:0};root.name='perks';scene.add(root);let files={},busy=0,reading=false,lastT=null;
  const need=(id,k)=>{const key=k+':'+id,u=files[id]&&files[id][k];if(READY.has(key))return READY.get(key);if(u&&!FAIL.has(key)&&!WANT.includes(key)){WANT.push(key);next()}return null};
  function next(){while(busy<2){const key=WANT.find(k=>!READY.has(k)&&!FAIL.has(k)&&!asked.has(k));if(!key)return;asked.add(key);busy++;const [k,id]=key.split(':');fetch(files[id][k]).then(r=>{if(!r.ok)throw new Error(key+': '+r.status);return r.arrayBuffer()}).then(b=>FRESH.push([key,b])).catch(e=>{FAIL.add(key);console.warn('Perk unavailable',e)}).finally(()=>{busy--;next()})}}
  const asked=new Set();
  function read(){if(reading||!FRESH.length)return;reading=true;const [key,b]=FRESH.shift();const done=()=>{reading=false};LOADER.parse(b,'',g=>{try{READY.set(key,perkPiece(key.slice(3),g))}catch(e){FAIL.add(key);console.warn('Perk unreadable',key,e)}done()},e=>{FAIL.add(key);console.warn('Perk unreadable',key,e);done()})}
  const play=id=>(id==='LaneSpring'?playHop:playPerk)(need(id,'fx'),NONE),stars=new Map();const K=PERK_3D.m/PIECE_M,drop=W=>{for(const e of W.fx.values())if(e.c)e.c.drop();if(W.item)W.item.c.drop()};
  return{load(a){files=a||{}},give:(id,k,P)=>READY.set(k+':'+id,P),info:()=>({ready:[...READY.keys()],failed:[...FAIL],who:[...who].map(([u,W])=>[u,[...W.fx].map(([id,e])=>[id,e.c?e.c.step():-1]),W.item?W.item.id:'',W.item?W.item.grey.value:0])}),
    update(f,{on,stand,R}){root.visible=!!on;const t=f.time||0,dt=lastT===null?0:Math.min(.1,Math.max(0,t-lastT));lastT=t;read();const L=on&&f.perks||[],seen=new Set();
      for(const q of L){seen.add(q.uid);let W=who.get(q.uid);if(!W)who.set(q.uid,W={fx:new Map(),item:null});const z=(q.z||0)+(q.z>1.5?0:stand(q.x,q.y))+(q.lift||0),s=K*(q.size||1);let used=false;
        for(const [id,n,live,hits,age] of q.fx){let e=W.fx.get(id);if(!e){if(!live)continue;W.fx.set(id,e={n,hits,c:null});used=used||id===q.item/* not when somebody else's star hits him */}
          if(!e.c){const P=live&&need(id,'fx');if(P){e.c=play(id);root.add(e.c.o);/* it arrived late, or its owner has just come into the picture */if(age>.25)e.c.update(age)}}if(!e.c)continue;
          if(e.n!==n){e.n=n;if(e.c.step()>=2||e.c.hop){e.c.drop();e.c=play(id);root.add(e.c.o)}else e.c.again();used=used||id===q.item}if(e.hits!==hits){e.hits=hits;e.c.hit()}if(!live)e.c.stop()}
        for(const [id,e] of W.fx){const x=q.fx.find(a=>a[0]===id);if(!x&&e.c)e.c.stop();if(!e.c?!x||!x[2]:!e.c.update(dt)){if(e.c)e.c.drop();W.fx.delete(id);continue}if(!e.c)continue;const o=e.c.o,m=x&&x[5]||e.m||{};e.m=m;if(e.c.hop){e.c.place(q,m.path,s,z,stand);continue}const v=PERK_3D.over;if(m.at)o.position.set(m.at[0],m.at[1],(m.at[2]>1.5?m.at[2]:stand(m.at[0],m.at[1]))+v);else o.position.set(q.x,q.y,z+v-(q.fp&&id==='PrismLens'?PERK_3D.low:0));o.rotation.z=m.at?0:(m.turn===undefined?q.face:m.turn)-Math.PI/2;o.scale.setScalar(m.at?K*(m.k||1):s*(PERK_3D.big[id]||1));if(id==='FrostGlobe'&&!!e.fp!==!!q.fp){/* in first person the block is seen from within */e.fp=!!q.fp;o.traverse(g=>{if(g.material&&g.material.transparent){g.material.side=e.fp?DoubleSide:FrontSide;g.material.needsUpdate=true}})}if(m.len!==undefined)beamLength(e.c,m.len,s*PIECE_M)}
        // the small item
        if(W.item&&W.item.id!==q.item){W.item.c.drop();W.item=null}if(!q.item)continue;if(!W.item){const P=need(q.item,'item');if(!P)continue;/* with his item comes his effect, so the first use has it */need(q.item,'fx');const grey={value:q.lit?0:1},c=copyOf(P,grey);W.item={id:q.item,c,grey,lit:q.lit};c.loop('Idle').play();const a=c.once('Appear');if(a){a.clampWhenFinished=false;a.play()}root.add(c.o)}
        const I=W.item,A=PERK_3D.item;if(used){const a=I.c.once('Use');if(a){a.clampWhenFinished=false;a.play()}}if(I.lit!==q.lit){I.lit=q.lit;if(q.lit){const a=I.c.once('Appear');if(a){a.clampWhenFinished=false;a.play()}}}
        I.grey.value+=((q.lit?0:1)-I.grey.value)*Math.min(1,dt*9);I.c.mixer.update(dt);const o=I.c.o;o.position.set(q.x+R[0]*A.right*q.size,q.y+R[1]*A.right*q.size,z+A.up*q.size+(q.up||0));/* its front to the camera */o.rotation.z=Math.atan2(R[1],R[0])+(A.by[q.item]===undefined?A.turn:A.by[q.item]);o.scale.setScalar(s*A.k)}
      for(const [u,W] of who)if(!seen.has(u)){drop(W);who.delete(u)}
      // the stars in the air: the item with its Fly clip
      const S=L.stars||[],up=new Set();for(const a of S){up.add(a.n);let c=stars.get(a.n);if(!c){const P=need('DizzyStar','item');if(!P)continue;c=copyOf(P,{value:0});const f=c.loop('Fly');if(f)f.play();root.add(c.o);stars.set(a.n,c)}c.mixer.update(dt);c.o.position.set(a.x,a.y,a.z+(a.z>90?0:stand(a.x,a.y)));c.o.rotation.z=Math.atan2(R[1],R[0]);c.o.scale.setScalar(K*PERK_3D.fly.k)}
      for(const [n,c] of stars)if(!up.has(n)){c.drop();stars.delete(n)}},
    dispose(){for(const W of who.values())drop(W);who.clear();for(const c of stars.values())c.drop();stars.clear();root.removeFromParent()}}}
